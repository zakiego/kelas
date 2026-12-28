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

  // Intermediate
  "html/who-wins step 3": {
    right: [
      ".price.sale { color: #b00020 }",
      ".card p.sale { color: rgb(176 0 32); }",
      ".card .price.sale { color: #b00020; }",
    ],
    wrong: [
      { src: ".card .sale { color: red; }", say: 1 },
      { src: ".sale { color: #b00020; }", say: 0 },
      { src: "p.sale { color: #b00020; }", say: 0 },
      { src: ".sale { color: #b00020 !important; }", say: 3 },
      { src: ".card .price { color: #b00020; }", say: 2 },
      { src: ".card.sale { color: #b00020; }", say: 0 },
      { src: ".card .sale { color: #b00020 !important }", say: 3 },
    ],
  },
  "html/one-place step 2": {
    right: [
      "html { --brand: darkslateblue }",
      "body { --brand: #8b0000; }",
      ":root { --main: #333; --brand: var(--main) }",
    ],
    wrong: [
      { src: ".top { --brand: #0b6b63; }", say: 1 },
      { src: ":root { brand: #0b6b63; }", say: 0 },
      { src: ":root { --brand: gold; }", say: 2 },
      { src: ":root { var(--brand): #0b6b63; }", say: 0 },
      { src: "--brand: #0b6b63;", say: 0 },
    ],
  },
  "html/one-place step 4": {
    right: [
      ".card.sale { --brand: crimson }",
      ".sale > * { --brand: #b00020; }",
      ".sale .price { color: darkred } .sale button { background: darkred }",
    ],
    wrong: [
      { src: ".sale { --brand: navy }", say: 2 },
      { src: ".sale { --brand: #b00020; background: #a00018 }", say: 3 },
      { src: ":root { --brand: #b00020; }", say: 4 },
      { src: ".sale { color: #b00020; }", say: 0 },
      { src: ".card { --brand: #b00020; }", say: 4 },
      { src: ".sale { --brand: salmon; }", say: 2 },
      { src: ".sale { --brand: red; }", say: 3 },
      { src: ".sale button { --brand: #b00020; }", say: 0 },
    ],
  },
  "html/one-place step 5": {
    right: [
      "button { font-family: inherit; font-size: inherit; }",
      "button { font-family: Georgia, serif; font-size: 1em; font-size: 1.25rem }",
    ],
    wrong: [
      { src: "* { font: inherit; }", say: 2 },
      { src: "button { font-size: inherit; }", say: 1 },
      { src: "button { font-family: inherit; }", say: 0 },
      { src: "button { font-family: inherit; font-size: 20px; }", say: 3 },
      { src: "main { font: inherit; }", say: 0 },
    ],
  },
  "html/photos-that-fit step 2": {
    right: [
      "img { width: 100%; height: auto; }",
      "img { max-inline-size: 100%; block-size: auto }",
      "img { inline-size: 100%; aspect-ratio: 4 / 3; height: auto }",
    ],
    wrong: [
      { src: "img { max-width: 100%; }", say: 2 },
      { src: "img { width: 300px; height: auto }", say: 1 },
      { src: "img { width: 400px; height: auto }", say: 0 },
      { src: "img { height: auto; }", say: 0 },
      { src: "body { overflow: hidden; }", say: 0 },
    ],
  },
  "html/photos-that-fit step 5": {
    right: [
      "img { inline-size: 100%; block-size: auto; aspect-ratio: 4/3; object-fit: cover; }",
      ".card img { width: 100%; height: 11.25rem; object-fit: cover }",
    ],
    wrong: [
      { src: "img { width: 100%; }", say: 1 },
      {
        src: "img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover }",
        say: 1,
      },
      {
        src: "img { width: 100%; height: auto; aspect-ratio: 4 / 3; }",
        say: 2,
      },
      {
        src: "img { height: auto; aspect-ratio: 4 / 3; object-fit: cover; }",
        say: 0,
      },
    ],
  },
  "html/rows-and-columns step 2": {
    right: [
      ".kites { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px }",
      ".kites { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1rem }",
      ".kites { display: flex; flex-wrap: wrap; gap: 1rem } .card { width: calc((100% - 2rem) / 3) }",
    ],
    wrong: [
      { src: ".kites { display: grid; }", say: 0 },
      { src: ".kites { grid-template-columns: 1fr 1fr 1fr; }", say: 0 },
      { src: ".kites { display: flex; gap: 1rem; }", say: 1 },
      {
        src: ".kites { display: grid; grid-template-columns: 1fr 1fr 1fr; }",
        say: 3,
      },
      {
        src: ".kites { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 1rem }",
        say: 2,
      },
      {
        src: ".card { display: grid; grid-template-columns: 1fr 1fr 1fr; }",
        say: 0,
      },
    ],
  },
  "html/rows-and-columns step 4": {
    right: [
      ".kite { display: grid; grid-template-columns: 2fr 1fr } .kite div { padding-left: 1rem }",
      ".kite { display: grid; grid-template-columns: 2fr 1fr; column-gap: 1.5rem }",
      ".kite { display: flex; gap: 1rem } .kite img { flex: 2; min-width: 0 } .kite div { flex: 1 }",
      ".kite { display: grid; grid-template-columns: 66fr 33fr; gap: 1em }",
    ],
    wrong: [
      {
        src: ".kite { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; }",
        say: 1,
      },
      {
        src: ".kite { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }",
        say: 1,
      },
      {
        src: ".kite { display: grid; grid-template-columns: 2fr 1fr; }",
        say: 2,
      },
      { src: ".kite { display: grid; gap: 1rem; }", say: 0 },
      {
        src: ".kite { display: grid; grid-template-columns: 200% 100%; gap: 1rem }",
        say: 3,
      },
    ],
  },
  "html/rows-and-columns step 5": {
    right: [
      "h1 { grid-column: 1 / 3 }",
      "h1 { grid-column: span 2; }",
      ".kite h1 { grid-column-start: 1; grid-column-end: -1; }",
    ],
    wrong: [
      { src: "h1 { grid-column: 1; }", say: 0 },
      { src: "h1 { width: 100%; }", say: 0 },
      { src: ".kite { grid-column: 1 / -1; }", say: 0 },
      { src: ".kite { display: block }", say: 1 },
    ],
  },
  "html/as-many-as-fit step 2": {
    right: [
      ".kites { display: grid; grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr)); gap: 1rem }",
      ".kites { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); gap: 1rem }",
      ".kites { display: flex; flex-wrap: wrap; gap: 1rem } .card { flex: 1 1 14rem }",
    ],
    wrong: [
      {
        src: ".kites { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }",
        say: 2,
      },
      {
        src: ".kites { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); }",
        say: 4,
      },
      {
        src: ".kites { display: grid; grid-template-columns: repeat(3, 14rem); gap: 1rem; }",
        say: 0,
      },
      {
        src: ".kites { display: grid; grid-template-columns: repeat(auto-fit, 1fr); gap: 1rem; }",
        say: 1,
      },
      {
        src: ".kites { display: grid; grid-template-columns: repeat(auto-fit, minmax(24rem, 1fr)); gap: 1rem; }",
        say: 0,
      },
    ],
  },
  "html/as-many-as-fit step 4": {
    right: [
      ".kites { grid-template-columns: repeat(auto-fit, minmax(min(24rem, 100%), 1fr)) }",
      ".kites { grid-template-columns: 1fr } @media (width >= 50rem) { .kites { grid-template-columns: 1fr 1fr } }",
    ],
    wrong: [
      {
        src: ".kites { grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); }",
        say: 2,
      },
      {
        src: ".kites { grid-template-columns: repeat(auto-fit, minmax(max(100%, 24rem), 1fr)); }",
        say: 0,
      },
      { src: ".kites { grid-template-columns: 1fr; }", say: 1 },
      { src: ".kites { overflow: hidden; }", say: 0 },
    ],
  },
  "html/more-room step 2": {
    right: [
      "@media (min-width: 45rem) { .page { display: flex } nav { flex: 0 0 12rem } }",
      "@media (width >= 720px) { .page { display: grid; grid-template-columns: 12rem minmax(0, 1fr); gap: 1rem } }",
    ],
    wrong: [
      {
        src: ".page { display: grid; grid-template-columns: 12rem 1fr; }",
        say: 1,
      },
      {
        src: "@media (width >= 30rem) { .page { display: grid; grid-template-columns: 12rem 1fr } }",
        say: 2,
      },
      {
        src: "@media (width >= 50rem) { .page { display: grid; grid-template-columns: 12rem 1fr } }",
        say: 3,
      },
      {
        src: "@media (width <= 45rem) { .page { display: grid; grid-template-columns: 12rem 1fr } }",
        say: 0,
      },
      {
        src: "@media (width >= 45rem) { .page { display: grid; grid-template-columns: 1fr 1fr } }",
        say: 4,
      },
      {
        src: "@media (width >= 45rem) { display: grid; grid-template-columns: 12rem 1fr; }",
        say: 0,
      },
    ],
  },
  "html/more-room step 4": {
    right: [
      "@media (width < 40rem) { button { width: 100% } }",
      "button { display: block; width: 100% } @media (min-width: 40rem) { button { width: fit-content } }",
    ],
    wrong: [
      { src: "button { width: 100%; }", say: 2 },
      {
        src: "@media (width >= 40rem) { button { width: auto; } } button { width: 100%; }",
        say: 2,
      },
      { src: "@media (width >= 40rem) { button { width: 100%; } }", say: 0 },
      { src: "button { width: 20rem; }", say: 1 },
      {
        src: "button { width: 100% } @media (width >= 21rem) { button { width: auto } }",
        say: 1,
      },
      {
        src: "button { width: 100% } @media (width >= 48rem) { button { width: auto } }",
        say: 2,
      },
      {
        src: "button { width: 100% } @media (width >= 40rem) { width: auto; }",
        say: 2,
      },
    ],
  },
  "html/ask-the-box step 2": {
    right: [
      ".place { container-type: inline-size } @container (min-width: 22rem) { .card { display: flex; gap: 1rem } .card img { width: 50% } }",
      ".place { container: box / inline-size } @container box (width >= 22rem) { .card { display: grid; grid-template-columns: 10rem 1fr } }",
    ],
    wrong: [
      {
        src: ".place { container-type: size } @container (width >= 22rem) { .card { display: grid; grid-template-columns: 1fr 1fr } }",
        say: 3,
      },
      {
        src: "@media (width >= 22rem) { .card { display: grid; grid-template-columns: 1fr 1fr } }",
        say: 1,
      },
      {
        src: "@container (width >= 22rem) { .card { display: grid; grid-template-columns: 1fr 1fr } }",
        say: 0,
      },
      {
        src: ".card { container-type: inline-size } @container (width >= 22rem) { .card { display: grid; grid-template-columns: 1fr 1fr } }",
        say: 0,
      },
      {
        src: ".place { container-type: inline-size } @container (width >= 22rem) { .place { display: grid; grid-template-columns: 1fr 1fr } }",
        say: 0,
      },
      {
        src: "main .card { display: grid; grid-template-columns: 1fr 1fr }",
        say: 2,
      },
    ],
  },
  "html/order-you-hear step 3": {
    right: [
      ".kite > :is(h2, p, button) { order: 0 }",
      ".kite h2 { order: 1 } .kite p { order: 2 } .kite button { order: 3 }",
      ".kite { display: block }",
    ],
    wrong: [
      { src: "h2, p, button { order: 0; }", say: 0 },
      { src: ".kite { order: 0; }", say: 0 },
      { src: ".kite h2 { order: 0; }", say: 0 },
      { src: ".kite { flex-direction: column-reverse }", say: 0 },
    ],
  },
  "html/order-you-hear step 4": {
    right: [
      '<h2>Bird</h2><p>$18</p><input type="button" value="Order Bird">',
      '<h2>Bird</h2><p>$18</p><button type="button">Order Bird</button>',
      "<header><h2>Bird</h2></header>\n<strong>$18</strong>\n<button>Order Bird</button>",
    ],
    wrong: [
      { src: "<button>Order Bird</button><p>$18</p><h2>Bird</h2>", say: 3 },
      { src: "<h2>Bird</h2><button>Order Bird</button><p>$18</p>", say: 3 },
      { src: "<p>Bird</p><p>$18</p><button>Order Bird</button>", say: 0 },
      { src: "<h1>Bird</h1><p>$18</p><button>Order Bird</button>", say: 0 },
      { src: '<h2>Bird</h2><p>$18</p><a href="/order">Order Bird</a>', say: 1 },
    ],
  },
  "html/longer-words step 2": {
    right: [
      ".card { height: fit-content; min-height: 6rem }",
      ".card { block-size: auto; min-block-size: 6.5rem; overflow: visible }",
    ],
    wrong: [
      {
        src: ".card { width: 100rem; height: auto; min-height: 6rem }",
        say: 4,
      },
      { src: ".card { min-height: 6rem; }", say: 0 },
      { src: ".card { height: auto; }", say: 2 },
      { src: ".card { height: 12rem; }", say: 1 },
      { src: ".card { overflow: visible; }", say: 0 },
      { src: ".card { overflow: auto; }", say: 0 },
    ],
  },
  "html/longer-words step 3": {
    right: [
      "main { overflow-wrap: anywhere; }",
      "p { word-break: break-all }",
      "p { overflow-wrap: break-word }",
    ],
    wrong: [
      { src: "p { display: none; }", say: 0 },
      { src: "p { overflow: hidden; }", say: 2 },
      { src: "p { overflow-x: auto; }", say: 2 },
      { src: "p { white-space: normal; }", say: 1 },
      { src: "p { max-width: 100%; }", say: 1 },
      { src: "p { font-size: 6px; }", say: 3 },
    ],
  },
  "html/longer-words step 5": {
    right: [
      ".note { border-inline-start: 0.25rem solid #0b6b63; padding-inline: 1rem 0; }",
      ".note { border: 0 solid teal; border-inline-start-width: 4px; padding-inline: 1rem }",
    ],
    wrong: [
      {
        src: ".note { border-left: 4px solid teal; padding-left: 1rem; }",
        say: 3,
      },
      {
        src: ".note { border-inline-start: 4px solid teal; padding-left: 1rem; }",
        say: 4,
      },
      { src: ".note { border-inline-start: 4px solid teal; }", say: 1 },
      {
        src: ".note { border-inline-start: 4px solid teal; margin-inline-start: 1rem; }",
        say: 1,
      },
      { src: ".note { border: 4px solid teal; padding: 1rem; }", say: 2 },
      { src: ".note { padding-inline-start: 1rem; }", say: 0 },
    ],
  },
  "html/stay-in-view step 2": {
    right: [
      ".top { position: sticky; inset-block-start: 0; z-index: 1 }",
      "header { position: sticky; top: 0px; }",
      ".top { position: fixed; top: 0; inset-inline: 0 } main { padding-top: 5rem }",
    ],
    wrong: [
      { src: ".top { position: sticky; top: 0; height: 100vh }", say: 2 },
      { src: ".top { position: sticky; top: 0; z-index: -1 }", say: 3 },
      { src: ".top { position: sticky; }", say: 0 },
      { src: ".top { position: fixed; top: 0; width: 100% }", say: 1 },
      { src: ".top { position: absolute; top: 0; }", say: 0 },
      { src: ".top { top: 0; }", say: 0 },
      { src: ".top { position: sticky; bottom: 0; }", say: 0 },
      { src: ".top { position: sticky; top: 0; background: none }", say: 4 },
    ],
  },
  "html/stay-in-view step 4": {
    right: [
      "html { scroll-padding-block-start: 5rem }",
      "h2 { scroll-margin-top: 4.5rem }",
      ":root { scroll-padding: 4rem 0 0 }",
    ],
    wrong: [
      { src: ".top { position: static; }", say: 2 },
      { src: "html { scroll-padding-top: 60px; }", say: 3 },
      { src: "body { scroll-padding-top: 4.5rem; }", say: 0 },
      { src: "html { scroll-padding-top: 30rem; }", say: 1 },
      { src: "html { padding-top: 4.5rem; }", say: 0 },
    ],
  },
  "html/where-am-i step 2": {
    right: [
      "a:focus-visible, button:focus-visible { outline: revert }",
      "a:focus-visible, button:focus-visible { border: 3px solid navy }",
      ":focus-visible { outline: 2px solid black !important }",
      "a:focus, button:focus { outline: 3px dashed navy; }",
      // Not with box-shadow alone: Safari leaves that out on a plain button.
      "a:focus-visible { box-shadow: 0 0 0 3px black } button:focus-visible { outline: 2px solid black }",
    ],
    wrong: [
      { src: "a, button { outline: 3px solid navy; }", say: 2 },
      {
        src: "a:focus-visible, button:focus-visible { outline: 3px solid rgb(0 0 0 / 0.05) }",
        say: 4,
      },
      { src: "a:hover, button:hover { outline: 3px solid navy; }", say: 0 },
      { src: "a:focus-visible { outline: 3px solid navy; }", say: 1 },
      {
        src: "a:focus-visible, button:focus-visible { outline: 1px solid navy; }",
        say: 3,
      },
      {
        src: "a:focus-visible, button:focus-visible { outline: 3px solid #ddd; }",
        say: 4,
      },
      {
        src: "a:focus-visible, button:focus-visible { outline-offset: 2px; }",
        say: 0,
      },
    ],
  },
  "html/where-am-i step 4": {
    right: [
      ".skip:focus { top: 1rem }",
      "a:focus { top: 0; }",
      ".skip:focus-visible { inset-block-start: 0 }",
      ".skip:focus { position: static; }",
    ],
    wrong: [
      { src: ".skip:focus { top: 0; opacity: 0 }", say: 1 },
      { src: ".skip:focus { top: 0; color: white }", say: 1 },
      { src: ".skip { top: 0; }", say: 2 },
      { src: ".skip:hover { top: 0; }", say: 0 },
      { src: ".skip { display: none } .skip:focus { display: block; top: 0 }" },
      { src: "a { top: 0; }", say: 0 },
    ],
  },
  "html/where-am-i step 5": {
    right: [
      "a { display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px }",
      "nav { display: flex; flex-wrap: wrap; gap: 0.5rem } a { display: grid; place-items: center; min-width: 3rem; min-height: 3rem }",
      "a { display: inline-block; padding: 1rem 1.25rem; }",
    ],
    wrong: [
      { src: "a { min-width: 2.75rem; min-height: 2.75rem; }", say: 0 },
      {
        src: "a { display: inline-block; min-width: 2.75rem; min-height: 2.75rem; }",
        say: 1,
      },
      { src: "a { font-size: 1.5rem; }", say: 0 },
      {
        src: "a { display: inline-grid; place-items: center; width: 2.75rem; height: 1rem }",
        say: 0,
      },
    ],
  },
  "html/checkpoint-intermediate step 2": {
    right: [
      "img { width: 100%; height: auto } .plant { display: block } @media (min-width: 45rem) { .plant { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)) } }",
      ".plant { grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr)) } .plant img { max-width: 100%; height: auto }",
    ],
    wrong: [
      {
        src: ".plant { grid-template-columns: 1fr 1fr; } img { max-width: 100%; height: auto; }",
        say: 1,
      },
      {
        src: "@media (width >= 45rem) { .plant { grid-template-columns: 1fr 1fr } }",
        say: 0,
      },
      {
        src: "img { max-width: 100%; } .plant { grid-template-columns: 1fr } @media (width >= 45rem) { .plant { grid-template-columns: 1fr 1fr } }",
        say: 4,
      },
      {
        src: "img { max-width: 100%; height: auto } .plant { grid-template-columns: 1fr }",
        say: 2,
      },
    ],
  },
  "html/checkpoint-intermediate step 3": {
    right: [
      ".plants { grid-template-columns: repeat(auto-fit, minmax(min(12rem, 100%), 1fr)) } .card { height: auto; min-height: 13rem }",
      ".plants { grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr)) } .card { height: fit-content }",
    ],
    wrong: [
      {
        src: ".plants { grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)) } .card { height: 21rem }",
        say: 4,
      },
      {
        src: ".plants { grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); }",
        say: 3,
      },
      { src: ".card { height: auto; }", say: 0 },
      {
        src: ".plants { grid-template-columns: 1fr; } .card { height: auto; }",
        say: 1,
      },
      {
        src: ".plants { grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); } .card { height: auto; }",
        say: 5,
      },
    ],
  },
  "html/checkpoint-intermediate step 4": {
    right: [
      ".bar { position: sticky; bottom: 0 } :is(a, button):focus-visible { outline: 2px solid black }",
      ".bar { position: sticky } a:focus, button:focus { outline: 4px solid #123c2e }",
      "main { padding-bottom: 5rem } a:focus-visible, button:focus-visible { outline: 3px solid navy }",
    ],
    wrong: [
      {
        src: ".bar { position: sticky } a, button { outline: 3px solid navy }",
        say: 2,
      },
      {
        src: "a:focus-visible, button:focus-visible { outline: 3px solid navy; }",
        say: 1,
      },
      { src: ".bar { position: sticky; }", say: 2 },
      {
        src: ".bar { position: static; } a:focus-visible, button:focus-visible { outline: 3px solid navy }",
        say: 0,
      },
      {
        src: ".bar { position: sticky } a:focus-visible, button:focus-visible { outline: 3px solid #cde }",
        say: 3,
      },
    ],
  },
}
