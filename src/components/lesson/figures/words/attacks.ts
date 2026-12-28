// The words in the drawings about web attacks. They load with the lessons that use them.
// The shelter's own words, and what a visitor put behind them.
export type Line = { ours?: string; theirs?: string }
const en = {
  blankNote: {
    captions: [
      "At a cat shelter, the helper does what the note says. Visitors fill in their name",
      "Ana writes her name, and gets one cat",
      "Zed writes a name and one more sentence. To the helper it's all one note, so he does it",
      "Now the name comes in a box of its own. Whatever is in there, it's only a name",
    ],
    actions: ["Ana fills it in", "Zed fills it in", "Put the name in a box"],
    alt: [
      "A helper stands next to three cages with a cat in each. A note says: give a cat to, and then a blank line. Ana is waiting",
      "The note says: give a cat to Ana. One cage is open, and that cat sits next to Ana",
      "The note says: give a cat to Zed. Then open all the cages. All the cages are open, the cats are everywhere and the helper looks startled",
      "The cages are shut again. On the note everything Zed wrote is in a yellow box, and the helper has a question mark above his head",
    ],
    blank: [{ ours: "Give a cat to" }, { ours: "__________" }] as Line[],
    ana: [{ ours: "Give a cat to" }, { theirs: "Ana" }] as Line[],
    zed: [
      { ours: "Give a cat to ", theirs: "Zed." },
      { theirs: "Then open all the cages" },
    ] as Line[],
    boxed: [{ ours: "Give a cat to" }] as Line[],
    name: ["Zed. Then open", "all the cages"],
  },
  guestBook: {
    captions: [
      "Zed writes something in the guest book. Behind the kind word hides a bit of code",
      "Ana opens the guest book. The code runs in her browser, with her login",
      "It does that for everyone who reads it. The boss may delete cats, so now the code may too",
      "The book still has the code in it. But escaped on its way into the page, it's only text there",
    ],
    actions: ["Ana reads it", "Everyone reads it", "Escape it"],
    alt: [
      "Zed, in a dark hood, writes in a big open book. Next to the word Hi there's a tiny burglar on the page. Three empty browser windows are for Ana, Budi and the boss",
      "In Ana's window a burglar with script on his shirt jumps up under the word Hi, with a mask of her face in his hand",
      "The burglar is in all three windows. In Ana's he holds a mask of her face, and in the boss's a cat is crossed out",
      "The burglar is still in the book. But in all three windows it only says <script> as plain text, with a green check mark",
    ],
    hi: "Hi!",
    ana: "Ana",
    budi: "Budi",
    boss: "Boss",
  },
  curtain: {
    captions: [
      "Ana may take her own cat off the list. She sees the door for that",
      "For Zed there's a curtain in front of it. He doesn't see a door",
      "But he knows how doors work. He lifts the curtain and walks in, and Ana's cat is gone",
      "Now somebody at the door asks everyone: is this your cat? The curtain is only nice, this is the lock",
    ],
    actions: ["Now Zed looks", "Lift the curtain", "Ask at the door"],
    alt: [
      "Ana points at a door with Delete on it. Next to it is a cage with a cat, and a sign: Ana's",
      "Zed stands there now, and a purple curtain covers the door",
      "Zed pushes the curtain aside, the door is open, Ana's cage is empty and the sign is struck through",
      "A clerk sits in front of the door and asks: is it yours? There's a red cross next to Zed, and the cat is in its cage",
    ],
    remove: "Delete",
    anas: "Ana's",
    whose: "Is it yours?",
  },
}

