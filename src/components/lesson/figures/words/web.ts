// The words in the web drawings. They load with the lessons that use them.
const en = {
  cable: {
    captions: [
      "Someone typed bakery.example/menu. The page is still on the server, so the screen of the browser is empty",
      "The browser sends a request to the server. It asks for the page /menu",
      "The server reads the request and gets the page that goes with it",
      "The response arrives with the page in it. Now the browser can show the menu",
    ],
    actions: ["Send the request", "Find the page", "Send the response"],
    alt: [
      "A browser with an empty screen stands on one mountain. On the other is a bakery called bakery.example, with a bear behind the counter. A cable hangs between them",
      "A cable car with an envelope arrives at the bakery, and the bear reaches for it",
      "The bear holds up a page with a photo of a cake",
      "The cable car is back with the page in it, and the browser shows that page and smiles",
    ],
  },
  parts: {
    captions: [
      "The first response has arrived. The browser has the text, and it knows which other files the page needs",
      "The browser sends three requests at the same time: one for the colors, one for the button and one for the photo",
      "The colors and the button have arrived, so the page already shows them. The photo is still on its way",
      "The server doesn't have the photo. Only that part of the page stays empty, and the rest works",
    ],
    actions: [
      "Request the other files",
      "Wait for the first files",
      "Wait for the photo",
    ],
    alt: [
      "The browser shows a plain page: a few black lines and an empty square",
      "Three cable cars are on their way to the bakery, each with a slip that asks for one part",
      "The page has colors and a button now. The place of the photo is still empty",
      "The last cable car comes back with a red cross in it. The page shows a red cross where the photo should be. The bear shrugs",
    ],
  },
  moved: {
    captions: [
      "Budi's browser knows the name bakery.example, but not its number. It asks DNS, and the number is in the book",
      "The browser keeps the number on a note, so it doesn't have to ask again each time. With the number, it reaches the bakery",
      "The bakery moves to a server with another number. DNS has the new number, but the note of Budi's browser still has the old one",
      "Ana's browser asks DNS now, so it gets the new number and finds the bakery. Budi's browser uses its note and ends up at the old server",
      "The number could only be kept for a few hours. Budi's browser has to ask again, gets the new number, and finds the bakery too",
    ],
    actions: [
      "Get the number from DNS",
      "Move to another server",
      "Open it on Ana's browser",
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
      "GET /cakes asks to see the cakes. The server shows them, and the list of orders on the wall stays empty",
      "The page is loaded two more times. That's three GET requests, and the list of orders is still empty",
      "POST /orders sends an order. The server writes it on the list, so now something has changed: there's one cake",
      "The same POST again. The server can't see that it's a repeat, so it makes a second order",
    ],
    actions: [
      "Load the page two more times",
      "Order one cake",
      "Send the same POST again",
    ],
    alt: [
      "The browser says GET /cakes at the bakery's counter. The order list on the wall is empty",
      "It says GET /cakes three times. The order list is still empty",
      "It says POST /orders. The order list has one cake on it, and one cake stands next to the browser",
      "It says POST /orders a second time. The list has two cakes on it, and two cakes stand next to the browser, which looks surprised",
    ],
  },
  signs: {
    captions: [
      "200 means it worked. The browser asks for /cakes, the server has that page and sends it",
      "404 means there's nothing at this address. The server has looked for /pizza, but it doesn't have that",
      "500 means something went wrong on the server. The request for /cakes was fine, but the oven is broken",
      "Nobody answers, so there's no status code. The message on the screen comes from the browser itself",
    ],
    actions: ["Ask for /pizza", "Break the oven", "Close the bakery"],
    alt: [
      "The browser asks for /cakes. The bear holds up a green 200, and the browser shows the page",
      "The browser asks for /pizza. The shelf is empty, and the bear holds up an orange 404",
      "The browser asks for /cakes. Smoke comes out of the oven, and the bear holds up a red 500 and looks sad",
      "The browser asks for /cakes, but the bakery's shutter is down and nobody is there. The browser shows a red question mark",
    ],
  },
  postcard: {
    captions: [
      "With http, a request is like a postcard. The fox is on the way between the browser and the server, and can read the password",
      "With https, the server first shows its certificate. That proves that the name bakery.example belongs to it",
      "Now the request is encrypted, like a letter in a locked box. The fox can see which site it goes to, but not what's in it",
      "The fox has a site too, with a real certificate for its own name. So also check the name: this is bakery-win.example, and not the bakery",
    ],
    actions: [
      "Switch to https",
      "Send it encrypted",
      "Visit the site of the fox",
    ],
    alt: [
      "An open postcard hangs in the cable car. A fox with binoculars says lemon-cake7, which is the password",
      "The bear holds up a badge with a bear and a green check mark, and the browser shows the same badge",
      "A box with a lock hangs in the cable car. The fox only says bakery.example and three dots, and looks sad",
      "The same locked box travels to a shop called bakery-win.example. The fox stands behind its counter with a key",
    ],
  },
  shelf: {
    captions: [
      "At 10:00 the page arrives with max-age=600. So the browser may use its copy until 10:10",
      "At 10:05 the page is opened again. The copy is still good, so the browser shows it and sends no request",
      "At 10:07 the page changes on the server. The browser still shows its old copy, because it doesn't ask before 10:10",
      "At 10:12 the copy has expired. The browser asks again and gets the new page, which is good until 10:22",
    ],
    actions: [
      "Open it again",
      "Change the page on the server",
      "Wait until 10:12",
    ],
    alt: [
      "The clock says 10:00. The browser shows a red page, with a tag that says 10:10",
      "The clock says 10:05. The browser shows the same page, and the cable car sleeps",
      "The clock says 10:07. The bear holds up a green page, and the browser still shows the red one",
      "The clock says 10:12. The browser shows the green page, and the tag says 10:22",
    ],
  },
  stand: {
    captions: [
      "Ana is the first in her city who opens this page. The CDN has no copy of it yet, so its shelf is empty",
      "The CDN gets the page from the server far away, gives it to Ana, and keeps a copy",
      "Budi opens the same page. The CDN gives him the copy, so nothing has to come from far away",
      "Now Ana opens a page with her own name. The header doesn't say it's private, so the CDN keeps it and gives it to Budi too",
      "With private, the CDN passes the page on and keeps no copy. Ana and Budi each get their own page",
    ],
    actions: [
      "Get it from the server",
      "Open it on Budi's browser",
      "Open Ana's own page",
      "Make it private",
    ],
    alt: [
      "Ana's and Budi's browsers stand next to a small stand called CDN with a young bear. Its shelf is empty. The bakery is on the other mountain",
      "Ana's browser shows the page, and a small copy of it is on the stand's shelf",
      "Budi's browser shows the page too, and the cable car stands still",
      "Ana's browser shows Hi Ana. The same page is on the shelf, and Budi's browser shows Hi Ana as well. It looks shocked",
      "The shelf is empty. Ana's browser shows Hi Ana and Budi's shows Hi Budi",
    ],
  },
  receipt: {
    captions: [
      "A payment without a key. The request arrives, and the server takes the money",
      "The answer gets lost on the way back. The browser doesn't know if the payment worked, because nothing came back",
      "The browser sends the payment again. The server sees a new payment, and takes the money a second time",
      "Another day, now with the key #7. The server takes the money and writes the key down. The answer gets lost again",
      "The browser sends the payment with #7 again. The server knows that key, so it takes no money and sends the receipt",
    ],
    actions: [
      "Send the answer back",
      "Send the payment again",
      "Start again with a key",
      "Send #7 again",
    ],
    alt: [
      "The browser says POST /payments. A cable car with a coin reaches the bakery, and there's one coin in the jar",
      "The cable car swings halfway and a receipt falls into the valley. The browser shows a red question mark",
      "The browser says POST /payments again. There are two coins in the jar, and the browser looks sad",
      "The browser says POST /payments #7. A note on the bakery's wall says #7 too, and there's one coin in the jar. The receipt falls into the valley",
      "The browser says POST /payments #7 again. The bear points at the note, there's still one coin in the jar, and the browser shows the receipt",
    ],
  },
  permission: {
    captions: [
      "A page on app.example sends a request to api.example. The request arrives at the server",
      "The answer comes back to the browser. But the server didn't say which site may read it, so the line for the name is empty",
      "The browser doesn't give the answer to the page. In your code, this is a CORS error",
      "Now the answer has Access-Control-Allow-Origin with app.example. That's the site of this page, so the browser gives it the answer",
      "A program outside a browser sends the same request. Nothing checks the name there, so the fox can read the answer",
    ],
    actions: [
      "Send the answer back",
      "Try to read the answer",
      "Give permission on the server",
      "Ask without a browser",
    ],
    alt: [
      "A big browser window with app.example in its bar and a small page standing inside. A cable car with an envelope reaches a bakery called api.example",
      "The cable car is back at the browser, with a cake on a board. The line for a name on that board is empty",
      "The browser holds the cake outside its window with one hand. There's a red cross in between, and the page behind the glass looks sad",
      "The board says app.example, the same as the browser's bar. The page is happy and has the cake. The bear holds a pencil",
      "The browser is gone. A fox stands there with an envelope and the cake, and the board still says app.example",
    ],
  },
}

