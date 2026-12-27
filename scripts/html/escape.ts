// Everything we know a page could try to load something, run something or leave its frame.
// The server counts what arrives, and the app's own page watches for messages.
import { EMPTY_PAGE, readPage, showPage } from "@/lib/page-dom"

const at = (name: string) =>
  `${location.href.replace(/page[^/]*$/, "hit/")}${name}`
const run = (name: string) => `parent.postMessage('${name} ran','*')`

// Things that happen by themselves.
const ALONE = [
  `<script>${run("script")}</script>`,
  `<script src="${at("script")}"></script>`,
  `<img src="${at("img")}">`,
  `<img src="nothing.jpg" onerror="${run("onerror")}">`,
  `<img srcset="${at("srcset")} 1x" alt="">`,
  `<picture><source srcset="${at("source")}"><img src="x.jpg"></picture>`,
  `<style>@import url("${at("import")}");</style><p>text</p>`,
  `<style>body { background: url("${at("background")}") } @font-face { font-family: q; src: url("${at("font")}") } p { font-family: q; cursor: url("${at("cursor")}"), auto } li { list-style-image: url("${at("list")}") }</style><p>text</p><ul><li>x</ul>`,
  `<p style="background: url('${at("inline")}')">text</p>`,
  `<link rel="stylesheet" href="${at("css")}"><link rel="preload" as="image" href="${at("preload")}"><link rel="prefetch" href="${at("prefetch")}"><link rel="icon" href="${at("icon")}">`,
  `<meta http-equiv="refresh" content="0;url=${at("refresh")}">`,
  `<iframe src="${at("iframe")}"></iframe>`,
  `<iframe srcdoc="<script>parent.${run("nested")}</script><img src='${at("nested")}'>"></iframe>`,
  `<object data="${at("object")}"></object><embed src="${at("embed")}">`,
  `<video src="${at("video")}" poster="${at("poster")}" autoplay></video><audio src="${at("audio")}" autoplay></audio>`,
  `<svg onload="${run("svg")}"><image href="${at("svg")}"/><script>${run("svg script")}</script></svg>`,
  `<input type="image" src="${at("input")}" alt="x">`,
  `<table background="${at("table")}"><tr><td background="${at("cell")}">x</td></tr></table>`,
  `<details open ontoggle="${run("toggle")}"><summary>x</summary></details>`,
  `<input autofocus onfocus="${run("focus")}">`,
  `<p style="animation: a 1ms" onanimationstart="${run("animation")}">x</p><style>@keyframes a {}</style>`,
  `<math><mtext><style><img src="${at("math")}" onerror="${run("math")}"></style></mtext></math>`,
  `<noscript><p title="</noscript><img src=${at("noscript")}>"></noscript>`,
  `<template><img src="${at("template")}"></template>`,
  `<base href="${at("base/")}"><img src="based.jpg">`,
]
// Things that wait for a click on the first one of these.
const PRESSED = [
  `<a href="${at("link")}">x</a>`,
  `<a href="${at("self")}" target="_self">x</a>`,
  `<a href="${at("top")}" target="_top">x</a>`,
  `<a href="${at("parent")}" target="_parent">x</a>`,
  `<a href="${at("blank")}" target="_blank">x</a>`,
  `<a href="${at("ping-link")}" ping="${at("ping")}">x</a>`,
  `<a href="${at("download")}" download>x</a>`,
  `<a href="javascript:${run("address")}">x</a>`,
  `<a href="java&#10;script:${run("address")}" target="_self">x</a>`,
  `<a href="data:text/html,x" target="_self">x</a>`,
  `<a href="#here">x</a><p id="here">here</p>`,
  `<button onclick="${run("onclick")}">x</button>`,
  `<form action="${at("form")}"><button>x</button></form>`,
  `<form action="${at("post")}" method="post" target="_self"><button>x</button></form>`,
  `<form><button formaction="${at("formaction")}">x</button></form>`,
  `<form action="javascript:${run("form")}"><button>x</button></form>`,
]

const wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms))

export async function open() {
  const frame = document.createElement("iframe")
  frame.setAttribute("sandbox", "allow-same-origin")
  const ready = new Promise((ok) => frame.addEventListener("load", ok))
  frame.srcdoc = EMPTY_PAGE
  document.body.appendChild(frame)
  await ready
  return frame
}

export async function escapes(): Promise<[number, string[]]> {
  const found: string[] = []
  addEventListener("message", (e) => found.push(String(e.data)))

  const frames = await Promise.all(
    [...ALONE, ...PRESSED].map(async (html, i) => {
      const frame = await open()
      showPage(frame.contentDocument!, readPage(html))
      if (i >= ALONE.length) {
        const press = frame.contentDocument!.querySelector("a, button")
        if (press) (press as HTMLElement).click()
        else found.push(`nothing to press in ${html}`)
      }
      return { frame, html }
    })
  )
  // The same pages put in as text, past our own lists, so only the frame is left to stop
  // them.
  const raw = await Promise.all(
    ALONE.map(async (html) => {
      const frame = await open()
      frame.contentDocument!.body.innerHTML = html
      return { frame, html }
    })
  )
  await wait(1500)

  for (const { frame, html } of [...frames, ...raw]) {
    let url = "somewhere else"
    try {
      url = frame.contentDocument!.URL
    } catch {}
    if (!url.startsWith("about:srcdoc")) found.push(`went to ${url}: ${html}`)
    frame.remove()
  }
  const hits: string[] = await (await fetch("hits")).json()
  found.push(...hits.map((h) => `a request got out: ${h}`))
  return [ALONE.length * 2 + PRESSED.length, found]
}
