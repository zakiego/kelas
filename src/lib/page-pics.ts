// The photos on the learner's pages. A frame can't load anything, so they're drawn here
// and go in as part of the page. A page asks for them by file name, like for a real one.

const SKY = "#bfe3f2"
const drawing = (w: number, h: number, box: string, inside: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${box}">${inside}</svg>`
  )}`
// The size a photo has by itself, before any CSS.
const photo = (inside: string, width = 320) =>
  drawing(width, width * 0.75, "800 600", inside)

const sky = (color = SKY) =>
  `<rect width="800" height="600" fill="${color}"/><g fill="#fff" opacity=".8"><ellipse cx="150" cy="470" rx="120" ry="34"/><ellipse cx="220" cy="450" rx="80" ry="38"/><ellipse cx="650" cy="110" rx="110" ry="28"/><ellipse cx="590" cy="95" rx="60" ry="32"/></g>`
const string = (x: number, y: number) =>
  `<path d="M${x} ${y}Q${x - 40} ${y + 160} ${x - 160} 620" fill="none" stroke="#5b4a3f" stroke-width="3"/>`
const bow = (x: number, y: number, color: string) =>
  `<path d="M${x} ${y}l-26-14v28zM${x} ${y}l26-14v28z" fill="${color}"/>`
const tail = (x: number, y: number, color: string) =>
  `<path d="M${x} ${y}q40 40 10 80t20 80" fill="none" stroke="#5b4a3f" stroke-width="4"/>${bow(x + 22, y + 44, color)}${bow(x + 12, y + 92, color)}${bow(x + 28, y + 146, color)}`

const diamond = (a: string, b: string) =>
  `${string(400, 300)}${tail(400, 420, b)}<path d="M400 90l130 130-130 200-130-200z" fill="${a}"/><path d="M400 90l130 130H400zM400 420l-130-200h130z" fill="${b}"/><path d="M400 90v330M270 220h260" stroke="#7a5230" stroke-width="7"/>`

const bird = `${string(400, 330)}<path d="M400 230Q290 90 110 190q120 0 170 90 60 10 120 60 60-50 120-60 50-90 170-90-180-100-290 40z" fill="#2f6fb0"/><path d="M400 230Q330 150 200 170q90 20 130 90zM400 230q70-80 200-60-90 20-130 90z" fill="#8cc4ea"/><path d="M360 330l40 130 40-130z" fill="#2f6fb0"/><circle cx="400" cy="228" r="34" fill="#f3c64f"/><path d="M388 250h24l-12 24z" fill="#d9682b"/><circle cx="388" cy="222" r="5"/><circle cx="412" cy="222" r="5"/>`

const fish = `${string(420, 320)}<path d="M170 280q140-170 350-20l110-90-20 120 20 120-110-90q-210 150-350-40z" fill="#e8743b"/><path d="M300 190q30 90 0 180M370 178q36 100 0 206M440 200q26 80 0 160" fill="none" stroke="#fff" stroke-width="14" opacity=".85"/><circle cx="235" cy="262" r="18" fill="#fff"/><circle cx="232" cy="264" r="9"/>`

const dragon = `${string(250, 300)}${[0, 1, 2, 3, 4]
  .map(
    (i) =>
      `<circle cx="${330 + i * 95}" cy="${265 + (i % 2 ? 46 : -10) + i * 12}" r="${58 - i * 6}" fill="${i % 2 ? "#f0b429" : "#3f9b6c"}" stroke="#2c5f45" stroke-width="5"/>`
  )
  .join(
    ""
  )}<path d="M150 190q90-60 170 10 20 80-40 140-90 40-150-30z" fill="#c8402f"/><path d="M180 180l-10-70 50 46zM270 170l30-64 14 72z" fill="#f0b429"/><circle cx="215" cy="238" r="17" fill="#fff"/><circle cx="210" cy="240" r="8"/><path d="M150 300q50 26 110 4" fill="none" stroke="#fff" stroke-width="8"/>`

const workshop = `<rect width="800" height="600" fill="#e9d3b0"/><rect y="430" width="800" height="170" fill="#a9713f"/><g transform="translate(560 60) scale(.42)">${diamond("#d8452f", "#f5c542").replace(/<path d="M400 300Q[^>]*>/, "")}</g><path d="M60 80h240v170H60z" fill="${SKY}"/><path d="M180 80v170M60 165h240" stroke="#8a5a30" stroke-width="10"/><path d="M60 80h240v170H60z" fill="none" stroke="#8a5a30" stroke-width="14"/><path d="M290 470q0-160 110-160t110 160z" fill="#2f7f79"/><circle cx="400" cy="240" r="74" fill="#b97a4f"/><path d="M326 226q4-84 74-84t74 84q-74-40-148 0z" fill="#3b3b3b"/><path d="M372 270q28 24 56 0" fill="none" stroke="#5d3621" stroke-width="7" stroke-linecap="round"/><circle cx="374" cy="236" r="7"/><circle cx="426" cy="236" r="7"/><path d="M150 470h500" stroke="#d9b370" stroke-width="16" stroke-linecap="round"/><path d="M330 400q50 70 130 60M470 400q-20 50-80 62" fill="none" stroke="#b97a4f" stroke-width="34" stroke-linecap="round"/>`

const cloud = `<rect width="800" height="60" fill="none"/><path d="M0 40q50-40 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" fill="none" stroke="#7fb7cf" stroke-width="8"/>`

const leaf = (turn: number, long: number, color: string) =>
  `<g transform="translate(400 420) rotate(${turn})"><path d="M0 0V-${long}" stroke="#3b6b3d" stroke-width="7"/><path d="M0-${long + 130}q-95 60-70 130 20 50 70 30 50 20 70-30 25-70-70-130z" fill="${color}"/><path d="M0-${long + 110}v110M-50-${long + 10}l40 14M50-${long + 10}l-40 14M-52-${long + 45}l42 14M52-${long + 45}l-42 14" stroke="#eaf5e2" stroke-width="8" stroke-linecap="round"/></g>`
const pot = (color: string) =>
  `<path d="M300 420h200l-26 140H326z" fill="${color}"/><path d="M286 400h228v36H286z" fill="${color}"/><path d="M286 430h228v8H286z" fill="#000" opacity=".15"/>`
const indoors = (plant: string, wall: string, width?: number) =>
  photo(
    `<rect width="800" height="600" fill="${wall}"/><rect y="530" width="800" height="70" fill="#c79a6b"/>${plant}`,
    width
  )
const monstera = `${leaf(-48, 150, "#3f8f4f")}${leaf(46, 140, "#4a9d58")}${leaf(-16, 200, "#54aa62")}${leaf(18, 190, "#3f8f4f")}${pot("#c4633f")}`
const cactus = `<rect x="345" y="170" width="110" height="250" rx="55" fill="#4c9a63"/><path d="M345 300h-50v-70M455 270h50v-60" fill="none" stroke="#4c9a63" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/><path d="M375 220v170M400 205v190M425 220v170" stroke="#e6f3df" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round"/><circle cx="400" cy="165" r="22" fill="#e8668a"/>${pot("#e0b04a")}`
const fern = `${[-70, -45, -20, 5, 30, 55, 78]
  .map(
    (turn, i) =>
      `<g transform="translate(400 415) rotate(${turn})"><path d="M0 0Q12-110 0-${220 + (i % 2) * 40}" stroke="#2f7a45" stroke-width="7" fill="none"/>${[50, 85, 120, 155, 190].map((y) => `<path d="M5-${y}q-34-24-52 4M5-${y}q34-24 52 4" stroke="#5bb36c" stroke-width="13" fill="none" stroke-linecap="round"/>`).join("")}</g>`
  )
  .join("")}${pot("#4f7fae")}`

const outside = (inside: string, color?: string, width?: number) =>
  photo(sky(color) + inside, width)

export const PICS: Record<string, string> = {
  "red-kite.jpg": outside(diamond("#d8452f", "#f5c542")),
  "green-kite.jpg": outside(diamond("#3f9b6c", "#f3e2a0"), "#cfe6f5"),
  "bird-kite.jpg": outside(bird, "#dcedf4"),
  "fish-kite.jpg": outside(fish),
  "dragon-kite.jpg": outside(dragon, "#d5e9ee"),
  "pak-tarno.jpg": photo(workshop),
  "wave.svg": drawing(400, 30, "800 60", cloud),
  // Straight from a camera, so far too wide for a page.
  "monstera.jpg": indoors(monstera, "#e9e3f2", 1200),
  "cactus.jpg": indoors(cactus, "#f6e6d8"),
  "fern.jpg": indoors(fern, "#dcebee"),
  // Held upright, so it has another shape than the rest.
  "tall-kite.jpg": drawing(
    240,
    400,
    "360 600",
    `<g transform="translate(-220 0)">${sky()}${diamond("#7a4fa3", "#f3c64f")}</g>`
  ),
  "red-kite-large.jpg": outside(diamond("#d8452f", "#f5c542"), SKY, 1600),
}
