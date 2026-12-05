const primes: number[] = []
for (let n = 2; primes.length < 64; n++) {
  if (primes.every((p) => n % p)) primes.push(n)
}
const frac = (x: number) => ((x - Math.floor(x)) * 2 ** 32) >>> 0
const K = primes.map((p) => frac(Math.cbrt(p)))
const H0 = primes.slice(0, 8).map((p) => frac(Math.sqrt(p)))
const ror = (x: number, n: number) => (x >>> n) | (x << (32 - n))

export function sha256(text: string): string {
  const bytes = new TextEncoder().encode(text)
  const len = bytes.length
  const size = ((len + 9 + 63) >> 6) << 6
  const msg = new Uint8Array(size)
  msg.set(bytes)
  msg[len] = 0x80
  const view = new DataView(msg.buffer)
  view.setUint32(size - 4, (len * 8) >>> 0)
  view.setUint32(size - 8, Math.floor((len * 8) / 2 ** 32))
  const h = H0.slice()
  const w = new Uint32Array(64)
  for (let i = 0; i < size; i += 64) {
    for (let t = 0; t < 16; t++) w[t] = view.getUint32(i + t * 4)
    for (let t = 16; t < 64; t++) {
      const a = w[t - 15]
      const c = w[t - 2]
      w[t] =
        (w[t - 16] +
          (ror(a, 7) ^ ror(a, 18) ^ (a >>> 3)) +
          w[t - 7] +
          (ror(c, 17) ^ ror(c, 19) ^ (c >>> 10))) |
        0
    }
    let [A, B, C, D, E, F, G, H] = h
    for (let t = 0; t < 64; t++) {
      const t1 =
        (H +
          (ror(E, 6) ^ ror(E, 11) ^ ror(E, 25)) +
          ((E & F) ^ (~E & G)) +
          K[t] +
          w[t]) |
        0
      const t2 =
        ((ror(A, 2) ^ ror(A, 13) ^ ror(A, 22)) +
          ((A & B) ^ (A & C) ^ (B & C))) |
        0
      H = G
      G = F
      F = E
      E = (D + t1) | 0
      D = C
      C = B
      B = A
      A = (t1 + t2) | 0
    }
    ;[A, B, C, D, E, F, G, H].forEach((v, j) => (h[j] = (h[j] + v) | 0))
  }
  return h.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("")
}
