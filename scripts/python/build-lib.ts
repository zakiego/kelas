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

// The files the browser gets. The same input gives the same bytes, so a release that
// didn't touch Python doesn't make anyone download it again.
export async function pythonFiles() {
  const { version } = JSON.parse(
    await readFile(join(DIR, "package.json"), "utf8")
  ) as { version: string }
  const key = createHash("sha256")
    .update(version + PACK + MODULES.join())
    .digest("hex")
    .slice(0, 12)
  const cache = join(DIR, "../.cache/kelas-python")
  const lib = join(cache, `python-lib-${key}.zip`)

  if (!(await stat(lib).catch(() => null))) {
    const py = await loadPyodide({
      indexURL: `${DIR}/`,
      // The order of a set is part of the compiled code.
      env: { PYTHONHASHSEED: "0" },
    })
    py.runPython(PACK, {
      globals: py.toPy({ modules: JSON.stringify(MODULES) }),
    })
    await mkdir(cache, { recursive: true })
    // Two builds can do this at the same time.
    const part = `${lib}.${process.pid}`
    await writeFile(part, py.FS.readFile("/lib.zip"))
    await rename(part, lib)
  }
  return {
    dir: DIR,
    lock: join(DIR, "pyodide-lock.json"),
    loader: join(DIR, "pyodide.mjs"),
    glue: join(DIR, "pyodide.asm.mjs"),
    wasm: join(DIR, "pyodide.asm.wasm"),
    lib,
  }
}
