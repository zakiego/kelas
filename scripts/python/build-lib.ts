import { createHash } from "node:crypto"
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { loadPyodide } from "pyodide"

const DIR = dirname(createRequire(import.meta.url).resolve("pyodide"))

// What a lesson may import, besides what Python needs to start.
const MODULES =
  "abc ast bisect calendar cmath collections contextlib copy csv dataclasses datetime decimal enum fractions functools graphlib hashlib heapq io itertools json keyword math numbers operator os pathlib pprint random re secrets statistics string sys tempfile textwrap time timeit traceback types typing unicodedata uuid zoneinfo _strptime".split(
    " "
  )

// Pyodide's own library is 2.5 MB of source that a phone would have to download and
// then compile at every start. This one has only the modules above, compiled already:
// 1.4 MB, and it starts about four times as fast.
const PACK = `
import importlib, importlib.util, io, json, marshal, sys, zipfile
for name in json.loads(modules):
    importlib.import_module(name)
source = zipfile.ZipFile(next(p for p in sys.path if p.endswith(".zip")))
names = set(source.namelist())
out = io.BytesIO()
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as pack:
    for name in sorted(sys.modules):
        path = name.replace(".", "/")
        for file in (path + ".py", path + "/__init__.py"):
            if file in names:
                # Without docstrings. No lesson reads one.
                code = compile(source.read(file), file, "exec", dont_inherit=True, optimize=2)
                data = importlib.util.MAGIC_NUMBER + bytes(12) + marshal.dumps(code)
                info = zipfile.ZipInfo(file + "c")
                info.compress_type = zipfile.ZIP_DEFLATED
                pack.writestr(info, data)
open("/lib.zip", "wb").write(out.getvalue())
`

// Numbers in bulk, for the lessons that import it. It isn't in the pyodide package, so a
// build gets it from Pyodide's own address, and only takes the file whose hash is in
// the package's list.
const NUMPY = "https://cdn.jsdelivr.net/pyodide"

// The part of NumPy a lesson can use, compiled like the library above. Left out: its
// tests, its tools for C and Fortran, and what only a few people need (fft, polynomial).
// Python's own modules that only NumPy asks for come along, so other lessons don't
// carry them. `base` has the names that are in the library already.
const PACK_NUMPY = `
import importlib.util, io, json, marshal, os, sys, zipfile
sys.path.insert(0, "/numpy-whl")
import numpy as np
# Some parts only load when they're used.
np.random.default_rng(1).normal(size=2)
np.linalg.norm([1, 2])
np.unique([1, 2, 2], return_counts=True)
np.nanmedian([1.0, np.nan])
np.loadtxt(io.StringIO("1 2"))
np.genfromtxt(io.StringIO("1,2"), delimiter=",")
# A file by name goes another way.
np.savetxt("/numbers.csv", [[1, 2]], delimiter=",")
np.loadtxt("/numbers.csv", delimiter=",")
np.genfromtxt("/numbers.csv", delimiter=",")
import urllib.error
np.ma.array([1])
source = zipfile.ZipFile(next(p for p in sys.path if p.endswith(".zip")))
theirs = set(source.namelist())
mine = set(json.loads(base))
out = io.BytesIO()
def add(pack, name, data):
    info = zipfile.ZipInfo(name)
    info.compress_type = zipfile.ZIP_DEFLATED
    pack.writestr(info, data)
def compiled(src, name):
    code = compile(src, name, "exec", dont_inherit=True, optimize=2)
    return importlib.util.MAGIC_NUMBER + bytes(12) + marshal.dumps(code)
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as pack:
    for name in sorted(sys.modules):
        path = name.replace(".", "/")
        if name.split(".")[0] == "numpy":
            file = getattr(sys.modules[name], "__file__", None)
            if not file:
                continue
            data = open(file, "rb").read()
            file = os.path.relpath(file, "/numpy-whl")
            if file.endswith(".so"):
                add(pack, file, data)
            else:
                add(pack, file + "c", compiled(data, file))
        else:
            for file in (path + ".py", path + "/__init__.py"):
                if file in theirs and file + "c" not in mine:
                    add(pack, file + "c", compiled(source.read(file), file))
    # When NumPy can't find a file, it wants to look on the web. That's 185 KB of
    # modules for a place a lesson can't reach, so this says no right away.
    web = "from urllib.error import URLError\\ndef urlopen(*_, **__):\\n    raise URLError('no web here')"
    add(pack, "urllib/request.pyc", compiled(web, "urllib/request.py"))
    # Its license has to come along.
    for folder, _, files in sorted(os.walk("/numpy-whl")):
        for file in sorted(files) if "/licenses" in folder else []:
            path = os.path.join(folder, file)
            add(pack, os.path.relpath(path, "/numpy-whl"), open(path, "rb").read())
open("/numpy.zip", "wb").write(out.getvalue())
`

