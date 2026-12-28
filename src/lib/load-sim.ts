// Plays a crowd through a design and says what happened: who got an answer, who gave up,
// which part had no room left. Every number a `load` step shows comes from here.
//
// The same crowd comes on every run, because everything random has a fixed seed. So a
// better result is always the design's doing.

// What can be changed, in the order a request meets it. In a step only some can.
export const KNOBS = [
  // How often an app tries again by itself when it gets no answer.
  "retries",
  // What it does before that. 0 is at once, 1 waits longer every time, and never exactly as
  // long as the others.
  "pause",
  // Lets this many in every second, and tells the others to come back later. 0 is everyone.
  "limit",
  "servers",
  // Seconds until the balancer notices a server that's down. 0 is never.
  "check",
  // Seconds an answer is kept. 0 is no cache.
  "cache",
  // When a copy is missing, 1 lets only the first one ask the database.
  "together",
  // How many questions one page asks the database.
  "asks",
  // Databases that only hold a copy, for reading.
  "copies",
  // 1 lets people read what they just changed from the main database.
  "own",
  // In how many databases the data is split.
  "shards",
  // What decides which one: 0 is the show, 1 is the buyer.
  "key",
  // Do the slow jobs from a queue. 0 is no queue, so a server does them right away.
  "workers",
] as const
export type Knob = (typeof KNOBS)[number]
export type Design = Partial<Record<Knob, number>>

// What the learner can't change.
export type World = {
  // How long it's open.
  seconds: number
  // From which second on how many come in a second.
  crowd: readonly (readonly [from: number, perSecond: number])[]
  // What one server and one database can do in a second.
  server: number
  db: number
  // After this many seconds someone gives up.
  patience: number
  // How many different pages there are. The first is asked for most, then the second.
  pages?: number
  // Which part of the requests changes something. Those always go to the main database.
  writes?: number
  // A change also brings a slow job, as much work as this many requests.
  job?: number
  // How far copies are behind, in seconds.
  lag?: number
  // How long the database works on one answer, in seconds. It can do many at once.
  think?: number
  // The photos are in file storage. It never gets full here, but it has to be there.
  files?: true
  dies?: { part: "server" | "db"; at: number; seconds: number }
}

export const PLAIN: Required<Design> = {
  retries: 0,
  pause: 0,
  limit: 0,
  servers: 1,
  check: 0,
  cache: 0,
  together: 0,
  asks: 1,
  copies: 0,
  own: 0,
  shards: 1,
  key: 0,
  workers: 0,
}

export const METRICS = [
  // Out of 100 people, how many never got what they came for.
  "failed",
  // Out of 100 tries, how many were told to come back later.
  "turned",
  // 95 out of 100 answers came within this many seconds.
  "wait",
  // The oldest answer anybody got, in seconds.
  "old",
  // Out of 100 changes, how many didn't show to the person who made them.
  "missing",
  // The longest a slow job took to get done, in seconds.
  "late",
  // How busy the fullest part was in its busiest five seconds, out of 100.
  "full",
  // The last second in which somebody got no answer.
  "calm",
  // Everything that has to be kept running.
  "parts",
] as const
export type Metric = (typeof METRICS)[number]
export type Goal = { metric: Metric; most: number }

export type Result = {
  // One number for every second.
  answered: number[]
  failed: number[]
  turned: number[]
  waiting: number[]
  jobs: number[]
  // How busy each part was in its busiest five seconds, from 0 to 1.
  busy: { servers: number; db: number; copies: number; workers: number }
  metrics: Record<Metric, number>
}

const TICKS = 20
const DT = 1 / TICKS

