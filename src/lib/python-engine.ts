import type { PyodideInterface } from "pyodide"

// Runs a learner's Python inside a loaded Pyodide, which is real CPython. The browser
// does this in a worker (python.worker.ts) and the lesson check in Node, so both
// grade with the same code.

export type PythonFileText = { name: string; src: string }

export type PythonRequest = {
  src: string
  // Other files the code can open, or import when they end in .py.
  files?: PythonFileText[]
} & (
  | { mode: "run" }
  | {
      mode: "draw"
      // Code like "guess(x)", worked out for each of the spots, and the places the
      // code has been.
      line?: string
      walk?: string
      // Code like "chance(x, y)", when a spot is a place on the chart.
      side?: string
      // The same with a number for each kind, for more than two.
      sides?: string
      // Code that gives a list of [answer, chance], one for each picture.
      says?: string
      // Code that gives a table of numbers from 0 to 1.
      cells?: string
      // Code that gives a list of curves, each one a list of places.
      curves?: string
      spots: number[] | number[][]
    }
)

// What Python said, in its own words. `python-errors.ts` turns it into a sentence.
export type PythonError = {
  // Like "NameError".
  kind: string
  text: string
  // In the code that ran, from 1. 0 when it isn't about a line.
  line: number
  // That line without the spaces in front, and how many there were.
  code: string
  indent: number
  // Where in the line, from 1, for code that can't be read. 0 when it isn't known.
  at: number
  // The line that opened the block, when what's inside it is missing.
  opener?: string
  // There's no code above that line.
  first?: boolean
  // The mistake was made on an earlier line: `rate = 0,5`, a function that lost its
  // name to a number, a list that lost its name to
  // append, or a csv reader that got the name of a file.
  cause?: "comma" | "renamed" | "lost" | "unopened"
  name?: string
}

export type PythonReply = {
  logs: string[]
  error?: PythonError
  // It ran out of time.
  stopped?: boolean
  drawing?: {
    line: (number | null)[]
    walk: (number | null)[][] | null
    sides: (number | null)[][] | null
    says: (number | null)[][] | null
    cells: (number | null)[][] | null
    curves: (number | null)[][][] | null
  }
}

// Enough for any lesson. Past it, a loop prints forever.
const MOST = 20_000