type Lock = {
  packages: Record<string, { file_name: string; sha256: string }>
}

async function getNumpy(version: string) {
  const { packages } = JSON.parse(
    await readFile(join(DIR, "pyodide-lock.json"), "utf8")
  ) as Lock
  const { file_name, sha256 } = packages.numpy
  const url = `${NUMPY}/v${version}/full/${file_name}`
  for (let n = 1; ; n++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60_000) })
      if (!res.ok) throw new Error(`${res.status} for ${url}`)
      const data = new Uint8Array(await res.arrayBuffer())
      const got = createHash("sha256").update(data).digest("hex")
      if (got !== sha256) throw new Error(`${url} isn't the file it should be`)
      return data
    } catch (err) {
      if (n === 4) throw err
      await new Promise((done) => setTimeout(done, n * 2000))
    }
  }
}

// Two builds can do this at the same time.
async function save(file: string, data: Uint8Array) {
  await mkdir(dirname(file), { recursive: true })
  const part = `${file}.${process.pid}`
  await writeFile(part, data)
  await rename(part, file)
}

const freshPython = () =>
  loadPyodide({
    indexURL: `${DIR}/`,
    // The order of a set is part of the compiled code.
    env: { PYTHONHASHSEED: "0" },
  })

// The files the browser gets. The same input gives the same bytes, so a release that
// didn't touch Python doesn't make anyone download it again.
export async function pythonFiles() {
  const { version } = JSON.parse(
    await readFile(join(DIR, "package.json"), "utf8")
  ) as { version: string }
  const hash = (text: string) =>
    createHash("sha256").update(text).digest("hex").slice(0, 12)
  const cache = join(DIR, "../.cache/kelas-python")
  const inLib = version + PACK + MODULES.join()
  const lib = join(cache, `python-lib-${hash(inLib)}.zip`)
  const numpy = join(cache, `numpy-${hash(inLib + PACK_NUMPY)}.zip`)

  if (!(await stat(lib).catch(() => null))) {
    const py = await freshPython()
    py.runPython(PACK, {
      globals: py.toPy({ modules: JSON.stringify(MODULES) }),
    })
    await save(lib, py.FS.readFile("/lib.zip"))
  }
  if (!(await stat(numpy).catch(() => null))) {
    const wheel = await getNumpy(version)
    const py = await freshPython()
    py.unpackArchive(wheel, "zip", { extractDir: "/numpy-whl" })
    py.FS.writeFile("/lib.zip", new Uint8Array(await readFile(lib)))
    const base = py.runPython(
      'import json, zipfile; json.dumps(zipfile.ZipFile("/lib.zip").namelist())'
    ) as string
    py.runPython(PACK_NUMPY, { globals: py.toPy({ base }) })
    await save(numpy, py.FS.readFile("/numpy.zip"))
  }
  return {
    dir: DIR,
    lock: join(DIR, "pyodide-lock.json"),
    loader: join(DIR, "pyodide.mjs"),
    glue: join(DIR, "pyodide.asm.mjs"),
    wasm: join(DIR, "pyodide.asm.wasm"),
    lib,
    numpy,
  }
}
