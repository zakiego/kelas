import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/sql-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

export const advanced: Pick<LessonTexts["paths"]["sql"]["lessons"], Slug> = {
  plan: {
    title: "Melihat cara database menjalankan query",
    summary: "Baca query plan untuk tahu kenapa sebuah query lambat",
    blocks: [
      {
        title: "EXPLAIN menampilkan rencana sebuah query",
        body: "Di SQL kamu menyebut baris mana yang kamu mau, dan database yang memutuskan cara mencarinya. Keputusan itu disebut query plan. Dengan `EXPLAIN QUERY PLAN` di depan sebuah query, yang keluar adalah rencananya, bukan barisnya.\n\nCari dua kata di situ. `SCAN` artinya database membaca seluruh tabel, baris demi baris. `SEARCH` artinya database langsung ke tempat yang tepat, misalnya lewat index.\n\nToko ini sekarang punya 10.000 pesanan, dan index di `customer_id`. Rencana di bawah bilang `SEARCH`, jadi query ini cuma membaca pesanan milik pelanggan 42.\n\nDi Postgres dan MySQL kamu menulis `EXPLAIN`. Di sana scan disebut Seq Scan atau ALL.",
      },
      {
        title: "Berapa baris yang dibaca query ini",
        question:
          "Ini 10.000 pesanan yang sama, dengan index yang sama di `customer_id`. Query ini memberi 666 pesanan. Berapa pesanan yang dibaca database untuk menemukannya?",
        options: [
          "666, karena segitu yang keluar",
          "20, karena setiap pelanggan punya 20 pesanan",
          "10.000, dan sebagian besar tidak ikut di hasilnya",
          "Tidak ada, karena yang dibaca cuma index-nya",
        ],
        why: "Rencananya bilang `SCAN`, jadi database membaca semua 10.000 pesanan dan mengecek total masing-masing. Index-nya tidak bisa membantu di sini. Index itu terurut menurut pelanggan, dan pesanan dengan total tinggi bisa ada di mana saja di dalamnya. Jadi jumlah baris di hasilnya tidak menunjukkan berapa yang dibaca",
      },
      {
        title: "Index yang tidak dipakai",
        question:
          "Sekarang ada index di `day`. Query ini meminta pesanan bulan Maret. `substr(day, 1, 7)` mengambil 7 karakter pertama dari tanggalnya, misalnya 2026-03. Rencananya tetap bilang `SCAN`. Kenapa?",
        options: [
          "Index-nya terurut menurut `day`, tapi yang dibandingkan query ini adalah hasil hitungan dari `day`",
          "Index cuma bisa dipakai dengan `=` dan bilangan bulat, sedangkan tanggal itu teks",
          "Pesanan di bulan Maret terlalu banyak untuk sebuah index",
          "Index-nya masih baru, jadi database belum memakainya",
        ],
        why: "Database harus menghitung `substr(day, 1, 7)` untuk setiap baris sebelum bisa membandingkannya. Database tidak tahu bahwa teks pendek ini urutannya sama dengan tanggalnya, jadi tidak bisa dicari di index yang terurut. Index pada sebuah kolom membantu kalau kolom itu berdiri sendiri di sisinya, tanpa function yang membungkusnya",
      },
      {
        title: "Dapatkan angka bulan Maret lewat index",
        prompt:
          "Tampilkan jumlah pesanan di bulan Maret 2026, dan jumlah total semuanya, sebagai dua kolom dalam satu baris. Query-nya harus cepat. Jadi tulis dengan cara yang memakai index di `day`, dan cuma membaca pesanan bulan Maret",
        cases: ["pesanan di hari terakhir bulan Maret punya total lain"],
        work: "10.000 pesanan",
        hints: [
          "Di index, semua tanggal terurut, jadi tanggal-tanggal bulan Maret letaknya bersebelahan. Tanggal pertama yang kamu butuhkan yang mana, dan berhentinya di mana?",
          "Kalau kolomnya dibungkus function seperti substr, index-nya tidak dipakai. Jadi bandingkan kolomnya sendiri",
          "Kamu butuh dua perbandingan dengan AND: tanggalnya '2026-03-01' atau setelahnya, dan sebelum '2026-04-01'",
        ],
      },
      {
        title: "Tentukan apakah sebuah scan jadi masalah",
        question:
          "Untuk masing-masing ini, rencananya bilang `SCAN`. Apakah kamu akan melakukan sesuatu?",
        groups: ["Perbaiki", "Biarkan"],
        items: [
          {
            text: "Untuk setiap pengunjung, halaman depan mencari satu kupon di tabel berisi 2 juta",
            why: "Halamannya butuh satu baris, tapi database membaca 2 juta, dan itu berulang untuk setiap pengunjung",
          },
          {
            text: "Setiap malam, sebuah program menjumlahkan semua pesanan yang pernah ada",
            why: "Programnya memang butuh semua baris, jadi tidak ada yang bisa diabaikan",
          },
          {
            text: "Sebuah halaman menyaring daftar 38 provinsi menurut pulau",
            why: "Membaca 38 baris hampir tidak butuh waktu, jadi index tidak akan membuatnya lebih cepat",
          },
          {
            text: "Setiap 5 detik, aplikasi HP mencari pesan baru di tabel berisi 8 juta",
            why: "Aplikasinya cuma butuh beberapa baris, dan query ini jalan sepanjang hari untuk setiap HP",
          },
          {
            text: "Sebuah program mengekspor semua pesanan yang lunas dengan semua kolomnya, dan 98 dari 100 pesanan sudah lunas",
            why: "Hampir semua baris dibutuhkan. Mencarinya satu per satu lewat index lebih lama daripada membaca seluruh tabel",
          },
        ],
        hint: "Dari baris yang dibaca, berapa yang memang dibutuhkan query-nya? Dan seberapa sering query itu jalan?",
      },
    ],
  },
  "index-order": {
    title: "Membuat satu index untuk dua kolom",
    summary: "Lihat kenapa urutan kolomnya menentukan query mana yang terbantu",
    blocks: [
      {
        title: "Index diurutkan menurut kolom pertamanya dulu",
        body: "Sebuah index boleh punya lebih dari satu kolom, dan urutannya berpengaruh. Index di kode ini diurutkan menurut `city`, dan di dalam setiap kota menurut `name`.\n\nJadi semua orang dari Bandung ada di satu tempat, dan itu cepat dicari. Budi dari Bandung juga cepat, karena nama-nama di dalam Bandung sudah terurut. Tapi orang bernama Budi ada di setiap kota, jadi kalau cuma tahu namanya, database harus menelusuri seluruh index.\n\nBanyak query punya satu syarat dengan `=` dan satu dengan rentang, misalnya `day > ...`. Taruh kolom yang memakai `=` duluan di index, dan rentangnya setelah itu. Dengan begitu, semua baris yang kamu butuhkan letaknya bersebelahan.\n\nDi gambar ini, setiap kartu adalah satu isi index.",
      },
      {
        title: "Query mana yang terbantu index ini",
        question:
          "Tabel `orders` punya satu index: `(customer_id, day)`. Dengan query mana database bisa langsung ke baris yang dibutuhkan?",
        groups: ["Langsung ke situ", "Baca semuanya"],
        items: [
          {
            text: "`WHERE customer_id = 42`",
            why: "Index-nya diurutkan menurut pelanggan dulu, jadi semua pesanan pelanggan 42 letaknya bersebelahan",
          },
          {
            text: "`WHERE day = '2026-03-03'`",
            why: "Pesanan dari hari ini tersebar di semua pelanggan. Beberapa database bisa melompat dari pelanggan ke pelanggan, tapi jangan mengandalkannya",
          },
          {
            text: "`WHERE day > '2026-03-01' AND customer_id = 42`",
            why: "Syarat mana yang ditulis duluan tidak berpengaruh. Pesanan pelanggan 42 berkumpul, dan terurut menurut tanggal",
          },
          {
            text: "`WHERE customer_id > 0 AND day = '2026-03-03'`",
            why: "Semua pelanggan punya nomor di atas 0, jadi syarat pertama tidak membuang satu baris pun",
          },
          {
            text: "`WHERE customer_id = 42 ORDER BY day`",
            why: "Pesanan pelanggan 42 berkumpul, dan sudah terurut menurut tanggal. Jadi database bahkan tidak perlu mengurutkannya",
          },
        ],
        hint: "Index-nya diurutkan menurut pelanggan, lalu menurut tanggal. Apakah baris yang kamu butuhkan letaknya bersebelahan di situ?",
      },
      {
        title: "Buat index untuk pesanan Desember yang masih open",
        prompt:
          "Setiap pagi, toko menjalankan query di bawah untuk melihat berapa pesanan bulan Desember yang masih `open`. Ada 10.000 pesanan. Yang masih `open` 200, dan yang dari bulan Desember sekitar 850. Buat satu index dengan kedua kolom itu, supaya query-nya membaca sesedikit mungkin baris",
        work: "10.000 pesanan",
        hints: [
          "Satu syarat membandingkan dengan =, dan yang satunya sebuah rentang. Yang mana yang mana?",
          "Urutan syarat di WHERE tidak berpengaruh, tapi urutan di index berpengaruh. Kalau rentangnya duluan, pesanan yang open tersebar di semua tanggal bulan Desember",
          "Tulis CREATE INDEX pada orders, dengan status duluan lalu day di dalam kurung",
        ],
      },
      {
        title: "Cari pesanan open terbesar tanpa mengurutkan",
        prompt:
          "Query di bawah memberi lima pesanan terbesar yang masih `open`. Sekarang database mencari semua yang `open`, mengurutkannya, lalu cuma mengambil lima. Dengan index yang tepat, database bisa mulai dari pesanan `open` yang terbesar dan berhenti setelah lima. Buat index itu",
        work: "10.000 pesanan",
        hints: [
          "Di index, semua pesanan yang open harus berkumpul. Urutannya harus bagaimana, supaya lima yang pertama langsung jadi jawabannya?",
          "Database bisa membaca index dari dua ujung, jadi tidak masalah kalau kamu mau yang terbesar duluan",
          "Tulis dulu kolom yang kamu bandingkan dengan =, lalu kolom di ORDER BY",
        ],
      },
      {
        title: "Arti COVERING INDEX di sebuah rencana",
        question:
          "Ada index di `(customer_id, day)`, dan rencana query ini bilang `COVERING INDEX`. Apa artinya?",
        options: [
          "Index-nya memuat semua pelanggan di tabel",
          "Semua yang dibutuhkan query ini ada di index itu sendiri",
          "Index ini tertutup index lain, yang dipakai duluan",
          "Database membuat index ini sendiri, untuk query ini",
        ],
        why: "Query ini butuh `customer_id` dan `day`, dan dua-duanya ada di index. Jadi database sama sekali tidak perlu membaca tabelnya. Kalau kamu juga meminta `total`, setiap barisnya harus dicari lagi di tabel. Di Postgres ini namanya Index Only Scan, dan baris yang baru saja berubah tetap dicek di tabelnya. Jadi minta kolom yang kamu butuhkan saja",
      },
      {
        title: "Buang index yang tidak dibutuhkan",
        question:
          "Sebuah tabel punya tiga index: `(customer_id)`, `(customer_id, day)`, dan `(day)`. Setiap baris baru harus ditulis di ketiganya. Mana yang bisa dibuang tanpa membuat query jadi lambat?",
        options: [
          "`(day)`, karena yang kedua juga memuat tanggal",
          "`(customer_id, day)`, karena dua lainnya sudah memuat kedua kolom itu",
          "Tidak ada, karena ketiganya berbeda",
          "`(customer_id)`, karena yang kedua diawali kolom itu",
        ],
        why: "Index `(customer_id, day)` diurutkan menurut pelanggan dulu, jadi pesanan satu pelanggan bisa dicari di situ sebaik di `(customer_id)`. Dua lainnya memang dibutuhkan. Di index kedua, tanggalnya cuma terurut di dalam setiap pelanggan, jadi tidak membantu mencari satu tanggal. Dan dua index terpisah tidak terurut menurut pelanggan dan tanggal sekaligus",
      },
    ],
  },
  "next-page": {
    title: "Mengambil halaman berikutnya dengan cepat",
    summary: "Lihat kenapa OFFSET jadi lambat, dan apa gantinya",
    blocks: [
      {
        title: "OFFSET membaca semua baris yang diabaikan",
        body: "Daftar yang panjang biasanya ditampilkan per halaman. Dengan `LIMIT 3 OFFSET 6`, database mengabaikan 6 baris pertama dan memberi 3 berikutnya. Kalau satu halaman berisi 3 baris, ini halaman 3.\n\nMengabaikan baris juga butuh kerja. Database tidak tahu letak baris ke-7, jadi 6 baris pertama dibaca satu per satu lalu dibuang. Di halaman 3 itu tidak terasa. Tapi untuk halaman 500, yang harus diabaikan 499 halaman. Itu 499 × 3 = 1.497 baris, cuma untuk menampilkan 3.\n\nJadi makin jauh seseorang membuka daftarnya, makin lambat query-nya.",
      },
      {
        title: "Dua pesanan baru di antara halaman 1 dan 2",
        question:
          "Kamu sedang membaca halaman 1 dari daftar dengan pesanan terbaru di atas. Masuk dua pesanan baru. Lalu kamu membuka halaman 2, dan query-nya memakai `OFFSET`. Apa yang kamu lihat di situ?",
        options: [
          "Persis pesanan yang ada setelah halaman 1",
          "Dua pesanan terakhir dari halaman 1, sekali lagi",
          "Dua pesanan yang baru masuk",
          "Pesanan setelah halaman 1, tapi ada dua yang hilang",
        ],
        why: "Dua pesanan baru itu masuk di paling atas, jadi semua yang lain turun dua tempat. `OFFSET` tetap mengabaikan jumlah baris yang sama, jadi dua pesanan terakhir dari halaman 1 sekarang jadi dua yang pertama di halaman 2. Kalau ada pesanan yang dihapus, yang lain naik, dan ada yang tidak kamu lihat tanpa kamu sadari. Jadi `OFFSET` bisa lambat, dan bisa juga memberi baris yang salah",
      },
      {
        title: "Lanjut setelah pesanan terakhir",
        prompt:
          "Kali ini, aplikasinya mengingat pesanan terakhir yang ditampilkan. Daftarnya diurutkan menurut `id`, dengan pesanan terbaru di atas. Tanda `?` adalah `id` pesanan terakhir di layar. Tampilkan `id` dan `day` dari lima pesanan berikutnya di daftar itu",
        cases: [
          "beberapa pesanan sudah dihapus, dan pesanan terakhir di layar tadi 200",
        ],
        work: "10.000 pesanan",
        hints: [
          "Pesanan berikutnya lebih lama daripada yang terakhir di layar. Jadi id-nya lebih besar atau lebih kecil?",
          "Dengan syarat untuk id, database bisa langsung ke tempat yang tepat. Jadi OFFSET tidak dibutuhkan",
          "Tulis WHERE dengan id yang lebih kecil dari ?, lalu ORDER BY dan LIMIT",
        ],
      },
      {
        title: "Bandingkan dua kolom kalau nilainya berulang",
        body: "Sekarang daftarnya diurutkan menurut `day`. Ada 27 pesanan di tanggal 3 Maret, jadi sebuah halaman bisa berakhir di tengah-tengah satu hari. Kalau yang diingat cuma tanggalnya, kamu tidak tahu pesanan mana dari hari itu yang sudah tampil di layar.\n\nJadi urutkan juga dengan kolom kedua yang berbeda di setiap baris, yaitu `id`, dan ingat dua-duanya. SQL bisa membandingkan dua kolom sekaligus: `(day, id) < ('2026-03-03', 1675)`. Itu benar untuk semua hari yang lebih awal. Itu juga benar untuk hari yang sama dengan `id` yang lebih kecil. Query di bawah memberi 4 pesanan setelah pesanan 1675.\n\nDi MySQL, perbandingan ini lambat. Di sana tulis sebagai syarat terpisah dengan `OR`.",
      },
      {
        title: "Lanjut di daftar dengan total terbesar",
        prompt:
          "Daftar ini menaruh `total` terbesar di atas. Kalau totalnya sama, `id` terbesar duluan. Ada index di `(total, id)`, jadi database tidak perlu mengurutkan. Kedua tanda `?` adalah total dan id dari pesanan terakhir di layar, dengan urutan itu. Tampilkan `id` dan `total` dari lima pesanan berikutnya",
        cases: [
          "index-nya tidak ada",
          "pesanan terakhir di layar adalah yang terakhir dengan total 64",
        ],
        work: "10.000 pesanan",
        hints: [
          "Pesanan mana yang muncul berikutnya? Totalnya lebih kecil, atau totalnya sama dan id-nya lebih kecil",
          "Bandingkan kedua kolomnya sekaligus, dan tulis dengan urutan yang sama seperti waktu mengurutkan",
          "Tulis WHERE (total, id) < (?, ?). Lalu urutkan dengan kedua kolomnya, masing-masing dengan DESC",
        ],
      },
    ],
  },
  "ask-once": {
    title: "Satu query sebagai pengganti seratus query",
    summary:
      "Keluarkan query dari loop, dan jumlahkan dengan benar setelah join",
    blocks: [
      {
        title: "Query di dalam loop itu masalah N+1",
        body: "Sebuah halaman menampilkan 50 pesanan dengan nama pelanggannya. Kode di bawah mengambil dulu semua pesanan dengan satu query. Lalu sebuah loop menjalankan satu query lagi untuk setiap pesanan, untuk mencari namanya. Itu 1 + 50 = 51 query. Ini namanya masalah N+1, karena daftar berisi N baris butuh N query tambahan.\n\nDi database, setiap query ini cepat. Tapi masing-masing juga harus dikirim ke database dan kembali lagi, dan yang berikutnya baru mulai setelah itu. Jadi halamannya menunggu 51 kali.\n\nBanyak database bisa mencatat daftar query yang lambat, tapi masalah ini tidak akan kelihatan di situ. Tidak ada satu pun dari 51 itu yang lambat.",
        code: "SELECT * FROM orders\nORDER BY id DESC LIMIT 50\n\nlalu, untuk setiap pesanan:\n  SELECT name FROM customers\n  WHERE id = 1\n  SELECT name FROM customers\n  WHERE id = 3\n  ...",
      },
      {
        title: "Berapa lama semua perjalanannya",
        question:
          "Sebuah halaman menampilkan 40 pesanan. Untuk setiap pesanan, kodenya menjalankan satu query untuk pelanggannya, dan satu untuk isi pesanannya. Satu perjalanan ke database dan kembali lagi butuh 5 milidetik. Berapa lama semua perjalanan itu kalau dijumlahkan?",
        options: [
          "10 milidetik, karena ada dua jenis query",
          "Sekitar 200 milidetik",
          "15 milidetik, satu perjalanan untuk setiap tabel",
          "Sekitar 400 milidetik",
        ],
        why: "Ada 1 query untuk daftarnya, lalu 2 untuk masing-masing dari 40 pesanan: 1 + 40 × 2 = 81 perjalanan. Jadi 81 × 5 = 405 milidetik. Dengan satu join cukup 1 perjalanan, dan dengan satu query untuk setiap tabel jadi 3. Jumlah itu tetap sama kalau halamannya menampilkan 400 pesanan",
      },
      {
        title: "Ganti loop dengan satu query",
        prompt:
          "Tulis satu query yang memberi semua yang dibutuhkan halamannya. Untuk tiga pesanan terbaru, tampilkan `id` pesanannya, nama pelanggannya, dan jumlah eksemplar di dalamnya. Pesanan yang lebih baru punya `id` yang lebih besar, dan yang terbaru ada di atas",
        cases: ["ada pesanan baru berisi tiga buku yang berbeda"],
        hints: [
          "Kamu butuh tiga tabel: pesanannya, pelanggan yang memesan, dan isi pesanannya",
          "Setelah join, pesanan dengan dua baris isi punya dua baris. Jadi kamu butuh satu kelompok untuk setiap pesanan",
          "Tulis dua join, GROUP BY dengan id dan nama, dan SUM dari quantity. Lalu tambahkan ORDER BY dan LIMIT",
        ],
      },
      {
        title: "Jumlah yang kelebihan 20",
        question:
          "Ana (pelanggan 1) punya tiga pesanan, senilai 20, 24, dan 7. Kalau dijumlahkan 51. Tapi query ini bilang 71 untuk Ana. Dari mana kelebihan 20 itu?",
        options: [
          "Pesanan 1 punya dua baris isi, jadi totalnya dihitung dua kali",
          "`SUM` menambahkan jumlah eksemplar ke uangnya kalau dua-duanya ada di satu query",
          "Pesanan orang lain masuk ke kelompoknya, karena nomornya cocok",
          "Harga bukunya naik setelah dia memesan, dan query ini memakai harga yang baru",
        ],
        why: "Join membuat satu baris untuk setiap isi pesanan. Pesanan 1 punya dua isi, jadi barisnya dua, dan di keduanya ada total 20. Jadi `SUM` menghasilkan 20 + 20 + 24 + 7 = 71. Jumlah eksemplarnya benar, karena setiap isi cuma ada satu kali. Jadi setelah join, jangan menjumlahkan kolom dari tabel yang barisnya berulang",
      },
      {
        title: "WITH memberi nama pada sebuah query",
        body: "Jumlahnya kelebihan karena pesanan dengan dua isi jadi dua baris. Untuk mencegah itu, buat dulu satu baris untuk setiap pesanan, baru setelah itu di-join.\n\n`WITH` membantu di sini. `WITH` memberi nama pada sebuah query, dan setelah itu hasilnya bisa kamu pakai seperti tabel. Ini namanya common table expression, atau CTE. Query pertama di bawah bernama `per_order`. Isinya jumlah eksemplar, dengan satu baris untuk setiap `order_id`.\n\nQuery kedua menggabungkan `orders` dengan `per_order`. Sekarang setiap pesanan cuma punya satu pasangan, jadi tidak ada total yang berulang. Query seperti ini juga bisa dibaca langkah demi langkah, dari atas ke bawah.",
      },
      {
        title: "Uang dan eksemplar untuk setiap pelanggan",
        prompt:
          "Untuk setiap pelanggan yang pernah memesan, tampilkan `customer_id`-nya, jumlah total semua pesanannya, dan jumlah eksemplar yang dibelinya. Kedua angka itu harus benar. Sebuah pesanan juga bisa belum punya isi, dan totalnya tetap dihitung",
        cases: [
          "Citra punya pesanan yang belum ada isinya",
          "Budi dapat diskon untuk pesanan berisi tiga buku, dan dua pesanannya nilainya sama",
        ],
        hints: [
          "Uangnya ada di orders dan eksemplarnya di order_items. Setelah join biasa, mana yang dihitung terlalu banyak?",
          "Buat dulu satu baris untuk setiap pesanan dengan jumlah eksemplarnya, seperti di teks tadi. Lalu jumlahkan untuk setiap pelanggan. Join mana yang juga menyimpan pesanan tanpa isi?",
          "Tulis per_order di dalam WITH, lalu LEFT JOIN ke orders. Setelah itu GROUP BY pelanggannya, dan ambil SUM dari kedua kolom",
        ],
      },
    ],
  },
  windows: {
    title: "Menambah angka di sebelah setiap baris",
    summary:
      "Beri peringkat dan jumlahkan dengan window function, tanpa kehilangan baris",
    blocks: [
      {
        title: "Window function mempertahankan setiap baris",
        body: "`GROUP BY` membuat satu baris dari satu kelompok utuh, jadi pesanan satu per satunya tidak kelihatan lagi. Kadang kamu mau dua-duanya: setiap pesanan, dan di sebelahnya total belanja pelanggan itu. Untuk itulah window function.\n\nCirinya adalah kata `OVER`. `SUM(total) OVER (...)` menjumlahkan total dari beberapa baris, lalu menaruh hasilnya di sebelah masing-masing baris itu. `PARTITION BY customer_id` menentukan baris mana yang dijumlahkan bersama: yang pelanggannya sama.\n\nHasil di bawah tetap punya 7 pesanan. Pelanggan 1 punya pesanan senilai 20, 24, dan 7, jadi ketiga baris itu berisi 51 di `of_customer`.",
      },
      {
        title: "Tampilkan harga tertinggi tiap penulis",
        prompt:
          "Tampilkan judul, penulis, dan harga setiap buku. Di sebelahnya, tampilkan harga tertinggi dari semua buku karya penulis yang sama",
        cases: ["Stoker punya buku kedua"],
        hints: [
          "Keenam bukunya harus ada di hasilnya, jadi kamu tidak bisa memakai GROUP BY",
          "Function mana yang memberi nilai tertinggi? Dan baris mana yang harus dilihatnya untuk setiap buku?",
          "Tulis MAX(price), lalu OVER, dengan PARTITION BY author di dalam kurungnya",
        ],
      },
      {
        title: "RANK memberi setiap baris sebuah peringkat",
        body: "`RANK()` memberi nomor ke setiap baris: 1, 2, dan seterusnya. `ORDER BY` di dalam `OVER` menentukan peringkatnya menurut apa, di sini harga, dengan yang tertinggi duluan. Baris yang harganya sama berbagi peringkat. Jadi Moby Dick (15) peringkat pertama, sedangkan Dracula dan Frankenstein (sama-sama 12) peringkat kedua. `ROW_NUMBER()` juga memberi nomor, tapi tidak pernah memberi nomor yang sama dua kali.\n\n`WHERE` jalan sebelum peringkatnya dihitung, jadi tidak bisa memakainya di query yang sama. Makanya query pertama ada di dalam `WITH`, dan query kedua memilih baris menurut `place`.\n\nKalau kamu menambahkan `PARTITION BY`, setiap kelompok punya peringkat pertamanya sendiri.",
      },
      {
        title: "Cari pesanan terbesar setiap pelanggan",
        prompt:
          "Untuk setiap pelanggan yang pernah memesan, tampilkan pesanan terbesarnya: `customer_id`, `id` pesanannya, dan `total`-nya. Kalau seorang pelanggan punya dua pesanan yang sama-sama terbesar, tampilkan dua-duanya",
        cases: ["Budi punya dua pesanan senilai 15"],
        hints: [
          "Beri dulu setiap pesanan peringkat di antara pesanan pelanggan yang sama. Lalu ambil yang peringkat pertama saja",
          "WHERE tidak bisa memakai peringkatnya di query yang sama, tapi bisa di query setelah WITH",
          "Tulis WITH ranked AS, dan di dalamnya RANK() OVER, dengan PARTITION BY pelanggannya dan ORDER BY totalnya dengan DESC. Setelah itu, pakai WHERE place = 1",
        ],
      },
      {
        title: "Buat total berjalan",
        prompt:
          "Pemilik toko mau melihat uangnya bertambah di setiap pesanan. Untuk setiap pesanan, tampilkan `id`, `total`, dan jumlah semua pesanan sampai dengan pesanan ini, menurut urutan `id`. Kalau ada ORDER BY di dalam `OVER`, `SUM` menjumlahkan dari baris pertama sampai baris yang sekarang. Baris dengan nilai yang sama di ORDER BY dijumlahkan sekaligus",
        cases: [
          "ada index di total, dan pesanan yang terakhir dicatat berasal dari hari yang lebih awal",
          "ada satu pesanan lagi, di hari yang sama dengan yang terakhir",
        ],
        hints: [
          "Di sini semua pesanan ada di satu barisan panjang, jadi PARTITION BY tidak dibutuhkan",
          "Ini SUM dengan OVER, seperti tadi. Apa yang kamu tulis di dalam kurungnya supaya jelas urutan menjumlahkannya?",
          "Tulis SUM(total) OVER, dengan ORDER BY id di dalam kurungnya",
        ],
      },
      {
        title: "Beri peringkat pelanggan menurut belanjanya",
        prompt:
          "Siapa yang belanjanya paling banyak? Untuk setiap `customer_id` yang pernah memesan, tampilkan jumlah total belanjanya, dan peringkatnya, dengan 1 untuk jumlah tertinggi. Kamu butuh dua query, dan dua-duanya bisa ditaruh di satu `WITH`: tulis koma setelah yang pertama, lalu nama yang kedua. Query kedua bisa memakai yang pertama seperti tabel",
        cases: ["dua pelanggan belanjanya sama banyak"],
        hints: [
          "Kamu baru bisa memberi peringkat kalau jumlahnya sudah diketahui. Jadi query pertama harus menghasilkan apa?",
          "Setelah FROM di query kedua, tulis nama query pertama",
          "Query pertama, spent, adalah SUM dengan GROUP BY. Yang kedua memakai RANK() OVER, dengan ORDER BY jumlahnya dan DESC, FROM spent",
        ],
      },
      {
        title: "Pilih antara satu baris dan semua baris",
        question:
          "Untuk sebagian pertanyaan ini kamu butuh satu baris per kelompok. Untuk yang lain kamu butuh setiap baris, dengan sebuah angka di sebelahnya. Mana yang kamu pakai?",
        groups: ["GROUP BY", "OVER"],
        items: [
          {
            text: "Berapa belanja setiap kota?",
            why: "Satu baris untuk setiap kota sudah menjawab semuanya, dan tidak ada yang menanyakan pesanan satu per satu",
          },
          {
            text: "Berapa bagian setiap pesanan dari penjualan di harinya?",
            why: "Setiap pesanan harus ada di hasilnya, dan di sebelahnya kamu butuh jumlah dari harinya",
          },
          {
            text: "Apa tiga buku termurah dari setiap penulis?",
            why: "Yang kamu mau bukunya sendiri, jadi setiap buku butuh peringkat di antara buku penulisnya",
          },
          {
            text: "Pelanggan mana yang memesan lebih dari 5 kali?",
            why: "Kamu cuma butuh satu hitungan untuk setiap pelanggan, lalu sebagian pelanggannya diambil",
          },
          {
            text: "Berapa penjualan di setiap bulan, dan di bulan sebelumnya?",
            why: "Semua bulan ada di hasilnya, dan masing-masing juga butuh angka dari baris lain",
          },
        ],
        hint: "Apakah barisnya satu per satu harus ada di hasilnya, atau cukup satu baris untuk seluruh kelompok?",
      },
    ],
  },
  "lost-update": {
    title: "Dua perubahan di saat yang sama",
    summary:
      "Lihat bagaimana satu perubahan bisa menimpa yang lain, dan cara mencegahnya",
    blocks: [
      {
        title: "Di lost update, satu perubahan menimpa yang lain",
        body: "Dua orang menjual satu eksemplar buku yang sama di saat yang sama. Kode tokonya membaca stok, menguranginya satu, lalu menulis angka barunya. Dua-duanya membaca 5, dua-duanya menghitung 4, dan dua-duanya menulis 4. Dua buku terjual, tapi menurut database cuma satu. Tidak ada error. Ini namanya lost update.\n\nDi gambar ini, papannya adalah stok di database. Catatan kuning adalah angka yang sudah dibaca dan dihitung Ana dan Budi.\n\nUntuk ini kamu butuh dua orang di saat yang sama, sedangkan di SQLite di browsermu cuma ada kamu. Jadi ini gambar, bukan query yang sungguh dijalankan.",
      },
      {
        title: "Dua penjualan yang sama di dalam transaction",
        question:
          "Rekan kerjamu menaruh kode yang membaca dan menulis stok di antara `BEGIN` dan `COMMIT`. Baca tabelnya dari atas ke bawah: setiap baris adalah satu momen, dan Ana dan Budi masing-masing punya kolom sendiri. Dua buku sudah terjual. Berapa stok di database setelah itu, di Postgres dan MySQL dengan pengaturan biasa?",
        table: {
          caption: "Dua transaction yang menjual buku yang sama",
          head: ["Momen", "Ana", "Budi"],
          rows: [
            ["1", "BEGIN", "BEGIN"],
            ["2", "Membaca stok: 5", "Membaca stok: 5"],
            ["3", "Menulis 4, lalu COMMIT", "Menghitung 5 - 1 = 4"],
            ["4", "Sudah selesai", "Menulis 4, lalu COMMIT"],
          ],
        },
        options: [
          "4, karena yang terakhir menulis menimpa yang pertama",
          "3, karena Budi harus menunggu Ana selesai, lalu membaca lagi",
          "4, karena `COMMIT` Budi ditolak dan cuma penjualan Ana yang dihitung",
          "3, karena database melihat ada dua penjualan",
        ],
        why: "Kedua penjualan tersimpan, tapi stoknya 4, padahal seharusnya 3. Di dalam transaction, semua perubahanmu terjadi, atau tidak satu pun. Itu tidak berarti orang lain menunggu sampai kamu selesai. Membaca sebuah baris tidak menahan siapa pun, jadi Budi menulis angka yang dihitung dari stok yang sudah basi. Seberapa jauh transaction melindungimu dari orang lain adalah sebuah pengaturan, dan pelajaran berikutnya membahas itu",
      },
      {
        title: "Jual satu eksemplar tanpa kehilangan penjualan",
        prompt:
          "Jual satu eksemplar buku yang `id`-nya ada di `?`. Kalau dua orang melakukan ini di saat yang sama, dua-duanya harus terhitung. Jadi biarkan database yang menghitung stok barunya, dan jangan menulis angka tetap. Kalau stoknya sudah habis, tidak boleh ada yang berubah",
        cases: [
          "bukunya Dracula, yang sudah habis",
          "bukunya Emma, dengan sisa 5 eksemplar",
        ],
        hints: [
          "Database bisa mengurangi stoknya sendiri, dari angka yang ada saat itu",
          "Kalau kamu mengecek stok dengan SELECT dulu, orang lain masih bisa menjual satu eksemplar sebelum UPDATE-mu. Pengecekannya bisa ditaruh di mana lagi?",
          "SET stock jadi stock - 1, WHERE id-nya ?, AND stoknya lebih dari 0",
        ],
      },
      {
        title: "Siapa yang mendapat eksemplar terakhir",
        question:
          "Dua orang membeli eksemplar terakhir di saat yang sama, dan dua-duanya menjalankan `UPDATE` dari soal sebelumnya. Dari mana aplikasinya tahu siapa yang mendapatkannya?",
        options: [
          "Salah satunya mendapat error, karena eksemplarnya sudah habis",
          "Aplikasinya membaca stoknya lagi, dan melihat apakah berkurang",
          "Database memberi tahu berapa baris yang berubah",
          "Aplikasinya tidak bisa tahu, jadi harus minta maaf ke salah satunya nanti",
        ],
        why: "`UPDATE` kedua menunggu yang pertama, lalu melihat barisnya lagi. Stoknya sekarang 0, jadi baris itu tidak cocok lagi dengan `WHERE`, dan yang berubah 0 baris. Itu bukan error, jadi aplikasinya harus melihat angkanya: kalau 1 bukunya milikmu, kalau 0 bukan. Membaca stoknya lagi tidak berhasil, karena bisa saja penjualan lain yang membuatnya berkurang",
      },
      {
        title: "Simpan halaman cuma kalau belum diubah orang lain",
        prompt:
          "Dua orang bisa membuka halaman yang sama selama beberapa menit, dan masing-masing menulis teks baru. Database tidak bisa menghitung teks itu sendiri. Jadi setiap halaman punya `version`. Simpan teks barunya dan naikkan versinya 1, tapi cuma kalau halamannya masih di versi yang kamu buka. Ini namanya optimistic locking. Tanda `?` berisi `body` yang baru, `id`, dan versi yang kamu buka, dengan urutan itu",
        cases: [
          "halamannya nomor 2, dan yang kamu buka versi 7",
          "orang lain menyimpan halamannya sebelum kamu",
        ],
        hints: [
          "Kalau orang lain menyimpan halamannya setelah kamu membukanya, apa yang berbeda dengan versinya?",
          "Kalau begitu, tidak boleh ada baris yang cocok dengan query-mu. Aplikasinya jadi melihat 0 baris berubah, dan bisa memberi tahu kamu",
          "SET body jadi ? dan version jadi version + 1. Setelah WHERE, bandingkan id AND version dengan dua ? yang terakhir",
        ],
      },
      {
        title: "Bisakah salah satu perubahan hilang",
        question:
          "Dua orang melakukan masing-masing ini di saat yang sama. Bisakah perubahan salah satunya hilang?",
        groups: ["Bisa hilang", "Tetap aman"],
        items: [
          {
            text: "`UPDATE posts SET likes = likes + 1 WHERE id = 9`",
            why: "Database menambah 1 ke angka yang ada, dan mengerjakan yang kedua setelah yang pertama",
          },
          {
            text: "Aplikasinya membaca ada 10 like, lalu mengirim `SET likes = 11`",
            why: "Kedua aplikasi membaca 10, jadi dua-duanya mengirim 11, dan yang kedua menimpa yang pertama",
          },
          {
            text: "Setiap like adalah baris baru dengan `INSERT INTO likes`, dan halamannya menghitung baris",
            why: "Dua like jadi dua baris di sini, jadi tidak ada yang menimpa apa pun",
          },
          {
            text: "Sebuah form memuat data pelanggan, kamu mengganti nama jalannya, dan semua kolomnya disimpan",
            why: "Form itu juga menulis lagi nomor telepon yang lama, padahal mungkin baru saja diganti orang lain",
          },
          {
            text: "`UPDATE seats SET buyer = 7 WHERE id = 3 AND buyer IS NULL`",
            why: "Untuk yang kedua, `buyer` sudah bukan `NULL`. Jadi yang berubah 0 baris, dan kursinya tetap milik pembeli pertama",
          },
        ],
        hint: "Apakah ada yang menulis nilai yang berasal dari yang dibaca sebelumnya?",
      },
    ],
  },
  isolation: {
    title: "Yang kamu lihat dari perubahan orang lain",
    summary: "Pilih isolation level untuk sebuah transaction",
    blocks: [
      {
        title: "Isolation level menentukan apa yang dilihat query",
        body: "Selama transaction-mu jalan, orang lain terus menyimpan perubahan. Isolation level adalah pengaturan yang menentukan apakah kamu melihat perubahan itu.\n\nDi tabel ini, dalam satu transaction, pemilik toko dua kali menanyakan berapa yang belum lunas. Di antara kedua query itu, Budi membayar 12. Dengan Read Committed, setiap query melihat apa yang tersimpan saat itu, jadi jawaban kedua 51. Dengan Repeatable Read, kamu terus melihat data seperti waktu query pertamamu, jadi pemilik toko mendapat 63 lagi.\n\nPostgres biasanya memakai Read Committed, dan MySQL Repeatable Read. Di SQLite cuma satu orang yang bisa menulis dalam satu waktu, jadi ini tidak bisa kamu coba di sini.",
        table: {
          caption: "Uang yang belum lunas, dalam satu transaction pemilik toko",
          head: [
            "Yang ditanyakan pemilik toko",
            "Read Committed",
            "Repeatable Read",
          ],
          rows: [
            ["Query pertama, sebelum Budi membayar", "63", "63"],
            ["Query kedua, setelah Budi membayar 12", "51", "63"],
          ],
        },
      },
      {
        title: "Dapatkan dua jumlah dari momen yang sama",
        prompt:
          "Sebuah laporan menanyakan dulu yang belum lunas, lalu yang sudah dibayar, dengan dua query. Kalau Budi membayar 12 di antara keduanya, 12 itu masuk di kedua angka. Tapi satu query selalu melihat data dari satu momen, juga dengan Read Committed.\n\nJadi tampilkan kedua jumlah itu dengan satu query, dalam satu baris: yang belum lunas dulu, lalu yang sudah dibayar. `CASE WHEN paid_on IS NULL THEN total ELSE 0 END` memberi total untuk pesanan yang belum lunas, dan 0 untuk pesanan yang sudah dibayar",
        cases: ["Budi sudah membayar"],
        hints: [
          "Setiap pesanan masuk ke salah satu dari dua jumlah itu. Berapa yang harus ditambahkannya ke jumlah yang satunya?",
          "Kamu butuh dua jumlah bersebelahan. Dengan WHERE, pesanan untuk salah satunya akan hilang",
          "Taruh CASE dari soal di dalam SUM. Untuk SUM kedua, pakai CASE yang sama, tapi tukar total dan 0",
        ],
      },
      {
        title: "Write skew: kedua pengecekan benar, hasilnya salah",
        body: "Sebuah toko punya aturan: harus selalu ada yang jaga. Ana mengecek siapa yang ada dan melihat Budi, jadi dia boleh pulang. Di saat yang sama Budi mengecek dan melihat Ana, jadi dia juga boleh pulang. Sekarang tidak ada yang jaga.\n\nIni bukan lost update. Ana mengubah barisnya sendiri dan Budi juga, jadi tidak ada yang tertimpa. Tapi masing-masing mengambil keputusan dari sesuatu yang sedang diubah oleh yang lain. Ini namanya write skew.\n\nDi gambar ini, tulisan di atas Ana dan Budi adalah yang mereka lihat waktu mengecek. Bagian keduanya menunjukkan hal yang sama dengan isolation level lain, Serializable. Ini gambar lagi, karena butuh dua orang.",
      },
      {
        title: "Pastikan selalu ada yang jaga di toko",
        question:
          "Dengan yang mana selalu ada yang jaga di toko, juga kalau Ana dan Budi mau pulang di saat yang sama?",
        options: [
          "Repeatable Read, karena dua-duanya jadi terus melihat dua orang",
          "Pengecekan kedua, tepat sebelum perubahannya disimpan",
          "Aturan `UNIQUE` untuk nama orang yang ada di toko",
          "Serializable, karena hasilnya sama seperti kalau mereka pulang bergantian",
        ],
        why: "Kalau mereka pulang bergantian, yang kedua melihat tidak ada orang lain, jadi dia tetap jaga. Serializable cuma mengizinkan hasil seperti itu, jadi salah satunya mendapat error. Aplikasinya harus menangkap error itu dan mencoba lagi. Dengan Repeatable Read, dua-duanya bisa pulang di Postgres dan MySQL, karena mereka mengubah baris yang berbeda. Serializable lebih lambat dan butuh percobaan ulang, jadi bukan pengaturan biasanya",
      },
      {
        title: "Tentukan apakah Read Committed cukup",
        question:
          "Database-nya memakai Read Committed, pengaturan biasa di Postgres. Apakah itu cukup untuk masing-masing ini?",
        groups: ["Cukup", "Butuh lebih"],
        items: [
          {
            text: "Jual satu eksemplar dengan `SET stock = stock - 1`",
            why: "Database menghitung sendiri stok barunya. Penjualan kedua menunggu, lalu memakai angka yang baru",
          },
          {
            text: "Hitung pendaftar untuk sebuah ruangan, lalu tambah satu kalau belum sampai 20",
            why: "Dua orang bisa sama-sama menghitung 19 sebelum salah satu pendaftarannya tersimpan, dan jadinya 21",
          },
          {
            text: "Tampilkan daftar semua buku di sebuah halaman",
            why: "Ini cuma satu query. Kalau ada buku yang ditambahkan tepat setelahnya, halamannya cuma sedikit lebih lama",
          },
          {
            text: "Buat laporan tahunan dengan sepuluh query, dan angka-angkanya harus cocok",
            why: "Setiap query melihat momen yang berbeda, jadi sebuah pembayaran bisa ada di satu angka tapi tidak di angka lain",
          },
          {
            text: "Dua orang mendaftar dengan username yang sama, dan kolomnya `UNIQUE`",
            why: "Database mengecek aturan `UNIQUE` untuk setiap baris baru, dengan isolation level apa pun",
          },
        ],
        hint: "Apakah kodenya memakai sesuatu yang dibaca sebelumnya, padahal sementara itu bisa diubah orang lain?",
      },
      {
        title: "Jelaskan 21 orang di kelas untuk 20",
        question:
          "Sebuah kelas punya 20 tempat. Dalam satu transaction, kodenya menghitung pendaftar, lalu menambah satu kalau belum sampai 20. Database-nya memakai Read Committed. Tadi malam 21 orang berhasil masuk, dan tidak ada error. Jelaskan ke rekan kerjamu bagaimana itu bisa terjadi, dan jelaskan satu cara mencegahnya. Apa kekurangan caramu?",
        sample:
          "Dua orang mendaftar di saat yang sama. Kedua transaction menghitung 19, karena pendaftaran yang satunya belum tersimpan. Jadi dua-duanya mengira masih ada tempat, dan masing-masing menambah barisnya sendiri. Tidak ada yang tertimpa, dan database tidak tahu aturan kita tentang 20, jadi tidak ada error. Untuk mencegahnya, kita bisa menyimpan jumlah tempat kosong di baris kelasnya. Setiap pendaftaran lalu dimulai dengan UPDATE courses SET places = places - 1 WHERE id = 4 AND places > 0. Pendaftarnya baru ditambahkan kalau ada baris yang berubah. Orang kedua harus menunggu yang pertama, dan mendapat 0 baris yang berubah kalau kelasnya sudah penuh. Kekurangannya, orang yang mendaftar di kelas yang sama harus saling menunggu sebentar. Kita juga harus menaikkan angkanya lagi kalau ada yang batal. Serializable juga bisa, tapi kodenya harus menangkap error-nya dan mencoba lagi.",
      },
    ],
  },
  locks: {
    title: "Menunggu baris yang terkunci",
    summary:
      "Lihat siapa harus menunggu siapa, dan buat waktu tunggunya singkat",
    blocks: [
      {
        title: "Baris yang diubah terkunci sampai transaction selesai",
        body: "Kalau sebuah transaction mengubah sebuah baris, baris itu dikunci sampai `COMMIT` atau `ROLLBACK`. Orang lain yang mau mengubah baris yang sama harus menunggu. Yang cuma membaca tidak menunggu, mereka melihat versi lamanya.\n\nTabel ini menunjukkannya dari atas ke bawah. Setiap baris adalah satu momen, dan Ana dan Budi masing-masing punya kolom sendiri. Budi baru bisa lanjut setelah `COMMIT` dari Ana.\n\nDi Postgres dan MySQL, `SELECT ... FOR UPDATE` mengunci sebuah baris sebelum kamu mengubahnya. SQLite tidak punya itu, karena di sana cuma satu transaction yang bisa menulis dalam satu waktu di seluruh database. Jadi tabel ini contoh, bukan query yang sungguh dijalankan.",
        table: {
          caption: "Dua transaction yang mengubah pesanan yang sama",
          head: ["Momen", "Ana", "Budi"],
          rows: [
            ["1", "BEGIN, mengubah pesanan 5", "BEGIN"],
            [
              "2",
              "Masih memegang kuncinya",
              "Mau mengubah pesanan 5, lalu menunggu",
            ],
            ["3", "COMMIT", "Perubahannya bisa lanjut"],
          ],
        },
      },
      {
        title: "Transaction yang menunggu bank",
        question:
          "Kalau seseorang membeli buku, kodenya melakukan ini: `BEGIN`, kurangi stoknya satu, minta uangnya ke bank, `COMMIT`. Hari ini bank butuh 8 detik untuk menjawab. Apa yang terjadi dengan orang lain yang membeli buku yang sama selama itu?",
        options: [
          "Tidak ada, karena setiap orang punya transaction sendiri",
          "Mereka langsung mendapat error, dan harus mencoba lagi",
          "Mereka tidak bisa melihat bukunya di situs sampai bank menjawab",
          "Mereka harus menunggu sampai pembelian pertama selesai",
        ],
        why: "Pembelian pertama mengubah baris berisi stoknya, jadi baris itu terkunci sampai `COMMIT`, selama 8 detik penuh. Setiap pembelian lain untuk buku ini harus mengubah baris yang sama, jadi semuanya menunggu. Buat transaction-nya singkat, dan jangan pernah menunggu sesuatu di luar database selama masih terbuka",
      },
      {
        title: "Di deadlock, dua transaction saling menunggu",
        body: "Ana memberi Budi sebagian saldo dari kartunya, kartu 1. Di saat yang sama, Budi memberi Ana sebagian saldo dari kartunya, kartu 2. Di tabel ini, setiap baris juga satu momen.\n\nSetelah momen 2, transaction Ana mengunci kartu 1, dan transaction Budi mengunci kartu 2. Lalu masing-masing butuh kartu yang dikunci oleh yang satunya. Dua-duanya tidak bisa lanjut, dan menunggu lebih lama tidak membantu, karena kuncinya baru dilepas di akhir. Ini namanya deadlock.\n\nDatabase menyadarinya. Salah satunya dihentikan dengan error, lalu yang lain bisa lanjut.",
        table: {
          caption: "Dua transaction yang masing-masing mengubah kedua kartu",
          head: ["Momen", "Transaction Ana", "Transaction Budi"],
          rows: [
            ["1", "BEGIN", "BEGIN"],
            ["2", "Mengubah kartu 1", "Mengubah kartu 2"],
            ["3", "Mau kartu 2, lalu menunggu", "Mau kartu 1, lalu menunggu"],
          ],
        },
      },
      {
        title: "Cegah deadlock antara dua kartu",
        question:
          "Deadlock ini sekarang terjadi beberapa kali seminggu. Apa yang mencegahnya, tanpa membuat semuanya lebih lambat?",
        options: [
          "Selalu ubah dulu kartu dengan `id` terkecil, siapa pun yang memberi saldo",
          "Beri setiap `UPDATE` transaction sendiri",
          "Biarkan kedua transaction menunggu lebih lama sebelum menyerah",
          "Baca kedua kartunya sebelum mengubah salah satunya",
        ],
        why: "Kalau begitu, kedua transaction mulai dari kartu 1. Yang kedua harus menunggu di situ, dan belum mengunci apa pun yang dibutuhkan yang pertama, jadi yang pertama bisa selesai. Dengan satu transaction untuk setiap `UPDATE`, saldo bisa hilang lagi di tengah jalan. Tetap tangkap error-nya dan coba lagi, karena di aplikasi besar selalu ada deadlock yang tidak terpikir",
      },
      {
        title: "Tentukan apa yang masuk ke transaction",
        question:
          "Seseorang membeli tiket. Mana yang harus dilakukan kodenya di antara `BEGIN` dan `COMMIT`?",
        groups: ["Di dalam", "Di luar"],
        items: [
          {
            text: "Tandai kursinya sudah terjual",
            why: "Kursi yang terjual dan pembayarannya harus tersimpan bersama, atau tidak sama sekali",
          },
          {
            text: "Kirim email bahwa tiketnya sudah dibeli",
            why: "Email tidak bisa ditarik kembali kalau ada yang gagal setelahnya. Server email juga bisa lambat",
          },
          {
            text: "Kurangi saldonya sebesar harga tiket",
            why: "Tanpa kursinya, orang itu membayar percuma. Jadi kedua perubahan harus terjadi, atau tidak satu pun",
          },
          {
            text: "Buat PDF tiketnya",
            why: "Ini butuh beberapa detik, dan pembeli lain tidak seharusnya menunggu itu",
          },
          {
            text: "Simpan siapa yang membeli kursinya, dan kapan",
            why: "Kursi yang terjual, tapi tidak ke siapa-siapa, adalah baris yang salah di database-mu",
          },
          {
            text: "Tunggu sampai orangnya membaca syarat dan ketentuan lalu menekan OK",
            why: "Itu bisa beberapa menit, dan selama itu baris kursinya terkunci",
          },
        ],
        hint: "Kalau bagian setelahnya gagal, apakah database harus membatalkan yang ini? Dan apakah prosesnya cepat?",
      },
    ],
  },
  migration: {
    title: "Mengubah tabel selama aplikasinya jalan",
    summary:
      "Ganti nama kolom secara bertahap, supaya kode lama dan baru tetap jalan",
    blocks: [
      {
        title: "Kode lama dan baru memakai tabel yang sama untuk sementara",
        body: "Versi baru sebuah aplikasi tidak sampai ke semua server di saat yang sama. Untuk sementara, kode lama dan baru jalan berdampingan, dengan database yang sama. Jadi perubahan tabel harus cocok untuk dua-duanya. Mengganti nama kolom tidak pernah cocok, karena kode lama meminta nama lama dan kode baru meminta nama baru.\n\nJadi lakukan bertahap. Tambahkan dulu kolom barunya. Lalu buat kodenya menulis ke kedua kolom, dan salin baris yang lama. Setelah itu, buat kodenya membaca kolom baru. Buang kolom lama paling akhir, waktu sudah tidak ada yang memakainya.\n\nKode ini menunjukkan cara menambah kolom, di sini `phone`. Baris yang sudah ada mendapat `NULL` di situ.",
      },
      {
        title: "Menit-menit pertama setelah ganti nama",
        question:
          "Kolom `day` seharusnya bernama `ordered_on`. Seseorang menjalankan ini di toko yang sedang ramai, dan kode barunya aktif 2 menit kemudian. Apa yang terjadi selama 2 menit itu?",
        options: [
          "Tidak ada, karena database masih ingat nama lamanya untuk sementara",
          "Semua pesanan gagal dengan error",
          "Pesanan baru tersimpan tanpa tanggal, jadi harus diisi nanti",
          "Perubahan namanya ditolak, karena aplikasinya masih memakai tabel itu",
        ],
        why: "Kode lama masih meminta `day`, padahal kolom itu sudah tidak ada, jadi semua query-nya memberi error. Kalau kode barunya diaktifkan duluan, itu juga gagal, karena `ordered_on` belum ada. Mengganti namanya sendiri sangat cepat, dan itu yang membuatnya kelihatan aman. Tapi di database yang ramai, `ALTER TABLE` yang cepat pun harus menunggu semua yang sedang memakai tabelnya, dan semua query baru mengantre di belakangnya",
      },
      {
        title: "Tambah kolom yang tidak dikenal kode lama",
        prompt:
          "Ini langkah pertamanya. Tambahkan kolom `ordered_on` ke `orders`. Kode lama tidak mengenal kolom ini, dan tetap harus bisa menambah pesanan",
        outcomes: [
          "Kode lama menambah pesanan",
          "Kode baru menambah pesanan",
          "Kode lama membaca",
          "Kode baru membaca",
          "Baris yang masih harus disalin",
        ],
        hints: [
          "Kode lama cuma mengirim tanggal dan total. Jadi kolom barunya berisi apa, dan apakah itu boleh?",
          "Dengan aturan seperti NOT NULL, semua pesanan dari kode lama akan ditolak",
          "Tulis ALTER TABLE orders ADD COLUMN, namanya, dan sebuah tipe, tanpa aturan",
        ],
      },
      {
        title: "Salin tanggalnya ke kolom baru",
        prompt:
          "Kode baru sekarang menulis ke kedua kolom, tapi pesanan yang lebih lama belum punya isi di `ordered_on`. Isi untuk pesanan-pesanan itu, dengan nilai dari `day`. Pesanan yang sudah punya `ordered_on` tidak boleh berubah",
        cases: ["ada yang sudah membetulkan kolom baru di satu pesanan"],
        hints: [
          "Di UPDATE, sebuah kolom bisa mendapat nilai dari kolom lain di baris yang sama",
          "Pesanan mana yang masih butuh nilai? Di situ kolom barunya kosong",
          "UPDATE orders, SET ordered_on jadi day, WHERE ordered_on IS NULL",
        ],
      },
      {
        title: "Yang bisa dilakukan selama kode lama masih jalan",
        question:
          "Kode lama dan baru jalan berdampingan selama satu jam. Mana yang bisa kamu lakukan di jam itu? Dan mana yang baru bisa setelah kode lamanya hilang?",
        groups: ["Boleh sekarang", "Nanti saja"],
        items: [
          {
            text: "Tambah kolom yang boleh kosong",
            why: "Kode lama tidak mengisi kolom ini, dan database menerimanya",
          },
          {
            text: "Buang kolom `day`",
            why: "Kode lama masih membaca dan menulis kolom ini, jadi query-nya akan gagal",
          },
          {
            text: "Tambah aturan NOT NULL ke `ordered_on`",
            why: "Kode lama menambah pesanan tanpa kolom ini, dan semuanya akan ditolak",
          },
          {
            text: "Salin nilainya ke kolom baru, 1.000 baris setiap kali",
            why: "Barisnya cuma terkunci sebentar. Lakukan sekali lagi di akhir, karena kode lama terus menambah baris",
          },
          {
            text: "Buat tabel baru yang cuma dipakai kode baru",
            why: "Kode lama tidak pernah meminta tabel ini, jadi tidak ada yang berubah untuknya",
          },
        ],
        hint: "Pikirkan INSERT atau SELECT berikutnya dari kode lama. Apakah masih berhasil setelah perubahan ini?",
      },
      {
        title: "Jelaskan kenapa ganti nama butuh lebih dari satu rilis",
        question:
          'Rekan kerjamu mau mengganti nama kolom waktu makan siang: "Cuma satu detik, dan tepat setelahnya kode barunya kuaktifkan." Jelaskan apa yang akan salah. Bagaimana urutan caramu, dan kenapa itu butuh lebih dari satu rilis?',
        sample:
          "Mengganti namanya memang satu detik, tapi kode di semua server tidak ikut terganti di detik yang sama. Selama kode lama masih jalan, yang diminta nama lamanya, dan semua pesanan gagal. Kalau kode barunya diaktifkan duluan, itu juga gagal, karena nama barunya belum ada. Saya akan menambahkan kolom barunya dulu, dan membolehkannya kosong, karena kode lama tidak mengisinya. Lalu kita rilis kode yang menulis ke kedua kolom. Setelah itu kita salin baris yang lama, sedikit demi sedikit. Lalu kita rilis kode yang membaca kolom baru. Sebelum ada kode yang berhenti menulis ke kolom lama, kolom itu juga harus boleh kosong. Kalau sudah tidak ada yang memakai kolom lama, baru kita buang. Ini butuh beberapa rilis, karena setiap langkah harus cocok dengan kode sebelum dan sesudahnya.",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Laporan pagi yang lambat",
    summary:
      "Buat laporannya cepat lagi, dan cegah dua orang membungkus paket yang sama",
    blocks: [
      {
        title: "Toko bukunya punya dua masalah",
        body: "Toko bukunya makin besar. Sekarang ada 500 pelanggan di lima kota, 10.000 pesanan, dan enam orang yang membungkus paket.\n\nAda dua hal yang salah. Setiap pagi pemiliknya membuka sebuah laporan, dan laporan itu makin lambat setiap minggu. Lalu kemarin, dua orang membungkus paket yang sama. Pemiliknya memintamu menyelesaikan keduanya.\n\nIsi tabelnya sudah benar, jadi biarkan seperti itu. Masalahnya ada di query-nya. Pertama, kamu mengerjakan tiga halaman laporan: penjualan bulan November, pesanan terlama yang masih `open`, dan pelanggan terbaik di setiap kota. Setelah itu, kamu menulis query yang memberikan sebuah paket ke satu orang saja.",
      },
      {
        title: "Jumlahkan pesanan November per kota",
        prompt:
          "Halaman pertama laporannya menampilkan berapa nilai pesanan di setiap kota pada bulan November 2026. Tampilkan kotanya dan jumlah totalnya. Query lamanya memilih bulan itu dengan substr(day, 1, 7) = '2026-11', dan itu yang membuatnya lambat. Ada index di `day`, dan di `id` kedua tabel. Tulis query-nya supaya yang dibaca cuma pesanan bulan November",
        cases: [
          "pesanan di hari terakhir bulan November totalnya lebih tinggi",
        ],
        work: "10.000 pesanan",
        hints: [
          "Kenapa query lamanya membaca semua pesanan? Lihat apa yang membungkus kolom day",
          "Di index, tanggal-tanggal bulan November letaknya bersebelahan. Yang pertama tanggal berapa, dan berhentinya di mana?",
          "Join kedua tabelnya. Pakai WHERE untuk tanggal mulai '2026-11-01' dan sebelum '2026-12-01', dan GROUP BY kotanya",
        ],
      },
      {
        title: "Cari pesanan open terlama dengan cepat",
        prompt:
          "Halaman kedua menampilkan lima pesanan terlama yang masih `open`, dengan query di bawah. Sudah ada index di `day`, tapi query-nya tetap membaca ribuan pesanan. Buat index yang membuatnya bisa berhenti setelah lima",
        work: "10.000 pesanan",
        hints: [
          "Di index, semua pesanan yang open harus bersebelahan. Urutannya harus bagaimana?",
          "Kamu butuh dua kolom. Yang dibandingkan dengan = ditaruh duluan",
          "Tulis CREATE INDEX pada orders, dengan status duluan lalu day di dalam kurung",
        ],
      },
      {
        title: "Cari dua pelanggan terbaik di setiap kota",
        prompt:
          "Halaman ketiga masih baru. Isinya dua pelanggan dengan belanja terbanyak di setiap kota. Tampilkan kotanya, namanya, dan jumlah total belanjanya. Kalau dua pelanggan berbagi peringkat kedua, tampilkan dua-duanya",
        cases: [
          "dua pelanggan di Bandung berbagi peringkat kedua, dan namanya sama",
          "dua pelanggan di Bandung berbagi peringkat pertama",
        ],
        hints: [
          "Kamu butuh dua langkah. Berapa belanja setiap pelanggan? Dan itu peringkat berapa di kotanya sendiri?",
          "Kamu bisa menaruh dua query di satu WITH, dengan koma di antaranya. Yang kedua membaca dari yang pertama",
          "Di query pertama, pakai SUM dan GROUP BY pelanggannya. Di yang kedua, pakai RANK dengan PARTITION BY city. Setelah WITH, ambil peringkat sampai 2",
        ],
      },
      {
        title: "Ambil paket yang belum diambil orang lain",
        prompt:
          "Waktu seseorang mengambil paket, kode lamanya mengecek dulu apakah paketnya masih bebas, lalu menulis namanya di `packer`. Jadi dua orang bisa mendapat paket yang sama. Tulis satu query yang melakukan keduanya. Query ini tidak boleh merebut paket yang sudah diambil orang lain. `?` pertama adalah nama pembungkusnya, dan yang kedua `id` paketnya",
        cases: ["paketnya sudah diambil Budi"],
        hints: [
          "Mengecek dan mengubah harus terjadi di query yang sama, supaya tidak ada yang bisa masuk di antaranya",
          "Apa isi `packer` kalau paketnya masih bebas? Pakai itu di syaratmu",
          "UPDATE parcels, SET packer jadi ?, WHERE id-nya ? AND packer IS NULL",
        ],
      },
      {
        title: "Jelaskan kenapa transaction tidak cukup",
        question:
          'Seorang rekan kerja melihat kode lama untuk mengambil paket. Isinya sebuah `SELECT` untuk melihat apakah paketnya bebas, lalu sebuah `UPDATE` dengan namanya. Dia bilang: "Beri BEGIN dan COMMIT di sekelilingnya, beres." Database-nya Postgres dengan pengaturan biasa. Jelaskan kenapa dua orang tetap bisa mendapat paket yang sama, dan apa bedanya dengan satu query buatanmu. Dari mana aplikasinya tahu siapa yang mendapat paketnya?',
        sample:
          "Transaction memastikan semua perubahan terjadi, atau tidak satu pun. Orang lain tidak dibuat menunggu selama kamu cuma membaca. Jadi dua orang bisa menjalankan SELECT di saat yang sama, dan dua-duanya melihat paket 2 masih bebas. Lalu dua-duanya menulis namanya. Yang terakhir menimpa yang pertama, dan dua-duanya mulai membungkus. Di query saya, pengecekannya jadi bagian dari UPDATE. Orang kedua harus menunggu sampai perubahan pertama tersimpan. Lalu database melihat barisnya lagi, menemukan sebuah nama di situ, dan tidak mengubah apa-apa. Database juga memberi tahu berapa baris yang berubah. Kalau 1, paketnya milikmu. Kalau 0, orang lain lebih dulu, dan aplikasinya bisa memberi tahu itu dan menampilkan paket berikutnya.",
      },
    ],
  },
}
