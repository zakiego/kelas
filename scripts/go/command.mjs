import { execFile } from "node:child_process"
import { join, resolve } from "node:path"
import { promisify } from "node:util"

const run = promisify(execFile)

// The `go` command of an unpacked Go. Everything it saves stays in the work folder, it
// looks at none of the settings of this computer, and it never fetches another version.
export function goCommand(goroot, work, settings = {}) {
  const [root, dir] = [resolve(goroot), resolve(work)]
  return (args) =>
    run(join(root, "bin/go"), args, {
      cwd: join(root, "src"),
      maxBuffer: 1e8,
      env: {
        HOME: dir,
        PATH: "/usr/bin:/bin",
        GOROOT: root,
        GOCACHE: join(dir, "cache"),
        GOPATH: join(dir, "gopath"),
        GOMODCACHE: join(dir, "modcache"),
        GOTOOLCHAIN: "local",
        GOFLAGS: "-trimpath",
        ...settings,
      },
    }).then(({ stdout }) => stdout)
}
