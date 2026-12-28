import type { Lang } from "@/i18n/lang"
import type { Goal, Knob, Metric } from "@/lib/load-sim"

// The words of a load step. They come with the kit, so only a level that has one
// downloads them.
const some = (n: number, one: string, more: string) =>
  `${n} ${Number(n) === 1 ? one : more}`

const time = (n: number) =>
  n >= 3600 && n % 3600 === 0
    ? some(n / 3600, "hour", "hours")
    : n >= 60 && n % 60 === 0
      ? some(n / 60, "minute", "minutes")
      : some(n, "second", "seconds")

const en = {
  open: "Open the doors",
  // The server doesn't know that they left, and that's why a line can take everything
  // down.
  sameCrowd: (n: number) =>
    `The same people come every time. They leave after ${n} seconds, but the servers still do their work`,
  // The parts, and what can be set on them.
  names: {
    retries: "The app tries again",
    pause: "Before it tries again",
    limit: "Let in every second",
    servers: "Servers",
    check: "Balancer checks them",
    cache: "Cache",
    together: "When a copy is missing",
    asks: "Questions a page asks",
    copies: "Copies to read from",
    own: "Your own change comes from",
    shards: "Databases",
    key: "Split by",
    workers: "Workers on a queue",
  } satisfies Record<Knob, string> as Record<Knob, string>,
  // When there is one and it can't be changed.
  database: "Database",
  values: {
    retries: (n: number) => (n ? `${n} times` : "never"),
    limit: (n: number) => (n ? String(n) : "everyone"),
    servers: String,
    check: (n: number) => (n ? `every ${n} s` : "never"),
    cache: (n: number) => (n ? (n < 60 ? `${n} s` : `${n / 60} min`) : "none"),
    asks: String,
    copies: (n: number) => (n ? String(n) : "none"),
    shards: String,
    workers: (n: number) => (n ? String(n) : "none"),
  } as Partial<Record<Knob, (n: number) => string>>,
  // For what is one thing or the other.
  choices: {
    pause: ["No pause", "Longer each time"],
    together: ["Everyone asks", "One asks for all"],
    own: ["A copy", "The main one"],
    key: ["Show", "Buyer"],
  } as Partial<Record<Knob, [string, string]>>,
  less: (name: string) => `${name}: less`,
  more: (name: string) => `${name}: more`,
  each: (n: string) => `Each does ${n} requests a second`,
  keeps: "Keeps each answer this long",
  eachDb: (n: string) => `Answers ${n} questions a second`,
  eachWorker: (n: string) => `Each does ${n} jobs a second`,
  busy: (n: number) => `${n}% busy`,
  parts: {
    all: (n: number) =>
      some(n, "part to keep running", "parts to keep running"),
    servers: (n: number) => some(n, "server", "servers"),
    balancer: "a balancer",
    cache: "a cache",
    files: "file storage",
    databases: (n: number) => some(n, "database", "databases"),
    copies: (n: number) => some(n, "copy", "copies"),
    queue: "a queue",
    workers: (n: number) => some(n, "worker", "workers"),
  },
  goals: {
    failed: (n) =>
      Number(n) === 0
        ? "Everybody gets an answer"
        : `At most ${n} of 100 people leave without an answer`,
    turned: (n) => `At most ${n} of 100 are told to come back later`,
    wait: (n) => `95 of 100 people wait in line for ${time(n)} at most`,
    old: (n) => `No answer is older than ${time(n)}`,
    missing: (n) =>
      Number(n) === 0
        ? "Everybody sees their own change"
        : `At most ${n} of 100 don't see their own change`,
    late: (n) => `Every job is done within ${time(n)}`,
    full: (n) => `No part is more than ${n}% busy`,
    calm: (n) => `After second ${n} everybody gets an answer`,
    parts: (n) => `At most ${n} parts`,
  } as Record<Metric, (most: Goal["most"]) => string>,
  got: {
    failed: (n, most) =>
      Number(most) > 0
        ? `${n} of 100`
        : n === "0"
          ? "everybody"
          : `${n} of 100 don't`,
    turned: (n) => `${n} of 100`,
    wait: (n) => `${n} s`,
    old: (n) => `${n} s`,
    missing: (n) => (n === "0" ? "everybody" : `${n} of 100 don't`),
    late: (n) => `${n} s`,
    full: (n) => `${n}%`,
    calm: (n) => `second ${n}`,
    parts: (n) => String(n),
  } as Record<Metric, (n: string, most: number) => string>,
  holds: "holds",
  broken: "doesn't hold",
  notYet: "not tried yet",
  result: (n: number, of: number) => `${n} of ${of} goals hold`,
  chart: {
    perSecond: "People a second",
    waiting: "Waiting for an answer",
    jobs: "Jobs still to do",
    coming: "coming in",
    answered: "got an answer",
    failed: "left without one",
    turned: "told to come back",
    start: "0 s",
    end: (n: number) => `${n} s`,
    at: (n: number) => `Second ${n}`,
    first: "This many people will come",
    old: "Your last run",
  },
  oneWay: "One design that works",
}

