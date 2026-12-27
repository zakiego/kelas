import type { PyodideInterface } from "pyodide"

// Runs a learner's Python inside a loaded Pyodide, which is real CPython. The browser
// does this in a worker (python.worker.ts) and the lesson check in Node, so both
// grade with the same code.

export type PythonRequest =
  | { mode: "run"; src: string }
  | {
      mode: "draw"
      src: string
      // Code like "guess(x)", worked out for each of the spots, and the places the
      // code has been.
      line: string
      walk?: string
      spots: number[]
    }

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
}

export type PythonReply = {
  logs: string[]
  error?: PythonError
  // It ran out of time.
  stopped?: boolean
  drawing?: { line: (number | null)[]; walk: (number | null)[][] | null }
}

// Enough for any lesson. Past it, a loop prints forever.
const MOST = 20_000

const HARNESS = String.raw`
import builtins, io, json, math, sys, time, traceback, warnings

warnings.simplefilter("ignore")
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
            self.text.append(text)
            self.size += len(text)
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

def describe(e, src):
    kind = type(e).__name__
    if isinstance(e, SyntaxError) and e.filename == FILE:
        line, text = e.lineno or 0, e.msg or ""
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
    lines = src.split("\n")
    code = lines[line - 1] if 0 < line <= len(lines) else ""
    bare = code.lstrip()
    return {"kind": kind, "text": text, "line": line, "code": bare.rstrip(), "indent": len(code) - len(bare)}

def execute(src):
    screen, was = Screen(), (sys.stdout, sys.stderr)
    # A fresh set of names, so nothing is left over from the run before.
    names = {"__name__": "__main__", "__builtins__": builtins}
    out = {}
    sys.stdout = sys.stderr = screen
    try:
        exec(compile(src, FILE, "exec", dont_inherit=True), names)
    except KeyboardInterrupt:
        out["stopped"] = True
    except SystemExit:
        pass
    except BaseException as e:
        out["error"] = describe(e, src)
    finally:
        sys.stdout, sys.stderr = was
    lines = "".join(screen.text).split("\n")
    if lines[-1] == "":
        lines.pop()
    out["logs"] = lines[:50] if out.get("stopped") else lines
    return out, names

def number(v):
    try:
        return float(v) if isinstance(v, (int, float)) and math.isfinite(v) else None
    except OverflowError:
        return None

def draw(src, line, walk, spots):
    out, names = execute(src)
    drawing = {"line": [], "walk": None}
    if "error" not in out and "stopped" not in out:
        try:
            at = eval("lambda x: (" + line + ")", names)
            drawing["line"] = [number(at(x)) for x in spots]
            if walk:
                drawing["walk"] = [[number(v) for v in spot] for spot in eval(walk, names)]
        except Exception:
            pass
    out["drawing"] = drawing
    return out

def answer(message):
    ask = json.loads(message)
    if ask["mode"] == "draw":
        out = draw(ask["src"], ask["line"], ask.get("walk"), ask["spots"])
    else:
        out, _ = execute(ask["src"])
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

  return (ask: PythonRequest, limit: number): PythonReply => {
    const before = stops
    end = Date.now() + limit
    try {
      return JSON.parse(answer(JSON.stringify(ask))) as PythonReply
    } catch (err) {
      // The signal came while our own code was busy with the result.
      if (stops > before) return { logs: [], stopped: true }
      throw err
    } finally {
      end = Infinity
    }
  }
}
