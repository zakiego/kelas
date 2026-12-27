// The words in the web drawings. They load with the lessons that use them.
const en = {
  cable: {
    captions: [
      "Someone typed bakery.example/menu. Nothing of that page is on this side",
      "The browser sends a request across: can I have the menu?",
      "The server reads it and looks for that page",
      "The response comes back, and only now there's something to show",
    ],
    actions: ["Send the request", "Let the server work", "Send the response"],
    alt: [
      "A browser with an empty screen stands on one mountain. On the other is a bakery called bakery.example, with a bear behind the counter. A cable hangs between them",
      "A cable car with an envelope arrives at the bakery, and the bear reaches for it",
      "The bear holds up a page with a photo of a cake",
      "The cable car is back with the page in it, and the browser shows that page and smiles",
    ],
  },
  parts: {
    captions: [
      "The first answer is here: the words, and a list of what's still missing",
      "The browser goes down the list. One request for colors, one for a button, one for a photo",
      "Two of them are back, and the page fills in while the third is still away",
      "The photo isn't there. One gap, and the rest of the page still works",
    ],
    actions: ["Ask for the parts", "Wait a moment", "Wait for the photo"],
    alt: [
      "The browser shows a plain page: a few black lines and an empty square",
      "Three cable cars are on their way to the bakery, each with a slip that asks for one part",
      "The page has colors and a button now. The place of the photo is still empty",
      "The last cable car comes back with a red cross in it. The page shows a red cross where the photo should be. The bear shrugs",
    ],
  },
  moved: {
    captions: [
      "Budi's browser only knows a name. It asks DNS, which knows the numbers",
      "It writes the number down, so it doesn't have to ask each time, and finds the bakery",
      "The bakery moves to another server. The book has the new number, the note still has the old one",
      "Ana's browser asks today and finds the bakery. Budi's trusts its note",
      "The note was only good for a few hours. Budi's browser asks again and finds it too",
    ],
    actions: [
      "Get the number",
      "Move the bakery",
      "Let Ana open it",
      "Wait a few hours",
    ],
    alt: [
      "Budi's browser says bakery.example? to an owl with an open book. The book says bakery.example is 203.0.113.7",
      "Budi's browser has a note with 203.0.113.7. A dotted path leads from it to the bakery with that number, and it shows the page",
      "The bakery with the old number is shut. The bear is in a second bakery with 198.51.100.4, and so is the book. Budi's note is unchanged",
      "Ana's browser has a note with the new number, and its path leads to the open bakery. The path of Budi's browser leads to the closed one, and it shows a question mark",
      "Budi's note has the new number now, and its path leads to the open bakery",
    ],
  },
  twice: {
    captions: [
      "GET: show me the cakes. The bear shows them, and that's all",
      "Reload, and reload again. Looking three times changes nothing",
      "POST: here's an order. Now something is different: a line on the list, and a cake",
      "The same POST once more. Nothing on it says that only one was meant",
    ],
    actions: ["Reload twice", "Order a cake", "Send it again"],
    alt: [
      "The browser says GET /cakes at the bakery's counter. The order list on the wall is empty",
      "It says GET /cakes three times. The order list is still empty",
      "It says POST /orders. The order list has one cake on it, and one cake stands next to the browser",
      "It says POST /orders a second time. The list has two cakes on it, and two cakes stand next to the browser, which looks surprised",
    ],
  },
  signs: {
    captions: [
      "200: here's what you asked for",
      "404: the bear is right there. It looked, and it has no pizza",
      "500: asking for a cake was fine. The oven broke, so this one is on the bear",
      "Nobody's there, so there's no number. The browser writes this message itself",
    ],
    actions: ["Ask for pizza", "Break the oven", "Close the bakery"],
    alt: [
      "The browser asks for /cakes. The bear holds up a green 200, and the browser shows the page",
      "The browser asks for /pizza. The shelf is empty, and the bear holds up an orange 404",
      "The browser asks for /cakes. Smoke comes out of the oven, and the bear holds up a red 500 and looks sad",
      "The browser asks for /cakes, but the bakery's shutter is down and nobody is there. The browser shows a red question mark",
    ],
  },
  postcard: {
    captions: [
      "http is a postcard. A fox on the way reads the password",
      "With https the browser first asks who's there. Only the real bakery can show this badge",
      "Then everything goes in a locked box. The fox still sees where it goes, but not what's inside",
      "But a fox can open a shop too, with a lock that's just as real. The name on the sign gives it away",
    ],
    actions: ["Switch to https", "Lock the box", "Visit another site"],
    alt: [
      "An open postcard hangs in the cable car. A fox with binoculars says lemon-cake7, which is the password",
      "The bear holds up a badge with a bear and a green check mark, and the browser shows the same badge",
      "A box with a lock hangs in the cable car. The fox only says bakery.example and three dots, and looks sad",
      "The same locked box travels to a shop called bakery-win.example. The fox stands behind its counter with a key",
    ],
  },
}

