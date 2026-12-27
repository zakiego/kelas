// Why something failed, safe to log. Drizzle puts the values of a query in its error,
// like a session token or an email, on the lines after the first.
export function reasonOf(error: unknown) {
  let e = error
  while (e instanceof Error && e.cause) e = e.cause
  return e instanceof Error ? `${e.name}: ${firstLine(e.message)}` : "unknown"
}

export const firstLine = (text: string) => text.split("\n")[0].slice(0, 200)