function random(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// How many come in one tick, when `mean` is the average.
function some(mean: number, next: () => number) {
  const end = Math.exp(-mean)
  let n = 0
  for (let p = next(); p > end; p *= next()) n++
  return n
}

type Ask = {
  // When they first asked, and when this try started.
  first: number
  from: number
  tries: number
  page: number
  person: number
  write: boolean
  // Decides if it goes to the server that's down.
  luck: number
  // Reads back what they just changed.
  own?: true
  done?: true
  gone?: true
}

// A line that's served in order, with so much work a second.
class Line {
  list: Ask[] = []
  head = 0
  room = 0
  used: number[] = []
  had: number[] = []
  people = 0

  add(ask: Ask) {
    this.list.push(ask)
    if (!ask.gone) this.people++
  }

  // `cost` is how much work one is. Work on someone who left is still work, because the
  // server doesn't know.
  serve(
    second: number,
    perSecond: number,
    cost: (ask: Ask) => number,
    finish: (ask: Ask) => void
  ) {
    const more = perSecond * DT
    this.room += more
    this.had[second] = (this.had[second] ?? 0) + more
    while (this.head < this.list.length) {
      const ask = this.list[this.head]
      const work = cost(ask)
      if (this.room < work) return
      this.room -= work
      this.used[second] = (this.used[second] ?? 0) + work
      this.head++
      finish(ask)
    }
    // Nobody's there, so what isn't used is gone.
    this.room = Math.min(this.room, 1)
    this.list = []
    this.head = 0
  }
}

const add = (list: number[], at: number, n = 1) => {
  if (at < list.length) list[at] += n
}

export function openDoors(world: World, design: Design, seed = 7): Result {
  const d = { ...PLAIN, ...design }
  const { seconds, crowd, patience, dies } = world
  const { pages = 1, writes = 0, job = 0, lag = 0, think = 0 } = world
  // The crowd has dice of its own, so it's the same whatever the design does.
  const crowdDice = random(seed)
  const dice = random(seed + 1)

  const weights = Array.from({ length: pages }, (_, i) => 1 / (i + 1))
  const total = weights.reduce((a, b) => a + b, 0)
  const pick = (roll: number) => {
    let left = roll * total
    const i = weights.findIndex((w) => (left -= w) < 0)
    return i < 0 ? pages - 1 : i
  }

  const row = () => Array.from({ length: seconds }, () => 0)
  const out = {
    answered: row(),
    failed: row(),
    turned: row(),
    waiting: row(),
    jobs: row(),
  }
  const servers = new Line()
  const main = Array.from({ length: d.shards }, () => new Line())
  const copies = new Line()
  // Everybody who asked, in the order they started this try. So whoever runs out of
  // patience is always in front.
  let asked: Ask[] = []
  let front = 0
  const later = new Map<number, Ask[]>()
  const answers = new Map<number, Ask[]>()
  // When each page was copied, and who waits for a copy that's on its way.
  const kept = new Map<number, number>()
  const coming = new Map<number, Ask[]>()
  const jobs: number[] = []
  let jobsDone = 0
  let jobRoom = 0
  const jobUse: number[] = []

  let people = 0
  let lost = 0
  let tries = 0
  let away = 0
  let oldest = 0
  let changes = 0
  const changed: number[] = []
  let unseen = 0
  let late = 0
  let calm = 0
  const waits: number[] = []
  let bucket = d.limit
  let now = 0

  const isDown = (part: "server" | "db") =>
    dies?.part === part && now >= dies.at && now < dies.at + dies.seconds

  const plan = (list: Map<number, Ask[]>, ask: Ask, after: number) => {
    const tick = Math.round((now + after) * TICKS)
    list.set(tick, [...(list.get(tick) ?? []), ask])
  }

  const fail = (ask: Ask) => {
    ask.gone = true
    if (ask.own) return
    add(out.failed, Math.floor(now))
    calm = Math.max(calm, Math.ceil(now))
    if (ask.tries >= d.retries) {
      lost++
      return
    }
    const pause = d.pause ? 2 ** ask.tries * (0.5 + dice()) * d.pause : 0.1
    // The balancer picks a server again, so the next try can end up at a good one.
    plan(
      later,
      { ...ask, gone: undefined, tries: ask.tries + 1, luck: dice() },
      pause
    )
  }

  const finish = (ask: Ask) => {
    if (ask.gone || ask.done) return
    ask.done = true
    if (ask.own) return
    add(out.answered, Math.floor(now))
    waits.push(now - ask.first)
    if (!ask.write) return
    changes++
    changed[Math.floor(now)] = (changed[Math.floor(now)] ?? 0) + 1
    // They look at what they just did, half a second later.
    if (lag)
      plan(later, { ...ask, write: false, own: true, done: undefined }, 0.5)
  }

  const enter = (ask: Ask) => {
    ask.from = now
    if (!ask.own) {
      tries++
      if (d.limit) {
        if (bucket < 1) {
          away++
          add(out.turned, Math.floor(now))
          return
        }
        bucket--
      }
      asked.push(ask)
    }
    const noticed = d.check && dies && now >= dies.at + d.check
    // With only one there's nobody else to send them to.
    const stuck = !noticed || d.servers === 1
    if (isDown("server") && stuck && ask.luck < 1 / d.servers) return fail(ask)
    servers.add(ask)
  }

  const askData = (ask: Ask) => {
    if (ask.own && !d.own && d.copies) {
      // How far behind it is right now goes up and down.
      if (dice() * 2 * lag > 0.5) unseen++
    }
    if (!ask.write && d.copies && !(ask.own && d.own)) return copies.add(ask)
    const by = d.key ? ask.person : ask.page
    main[by % d.shards].add(ask)
  }

  const afterServer = (ask: Ask) => {
    if (ask.write || ask.own) return askData(ask)
    const at = kept.get(ask.page)
    if (at !== undefined && now - at < d.cache) {
      if (!ask.gone) oldest = Math.max(oldest, now - at)
      return finish(ask)
    }
    const line = coming.get(ask.page)
    if (d.together && line) return void line.push(ask)
    coming.set(ask.page, line ?? [])
    askData(ask)
  }

  const afterData = (ask: Ask) =>
    think ? plan(answers, ask, think) : answer(ask)

  const answer = (ask: Ask) => {
    finish(ask)
    // The change is made, also when nobody is waiting for the answer anymore.
    if (ask.write && job && d.workers) jobs.push(now)
    if (ask.write || ask.own) return
    kept.set(ask.page, now)
    coming.get(ask.page)?.forEach(finish)
    coming.delete(ask.page)
  }

  const cost = (ask: Ask) => (ask.write && job && !d.workers ? 1 + job : 1)
  const asks = (ask: Ask) => (ask.write || ask.own ? 1 : d.asks)

  // It goes on after closing time until everybody has left and every job is done.
  const longest = seconds + 900
  for (let tick = 0; tick < longest * TICKS; tick++) {
    now = tick * DT
    const second = Math.floor(now)
    if (d.limit) bucket = Math.min(d.limit, bucket + d.limit * DT)
    if (now < seconds) {
      const rate = crowd.findLast(([from]) => now >= from)?.[1] ?? 0
      for (let n = some(rate * DT, crowdDice); n > 0; n--) {
        people++
        enter({
          first: now,
          from: now,
          tries: 0,
          page: pick(crowdDice()),
          write: crowdDice() < writes,
          luck: crowdDice(),
          person: Math.floor(crowdDice() * 1e6),
        })
      }
    }
    later.get(tick)?.forEach(enter)
    later.delete(tick)
    answers.get(tick)?.forEach(answer)
    answers.delete(tick)

    while (front < asked.length && asked[front].from + patience <= now) {
      const ask = asked[front++]
      if (!ask.done && !ask.gone) fail(ask)
    }
    if (front > 50_000) {
      asked = asked.slice(front)
      front = 0
    }

    const alive = d.servers - (isDown("server") ? 1 : 0)
    servers.serve(second, alive * world.server, cost, afterServer)
    for (const line of main)
      line.serve(second, isDown("db") ? 0 : world.db, asks, afterData)
    if (d.copies) {
      // A copy has to do every change too.
      const change = changed[second - 1] ?? 0
      const free = Math.max(0, d.copies * (world.db - change))
      copies.serve(second, free, asks, afterData)
    }
    if (d.workers && job) {
      const more = d.workers * (world.server / job) * DT
      jobRoom += more
      while (jobsDone < jobs.length && jobRoom >= 1) {
        jobRoom--
        late = Math.max(late, now - jobs[jobsDone++])
        jobUse[second] = (jobUse[second] ?? 0) + 1
      }
      if (jobsDone === jobs.length) jobRoom = Math.min(jobRoom, 1)
    }

    if (tick % TICKS === TICKS - 1 && second < seconds) {
      let n = 0
      for (let i = front; i < asked.length; i++)
        if (!asked[i].done && !asked[i].gone) n++
      out.waiting[second] = n
      out.jobs[second] = jobs.length - jobsDone
    }
    if (
      now >= seconds &&
      front === asked.length &&
      !later.size &&
      !answers.size &&
      jobsDone === jobs.length
    )
      break
  }

  // The busiest five seconds in a row.
  const peak = (used: number[], had: number[] | number) => {
    let most = 0
    for (let s = 0; s + 5 <= seconds; s++) {
      let [a, b] = [0, 0]
      for (let i = s; i < s + 5; i++) {
        a += used[i] ?? 0
        b += typeof had === "number" ? had : (had[i] ?? 0)
      }
      if (b) most = Math.max(most, a / b)
    }
    return Math.min(1, most)
  }

  const busy = {
    servers: peak(servers.used, servers.had),
    db: Math.max(...main.map((line) => peak(line.used, line.had))),
    copies: peak(copies.used, copies.had),
    workers:
      d.workers && job ? peak(jobUse, (d.workers * world.server) / job) : 0,
  }
  waits.sort((a, b) => a - b)
  const percent = (n: number, of: number) => (of ? (n / of) * 100 : 0)
  return {
    ...out,
    busy,
    metrics: {
      failed: percent(lost, people),
      turned: percent(away, tries),
      wait: waits[Math.floor(waits.length * 0.95)] ?? patience,
      old: oldest,
      missing: percent(unseen, changes),
      late,
      calm,
      full: Math.max(...Object.values(busy)) * 100,
      parts: partsOf(d, world),
    },
  }
}

// Everything somebody has to keep running. More than one server needs a balancer in
// front, and workers need a queue.
export function partsOf(design: Design, { files }: World) {
  const d = { ...PLAIN, ...design }
  return (
    d.servers +
    (d.servers > 1 ? 1 : 0) +
    (d.cache ? 1 : 0) +
    d.shards +
    d.copies +
    (d.workers ? d.workers + 1 : 0) +
    (files ? 1 : 0)
  )
}

// What the number on screen says, so a goal and what's next to it never disagree.
export const shownOf = (metric: Metric, n: number) =>
  metric === "calm" || metric === "parts"
    ? n
    : n < 10
      ? Math.round(n * 10) / 10
      : Math.round(n)

export const meets = (goal: Goal, { metrics }: Result) =>
  shownOf(goal.metric, metrics[goal.metric]) <= goal.most
