import type { ComponentType } from "react"

// Which file in this folder draws which figure. A lesson only downloads the files
// its level uses, so put a new level's figures in a file of their own. A name exists only
// once, because a lesson has nothing else to say which drawing it means.
export const FIGURES = {
  basics: ["seal", "box", "shelf"],
  hashing: ["fingerprint", "same", "change", "one-way", "letters", "buckets"],
  tables: ["pile", "collide", "look-up"],
  jwt: ["token", "check-token"],
  auth: ["storage", "steal", "http-only", "csrf", "refresh"],
  damage: ["guest-list", "messenger", "new-cook"],
  attacks: ["blank-note", "guest-book", "curtain"],
  passwords: ["same-print", "salted", "slow-lock", "spare-key"],
  oauth: ["guest-key", "round-trip", "half-ticket", "own-finger"],
  passkeys: ["stamp", "fresh-number", "other-name"],
  program: ["links", "backpack", "ticket"],
  engine: ["one-cook", "notes", "play", "balloons", "late-answer"],
  standins: ["signed", "cardboard", "hands", "half-bridges", "crate"],
  testing: ["truck", "lamp", "limit", "planks", "rebuild"],
  python: ["hallway"],
  studio: ["notebook", "snapshot", "name-tags"],
  "studio-app": ["cord", "late", "radio"],
  "studio-speed": ["compare", "first", "drawn-twice"],
  snakes: ["two-tags", "mold", "squeeze"],
  typing: ["blank", "dial", "sealed", "gate", "vet", "tags"],
  learning: ["examples", "one-knob", "squares", "fog", "strides", "covers"],
  forecast: [
    "windows",
    "mushrooms",
    "envelope",
    "neighbors",
    "by-heart",
    "tomorrow",
  ],
  network: ["fold", "cogs", "blame", "cake", "carts", "books"],
  llms: [
    "blocks",
    "next-block",
    "wheel",
    "desk",
    "print",
    "order",
    "notes-map",
    "fetch",
    "slips",
    "forged",
    "inspect",
  ],
  looking: ["cabinet", "cover", "bag", "stations", "press-line"],
  web: [
    "cable",
    "parts",
    "moved",
    "twice",
    "signs",
    "postcard",
    "kept-page",
    "stand",
    "receipt",
    "permission",
  ],
  jars: ["jars", "tray", "old-key", "labels", "two-roofs"],
  market: ["kitchen-box", "cake-layers", "two-stalls"],
  shelves: ["two-shelves", "undo", "redo-on-top", "diary"],
  harbor: ["two-hands"],
  "harbor-crates": ["frames", "new-quay", "rope", "ring"],
  "harbor-crew": ["chalk", "gap", "horn"],
  shop: [
    "photos",
    "price-stamp",
    "drawer",
    "halfway",
    "scattered",
    "lost-update",
    "skew",
  ],
  api: ["tube", "side-door", "open-wall", "wrong-invoice"],
  steps: ["pots", "floors", "guard", "halves", "shafts"],
  pages: ["mobile", "market", "twins", "wall"],
  layout: ["two-notes", "string", "sign"],
  shapes: ["brackets", "line", "rooms", "door", "rounds", "rings"],
  fair: ["booth", "queue", "one-book", "board", "two-books"],
  "fair-grow": [
    "notebooks",
    "slips-line",
    "slip-twice",
    "tokens",
    "behind",
    "wiped",
  ],
  "fair-split": ["four-books", "carousel", "two-gates", "knocking", "way-back"],
  plans: ["window", "moving", "climb", "roads", "coins", "route"],
} as const

type Groups = typeof FIGURES
export type FigureName = Groups[keyof Groups][number]

// What each file exports as `figures`.
export type FigureGroup<TGroup extends keyof Groups> = Record<
  Groups[TGroup][number],
  ComponentType
>
