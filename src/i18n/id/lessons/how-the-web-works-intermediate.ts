import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/how-the-web-works-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["how-the-web-works"]["lessons"],
  Slug
> = {
  "where-time-goes": {
    title: "Yang membuat halaman lambat",
    summary:
      "Membedakan jarak yang jauh, server yang lambat, dan file yang besar",
    blocks: [
      {
        title: "Yang ditunggu: perjalanan, server, dan unduhan",
        body: "Memuat satu file makan waktu di tiga tempat. Pertama perjalanannya: request pergi ke server dan jawabannya kembali. Antara Jakarta dan Frankfurt, itu sekitar 200 milidetik (ms), secepat apa pun server-nya. Lalu server butuh waktu untuk membuat jawabannya. Setelah itu semua byte-nya harus diunduh.\n\nKunjungan pertama butuh sekitar tiga perjalanan: satu untuk menyambung, satu untuk menyepakati kunci https, dan satu untuk request-nya sendiri.\n\nDeveloper tools di browser-mu menggambarnya di bagian Network. Di bawah ini, setiap baris adalah satu file, dan waktunya berjalan dari kiri ke kanan. Tanda `.` berarti menunggu dan `=` berarti mengunduh. Dua file di bawah mulai belakangan, karena browser harus membaca halamannya dulu.",
        code: "/          ....====\nstyle.css          ..=\ncake.jpg           ..========\n\n.  menunggu byte pertama\n=  mengunduh",
      },
      {
        title: "Yang dihemat server yang lebih cepat",
        question:
          "Server sebuah toko ada di Frankfurt, dan pelanggannya di Jakarta. Setiap jawaban butuh 210 ms: 200 ms untuk perjalanan dan 10 ms untuk server. Pemiliknya membeli server yang dua kali lebih cepat. Berapa waktu yang dihemat pelanggan di setiap jawaban?",
        options: ["Sekitar 5 ms", "Sekitar 100 ms", "Sekitar 105 ms"],
        why: "Server yang dua kali lebih cepat butuh 5 ms, bukan 10, jadi satu jawaban butuh 205 ms. Perjalanannya tetap 200 ms, karena jaraknya sama. Jadi ukur dulu bagian mana yang paling lama, baru membayar sesuatu",
      },
      {
        title: "Cari bagian yang lambat",
        question:
          "Ada enam hal yang lambat. Apa yang paling makan waktu di masing-masing?",
        groups: ["Perjalanan", "Server", "Unduhan"],
        items: [
          {
            text: "Ikon 1 KB butuh 220 ms di Sydney dan 15 ms di Frankfurt, setiap kali",
            why: "Ikonnya kecil sekali, dan cepat untuk orang yang dekat. Yang membuat beda cuma jaraknya",
          },
          {
            text: "Foto 12 MB langsung muncul di wifi, tapi lambat di HP yang sinyalnya lemah",
            why: "Di keduanya, fotonya mulai muncul sama cepat. Setelah itu 12 MB harus masuk, dan sinyal yang lemah itu lambat",
          },
          {
            text: "Laporan tahunan kosong selama empat detik, bahkan di laptop di gedung yang sama",
            why: "Jaraknya dekat sekali, dan belum ada yang masuk. Selama empat detik, laporannya masih dihitung",
          },
          {
            text: "Halaman pertama sebuah situs baru lambat. Halaman kedua, yang file barunya sama banyak, tidak",
            why: "Cuma kunjungan pertama yang harus menyambung dan menyepakati kunci. Setelah itu sambungannya tetap terbuka",
          },
          {
            text: "Pencarian makin lambat setiap bulan, sejak produknya makin banyak",
            why: "Request dan jawabannya sependek dulu. Tapi menelusuri semua produk itu butuh makin banyak kerja",
          },
          {
            text: "Di kereta, separuh video jalan, lalu berhenti untuk memuat lagi",
            why: "Videonya sudah mulai, jadi request-nya sudah dijawab. Tapi sisanya masuk kurang cepat",
          },
        ],
        hint: "Apa yang paling membantu di sini: lebih dekat, kerjanya lebih sedikit, atau byte-nya lebih sedikit?",
      },
      {
        title: "Kapan browser bisa meminta font-nya",
        question:
          "Sebuah halaman memuat style.css, dan cuma di style.css tertulis font mana yang harus dimuat. Semua file-nya kecil, satu perjalanan butuh 200 ms, dan sambungannya sudah terbuka. Berapa lama setelah kamu klik, browser paling cepat bisa meminta font itu?",
        options: [
          "Langsung, bersama halamannya",
          "Setelah sekitar 200 ms",
          "Setelah sekitar 400 ms",
        ],
        why: "Browser baru bisa meminta sebuah file kalau tahu file itu ada. Halamannya butuh 200 ms, lalu browser membaca kalau style.css dibutuhkan. Itu butuh 200 ms lagi, dan baru setelah itu font-nya ketahuan. Kalau halamannya sendiri juga menyebut font itu, browser bisa meminta kedua file setelah 200 ms",
      },
      {
        title: "Buat foto besar lebih cepat muncul",
        question:
          "Sebuah foto di toko lebarnya 4.000 piksel dan ukurannya 6 MB. Di HP, foto itu ditampilkan cuma selebar 400 piksel. Seseorang membuka toko itu di HP untuk pertama kalinya. Apa yang membuat foto ini paling cepat muncul?",
        options: [
          "Server yang lebih dekat ke HP itu",
          "Versi foto yang lebih kecil untuk HP",
          "Header yang mengizinkan browser menyimpan fotonya setahun",
        ],
        why: "Mengunduh 6 MB jauh lebih lama daripada satu perjalanan, jadi masalahnya ada di ukurannya. Foto selebar 400 piksel, atau yang untuk layar lebih tajam, cuma sebagian kecil dari itu. Menyimpan fotonya membantu di kunjungan berikutnya, tapi ini yang pertama. Format gambar yang lebih baru juga membuat foto lebih kecil, dan file teks bisa dikompresi",
      },
    ],
  },
  "dont-ask-twice": {
    title: "Biarkan browser menyimpan salinan",
    summary:
      "Memakai Cache-Control untuk menentukan berapa lama sebuah response boleh dipakai lagi",
    blocks: [
      {
        title: "max-age menentukan berapa lama salinan boleh dipakai",
        body: "Browser bisa menyimpan salinan sebuah response dan memakainya lagi. Ini namanya caching. Browser jadi tidak perlu mengirim request, dan halamannya langsung muncul.\n\nServer yang menentukan berapa lama itu boleh, dengan header `Cache-Control`. `max-age=600` artinya salinan itu boleh dipakai selama 600 detik, yaitu 10 menit. Selama itu browser tidak bertanya apa-apa ke server.\n\nArtinya, kamu juga tidak bisa menariknya kembali. Kalau halamannya kamu ubah, orang yang punya salinan tetap melihat yang lama sampai waktunya habis. Untuk hal yang tidak boleh disimpan siapa pun, tulis `no-store`.\n\nDi gambar ini, label di halaman menunjukkan sampai jam berapa salinannya boleh dipakai.",
      },
      {
        title: "Simpan logo selama setahun",
        prompt:
          "Logonya ada di setiap halaman toko, dan file-nya tidak pernah berubah. Tambahkan header yang mengizinkan browser memakai salinannya selama setahun. Setahun itu 31536000 detik",
        hints: [
          "Response-nya harus menyebut berapa lama browser boleh memakai salinannya",
          "Bacaan tadi melakukan ini untuk 600 detik. Header punya nama, titik dua, dan nilai",
          "Tulis Cache-Control, titik dua, lalu max-age= dengan jumlah detik dalam setahun",
        ],
      },
      {
        title: "Logo baru di alamat yang sama",
        question:
          "Sebulan kemudian, tokonya ternyata ganti logo. File baru menggantikan yang lama di /logo.png, yang boleh disimpan setahun. Ana mengunjungi toko itu minggu lalu. Logo mana yang dilihat Ana hari ini?",
        options: [
          "Yang baru, karena server memberi tahu browser Ana",
          "Yang lama, karena browser Ana tidak memintanya lagi",
          "Tidak ada logo, karena file lamanya sudah hilang",
        ],
        why: "Browser Ana punya salinan yang masih berlaku hampir setahun lagi, jadi tidak ada request untuk /logo.png. Server tidak bisa menjangkau salinan itu. Karena itu, file yang boleh disimpan lama sebaiknya diberi alamat baru kalau berubah, misalnya /logo-2.png. Halamannya lalu meminta alamat itu, dan belum ada browser yang punya salinannya",
      },
      {
        title: "Simpan harga selama lima menit",
        prompt:
          "Tadinya browser boleh menyimpan halaman ini sehari. Jadi waktu sebuah harga turun dari 20 ke 15 jam 12 siang, sebagian orang masih melihat 20 berjam-jam kemudian. Tulis header yang baru: salinan halamannya boleh dipakai selama lima menit, tidak lebih. Selama lima menit itu tidak perlu ada request",
        hints: [
          "Header-nya sama seperti untuk logo, tapi waktunya jauh lebih pendek",
          "max-age dihitung dalam detik. Lima menit itu berapa detik?",
          "Tulis Cache-Control, titik dua, lalu max-age= dengan 5 kali 60 detik",
        ],
      },
      {
        title: "Pilih berapa lama salinan boleh dipakai",
        question:
          "Berapa lama browser boleh memakai salinan dari masing-masing ini?",
        groups: ["Setahun", "Semenit", "Jangan disimpan"],
        items: [
          {
            text: "/app.3f9a1c.js, file yang namanya diganti setiap kali kodenya berubah",
            why: "File di alamat ini tidak pernah berubah, karena kode baru dapat alamat baru. Jadi salinannya tidak pernah salah",
          },
          {
            text: "Halaman depan situs berita",
            why: "Halamannya berubah sepanjang hari, tapi tidak masalah kalau orang melihat judul berita yang sedikit terlambat",
          },
          {
            text: "Halaman berisi kode yang bisa kamu pakai sekali untuk login",
            why: "Kodenya cuma dibutuhkan sekali. Dan di komputer bersama, orang berikutnya bisa menemukan salinannya",
          },
          {
            text: "/logo.png, yang kadang diganti desainer",
            why: "Jarang berubah, tapi logo baru memakai alamat yang sama. Jadi salinan lama harus cepat kedaluwarsa",
          },
          {
            text: "/fonts/kelas-v4.woff2, dengan v4 sebagai versi font-nya",
            why: "Versinya ada di nama file, jadi versi berikutnya punya alamat lain. File di alamat ini tetap sama",
          },
          {
            text: "Sisa kue saat obral, yang dilihat semua orang",
            why: "Angkanya cepat berubah, tapi ribuan orang sedang melihatnya. Angka yang sedikit terlambat lebih baik daripada server yang kewalahan",
          },
        ],
        hint: "Apakah alamatnya berubah kalau isinya berubah? Kalau tidak, apa yang salah kalau orang melihat salinan lama?",
      },
    ],
  },
  "has-it-changed": {
    title: "Mengecek apakah salinan masih benar",
    summary:
      "Memakai ETag, supaya halaman cuma diunduh lagi kalau sudah berubah",
    blocks: [
      {
        title: "ETag adalah nama sebuah versi",
        body: 'Ada halaman yang jarang berubah, tapi harus selalu benar. Untuk halaman seperti itu, server memberi nama ke setiap versi, di header `ETag`. `Cache-Control: no-cache` mengizinkan browser menyimpan salinan, tapi browser harus bertanya ke server setiap kali sebelum memakainya.\n\nBrowser bertanya dengan `If-None-Match` dan nama versinya, di sini `"v7"`. Kalau itu masih versi terbaru, server menjawab `304 Not Modified` tanpa isi. Browser lalu menampilkan salinannya sendiri. Kalau halamannya sudah berubah, server mengirim seluruh halaman baru dengan `ETag` baru.\n\nJadi kamu masih menunggu perjalanannya, tapi tidak menunggu unduhannya. Kode ini menunjukkan response pertama, lalu kunjungan berikutnya.',
        code: 'HTTP/1.1 200 OK\nETag: "v7"\nCache-Control: no-cache\n\nkunjungan berikutnya:\n\nGET /menu HTTP/1.1\nIf-None-Match: "v7"\n\nHTTP/1.1 304 Not Modified\nETag: "v7"\nCache-Control: no-cache',
      },
      {
        title: "Buat browser selalu bertanya dulu",
        prompt:
          "Menunya 40 KB dan berubah beberapa kali seminggu. Tidak boleh ada yang melihat menu lama, semenit pun tidak. Tambahkan header yang kurang, supaya browser menyimpan halamannya tapi selalu bertanya ke server sebelum menampilkannya",
        hints: [
          "Kalau sebuah response tidak menyebut berapa lama boleh dipakai, browser boleh menebak. Jadi response ini harus menyebutnya",
          "Bandingkan dengan response pertama di bacaan tadi. Header mana yang tidak ada di sini?",
          "Tulis Cache-Control, titik dua, lalu nilai yang artinya tanya dulu sebelum dipakai",
        ],
      },
      {
        title: "Yang dikirim setelah kunjungan pertama",
        question:
          "Budi membuka menu ini sepuluh kali hari ini. Halamannya punya ETag dan no-cache, dan tidak berubah sepanjang hari. Apa yang dikirim setelah kunjungan pertamanya?",
        options: [
          "Tidak ada, karena Budi punya salinannya",
          "Seluruh halamannya, sembilan kali, karena no-cache artinya tidak disimpan",
          "Sembilan pertanyaan pendek, dan sembilan jawaban pendek tanpa halamannya",
        ],
        why: "Nama `no-cache` memang membingungkan. Browser tetap menyimpan salinan, tapi selalu bertanya sebelum memakainya. Jadi ada sembilan request, dan server menjawab semuanya dengan 304 tanpa isi. Budi tetap menunggu perjalanannya setiap kali, tapi 40 KB itu tidak diunduh lagi",
      },
      {
        title: "Tanya apakah salinanmu masih benar",
        prompt:
          'Sekarang kamu menulis yang dikirim browser. Browser ini punya salinan menu, dan `ETag` salinan itu `"8f2c"`. Tambahkan header yang membuat server cuma mengirim halamannya kalau versi itu bukan yang terbaru lagi',
        hints: [
          "Server cuma bisa membandingkan versi kalau request-nya menyebut versi mana yang kamu punya",
          "Di bacaan tadi, request di kunjungan berikutnya punya header untuk ini. Nilainya nama versinya, persis seperti waktu diterima",
          "Tulis If-None-Match, titik dua, lalu nama versimu lengkap dengan tanda kutipnya",
        ],
      },
      {
        title: "Jangan tinggalkan salinan di komputer bersama",
        prompt:
          "Seseorang melihat hasil tes dari rumah sakit di komputer perpustakaan. Response-nya punya `Cache-Control: no-cache`, jadi salinan halamannya tertinggal di komputer itu. Tulis header `Cache-Control` yang baru, supaya tidak ada salinan yang disimpan",
        hints: [
          "Apa yang dilakukan browser dengan salinannya kalau header-nya berisi no-cache?",
          "no-cache cuma membuat browser bertanya sebelum memakai salinannya. Pelajaran tentang max-age juga menyebut nilai untuk hal yang tidak boleh disimpan siapa pun",
          "Tulis Cache-Control, titik dua, lalu nilai yang diawali no- dan artinya tidak boleh ada yang disimpan",
        ],
      },
    ],
  },
  "close-to-you": {
    title: "Menyimpan salinan di dekat pengunjung",
    summary:
      "Membiarkan CDN membagikan halaman umum, tapi tidak halaman pribadi",
    blocks: [
      {
        title: "CDN membagikan satu salinan ke banyak pengunjung",
        body: "CDN (content delivery network) adalah kumpulan server di banyak kota. Letaknya di antara pengunjung dan server-mu sendiri, dan bisa menyimpan salinan. Pengunjung pertama di Jakarta menunggu jawaban dari Frankfurt. CDN menyimpannya, dan pengunjung berikutnya mendapat salinan itu dari dekat.\n\n`max-age` berlaku untuk browser dan CDN. `s-maxage` cuma berlaku untuk CDN. Jadi dengan header pertama di kode ini, CDN memakai salinannya selama 600 detik, dan browser bertanya ke CDN setiap kali.\n\nCDN memberi salinan yang sama ke semua orang. Jadi halaman yang dibuat untuk satu orang butuh `private`. Dengan itu, cuma browser orang itu yang boleh menyimpannya. Di gambar ini, kios kecilnya adalah CDN.",
        code: "CDN menyimpan, browser bertanya:\nCache-Control: s-maxage=600, max-age=0\n\ncuma browser pengunjung ini:\nCache-Control: private, max-age=60",
      },
      {
        title: "Biarkan CDN menjawab selama sepuluh menit",
        prompt:
          "Menunya sama untuk semua orang, dan boleh terlambat sepuluh menit. Tulis header-nya, supaya CDN di Jakarta memakai salinannya selama sepuluh menit, dan browser bertanya ke CDN setiap kali. Dengan begitu Frankfurt paling banyak mendapat satu request per sepuluh menit",
        hints: [
          "Browser dan CDN sama-sama bisa menyimpan salinan, dan di sini waktunya harus berbeda",
          "Beri satu waktu yang cuma berlaku untuk CDN, dan satu waktu untuk browser yang langsung habis. Kalau yang untuk browser tidak ditulis, browser boleh menebak",
          "Di Cache-Control, isi s-maxage dengan jumlah detik dalam sepuluh menit. Setelah koma, max-age diisi 0",
        ],
      },
      {
        title: "Jangan simpan halaman pribadi di CDN",
        prompt:
          "Halaman ini diawali nama pengunjungnya. Tulis header-nya, supaya browser Ana sendiri boleh memakai salinannya selama lima menit, dan CDN tidak menyimpan halamannya sama sekali",
        hints: [
          "CDN tidak tahu salinannya diberikan ke siapa. Jadi bolehkah halaman yang berisi nama disimpan di situ?",
          "Header-nya butuh dua nilai yang dipisahkan koma: satu menyebut siapa yang boleh menyimpan, satu lagi berapa lama",
          "Di Cache-Control, tulis private, koma, lalu max-age dengan jumlah detik dalam lima menit",
        ],
      },
      {
        title: "Satu alamat dengan dua bahasa",
        question:
          "Sebuah halaman muncul dalam bahasa Indonesia atau Inggris, tergantung header Accept-Language, dan keduanya punya alamat yang sama. Sekarang situsnya memakai CDN, dan Ana kadang mendapat halaman bahasa Inggris, padahal browser-nya meminta bahasa Indonesia. Kenapa?",
        options: [
          "CDN-nya ada di negara lain, dan menjawab dengan bahasa negara itu",
          "CDN memberi Ana salinan yang disimpan untuk orang lain",
          "Browser Ana tidak mengirim header itu kalau ada CDN",
        ],
        why: "CDN melihat alamatnya, dan untuk alamat itu cuma ada satu salinan, dalam bahasa orang yang datang pertama. Response-nya harus menyebut kalau isinya juga tergantung sebuah header, dengan `Vary: Accept-Language`. Di sebagian CDN, itu juga harus dinyalakan dulu. Alamat terpisah untuk setiap bahasa selalu berhasil",
      },
      {
        title: "Pilih siapa yang boleh menyimpan salinan",
        question: "Salinan dari masing-masing ini boleh disimpan di mana?",
        groups: ["Di CDN", "Browser orang itu", "Jangan sama sekali"],
        items: [
          {
            text: "Foto kue lemon",
            why: "Fotonya sama untuk setiap pengunjung, jadi satu salinan bisa dibagikan",
          },
          {
            text: "Sepuluh pesanan terakhirmu, yang hampir tidak pernah berubah",
            why: "Pesanan itu milikmu, jadi salinan yang dibagikan bisa sampai ke orang lain. Jarang berubahnya tidak berpengaruh",
          },
          {
            text: "Halaman yang menampilkan password barumu satu kali",
            why: "Setiap salinan adalah satu tempat lagi di mana orang bisa menemukan password-mu, dan halamannya tidak kamu butuhkan lagi",
          },
          {
            text: "Daftar harga, yang berubah dua kali sehari",
            why: "Harganya sama untuk semua orang, jadi salinan selama beberapa menit tidak masalah. Untuk halaman, ini sering harus dinyalakan dulu",
          },
          {
            text: "Kode tokonya, di file bernama app.7c1e.js",
            why: "Kodenya sama untuk setiap pengunjung, dan file di alamat ini tidak pernah berubah",
          },
          {
            text: "Bagian atas halaman yang berisi nama dan fotomu",
            why: "Memang cuma nama dan fotomu, tapi dengan salinan yang dibagikan, pengunjung berikutnya akan melihatnya",
          },
        ],
        hint: "Apakah isinya sama untuk setiap pengunjung? Kalau tidak, apakah jadi masalah kalau salinannya tertinggal di laptopmu sendiri?",
      },
      {
        title: "Perbaiki harga yang salah di CDN",
        question:
          "Jam 9.00, sebuah kue tampil dengan harga 2, padahal harusnya 20. Halamannya memakai s-maxage=86400 dan max-age=0, jadi CDN boleh memakai salinannya sehari, dan browser selalu bertanya ke CDN. Jam 9.10 kamu memperbaiki harganya di server-mu. Apa lagi yang harus kamu lakukan?",
        options: [
          "Menyuruh CDN membuang salinannya",
          "Menunggu sehari, karena salinan yang sudah dibagikan tidak bisa dijangkau siapa pun",
          "Menjawab dengan 404 selama semenit, supaya semua orang bertanya lagi",
        ],
        why: "CDN masih punya halaman dengan harga 2, dan boleh memakainya sehari. Tapi CDN bekerja untukmu, jadi kamu bisa menyuruhnya membuang salinan itu. Namanya purge. Untuk salinan di browser orang, itu tidak bisa. Jadi `s-maxage` yang panjang risikonya lebih kecil daripada `max-age` yang panjang",
      },
    ],
  },
  fetch: {
    title: "Memuat data dengan fetch",
    summary:
      "Meminta data ke server dari kodemu, dan tahu kalau ada yang salah",
    blocks: [
      {
        title: "fetch memberi statusnya dulu, lalu isinya",
        body: 'Dengan `fetch`, kodemu sendiri yang mengirim request. Server sering menjawab request seperti itu dengan data dalam bentuk JSON. Server yang memberi data ke kode disebut API.\n\n`fetch("/menu")` mengembalikan promise, jadi kamu menunggunya dengan `await`. Yang kamu dapat adalah response, dengan status dan header-nya. Isinya mungkin masih di jalan. `response.json()` menunggu isi itu dan mengubah JSON-nya jadi nilai. Hasilnya juga promise, jadi butuh `await` juga.\n\n`fetch` cuma gagal kalau tidak ada response yang bisa diberikan. 404 atau 500 juga response, jadi kodemu lanjut saja. Karena itu kamu mengecek `response.ok`. Nilainya `true` cuma untuk status 200 sampai 299.',
      },
      {
        title: "Muat daftar kue",
        prompt:
          "Server menjawab request ke `/cakes` dengan sebuah daftar dalam JSON. Muat daftar itu, dan simpan di const `cakes`. Kode di bawahnya mencetak setiap kue",
        cases: ["kuenya tinggal satu"],
        hints: [
          "Ada dua hal yang harus kamu tunggu: response-nya dulu, lalu isinya",
          "Kode di bacaan tadi melakukan dua-duanya, dengan await untuk masing-masing",
          "Await fetch ke alamat itu, dan simpan hasilnya di response. Lalu await response.json(), dan simpan di cakes",
        ],
      },
      {
        title: "Lupa menunggu isinya",
        question:
          "Server menjawab dengan daftar berisi 3 kue. Tidak ada await sebelum response.json(). Apa yang dicetak kode ini?",
        options: ["3", "0", "undefined"],
        why: "`response.json()` mengembalikan promise, karena isinya mungkin masih di jalan. Tanpa `await`, isi `cakes` adalah promise itu, bukan daftarnya. Promise tidak punya field `length`, jadi hasilnya `undefined`. Dengan `await response.json()`, yang tercetak 3",
      },
      {
        title: "Cek apakah response-nya ok",
        prompt:
          "Kalau ada yang salah, server ini menjawab dengan halaman HTML, bukan JSON. Lalu `load` berhenti dengan error yang membingungkan soal `<`. Tulis pengecekan yang kurang: kalau response-nya tidak ok, lempar error dengan teks `Got` dan statusnya, misalnya `Got 500`",
        cases: ["server-nya jalan", "halamannya tidak ada"],
        hints: [
          "fetch tidak gagal, karena server-nya memang menjawab. Jadi kodemu yang harus melihat response seperti apa yang datang",
          "Response punya field yang isinya true cuma kalau request-nya berhasil. Kalau tidak, hentikan function-nya dengan error",
          "Kalau response.ok itu false, throw Error baru. Teksnya Got, spasi, lalu response.status",
        ],
      },
      {
        title: "Memanggil fetch tanpa koneksi",
        question:
          "Halamanmu memanggil fetch di HP yang sedang mode pesawat. Apa yang terjadi?",
        options: [
          "Kamu mendapat response yang ok-nya berisi false",
          "Promise-nya gagal, seperti kalau ada yang melempar error",
          "fetch menunggu sampai mode pesawat dimatikan",
        ],
        why: "Tanpa koneksi tidak ada server yang menjawab, jadi tidak ada response dan tidak ada `ok` yang bisa dilihat. Promise-nya gagal, dan itu kamu tangani dengan `catch`. Server yang tidak bereaksi itu masalah lain, karena `fetch` tidak punya batas waktu sendiri. Beri `{ signal: AbortSignal.timeout(5000) }` sebagai nilai kedua, dan fetch berhenti setelah 5 detik",
      },
      {
        title: "Tampilkan pesan untuk setiap hasil",
        prompt:
          "Tulis isi `screen`. Function ini memuat daftar kue dari `url` dan mengembalikan teks untuk halamannya. Kalau semuanya lancar, itu jumlah kuenya, misalnya `3 cakes`. Untuk 404, teksnya `No such page`. Untuk masalah lain, teksnya `Try again later`, juga kalau tidak ada server yang menjawab",
        cases: ["ada dua kue"],
        hints: [
          "Ada dua jenis hal yang bisa salah: response dengan status yang buruk, dan tidak ada response sama sekali",
          "Tanpa response, fetch gagal, jadi taruh semuanya di dalam try. Di dalamnya, cek statusnya sebelum membaca isinya",
          "Di dalam try, tangani dulu 404, lalu response lain yang tidak ok, lalu daftarnya. Di dalam catch, return teks untuk masalah lain",
        ],
      },
    ],
  },
  "sending-data": {
    title: "Mengirim data dengan fetch",
    summary: "Mengirim JSON ke server, dan membaca jawabannya",
    blocks: [
      {
        title: "POST butuh method, header, dan body",
        body: "Untuk mengirim data, kamu memberi `fetch` nilai kedua: object berisi pengaturan. Di kode di bawah ada tiga field.\n\n`method` menyebut jenis request-nya, di sini `POST`. `headers` berisi header yang kamu tambahkan. Server harus tahu jenis isi yang datang, jadi `Content-Type` kamu isi `application/json`. `body` adalah datanya sendiri. Request cuma bisa membawa teks atau byte, bukan object. Karena itu `JSON.stringify` mengubah object-nya jadi teks dulu.\n\nServer sering menjawab dengan status `201`, artinya ada sesuatu yang dibuat. Isinya biasanya menunjukkan apa yang dibuat. Di sini itu pesanan barunya, dengan `id` yang diberikan server.",
      },
      {
        title: "Kirim ulasan sebagai JSON",
        prompt:
          "Kirim object `review` sebagai JSON ke `/reviews`, dengan `POST`. Simpan yang kembali di const `response`. Kode di bawahnya membaca dan mencetaknya",
        cases: ["ulasannya untuk kue lain dengan bintang lain"],
        hints: [
          "Server perlu tahu tiga hal: jenis request-nya, jenis isi yang kamu kirim, dan isinya sendiri",
          "Itu tiga field di object di bacaan tadi. Mana yang berubah di sini?",
          "Await fetch ke /reviews dengan sebuah object: method POST, header Content-Type untuk JSON, dan body berisi review yang sudah jadi teks",
        ],
      },
      {
        title: "Lupa JSON.stringify",
        question:
          'Rekan setimmu mengirim pesanan dengan body: order, dan lupa JSON.stringify. Isi order adalah { cake: "Lemon" }. Apa yang diterima server?',
        options: [
          '{"cake":"Lemon"}',
          "[object Object]",
          "Tidak ada, karena fetch menolak mengirimnya",
        ],
        why: "Body harus berupa teks atau byte, jadi `fetch` mengubah object-nya jadi teks dengan cara standar JavaScript. Untuk object biasa, hasilnya selalu `[object Object]`, dan kuenya hilang. Di kodemu sendiri tidak ada error. Kamu baru sadar karena server tidak bisa membacanya sebagai JSON, dan menjawab 400 misalnya",
      },
      {
        title: "Menangani 400 dari server",
        question:
          'Seorang pelanggan memesan -1 kue. Server menjawab dengan 400 dan { "error": "count has to be 1 or more" }. Apa yang sebaiknya dilakukan halamanmu?',
        options: [
          "Mengirim pesanan yang sama lagi setelah satu detik, karena server-nya mungkin sibuk",
          "Bilang ada yang salah, lalu menampilkan formulir kosong",
          "Menunjukkan apa yang salah di pesanannya, dan membiarkan formulirnya tetap terisi",
        ],
        why: "400 artinya ada yang salah dengan request-nya, jadi pesanan yang sama akan ditolak lagi. Jawabannya menyebut apa yang harus diubah, dan cuma pelanggan yang bisa mengubahnya. Tampilkan itu, dan jangan hapus yang sudah diisi. Mencoba lagi nanti cocok untuk kode lain, seperti 503 (terlalu sibuk) atau 429 (terlalu banyak request)",
      },
      {
        title: "Hapus sebuah ulasan",
        prompt:
          "Tulis isi `remove`. Function ini mengirim request `DELETE` untuk ulasan dengan `id` ini, ke alamat seperti `/reviews/12`. Hasilnya `true` kalau berhasil, dan `false` kalau tidak. Kalau berhasil, server menjawab 204, artinya sudah selesai dan tidak ada isinya",
        cases: ["satu ulasan ada, dan yang lain tidak pernah ada"],
        hints: [
          "Request ini dikirim dengan cara yang sama seperti POST, cuma method-nya lain. Tidak ada data yang ikut dikirim",
          "Id-nya bagian dari alamat, jadi pakai template string. Dan 204 tidak punya isi, jadi tidak ada yang bisa dibaca json()",
          "Await fetch ke alamat itu dengan method DELETE. Lalu return field dari response yang menyebut apakah request-nya berhasil",
        ],
      },
    ],
  },
  "safe-to-repeat": {
    title: "Request yang aman diulang",
    summary: "Mengirim ulang pembayaran tanpa membayar dua kali",
    blocks: [
      {
        title: "Key membuat pembayaran aman diulang",
        body: "Kamu menekan Bayar, lalu koneksinya putus. Mungkin request-nya tidak pernah sampai. Atau sudah sampai dan kamu sudah membayar, dan cuma jawabannya yang hilang. Browser-mu tidak bisa tahu yang mana.\n\nMengirim ulang itu aman kalau hasil dua kali sama dengan hasil sekali. Ini disebut idempotent. `GET`, `DELETE`, dan `PUT` (mengganti yang ada di alamat ini) memang dimaksudkan begitu. `POST` tidak, jadi uangnya bisa terambil dua kali.\n\nSolusinya sebuah key: kode unik yang dibuat kodemu untuk setiap pembayaran. Key itu ikut dikirim di header `Idempotency-Key`. Kalau server melihat key yang sama lagi, uangnya tidak diambil dan jawaban yang pertama dikirim lagi. Di gambar ini, key-nya #7.",
      },
      {
        title: "Request mana yang boleh terkirim dua kali",
        question:
          "Setiap request ini tidak sengaja terkirim dua kali. Hasilnya bagaimana?",
        groups: ["Sama saja", "Kelebihan satu"],
        items: [
          {
            text: "Ubah alamatku jadi Jalan Melati 5",
            why: "Request kedua mengisi alamat yang sama lagi, jadi akhirnya tetap Jalan Melati 5",
          },
          {
            text: "Kirim komentar ini",
            why: "Server melihat dua komentar yang terpisah, jadi teks yang sama muncul dua kali",
          },
          {
            text: "Hapus foto 7",
            why: "Request kedua mungkin dijawab 404, karena fotonya sudah tidak ada. Tapi hasilnya di situs tidak berubah lagi",
          },
          {
            text: "Tambah satu suka di foto ini",
            why: "Request ini menambah satu suka, dan tidak menyebut jumlahnya harus jadi berapa. Dua request menambah dua suka",
          },
          {
            text: "Tandai pesan 12 sudah dibaca",
            why: "Setelah request pertama, pesannya sudah ditandai. Yang kedua tidak mengubah apa-apa",
          },
          {
            text: "Kirimi aku kode lewat SMS",
            why: "Di situsnya tidak ada yang berubah, tapi kamu mendapat SMS kedua di HP-mu",
          },
        ],
        hint: "Apakah request kedua masih mengubah sesuatu, atau semuanya sudah beres setelah yang pertama?",
      },
      {
        title: "Ingat pembayaran yang sudah dilakukan",
        prompt:
          "Tulis isi `pay`, seperti yang jalan di server. Untuk `key` yang baru, kurangi `balance` dengan `amount`, simpan saldo barunya dengan `done.set(key, balance)`, lalu kembalikan. Untuk key yang sudah pernah datang, jangan ambil apa-apa, dan kembalikan yang dulu kamu simpan. `done.has(key)` memberi tahu apakah sebuah key sudah ada, dan `done.get(key)` memberi yang disimpan",
        cases: ["key pertama datang lagi setelah pembayaran lain"],
        hints: [
          "Sebelum mengambil uangnya, kamu harus tahu apakah key ini sudah pernah datang",
          "Untuk key yang sudah dikenal, function-nya harus langsung berhenti. Kembalikan saldo yang disimpan untuk key itu, karena saldo hari ini mungkin sudah lebih kecil",
          "Mulai dengan if yang memakai done.has(key), dan return done.get(key). Di bawahnya, kurangi saldonya, simpan dengan key itu, lalu return",
        ],
      },
      {
        title: "Kirim ulang pembayaran setelah gagal",
        prompt:
          "`send(amount, key)` mengirim pembayaran ke server. Di soal ini server mengambil uangnya, tapi jawaban pertamanya hilang, jadi `send` gagal. Tulis isi `pay`: kalau `send` gagal, kirim pembayaran yang sama sekali lagi, lalu kembalikan response-nya. Pelanggannya cuma boleh membayar satu kali. `crypto.randomUUID()` memberi key baru yang tidak dimiliki siapa pun",
        cases: [
          "pelanggannya membayar dua barang",
          "dua pelanggan membayar di saat yang sama",
        ],
        hints: [
          "Buat server, key baru berarti pembayaran baru. Jadi kamu butuh berapa key untuk satu pembayaran?",
          "Buat key-nya sebelum mengirim apa pun, dan pakai di kedua pengiriman. Dan pakai return await di dalam try, karena tanpa itu catch tidak tahu kalau send gagal",
          "Simpan key-nya di const. Di dalam try, return await send dengan jumlah dan key itu. Di dalam catch, lakukan hal yang sama dengan key yang sama",
        ],
      },
      {
        title: "Jelaskan kenapa mematikan tombol tidak cukup",
        question:
          "Rekan setimmu bilang: tombol Bayar aku matikan setelah ditekan sekali, jadi tidak ada yang bisa membayar dua kali. Jelaskan pembayaran ganda mana yang masih bisa terjadi, apa yang harus dilakukan server untuk mencegahnya, dan apa yang harus dikirim halamannya untuk itu.",
        sample:
          "Mematikan tombol menghentikan orang yang menekan dua kali, tapi tidak membantu kalau koneksinya jelek. Misalnya server sudah mengambil uangnya, dan cuma jawabannya yang hilang. Pelanggan melihat error, memuat ulang halamannya, lalu membayar lagi. Halamannya tidak bisa tahu kalau pembayaran pertama berhasil, tapi server bisa. Jadi setiap pesanan mendapat satu key, dan setiap percobaan mengirim key yang sama. Key itu harus tetap sama setelah halamannya dimuat ulang, jadi kita simpan bersama pesanannya, dan tidak membuat yang baru setiap kali. Server mengingat key yang pernah datang. Kalau sebuah key datang lagi, tidak ada uang yang diambil, dan jawabannya sama seperti yang pertama.",
      },
    ],
  },
  "other-sites": {
    title: "CORS: membaca data dari situs lain",
    summary: "Cari tahu arti error CORS, dan di mana memperbaikinya",
    blocks: [
      {
        title:
          "Server lain yang menentukan siapa yang boleh membaca jawabannya",
        body: "Sebuah halaman bisa mengirim request ke situs lain, tapi browser tidak mengizinkannya membaca jawabannya. Kalau boleh, setiap situs yang kamu buka bisa membaca email-mu, dengan login-mu. Server yang lain itu bisa memberi izin. Namanya CORS.\n\nDi kode ini, halaman di `app.example` meminta pesanan ke `api.example`. Browser menambahkan header `Origin`, yang menyebut halamannya berasal dari mana. Di jawabannya, server menyebut situs yang boleh membacanya, dengan `Access-Control-Allow-Origin`. Kalau situsmu tidak ada di situ, kamu mendapat error CORS, padahal request-nya sudah sampai.\n\nCuma browser yang mengecek ini, jadi CORS melindungi pengunjung, bukan server. Di gambar ini, jendela besarnya adalah browser, dan nama di papannya adalah izinnya.",
      },
      {
        title: "Beri izin membaca ke satu situs",
        prompt:
          "Halaman di https://app.example menampilkan pesanan dari https://api.example, tapi mendapat error CORS. Di bawah ini jawaban API-nya. Tambahkan header yang kurang, supaya halaman ini boleh membaca jawabannya, dan halaman di situs lain tetap tidak bisa",
        hints: [
          "Browser mencari izin di jawaban API. Siapa yang harus mendapat izin itu?",
          "Jawaban di bacaan tadi punya header ini. Nilainya situs yang ditulis seperti di Origin: dengan https://, dan tanpa garis miring di akhir",
          "Tulis Access-Control-Allow-Origin, titik dua, lalu alamat situs yang menampilkan pesanannya",
        ],
      },
      {
        title: "Memakai layanan yang tidak memberi izin",
        question:
          "Halamanmu di app.example memanggil weather.example, layanan milik perusahaan lain. Di console tertulis: blocked by CORS policy. Layanan itu tidak punya cara untuk menambahkan situs yang boleh membacanya. Apa yang berhasil?",
        options: [
          "Mengirim header Access-Control-Allow-Origin bersama request-mu",
          "Server-mu sendiri yang meminta cuacanya, dan halamanmu meminta ke server-mu",
          "Meminta pengunjung mematikan pengecekan ini di browser mereka",
        ],
        why: "Izinnya harus ada di jawaban, dan cuma weather.example yang bisa menaruhnya di situ. Header yang sama di request-mu tidak berpengaruh. Tapi pengecekan ini cuma dilakukan browser. Server-mu sendiri bisa membaca jawaban layanan itu, lalu mengirim cuacanya ke halamanmu",
      },
      {
        title: "Beri izin ke dua aplikasimu sendiri",
        prompt:
          "Header itu cuma bisa menyebut satu situs, tapi dua aplikasimu butuh izin. Jadi API-nya melihat `origin` dari setiap request. Tulis isi `headersFor`. Untuk origin yang ada di `friends`, kembalikan object berisi `Access-Control-Allow-Origin` dengan origin itu. Object-nya juga selalu punya `Vary` dengan nilai `Origin`, termasuk untuk origin lain. Itu memberi tahu cache kalau jawabannya berbeda untuk setiap origin",
        cases: ["alamat orang tak dikenal berisi nama salah satu teman"],
        hints: [
          "Kamu harus tahu apakah origin ini ada di daftar",
          "Bandingkan seluruh alamatnya, dari huruf pertama sampai terakhir. Sebagian saja tidak cukup, karena siapa pun bisa membeli nama lebih panjang yang berisi namamu. Di object, nama dengan tanda hubung butuh tanda kutip",
          "Telusuri friends dengan loop. Kalau ada yang persis sama dengan origin, return object dengan kedua header. Setelah loop, return object yang isinya cuma Vary",
        ],
      },
      {
        title: "Yang dilakukan mode no-cors",
        question:
          'Rekan setimmu menemukan trik di internet: fetch(url, { mode: "no-cors" }). Error CORS-nya hilang. Sekarang apa yang dimiliki halamannya?',
        options: [
          "Datanya, karena pengecekannya dimatikan",
          "Jawaban yang tidak bisa dibaca halaman itu",
          "Datanya, tapi sedikit lebih lama",
        ],
        why: "Dengan `no-cors` kamu bilang ke browser: kirim request-nya, aku tidak perlu membaca jawabannya. Jadi tidak ada error, tapi statusnya 0 dan isinya kosong. Itu cukup untuk menghitung kunjungan, misalnya, tapi tidak pernah memberimu data",
      },
      {
        title: "Mengirim cookie ke situs lain",
        question:
          'Sebuah API perlu tahu siapa yang meminta. Jadi halamannya ikut mengirim cookie, dengan fetch(url, { credentials: "include" }). API-nya menjawab dengan Access-Control-Allow-Origin: *. Apa yang terjadi?',
        options: [
          "Halamannya tidak boleh membaca jawabannya, karena dengan login nama situsnya harus disebut",
          "Berhasil, karena * artinya semua situs",
          "Berhasil, tapi browser tidak mengirim cookie-nya",
        ],
        why: "Kalau `*` cukup di sini, setiap situs yang kamu buka bisa membaca datamu dengan login-mu. Jadi browser mau nama situs yang persis di jawabannya, dan juga `Access-Control-Allow-Credentials: true`. Itu pun, browser masih bisa menolak mengirim cookie ke situs lain",
      },
      {
        title: "Script yang meminta harga-hargamu",
        question:
          "API-mu cuma memberi https://app.example izin untuk membaca daftar harga. Seorang pesaing menulis script yang meminta daftar itu setiap jam, dari server-nya sendiri. Apa yang terjadi?",
        options: [
          "Mereka mendapat harganya",
          "Mereka mendapat error CORS",
          "Mereka mendapat 403, karena Origin-nya salah",
        ],
        why: "CORS adalah pengecekan di browser, dan yang dilindungi adalah orang yang memakainya. Script di server bukan browser, jadi bisa membaca setiap jawaban yang datang. Kalau ada yang tidak boleh melihat harganya, API-mu harus mengecek siapa yang meminta, misalnya dengan login, dan menolak yang lain",
      },
    ],
  },
  "ask-first": {
    title: "Request preflight",
    summary:
      "Menjawab pertanyaan browser sebelum mengirim DELETE ke situs lain",
    blocks: [
      {
        title: "Browser bertanya sebelum mengirim sebagian request",
        body: "Link dan formulir dari dulu bisa mengirim request sederhana ke situs lain. Tapi formulir tidak bisa mengirim `DELETE`, atau `POST` berisi JSON, jadi server lama mungkin tidak siap menerimanya dari situs lain. Karena itu browser meminta izin dulu, dengan request-nya sendiri. Namanya preflight, dan method-nya `OPTIONS`.\n\nDi kode ini, halamannya mau mengirim `PUT`, dan browser menyebutnya di `Access-Control-Request-Method`. Server menjawab dengan situs dan method yang diizinkan, dan `204`, artinya tidak ada isinya.\n\nBaru setelah itu browser mengirim `PUT` yang asli. Kalau izinnya tidak ada, request itu tidak pernah dikirim. Itu sebabnya kadang ada dua request di Network untuk satu `fetch`.",
      },
      {
        title: "Kapan browser mengirim preflight",
        question:
          "Halamanmu ada di app.example. Apa yang dilakukan browser dengan masing-masing request ini?",
        groups: ["Tanya dulu", "Langsung kirim"],
        items: [
          {
            text: "Halamannya menampilkan foto dari CDN di situs lain",
            why: "Setiap halaman bisa menampilkan foto dari situs lain dengan tag img biasa, jadi tidak perlu izin",
          },
          {
            text: "Halamannya mengirim POST berisi JSON ke api.app.example",
            why: "Seluruh namanya harus sama, jadi di sini api.app.example dihitung sebagai situs lain. Dan formulir tidak bisa mengirim JSON",
          },
          {
            text: "Halamannya mengirim DELETE ke app.example/orders/7",
            why: "Tujuannya situs halaman itu sendiri, jadi tidak perlu izin dari situs lain, apa pun method-nya",
          },
          {
            text: "Halamannya memuat daftar dari api.example dengan GET biasa",
            why: "Sebuah link bisa mengirim request yang sama. Browser baru mengecek belakangan apakah halamannya boleh membaca jawabannya",
          },
          {
            text: "Halamannya memuat daftar dari api.example dengan GET dan header Authorization",
            why: "Link atau formulir tidak bisa menambahkan header ini, jadi server lain itu harus mengizinkannya, walaupun method-nya GET",
          },
        ],
        hint: "Apakah request-nya menuju situs lain? Dan bisakah link atau formulir biasa mengirimnya juga?",
      },
      {
        title: "Izinkan PUT dan DELETE",
        prompt:
          "Sebuah halaman di app.example mau mengubah pesanan dengan `PUT` dan menghapusnya dengan `DELETE`. Browser mengirim preflight sebelum masing-masing. Di bawah ini jawaban API-nya, dan sekarang dua-duanya diblokir. Tambahkan satu header ke jawabannya, supaya kedua method itu diizinkan",
        hints: [
          "Browser bertanya soal situs dan soal method. Apa yang sudah disebut di jawabannya, dan apa yang kurang?",
          "Di bacaan tadi, jawabannya punya satu header lebih banyak daripada ini. Nilainya boleh berupa daftar yang dipisahkan koma",
          "Tulis Access-Control-Allow-Methods, titik dua, lalu kedua method dengan koma di antaranya",
        ],
      },
      {
        title: "Tulis jawaban preflight yang lengkap",
        prompt:
          "Sekarang halamannya mengirim `POST` berisi JSON, dan login-nya ada di header `Authorization`. Browser bertanya apakah header itu dan `Content-Type` boleh dikirim. Tulis seluruh jawaban API-nya, mulai dari baris status. `Access-Control-Allow-Headers` bisa berisi daftar header. `POST` selalu diizinkan, jadi method-nya tidak perlu disebut",
        hints: [
          "Jawaban diawali baris status. Setelah itu, izinkan semua yang ditanyakan browser",
          "Pakai status yang artinya tidak ada isinya, seperti di bacaan tadi. Lalu kamu butuh satu header untuk situsnya, dan satu untuk dua header yang ditanyakan",
          "Baris pertamanya HTTP/1.1 204 No Content. Lalu Access-Control-Allow-Origin dengan situsnya, lalu Access-Control-Allow-Headers dengan kedua nama dan koma",
        ],
      },
      {
        title: "Buat preflight tidak makan banyak waktu",
        question:
          "Halamanmu meminta JSON ke API di situs lain, dengan header Authorization. Setiap panggilan butuh 400 ms, padahal satu perjalanan cuma 200 ms. Bagaimana caranya supaya panggilan berikutnya ke alamat yang sama lebih cepat?",
        options: [
          "API-nya menyebut berapa lama izinnya berlaku, dengan Access-Control-Max-Age",
          "Halamannya sendiri yang mengirim request OPTIONS, sedikit lebih awal",
          "Halamannya tidak mengirim header Origin, jadi tidak ada yang dicek",
        ],
        why: "Ada dua perjalanan: 200 ms untuk preflight dan 200 ms untuk request yang asli. Dengan `Access-Control-Max-Age`, browser mengingat izinnya untuk sementara, jadi panggilan berikutnya cuma butuh 200 ms. Jawaban untuk request yang asli tetap butuh `Access-Control-Allow-Origin` sendiri. Kamu juga bisa menaruh API-nya di situs halaman itu, misalnya app.example/api. Dengan begitu tidak ada preflight sama sekali",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Buat toko cepat dibuka di negara lain",
    summary:
      "Memilih header yang tepat untuk setiap halaman, dan mengirim pesanan yang tidak pernah dibuat dua kali",
    blocks: [
      {
        title: "Yang salah di toko Sari",
        body: "Sari sudah pindah ke Jakarta dan sekarang menjual kuenya di sana, tapi server tokonya masih di Frankfurt. Di Jakarta ada CDN, tapi pengaturannya salah. Pesanan milik orang disimpan selama sejam, dan foto-fotonya malah tidak disimpan sama sekali.\n\nJadi halamannya lambat, dan minggu lalu seorang pelanggan melihat pesanan orang lain. Pelanggan lain membayar dua kali untuk satu kue.\n\nKamu akan memperbaikinya. Pertama kamu menulis header untuk foto, daftar harga, dan halaman pesanan. Lalu kamu menulis kode yang mengirim pesanan, dan mengizinkan aplikasi baru memakai server-nya. Terakhir, kamu menjelaskan ke Sari apa yang dilihat pelanggannya setelah ada perubahan.",
      },
      {
        title: "Simpan foto selama mungkin",
        prompt:
          "Kalau sebuah foto berubah, namanya juga baru, misalnya `/lemon.4f2c.jpg`. Tulis header untuk sebuah foto, supaya CDN menyimpan salinan untuk semua orang di Jakarta, dan browser yang sudah punya fotonya tidak memintanya lagi selama setahun. Setahun itu 31536000 detik",
        hints: [
          "Foto di alamat ini tidak pernah berubah, dan sama untuk setiap pengunjung",
          "Ada satu nilai yang berlaku untuk browser dan CDN sekaligus",
          "Pakai Cache-Control dengan max-age setahun dalam detik",
        ],
      },
      {
        title: "Simpan daftar harga selama semenit",
        prompt:
          "Daftar harganya sama untuk semua orang, dan harga boleh terlambat paling lama semenit. Tulis header-nya, supaya CDN memakai salinannya selama semenit, dan browser bertanya ke CDN setiap kali. Dengan begitu Frankfurt paling banyak mendapat satu request per menit",
        hints: [
          "CDN dan browser butuh waktu yang berbeda di sini",
          "Ada nilai yang cuma berlaku untuk CDN. Browser juga butuh nilai, yang membuat salinannya langsung kedaluwarsa",
          "Pakai Cache-Control dengan s-maxage semenit, koma, lalu max-age 0",
        ],
      },
      {
        title: "Jaga pesanan orang tetap pribadi",
        prompt:
          "Halaman ini menampilkan pesanan pelanggan yang sedang login. Ukurannya 60 KB dan jarang berubah, tapi harus selalu benar. Tulis header-nya, supaya cuma browser pelanggan itu sendiri yang menyimpan salinan, dan selalu bertanya ke server sebelum memakai salinannya",
        hints: [
          "Header-nya harus menjawab dua pertanyaan: siapa yang boleh menyimpan salinan, dan bolehkah dipakai tanpa bertanya?",
          "Satu nilai mencegah halamannya disimpan di CDN. Yang satu lagi membuat browser bertanya dulu, seperti untuk menu yang tidak boleh lama",
          "Pakai Cache-Control dengan private, koma, lalu no-cache",
        ],
      },
      {
        title: "Kirim pesanan yang tidak bisa dibuat dua kali",
        prompt:
          "Tulis isi `order`. Function ini mengirim `cake` sebagai JSON ke `/orders`, dengan key unik di header `Idempotency-Key`. Kalau tidak ada jawaban, pesanan yang sama dikirim sekali lagi. Hasilnya `Ordered` kalau response-nya ok. Kalau response-nya tidak ok, atau yang kedua kali juga tidak dijawab, hasilnya `Try again later`",
        cases: [
          "server menjawab dengan error",
          "dua kali tidak ada jawaban",
          "ada yang sengaja memesan kue yang sama dua kali",
          "percobaan pertama berhasil",
        ],
        hints: [
          "Tidak ada jawaban dan jawaban yang buruk itu dua masalah berbeda. Untuk yang mana pesanannya dikirim lagi?",
          "Buat key-nya sekali, sebelum percobaan pertama. Kalau fetch-nya kamu taruh di function kecil, percobaan kedua mengirim request yang persis sama",
          "Coba kirim, dan kirim lagi di dalam catch. Beri try kedua di sekeliling semuanya, untuk kalau dua kali gagal. Kalau sudah ada response, lihat ok-nya",
        ],
      },
      {
        title: "Izinkan aplikasi baru mengirim pesanan",
        prompt:
          "Sari punya aplikasi baru di https://app.sari.example. Aplikasi itu juga mengirim pesanan ke server-nya, sebagai JSON dan dengan key, jadi browser mengirim preflight dulu. Tulis seluruh jawaban server-nya, mulai dari baris status. Cuma aplikasi ini yang boleh mengirim pesanan",
        hints: [
          "Lihat apa yang diminta browser, dan izinkan persis itu untuk situs ini",
          "Kamu butuh baris status untuk jawaban tanpa isi, satu header untuk situsnya, dan satu header untuk dua header yang ditanyakan",
          "Mulai dengan 204. Lalu sebut aplikasinya di Access-Control-Allow-Origin, dan kedua header di Access-Control-Allow-Headers",
        ],
      },
      {
        title: "Jelaskan yang dilihat pelanggan setelah ada perubahan",
        question:
          "Jam 12 siang, Sari mengganti harga kue lemon dan fotonya. Sari bertanya tiga hal. Siapa yang masih melihat harga lama, dan berapa lama? Kenapa tidak ada yang terus melihat foto lama, padahal foto disimpan setahun? Dan apakah pelanggan masih bisa melihat pesanan orang lain? Jawab dengan header yang baru saja kamu tulis.",
        sample:
          "Harga lamanya hilang paling lama setelah semenit. CDN di Jakarta memakai salinan daftar itu selama 60 detik, dan browser bertanya ke CDN setiap kali. Foto barunya punya nama baru, dan halamannya memakai nama itu. Belum ada yang punya salinannya, jadi setiap browser meminta foto yang baru. Yang lama bisa tersimpan di browser selama setahun, tapi tidak ada halaman yang memakainya lagi. Dan sekarang pelanggan tidak bisa melihat pesanan orang lain. Halaman itu private, jadi CDN tidak menyimpannya dan tidak bisa memberikannya ke orang lain. Cuma browser pelanggan itu sendiri yang punya salinannya, dan browser itu selalu bertanya ke server sebelum menampilkannya.",
      },
    ],
  },
}