const waktu = (n: number) =>
  n >= 3600 && n % 3600 === 0
    ? `${n / 3600} jam`
    : n >= 60 && n % 60 === 0
      ? `${n / 60} menit`
      : `${n} detik`

const id: typeof en = {
  open: "Buka loketnya",
  sameCrowd: (n) =>
    `Orang yang datang selalu sama. Mereka pergi setelah ${n} detik, tapi server tetap mengerjakan permintaannya`,
  names: {
    retries: "Aplikasi mencoba lagi",
    pause: "Sebelum mencoba lagi",
    limit: "Yang boleh masuk per detik",
    servers: "Server",
    check: "Balancer mengecek server",
    cache: "Cache",
    together: "Kalau salinannya tidak ada",
    asks: "Pertanyaan per halaman",
    copies: "Salinan untuk dibaca",
    own: "Perubahanmu sendiri dibaca dari",
    shards: "Database",
    key: "Dibagi menurut",
    workers: "Worker di queue",
  },
  database: "Database",
  values: {
    retries: (n) => (n ? `${n} kali` : "tidak"),
    limit: (n) => (n ? String(n) : "semua"),
    servers: String,
    check: (n) => (n ? `tiap ${n} dtk` : "tidak"),
    cache: (n) => (n ? (n < 60 ? `${n} dtk` : `${n / 60} mnt`) : "tanpa"),
    asks: String,
    copies: (n) => (n ? String(n) : "tidak ada"),
    shards: String,
    workers: (n) => (n ? String(n) : "tidak ada"),
  },
  choices: {
    pause: ["Tanpa jeda", "Makin lama"],
    together: ["Semua bertanya", "Satu mewakili"],
    own: ["Salinan", "Yang utama"],
    key: ["Pertunjukan", "Pembeli"],
  },
  less: (name) => `${name}: kurangi`,
  more: (name) => `${name}: tambah`,
  each: (n) => `Masing-masing sanggup ${n} request per detik`,
  keeps: "Jawaban disimpan selama ini",
  eachDb: (n) => `Menjawab ${n} pertanyaan per detik`,
  eachWorker: (n) => `Masing-masing ${n} tugas per detik`,
  busy: (n) => `${n}% sibuk`,
  parts: {
    all: (n) => `${n} bagian yang harus dijaga`,
    servers: (n) => `${n} server`,
    balancer: "satu balancer",
    cache: "satu cache",
    files: "penyimpanan file",
    databases: (n) => `${n} database`,
    copies: (n) => `${n} salinan`,
    queue: "satu queue",
    workers: (n) => `${n} worker`,
  },
  goals: {
    failed: (n) =>
      Number(n) === 0
        ? "Semua orang dapat jawaban"
        : `Paling banyak ${n} dari 100 orang pergi tanpa jawaban`,
    turned: (n) => `Paling banyak ${n} dari 100 diminta kembali nanti`,
    wait: (n) => `95 dari 100 orang mengantre paling lama ${waktu(n)}`,
    old: (n) => `Tidak ada jawaban yang lebih tua dari ${waktu(n)}`,
    missing: (n) =>
      Number(n) === 0
        ? "Semua orang melihat perubahannya sendiri"
        : `Paling banyak ${n} dari 100 tidak melihat perubahannya sendiri`,
    late: (n) => `Semua tugas selesai dalam ${waktu(n)}`,
    full: (n) => `Tidak ada bagian yang lebih dari ${n}% sibuk`,
    calm: (n) => `Setelah detik ${n} semua orang dapat jawaban`,
    parts: (n) => `Paling banyak ${n} bagian`,
  },
  got: {
    failed: (n, most) =>
      Number(most) > 0
        ? `${n} dari 100`
        : n === "0"
          ? "semua"
          : `${n} dari 100 tidak`,
    turned: (n) => `${n} dari 100`,
    wait: (n) => `${n} dtk`,
    old: (n) => `${n} dtk`,
    missing: (n) => (n === "0" ? "semua" : `${n} dari 100 tidak`),
    late: (n) => `${n} dtk`,
    full: (n) => `${n}%`,
    calm: (n) => `detik ${n}`,
    parts: (n) => String(n),
  },
  holds: "tercapai",
  broken: "belum tercapai",
  notYet: "belum dicoba",
  result: (n, of) => `${n} dari ${of} target tercapai`,
  chart: {
    perSecond: "Orang per detik",
    waiting: "Menunggu jawaban",
    jobs: "Tugas yang belum selesai",
    coming: "datang",
    answered: "dapat jawaban",
    failed: "pergi tanpa jawaban",
    turned: "diminta kembali",
    start: "0 dtk",
    end: (n) => `${n} dtk`,
    at: (n) => `Detik ${n}`,
    first: "Sebanyak ini orang yang akan datang",
    old: "Percobaan terakhirmu",
  },
  oneWay: "Salah satu desain yang berhasil",
}

export const words: Record<Lang, typeof en> = { en, id }
