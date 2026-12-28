// The small system a Go program runs on: files in memory, a clock and somewhere to
// print. It answers the calls of WASI preview 1 that Go makes. The compiler and the
// linker run on it too.

export type GoFiles = Map<string, Uint8Array>

export type WasiOptions = {
  args: string[]
  env?: string[]
  // Files by their whole path. What the program writes ends up in here.
  files: GoFiles
  stdin?: Uint8Array
  // Gets what's printed. 1 is normal output, 2 is for errors.
  print: (to: 1 | 2, bytes: Uint8Array) => void
}

const OK = 0
const BADF = 8
const EXIST = 20
const INVAL = 28
const NOENT = 44
const NOSYS = 52
const SPIPE = 70

const DEVICE = 2
const DIRECTORY = 3
const REGULAR = 4

// Thrown to leave a program that called os.Exit, or that's done.
class Exit {
  code: number
  constructor(code: number) {
    this.code = code
  }
}

// A file that's open. `data` has room to grow, `size` is how much of it is real.
type Node = { data: Uint8Array; size: number }
type Open =
  | { kind: "device" }
  | { kind: "directory"; path: string }
  | { kind: "file"; path: string; node: Node; at: number; append: boolean }

// Every program starts at the same moment, so what it prints is the same every time.
// It's the first moment of 2026.
const START = 1_767_225_600_000_000_000n

