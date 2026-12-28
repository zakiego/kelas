import type { Corner, Size } from "@/components/lesson/tutor/use-window"
import type { Block, LevelId } from "@/lessons/types"
import type { CodeSize } from "@/lib/code-size"
import type { Theme } from "@/lib/theme"
import type { Lang } from "./lang"

// Every word of the app outside the lessons. `Ui` is the shape a translation has
// to fill, so a missing or extra string fails the typecheck.
export const en = {
  // Which language this is, for words that come with something else.
  lang: "en" as Lang,
  settings: {
    title: "Settings",
    language: "Language",
    theme: "Theme",
    themes: {
      device: "Device",
      light: "Light",
      dark: "Dark",
    } satisfies Record<Theme, string>,
    codeSize: "Code size",
    codeSizes: {
      xs: "Smallest",
      s: "Small",
      m: "Default",
      l: "Large",
      xl: "Largest",
    } satisfies Record<CodeSize, string>,
  },

  nav: {
    home: "Home",
    roadmap: "Roadmap",
    paths: "Paths",
    main: "Main",
    sidebar: "Sidebar",
    sidebarAbout: "Links to every page",
    toggleSidebar: "Toggle sidebar",
    // The name of the page above follows.
    backTo: "Back to",
  },

  common: {
    start: "Start",
    continue: "Continue",
    back: "Back",
    done: "Done",
    close: "Close",
    loading: "Loading",
    niceWork: "Nice work",
    showAnswer: "Show answer",
    check: "Check",
    correct: "Correct",
    right: "Right.",
    notQuite: "Not quite.",
    tryAgain: "Try again",
    run: "Run",
    code: "Code",
    // From an hour and a half on in hours, by the half.
    minutes: (n: number) =>
      n < 90 ? `${n} min` : `${Math.round(n / 30) / 2} h`,
    lessons: (n: number) => `${n} ${n === 1 ? "lesson" : "lessons"}`,
    pathProgress: "Path progress",
    levelProgress: "Level progress",
    roadmapProgress: "Roadmap progress",
  },

  levels: {
    names: {
      basic: "Basic",
      intermediate: "Intermediate",
      advanced: "Advanced",
    } satisfies Record<LevelId, string> as Record<LevelId, string>,
    range: (first: LevelId, last: LevelId): string =>
      `${en.levels.names[first]} to ${en.levels.names[last]}`,
    // `goal` comes from the lessons.
    goal: (goal: string) => `After this you can ${goal}`,
    needs: (needs: string) => `Good to know first: ${needs}`,
    checkpoint: "Checkpoint",
    passed: "Passed",
    skip: "Skip to the checkpoint",
    doneOf: (n: number, total: number) => `${n} of ${total}`,
  },

  meta: {
    title: "Kelas: learn the web by poking at it",
    description:
      "Interactive lessons on how the web works, with animations, quizzes and live code",
    landingTitle: "Kelas: go back to fundamentals",
    landingDescription:
      "Anyone can make software now. Kelas teaches how it works, in short lessons you do in the browser",
    imageAlt:
      "Go back to fundamentals, next to three white steps and a blue ball",
    home: "Home",
    paths: "Paths",
    signIn: "Sign in",
    roadmap: (title: string) => `${title} roadmap`,
  },

  // The groups on the Paths page.
  groups: {
    start: "Start here",
    build: "Build things",
    login: "Logins and security",
    think: "How computers find things",
    ai: "AI and data",
    more: "More",
  },

  notFound: {
    title: "Page not found",
    back: "Back to lessons",
    start: "Go to the front page",
  },

  loadFailed: {
    title: "This page didn't load",
    body: "Check your connection and try again",
  },

  account: {
    label: "Account",
    signIn: "Sign in",
    signOut: "Sign out",
    signOutFailed: "Couldn't sign out. Try again",
  },

  login: {
    title: "Save your progress",
    signedInAs: (name: string) => `Signed in as ${name}`,
    keepLearning: "Keep learning",
    soon: "Sign-in opens soon",
    github: "Continue with GitHub",
    google: "Continue with Google",
    notAllowed: "This account can't sign in",
    failed: "Couldn't sign in. Try again",
    down: "Sign-in isn't working right now. Try again in a minute",
    unchecked: "We can't check your account right now",
  },

  landing: {
    title: "Go back to fundamentals",
    subtitle: "Anyone can make software now and Kelas teaches how it works",
    start: "Start learning",
    continueLearning: "Continue learning",
    levels: "Levels",
    steps: {
      basic: "Understand the idea",
      intermediate: "Build it yourself",
      advanced: "Defend your choices",
    } satisfies Record<LevelId, string> as Record<LevelId, string>,
    art: "Three steps with a blue ball on one of them",
    // One headline in two tones.
    tools: "The tools change every year",
    ideas: "and the ideas under them stay",
    tryTitle: "Change one letter and see what happens",
    trySubtitle: "A hash is a fingerprint for text",
    changed: (n: number) => `${n} of 64 characters changed`,
    unchanged: "This is the hash of hello",
    goals: "Go where you want to go",
    end: "Take the first step",
    licenses: "Licenses",
    madeBy: "Made by Zakiego",
  },

  home: {
    stepsLeft: (n: number) => `${n} ${n === 1 ? "step" : "steps"} left`,
    now: "Now",
    alsoStarted: "Also started",
    pickAnother: "Pick another path",
    finished: (path: string) => `You finished ${path}`,
    passed: (path: string, level: string) => `You passed ${path}, ${level}`,
    allFinished: "You finished every path",
    review: "Review a path",
  },

  roadmap: {
    doneOf: (n: number, total: number) => `${n} of ${total} lessons`,
    skipped: (n: number) => `${n} skipped`,
    pick: "Pick a goal",
    others: "Other goals",
    mine: "Your goal",
    choose: "Make this my goal",
    nextLesson: "Next lesson",
    reached: "You made it",
    stages: "Stages",
    here: "You're here",
  },

  path: {
    lessons: "Lessons",
    locked: "Locked",
    review: "Review",
    open: "Open",
    nextOnRoadmap: "Next on the roadmap",
    python:
      "The code here runs in Python. That's a 5 MB download, only once, so wifi helps",
    levels: "Levels",
    comingUp: "Coming up",
    alwaysOpen: "always open",
    opens: "Each one opens after the one before it",
    backTo: (page: string) => `Back to ${page}`,
    lastStep: "See the last step",
    finishFirst: (title: string) => `Finish ${title} first`,
    lessonComplete: "Lesson complete",
    pathComplete: "Path complete",
    levelPassed: (level: string) => `${level} passed`,
    // For someone who passed the checkpoint without the lessons.
    lessonsStay: "The lessons you skipped stay open",
    next: "Next",
    startLevel: (level: string) => `Start ${level}`,
    startPath: (path: string) => `Next: ${path}`,
    findAnother: "Find another path",
  },

  player: {
    replay: "Replay",
    progress: "Lesson progress",
    noHelp: "You skipped lessons to get here, so there are no hints",
    selectToAsk: "Select text to ask about it",
    codeLang: "Programming language",
    kinds: {
      read: "Learn",
      "hash-lab": "Try it",
      "token-lab": "Try it",
      quiz: "Check",
      sort: "Sort it",
      trace: "Be the computer",
      order: "Put it in order",
      load: "Try it out",
      essay: "Explain it",
      code: "Write code",
      write: "Write it yourself",
    } satisfies Record<Block["kind"], string> as Record<Block["kind"], string>,
  },

  read: { gotIt: "Got it" },

  quiz: { tryAnother: "Try another" },

  sort: {
    pick: "Drag a card into a group, or press a group for the raised card",
    move: "Drag a card to move it, or press it",
    takeOut: "Take it out of its group",
    count: (right: number, total: number) => `${right} of ${total} are right.`,
    doubt: "Move the ones you doubt",
    again: "Sort the others again",
    all: (total: number) => `All ${total} are right`,
    // Only spoken by screen readers.
    put: (group: string) => `Put in ${group}.`,
    out: "Taken out of its group.",
    next: (card: string) => `Next: ${card}`,
    allSorted: "All sorted, now check",
    sameAgain: "The same as your last check, so move another one",
    waiting: "not sorted yet",
    inGroup: (group: string) => `in ${group}`,
    raised: "raised",
    isRight: "right",
    isWrong: "wrong",
  },

  order: {
    how: "Drag the cards, or press one and use the arrows",
    howUnused: 'What doesn\'t belong goes under "Not needed"',
    run: "Run it",
    running: "Running",
    up: "Move up",
    down: "Move down",
    unused: "Not needed",
    unusedHow: "Move what doesn't belong down here",
    missing: "It stops here. A step it needs isn't in the list",
    works: "This order works",
    notYet: "This order doesn't work yet",
    prints: "It prints",
    should: "It should print",
    nothing: "nothing",
    said: "What Git says",
    // Only spoken by screen readers.
    place: (n: number, total: number) => `place ${n} of ${total}`,
    moved: (text: string, place: string) => `${text}, ${place}`,
    raised: "raised, move it with the up and down keys",
    fine: "works",
    fails: "goes wrong here",
  },

  trace: {
    start: "Run it",
    how: "It stops at some lines and asks you for a value",
    again: "Run it again",
    values: "Values now, old ones crossed out",
    output: "Output",
    after: "After this line",
    prints: "This line prints",
    round: (n: number) => `Round ${n}`,
    not: (typed: string) => `Not ${typed}.`,
    needsQuotes: "This is text, so it has quotes around it",
    noQuotes: "This is a number, so it has no quotes",
    show: "Show the value",
    right: (value: string) => `Right, ${value}`,
    was: (value: string) => `It's ${value}`,
    goOn: "Go on",
    // The values someone got at the first try.
    first: (right: number, total: number) =>
      right === total
        ? `All ${total} right at the first try`
        : `${right} of ${total} right at the first try`,
    missed: "Look at these again:",
    at: (line: number, round?: number) =>
      round ? `Line ${line}, round ${round}` : `Line ${line}`,
    // Only spoken by screen readers.
    line: (n: number, code: string) => `Line ${n}: ${code}`,
    none: "no value",
    old: (values: string) => `before that ${values}`,
    missedLine: "missed at the first try",
  },

  editor: {
    live: "live",
    symbols: "Code symbols",
    indent: "Move line right",
    dedent: "Move line left",
    suggestions: "Suggestions",
    leave: "To leave the editor, press Escape, then Tab",
    // Only spoken by screen readers.
    suggested: (n: number) => `${n} ${n === 1 ? "suggestion" : "suggestions"}`,
    suggestedKeys: (n: number) =>
      `${n} ${n === 1 ? "suggestion" : "suggestions"}, Down arrow to choose`,
    format: "Format",
    formatAbout: "Line breaks and spacing",
    earlier: (lines: number) => `Code you've seen, ${lines} lines`,
    notes: {
      tidy: "Formatted",
      unread: "Can't format this yet. It isn't finished or has a typo",
      offline: "Format didn't load. Check your connection and try again",
    },
  },

  exercise: {
    pass: "Pass",
    fail: "Fail",
    wanted: (want: string, got: string) => `wanted ${want}, got ${got}`,
  },

  write: {
    label: "Your code",
    placeholder: "Write your code here",
    yours: "Yours prints",
    shouldPrint: "Should print",
    nothing: "Nothing",
    offline:
      "Part of the app didn't load, so this try doesn't count. Check your connection and press Run again",
    hint: (n: number) => `Hint ${n}.`,
    noHints: "Stuck? The lessons before this one teach it",
    goTo: (lesson: string) => `Go to ${lesson}`,
    // NumPy is a part that only some lessons need.
    pythonLoading: {
      python: (percent: string) =>
        `Getting Python, ${percent}%. It's 5 MB, and only the first time`,
      numpy: (percent: string) =>
        `Getting NumPy, ${percent}%. It's 2 MB, and only the first time`,
      both: (percent: string) =>
        `Getting Python and NumPy, ${percent}%. It's 7 MB, and only the first time`,
    },
    pythonStarting: {
      python: "Starting Python",
      numpy: "Starting NumPy",
      both: "Starting Python and NumPy",
    },
    power: "^ isn't a power in Python. That's **, like 3 ** 2",
    goLoading: (percent: string, mb: string) =>
      `Getting Go, ${percent}%. It's ${mb} MB, and only the first time`,
    goStarting: "Building your program",
    goMore: (n: number) =>
      n === 1
        ? "Go found one more thing. Fix this one first"
        : `Go found ${n} more things. Fix this one first`,
    sqlLoading: "Getting the database. It's 0.5 MB, and only the first time",
    // In front of what a ? in the query stands for.
    boundOne: "What the ? is",
    boundMany: "What each ? is, in order",
    // Above the rows of an sql step, and above a table that was changed.
    rowsYours: "Yours gives",
    rowsShould: "Should give",
    afterYours: "With yours",
    afterShould: "Should be",
    rows: (n: number): string =>
      n === 1 ? "1 row" : `${n.toLocaleString("en")} rows`,
    noRows: "No rows",
    moreRows: (n: number) => `and ${n.toLocaleString("en")} more`,
    columnsOff: (got: number, want: number) =>
      got === 1
        ? `Yours has 1 column, and it should have ${want}`
        : `Yours has ${got} columns, and it should have ${want}`,
    rowOrder: "The right rows, but in another order",
    unfinished:
      "BEGIN never got a COMMIT, so the database threw the changes away",
    apart:
      "The rows are right, but the power can still fail between the changes. Put them in one transaction",
    // `when` comes from the lesson, like "it's sold out".
    changesOff: (when: string | undefined, got: number, want: number) =>
      `${when ? `When ${when}, the` : "The"} rows are right, but the database says ${got === 1 ? "1 row" : `${got} rows`} changed, and it should be ${want}. That number is how the app knows if it worked`,
    // What an sql step tried afterwards, and how it went.
    tried: "What",
    triedYours: "Yours",
    triedShould: "Should be",
    outcomes: {
      done: "done",
      refused: "refused",
      nothing: "nothing",
      "nothing changed": "nothing changed",
    } as Record<string, string | undefined>,
    // `when` comes from the lesson, like "a book has no price".
    alsoRows: (when: string) => `Right with these rows, but not when ${when}`,
    alsoRowsError: (when: string, error: string) =>
      `Right with these rows, but when ${when} it's an error: ${error}`,
    oneWay: "One way to write it. Now type it in yourself",
    didYouMean: (name: string) => `Did you mean ${name}?`,
    untyped: (name: string) =>
      `Write a type on ${name}. For a function, that's also the type of what it gives back, after the parentheses`,
    // `when` comes from the lesson. The outputs are what the code prints, and an
    // empty one means it printed nothing.
    alsoWhen: (when: string, want: string, got: string) =>
      `It should also work when ${when}. Then it should print ${want || "nothing"}, and yours prints ${got || "nothing"}`,
    alsoWhenError: (when: string, want: string, error: string) =>
      `It should also work when ${when}. Then it should print ${want || "nothing"}, and yours prints an error: ${error}`,
    // How much work the code does. `when` comes from the lesson, like "1,000 names".
    steps: (n: number) =>
      n === 1 ? "1 step" : `${n.toLocaleString("en")} steps`,
    stepsOver: (n: number) => `more than ${n.toLocaleString("en")} steps`,
    took: (when: string, steps: string) => `With ${when}: ${steps}`,
    slow: (when: string, steps: string, enough: string) =>
      `Your answer is right, but it does too much work. With ${when} it takes ${steps}, and ${enough} can be enough`,
    slowIn: (name: string) =>
      `Most of them are inside ${name}, because it goes through the items one by one too`,
    slowSort: () =>
      "Most of them are for sorting, because a sort goes through the items many times",
    slowCopy: () =>
      "Most of them are for copying a list, because a copy is made item by item",
    workWrong: (when: string, want: string, got: string) =>
      `It works here, but not with ${when}. Then it should print ${want}, and yours prints ${got || "nothing"}`,
    workError: (when: string, error: string) =>
      `It works here, but with ${when} it's an error: ${error}`,
    // Steps with tests.
    tests: {
      yours: "Your tests",
      given: "The tests",
      none: "No test ran yet",
      // The rows that say what the learner's tests have to do.
      have: "Your tests have to",
      pass: "Pass on the code that works",
      red: "Fail on this code, because it has the bug",
      still: "Pass when it's written another way",
      catch: (n: number) =>
        n === 1 ? "Fail on a broken copy" : `Fail on ${n} broken copies`,
      // `say` comes from the lesson, like "an order of exactly 50 pays for shipping".
      caught: (say: string) => `Caught: ${say}`,
      slipped: (say: string) => `Slipped through: ${say}`,
      kept: (say: string) => `Still passes: ${say}`,
      broke: (say: string) => `Fails, but this copy works: ${say}`,
      hidden: (when: string, fault = "") =>
        `These tests pass, but it should also work when ${when}${fault && `. ${fault}`}`,
      // Only for screen readers.
      passed: "Passed.",
      failed: "Failed.",
      waiting: "Not checked yet.",
    },
  },

  // A component someone can use, next to the code.
  live: {
    title: "Your page",
    first: "Press Run to use your component here",
    restart: "Restart",
    offline: "This part didn't load. Check your connection and press Run again",
    says: "React says",
    crashed: "It crashed, and React took it off the page",
  },

  essay: {
    placeholder: "In your own words, English or Indonesian",
    left: (n: number) => `${n} left`,
    yours: "Your answer",
    sample: "Sample answer",
    sampleThenYou: "Sample answer. Now say it your own way",
    notYet: "Not yet.",
    busy: "That's a lot of checks in a row. Wait a minute, then try again.",
    down: "The check isn't working right now. Your answer is still here, so try again.",
    checking: "Checking",
    compare: "Compare it yourself",
    showSample: "Show sample answer",
  },

  hashLab: {
    always: "Always 64 characters",
    typeAnything: "Type anything",
    same: "Same hash",
    typeWord: (word: string) => `Type ${word}`,
    changed: "One letter, new hash",
    changeOne: (word: string) => `Change one letter of ${word}`,
    hashOf: "Hash of",
    input: "Text to hash",
    placeholder: "Type here",
    hash: "Hash",
    yours: "Hash of what you typed",
    progress: "Characters changed",
    count: (n: number) => `${n} of 64 changed`,
    label: (hash: string) => `Hash ${hash}`,
  },

  tokenLab: {
    find: (n: number) => `Find one word that gets cut into ${n} pieces or more`,
    found: "That word is a few pieces, not one",
    input: "Text to cut",
    placeholder: "Type here",
    count: (n: number): string => (n === 1 ? "1 token" : `${n} tokens`),
    ideas:
      "Try your name, a long word or an emoji. A space in front counts too",
    // Under the pieces. The dot is what a space looks like there.
    space: "A · is a space. The number is all the model gets",
    label: (pieces: string) => `Pieces: ${pieces}`,
    source: "This is the real list of GPT-2, a model from 2019",
    failed: "The list didn't load. Check your connection and try again",
    again: "Try again",
  },

  // Text in backticks shows as code.
  board: {
    running: "Running your code…",
    used: (used: number, size: number) => `${used} of ${size} buckets used`,
    outside: (key: string, value: string, size: number) =>
      `\`${key}\` asked for bucket \`${value}\`. Keep it under ${size}`,
    piled: (bucket: string) =>
      `Every key piled into bucket ${bucket}. Add each char code`,
    wrong: "Some keys are in the wrong bucket",
    fewer: "Fewer buckets",
    more: "More buckets",
    size: (n: number) => `${n} buckets`,
    none: "No bucket",
  },

  plot: {
    drawn: "This is what your code gives",
    first: "Press Run to see what your code does",
    // One of the three below can follow, after a comma.
    off: (n: string) => `Off by ${n} on average`,
    loss: (n: string) => `Loss ${n}`,
    closer: "better than before",
    further: "worse than before",
    same: "the same as before",
    walked: (from: string, to: string) => `Loss went from ${from} to ${to}`,
    away: "It jumped off the chart",
    outside: "Your line is outside the chart",
    none: "There's no number to draw yet",
    real: "Real",
    // Points of two kinds, with a border between them. One of `closer`, `further` and
    // `same` can follow.
    wrong: (n: string, all: string) =>
      n === "0"
        ? `All ${all} points are on the right side`
        : `${n} of ${all} points on the wrong side`,
    border: "Your border",
    // Pictures the code reads. One of `closer`, `further` and `same` can follow.
    read: (n: string, all: string) => `${n} of ${all} read right`,
    // Under a picture it got wrong, with what it really is.
    really: (n: string) => `It's a ${n}`,
    // Only for screen readers.
    picture: (n: string, real: string) => `Picture ${n}, a ${real}`,
    says: (n: string, chance: string) => `your code says ${n}, ${chance}`,
    // A table of shares, where every row adds up to 1.
    shares: "Every row shares out its attention. A stronger color is more",
    most: (row: string, col: string, share: string) =>
      `${row}: most to ${col}, ${share}`,
    // The lowest place of the second curve. Its name comes from the lesson.
    lowest: (curve: string, x: string) => `${curve}: lowest at ${x}`,
    line: "Your line",
    before: "Last run",
    steps: "Your steps",
    // Only for screen readers.
    point: (axis: string, x: string, real: string, yours: string): string =>
      `${axis} ${x}: real ${real}, your line ${yours}`,
    thousand: (n: string) => `${n}k`,
  },

  tutor: {
    ask: "Ask AI",
    title: "AI tutor",
    unlocked: "Answer unlocked",
    hintsOnly: "Hints only",
    newChat: "New chat",
    closeTutor: "Close tutor",
    window: {
      title: "Move and resize",
      position: "Position",
      corners: {
        "top-left": "Top left",
        "top-right": "Top right",
        "bottom-left": "Bottom left",
        "bottom-right": "Bottom right",
      } satisfies Record<Corner, string>,
      size: "Size",
      sizes: { s: "Small", m: "Default", l: "Large" } satisfies Record<
        Size,
        string
      >,
    },
    removeQuote: "Remove quote",
    askThis: "Ask about this…",
    askStep: "Ask about this step…",
    message: "Message the tutor",
    stop: "Stop",
    send: "Send",
    thinking: "Thinking…",
    stopped: "Stopped",
    failed: "Couldn't reply",
    busy: "That's a lot of questions in a row. Wait a minute, then try again",
    refused: "Can't help with that one",
    // Buttons that send themselves as the learner's message.
    simplerThis: "Explain this simpler",
    simplerStep: "Explain this step simpler",
    hint: "Give me a hint",
    example: "Give me an example",
    answer: "Show me the answer and why it works",
    aboutPart: "About this part of the lesson:",
  },

  // What a mistake in JavaScript probably is, under what the browser says about it. A
  // `line` is the learner's own code.
  slips: {
    neverClosed: (open: string, line: string, close: string) =>
      `The \`${open}\` in \`${line}\` is never closed. It needs a \`${close}\``,
    closesNothing: (close: string, line: string) =>
      `The \`${close}\` in \`${line}\` closes nothing. Is there one too many?`,
    openQuote: (line: string) => `A quote in \`${line}\` is never closed`,
    openTick: () => "A backtick is never closed",
    apostrophe: (line: string) =>
      `The apostrophe in \`${line}\` ends the text there. Put that text in double quotes`,
    quotes: () =>
      "`${ }` only works between backticks. Between normal quotes it's printed as it is",
    gap: (line: string) =>
      `Something is missing between two values in \`${line}\`, like a comma or a \`+\``,
    parens: (word: string) =>
      `What comes after \`${word}\` goes in parentheses: \`${word} (...)\``,
    elseCheck: () =>
      "`else` has no check of its own. For another check, write `else if (...)`",
    elseIf: (word: string) => `JavaScript writes \`${word}\` as \`else if\``,
    colon: () => "After the parentheses comes a `{`, not a `:`",
    compare: () => "One `=` gives a value. To compare, use `===`",
    comma: (number: string, right: string) =>
      `\`${number}\` is two values in code. A number has a point: \`${right}\``,
    fixed: (name: string) =>
      `\`${name}\` is made with \`const\`, so it keeps its value. One that changes is made with \`let\``,
    taken: (name: string) =>
      `\`${name}\` already exists. To give it a new value, leave out the \`let\` or \`const\``,
    takenConst: (name: string) =>
      `\`${name}\` already exists. Pick another name for the new one`,
    noValue: (name: string) =>
      `\`const\` needs its value right away, like \`const ${name} = 1\``,
    near: (name: string) => `Did you mean \`${name}\`?`,
    python: (word: string, right: string) =>
      `\`${word}\` is Python. In JavaScript it's \`${right}\``,
    isText: (name: string) =>
      `Nothing here is called \`${name}\`. If it's text, put it in quotes`,
    notMade: (name: string) =>
      `The given code uses \`${name}\`, and nothing makes it yet`,
    silent: (print: string) =>
      `Your code prints nothing yet. \`${print}(...)\` does that`,
  },

  // What the code runners say about code they can't run or accept.
  faults: {
    line: (line: string, _code: string, text: string) =>
      `Line ${line}: ${text}`,
    stopped: (seconds: string) => `Stopped after ${seconds}s. Infinite loop?`,
    dockerWord: (word: string) =>
      `A line in a Dockerfile can't start with ${word}`,
    dockerEmpty: (word: string) => `${word} needs something behind it`,
    dockerFrom: () => "The first line has to be FROM",
    dockerList: () =>
      "The part in [ ] needs double quotes around every word, commas between them, and nothing behind it",
    dockerStages: () => "This lesson reads files with one FROM only",
    dockerHere: () => "This lesson can't read <<. Put the command on one line",
    dockerName: (line: string) =>
      `Every line is one name, without quotes or commas. This isn't one: ${line}`,
    dockerCopy: (rest: string) =>
      `COPY needs two things: what to take and where to put it. This says only ${rest}`,
    timersForever: () =>
      "A timer keeps repeating and nothing stops it, so the code never ends",
    tooDeep: () =>
      "A function keeps calling itself and never gets to its end, so too many calls are waiting",
    tooLong: () =>
      "The array got too long to keep. Does the loop that fills it ever end?",
    neverSettles: () =>
      "The code ended while it was still waiting. A promise never got its answer",
    unhandled: (reason: string) =>
      `A promise failed and nothing caught it: ${reason}`,
    awaitOutside: () => "await only works inside an async function",
    noFile: (name: string) =>
      `There's no file called ${name}. It starts with ./ and ends with .js`,
    noExport: (name: string, file: string) => `${file} doesn't export ${name}`,
    // What a test says when it fails.
    testWants: (want: string, got: string) => `Wanted ${want}, got ${got}`,
    testWantsNot: (want: string) => `Wanted anything but ${want}`,
    testIn: (want: string, got: string) => `Wanted ${want} in ${got}`,
    testTwins: (want: string) =>
      `Both are ${want}, but they're two different ones. toEqual compares what's inside`,
    testNoError: () => "Wanted an error, but nothing went wrong",
    testError: (message: string) => `Wanted no error, got: ${message}`,
    testThrew: (message: string) => `It stopped with an error: ${message}`,
    testNeedsFunction: () =>
      "toThrow needs a function to call, like expect(() => pay(0))",
    testNoCheck: (name: string) => `expect has no ${name}`,
    // About functions that vi.fn() made.
    testCalled: () => "Wanted a call, but nobody called it",
    testCalls: (want: string, got: string) =>
      `Wanted ${want === "1" ? "1 call" : `${want} calls`}, got ${got}`,
    testCalledWith: (want: string, got: string) =>
      `Wanted a call with (${want}), got ${got || "no call"}`,
    testNotCalls: (got: string) =>
      got === "0"
        ? "Wanted a call, but nobody called it"
        : `Wanted no such call, got ${got === "1" ? "1 call" : `${got} calls`}`,
    testNotCalledWith: (want: string) => `Wanted no call with (${want})`,
    testNotMock: (got: string) =>
      `Only a function from vi.fn() remembers its calls, and this is ${got}`,
    testNotFunction: (name: string) => `There's no function ${name} to watch`,
    testNotFaked: () =>
      "The clock is still the real one. Call vi.useFakeTimers()",
    testNoVi: (name: string) => `vi.${name} doesn't exist in this lesson`,
    testLate: () =>
      "An expect failed after its test was already over. Is there an await missing?",
    testHook: () =>
      "beforeEach and afterEach need a function, like beforeEach(() => clear())",
    testNotPromise: (got: string) =>
      `resolves and rejects need a promise, got ${got}`,
    testNotAwaited: () =>
      "There's no await in front of this expect, so the test didn't wait for it",
    testAssertions: (want: string, got: string) =>
      `Wanted ${want} checks in this test, and ${got} ran`,
    testInTest: () => "A test can't be inside another test",
    testEmpty: () => "This test has no function, so it checks nothing",
    testSlow: (seconds: string) =>
      `Took over ${seconds} seconds, and then a test counts as failed`,
    noPart: (part: string) => `There is no ${part} in what you return`,
    noThumb: () => "The switch has no thumb inside",
    // A tag without a name is a fragment.
    tagMismatch: (open: string, close: string) =>
      `<${open}> ends with </${close}>, and it needs </${open}>`,
    tagsTogether: () =>
      "Two tags next to each other need something around them, like <> and </>",
    tagOpen: (name: string) => `<${name}> never ends. It needs </${name}>`,
    tagExtra: (name: string) => `</${name}> has no <${name}> before it`,
    pageLeft: () =>
      "The browser sent the form itself and loaded a new page, so everything typed is gone",
    tagNoReturn: () =>
      "There's a tag that isn't given back to anybody. Is there a return in front of it?",
    changedState: () =>
      "You changed a list or an object that's in state. React doesn't notice that. Leave it as it is, and make a new one with the change in it",
    objectChild: (what: string) =>
      `There's a whole object between the tags: ${what}. Only text, numbers and tags can go there. And props arrive as one object, so a component takes them apart with { }`,
    drawsItself: () =>
      "Every draw changes state, and that asks for the next draw. Is a function called right away, like onClick={save()}?",
    noName: (name: string) =>
      `There's a button or box without a name, and nothing called ${name}. A box gets its name from the label around it`,
    drawsForever: () =>
      "It never stops drawing. Something changes state on every draw, and that asks for the next one",
    noButton: (name: string) =>
      `There's no button or box called ${name} on the screen`,
    notAButton: (name: string) =>
      `${name} is on the screen, but it isn't a button, so a keyboard can't press it`,
    noField: (name: string) =>
      `There's no field called ${name}. A field gets its name from a label`,
    notOnScreen: (name: string) => `There's no ${name} on the screen`,
    ignoresOpen: () => "The dialog ignores open",
    ignoresState: (part: string, state: string) =>
      `The ${part} doesn't follow ${state} when that changes`,
    appendText: () => "appendChild needs an element, not text",
    insecureNone: () => "Browsers refuse a SameSite=None cookie without Secure",
    notHeader: (line: string) =>
      `"${line}" isn't a header. A header is one line: its name, a colon, then its value`,
    noFirstLine: () =>
      "The first line is missing. A request starts like GET /menu, an answer like HTTP/1.1 200 OK",
    badFirstLine: (line: string) =>
      `"${line}" can't be a first line. A request starts like GET /menu, an answer like HTTP/1.1 200 OK`,
    noRequest: () => "There's no request yet. It starts like GET /menu",
    noAnswer: () => "There's no answer yet. It starts like HTTP/1.1 200 OK",
    noHtml: () => "There's no HTML to look at. Did it give a text back?",
    noResponse: (name: string) =>
      `${name} didn't give back a Response, so there's nothing to send`,
    methodCase: (method: string) =>
      `${method} isn't a method servers know. Methods are in capitals, like GET`,
    spaceBeforeColon: (name: string) =>
      `There's a space between ${name} and the colon. Servers refuse that`,
    headerInBody: (line: string) =>
      `"${line}" is below an empty line, so it's content now. Headers have to be above it`,
    etagQuotes: (value: string) =>
      `An ETag has double quotes around it, like "${value.replace(/"/g, "")}"`,
    sqlStopped: (seconds: string) =>
      `Stopped after ${seconds}s. It goes through far too many rows`,
  },
  // Messages from JavaScript itself, already in English.
  engine: (text: string) => text,
}

export type Ui = typeof en
