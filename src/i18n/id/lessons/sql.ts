import type { PathText } from "@/i18n/lesson-text"
import type { sql as english } from "@/lessons/paths/sql"

export const sql: PathText<typeof english> = {
  title: "SQL dan database",
  summary: "Bertanya ke database, dan yakin jawabannya benar",
  levels: {
    basic: {
      goal: "bertanya ke database dan mendapat baris yang benar",
    },
  },
  lessons: {
    rows: {
      title: "Baris dan kolom",
      summary: "Tabel itu daftar berisi satu jenis hal",
      blocks: [
        {
          title: "Yang harus diingat sebuah toko",
          body: "Toko buku harus mengingat banyak hal: bukunya, pelanggannya, dan apa saja yang mereka pesan. Database menyimpan semuanya dalam tabel. Tabel itu daftar berisi satu jenis hal. Setiap baris adalah satu hal, di sini satu judul buku. Setiap kolom adalah satu keterangan, dan semua baris punya kolom yang sama. `id` itu nomor yang cuma dimiliki satu baris.",
        },
        {
          title: "Kiriman datang",
          question:
            "Toko menerima satu eksemplar `Emma` lagi. Apa yang harus berubah di tabel ini?",
          options: [
            "Tambah baris baru, karena bukunya bertambah satu",
            "`stock` di baris Emma, dari 5 jadi 6",
            "Tambah kolom baru untuk eksemplar yang baru",
            "Tidak ada, karena Emma sudah tercatat",
          ],
          why: "Satu baris di sini adalah satu judul, bukan satu eksemplar di rak. Jumlah eksemplarnya itu keterangan tentang judul tersebut, jadi tempatnya di kolom. Biasakan bilang dalam hati: satu baris ini mewakili apa.",
        },
        {
          title: "Tinggal tanya",
          body: "Mencari sesuatu di tabel tidak perlu digulir satu per satu. Kamu tinggal bertanya, pakai bahasa yang namanya SQL. `SELECT` menyebut kolom yang kamu mau, dipisah koma, dan `FROM` menyebut tabelnya. Database membalas dengan baris, jadi jawabannya juga berbentuk tabel. Huruf besar tidak wajib untuk kata-kata SQL, tapi bikin query lebih enak dibaca.",
        },
        {
          title: "Daftar harga",
          prompt:
            "Toko butuh daftar harga untuk ditempel di kaca depan. Tampilkan judul dan harga semua buku, tanpa yang lain",
          cases: ["ada buku baru masuk"],
          hints: [
            "Query punya dua bagian: apa yang mau kamu lihat, dan letaknya di mana",
            "Contoh di langkah bacaan meminta judul dan stok. Di sini cuma satu yang beda",
            "SELECT, dua kolom dengan koma di tengahnya, lalu FROM dan nama tabelnya",
          ],
        },
        {
          title: "Tinggalnya di mana",
          question:
            "Toko ini punya tiga tabel: satu tentang judul, satu tentang orang, dan satu tentang apa yang dibeli dan kapan. Setiap keterangan ini jadi kolom di tabel yang mana?",
          groups: ["books", "customers", "orders"],
          items: [
            {
              text: "Kota tempat tinggal seseorang",
              why: "Ini keterangan tentang orangnya, dan tetap berlaku apa pun yang dia beli",
            },
            {
              text: "Tanggal pembayarannya",
              why: "Orang bisa membeli sepuluh kali, dan setiap kali punya tanggal sendiri",
            },
            {
              text: "Siapa penulisnya",
              why: "Ini berlaku untuk judulnya, walaupun belum pernah ada yang beli",
            },
            {
              text: "Berapa yang harus dibayar seseorang Senin lalu",
              why: "Ini tentang satu pembelian. Hari Jumat orang yang sama membayar jumlah lain",
            },
            {
              text: "Sisa eksemplar di rak",
              why: "Setiap judul punya jumlahnya sendiri, dan siapa yang membeli sisanya tidak penting di sini",
            },
            {
              text: "Nomor telepon yang dihubungi kalau paketnya hilang",
              why: "Nomornya milik seseorang. Paket mana pun yang dia terima, nomornya sama",
            },
          ],
          hint: "Keterangan ini cuma ada satu untuk apa: satu judul, satu orang, atau satu pembelian?",
        },
      ],
    },
    where: {
      title: "Pilih barisnya",
      summary: "WHERE menyimpan baris yang memenuhi syarat",
      blocks: [
        {
          title: "Cuma yang kamu perlu",
          body: "`SELECT` memilih kolom, `WHERE` memilih baris. Database melewati semua baris satu per satu, dan cuma menyimpan yang memenuhi syarat. Kamu bisa membandingkan dengan `=`, `<>` untuk tidak sama dengan, `<`, `>`, `<=` dan `>=`. Teks ditulis di dalam kutip tunggal, misalnya `'Emma'`. Angka tidak perlu.",
        },
        {
          title: "Habis",
          prompt:
            "Hari ini ada yang menelepon penerbit. Beri dia judul buku yang stoknya habis, judulnya saja",
          cases: ["eksemplar terakhir buku lain ikut terjual"],
          hints: [
            "Jawabannya cuma satu kolom, tapi syaratnya tentang kolom lain. Itu boleh",
            "Kolom mana yang menyebut jumlah eksemplar, dan apa isinya kalau bukunya habis?",
            "Minta title dari books, yang stock-nya sama dengan 0",
          ],
        },
        {
          title: "Pas di batas",
          question: "Berapa baris yang keluar dari query ini?",
          options: ["3", "5", "6", "1"],
          why: "Emma, Persuasion dan Walden. Harga Dracula dan Frankenstein pas 12, dan 12 tidak kurang dari 12. Kalau pakai `<=`, keduanya ikut.",
        },
        {
          title: "Satu penulis",
          prompt:
            "Klub baca mau membaca karya Austen bulan ini. Tampilkan judul dan stok semua buku karya Austen",
          cases: ["toko dapat satu buku Austen lagi"],
          hints: [
            "Syaratnya tentang penulis, dan penulis juga sebuah kolom",
            "Austen itu teks, bukan nama kolom. Bagaimana SQL membedakannya?",
            "Bandingkan author dengan 'Austen', di dalam kutip tunggal",
          ],
        },
        {
          title: "Voucer",
          prompt:
            "Ada pelanggan yang punya voucer senilai 12. Tampilkan judul dan harga semua buku yang bisa dia dapat tanpa menambah uang",
          cases: ["ada buku seharga 11 dan buku seharga 13"],
          hints: [
            "Coba telusuri daftarnya sendiri dulu. Buku mana yang akan kamu berikan untuk voucer ini?",
            "Pikirkan buku yang harganya pas 12",
            "Kamu butuh tanda untuk lebih kecil atau sama dengan",
          ],
        },
      ],
    },
    conditions: {
      title: "Dua syarat",
      summary: "AND, OR, dan kurung yang memisahkannya",
      blocks: [
        {
          title: "Dua-duanya, atau cukup satu",
          body: 'Dengan `AND`, sebuah baris harus memenuhi dua syarat. Dengan `OR`, satu saja cukup. Hati-hati dengan kata "dan" di dalam pertanyaan: "pelanggan dari Medan dan Makassar" itu orang yang tinggal di salah satunya. Tidak ada satu baris pun yang isinya dua kota, jadi di SQL itu `OR`.',
        },
        {
          title: "Voucer tadi",
          prompt:
            "Voucer senilai 12 tadi datang lagi, dan kali ini pelanggannya mau membawa pulang bukunya hari ini juga. Tampilkan judul dan harga semua buku yang cocok",
          cases: ["Emma habis dan Dracula ada lagi"],
          hints: [
            "Ada dua alasan kenapa sebuah buku tidak cocok. Kolomnya yang mana saja?",
            "Bukunya harus memenuhi dua-duanya, jadi salah satu kata dari langkah bacaan pas dipakai",
            "Setelah WHERE tulis syarat tentang harga, lalu AND, lalu syarat tentang stok",
          ],
        },
        {
          title: "Selebaran",
          prompt:
            "Selebaran dikirim ke pelanggan di Bandung dan di Medan. Tampilkan nama dan kotanya",
          cases: ["ada pelanggan baru yang mendaftar"],
          hints: [
            "Lihat satu baris saja. Apa yang harus terpenuhi supaya dia dapat selebaran?",
            "Tidak ada baris yang keluar? Berarti kamu mencari orang yang tinggal di dua kota sekaligus",
            "Tulis perbandingannya lengkap dua kali, satu untuk setiap kota, dengan OR di tengahnya",
          ],
        },
        {
          title: "AND dihitung duluan",
          body: "Kalau dicampur, `AND` dihitung duluan, seperti kali sebelum tambah. Query ini kelihatannya mencari buku di atas 10 karya salah satu dari dua penulis. Tapi database membacanya begini: semua karya Austen, atau karya Shelley yang di atas 10. Makanya ada dua buku murah yang ikut. Kurung menunjukkan mana yang satu paket, dan kamu selalu boleh menambahkannya.",
        },
        {
          title: "Meja dekat pintu",
          prompt:
            "Meja dekat pintu khusus untuk buku karya Austen atau Melville. Buku yang habis tidak bisa dipajang di situ. Tampilkan judul buku yang cocok",
          cases: ["yang habis justru karya Melville"],
          hints: [
            "Syaratnya ada tiga. Dua di antaranya satu paket",
            "Buku yang habis masih ikut? Berarti stoknya cuma dicek untuk salah satu penulis",
            "Beri kurung di bagian tentang dua penulis itu, lalu stoknya setelah AND",
          ],
        },
      ],
    },
    null: {
      title: "Kosong bukan nol",
      summary: "NULL artinya tidak diketahui, dan tidak sama dengan apa pun",
      blocks: [
        {
          title: "Belum dibayar",
          body: 'Ini tabel pesanan. Setiap baris satu pesanan, dan `customer_id` adalah nomor pelanggannya. Ada pesanan yang belum dibayar. Lalu `paid_on` diisi apa? Nol bukan tanggal, teks kosong juga bukan. Jadi database punya tanda khusus untuk "di sini tidak ada isinya": `NULL`. Itu bukan sebuah nilai. Artinya nilainya belum ada.',
        },
        {
          title: "Mencari yang kosong",
          question:
            "Seseorang mau melihat pesanan yang belum dibayar. Apa hasil query ini?",
          options: [
            "Tiga pesanan yang belum dibayar",
            "Semua pesanan, karena syaratnya kosong",
            "Tidak ada baris sama sekali",
            "Error, karena NULL bukan teks",
          ],
          why: "Tidak ada error, dan justru itu bahayanya: jawabannya terlihat seperti semua orang sudah membayar. Alasannya ada di langkah berikutnya.",
        },
        {
          title: "Sama-sama tidak tahu",
          body: "Kamu tidak tahu kapan Ana lahir, dan tidak tahu kapan Budi lahir. Apakah tanggal lahir mereka sama? Kamu tidak bisa bilang ya, tidak bisa juga bilang tidak. Begitulah `NULL`: membandingkan dengannya menghasilkan tidak diketahui, tidak pernah benar. Padahal `WHERE` cuma menyimpan yang benar. Jadi ada pertanyaan khusus untuknya: `IS NULL`, atau `IS NOT NULL`.",
        },
        {
          title: "Uang yang sudah masuk",
          prompt: "Tampilkan `id` dan `total` semua pesanan yang sudah dibayar",
          cases: ["pesanan 3 ikut dibayar"],
          hints: [
            "Pesanan yang sudah dibayar punya tanggal di salah satu kolomnya. Tanggal berapa tidak penting",
            "Membandingkan dengan `<>` hasilnya tidak diketahui untuk semua baris, jadi tidak ada yang keluar",
            "Pakai pertanyaan dari langkah bacaan, yang ada NOT-nya",
          ],
        },
        {
          title: "Semua kecuali Bandung",
          prompt:
            "Toko di Bandung akan tutup, dan semua yang tidak tinggal di sana dikirimi surat. Eko belum pernah menyebut kotanya, dan dia harus dapat surat juga. Tampilkan namanya",
          cases: [
            "Fitri mendaftar tanpa kota, dan Gilang dari Bandung ikut mendaftar",
          ],
          hints: [
            "Coba cari dulu semua yang tidak tinggal di Bandung, lalu lihat siapa yang hilang",
            "Apakah NULL tidak sama dengan Bandung? Kata database: tidak diketahui",
            "Kamu butuh dua syarat dengan OR di tengahnya. Yang kedua khusus untuk orang seperti Eko",
          ],
        },
      ],
    },
    sort: {
      title: "Urutkan, lalu potong",
      summary:
        "ORDER BY mengurutkan baris, LIMIT mengambil beberapa yang pertama",
      blocks: [
        {
          title: "Tumpukan tidak punya urutan",
          body: "Tabel itu tumpukan, bukan antrean. Tanpa `ORDER BY`, database boleh memberi barisnya dalam urutan apa saja. `ORDER BY price` mengurutkan dari kecil ke besar, dan `DESC` membaliknya. `LIMIT 3` mengambil tiga yang pertama. Letaknya paling akhir, karena memotong baru masuk akal setelah diurutkan. Letak `NULL` dalam urutan beda-beda di setiap database.",
        },
        {
          title: "Yang baru masuk",
          prompt:
            "Layar di ruang belakang menampilkan tiga pesanan terbaru, yang paling baru di atas. Tampilkan `id` dan `day`-nya",
          cases: [
            "ada pesanan lama yang telat dicatat, jadi urutan id tidak sama dengan urutan tanggal",
          ],
          hints: [
            "Tanggalnya ditulis mulai dari tahun, jadi mengurutkannya sebagai teks sama dengan mengurutkan waktunya",
            "Terbaru di atas artinya dari besar ke kecil",
            "ORDER BY tanggalnya dengan DESC, lalu LIMIT",
          ],
        },
        {
          title: "Selama ini aman",
          question:
            "Sebuah halaman menampilkan pesanan tanpa `ORDER BY`. Setahun penuh hasilnya selalu urut berdasarkan `id`. Apa yang bisa kamu simpulkan?",
          options: [
            "Baris memang disimpan urut menurut id, jadi ini aman",
            "Database ingat bagaimana kamu memintanya sebelum ini",
            "Ini aman selama tidak ada baris yang dihapus",
            "Tidak ada. Besok urutannya bisa lain, dengan baris yang sama",
          ],
          why: "Database mengambil jalan tercepat ke barisnya, dan jalan itu bisa berubah: karena datanya bertambah, karena ada index, atau karena versinya baru. Kalau urutannya penting buatmu, sebutkan.",
        },
        {
          title: "Harganya sama",
          prompt:
            "Cetak daftar harga dari yang murah ke yang mahal. Buku dengan harga yang sama diurutkan menurut abjad. Tampilkan `title` dan `price`",
          cases: ["ada tiga buku seharga 9"],
          hints: [
            "Ada dua buku seharga 12, dan mengurutkan menurut harga saja tidak menentukan mana yang duluan",
            "Kamu bisa mengurutkan dengan lebih dari satu kolom. Kolom kedua cuma dipakai kalau yang pertama sama",
            "Setelah ORDER BY tulis kedua kolomnya, dipisah koma. Harganya duluan",
          ],
        },
        {
          title: "Hadiah besar",
          prompt:
            "Ada yang mau buku termahal yang bisa dibawa pulang sekarang juga. Tampilkan `title`-nya",
          cases: ["buku termahalnya habis"],
          hints: [
            "Pecah dulu: buku mana yang bisa dibawa pulang, dan mana yang paling atas kalau diurutkan?",
            "Memilih baris dilakukan sebelum mengurutkannya, di dalam query juga begitu",
            "Urutannya SELECT, FROM, WHERE, ORDER BY, LIMIT. Satu baris sudah cukup",
          ],
        },
      ],
    },
    groups: {
      title: "Satu baris per kelompok",
      summary: "COUNT dan SUM mengubah setumpuk baris jadi satu",
      blocks: [
        {
          title: "Banyak baris, satu jawaban",
          body: "`COUNT(*)` menghitung jumlah baris, dan `SUM(total)` menjumlahkan satu kolom. `MIN`, `MAX` dan `AVG` memberi yang terkecil, yang terbesar, dan rata-ratanya. Seluruh tumpukan jadi satu baris. `COUNT(paid_on)` cuma menghitung baris yang ada isinya di kolom itu, jadi `NULL` tidak ikut. `AS` memberi nama pada kolom di jawabannya.",
        },
        {
          title: "Yang masih ditunggu",
          prompt:
            "Berapa uang yang masih ditunggu toko ini? Berikan satu angka: jumlah semua yang belum dibayar",
          cases: ["pesanan 5 dibayar"],
          hints: [
            "Pilih dulu baris yang tepat, lalu jumlahkan. Satu query bisa melakukan keduanya",
            "Dua pelajaran yang lalu, bagaimana kamu menemukan pesanan yang belum dibayar?",
            "SUM membungkus kolomnya setelah SELECT, dan syarat dengan IS NULL ditulis setelah WHERE",
          ],
        },
        {
          title: "Satu tumpukan untuk masing-masing",
          body: "Satu angka untuk seluruh toko memang berguna, tapi biasanya kamu mau satu angka untuk setiap penulis atau setiap pelanggan. `GROUP BY author` menumpuk baris yang penulisnya sama, dan setiap tumpukan jadi satu baris. Jadi setelah `SELECT` cuma ada tempat untuk dua hal: dasar pengelompokannya, dan sesuatu tentang seluruh tumpukan, misalnya `COUNT(*)`.",
        },
        {
          title: "Kelebihan satu",
          question: "Kebanyakan database menolak query ini. Masalahnya apa?",
          options: [
            "Ada dua judul karya Austen, padahal tumpukannya cuma punya satu baris untuk menampilkannya",
            "`COUNT(*)` harus jadi kolom pertama",
            "Teks dan angka tidak bisa diminta dalam satu query",
            "`GROUP BY` harus diikuti `ORDER BY`",
          ],
          why: "Satu tumpukan jadi satu baris. Dari dua judul itu, mana yang harus ditampilkan? SQLite, database di balik pelajaran ini, asal pilih satu. Kelas menolaknya, sama seperti Postgres.",
        },
        {
          title: "Per pelanggan",
          prompt:
            "Tampilkan setiap `customer_id` yang ada di pesanan, berapa kali dia memesan, dan berapa jumlah totalnya",
          cases: ["pelanggan 4 memesan untuk pertama kalinya"],
          hints: [
            "Satu tumpukan di sini isinya apa, dan apa yang mau kamu tahu tentangnya?",
            "Tiga kolom: dasar pengelompokannya, sebuah hitungan, dan sebuah jumlah",
            "GROUP BY customer_id, dan setelah SELECT tulis kolom yang sama, COUNT(*) dan SUM(total)",
          ],
        },
        {
          title: "Siapa yang membayar",
          prompt:
            "Untuk setiap `customer_id`, tampilkan berapa kali dia memesan dan berapa yang sudah dibayar, dengan urutan itu",
          cases: ["ada yang belum membayar satu pun"],
          hints: [
            "Dengan WHERE, pesanan yang belum dibayar hilang, padahal kamu butuh itu untuk angka pertama",
            "Ada dua cara menghitung. Salah satunya melewati baris yang kolomnya kosong",
            "COUNT(*) menghitung semua baris di tumpukan. Masukkan kolom tanggal bayar ke COUNT yang satunya",
          ],
        },
      ],
    },
    having: {
      title: "Pilih kelompoknya",
      summary: "WHERE melihat baris, HAVING melihat kelompok",
      blocks: [
        {
          title: "Baris dulu, baru tumpukan",
          body: "Penulis mana yang punya lebih dari satu judul di toko ini? `WHERE COUNT(*) > 1` tidak bisa. `WHERE` melihat satu baris setiap kalinya, sebelum ada tumpukan, jadi belum ada yang bisa dihitung. `HAVING` bekerja setelah tumpukannya jadi, dan membuang tumpukan utuh. Jadi urutannya: `WHERE` memilih baris, `GROUP BY` membuat tumpukan, `HAVING` memilih tumpukan.",
        },
        {
          title: "Baris atau tumpukan",
          question:
            "Semua ini syarat dalam pertanyaan untuk toko. Letaknya di mana?",
          groups: ["WHERE", "HAVING"],
          items: [
            {
              text: "Hitung pesanan bulan Maret saja",
              why: "Setiap pesanan punya tanggalnya sendiri, jadi satu baris cukup untuk memutuskan",
            },
            {
              text: "Cuma pelanggan yang memesan minimal dua kali",
              why: "Dari satu pesanan kamu tidak tahu ada berapa yang lain. Harus dihitung dulu",
            },
            {
              text: "Cuma pesanan di atas 20",
              why: "Totalnya tertulis di pesanan itu sendiri. Tidak ada yang perlu dijumlahkan",
            },
            {
              text: "Cuma pelanggan yang belanjanya di atas 20 kalau dijumlahkan",
              why: "Jumlah itu tidak ada di baris mana pun. Baru ada setelah pesanannya dijumlahkan",
            },
            {
              text: "Cuma penulis yang buku termurahnya di atas 10",
              why: "Untuk tahu mana yang termurah, kamu butuh semua buku penulis itu",
            },
            {
              text: "Buku yang habis tidak usah ikut",
              why: "Stoknya ada di baris buku itu, jadi langsung kelihatan di situ",
            },
          ],
          hint: "Bisa kamu putuskan dengan satu baris di tangan, atau kamu butuh baris lainnya juga?",
        },
        {
          title: "Pelanggan tetap",
          prompt:
            "Semua yang sudah memesan tiga kali atau lebih dapat kartu. Tampilkan `customer_id`-nya dan berapa kali dia memesan",
          cases: ["pelanggan 2 memesan dua kali lagi"],
          hints: [
            "Buat dulu tumpukan per pelanggan, baru putuskan tumpukan mana yang disimpan",
            "Kamu butuh jumlah baris di sebuah tumpukan, dan itu baru diketahui setelah GROUP BY",
            "GROUP BY pelanggannya, lalu HAVING dengan hitungan minimal 3",
          ],
        },
        {
          title: "Baca lagi pelan-pelan",
          question: "Query ini menjawab pertanyaan yang mana?",
          options: [
            "Siapa yang punya lebih dari satu pesanan, dan total belanjanya di atas 10?",
            "Siapa yang punya lebih dari satu pesanan, dan minimal satu di antaranya di atas 10?",
            "Siapa yang punya lebih dari satu pesanan yang nilainya di atas 10?",
            "Siapa yang semua pesanannya di atas 10?",
          ],
          why: "`WHERE` jalan duluan, jadi pesanan kecil sudah hilang sebelum ada yang dihitung. Yang tersisa di tumpukan cuma pesanan di atas 10, dan jumlahnya harus minimal dua.",
        },
        {
          title: "Pengingat yang sopan",
          prompt:
            "Ada pelanggan yang pesanannya belum dibayar. Yang utangnya lebih dari 12 kalau dijumlahkan dikirimi pengingat. Tampilkan `customer_id`-nya dan berapa utangnya",
          cases: ["pelanggan 1 punya dua pesanan kecil yang belum dibayar"],
          hints: [
            "Syaratnya ada dua. Satu tentang sebuah pesanan, satu lagi tentang seluruh utang seseorang",
            "Pesanan yang sudah dibayar tidak boleh ikut dijumlahkan, jadi harus dibuang sebelum tumpukannya dibuat",
            "WHERE untuk yang belum dibayar, GROUP BY pelanggannya, HAVING untuk jumlahnya",
          ],
        },
      ],
    },
    join: {
      title: "Dua tabel",
      summary: "JOIN menyandingkan baris yang berpasangan",
      blocks: [
        {
          title: "Siapa nomor 3",
          body: "Pesanan cuma menyimpan nomor pelanggan. Namanya ada di tabel lain, jadi cukup ditulis sekali dan tidak diulang di setiap pesanan. `JOIN` menyandingkan pesanan dengan pelanggannya, seperti memotret mereka berdua, dan `ON` menyebut siapa yang berpasangan: yang nomornya cocok. Kedua tabel punya `id`, jadi tulis nama tabelnya di depan: `orders.id`.",
        },
        {
          title: "Paket",
          prompt:
            "Orang yang membungkus paket butuh daftar. Untuk setiap pesanan, tampilkan `id`-nya, lalu nama dan kota pelanggannya",
          cases: ["Eko memesan sesuatu"],
          hints: [
            "Ikuti satu pesanan dengan jarimu: dari customer_id-nya ke sebuah baris di tabel satunya",
            "Setelah ON kamu membandingkan dua kolom, satu dari setiap tabel. Isinya jenis nomor yang sama",
            "FROM orders JOIN customers ON, lalu customers.id = orders.customer_id",
          ],
        },
        {
          title: "Jalan, berarti benar",
          question:
            "Query ini tidak error, dan hasilnya daftar nama yang rapi. Apa yang salah?",
          options: [
            "Tidak ada, kedua sisi ON sama-sama id",
            "Pesanan 1 dipasangkan dengan pelanggan 1, pesanan 2 dengan pelanggan 2. Itu tidak ada hubungannya dengan siapa yang memesan",
            "`FROM` harusnya berisi pelanggan, karena namanya ada di sana",
            "Kotanya tidak disebut, jadi barisnya tidak bisa dicocokkan",
          ],
          why: "Database menuruti isi `ON`, walaupun tidak masuk akal. Pesanan 2 dibuat pelanggan 3, Citra, tapi di sini tertulis Budi. Cek satu baris dengan tangan sebelum kamu percaya sebuah join.",
        },
        {
          title: "Siapa yang ditelepon",
          prompt:
            "Tampilkan nama pelanggan dan `total` untuk setiap pesanan yang belum dibayar",
          cases: ["Ana membayar pesanan 3"],
          hints: [
            "Buat join-nya dulu dan lihat hasilnya. Setelah itu simpan baris yang perlu saja",
            "Setelah di-join semuanya jadi satu tabel besar, dan WHERE bekerja di situ seperti biasa",
            "WHERE ditulis setelah seluruh JOIN beserta ON-nya, dan bertanya IS NULL",
          ],
        },
        {
          title: "Kota demi kota",
          prompt:
            "Pemilik toko mau tahu uangnya datang dari mana. Tampilkan setiap kota, dan jumlah semua pesanan dari sana",
          cases: ["Dewi dari Makassar ikut memesan"],
          hints: [
            "Uangnya ada di satu tabel dan kotanya di tabel lain, jadi sandingkan dulu",
            "Setelah itu ini soal tumpukan. Satu tumpukan di sini isinya apa?",
            "Join keduanya, GROUP BY kotanya, dan ambil SUM dari total",
          ],
        },
      ],
    },
    "join-rows": {
      title: "Join membuat baris",
      summary:
        "Satu pasangan, satu baris, jadi orang bisa muncul dua kali atau hilang",
      blocks: [
        {
          title: "Satu baris per pasangan",
          body: "Gampang mengira join cuma menempelkan kolom tambahan di samping tabel. Ternyata tidak: join membuat satu baris untuk setiap pasangan. Ana punya tiga pesanan, jadi ada tiga baris berisi Ana. Dewi dan Eko belum pernah memesan. Mereka tidak punya pasangan, jadi tidak muncul sama sekali di jawabannya.",
        },
        {
          title: "Hitung sebelum dijalankan",
          question:
            "Masuk dua pesanan lagi, keduanya dari Ana. Sekarang ada 5 pelanggan dan 9 pesanan. Berapa baris hasil join yang sama?",
          options: [
            "5, satu untuk setiap pelanggan",
            "9, satu untuk setiap pesanan",
            "14, kedua tabel dijumlahkan",
            "45, setiap pelanggan dengan setiap pesanan",
          ],
          why: "Setiap pesanan punya tepat satu pelanggan, jadi setiap pesanan menghasilkan satu pasangan. Angka 45 itu yang kamu dapat kalau `ON`-nya ngawur: setiap baris disandingkan dengan semua baris lain.",
        },
        {
          title: "Masing-masing sekali",
          body: "Jadi menghitung baris setelah join itu menghitung pasangan, bukan orang. `DISTINCT` membuang baris yang sama persis. Di dalam hitungan juga bisa: `COUNT(DISTINCT customers.id)` menghitung setiap pelanggan sekali saja. Pakai `id` untuk itu, karena dua orang bisa punya nama yang sama.",
        },
        {
          title: "Kartu ucapan terima kasih",
          prompt:
            "Semua yang pernah memesan di atas 10 dapat satu kartu, berapa pun jumlah pesanannya. Tampilkan `id` dan `name` setiap pelanggan, sekali saja",
          cases: ["ada Ana lain yang memesan"],
          hints: [
            "Buat join dengan syaratnya dulu. Siapa yang muncul lebih dari sekali?",
            "Baris yang sama persis cukup muncul sekali. Satu kata tepat setelah SELECT mengurus itu",
            "SELECT DISTINCT dengan id dan nama pelanggan, lalu join dan WHERE",
          ],
        },
        {
          title: "Pembeli per kota",
          prompt:
            "Tampilkan setiap kota dan jumlah pelanggan di sana yang pernah memesan. Orang dengan tiga pesanan tetap dihitung satu pelanggan",
          cases: ["Dewi dan Budi lain dari Medan ikut memesan"],
          hints: [
            "Bandung punya lima pesanan, tapi yang memesan bukan lima pelanggan",
            "Buat satu tumpukan per kota. Yang mau dihitung di dalamnya apa, baris atau orang?",
            "COUNT(DISTINCT ...) berisi id pelanggan, dan GROUP BY kotanya",
          ],
        },
      ],
    },
    change: {
      title: "Ubah satu baris",
      summary: "UPDATE tanpa WHERE mengubah semuanya",
      blocks: [
        {
          title: "Semua baris yang cocok",
          body: "Sejauh ini kamu cuma bertanya. `UPDATE` mengubah baris: `SET` menyebut jadinya apa, dan `WHERE` menyebut baris yang mana. Semua baris yang cocok akan berubah. Kalau `WHERE` tidak ditulis, semua baris cocok, jadi seluruh tabel berubah sekaligus tanpa ditanya dulu. Makanya orang menjalankan `SELECT` dengan `WHERE` yang sama sebelum mengubah apa pun.",
        },
        {
          title: "Harga baru",
          prompt:
            "Walden, buku nomor 6, turun harga: mulai sekarang harganya 5. Ubah itu, dan jangan sentuh buku lainnya",
          cases: ["ada edisi lain dari Walden"],
          hints: [
            "Tabel mana, jadi apa, dan baris yang mana? Urutan katanya juga begitu",
            "Tunjuk barisnya dengan sesuatu yang cuma dimiliki baris itu",
            "UPDATE tabelnya, SET harganya, WHERE id-nya 6",
          ],
        },
        {
          title: "Semuanya jadi 9",
          question:
            "Seseorang tidak sengaja menjalankan ini di toko sungguhan. Sekarang semua buku harganya 9. Bagaimana cara mengembalikan harga yang lama?",
          options: [
            "Jalankan lagi, kali ini pakai `WHERE`",
            "Minta database membatalkan query terakhir",
            "Dari backup, atau dari tempat lain yang mencatat harganya",
            "Nyalakan ulang database, karena baris lamanya masih disimpan sampai saat itu",
          ],
          why: "Harga lamanya sudah tertimpa, dan perubahannya langsung permanen. Nanti kamu akan kenal transaksi, yang membuat perubahan bisa ditarik kembali, tapi cuma kalau kamu memulainya sebelum mengubah.",
        },
        {
          title: "Satu eksemplar terjual",
          prompt:
            "Ada yang membeli satu eksemplar Moby Dick, buku nomor 4. Kurangi stoknya satu, berapa pun angkanya sekarang",
          cases: ["baru datang kiriman, dan stoknya jadi 13"],
          hints: [
            "Menulis angka 2 berhasil hari ini. Bagaimana kalau stoknya bukan 3?",
            "Sisi kanan SET boleh memakai kolom itu sendiri, dengan isinya yang sekarang",
            "SET stock jadi stock dikurangi 1, untuk baris dengan id 4",
          ],
        },
        {
          title: "Buang barisnya",
          body: "Cara kerja `DELETE` sama. Yang dibuang baris utuh, jadi tidak ada kolom yang disebut, cuma tabel dan `WHERE`. Dan tanpa `WHERE`, tabelnya jadi kosong. Tanggal yang ditulis seperti `'2026-03-05'` bisa dibandingkan dengan `<` dan `>`, karena tahun ditulis duluan, lalu bulan, lalu hari.",
        },
        {
          title: "Bersih-bersih",
          prompt:
            "Pesanan dari sebelum 8 Maret yang masih belum dibayar dianggap batal. Buang dari tabelnya",
          cases: ["ada pesanan tanggal 8 Maret yang belum dibayar"],
          hints: [
            "Tulis dulu sebagai SELECT di kepalamu. Baris mana yang mau kamu buang?",
            "Dua hal harus terpenuhi: belum ada pembayaran, dan tanggalnya cukup lama",
            "DELETE FROM tabelnya, WHERE tanggal bayarnya IS NULL, AND tanggal pesannya sebelum '2026-03-08'",
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Hari Senin di toko buku",
      summary: "Empat pertanyaan dari pemilik toko, dan satu dari rekan kerja",
      blocks: [
        {
          title: "Pemilik toko butuh jawaban",
          body: "Hari ini Senin, dan pemilik sebuah toko buku kecil punya banyak pertanyaan. Dia tidak bisa menulis SQL, kamu bisa. Ada tabel berisi buku, tabel pelanggan, dan tabel pesanan. Pesanan menyimpan nomor pelanggannya, dan `paid_on` isinya `NULL` kalau belum dibayar. Jawabanmu langsung dipakai, jadi harus tetap benar besok, dengan baris yang berbeda.",
        },
        {
          title: "Yang harus dibeli",
          prompt:
            '"Buku apa yang hampir habis? Maksudku sisanya dua atau kurang. Yang harganya di atas 12 tidak usah, lakunya lama." Tampilkan judul dan stoknya, yang paling sedikit di atas. Kalau stoknya sama, urutkan menurut abjad',
          cases: ["stoknya berbeda"],
          hints: [
            "Pecah kalimatnya: buku mana yang masuk, dan bagaimana urutannya?",
            "Dua syarat yang harus terpenuhi dua-duanya, dan dua kolom untuk mengurutkan",
            "WHERE dengan stock dan price dan AND di tengahnya, lalu ORDER BY stock, title",
          ],
        },
        {
          title: "Siapa yang berutang",
          prompt:
            '"Siapa yang masih harus bayar ke aku, dan berapa kalau dijumlahkan?" Tampilkan nama dan jumlahnya, satu baris per pelanggan, jumlah terbesar di atas. Kalau jumlahnya sama, urutkan menurut nama',
          cases: [
            "Ana punya satu pesanan lagi yang belum dibayar, dan ada pelanggan lain yang juga bernama Ana",
          ],
          hints: [
            "Nama dan jumlahnya ada di dua tabel",
            "Buang dulu yang sudah dibayar, lalu jumlahkan per pelanggan. Dua pelanggan bisa punya nama yang sama",
            "Join, WHERE dengan IS NULL, GROUP BY id dan namanya, ORDER BY jumlahnya dengan DESC lalu namanya",
          ],
        },
        {
          title: "Buka cabang di mana",
          prompt:
            '"Di kota mana orang memesan lebih dari 30 kalau dijumlahkan?" Tampilkan kota dan jumlahnya',
          cases: ["Medan dan Makassar memesan lebih banyak"],
          hints: [
            "Dapatkan dulu satu baris per kota dengan jumlahnya. Setelah itu lihat baris mana yang disimpan",
            "Angka 30 itu tentang seluruh kota, bukan tentang satu pesanan",
            "Join, GROUP BY kotanya, HAVING jumlahnya di atas 30",
          ],
        },
        {
          title: "Dewi pindah",
          prompt:
            '"Oh iya, Dewi pindah ke Bandung. Dia pelanggan nomor 4." Ubah datanya',
          cases: ["ada Dewi lain"],
          hints: [
            "Yang ini mengubah baris, bukan menanyakannya",
            "Pastikan cuma baris ini. Apa yang dia sebut dan tidak dimiliki orang lain?",
            "UPDATE customers, SET kotanya, WHERE id-nya 4",
          ],
        },
        {
          title: "Tujuh pelanggan",
          question:
            "Seorang rekan kerja menjalankan ini, lalu bilang ke pemilik toko bahwa pelanggannya ada 7. Padahal tabel pelanggan isinya 5 baris. Jelaskan ke dia dari mana angka 7 itu, siapa yang tidak ikut terhitung, dan bagaimana cara menghitung pelanggan.",
          sample:
            "Join itu membuat satu baris untuk setiap pesanan yang punya pelanggan, jadi yang kamu hitung itu 7 pesanan. Ana ada tiga kali di situ. Dewi dan Eko belum pernah memesan, jadi join membuang mereka dan mereka tidak terhitung sama sekali. Kalau mau tahu jumlah pelanggan, hitung saja baris di tabel pelanggan tanpa join. Kalau mau tahu berapa yang pernah memesan, tetap pakai join dan tulis COUNT(DISTINCT customers.id). Hasilnya 3.",
        },
      ],
    },
  },
}
