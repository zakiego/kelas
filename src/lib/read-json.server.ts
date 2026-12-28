// A request's JSON, or null when it's broken or bigger than anything the app sends. It
// stops reading at the limit, whatever the request says its size is.
const MAX_BYTES = 64 * 1024

export async function readJson(request: Request): Promise<unknown> {
  if (!request.body) return null
  let bytes = 0
  let text = ""
  const decoder = new TextDecoder()
  try {
    for await (const part of request.body) {
      bytes += part.byteLength
      if (bytes > MAX_BYTES) return null
      text += decoder.decode(part, { stream: true })
    }
    return JSON.parse(text + decoder.decode())
  } catch {
    return null
  }
}
