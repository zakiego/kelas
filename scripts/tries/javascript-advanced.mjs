// Other answers for the write steps of JavaScript Advanced: right ones that look
// different, and the mistakes each step is there to catch.
const at = (step) => `javascript/${step}`

export default {
  [at("one-at-a-time step 5")]: {
    right: [
      `for (let i = start; i < start + 2 && i < rows.length; i++) draw(rows[i])
       if (start + 2 < rows.length) setTimeout(drawFrom, 0, start + 2)`,
      `if (start >= rows.length) return
       rows.slice(start, start + 2).forEach((row) => draw(row))
       setTimeout(() => { drawFrom(start + 2) })`,
      `rows.slice(start, start + 2).map(draw)
       if (rows[start + 2]) setTimeout(() => drawFrom(start + 2), 0)`,
    ],
    wrong: [
      // All in one go
      `for (const row of rows) draw(row)`,
      // Calls itself right away instead of getting in line
      `for (const row of rows.slice(start, start + 2)) draw(row)
       if (start + 2 < rows.length) drawFrom(start + 2)`,
      `for (const row of rows.slice(start, start + 2)) draw(row)
       if (start + 2 < rows.length) setTimeout(drawFrom(start + 2), 0)`,
      // A promise goes before the click
      `for (const row of rows.slice(start, start + 2)) draw(row)
       if (start + 2 < rows.length) Promise.resolve().then(() => drawFrom(start + 2))`,
      // Never stops
      `for (const row of rows.slice(start, start + 2)) draw(row)
       setTimeout(() => drawFrom(start + 2), 0)`,
      // Forgets the rest
      `for (const row of rows.slice(start, start + 2)) draw(row)`,
      // One at a time
      `if (start < rows.length) { draw(rows[start]); setTimeout(() => drawFrom(start + 1), 0) }`,
    ],
  },
  [at("microtasks step 4")]: {
    right: [
      `if (!planned) {
         planned = true
         queueMicrotask(() => { planned = false; save() })
       }`,
      `if (planned) return
       planned = true
       const later = async () => { await null; planned = false; save() }
       later()`,
      `if (planned) return
       planned = true
       Promise.resolve().then(save).then(() => { planned = false })`,
    ],
    wrong: [
      `save()`,
      // After the next task
      `if (planned) return
       planned = true
       setTimeout(() => { planned = false; save() }, 0)`,
      // Never plans again
      `if (planned) return
       planned = true
       Promise.resolve().then(save)`,
      // Saves three times, only later
      `Promise.resolve().then(save)`,
      // Runs save right away
      `if (planned) return
       planned = true
       Promise.resolve().then(save())
       planned = false`,
    ],
  },
  [at("new-promise step 3")]: {
    right: [
      `function scanCode(shelf) {
         return new Promise((yes, no) => scan(shelf, (e, code) => (e ? no(e) : yes(code))))
       }`,
      `const scanCode = async (shelf) => {
         return await new Promise((resolve, reject) => {
           scan(shelf, (error, code) => {
             if (error !== null) return reject(error)
             resolve(code)
           })
         })
       }`,
    ],
    wrong: [
      // Nothing comes back from a callback
      `const scanCode = (shelf) => scan(shelf, (error, code) => code)`,
      `const scanCode = async (shelf) => {
         let found
         scan(shelf, (error, code) => { found = code })
         return found
       }`,
      // Never fails
      `const scanCode = (shelf) => new Promise((resolve) => {
         scan(shelf, (error, code) => resolve(code))
       })`,
      // Resolves with the function's own answer
      `const scanCode = (shelf) => new Promise((resolve) => resolve(scan(shelf, () => {})))`,
      // Nobody presses anything on an error
      `const scanCode = (shelf) => new Promise((resolve) => {
         scan(shelf, (error, code) => { if (!error) resolve(code) })
       })`,
    ],
  },
  [at("new-promise step 5")]: {
    right: [
      `const withLimit = (promise, ms) => Promise.race([
         promise,
         new Promise((_, reject) => setTimeout(() => reject(new Error("Too slow")), ms)),
       ])`,
      `function withLimit(promise, ms) {
         return new Promise(async (resolve, reject) => {
           const timer = setTimeout(() => reject(Error("Too slow")), ms)
           try { resolve(await promise) } catch (e) { reject(e) }
           clearTimeout(timer)
         })
       }`,
      `const withLimit = (promise, ms) => new Promise((resolve, reject) => {
         setTimeout(reject, ms, new Error("Too slow"))
         promise.then(resolve, reject)
       })`,
    ],
    wrong: [
      `const withLimit = (promise, ms) => promise`,
      // Waits for the promise first
      `const withLimit = async (promise, ms) => {
         const start = Date.now()
         const value = await promise
         return value
       }`,
      // The error of the promise gets lost
      `const withLimit = (promise, ms) => new Promise((resolve, reject) => {
         setTimeout(() => reject(new Error("Too slow")), ms)
         promise.then(resolve)
       })`,
      // Throws in a timer, where nobody catches it
      `const withLimit = async (promise, ms) => {
         setTimeout(() => { throw new Error("Too slow") }, ms)
         return await promise
       }`,
    ],
  },
  [at("this step 4")]: {
    right: [
      `const { fee, prices } = this
       return prices.map((price) => price + fee)`,
      `const out = []
       for (const price of this.prices) out.push(price + this.fee)
       return out`,
      `const shop = this
       return this.prices.map(function (price) { return price + shop.fee })`,
      `return this.prices.map(function (price) { return price + this.fee }, this)`,
    ],
    wrong: [
      // This is lost inside the inner function
      `return this.prices.map(function (price) { return price + this.fee })`,
      // Only right for the shop
      `return shop.prices.map((price) => price + shop.fee)`,
      `return this.prices.map((price) => price + shop.fee)`,
      `return prices.map((price) => price + fee)`,
      `this.prices.map((price) => price + this.fee)`,
    ],
  },
  [at("prototypes step 4")]: {
    right: [
      `class Cart {
         constructor() { this.list = [] }
         add(price) { this.list = [...this.list, price] }
         total() { return this.list.reduce((a, b) => a + b, 0) }
       }`,
      `class Cart {
         sum = 0
         add(price) { this.sum = this.sum + price }
         total() { return this.sum }
       }`,
      `class Cart {
         #sum = 0
         add(price) { this.#sum += price }
         total() { return this.#sum }
       }`,
    ],
    wrong: [
      // One list for everyone
      `const prices = []
       class Cart {
         add(price) { prices.push(price) }
         total() { let sum = 0; for (const p of prices) sum = sum + p; return sum }
       }`,
      // A copy of the method for every cart
      `class Cart {
         sum = 0
         add = (price) => { this.sum = this.sum + price }
         total = () => this.sum
       }`,
      `class Cart {
         static prices = []
         add(price) { this.prices.push(price) }
         total() { return 0 }
       }`,
      // Forgets this
      `class Cart {
         prices = []
         add(price) { prices.push(price) }
         total() { return 0 }
       }`,
    ],
  },
  [at("generators step 3")]: {
    right: [
      `for (let n = start; ; n++) yield n`,
      `while (true) yield start++`,
      `let n = start
       while (true) { yield n; n = n + 1 }`,
    ],
    wrong: [
      // Only the first
      `yield start
       start = start + 1`,
      // Ends too soon
      `for (let n = start; n < start + 100; n++) yield n`,
      `return start`,
      // An endless loop that never pauses
      `const all = []
       while (true) all.push(start++)
       yield all`,
      `while (true) {
         start = start + 1
         yield start
       }`,
    ],
  },
  [at("generators step 6")]: {
    right: [
      `for (let page = 1; ; page++) {
         const { items, more } = await loadPage(page)
         yield* items
         if (!more) return
       }`,
      `let page = 1
       let answer
       do {
         answer = await loadPage(page++)
         for (const name of answer.items) yield name
       } while (answer.more)`,
    ],
    wrong: [
      // Loads everything first
      `const all = []
       let page = 1, more = true
       while (more) { const a = await loadPage(page++); all.push(...a.items); more = a.more }
       yield* all`,
      // Only the first page
      `const { items } = await loadPage(1)
       for (const name of items) yield name`,
      // Hands out whole pages
      `let page = 1, more = true
       while (more) { const a = await loadPage(page++); yield a.items; more = a.more }`,
      // Forgets to wait
      `const { items } = loadPage(1)
       yield* items`,
      // Loses the last page
      `let page = 1
       while (true) {
         const { items, more } = await loadPage(page++)
         if (!more) return
         yield* items
       }`,
    ],
  },
  [at("memory step 4")]: {
    right: [
      `function onResize() { draw(name) }
       page.addEventListener("resize", onResize)
       return function () { page.removeEventListener("resize", onResize) }`,
      `const stop = new AbortController()
       page.addEventListener("resize", () => draw(name), { signal: stop.signal })
       return () => stop.abort()`,
    ],
    wrong: [
      // A new arrow is another function
      `page.addEventListener("resize", () => draw(name))
       return () => page.removeEventListener("resize", () => draw(name))`,
      // Quiet, but still there
      `let open = true
       page.addEventListener("resize", () => { if (open) draw(name) })
       return () => { open = false }`,
      // Closes right away
      `const onResize = () => draw(name)
       page.addEventListener("resize", onResize)
       return page.removeEventListener("resize", onResize)`,
      // Draws once, on opening
      `const onResize = draw(name)
       page.addEventListener("resize", onResize)
       return () => page.removeEventListener("resize", onResize)`,
    ],
  },
  [at("debounce step 2")]: {
    right: [
      `let timer = null
       return function (...values) {
         if (timer) clearTimeout(timer)
         timer = setTimeout(run, ms, ...values)
       }`,
      `let latest = 0
       return (value) => {
         latest = latest + 1
         const mine = latest
         setTimeout(() => { if (mine === latest) run(value) }, ms)
       }`,
    ],
    wrong: [
      // The timer starts over inside, so nothing is ever stopped
      `return (value) => {
         let timer
         clearTimeout(timer)
         timer = setTimeout(() => run(value), ms)
       }`,
      // Late, but every time
      `return (value) => { setTimeout(() => run(value), ms) }`,
      // A throttle that keeps the first value
      `let busy = false
       return (value) => {
         if (busy) return
         busy = true
         setTimeout(() => { busy = false; run(value) }, ms)
       }`,
      // Runs right away
      `let timer
       return (value) => {
         clearTimeout(timer)
         timer = setTimeout(run(value), ms)
       }`,
      // Doesn't wait for the pause
      `let last = -Infinity
       return (value) => { if (Date.now() - last > ms) run(value); last = Date.now() }`,
    ],
  },
  [at("cache step 2")]: {
    right: [
      `const notes = {}
       return (q) => {
         if (!(q in notes)) notes[q] = work(q)
         return notes[q]
       }`,
      `const notes = new Map()
       return function (q) {
         if (notes.has(q)) return notes.get(q)
         const answer = work(q)
         notes.set(q, answer)
         return answer
       }`,
    ],
    wrong: [
      `let last
let answer
return (q) => {
  if (q !== last) {
    last = q
    answer = work(q)
  }
  return answer
}`,
      `let note
return (q) => {
  if (note?.q === q) return note.a
  note = { q, a: work(q) }
  return note.a
}`,
      `return (q) => work(q)`,
      // 0 and undefined look like no note
      `const notes = new Map()
       return (q) => {
         if (!notes.get(q)) notes.set(q, work(q))
         return notes.get(q)
       }`,
      `const notes = new Map()
       return (q) => {
         const answer = notes.get(q) ?? work(q)
         notes.set(q, answer)
         return answer
       }`,
      // Starts over with every question
      `return (q) => {
         const notes = new Map()
         if (!notes.has(q)) notes.set(q, work(q))
         return notes.get(q)
       }`,
      // Keeps one answer for all questions
      `let done = false, answer
       return (q) => {
         if (!done) { answer = work(q); done = true }
         return answer
       }`,
    ],
  },
  [at("cache step 4")]: {
    right: [
      `const known = notes.get(id)
       if (known) return known
       const answer = loadOrder(id).catch((error) => {
         notes.delete(id)
         throw error
       })
       notes.set(id, answer)
       return answer`,
      `if (!notes.has(id)) {
         const ask = async () => {
           try { return await loadOrder(id) }
           catch (error) { notes.delete(id); throw error }
         }
         notes.set(id, ask())
       }
       return notes.get(id)`,
    ],
    wrong: [
      `return loadOrder(id)`,
      // The failure stays
      `if (!notes.has(id)) notes.set(id, loadOrder(id))
       return notes.get(id)`,
      // Two at once ask twice
      `if (notes.has(id)) return Promise.resolve(notes.get(id))
       return loadOrder(id).then((order) => { notes.set(id, order); return order })`,
      // Swallows the error
      `if (!notes.has(id)) notes.set(id, loadOrder(id).catch(() => { notes.delete(id) }))
       return notes.get(id)`,
      // Forgets everything
      `const answer = loadOrder(id)
       notes.set(id, answer)
       answer.catch(() => {}).then(() => notes.delete(id))
       return answer`,
    ],
  },
  [at("cache step 5")]: {
    right: [
      `if (!notes.has(id) || Date.now() - notes.get(id).at >= 60000) {
         notes.set(id, { price: await loadPrice(id), at: Date.now() })
       }
       return notes.get(id).price`,
      `const note = notes.get(id)
       if (note && note.until > Date.now()) return note.price
       const price = await loadPrice(id)
       notes.set(id, { price, until: Date.now() + 60_000 })
       return price`,
      `if (!notes.has(id)) {
         notes.set(id, await loadPrice(id))
         setTimeout(() => notes.delete(id), 60000)
       }
       return notes.get(id)`,
    ],
    wrong: [
      `const note = notes.get(id)
if (note && Date.now() - note.at <= 60000) return note.price
const price = await loadPrice(id)
notes.set(id, { price: price, at: Date.now() })
return price`,
      `return await loadPrice(id)`,
      // Never throws it away
      `if (!notes.has(id)) notes.set(id, await loadPrice(id))
       return notes.get(id)`,
      // One time for all prices
      `if (notes.has("at") && Date.now() - notes.get("at") < 60000) return notes.get("price")
       const price = await loadPrice(id)
       notes.set("price", price); notes.set("at", Date.now())
       return price`,
      // Every look makes it young again
      `const note = notes.get(id)
       if (note && Date.now() - note.at < 60000) { note.at = Date.now(); return note.price }
       const price = await loadPrice(id)
       notes.set(id, { price, at: Date.now() })
       return price`,
      // Seconds instead of milliseconds
      `const note = notes.get(id)
       if (note && Date.now() - note.at < 60) return note.price
       const price = await loadPrice(id)
       notes.set(id, { price, at: Date.now() })
       return price`,
    ],
  },
  [at("cancel step 3")]: {
    right: [
      `latest = text
       find(text).then((found) => { if (latest === text) console.log(found) })`,
      `latest = text
       const results = await find(text)
       if (text !== latest) return
       console.log(results)`,
      `const mine = {}
       latest = mine
       const results = await find(text)
       if (mine === latest) console.log(results)`,
    ],
    wrong: [
      `console.log(await find(text))`,
      // Says it's the newest only when it lands
      `const results = await find(text)
       latest = text
       if (text === latest) console.log(results)`,
      // Checks before the wait
      `latest = text
       if (text === latest) console.log(await find(text))`,
      `if (text === latest) console.log(await find(text))`,
    ],
  },
  [at("cancel step 4")]: {
    right: [
      `button.abort()
       const mine = new AbortController()
       button = mine
       await find(text, mine.signal)
         .then((r) => console.log(r))
         .catch((e) => { if (e.name !== "AbortError") console.log("Sorry") })`,
      `button.abort()
       button = new AbortController()
       const { signal } = button
       try {
         const results = await find(text, signal)
         console.log(results)
       } catch {
         if (!signal.aborted) console.log("Sorry")
       }`,
    ],
    wrong: [
      // The same button, already pressed
      `button.abort()
       try { console.log(await find(text, button.signal)) }
       catch (error) { if (error.name !== "AbortError") console.log("Sorry") }`,
      // Never stops anything
      `button = new AbortController()
       try { console.log(await find(text, button.signal)) }
       catch (error) { if (error.name !== "AbortError") console.log("Sorry") }`,
      // Nobody catches the stop
      `button.abort()
       button = new AbortController()
       console.log(await find(text, button.signal))`,
      // Says sorry for a search it stopped itself
      `button.abort()
       button = new AbortController()
       try { console.log(await find(text, button.signal)) } catch { console.log("Sorry") }`,
      // Hides real problems
      `button.abort()
       button = new AbortController()
       try { console.log(await find(text, button.signal)) } catch {}`,
      // Hands over the button instead of the wire
      `button.abort()
       button = new AbortController()
       try { console.log(await find(text)) }
       catch (error) { if (error.name !== "AbortError") console.log("Sorry") }`,
    ],
  },
  [at("checkpoint-advanced step 2")]: {
    right: [
      `const pause = () => new Promise((resolve) => setTimeout(resolve))
       let rest = names
       while (rest.length) {
         yield rest.slice(0, 2).filter((n) => n.includes(text))
         rest = rest.slice(2)
         await pause()
       }`,
      `for (let i = 0; i < names.length; i += 2) {
         if (i > 0) await new Promise((resolve) => setTimeout(resolve, 0))
         const found = []
         for (const name of names.slice(i, i + 2)) if (name.includes(text)) found.push(name)
         yield found
       }`,
    ],
    wrong: [
      `yield names.filter((name) => name.includes(text))`,
      // A note goes before the key press
      `for (let i = 0; i < names.length; i = i + 2) {
         yield names.slice(i, i + 2).filter((name) => name.includes(text))
         await null
       }`,
      // Waits only at the end
      `for (let i = 0; i < names.length; i = i + 2) {
         yield names.slice(i, i + 2).filter((name) => name.includes(text))
       }
       await new Promise((resolve) => setTimeout(resolve, 0))`,
      // Sets a timer but doesn't wait for it
      `for (let i = 0; i < names.length; i = i + 2) {
         yield names.slice(i, i + 2).filter((name) => name.includes(text))
         setTimeout(() => {}, 0)
       }`,
      // Gives everything back at the end
      `const found = []
       for (let i = 0; i < names.length; i = i + 2) {
         found.push(...names.slice(i, i + 2).filter((name) => name.includes(text)))
         await new Promise((resolve) => setTimeout(resolve, 0))
       }
       return found`,
      // Loses the last one
      `for (let i = 0; i + 2 <= names.length; i = i + 2) {
         yield names.slice(i, i + 2).filter((name) => name.includes(text))
         await new Promise((resolve) => setTimeout(resolve, 0))
       }`,
    ],
  },
  [at("checkpoint-advanced step 3")]: {
    right: [
      `open() {
         this.stop = new AbortController()
         page.addEventListener("key", (key) => this.type(key), { signal: this.stop.signal })
       }
       close() { this.stop.abort() }`,
      `onKey = this.type.bind(this)
       open() { page.addEventListener("key", this.onKey) }
       close() { page.removeEventListener("key", this.onKey) }`,
      `open() {
         this.onKey = (key) => this.type(key)
         page.addEventListener("key", this.onKey)
       }
       close() { page.removeEventListener("key", this.onKey) }`,
    ],
    wrong: [
      // The page is this, not the box
      `open() { page.addEventListener("key", this.type) }
       close() { page.removeEventListener("key", this.type) }`,
      // Two binds are two functions
      `open() { page.addEventListener("key", this.type.bind(this)) }
       close() { page.removeEventListener("key", this.type.bind(this)) }`,
      `open() { page.addEventListener("key", (key) => this.type(key)) }
       close() { page.removeEventListener("key", (key) => this.type(key)) }`,
      // Still on the page, only quiet
      `isOpen = false
       started = false
       open() {
         this.isOpen = true
         if (this.started) return
         this.started = true
         page.addEventListener("key", (key) => { if (this.isOpen) this.type(key) })
       }
       close() { this.isOpen = false }`,
    ],
  },
  [at("checkpoint-advanced step 4")]: {
    right: [
      `const ask = (text) => {
         const known = notes.get(text)
         if (known) return known
         const fresh = find(text).catch((error) => { notes.delete(text); throw error })
         notes.set(text, fresh)
         return fresh
       }
       const priceChanged = () => notes.clear()`,
      `async function ask(text) {
         if (!notes.has(text)) notes.set(text, find(text))
         try { return await notes.get(text) }
         catch (error) { notes.delete(text); throw error }
       }
       function priceChanged() { for (const key of [...notes.keys()]) notes.delete(key) }`,
    ],
    wrong: [
      // The second question comes before the first answer
      `async function ask(text) {
         if (!notes.has(text)) notes.set(text, await find(text))
         return notes.get(text)
       }
       function priceChanged() { notes.clear() }`,
      // A failure stays forever
      `function ask(text) {
         if (!notes.has(text)) notes.set(text, find(text))
         return notes.get(text)
       }
       function priceChanged() { notes.clear() }`,
      // Old prices stay
      `function ask(text) {
         if (!notes.has(text)) {
           notes.set(text, find(text))
           notes.get(text).catch(() => notes.delete(text))
         }
         return notes.get(text)
       }
       function priceChanged() {}`,
      `function ask(text) { return find(text) }
       function priceChanged() {}`,
    ],
  },
  [at("checkpoint-advanced step 5")]: {
    right: [
      `const later = debounce((text) => {
         const mine = new AbortController()
         button = mine
         find(text, mine.signal)
           .then((r) => console.log(r))
           .catch(() => { if (!mine.signal.aborted) console.log("Sorry") })
       }, 300)
       const onType = (text) => { button.abort(); later(text) }`,
      `async function show(text) {
         try { console.log(await find(text, button.signal)) }
         catch (e) { if (e.name === "AbortError") return; console.log("Sorry") }
       }
       const slowShow = debounce(show, 300)
       function onType(text) {
         button.abort()
         button = new AbortController()
         slowShow(text)
       }`,
    ],
    wrong: [
      // An old answer can still land during the pause
      `const onType = debounce(async (text) => {
         button.abort()
         button = new AbortController()
         try { console.log(await find(text, button.signal)) }
         catch (e) { if (e.name !== "AbortError") console.log("Sorry") }
       }, 300)`,
      // Asks for every letter
      `const onType = async (text) => {
         button.abort()
         button = new AbortController()
         try { console.log(await find(text, button.signal)) }
         catch (e) { if (e.name !== "AbortError") console.log("Sorry") }
       }`,
      // A new debounce every time
      `const onType = (text) => {
         button.abort()
         button = new AbortController()
         debounce(async (t) => {
           try { console.log(await find(t, button.signal)) }
           catch (e) { if (e.name !== "AbortError") console.log("Sorry") }
         }, 300)(text)
       }`,
      // Shows old results
      `const onType = debounce(async (text) => {
         console.log(await find(text))
       }, 300)`,
      // Says sorry when it stopped the search itself
      `const later = debounce(async (text) => {
         button = new AbortController()
         try { console.log(await find(text, button.signal)) } catch { console.log("Sorry") }
       }, 300)
       function onType(text) { button.abort(); later(text) }`,
    ],
  },
}
