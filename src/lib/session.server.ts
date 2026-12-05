import { getRequest } from "@tanstack/react-start/server"
import { auth } from "./auth.server"

export async function currentUser() {
  const session = await auth.api.getSession({ headers: getRequest().headers })
  return session?.user ?? null
}
