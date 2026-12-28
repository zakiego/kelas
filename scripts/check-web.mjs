// Checks the small web behind http and fetch steps against what the standards say:
// caching (RFC 9111), a 304 (RFC 9110), CORS (the Fetch standard) and cookies.
// Run it with `pnpm check:web` after changing src/lib/web-lite.ts.
import { load, vite } from "./app.mjs"

const { runScript } = await load("/src/lib/run-code.ts")
const { faultText } = await load("/src/lib/fault.ts")
const { gradeWrite } = await load("/src/lib/grade-write.ts")
const { buildLessons } = await load("/src/lessons/all.ts")
const { FAIL_RUNTIME } = await load("/src/lib/fault.ts")
const { WEB_RUNTIME } = await load("/src/lib/web-lite.ts")
const { en } = await load("/src/i18n/en.ts")

let checked = 0
const problems = []
const same = (name, got, want) => {
  checked++
  if (got !== want) problems.push(`${name}\n  wanted ${want}\n  got    ${got}`)
}
const said = ({ logs, error }) =>
  [...logs, ...(error ? [`! ${faultText(en, error)}`] : [])].join(" ")

// An http step: what's written, then what the simulation prints about it.
const http = async (text, sim, web = "") =>
  said(await runScript(text, "http", sim, undefined, web))
// A js step with a server behind `fetch`.
const js = async (src, web = "") =>
  said(
    await runScript(
      `"use strict"\n${FAIL_RUNTIME}${WEB_RUNTIME}\n${web}\n${src}`,
      "js"
    )
  )

// --- Reading messages ---

const READ = "console.log(JSON.stringify($web.answer()))"
const starts = "A request starts like GET /menu, an answer like HTTP/1.1 200 OK"
for (const [name, text, want] of [
  [
    "a whole answer",
    "HTTP/1.1 200 OK\nContent-Type: text/html\n\n<h1>Hi</h1>\n\n<p>1</p>",
    '{"status":200,"headers":[["Content-Type","text/html"]],"body":"<h1>Hi</h1>\\n\\n<p>1</p>"}',
  ],
  ["no version and no word", "304", '{"status":304,"headers":[],"body":""}'],
  [
    "any word after the number",
    "HTTP/1.1 404 Nope",
    '{"status":404,"headers":[],"body":""}',
  ],
  [
    "the answer after a request",
    "GET /a HTTP/1.1\nHost: x\n\nHTTP/1.1 204 No Content",
    '{"status":204,"headers":[],"body":""}',
  ],
  [
    "only a request",
    "GET /a",
    "! There's no answer yet. It starts like HTTP/1.1 200 OK",
  ],
  [
    "a header first",
    "Cache-Control: no-store",
    `! The first line is missing. ${starts}`,
  ],
  [
    "words first",
    "please cache",
    `! "please cache" can't be a first line. ${starts}`,
  ],
  [
    "a request without a path",
    "GET",
    `! "GET" can't be a first line. ${starts}`,
  ],
  [
    "a small method",
    "get /a",
    "! get isn't a method servers know. Methods are in capitals, like GET",
  ],
  [
    "no colon",
    "200 OK\nCache-Control max-age=60",
    '! "Cache-Control max-age=60" isn\'t a header. A header is one line: its name, a colon, then its value',
  ],
  [
    "a space before the colon",
    "200 OK\nAge : 1",
    "! There's a space between Age and the colon. Servers refuse that",
  ],
  [
    "a header under an empty line",
    "200 OK\n\nCache-Control: no-store",
    '! "Cache-Control: no-store" is below an empty line, so it\'s content now. Headers have to be above it',
  ],
  [
    "an ETag without quotes",
    "200 OK\nETag: v1",
    '! An ETag has double quotes around it, like "v1"',
  ],
])
  // prettier-ignore
  same(name, await http(text, READ), want)
same(
  "a weak ETag, any case, any number of spaces",
  await http('200\neTaG:   W/"a"  ', READ),
  '{"status":200,"headers":[["eTaG","W/\\"a\\""]],"body":""}'
)

