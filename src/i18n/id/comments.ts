// The comments in the given code of an exercise, by their English. They're the only words
// in there that a learner has to read, so they're translated for the whole app at once.
// Everything else in the code stays as it is. `pnpm check:lessons` lists new ones.
export const comments: Record<string, string> = {
  // Build an API
  "The check of count is here too": "Pengecekan count juga ada di sini",
  "Without this await, what breaks later isn't caught here":
    "Tanpa await ini, yang rusak belakangan tidak tertangkap di sini",
  'whoIs(request) reads the login in the headers: "ana", "budi" or undefined':
    'whoIs(request) membaca login di header: "ana", "budi", atau undefined',
  "problem(status, error, message) makes the answer for an error":
    "problem(status, error, message) membuat jawaban untuk sebuah error",
  "whoIs(request) reads the login": "whoIs(request) membaca login-nya",
  "204: it worked, and there's nothing to say":
    "204: berhasil, dan tidak ada yang perlu dibilang",
  "whoIs(request) and problem(status, error, message) are here":
    "whoIs(request) dan problem(status, error, message) ada di sini",
  // React
  "Try it: in the app, the list decides what happens on a press":
    "Coba: di aplikasinya, daftarnya yang menentukan apa yang terjadi saat ditekan",
  "The shorter the text, the more there is to look through":
    "Makin pendek teksnya, makin banyak yang harus dicari",
  "Keeps the browser busy for this many milliseconds, like a big chart would":
    "Membuat browser sibuk selama sekian milidetik, seperti grafik besar",
  "It was: const [likes, setLikes] = useState(0)":
    "Tadinya: const [likes, setLikes] = useState(0)",
  // Testing
  "race gives the first answer that comes":
    "race memberi jawaban yang datang paling dulu",
  // Algorithms
  "it was: all = [...all, ...page]": "tadinya: all = [...all, ...page]",
  "the last coin for 0, 1, 2 ... 7, with coins of 1, 3 and 4":
    "koin terakhir untuk 0, 1, 2 ... 7, dengan koin 1, 3, dan 4",
  "stops along one road, at these kilometers":
    "tempat berhenti di satu jalan, di kilometer ini",
  "stands in for the real one, and counts how often it's asked":
    "pengganti yang asli, dan menghitung berapa kali dia ditanya",
  // Logins
  "Stands in for a real password hash,":
    "Ini cuma pengganti hash password sungguhan,",
  "so you can see what goes in": "supaya kamu bisa melihat apa yang masuk",
  "Math.floor(2.9) is 2": "Math.floor(2.9) hasilnya 2",
  "The phone, then the site 19 seconds later":
    "HP-nya, lalu situsnya 19 detik kemudian",
  "The password is the only lock": "Password satu-satunya pengaman",
  "the site": "situsnya",
  "the ad": "iklannya",
  'query.get("code") is the code, or null':
    'query.get("code") berisi kodenya, atau null',
  "Stands in for SHA-256, so you can": "Ini cuma pengganti SHA-256, supaya",
  "see what goes in": "kamu bisa melihat apa yang masuk",
  '"a b".split(" ") gives ["a", "b"], and':
    '"a b".split(" ") menghasilkan ["a", "b"], dan',
  '["a", "b"].includes("a") is true': '["a", "b"].includes("a") itu true',
  '"photo.png".endsWith(".png") is true':
    '"photo.png".endsWith(".png") itu true',
  '["a", "b"].filter((x) => x !== "a") gives ["b"]':
    '["a", "b"].filter((x) => x !== "a") menghasilkan ["b"]',
  // How LLMs work
  "made-up counts of how often each city was named":
    "angka karangan: seberapa sering tiap kota disebut",
  "Where can I leave my car?": "Di mana saya bisa menaruh mobil?",
  "One place on the map for every page":
    "Satu tempat di peta untuk tiap halaman",
  "Stands in for a real model. We wrote its answers.":
    "Pengganti model sungguhan. Jawabannya kami yang tulis.",
  '["Parking", "Pets"].includes("Pets") is true':
    '["Parking", "Pets"].includes("Pets") itu true',
  "made up, for a million tokens": "harga karangan, untuk sejuta token",
  "two pages, then the whole guide. Many services charge":
    "dua halaman, lalu seluruh panduan. Banyak layanan memberi harga",
  "less for text that's the same every time, we don't here":
    "lebih murah untuk teks yang selalu sama, di sini tidak",
  'days.includes("Friday") is true': 'days.includes("Friday") itu true',
  "Stands in for a real model. We wrote its answers, and it gives them one by one.":
    "Pengganti model sungguhan. Jawabannya kami yang tulis, dan dia memberikannya satu per satu.",
  'later also a reply, or { from: "tool", result: 2 }':
    'nanti juga berisi balasan, atau { from: "tool", result: 2 }',
  "Stands in for a real model. We wrote what it does.":
    "Pengganti model sungguhan. Yang dia lakukan kami yang tulis.",
  "some: is it true for at least one word?":
    "some: apakah benar untuk paling sedikit satu kata?",
  "looks up the answer by its question": "mencari jawaban lewat pertanyaannya",
  'now.includes("Is there a pool?") is false':
    'now.includes("Is there a pool?") itu false',
  "with the whole handbook on the desk every time":
    "dengan seluruh buku panduan di meja setiap kali",
  // Web attacks
  "An allowed site can still send you on, so:":
    "Situs yang diizinkan pun masih bisa mengalihkanmu, jadi:",
  "In a real project isInside comes from":
    "Di proyek sungguhan, isInside datang dari",
  "a library that knows all of them, IPv6 too":
    "library yang mengenal semuanya, IPv6 juga",
  // Go
  "Total adds up the prices, with the discount.":
    "Total menjumlahkan harganya, dengan diskon.",
  "Practice only says what it would do.":
    "Practice cuma bilang apa yang akan dia lakukan.",
  // Go, the later levels
  "shrink makes one photo smaller. That takes a second.":
    "shrink mengecilkan satu foto. Itu butuh sedetik.",
  "beep takes a moment, and other goroutines go on meanwhile.":
    "beep butuh sebentar, dan goroutine lain jalan terus sementara itu.",
  "ask takes a while, like a real shop.":
    "ask butuh waktu, seperti toko sungguhan.",
  "Total is what cups cost. From 10 cups on, you get 5 off.":
    "Total itu harga semua gelas. Mulai 10 gelas, kamu dapat potongan 5.",
  "Split says what each person pays, rounded up. With nobody there, it gives an error.":
    "Split bilang tiap orang membayar berapa, dibulatkan ke atas. Kalau tidak ada orang, hasilnya error.",
  "look takes a moment, and other requests go on meanwhile.":
    "look butuh sebentar, dan request lain jalan terus sementara itu.",
  "its name in JSON": "namanya di JSON",
  "guards books": "menjaga books",
  "fetch asks a shop for its price. It gives up when ctx is done.":
    "fetch menanyakan harga ke sebuah toko. Dia menyerah kalau ctx sudah selesai.",
  // How LLMs work, the last level
  "is it a color, is it a thing, how red, how blue":
    "apakah ini warna, apakah ini benda, semerah apa, sebiru apa",
  "4,864 numbers, learned from made-up lists. You don't have to read this file.":
    "4.864 angka, dipelajari dari daftar karangan. File ini tidak perlu kamu baca.",
  "A table on each line: rows, columns, what one step is worth, and a letter a number.":
    "Satu tabel per baris: baris, kolom, nilai satu langkahnya, dan satu huruf untuk tiap angka.",
  "The shares of each of the two heads, and the mix they make.":
    "Bagian dari masing-masing dua head, dan campuran yang mereka hasilkan.",
  "Where every head of every block looks, for a text.":
    "Ke mana tiap head di tiap blok melihat, untuk sebuah teks.",
  "Worked out already, while reading the first 6 words":
    "Sudah dihitung, waktu membaca 6 kata pertama",
  "The old words themselves are gone":
    "Kata-kata lamanya sendiri sudah tidak ada",
  "The parts that didn't get lost.": "Bagian yang tidak hilang.",
  // Machine learning
  "both switches down, one up, the other up, both up":
    "dua sakelar mati, satu nyala, yang lain nyala, dua-duanya nyala",
  "3 rows and 2 hidden neurons, and 1 neuron after them":
    "3 baris dan 2 neuron tersembunyi, lalu 1 neuron setelahnya",
  "80 loaves made up with fixed dice: how warm and how wet the dough was, from -3 to 3,":
    "80 roti karangan dengan dadu yang tetap: sehangat dan sebasah apa adonannya, dari -3 sampai 3,",
  "where 0 is normal. A loaf rose when both were close to normal.":
    "dan 0 itu normal. Rotinya mengembang kalau dua-duanya dekat dengan normal.",
  "36 mushrooms made up with fixed dice: how wide the cap is, how high the stem, both in":
    "36 jamur karangan dengan dadu yang tetap: lebar payungnya, tinggi batangnya, dua-duanya dalam",
  "centimeters, and which one it is. 0 is a button, 1 a parasol and 2 a trumpet.":
    "sentimeter, dan jenisnya. 0 itu kancing, 1 payung, dan 2 terompet.",
  "You've written all of this in the lesson before.":
    "Semua ini sudah kamu tulis di pelajaran sebelumnya.",
  "The loss on all the loaves.": "Loss untuk semua roti.",
  "One step downhill, with the slopes of only these rows.":
    "Satu langkah turun, dengan kemiringan dari baris-baris ini saja.",
  "2,000 people who all got a loan for a bike, made up with fixed dice.":
    "2.000 orang karangan dengan dadu yang tetap, semuanya dapat pinjaman untuk sepeda.",
  "side: 0 is the hill side, 1 the river side":
    "side: 0 itu sisi bukit, 1 sisi sungai",
  "Lines 1 to 4 stop on the hill side, 5 to 8 on the river side. Some people take a bus":
    "Jalur 1 sampai 4 berhenti di sisi bukit, 5 sampai 8 di sisi sungai. Sebagian orang naik bus",
  "from across the bridge.": "dari seberang jembatan.",
  "Taking off the highest first changes no chance, and keeps np.exp small":
    "Mengurangi yang tertinggi dulu tidak mengubah peluangnya, dan np.exp tetap kecil",
  "Real digits, written by 13 people and scanned as 8 by 8 squares. Every line is the":
    "Angka sungguhan, ditulis 13 orang dan dipindai jadi 8 kali 8 kotak. Tiap baris berisi",
  "digit, and then its 64 squares from 0 (paper) to g (16, full ink).":
    "angkanya, lalu 64 kotaknya dari 0 (kertas) sampai g (16, tinta penuh).",
  "The friend's walk back:": "Jalan pulang yang ditulis temannya:",
  "50 models, and each one flips a coin for every person":
    "50 model, dan masing-masing melempar koin untuk tiap orang",
  "age, income": "umur, penghasilan",
  "You don't have to read this file. It grows the kind of tree you just wrote down.":
    "File ini tidak perlu kamu baca. Isinya menumbuhkan pohon seperti yang barusan kamu tulis.",
  "How mixed a group is (Gini): 0 when everyone did the same.":
    "Seberapa campur sebuah kelompok (Gini): 0 kalau semuanya melakukan hal yang sama.",
  "Follows the questions down for every row.":
    "Mengikuti pertanyaannya sampai ke bawah untuk tiap baris.",
  "400 listeners made up with fixed dice: hours last week, months with the app":
    "400 pendengar karangan dengan dadu yang tetap: jam minggu lalu, bulan memakai aplikasinya",
}
