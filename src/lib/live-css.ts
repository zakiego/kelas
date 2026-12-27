// How a learner's component looks. They write no CSS in these lessons, so plain tags
// have to look like a finished app, and focus has to be easy to see.
export const LIVE_CSS = `
* { box-sizing: border-box }
body {
  margin: 0;
  padding: 16px;
  font: 16px/1.5 system-ui, sans-serif;
  color: #1f2430;
  overflow-wrap: anywhere;
}
#root { display: flex; flex-direction: column; align-items: flex-start; gap: 10px }
#root > * { max-width: 100% }
h1, h2, h3, p, ul, ol, form, article, section, fieldset, figure { margin: 0 }
h1 { font-size: 22px; line-height: 1.25 }
h2 { font-size: 18px; line-height: 1.3 }
h3 { font-size: 16px }
form, section, main, div:not(#root), fieldset, header, footer {
  display: flex; flex-direction: column; align-items: flex-start; gap: 10px;
}
[hidden] { display: none !important }
ul, ol { padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; width: 100% }
ol { list-style: decimal inside }
li { padding: 6px 10px; background: #f3f5f9; border-radius: 8px }
article {
  padding: 12px 14px; border: 1px solid #dfe3ec; border-radius: 12px;
  display: flex; flex-direction: column; gap: 4px;
}
label { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px }
input:not([type=checkbox], [type=radio], [type=range]), select, textarea {
  font: inherit; color: inherit; min-width: 0; max-width: 100%;
  padding: 7px 10px; background: #fff; border: 1px solid #b9c0cf; border-radius: 8px;
}
input[type=checkbox], input[type=radio] { width: 18px; height: 18px; margin: 0; accent-color: #2f5fd0 }
button {
  font: inherit; font-weight: 550; color: #fff; background: #2f5fd0;
  padding: 7px 14px; border: 0; border-radius: 8px; cursor: pointer;
}
li button { padding: 3px 10px; font-size: 14px; margin-left: 8px }
button:hover { background: #2850b4 }
button:disabled { background: #dfe3ec; color: #6b7385; cursor: default }
button[aria-pressed=true] { background: #1b3477 }
a { color: #2f5fd0 }
[role=alert] { color: #b3261e }
[role=status] { color: #4d5568 }
:focus-visible { outline: 3px solid #f0a92e; outline-offset: 2px }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%) }
`