const HARNESS = String.raw`
import builtins, io, json, math, os, re, shutil, sys, time, traceback, warnings

warnings.simplefilter("ignore")
# Python runs this one and only warns, but it never does what a beginner means.
warnings.filterwarnings("error", message='"is', category=SyntaxWarning)
FILE = "main.py"

class Screen(io.TextIOBase):
    def __init__(self):
        self.text, self.size = [], 0
    def writable(self):
        return True
    def write(self, text):
        if not isinstance(text, str):
            raise TypeError(f"write() argument must be str, not {type(text).__name__}")
        if self.size < ${MOST}:
            self.text.append(text[: ${MOST} - self.size])
            self.size += len(text)
            if self.size >= ${MOST}:
                self.text.append("\n[...]")
        return len(text)

class NoInput(Exception):
    pass

def no_input(prompt=""):
    raise NoInput("input")

builtins.input = no_input

# Waiting takes no time, like in a JavaScript step. The code still sees it pass.
slept = 0

def sleep(seconds):
    global slept
    if seconds < 0:
        raise ValueError("sleep length must be non-negative")
    slept += seconds

def with_sleep(clock):
    return lambda: clock() + slept

time.sleep = sleep
for name in ("time", "monotonic", "perf_counter"):
    setattr(time, name, with_sleep(getattr(time, name)))

# Where a step's files are, and where the code can write its own.
HOME = "/home/kelas"
sys.path.insert(0, HOME)

def put(files):
    # Nothing is left over from the run before, also no module it imported.
    os.chdir("/")
    shutil.rmtree(HOME, ignore_errors=True)
    os.makedirs(HOME)
    os.chdir(HOME)
    for name, module in list(sys.modules.items()):
        if (getattr(module, "__file__", None) or "").startswith(HOME):
            del sys.modules[name]
    for file in files:
        with open(file["name"], "w", encoding="utf-8", newline="") as f:
            f.write(file["src"])
    # Python remembers which files a folder had.
    sys.path_importer_cache.pop(HOME, None)

sys.dont_write_bytecode = True

# NumPy, once a lesson needs it. It's imported before a learner's code asks for it,
# because that takes a second on a phone.
numpy = None

def add_numpy():
    global numpy
    sys.path.append("/numpy")
    import numpy as np
    np.random.seed(0)
    numpy = (np, dict(vars(np)), np.get_printoptions(), np.geterr())

def reset_numpy():
    np, names, printing, errors = numpy
    vars(np).update(names)
    np.set_printoptions(**printing)
    np.seterr(**errors)

LIMIT = sys.getrecursionlimit()
BUILTINS = dict(vars(builtins))

# How a block starts in JavaScript. Python only stumbles over what comes after it.
BRACE = re.compile(r"\s*(?:(?:if|for|while|else|elif|def|function)\b|\}).*\{\s*$")

# Lines that Python accepts and only stumbles over later.
CAUSES = [
    ("comma", re.compile(r"\s*(\w+)\s*=\s*-?\d+,\d+\s*(?:#.*)?$")),
    ("renamed", re.compile(r"\s*(\w+)\s*=(?!=).*\b\1\(")),
    ("unopened", re.compile(r".*\b((?:Dict)?[rR]eader)\(\s*[\"']")),
    ("lost", re.compile(r"\s*(\w+)\s*=\s*\1\.append\(")),
]

def describe(e, src):
    kind = type(e).__name__
    more = {"at": 0}
    if isinstance(e, SyntaxError) and e.filename == FILE:
        line, text = e.lineno or 0, e.msg or ""
        more["at"] = e.offset or 0
        above = src.split("\n")[:line]
        opened = re.search(r"on line (\d+)$", text)
        if kind == "IndentationError" and opened:
            more["opener"] = above[int(opened[1]) - 1].strip()
        more["first"] = not any(l.strip() for l in above[:-1])
        brace = next((n for n, l in enumerate(above) if BRACE.match(l)), None)
        if kind == "SyntaxError" and brace is not None:
            line, text = brace + 1, "invalid syntax"
    else:
        line = 0
        for frame, at in traceback.walk_tb(e.__traceback__):
            if frame.f_code.co_filename == FILE:
                line = at
        # The last line of what Python prints, with its own "Did you mean".
        said = traceback.TracebackException.from_exception(e).format_exception_only()
        text = "".join(said).strip()
        head, colon, rest = text.partition(": ")
        text = rest if colon and head.split(".")[-1] == kind else str(e)
        for cause, blame in CAUSES:
            if (kind == "KeyError") != (cause == "unopened"):
                continue
            if kind not in ("TypeError", "AttributeError", "KeyError"):
                break
            for n, l in enumerate(src.split("\n"), 1):
                found = blame.match(l)
                if found and (cause != "renamed" or "not callable" in text) and (cause != "lost" or "None" in text):
                    more.update(cause=cause, name=found[1])
                    line = n
                    break
            if "cause" in more:
                break
    lines = src.split("\n")
    code = lines[line - 1] if 0 < line <= len(lines) else ""
    bare = code.lstrip()
    return {"kind": kind, "text": text, "line": line, "code": bare.rstrip(), "indent": len(code) - len(bare), **more}

def execute(src, files=()):
    put(files)
    if numpy:
        reset_numpy()
    screen, was = Screen(), (sys.stdout, sys.stderr)
    # A fresh set of names, so nothing is left over from the run before.
    names = {"__name__": "__main__", "__builtins__": builtins}
    out = {}
    sys.stdout = sys.stderr = screen
    try:
        exec(compile(src, FILE, "exec", dont_inherit=True), names)
    except KeyboardInterrupt:
        out["stopped"] = True
    except SystemExit as e:
        if isinstance(e.code, str):
            print(e.code)
    except BaseException as e:
        out["error"] = describe(e, src)
    finally:
        sys.stdout, sys.stderr = was
        # What a program did to Python itself is gone for the next one.
        vars(builtins).update(BUILTINS)
        sys.setrecursionlimit(LIMIT)
    lines = "".join(screen.text).split("\n")
    if lines[-1] == "":
        lines.pop()
    out["logs"] = lines[:50] if out.get("stopped") else lines
    return out, names

def number(v):
    # NumPy has numbers of its own, and a yes or no counts as 1 or 0.
    if not isinstance(v, (int, float)) and not (numpy and isinstance(v, numpy[0].generic)):
        return None
    try:
        return float(v) if math.isfinite(v) else None
    except (OverflowError, TypeError):
        return None

def draw(ask):
    out, names = execute(ask["src"], ask.get("files") or ())
    drawing = {"line": [], "walk": None, "sides": None, "says": None, "cells": None, "curves": None}
    if "error" not in out and "stopped" not in out:
        def places(spots):
            return [[number(v) for v in spot] for spot in spots]
        try:
            spots = ask["spots"]
            if ask.get("line"):
                at = eval("lambda x: (" + ask["line"] + ")", names)
                drawing["line"] = [number(at(x)) for x in spots]
            if ask.get("side"):
                at = eval("lambda x, y: (" + ask["side"] + ")", names)
                drawing["line"] = [number(at(x, y)) for x, y in spots]
            if ask.get("sides"):
                at = eval("lambda x, y: (" + ask["sides"] + ")", names)
                drawing["sides"] = places(at(x, y) for x, y in spots)
            if ask.get("says"):
                drawing["says"] = places(eval(ask["says"], names))
            if ask.get("cells"):
                drawing["cells"] = places(eval(ask["cells"], names))
            if ask.get("walk"):
                drawing["walk"] = places(eval(ask["walk"], names))
            if ask.get("curves"):
                drawing["curves"] = [places(curve) for curve in eval(ask["curves"], names)]
        except Exception:
            pass
    out["drawing"] = drawing
    return out

def answer(message):
    ask = json.loads(message)
    if ask["mode"] == "draw":
        out = draw(ask)
    else:
        out, _ = execute(ask["src"], ask.get("files") or ())
    return json.dumps(out)
`