// --- A browser's own cache ---

// Opens a page now, and again after each wait.
const visits = (...waits) => `
  $web.server().on("GET /a", $web.answer())
  const me = $web.browser()
  const seen = [me.open("/a").from]
  for (const time of ${JSON.stringify(waits)}) { $web.wait(time); seen.push(me.open("/a").from) }
  console.log(seen.join())`
for (const [header, waits, want] of [
  ["", ["1 second"], "server,server"],
  [
    "Cache-Control: max-age=60",
    ["59 seconds", "1 second"],
    "server,copy,server",
  ],
  ["cache-control:max-age=60", ["59 seconds"], "server,copy"],
  ['Cache-Control: MAX-AGE="60", public', ["59 seconds"], "server,copy"],
  ["Cache-Control: max-age = 60", ["1 second"], "server,server"],
  ["Cache-Control: max-age: 60", ["1 second"], "server,server"],
  ["Cache-Control: max-age=1h", ["1 second"], "server,server"],
  ["Cache-Control: public", ["1 second"], "server,server"],
  ["Cache-Control: no-store, max-age=60", ["1 second"], "server,server"],
  ["Cache-Control: no-cache, max-age=60", ["1 second"], "server,server"],
  [
    'ETag: "1"\nCache-Control: no-cache',
    ["1 second", "1 day"],
    "server,checked,checked",
  ],
  [
    'ETag: "1"\nCache-Control: max-age=60',
    ["2 minutes", "59 seconds"],
    "server,checked,copy",
  ],
  ['ETag: "1"\nCache-Control: no-store', ["1 second"], "server,server"],
  [
    "Last-Modified: Mon, 01 Jan 2024 00:00:00 GMT",
    ["1 second"],
    "server,guess",
  ],
  [
    "Last-Modified: Mon, 01 Jan 2024 00:00:00 GMT\nCache-Control: max-age=0",
    ["1 second"],
    "server,checked",
  ],
  ["Expires: Fri, 01 Jan 2100 00:00:00 GMT", ["300 days"], "server,copy"],
  [
    "Expires: Fri, 01 Jan 2100 00:00:00 GMT\nCache-Control: max-age=60",
    ["1 hour"],
    "server,server",
  ],
  ["Expires: 0", ["1 second"], "server,server"],
  ["Cache-Control: s-maxage=60", ["1 second"], "server,server"],
  // The old one once more, then a new one.
  [
    "Cache-Control: max-age=60, stale-while-revalidate=60",
    ["90 seconds", "1 second", "3 minutes"],
    "server,copy,copy,server",
  ],
  [
    "Cache-Control: no-cache, stale-while-revalidate=60",
    ["1 second"],
    "server,server",
  ],
  ["Cache-Control: private, max-age=60", ["1 second"], "server,copy"],
  ["Cache-Control: max-age=60\nVary: *", ["1 second"], "server,server"],
])
  // prettier-ignore
  same(header || "no header", await http(`200 OK\n${header}`, visits(...waits)), want)
same(
  "a missing page is only kept when it says so",
  [
    await http("404 Not Found\nETag: \"1\"", visits("1 second")), // prettier-ignore
    await http("404 Not Found\nCache-Control: max-age=60", visits("1 second")),
  ].join(" "),
  "server,server server,copy"
)
same(
  "a reload asks again, unless it's immutable",
  await http(
    "200 OK\nCache-Control: max-age=60",
    `$web.server().on("GET /a", $web.answer()).on("GET /b", { headers: [["Cache-Control", "max-age=60, immutable"]] })
     const me = $web.browser(); me.open("/a"); me.open("/b")
     console.log(me.open("/a", { reload: true }).from, me.open("/b", { reload: true }).from)`
  ),
  "server copy"
)
same(
  "a POST drops the kept page",
  await http(
    "200 OK\nCache-Control: max-age=60",
    `$web.server().on("GET /a", $web.answer()).on("POST /a", { status: 201 })
     const me = $web.browser(); me.open("/a"); me.open("/a", { method: "POST" })
     console.log(me.open("/a").from)`
  ),
  "server"
)
same(
  "a changed page isn't a 304",
  await http(
    "",
    `let v = 1
     $web.server().on("GET /a", () => ({ body: "v" + v, headers: [["ETag", '"' + v + '"']] }))
     const me = $web.browser(); me.open("/a"); v = 2
     const r = me.open("/a"); console.log(r.from, r.status, r.body, r.asked.headers.get("if-none-match"))`
  ),
  'server 200 v2 "1"'
)