export async function runWasi(
  module: WebAssembly.Module,
  { args, env = [], files, stdin, print }: WasiOptions
): Promise<number> {
  // There once the program is loaded, before it asks for anything.
  const its = {} as { memory: WebAssembly.Memory }
  const view = () => new DataView(its.memory.buffer)
  const bytes = (at: number, n: number) =>
    new Uint8Array(its.memory.buffer, at, n)
  const text = (at: number, n: number) =>
    new TextDecoder().decode(bytes(at, n).slice())

  // Time only passes when the program looks at the clock or waits. So a second of
  // sleep takes no time, and the order things happen in doesn't depend on the device.
  let now = 0n

  const nodes = new Map<string, Node>()
  const nodeOf = (path: string) => {
    const known = nodes.get(path)
    if (known) return known
    const data = files.get(path)
    if (!data) return
    const node = { data, size: data.length }
    nodes.set(path, node)
    return node
  }
  const isDirectory = (path: string) => {
    const start = path === "/" ? "/" : `${path}/`
    if (path === "/" || path === "/tmp") return true
    for (const name of files.keys()) if (name.startsWith(start)) return true
    return false
  }
  const written = new Set<string>()

  const open = new Map<number, Open>([
    [0, { kind: "device" }],
    [1, { kind: "device" }],
    [2, { kind: "device" }],
    [3, { kind: "directory", path: "/" }],
  ])
  let read = 0

  const resolve = (fd: number, at: number, n: number) => {
    const from = open.get(fd)
    const parts: string[] = []
    const whole = `${from?.kind === "directory" ? from.path : ""}/${text(at, n)}`
    for (const part of whole.split("/")) {
      if (part === "..") parts.pop()
      else if (part && part !== ".") parts.push(part)
    }
    return `/${parts.join("/")}`
  }

  const lists = (at: number, n: number) => {
    const v = view()
    return Array.from({ length: n }, (_, i) =>
      bytes(v.getUint32(at + i * 8, true), v.getUint32(at + i * 8 + 4, true))
    )
  }

  const readAt = (node: Node, at: number, into: Uint8Array[]) => {
    let n = 0
    for (const to of into) {
      const part = node.data.subarray(
        at + n,
        Math.min(node.size, at + n + to.length)
      )
      to.set(part)
      n += part.length
      if (part.length < to.length) break
    }
    return n
  }
  const writeAt = (
    path: string,
    node: Node,
    at: number,
    from: Uint8Array[]
  ) => {
    const n = from.reduce((sum, part) => sum + part.length, 0)
    const end = at + n
    if (end > node.data.length || !written.has(path)) {
      const data = new Uint8Array(Math.max(end, node.data.length * 2, 1024))
      data.set(node.data.subarray(0, node.size))
      node.data = data
      written.add(path)
    }
    for (const part of from) {
      node.data.set(part, at)
      at += part.length
    }
    node.size = Math.max(node.size, end)
    files.set(path, node.data.subarray(0, node.size))
    return n
  }

  const stat = (at: number, type: number, size: number) => {
    bytes(at, 64).fill(0)
    const v = view()
    v.setUint8(at + 16, type)
    v.setBigUint64(at + 24, 1n, true)
    v.setBigUint64(at + 32, BigInt(size), true)
  }

  const strings = (all: string[]) => ({
    sizes: (count: number, size: number) => {
      const v = view()
      v.setUint32(count, all.length, true)
      v.setUint32(
        size,
        all.reduce((n, s) => n + new TextEncoder().encode(s).length + 1, 0),
        true
      )
      return OK
    },
    get: (list: number, to: number) => {
      for (const s of all) {
        const data = new TextEncoder().encode(`${s}\0`)
        view().setUint32(list, to, true)
        bytes(to, data.length).set(data)
        list += 4
        to += data.length
      }
      return OK
    },
  })
  const argList = strings(args)
  const envList = strings(env)

  const calls: Record<string, (...a: never[]) => number> = {
    args_sizes_get: argList.sizes,
    args_get: argList.get,
    environ_sizes_get: envList.sizes,
    environ_get: envList.get,
    proc_exit: (code: number) => {
      throw new Exit(code)
    },
    sched_yield: () => OK,
    random_get: (at: number, n: number) => {
      // The browser gives 64 KB at most in one go.
      for (let i = 0; i < n; i += 65_536)
        crypto.getRandomValues(bytes(at + i, Math.min(65_536, n - i)))
      return OK
    },
    clock_time_get: (id: number, _precision: bigint, to: number) => {
      now += 100n
      view().setBigUint64(to, id === 0 ? START + now : now + 1n, true)
      return OK
    },
    poll_oneoff: (from: number, to: number, n: number, count: number) => {
      const v = view()
      let first: { at: number; wait: bigint } | undefined
      for (let i = 0; i < n; i++) {
        const at = from + i * 48
        if (v.getUint8(at + 8) !== 0) continue
        let wait = v.getBigUint64(at + 24, true)
        if (v.getUint16(at + 40, true) & 1) wait = wait > now ? wait - now : 0n
        if (!first || wait < first.wait) first = { at, wait }
      }
      if (!first) return NOSYS
      now += first.wait
      bytes(to, 32).fill(0)
      v.setBigUint64(to, v.getBigUint64(first.at, true), true)
      v.setUint32(count, 1, true)
      return OK
    },

    fd_prestat_get: (fd: number, to: number) => {
      if (fd !== 3) return BADF
      view().setUint32(to, 0, true)
      view().setUint32(to + 4, 1, true)
      return OK
    },
    fd_prestat_dir_name: (fd: number, to: number) => {
      if (fd !== 3) return BADF
      view().setUint8(to, 47)
      return OK
    },
    fd_fdstat_get: (fd: number, to: number) => {
      const f = open.get(fd)
      if (!f) return BADF
      bytes(to, 24).fill(0)
      const type = { device: DEVICE, directory: DIRECTORY, file: REGULAR }
      view().setUint8(to, type[f.kind])
      bytes(to + 8, 16).fill(255)
      return OK
    },
    fd_fdstat_set_flags: () => OK,
    fd_fdstat_set_rights: () => OK,
    fd_sync: () => OK,
    fd_filestat_get: (fd: number, to: number) => {
      const f = open.get(fd)
      if (!f) return BADF
      if (f.kind === "file") stat(to, REGULAR, f.node.size)
      else stat(to, f.kind === "device" ? DEVICE : DIRECTORY, 0)
      return OK
    },
    fd_filestat_set_size: (fd: number, size: bigint) => {
      const f = open.get(fd)
      if (f?.kind !== "file") return BADF
      const n = Number(size)
      if (n > f.node.size)
        writeAt(f.path, f.node, f.node.size, [new Uint8Array(n - f.node.size)])
      f.node.size = n
      files.set(f.path, f.node.data.subarray(0, n))
      return OK
    },
    fd_close: (fd: number) => (open.delete(fd) ? OK : BADF),
    fd_seek: (fd: number, by: bigint, from: number, to: number) => {
      const f = open.get(fd)
      if (f?.kind !== "file") return SPIPE
      f.at = Number(by) + [0, f.at, f.node.size][from]
      view().setBigUint64(to, BigInt(f.at), true)
      return OK
    },
    fd_read: (fd: number, at: number, n: number, to: number) => {
      const f = open.get(fd)
      if (!f) return BADF
      let got = 0
      if (f.kind === "file") {
        got = readAt(f.node, f.at, lists(at, n))
        f.at += got
      } else if (fd === 0 && stdin) {
        got = readAt({ data: stdin, size: stdin.length }, read, lists(at, n))
        read += got
      }
      view().setUint32(to, got, true)
      return OK
    },
    fd_pread: (fd: number, at: number, n: number, from: bigint, to: number) => {
      const f = open.get(fd)
      if (f?.kind !== "file") return BADF
      view().setUint32(to, readAt(f.node, Number(from), lists(at, n)), true)
      return OK
    },
    fd_write: (fd: number, at: number, n: number, to: number) => {
      const f = open.get(fd)
      if (!f) return BADF
      let got = 0
      if (f.kind === "file") {
        if (f.append) f.at = f.node.size
        got = writeAt(f.path, f.node, f.at, lists(at, n))
        f.at += got
      } else
        for (const part of lists(at, n)) {
          print(fd === 2 ? 2 : 1, part.slice())
          got += part.length
        }
      view().setUint32(to, got, true)
      return OK
    },
    fd_pwrite: (
      fd: number,
      at: number,
      n: number,
      from: bigint,
      to: number
    ) => {
      const f = open.get(fd)
      if (f?.kind !== "file") return BADF
      const got = writeAt(f.path, f.node, Number(from), lists(at, n))
      view().setUint32(to, got, true)
      return OK
    },
    fd_readdir: () => NOSYS,

    path_open: (
      dir: number,
      _look: number,
      at: number,
      n: number,
      how: number,
      _rights: bigint,
      _more: bigint,
      flags: number,
      to: number
    ) => {
      const path = resolve(dir, at, n)
      let fd = 4
      while (open.has(fd)) fd++
      const known = nodeOf(path)
      if (!known && isDirectory(path)) open.set(fd, { kind: "directory", path })
      else {
        if (!known && !(how & 1)) return NOENT
        if (known && how & 4) return EXIST
        const node = known ?? { data: new Uint8Array(0), size: 0 }
        if (how & 8) node.size = 0
        nodes.set(path, node)
        if (how & 9) files.set(path, node.data.subarray(0, node.size))
        open.set(fd, { kind: "file", path, node, at: 0, append: !!(flags & 1) })
      }
      view().setUint32(to, fd, true)
      return OK
    },
    path_filestat_get: (
      dir: number,
      _look: number,
      at: number,
      n: number,
      to: number
    ) => {
      const path = resolve(dir, at, n)
      const node = nodeOf(path)
      if (node) stat(to, REGULAR, node.size)
      else if (isDirectory(path)) stat(to, DIRECTORY, 0)
      else return NOENT
      return OK
    },
    path_filestat_set_times: () => OK,
    path_create_directory: () => OK,
    path_unlink_file: (dir: number, at: number, n: number) => {
      const path = resolve(dir, at, n)
      nodes.delete(path)
      return files.delete(path) ? OK : NOENT
    },
    path_remove_directory: () => OK,
    path_rename: () => NOSYS,
    path_link: () => NOSYS,
    path_symlink: () => NOSYS,
    path_readlink: () => INVAL,
    sock_accept: () => NOSYS,
    sock_shutdown: () => NOSYS,
  }

  const instance = await WebAssembly.instantiate(module, {
    wasi_snapshot_preview1: calls,
  })
  its.memory = instance.exports.memory as WebAssembly.Memory
  try {
    ;(instance.exports._start as () => void)()
    return 0
  } catch (err) {
    if (err instanceof Exit) return err.code
    throw err
  }
}