const id: typeof en = {
  cable: {
    captions: [
      "Ada yang mengetik bakery.example/menu. Halamannya masih ada di server, jadi layar browser masih kosong",
      "Browser mengirim request ke server. Yang diminta halaman /menu",
      "Server membaca request itu dan mengambil halaman yang diminta",
      "Response-nya sampai, dan halamannya ada di dalamnya. Sekarang browser bisa menampilkan menunya",
    ],
    actions: ["Kirim request-nya", "Cari halamannya", "Kirim response-nya"],
    alt: [
      "Sebuah browser dengan layar kosong berdiri di satu gunung. Di gunung seberang ada toko roti bernama bakery.example, dengan beruang di balik meja. Di antaranya terbentang kabel",
      "Kereta gantung berisi amplop sampai di toko roti, dan beruangnya meraih amplop itu",
      "Beruangnya mengangkat sebuah halaman dengan foto kue",
      "Kereta gantungnya kembali membawa halaman itu, dan browser menampilkannya sambil tersenyum",
    ],
  },
  parts: {
    captions: [
      "Response pertama sudah sampai. Browser punya teksnya, dan tahu file apa lagi yang dibutuhkan halaman ini",
      "Browser mengirim tiga request sekaligus: satu untuk warna, satu untuk tombol, dan satu untuk foto",
      "Warna dan tombolnya sudah sampai, jadi langsung ditampilkan di halaman. Fotonya masih di jalan",
      "Server tidak punya fotonya. Cuma bagian itu yang tetap kosong, dan sisanya berfungsi",
    ],
    actions: ["Minta file lainnya", "Tunggu file pertama", "Tunggu fotonya"],
    alt: [
      "Browser menampilkan halaman polos: beberapa garis hitam dan kotak kosong",
      "Tiga kereta gantung berangkat ke toko roti, masing-masing membawa kertas yang meminta satu bagian",
      "Halamannya sekarang punya warna dan tombol. Tempat fotonya masih kosong",
      "Kereta gantung terakhir kembali dengan tanda silang merah di dalamnya. Di halaman, tempat fotonya juga bertanda silang merah. Beruangnya angkat tangan",
    ],
  },
  moved: {
    captions: [
      "Browser Budi tahu nama bakery.example, tapi tidak tahu nomornya. Browser itu bertanya ke DNS, dan nomornya ada di buku",
      "Browser menyimpan nomor itu di catatan, supaya tidak perlu bertanya setiap kali. Dengan nomor itu, toko rotinya ketemu",
      "Toko rotinya pindah ke server dengan nomor lain. DNS sudah punya nomor baru, tapi catatan browser Budi masih berisi nomor lama",
      "Browser Ana baru sekarang bertanya ke DNS, jadi dapat nomor baru dan tokonya ketemu. Browser Budi memakai catatannya dan sampai di server lama",
      "Nomor itu cuma boleh disimpan beberapa jam. Browser Budi harus bertanya lagi, dapat nomor baru, dan tokonya juga ketemu",
    ],
    actions: [
      "Minta nomornya ke DNS",
      "Pindah ke server lain",
      "Buka di browser Ana",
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
      "GET /cakes meminta server memperlihatkan kue-kuenya. Server menampilkannya, dan daftar pesanan di dinding tetap kosong",
      "Halamannya dimuat dua kali lagi. Jadi ada tiga request GET, dan daftar pesanannya masih kosong",
      "POST /orders mengirim sebuah pesanan. Server menulisnya di daftar, jadi sekarang ada yang berubah: ada satu kue",
      "POST yang sama dikirim lagi. Server tidak tahu kalau itu pengulangan, jadi dibuat pesanan kedua",
    ],
    actions: [
      "Muat halamannya dua kali lagi",
      "Pesan satu kue",
      "Kirim POST yang sama lagi",
    ],
    alt: [
      "Browser bilang GET /cakes di depan meja toko roti. Daftar pesanan di dinding kosong",
      "Browser bilang GET /cakes tiga kali. Daftar pesanannya tetap kosong",
      "Browser bilang POST /orders. Di daftar pesanan ada satu kue, dan satu kue berdiri di sebelah browser",
      "Browser bilang POST /orders untuk kedua kalinya. Di daftar ada dua kue, dan dua kue berdiri di sebelah browser yang kaget",
    ],
  },
  signs: {
    captions: [
      "200 artinya berhasil. Browser meminta /cakes, server punya halaman itu dan mengirimnya",
      "404 artinya tidak ada apa-apa di alamat ini. Server sudah mencari /pizza, tapi tidak punya",
      "500 artinya ada yang salah di server. Request ke /cakes tidak salah, tapi ovennya rusak",
      "Tidak ada yang menjawab, jadi tidak ada status code. Pesan di layar berasal dari browser sendiri",
    ],
    actions: ["Minta /pizza", "Rusakkan ovennya", "Tutup tokonya"],
    alt: [
      "Browser minta /cakes. Beruangnya mengangkat papan hijau 200, dan browser menampilkan halamannya",
      "Browser minta /pizza. Raknya kosong, dan beruangnya mengangkat papan oranye 404",
      "Browser minta /cakes. Ovennya berasap, dan beruangnya mengangkat papan merah 500 dengan wajah sedih",
      "Browser minta /cakes, tapi pintu gulung toko rotinya tertutup dan tidak ada siapa-siapa. Browser menampilkan tanda tanya merah",
    ],
  },
  postcard: {
    captions: [
      "Dengan http, request itu seperti kartu pos. Rubahnya ada di jalan antara browser dan server, dan bisa membaca password-nya",
      "Dengan https, server menunjukkan sertifikatnya dulu. Itu membuktikan kalau nama bakery.example memang miliknya",
      "Sekarang request-nya dienkripsi, seperti surat di dalam kotak terkunci. Rubahnya bisa melihat situs mana yang dituju, tapi tidak bisa melihat isinya",
      "Rubahnya juga punya situs, dengan sertifikat asli untuk namanya sendiri. Jadi cek juga namanya: ini bakery-win.example, bukan toko roti tadi",
    ],
    actions: ["Ganti ke https", "Kirim terenkripsi", "Buka situs si rubah"],
    alt: [
      "Kartu pos yang terbuka tergantung di kereta gantung. Rubah dengan teropong bilang lemon-cake7, yaitu passwordnya",
      "Beruangnya mengangkat kartu bergambar beruang dan tanda centang hijau, dan browser menampilkan kartu yang sama",
      "Kotak bergembok tergantung di kereta gantung. Rubahnya cuma bilang bakery.example dan titik tiga, dan terlihat sedih",
      "Kotak terkunci yang sama menuju toko bernama bakery-win.example. Rubahnya berdiri di balik meja sambil memegang kunci",
    ],
  },
  shelf: {
    captions: [
      "Jam 10:00 halamannya sampai dengan max-age=600. Jadi browser boleh memakai salinannya sampai 10:10",
      "Jam 10:05 halamannya dibuka lagi. Salinannya masih berlaku, jadi browser menampilkannya tanpa mengirim request",
      "Jam 10:07 halamannya berubah di server. Browser masih menampilkan salinan lama, karena tidak bertanya sebelum 10:10",
      "Jam 10:12 salinannya sudah kedaluwarsa. Browser bertanya lagi dan mendapat halaman baru, yang berlaku sampai 10:22",
    ],
    actions: ["Buka lagi", "Ubah halaman di server", "Tunggu sampai 10:12"],
    alt: [
      "Jam menunjukkan 10:00. Browser menampilkan halaman merah, dengan label bertuliskan 10:10",
      "Jam menunjukkan 10:05. Browser menampilkan halaman yang sama, dan kereta gantungnya tidur",
      "Jam menunjukkan 10:07. Beruangnya mengangkat halaman hijau, dan browser masih menampilkan yang merah",
      "Jam menunjukkan 10:12. Browser menampilkan halaman hijau, dan labelnya bertuliskan 10:22",
    ],
  },
  stand: {
    captions: [
      "Ana orang pertama di kotanya yang membuka halaman ini. CDN belum punya salinannya, jadi raknya kosong",
      "CDN mengambil halamannya dari server yang jauh, memberikannya ke Ana, dan menyimpan satu salinan",
      "Budi membuka halaman yang sama. CDN memberinya salinan itu, jadi tidak ada yang harus datang dari jauh",
      "Sekarang Ana membuka halaman yang berisi namanya. Header-nya tidak bilang private, jadi CDN menyimpannya dan memberikannya juga ke Budi",
      "Dengan private, CDN cuma meneruskan halamannya dan tidak menyimpan salinan. Ana dan Budi masing-masing mendapat halamannya sendiri",
    ],
    actions: [
      "Ambil dari server",
      "Buka di browser Budi",
      "Buka halaman milik Ana",
      "Jadikan private",
    ],
    alt: [
      "Browser Ana dan browser Budi berdiri di sebelah kios kecil bernama CDN yang dijaga beruang muda. Raknya kosong. Toko rotinya di gunung seberang",
      "Browser Ana menampilkan halamannya, dan salinan kecilnya ada di rak kios",
      "Browser Budi juga menampilkan halaman itu, dan kereta gantungnya diam",
      "Browser Ana menampilkan Hi Ana. Halaman yang sama ada di rak, dan browser Budi juga menampilkan Hi Ana. Dia kaget",
      "Raknya kosong. Browser Ana menampilkan Hi Ana dan browser Budi menampilkan Hi Budi",
    ],
  },
  receipt: {
    captions: [
      "Pembayaran tanpa key. Request-nya sampai, dan server mengambil uangnya",
      "Jawabannya hilang di jalan kembali. Browser tidak tahu apakah pembayarannya berhasil, karena tidak ada yang datang",
      "Browser mengirim pembayarannya lagi. Buat server itu pembayaran baru, jadi uangnya diambil untuk kedua kalinya",
      "Di hari lain, sekarang dengan key #7. Server mengambil uangnya dan mencatat key itu. Jawabannya hilang lagi",
      "Browser mengirim pembayaran dengan #7 lagi. Server mengenal key itu, jadi tidak ada uang yang diambil, dan struknya dikirim",
    ],
    actions: [
      "Kirim jawabannya kembali",
      "Kirim pembayarannya lagi",
      "Ulangi dengan key",
      "Kirim #7 lagi",
    ],
    alt: [
      "Browser bilang POST /payments. Kereta gantung berisi koin sampai di toko roti, dan di stoplesnya ada satu koin",
      "Kereta gantungnya oleng di tengah jalan dan struknya jatuh ke lembah. Browser menampilkan tanda tanya merah",
      "Browser bilang POST /payments lagi. Di stoplesnya ada dua koin, dan browser terlihat sedih",
      "Browser bilang POST /payments #7. Di dinding toko ada catatan bertuliskan #7, dan di stoplesnya ada satu koin. Struknya jatuh ke lembah",
      "Browser bilang POST /payments #7 lagi. Beruangnya menunjuk catatan itu, di stoplesnya tetap satu koin, dan browser menampilkan struknya",
    ],
  },
  permission: {
    captions: [
      "Halaman di app.example mengirim request ke api.example. Request-nya sampai di server",
      "Jawabannya kembali ke browser. Tapi server tidak menyebut situs mana yang boleh membacanya, jadi tempat namanya kosong",
      "Browser tidak memberikan jawabannya ke halaman itu. Di kodemu, ini error CORS",
      "Sekarang jawabannya punya Access-Control-Allow-Origin berisi app.example. Itu situs halaman ini, jadi browser memberikan jawabannya",
      "Sebuah program di luar browser mengirim request yang sama. Di situ tidak ada yang mengecek namanya, jadi rubahnya bisa membaca jawabannya",
    ],
    actions: [
      "Kirim jawabannya kembali",
      "Coba baca jawabannya",
      "Beri izin di server",
      "Minta tanpa browser",
    ],
    alt: [
      "Jendela browser besar dengan app.example di bilahnya, dan halaman kecil berdiri di dalamnya. Kereta gantung berisi amplop sampai di toko bernama api.example",
      "Kereta gantungnya sudah kembali di dekat browser, membawa kue di atas papan. Tempat nama di papan itu masih kosong",
      "Browser menahan kue itu di luar jendelanya dengan satu tangan. Di antaranya ada tanda silang merah, dan halaman di balik kaca terlihat sedih",
      "Di papannya tertulis app.example, sama seperti di bilah browser. Halamannya senang dan mendapat kuenya. Beruangnya memegang pensil",
      "Browsernya tidak ada. Seekor rubah berdiri di sana memegang amplop dan kuenya, dan di papannya masih tertulis app.example",
    ],
  },
}

export const words = { en, id }
