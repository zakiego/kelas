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
      "Ana's phone makes a private key for this shop, drawn as a stamp. It never sends that key to the shop",
      "The shop gets the public key, which is a picture of the mark that the stamp makes",
      "To log in, Ana unlocks her phone, and the phone signs. The shop compares the mark with the picture, and they're the same",
      "A thief copied the picture, which is the public key. But without the stamp they can't make the right mark, so the shop refuses",
    ],
    actions: ["Sign up", "Log in", "Steal the public key"],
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
      "The bank makes a new random number for this login, the challenge, and sends it to Ana's phone",
      "Ana's phone signs the number 41. A thief gets a copy of that signed answer",
      "The bank checks the answer. The number is the one on the board, and the signature is Ana's, so she's logged in",
      "Later the thief sends the copy. The signature is real, but it's for 41, and the bank gave out 87 for this login",
    ],
    actions: ["Sign the number", "Send the answer", "Send the copy later"],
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
      "Each drawer is a passkey with the name of its site. On bank.example, the browser opens the drawer with that name",
      "A thief makes a page that looks just like the bank, on the address bank-login.example. Ana thinks it's her bank",
      "The fake page asks the real bank for a number and passes it to Ana's browser",
      "The browser looks for a passkey for bank-login.example, and there isn't one. So it signs nothing, and the thief gets nothing",
    ],
    actions: [
      "Open a fake page",
      "Pass on a real number",
      "Look for a passkey",
    ],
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
      "HP Ana membuat private key untuk toko ini, di sini digambar sebagai cap. Kunci itu tidak pernah dikirim ke toko",
      "Toko mendapat public key, yaitu gambar dari bekas cap itu",
      "Untuk login, Ana membuka HP-nya, lalu HP itu menandatangani. Toko membandingkan bekas capnya dengan gambar itu, dan keduanya sama",
      "Pencuri menyalin gambarnya, yaitu public key. Tapi tanpa capnya dia tidak bisa membuat bekas cap yang benar, jadi toko menolak",
    ],
    actions: ["Daftar", "Login", "Curi public key-nya"],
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
      "Bank membuat angka acak baru untuk login ini, yaitu challenge, dan mengirimnya ke HP Ana",
      "HP Ana menandatangani angka 41. Pencuri mendapat salinan jawaban yang sudah ditandatangani itu",
      "Bank mengecek jawabannya. Angkanya sama dengan yang di papan, dan tanda tangannya milik Ana, jadi dia masuk",
      "Nanti pencuri mengirim salinannya. Tanda tangannya asli, tapi untuk angka 41, padahal untuk login ini bank memberikan 87",
    ],
    actions: [
      "Tanda tangani angkanya",
      "Kirim jawabannya",
      "Kirim salinannya nanti",
    ],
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
      "Setiap laci adalah passkey dengan nama situsnya. Di bank.example, browser membuka laci dengan nama itu",
      "Pencuri membuat halaman yang persis seperti bank, di alamat bank-login.example. Ana mengira itu banknya",
      "Halaman palsu itu meminta angka ke bank yang asli dan meneruskannya ke browser Ana",
      "Browser mencari passkey untuk bank-login.example, dan tidak ada. Jadi tidak ada yang ditandatangani, dan pencuri tidak mendapat apa-apa",
    ],
    actions: ["Buka halaman palsu", "Teruskan angka asli", "Cari passkey-nya"],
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
