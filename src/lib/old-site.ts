// belajar.zakiego.com used to be at this address, and links to its lessons are still
// around. These are the pages it had on 2026-12-28, from its sitemap. It doesn't need new
// ones, because a page it got later never had this address.
const HOME = "https://belajar.zakiego.com"

const LESSONS = `
base64 big-o binary-search browser-rendering cache-aside cdn ci-cd circuit-breakers closures code-mode
compression connection-pooling consistent-hashing containers context-switching cookies cors cpu-cache csp csrf
database-indexes debounce digital-signatures dns embedded event-loop feature-flags file-systems floating-point
garbage-collection git graph-search harvest-now-decrypt-later hash-tables hashing http-caching http-requests https
hybrid-key-exchange hydration idempotency ip-routing jwt kernel lazy-loading llm-sampling load-balancing
message-queues meter-keys nat oauth passkeys post-quantum-migration prepaid-meter processes promises
public-key-crypto quic rag ram rate-limiting recursion replication retries semver service-workers sharding
sql-injection sql-joins ssr ssrf tcp tokenizers tool-calling totp transactions udp utf-8 virtual-memory web-workers
webhooks websockets webview xss
`
const TOPICS = `
ai algorithms auth backend data databases devops hardware javascript
mobile networking performance post-quantum security systems web
`

const PAGES = new Set([
  ...LESSONS.trim().split(/\s+/),
  ...TOPICS.trim()
    .split(/\s+/)
    .map((name) => `topics/${name}`),
])

// Where an old link goes now, or null for an address it never had. Each page was there in
// Indonesian too, under /id.
export function oldPage({ pathname, search }: URL) {
  const [, id, page] = /^\/(id(?=\/|$))?\/?(.*?)\/?$/.exec(pathname) ?? []
  return PAGES.has(page) || (id && !page) ? `${HOME}${pathname}${search}` : null
}