export function makeEngine(py: PyodideInterface) {
  const names = py.runPython("dict()")
  py.runPython(HARNESS, { globals: names })
  const answer = names.get("answer") as (message: string) => string

  // Python looks at this between instructions, and a 2 stops it like Ctrl+C does.
  // So the clock is read here, and an endless loop ends without killing the worker.
  let end = Infinity
  let stops = 0
  const signal = {
    get 0() {
      if (Date.now() < end) return 0
      // Code that catches everything gets asked again.
      end = Date.now() + 200
      stops++
      return 2
    },
    // Python clears it after every look.
    set 0(_) {},
  }
  py.setInterruptBuffer(signal as unknown as Uint8Array)

  // The zip from scripts/python/build-lib.ts.
  const addNumpy = (zip: ArrayBuffer | Uint8Array) => {
    py.unpackArchive(zip, "zip", { extractDir: "/numpy" })
    names.get("add_numpy")()
  }

  const run = (ask: PythonRequest, limit: number): PythonReply => {
    const before = stops
    end = Date.now() + limit
    try {
      const reply = JSON.parse(answer(JSON.stringify(ask))) as PythonReply
      // Code can catch the signal and end as if nothing happened.
      return stops > before ? { ...reply, stopped: true } : reply
    } catch (err) {
      // The signal came while our own code was busy with the result.
      if (stops > before) return { logs: [], stopped: true }
      throw err
    } finally {
      end = Infinity
    }
  }

  return { run, addNumpy }
}
