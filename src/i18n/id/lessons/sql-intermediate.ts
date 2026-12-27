import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/sql-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<LessonTexts["paths"]["sql"]["lessons"], Slug> =
  {
    once: {
      title: "Tulis sekali saja",
      summary: "Setiap fakta punya satu tempat",
      blocks: [
        {
          title: "Spreadsheet pertama",
          body: "Kebanyakan toko mulai dengan satu tabel besar: setiap penjualan satu baris, lengkap dengan semua keterangannya. Gampang, sampai ada yang berubah. Kota Ana tertulis di tiga baris. Jadi kalau dia pindah, ketiganya harus dicari dan diubah. Dan ini bukan cuma soal Ana: fakta yang ditulis lebih dari sekali bisa benar di satu tempat dan salah di tempat lain.",
        },
        {
          title: "Dua kebenaran",
          prompt:
            "Menurut tabel ini, Ana tinggal di mana? Tampilkan semua kota yang tercatat untuk dia, masing-masing sekali saja",
          cases: ["ada yang mencatat kota lain lagi"],
          hints: [
            "Setiap kota cukup muncul sekali, berapa pun barisnya",
            "Ada satu kata yang membuang baris yang sama. Letaknya tepat setelah SELECT",
            "SELECT DISTINCT kotanya, cuma dari baris milik Ana",
          ],
        },
        {
          title: "Satu tempat untuk setiap fakta",
          body: "Jalan keluarnya: pecah tabelnya. Kota itu milik pelanggan, jadi ditulis di baris pelanggan itu, sekali. Penulis itu milik buku. Penjualan cuma menyimpan yang berlaku untuk penjualan itu: tanggalnya, dan dua nomor yang menunjuk ke sisanya. Sekarang pindah kota cukup satu `UPDATE` di satu baris, dan dua kebenaran tidak mungkin ada. Ini namanya normalisasi.",
        },
        {
          title: "Mana yang tinggal",
          question:
            "Toko lain mengirim paket, dan menyimpan semuanya di satu tabel paket. Kolom mana yang tetap di situ, dan mana yang sebaiknya pindah ke tabelnya sendiri?",
          groups: ["Tetap di sini", "Pindah"],
          items: [
            {
              text: "Tanggal lahir orang yang menerimanya",
              why: "Ini akan berulang setiap kali orang itu belanja, dan isinya selalu sama",
            },
            {
              text: "Tanggal pengirimannya",
              why: "Setiap paket punya tanggalnya sendiri, dan itu tidak bercerita tentang hal lain",
            },
            {
              text: "Alamat tujuannya, seperti yang berlaku hari itu",
              why: "Orang bisa ganti rumah. Tujuan yang satu ini tidak ikut berubah",
            },
            {
              text: "Negara asal penerbit bukunya",
              why: "Ini tergantung penerbitnya. Seratus paket akan mengulang hal yang sama seratus kali",
            },
            {
              text: "Berat yang tertulis di labelnya",
              why: "Ini hasil menimbang yang satu ini, dan yang berikutnya beratnya lain",
            },
            {
              text: "Nomor telepon perusahaan pengirimannya",
              why: "Sekali nomornya ganti, semua baris lama harus ikut diganti",
            },
          ],
          hint: "Kalau ini berubah besok, yang berubah satu paket atau banyak sekaligus?",
        },
        {
          title: "Menunjuk pakai apa",
          question:
            "Setelah dipecah, penjualan harus menunjuk ke seorang pelanggan. Kenapa pakai `id`, dan bukan namanya?",
          options: [
            "Angka lebih hemat tempat, dan itu alasan utamanya",
            "Database cuma bisa membandingkan angka antar tabel",
            "Nama bisa berubah, dan dua orang bisa punya nama yang sama. `id` tidak begitu",
            "Supaya orang yang melihat data penjualan tidak bisa tahu siapa yang membeli",
          ],
          why: "Kalau menunjuk pakai nama, masalah lama datang lagi: begitu seseorang ganti nama, semua penjualannya harus ikut diubah. Dan kalau ada dua Budi, kamu tidak tahu penjualan itu milik siapa. `id` tidak punya arti apa-apa, jadi tidak pernah perlu berubah.",
        },
        {
          title: "Tidak ada yang hilang",
          prompt:
            "Gabungkan lagi jadi tabel besar, supaya pemilik toko lihat tidak ada yang hilang. Untuk setiap penjualan: tanggalnya, nama pelanggannya, dan judul bukunya. JOIN yang kedua ditulis tepat setelah yang pertama, dengan ON-nya sendiri",
          cases: ["penjualannya bertambah"],
          hints: [
            "Mulai dari penjualan. Tabel itu yang menunjuk ke dua tabel lainnya",
            "Join dulu pelanggannya seperti biasa. Lalu lakukan hal yang sama untuk buku, di baris berikutnya",
            "ON pertama membandingkan customers.id dengan customer_id, yang kedua books.id dengan book_id",
          ],
        },
      ],
    },
    "make-table": {
      title: "Buat tabelnya",
      summary: "CREATE TABLE menentukan apa yang boleh masuk",
      blocks: [
        {
          title: "Aturan untuk setiap baris",
          body: "`CREATE TABLE` menyebut kolomnya dan memberi masing-masing sebuah tipe: `INTEGER` untuk angka bulat, `TEXT` untuk teks, `REAL` untuk angka dengan titik. `NOT NULL` artinya tidak boleh kosong. `PRIMARY KEY` menjadikan sebuah kolom sebagai penunjuk barisnya. SQLite baru mengecek tipenya kalau kamu menambahkan `STRICT`. Postgres dan MySQL juga mengecek, dan punya lebih banyak tipe, misalnya `DATE`.",
        },
        {
          title: "Tempat untuk ulasan",
          prompt:
            "Pembaca bisa menulis ulasan. Tulis kolom-kolom tabelnya: `id` sebagai penunjuk baris, nama pembacanya di `reader`, jumlah bintangnya di `stars` sebagai angka bulat, dan catatannya di `note`. Cuma catatan yang boleh kosong",
          hints: [
            "Empat kolom dengan koma di antaranya. Setelah nama kolom ada tipenya, lalu aturannya",
            "Mana yang tidak boleh kosong? id punya aturannya sendiri",
            "Bintangnya begini: stars INTEGER NOT NULL. Catatannya cuma punya tipe",
          ],
        },
        {
          title: "Masukkan sebuah baris",
          body: "`INSERT INTO` menambah satu baris. Sebutkan kolom yang kamu isi, lalu nilainya dengan urutan yang sama. Yang tidak kamu sebut jadi `NULL`, atau ditolak kalau itu tidak boleh. SQLite memberi nomor sendiri untuk `INTEGER PRIMARY KEY`, jadi tidak ada yang perlu mencari nomor kosong. Di Postgres kamu memintanya waktu membuat tabel, dengan `GENERATED ALWAYS AS IDENTITY`.",
        },
        {
          title: "Citra suka",
          prompt:
            "Citra memberi 4 bintang dan tidak menulis catatan. Tambahkan ulasannya, dan biarkan database yang memilih `id`-nya",
          cases: ["ada yang menulis ulasan tepat sebelum dia"],
          hints: [
            "Sebutkan kolom yang ada isinya saja",
            "Memilih angka 3 sendiri berhasil hari ini. Besok bisa saja sudah dipakai orang lain",
            "INSERT INTO reviews, lalu dua kolom di dalam kurung, VALUES, dan dua nilainya di dalam kurung",
          ],
        },
        {
          title: "Aturanmu sendiri",
          question:
            "Dengan `CHECK` kamu menulis aturan sendiri. Harga mana yang ditolak kolom ini?",
          options: [
            "0, -5 dan NULL",
            "Cuma -5",
            "0 dan -5. NULL diterima",
            "Tidak ada, CHECK cuma memberi peringatan",
          ],
          why: "Apakah nilai yang tidak diketahui lebih dari 0? Jawabannya tidak diketahui, dan `CHECK` cuma menolak yang jelas-jelas salah. Jadi `NULL` lolos. Kalau harganya wajib ada, tambahkan `NOT NULL` juga. Di Postgres dan MySQL sama saja.",
        },
        {
          title: "Satu sampai lima",
          prompt:
            "Ada yang memberi 11 bintang. Tulis ulang kolom `stars`, supaya selalu ada isinya dan cuma menerima angka bulat dari 1 sampai 5",
          hints: [
            "Ada dua sisi: tidak terlalu kecil, dan tidak terlalu besar",
            "CHECK tidak menangkap yang kosong. Itu butuh kata sendiri",
            "Setelah tipe dan NOT NULL tulis CHECK, dengan kedua perbandingan di dalam kurung dan AND di tengahnya",
          ],
        },
      ],
    },
    "foreign-key": {
      title: "Baris yang harus ada",
      summary: "Foreign key menolak pesanan yang tidak ada pemiliknya",
      blocks: [
        {
          title: "Pelanggan 99",
          body: "Bagaimana kalau sebuah pesanan menyebut pelanggan 99, padahal tidak ada pelanggan 99? Join membuang pesanan itu begitu saja, jadi tidak ada yang sadar uangnya kurang. `REFERENCES customers (id)` menjadikan kolomnya foreign key: nomornya harus ada di tabel itu, atau barisnya ditolak. SQLite baru mengeceknya kalau program menyalakannya untuk koneksinya. Kelas menyalakannya, dan database lain selalu mengecek.",
        },
        {
          title: "Selalu ada yang memesan",
          prompt:
            "Tabel pesanan dibuat ulang. Tulis kolom `customer_id`: angka bulat yang selalu ada, dan selalu nomor pelanggan yang benar-benar ada. Akhiri dengan koma, karena masih ada kolom lain setelahnya",
          hints: [
            "Kolomnya punya tipe dan dua aturan: tidak pernah kosong, dan menunjuk ke baris yang ada",
            "Foreign key saja masih menerima NULL, karena NULL tidak menunjuk ke mana-mana",
            "Nama, tipe, NOT NULL, lalu REFERENCES dengan tabelnya dan kolomnya di dalam kurung",
          ],
        },
        {
          title: "Ana mau keluar",
          question:
            "Ana punya tiga pesanan. `orders.customer_id` adalah foreign key tanpa tambahan apa-apa. Seseorang menjalankan ini. Apa yang terjadi?",
          options: [
            "Ana hilang, dan pesanannya tidak menunjuk ke siapa-siapa",
            "Ditolak, karena masih ada pesanan yang membutuhkannya",
            "Ana dan ketiga pesanannya hilang",
            "Ana hilang, dan pelanggan di pesanannya jadi NULL",
          ],
          why: "Aturannya berlaku dari dua arah. Pesanan tidak boleh menunjuk ke orang yang tidak ada, jadi orang yang ditunjuk juga tidak bisa dibuang. Jawaban lainnya juga mungkin, tapi cuma kalau kamu memintanya. Itu langkah berikutnya.",
        },
        {
          title: "Apa yang ikut hilang",
          body: "Kadang kamu tidak mau ditolak. Kalau sebuah pesanan dihapus, isi pesanannya tidak berarti lagi, jadi boleh ikut hilang. Itu `ON DELETE CASCADE`: semua yang menunjuk ke baris itu ikut terhapus. `ON DELETE SET NULL` menyimpan barisnya dan mengosongkan kolomnya. Hati-hati dengan `CASCADE`: satu `DELETE` bisa menyeret panjang sekali barisnya, tanpa bertanya.",
        },
        {
          title: "Kalau sudah tidak ada",
          question:
            "Di setiap kasus, yang pertama dihapus. Yang kedua sebaiknya diapakan?",
          groups: ["Tolak", "Ikut hilang", "Kosongkan"],
          items: [
            {
              text: "Sebuah postingan, dan like di postingan itu",
              why: "Like tanpa postingan tidak ada artinya, dan tidak akan ada yang mencarinya",
            },
            {
              text: "Seorang pelanggan, dan faktur yang sudah dia bayar",
              why: "Kantor pajak bisa memintanya bertahun-tahun kemudian, dan di situ harus ada siapa yang membayar",
            },
            {
              text: "Sebuah rak, dan buku yang tadinya ada di situ",
              why: "Bukunya masih ada. Cuma sekarang belum punya tempat",
            },
            {
              text: "Sebuah keranjang belanja, dan barang di dalamnya",
              why: "Isinya cuma ada sebagai bagian dari keranjang itu, dan belum ada yang dibeli",
            },
            {
              text: "Sebuah rekening bank, dan pembayaran yang keluar dari situ",
              why: "Uang yang berpindah harus bisa dijelaskan. Kalau catatannya bisa lenyap, tidak ada yang bisa",
            },
            {
              text: "Seorang rekan kerja, dan tugas yang diberikan kepadanya",
              why: "Pekerjaannya tetap harus selesai, oleh orang yang belum ditentukan",
            },
          ],
          hint: "Apakah yang kedua masih berarti tanpa yang pertama? Dan akan ada yang kehilangan?",
        },
        {
          title: "Isi sebuah pesanan",
          prompt:
            "Pesanan punya isi: buku yang mana, dan berapa. Tulis dua kolom yang menunjuk ke tabel lain, `order_id` dan `book_id`. Keduanya tidak pernah kosong. Kalau pesanannya dihapus, isinya ikut hilang, tapi buku yang pernah terjual tidak bisa dihapus. Akhiri keduanya dengan koma",
          hints: [
            "Dua kolom dengan awal yang sama: angka bulat, tidak pernah kosong, menunjuk ke tabel lain",
            "Cuma satu yang dapat tambahan. Yang mana yang boleh menyeret isinya?",
            "ON DELETE CASCADE ditulis setelah REFERENCES orders (id). Di buku tidak ada, jadi menghapusnya ditolak",
          ],
        },
      ],
    },
    unique: {
      title: "Cuma sekali",
      summary: "UNIQUE membuat database menolak yang kedua",
      blocks: [
        {
          title: "Lihat dulu, baru tulis",
          body: "Dua orang mau username `luna`. Aplikasinya mengecek apakah masih kosong, baru menuliskannya. Di antara dua langkah itu, sebentar saja, belum ada yang tertulis. Kalau orang satunya mengecek tepat saat itu, buat dia juga masih kosong. Mengecek lebih teliti di aplikasi tidak menutup celah itu. Database melihat semua baris yang masuk, jadi dia bisa: dengan `UNIQUE`, `luna` pertama diterima dan yang kedua ditolak.",
        },
        {
          title: "Lolos semua tes",
          question:
            "Sebuah aplikasi tanpa `UNIQUE` mengecek dengan `SELECT` sebelum setiap `INSERT`. Di tim, tidak ada yang pernah dapat dua nama yang sama. Lalu situsnya ramai. Apa yang terjadi?",
          options: [
            "Sesekali dua orang dapat nama yang sama, dan tidak ada yang melihat error",
            "`INSERT` kedua menunggu yang pertama selesai, jadi tetap aman",
            "Database menemukan dua baris yang sama, lalu menggabungkannya",
            "Tidak ada, selama pengecekannya tepat sebelum `INSERT`",
          ],
          why: "Seorang penguji menekan satu hal setiap kalinya, jadi celahnya tidak pernah kelihatan. Kalau orangnya banyak, dua pengecekan bisa jalan sebelum salah satu barisnya ada. Dua-duanya bilang masih kosong. Dan dua baris dengan nama yang sama bukan error untuk tabel yang tidak punya aturan.",
        },
        {
          title: "Satu untuk setiap nama",
          prompt:
            "Tulis kolom `username`: teks, tidak pernah kosong, dan tidak boleh ada yang sama dengan milik orang lain",
          hints: [
            "Satu kolom dengan satu tipe dan dua aturan",
            "UNIQUE saja masih menerima baris tanpa nama",
            "Aturannya ditulis setelah tipe, dipisah spasi. Urutannya bebas",
          ],
        },
        {
          title: "Dua kolom sekaligus",
          body: "Kadang satu kolom boleh berulang, yang tidak boleh itu pasangannya. Seorang pelanggan menulis banyak ulasan, dan sebuah buku dapat banyak ulasan, tapi satu pelanggan cuma boleh satu ulasan per buku. Aturannya ditulis di baris sendiri setelah kolom-kolomnya, dengan kedua nama di dalamnya. `NULL` sering bikin kaget di sini: dua baris tanpa email tidak dianggap sama, karena tidak diketahui itu tidak sama dengan tidak diketahui.",
        },
        {
          title: "Huruf kecil",
          question:
            "`username` itu `UNIQUE`, dan `luna` sudah dipakai. Seseorang mendaftar sebagai `Luna`. Apa yang terjadi di SQLite dan Postgres?",
          options: [
            "Ditolak, karena namanya sama",
            "Database mengubahnya jadi `luna`, lalu menolaknya",
            "Diterima, tapi login sebagai `luna` menemukan dua-duanya",
            "Diterima. Buat mereka itu dua teks yang berbeda",
          ],
          why: "`UNIQUE` membandingkan seperti `=`, dan di sana huruf besar berpengaruh. MySQL tidak membedakan huruf besar kecuali kamu memintanya, jadi dia akan menolak. Kalau `Luna` dan `luna` seharusnya satu orang, simpan semua nama dalam huruf kecil sebelum dimasukkan.",
        },
        {
          title: "Daftar keinginan",
          prompt:
            "Pelanggan bisa menaruh buku di daftar keinginan. Kedua kolomnya sudah ada. Tambahkan aturan supaya satu pelanggan tidak bisa menaruh buku yang sama dua kali",
          hints: [
            "Ana boleh muncul berkali-kali, Emma juga. Apa yang cuma boleh ada sekali?",
            "Dua aturan, satu per kolom, akan menolak Budi atau Dracula juga",
            "Satu baris: UNIQUE, dan kedua kolom di dalam kurung yang sama",
          ],
        },
      ],
    },
    between: {
      title: "Tabel di tengah",
      summary: "Kalau dua sisi sama-sama bisa banyak, pasangannya dapat tabel",
      blocks: [
        {
          title: "Tiga buku di satu pesanan",
          body: "Satu pesanan bisa berisi banyak buku, dan satu buku bisa ada di banyak pesanan. Di mana mencatatnya? Kolom seperti `book_1` dan `book_2` sudah penuh di buku ketiga. Daftar seperti `'1, 2'` di dalam satu sel tidak bisa dicek. Jadi pasangannya dapat tabel sendiri: satu baris untuk setiap buku di sebuah pesanan. Kuncinya pasangan itu, `PRIMARY KEY (order_id, book_id)`.",
        },
        {
          title: "Muat di satu sel",
          question:
            "Rekan kerjamu mau kolom `orders.book_ids`, berisi teks seperti `'1, 2'`, karena hemat satu tabel. Apa yang pertama kali jadi masalah?",
          options: [
            "Teks tidak bisa berisi lebih dari satu angka",
            "Pesanan dengan banyak buku jadi lambat dibuka",
            "Angkanya diurutkan, jadi kamu tidak tahu lagi buku mana yang duluan",
            "Tidak ada yang mengecek apakah bukunya ada, dan `book_ids = 1` melewatkan pesanan ini",
          ],
          why: "Buat database itu cuma teks. Tidak bisa jadi foreign key, dan mencari Emma berarti mencari di dalam setiap teks, padahal angka 1 juga ada di dalam 12. Satu nilai per sel itulah yang membuat semua yang lain bisa bekerja.",
        },
        {
          title: "Yang harus dibungkus",
          prompt:
            "Pesanan 1 harus dibungkus. Tampilkan judul dan jumlah setiap buku di dalamnya",
          cases: ["ada buku ketiga yang ditambahkan ke pesanan 1"],
          hints: [
            "Tabel di tengah tahu buku yang mana dan berapa. Cuma judulnya yang ada di tempat lain",
            "Kamu tidak butuh tabel pesanannya. Nomornya sudah ada di order_items",
            "FROM order_items, JOIN bukunya, WHERE pesanannya 1",
          ],
        },
        {
          title: "Yang paling laku",
          prompt:
            "Tampilkan semua judul yang pernah terjual, dan berapa eksemplar. Orang bisa membeli dua buku yang sama di satu pesanan",
          cases: ["sebuah sekolah membeli tiga puluh"],
          hints: [
            "Satu tumpukan per buku. Apa yang mau kamu tahu tentang tumpukannya?",
            "Menghitung barisnya melewatkan pesanan yang isinya dua",
            "SUM dari quantity, dan GROUP BY id dan judulnya",
          ],
        },
        {
          title: "Siapa yang membaca Dracula",
          prompt:
            "Penulis Dracula versi baru mampir ke toko. Tampilkan nama semua pelanggan yang pernah membeli Dracula, buku nomor 2, masing-masing sekali. Dua pelanggan bisa punya nama yang sama, dan kalau begitu dua-duanya harus muncul",
          cases: [
            "ada Ana lain yang membelinya, dan Citra membelinya dua kali",
          ],
          hints: [
            "Ikuti nomornya dengan jarimu: dari pelanggan ke pesanannya, dan dari pesanan ke isinya",
            "Itu dua join. Setelahnya, orang yang membeli dua kali muncul dua kali",
            "Satu baris per pelanggan: GROUP BY id dan namanya. DISTINCT pada nama saja akan membuang Ana yang kedua",
          ],
        },
      ],
    },
    copy: {
      title: "Sengaja disalin",
      summary: "Harga sekarang dan harga waktu itu adalah dua fakta",
      blocks: [
        {
          title: "Harga bulan lalu",
          body: "Emma sekarang harganya 8. Bulan Maret ada yang membayar 6. Lihat `order_items`: di situ juga ada `price`. Bukankah itu ditulis dua kali? Tidak. Harga di `books` artinya harganya sekarang, dan yang di isi pesanan artinya yang dibayar waktu itu. Kalau struk mengambil harganya dari `books`, semua struk lama ikut berubah begitu harganya diganti.",
        },
        {
          title: "Yang mereka bayar",
          prompt:
            "Tampilkan setiap `order_id`, dan total harga pesanan itu waktu dibuat. Satu baris bisa berisi lebih dari satu eksemplar",
          cases: ["semua buku naik harga, dan ada pesanan baru"],
          hints: [
            "Semua yang kamu butuhkan ada di satu tabel. Dari dua harga itu, mana yang mereka bayar?",
            "Hitung satu baris dulu: berapa kali berapa. Lalu jumlahkan baris-baris satu pesanan",
            "SUM boleh berisi hitungan: quantity * price. Lalu GROUP BY pesanannya",
          ],
        },
        {
          title: "Salin atau cari",
          question:
            "Semua ini dibutuhkan di sebuah faktur lama. Apakah fakturnya punya salinan sendiri, atau mencarinya waktu dibuka?",
          groups: ["Salinan sendiri", "Cari saat dibuka"],
          items: [
            {
              text: "Alamat pelanggan waktu dia membeli",
              why: "Tahun depan dia bisa pindah, dan kertasnya tetap harus menyebut tempat tinggalnya waktu itu",
            },
            {
              text: "Nomor telepon untuk bertanya tentang fakturnya",
              why: "Nomor lama tidak membantu siapa-siapa. Yang kamu mau nomor yang aktif hari ini",
            },
            {
              text: "Tarif pajak hari itu",
              why: "Tarif tahun depan tidak ada hubungannya dengan yang dibayar tahun ini",
            },
            {
              text: "Logo toko di bagian atas halaman di layar",
              why: "Ini cuma soal tampilan. Yang terbaru tidak masalah, juga untuk yang lama",
            },
            {
              text: "Diskon yang didapat seseorang di kasir",
              why: "Itu diberikan sekali, untuk penjualan ini. Tidak tercatat di tempat lain",
            },
          ],
          hint: "Kalau ini berubah besok, apakah faktur lamanya harus ikut berubah?",
        },
        {
          title: "Salinan supaya cepat",
          body: "Ada alasan lain untuk menyalin: kecepatan. Halaman depan menampilkan berapa kali setiap buku terjual, dan menjumlahkannya dari semua baris jadi lambat kalau ada jutaan. Jadi seseorang menambah `books.sold` dan menaikkannya di setiap penjualan. Sekarang fakta yang sama ada dua, dan satu `UPDATE` yang terlupa membuat keduanya tidak cocok. Jadi mulailah dengan satu tempat untuk setiap fakta, dan baru tambah salinan kalau kamu sudah mengukur bahwa itu perlu.",
        },
        {
          title: "Cari yang sudah melenceng",
          prompt:
            "Periksa salinan itu. Tampilkan judul setiap buku yang `sold`-nya tidak sama dengan jumlah eksemplar di isi pesanan, dengan `sold` dan jumlah yang sebenarnya di sebelahnya. Cukup lihat buku yang pernah terjual",
          cases: ["ada buku lain yang tidak cocok"],
          hints: [
            "Dapatkan dulu jumlah yang sebenarnya per buku, di sebelah angka yang ada di tabel",
            "Membandingkan dengan sebuah jumlah baru bisa setelah tumpukannya jadi",
            "GROUP BY id, judul dan sold. HAVING membandingkan sold dengan SUM-nya, pakai <>",
          ],
        },
        {
          title: "Semua harus dipecah",
          question:
            "Rekan kerjamu membaca bahwa setiap fakta harus ada di satu tempat. Dia mau menghapus `order_items.price`, karena harganya sudah ada di `books`. Jelaskan apa yang akan rusak, dan kenapa dua harga itu bukan fakta yang sama. Kapan salinan kedua dari fakta yang sama boleh ada, dan apa biayanya?",
          sample:
            "Kalau kolom itu dihapus, semua pesanan lama memakai harga hari ini. Bulan Maret Emma harganya 6 dan sekarang 8, jadi struk bulan Maret tiba-tiba bilang 8, dan kita tidak akan pernah tahu berapa yang sebenarnya dibayar. Kedua kolom itu mirip tapi artinya beda: yang satu harga bukunya sekarang, yang satu lagi yang dibayar waktu itu. Salinan sungguhan, misalnya penghitung berapa yang terjual, boleh saja kalau menjumlahkannya terlalu lambat dan kita sudah mengukurnya. Tapi setiap penjualan jadi harus mengubah dua tempat, dan kalau salah satunya terlupa, keduanya tidak cocok dan kita butuh pengecekan.",
        },
      ],
    },
    "left-join": {
      title: "Simpan yang tidak punya",
      summary: "LEFT JOIN menyimpan baris yang tidak punya pasangan",
      blocks: [
        {
          title: "Tidak ada yang ditinggal",
          body: "`JOIN` membuang semua yang tidak punya pasangan, seperti Dewi dan Eko yang belum pernah memesan. `LEFT JOIN` menyimpan semua baris dari tabel pertama, yang di kiri. Kalau tidak ada yang bisa disandingkan, kolom lainnya jadi `NULL`. Jadi di sini tabel yang disebut duluan memang berpengaruh.",
        },
        {
          title: "Belum pernah memesan",
          prompt:
            "Semua yang belum pernah memesan apa pun dapat voucer. Tampilkan namanya",
          cases: ["Dewi memesan sesuatu dan Fitri mendaftar"],
          hints: [
            "Lihat baris di langkah bacaan. Dari mana kamu tahu siapa yang belum pernah memesan?",
            "Ada yang kosong di baris mereka. Bagaimana cara menanyakannya?",
            "Setelah LEFT JOIN: WHERE, sebuah kolom dari orders yang biasanya tidak pernah kosong, IS NULL",
          ],
        },
        {
          title: "Nol juga dihitung",
          prompt:
            "Tampilkan setiap pelanggan dan berapa kali dia memesan. Yang belum pernah memesan harus muncul dengan angka 0",
          cases: ["ada Eko lain yang mendaftar"],
          hints: [
            "Simpan dulu semua orangnya, lalu buat satu tumpukan per pelanggan",
            "Dewi dapat 1? Tumpukannya memang berisi satu baris, tapi tidak ada pesanan di dalamnya",
            "COUNT(*) menghitung baris. COUNT dengan sebuah kolom dari orders melewati yang kosong",
          ],
        },
        {
          title: "Siapa yang hilang",
          question:
            "Seseorang mau semua pelanggan, dengan pesanan mereka mulai 5 Maret kalau ada. Siapa yang tidak muncul di hasil ini?",
          options: [
            "Tidak ada, `LEFT JOIN` menyimpan semuanya",
            "Dewi dan Eko. `WHERE` jalan setelah join, dan tanggal mereka `NULL`",
            "Cuma Eko, karena dia tidak punya kota",
            "Pelanggan yang pesanan pertamanya sebelum 5 Maret",
          ],
          why: "Join-nya memang menyimpan mereka. Lalu `WHERE` bertanya apakah `NULL` itu tanggal 5 Maret atau setelahnya, dan tidak diketahui itu bukan benar, jadi mereka tetap terbuang. Syarat tentang tabel kedua di dalam `WHERE` mengubah `LEFT JOIN` jadi join biasa lagi.",
        },
        {
          title: "Mulai tanggal lima",
          prompt:
            "Kerjakan dengan benar: semua pelanggan, dan berapa kali mereka memesan pada 5 Maret atau setelahnya, dengan 0 untuk yang tidak ada. Syarat yang menentukan apa yang dianggap pasangan ditulis di `ON`, dengan AND",
          cases: ["pesanan terakhir Ana ternyata sudah lama"],
          hints: [
            "Semua orang harus tetap ada, jadi tidak boleh ada syarat tentang orders di WHERE",
            "Pesanan sebelum tanggal lima itu bukan pasangan. Sebutkan di tempat pasangan ditentukan",
            "ON dapat dua-duanya: nomornya sama AND tanggalnya '2026-03-05' atau setelahnya",
          ],
        },
      ],
    },
    index: {
      title: "Cari lebih cepat",
      summary: "Index itu salinan yang terurut, dan tidak gratis",
      blocks: [
        {
          title: "Laci berisi kartu",
          body: "Untuk menemukan pesanan satu pelanggan, database membaca semua pesanan yang ada. Itu tidak masalah untuk sepuluh, dan lambat untuk sepuluh juta. Index adalah salinan terurut dari sebuah kolom, dan setiap isinya tahu letak barisnya. Karena terurut, database bisa langsung melompat ke tempat yang tepat, seperti kamu membuka kamus. Kamu membuatnya sekali, dan query memakainya sendiri.",
        },
        {
          title: "Halaman seorang pelanggan",
          prompt:
            'Halaman "Pesanan saya" menjalankan query di bawah, dan kalau pesanannya banyak jadi lambat. Buat index yang membantunya. Namanya bebas',
          work: "10.000 pesanan",
          hints: [
            "Index-nya harus terurut menurut apa yang dicari query itu",
            "Ini bukan soal kolom yang kamu lihat di hasilnya, tapi soal kolom di WHERE",
            "CREATE INDEX, sebuah nama, ON orders, dan customer_id di dalam kurung",
          ],
        },
        {
          title: "Kalau begitu semuanya saja",
          question:
            "Hasilnya bagus sekali, jadi rekan kerjamu mau index di setiap kolom `orders`. Apa biayanya?",
          options: [
            "Tidak ada, index yang tidak dipakai cuma diam di situ",
            "Cuma tempat di disk, dan itu murah",
            "Setiap pesanan baru harus ditulis juga ke semua index, jadi menyimpan jadi lebih lambat",
            "Query jadi lebih lambat, karena database membaca semua index dulu",
          ],
          why: "Index harus tetap terurut dan benar, jadi setiap `INSERT` dan `DELETE` mengubah semuanya, dan `UPDATE` mengubah yang berisi kolom itu. Tempatnya juga terpakai. Buat index untuk query yang kamu punya, bukan untuk yang mungkin ada nanti.",
        },
        {
          title: "Layak punya laci",
          question: "Apakah kamu akan membuat index untuk ini?",
          groups: ["Layak", "Tidak usah"],
          items: [
            {
              text: "Setiap halaman toko dengan sejuta buku mencari satu buku lewat alamat webnya",
              why: "Ini terjadi sepanjang hari, dan setiap kali cuma satu baris dari sejuta",
            },
            {
              text: "Tabel berisi 7 nama hari, dicari lewat namanya",
              why: "Membaca tujuh baris hampir tidak makan waktu, jadi tidak ada yang bisa dihemat",
            },
            {
              text: "Mencari pesanan lewat id-nya",
              why: "Primary key sudah bisa ditemukan dengan cepat, tanpa melakukan apa-apa",
            },
            {
              text: "Setiap halaman pesanan mengambil isinya lewat order_id, dari jutaan baris",
              why: "Foreign key tidak dapat apa-apa secara otomatis di SQLite dan Postgres, dan ini dicari terus-menerus",
            },
            {
              text: "Log yang dapat 5.000 baris baru per detik dan dibaca setahun sekali",
              why: "Setiap baris baru ikut menanggungnya, padahal satu malam yang lambat dalam setahun tidak masalah",
            },
            {
              text: "Mencari pelanggan lewat email di setiap login, di tabel berisi 300.000",
              why: "Ini mengambil satu baris dari banyak, ribuan kali sehari. Aturan UNIQUE di kolom itu juga sudah cukup",
            },
          ],
          hint: "Berapa baris yang bisa dilewati, seberapa sering, dan siapa yang menanggung biaya merawatnya?",
        },
        {
          title: "Mana yang membantu",
          prompt:
            "Gudang punya layar berisi pesanan besar dari satu hari. Query-nya ada di bawah. Dari semua pesanan, sekitar 27 berasal dari hari yang sama, dan lebih dari separuhnya di atas 20. Buat satu index yang paling membantu",
          work: "10.000 pesanan",
          hints: [
            "Kedua kolom ada di WHERE. Mana yang menyisakan baris paling sedikit untuk dilihat?",
            "Index pada total masih menyisakan lebih dari separuh pesanan",
            "CREATE INDEX pada orders, dengan day di dalam kurung",
          ],
        },
      ],
    },
    transaction: {
      title: "Semua atau tidak sama sekali",
      summary: "Transaction tidak bisa berhenti di tengah jalan",
      blocks: [
        {
          title: "Di antara dua langkah",
          body: "Ana memberi Budi 20 dari kredit di kartu tokonya. Itu dua perubahan: punya Ana turun, punya Budi naik. Kalau listrik mati di tengahnya, 20 itu hilang. Masukkan keduanya ke dalam satu transaction: `BEGIN` memulainya, dan `COMMIT` membuat semuanya permanen sekaligus. Sebelum itu tidak ada orang lain yang melihatnya, dan kalau ada yang berhenti, rasanya seperti tidak pernah terjadi apa-apa.",
        },
        {
          title: "Ana memberi 20",
          prompt:
            "Pindahkan 20 dari kredit Ana (kartu 1) ke Budi (kartu 2), dengan cara yang tidak mungkin berhenti di tengah jalan. Pakai isi kartunya saat itu, berapa pun",
          cases: ["isi kartunya berbeda"],
          needs:
            "Angkanya sudah benar, tapi kalau listrik mati di antara dua perubahan itu, 20 hilang. Jadikan satu transaction",
          hints: [
            "Empat baris: pembuka, dua perubahan, dan penutup",
            "Kurangi dari satu kartu dan tambahkan ke kartu lain, dengan isinya yang sekarang",
            "BEGIN, UPDATE dengan credit - 20 untuk kartu 1, satu lagi dengan credit + 20 untuk kartu 2, COMMIT. Masing-masing diakhiri titik koma",
          ],
        },
        {
          title: "Aturannya menolak",
          question:
            "Isi kartu tidak boleh di bawah 0. Budi punya 10 dan mau memberi 20 ke Citra. Kartu Citra dinaikkan duluan, lalu pengurangan di kartu Budi ditolak. Transaction-nya masih terbuka. Apa yang harus dilakukan aplikasinya?",
          code: "BEGIN;\nUPDATE cards SET credit = credit + 20\nWHERE id = 3;\n-- berhasil\nUPDATE cards SET credit = credit - 20\nWHERE id = 2;\n-- ditolak: CHECK (credit >= 0)",
          options: [
            "`COMMIT`, bagian yang ditolak otomatis membatalkan yang lain",
            "`ROLLBACK`, yang menarik kembali semuanya sejak `BEGIN`",
            "Tidak ada. Perintah yang ditolak selalu mengakhiri transaction",
            "Jalankan lagi `UPDATE` yang kedua sampai berhasil",
          ],
          why: "Di SQLite dan MySQL, `COMMIT` di sini menyimpan separuh yang pertama, dan Citra dapat 20 entah dari mana. Postgres mengubah `COMMIT` itu jadi rollback. Jangan mengandalkannya: kalau ada yang gagal, kirim `ROLLBACK`.",
        },
        {
          title: "Bisa menyelamatkanmu",
          question: "Ada yang salah. Apakah transaction membantu di sini?",
          groups: ["Membantu", "Butuh backup"],
          items: [
            {
              text: "Server mati setelah perubahan pertama dari tiga",
              why: "Belum ada yang permanen, jadi setelah menyala lagi rasanya ketiganya tidak pernah terjadi",
            },
            {
              text: "Kemarin seseorang mengubah semua harga jadi 9 dan sudah commit",
              why: "Itu sudah dibuat permanen. Setelahnya tidak ada jalan kembali di dalam database",
            },
            {
              text: "Disk servernya rusak",
              why: "Semua yang ada di situ hilang, juga yang sudah tersimpan dengan sempurna",
            },
            {
              text: "Di langkah ketiga ketahuan bukunya sudah habis",
              why: "Saat itu semuanya masih terbuka, jadi dua langkah pertama bisa ditarik kembali",
            },
            {
              text: "Seseorang menghapus tabel yang ternyata dibutuhkan bulan depan",
              why: "Saat itu sudah lama permanen. Cuma salinan dari sebelum hari itu yang masih punya isinya",
            },
          ],
          hint: "Waktu ada yang sadar, apakah perubahannya sudah permanen?",
        },
        {
          title: "Jual sebuah buku",
          prompt:
            "Citra, pelanggan 3, membeli satu Emma, buku 1, seharga 8, pada 2026-03-10. Simpan sebagai pesanan 8, beserta isinya, dan kurangi stoknya satu. Ketiganya terjadi semua, atau tidak sama sekali",
          cases: ["stoknya berbeda"],
          needs:
            "Ketiganya sudah benar, tapi belum ada yang menyatukannya. Masukkan ke dalam satu transaction",
          hints: [
            "Ada tiga tabel yang berubah: pesanan, isi pesanan, dan buku",
            "Isi pesanan menunjuk ke pesanannya, jadi pesanannya harus ada duluan",
            "Di antara BEGIN dan COMMIT: INSERT pesanannya, INSERT isinya, UPDATE stoknya jadi stock - 1",
          ],
        },
      ],
    },
    placeholder: {
      title: "Jangan tempel teks",
      summary: "Placeholder menjaga ketikan orang tetap di luar query",
      blocks: [
        {
          title: "Yang diketik orang",
          body: "Sebuah toko punya kotak pencarian. Aplikasinya menempelkan ketikanmu ke dalam query, di antara dua tanda kutip. Untuk `Emma` itu berhasil. Tapi lalu ada yang mengetik tanda kutip sendiri. Database tidak bisa melihat di mana teks dari aplikasi berakhir dan ketikan pengunjung mulai, jadi sisa ketikannya dibaca sebagai SQL. Ini SQL injection, dan sampai sekarang masih menguras seluruh isi database.",
          code: "yang dilakukan aplikasi\n  \"SELECT title FROM books WHERE title = '\" + typed + \"'\"\n\nyang diketik seseorang\n  x' OR 1 = 1 --\n\nyang diterima database\n  SELECT title FROM books WHERE title = 'x' OR 1 = 1 --'",
        },
        {
          title: "Pesanan milik orang lain",
          question:
            "Sebuah halaman menampilkan pesananmu berdasarkan namamu. Seseorang mengetik teks dari langkah sebelumnya, bukan sebuah nama, dan aplikasinya menempelkannya. Apa yang dia lihat?",
          options: [
            "Tidak ada, karena tidak ada pelanggan bernama x",
            "Error, karena tanda kutipnya kelebihan satu",
            "Pesanannya sendiri",
            "Semua pesanan milik semua orang",
          ],
          why: "`1 = 1` benar untuk setiap baris, jadi semua baris keluar. Tanda `--` menjadikan kutip yang tersisa sebagai komentar, jadi error pun tidak ada.",
        },
        {
          title: "Sisakan tempat kosong",
          prompt:
            "Tulis query untuk kotak pencarian itu supaya ketikan siapa pun tidak bisa jadi SQL. Tampilkan judul dan harga buku yang judulnya persis sama dengan yang diketik. Taruh `?` di tempat nilainya. Nilainya tidak ditempel: database menerimanya terpisah, di samping query",
          cases: [
            "seseorang mengetik x' OR 1 = 1 --",
            "ada judul yang berisi tanda kutip",
          ],
          hints: [
            "Tulis query-nya seolah kamu sudah tahu judulnya, lalu keluarkan judul itu",
            "Kutip di sekitar ? membuatnya jadi teks berisi tanda tanya, dan tidak ada buku yang judulnya begitu",
            "WHERE title = ? dan tidak ada apa-apa di sekitarnya",
          ],
        },
        {
          title: "Bersihkan dulu",
          question:
            "Rekan kerjamu tetap mau menempel, tapi semua tanda kutip dan kata `OR` dibuang dulu. Apa jawabanmu?",
          options: [
            "Bagus, tanpa tanda kutip tidak ada yang bisa keluar dari teksnya",
            "`AND`, `DROP` dan `--` juga harus dibuang",
            "Nama seperti O'Neill jadi rusak, dan satu trik yang tidak terpikir olehmu sudah cukup. `?` tidak butuh daftar",
            "Tidak masalah selama halamannya cuma untuk orang yang sudah login",
          ],
          why: "Daftar kata terlarang selalu kurang satu kata, dan angka seperti `customer_id = 1 OR 1 = 1` sama sekali tidak butuh tanda kutip. Dengan placeholder tidak ada yang perlu dibersihkan, karena nilainya tidak pernah dibaca sebagai SQL.",
        },
        {
          title: "Dua tempat kosong",
          prompt:
            "Sebuah form pencarian menanyakan penulis dan harga paling tinggi yang mau dibayar. Tampilkan judul dan harga buku yang cocok, yang termurah duluan. `?` pertama adalah penulisnya, yang kedua harganya",
          cases: [
            "seseorang mau membayar sampai 20",
            "penulisnya x' OR 1 = 1 --",
          ],
          hints: [
            "Dua syarat yang harus terpenuhi dua-duanya, masing-masing dengan satu tempat kosong",
            "Tempat kosongnya diisi dari kiri ke kanan, jadi penulisnya harus duluan",
            "WHERE author = ? AND price <= ?, lalu ORDER BY",
          ],
        },
        {
          title: "Urutkan sesuai pilihan mereka",
          question:
            "Pengunjung bisa memilih kolom untuk mengurutkan, `title` atau `price`. Aplikasinya mengirim pilihan itu sebagai nilai dari `?` ini. Apa yang terjadi?",
          options: [
            "Hasilnya tidak terurut. Nilainya itu teks, dan tidak pernah jadi nama kolom",
            "Berhasil, memang itu gunanya `?`",
            "Itu injection, karena pengunjung yang menentukan isi query-nya",
            "Cuma terurut kalau mereka memilih `title`",
          ],
          why: "Placeholder menyimpan sebuah nilai, jadi ini mengurutkan semua baris dengan teks yang sama. Nama tabel dan kolom tidak bisa dikirim seperti itu. Beri aplikasinya daftar pendek sendiri, `title` dan `price`, dan cuma masukkan nama yang ada di daftar itu.",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Penjualan tiket",
      summary:
        "Tabel untuk teater yang tidak pernah menjual satu kursi dua kali",
      blocks: [
        {
          title: "Malam pembukaan",
          body: "Sebuah teater kecil menjual tiketnya di kertas, dan bulan lalu dua keluarga duduk di kursi yang sama. Mereka mau punya website sebelum musim baru, dan kamu yang membuat database-nya. Sudah ada pertunjukan, sudah ada pengunjung, dan setiap pengunjung punya kredit di akunnya untuk membayar. Yang belum ada tiketnya. Di malam pembukaan, ratusan orang akan menekan tombolnya di saat yang sama.",
        },
        {
          title: "Tabel tiketnya",
          prompt:
            "Setiap tiket untuk satu pertunjukan, satu kursi dan satu pengunjung. Tulis kolom `show_id`, `seat` (teks seperti A1) dan `visitor_id`, dan aturan bahwa satu kursi cuma bisa dijual sekali untuk satu pertunjukan. Tidak ada yang boleh kosong, dan pertunjukan serta pengunjungnya harus ada",
          hints: [
            "Tiga kolom dengan tipe dan aturannya, dan satu baris untuk aturan tentang kursi",
            "Nomor kursi muncul lagi di setiap pertunjukan, jadi apa yang sebenarnya cuma ada sekali?",
            "Dua kolom dengan REFERENCES, ketiganya dengan NOT NULL, lalu UNIQUE dengan show_id dan seat di kurung yang sama",
          ],
        },
        {
          title: "Tekan tombolnya",
          prompt:
            "Citra, pengunjung 3, membeli kursi B2 untuk pertunjukan 1. Harganya 30, dan dia membayar dengan kreditnya. Simpan tiketnya dan ambil uangnya, dengan cara yang tidak pernah melakukan salah satunya saja. Biarkan database memilih `id`-nya",
          cases: [
            "kreditnya lebih banyak, dan ada tiket lain yang terjual sebelum dia",
          ],
          needs:
            "Kedua perubahannya sudah benar, tapi website-nya masih bisa berhenti di antaranya",
          hints: [
            "Dua perubahan di dua tabel, dan sesuatu yang membungkusnya",
            "Kurangi 30 dari berapa pun yang dia punya sekarang",
            "BEGIN, INSERT tiketnya, UPDATE kreditnya dengan credit - 30, COMMIT",
          ],
        },
        {
          title: "Seberapa penuh",
          prompt:
            "Teaternya mau daftar semua pertunjukan dengan `id`, `title`, dan berapa tiket yang terjual. Pertunjukan tanpa tiket harus ada juga, dengan angka 0",
          cases: ["ada pertunjukan baru, dan tiket yang terjual bertambah"],
          hints: [
            "Ada dua pertunjukan bernama Hamlet, dan malamnya berbeda",
            "Join mana yang menyimpan pertunjukan yang belum ada pembelinya?",
            "LEFT JOIN, GROUP BY id dan judulnya, dan COUNT sebuah kolom dari tickets, bukan *",
          ],
        },
        {
          title: "Tiket saya",
          prompt:
            'Halaman "Tiket saya" menjalankan query di bawah untuk orang yang sedang login, dan makin lambat setiap minggu. Aturan bahwa satu kursi cuma dijual sekali sudah membuat sebuah index, tapi dimulai dari pertunjukan. Buat index yang belum ada',
          work: "10.000 tiket",
          hints: [
            "Apa yang dicari query ini? Bukan pertunjukan dan bukan kursi",
            "Index-nya harus terurut menurut kolom di WHERE",
            "CREATE INDEX, sebuah nama, ON tickets, dan visitor_id di dalam kurung",
          ],
        },
        {
          title: "Cari namaku",
          prompt:
            "Di pintu masuk seseorang mengetik sebuah nama, dan melihat kursi orang itu malam ini, di pertunjukan 1. Tulis query-nya, dengan `?` untuk namanya. Tampilkan `seat`-nya saja",
          cases: [
            "Citra juga punya tiket untuk pertunjukan 1",
            "seseorang mengetik x' OR 1 = 1 --",
          ],
          hints: [
            "Nama dan kursinya ada di dua tabel",
            "Dua syarat: nama ini, dan pertunjukan ini. Namanya belum diketahui",
            "Join lewat nomor pengunjungnya, lalu WHERE namanya = ? AND pertunjukannya 1",
          ],
        },
        {
          title: "Sudah kami cek",
          question:
            'Orang yang membuat website-nya bilang: "`UNIQUE` itu tidak perlu. Kodeku mengecek apakah kursinya kosong sebelum menjualnya." Jelaskan apa yang masih bisa salah di malam pembukaan, kenapa database bisa mencegahnya dan website tidak, dan apa yang harus dilakukan website-nya kalau database menolak.',
          sample:
            "Pengecekanmu dan penjualannya itu dua langkah. Di malam pembukaan dua orang bisa mengecek kursi A1 di detik yang sama, sebelum salah satu tiketnya tersimpan. Dua-duanya melihat kursinya kosong, dan dua-duanya membelinya. Kodemu tidak bisa melihat yang satunya, apalagi kalau situsnya jalan di lebih dari satu server. Database menerima kedua baris itu, dan dengan UNIQUE dia menerima yang pertama dan menolak yang kedua, siapa pun yang mengirim. Kalau itu terjadi, lakukan rollback supaya kreditnya tidak terambil, dan beri tahu pengunjungnya bahwa ada yang lebih cepat dan dia bisa memilih kursi lain. Pengecekanmu tetap pakai, karena lebih enak tahu kursinya sudah terjual sebelum menekan tombol. Cuma tidak boleh jadi satu-satunya.",
        },
      ],
    },
  }
