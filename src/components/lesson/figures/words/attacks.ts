// The words in the drawings about web attacks. They load with the lessons that use them.
// The shelter's own words, and what a visitor put behind them.
export type Line = { ours?: string; theirs?: string }
const en = {
  blankNote: {
    captions: [
      "The helper of a cat shelter does what the note says. Visitors fill in their name on the line",
      "Ana fills in her name, so she gets one cat. That's what the shelter wanted",
      "Zed fills in a name and one more sentence. The helper reads it all as one note, so he opens all the cages",
      "Now the name has a box of its own. The helper treats everything in the box as a name, so he opens no cages",
    ],
    actions: [
      "Let Ana fill it in",
      "Let Zed fill it in",
      "Give the name its own box",
    ],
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
      "Zed writes Hi in the guest book, with a piece of code behind it",
      "Ana opens the guest book. The code runs in her browser, with her login",
      "It runs in the browser of everyone who reads the page. The boss may delete cats, so there the code can delete cats too",
      "The code is still saved in the guest book. But now the page escapes it, so the browsers show it as text and don't run it",
    ],
    actions: ["Let Ana open it", "Let everyone open it", "Escape the text"],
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
      "Ana may delete her own cat from the list. Her page shows the button for it, drawn as a door",
      "For Zed the page hides the button, like a curtain in front of the door",
      "Zed sends the request without the button. The server doesn't check anything, so Ana's cat is deleted",
      "Now the server checks at every request whose cat it is. Zed gets refused, with or without the button",
    ],
    actions: [
      "Show Zed's page",
      "Send the request anyway",
      "Check on the server",
    ],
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
      "Petugas di tempat adopsi kucing melakukan apa yang tertulis di catatan. Pengunjung mengisi namanya di garisnya",
      "Ana mengisi namanya, jadi dia mendapat satu kucing. Memang itu maksud tempat adopsinya",
      "Zed mengisi nama dan satu kalimat lagi. Petugasnya membaca semuanya sebagai satu catatan, jadi semua kandang dibuka",
      "Sekarang namanya punya kotak sendiri. Petugasnya menganggap semua isi kotak itu nama, jadi tidak ada kandang yang dibuka",
    ],
    actions: [
      "Biarkan Ana mengisi",
      "Biarkan Zed mengisi",
      "Beri nama kotak sendiri",
    ],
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
      "Zed menulis Hai di buku tamu, dengan sepotong kode di belakangnya",
      "Ana membuka buku tamunya. Kode itu jalan di browser Ana, dengan login miliknya",
      "Kodenya jalan di browser semua orang yang membaca halaman itu. Pengelolanya boleh menghapus kucing, jadi di sana kodenya juga bisa",
      "Kodenya masih tersimpan di buku tamu. Tapi sekarang halamannya meng-escape kode itu, jadi browser menampilkannya sebagai teks dan tidak menjalankannya",
    ],
    actions: [
      "Biarkan Ana membukanya",
      "Biarkan semua membukanya",
      "Escape teksnya",
    ],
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
      "Ana boleh menghapus kucingnya sendiri dari daftar. Halamannya menampilkan tombol untuk itu, di sini digambar sebagai pintu",
      "Untuk Zed, halamannya menyembunyikan tombol itu, seperti tirai di depan pintu",
      "Zed mengirim request-nya tanpa tombol. Server tidak mengecek apa-apa, jadi kucing Ana terhapus",
      "Sekarang server mengecek di setiap request itu kucing siapa. Zed ditolak, dengan atau tanpa tombol",
    ],
    actions: ["Lihat halaman Zed", "Tetap kirim request-nya", "Cek di server"],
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
