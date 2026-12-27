// The houses of the machine learning path, for its JavaScript and its Python.
export type Rows = [x: number, y: number][]

// Every number in this path comes from running this code, so change the text with it.
// Prices are in thousands of dollars in English and in millions of rupiah in
// Indonesian.
export const HOUSES: Rows = [
  [1, 220],
  [2, 380],
  [3, 620],
  [4, 790],
]
// Bigger houses, with the same best knob and a hill that's four times as steep.
export const BIG: Rows = [
  [2, 440],
  [4, 760],
  [6, 1240],
  [8, 1580],
]
// The same houses by size. The biggest is 200 square meters.
export const BY_SIZE: Rows = [
  [50, 220],
  [100, 380],
  [150, 620],
  [200, 790],
]
// The other side of town, where the best line is 100 + 800 times the shrunk size.
export const TOWN: Rows = [
  [50, 310],
  [100, 490],
  [150, 690],
  [200, 910],
]
// Six to learn from and two to test on, with that same best line.
export const SOLD: Rows = [
  [100, 490],
  [200, 910],
  [50, 310],
  [140, 660],
  [110, 540],
  [150, 690],
  [180, 790],
  [80, 430],
]
// The checkpoint's own houses. The best line is the same again.
export const SARI: Rows = [
  [80, 390],
  [200, 920],
  [50, 330],
  [120, 590],
  [160, 720],
  [110, 530],
  [140, 680],
  [90, 440],
]
// The same sizes for less money, already shrunk. The best line is 50 + 400.
export const CHEAPER: Rows = [
  [0.4, 180],
  [1, 470],
  [0.25, 180],
  [0.6, 300],
  [0.8, 350],
  [0.55, 260],
]
export const shrunk = (rows: Rows): Rows => rows.map(([x, y]) => [x / 200, y])
