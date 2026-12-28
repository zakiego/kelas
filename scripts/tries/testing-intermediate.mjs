// Tests that people write for the steps of Testing Intermediate: good ones, and the
// ones that don't wait, don't look or lean on luck.
const at = (step) => `testing/${step}`

export default {
  [at("wait-for-it step 3")]: {
    right: [
      `test("31", () => totalOf(7).then((total) => { expect(total).toBe(31) }))`,
      `test("31", async () => {
         const total = await totalOf(7)
         expect(total).toEqual(31)
       })`,
      `test("31", async () => { await expect(totalOf(7)).resolves.toBe(31) })`,
    ],
    wrong: [
      // Signed too soon
      `test("31", () => { totalOf(7).then((total) => { expect(total).toBe(31) }) })`,
      `test("31", async () => { expect(totalOf(7)).toBe(31) })`,
      `test("31", async () => { await totalOf(7) })`,
      `test("31", () => { expect(await totalOf(7)).toBe(31) })`,
      `test("23", async () => { expect(await totalOf(7)).toBe(23) })`,
    ],
  },
  [at("wait-for-it step 5")]: {
    right: [
      `test("yes", async () => { expect(await pay(50, 50)).toBe(0) })
       test("no", async () => { await expect(pay(1, 2)).rejects.toThrow(/not enough/i) })`,
      `test("yes", async () => { await expect(pay(9, 9)).resolves.toBe(0) })
       test("no", () => expect(pay(1, 2)).rejects.toThrow("Not enough money"))`,
    ],
    wrong: [
      `test("yes", async () => { expect(await pay(100, 30)).toBe(70) })`,
      // Right, but nobody waits
      `test("yes", async () => { expect(await pay(100, 100)).toBe(0) })
       test("no", () => { expect(pay(1, 2)).rejects.toThrow("Not enough money") })`,
      // Never spends the last coin
      `test("yes", async () => { expect(await pay(100, 30)).toBe(70) })
       test("no", async () => { await expect(pay(1, 2)).rejects.toThrow("Not enough money") })`,
      // Any error is fine
      `test("yes", async () => { expect(await pay(100, 30)).toBe(70) })
       test("no", async () => { await expect(pay(1, 2)).rejects.toThrow() })`,
      // Nobody gets into the catch
      `test("yes", async () => { expect(await pay(100, 30)).toBe(70) })
       test("no", async () => {
         try { await pay(1, 2) } catch (error) { expect(error.message).toBe("Not enough money") }
       })`,
      // It doesn't throw, it hands over a ticket
      `test("yes", async () => { expect(await pay(100, 30)).toBe(70) })
       test("no", async () => { expect(() => pay(1, 2)).toThrow("Not enough money") })`,
      `test("no", async () => { await expect(pay(1, 2)).rejects.toThrow("Not enough money") })`,
    ],
  },
  [at("pass-it-in step 3")]: {
    right: [
      `export function welcome({ name, email }, send) {
         send(email, "Hi " + name)
       }`,
      `export const welcome = (user, post) => { post(user.email, \`Hi \${user.name}\`) }`,
    ],
    wrong: [
      // Always the same person
      `export const welcome = (user, send) => send("ana@mail.com", "Hi Ana")`,
      `const welcome = (user, send) => send(user.email, \`Hi \${user.name}\`)`,
      `export const welcome = (user, send) => send(\`Hi \${user.name}\`, user.email)`,
      `export const welcome = (user) => sendMail(user.email, \`Hi \${user.name}\`)`,
      `export const welcome = (user, send) => send`,
    ],
  },
  [at("pass-it-in step 4")]: {
    right: [
      `test("late", () => {
         let sent = ""
         const send = (to, text) => { sent = sent + to + text + " " }
         remind([{ email: "a", paid: false }, { email: "b", paid: false }, { email: "c", paid: true }], send)
         expect(sent).toBe("aPlease pay bPlease pay ")
       })`,
      `test("late", () => {
         const bag = []
         remind([{ email: "c", paid: true }, { email: "a", paid: false }, { email: "b", paid: false }], (to, text) => { bag.push({ to, text }) })
         expect(bag).toEqual([{ to: "a", text: "Please pay" }, { to: "b", text: "Please pay" }])
       })`,
    ],
    wrong: [
      // Nobody who paid
      `test("late", () => {
         const bag = []
         remind([{ email: "a", paid: false }, { email: "b", paid: false }], (to) => bag.push(to))
         expect(bag).toEqual(["a", "b"])
       })`,
      // Only one
      `test("late", () => {
         const bag = []
         remind([{ email: "a", paid: false }, { email: "b", paid: true }], (to) => bag.push(to))
         expect(bag).toEqual(["a"])
       })`,
      // Doesn't see the second mail
      `test("late", () => {
         const bag = []
         remind([{ email: "a", paid: false }, { email: "b", paid: false }, { email: "c", paid: true }], (to) => bag.push(to))
         expect(bag).toContain("a")
         expect(bag).toContain("b")
         expect(bag).not.toContain("c")
       })`,
      `test("nobody", () => {
         const bag = []
         remind([], (to) => bag.push(to))
         expect(bag).toEqual([])
       })`,
    ],
  },
  [at("ask-the-stand-in step 2")]: {
    right: [
      `const make = () => ({ save: vi.fn(), tell: vi.fn() })
       test("good", () => {
         const out = make()
         placeOrder({ name: "Budi", items: [1] }, out)
         expect(out.save).toHaveBeenCalledOnce()
         expect(out.tell.mock.calls).toEqual([["Order for Budi"]])
       })
       test("empty", () => {
         const out = make()
         expect(placeOrder({ name: "Budi", items: [] }, out)).toBe(false)
         expect(out.save).toHaveBeenCalledTimes(0)
         expect(out.tell).toHaveBeenCalledTimes(0)
       })`,
      `test("both", () => {
         const calls = []
         const out = { save: (o) => calls.push(o.name), tell: (text) => calls.push(text) }
         expect(placeOrder({ name: "A", items: [] }, out)).toBeFalsy()
         expect(calls).toEqual([])
         placeOrder({ name: "A", items: [1] }, out)
         expect(calls).toHaveLength(2)
         expect(calls).toContain("Order for A")
       })`,
    ],
    wrong: [
      // Was there a call at all
      `test("good", () => {
         const save = vi.fn(), tell = vi.fn()
         placeOrder({ name: "Ana", items: [1] }, { save, tell })
         expect(save).toHaveBeenCalled()
         expect(tell).toHaveBeenCalled()
       })`,
      // Leans on the order of the two
      `test("good", () => {
         const seen = []
         placeOrder({ name: "Ana", items: [1] }, { save: () => seen.push("save"), tell: () => seen.push("tell") })
         expect(seen).toEqual(["save", "tell"])
       })`,
      `test("empty", () => {
         const save = vi.fn(), tell = vi.fn()
         placeOrder({ name: "Ana", items: [] }, { save, tell })
         expect(save).not.toHaveBeenCalled()
         expect(tell).not.toHaveBeenCalled()
       })`,
      // Asks what came back, not the stand-ins
      `test("true", () => { expect(placeOrder({ name: "Ana", items: [1] }, { save: vi.fn(), tell: vi.fn() })).toBe(true) })
       test("false", () => { expect(placeOrder({ name: "Ana", items: [] }, { save: vi.fn(), tell: vi.fn() })).toBe(false) })`,
    ],
  },
  [at("order-a-storm step 2")]: {
    right: [
      `test("good", async () => {
         const load = async (id) => ({ name: \`user \${id}\` })
         expect(await greeting(3, load)).toBe("Hi user 3")
       })
       test("bad", async () => {
         const load = async () => { throw new Error("Down") }
         await expect(greeting(3, load)).resolves.toBe("Hi there")
       })`,
      `test("both", async () => {
         const load = vi.fn()
         load.mockResolvedValueOnce({ name: "Ana" })
         load.mockRejectedValueOnce(new Error("Down"))
         expect(await greeting(9, load)).toBe("Hi Ana")
         expect(await greeting(9, load)).toBe("Hi there")
         expect(load).toHaveBeenLastCalledWith(9)
       })`,
    ],
    wrong: [
      // Only sunny days
      `test("good", async () => {
         const load = vi.fn().mockResolvedValue({ name: "Ana" })
         expect(await greeting(7, load)).toBe("Hi Ana")
         expect(load).toHaveBeenCalledWith(7)
       })`,
      `test("bad", async () => {
         expect(await greeting(7, vi.fn().mockRejectedValue(new Error("Down")))).toBe("Hi there")
       })`,
      // Doesn't look at the id
      `test("good", async () => { expect(await greeting(7, vi.fn().mockResolvedValue({ name: "Ana" }))).toBe("Hi Ana") })
       test("bad", async () => { expect(await greeting(7, vi.fn().mockRejectedValue(new Error("Down")))).toBe("Hi there") })`,
      `test("bad", async () => {
         await expect(greeting(7, vi.fn().mockRejectedValue(new Error("Down")))).rejects.toThrow("Down")
       })`,
    ],
  },
  [at("order-a-storm step 4")]: {
    right: [
      `test("works", async () => {
         const save = vi.fn().mockResolvedValue(1)
         await saveSafe(order, save)
         expect(save.mock.calls).toHaveLength(1)
       })
       test("shaky", async () => {
         const save = vi.fn().mockRejectedValueOnce(new Error("Busy")).mockResolvedValueOnce("ok")
         await expect(saveSafe(order, save)).resolves.toBe("ok")
       })
       test("down", async () => {
         const save = vi.fn(async () => { throw new Error("Down") })
         await expect(saveSafe(order, save)).rejects.toThrow()
         expect(save).toHaveBeenCalledTimes(2)
       })`,
      `test("all", async () => {
         let tries = 0
         const fail = async () => { tries = tries + 1; throw new Error("no") }
         await expect(saveSafe(order, fail)).rejects.toThrow("no")
         expect(tries).toBe(2)
         let saved = 0
         await saveSafe(order, async () => { saved = saved + 1 })
         expect(saved).toBe(1)
       })`,
    ],
    wrong: [
      `test("works", async () => {
         const save = vi.fn().mockResolvedValue("saved")
         expect(await saveSafe(order, save)).toBe("saved")
       })`,
      `test("shaky", async () => {
         const save = vi.fn().mockRejectedValueOnce(new Error("Busy")).mockResolvedValue("saved")
         expect(await saveSafe(order, save)).toBe("saved")
         expect(save).toHaveBeenCalledTimes(2)
       })`,
      // Forgets how often
      `test("works", async () => {
         const save = vi.fn().mockResolvedValue("saved")
         await saveSafe(order, save)
         expect(save).toHaveBeenCalledTimes(1)
       })
       test("down", async () => {
         await expect(saveSafe(order, vi.fn().mockRejectedValue(new Error("Down")))).rejects.toThrow("Down")
       })`,
      // Doesn't wait for the no
      `test("down", () => {
         const save = vi.fn().mockRejectedValue(new Error("Down"))
         saveSafe(order, save).catch((error) => { expect(error.message).toBe("Down") })
       })`,
    ],
  },
  [at("turn-the-clock step 2")]: {
    right: [
      `test.each([[0, true], [15 * MINUTE - 1, true], [15 * MINUTE, false], [99 * MINUTE, false]])("%i %s", (age, want) => {
         expect(isValid({ at: 77 * MINUTE }, 77 * MINUTE + age)).toBe(want)
       })`,
      `test("both", () => {
         const now = Date.now()
         expect(isValid({ at: now - 14 * MINUTE }, now)).toBe(true)
         expect(isValid({ at: now - 15 * MINUTE }, now)).toBe(false)
       })`,
    ],
    wrong: [
      // Starts at 0
      `test("both", () => {
         expect(isValid({ at: 0 }, 15 * MINUTE - 1)).toBe(true)
         expect(isValid({ at: 0 }, 15 * MINUTE)).toBe(false)
       })`,
      // Nowhere near the edge
      `test("both", () => {
         expect(isValid({ at: 5000 }, 5000 + MINUTE)).toBe(true)
         expect(isValid({ at: 5000 }, 5000 + 60 * MINUTE)).toBe(false)
       })`,
      `test("over", () => { expect(isValid({ at: 5000 }, 5000 + 15 * MINUTE)).toBe(false) })`,
      `test("over", () => { expect(isValid({ at: 5000 }, 5000 + 15 * MINUTE)).toBe(true) })`,
    ],
  },
  [at("turn-the-clock step 4")]: {
    right: [
      `const MINUTE = 60 * 1000
       test("not yet", () => {
         const session = startSession()
         vi.advanceTimersByTime(29 * MINUTE)
         expect(session.isOver()).toBe(false)
       })
       test("over", () => {
         const session = startSession()
         vi.advanceTimersByTime(30 * MINUTE)
         expect(session.isOver()).toBe(true)
       })`,
      `test.each([[1799999, false], [1800000, true]])("%i %s", (ms, want) => {
         const { isOver } = startSession()
         vi.advanceTimersByTime(ms)
         expect(isOver()).toBe(want)
       })`,
    ],
    wrong: [
      // Really waits
      `test("over", async () => {
         vi.useRealTimers()
         const session = startSession()
         await new Promise((done) => setTimeout(done, 30 * 60 * 1000))
         expect(session.isOver()).toBe(true)
       })`,
      `test("over", () => {
         const session = startSession()
         vi.advanceTimersByTime(60 * 60 * 1000)
         expect(session.isOver()).toBe(true)
       })`,
      `test("just started", () => { expect(startSession().isOver()).toBe(false) })`,
      // Turned before it started
      `test("over", () => {
         vi.advanceTimersByTime(30 * 60 * 1000)
         expect(startSession().isOver()).toBe(true)
       })`,
    ],
  },
  [at("timers step 2")]: {
    right: [
      `test("hides", () => {
         const seen = []
         showMessage("Hi", { show: (t) => seen.push(t), hide: () => seen.push("gone") })
         vi.advanceTimersByTime(2999)
         expect(seen).toEqual(["Hi"])
         vi.advanceTimersByTime(1)
         expect(seen).toEqual(["Hi", "gone"])
         vi.advanceTimersByTime(99999)
         expect(seen).toEqual(["Hi", "gone"])
       })`,
      `test("shows", () => {
         const show = vi.fn()
         showMessage("Hi", { show, hide: () => {} })
         expect(show).toHaveBeenCalledWith("Hi")
       })
       test("hides", () => {
         const hide = vi.fn()
         showMessage("Hi", { show: () => {}, hide })
         vi.advanceTimersByTime(2999)
         expect(hide).not.toHaveBeenCalled()
         vi.advanceTimersByTime(10000)
         expect(hide).toHaveBeenCalledOnce()
       })`,
    ],
    wrong: [
      `test("hides", () => {
         const show = vi.fn(), hide = vi.fn()
         showMessage("Hi", { show, hide })
         vi.advanceTimersByTime(3000)
         expect(show).toHaveBeenCalledWith("Hi")
         expect(hide).toHaveBeenCalledTimes(1)
       })`,
      // Forgets to turn the clock
      `test("hides", () => {
         const show = vi.fn(), hide = vi.fn()
         showMessage("Hi", { show, hide })
         expect(hide).toHaveBeenCalledTimes(1)
       })`,
      `test("stays", () => {
         const show = vi.fn(), hide = vi.fn()
         showMessage("Hi", { show, hide })
         expect(show).toHaveBeenCalled()
         expect(hide).not.toHaveBeenCalled()
       })`,
    ],
  },
  [at("timers step 4")]: {
    right: [
      `test("in time", async () => {
         const slow = () => new Promise((done) => setTimeout(() => done("tea"), 2999))
         const answer = inTime(slow)
         await vi.advanceTimersByTimeAsync(2999)
         expect(await answer).toBe("tea")
       })
       test("too late", async () => {
         const answer = inTime(() => new Promise(() => {}))
         vi.advanceTimersByTime(3000)
         expect(await answer).toBe("Too slow")
       })`,
      `test("both", async () => {
         expect(await inTime(async () => 1)).toBe(1)
         const late = expect(inTime(() => new Promise(() => {}))).resolves.toBe("Too slow")
         await vi.advanceTimersByTimeAsync(3000)
         await late
       })`,
    ],
    wrong: [
      // Nobody turns the clock
      `test("too late", async () => {
         expect(await inTime(() => new Promise(() => {}))).toBe("Too slow")
       })`,
      `test("in time", async () => { expect(await inTime(async () => "tea")).toBe("tea") })`,
      `test("too late", async () => {
         const answer = inTime(() => new Promise(() => {}))
         await vi.advanceTimersByTimeAsync(3000)
         expect(await answer).toBe("Too slow")
       })`,
      `test("in time", async () => { expect(await inTime(async () => "tea")).toBe("tea") })
       test("too late", async () => {
         const answer = inTime(() => new Promise(() => {}))
         await vi.advanceTimersByTimeAsync(60000)
         expect(await answer).toBe("Too slow")
       })`,
    ],
  },
  [at("where-parts-meet step 3")]: {
    right: [
      `test("dollars", () => {
         expect(checkout([{ price: 1 }, { price: 2 }, { price: 3 }])).toEqual({ dollars: 6 })
       })`,
      `test.each([[[5, 5], 10], [[7, 1], 8]])("%s", (prices, want) => {
         expect(checkout(prices.map((price) => ({ price }))).dollars).toBe(want)
       })`,
    ],
    wrong: [
      // Says the mistake is right
      `test("dollars", () => { expect(checkout([{ price: 12 }, { price: 8 }]).dollars).toBe(0.2) })`,
      // Only one thing
      `test("dollars", () => { expect(checkout([{ price: 20 }]).dollars).toBe(20) })`,
      `test("empty", () => { expect(checkout([]).dollars).toBe(0) })`,
      // Red for another reason
      `test("cents", () => { expect(checkout([{ price: 12 }, { price: 8 }]).cents).toBe(2000) })`,
    ],
  },
  [at("sometimes-red step 3")]: {
    right: [
      `beforeEach(clear)`,
      `beforeEach(async () => { await clear() })`,
      `beforeEach(() => clear)`,
    ],
    wrong: [
      // Once is not enough
      `clear()`,
      `beforeEach(clear())`,
      `beforeEach(() => { count() })`,
    ],
  },
  [at("checkpoint-intermediate step 2")]: {
    right: [
      `afterEach(() => {
  vi.restoreAllMocks()
})
test("exactly 10 minutes", () => {
  const now = vi.spyOn(Date, "now").mockReturnValue(0)
  const booking = hold("a")
  now.mockReturnValue(599999)
  expect(booking.isFree()).toBe(false)
  now.mockReturnValue(600000)
  expect(booking.isFree()).toBe(true)
})`,
      `test("10 minutes", () => {
         vi.useFakeTimers()
         const { isFree } = hold("x")
         vi.advanceTimersByTime(599999)
         expect(isFree()).toBe(false)
         vi.advanceTimersByTime(1)
         expect(isFree()).toBe(true)
         vi.useRealTimers()
       })`,
      `beforeEach(() => vi.useFakeTimers())
       afterEach(() => vi.useRealTimers())
       test.each([[599999, false], [600000, true]])("%i %s", (ms, free) => {
         const booking = hold("x")
         vi.advanceTimersByTime(ms)
         expect(booking.isFree()).toBe(free)
       })`,
    ],
    wrong: [
      // Nobody swapped the clock
      `test("10 minutes", () => {
         const booking = hold("x")
         vi.advanceTimersByTime(600000)
         expect(booking.isFree()).toBe(true)
       })`,
      `test("10 minutes", async () => {
         const booking = hold("x")
         await new Promise((done) => setTimeout(done, 600000))
         expect(booking.isFree()).toBe(true)
       })`,
      `test("an hour", () => {
         vi.useFakeTimers()
         const booking = hold("x")
         expect(booking.isFree()).toBe(false)
         vi.advanceTimersByTime(3600000)
         expect(booking.isFree()).toBe(true)
       })`,
      `test("10 minutes", () => {
         vi.useFakeTimers()
         const booking = hold("x")
         vi.advanceTimersByTime(600000)
         expect(booking.isFree()).toBe(true)
       })`,
    ],
  },
  [at("checkpoint-intermediate step 3")]: {
    right: [
      `test("yes", async () => {
         const charge = vi.fn(async () => {}), send = vi.fn()
         await confirm(booking, { charge, send })
         expect(charge.mock.calls).toEqual([["4242", 30]])
         expect(send).toHaveBeenCalledExactlyOnceWith("budi@mail.com", expect.stringContaining("red bike"))
       })
       test("no", async () => {
         const charge = vi.fn().mockRejectedValue(new Error("Refused")), send = vi.fn()
         await expect(confirm(booking, { charge, send })).rejects.toThrow()
         expect(send).toHaveBeenCalledTimes(0)
       })`,
      `test("both", async () => {
         const mails = []
         const send = (to) => mails.push(to)
         let charged = 0
         await expect(confirm(booking, { charge: async () => { throw new Error("no") }, send })).rejects.toThrow("no")
         expect(mails).toEqual([])
         await confirm(booking, { charge: async (card, price) => { charged = charged + price }, send })
         expect(charged).toBe(30)
         expect(mails).toEqual(["budi@mail.com"])
       })`,
    ],
    wrong: [
      `test("yes", async () => {
         const charge = vi.fn().mockResolvedValue(1), send = vi.fn()
         await confirm(booking, { charge, send })
         expect(charge).toHaveBeenCalledTimes(1)
         expect(send).toHaveBeenCalledWith("budi@mail.com", "Enjoy your red bike")
       })`,
      // Nobody asks send
      `test("yes", async () => {
         const charge = vi.fn().mockResolvedValue(1), send = vi.fn()
         await confirm(booking, { charge, send })
         expect(charge).toHaveBeenCalledTimes(1)
         expect(send).toHaveBeenCalledTimes(1)
       })
       test("no", async () => {
         const charge = vi.fn().mockRejectedValue(new Error("Refused"))
         await expect(confirm(booking, { charge, send: vi.fn() })).rejects.toThrow("Refused")
       })`,
      // The error can get lost
      `test("yes", async () => {
         const charge = vi.fn().mockResolvedValue(1), send = vi.fn()
         await confirm(booking, { charge, send })
         expect(charge).toHaveBeenCalledTimes(1)
         expect(send).toHaveBeenCalledWith("budi@mail.com", "Enjoy your red bike")
       })
       test("no", async () => {
         const charge = vi.fn().mockRejectedValue(new Error("Refused")), send = vi.fn()
         try { await confirm(booking, { charge, send }) } catch (error) {}
         expect(send).not.toHaveBeenCalled()
       })`,
    ],
  },
  [at("checkpoint-intermediate step 4")]: {
    right: [
      `export const remindLate = (bookings, now, send) =>
         Promise.all(
           bookings
             .filter((b) => !b.paid && now - b.at >= 600000)
             .map((b) => send(b.email, "Your bike is free again").catch(() => {}))
         )`,
      `const TEN = 10 * 60 * 1000
       const isLate = (b, now) => !b.paid && b.at + TEN <= now
       export async function remindLate(bookings, now, send) {
         for (const b of bookings) {
           if (isLate(b, now)) {
             try { await send(b.email, "Your bike is free again") } catch {}
           }
         }
       }`,
    ],
    wrong: [
      // Stops at the first bad address
      `export async function remindLate(bookings, now, send) {
         for (const { email, at, paid } of bookings) {
           if (!paid && now - at >= 600000) await send(email, "Your bike is free again")
         }
       }`,
      `export async function remindLate(bookings, now, send) {
         try {
           for (const { email, at, paid } of bookings) {
             if (!paid && now - at >= 600000) await send(email, "Your bike is free again")
           }
         } catch (error) {}
       }`,
      // The error comes when the try is over
      `export async function remindLate(bookings, now, send) {
         for (const { email, at, paid } of bookings) {
           try {
             if (!paid && now - at >= 600000) send(email, "Your bike is free again")
           } catch (error) {}
         }
       }`,
      // Done before the mails are
      `export async function remindLate(bookings, now, send) {
         bookings.forEach(async ({ email, at, paid }) => {
           if (!paid && now - at >= 600000) await send(email, "Your bike is free again").catch(() => {})
         })
       }`,
      // Looks at the clock itself
      `export async function remindLate(bookings, now, send) {
         for (const { email, at, paid } of bookings) {
           if (!paid && Date.now() - at >= 600000) await send(email, "Your bike is free again").catch(() => {})
         }
       }`,
      `export async function remindLate(bookings, now, send) {
         for (const { email, paid } of bookings) {
           if (!paid) await send(email, "Your bike is free again").catch(() => {})
         }
       }`,
    ],
  },
}