// --- A CDN between two people ---

const crowd = `
  $web.server().on("GET /a", $web.answer())
  const cdn = $web.cdn()
  const ana = $web.browser({ cdn }), budi = $web.browser({ cdn })
  console.log([ana.open("/a"), budi.open("/a"), ana.open("/a")].map((r) => r.from + r.ms).join())
  $web.wait("2 minutes")
  console.log(budi.open("/a").from)`
for (const [header, want] of [
  ["", "server320,server320,server320 server"],
  ["Cache-Control: max-age=60", "server320,cdn20,copy0 server"],
  ["Cache-Control: private, max-age=600", "server320,server320,copy0 copy"],
  ["Cache-Control: s-maxage=600", "server320,cdn20,cdn20 cdn"],
  ["Cache-Control: s-maxage=600, max-age=0", "server320,cdn20,cdn20 cdn"],
  ["Cache-Control: s-maxage=0, max-age=60", "server320,server320,copy0 server"],
  ["Cache-Control: no-store", "server320,server320,server320 server"],
  // The CDN keeps it, but asks the server before each use.
  ['Cache-Control: no-cache\nETag: "1"', "server320,cdn320,checked320 checked"],
  [
    'Cache-Control: s-maxage=600, max-age=0\nETag: "1"',
    "server320,cdn20,checked20 checked",
  ],
])
  // prettier-ignore
  same(`CDN, ${header}`, await http(`200 OK\n${header}`, crowd), want)
same(
  "a copy from the CDN keeps its age",
  await http(
    "200 OK\nCache-Control: max-age=60",
    `$web.server().on("GET /a", $web.answer())
     const cdn = $web.cdn(), budi = $web.browser({ cdn })
     $web.browser({ cdn }).open("/a"); $web.wait("50 seconds")
     const first = budi.open("/a").from; $web.wait("9 seconds")
     const second = budi.open("/a").from; $web.wait("2 seconds")
     console.log(first, second, budi.open("/a").from)`
  ),
  "cdn copy server"
)
same(
  "Vary keeps languages apart",
  await http(
    "",
    `$web.server().on("GET /a", (req) => ({ body: req.headers.get("accept-language"), headers: [["Cache-Control", "s-maxage=60"], ["Vary", "Accept-Language"]] }))
     const cdn = $web.cdn()
     console.log(["id", "en", "id"].map((language) => { const r = $web.browser({ cdn, language }).open("/a"); return r.body + r.from }).join())`
  ),
  "idserver,enserver,idcdn"
)
same(
  "an answer to a login isn't shared unless it says so",
  await http(
    "200 OK\nCache-Control: max-age=60",
    `$web.server().on("GET /a", $web.answer())
     const cdn = $web.cdn(), as = { headers: { Authorization: "Bearer x" } }
     $web.browser({ cdn }).open("/a", as); console.log($web.browser({ cdn }).open("/a", as).from)`
  ),
  "server"
)

// --- Another site's page (CORS) ---

const APP = "https://app.example"
const cors = (init, preflight = "$web.answer()") => `
  const s = $web.server("https://api.example").on("OPTIONS /a", ${preflight})
  for (const m of ["GET", "POST", "PUT", "DELETE"]) s.on(m + " /a", { body: "data", headers: $web.answer().headers })
  const r = $web.browser().page("${APP}").fetch("https://api.example/a", ${init})
  console.log(r.blocked ?? "reads", s.log.map((l) => l.split(" ")[0]).join("+"))`
