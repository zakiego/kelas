import type { PathText } from "@/i18n/lesson-text"
import type { sql as english } from "@/lessons/paths/sql"
import { advanced } from "./sql-advanced"
import { intermediate } from "./sql-intermediate"

export const sql: PathText<typeof english> = {
  title: "SQL dan database",
  summary:
    "Mengambil dan mengubah data di database, dan menjaganya tetap benar dan cepat",
  levels: {
    basic: {
      goal: "mengambil baris yang benar dari database, menghitungnya, dan mengubahnya",
    },
    intermediate: {
      goal: "merancang tabel yang menolak data yang salah dan tetap cepat saat isinya bertambah",
      needs: "SQL Dasar",
    },
    advanced: {
      goal: "mencari tahu kenapa sebuah query lambat, dan menjaga perubahan tetap benar saat banyak orang memakai database sekaligus",
      needs: "SQL Menengah",
    },
  },
  lessons: {
    ...intermediate,
    ...advanced,
    rows: {
      title: "Baris dan kolom",
      summary:
        "Lihat cara database menyimpan data dalam tabel, lalu ambil sebagian datanya",
      blocks: [
        {
          title: "Database menyimpan data dalam tabel",
          body: "Toko buku harus mengingat bukunya, pelanggannya, dan pesanan mereka. Semua itu disimpan di database, yaitu program yang menyimpan data dan menjawab pertanyaan tentang data itu. Datanya ada di dalam tabel, dan satu tabel adalah daftar berisi satu jenis hal.\n\nDi bawah ini ada tabel `books`. Setiap baris adalah satu judul di toko. Setiap kolom adalah satu keterangan tentang judul itu, misalnya penulis atau harganya, dan semua baris punya kolom yang sama. Jadi baris pertama bilang bahwa Emma ditulis Austen, harganya 8, dan ada 5 eksemplar.\n\n`id` adalah nomor yang cuma dimiliki satu baris di tabel ini. Dengan nomor itu kamu bisa menunjuk tepat satu buku, walaupun ada dua buku dengan judul yang sama.",
        },
        {
          title: "Satu eksemplar Emma lagi",
          question:
            "Toko menerima satu eksemplar `Emma` lagi. Apa yang harus berubah di tabel ini?",
          options: [
            "Tambah baris baru, karena bukunya bertambah satu",
            "`stock` di baris Emma, dari 5 jadi 6",
            "Tambah kolom baru untuk eksemplar yang baru",
            "Tidak ada, karena Emma sudah tercatat",
          ],
          why: "Di tabel ini, satu baris adalah satu judul, bukan satu eksemplar di rak, dan Emma sudah punya baris. Jumlah eksemplar adalah keterangan tentang judul itu. Tempatnya di kolom `stock`, jadi cuma angka itu yang berubah. Untuk tabel apa pun, tanyakan dulu satu baris di situ mewakili apa",
        },
        {
          title: "SELECT meminta kolom dari sebuah tabel",
          body: "Untuk mengambil data dari database, kamu memakai SQL, yaitu bahasa untuk bertanya tentang isi tabel. Satu pertanyaan seperti itu disebut query.\n\n`SELECT` menyebut kolom yang kamu mau, dipisah koma. `FROM` menyebut kolom itu ada di tabel mana. Jadi query di bawah meminta judul dan stok semua buku. Jawabannya juga berupa tabel. Isinya dua kolom itu, dengan satu baris untuk masing-masing dari 6 buku.\n\nBuat database, `SELECT` dan `select` sama saja. Kebanyakan orang menulis kata-kata SQL dengan huruf besar, supaya cepat kelihatan mana yang kata SQL dan mana yang nama tabel atau kolom.",
        },
        {
          title: "Buat daftar harga",
          prompt:
            "Toko butuh daftar harga untuk ditempel di kaca depan. Tulis query yang menampilkan judul dan harga semua buku, tanpa kolom lain",
          cases: ["ada buku baru masuk"],
          hints: [
            "Sebuah query menyebut dua hal: kolom mana yang kamu mau, dan kolom itu ada di tabel mana",
            "Contoh di teks tadi meminta judul dan stok. Kolom mana yang harus kamu ganti?",
            "Tulis SELECT dan kedua kolomnya dengan koma di tengah, lalu FROM dan nama tabelnya",
          ],
        },
        {
          title: "Pilih tabel yang tepat untuk tiap keterangan",
          question:
            "Toko ini punya tiga tabel. Di `books`, satu baris adalah satu judul. Di `customers`, satu baris adalah satu orang. Di `orders`, satu baris adalah satu pembelian. Setiap keterangan ini sebaiknya jadi kolom di tabel yang mana?",
          groups: ["books", "customers", "orders"],
          items: [
            {
              text: "Kota tempat tinggal seseorang",
              why: "Ini tentang orangnya. Kotanya tetap sama, apa pun yang dibeli orang itu",
            },
            {
              text: "Tanggal pembayarannya",
              why: "Orang yang sama bisa membeli sepuluh kali, dan setiap pembelian dibayar di tanggalnya sendiri",
            },
            {
              text: "Nama penulisnya",
              why: "Ini tentang judulnya. Tetap benar walaupun buku itu tidak pernah dibeli",
            },
            {
              text: "Berapa yang harus dibayar seseorang Senin lalu",
              why: "Ini tentang satu pembelian. Hari Jumat orang yang sama bisa membayar jumlah lain",
            },
            {
              text: "Sisa eksemplar di rak",
              why: "Setiap judul punya jumlah eksemplarnya sendiri. Siapa yang membeli eksemplar lainnya tidak berpengaruh",
            },
            {
              text: "Nomor telepon seseorang",
              why: "Nomor telepon itu tentang orangnya. Nomornya sama untuk semua yang dia beli",
            },
          ],
          hint: "Ini keterangan tentang apa: satu judul, satu orang, atau satu pembelian?",
        },
      ],
    },
    where: {
      title: "Memilih baris dengan WHERE",
      summary: "Ambil cuma baris yang memenuhi syarat",
      blocks: [
        {
          title: "WHERE mengambil baris yang memenuhi syarat",
          body: "Sering kali kamu tidak butuh semua baris. Setelah `WHERE` kamu menulis sebuah syarat, dan database mengeceknya untuk setiap baris. Kalau syaratnya benar, barisnya ikut di jawaban. Kalau tidak, barisnya tidak ikut. Query di bawah meminta buku yang harganya lebih dari 10, jadi dari 6 buku tersisa 3.\n\nKamu bisa membandingkan dengan `=`, `<>` (tidak sama dengan), `<`, `>`, `<=` (lebih kecil atau sama dengan) dan `>=` (lebih besar atau sama dengan).\n\nTeks ditulis di dalam kutip tunggal, misalnya `title = 'Emma'`. Angka tidak pakai kutip. Teksnya harus sama persis, jadi `'emma'` tidak menemukan Emma. MySQL biasanya tidak seketat itu, dan tidak membedakan huruf besar dan kecil.",
        },
        {
          title: "Cari buku yang habis",
          prompt:
            "Ada yang mau memesan eksemplar baru ke penerbit. Tampilkan judul semua buku yang stoknya habis, judulnya saja",
          cases: ["eksemplar terakhir buku lain ikut terjual"],
          hints: [
            "Syaratnya boleh tentang kolom yang tidak ikut ditampilkan",
            "Kolom mana yang berisi jumlah eksemplar? Dan berapa isinya kalau bukunya habis?",
            "SELECT title FROM books, lalu bandingkan stock dengan 0 setelah WHERE",
          ],
        },
        {
          title: "Hitung buku yang harganya di bawah 12",
          question: "Berapa baris yang keluar dari query ini?",
          options: ["3", "5", "6", "1"],
          why: "Yang harganya kurang dari 12 cuma Emma (8), Persuasion (9), dan Walden (7). Dracula dan Frankenstein harganya pas 12, dan 12 tidak kurang dari 12. Dengan `<=`, keduanya ikut, jadi 5 baris",
        },
        {
          title: "Cari semua buku dari satu penulis",
          prompt:
            "Klub baca mau membaca karya Austen bulan ini. Tampilkan judul dan stok semua buku karya Austen",
          cases: ["toko dapat satu buku Austen lagi"],
          hints: [
            "Syaratnya tentang penulis. Itu ada di kolom mana?",
            "Austen itu teks, bukan nama kolom. Bagaimana cara menunjukkannya ke database?",
            "Setelah WHERE, bandingkan author dengan 'Austen', di dalam kutip tunggal",
          ],
        },
        {
          title: "Buku untuk voucer senilai 12",
          prompt:
            "Seorang pelanggan punya voucer senilai 12. Tampilkan judul dan harga semua buku yang bisa didapat dengan voucer itu tanpa menambah uang",
          cases: ["ada buku seharga 11 dan buku seharga 13"],
          hints: [
            "Telusuri dulu daftarnya sendiri. Buku mana yang bisa kamu berikan untuk voucer ini?",
            "Bagaimana dengan buku yang harganya pas 12?",
            "Kamu butuh tanda untuk lebih kecil atau sama dengan",
          ],
        },
      ],
    },
    conditions: {
      title: "Menggabungkan syarat dengan AND dan OR",
      summary:
        "Pakai lebih dari satu syarat, dan kurung kalau keduanya dicampur",
      blocks: [
        {
          title: "AND butuh dua-duanya, OR cukup satu",
          body: 'Kamu bisa menulis dua syarat di satu `WHERE`. Dengan `AND`, dua-duanya harus benar untuk sebuah baris. Dengan `OR`, cukup salah satunya yang benar.\n\nHati-hati dengan kata "dan" di dalam pertanyaan. "Pelanggan dari Medan dan Makassar" terdengar seperti `AND`. Tapi database mengecek satu baris setiap kali, dan tidak ada pelanggan yang punya dua kota di satu baris. Jadi dengan `AND` hasilnya kosong.\n\nMaksud pertanyaannya: kotanya Medan, atau kotanya Makassar. Jadi yang kamu butuhkan `OR`. Query di bawah menampilkan Budi dari Medan dan Dewi dari Makassar. Perbandingannya harus ditulis lengkap di kedua sisi, jadi `city =` ada dua kali.',
        },
        {
          title: "Cari buku untuk dibawa pulang hari ini",
          prompt:
            "Seorang pelanggan punya voucer senilai 12, dan mau membawa pulang bukunya hari ini juga. Tampilkan judul dan harga semua buku yang bisa dipilih, tanpa menambah uang",
          cases: ["Emma habis dan Dracula ada lagi"],
          hints: [
            "Ada dua alasan kenapa sebuah buku tidak bisa dipilih. Kolomnya yang mana saja?",
            "Bukunya harus memenuhi dua-duanya. Kata mana yang kamu butuhkan, AND atau OR?",
            "Setelah WHERE, tulis syarat untuk harga, lalu AND, lalu syarat untuk stok",
          ],
        },
        {
          title: "Cari pelanggan di dua kota",
          prompt:
            "Toko mengirim selebaran ke pelanggan di Bandung dan di Medan. Tampilkan nama dan kota mereka",
          cases: ["ada pelanggan baru yang mendaftar"],
          hints: [
            "Lihat satu pelanggan saja. Apa yang harus benar tentang baris itu supaya dia dikirimi selebaran?",
            "Hasilnya kosong? Berarti query-mu mencari orang yang tinggal di dua kota sekaligus",
            "Tulis perbandingannya lengkap dua kali, satu untuk setiap kota, dengan OR di tengahnya",
          ],
        },
        {
          title: "AND dihitung sebelum OR",
          body: "Kalau `AND` dan `OR` dipakai bersama, database menghitung `AND` dulu, seperti × sebelum + di hitungan biasa. Query di bawah kelihatannya mencari buku di atas 10 karya Austen atau Shelley. Tapi database membacanya begini: semua buku Austen, atau buku Shelley yang harganya lebih dari 10.\n\nJadi Emma yang harganya 8 dan Persuasion yang harganya 9 ikut keluar, karena harga cuma dicek untuk Shelley.\n\nDengan kurung kamu menunjukkan mana yang satu paket, dan bagian itu dihitung dulu. Kalau kedua penulisnya diberi kurung, harga dicek untuk dua-duanya, dan yang tersisa cuma Frankenstein seharga 12. Kalau kamu mencampur `AND` dan `OR`, selalu tambahkan kurung, supaya tidak ada yang harus menebak maksudmu.",
        },
        {
          title: "Buku untuk meja dekat pintu",
          prompt:
            "Meja dekat pintu dipakai untuk buku karya Austen atau Melville. Buku yang habis tidak bisa ditaruh di situ. Tampilkan judul buku yang bisa dipajang",
          cases: ["yang habis justru karya Melville"],
          hints: [
            "Ada tiga syarat di sini, dan dua di antaranya satu paket. Yang mana?",
            "Buku yang habis masih ikut? Berarti stoknya cuma dicek untuk salah satu penulis",
            "Beri kurung di bagian dengan kedua penulisnya. Setelah itu tulis AND dan syarat untuk stoknya",
          ],
        },
      ],
    },
    null: {
      title: "NULL artinya nilainya tidak ada",
      summary: "Cari baris yang salah satu isinya belum ada",
      blocks: [
        {
          title: "NULL bukan nol dan bukan teks kosong",
          body: "Di bawah ini ada tabel `orders`. Setiap baris adalah satu pesanan, dan `customer_id` adalah `id` pelanggan yang memesannya. Kolom `paid_on` berisi tanggal pesanan itu dibayar.\n\nAda pesanan yang belum dibayar, jadi belum ada tanggal yang bisa diisi. Angka 0 bukan tanggal, dan teks kosong juga bukan. Untuk itu database punya `NULL`. `NULL` sendiri bukan sebuah nilai. Artinya nilainya tidak ada atau belum diketahui. Di tabel ini, `paid_on` isinya `NULL` untuk pesanan 3, 5, dan 7.\n\n`NULL` juga tidak sama dengan nol. Harga 0 artinya bukunya gratis, sedangkan harga `NULL` artinya harganya belum diisi.",
        },
        {
          title: "Mencari pesanan yang belum dibayar",
          question:
            "Seseorang mau melihat pesanan yang belum dibayar. Apa hasil query ini?",
          options: [
            "Tiga pesanan yang belum dibayar",
            "Semua pesanan, karena syaratnya kosong",
            "Tidak ada baris sama sekali",
            "Error, karena NULL bukan teks",
          ],
          why: "Syaratnya tidak benar untuk satu baris pun, bahkan untuk tiga pesanan yang `paid_on`-nya `NULL`. Alasannya dijelaskan di langkah berikutnya. Database tidak menampilkan error, dan itu yang membuat kesalahan ini berbahaya: hasil yang kosong terlihat seperti semua orang sudah membayar",
        },
        {
          title: "Cari nilai yang tidak ada dengan IS NULL",
          body: 'Bayangkan kamu tidak tahu tanggal lahir Ana, dan tidak tahu juga tanggal lahir Budi. Apakah tanggal lahir mereka sama? Kamu tidak bisa bilang ya atau tidak. SQL juga begitu: kalau sesuatu dibandingkan dengan `NULL`, hasilnya bukan benar atau salah, tapi tidak diketahui. Itu berlaku untuk `=` dan `<>`, bahkan untuk `NULL = NULL`.\n\n`WHERE` cuma mengambil baris yang syaratnya benar. Hasil "tidak diketahui" tidak dihitung sebagai benar, jadi barisnya tidak ikut.\n\nMakanya SQL punya cara lain untuk mengecek ini. `paid_on IS NULL` benar kalau nilainya tidak ada, dan `paid_on IS NOT NULL` benar kalau nilainya ada. Query di bawah menampilkan tiga pesanan yang belum dibayar.',
        },
        {
          title: "Cari pesanan yang sudah dibayar",
          prompt: "Tampilkan `id` dan `total` semua pesanan yang sudah dibayar",
          cases: ["pesanan 3 ikut dibayar"],
          hints: [
            "Pesanan yang sudah dibayar punya tanggal di salah satu kolomnya. Tanggal berapa tidak penting",
            "Membandingkan dengan `<> NULL` hasilnya tidak diketahui untuk semua baris, jadi tidak ada yang keluar. Kamu butuh cara mengecek yang satunya",
            "Lihat di teks tadi cara mengecek yang ada NOT-nya, lalu pakai untuk kolom paid_on",
          ],
        },
        {
          title: "Cari semua yang di luar Bandung",
          prompt:
            "Toko di Bandung akan tutup, dan semua pelanggan yang tidak tinggal di kota itu dikirimi surat. Eko belum pernah memberi tahu tempat tinggalnya, dan dia juga harus dapat surat. Tampilkan nama mereka",
          cases: [
            "Fitri mendaftar tanpa kota, dan Gilang dari Bandung ikut mendaftar",
          ],
          hints: [
            "Coba cari dulu semua yang kotanya bukan Bandung. Siapa yang tidak muncul di hasilnya?",
            "Kota Eko isinya NULL. Perbandingan dengan NULL hasilnya tidak diketahui, jadi barisnya tidak ikut",
            "Kamu butuh dua syarat dengan OR di tengahnya. Yang kedua untuk orang yang kotanya tidak ada, seperti Eko",
          ],
        },
      ],
    },
    sort: {
      title: "Mengurutkan baris dan mengambil beberapa yang pertama",
      summary:
        "Urutkan baris dengan ORDER BY, lalu batasi jumlahnya dengan LIMIT",
      blocks: [
        {
          title: "Tanpa ORDER BY, urutan baris bisa apa saja",
          body: "Tabel tidak punya urutan tetap, jadi tanpa `ORDER BY` urutan baris di hasilnya bisa apa saja. `ORDER BY price` mengurutkan dari harga terendah ke tertinggi. Kalau ditambah `DESC` di belakangnya, urutannya dari tinggi ke rendah.\n\nKamu bisa menambah kolom kedua. Kolom itu cuma dipakai untuk baris yang kolom pertamanya sama. Di query di bawah, harga Dracula dan Frankenstein sama-sama 12, jadi di situ `title` yang menentukan, dan Dracula duluan.\n\n`LIMIT 3` mengambil tiga baris pertama setelah diurutkan. Letaknya di akhir query.\n\nLetak baris yang berisi `NULL` beda-beda di setiap database: ada yang menaruhnya paling awal, ada yang paling akhir.",
        },
        {
          title: "Tampilkan tiga pesanan terbaru",
          prompt:
            "Layar di belakang toko menampilkan tiga pesanan terbaru, dengan yang paling baru di atas. Tampilkan `id` dan `day`-nya",
          cases: [
            "ada pesanan lama yang telat dicatat, jadi id yang lebih besar belum tentu pesanan yang lebih baru",
          ],
          hints: [
            "Kolom mana yang menyebut kapan pesanan dibuat? Tanggalnya diawali tahun, jadi mengurutkannya sebagai teks sama dengan mengurutkan menurut waktu",
            "Kalau yang terbaru di atas, tanggalnya urut dari besar ke kecil",
            "Pakai ORDER BY dengan tanggalnya dan DESC, lalu LIMIT setelah itu",
          ],
        },
        {
          title: "Halaman tanpa ORDER BY",
          question:
            "Sebuah halaman menampilkan pesanan dengan query tanpa `ORDER BY`. Selama setahun, hasilnya selalu urut menurut `id`. Apa artinya itu untuk besok?",
          options: [
            "Besok urut lagi, karena baris disimpan menurut urutan id",
            "Besok urut lagi, karena database ingat urutan yang pernah kamu minta",
            "Besok urut lagi, selama tidak ada baris yang dihapus",
            "Tidak ada artinya. Baris yang sama bisa keluar dengan urutan lain",
          ],
          why: "Tanpa `ORDER BY`, database memberikan baris dengan cara yang paling cepat. Cara itu bisa berubah kalau datanya bertambah, kalau ada yang menambahkan index supaya pencarian lebih cepat, atau kalau versi database-nya baru. Jadi kalau urutannya penting untuk halamanmu, tulis `ORDER BY`",
        },
        {
          title: "Urutkan daftar harga",
          prompt:
            "Buat daftar harga dari yang murah ke yang mahal. Kalau ada buku dengan harga yang sama, urutkan buku-buku itu menurut judul, sesuai abjad. Tampilkan `title` dan `price`",
          cases: ["ada tiga buku seharga 9"],
          hints: [
            "Ada dua buku seharga 12. Kalau cuma diurutkan menurut harga, tidak ada yang menentukan mana yang duluan",
            "Kamu bisa mengurutkan dengan lebih dari satu kolom. Kolom kedua cuma dipakai kalau isi kolom pertama sama",
            "Setelah ORDER BY, tulis kedua kolomnya dengan koma di tengah, harganya duluan",
          ],
        },
        {
          title: "Buku termahal yang bisa dibawa pulang",
          prompt:
            "Ada yang mau membeli buku termahal yang bisa dibawa pulang sekarang juga. Kalau ada dua yang harganya sama, ambil yang lebih dulu menurut abjad. Tampilkan `title`-nya",
          cases: ["buku termahalnya habis, dan dua berikutnya sama harganya"],
          hints: [
            "Kerjakan dalam dua bagian: buku mana yang bisa dibawa pulang, dan mana yang paling atas kalau diurutkan?",
            "Pilih barisnya dulu, baru urutkan. Menulisnya di query juga dengan urutan itu",
            "Urutannya: SELECT, FROM, WHERE, ORDER BY, LIMIT. Kamu cuma butuh satu baris",
          ],
        },
      ],
    },
    groups: {
      title: "Menghitung dan menjumlahkan baris",
      summary:
        "Dapatkan satu angka dari banyak baris, atau satu angka per kelompok",
      blocks: [
        {
          title: "COUNT dan SUM memberi satu baris untuk seluruh tabel",
          body: "Sejauh ini, hasilnya selalu baris dari tabel. Dengan `COUNT` dan `SUM` kamu mendapat angka tentang banyak baris sekaligus. `COUNT(*)` menghitung jumlah baris, dan `SUM(total)` menjumlahkan semua angka di kolom `total`.\n\nKalau diisi sebuah kolom, `COUNT` cuma menghitung baris yang punya nilai di kolom itu. Jadi `COUNT(paid_on)` tidak menghitung baris yang `paid_on`-nya `NULL`.\n\nQuery di bawah memberi satu baris berisi tiga angka. Ada 7 pesanan, dan 4 di antaranya sudah dibayar. Total dari ketujuh pesanan itu kalau dijumlahkan 101. Dengan `AS` kamu menentukan nama kolom di hasilnya, di sini `orders`, `paid`, dan `money`.",
        },
        {
          title: "Jumlahkan yang belum dibayar",
          prompt:
            "Berapa uang yang masih harus diterima toko ini? Berikan satu angka: total dari semua pesanan yang belum dibayar, dijumlahkan",
          cases: ["pesanan 5 dibayar"],
          hints: [
            "Pilih dulu baris yang tepat, lalu jumlahkan totalnya. Keduanya bisa dilakukan di satu query",
            "Di pelajaran tentang NULL kamu mencari pesanan yang belum dibayar. Syarat apa yang kamu pakai di situ?",
            "Tulis SUM dengan kolomnya di dalam kurung setelah SELECT, dan syarat dengan IS NULL setelah WHERE",
          ],
        },
        {
          title: "GROUP BY membuat satu baris per kelompok",
          body: "Sering kali kamu tidak mau satu angka untuk seluruh tabel, tapi satu angka untuk setiap penulis atau setiap pelanggan. `GROUP BY author` mengumpulkan baris yang penulisnya sama jadi satu kelompok. Di hasilnya, setiap kelompok jadi satu baris.\n\nQuery di bawah membuat 5 kelompok dari 6 buku. Austen punya 2 buku, jadi di barisnya tertulis 2. Empat penulis lainnya masing-masing punya 1 buku.\n\nSetelah `SELECT` kamu bisa memakai dua jenis hal. Yang pertama kolom yang dipakai untuk mengelompokkan, di sini `author`. Yang kedua sesuatu tentang seluruh kelompok, misalnya `COUNT(*)`, `SUM(price)`, atau `MAX(price)` untuk harga tertinggi di dalamnya.",
        },
        {
          title: "Query yang ditolak kebanyakan database",
          question:
            "Kebanyakan database memberi error untuk query ini. Apa masalahnya?",
          options: [
            "Austen punya dua judul, padahal kelompok Austen cuma jadi satu baris di hasilnya",
            "`COUNT(*)` menghitung semua buku, jadi tidak bisa sebaris dengan satu penulis dan satu judul",
            "`GROUP BY` cuma bisa untuk angka, sedangkan penulis itu teks",
            "Kelompoknya tidak punya urutan, jadi database tidak tahu mana yang duluan",
          ],
          why: "Setiap kelompok jadi satu baris, dan baris itu cuma muat satu judul. Kelompok Austen punya dua, Emma dan Persuasion, dan query-nya tidak menyebut mana yang harus ditampilkan. SQLite, database di pelajaran ini, memilih salah satu begitu saja. Aplikasi Kelas menolak query ini, sama seperti Postgres",
        },
        {
          title: "Pesanan dan uang per pelanggan",
          prompt:
            "Untuk setiap `customer_id` di tabel, tampilkan jumlah pesanan pelanggan itu, dan total semua pesanannya kalau dijumlahkan",
          cases: ["pelanggan 4 memesan dua kali di hari yang sama"],
          hints: [
            "Baris mana saja yang masuk satu kelompok di sini? Dan apa yang mau kamu tahu tentang satu kelompok?",
            "Kamu butuh tiga kolom: yang dipakai untuk mengelompokkan, sebuah hitungan, dan sebuah jumlah",
            "Pakai GROUP BY customer_id. Setelah SELECT, tulis kolom yang sama, COUNT(*) dan SUM(total)",
          ],
        },
        {
          title: "Pesanan dan yang sudah dibayar per pelanggan",
          prompt:
            "Untuk setiap `customer_id`, tampilkan jumlah pesanan pelanggan itu, dan di sebelahnya berapa yang sudah dibayar",
          cases: [
            "satu pelanggan belum membayar sama sekali, dan pelanggan lain membayar dua kali di hari yang sama",
          ],
          hints: [
            "Kalau kamu pakai WHERE untuk pesanan yang sudah dibayar, yang lainnya hilang, padahal kamu butuh itu untuk angka pertama",
            "Ada dua cara memakai COUNT. Salah satunya tidak menghitung baris yang kolomnya NULL",
            "COUNT(*) menghitung semua baris di kelompok itu. Masukkan kolom tanggal bayar ke COUNT yang kedua",
          ],
        },
      ],
    },
    having: {
      title: "Memilih kelompok dengan HAVING",
      summary:
        "WHERE mengecek baris satu per satu, HAVING mengecek seluruh kelompok",
      blocks: [
        {
          title: "HAVING adalah syarat untuk kelompok",
          body: "Misalnya kamu mau tahu penulis mana yang punya lebih dari satu judul di toko. `WHERE COUNT(*) > 1` menghasilkan error. `WHERE` mengecek baris satu per satu, dan itu terjadi sebelum kelompoknya dibuat, jadi belum ada yang bisa dihitung.\n\n`HAVING` juga sebuah syarat, tapi untuk satu kelompok utuh. Database mengeceknya setelah `GROUP BY`, dan membuang kelompok yang tidak memenuhi syarat. Query di bawah membuat 5 kelompok, dan cuma kelompok Austen yang barisnya lebih dari satu.\n\nJadi urutan kerjanya begini: `WHERE` memilih baris, `GROUP BY` membuat kelompok dari baris yang tersisa, dan `HAVING` memilih kelompok. Menulisnya juga dengan urutan itu.",
        },
        {
          title: "Cek satu baris atau seluruh kelompok",
          question:
            "Semua ini adalah syarat di dalam sebuah query. Letaknya di mana?",
          groups: ["WHERE", "HAVING"],
          items: [
            {
              text: "Hitung pesanan bulan Maret saja",
              why: "Setiap pesanan punya tanggalnya sendiri, jadi kamu bisa mengecek tiap pesanan sendiri-sendiri",
            },
            {
              text: "Cuma pelanggan yang memesan minimal dua kali",
              why: "Dari satu pesanan kamu tidak tahu ada berapa pesanan lainnya. Semuanya harus dihitung dulu",
            },
            {
              text: "Cuma pesanan di atas 20",
              why: "Totalnya ada di baris pesanan itu sendiri, jadi tidak ada yang perlu dijumlahkan",
            },
            {
              text: "Cuma pelanggan yang belanjanya di atas 20 kalau semua pesanannya dijumlahkan",
              why: "Tidak ada baris yang berisi jumlah itu. Kamu baru tahu setelah semua pesanan seorang pelanggan dijumlahkan",
            },
            {
              text: "Cuma penulis yang buku termurahnya di atas 10",
              why: "Untuk tahu buku termurah seorang penulis, kamu harus melihat semua buku penulis itu",
            },
            {
              text: "Buku yang habis tidak ikut",
              why: "Stoknya ada di baris buku itu, jadi kamu bisa mengecek tiap buku sendiri-sendiri",
            },
          ],
          hint: "Bisakah kamu mengeceknya kalau cuma melihat satu baris, atau kamu butuh baris lainnya juga?",
        },
        {
          title: "Cari pelanggan dengan tiga pesanan atau lebih",
          prompt:
            "Setiap pelanggan yang sudah memesan tiga kali atau lebih mendapat kartu. Tampilkan `customer_id`-nya dan jumlah pesanannya",
          cases: ["pelanggan 2 memesan dua kali lagi"],
          hints: [
            "Buat dulu satu kelompok untuk setiap pelanggan. Setelah itu, putuskan kelompok mana yang ikut",
            "Yang harus dicek adalah jumlah baris di sebuah kelompok, dan itu baru diketahui setelah GROUP BY",
            "Pakai GROUP BY dengan pelanggannya, lalu HAVING dengan hitungan 3 atau lebih",
          ],
        },
        {
          title: "Cari pertanyaan di balik sebuah query",
          question: "Query ini menjawab pertanyaan yang mana?",
          options: [
            "Siapa yang punya lebih dari satu pesanan, dan total belanjanya lebih dari 10?",
            "Siapa yang punya lebih dari satu pesanan, dan minimal satu di antaranya di atas 10?",
            "Siapa yang punya lebih dari satu pesanan di atas 10?",
            "Siapa yang cuma punya pesanan di atas 10?",
          ],
          why: "`WHERE` jalan duluan, jadi semua pesanan yang nilainya 10 atau kurang sudah hilang sebelum kelompoknya dibuat. Setelah itu, `COUNT(*)` cuma menghitung pesanan di atas 10, dan jumlahnya harus minimal dua. Untuk dua pilihan pertama, pesanan yang kecil juga harus ikut dihitung",
        },
        {
          title: "Cari pelanggan yang utangnya lebih dari 12",
          prompt:
            "Ada pesanan yang belum dibayar. Seorang pelanggan dikirimi pengingat kalau pesanannya yang belum dibayar jumlahnya lebih dari 12. Tampilkan `customer_id`-nya dan berapa utangnya",
          cases: [
            "pelanggan 1 punya dua pesanan kecil yang belum dibayar, dan pelanggan 4 berutang 13",
          ],
          hints: [
            "Ada dua syarat di sini. Satu tentang satu pesanan, dan satu lagi tentang seluruh utang seorang pelanggan",
            "Pesanan yang sudah dibayar tidak boleh ikut dijumlahkan, jadi harus dibuang sebelum kelompoknya dibuat",
            "Pakai WHERE untuk pesanan yang belum dibayar, GROUP BY untuk pelanggannya, dan HAVING untuk jumlahnya",
          ],
        },
      ],
    },
    join: {
      title: "Menggabungkan dua tabel dengan JOIN",
      summary: "Taruh setiap pesanan di sebelah pelanggan yang memesannya",
      blocks: [
        {
          title: "JOIN menyandingkan baris yang cocok",
          body: "Pesanan cuma menyimpan nomor pelanggannya, di `customer_id`. Namanya ada di tabel `customers`. Jadi nama itu cukup disimpan satu kali, tidak diulang di setiap pesanan.\n\n`JOIN` menggabungkan kedua tabel itu. Setiap pesanan disandingkan dengan pelanggannya, jadi satu baris. Setelah `ON` kamu menulis kapan dua baris itu berpasangan. Di sini, kalau `id` pelanggan sama dengan `customer_id` di pesanan.\n\nKedua tabel punya kolom bernama `id`, jadi tulis nama tabelnya di depan: `orders.id` atau `customers.id`.\n\nDi gambar ini, satu paket adalah satu pesanan, dan nomor di paketnya adalah `customer_id`. Satu foto adalah satu baris di hasilnya.",
        },
        {
          title: "Buat daftar untuk membungkus paket",
          prompt:
            "Orang yang membungkus paket perlu tahu paketnya untuk siapa. Untuk setiap pesanan, tampilkan `id` pesanannya, lalu nama dan kota pelanggannya",
          cases: ["Eko memesan sesuatu"],
          hints: [
            "Ambil satu pesanan dan cari sendiri pelanggannya: nomor mana yang kamu cari di tabel satunya?",
            "Setelah ON kamu membandingkan dua kolom, satu dari setiap tabel. Isi keduanya harus nomor pelanggan",
            "Tulis FROM orders JOIN customers ON, lalu setelahnya customers.id = orders.customer_id",
          ],
        },
        {
          title: "Cek join yang tidak memberi error",
          question:
            "Query ini tidak memberi error, dan hasilnya daftar nama yang rapi. Tapi ada yang salah. Apa itu?",
          options: [
            "Tidak ada, kedua sisi `ON` sama-sama id, jadi setiap pesanan ketemu pelanggannya",
            "Pesanan 1 dipasangkan dengan pelanggan 1, dan pesanan 2 dengan pelanggan 2, padahal bukan mereka yang memesan",
            "Namanya ada di customers, jadi tabel itu harus ditulis setelah `FROM`, dan orders setelah `JOIN`",
            "Pesanannya lebih banyak daripada pelanggannya, jadi pesanan terakhir mendapat nama yang salah",
          ],
          why: "`ON` di sini membandingkan nomor pesanan dengan nomor pelanggan, padahal keduanya tidak ada hubungannya. Pesanan 2 dibuat oleh pelanggan 3, Citra, tapi di sini tertulis Budi. Pesanan 6 dan 7 hilang, karena tidak ada pelanggan bernomor 6 atau 7. Database tidak tahu kalau maksudmu lain, jadi selalu cek satu baris sendiri sebelum kamu percaya sebuah join",
        },
        {
          title: "Cari nama untuk pesanan yang belum dibayar",
          prompt:
            "Toko mau menelepon semua orang yang masih harus membayar. Untuk setiap pesanan yang belum dibayar, tampilkan nama pelanggannya dan `total`-nya",
          cases: [
            "Ana membayar pesanan 3, dan Dewi punya pesanan kecil yang belum dibayar",
          ],
          hints: [
            "Tulis dulu join-nya saja, dan lihat baris yang keluar. Mana yang kamu butuhkan?",
            "Hasil join bisa dipakai seperti satu tabel besar, jadi WHERE bekerja di situ seperti biasa",
            "WHERE ditulis di bawah JOIN dan ON-nya. Cek di situ apakah kolom tanggal bayarnya IS NULL",
          ],
        },
        {
          title: "Jumlahkan uang per kota",
          prompt:
            "Pemilik toko mau tahu uangnya datang dari kota mana saja. Tampilkan setiap kota yang punya pesanan, dan jumlah total semua pesanan dari kota itu",
          cases: [
            "Dewi dari Makassar memesan dua kali dengan jumlah yang sama",
          ],
          hints: [
            "Uangnya ada di satu tabel dan kotanya di tabel lain. Jadi keduanya harus digabung dulu",
            "Setelah setiap pesanan punya kota di sebelahnya, kamu mau satu baris untuk setiap kota. Kata apa yang membuat kelompok?",
            "Join kedua tabelnya, pakai GROUP BY dengan kotanya, dan ambil SUM dari total",
          ],
        },
      ],
    },
    "join-rows": {
      title: "Menghitung dengan benar setelah join",
      summary:
        "Lihat kenapa seorang pelanggan bisa muncul tiga kali di hasilnya, atau tidak sama sekali",
      blocks: [
        {
          title: "Join memberi satu baris untuk setiap pasangan",
          body: "Gampang mengira bahwa join mempertahankan baris dari tabel pertama dan cuma menambahkan kolom. Padahal join membuat satu baris untuk setiap pasangan, yaitu setiap dua baris yang cocok menurut `ON`.\n\nQuery di bawah mulai dari `customers`, tabel berisi 5 baris. Tapi hasilnya 7 baris, satu untuk setiap pesanan. Ana punya tiga pesanan, jadi dia muncul tiga kali. Dewi dan Eko belum pernah memesan, jadi mereka tidak punya pasangan dan tidak muncul sama sekali.\n\nTabel mana yang ditulis duluan tidak berpengaruh di sini. Dengan `FROM orders JOIN customers` kamu mendapat 7 pasangan yang sama.",
        },
        {
          title: "Perkirakan jumlah barisnya",
          question:
            "Ana memesan dua kali lagi. Sekarang ada 5 pelanggan dan 9 pesanan. Join yang sama menghasilkan berapa baris?",
          options: [
            "5, satu untuk setiap pelanggan",
            "9, satu untuk setiap pesanan",
            "14, baris kedua tabel dijumlahkan",
            "45, setiap pelanggan dengan setiap pesanan",
          ],
          why: "Setiap pesanan punya tepat satu pelanggan, jadi setiap pesanan memberi satu pasangan, dan 9 pesanan memberi 9 baris. Jumlah pelanggan tidak mengubah itu. Angka 45 baru muncul kalau setiap pelanggan disandingkan dengan setiap pesanan, dan di sini `ON` mencegah itu",
        },
        {
          title: "DISTINCT menghitung setiap pelanggan satu kali",
          body: "Setelah join, `COUNT(*)` menghitung jumlah pasangan. Ana punya tiga, jadi dia terhitung tiga kali. Untuk menghitung pelanggannya sendiri, kamu butuh `DISTINCT`, yang membuang duplikat.\n\nSetelah join ini, kolom `customers.id` berisi angka 1, 1, 1, 2, 2, 3, dan 3. `COUNT(DISTINCT customers.id)` menghitung setiap angka yang berbeda satu kali, jadi hasilnya 3. Query di bawah menunjukkan bahwa ada 7 pasangan, dari 3 orang.\n\nPakai `id` untuk ini, bukan nama. Kalau ada dua pelanggan yang sama-sama bernama Ana, hitungan nama menganggap mereka satu orang.",
        },
        {
          title: "Hitung pesanan tiap pelanggan beserta namanya",
          prompt:
            "Tampilkan `id` dan `name` semua pelanggan yang pernah memesan, dan jumlah pesanannya. Dua pelanggan bisa punya nama yang sama, jadi kelompokkan dengan kedua kolom itu, dipisah koma",
          cases: ["pelanggan lain yang bernama Ana juga memesan"],
          hints: [
            "Tulis dulu join-nya. Hasilnya satu baris untuk setiap pesanan, dan baris-baris itulah yang mau kamu hitung",
            "Kamu butuh satu kelompok untuk setiap pelanggan. Kalau cuma pakai nama, dua orang bernama Ana masuk ke kelompok yang sama",
            "Pakai GROUP BY dengan id dan nama. Setelah SELECT, tulis keduanya dan COUNT(*)",
          ],
        },
        {
          title: "Hitung pembeli di setiap kota",
          prompt:
            "Untuk setiap kota yang punya pesanan, tampilkan jumlah pelanggan di sana yang pernah memesan. Pelanggan dengan tiga pesanan tetap dihitung satu",
          cases: ["Dewi memesan, begitu juga Budi lain dari Medan"],
          hints: [
            "Ada lima pesanan dari Bandung, tapi yang memesan bukan lima pelanggan yang berbeda",
            "Buat satu kelompok untuk setiap kota. Yang harus dihitung di dalam kelompoknya apa, baris atau orang?",
            "Pakai COUNT(DISTINCT ...) dengan id pelanggan di dalamnya, dan GROUP BY dengan kotanya",
          ],
        },
      ],
    },
    change: {
      title: "Mengubah dan menghapus baris",
      summary: "Lihat kenapa UPDATE dan DELETE butuh WHERE",
      blocks: [
        {
          title: "UPDATE mengubah semua baris yang cocok",
          body: "`UPDATE` mengubah baris yang sudah ada di tabel. Setelah `SET` kamu menulis kolomnya dan nilai barunya. Setelah `WHERE` kamu menulis baris mana yang diubah. Query di bawah menaikkan harga buku 3 sebanyak 1. Di sisi kanan `SET`, `price` adalah harga sebelum diubah, jadi 9 menjadi 10.\n\nSemua baris yang cocok ikut berubah. Tanpa `WHERE`, itu berarti seluruh tabel, dan database tidak bertanya apakah kamu yakin. Makanya banyak orang menjalankan `SELECT` dulu dengan `WHERE` yang sama, untuk melihat baris mana yang akan berubah.\n\nDi gambar ini, kertasnya adalah query. Stempelnya menulis harga baru di setiap buku yang cocok.",
        },
        {
          title: "Turunkan harga satu buku",
          prompt:
            "Walden, buku nomor 6, turun harga: mulai sekarang harganya 5. Ubah harganya, dan jangan ubah buku yang lain",
          cases: ["ada edisi lain dari Walden"],
          hints: [
            "Sebutkan tabel mana yang diubah, apa nilai barunya, dan untuk baris yang mana. Menulisnya juga dengan urutan itu",
            "Bagaimana cara menunjuk tepat satu baris? Pakai sesuatu yang tidak dimiliki baris lain",
            "UPDATE tabelnya, SET harganya jadi 5, WHERE id-nya 6",
          ],
        },
        {
          title: "Mengembalikan harga yang lama",
          question:
            "Seseorang tidak sengaja menjalankan query ini di database toko yang asli, dan sekarang semua buku harganya 9. Bagaimana cara mendapatkan lagi harga yang lama?",
          options: [
            "Jalankan lagi query-nya, kali ini pakai `WHERE`",
            "Suruh database membatalkan query terakhir",
            "Dari backup, atau dari tempat lain yang mencatat harganya",
            "Jalankan ulang database, karena baris lamanya disimpan sampai saat itu",
          ],
          why: "Harga lama sudah ditimpa dengan angka 9, dan perubahan itu langsung permanen. Jadi database tidak punya harga lamanya lagi, dan kamu butuh tempat lain yang masih punya. Ada cara membuat perubahan yang masih bisa dibatalkan, namanya transaction, tapi harus dimulai sebelum perubahannya. Itu dibahas di level Menengah",
        },
        {
          title: "Kurangi stok satu eksemplar",
          prompt:
            "Ada yang membeli satu eksemplar Moby Dick, buku nomor 4. Kurangi stoknya satu, berapa pun angkanya sekarang",
          cases: ["stoknya 13 eksemplar, dan ada edisi lain dari Moby Dick"],
          hints: [
            "Stoknya sekarang 3, jadi menulis 2 berhasil untuk hari ini. Bagaimana kalau besok angkanya lain?",
            "Di sisi kanan SET kamu boleh memakai kolom itu sendiri, dengan nilainya yang sekarang",
            "SET stock jadi stock dikurangi 1, untuk baris dengan id 4",
          ],
        },
        {
          title: "DELETE menghapus baris utuh",
          body: "`DELETE FROM` menghapus baris dari sebuah tabel. Yang dihapus selalu baris utuh, jadi kamu tidak menyebut kolom, cuma tabelnya dan `WHERE`. Query di bawah menghapus pesanan 7.\n\nDi sini juga semua baris yang cocok ikut hilang. Tanpa `WHERE`, tabelnya jadi kosong. Jadi jalankan dulu `SELECT` dengan `WHERE` yang sama.\n\nSering kali kamu mau menghapus semua yang dari sebelum atau setelah tanggal tertentu. Di toko ini, tanggal ditulis seperti `'2026-03-05'`. Itu bisa dibandingkan dengan `<` dan `>`, karena tahun ditulis duluan, lalu bulan, lalu hari. Jadi `day > '2026-03-05'` benar untuk semua tanggal setelah 5 Maret.",
        },
        {
          title: "Hapus pesanan yang bukan sungguhan",
          prompt:
            "Seseorang mencoba website yang baru, dan membuat pesanan yang bukan sungguhan. Itu semua pesanan dari sebelum 8 Maret 2026 yang belum dibayar. Hapus pesanan itu dari tabelnya",
          cases: [
            "ada pesanan tanggal 8 Maret yang belum dibayar, dan ada pesanan lebih lama yang telat dicatat",
          ],
          hints: [
            "Pikirkan dulu SELECT yang menampilkan pesanan ini. Baris mana yang harus keluar?",
            "Dua hal harus benar tentang pesanannya: belum dibayar, dan tanggalnya sebelum 8 Maret",
            "DELETE FROM tabelnya, WHERE tanggal bayarnya IS NULL, AND tanggal pesannya sebelum '2026-03-08'",
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Hari Senin di toko buku",
      summary: "Jawab pertanyaan pemilik toko dengan query buatanmu sendiri",
      blocks: [
        {
          title: "Pemilik toko punya pertanyaan",
          body: "Hari ini Senin, dan pemilik sebuah toko buku kecil mau tahu bagaimana keadaan tokonya. Jawabannya ada di database, tapi dia tidak bisa menulis SQL. Jadi kamu yang menulis query-nya.\n\nAda tiga tabel: `books`, `customers`, dan `orders`. Pesanan menyimpan nomor pelanggannya di `customer_id`, dan `paid_on` isinya `NULL` kalau belum dibayar.\n\nMinggu depan query-mu akan dipakai lagi. Jadi hasilnya harus benar hari ini, dan juga nanti waktu isi tabelnya sudah berbeda.",
        },
        {
          title: "Buku yang hampir habis",
          prompt:
            '"Buku apa yang hampir habis? Maksudku yang sisanya dua atau kurang. Yang harganya di atas 12 tidak usah, karena lakunya lama." Tampilkan judul dan stoknya, dengan stok paling sedikit di atas. Kalau stoknya sama, urutkan menurut judul',
          cases: ["buku lain yang hampir habis"],
          hints: [
            "Pecah dulu pertanyaannya: buku mana yang mau dilihat, dan bagaimana urutannya?",
            "Ada dua syarat yang dua-duanya harus benar, dan dua kolom untuk mengurutkan",
            "Pakai WHERE dengan syarat untuk stock, AND, dan syarat untuk price. Lalu ORDER BY stock, title",
          ],
        },
        {
          title: "Pelanggan yang masih harus membayar",
          prompt:
            '"Siapa yang masih harus bayar ke aku, dan berapa totalnya?" Tampilkan nama dan jumlahnya, satu baris untuk setiap pelanggan, dengan jumlah terbesar di atas. Kalau jumlahnya sama, urutkan menurut nama',
          cases: [
            "Ana punya satu pesanan lagi yang belum dibayar, dan ada pelanggan lain yang juga bernama Ana",
          ],
          hints: [
            "Namanya ada di satu tabel, dan jumlahnya di tabel lain. Apa yang kamu butuhkan dulu?",
            "Buang dulu pesanan yang sudah dibayar, lalu jumlahkan untuk setiap pelanggan. Dua pelanggan bisa punya nama yang sama",
            "Join tabelnya, pakai WHERE dengan IS NULL, dan GROUP BY dengan id dan nama. Lalu ORDER BY jumlahnya dengan DESC, dan setelah itu namanya",
          ],
        },
        {
          title: "Kota yang total pesanannya di atas 30",
          prompt:
            '"Aku mau buka toko kedua. Di kota mana semua pesanan kalau dijumlahkan lebih dari 30?" Tampilkan kota dan jumlahnya',
          cases: ["pesanan dari Medan jumlahnya pas 30, dan dari Makassar 50"],
          hints: [
            "Dapatkan dulu satu baris untuk setiap kota, dengan jumlahnya. Lalu putuskan baris mana yang ikut",
            "Angka 30 itu tentang semua pesanan dari satu kota, bukan tentang satu pesanan",
            "Join tabelnya, GROUP BY kotanya, dan pakai HAVING dengan jumlah di atas 30",
          ],
        },
        {
          title: "Ubah kota seorang pelanggan",
          prompt:
            '"Oh iya, Dewi pindah ke Bandung. Dia pelanggan nomor 4." Ubah itu di tabelnya',
          cases: ["ada pelanggan lain yang bernama Dewi"],
          hints: [
            "Kali ini kamu tidak meminta baris, tapi mengubah baris yang sudah ada",
            "Cuma satu baris yang boleh berubah. Apa yang disebut pemilik toko tentang Dewi dan tidak dimiliki pelanggan lain?",
            "UPDATE customers, SET kotanya, WHERE id-nya 4",
          ],
        },
        {
          title: "Jelaskan jumlah pelanggan yang salah",
          question:
            "Seorang rekan kerja menjalankan query ini, lalu bilang ke pemilik toko bahwa pelanggannya ada 7. Padahal tabel pelanggan isinya 5 baris. Jelaskan ke rekanmu dari mana angka 7 itu, pelanggan mana yang tidak terhitung, dan bagaimana cara menghitung jumlah pelanggan.",
          sample:
            "Join membuat satu baris untuk setiap pesanan yang punya pelanggan, jadi query-mu menghitung 7 pesanan, bukan 7 pelanggan. Ana punya tiga pesanan, jadi dia terhitung tiga kali. Dewi dan Eko belum pernah memesan. Mereka tidak punya pasangan, jadi join membuang mereka dan mereka tidak terhitung sama sekali. Untuk tahu jumlah pelanggan, hitung baris di tabel pelanggan tanpa join. Hasilnya 5. Untuk tahu berapa yang pernah memesan, tetap pakai join dan tulis COUNT(DISTINCT customers.id). Hasilnya 3.",
        },
      ],
    },
  },
}
