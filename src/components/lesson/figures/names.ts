import type { ComponentType } from "react"

// Which file in this folder draws which figure. A lesson only downloads the files
// its path uses, so put a new path's figures in a file of their own.
export const FIGURES = {
  basics: ["box", "shelf", "collide", "token"],
  hashing: ["fingerprint", "same", "change", "one-way", "letters", "buckets"],
  auth: ["storage", "steal", "http-only", "csrf", "refresh"],
  program: [
    "links",
    "backpack",
    "ticket",
    "one-cook",
    "notes",
    "play",
    "balloons",
    "late-answer",
  ],
  typing: ["blank", "dial", "sealed"],
  learning: ["examples", "one-knob", "squares", "fog", "strides", "covers"],
  llms: ["blocks", "next-block", "wheel", "desk", "print", "order"],
} as const

type Groups = typeof FIGURES
export type FigureName = Groups[keyof Groups][number]

// What each file exports as `figures`.
export type FigureGroup<TGroup extends keyof Groups> = Record<
  Groups[TGroup][number],
  ComponentType
>