const allow = `Access-Control-Allow-Origin: ${APP}`
const JSON_POST = '{ method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }' // prettier-ignore
const WITH = '{ credentials: "include" }'
for (const [name, headers, init, want] of [
  ["nothing said", "", "{}", "after GET"],
  ["this site may read", allow, "{}", "reads GET"],
  ["any site may read", "Access-Control-Allow-Origin: *", "{}", "reads GET"],
  [
    "another site may read",
    "Access-Control-Allow-Origin: https://evil.example",
    "{}",
    "after GET",
  ],
  ["a slash too many", `${allow}/`, "{}", "after GET"],
  [
    "http isn't https",
    "Access-Control-Allow-Origin: http://app.example",
    "{}",
    "after GET",
  ],
  ["two sites in one header", `${allow}, https://b.example`, "{}", "after GET"],
  [
    "a star and cookies",
    "Access-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true",
    WITH,
    "after GET",
  ],
  ["cookies without a yes", allow, WITH, "after GET"],
  [
    "cookies with a yes",
    `${allow}\nAccess-Control-Allow-Credentials: true`,
    WITH,
    "reads GET",
  ],
  [
    "a form's POST arrives without asking",
    "",
    '{ method: "POST", body: "a=1" }',
    "after POST",
  ],
  ["JSON has to ask, and gets a no", allow, JSON_POST, "before OPTIONS"],
  [
    "JSON has to ask",
    `${allow}\nAccess-Control-Allow-Headers: Content-Type`,
    JSON_POST,
    "reads OPTIONS+POST",
  ],
  [
    "header names in any case",
    `${allow}\nAccess-Control-Allow-Headers: x-a, CONTENT-TYPE`,
    JSON_POST,
    "reads OPTIONS+POST",
  ],
  [
    "DELETE has to ask, and gets a no",
    allow,
    '{ method: "DELETE" }',
    "before OPTIONS",
  ],
  [
    "DELETE has to ask",
    `${allow}\nAccess-Control-Allow-Methods: GET, DELETE`,
    '{ method: "DELETE" }',
    "reads OPTIONS+DELETE",
  ],
  [
    "methods in small letters don't count",
    `${allow}\nAccess-Control-Allow-Methods: delete`,
    '{ method: "DELETE" }',
    "before OPTIONS",
  ],
  [
    "a star for methods",
    `${allow}\nAccess-Control-Allow-Methods: *`,
    '{ method: "PUT" }',
    "reads OPTIONS+PUT",
  ],
  [
    "a star doesn't cover Authorization",
    `${allow}\nAccess-Control-Allow-Headers: *`,
    '{ headers: { Authorization: "x" } }',
    "before OPTIONS",
  ],
])
  // prettier-ignore
  same(`CORS, ${name}`, await http(`204 No Content\n${headers}`, cors(init)), want)
same(
  "CORS, a question that ends in an error",
  await http(
    `500 Oops\n${allow}\nAccess-Control-Allow-Methods: DELETE`,
    cors('{ method: "DELETE" }')
  ),
  "before OPTIONS"
)
same(
  "CORS, a site's own page doesn't need it",
  await http(
    "",
    `const s = $web.server().on("DELETE /a", { status: 204 })
     const r = $web.browser().page("https://shop.example").fetch("/a", { method: "DELETE" })
     console.log(r.blocked, r.status, s.log.join())`
  ),
  "undefined 204 DELETE /a"
)

// --- fetch ---

const SHOP = `$web.server()
  .on("GET /orders", $web.json([{ id: 7 }]))
  .on("GET /old", { status: 301, headers: [["Location", "/orders"]] })
  .on("GET /broken", { status: 500, body: "Oops" })
  .on("GET /html", { body: "<h1>" })
  .on("GET /slow", $web.json(1))
  .on("POST /orders", (req) => $web.json({ got: req.body, type: req.headers.get("content-type") }, 201))
  .on("DELETE /orders", { status: 204 })`