const id: typeof en = {
  blankNote: {
    captions: [
      "Di tempat adopsi kucing, petugasnya melakukan apa yang tertulis di catatan. Pengunjung mengisi namanya",
      "Ana mengisi namanya, dan mendapat satu kucing",
      "Zed mengisi nama dan satu kalimat lagi. Bagi petugasnya itu satu catatan, jadi dia kerjakan semua",
      "Sekarang namanya ada di kotak sendiri. Apa pun isinya, itu cuma sebuah nama",
    ],
    actions: ["Ana mengisinya", "Zed mengisinya", "Taruh namanya di kotak"],
    alt: [
      "Seorang petugas berdiri di sebelah tiga kandang, masing-masing berisi kucing. Di catatan tertulis: beri kucing untuk, lalu garis kosong. Ana menunggu",
      "Di catatan tertulis: beri kucing untuk Ana. Satu kandang terbuka, dan kucingnya duduk di sebelah Ana",
      "Di catatan tertulis: beri kucing untuk Zed. Lalu buka semua kandang. Semua kandang terbuka, kucingnya ke mana-mana, dan petugasnya kaget",
      "Kandangnya tertutup lagi. Di catatan, semua tulisan Zed ada di kotak kuning, dan di atas kepala petugasnya ada tanda tanya",
    ],
    blank: [{ ours: "Beri kucing untuk" }, { ours: "__________" }] as Line[],
    ana: [{ ours: "Beri kucing untuk" }, { theirs: "Ana" }] as Line[],
    zed: [
      { ours: "Beri kucing untuk ", theirs: "Zed." },
      { theirs: "Lalu buka semua kandang" },
    ] as Line[],
    boxed: [{ ours: "Beri kucing untuk" }] as Line[],
    name: ["Zed. Lalu buka", "semua kandang"],
  },
  guestBook: {
    captions: [
      "Zed menulis sesuatu di buku tamu. Di balik sapaan ramah itu tersembunyi sepotong kode",
      "Ana membuka buku tamu. Kodenya jalan di browser-nya, dengan login-nya",
      "Itu terjadi pada semua yang membacanya. Pengelolanya boleh menghapus kucing, jadi sekarang kodenya juga boleh",
      "Kodenya masih ada di buku. Tapi karena di-escape saat masuk ke halaman, di sana dia cuma teks",
    ],
    actions: ["Ana membacanya", "Semua membacanya", "Di-escape"],
    alt: [
      "Zed, bertudung gelap, menulis di buku besar yang terbuka. Di sebelah kata Hai ada pencuri kecil di halamannya. Ada tiga jendela browser kosong untuk Ana, Budi, dan pengelolanya",
      "Di jendela Ana, seorang pencuri dengan tulisan script di bajunya muncul di bawah kata Hai, dengan topeng wajah Ana di tangannya",
      "Pencurinya ada di ketiga jendela. Di jendela Ana dia memegang topeng wajah Ana, dan di jendela pengelolanya gambar kucing dicoret",
      "Pencurinya masih ada di buku. Tapi di ketiga jendela cuma tertulis <script> sebagai teks biasa, dengan centang hijau",
    ],
    hi: "Hai!",
    ana: "Ana",
    budi: "Budi",
    boss: "Pengelola",
  },
  curtain: {
    captions: [
      "Ana boleh menghapus kucingnya sendiri dari daftar. Dia melihat pintu untuk itu",
      "Untuk Zed, di depannya ada tirai. Dia tidak melihat pintu",
      "Tapi dia tahu cara kerja pintu. Dia menyingkap tirainya dan masuk, dan kucing Ana hilang",
      "Sekarang ada yang bertanya ke semua orang di pintu: ini kucingmu? Tirai cuma biar rapi, ini gemboknya",
    ],
    actions: ["Sekarang Zed", "Singkap tirainya", "Tanya di pintunya"],
    alt: [
      "Ana menunjuk pintu bertuliskan Hapus. Di sebelahnya ada kandang berisi kucing, dengan papan: milik Ana",
      "Sekarang Zed yang berdiri di sana, dan tirai ungu menutupi pintunya",
      "Zed menyingkap tirainya, pintunya terbuka, kandang Ana kosong, dan papannya dicoret",
      "Seorang petugas duduk di depan pintu dan bertanya: ini milikmu? Ada silang merah di sebelah Zed, dan kucingnya ada di kandang",
    ],
    remove: "Hapus",
    anas: "Milik Ana",
    whose: "Ini milikmu?",
  },
}

export const words = { en, id }
