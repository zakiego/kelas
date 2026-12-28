import { createIsomorphicFn } from "@tanstack/react-start"
import { getRequestHeader } from "@tanstack/react-start/server"

// Which scripts, styles and addresses a page may use, see README.md under "What a page may
// load". It's only reported for now: nothing is blocked, and what would be goes to
// /api/csp.
export const NONCE = "x-kelas-nonce"

export const policy = (nonce: string) =>
  [
    "default-src 'self'",
    // Inline scripts need the nonce of this very answer. A worker made from a blob or a
    // data address gets the page's rules, and it runs what learners write, so eval has to
    // be here until those workers have rules of their own.
    `script-src 'self' 'nonce-${nonce}' 'unsafe-eval'`,
    "worker-src 'self' blob: data:",
    // React writes style attributes, and a learner's page in its frame has its own styles.
    "style-src 'self' 'unsafe-inline'",
    // The pictures of accounts, and the ones that are part of a learner's page.
    "img-src 'self' data: https://avatars.githubusercontent.com https://*.googleusercontent.com",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-src 'none'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "report-uri /api/csp",
  ].join("; ")

// The router puts it on every inline script. In the browser it finds it by itself.
export const readNonce = createIsomorphicFn()
  .server(() => getRequestHeader(NONCE))
  .client(() => undefined)