for (const [name, src, want] of [
  [
    "JSON comes back",
    'const r = await fetch("/orders"); console.log(r.ok, r.status, await r.json())',
    'true 200 [{"id":7}]',
  ],
  [
    "a 404 isn't a failure",
    'const r = await fetch("/nope"); console.log(r.ok, r.status)',
    "false 404",
  ],
  [
    "a 500 isn't one either",
    'const r = await fetch("/broken"); console.log(r.ok, await r.text())',
    "false Oops",
  ],
  [
    "an object isn't JSON yet",
    'const r = await fetch("/orders", { method: "POST", body: { a: 1 } }); console.log(await r.json())',
    '{"got":"[object Object]","type":"text/plain;charset=UTF-8"}',
  ],
  [
    "JSON goes out",
    'const r = await fetch("/orders", { method: "post", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ a: 1 }) }); console.log(r.status, await r.json())',
    '201 {"got":"{\\"a\\":1}","type":"application/json"}',
  ],
  [
    "no content",
    'const r = await fetch("/orders", { method: "DELETE" }); console.log(r.status, await r.text(), r.headers.get("x"))',
    "204  null",
  ],
  [
    "no connection",
    '$web.offline(); try { await fetch("/orders") } catch (e) { console.log(e.name, e.message) }',
    "TypeError Failed to fetch",
  ],
  [
    "a site that isn't there",
    'try { await fetch("https://nope.example/") } catch (e) { console.log(e.name) }',
    "TypeError",
  ],
  [
    "a GET with content",
    'try { await fetch("/orders", { body: "x" }) } catch (e) { console.log(e.name) }',
    "TypeError",
  ],
  [
    "it takes time",
    'const at = Date.now(); await fetch("/orders"); console.log(Date.now() - at >= 300)',
    "true",
  ],
  [
    "giving up",
    'try { await fetch("/slow", { signal: AbortSignal.timeout(100) }) } catch (e) { console.log(e.name) }',
    "TimeoutError",
  ],
  [
    "reading twice",
    'const r = await fetch("/orders"); await r.json(); try { await r.json() } catch (e) { console.log(e.name) }',
    "TypeError",
  ],
])
  // prettier-ignore
  same(`fetch, ${name}`, await js(src, SHOP), want)

const both = {
  ...{ kind: "write", lang: "js", page: true, solution: "", hints: [] },
  web: '$web.server().on("GET /name", { body: "Ana" })',
  after: 'console.log(typeof document, await (await fetch("/name")).text())',
  expected: "object Ana",
}
same("fetch on a page", (await gradeWrite(both, "")).status, "right")
const other = {
  ...both,
  cases: [{ when: "", web: '$web.server().on("GET /name", { body: "Budi" })', expected: "object Budi" }],
} // prettier-ignore
same("a case with a web of its own", (await gradeWrite(other, "")).status, "right") // prettier-ignore

// --- A learner's own server code ---

const CALL = `const tell = async (...a) => { const r = await $web.call(...a); console.log(r.status, r.type || "-", r.text || "-") }`
for (const [name, src, want] of [
  [
    "text goes out as text",
    'await tell(() => new Response("Hi"), "GET /")',
    "200 text/plain Hi",
  ],
  [
    "json goes in and out",
    'await tell(async (r) => Response.json(await r.json(), { status: 201 }), "POST /a", { json: { n: 1 } })',
    '201 application/json {"n":1}',
  ],
  [
    "the request is a real one",
    'await tell((r) => new Response(r.method + " " + new URL(r.url).pathname + " " + r.headers.get("Authorization")), "DELETE /a/7?b=1", { as: "ana" })',
    "200 text/plain DELETE /a/7 Bearer ana",
  ],
  [
    "a 204 has nothing in it",
    'await tell(() => new Response(null, { status: 204 }), "GET /")',
    "204 - -",
  ],
  [
    "what broke is told",
    'await tell(() => { throw new Error("no") }, "GET /")',
    "! no",
  ],
  [
    "or becomes a 500, like on a real host",
    'await tell(async () => { throw new Error("no") }, "GET /", { real: true })',
    "500 - -",
  ],
  [
    "nothing came back",
    'await tell(function handle() {}, "GET /")',
    "! handle didn't give back a Response, so there's nothing to send",
  ],
])
  same(name, await js(`${CALL}\n${src}`), want)

