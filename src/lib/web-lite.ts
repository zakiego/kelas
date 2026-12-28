import { headersToJs } from "./cookie-lite"
import { fail } from "./fault"

// Stands in for the web between a browser and a server, for steps with `web`. An `http`
// step's text becomes real messages here, and a js step gets a `fetch` that talks to a
// made-up server. A step is checked by what the browser, a cache or the server then
// does, never by how a header is written.

export type Message = {
  // A request has a method and a path, an answer has a status.
  method?: string
  path?: string
  status?: number
  headers: [name: string, value: string][]
  body: string
}

const TOKEN = /^[!#$%&'*+.^`|~\w-]+$/
const REQUEST = /^([A-Za-z]+) +(\/\S*|https?:\/\/\S+)(?: +HTTP\/[\d.]+)?$/
// The version may be left out: HTTP/2 doesn't send one, and it's never the lesson.
const ANSWER = /^(?:HTTP\/[\d.]+ +)?([1-5]\d\d)(?: .*)?$/i

// A header under an empty line does nothing, and it doesn't show.
const LATE =
  /^(?:\w+(?:-\w+)+|etag|vary|age|expires|host|location|origin|cookie):/i

const startOf = (line: string): Message | undefined => {
  const request = REQUEST.exec(line)
  if (request) {
    const [, method, path] = request
    // GET and get are two different methods, and no server knows the second one.
    if (method !== method.toUpperCase()) fail("methodCase", method)
    return { method, path, headers: [], body: "" }
  }
  const answer = ANSWER.exec(line)
  return answer
    ? { status: Number(answer[1]), headers: [], body: "" }
    : undefined
}

function headerOf(line: string): [string, string] {
  const at = line.indexOf(":")
  const name = line.slice(0, at)
  if (at < 1 || !TOKEN.test(name.trim())) fail("notHeader", line)
  // A server has to refuse this, because it was used to smuggle requests.
  if (name !== name.trim()) fail("spaceBeforeColon", name.trim())
  const value = line.slice(at + 1).trim()
  if (name.toLowerCase() === "etag" && !/^(?:W\/)?"[^"]*"$/.test(value))
    fail("etagQuotes", value || "v1")
  return [name, value]
}

// Reads text as HTTP/1.1 messages: a first line, headers, an empty line, content. The
// next first line after an empty line starts another message.
export function readMessages(src: string): Message[] {
  const all: Message[] = []
  let content: string[] | undefined
  let gap = true
  const finish = () => {
    if (content) all[all.length - 1].body = content.join("\n").trim()
    content = undefined
  }
  for (const raw of src.split("\n")) {
    const line = raw.trim()
    if (!line) {
      if (all.length) content = content ? [...content, ""] : []
      gap = true
      continue
    }
    const start = gap ? startOf(line) : undefined
    gap = false
    if (start) {
      finish()
      all.push(start)
    } else if (!all.length) {
      if (/^[\w-]+:/.test(line)) fail("noFirstLine")
      fail("badFirstLine", line)
    } else if (!content) all[all.length - 1].headers.push(headerOf(line))
    else {
      if (!content.join("") && LATE.test(line)) fail("headerInBody", line)
      content.push(raw)
    }
  }
  finish()
  return all
}

// The cookies these messages leave in the browser, for `carry` in a step's `sim`.
const cookieLines = (all: Message[]) =>
  all
    .flatMap((m) => [
      ...(m.path ? [`${m.method === "GET" ? "GET" : "POST"} ${m.path}`] : []),
      ...m.headers
        .filter(([name]) => /^(?:set-cookie|clear-site-data)$/i.test(name))
        .map((h) => h.join(": ")),
    ])
    .join("\n")

export function messagesToJs(src: string, setup = "") {
  const all = readMessages(src)
  return `${headersToJs(cookieLines(all))}\n${WEB_RUNTIME}\n$web.said(${JSON.stringify(all)})\n${setup}\n`
}

// What a step's `web` and `sim` can use, all under one name so it can't clash with a
// learner's own:
//
//   $web.request(), $web.answer()    what the learner wrote, the first one or the nth
//   $web.server(origin, { far })     a server. `on("GET /menu", answer)` gives it a page:
//                                    an answer, or a function from the request to one.
//                                    A 304 for a matching ETag comes by itself
//   $web.json(value, status)         an answer with JSON
//   $web.cdn({ near })               a shared cache between browsers and the servers
//   $web.browser({ cdn })            one person's browser, with a cache of its own
//     .open("/menu", { reload })     opens a page: { from, status, body, ms, asked }
//     .page(origin).fetch(url, init) what a script on a page of `origin` can do (CORS)
//     .visit("/menu")                opens a page and follows its Content-Security-Policy:
//                                    what $web.render gives, with the scripts it loads
//   $web.render(html, { csp })       what a browser makes of a piece of HTML: the text people
//                                    see, its links and forms, and which code ran or was stopped. Code
//                                    is named by its address, or by the code itself
//   $web.call(handle, "POST /a", {}) sends one request to the learner's own server code
//                                    and gives back { status, type, text, json, headers }.
//                                    `json` or `body` is what's in it, `as` who is logged
//                                    in. `broke` is set when the code threw and `real`
//                                    is on, like a host that answers 500 then
//   $web.wait("2 days")              lets time pass
//   $web.offline(true)               cuts the connection
//
// `from` is where the answer came from: "copy" is the browser's own without asking,
// "checked" its own after a 304, "cdn" the shared one, "server" a fresh one. "guess" is
// when the answer has a Last-Modified and doesn't say how long it's good: then many
// browsers use their copy for a while without asking (RFC 9111, section 4.2.2).
export const WEB_RUNTIME = String.raw`
const $web = (() => {
  const HOME = "https://shop.example"
  const servers = new Map(), heard = []
  let ahead = 0, cut = false, own
  const now = () => Date.now() / 1000 + ahead

  const UNIT = { second: 1, minute: 60, hour: 3600, day: 86400, week: 604800, year: 31536000 }
  const wait = (time) => {
    if (typeof time === "number") { ahead += time; return }
    const [n, unit] = time.split(" ")
    ahead += Number(n) * UNIT[unit.replace(/s$/, "")]
  }

  // --- Messages ---

  const reply = (r) => ({ status: 200, body: "", kb: 1, ...r, headers: new Headers(r.headers) })
  const json = (value, status = 200) => ({ status, headers: [["Content-Type", "application/json"]], body: JSON.stringify(value) })
  const said = (all) => { heard.push(...all) }
  const one = (what, n) => heard.filter((m) => what in m)[n]
  const request = (n = 0) => one("method", n) ?? __fail("noRequest")
  const answer = (n = 0) => one("status", n) ?? __fail("noAnswer")

  // "max-age=60, public" as { "max-age": "60", public: "" }. A part that isn't written
  // right is skipped, like a browser does.
  const rules = (value) => {
    const out = {}
    for (const part of (value ?? "").match(/(?:[^,"]|"[^"]*")+/g) ?? []) {
      const [, name, given = ""] = /^\s*([\w-]+)(?:=("[^"]*"|[^\s"]+))?\s*$/.exec(part) ?? []
      if (name) out[name.toLowerCase()] ??= given.replace(/"/g, "")
    }
    return out
  }

  // --- A cache, private in a browser and shared in a CDN (RFC 9111) ---

  // How many seconds an answer is good for. Undefined when it doesn't say.
  const lifetime = (headers, shared) => {
    const cc = rules(headers.get("cache-control"))
    const seconds = (v) => (/^\d+$/.test(v) ? Number(v) : 0)
    if (shared && "s-maxage" in cc) return seconds(cc["s-maxage"])
    if ("max-age" in cc) return seconds(cc["max-age"])
    if (headers.has("expires")) return Math.max(0, (Date.parse(headers.get("expires")) / 1000 || 0) - now())
  }
  const makeCache = (shared) => {
    const kept = new Map()
    const varies = (res) => (res.headers.get("vary") ?? "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean)
    const same = (e, req) => e.vary.every(([name, value]) => name !== "*" && req.headers.get(name) === value)
    const find = (req) => (kept.get(req.url) ?? []).find((e) => same(e, req))
    const drop = (req) => kept.set(req.url, (kept.get(req.url) ?? []).filter((e) => !same(e, req)))
    const allowed = (req, res) => {
      const cc = rules(res.headers.get("cache-control"))
      if (req.method !== "GET" || "no-store" in cc) return false
      const told = lifetime(res.headers, shared) !== undefined || "no-cache" in cc
      if (res.status !== 200 && !(told && [203, 301, 308, 404, 410].includes(res.status))) return false
      if (!shared) return true
      if ("private" in cc) return false
      if (req.headers.has("authorization") && !["public", "s-maxage", "must-revalidate"].some((k) => k in cc)) return false
      // A CDN only keeps what it's told to keep.
      return told || "public" in cc
    }
    const fresh = (e) => !("no-cache" in rules(e.res.headers.get("cache-control"))) && now() - e.at < (lifetime(e.res.headers, shared) ?? 0)
    return {
      find, fresh,
      // A copy from the CDN isn't new, and says how old it is.
      put(req, res) {
        drop(req)
        if (allowed(req, res)) kept.get(req.url).push({ res, at: now() - (res.age ?? 0), vary: varies(res).map((n) => [n, req.headers.get(n)]) })
      },
      // A 304 says the copy is still good, and its headers take the place of the old ones.
      renew(e, res) {
        res.headers.forEach((v, k) => e.res.headers.set(k, v))
        e.at = now() - (res.age ?? 0)
      },
      // Something at this address changed.
      forget: (req) => kept.delete(req.url),
      has: (url) => (kept.get(new URL(url, HOME).href) ?? []).length > 0,
    }
  }

  // Asks through a cache. "next" is who's behind it.
  const through = (cache, req, next, { reload, mine }) => {
    const e = req.method === "GET" && !("no-store" in rules(req.headers.get("cache-control"))) ? cache.find(req) : undefined
    const cc = rules(e?.res.headers.get("cache-control"))
    const own = e && { ...e.res, from: mine, ms: 0, age: now() - e.at }
    if (e && cache.fresh(e) && !(reload && !("immutable" in cc))) return own
    if (e && !reload && mine === "copy" && lifetime(e.res.headers) === undefined && !("no-cache" in cc) && e.res.headers.has("last-modified")) return { ...own, from: "guess" }
    const ask = () => {
      const again = { ...req, headers: new Headers(req.headers) }
      if (e && !req.headers.has("if-none-match")) {
        if (e.res.headers.has("etag")) again.headers.set("if-none-match", e.res.headers.get("etag"))
        else if (e.res.headers.has("last-modified")) again.headers.set("if-modified-since", e.res.headers.get("last-modified"))
      }
      const res = next(again)
      if (res.status === 304 && e && !req.headers.has("if-none-match")) {
        cache.renew(e, res)
        return { ...e.res, from: mine === "copy" ? "checked" : mine, ms: res.ms, asked: res.asked }
      }
      if (req.method === "GET" || req.method === "HEAD") cache.put(req, res)
      else if (res.status < 400) cache.forget(req)
      return res
    }
    // Hands out the old one for a while and looks for a new one afterwards (RFC 5861).
    const late = Number(cc["stale-while-revalidate"]) || 0
    if (e && !reload && !("no-cache" in cc) && !("must-revalidate" in cc) && own.age < (lifetime(e.res.headers, mine === "cdn") ?? 0) + late) {
      ask()
      return own
    }
    return ask()
  }

  // --- Servers ---

  const tag = (s) => s.trim().replace(/^W\//, "")
  const server = (origin = HOME, { far = 300 } = {}) => {
    const pages = new Map(), log = []
    const it = {
      log,
      on(what, page) { pages.set(what, page); return it },
      get(req) {
        const url = new URL(req.url)
        log.push(req.method + " " + url.pathname + url.search)
        const page = pages.get(req.method + " " + url.pathname + url.search) ?? pages.get(req.method + " " + url.pathname)
        const other = [...pages.keys()].some((k) => k.split(" ")[1] === url.pathname)
        const made = reply(typeof page === "function" ? page(req) : page ?? { status: other ? 405 : 404 })
        const etag = made.headers.get("etag")
        const known = req.headers.get("if-none-match")
        const since = req.headers.get("if-modified-since")
        const same = known ? !!etag && (known.trim() === "*" || known.split(",").map(tag).includes(tag(etag)))
          : !!since && since === made.headers.get("last-modified")
        const res = req.method === "GET" && made.status === 200 && same ? { ...made, status: 304, body: "", kb: 0 } : made
        return { ...res, from: "server", ms: far, asked: req }
      },
    }
    servers.set(new URL(origin).origin, it)
    return it
  }
  const deliver = (req) => {
    const s = cut ? undefined : servers.get(new URL(req.url).origin)
    if (!s) throw new TypeError("Failed to fetch")
    return s.get(req)
  }

  const cdn = ({ near = 20 } = {}) => {
    const cache = makeCache(true)
    return {
      has: cache.has,
      get(asked) {
        // It checks its own copy in its own way, and tells the browser about theirs.
        const req = { ...asked, headers: new Headers(asked.headers) }
        req.headers.delete("if-none-match")
        req.headers.delete("if-modified-since")
        const res = through(cache, req, deliver, { mine: "cdn" })
        const known = asked.headers.get("if-none-match"), etag = res.headers.get("etag")
        const same = known && etag && res.status === 200 && known.split(",").map(tag).includes(tag(etag))
        return { ...res, ms: near + res.ms, asked: res.asked ?? req, ...(same && { status: 304, body: "", kb: 0 }) }
      },
    }
  }

  // --- What a browser makes of a page ---

  // Reads HTML just well enough to know what a visitor sees and what runs: tags, their
  // attributes with and without quotes, scripts, and text (the HTML standard, "Tokenization").
  const SIGNS = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'", nbsp: " " }
  const words = (s) => s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, n, name) =>
    hex || n ? String.fromCodePoint(Math.min(parseInt(hex || n, hex ? 16 : 10), 0x10ffff)) : SIGNS[name.toLowerCase()] ?? all)
  const TAG = /^<(\/?)([a-z][^\s/>]*)((?:[^>"'=]|=\s*(?:"[^"]*"|'[^']*'|[^\s"'>][^\s>]*)?|["'])*)>/i
  const PART = /([^\s"'>/=][^\s>/=]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>][^\s>]*)))?/g
  const read = (html) => {
    const all = []
    let rest = html
    while (rest) {
      if (rest.startsWith("<!--")) {
        const end = rest.indexOf("-->")
        rest = end < 0 ? "" : rest.slice(end + 3)
        continue
      }
      const tag = TAG.exec(rest)
      // A tag that never ends isn't shown and does nothing.
      if (!tag && /^<\/?[a-z]/i.test(rest)) break
      if (!tag) {
        const next = rest.indexOf("<", 1)
        const text = next < 0 ? rest : rest.slice(0, next)
        all.push({ text: words(text) })
        rest = rest.slice(text.length)
        continue
      }
      const [whole, close, name, inside] = tag
      rest = rest.slice(whole.length)
      const it = { tag: name.toLowerCase(), close: !!close, at: {} }
      for (const [, key, a, b, c] of inside.matchAll(PART)) it.at[key.toLowerCase()] ??= words(a ?? b ?? c ?? "")
      all.push(it)
      // Nothing in these is HTML. The first end tag ends them, wherever it stands.
      if (!close && /^(script|style|textarea|title)$/.test(it.tag)) {
        const end = rest.search(new RegExp("</" + it.tag + "[\\s/>]", "i"))
        it.inside = end < 0 ? rest : rest.slice(0, end)
        it.cut = end < 0
        rest = end < 0 ? "" : rest.slice(end)
      }
    }
    return all
  }

  // --- Content-Security-Policy (CSP level 3) ---

  const policiesOf = (value) => (value ?? "").split(",").map((one) => {
    const rules = new Map()
    for (const part of one.split(";")) {
      const [name, ...sources] = part.trim().split(/\s+/)
      if (name && !rules.has(name.toLowerCase())) rules.set(name.toLowerCase(), sources)
    }
    return rules
  }).filter((rules) => rules.size)
  const FALLBACK = {
    "script-src-elem": ["script-src-elem", "script-src", "default-src"],
    "script-src-attr": ["script-src-attr", "script-src", "default-src"],
    "img-src": ["img-src", "default-src"],
    "connect-src": ["connect-src", "default-src"],
  }
  const lower = (list) => list.map((s) => s.toLowerCase())
  const secret = (list) => list.some((s) => /^'(nonce-|sha(256|384|512)-)/i.test(s))
  // One source of a list, like "https://*.example" or "cdn.example/lib/".
  const fits = (source, url, home) => {
    const s = source.toLowerCase()
    if (s === "'self'") return url.origin === home.origin
    if (s === "*") return /^https?:$/.test(url.protocol) || url.protocol === home.protocol
    if (/^[a-z][a-z\d+.-]*:$/.test(s)) return url.protocol === s || (s === "http:" && url.protocol === "https:")
    const [, scheme, host, port, path] = /^(?:([a-z][a-z\d+.-]*):\/\/)?(\*|(?:\*\.)?[a-z\d.-]+)(?::(\d+|\*))?(\/.*)?$/i.exec(source) ?? []
    if (!host) return false
    const asked = (scheme ?? home.protocol.slice(0, -1)).toLowerCase() + ":"
    if (url.protocol !== asked && !(asked === "http:" && url.protocol === "https:")) return false
    const name = host.toLowerCase()
    if (name !== "*" && (name.startsWith("*.") ? !url.hostname.endsWith(name.slice(1)) : url.hostname !== name)) return false
    // A URL leaves its usual port out.
    const usual = asked === "https:" ? "443" : "80"
    if (port !== "*" && (port === usual ? "" : (port ?? "")) !== url.port) return false
    return !path || path === "/" || (path.endsWith("/") ? url.pathname.startsWith(path) : url.pathname === path)
  }
  // What a page may load or run, with every policy it was sent.
  const guard = (policies, home) => {
    const every = (kind, ask) => policies.every((rules) => {
      const name = FALLBACK[kind].find((n) => rules.has(n))
      return !name || ask(rules.get(name))
    })
    const mine = (list, nonce) => !!nonce && list.includes("'nonce-" + nonce + "'")
    return {
      load: (kind, url, nonce) => every(kind, (list) => {
        const script = kind === "script-src-elem"
        if (script && mine(list, nonce)) return true
        if (script && lower(list).includes("'strict-dynamic'")) return false
        return list.some((s) => fits(s, url, home))
      }),
      inline: (nonce) => every("script-src-elem", (list) => mine(list, nonce) || (lower(list).includes("'unsafe-inline'") && !secret(list) && !lower(list).includes("'strict-dynamic'"))),
      // It has no fallback: without the rule a form may go anywhere.
      send: (url) => policies.every((rules) => !rules.has("form-action") || rules.get("form-action").some((s) => fits(s, url, home))),
      // onclick and the like, and a link to javascript:.
      attribute: () => every("script-src-attr", (list) => lower(list).includes("'unsafe-inline'") && !secret(list)),
      link: () => every("script-src-elem", (list) => lower(list).includes("'unsafe-inline'") && !secret(list)),
    }
  }

  // What someone sees, and which code runs. "ran" and "stopped" name a script by its address,
  // or by the code itself when it's in the page.
  const render = (html, { csp, at = HOME + "/", load = () => {} } = {}) => {
    const home = new URL(at)
    const may = guard(policiesOf(csp), home)
    const page = { text: "", links: [], forms: [], ran: [], stopped: [], loaded: [] }
    const code = (ok, name) => { (ok ? page.ran : page.stopped).push(name) }
    let link
    for (const it of read(html)) {
      if (it.text !== undefined) {
        page.text += it.text
        if (link) link.text += it.text
        continue
      }
      if (it.close) {
        if (it.tag === "a") link = undefined
        if (/^(p|li|h\d|div|tr)$/.test(it.tag)) page.text += " "
        continue
      }
      if (it.tag === "script") {
        if (/^(?:|module|(?:text|application)\/javascript)$/i.test(it.at.type ?? "")) {
          if (it.at.src === undefined) {
            if (!it.cut) code(may.inline(it.at.nonce), it.inside.trim())
          }
          else {
            const url = new URL(it.at.src, home)
            const ok = may.load("script-src-elem", url, it.at.nonce)
            // A file that isn't there doesn't run, whatever the policy says.
            if (!ok || load(url.href) !== false) code(ok, url.origin === home.origin ? url.pathname : url.href)
          }
        }
        continue
      }
      if (it.tag === "textarea") page.text += words(it.inside)
      if (it.tag === "form") {
        const to = new URL(it.at.action || home, home)
        page.forms.push({ to: to.href, may: may.send(to) })
      }
      if (it.tag === "img" && it.at.src !== undefined) {
        const url = new URL(it.at.src, home)
        if (may.load("img-src", url)) page.loaded.push(url.href)
      }
      for (const key of Object.keys(it.at)) if (/^on\w/.test(key)) code(may.attribute(), it.at[key])
      if (it.tag === "a" && it.at.href !== undefined) {
        // A browser drops tabs and new lines, and what's in front.
        const to = it.at.href.replace(/[\t\n\r]/g, "").replace(/^[\0- ]+/, "")
        link = { text: "", to: it.at.href, code: /^javascript:/i.test(to) && may.link() }
        page.links.push(link)
      }
    }
    page.text = page.text.replace(/\s+/g, " ").trim()
    return page
  }

  // --- The browser ---

  const SIMPLE = ["GET", "HEAD", "POST"]
  const PLAIN = ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]
  // Headers a page may send to another site without asking first.
  const free = ([name, value]) => ["accept", "accept-language", "content-language"].includes(name)
    || (name === "content-type" && PLAIN.includes(value.split(";")[0].trim().toLowerCase()))
  const names = (value) => (value ?? "").split(",").map((s) => s.trim()).filter(Boolean)

  const browser = ({ cdn: shared, language, cookie } = {}) => {
    const cache = makeCache(false)
    const next = (req) => (shared ? shared.get(req) : deliver(req))
    const send = (req, how = {}) => {
      if (language && !req.headers.has("accept-language")) req.headers.set("accept-language", language)
      return through(cache, req, next, { mine: "copy", ...how })
    }
    const make = (url, { method = "GET", headers, body } = {}, base = HOME) => {
      const to = new URL(url, base)
      to.hash = ""
      const req = { url: to.href, method: String(method).toUpperCase() === "PATCH" ? String(method) : SIMPLE.concat("PUT", "DELETE", "OPTIONS").find((m) => m === String(method).toUpperCase()) ?? String(method), headers: new Headers(headers) }
      if (body !== undefined && body !== null) {
        if (req.method === "GET" || req.method === "HEAD") throw new TypeError("Request with GET/HEAD method cannot have body.")
        req.body = String(body)
        if (!req.headers.has("content-type")) req.headers.set("content-type", body instanceof URLSearchParams ? "application/x-www-form-urlencoded;charset=UTF-8" : "text/plain;charset=UTF-8")
      }
      return req
    }

    const open = (url, how = {}) => {
      let req = make(url, how)
      if (cookie) req.headers.set("cookie", cookie)
      let ms = 0
      for (let hops = 0; hops < 20; hops++) {
        const res = send(req, how)
        ms += res.ms
        const to = [301, 302, 303, 307, 308].includes(res.status) && res.headers.get("location")
        if (!to) return { ...res, ms, url: req.url }
        const keep = res.status > 303 || req.method === "GET"
        req = make(to, keep ? req : {}, req.url)
        if (cookie) req.headers.set("cookie", cookie)
      }
      throw new TypeError("Failed to fetch")
    }

    // A script on a page may send almost anything to another site. It only reads the
    // answer when that site says so, and has to ask first for what a form can't send
    // (the Fetch standard, "CORS protocol").
    const page = (origin = HOME) => {
      const load = (url, init = {}) => {
        const req = make(url, init, origin)
        const other = new URL(req.url).origin !== origin
        const trusted = init.credentials === "include"
        if (cookie && (!other ? init.credentials !== "omit" : trusted)) req.headers.set("cookie", cookie)
        if (!other) {
          if (req.method !== "GET" && req.method !== "HEAD") req.headers.set("origin", origin)
          return send(req)
        }
        const mayRead = (res) => {
          const to = res.headers.get("access-control-allow-origin")?.trim()
          if (trusted) return to === origin && res.headers.get("access-control-allow-credentials")?.trim() === "true"
          return to === "*" || to === origin
        }
        const asks = [...req.headers].filter((h) => h[0] !== "cookie" && !free(h)).map(([name]) => name).sort()
        let ms = 0
        if (asks.length || !SIMPLE.includes(req.method)) {
          const first = { url: req.url, method: "OPTIONS", headers: new Headers({ origin, "access-control-request-method": req.method, ...(asks.length && { "access-control-request-headers": asks.join(",") }) }) }
          const res = deliver(first)
          ms = res.ms
          const star = (list) => !trusted && list.includes("*")
          const methods = names(res.headers.get("access-control-allow-methods"))
          const allowed = names(res.headers.get("access-control-allow-headers")).map((n) => n.toLowerCase())
          const fine = res.status >= 200 && res.status < 300 && mayRead(res)
            && (SIMPLE.includes(req.method) || methods.includes(req.method) || star(methods))
            && asks.every((n) => allowed.includes(n) || (star(allowed) && n !== "authorization"))
          if (!fine) return { ...res, ms, blocked: "before", body: "" }
        }
        req.headers.set("origin", origin)
        const res = send(req)
        return { ...res, ms: ms + res.ms, ...(!mayRead(res) && { blocked: "after", body: "" }) }
      }
      return { fetch: load }
    }
    const visit = (url) => {
      const res = open(url)
      return render(res.body, {
        csp: res.headers.get("content-security-policy"),
        at: res.url,
        load: (file) => {
          try { return open(file).status === 200 } catch { return false }
        },
      })
    }
    return { open, page, visit, keeps: cache.has }
  }

  // --- A learner's own server code ---

  // Safari got this one late.
  Response.json ??= (value, init = {}) => {
    const headers = new Headers(init.headers)
    if (!headers.has("content-type")) headers.set("content-type", "application/json")
    return new Response(JSON.stringify(value), { ...init, headers })
  }
  const call = async (handle, what, { json, body, as, headers, real } = {}) => {
    const [method, path] = what.split(" ")
    const sent = new Headers(headers)
    if (json !== undefined) sent.set("Content-Type", "application/json")
    if (as) sent.set("Authorization", "Bearer " + as)
    let res
    try {
      res = await handle(new Request(new URL(path, HOME), { method, headers: sent, body: json === undefined ? body : JSON.stringify(json) }))
    } catch (broke) {
      // A mistake in the code is something the learner has to see, unless the step is
      // about what a visitor gets then.
      if (!real) throw broke
      return { status: 500, type: "", text: "", headers: new Headers(), broke }
    }
    if (!(res instanceof Response)) __fail("noResponse", handle.name || "handle")
    const text = await res.text()
    let value
    try { value = JSON.parse(text) } catch {}
    return { status: res.status, type: (res.headers.get("content-type") ?? "").split(";")[0], text, json: value, headers: res.headers }
  }

  // --- fetch for the learner's own code ---

  // Not self.fetch, because a step with a page has a self of its own. And not only fetch,
  // because Chrome refuses that in strict code: a worker inherits its fetch.
  new Function("return this")().fetch = (url, init = {}) => new Promise((yes, no) => {
    let res
    try {
      own ??= browser()
      res = own.page(HOME).fetch(url, init)
      if (res.blocked) throw new TypeError("Failed to fetch")
    } catch (err) {
      return void setTimeout(() => no(err), 300)
    }
    const empty = [101, 204, 205, 304].includes(res.status)
    const made = new Response(empty ? null : res.body, { status: res.status, headers: res.headers })
    Object.defineProperty(made, "url", { value: new URL(url, HOME).href })
    const timer = setTimeout(() => yes(made), res.ms)
    const stop = () => { clearTimeout(timer); no(init.signal.reason) }
    if (init.signal?.aborted) stop()
    else init.signal?.addEventListener("abort", stop)
  })

  // On our clock, like everything else that waits.
  AbortSignal.timeout = (ms) => {
    const stop = new AbortController()
    setTimeout(() => stop.abort(new DOMException("The operation timed out.", "TimeoutError")), ms)
    return stop.signal
  }

  return { said, request, answer, call, render, server, json, cdn, browser, wait, rules, offline: (v = true) => { cut = v } }
})()
`
