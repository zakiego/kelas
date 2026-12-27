import type { Corner, Size } from "@/components/lesson/tutor/use-window"
import type { Block } from "@/lessons/types"
import type { CodeSize } from "@/lib/code-size"

// Every word of the app outside the lessons. `Ui` is the shape a translation has
// to fill, so a missing or extra string fails the typecheck.
export const en = {
  settings: {
    title: "Settings",
    language: "Language",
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
    minutes: (n: number) => `${n} min`,
    lessons: (n: number) => `${n} ${n === 1 ? "lesson" : "lessons"}`,
    pathProgress: "Path progress",
    roadmapProgress: "Roadmap progress",
  },

  meta: {
    title: "Kelas: learn the web by poking at it",
    description:
      "Interactive lessons on how the web works, with animations, quizzes and live code",
    landingTitle: "Kelas: learn how code works by trying it",
    landingDescription:
      "Short lessons on hashing, TypeScript and Go that you play in the browser",
    imageAlt: "Kelas lesson card: hello changed to hellp and its hash changed",
    home: "Home",
    paths: "Paths",
    signIn: "Sign in",
    roadmap: (title: string) => `${title} roadmap`,
  },

  notFound: {
    title: "Page not found",
    back: "Back to lessons",
  },

  loadFailed: {
    title: "This page didn't load",
    body: "Check your connection and try again",
  },

  account: {
    label: "Account",
    signIn: "Sign in",
    signOut: "Sign out",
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
  },

  landing: {
    title: "Learn how code works by trying it",
    subtitle: "Short lessons you play in the browser",
    startHashing: "Start with hashing",
    continueLearning: "Continue learning",
    seeAll: "See all paths",
    pick: "Pick a path",
    madeBy: "Made by Zakiego",
    firstLesson: (title: string) => `Lesson 1 · ${title}`,
    finishStep: "Finish the step to continue",
    startLesson: "Start lesson 1",
  },

  home: {
    stepsLeft: (n: number) => `${n} ${n === 1 ? "step" : "steps"} left`,
    now: "Now",
    alsoStarted: "Also started",
    pickAnother: "Pick another path",
    finished: (path: string) => `You finished ${path}`,
    allFinished: "You finished every path",
    review: "Review a path",
  },

  roadmap: {
    doneOf: (n: number, total: number) => `${n} of ${total} lessons`,
    stages: "Stages",
    here: "You're here",
  },

  path: {
    lessons: "Lessons",
    locked: "Locked",
    review: "Review",
    open: "Open",
    nextOnRoadmap: "Next on the roadmap",
    backToPath: "Back to path",
    finishFirst: (title: string) => `Finish ${title} first`,
    lessonComplete: "Lesson complete",
    pathComplete: "Path complete",
    next: "Next",
    findAnother: "Find another path",
    find: "Find a path",
  },

  player: {
    leave: "Leave lesson",
    progress: "Lesson progress",
    selectToAsk: "Select text to ask about it",
    kinds: {
      read: "Learn",
      "hash-lab": "Try it",
      quiz: "Check",
      essay: "Explain it",
      code: "Write code",
      write: "Write it yourself",
    } satisfies Record<Block["kind"], string> as Record<Block["kind"], string>,
  },

  read: { gotIt: "Got it" },

  quiz: { tryAnother: "Try another" },

  editor: {
    live: "live",
    symbols: "Code symbols",
    suggestions: "Suggestions",
    // Only spoken by screen readers.
    suggested: (n: number) => `${n} ${n === 1 ? "suggestion" : "suggestions"}`,
    suggestedKeys: (n: number) =>
      `${n} ${n === 1 ? "suggestion" : "suggestions"}, Down arrow to choose`,
    format: "Format",
    formatAbout: "Line breaks and spacing",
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
    oneWay: "One way to write it. Now type it in yourself",
    untyped: (name: string) => `${name} has no type written on it`,
    // `when` comes from the lesson. The outputs are what the code prints, and an
    // empty one means it printed nothing.
    alsoWhen: (when: string, want: string, got: string) =>
      `It should also work when ${when}. Then it should print ${want || "nothing"}, and yours prints ${got || "nothing"}`,
    alsoWhenError: (when: string, want: string, error: string) =>
      `It should also work when ${when}. Then it should print ${want || "nothing"}, and yours prints an error: ${error}`,
  },

  essay: {
    placeholder: "In your own words, English or Indonesian",
    left: (n: number) => `${n} left`,
    yours: "Your answer",
    sample: "Sample answer",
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
    refused: "Can't help with that one",
    // Buttons that send themselves as the learner's message.
    simplerThis: "Explain this simpler",
    simplerStep: "Explain this step simpler",
    hint: "Give me a hint",
    example: "Give me an example",
    answer: "Show me the answer and why it works",
    aboutPart: "About this part of the lesson:",
  },

  // What the code runners say about code they can't run or accept.
  faults: {
    line: (line: string, _code: string, text: string) =>
      `Line ${line}: ${text}`,
    stopped: (seconds: string) => `Stopped after ${seconds}s. Infinite loop?`,
    noPart: (part: string) => `There is no ${part} in what you return`,
    noThumb: () => "The switch has no thumb inside",
    ignoresOpen: () => "The dialog ignores open",
    appendText: () => "appendChild needs an element, not text",
    insecureNone: () => "Browsers refuse a SameSite=None cookie without Secure",
    notHeader: (line: string) =>
      `"${line}" isn't a header. A header is one line: its name, a colon, then its value`,
    goQuotes: () => "Go text goes in double quotes",
    goOpenText: () => "A piece of text is missing its closing quote",
    goHasNo: (word: string) => `Go has no ${word}`,
    goUnknown: (char: string) => `Go doesn't understand ${char}`,
    // An empty `found` means the line ended.
    goExpected: (want: string, found: string) =>
      `Expected ${want}, found ${found || "the end of the line"}`,
    goUnexpected: (token: string) => `Unexpected ${token}`,
    goAdd: (a: string, b: string) => `Go can't add ${a} and ${b}`,
    goBrace: () => "Keep the { on the same line",
    goUndefined: (name: string) => `undefined: ${name}`,
    goOneValue: () => "Each name needs one value",
    goLeftName: () => "The left side has to be a name",
    goHold: (name: string, kind: string) => `${name} can't hold ${kind}`,
    goNoValue: () => "A value is missing",
    goVar: () => "var needs a type or a value",
    goMissing: (char: string) => `A ${char} is missing`,
    goRange: () => "range needs := before it",
    goNoName: () => "A name is missing",
    goFunc: () => "Write your code inside main",
    goOutside: () => "Code outside a function has to start with a keyword",
    goUnused: (name: string) => `declared and not used: ${name}`,
    goUnusedFmt: () => '"fmt" imported and not used',
  },
  // Messages from JavaScript itself, already in English.
  engine: (text: string) => text,

  figures: {
    replay: "Replay",
    fingerprint: {
      captions: [
        "Three texts, from tiny to huge. Each card is the same size",
        "hi has 2 characters, and its hash has 64",
        "A sentence with 24 characters: also 64",
        "A whole book with 500,000 characters: still 64",
      ],
      actions: ["Hash hi", "Hash the sentence", "Hash the book"],
      alt: [
        "A tiny note that says hi, a page with a sentence and a huge book stand behind three empty cards of the same size",
        "The tiny note presses its finger on the first card and leaves a fingerprint",
        "The page leaves its own fingerprint on the second card, just as big",
        "The huge book leaves its own fingerprint on the third card, still just as big",
      ],
      book: ["a book", "500,000", "characters"],
      size: "64 characters",
    },
    same: {
      captions: [
        "The recipe is cat, and the ingredients are its letters",
        "The first cake, with its hash on top",
        "The same recipe again gives the same cake",
        "And again. It never comes out different",
      ],
      actions: ["Bake cat", "Bake it again", "One more time"],
      alt: [
        "A recipe that says cat stands next to three jars, c, a and t, and an oven. Three plates are empty",
        "The letters go into the oven and a cake comes out. The pattern on top is the hash of cat",
        "A second cake comes out with exactly the same pattern",
        "A third cake comes out, the same as the other two",
      ],
    },
    change: {
      captions: (moved: number) => [
        "Two notes that both say hello, with the same hash",
        "Now one letter is different: hello and hellp",
        `One letter changed, and ${moved} of 64 characters in the hash are different`,
      ],
      actions: ["Change o to p", "Hash it again"],
      alt: [
        "Two notes look exactly alike, and so do their fingerprints",
        "The second note now says hellp, and its card is empty",
        "The second note leaves a fingerprint that looks nothing like the first",
      ],
    },
    oneWay: {
      captions: [
        "The letters of hello are the fruit",
        "Text to hash is easy, like fruit to smoothie",
        "Hash back to text: no blender can do that",
      ],
      actions: ["Blend it", "Now go back"],
      alt: [
        "Five pieces of fruit with the letters of hello lie in a bowl next to a blender and an empty glass",
        "The fruit went through the blender and the glass is full of smoothie. The hash of hello is on it",
        "An arrow from the glass back to the bowl is crossed out. There's only a question mark in the bowl",
      ],
    },
    letters: {
      captions: [
        "26 seats, one for every letter from a to z",
        "c always sits in seat 99",
        "a sits in seat 97",
        "t sits in seat 116",
      ],
      actions: ["Seat c", "Seat a", "Seat t"],
      alt: [
        "The letters c, a and t stand in front of rows of cinema seats, numbered from 97 to 122",
        "c sits in seat 99, the third seat",
        "a sits in seat 97, the very first seat",
        "t sits in seat 116, further back",
      ],
    },
    buckets: {
      captions: (word: string, sum: number, rounds: number, box: number) => [
        `Which box does ${word} go in?`,
        "Each letter is a number",
        `${word} adds up to ${sum}, so it takes ${sum} hops along the boxes`,
        `After box 4 it starts again at 0. That's ${rounds} full rounds, with ${box} hops left over`,
        `The leftover hops end at box ${box}, so ${word} goes in there`,
      ],
      actions: (nextWord?: string) => [
        "Look at the letters",
        "Add them up",
        "Start hopping",
        "Drop it in",
        ...(nextWord ? [`Try ${nextWord}`] : []),
      ],
      alt: (
        word: string,
        sum: number,
        rounds: number,
        box: number,
        numbers: string
      ) => [
        `An envelope named ${word} stands on the first of five boxes, numbered 0 to 4`,
        `The letters show their numbers: ${numbers}`,
        `The numbers are added up to ${sum}`,
        `The envelope hops around all five boxes ${rounds} times, then ${box} more hops from box 0 to box ${box}. ${sum} % 5 = ${box}`,
        `The envelope named ${word} is in box ${box}`,
      ],
      hops: (n: number) => `${n} hops`,
      rounds: (n: number, boxes: number) => `${n} rounds × ${boxes} hops`,
    },
    box: {
      wrong: (value: string, type: string, box: string) =>
        `${value} is a ${type}, so ${box} won’t take it`,
      replaces: (value: string, type: string, old: string) =>
        `${value} is a ${type} too, so it replaces ${old}`,
      fits: (value: string, type: string, box: string) =>
        `${box} takes a ${type}, so ${value} fits`,
      pick: (value: string) => `Pick a box for ${value}`,
      done: "Both boxes hold the right type",
      start: "Drag each value into the box it fits",
      reset: "Start over",
      put: (value: string, box: string) => `Put ${value} in ${box}`,
      noFit: "Doesn’t fit",
    },
    shelf: {
      captions: (length: number) => [
        "An array keeps items in order, like a shelf",
        "The slots count from 0, not 1",
        'items[1] is "cup", the second item',
        `push adds to the end. length is now ${length}`,
      ],
      actions: ["Number the slots", "Get items[1]", 'Push "hat"'],
      is: "is",
    },
    collide: {
      captions: (cat: number, dog: number, act: number) => [
        `cat is in box ${cat} and dog is in box ${dog}`,
        `act has the same letters as cat, so it lands in box ${act} too`,
        `To find act, go to box ${act}, then check each key there`,
      ],
      actions: ["Add act", "Find act"],
      found: "Found",
    },
    token: {
      captions: [
        "A token looks like one long string",
        "Two dots split it into three parts",
        "The payload is only encoded, so anyone can read it",
        "The payload changed but the signature didn't, so the server says no",
      ],
      actions: ["Split at the dots", "Read the payload", "Change Ana to Bob"],
      noMatch: "Doesn't match",
    },
    storage: {
      captions: [
        "One token, three places to keep it",
        "On the hook, any script on the page can take it",
        "In her hand it's harder to reach, but not locked",
        "In the locked box, no script can read it",
        "After a reload her hand is empty",
      ],
      actions: [
        "Let a script in",
        "Try her hand",
        "Try the box",
        "Reload the page",
      ],
      alt: [
        "A hallway with a gold key in three places: on a hook called localStorage, in Ana's hand, called variable, and in a locked box, the HttpOnly cookie, on the browser's desk",
        "A burglar, the script, takes a copy of the key on the hook",
        "The burglar reaches for the key in Ana's hand. She holds it close, and he can't quite get it",
        "The burglar reaches for the box, and it stays locked",
        "The page has reloaded. Ana's hand is empty, and the key is still on the hook and in the box. Only the box passed both tests",
      ],
      variable: "variable",
      reload: "Reload",
      cookie: ["HttpOnly", "cookie"],
    },
    world: {
      ana: "Ana",
      browser: "Ana's browser",
      attacker: "Attacker",
      hello: "Hi, Ana",
      comment: "Nice cats!",
      script: "script",
    },
    steal: {
      captions: [
        "Ana is logged in. Her token hangs in localStorage",
        "A visitor's comment shows up on Ana's page",
        "There's a script hidden in it, and the page runs it",
        "The script sends out a copy. Ana's token is still there, so she notices nothing",
        "With the copy, the attacker is logged in as Ana, on their own computer",
      ],
      actions: [
        "Show the comment",
        "See what's inside",
        "Let it look around",
        "Use the copy",
      ],
      alt: [
        "Ana sits at her page. Her token, a gold key, hangs in localStorage. The attacker sits at another computer that asks to log in",
        "A comment that says Nice cats! goes from the attacker to Ana's page. Masked eyes peek out from behind it",
        "A masked burglar, the script, climbs out of the comment on Ana's page",
        "The burglar reaches for the key. A copy flies to the attacker, and Ana's own key stays on its hook",
        "The attacker's computer shows Ana's page, and the attacker holds a mask of Ana's face",
      ],
      logIn: "Log in",
      copy: "copy",
    },
    httpOnly: {
      captions: [
        "The same script is on Ana's page, but now her token is in a locked box",
        "It can't open the box, so there's no copy to take",
        "So it sends a request instead, and the browser adds the box by itself",
        "The server sees Ana's token and says yes. It can't tell a script sent it",
        "Ana closes the page and the script stops. The attacker has no copy of the token to use later",
      ],
      actions: [
        "Try to open it",
        "Send a request",
        "Deliver it",
        "Close the page",
      ],
      alt: [
        "The burglar is on Ana's page again. The token is in a locked box, the HttpOnly cookie. The attacker waits with empty hands",
        "The burglar reaches for the box, and it stays locked",
        "The burglar sends a request to the server, to delete a photo. The browser attaches the locked box to it",
        "The server gets the request with the box and answers Done, Ana. The photo is gone from Ana's page",
        "The page is closed and the burglar is gone. The photo was deleted, but the box is still locked in Ana's browser and the attacker has no copy",
      ],
      cookie: ["HttpOnly", "cookie"],
      request: ["request", "delete photo"],
      server: "Server",
      yes: "Done, Ana",
      browser: "browser",
      closed: ["Page", "closed"],
      noCopy: ["no", "copy"],
    },
    csrf: {
      captions: [
        "Ana is logged in to her bank, then opens another site",
        "Behind the page, a hidden form goes out to her bank",
        "Her browser adds her cookie by itself",
        "The bank sees Ana's cookie and pays the attacker. It looks like she asked",
        "Same trick, now with SameSite=Lax. A POST from another site gets no cookie",
        "The form still arrives, but the bank can't tell who it is and says no",
      ],
      actions: [
        "Look behind the page",
        "Let the helper sign",
        "Deliver it",
        "Try SameSite=Lax",
        "Deliver it",
      ],
      alt: [
        "Ana looks at a page of cats. Her browser is a helper with her cookie in a locked box. Behind the page it's dark, and two eyes look out",
        "The light goes on behind the page. The attacker hands the helper a form for the bank that says Send money. Ana doesn't see it",
        "The helper puts Ana's cookie on the form. The attacker never touches it",
        "The bank gets the form with the cookie and says Hi, Ana. Her coins are gone, and the attacker holds a bag of money",
        "The attacker hands over the same form. The helper sees that it comes from the cat site and holds the cookie away from it",
        "The bank gets the form without a cookie and asks Who are you? Ana's coins are still there",
      ],
      site: "Funny cats",
      cookie: ["Ana's", "cookie"],
      bank: "Bank",
      form: ["To: bank", "Send money"],
      who: "Who are you?",
    },
    refresh: {
      captions: [
        "Ana just logged in. She has a day pass and a member card",
        "A thief copies her card, and she doesn't notice",
        "15 minutes later her pass runs out",
        "The desk swaps both for new ones",
        "Then the thief shows the old card at the desk",
        "The desk can't tell who's who, so it cancels the login for both",
      ],
      actions: [
        "Watch the thief",
        "Wait 15 minutes",
        "Go to the desk",
        "Let the thief try",
        "See what the desk does",
      ],
      alt: [
        "Ana holds a day pass with a full clock, the access token, and a card with her face, the refresh token. A clerk stands at the front desk. A thief waits in the dark",
        "A copy of Ana's card goes to the thief. Ana still has her own",
        "The clock on Ana's pass is empty and the pass is crossed out. Her card still works",
        "At the desk, Ana gets a full pass and a card in a new color. Her old card is in the rack for used cards, with a hole in it",
        "The thief holds up the copy. It looks just like the card in the rack",
        "The alarm goes off and the clerk says Already swapped. The thief's card and Ana's new card are both crossed out, and her pass works until it runs out",
      ],
      access: ["access", "token"],
      refresh: ["refresh", "token"],
      desk: "Front desk",
      used: ["Used", "cards"],
      thief: "Thief",
      copy: "copy",
      later: (minutes: number) => `+${minutes} min`,
      fresh: "New pass, new card",
      twice: "Already swapped!",
    },
  },
}

export type Ui = typeof en