const id: typeof en = {
  cable: {
    captions: [
      "Ada yang mengetik bakery.example/menu. Di sisi ini belum ada apa-apa dari halaman itu",
      "Browser mengirim request ke seberang: boleh minta menunya?",
      "Server membacanya dan mencari halaman itu",
      "Response-nya datang, dan baru sekarang ada yang bisa ditampilkan",
    ],
    actions: [
      "Kirim request-nya",
      "Biarkan server kerja",
      "Kirim response-nya",
    ],
    alt: [
      "Sebuah browser dengan layar kosong berdiri di satu gunung. Di gunung seberang ada toko roti bernama bakery.example, dengan beruang di balik meja. Di antaranya terbentang kabel",
      "Kereta gantung berisi amplop sampai di toko roti, dan beruangnya meraih amplop itu",
      "Beruangnya mengangkat sebuah halaman dengan foto kue",
      "Kereta gantungnya kembali membawa halaman itu, dan browser menampilkannya sambil tersenyum",
    ],
  },
  parts: {
    captions: [
      "Jawaban pertama sudah sampai: teksnya, dan daftar apa saja yang masih kurang",
      "Browser menjalankan daftarnya. Satu request untuk warna, satu untuk tombol, satu untuk foto",
      "Dua sudah kembali, dan halamannya mulai terisi sementara yang ketiga masih di jalan",
      "Fotonya tidak ada. Satu bagian kosong, dan sisa halamannya tetap berfungsi",
    ],
    actions: ["Minta bagian-bagiannya", "Tunggu sebentar", "Tunggu fotonya"],
    alt: [
      "Browser menampilkan halaman polos: beberapa garis hitam dan kotak kosong",
      "Tiga kereta gantung berangkat ke toko roti, masing-masing membawa kertas yang meminta satu bagian",
      "Halamannya sekarang punya warna dan tombol. Tempat fotonya masih kosong",
      "Kereta gantung terakhir kembali dengan tanda silang merah di dalamnya. Di halaman, tempat fotonya juga bertanda silang merah. Beruangnya angkat tangan",
    ],
  },
  moved: {
    captions: [
      "Browser Budi cuma tahu nama. Dia bertanya ke DNS, yang tahu nomornya",
      "Nomornya dicatat supaya tidak perlu tanya terus, dan toko rotinya ketemu",
      "Toko rotinya pindah ke server lain. Bukunya sudah pakai nomor baru, catatan Budi masih nomor lama",
      "Browser Ana baru bertanya hari ini dan langsung ketemu. Browser Budi percaya catatannya",
      "Catatan itu cuma berlaku beberapa jam. Browser Budi bertanya lagi, dan akhirnya ketemu juga",
    ],
    actions: [
      "Minta nomornya",
      "Pindahkan tokonya",
      "Biarkan Ana membukanya",
      "Tunggu beberapa jam",
    ],
    alt: [
      "Browser Budi bilang bakery.example? ke burung hantu yang punya buku terbuka. Di bukunya tertulis bakery.example nomornya 203.0.113.7",
      "Browser Budi punya catatan bertuliskan 203.0.113.7. Jalur titik-titik menuju toko roti dengan nomor itu, dan halamannya tampil",
      "Toko roti dengan nomor lama tutup. Beruangnya ada di toko kedua dengan nomor 198.51.100.4, dan di buku juga begitu. Catatan Budi belum berubah",
      "Browser Ana punya catatan dengan nomor baru, dan jalurnya menuju toko yang buka. Jalur browser Budi menuju toko yang tutup, dan layarnya menampilkan tanda tanya",
      "Catatan Budi sekarang berisi nomor baru, dan jalurnya menuju toko yang buka",
    ],
  },
  twice: {
    captions: [
      "GET: coba lihat kuenya. Beruangnya memperlihatkan, sudah, itu saja",
      "Muat ulang, lalu muat ulang lagi. Lihat tiga kali pun tidak ada yang berubah",
      "POST: ini pesananku. Sekarang ada yang berubah: satu baris di daftar, dan satu kue",
      "POST yang sama sekali lagi. Tidak ada tulisan kalau maksudnya cuma satu",
    ],
    actions: ["Muat ulang dua kali", "Pesan kue", "Kirim lagi"],
    alt: [
      "Browser bilang GET /cakes di depan meja toko roti. Daftar pesanan di dinding kosong",
      "Browser bilang GET /cakes tiga kali. Daftar pesanannya tetap kosong",
      "Browser bilang POST /orders. Di daftar pesanan ada satu kue, dan satu kue berdiri di sebelah browser",
      "Browser bilang POST /orders untuk kedua kalinya. Di daftar ada dua kue, dan dua kue berdiri di sebelah browser yang kaget",
    ],
  },
  signs: {
    captions: [
      "200: ini yang kamu minta",
      "404: beruangnya ada di situ. Dia sudah mencari, dan memang tidak ada pizza",
      "500: tidak ada yang salah dengan minta kue. Ovennya rusak, jadi ini urusan si beruang",
      "Tidak ada siapa-siapa, jadi tidak ada nomornya. Pesan ini ditulis browser sendiri",
    ],
    actions: ["Minta pizza", "Rusakkan ovennya", "Tutup tokonya"],
    alt: [
      "Browser minta /cakes. Beruangnya mengangkat papan hijau 200, dan browser menampilkan halamannya",
      "Browser minta /pizza. Raknya kosong, dan beruangnya mengangkat papan oranye 404",
      "Browser minta /cakes. Ovennya berasap, dan beruangnya mengangkat papan merah 500 dengan wajah sedih",
      "Browser minta /cakes, tapi pintu gulung toko rotinya tertutup dan tidak ada siapa-siapa. Browser menampilkan tanda tanya merah",
    ],
  },
  postcard: {
    captions: [
      "http itu kartu pos. Rubah di tengah jalan bisa membaca passwordnya",
      "Dengan https, browser bertanya dulu siapa di sana. Cuma toko roti yang asli yang punya kartu ini",
      "Lalu semuanya masuk kotak terkunci. Rubahnya masih tahu kotak itu ke mana, tapi tidak tahu isinya",
      "Tapi rubah juga bisa buka toko, dengan gembok yang sama aslinya. Nama di papannya yang membongkar",
    ],
    actions: ["Ganti ke https", "Kunci kotaknya", "Buka situs lain"],
    alt: [
      "Kartu pos yang terbuka tergantung di kereta gantung. Rubah dengan teropong bilang lemon-cake7, yaitu passwordnya",
      "Beruangnya mengangkat kartu bergambar beruang dan tanda centang hijau, dan browser menampilkan kartu yang sama",
      "Kotak bergembok tergantung di kereta gantung. Rubahnya cuma bilang bakery.example dan titik tiga, dan terlihat sedih",
      "Kotak terkunci yang sama menuju toko bernama bakery-win.example. Rubahnya berdiri di balik meja sambil memegang kunci",
    ],
  },
}

export const words = { en, id }
