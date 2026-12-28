import type { Lang } from "@/i18n/lang"

// A size with a comma, like 0,75rem. Not in rgb(0,0,0), where it's right.
const DECIMAL = /^[^(]*\d,\d/
const point = (value: string) => value.replace(/(\d),(?=\d)/g, "$1.")

// The words around a learner's page. They come with the kit, so only a level with html
// steps downloads them. The roles are what screen readers say, more or less. Each of them
// has its own words.
const en = {
  yourPage: "Your page",
  phone: "Phone",
  laptop: "Laptop",
  screenWidth: "Width of the screen",
  px: (n: number) => `${n}px`,
  bigText: "Bigger text",
  screenReader: "What a screen reader says",
  listen: "Listen",
  stop: "Stop",
  silence: "Nothing yet",
  liveNote: "Your page changes while you type",
  onScreen: (width: number, say: string) =>
    `On a screen ${width}px wide: ${say}`,
  level: (n: number) => `heading level ${n}`,
  items: (n: number) => (n === 1 ? "list, 1 item" : `list, ${n} items`),
  roles: {
    page: "page",
    heading: "heading",
    link: "link",
    button: "button",
    image: "image",
    textbox: "text field",
    searchbox: "search field",
    spinbutton: "number field",
    combobox: "menu",
    listbox: "list box",
    checkbox: "checkbox",
    radio: "radio button",
    slider: "slider",
    meter: "meter",
    progressbar: "progress bar",
    separator: "line",
    banner: "top of the page",
    navigation: "navigation",
    main: "main part",
    contentinfo: "bottom of the page",
    complementary: "side part",
    region: "area",
    search: "search",
    form: "form",
    group: "group",
    article: "article",
    figure: "figure",
    table: "table",
    dialog: "dialog",
    blockquote: "quote",
  } as Record<string, string>,
  facts: {
    required: "required",
    checked: "checked",
    unchecked: "not checked",
    unavailable: "can't be used",
  },
  slips: {
    openTag: (what: string) =>
      `<${what}> is never closed. It needs </${what}> where it ends`,
    strayTag: (what: string) => `</${what}> closes something that isn't open`,
    noTag: (what: string) => `Browsers don't know a tag called <${what}>`,
    notClosed: (what: string) => `${what} has no > at the end`,
    quote: (what: string) => `A quote in ${what} is opened and never closed`,
    noProperty: (what: string) => `CSS has no property called ${what}`,
    noValue: (what: string, value: string) =>
      DECIMAL.test(value)
        ? `${what} can't be ${value}. In code, a number has a point: ${point(value)}`
        : value
          ? `${what} can't be ${value}, so the browser skips that line`
          : `${what} has no value yet`,
    crossed: (what: string, value: string) =>
      `</${value}> comes before </${what}>. What's opened last is closed first`,
    noClosing: (what: string) =>
      `<${what}> has no closing tag, because nothing goes in it`,
    noSemicolon: (what: string) => `There's no ; after ${what}`,
    noMatch: (what: string) => `Nothing on the page fits ${what}`,
    noDot: (what: string) =>
      `A class starts with a dot, so ${what} is .${what}`,
    noBrace: () => "A { or a } is missing",
    noSelector: () => "A rule starts with what it's about, and then { and }",
  },
}

const id: typeof en = {
  yourPage: "Halamanmu",
  phone: "HP",
  laptop: "Laptop",
  screenWidth: "Lebar layar",
  px: (n) => `${n}px`,
  bigText: "Perbesar teks",
  screenReader: "Yang diucapkan screen reader",
  listen: "Dengarkan",
  stop: "Berhenti",
  silence: "Belum ada apa-apa",
  liveNote: "Halamanmu berubah selagi kamu mengetik",
  onScreen: (width, say) => `Di layar selebar ${width}px: ${say}`,
  level: (n) => `judul tingkat ${n}`,
  items: (n) => `daftar, ${n} isi`,
  roles: {
    page: "halaman",
    heading: "judul",
    link: "link",
    button: "tombol",
    image: "gambar",
    textbox: "kolom isian",
    searchbox: "kolom pencarian",
    spinbutton: "kolom angka",
    combobox: "menu pilihan",
    listbox: "kotak pilihan",
    checkbox: "kotak centang",
    radio: "tombol pilihan",
    slider: "penggeser",
    meter: "pengukur",
    progressbar: "batang kemajuan",
    separator: "garis",
    banner: "bagian atas halaman",
    navigation: "navigasi",
    main: "bagian utama",
    contentinfo: "bagian bawah halaman",
    complementary: "bagian samping",
    region: "area",
    search: "pencarian",
    form: "formulir",
    group: "kelompok",
    article: "artikel",
    figure: "ilustrasi",
    table: "tabel",
    dialog: "dialog",
    blockquote: "kutipan",
  },
  facts: {
    required: "wajib diisi",
    checked: "dicentang",
    unchecked: "tidak dicentang",
    unavailable: "tidak bisa dipakai",
  },
  slips: {
    openTag: (what) =>
      `<${what}> belum ditutup. Di ujungnya harus ada </${what}>`,
    strayTag: (what) => `</${what}> menutup sesuatu yang tidak pernah dibuka`,
    noTag: (what) => `Browser tidak kenal tag bernama <${what}>`,
    notClosed: (what) => `${what} belum punya > di ujungnya`,
    quote: (what) =>
      `Ada tanda kutip di ${what} yang dibuka tapi belum ditutup`,
    noProperty: (what) => `Di CSS tidak ada properti bernama ${what}`,
    noValue: (what, value) =>
      DECIMAL.test(value)
        ? `${what} tidak bisa diisi ${value}. Di kode, angka desimal pakai titik: ${point(value)}`
        : value
          ? `${what} tidak bisa diisi ${value}, jadi baris itu dilewati browser`
          : `${what} belum punya nilai`,
    crossed: (what, value) =>
      `</${value}> datang sebelum </${what}>. Yang terakhir dibuka, ditutup duluan`,
    noClosing: (what) =>
      `<${what}> tidak punya tag penutup, karena tidak ada isi di dalamnya`,
    noSemicolon: (what) => `Belum ada ; setelah ${what}`,
    noMatch: (what) => `Tidak ada apa pun di halaman yang cocok dengan ${what}`,
    noDot: (what) =>
      `Class dimulai dengan titik, jadi ${what} ditulis .${what}`,
    noBrace: () => "Ada { atau } yang kurang",
    noSelector: () => "Aturan dimulai dengan apa yang mau diatur, baru { dan }",
  },
}

export const words: Record<Lang, typeof en> = { en, id }
export type PageWords = typeof en
