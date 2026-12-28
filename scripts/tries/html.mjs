// Other answers to html steps, checked in two browsers by `pnpm check:html`. `right` ones
// are written another way, and `wrong` ones are what beginners write. `say` is the number
// of the check that should tell what's wrong, from 0.
export default {
  "html/tree step 2": {
    right: [
      "<h1>Kites by Pak Tarno!</h1>",
      "<H1>Kites by Pak Tarno</H1>",
      "<header><h1>\n  Kites by Pak Tarno\n</h1></header>",
      "<h1>Kites by <em>Pak Tarno</em></h1>",
    ],
    wrong: [
      "<h1>Kites by Pak Tarno<h1>",
      { src: "Kites by Pak Tarno", say: 1 },
      { src: "<p>Kites by Pak Tarno</p>", say: 1 },
      { src: "<h2>Kites by Pak Tarno</h2>", say: 2 },
      { src: "<h1>Kites</h1>", say: 0 },
      { src: "<strong>Kites by Pak Tarno</strong>", say: 1 },
    ],
  },
  "html/tree step 4": {
    right: [
      "<ul><li>Red diamond<li>Fish<li>Dragon</ul>",
      "<ol>\n<li>Red diamond</li>\n<li>Fish</li>\n<li>Dragon</li>\n</ol>",
      "<ul>\n<li><p>Red diamond</p></li>\n<li>Fish</li>\n<li><strong>Dragon</strong></li>\n</ul>",
    ],
    wrong: [
      { src: "Red diamond, Fish, Dragon", say: 1 },
      { src: "<ul>Red diamond, Fish, Dragon</ul>", say: 2 },
      { src: "<ul><li>Red diamond, Fish, Dragon</li></ul>", say: 2 },
      { src: "<li>Red diamond</li><li>Fish</li><li>Dragon</li>", say: 1 },
      {
        src: "<ul><li>Red diamond</li></ul><ul><li>Fish</li></ul><ul><li>Dragon</li></ul>",
        say: 1,
      },
      { src: "<p>- Red diamond</p><p>- Fish</p><p>- Dragon</p>", say: 1 },
    ],
  },
  "html/tree step 5": {
    right: [
      "<p>Every kite is made <em>by hand</em></p>",
      "<p>Every kite is made <strong>by hand</strong>.</p>",
      "<p>Every kite is made\n  <strong>by hand</strong>",
      "<p>Every kite is made <strong><em>by hand</em></strong></p>",
    ],
    wrong: [
      "<p>Every kite is made <strong>by hand</p></strong>",
      {
        src: "<p>Every kite is made by hand</p><strong>by hand</strong>",
        say: 2,
      },
      { src: "<p>Every kite is made by hand</p>", say: 2 },
      { src: "<strong>Every kite is made by hand</strong>", say: 1 },
      { src: "<p><strong>Every kite is made by hand</strong></p>", say: 2 },
      { src: "Every kite is made <strong>by hand</strong>", say: 1 },
      { src: "<p>Every kite is made</p><strong>by hand</strong>", say: 1 },
    ],
  },
  "html/headings step 2": {
    right: [
      "<section><h2>Opening hours</h2><p>Every Sunday from 9 to 4.</p></section>",
      "<h2>\nOpening hours\n</h2>\n<p>\nEvery Sunday from 9 to 4\n</p>",
    ],
    wrong: [
      { src: "<h1>Opening hours</h1><p>Every Sunday from 9 to 4</p>", say: 2 },
      { src: "<h3>Opening hours</h3><p>Every Sunday from 9 to 4</p>", say: 2 },
      {
        src: "<p><strong>Opening hours</strong></p><p>Every Sunday from 9 to 4</p>",
        say: 1,
      },
      {
        src: "<h2>Opening hours</h2><h3>Every Sunday from 9 to 4</h3>",
        say: 3,
      },
      { src: "<h2>Opening hours Every Sunday from 9 to 4</h2>", say: 1 },
      { src: "<h2>Opening hours</h2>", say: 0 },
    ],
  },
  "html/headings step 4": {
    right: [
      "<section><h3>When it rains</h3><p>Closed because paper gets wet.</p></section>",
      "<h3><em>When it rains</em></h3>\n<p>Closed, because paper gets wet",
    ],
    wrong: [
      {
        src: "<h2>When it rains</h2><p>Closed, because paper gets wet</p>",
        say: 1,
      },
      {
        src: "<h4>When it rains</h4><p>Closed, because paper gets wet</p>",
        say: 1,
      },
      {
        src: "<p>When it rains</p><p>Closed, because paper gets wet</p>",
        say: 0,
      },
      { src: "<h3>When it rains</h3>Closed, because paper gets wet", say: 2 },
    ],
  },
  "html/link-or-button step 2": {
    right: [
      '<a href="map">Find the workshop on the map</a>',
      '<p>Lost? <a href="/map/">How to get here</a></p>',
      "<a href=/map>Map</a>",
    ],
    wrong: [
      ...[
        "Learn more",
        "Click me",
        "Go there",
        "Click here to see",
        "Find out more",
      ].map((words) => ({ src: `<a href="/map">${words}</a>`, say: 3 })),
      {
        src: '<a href="/map"><button>Map to the workshop</button></a>',
        say: 4,
      },
      { src: "<button>Map</button>", say: 0 },
      { src: "<a>Map to the workshop</a>", say: 0 },
      { src: '<a href="/map"></a>', say: 2 },
      { src: '<a href="/map">Click here</a>', say: 3 },
      { src: '<p>The map is <a href="/map">here</a></p>', say: 3 },
      { src: '<a href="/maps">Map</a>', say: 1 },
      { src: '<a src="/map">Map</a>', say: 0 },
      { src: "/map", say: 0 },
    ],
  },
  "html/link-or-button step 3": {
    right: [
      "<button>▶ Hear the wind!</button>",
      '<button type="button">Hear the wind</button>',
      '<input type="button" value="Hear the wind">',
      "<p><button>\n  Hear the wind\n</button></p>",
      '<div role="button" tabindex="0">Hear the wind</div>',
    ],
    wrong: [
      { src: "<button disabled>Hear the wind</button>", say: 2 },
      "<button>Hear the wind",
      { src: '<a href="/wind">Hear the wind</a>', say: 1 },
      { src: '<a href="#">Hear the wind</a>', say: 1 },
      { src: "<div>Hear the wind</div>", say: 2 },
      { src: '<div onclick="play()">Hear the wind</div>', say: 2 },
      { src: '<div role="button">Hear the wind</div>', say: 2 },
      { src: "<button></button>Hear the wind", say: 2 },
      { src: "<button>Press me</button>", say: 0 },
    ],
  },
  "html/pictures step 2": {
    right: [
      '<img src="dragon-kite.jpg" alt="Red-headed dragon-kite with green and yellow circles for a tail">',
      '<img src="dragon-kite.jpg" alt="Kite shaped like a dragon, with an open mouth, horns and a long body of round discs">',
      '<img alt="A dragon with a red head and a long tail of round pieces" src="./dragon-kite.jpg">',
      '<figure><img src="dragon-kite.jpg" alt="Kite: red dragon head, green and yellow circles behind it"></figure>',
    ],
    wrong: [
      { src: '<img src="dragon-kite.jpg" alt="red">', say: 3 },
      {
        src: '<img src="dragon-kite.jpg" alt="A colorful kite in the sky">',
        say: 3,
      },
      { src: '<img src="dragon-kite.jpg">', say: 1 },
      { src: '<img src="dragon-kite.jpg" alt="">', say: 1 },
      { src: '<img src="dragon-kite.jpg" alt="dragon-kite.jpg">', say: 2 },
      { src: '<img src="dragon-kite.jpg" alt="Dragon kite">', say: 3 },
      { src: '<img src="dragon.jpg" alt="A red dragon head">', say: 0 },
      { src: '<img alt="A red dragon head">', say: 0 },
      { src: "<img>dragon-kite.jpg</img>", say: 0 },
    ],
  },
  "html/pictures step 4": {
    right: [
      "<img src='wave.svg' alt=''>",
      '<img src="wave.svg" alt>',
      '<div aria-hidden="true"><img src="wave.svg"></div>',
    ],
    wrong: [
      { src: '<img src="wave.svg">', say: 1 },
      { src: '<img src="wave.svg" alt="clouds">', say: 1 },
      { src: '<img src="wave" alt="">', say: 0 },
      { src: '<p alt="">wave.svg</p>', say: 0 },
    ],
  },
  "html/forms step 2": {
    right: [
      '<label for="n">Your name *</label> <input id="n" required>',
      "<label>Your name <input></label>",
      '<input id="n"> <label for="n">Your name</label>',
      '<label for="name">Your name:</label><br><input type="text" id="name" name="name" placeholder="Rina">',
      '<p id="n">Your name</p><input aria-labelledby="n">',
    ],
    wrong: [
      {
        src: '<label for="Your name">Your name</label><input id="Your name">',
        say: 3,
      },
      { src: '<input placeholder="Your name">', say: 1 },
      { src: "<p>Your name</p><input>", say: 2 },
      { src: "<label>Your name</label><input>", say: 2 },
      { src: '<label for="name">Your name</label><input>', say: 2 },
      {
        src: '<label id="name">Your name</label><input for="name">',
        say: 2,
      },
      { src: '<label for="name">Your name</label><input name="name">', say: 2 },
      { src: '<input aria-label="Your name">', say: 1 },
      { src: "<label>Your name</label>", say: 0 },
    ],
  },
  "html/forms step 5": {
    right: [
      '<label>Email <input name="email" type="email" autocomplete="email"></label>',
      '<label for="mail">E-mail</label><input id="mail" name="email" type="email" autocomplete="email" required>',
      '<label for="mail">Email *</label><input id="mail" name="mail" inputmode="email" autocomplete="home Email">',
    ],
    wrong: [
      {
        src: '<label for="email">Email</label><input id="email" name="email" type="email">',
        say: 4,
      },
      {
        src: '<label for="email">Email</label><input id="email" name="email" autocomplete="email">',
        say: 3,
      },
      {
        src: '<label for="email">Email</label><input id="email" type="email" autocomplete="email">',
        say: 5,
      },
      {
        src: '<input name="email" type="email" autocomplete="email" placeholder="Email">',
        say: 1,
      },
      {
        src: '<label for="email">Email</label><input name="email" type="email" autocomplete="email">',
        say: 2,
      },
      {
        src: '<label for="name">Email</label><input id="name" name="email" type="email" autocomplete="email">',
        say: 2,
      },
      { src: '<label for="email">Email</label>', say: 0 },
    ],
  },
  "html/forms step 6": {
    right: [
      '<input type="checkbox" id="child"><label for="child">I\'m bringing a child</label>',
      '<p><label><input type="checkbox" name="child"> I\'m bringing a child</label></p>',
    ],
    wrong: [
      { src: '<input type="checkbox"> I\'m bringing a child', say: 1 },
      { src: "<label><input> I'm bringing a child</label>", say: 0 },
      {
        src: '<label>I\'m bringing a child</label><input type="checkbox">',
        say: 1,
      },
      {
        src: '<input type="checkbox" placeholder="I\'m bringing a child">',
        say: 1,
      },
    ],
  },
  "html/areas step 2": {
    right: [
      '<nav><a href="/">Home</a> <a href="/kites">Kites</a> <a href="/workshop">Workshop</a></nav>',
      '<nav><ul><li><a href="/kites">Kites</a></li><li><a href="/workshop">Workshop</a></li></ul></nav>',
      '<nav aria-label="Main">\n<a href="kites">Kites</a> | <a href="workshop/">Workshop</a>\n</nav>',
      '<div role="navigation"><a href="/kites">Kites</a><a href="/workshop">Workshop</a></div>',
    ],
    wrong: [
      {
        src: '<a href="/kites">Kites</a><a href="/workshop">Workshop</a>',
        say: 2,
      },
      {
        src: '<div class="nav"><a href="/kites">Kites</a><a href="/workshop">Workshop</a></div>',
        say: 2,
      },
      { src: "<nav>Kites Workshop</nav>", say: 0 },
      {
        src: '<nav><a href="/kites">Kites</a></nav><a href="/workshop">Workshop</a>',
        say: 2,
      },
      {
        src: '<nav><a href="/workshop">Kites</a><a href="/kites">Workshop</a></nav>',
        say: 1,
      },
    ],
  },
  "html/areas step 4": {
    right: [
      "<main><article><h1>Dragon</h1><p>Two meters long and it hums.</p></article></main>",
      '<div role="main">\n<h1>Dragon</h1>\n<p>Two meters long, and it hums</p>\n</div>',
    ],
    wrong: [
      { src: "<h1>Dragon</h1><p>Two meters long, and it hums</p>", say: 0 },
      {
        src: "<main></main><h1>Dragon</h1><p>Two meters long, and it hums</p>",
        say: 1,
      },
      {
        src: "<main><h2>Dragon</h2><p>Two meters long, and it hums</p></main>",
        say: 2,
      },
      {
        src: "<main><h1>Dragon</h1></main><p>Two meters long, and it hums</p>",
        say: 3,
      },
      {
        src: '<div class="main"><h1>Dragon</h1><p>Two meters long, and it hums</p></div>',
        say: 0,
      },
    ],
  },
  "html/whole-page step 2": {
    right: [
      "<title>\n  Kites by Pak Tarno\n</title>",
      '<title lang="en">kites by Pak Tarno</title>',
    ],
    wrong: [
      { src: "<h1>Kites by Pak Tarno</h1>", say: 0 },
      { src: '<meta name="title" content="Kites by Pak Tarno">', say: 0 },
      { src: "<title>Kites</title>", say: 1 },
      { src: "<title></title>", say: 0 },
      {
        src: "<title>Kites by Pak Tarno</title><h1>Kites by Pak Tarno</h1>",
        say: 2,
      },
    ],
  },
  "html/whole-page step 3": {
    right: [
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<meta content="width=device-width" name="viewport">',
      "<META NAME=viewport CONTENT=width=device-width>",
    ],
    wrong: [
      {
        src: '<meta name="viewport" content="width=device-width, user-scalable=false">',
        say: 1,
      },
      { src: '<meta viewport="width=device-width">', say: 0 },
      { src: '<meta name="viewport" width="device-width">', say: 0 },
      { src: '<meta name="width=device-width" content="viewport">', say: 0 },
      { src: "<viewport>width=device-width</viewport>", say: 0 },
      {
        src: '<meta name="viewport" content="width=device-width, user-scalable=no">',
        say: 1,
      },
    ],
  },
  "html/whole-page step 5": {
    right: [
      '<p lang="id-ID">Selamat datang</p>',
      '<p lang="ID">Selamat datang</p>',
      "<p><span lang=id>Selamat datang</span></p>",
      '<div lang="id"><p>Selamat datang!</p></div>',
    ],
    wrong: [
      { src: "<p>Selamat datang</p>", say: 1 },
      { src: '<p lang="indonesian">Selamat datang</p>', say: 1 },
      { src: '<p id="lang">Selamat datang</p>', say: 1 },
      { src: '<div lang="id"><p>Selamat datang</p>', say: 2 },
    ],
  },
  "html/pick-and-paint step 2": {
    right: [
      "h2{color:#8b0000}",
      "h2 { color: rgb(139 0 0) }",
      "main h2 {\n  color: darkred;\n}",
    ],
    wrong: [
      { src: "h1 { color: darkred; }", say: 0 },
      { src: "main { color: darkred; }", say: 1 },
      { src: "* { color: darkred }", say: 1 },
      { src: "h2 { background: darkred; }", say: 0 },
      { src: "h2 { color = darkred; }", say: 0 },
      { src: ".h2 { color: darkred; }", say: 0 },
      { src: "<h2>darkred</h2>", say: 0 },
    ],
  },
  "html/pick-and-paint step 4": {
    right: [
      "p.note { font-style: italic }",
      "p:last-child { font-style: italic; }",
      "main .note { font: italic 1rem serif; }",
    ],
    wrong: [
      { src: "p { font-style: italic; }", say: 1 },
      { src: "note { font-style: italic; }", say: 0 },
      { src: "#note { font-style: italic; }", say: 0 },
      { src: ".price { font-style: italic; }", say: 0 },
    ],
  },
  "html/pick-and-paint step 5": {
    right: [
      "p.note { color: gray; color: #444 }",
      ".note { color: black; }",
      ".note { color: oklch(0.45 0 0) }",
      ".note { color: #767676 }",
      ".note { color: white; background: #333 }",
    ],
    wrong: [
      { src: ".note { color: black; opacity: 0.2 }", say: 1 },
      { src: ".note { color: #999; }", say: 1 },
      { src: ".note { color: #ddd; }", say: 1 },
      { src: ".note { font-weight: bold; }", say: 0 },
      { src: "p { color: #555; }", say: 0 },
      { src: "body { color: #555 }", say: 0 },
    ],
  },
  "html/sizes step 2": {
    right: [
      "html { font-size: 62.5% } p { font-size: 1.8rem }",
      "p { font-size: large }",
      "p { font-size: 1.25rem }",
      "p { font-size: 110%; }",
      "p { font-size: 1.1em; }",
      "main p { font-size: calc(1rem + 2px) }",
    ],
    wrong: [
      { src: "p { font-size: 18px; }", say: 2 },
      { src: "p { font-size: 1rem; }", say: 0 },
      { src: "p { font-size: 1.125; }", say: 0 },
      { src: "p { font-size: 2rem; }", say: 1 },
      { src: "main { font-size: 1.25rem; }", say: 0 },
    ],
  },
  "html/sizes step 5": {
    right: [
      "main { max-width: 38rem; line-height: 1.6 }",
      "main { width: min(100%, 60ch); line-height: 150%; }\nh1 { line-height: 1.2 }",
      "main { max-inline-size: 65ch; } p { line-height: 1.5; }",
    ],
    wrong: [
      { src: "main { width: 60ch; line-height: 1.5; }", say: 0 },
      { src: "main { max-width: 60ch; }", say: 2 },
      { src: "main { line-height: 1.5; }", say: 1 },
      { src: "main { max-width: 60ch; line-height: 24px; }", say: 3 },
      { src: "main { max-width: 60px; line-height: 1.5; }" },
    ],
  },
  "html/boxes step 2": {
    right: [
      ".card { padding: 16px; }",
      ".card { padding: 1em 1.5em; }",
      ".card { padding-block: 1rem; padding-inline: 1rem }",
      ".card { border: 1rem solid #fbe3a6; }",
    ],
    wrong: [
      { src: ".card { margin: 1rem; }", say: 0 },
      { src: ".card { padding-left: 1rem; }", say: 1 },
      { src: ".card { text-align: center; }", say: 1 },
      { src: ".card { padding: 1rem; background: white }", say: 2 },
      { src: "main { padding: 1rem; }", say: 0 },
    ],
  },
  "html/boxes step 3": {
    right: [
      ".card { margin: 5px; }",
      ".card { margin: 1rem 0; }",
      ".card + .card { margin-top: 12px; }",
      ".card { margin-block-end: 1rem; }",
      "main { display: grid; gap: 1rem }",
    ],
    wrong: [
      { src: ".card { margin-bottom: 2px; }", say: 1 },
      { src: ".card { padding: 2rem; }", say: 0 },
      { src: ".card { margin-left: 1rem; }", say: 0 },
      { src: ".card { border-bottom: 1rem solid white }", say: 0 },
      { src: "main { margin: 1rem; }", say: 0 },
      { src: "main { gap: 1rem; }", say: 0 },
    ],
  },
  "html/boxes step 5": {
    right: [
      "main { margin: 0 auto; }",
      "main { margin-left: auto; margin-right: auto }",
      "body { display: grid; grid-template-columns: minmax(0, 30rem); justify-content: center }",
      "main { margin: auto }",
    ],
    wrong: [
      { src: "main { text-align: center; }", say: 0 },
      { src: "main { margin-inline: 20rem; }" },
      { src: "main { margin-left: auto; }", say: 0 },
      { src: "main { padding-inline: auto; }", say: 0 },
      { src: ".card { margin-inline: auto; }", say: 0 },
    ],
  },
  "html/in-a-row step 2": {
    right: [
      ".menu { display: flex; column-gap: 1.25rem; }",
      ".menu li { display: inline-block; margin-right: 1rem; }",
      ".menu { display: grid; grid-auto-flow: column; justify-content: start; gap: 1rem }",
      ".menu { display: flex; } .menu li { margin-inline-end: 16px }",
    ],
    wrong: [
      { src: ".menu { display: flex; }", say: 1 },
      { src: "nav { display: flex; gap: 1rem; }", say: 0 },
      { src: ".menu li { display: flex; gap: 1rem; }", say: 0 },
      { src: ".menu { gap: 1rem; }", say: 0 },
      { src: ".menu { display: flex; gap: 8rem; }", say: 2 },
    ],
  },
  "html/in-a-row step 4": {
    right: [
      ".top { display: flex; align-items: center } .top nav { margin-left: auto }",
      ".top { display: grid; grid-template-columns: 1fr auto; align-items: center }",
      "header { display: flex; place-content: space-between; place-items: center; }",
    ],
    wrong: [
      { src: ".top { display: flex; }", say: 1 },
      {
        src: ".top { display: flex; justify-content: space-between; }",
        say: 2,
      },
      {
        src: ".top { display: flex; justify-content: flex-end; align-items: center }",
        say: 1,
      },
      {
        src: ".top { display: flex; gap: 40rem; align-items: center }",
      },
      { src: ".top { justify-content: space-between; }", say: 0 },
      {
        src: ".top { display: flex; flex-direction: row-reverse; justify-content: space-between; align-items: center }",
        say: 0,
      },
    ],
  },
  "html/in-a-row step 5": {
    right: [
      ".colors { display: flex; flex-flow: row wrap; gap: 12px }",
      ".colors { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr)); gap: 0.75rem }",
      ".colors { flex-wrap: wrap } .colors button { margin: 6px }",
    ],
    wrong: [
      { src: ".colors button { margin: 6px; }", say: 1 },
      { src: ".colors { overflow-x: auto; gap: 0.75rem }", say: 1 },
      { src: ".colors { display: flex; gap: 0.75rem; }", say: 1 },
      { src: ".colors { display: flex; flex-wrap: wrap; }", say: 2 },
      {
        src: ".colors { display: flex; flex-direction: column; gap: 0.75rem }",
        say: 0,
      },
      {
        src: ".colors { display: flex; flex-wrap: wrap; column-gap: 0.75rem }",
        say: 2,
      },
      {
        src: ".colors { display: flex; overflow: hidden; gap: 0.75rem; }",
        say: 1,
      },
    ],
  },
  "html/checkpoint-basic step 2": {
    right: [
      "<header><h1>Bicycle doctor</h1></header><main><h2>Prices</h2><ul><li>Flat tire, $5</li><li>New brakes, $12</li></ul></main>",
      "<header>Hi</header><main><h1>Bicycle doctor</h1><section><h2>Prices</h2><ol><li>Flat tire, $5<li>New brakes, $12</ol></section></main>",
      "<main>\n<h1>Bicycle doctor</h1>\n<h2>Prices</h2>\n<ul>\n<li>Flat tire: <strong>$5</strong></li>\n<li>New brakes: <strong>$12</strong></li>\n</ul>\n</main>",
    ],
    wrong: [
      {
        src: "<main><h1>Bicycle doctor</h1><ul><li>Flat tire, $5</li><li>New brakes, $12</li></ul><h2>Prices</h2></main>",
        say: 4,
      },
      {
        src: "<main><h2>Prices</h2><ul><li>Flat tire, $5</li><li>New brakes, $12</li></ul><h1>Bicycle doctor</h1></main>",
        say: 4,
      },
      {
        src: "<h1>Bicycle doctor</h1><h2>Prices</h2><ul><li>Flat tire, $5</li><li>New brakes, $12</li></ul>",
        say: 3,
      },
      {
        src: "<main><h1>Bicycle doctor</h1><p>Prices</p><ul><li>Flat tire, $5</li><li>New brakes, $12</li></ul></main>",
        say: 1,
      },
      {
        src: "<main><h1>Bicycle doctor</h1><h3>Prices</h3><ul><li>Flat tire, $5</li><li>New brakes, $12</li></ul></main>",
        say: 1,
      },
      {
        src: "<main><h1>Bicycle doctor</h1><h2>Prices</h2><p>Flat tire, $5</p><p>New brakes, $12</p></main>",
        say: 2,
      },
      {
        src: "<main><h1>Bicycle doctor</h1></main><h2>Prices</h2><ul><li>Flat tire, $5</li><li>New brakes, $12</li></ul>",
        say: 3,
      },
    ],
  },
  "html/checkpoint-basic step 3": {
    right: [
      '<label>Phone number <input type="tel" autocomplete="tel" name="phone"></label> <button type="submit">Call me</button>',
      '<label for="p">Phone number</label><input id="p" name="p" inputmode="numeric" autocomplete="tel-national"><input type="submit" value="Call me">',
      '<p><label for="p">Phone number *</label> <input required id="p" name="tel" type="tel" autocomplete="Tel"></p><button>Call me!</button>',
    ],
    wrong: [
      { src: "<button>Call me</button>", say: 0 },
      {
        src: '<label for="p">Phone number</label><input id="p" name="p" type="number" autocomplete="tel"><button>Call me</button>',
        say: 1,
      },
      {
        src: '<input name="p" type="tel" autocomplete="tel" placeholder="Phone number"><button>Call me</button>',
        say: 3,
      },
      {
        src: '<label for="p">Phone number</label><input id="p" name="p" autocomplete="tel"><button>Call me</button>',
        say: 4,
      },
      {
        src: '<label for="p">Phone number</label><input id="p" name="p" type="tel"><button>Call me</button>',
        say: 5,
      },
      {
        src: '<label for="p">Phone number</label><input id="p" type="tel" autocomplete="tel"><button>Call me</button>',
        say: 6,
      },
      ...[
        '<a href="/call">Call me</a>',
        "<div>Call me</div>",
        '<div role="button">Call me</div>',
        "<button disabled>Call me</button>",
        '<button type="reset">Call me</button>',
      ].map((end) => ({
        src: `<label for="p">Phone number</label><input id="p" name="p" type="tel" autocomplete="tel">${end}`,
        say: 7,
      })),
    ],
  },
  "html/checkpoint-basic step 4": {
    right: [
      ".card { color: black; font-size: 1rem; padding: 0.75rem 1rem } .buttons { display: flex; flex-flow: wrap; gap: 0.5rem }",
      ".card { background: white; color: #333; font-size: 120%; padding: 1em }\n.buttons { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), auto)); gap: 1rem }",
      ".card { color: darkgreen; font-size: 1rem; padding: 10px; } .buttons button { margin: 5px; }",
    ],
    wrong: [
      {
        src: ".card { color: #123c2e; font-size: 1.125rem; padding: 1rem; }\n.buttons { display: flex; gap: 1rem; }",
        say: 7,
      },
      {
        src: ".card { color: #123c2e; font-size: 18px; padding: 1rem; }\n.buttons { display: flex; flex-wrap: wrap; gap: 1rem; }",
        say: 5,
      },
      {
        src: ".card { color: #6b9a8a; font-size: 1.125rem; padding: 1rem; }\n.buttons { display: flex; flex-wrap: wrap; gap: 1rem; }",
        say: 0,
      },
      {
        src: ".card { color: #123c2e; font-size: 1.125rem; margin: 1rem; }\n.buttons { display: flex; flex-wrap: wrap; gap: 1rem; }",
        say: 1,
      },
      {
        src: ".card { color: #123c2e; font-size: 1.125rem; padding: 1rem; }\n.buttons { display: flex; flex-wrap: wrap; }",
        say: 3,
      },
      {
        src: ".card { color: #123c2e; font-size: 1.125rem; padding: 1rem; }\n.buttons { display: flex; flex-direction: column; gap: 1rem; }",
        say: 2,
      },
    ],
  },
}