// --- What a page shows and runs ---

// Every line here was compared with Chrome, on a page of its own with these scripts and
// this policy. `onclick` and the like count as running, because one move of the mouse does it.
const RUNS = String.raw`
const html = '<script>inline</script><script nonce="abc">nonced</script><script nonce="old">old</script><script src="/app.js"></script><script nonce="abc" src="https://evil.example/n.js"></script><script src="https://stats.example/count.js"></script><script src="https://evil.example/x.js"></script><script src="/gone.js"></script><img src=x onerror="handler"><a href="java&#115;cript:link">go</a><script type="application/json">data</script>'
$web.server("https://stats.example").on("GET /count.js", {})
$web.server("https://evil.example").on("GET /x.js", {}).on("GET /n.js", {})
const site = $web.server("https://paws.example").on("GET /app.js", {}).on("GET /", { headers, body: html })
const page = $web.browser().visit("https://paws.example/")
const name = (n) => /(\w+)(?:\.js)?$/.exec(n)[1]
console.log([...page.ran.map(name), ...(page.links[0].code ? ["link"] : [])].join(" ") || "nothing")`
const EVERY = "inline nonced old app n count x handler link"
for (const [policy, want] of [
  [undefined, EVERY],
  ["script-src 'self'", "app"],
  ["script-src self", "nothing"],
  ["SCRIPT-SRC 'SELF'", "app"],
  ["default-src 'none'; script-src 'self'", "app"],
  ["script-src 'self'; script-src *", "app"],
  ["script-src: 'self'", EVERY],
  ["img-src 'none'", EVERY],
  ["script-src", "nothing"],
  ["script-src *", "app n count x"],
  ["script-src https:", "app n count x"],
  ["script-src http:", "app n count x"],
  ["script-src 'unsafe-inline'", "inline nonced old handler link"],
  ["script-src 'nonce-abc'", "nonced n"],
  ["script-src 'nonce-ABC'", "nothing"],
  ["script-src 'unsafe-inline' 'nonce-abc'", "nonced n"],
  ["script-src 'self' 'nonce-abc' 'strict-dynamic'", "nonced n"],
  ["script-src 'self' https://stats.example", "app count"],
  ["script-src 'self' stats.example", "app count"],
  ["script-src 'self' https://stats.example:443", "app count"],
  ["script-src 'self' https://stats.example:8443", "app"],
  ["script-src 'self' https://stats.example/", "app count"],
  ["script-src 'self' https://stats.example/other.js", "app"],
  ["script-src 'self' https://*.example", "app n count x"],
  ["script-src 'self' 'https://stats.example'", "app"],
  ["script-src 'self', script-src https://stats.example", "nothing"],
  ["script-src-elem 'self'", "app handler"],
  ["script-src-attr 'unsafe-inline'; script-src 'self'", "app handler"],
])
  same(
    `${policy}`,
    await js(
      RUNS,
      `const headers = ${JSON.stringify(policy === undefined ? [] : [["Content-Security-Policy", policy]])}`
    ),
    want
  )
same(
  "a policy that only reports",
  await js(
    RUNS,
    `const headers = [["Content-Security-Policy-Report-Only", "script-src 'none'"]]`
  ),
  EVERY
)
const SENDS = `const html = '<form action="/a"></form><form action="https://evil.example/b"></form><form></form>'
console.log($web.render(html, { csp, at: "https://paws.example/x" }).forms.map((f) => (f.may ? "yes" : "no")).join(" "))`
for (const [policy, want] of [
  ["script-src 'none'", "yes yes yes"],
  ["default-src 'none'", "yes yes yes"],
  ["form-action 'self'", "yes no yes"],
  ["form-action 'none'", "no no no"],
  ["form-action", "no no no"],
  ["form-action 'self' https://evil.example", "yes yes yes"],
  ["form-action 'self', form-action https:", "yes no yes"],
])
  same(policy, await js(SENDS, `const csp = ${JSON.stringify(policy)}`), want)
