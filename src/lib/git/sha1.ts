// The names Git gives to things. They're worked out the way Git does it, so a commit in
// a lesson has the name it would have on the learner's own computer. The browser's own
// SHA-1 makes you wait for it, and a command shouldn't.
const encoder = new TextEncoder()
export const bytesOf = (text: string) => encoder.encode(text)

const turn = (n: number, by: number) => (n << by) | (n >>> (32 - by))

function sha1(bytes: Uint8Array) {
  const size = (((bytes.length + 8) >> 6) + 1) * 16
  const words = new Uint32Array(size)
  bytes.forEach((b, i) => {
    words[i >> 2] |= b << (24 - (i % 4) * 8)
  })
  words[bytes.length >> 2] |= 0x80 << (24 - (bytes.length % 4) * 8)
  words[size - 1] = bytes.length * 8

  const sum = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0]
  const w = new Uint32Array(80)
  for (let at = 0; at < size; at += 16) {
    let [a, b, c, d, e] = sum
    for (let i = 0; i < 80; i++) {
      w[i] =
        i < 16
          ? words[at + i]
          : turn(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1)
      const [mix, add] =
        i < 20
          ? [(b & c) | (~b & d), 0x5a827999]
          : i < 40
            ? [b ^ c ^ d, 0x6ed9eba1]
            : i < 60
              ? [(b & c) | (b & d) | (c & d), 0x8f1bbcdc]
              : [b ^ c ^ d, 0xca62c1d6]
      const next = (turn(a, 5) + mix + e + add + w[i]) | 0
      ;[a, b, c, d, e] = [next, a, turn(b, 30), c, d]
    }
    ;[a, b, c, d, e].forEach((n, i) => {
      sum[i] = (sum[i] + n) | 0
    })
  }
  return sum.map((n) => (n >>> 0).toString(16).padStart(8, "0")).join("")
}

// What Git calls something: its kind, its size and what's in it.
export function nameOf(
  kind: "blob" | "tree" | "commit" | "tag",
  content: Uint8Array
) {
  const head = bytesOf(`${kind} ${content.length}\0`)
  const all = new Uint8Array(head.length + content.length)
  all.set(head)
  all.set(content, head.length)
  return sha1(all)
}
