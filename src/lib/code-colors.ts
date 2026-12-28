// The colors of code, in samples and in the editor. They're Vitesse Light's, some of them
// darker, because text has to stand out 4.5 to 1 and its comments only did 2.1.
const LEAST = 4.6
// The darkest ground code stands on: the given code in the editor.
const GROUND = "#f7f7f7"

const channels = (hex: string) =>
  [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
const toHex = (rgb: number[]) =>
  `#${rgb
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`

function light(rgb: number[]) {
  const [r, g, b] = rgb.map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// The same color, only as dark as it needs to be.
export function readable(hex: string) {
  let rgb = channels(hex)
  const ground = light(channels(GROUND))
  while ((ground + 0.05) / (light(rgb) + 0.05) < LEAST)
    rgb = rgb.map((c) => c * 0.99)
  return toHex(rgb)
}

// What the editor uses, by sugar-high's names.
export const CODE_COLORS: Record<string, string> = Object.fromEntries(
  Object.entries({
    keyword: "#1e754f",
    string: "#b56959",
    class: "#2f798a",
    entity: "#59873a",
    property: "#998418",
    sign: "#999999",
    comment: "#a0ada0",
  }).map(([name, hex]) => [name, readable(hex)])
)
