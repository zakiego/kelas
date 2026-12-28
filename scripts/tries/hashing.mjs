// Other answers to these steps, most of them reported by people who tried them. Every
// right one has to pass and every wrong one has to be refused.
export default {
  "hashing/checkpoint-intermediate step 3": {
    right: [
      "sum += ch.charCodeAt(0) * place++",
      `const code = ch.charCodeAt(0)
sum = sum + place * code
place += 1`,
    ],
    wrong: [
      "sum += ch.charCodeAt(0) * (name.indexOf(ch) + 1)",
      "sum = sum + ch.charCodeAt(0) * place",
      `sum = sum + ch.charCodeAt(0) + place
place = place + 1`,
    ],
  },
}
