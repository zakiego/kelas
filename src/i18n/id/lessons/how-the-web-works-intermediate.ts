import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/how-the-web-works-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["how-the-web-works"]["lessons"],
  Slug
> = {
  "where-time-goes": {
    title: "Waktunya habis di mana",
    summary: "Bedakan jarak yang jauh, server yang lambat, dan file yang besar",
    blocks: [
      {
        title: "Tiga hal yang ditunggu",
        body: "Yang kamu tunggu: perjalanan bolak-balik, server yang berpikir, dan unduhannya. Perjalanan tergantung jarak: Jakarta ke Frankfurt bolak-balik sekitar 200 ms, secepat apa pun server-nya. Dan kunjungan pertama butuh sekitar tiga kali perjalanan: untuk menyapa, untuk menyepakati segel, dan baru setelah itu bertanya. Developer tools di browser-mu menggambarnya begini, di bagian Network.",
        code: "/          ....====\nstyle.css          ..=\ncake.jpg           ..========\n\n.  menunggu byte pertama\n=  mengunduh",
      },
      {
        title: "Mesin yang lebih bagus",
        question:
          "Server sebuah toko ada di Frankfurt, pelanggannya di Jakarta. Tiap jawaban butuh 210 ms: 200 untuk perjalanan dan 10 untuk server-nya. Pemiliknya membeli server yang dua kali lebih cepat. Berapa yang dihemat pelanggan per jawaban?",
        options: ["Sekitar 5 ms", "Sekitar 100 ms", "Sekitar 105 ms"],
        why: "Cuma 10 ms untuk berpikir yang jadi separuh. Perjalanannya tetap sejauh tadi. Jadi cari tahu dulu waktunya habis di mana sebelum membayar sesuatu",
      },
      {
        title: "Apa yang menolong",
        question: "Enam halaman yang lambat. Bagian mana yang lambat?",
        groups: ["Perjalanan", "Server", "Unduhan"],
        items: [
          {
            text: "Ikon 1 KB butuh 220 ms di Sydney dan 15 ms di Frankfurt, selalu begitu",
            why: "Ukurannya kecil sekali, dan buat yang dekat cepat. Yang beda cuma jaraknya",
          },
          {
            text: "Foto 12 MB langsung muncul di wifi, tapi merayap di HP",
            why: "Mulainya sama cepat di keduanya. Setelah itu soal berapa banyak byte yang muat lewat",
          },
          {
            text: "Laporan tahunan kosong selama empat detik, bahkan di laptop satu gedung",
            why: "Di sini tidak ada jarak, dan belum ada yang masuk. Masih ada yang sedang menghitungnya",
          },
          {
            text: "Halaman pertama di situs baru terasa lambat, halaman kedua tidak",
            why: "Menyapa dan menyepakati segel cuma sekali. Setelah itu sambungannya tetap terbuka",
          },
          {
            text: "Pencarian makin lambat tiap bulan sejak produknya bertambah",
            why: "Pertanyaannya tetap pendek, jawabannya juga. Mencarinya yang makin berat",
          },
          {
            text: "Di kereta, video jalan separuh lalu berhenti untuk memuat lagi",
            why: "Dia sudah mulai, jadi sudah sampai dan sudah dijawab. Sisanya yang masuk kurang cepat",
          },
        ],
        hint: "Apa yang menolong: berdiri lebih dekat, kerja lebih sedikit, atau byte yang lebih sedikit?",
      },
      {
        title: "Satu demi satu",
        question:
          "Halaman ini memuat style.css, dan baru di dalam style.css tertulis font mana yang harus dimuat. Tiap file kecil, tiap perjalanan 200 ms, dan sambungannya sudah terbuka. Paling cepat kapan browser bisa meminta font itu?",
        options: [
          "Langsung, bersama halamannya",
          "Setelah sekitar 200 ms",
          "Setelah sekitar 400 ms",
        ],
        why: "Dia tidak bisa meminta sesuatu yang belum dia dengar. Halamannya dulu, lalu style.css, baru font-nya: perjalanan yang berantai. Menyebut font itu langsung di halamannya memotong satu mata rantai",
      },
    ],
  },
  "dont-ask-twice": {
    title: "Jangan tanya dua kali",
    summary: "Bilang berapa lama sebuah jawaban berlaku dengan Cache-Control",
    blocks: [
      {
        title: "Roti dengan tanggal di bungkusnya",
        body: "Request yang paling cepat adalah yang tidak pernah dikirim. Dengan `Cache-Control: max-age=600`, server bilang: jawaban ini berlaku 600 detik. Sampai saat itu browser memakai salinannya sendiri dan tidak bertanya ke siapa pun, seperti roti dengan tanggal di bungkusnya. Di situ juga masalahnya. Begitu rotinya terjual, toko tidak bisa mengganti tanggalnya lagi.",
      },
      {
        title: "Logonya tidak pernah berubah",
        prompt:
          "Tiap halaman toko menampilkan logo ini, dan file-nya tidak pernah berubah. Tulis baris yang mengizinkan browser menyimpannya setahun, yaitu 31536000 detik",
        hints: [
          "Browser cuma boleh menyimpannya kalau jawabannya bilang berapa lama",
          "Langkah bacaan melakukannya untuk 600 detik. Itu header, jadi butuh nama, titik dua, dan isi",
          "Tulis Cache-Control, titik dua, lalu max-age= dengan jumlah detik dalam setahun",
        ],
      },
      {
        title: "Logo baru",
        question:
          "Sebulan kemudian tokonya ternyata ganti logo juga. Gambar barunya menggantikan yang lama di /logo.png. Minggu lalu Ana sempat mampir ke toko itu. Hari ini dia melihat apa?",
        options: [
          "Logo baru, karena server memberi tahu browser-nya",
          "Logo lama, karena browser-nya tidak bertanya",
          "Tidak ada logo, karena file lamanya sudah hilang",
        ],
        why: "Salinannya masih berlaku sebelas bulan lagi. Karena itu file yang disimpan lama harus dapat alamat baru kalau berubah, misalnya /logo-2.png. Halamannya meminta yang itu, dan belum ada yang punya",
      },
      {
        title: "Harga yang terlalu lama",
        prompt:
          "Halaman ini berlaku sehari, jadi harga yang turun dari 20 ke 15 jam dua belas siang tetap 20 selama berjam-jam. Tulis ulang barisnya: harga boleh telat lima menit, tidak lebih. Selama lima menit itu tidak perlu ada yang bertanya",
        hints: [
          "Header-nya sama seperti untuk logo, cuma berlakunya jauh lebih pendek",
          "max-age dihitung dalam detik. Lima menit itu berapa detik?",
          "Tulis Cache-Control: max-age= lalu 5 kali 60",
        ],
      },
      {
        title: "Berlaku berapa lama",
        question:
          "Berapa lama kamu izinkan browser menyimpan masing-masing ini?",
        groups: ["Setahun", "Semenit", "Jangan"],
        items: [
          {
            text: "/app.3f9a1c.js, file yang ganti nama tiap kali kodenya berubah",
            why: "Isi di alamat ini tidak pernah berubah. Kode baru punya alamat baru",
          },
          {
            text: "Halaman depan situs berita",
            why: "Isinya berubah sepanjang hari, tapi tidak ada yang rugi karena judul yang telat sedikit",
          },
          {
            text: "Halaman berisi kode sekali pakai untuk login",
            why: "Tidak ada yang butuh kode itu dua kali, dan orang berikutnya di komputer ini sebaiknya tidak menemukannya",
          },
          {
            text: "/logo.png, yang kadang diganti oleh desainer",
            why: "Jarang berubah, tapi kalau berubah alamatnya tetap sama. Jadi salinan lama harus cepat kedaluwarsa",
          },
          {
            text: "/fonts/kelas-v4.woff2",
            why: "Nomornya ada di nama file, jadi versi berikutnya bakal jadi file lain",
          },
          {
            text: "Sisa kue saat obral, yang dilihat semua orang",
            why: "Angkanya cepat bergerak, tapi seribu orang bertanya tiap detik lebih parah daripada telat sedikit",
          },
        ],
        hint: "Kalau isinya berubah, apa alamatnya ikut berubah? Dan siapa yang rugi karena salinan lama?",
      },
    ],
  },
  "has-it-changed": {
    title: "Sudah berubah belum",
    summary: "Periksa sebuah salinan tanpa mengunduhnya lagi",
    blocks: [
      {
        title: "Masih sama seperti kemarin?",
        body: 'Ada halaman yang harus selalu benar, tapi jarang berubah. Jadi server memberi nama ke tiap versinya: `ETag`. Lain kali browser bertanya: saya punya `"v7"`, masih yang ini? Kalau ya, jawabannya `304` tanpa isi. Mirip menelepon toko roti untuk tanya apa menunya masih sama. Perjalanannya tetap ada, unduhannya hilang.',
        code: 'HTTP/1.1 200 OK\nETag: "v7"\nCache-Control: no-cache\n\nkunjungan berikutnya:\n\nGET /menu HTTP/1.1\nIf-None-Match: "v7"\n\nHTTP/1.1 304 Not Modified',
      },
      {
        title: "Selalu tanya dulu",
        prompt:
          "Menunya 40 KB dan berubah beberapa kali seminggu. Menu lama tidak boleh tampil, semenit pun tidak. Tulis baris yang kurang, supaya browser menyimpan halamannya tapi selalu bertanya dulu sebelum menampilkannya",
        hints: [
          "Kalau tidak ada keterangan, browser boleh menebak berapa lama sebuah halaman berlaku. Halaman ini harus menyebutnya",
          "Jawaban di langkah bacaan melakukan persis ini. Baris mana yang tidak ada di sini?",
          "Tulis Cache-Control, titik dua, lalu no-cache",
        ],
      },
      {
        title: "Sepuluh kali sehari",
        question:
          "Hari ini Budi membuka menu itu sepuluh kali. Ada ETag dan no-cache-nya, dan isinya tidak berubah. Apa yang dikirim setelah kunjungan pertama?",
        options: [
          "Tidak ada, dia punya salinannya",
          "Seluruh halamannya, sembilan kali. no-cache artinya tidak disimpan",
          "Sembilan pertanyaan pendek dan sembilan jawaban pendek",
        ],
        why: "Namanya memang menyesatkan. no-cache artinya: simpan, tapi jangan dipakai sebelum bertanya. Tiap kali dia tetap menunggu perjalanannya, jadi yang dihemat unduhannya, bukan jaraknya",
      },
      {
        title: "Bertanya seperti browser",
        prompt:
          'Sekarang kamu browser-nya. Kamu punya salinan menu itu, dan `ETag`-nya `"8f2c"`. Lengkapi request-nya, supaya server cuma mengirim halamannya kalau punyamu sudah tidak berlaku',
        hints: [
          "Server cuma bisa membandingkan kalau kamu bilang versi mana yang kamu punya",
          "Di langkah bacaan, request yang kedua punya satu baris lebih banyak dari request biasa. Nama versinya ditulis di situ persis seperti waktu kamu terima",
          'Tulis If-None-Match, titik dua, lalu "8f2c" lengkap dengan kutipnya',
        ],
      },
      {
        title: "Komputer bersama",
        question:
          "Seseorang membuka hasil tes dari rumah sakit di komputer perpustakaan. Halamannya memakai Cache-Control: no-cache. Apa yang tertinggal di komputer itu?",
        options: [
          "Tidak ada, justru itu gunanya no-cache",
          "Salinan halamannya, buat siapa pun yang menemukan file browser itu",
          "Cuma ETag-nya, tanpa halamannya",
        ],
        why: "no-cache tetap menyimpan salinan. Kata untuk jangan dicatat di mana pun adalah no-store, dan halaman seperti ini membutuhkannya",
      },
    ],
  },
  "close-to-you": {
    title: "Dekat denganmu",
    summary: "Bagikan satu salinan ke seluruh kota, tapi jangan yang pribadi",
    blocks: [
      {
        title: "Kios di dekat rumah",
        body: "CDN punya kios kecil di banyak kota. Pengunjung pertama di Jakarta menunggu Frankfurt, kiosnya menyimpan jawabannya, dan orang berikutnya mengambil dari dekat rumah. `s-maxage` itu tanggal khusus untuk kios. Dan karena kios memberi hal yang sama ke semua orang, halaman untuk satu orang butuh `private`: cuma browser orang itu yang boleh menyimpan.",
      },
      {
        title: "Ana dulu, lalu Budi",
        prompt:
          "Menunya sama untuk semua orang. Tulis barisnya, supaya kios di Jakarta menyimpannya sepuluh menit, dan browser tidak menyimpannya sendiri",
        hints: [
          "Ada dua tempat yang bisa menyimpan jawaban, dan di sini cuma satu yang boleh",
          "Satu dari dua baris di langkah bacaan cuma bicara ke kios",
          "Tulis Cache-Control: s-maxage= lalu sepuluh menit dalam detik",
        ],
      },
      {
        title: "Halaman milik Ana",
        prompt:
          "Halaman ini diawali nama pengunjungnya. Tulis barisnya, supaya browser Ana sendiri menyimpannya lima menit, dan Budi tidak pernah melihat halaman Ana",
        hints: [
          "Pikirkan siapa yang membagikan halamannya. Kios tidak bisa membedakan Ana dan Budi",
          "Kamu butuh dua hal dalam satu baris, dipisah koma: siapa yang boleh menyimpan, dan berapa lama",
          "Tulis Cache-Control: private, max-age= lalu lima menit dalam detik",
        ],
      },
      {
        title: "Bahasanya salah",
        question:
          "Sebuah halaman muncul dalam bahasa Indonesia atau Inggris, tergantung header Accept-Language, di satu alamat. Sejak situsnya memakai CDN, Ana kadang dapat yang bahasa Inggris, padahal browser-nya meminta bahasa Indonesia. Apa yang terjadi?",
        options: [
          "CDN-nya ada di negara lain dan menjawab dengan bahasa di sana",
          "CDN memberinya salinan yang dia simpan untuk orang lain",
          "Browser-nya lupa mengirim header itu kalau ada CDN di tengah",
        ],
        why: "Buat CDN itu satu alamat, jadi satu halaman. Jawabannya harus bilang tergantung pada apa, dengan Vary: Accept-Language. Setelah itu CDN menyimpan satu salinan per bahasa",
      },
      {
        title: "Siapa yang boleh menyimpan",
        question: "Salinan masing-masing ini boleh tinggal di mana?",
        groups: ["Di CDN", "Browser-nya", "Jangan sama sekali"],
        items: [
          {
            text: "Foto kue lemon",
            why: "Gambarnya sama untuk seluruh dunia",
          },
          {
            text: "Sepuluh pesanan terakhirmu, yang hampir tidak pernah berubah",
            why: "Seberapa sering berubah bukan soalnya. Itu milikmu, dan orang asing tidak boleh mendapatkannya",
          },
          {
            text: "Halaman yang menampilkan password barumu sekali saja",
            why: "Tiap salinan menambah satu tempat di mana orang bisa menemukannya",
          },
          {
            text: "Daftar harga, yang berubah dua kali sehari",
            why: "Memang berubah, tapi sama untuk semua orang. Beri beberapa menit dan beres",
          },
          {
            text: "Kode tokonya, di file bernama app.7c1e.js",
            why: "Isinya tidak ada yang soal kamu, dan di alamat ini tidak pernah berubah",
          },
          {
            text: "Bagian atas halaman yang berisi nama dan fotomu",
            why: "Kelihatannya sepele, tapi pengunjung berikutnya bakal disapa dengan namamu",
          },
        ],
        hint: "Buat orang asing isinya sama tidak? Kalau tidak, mau kamu tinggalkan di laptopmu sendiri?",
      },
      {
        title: "Kurang satu nol",
        question:
          "Jam sembilan, sebuah kue tampil dengan harga 2, padahal seharusnya 20. Halamannya memakai s-maxage=86400, jadi CDN menyimpannya sehari, sedangkan browser tidak. Jam sembilan lewat sepuluh kamu memperbaikinya di server. Lalu apa?",
        options: [
          "Suruh CDN membuang salinannya",
          "Tunggu, salinan yang sudah keluar tidak bisa dijangkau siapa pun",
          "Minta pelanggan mengosongkan browser mereka",
        ],
        why: "CDN bekerja untukmu, jadi kamu bisa menyuruhnya membuang sesuatu (purge). Browser orang tidak bisa kamu jangkau. Karena itu s-maxage yang panjang risikonya lebih kecil dari max-age yang panjang",
      },
    ],
  },
  fetch: {
    title: "Meminta data",
    summary: "Muat data dengan fetch, dan sadari kalau ada yang salah",
    blocks: [
      {
        title: "Statusnya dulu, baru isinya",
        body: "`fetch` mengirim request dari kodemu dan memberimu promise untuk jawabannya. Jawaban itu datang dalam dua bagian: status dan header dulu, baru isinya. `response.json()` menunggu isi itu dan mengubahnya jadi nilai. Satu kejutan: 404 itu jawaban juga, jadi `fetch` tidak keberatan. Lihat `response.ok`, yang cuma `true` untuk 200 sampai 299.",
      },
      {
        title: "Muat kuenya",
        prompt:
          "Server menjawab `/cakes` dengan sebuah daftar. Muat, lalu simpan di `cakes`",
        cases: ["kuenya tinggal satu"],
        hints: [
          "Ada dua hal yang harus sampai: jawabannya dulu, lalu isinya",
          "Langkah bacaan melakukan keduanya, dan menunggu masing-masing",
          "Await fetch dengan alamatnya, simpan response-nya, lalu simpan await response.json() di cakes",
        ],
      },
      {
        title: "Menunggu separuh",
        question:
          "Server menjawab dengan daftar berisi 3. Apa yang tercetak di sini?",
        options: ["3", "0", "undefined"],
        why: "Isinya masih di jalan, jadi json() juga memberi promise. Promise tidak punya length",
      },
      {
        title: "Server-nya rusak",
        prompt:
          "Kalau ada yang salah, server ini mengirim halaman berwajah sedih, bukan JSON. Lalu `load` berhenti dengan error aneh soal `<`. Tulis pemeriksaan yang kurang: untuk jawaban yang tidak ok, lempar error yang isinya `Got` dan statusnya",
        cases: ["server-nya baik-baik saja", "halamannya tidak ada"],
        hints: [
          "Di sini fetch tidak gagal: server-nya menjawab. Jadi kodenya yang harus melihat jawaban macam apa itu",
          "Response punya field yang cuma true kalau semuanya beres. Dan kamu tahu cara menghentikan function dengan error",
          "Kalau response.ok bukan true, throw Error baru dengan Got dan response.status di teksnya",
        ],
      },
      {
        title: "Di terowongan",
        question:
          "Halamanmu memanggil fetch, dan tepat saat itu HP-nya kehilangan koneksi. Apa yang terjadi?",
        options: [
          "Kamu dapat response, dengan ok berisi false",
          "Promise-nya gagal, seperti setelah throw",
          "Dia menunggu sampai koneksinya kembali",
        ],
        why: "Tidak ada yang menjawab, jadi tidak ada response untuk dilihat. Cuma di situ fetch sendiri yang gagal, dan itu butuh catch. Jawaban dengan status buruk butuh dilihat ok-nya",
      },
      {
        title: "Yang dibaca pengunjung",
        prompt:
          "Tulis isi `screen`. Dia memuat sebuah daftar dan mengembalikan apa yang harus ditulis halamannya: ada berapa kue, `No such page` untuk 404, dan `Try again later` untuk masalah lain, juga kalau tidak ada yang menjawab",
        cases: ["kuenya tinggal dua"],
        hints: [
          "Ada dua cara untuk gagal: jawaban yang tidak kamu harapkan, dan tidak ada jawaban",
          "Tanpa jawaban, fetch-nya gagal, jadi semuanya masuk ke try. Di dalamnya, lihat status dulu sebelum membaca isinya",
          "Di try: return untuk 404, return kalau response-nya tidak ok, lalu baca daftarnya dan return length-nya dengan kata cakes. Di catch: return Try again later",
        ],
      },
    ],
  },
  "sending-data": {
    title: "Mengirim data",
    summary: "Kirim JSON, dan baca apa yang dibuat server darinya",
    blocks: [
      {
        title: "Sekarang kamu yang menulis amplopnya",
        body: "Untuk mengubah sesuatu, kamu mengirim `POST` dengan datanya di dalam. Object tidak bisa dikirim, cuma teks yang bisa, jadi `JSON.stringify` menuliskannya. Dan server harus tahu teks macam apa yang dia terima, jadi kamu sendiri yang menulis catatan di amplopnya: `Content-Type`. Jawabannya sering `201`: sudah dibuat, dan ini hasilnya.",
      },
      {
        title: "Kirim ulasan",
        prompt:
          "Kirim `review` ke `/reviews` sebagai JSON, dan simpan jawabannya di `response`",
        cases: ["ulasannya jelek"],
        hints: [
          "Server butuh tiga hal darimu: bahwa kamu mau mengubah sesuatu, teks macam apa ini, dan teksnya",
          "Ketiganya adalah tiga field di hal kedua yang kamu berikan ke fetch, seperti di langkah bacaan",
          "Await fetch dengan /reviews dan sebuah object: method POST, headers dengan Content-Type application/json, dan body JSON.stringify(review)",
        ],
      },
      {
        title: "Hilang di pos",
        question:
          'Rekan setimmu mengirim pesanan dengan body: order, tanpa JSON.stringify. Isi order adalah { cake: "Lemon" }. Apa yang diterima server?',
        options: [
          '{"cake":"Lemon"}',
          "[object Object]",
          "Tidak ada, fetch menolak mengirimnya",
        ],
        why: "fetch mengubah apa pun yang kamu berikan jadi teks, dan begitulah wujud object sebagai teks. Di sisimu tidak ada error, cuma server yang menjawab 400",
      },
      {
        title: "Server bilang tidak",
        question:
          'Seorang pelanggan memesan -1 kue. Server menjawab 400 dengan { "error": "count has to be 1 or more" }. Halamannya harus bagaimana?',
        options: [
          "Mengirim pesanan yang sama lagi setelah satu detik",
          "Bilang kalau tokonya sedang mati",
          "Menunjukkan apa yang salah di pesanannya, dan membiarkan formulirnya tetap terisi",
        ],
        why: "Angka 4 di depan artinya: ubah permintaannya. Yang sama akan dapat jawaban yang sama. Isi jawaban yang buruk sering bilang apa yang harus diubah, jadi bacalah",
      },
      {
        title: "Tarik kembali",
        prompt:
          "Tulis isi `remove`. Dia meminta server untuk `DELETE` ulasan dengan `id` itu, di alamat seperti `/reviews/12`, lalu mengembalikan `true` kalau berhasil dan `false` kalau tidak. Jawabannya 204: beres, dan tidak ada yang perlu dibaca",
        cases: ["ulasannya lain, dan satu lagi memang tidak pernah ada"],
        hints: [
          "Ini request seperti yang lain, cuma method-nya beda, dan tidak ada yang perlu ikut dikirim",
          "Id-nya bagian dari alamat, jadi susun dengan template. Jawabannya tidak punya isi, jadi jangan panggil json()",
          "Await fetch dengan alamatnya dan method DELETE, lalu return response.ok",
        ],
      },
    ],
  },
  "safe-to-repeat": {
    title: "Aman dikirim ulang",
    summary: "Coba lagi sebuah pembayaran tanpa bayar dua kali",
    blocks: [
      {
        title: "Sudah sampai atau belum",
        body: "Kamu menekan Bayar, lalu koneksinya putus. Request-nya yang hilang, atau cuma jawabannya? Kamu tidak bisa tahu. Mengirim ulang tidak masalah kalau dua kali hasilnya sama dengan sekali. Itu disebut idempotent. `GET`, `PUT` (taruh ini di tempat itu), dan `DELETE` memang dimaksudkan begitu. `POST` tidak. Jalan keluarnya nomor buatanmu sendiri: nomor sama, pesanan sama.",
      },
      {
        title: "Lakukan dua kali",
        question:
          "Masing-masing ini tidak sengaja terkirim dua kali. Hasilnya sama dengan sekali?",
        groups: ["Sama saja", "Kelebihan satu"],
        items: [
          {
            text: "Ubah alamatku jadi Jalan Melati 5",
            why: "Setelah yang kedua pun alamatnya Jalan Melati 5",
          },
          {
            text: "Kirim komentar ini",
            why: "Yang kedua tidak tahu ada yang pertama, jadi muncul dua komentar",
          },
          {
            text: "Hapus foto 7",
            why: "Yang kedua mungkin dijawab 404, tapi foto 7 tetap hilang. Itu yang dihitung",
          },
          {
            text: "Tambah satu suka di foto ini",
            why: "Kalimatnya bilang tambah berapa, bukan jadi berapa. Dua kali berarti tambah dua",
          },
          {
            text: "Tandai pesan 12 sudah dibaca",
            why: "Setelah yang pertama dia sudah terbaca, dan tetap begitu",
          },
          {
            text: "Kirimi aku kode lewat SMS",
            why: "Di situsnya tidak ada yang kelihatan beda, tapi HP-mu berbunyi dua kali",
          },
        ],
        hint: "Setelah yang kedua, ada yang beda tidak dibanding setelah yang pertama?",
      },
      {
        title: "Server yang ingat",
        prompt:
          "Tulis isi `pay`. Waktu sebuah `key` datang pertama kali, kurangi `balance` dengan jumlahnya, simpan saldo barunya dengan `done.set(key, balance)`, lalu kembalikan. Kalau key yang sama datang lagi, jangan ambil apa-apa dan kembalikan yang kamu simpan: `done.has(key)` tahu apakah dia ada dan `done.get(key)` mencarinya",
        cases: ["key pertama datang lagi setelah pembayaran lain"],
        hints: [
          "Sebelum mengambil uangnya: key ini sudah pernah kamu lihat belum?",
          "Key yang sudah kamu kenal langsung mengakhiri function-nya, dengan jawaban yang dulu dan bukan saldo hari ini",
          "Kalau done.has(key), return done.get(key). Setelah itu kurangi jumlahnya, simpan saldonya di bawah key itu, lalu return",
        ],
      },
      {
        title: "Coba sekali lagi",
        prompt:
          "`send(amount, key)` mengirim pembayarannya. Di sini uangnya terambil, tapi jawaban pertamanya hilang, jadi `send` gagal. Tulis isi `pay`: kalau pengiriman gagal, kirim sekali lagi, dan pelanggannya tetap bayar cuma sekali. `newKey()` membuat sebuah key",
        cases: ["tidak ada yang hilang"],
        hints: [
          "Buat server, key baru berarti pembayaran baru. Satu pembayaran butuh berapa key?",
          "Buat key-nya sebelum percobaan pertama, dan pakai yang sama setelah gagal. Promise yang gagal juga cuma tertangkap di sini kalau kamu menunggunya di sini",
          "Simpan newKey() di const, lalu di dalam try return await send dengan jumlah dan key itu, dan lakukan persis yang sama di catch",
        ],
      },
      {
        title: "Cuma tombolnya",
        question:
          "Rekan setimmu bilang: tombol Bayar aku matikan setelah ditekan sekali, jadi tidak ada yang bisa bayar dua kali. Jelaskan pembayaran ganda mana yang tetap terjadi, apa yang harus dilakukan server, dan apa yang harus ikut dikirim halamannya untuk itu.",
        sample:
          "Tombol itu menahan jari yang tidak sabar, tapi bukan koneksi yang jelek. Kalau uangnya sudah terambil dan cuma jawabannya yang hilang, pelanggan melihat error, memuat ulang halamannya, lalu bayar lagi. Halamannya tidak bisa tahu apa yang terjadi, cuma server yang bisa. Jadi untuk tiap pembayaran kita buat satu key dan mengirimnya, dan percobaan ulang memakai key yang sama. Server menyimpan key yang pernah dia lihat. Kalau ada yang datang lagi, dia tidak mengambil apa-apa dan mengirim jawaban yang sama seperti pertama kali.",
      },
    ],
  },
  "other-sites": {
    title: "Data dari situs lain",
    summary: "Perbaiki error CORS di tempat yang benar",
    blocks: [
      {
        title: "Sampai, tapi tidak boleh dibaca",
        body: "Halaman di `app.example` bisa mengirim request ke `api.example`, dan request itu sampai. Tapi browser cuma mengizinkan halaman itu membaca jawabannya kalau jawabannya bilang boleh, dengan `Access-Control-Allow-Origin`. Itulah CORS. Gunanya untuk pengunjung: tanpa itu, situs mana pun yang kamu buka bisa membaca email-mu dengan login-mu. Bukan untuk server. Di luar browser, tidak ada yang memeriksanya.",
      },
      {
        title: "Biarkan aplikasi kita membacanya",
        prompt:
          "Halaman di https://app.example menampilkan pesanan dari https://api.example, dan kena error CORS. Ini jawaban API-nya. Tulis baris yang kurang, supaya halaman itu boleh membacanya dan halaman di situs lain tetap tidak",
        hints: [
          "Browser menunggu kata dari API soal siapa yang boleh membaca ini",
          "Jawaban di langkah bacaan punya baris yang kamu butuhkan. Isinya sebuah situs, persis seperti browser menulisnya di Origin: dengan https://, dan tidak ada apa-apa setelah namanya",
          "Tulis Access-Control-Allow-Origin, titik dua, lalu https://app.example",
        ],
      },
      {
        title: "Diperbaiki di mana",
        question:
          "Halaman di app.example memanggil weather.example, layanan milik perusahaan lain, dan di console tertulis: blocked by CORS policy. Layanan itu tidak punya daftar situs yang diizinkan. Apa yang berhasil?",
        options: [
          "Kirim Access-Control-Allow-Origin bersama request-nya",
          "Biarkan server-mu sendiri yang mengambil cuacanya, lalu tanya server-mu",
          "Minta pengunjung mematikan pemeriksaan itu di browser mereka",
        ],
        why: "Izinnya ada di jawaban, jadi cuma weather.example yang bisa memberinya. Tapi server-mu sendiri bukan browser: dia membaca jawaban apa pun yang dia terima, dan halamanmu boleh bertanya ke server-mu",
      },
      {
        title: "Dua teman",
        prompt:
          "Di header itu cuma muat satu situs, padahal dua aplikasimu membutuhkannya. Jadi API-nya melihat siapa yang bertanya. Tulis isi `headersFor`: `origin` yang ada di `friends` dapat object berisi header `Access-Control-Allow-Origin` dengan origin itu, yang lain dapat object kosong",
        cases: [
          "alamat orang asing mengandung nama teman",
          "datangnya lewat http",
        ],
        hints: [
          "Temanmu yang mana yang persis sama dengan ini?",
          "Cari di daftar yang sama dari huruf pertama sampai terakhir. Sebagian nama tidak cukup, karena siapa pun bisa membeli nama yang lebih panjang",
          "Loop daftar friends. Kalau ada yang === origin, return object dengan header itu. Setelah loop, return {}",
        ],
      },
      {
        title: "Error-nya hilang",
        question:
          'Rekan setimmu menemukan trik di internet: fetch(url, { mode: "no-cors" }). Error merahnya hilang. Sekarang halamannya punya apa?',
        options: [
          "Datanya, karena pemeriksaannya mati",
          "Jawaban yang tidak bisa dia lihat isinya",
          "Datanya, cuma sedikit lebih lambat",
        ],
        why: "Artinya: aku tahu aku tidak boleh membacanya, tetap kirim saja. Statusnya 0 dan isinya kosong. Berguna untuk sekadar menghitung kunjungan, tapi tidak pernah untuk memuat data",
      },
      {
        title: "Pesaing",
        question:
          "API-mu cuma mengizinkan https://app.example membaca daftar harga. Seorang pesaing menulis script di server-nya sendiri yang memintanya tiap jam. Apa yang terjadi?",
        options: [
          "Mereka dapat harganya",
          "Mereka kena error CORS",
          "Mereka dapat 403, karena Origin-nya salah",
        ],
        why: "CORS itu aturan yang diikuti browser, untuk melindungi orang yang memakainya. Script membaca apa pun yang dia terima. Untuk menahan seseorang, server harus memeriksa siapa dia",
      },
    ],
  },
  "ask-first": {
    title: "Boleh kirim ini?",
    summary: "Jawab pertanyaan browser sebelum sebuah DELETE",
    blocks: [
      {
        title: "Ketuk pintu dulu",
        body: "Dari dulu formulir bisa mengirim hal sederhana ke situs lain, tapi tidak pernah `DELETE`, atau `POST` berisi JSON. Jadi sebelum sebuah halaman mengirim yang seperti itu ke situs lain, browser mengetuk dulu: request `OPTIONS` yang bertanya, situs ini boleh mengirim itu? Namanya preflight. Setelah dijawab boleh, baru request aslinya berangkat. Karena itu kadang kamu melihat satu request dua kali di Network.",
      },
      {
        title: "Mengetuk atau tidak",
        question: "Halamannya di app.example. Browser bertanya dulu tidak?",
        groups: ["Tanya dulu", "Langsung kirim"],
        items: [
          {
            text: "Menampilkan foto dari CDN di situs lain",
            why: "Dari awal, halaman memang bisa menampilkan gambar dari mana saja",
          },
          {
            text: "Mengirim POST berisi JSON ke api.example",
            why: "Formulir tidak pernah bisa menulis application/json di amplopnya",
          },
          {
            text: "Mengirim DELETE ke app.example",
            why: "Memang DELETE, tapi ke situsnya sendiri. Tidak ada situs lain yang terlibat",
          },
          {
            text: "Memuat daftar dari api.example dengan GET biasa",
            why: "Link apa pun bisa mengirim ini. Halamannya boleh membaca jawabannya atau tidak, itu soal lain",
          },
          {
            text: "Memuat daftar dari api.example, dengan header Authorization",
            why: "Cuma GET, tapi membawa header yang tidak bisa ditambahkan formulir atau link mana pun",
          },
        ],
        hint: "Tujuannya situs lain? Dan bisakah link atau formulir zaman dulu mengirimnya juga?",
      },
      {
        title: "Boleh menghapus?",
        prompt:
          "Halaman di app.example mau menghapus pesanan 7 di API. Browser sudah mengetuk, dan ini jawaban API-nya. Pesanannya masih ada. Tulis baris yang kurang",
        hints: [
          "Pertanyaannya menyebut sebuah situs dan sebuah method. Jawabannya cuma bilang sesuatu soal situsnya",
          "Di langkah bacaan jawabannya tiga baris, dan di sini ada dua",
          "Tulis Access-Control-Allow-Methods, titik dua, lalu DELETE",
        ],
      },
      {
        title: "Jawaban utuh",
        prompt:
          "Sekarang `POST` berisi JSON dan sebuah login. Kali ini browser bertanya soal header-nya. Tulis jawaban API-nya secara utuh, mulai dari baris pertama. `Access-Control-Allow-Headers` menerima daftar, dipisah koma",
        hints: [
          "Jawaban butuh baris status, lalu izin untuk semua yang ditanyakan",
          "Statusnya yang bilang beres dan tidak ada yang perlu dibaca. Lalu satu baris untuk situsnya, dan satu untuk kedua header",
          "Mulai dengan HTTP/1.1 204 No Content. Lalu Access-Control-Allow-Origin dengan situsnya, dan Access-Control-Allow-Headers dengan Authorization, Content-Type",
        ],
      },
      {
        title: "Dua kali lebih lambat",
        question:
          "Halamanmu meminta JSON ke API di situs lain, dengan header Authorization. Tiap panggilan butuh 400 ms, padahal satu perjalanan cuma 200. Apa yang membuat semua panggilan setelah yang pertama lebih cepat?",
        options: [
          "Izin dari API menyebut berlaku berapa lama, dengan Access-Control-Max-Age",
          "Halamannya mengirim request OPTIONS itu sendiri, sedikit lebih awal",
          "Halamannya tidak mengirim header Origin, jadi tidak ada yang diperiksa",
        ],
        why: "Separuh waktunya habis untuk mengetuk. Dengan max age, browser mengingat izinnya untuk sementara dan langsung masuk. Cara lain: taruh API-nya di situs yang sama dengan halamannya, misalnya app.example/api. Dengan begitu tidak ada yang mengetuk",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Toko yang lambat",
    summary: "Buat sebuah toko cepat di negara lain, tanpa pesanan yang salah",
    blocks: [
      {
        title: "Dari Frankfurt ke Jakarta",
        body: "Toko kue Sari laris. Dia pindah ke Jakarta dan sekarang berjualan di sana juga, tapi server-nya masih di Frankfurt. Di tengahnya ada CDN, dan tidak pernah ada yang bilang ke CDN itu apa yang boleh dia simpan. Pelanggan bilang halamannya merayap, dan minggu lalu ada yang bayar dua kali. Periksa jawaban server-nya satu per satu.",
      },
      {
        title: "Foto-fotonya",
        prompt:
          "Tiap foto dapat nama baru kalau berubah, misalnya `/lemon.4f2c.jpg`. Tulis barisnya, supaya pelanggan pertama di Jakarta mengambilnya untuk seluruh kota, dan tidak ada yang memintanya dua kali tahun ini",
        hints: [
          "Isi di alamat ini tidak pernah berubah, dan sama untuk semua orang",
          "Satu header bisa bicara ke browser dan CDN sekaligus",
          "Cache-Control dengan max-age setahun, yaitu 31536000 detik",
        ],
      },
      {
        title: "Daftar harga",
        prompt:
          "Daftar harganya sama untuk semua orang. Harga boleh telat semenit, tidak lebih. CDN yang harus kerja, jadi Frankfurt paling banyak dapat satu pertanyaan per menit, dan browser harus bertanya ke CDN tiap kali",
        hints: [
          "CDN dan browser butuh dua waktu yang beda",
          "Ada satu kata yang cuma untuk CDN. Untuk browser, bilang kalau salinan tidak pernah berlaku tanpa bertanya",
          "Cache-Control dengan s-maxage=60 dan max-age=0, dipisah koma",
        ],
      },
      {
        title: "Pesananku",
        prompt:
          "Halaman ini mendaftar pesanan siapa pun yang sedang login. Minggu lalu seorang pelanggan melihat pesanan orang lain. Tulis barisnya, supaya itu tidak terjadi lagi, dan menekan link-nya dua kali dalam semenit tidak dua kali pergi ke Frankfurt",
        hints: [
          "CDN tidak bisa membedakan pelanggan",
          "Bilang siapa yang boleh menyimpannya, dan berapa lama",
          "Cache-Control dengan private dan max-age semenit",
        ],
      },
      {
        title: "Pesanan yang hilang",
        prompt:
          "Tulis isi `order`. Dia mengirim `cake` sebagai JSON ke `/orders`, dengan header `Idempotency-Key`, karena server Sari mengenalnya. Kalau tidak ada yang menjawab, dia mencoba sekali lagi. Dia mengembalikan `Ordered`, atau `Try again later` kalau jawaban terakhirnya tidak ok atau tidak datang. `newKey()` membuat sebuah key",
        cases: [
          "server-nya rusak",
          "dua-duanya tidak ada yang menjawab",
          "langsung berhasil di percobaan pertama",
        ],
        hints: [
          "Ada dua hal beda yang bisa salah: tidak ada jawaban, dan jawaban yang buruk. Cuma yang pertama yang layak dikirim ulang",
          "Buat key-nya sekali, sebelum percobaan pertama. Taruh pengirimannya di function kecil, supaya percobaan kedua request-nya sama",
          "Coba kirim, tangkap, lalu kirim lagi dengan key yang sama. Kalau itu juga gagal, kembalikan Try again later. Kalau ada response, lihat ok",
        ],
      },
      {
        title: "Aplikasi baru",
        prompt:
          "Aplikasi baru Sari di https://app.sari.example juga mengirim pesanan ke server-nya, sebagai JSON dan dengan key. Browser mengetuk dulu. Tulis jawaban server-nya secara utuh",
        hints: [
          "Izinkan apa yang ditanyakan, untuk yang bertanya",
          "Baris status tanpa isi, satu baris untuk situsnya, dan satu baris untuk header-nya",
          "204, lalu Access-Control-Allow-Origin dengan alamat aplikasinya, lalu Access-Control-Allow-Headers dengan kedua header",
        ],
      },
      {
        title: "Jam dua belas siang",
        question:
          "Jam dua belas siang Sari mengganti harga kue lemon dan fotonya. Dia bertanya: siapa yang masih melihat harga lama, dan berapa lama? Kenapa tidak ada yang tersangkut di foto lama, padahal foto disimpan setahun? Dan sekarang, bisakah pelanggan melihat pesanan orang lain? Jawab dengan yang baru saja kamu atur.",
        sample:
          "Setelah semenit tidak ada lagi yang melihat harga lama. CDN di Jakarta menyimpan daftarnya 60 detik, dan browser bertanya ke situ tiap kali. Foto barunya punya nama baru. Halaman harga menunjuk ke nama itu, dan belum ada yang punya salinannya, jadi semua orang mengunduhnya sekali. Yang lama mungkin masih tergeletak setahun, tapi tidak ada halaman yang memintanya. Dan pesanan sekarang private: CDN tidak boleh menyimpannya, jadi dia tidak bisa memberikan pesananmu ke orang lain. Cuma browser-mu sendiri yang punya, selama semenit.",
      },
    ],
  },
}
