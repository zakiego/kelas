// Tests that people write for the steps of Testing: good ones, and the ones that let a
// mistake through or complain about code that works.
const at = (step) => `testing/${step}`

export default {
  [at("first-test step 2")]: {
    right: [
      `test("80", () => {
         const got = shipping(80)
         expect(got).toEqual(0)
       })`,
      `test("free", function () { expect(shipping(80) === 0).toBe(true) })`,
    ],
    wrong: [
      `test("a big order", () => { shipping(80) })`,
      `test("a big order", () => { expect(shipping(80)) })`,
      `test("a big order", () => { expect(shipping(80)).toBe("0") })`,
      // Outside a test
      `expect(shipping(80)).toBe(0)`,
      // Only a name
      `test("a big order ships for free")`,
      `test("a small order", () => { expect(shipping(20)).toBe(5) })`,
    ],
  },
  [at("first-test step 4")]: {
    right: [
      `test("both", () => {
         expect(shipping(100)).toBe(0)
         expect(shipping(1)).toBe(5)
       })`,
      `test("free from 50", () => { expect(shipping(50)).toBe(0) })
       test("49 pays", () => { expect(shipping(49)).toBe(5) })`,
    ],
    wrong: [
      `test("a big order", () => { expect(shipping(80)).toBe(0) })`,
      `test("a small order", () => { expect(shipping(20)).toBe(5) })`,
      // Red on code that works
      `test("both", () => {
         expect(shipping(80)).toBe(0)
         expect(shipping(50)).toBe(5)
       })`,
      `test("a small order pays something", () => { expect(shipping(20)).toBeGreaterThan(0) })
       test("a big one doesn't", () => { expect(shipping(80)).toBe(0) })`,
    ],
  },
  [at("see-it-fail step 4")]: {
    right: [
      `test.each([[50, true, 45], [50, false, 50]])("%i %s %i", (a, m, want) => {
         expect(toPay(a, m)).toBe(want)
       })`,
      `test("members", () => { expect(toPay(1000, true)).toBe(900) })
       test("no member", () => { expect(toPay(7)).toBe(7) })`,
    ],
    wrong: [
      // 10 off and 10 percent off are the same here
      `test("members", () => { expect(toPay(100, true)).toBe(90) })
       test("others", () => { expect(toPay(100, false)).toBe(100) })`,
      // Compares the code with itself
      `test("members", () => { expect(toPay(200, true)).toBe(toPay(200, true)) })`,
      `test("members pay less", () => { expect(toPay(200, true)).toBeLessThan(200) })
       test("others", () => { expect(toPay(200, false)).toBe(200) })`,
      `test("members", () => { expect(toPay(200, true)).toBe(180) })`,
      `test("nothing", () => { expect(toPay(0, true)).toBe(0) })`,
    ],
  },
  [at("compare step 2")]: {
    right: [
      `test("names", () => {
         const got = inStock([{ name: "a", stock: 2 }, { name: "b", stock: 1 }, { name: "c", stock: 0 }])
         expect(got.length).toBe(2)
         expect(got[0]).toBe("a")
         expect(got[1]).toBe("b")
       })`,
      `test("names", () => {
         expect(inStock([{ name: "a", stock: 2 }, { name: "c", stock: 0 }, { name: "b", stock: 1 }]).join()).toBe("a,b")
       })`,
    ],
    wrong: [
      // Two lists are never the same one
      `test("names", () => {
         expect(inStock([{ name: "a", stock: 1 }, { name: "b", stock: 1 }])).toBe(["a", "b"])
       })`,
      `test("names", () => { expect(inStock([{ name: "a", stock: 1 }])).toEqual(["a"]) })`,
      `test("how many", () => {
         expect(inStock([{ name: "a", stock: 1 }, { name: "b", stock: 0 }])).toHaveLength(1)
       })`,
      `test("empty", () => { expect(inStock([])).toEqual([]) })`,
      `test("contains", () => {
         const got = inStock([{ name: "a", stock: 1 }, { name: "b", stock: 0 }, { name: "c", stock: 1 }])
         expect(got).toContain("a")
         expect(got).toContain("c")
       })`,
    ],
  },
  [at("compare step 3")]: {
    right: [
      `test("both", () => {
         const old = ["a", "b"]
         const got = withItem(old, "c")
         expect(got).toEqual(["a", "b", "c"])
         expect(old).toHaveLength(2)
       })`,
      `test("a new list", () => {
         const old = ["a"]
         expect(withItem(old, "b")).not.toBe(old)
       })
       test("at the end", () => { expect(withItem(["a"], "b")[1]).toBe("b") })`,
    ],
    wrong: [
      `test("at the end", () => { expect(withItem(["tea"], "cake")).toEqual(["tea", "cake"]) })`,
      `test("the old one", () => {
         const cart = ["tea"]
         withItem(cart, "cake")
         expect(cart).toEqual(["tea"])
       })`,
      // Compares a list with itself
      `test("the old one", () => {
         const cart = ["tea"]
         const before = cart
         expect(withItem(cart, "cake")).toEqual(["tea", "cake"])
         expect(cart).toEqual(before)
       })`,
      `test("at the end", () => { expect(withItem(["tea"], "cake")).toBe(["tea", "cake"]) })`,
    ],
  },
  [at("errors step 3")]: {
    right: [
      `test("ok", () => { expect(withdraw(10, 10)).toBe(0) })
       test("no", () => { expect(() => { withdraw(1, 2) }).toThrow(/not enough/i) })`,
      `test("ok", () => { expect(withdraw(100, 1)).toBe(99) })
       test("no", () => {
         let message = ""
         try { withdraw(1, 2) } catch (error) { message = error.message }
         expect(message).toBe("Not enough money")
       })`,
    ],
    wrong: [
      `test("ok", () => { expect(withdraw(100, 30)).toBe(70) })
       test("no", () => { expect(withdraw(100, 130)).toThrow("Not enough money") })`,
      // Any error is fine
      `test("ok", () => { expect(withdraw(100, 30)).toBe(70) })
       test("no", () => { expect(() => withdraw(100, 130)).toThrow() })`,
      // Nobody notices when it doesn't stop
      `test("ok", () => { expect(withdraw(100, 30)).toBe(70) })
       test("no", () => {
         try { withdraw(100, 130) } catch (error) { expect(error.message).toBe("Not enough money") }
       })`,
      `test("no", () => { expect(() => withdraw(100, 130)).toThrow("Not enough money") })`,
    ],
  },
  [at("edges step 3")]: {
    right: [
      `test.each([[0, 0], [1, 10], [9, 90], [10, 95], [11, 105], [30, 295]])("%i", (n, want) => {
         expect(cost(n)).toBe(want)
       })`,
      `test("all", () => {
         expect(cost(0)).toBe(0)
         expect(cost(9)).toBe(90)
         expect(cost(10)).toBe(95)
         expect(cost(100)).toBe(995)
       })`,
    ],
    wrong: [
      // Only the middle
      `test("few", () => { expect(cost(3)).toBe(30) })
       test("many", () => { expect(cost(30)).toBe(295) })`,
      `test("at the limit", () => { expect(cost(10)).toBe(95) })
       test("one below", () => { expect(cost(9)).toBe(90) })`,
      `test("nothing", () => { expect(cost(0)).toBe(0) })
       test("ten", () => { expect(cost(10)).toBe(95) })`,
      // Wrong about the rule
      `test("ten", () => { expect(cost(10)).toBe(100) })`,
    ],
  },
  [at("edges step 5")]: {
    right: [
      `test("empty", () => { expect(pages(0)).toBe(0) })
       test("one", () => { expect(pages(1)).toBe(1) })
       test("full", () => { expect(pages(10)).toBe(1) })
       test("one more", () => { expect(pages(11)).toBe(2) })
       test("two full", () => { expect(pages(20)).toBe(2) })`,
      `for (const [count, want] of [[0, 0], [1, 1], [10, 1], [11, 2]]) {
         test(\`\${count} products\`, () => { expect(pages(count)).toBe(want) })
       }`,
    ],
    wrong: [
      `test("middle", () => { expect(pages(25)).toBe(3) })`,
      `test.each([[0, 0], [10, 1], [11, 2]])("%i %i", (count, want) => { expect(pages(count)).toBeGreaterThanOrEqual(0) })`,
      `test.each([[1, 1], [10, 1], [11, 2]])("%i %i", (count, want) => { expect(pages(count)).toBe(want) })`,
      `test.each([[0, 1], [1, 1], [10, 1], [11, 2]])("%i %i", (count, want) => { expect(pages(count)).toBe(want) })`,
      `test.each([])("%i %i", (count, want) => { expect(pages(count)).toBe(want) })`,
    ],
  },
  [at("covered step 3")]: {
    right: [
      `test("all", () => {
         expect(withCode(10, "TEA10")).toBe(0)
         expect(withCode(9, "TEA10")).toBe(0)
         expect(withCode(11, "TEA10")).toBe(1)
         expect(withCode(20, "X")).toBe(20)
       })`,
      `test.each([[50, "TEA10", 40], [50, undefined, 50], [3, "TEA10", 0]])("%i %s %i", (total, code, want) => {
         expect(withCode(total, code)).toBe(want)
       })`,
    ],
    wrong: [
      `test("takes 10 off", () => { expect(withCode(50, "TEA10")).toBe(40) })`,
      `test("takes 10 off", () => { expect(withCode(50, "TEA10")).toBe(40) })
       test("no code", () => { expect(withCode(50, "")).toBe(50) })`,
      `test("runs with every code", () => { withCode(50, "TEA10"); withCode(50, "X"); withCode(5, "TEA10") })`,
      `test("below zero", () => { expect(withCode(5, "TEA10")).toBe(-5) })`,
    ],
  },
  [at("behavior step 2")]: {
    right: [
      `test("two carts", () => {
         const ana = makeCart()
         const budi = makeCart()
         ana.add("tea", 8)
         ana.add("tea", 8)
         budi.add("cake", 15)
         expect(ana.total()).toBe(16)
         expect(budi.total()).toBe(15)
       })`,
      `test("adds up", () => {
         const cart = makeCart()
         expect(cart.total()).toBe(0)
         cart.add("tea", 8)
         cart.add("tea", 8)
         expect(cart.total()).toBe(16)
       })
       test("starts empty", () => { expect(makeCart().total()).toBe(0) })`,
    ],
    wrong: [
      // Counts planks
      `test("adds an item", () => {
         const cart = makeCart()
         cart.add("tea", 8)
         expect(cart.items.length).toBe(1)
         expect(cart.total()).toBe(8)
       })`,
      `test("adds an item", () => {
         const cart = makeCart()
         cart.add("tea", 8)
         expect(cart.items).toEqual([{ name: "tea", price: 8 }])
       })`,
      // Never the same thing twice
      `test("empty", () => { expect(makeCart().total()).toBe(0) })
       test("adds up", () => {
         const cart = makeCart()
         cart.add("tea", 8)
         cart.add("cake", 15)
         expect(cart.total()).toBe(23)
       })`,
      `test("one thing", () => {
         const cart = makeCart()
         cart.add("tea", 8)
         expect(cart.total()).toBe(8)
       })`,
    ],
  },
  [at("behavior step 5")]: {
    right: [
      `test("both", () => {
         expect(receipt("Budi", 25).includes("Budi")).toBe(true)
         expect(receipt("Budi", 25).includes("25")).toBe(true)
       })`,
      `test("name", () => { expect(receipt("Citra", 7)).toMatch(/Citra/) })
       test("amount", () => { expect(receipt("Citra", 7)).toMatch("7") })`,
    ],
    wrong: [
      `test("text", () => { expect(receipt("Ana", 40)).toBe("Hi Ana! You paid 40. See you soon") })`,
      `test("text", () => { expect(receipt("Ana", 40)).toContain("Hi Ana") })`,
      `test("name", () => { expect(receipt("Ana", 40)).toContain("Ana") })`,
      `test("amount", () => { expect(receipt("Ana", 40)).toContain("40") })`,
    ],
  },
  [at("checkpoint-basic step 2")]: {
    right: [
      `test("both", () => {
         expect(toPay(100, 0)).toBe(90)
         expect(toPay(5, 20)).toBe(0)
       })`,
      `test.each([[100, 0, 90], [5, 20, 0], [99, 0, 99]])("%i %i %i", (total, card, want) => {
         expect(toPay(total, card)).toBe(want)
       })`,
      `test("100", () => { expect(toPay(100, 0)).toBe(90) })
       test("card", () => { expect(toPay(5, 20)).not.toBeLessThan(0) })`,
    ],
    wrong: [
      // Says the bug is right
      `test("100", () => { expect(toPay(100, 0)).toBe(100) })
       test("card", () => { expect(toPay(5, 20)).toBe(-15) })`,
      `test("100", () => { expect(toPay(100, 0)).toBe(90) })`,
      `test("card", () => { expect(toPay(5, 20)).toBe(0) })`,
      // Red for another reason
      `test("100", () => { expect(toPay(100, 0)).toBe(80) })
       test("card", () => { expect(toPay(5, 20)).toBe(0) })`,
      // Green already
      `test("200", () => { expect(toPay(200, 0)).toBe(190) })`,
    ],
  },
  [at("checkpoint-basic step 3")]: {
    right: [
      `export const toPay = (total, card) => {
         const discount = total >= 100 ? 10 : 0
         const rest = total - discount - card
         return rest < 0 ? 0 : rest
       }`,
      `export function toPay(total, card) {
         if (total >= 100) total = total - 10
         if (card > total) return 0
         return total - card
       }`,
    ],
    wrong: [
      // Only what the two tests ask
      `export function toPay(total, card) {
         if (total === 100) return 90
         return 0
       }`,
      `export function toPay(total, card) {
         let price = total
         if (total > 100) price = price - 10
         return Math.max(0, price - card)
       }`,
      // The card first
      `export function toPay(total, card) {
         let price = Math.max(0, total - card)
         if (price >= 100) price = price - 10
         return price
       }`,
      // Nobody can see it
      `function toPay(total, card) {
         return Math.max(0, (total >= 100 ? total - 10 : total) - card)
       }`,
    ],
  },
  [at("checkpoint-basic step 4")]: {
    right: [
      `test("99", () => { expect(toPay(99, 0)).toBe(99) })
       test("100", () => { expect(toPay(100, 0)).toBe(90) })
       test("no percent", () => { expect(toPay(300, 0)).toBe(290) })
       test("card after the discount", () => { expect(toPay(110, 50)).toBe(50) })
       test("not below 0", () => { expect(toPay(5, 20)).toBe(0) })
       test("broken", () => { expect(() => toPay(5, -1)).toThrow() })`,
      `test("all", () => {
         expect(toPay(99, 0)).toBe(99)
         expect(toPay(100, 0)).toBe(90)
         expect(toPay(150, 60)).toBe(80)
         expect(toPay(5, 6)).toBe(0)
         expect(() => toPay(200, -5)).toThrow("Broken")
       })`,
    ],
    wrong: [
      // The two old ones
      `test("100", () => { expect(toPay(100, 0)).toBe(90) })
       test("0", () => { expect(toPay(5, 20)).toBe(0) })`,
      // Without the bugs that were there
      `test.each([[99, 0, 99], [200, 0, 190], [105, 10, 85]])("%i %i %i", (total, card, pays) => {
         expect(toPay(total, card)).toBe(pays)
       })
       test("broken", () => { expect(() => toPay(5, -1)).toThrow() })`,
      // Calls it before toThrow can catch
      `test("broken", () => { expect(toPay(50, -5)).toThrow("Broken card") })`,
      // No new rule
      `test.each([[99, 0, 99], [100, 0, 90], [200, 0, 190], [105, 10, 85], [5, 20, 0]])("%i %i %i", (total, card, pays) => {
         expect(toPay(total, card)).toBe(pays)
       })`,
    ],
  },
}
