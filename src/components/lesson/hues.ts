// Colors that tell things apart: the values of a trace step, and who does what in an
// order step. Green and red are left out, because those mean right and wrong. An element
// sets its own as `--hue`.
export const HUES = [245, 75, 340, 290, 200]
export const TINT =
  "bg-[color-mix(in_oklab,oklch(0.7_0.13_var(--hue))_15%,var(--card))] border-[color-mix(in_oklab,oklch(0.7_0.13_var(--hue))_45%,var(--card))]"
