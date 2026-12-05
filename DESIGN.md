# Kelas design

## Decisions

- 2026-12-05, lesson screen: round 1 offered Workspace (light split IDE), Stage (dark one-step-per-screen) and Article (warm scrolling explainer). Zaki leaned to Workspace, then asked for it to be less like DataCamp.
- 2026-12-05, exercise screen: round 2 offered Notebook (one column of cells, output under each), Canvas (your code moves a visual) and Inline (the task and the tests live inside the file). Agent's pick, not Zaki's: Notebook for the lesson layout, Canvas for the code step. Why: watching keys land in buckets teaches more than console text, and it drops DataCamp's fixed instruction panel, editor-over-console and Submit button.
- 2026-12-05, code step: a Canvas/Inline switcher was added, then removed. Zaki: "I dont understand. Just make like before". Keep one way to do the code step, Canvas.
- 2026-12-05, content: two kinds. Short lessons are one page (hashing). Paths are many lessons, each its own page, with an overview at /paths/<slug> (Go, ui-sdk). Every lesson page uses the same step player.
- 2026-12-05, exercises: a code step never asks for a whole function at once. Split it into small fill-in steps, each one changing the visual. Zaki: "you should create step by step, path, instead of give question thats fucking hard". Path lessons lock until the one before is passed.
- 2026-12-05, hashing: turned from one short lesson into a 6-lesson beginner path (what, same, change, one-way, letters, build). Zaki: "You still not make hash beginnner friendly, you should make it as path, teach step by step". One idea per lesson: read two sentences, try it, check. /learn/hashing redirects to /paths/hashing.
- 2026-12-05, home: Ulik is a learning app, not a landing page with a catalog. Zaki: "we dont use landing page as catallg, we build learning app olatform". Home is a sidebar app: Continue learning, Your paths, Try next. Lessons stay full screen without the sidebar.
- 2026-12-05, reading steps: concepts get an analogy line and a small picture. Zaki: "On some materia, you need to give analogy, image or ekse".
- 2026-12-05, phone width: code blocks and editors run edge to edge inside lesson cards on phones (the `bleed` utility). Zaki: "its make the width very small".
- 2026-12-05, lesson flow (round 3): Focus (one step per screen, Continue bar that turns green), Workbench (steps left, hands-on bench right), Guide (tutor chat). Zaki kept Focus. Before that: "Still bad styling and layout and flow. Please dont too atach with belajar.zakiego style, please use your style ass learning coding platform". Home and path pages follow the Focus look.
- 2026-12-05, code surfaces: light editor (Vitesse Light colors, file name bar, green Run in the bar, output attached inside the same frame), no dark terminal blocks. Zaki: "i dont like the current terminak style, make it better". Editable code is 16px on phones and wraps, so iOS never zooms on focus ("avoid zoom in phonne").
- 2026-12-05, phone keyboard: the Continue bar hides while a text field has focus on touch screens, so it never rides up over the step. Zaki: "sometimes input doesnt need to be up", "I mesn the continue button".
- 2026-12-05, name: the app is Kelas at kelas.zakiego.com (code name was Ulik). Unknown paths there 301 to the same path on belajar.zakiego.com, so old kelas links keep working.
- 2026-12-05, accounts: sign in with GitHub (Google turns on when its keys are set). Progress stays in the browser first and syncs to the Lumbung database `kelas` when signed in; sign-in merges both, so no device erases another.
