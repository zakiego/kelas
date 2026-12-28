// The words in the passkey drawings. They load with the lessons that use them.
const en = {
  world: {
    ana: "Ana",
    phone: "Ana's phone",
    browser: "browser",
    thief: "Thief",
    shop: "Shop",
    bank: "Bank",
    hello: "Hi, Ana",
  },
  stamp: {
    captions: [
      "Ana's phone makes a stamp for the shop. The shop never gets it",
      "The shop only gets a picture of the mark it makes",
      "To log in, Ana unlocks her phone and it stamps. The shop compares the mark with the picture",
      "A thief who steals the picture still has no stamp. Anything they make looks different",
    ],
    actions: ["Sign up", "Log in", "Let the picture get stolen"],
    alt: [
      "In Ana's phone stands a stamp. At the shop hangs an empty frame",
      "A picture of a cat in a circle goes from the phone to the frame in the shop. The stamp is still in the phone",
      "Ana touches her phone, and the screen lights up. A letter with a red wax cat on it arrives at the shop and gets a check mark",
      "A thief holds a copy of the picture. The wax on their letter has waves instead of a cat, and gets a cross",
    ],
    me: "Ana",
  },
  freshNumber: {
    captions: [
      "The bank makes up a new number and gives it to Ana's phone",
      "The phone puts its mark on that number. A thief makes a copy",
      "It's the number on the board and it's Ana's mark, so she's in",
      "Later the bank waits for another number. The mark is real, but the number is old",
    ],
    actions: ["Sign it", "Hand it in", "Let the thief try"],
    alt: [
      "On a board in the bank stands 41. A slip that says 41 goes to Ana's phone",
      "The slip has Ana's red cat on it now. A copy of it goes to a thief",
      "The bank gets the slip with 41 and the cat, and the board says 41 too. A check mark, and the bank says: hi, Ana",
      "The board says 87 now. The thief's copy says 41, with the same cat, and gets a cross. The bank says: that's an old one",
    ],
    old: "That's an old one",
  },
  otherName: {
    captions: [
      "Ana's passkeys are in drawers, each with the name of its site. Her browser picks the drawer",
      "Next to the bank stands a perfect copy. Ana thinks it's her bank",
      "The copy even passes on a real number from the real bank",
      "But the browser looks at the name, and there's no drawer for that one. So nothing gets signed",
    ],
    actions: ["Put up a copy", "Pass on the number", "Look for the key"],
    alt: [
      "Ana, her browser and a cabinet with drawers for bank.example, shop.example and mail.example. The first drawer is open with a stamp in it, and a signed slip arrives at the bank called bank.example",
      "A second stall looks just like the bank, but over it stands bank-login.example. The clerk is cardboard, and a thief looks out from behind him. Ana says: my bank",
      "A slip with 87 goes from the real bank to the copy, and from there to Ana's browser",
      "The browser holds bank-login.example next to the drawers. All of them are shut and there's a cross. The thief behind the copy looks unhappy",
    ],
    keys: "passkeys",
    mine: "My bank!",
  },
}

const id: typeof en = {
  world: {
    ana: "Ana",
    phone: "HP Ana",
    browser: "browser",
    thief: "Pencuri",
    shop: "Toko",
    bank: "Bank",
    hello: "Hai, Ana",
  },
  stamp: {
    captions: [
      "HP Ana membuat cap untuk toko itu. Toko tidak pernah mendapatkannya",
      "Toko cuma mendapat gambar dari bekas cap itu",
      "Untuk login, Ana membuka HP-nya dan HP itu yang mengecap. Toko membandingkannya dengan gambar",
      "Pencuri yang mengambil gambarnya tetap tidak punya cap. Apa pun yang dia buat terlihat berbeda",
    ],
    actions: ["Daftar", "Login", "Biarkan gambarnya dicuri"],
    alt: [
      "Di HP Ana ada sebuah cap. Di toko tergantung bingkai kosong",
      "Gambar kucing di dalam lingkaran pergi dari HP ke bingkai di toko. Capnya masih ada di HP",
      "Ana menyentuh HP-nya, dan layarnya menyala. Surat dengan lilin merah bergambar kucing sampai di toko dan diberi tanda centang",
      "Pencuri memegang salinan gambarnya. Lilin di suratnya bergambar gelombang, bukan kucing, dan diberi tanda silang",
    ],
    me: "Ana",
  },
  freshNumber: {
    captions: [
      "Bank membuat angka baru dan memberikannya ke HP Ana",
      "HP mengecap angka itu. Pencuri membuat salinannya",
      "Angkanya sama dengan di papan dan capnya milik Ana, jadi dia masuk",
      "Nanti bank menunggu angka lain. Capnya asli, tapi angkanya sudah lama",
    ],
    actions: ["Beri cap", "Serahkan", "Biarkan pencuri mencoba"],
    alt: [
      "Di papan bank tertulis 41. Kertas bertuliskan 41 pergi ke HP Ana",
      "Sekarang di kertas itu ada kucing merah milik Ana. Salinannya pergi ke seorang pencuri",
      "Bank menerima kertas dengan 41 dan kucing itu, dan di papannya juga tertulis 41. Ada tanda centang, dan bank bilang: hai, Ana",
      "Sekarang di papan tertulis 87. Salinan milik pencuri bertuliskan 41, dengan kucing yang sama, dan diberi tanda silang. Bank bilang: itu yang lama",
    ],
    old: "Itu yang lama",
  },
  otherName: {
    captions: [
      "Passkey Ana ada di laci, masing-masing dengan nama situsnya. Browser-nya yang memilih laci",
      "Di sebelah bank berdiri tiruan yang sempurna. Ana mengira itu bank-nya",
      "Tiruan itu bahkan meneruskan angka asli dari bank yang asli",
      "Tapi browser melihat namanya, dan tidak ada laci untuk nama itu. Jadi tidak ada yang ditandatangani",
    ],
    actions: ["Pasang tiruannya", "Teruskan angkanya", "Cari kuncinya"],
    alt: [
      "Ana, browser-nya, dan lemari dengan laci untuk bank.example, shop.example, dan mail.example. Laci pertama terbuka dengan cap di dalamnya, dan kertas yang sudah dicap sampai di bank bernama bank.example",
      "Kios kedua persis seperti bank itu, tapi di atasnya tertulis bank-login.example. Petugasnya dari kardus, dan seorang pencuri mengintip dari baliknya. Ana bilang: bank-ku",
      "Kertas bertuliskan 87 pergi dari bank asli ke tiruannya, lalu dari sana ke browser Ana",
      "Browser memegang tulisan bank-login.example di dekat laci-lacinya. Semuanya tertutup dan ada tanda silang. Pencuri di balik tiruan itu tampak kesal",
    ],
    keys: "passkey",
    mine: "Bank-ku!",
  },
}

export const words = { en, id }