const LOOK = (html) =>
  `const page = $web.render(${JSON.stringify(html)})
console.log(JSON.stringify([page.text, page.ran.join(), page.links.map((l) => l.to + (l.code ? " runs" : "")).join()]))`
for (const [html, ...want] of [
  [
    "I <3 cats & dogs &lt;b&gt; &#39;ok&#39; &#x41; &nope;",
    "I <3 cats & dogs <b> 'ok' A &nope;",
    "",
    "",
  ],
  ['<p title="&quot; onclick=&quot;x">q</p>', "q", "", ""],
  ["<img alt=x onerror=f() src=/a>after", "after", "f()", ""],
  ['<img src="/a"onerror="f()">', "", "f()", ""],
  ['<img/src="/a"/onerror="f()">', "", "f()", ""],
  ["<svg onload=f()></svg>s", "s", "f()", ""],
  ["<!-- <script>f()</script> -->seen", "seen", "", ""],
  ["<title><script>f()</script></title>x", "x", "", ""],
  ["<ScRiPt>f()</sCrIpT >end", "end", "f()", ""],
  ["<scr<script>ipt>f()</script>", "ipt>f()", "", ""],
  ["<script>f()", "", "", ""],
  ['<img src=x onerror="f()"', "", "", ""],
  ["<p>1 < 2 and 3 > 2</p>", "1 < 2 and 3 > 2", "", ""],
  [
    '<a href="https://x.example/&quot; onclick=&quot;f()">l</a>',
    "l",
    "",
    'https://x.example/" onclick="f()',
  ],
  ['<a href=" \tJava\nScript:f()">l</a>', "l", "", " \tJava\nScript:f() runs"],
])
  same(html, await js(LOOK(html)), JSON.stringify(want))

// --- Cookies ---

// A step about cookies means the same with the bigger web around it.
const steps = buildLessons()
  .paths.flatMap((p) =>
    p.levels.flatMap((v) => v.lessons.flatMap((l) => l.blocks))
  ) // prettier-ignore
  .filter((b) => b.lang === "http" && b.web === undefined)
const COOKIES = [
  "",
  "Set-Cookie: NAME=VALUE",
  "Set-Cookie: NAME=VALUE; HttpOnly",
  "Set-Cookie: NAME=VALUE; HttpOnly; Secure",
  "Set-Cookie: NAME=VALUE; Secure; SameSite=Lax",
  "Set-Cookie: NAME=VALUE; HttpOnly; Secure; SameSite=Lax",
  "set-cookie: NAME=VALUE; samesite=strict; SECURE; httponly; path=/",
  "Set-Cookie: NAME=VALUE; HttpOnly; Secure; SameSite=None",
  "Set-Cookie: NAME=VALUE; SameSite=None",
  "Set-Cookie: NAME=; Path=/; Max-Age=0",
  "Set-Cookie: NAME=x; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT",
  "Set-Cookie: NAME=; Path=/account; Max-Age=0",
  "Set-Cookie NAME=VALUE",
]
for (const b of steps) {
  const [, name, value] = /(\w+)=([^;]*)/.exec(b.solution)
  for (const line of [b.solution, ...COOKIES]) {
    const src = line.replace("NAME", name).replace("VALUE", value)
    const [old, big] = [
      await gradeWrite(b, src),
      await gradeWrite({ ...b, web: "" }, src),
    ]
    same(
      `${b.title}, ${src}`,
      `${big.status} ${said(big)}`,
      `${old.status} ${said(old)}`
    )
  }
}

await vite.close()
if (problems.length) {
  console.error(problems.join("\n"))
  console.error(`\n${problems.length} of ${checked} checks failed`)
  process.exit(1)
}
console.log(`${checked} checks of the small web pass`)
process.exit(0)
