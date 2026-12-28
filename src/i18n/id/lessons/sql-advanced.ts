import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/sql-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

export const advanced: Pick<LessonTexts["paths"]["sql"]["lessons"], Slug> = {
  plan: {
    title: "Baca rencananya",
    summary: "Database memberi tahu bagaimana dia akan mencari",
    blocks: [
      {
        title: "Bagaimana, bukan apa",
        body: "Kamu menyebut apa yang kamu mau, dan database memutuskan cara mengambilnya. `EXPLAIN QUERY PLAN` di depan sebuah query menampilkan keputusan itu, bukan barisnya. `SCAN` artinya tabelnya dilewati baris demi baris. `SEARCH` artinya database melompat dulu ke satu tempat, di sini lewat index. Di Postgres dan MySQL namanya `EXPLAIN`. Di sana scan disebut Seq Scan atau ALL.",
      },
      {
        title: "Di atas enam puluh",
        question:
          "10.000 pesanan yang sama, dengan index yang sama di `customer_id`. Query ini menghasilkan 666 pesanan. Berapa yang dibaca database untuk itu?",
        options: [
          "666, karena segitu yang dihasilkan",
          "20, karena segitu pesanan satu pelanggan",
          "10.000, dan sebagian besar dibuang",
          "Tidak ada, cukup index-nya saja",
        ],
        why: "Rencananya bilang `SCAN`. Index-nya terurut menurut pelanggan dan tidak tahu apa-apa tentang total, jadi tidak ada tempat untuk melompat. Banyaknya hasil tidak menunjukkan berapa yang dibaca.",
      },
      {
        title: "Padahal index-nya ada",
        question:
          "Sekarang ada index di `day`. Seseorang mau pesanan bulan Maret, tapi rencananya tetap `SCAN`. Kenapa?",
        options: [
          "Index-nya terurut menurut `day`, sedangkan query-nya menanyakan hasil olahan dari `day`",
          "Index cuma bisa dipakai dengan `=` pada angka bulat, sedangkan tanggal itu teks",
          "Pesanan bulan Maret terlalu banyak untuk index",
          "Index-nya masih baru, dan database belum terbiasa",
        ],
        why: "`substr(day, 1, 7)` mengambil 7 huruf pertama, dan database tidak tahu bahwa urutannya tetap sama. Jadi itu dihitung untuk setiap baris. Biarkan kolomnya sendirian di satu sisi perbandingan, dan index-nya bisa dipakai.",
      },
      {
        title: "Maret, tapi cepat",
        prompt:
          "Ada berapa pesanan di bulan Maret 2026, dan berapa total uangnya? Tampilkan kedua angka itu dalam satu baris. Index di `day` sudah ada, jadi tulis dengan cara yang bisa memakainya",
        cases: ["beberapa hari di bulan Maret totalnya lain"],
        work: "10.000 pesanan",
        hints: [
          "Maret itu satu potongan dari daftar tanggal yang terurut. Mulainya di mana, dan berakhir di mana?",
          "Function apa pun yang membungkus `day` membuat index-nya tidak terpakai lagi",
          "Dua perbandingan dengan AND: mulai '2026-03-01', dan sebelum '2026-04-01'",
        ],
      },
      {
        title: "Apakah scan itu buruk",
        question: "Rencananya bilang `SCAN`. Perlu diperbaiki?",
        groups: ["Perbaiki", "Biarkan"],
        items: [
          {
            text: "Halaman depan setiap pengunjung mencari satu kupon di tabel berisi 2 juta",
            why: "Yang dibutuhkan satu baris, yang dibaca 2 juta, untuk setiap pengunjung",
          },
          {
            text: "Malam hari sebuah program menjumlahkan semua pesanan yang pernah ada",
            why: "Semua baris memang dibutuhkan, jadi tidak ada yang bisa dilompati",
          },
          {
            text: "Daftar 34 provinsi, disaring menurut pulau",
            why: "Semuanya muat dalam satu kali baca. Index cuma jadi jalan memutar",
          },
          {
            text: "Aplikasi HP menanyakan pesan baru setiap 5 detik, dari 8 juta",
            why: "Yang diambil cuma beberapa baris, dan itu terjadi sepanjang hari untuk semua orang",
          },
          {
            text: "98 dari 100 pesanan sudah dibayar, dan sebuah program mengekspor semuanya yang sudah dibayar, lengkap dengan semua kolom",
            why: "Hampir semua baris dibutuhkan. Mendatanginya satu per satu lewat index malah lebih lama daripada langsung membaca",
          },
        ],
        hint: "Dari baris yang dibaca, berapa yang benar-benar dibutuhkan, dan seberapa sering query-nya jalan?",
      },
    ],
  },
  "index-order": {
    title: "Dua kolom, satu index",
    summary: "Kolom pertama menentukan index itu berguna untuk apa",
    blocks: [
      {
        title: "Kota dulu, baru nama",
        body: "Index boleh punya lebih dari satu kolom, dan urutannya penting. Bayangkan kartu yang diurutkan menurut kota, dan di dalam satu kota menurut nama. Semua orang Bandung berkumpul, dan Budi dari Bandung juga gampang ditemukan. Tapi semua yang bernama Budi tersebar di seluruh laci. Jadi taruh duluan kolom yang dibandingkan dengan `=`. Kolom yang pakai rentang, seperti `day > ...`, ditaruh setelahnya.",
      },
      {
        title: "Mana yang bisa dilompati",
        question:
          "Ada satu index di `orders`: `(customer_id, day)`. Mana yang bisa langsung melompat ke barisnya dengan index itu?",
        groups: ["Melompat", "Baca semua"],
        items: [
          {
            text: "`WHERE customer_id = 42`",
            why: "Kolom pertama saja sudah cukup. Semua kartu milik 42 bersebelahan",
          },
          {
            text: "`WHERE day = '2026-03-03'`",
            why: "Hari itu bisa ada di bagian milik setiap pelanggan. Beberapa database bisa meloncat dari bagian ke bagian, tapi jangan mengandalkannya",
          },
          {
            text: "`WHERE day > '2026-03-01' AND customer_id = 42`",
            why: "Urutan menulis syaratnya tidak berpengaruh. Kedua kolomnya ada",
          },
          {
            text: "`WHERE customer_id > 0 AND day = '2026-03-03'`",
            why: "Syarat pertamanya cocok untuk semua orang, jadi semua kartu tetap dilewati",
          },
          {
            text: "`WHERE customer_id = 42 ORDER BY day`",
            why: "Di dalam satu pelanggan kartunya sudah urut tanggal, jadi tidak ada lagi yang perlu diurutkan",
          },
        ],
        hint: "Bayangkan kartunya. Apakah yang kamu butuhkan letaknya bersebelahan?",
      },
      {
        title: "Pesanan Desember yang belum lunas",
        prompt:
          "Setiap pagi toko mau tahu berapa pesanan bulan Desember yang masih `open`. Query-nya ada di bawah. Dari 10.000 pesanan, 200 masih `open`, dan sekitar 850 dari bulan Desember. Buat satu index yang memakai kedua kolom sebaik mungkin",
        work: "10.000 pesanan",
        hints: [
          "Salah satunya harus sama persis, yang satunya lagi sebuah rentang",
          "Urutan syarat di WHERE tidak berarti apa-apa. Kalau rentangnya duluan di index, pesanan yang `open` tersebar di seluruh bulan Desember",
          "CREATE INDEX pada orders, dengan status lalu day di dalam kurung",
        ],
      },
      {
        title: "Sudah terurut",
        prompt:
          "Query di bawah menampilkan lima pesanan terbesar yang masih `open`. Sekarang database mencari semua yang `open` lalu mengurutkannya, cuma untuk mengambil lima. Dengan index yang tepat, database bisa mulai dari yang terbesar dan berhenti setelah lima. Buat index itu",
        work: "10.000 pesanan",
        hints: [
          "Di antara yang `open`, kartunya harus diurutkan bagaimana supaya lima yang pertama langsung jadi jawabannya?",
          "Index bisa dibaca dari dua ujung, jadi terbesar duluan bukan masalah",
          "Kolom yang pakai = duluan, lalu kolom di ORDER BY",
        ],
      },
      {
        title: "Tabelnya tidak dibuka",
        question:
          "Dengan index `(customer_id, day)`, rencana ini bilang `COVERING INDEX`. Apa artinya?",
        options: [
          "Index-nya mencakup semua pelanggan di tabel, jadi tidak ada yang terlewat",
          "Semua yang dibutuhkan query sudah ada di kartunya",
          "Index-nya tertutup oleh index lain yang dipakai duluan",
          "Database membuat index ini sendiri, khusus untuk query ini",
        ],
        why: "Tanggalnya sudah tertulis di kartu. Kalau kamu minta `total` juga, setiap barisnya harus didatangi lagi. Di Postgres ini namanya Index Only Scan, dan baris yang baru saja berubah tetap dilihat. Satu alasan lagi untuk cuma meminta kolom yang kamu butuhkan.",
      },
      {
        title: "Kelebihan satu index",
        question:
          "Sebuah tabel punya tiga index: `(customer_id)`, `(customer_id, day)` dan `(day)`. Setiap insert harus memperbarui ketiganya. Mana yang bisa dibuang tanpa membuat query jadi lambat?",
        options: [
          "`(day)`, karena yang kedua sudah berisi tanggal",
          "`(customer_id, day)`, karena dua lainnya sudah punya kedua kolom itu",
          "Tidak ada, ketiganya berbeda",
          "`(customer_id)`, karena yang kedua dimulai dengan kolom itu",
        ],
        why: "Semua yang bisa kamu cari lewat `(customer_id)` bisa dicari lewat `(customer_id, day)` juga. Sebaliknya tidak bisa: dua index terpisah tidak terurut menurut pasangannya, dan tanggal di index kedua cuma urut di dalam satu pelanggan.",
      },
    ],
  },
  "next-page": {
    title: "Halaman berikutnya",
    summary: "OFFSET membaca semua yang dilewatinya",
    blocks: [
      {
        title: "Lewati, lewati, lewati",
        body: "Daftar berisi ribuan baris ditampilkan per halaman. `LIMIT 3 OFFSET 6` melewati enam baris dan memberi tiga berikutnya. Berhasil, tapi melewati itu tidak gratis: database tidak tahu baris ke-7 ada di mana, jadi enam yang pertama dilewati satu per satu lalu dibuang. Di halaman 2 tidak ada yang sadar. Di halaman 500, database membaca 500 halaman untuk menampilkan satu.",
      },
      {
        title: "Yang ini sudah pernah muncul",
        question:
          "Kamu membaca halaman 1 berisi pesanan terbaru. Sambil kamu membaca, masuk dua pesanan baru. Lalu kamu minta halaman 2, pakai `OFFSET`. Apa yang kamu lihat?",
        options: [
          "Persis lanjutan dari halaman 1",
          "Dua terakhir dari halaman 1 muncul lagi, di paling atas",
          "Dua pesanan yang baru masuk",
          "Ada dua pesanan yang hilang di antara kedua halaman",
        ],
        why: "`OFFSET` menghitung dari atas, dan bagian atasnya bergeser dua. Kalau ada pesanan yang dihapus, kejadiannya terbalik: ada yang terlewat tanpa kamu tahu. Jadi bukan cuma lambat, hasilnya juga tidak selalu benar.",
      },
      {
        title: "Lanjut dari sini",
        prompt:
          "Jangan menghitung, ingat saja tadi sampai mana. Daftarnya menampilkan pesanan terbaru duluan, menurut `id`. Yang terakhir di layar adalah pesanan dengan `id` di dalam `?`. Tampilkan `id` dan `day` dari lima berikutnya",
        cases: ["beberapa pesanan sudah dihapus, dan yang terakhir tadi 200"],
        work: "10.000 pesanan",
        hints: [
          "Yang berikutnya lebih lama. Artinya id-nya bagaimana?",
          "Dengan syarat pada id, database bisa melompat ke situ. OFFSET tidak dibutuhkan",
          "WHERE id-nya lebih kecil dari ?, lalu ORDER BY dan LIMIT",
        ],
      },
      {
        title: "Kalau ada dua yang sama",
        body: "Kalau diurutkan menurut hari, satu kolom tidak cukup: ada 27 pesanan di hari yang sama, dan halamannya bisa berakhir di tengah-tengahnya. Jadi urutkan juga dengan kolom kedua yang tidak pernah sama, dan ingat dua-duanya.\n\nSQL bisa membandingkan pasangan. `(day, id) < ('2026-03-03', 1675)` artinya hari yang lebih awal, atau hari yang sama dengan id yang lebih kecil. MySQL lambat dengan pasangan. Di sana tulis lengkap dengan `OR`.",
      },
      {
        title: "Yang paling besar",
        prompt:
          "Daftar ini menaruh `total` terbesar di atas, dan kalau totalnya sama, `id` terbesar duluan. Sudah ada index di `(total, id)`, jadi tidak perlu diurutkan lagi. Yang terakhir di layar punya total dan id di dua `?` itu. Tampilkan `id` dan `total` dari lima berikutnya",
        cases: [
          "index-nya sudah tidak ada",
          "halamannya berakhir di pesanan terakhir yang totalnya 64",
        ],
        work: "10.000 pesanan",
        hints: [
          "Yang muncul setelahnya: total yang lebih kecil, atau total yang sama dengan id yang lebih kecil",
          "Bandingkan pasangannya sekaligus, dengan urutan yang sama seperti waktu mengurutkan",
          "WHERE (total, id) < (?, ?), lalu ORDER BY yang dua-duanya menurun",
        ],
      },
    ],
  },
  "ask-once": {
    title: "Tanya sekali saja",
    summary:
      "Seratus query cepat itu lambat, dan satu join bisa menghitung dua kali",
    blocks: [
      {
        title: "Cepat, seratus kali",
        body: "Sebuah halaman menampilkan 50 pesanan dengan nama pelanggannya. Kodenya meminta daftar pesanan, lalu di dalam loop menanyakan pelanggannya satu per satu. Di database, setiap query hampir tidak makan waktu. Tapi masing-masing juga harus bolak-balik ke server, satu setelah yang lain. Tidak ada yang mencolok di daftar query lambat, tapi halamannya tetap lambat. Ini namanya masalah N+1.",
        code: "SELECT * FROM orders\nORDER BY id DESC LIMIT 50\n\nlalu, untuk setiap pesanan:\n  SELECT name FROM customers\n  WHERE id = 1\n  SELECT name FROM customers\n  WHERE id = 3\n  ...",
      },
      {
        title: "Hitung perjalanannya",
        question:
          "Sebuah halaman menampilkan 40 pesanan. Untuk masing-masing, kodenya menanyakan pelanggannya, lalu isi pesanannya. Sekali bolak-balik ke database butuh 5 milidetik. Berapa total waktu yang habis di jalan?",
        options: [
          "10 milidetik, karena pertanyaannya cuma dua jenis",
          "Sekitar 200 milidetik",
          "15 milidetik, satu untuk setiap tabel",
          "Sekitar 400 milidetik",
        ],
        why: "Satu untuk daftarnya, lalu 40 dikali dua: 81 perjalanan masing-masing 5 milidetik. Dengan join, atau dengan satu query per tabel, cukup satu atau tiga perjalanan, untuk 40 pesanan maupun 400.",
      },
      {
        title: "Sekaligus",
        prompt:
          "Ganti loop itu dengan satu query. Untuk tiga pesanan terbaru, tampilkan `id`-nya, nama pelanggannya, dan berapa eksemplar buku di dalamnya. Yang terbaru di atas, dan pesanan yang lebih baru punya `id` yang lebih besar",
        cases: ["ada pesanan baru berisi tiga jenis buku"],
        hints: [
          "Tiga tabel: pesanannya, siapa yang memesan, dan apa isinya",
          "Setelah join, pesanan yang isinya dua baris muncul dua kali, jadi kamu butuh satu tumpukan per pesanan",
          "Dua join, GROUP BY id dan nama, SUM dari quantity, lalu ORDER BY dan LIMIT",
        ],
      },
      {
        title: "Belanja Ana kebanyakan",
        question:
          "Tiga pesanan Ana nilainya 20, 24 dan 7, jadi totalnya 51. Di sini tertulis 71. Kelebihan 20 itu dari mana?",
        options: [
          "Pesanan 1 isinya dua baris, jadi totalnya masuk dua kali",
          "`SUM` menambahkan quantity ke uangnya kalau dua-duanya ada di satu query",
          "Ada pesanan orang lain di tumpukannya, karena id-nya cocok",
          "Harganya naik sejak dia memesan, dan yang dipakai harga baru",
        ],
        why: "Join-nya membuat satu baris untuk setiap isi pesanan. Pesanan 1 punya dua, dan di masing-masing baris itu ada angka 20. Jumlah eksemplarnya benar, karena setiap isi cuma muncul sekali. Menjumlahkan sesuatu dari sisi yang berulang hasilnya selalu kelebihan.",
      },
      {
        title: "Satu tumpukan dulu",
        body: "Jalan keluarnya: buat satu baris per pesanan sebelum di-join. `WITH` memberi nama pada sebuah query, dan setelah itu kamu bisa memakainya seperti tabel. Di sini `per_order` punya satu baris untuk setiap pesanan, jadi join-nya tidak mengulang apa pun. Query yang panjang juga jadi lebih enak dibaca, karena bisa diikuti dari atas ke bawah.",
      },
      {
        title: "Dua angka yang benar",
        prompt:
          "Untuk setiap pelanggan yang pernah memesan, tampilkan `customer_id`-nya, total nilai pesanannya, dan berapa eksemplar yang dia beli. Sebuah pesanan bisa saja masih kosong, dan totalnya tetap dihitung",
        cases: [
          "Citra punya pesanan yang masih kosong",
          "Budi dapat diskon untuk tiga jenis buku, dan ada dua pesanan yang nilainya sama",
        ],
        hints: [
          "Eksemplarnya dari isi pesanan, uangnya dari pesanan. Cuma satu dari keduanya yang boleh berulang karena join",
          "Buat dulu satu baris per pesanan dengan jumlah eksemplarnya, seperti di langkah sebelumnya. Lalu jumlahkan per pelanggan. Dan join mana yang menyimpan pesanan tanpa isi?",
          "WITH per_order, LEFT JOIN ke orders, GROUP BY pelanggannya, dan SUM kedua kolomnya",
        ],
      },
    ],
  },
  windows: {
    title: "Detailnya tetap ada",
    summary: "Window function menjumlahkan tanpa menghilangkan barisnya",
    blocks: [
      {
        title: "Lihat sekelilingmu",
        body: "`GROUP BY` meringkas satu tumpukan jadi satu baris, dan pesanan satu per satunya hilang. Kadang kamu mau dua-duanya: setiap pesanan, dan di sebelahnya total belanja pelanggan itu. Itu window function. `OVER` menyebut baris mana yang dilihat, dan `PARTITION BY` membatasinya ke baris dengan pelanggan yang sama. Semua baris tetap ada, dan hasilnya ditulis di sebelahnya.",
      },
      {
        title: "Yang termahal dari penulisnya",
        prompt:
          "Tampilkan judul, penulis dan harga setiap buku, dan di sebelahnya harga tertinggi dari semua buku karya penulis itu",
        cases: ["Stoker punya buku kedua"],
        hints: [
          "Keenam bukunya harus tetap ada, jadi tidak pakai GROUP BY",
          "Yang dicari yang terbesar, dan yang dilihat cuma buku dari penulis yang sama",
          "MAX(price), lalu OVER dengan PARTITION BY author di dalam kurungnya",
        ],
      },
      {
        title: "Pertama, kedua, ketiga",
        body: "`RANK()` memberi setiap baris sebuah peringkat, dan `ORDER BY` di dalam `OVER` menentukan peringkatnya menurut apa. Dua baris yang sama nilainya berbagi peringkat. `ROW_NUMBER()` tidak pernah berbagi, salah satunya dipilih duluan begitu saja. `WHERE` jalan sebelum peringkatnya diketahui. Jadi untuk memilih menurut peringkat, masukkan query-nya ke dalam `WITH`, lalu tanyakan dari luar. Tambahkan `PARTITION BY`, dan setiap kelompok punya peringkat pertamanya sendiri.",
      },
      {
        title: "Yang terbaik dari masing-masing",
        prompt:
          "Tampilkan pesanan terbesar setiap pelanggan: `customer_id`, `id` pesanannya, dan `total`-nya. Kalau seseorang punya dua pesanan yang sama-sama terbesar, tampilkan dua-duanya",
        cases: ["Budi punya dua pesanan senilai 15"],
        hints: [
          "Beri dulu setiap pesanan peringkat di antara pesanan pelanggan yang sama, lalu simpan yang peringkat pertama saja",
          "WHERE di query yang sama tidak bisa melihat peringkatnya. Di query yang membungkusnya, bisa",
          "WITH ranked AS, dengan RANK() OVER (PARTITION BY pelanggannya ORDER BY totalnya, menurun), lalu WHERE place = 1",
        ],
      },
      {
        title: "Total berjalan",
        prompt:
          "Pemilik toko mau melihat uangnya bertambah, pesanan demi pesanan. Tampilkan `id`, `total`, dan jumlah semua pesanan sampai dengan yang ini, menurut `id`. Dengan ORDER BY di dalam `OVER`, SUM menjumlahkan dari baris pertama sampai baris ini, dan baris yang nilainya seri dijumlahkan sekaligus",
        cases: [
          "ada index di total, dan ada pesanan yang dicatat untuk hari yang lebih awal",
          "ada satu pesanan lagi, di hari yang sama dengan yang terakhir",
        ],
        hints: [
          "Ini satu barisan panjang berisi pesanan, jadi tidak ada yang perlu di-PARTITION",
          "SUM-nya sama seperti tadi, tapi sekarang urutan barisnya penting",
          "SUM(total) OVER, dengan ORDER BY id di dalam kurungnya",
        ],
      },
      {
        title: "Dua langkah berurutan",
        prompt:
          "Siapa yang belanjanya paling banyak? Tampilkan setiap `customer_id` yang pernah memesan, total belanjanya, dan peringkatnya. Itu dua langkah, dan `WITH` bisa memuat dua-duanya: tulis koma setelah query pertama, lalu nama query yang kedua. Yang kedua bisa membaca dari yang pertama",
        cases: ["dua pelanggan belanjanya sama"],
        hints: [
          "Buat dulu satu baris per pelanggan dengan totalnya. Baru setelah itu ada yang bisa diberi peringkat",
          "Query kedua membaca dari nama query pertama, seperti dari sebuah tabel",
          "WITH spent AS, sebuah SUM dengan GROUP BY, koma, lalu query dari spent dengan RANK() OVER (ORDER BY uangnya, menurun)",
        ],
      },
      {
        title: "Ringkas atau simpan",
        question:
          "Pertanyaan ini butuh apa: satu baris untuk seluruh kelompok, atau semua baris dengan sesuatu di sebelahnya?",
        groups: ["GROUP BY", "OVER"],
        items: [
          {
            text: "Berapa belanja setiap kota?",
            why: "Satu baris per kota sudah menjawab semuanya. Tidak ada yang menanyakan pesanan satu per satu",
          },
          {
            text: "Setiap pesanan, dan berapa bagiannya dari penjualan hari itu",
            why: "Semua pesanan muncul di hasilnya, dan masing-masing butuh angka tentang harinya",
          },
          {
            text: "Tiga buku termurah dari setiap penulis",
            why: "Kamu butuh peringkat di dalam satu penulis, lalu bukunya sendiri",
          },
          {
            text: "Pelanggan mana yang memesan lebih dari lima kali?",
            why: "Kamu menghitung, lalu pelanggannya ikut atau tidak",
          },
          {
            text: "Penjualan setiap bulan, di sebelah bulan sebelumnya",
            why: "Sebuah baris harus melihat baris sebelumnya, dan semua bulannya tetap ada",
          },
        ],
        hint: "Apakah barisnya satu per satu masih harus muncul di hasilnya?",
      },
    ],
  },
  "lost-update": {
    title: "Di saat yang sama",
    summary: "Baca, hitung, tulis lagi, dan perubahan orang lain hilang",
    blocks: [
      {
        title: "Dua-duanya melihat lima",
        body: "Dua orang menjual buku yang sama di detik yang sama. Kodenya membaca stok, menguranginya satu, lalu menulis angka barunya. Dua-duanya membaca 5, dan dua-duanya menulis 4. Dua buku sudah pergi, tapi menurut database satu. Tidak ada error, tidak ada apa-apa di log. Ini namanya lost update. Di browsermu cuma ada satu SQLite tanpa orang lain, jadi ini gambar, bukan hasil sungguhan.",
      },
      {
        title: "Kan sudah pakai transaction",
        question:
          "Rekan kerjamu menaruh membaca dan menulisnya di antara `BEGIN` dan `COMMIT`. Di Postgres dan MySQL dengan pengaturan bawaannya, apa yang berubah?",
        code: "Ana                Budi\nBEGIN\n                   BEGIN\nbaca stok: 5\n                   baca stok: 5\ntulis 4\nCOMMIT\n                   tulis 4\n                   COMMIT",
        options: [
          "Tidak ada. Dua-duanya tetap membaca 5, dan yang terakhir menulis yang menang",
          "Budi tidak bisa membaca stoknya sebelum Ana selesai, jadi dia membaca 4",
          "`COMMIT` Budi gagal, karena barisnya berubah sejak dia membacanya",
          "Database melihat ada dua penjualan, lalu menjadikannya 3",
        ],
        why: "Semua atau tidak sama sekali itu beda dengan satu per satu. Membaca biasa tidak menahan siapa pun, jadi Budi menulis hasil hitungan dari angka yang sudah basi. Seberapa jauh transaction melindungimu dari orang lain itu sebuah pengaturan, dan itu pelajaran berikutnya.",
      },
      {
        title: "Sebutkan perubahannya",
        prompt:
          "Jual satu eksemplar buku yang `id`-nya ada di `?`. Jangan menulis angkanya, sebutkan apa yang harus berubah, supaya dua penjualan sekaligus dua-duanya terhitung. Dan kalau sudah habis, tidak boleh ada yang berubah",
        cases: [
          "bukunya Dracula, dan itu sudah habis",
          "bukunya Emma, sisanya 5",
        ],
        hints: [
          "Database bisa menghitungnya sendiri, dari berapa pun stoknya saat itu",
          "Mengecek stok dulu dengan SELECT membuka celah yang sama. Pengecekannya bisa ditaruh di mana lagi?",
          "SET stock jadi stock - 1, WHERE id-nya ? AND stoknya di atas 0",
        ],
      },
      {
        title: "Berhasil atau tidak",
        question:
          "Dua orang membeli eksemplar terakhir di saat yang sama, dua-duanya dengan `UPDATE` tadi. Dari mana aplikasinya tahu siapa yang dapat?",
        options: [
          "Salah satunya dapat error, karena bukunya sudah habis",
          "Aplikasinya membaca stoknya sekali lagi, lalu melihat apakah berkurang",
          "Database menyebut berapa baris yang berubah",
          "Tidak bisa tahu, jadi minta maafnya belakangan",
        ],
        why: "Kalau satu baris berubah, bukunya milikmu. Kalau nol, bukan. Yang kedua menunggu yang pertama, melihat barisnya sekali lagi, dan stoknya sudah 0, jadi tidak ada yang cocok dengan `WHERE`-nya. Itu bukan error, jadi aplikasinya harus melihat angka itu. Kalau stoknya dibaca lagi, yang terlihat bisa saja penjualan orang lain.",
      },
      {
        title: "Ada yang lebih cepat",
        prompt:
          "Dua orang mengedit halaman yang sama selama beberapa menit, jadi cara seperti stok dikurangi satu tidak bisa dipakai. Halamannya punya `version`. Simpan teks barunya dan naikkan versinya satu, tapi cuma kalau versinya masih sama dengan yang kamu buka. Tanda `?` berisi `body` yang baru, `id`, dan versi yang kamu buka, dengan urutan itu",
        cases: [
          "halamannya nomor 2, dan yang kamu buka versi 7",
          "orang lain sudah menyimpannya duluan",
        ],
        hints: [
          "Kalau ada yang menyimpan di tengah-tengah, versinya bukan lagi yang tadi kamu buka",
          "Kalau begitu tidak boleh ada baris yang cocok, dan aplikasinya bisa bilang ada yang lebih cepat",
          "SET body dan version + 1, WHERE id AND version sama dengan dua ? yang terakhir",
        ],
      },
      {
        title: "Bisa hilang atau tidak",
        question:
          "Dua yang seperti ini jalan di saat yang sama. Bisakah sebuah perubahan hilang?",
        groups: ["Bisa hilang", "Tetap aman"],
        items: [
          {
            text: "`UPDATE posts SET likes = likes + 1 WHERE id = 9`",
            why: "Database menambah dari angka yang ada, dan mengerjakan yang kedua setelah yang pertama",
          },
          {
            text: "Aplikasinya membaca 10 like, lalu mengirim `SET likes = 11`",
            why: "Angkanya dihitung sebelum perubahan yang satunya masuk",
          },
          {
            text: "Dua-duanya menambah baris dengan `INSERT INTO likes`, dan halamannya menghitung baris",
            why: "Tidak ada yang menimpa apa pun. Dua baris berarti dua like",
          },
          {
            text: "Sebuah form memuat seluruh alamat, kamu mengganti jalannya, dan semua isian disimpan",
            why: "Nomor telepon yang lama ikut ditulis lagi, padahal mungkin baru saja diganti orang lain",
          },
          {
            text: "`UPDATE seats SET buyer = 7 WHERE id = 3 AND buyer IS NULL`",
            why: "Yang kedua menemukan kursi yang sudah ada pembelinya, jadi tidak ada lagi yang cocok",
          },
        ],
        hint: "Apakah yang ditulis bergantung pada sesuatu yang dibaca sebelumnya?",
      },
    ],
  },
  isolation: {
    title: "Yang dilihat orang lain",
    summary: "Isolation menentukan perubahan siapa saja yang kamu lihat",
    blocks: [
      {
        title: "Sendirian, atau hampir",
        body: "Selama transaction-mu jalan, orang lain terus menyimpan. Apakah kamu melihatnya? Itu ditentukan isolation. Dengan Read Committed, setiap query melihat apa yang tersimpan saat itu. Dengan Repeatable Read, kamu terus melihat data seperti di query pertamamu. Bawaan Postgres yang pertama, bawaan MySQL yang kedua. Di SQLite cuma satu transaction yang bisa menulis dalam satu waktu, jadi keduanya tidak bisa ditunjukkan sungguhan di sini.",
        code: "Read Committed\n\npemilik            Budi\nBEGIN\nbelum lunas: 51\n                   bayar 12\n                   COMMIT\nbelum lunas: 39\nCOMMIT",
      },
      {
        title: "Satu saat yang sama",
        prompt:
          "Sebuah laporan menanyakan yang belum lunas, lalu yang sudah dibayar. Di tengah-tengahnya Budi membayar 12, dan sekarang 12 itu masuk di dua-duanya. Tapi satu query selalu melihat satu saat yang sama, juga dengan Read Committed. Tampilkan dua-duanya dalam satu baris: yang belum lunas, dan yang sudah dibayar. `CASE WHEN paid_on IS NULL THEN total ELSE 0 END` isinya total untuk pesanan yang belum lunas, dan 0 untuk yang lain",
        cases: ["Budi sudah membayar"],
        hints: [
          "Setiap pesanan masuk di salah satu dari dua angka itu. Angka yang satunya dapat 0",
          "Kamu butuh dua SUM bersebelahan, tanpa WHERE, karena kalau tidak separuh pesanannya hilang",
          "SUM membungkus CASE dari soal, lalu SUM kedua yang total dan 0-nya bertukar tempat",
        ],
      },
      {
        title: "Harus ada yang jaga",
        body: "Toko ini punya satu aturan: harus selalu ada yang jaga. Ana mengecek: ada Budi, jadi dia boleh pulang. Di saat yang sama Budi mengecek: ada Ana, jadi dia boleh pulang. Yang dilihat masing-masing benar, dan mereka mengubah baris yang berbeda. Jadi tidak ada yang tertimpa, tapi tetap saja tidak ada yang tersisa. Ini namanya write skew. Lagi-lagi cuma gambar, karena butuh dua orang.",
      },
      {
        title: "Apa yang mencegahnya",
        question:
          "Mana yang memastikan selalu ada yang jaga, bahkan kalau dua-duanya menekan tombol pulang di saat yang sama?",
        options: [
          "Repeatable Read, karena dua-duanya jadi terus melihat dua orang",
          "Mengecek sekali lagi, tepat sebelum menyimpan",
          "Aturan `UNIQUE` pada nama orang yang ada di toko",
          "Serializable, yang hasilnya seperti kalau mereka jalan bergantian",
        ],
        why: "Kalau bergantian, siapa pun yang duluan, tokonya tidak akan kosong. Jadi dengan Serializable salah satunya dapat error. Aplikasinya menangkap error itu dan mencoba lagi, lalu melihat tidak ada orang lain. Repeatable Read meloloskan dua-duanya di Postgres dan MySQL, karena mereka mengubah baris yang berbeda. Serializable lebih lambat dan butuh percobaan ulang, jadi bukan bawaannya.",
      },
      {
        title: "Seberapa sendirian",
        question:
          "Database-nya jalan dengan Read Committed, seperti bawaan Postgres. Cukup atau tidak di sini?",
        groups: ["Cukup", "Kurang"],
        items: [
          {
            text: "`SET stock = stock - 1` untuk satu buku yang terjual",
            why: "Satu perintah yang menghitung sendiri. Yang kedua menunggu dan memakai angka barunya",
          },
          {
            text: "Hitung pemesanan sebuah ruangan, lalu tambah satu kalau belum sampai 20",
            why: "Dua orang bisa sama-sama menghitung 19 sebelum salah satu pemesanannya masuk",
          },
          {
            text: "Tampilkan daftar buku di sebuah halaman",
            why: "Cuma satu query, dan buku yang masuk sesaat kemudian bukan masalah",
          },
          {
            text: "Laporan tahunan dengan sepuluh query yang harus cocok jumlahnya",
            why: "Setiap query melihat waktu yang berbeda, jadi bagian-bagiannya bisa tidak cocok",
          },
          {
            text: "Dua orang mendaftar dengan username yang sama, dan ada aturan `UNIQUE`",
            why: "Aturan itu dicek untuk setiap baris yang masuk, apa pun pengaturannya",
          },
        ],
        hint: "Apakah ada keputusan yang dibuat dari sesuatu yang sementara itu bisa diubah orang lain?",
      },
      {
        title: "Kelas berisi 21",
        question:
          "Sebuah kelas punya 20 tempat. Kodenya menghitung pendaftar di dalam transaction, lalu menambah satu kalau belum sampai 20. Semuanya jalan dengan Read Committed. Tadi malam 21 orang berhasil masuk, dan tidak ada error. Jelaskan ke rekan kerjamu bagaimana itu bisa terjadi, dan sebutkan satu cara mencegahnya. Apa kekurangan caramu?",
        sample:
          "Dua orang mendaftar di saat yang sama. Kedua transaction-nya menghitung 19, karena baris yang satunya belum tersimpan, dan dua-duanya mengira masih ada tempat. Masing-masing menambah barisnya sendiri, jadi tidak ada yang tertimpa, dan database tidak tahu aturan kita tentang 20. Kita bisa menyimpan sisa tempat di kelasnya, lalu memulai transaction-nya dengan UPDATE courses SET places = places - 1 WHERE id = 4 AND places > 0. Pendaftarnya baru ditambahkan kalau ada baris yang berubah. Yang kedua menunggu, dan dapat 0 baris yang berubah kalau sudah penuh. Kekurangannya, semua yang mendaftar di kelas itu saling menunggu sebentar, dan kita harus menjaga angkanya tetap benar kalau ada yang batal. Serializable juga bisa, tapi kodenya harus menangkap error-nya dan mencoba lagi.",
      },
    ],
  },
  locks: {
    title: "Tunggu giliranmu",
    summary: "Baris yang diubah terkunci sampai COMMIT",
    blocks: [
      {
        title: "Barisnya sedang dipakai",
        body: "Kalau sebuah transaction mengubah sebuah baris, baris itu dipegangnya sampai selesai. Orang lain yang mau mengubah baris yang sama harus menunggu. Yang membaca tidak menunggu, mereka melihat versi lamanya.\n\nKalau kamu mau memegang sebuah baris sebelum mengubahnya, Postgres dan MySQL punya `SELECT ... FOR UPDATE`. SQLite tidak punya: di sana cuma satu yang bisa menulis dalam satu waktu, di seluruh database. Jadi yang di sini urutan kejadian, bukan hasil sungguhan.",
        code: "Ana                Budi\nBEGIN\nubah pesanan 5\n                   ubah pesanan 5\n                   (menunggu)\nCOMMIT\n                   (lanjut)",
      },
      {
        title: "Pembayaran yang lambat",
        question:
          "Membeli buku jalannya begini: `BEGIN`, kurangi stoknya satu, minta uangnya ke bank, `COMMIT`. Hari ini bank butuh 8 detik. Apa yang dirasakan orang lain yang mau buku yang sama?",
        options: [
          "Tidak ada, karena masing-masing punya transaction sendiri",
          "Mereka langsung dapat error, dan harus menekan tombolnya lagi",
          "Mereka tidak bisa melihat bukunya sampai bank menjawab",
          "Pembelian mereka menggantung sampai yang pertama selesai",
        ],
        why: "Baris berisi stoknya dipegang selama 8 detik penuh, dan semua yang membeli buku itu mengantre. Jadi buat transaction-nya singkat, dan jangan pernah menunggu sesuatu di luar database selama masih terbuka.",
      },
      {
        title: "Silakan duluan, kamu saja",
        body: "Ana mengirim saldo dari kartu tokonya ke Budi, dan di saat yang sama Budi mengirim ke Ana. Transaction Ana memegang kartu 1 dan mau kartu 2. Punya Budi memegang kartu 2 dan mau kartu 1. Dua-duanya tidak bisa lanjut, dan menunggu tidak membantu. Itu deadlock. Database menyadarinya, menghentikan salah satunya dengan error, dan yang lain bisa lanjut.",
        code: "Ana                Budi\nBEGIN\n                   BEGIN\nubah kartu 1\n                   ubah kartu 2\nmau kartu 2\n(menunggu)\n                   mau kartu 1\n                   (menunggu)",
      },
      {
        title: "Jangan sampai terulang",
        question:
          "Ini sekarang terjadi beberapa kali seminggu. Apa yang menghentikannya, tanpa membuat semuanya lebih lambat?",
        options: [
          "Selalu ubah dulu kartu dengan `id` terkecil, siapa pun yang memberi",
          "Pakai satu transaction untuk setiap `UPDATE`",
          "Biarkan dua-duanya menunggu lebih lama sebelum menyerah",
          "Baca dulu kedua kartunya sebelum mengubah salah satunya",
        ],
        why: "Kalau semua orang mulai dari kartu 1, yang kedua sudah menunggu di situ dan tidak memegang apa pun yang dibutuhkan yang pertama. Kalau dipecah, saldonya bisa hilang lagi di tengah jalan. Dan tetap tangkap error-nya lalu coba lagi, karena di aplikasi besar selalu ada yang lolos.",
      },
      {
        title: "Di dalam atau di luar",
        question:
          "Seseorang membeli tiket. Mana yang harus ada di antara `BEGIN` dan `COMMIT`?",
        groups: ["Di dalam", "Di luar"],
        items: [
          {
            text: "Tandai kursinya sudah terjual",
            why: "Ini harus terjadi bersama pencatatan pembayarannya, atau tidak sama sekali",
          },
          {
            text: "Kirim email konfirmasi",
            why: "Email tidak bisa ditarik kembali kalau ada yang gagal setelahnya, dan server email bisa lambat",
          },
          {
            text: "Kurangi saldonya sebesar harga tiket",
            why: "Tanpa kursinya, uang ini keluar percuma, jadi keduanya tidak boleh terpisah",
          },
          {
            text: "Buat PDF tiketnya",
            why: "Ini butuh beberapa detik, dan orang lain tidak perlu mengantre untuk itu",
          },
          {
            text: "Catat siapa yang membeli dan kapan",
            why: "Kursi terjual tanpa pembeli itu penjualan yang cuma separuh",
          },
          {
            text: "Tunggu sampai dia membaca syarat dan ketentuannya lalu menekan OK",
            why: "Orang bisa pergi membuat kopi dulu. Semua yang lain jadi menunggunya",
          },
        ],
        hint: "Apakah database harus membatalkan ini kalau sisanya gagal, dan apakah prosesnya cepat?",
      },
    ],
  },
  migration: {
    title: "Ubah sambil jalan",
    summary: "Rancangan tabel yang baru harus cocok juga dengan kode lama",
    blocks: [
      {
        title: "Dua versi sekaligus",
        body: "Versi baru sebuah aplikasi tidak langsung aktif di semua server. Untuk sementara, versi lama dan baru jalan berdampingan, dengan database yang sama. Jadi perubahan tabel harus cocok untuk dua-duanya. Mengganti nama kolom tidak pernah cocok untuk dua-duanya. Lakukan bertahap: tambah kolom barunya, tulis ke dua-duanya, salin baris lama, baca dari yang baru, dan terakhir baru buang yang lama.",
      },
      {
        title: "Ganti nama saja",
        question:
          "`day` seharusnya bernama `ordered_on`. Seseorang menjalankan ini, dan kode barunya aktif 2 menit kemudian. Apa yang terjadi selama 2 menit itu?",
        options: [
          "Tidak ada, database masih ingat nama lamanya untuk sementara",
          "Semua pesanan gagal",
          "Pesanan baru tetap masuk, tapi tanpa tanggal, jadi harus dibetulkan",
          "Ditolak, karena aplikasinya masih jalan",
        ],
        why: "Kode yang jalan meminta kolom yang sudah tidak ada. Mengganti namanya sendiri cuma sekejap, dan justru itu yang membuatnya terlihat aman. Mengaktifkan kode barunya duluan juga gagal, cuma dari arah sebaliknya. Dan di database yang ramai, `ALTER TABLE` yang cepat pun harus menunggu orang yang sedang memakai tabelnya, sementara yang lain mengantre di belakangnya.",
      },
      {
        title: "Langkah pertama",
        prompt:
          "Tambahkan kolom `ordered_on` ke `orders`, dengan cara yang membuat kode lama, yang belum pernah mendengar kolom itu, tetap bisa menambah pesanan",
        outcomes: [
          "Kode lama menambah pesanan",
          "Kode baru menambah pesanan",
          "Kode lama membaca",
          "Kode baru membaca",
          "Baris yang masih harus disalin",
        ],
        hints: [
          "Lihat apa yang dikirim kode lama. Ada yang tidak disebutnya, dan itu harus tetap boleh",
          "Aturan seperti NOT NULL akan menolak semua pesanan dari kode lama",
          "ALTER TABLE orders ADD COLUMN, namanya, dan tipenya saja",
        ],
      },
      {
        title: "Salin yang lama",
        prompt:
          "Kode barunya sekarang menulis ke dua kolom. Isi `ordered_on` untuk pesanan yang belum punya, dengan isi `day`. Jangan sentuh yang lain",
        cases: ["ada yang sudah membetulkan kolom barunya"],
        hints: [
          "Setiap baris bisa mengambil nilainya dari kolomnya sendiri yang lain",
          "Baris mana yang masih butuh? Di situ belum ada isinya",
          "UPDATE, SET kolom barunya jadi day, WHERE yang baru IS NULL",
        ],
      },
      {
        title: "Kapan aman",
        question:
          "Kode lama dan baru jalan berdampingan selama satu jam. Mana yang bisa kamu lakukan di jam itu, dan mana yang harus menunggu sampai kode lamanya hilang?",
        groups: ["Lakukan saja", "Harus tunggu"],
        items: [
          {
            text: "Menambah kolom yang boleh kosong",
            why: "Kode yang tidak mengenalnya cukup tidak menyebutnya, dan itu boleh",
          },
          {
            text: "Membuang kolom `day`",
            why: "Masih ada yang membacanya, dan akan gagal di request berikutnya",
          },
          {
            text: "Menjadikan `ordered_on` NOT NULL",
            why: "Sebagian kode yang jalan tidak mengisinya, dan pesanannya akan ditolak",
          },
          {
            text: "Menyalin isinya sedikit demi sedikit, seribu baris setiap kali",
            why: "Tidak ada baris yang dipegang lama. Lakukan sekali lagi di akhir, karena kode lama masih menambah baris tanpa isinya",
          },
          {
            text: "Menambah tabel baru yang cuma dipakai kode baru",
            why: "Yang sudah jalan tidak memintanya, jadi tidak ada yang bisa rusak",
          },
        ],
        hint: "Bayangkan kode lama menjalankan INSERT atau SELECT berikutnya. Masih berhasil?",
      },
      {
        title: "Cuma satu detik",
        question:
          'Rekan kerjamu mau mengganti nama kolom waktu jam makan siang: "Cuma satu detik, dan kode barunya langsung kuaktifkan setelahnya." Jelaskan apa yang akan salah, bagaimana urutanmu, dan kenapa itu butuh lebih dari satu rilis.',
        sample:
          "Mengganti namanya memang cepat, tapi kodenya tidak ikut terganti di detik yang sama. Sampai semua server punya versi baru, versi lamanya terus meminta nama yang lama, dan semua pesanan gagal. Kalau kodenya diaktifkan duluan, gagal juga, karena nama barunya belum ada. Jadi tambahkan dulu kolom barunya, dan biarkan boleh kosong, karena kode lama tidak akan mengisinya. Lalu rilis kode yang menulis ke dua-duanya. Salin baris lamanya sedikit demi sedikit. Lalu rilis kode yang membaca kolom baru. Sebelum ada kode yang berhenti mengisi kolom lama, kolom itu harus boleh kosong dulu. Baru setelah tidak ada lagi yang memakainya, buang. Itu beberapa rilis, karena setiap langkah harus cocok dengan versi sebelum dan sesudahnya.",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Laporan yang lambat",
    summary: "Toko yang membesar, dan laporan yang tertinggal",
    blocks: [
      {
        title: "Sepuluh ribu pesanan kemudian",
        body: "Toko bukunya membesar. Sekarang ada 500 pelanggan di lima kota, 10.000 pesanan, dan enam orang yang membungkus paket. Setiap pagi pemiliknya membuka sebuah laporan, dan tiap minggu laporannya makin lambat. Kemarin dua orang membungkus paket yang sama. Dia minta kamu melihatnya. Tabelnya sudah benar, jadi jangan ubah isinya. Lihat query-nya, dan apa yang terjadi kalau dua orang memakainya sekaligus.",
      },
      {
        title: "November per kota",
        prompt:
          "Halaman pertama laporannya menampilkan total pesanan setiap kota di bulan November 2026: kotanya dan jumlah uangnya. Query lamanya memilih bulan itu dengan substr(day, 1, 7) = '2026-11'. Sudah ada index di `day` dan di kedua `id`. Tulis supaya yang dibaca cuma bulan November",
        cases: ["hari terakhir bulan November ramai"],
        work: "10.000 pesanan",
        hints: [
          "Function yang membungkus kolomnya itulah yang membuat semuanya dibaca",
          "November itu satu potongan dari daftar yang terurut, dengan hari pertama dan ujungnya",
          "Join, WHERE mulai '2026-11-01' sampai sebelum '2026-12-01', dan GROUP BY kotanya",
        ],
      },
      {
        title: "Yang paling lama belum lunas",
        prompt:
          "Halaman kedua berisi lima pesanan tertua yang masih `open`. Query-nya ada di bawah. Sudah ada index di `day`, dan itu tidak cukup. Buat index yang membuatnya bisa berhenti setelah lima",
        work: "10.000 pesanan",
        hints: [
          "Semua pesanan yang `open` harus berkumpul, dan di dalamnya yang tertua duluan",
          "Kolom yang pakai = ditaruh duluan",
          "CREATE INDEX pada orders, dengan status lalu day",
        ],
      },
      {
        title: "Dua dari setiap kota",
        prompt:
          "Halaman ketiga baru: dua pelanggan dengan belanja terbanyak, di setiap kota. Tampilkan kotanya, namanya, dan total belanjanya. Kalau dua orang berbagi peringkat kedua, tampilkan dua-duanya",
        cases: [
          "dua orang di Bandung berbagi peringkat kedua, dan namanya sama",
          "dua orang di Bandung berbagi peringkat pertama",
        ],
        hints: [
          "Ini dua langkah: berapa belanja masing-masing orang, lalu peringkat berapa itu di kotanya?",
          "WITH boleh berisi dua query, dengan koma di antaranya. Yang kedua membaca dari yang pertama",
          "Pertama SUM dengan GROUP BY pelanggannya, lalu RANK dengan PARTITION BY city, lalu WHERE peringkatnya 2 atau lebih kecil",
        ],
      },
      {
        title: "Yang ini punyaku",
        prompt:
          "Untuk mengambil paket, aplikasinya melihat dulu apakah masih bebas, lalu menulis sebuah nama. Itulah kenapa dua orang dapat paket yang sama. Lakukan dalam satu perintah yang tidak mungkin merebut paket orang lain. `?` pertama nama pembungkusnya, yang kedua `id`-nya",
        cases: ["Budi sudah mengambilnya"],
        hints: [
          "Pengecekan dan perubahannya harus jadi satu perintah",
          "Paket yang bebas tidak punya isi di `packer`. Jadikan itu bagian dari syarat barisnya",
          "UPDATE, SET packer jadi ?, WHERE id-nya ? AND packer IS NULL",
        ],
      },
      {
        title: "Tinggal tambah transaction",
        question:
          'Rekan kerjamu melihat kode lama untuk mengambil paket: sebuah `SELECT` untuk melihat apakah masih bebas, lalu sebuah `UPDATE` dengan namanya. "Bungkus dengan BEGIN dan COMMIT, beres." Database-nya Postgres dengan pengaturan biasa. Jelaskan kenapa dua orang tetap bisa dapat paket yang sama, apa bedanya satu perintahmu, dan dari mana aplikasinya tahu siapa yang dapat.',
        sample:
          "Transaction memastikan semuanya terjadi atau tidak sama sekali. Orang lain tidak dibuat menunggu selama kamu melihat. Dua-duanya bisa menjalankan SELECT di saat yang sama, dua-duanya melihat paket 2 masih bebas, lalu dua-duanya menulis namanya. Yang terakhir menang, dan dua-duanya mulai membungkus. Di dalam satu UPDATE itu, pengecekannya jadi bagian dari perubahannya. Yang kedua harus menunggu sampai yang pertama tersimpan, lalu melihat barisnya lagi, dan di situ sudah ada namanya, jadi tidak ada yang cocok. Database menyebut berapa baris yang berubah. Kalau 1, paketnya milikmu. Kalau 0, aplikasinya bilang ada yang lebih cepat dan menampilkan paket berikutnya.",
      },
    ],
  },
}
