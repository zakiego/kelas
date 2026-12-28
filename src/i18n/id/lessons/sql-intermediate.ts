import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/sql-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<LessonTexts["paths"]["sql"]["lessons"], Slug> =
  {
    once: {
      title: "Menyimpan setiap fakta satu kali",
      summary: "Pecah satu tabel besar, supaya perubahan cukup di satu tempat",
      blocks: [
        {
          title: "Fakta yang ada di banyak baris bisa jadi salah",
          body: "Banyak toko mulai dengan satu tabel besar. Setiap penjualan satu baris, dan semuanya ada di baris itu: pelanggannya, kotanya, bukunya, dan penulisnya.\n\nMasalahnya muncul kalau ada yang berubah. Ana punya tiga baris di sini, jadi kotanya tertulis tiga kali. Waktu dia pindah ke Solo, yang diubah cuma satu dari tiga baris itu. Sekarang isi tabelnya berbeda-beda, dan tabel ini tidak bisa memberi tahu mana yang benar.\n\nIni bukan cuma soal Ana. Kalau sebuah fakta ada di lebih dari satu baris, semuanya harus diubah. Kalau ada yang terlewat, isi tabelnya tidak cocok lagi, dan tidak ada error.",
        },
        {
          title: "Tampilkan semua kota satu pelanggan",
          prompt:
            "Kota mana saja yang tercatat untuk Ana di tabel ini? Tampilkan setiap `city` satu kali saja, walaupun ada di lebih dari satu baris",
          cases: ["ada penjualan dengan kota ketiga untuk Ana"],
          hints: [
            "Ana punya tiga baris, tapi setiap kota cuma boleh muncul satu kali di hasilnya",
            "Di SQL Dasar kamu memakai sebuah kata untuk ini. Kata itu membuang duplikat, dan letaknya tepat setelah SELECT",
            "Tulis SELECT DISTINCT dengan kotanya, dan pakai WHERE untuk mengambil baris Ana saja",
          ],
        },
        {
          title: "Normalisasi memberi satu tempat untuk setiap fakta",
          body: "Solusinya, tabel ini dipecah. Kota adalah fakta tentang pelanggan, jadi tempatnya di baris pelanggan itu. Penulis adalah fakta tentang buku, jadi tempatnya di baris buku itu.\n\nDi `sales` kamu cuma menyimpan yang khusus untuk satu penjualan itu: tanggalnya, serta nomor pelanggan dan nomor bukunya. Dengan `customer_id` dan `book_id`, sisanya bisa kamu cari di dua tabel lainnya.\n\nSekarang kalau Ana pindah, kamu cukup mengubah satu baris dengan satu `UPDATE`. Tidak mungkin lagi ada dua kota untuk Ana. Memecah tabel supaya setiap fakta ada di satu tempat disebut normalisasi.",
        },
        {
          title: "Pilih kolom yang harus dipisah",
          question:
            "Toko lain menyimpan semua hal tentang paketnya di satu tabel, satu baris untuk setiap paket. Kolom mana yang sebaiknya tetap di tabel itu, dan mana yang sebaiknya punya tabel sendiri?",
          groups: ["Tetap di sini", "Tabel lain"],
          items: [
            {
              text: "Tanggal lahir orang yang menerimanya",
              why: "Ini fakta tentang orangnya. Isinya sama di setiap paket yang dia terima",
            },
            {
              text: "Tanggal pengirimannya",
              why: "Setiap paket dikirim di tanggalnya sendiri, jadi ini fakta tentang satu paket",
            },
            {
              text: "Alamat tujuannya",
              why: "Tahun depan orangnya bisa punya alamat baru, tapi paket ini memang diantar ke alamat yang lama",
            },
            {
              text: "Negara asal penerbit bukunya",
              why: "Ini fakta tentang penerbitnya. Seratus paket akan menulis negara yang sama seratus kali",
            },
            {
              text: "Berat yang tertulis di labelnya",
              why: "Setiap paket ditimbang, dan paket berikutnya beratnya lain",
            },
            {
              text: "Nomor telepon perusahaan pengirimannya",
              why: "Ini fakta tentang perusahaannya. Kalau nomornya ganti, semua baris lama harus ikut diubah",
            },
          ],
          hint: "Kalau ini berubah besok, yang berubah satu paket atau banyak paket?",
        },
        {
          title: "Kenapa penjualan memakai id pelanggan",
          question:
            "Setelah dipecah, setiap penjualan harus menyebut siapa pelanggannya. Kenapa memakai `id`, dan bukan namanya?",
          options: [
            "Angka lebih hemat tempat daripada nama, dan tabel sebaiknya kecil",
            "Database cuma bisa membandingkan angka antar tabel",
            "Nama bisa berubah, dan dua orang bisa punya nama yang sama",
            "Supaya orang yang melihat data penjualan tidak bisa tahu siapa yang membeli",
          ],
          why: "Kalau seseorang ganti nama, semua penjualannya harus ikut diubah, padahal itu masalah yang baru saja kamu selesaikan. Dan kalau ada dua pelanggan bernama Budi, kamu tidak tahu penjualan itu milik siapa. `id` milik satu pelanggan dan tidak punya arti lain, jadi tidak pernah perlu diubah",
        },
        {
          title: "Gabungkan lagi tabel yang dipecah",
          prompt:
            "Tunjukkan ke pemilik toko bahwa tidak ada yang hilang setelah tabelnya dipecah. Untuk setiap penjualan, tampilkan tanggalnya, nama pelanggannya, dan judul bukunya. Kamu butuh dua join. Tulis `JOIN` kedua di bawah yang pertama, dengan `ON`-nya sendiri",
          cases: ["penjualannya bertambah"],
          hints: [
            "Mulai dari sales. Tabel itu punya nomor pelanggan dan nomor buku",
            "Join dulu pelanggannya, seperti sebelumnya. Lalu lakukan hal yang sama untuk buku di baris berikutnya",
            "ON pertama membandingkan customers.id dengan sales.customer_id. Yang kedua membandingkan books.id dengan sales.book_id",
          ],
        },
      ],
    },
    "make-table": {
      title: "Membuat tabel dengan aturan",
      summary: "Tentukan kolom sebuah tabel, dan apa yang boleh diisi di situ",
      blocks: [
        {
          title: "CREATE TABLE memberi setiap kolom tipe dan aturan",
          body: "`CREATE TABLE` membuat tabel baru. Di dalam kurung, setiap kolom punya barisnya sendiri: namanya dulu, lalu tipenya, lalu aturannya.\n\nTipe menentukan apa yang boleh diisi. `INTEGER` untuk bilangan bulat, `TEXT` untuk teks, dan `REAL` untuk ukuran seperti 12.5. Jangan simpan uang di `REAL`, karena sebagian angkanya dibulatkan.\n\n`NOT NULL` artinya setiap baris harus punya nilai di situ. `PRIMARY KEY` dipakai untuk kolom yang menunjuk satu baris, jadi nilai yang sama tidak boleh ada dua kali.\n\nSQLite baru mengecek tipenya kalau kamu menulis `STRICT` di akhir. Kebanyakan database lain selalu mengeceknya.",
        },
        {
          title: "Buat tabel untuk ulasan",
          prompt:
            "Pembaca bisa menulis ulasan. Tulis kolom-kolom tabelnya: `id` adalah primary key, `reader` adalah nama pembacanya, `stars` adalah bilangan bulat, dan `note` adalah teks. Setiap ulasan harus punya pembaca dan bintang, tapi catatannya boleh kosong",
          outcomes: [
            "Ana, 5 bintang, dengan catatan",
            "Budi, 3 bintang, tanpa catatan",
            "Citra, tanpa bintang",
            "Eko, 4.5 bintang",
            "Dewi, angka lima ditulis dengan huruf",
            "4 bintang tanpa nama",
            "Eko, dengan id yang sudah dipakai",
            "Catatan yang tersimpan",
          ],
          hints: [
            "Kamu butuh empat kolom dengan koma di antaranya. Setelah setiap nama, tulis tipenya, lalu aturannya",
            "Kolom mana yang selalu butuh nilai? Dan aturan apa yang dipakai id di contoh tadi?",
            "Baris untuk bintangnya: stars INTEGER NOT NULL. Catatannya cuma punya tipe, tanpa aturan",
          ],
        },
        {
          title: "INSERT INTO menambah satu baris",
          body: "`INSERT INTO` menambah satu baris ke tabel. Setelah nama tabelnya, tulis kolom yang kamu isi di dalam kurung. Setelah `VALUES`, tulis nilainya dengan urutan yang sama. Jadi di sini, Dewi masuk ke `reader`, 4 ke `stars`, dan teksnya ke `note`.\n\nKolom yang tidak kamu sebut diisi `DEFAULT`, yaitu nilai yang bisa kamu tentukan di `CREATE TABLE`. Tanpa `DEFAULT` isinya jadi `NULL`, dan kalau itu tidak boleh, barisnya ditolak.\n\nDi sini `id` juga tidak disebut. SQLite memberi sendiri nomor yang belum terpakai untuk `INTEGER PRIMARY KEY`. Postgres dan MySQL juga bisa, tapi kamu harus memintanya waktu membuat tabel.",
        },
        {
          title: "Tambah ulasan tanpa catatan",
          prompt:
            "Citra memberi 4 bintang, dan tidak menulis catatan. Tambahkan ulasannya, dan biarkan database yang memilih `id`-nya",
          cases: ["ada yang menambah ulasan tepat sebelum Citra"],
          hints: [
            "Kamu cuma perlu menyebut kolom yang nilainya kamu punya",
            "Kalau kamu sendiri menulis 3 sebagai id, hari ini berhasil. Bagaimana kalau nomor itu sudah dipakai orang lain duluan?",
            "Tulis INSERT INTO reviews, kedua kolomnya di dalam kurung, VALUES, lalu kedua nilainya di dalam kurung",
          ],
        },
        {
          title: "Harga mana yang ditolak CHECK",
          question:
            "Dengan `CHECK` kamu menulis aturan sendiri untuk sebuah kolom. Database menolak sebuah baris kalau aturan itu salah untuk baris tersebut. Dari harga 0, -5, dan `NULL`, mana yang ditolak kolom ini?",
          options: [
            "0, -5 dan NULL",
            "Cuma -5",
            "0 dan -5, tapi NULL diterima",
            "Tidak ada, karena CHECK cuma memberi peringatan",
          ],
          why: "0 dan -5 tidak lebih dari 0, jadi aturannya salah dan keduanya ditolak. Untuk `NULL`, jawaban dari `price > 0` adalah tidak diketahui. `CHECK` cuma menolak yang hasilnya salah, jadi `NULL` diterima. Kalau harganya wajib ada, tambahkan `NOT NULL` juga. Di Postgres dan MySQL cara kerjanya sama",
        },
        {
          title: "Cuma boleh 1 sampai 5 bintang",
          prompt:
            "Ada yang memberi sebuah buku 11 bintang. Tulis ulang kolom `stars`, supaya setiap ulasan punya bintang, dan yang diterima cuma bilangan bulat dari 1 sampai 5",
          outcomes: [
            "1 bintang",
            "5 bintang",
            "3 bintang",
            "2.5 bintang",
            "6 bintang",
            "0 bintang",
            "11 bintang",
            "Tanpa bintang",
          ],
          hints: [
            "Angkanya bisa terlalu kecil atau terlalu besar. Jadi kamu butuh berapa perbandingan?",
            "CHECK tidak menolak baris tanpa bintang, karena jawabannya tidak diketahui. Aturan mana yang menolaknya?",
            "Tulis tipenya dan NOT NULL dulu. Lalu tulis CHECK, dengan kedua perbandingan di dalam kurung dan AND di tengahnya",
          ],
        },
      ],
    },
    "foreign-key": {
      title: "Menunjuk ke baris yang ada",
      summary:
        "Biarkan database menolak pesanan untuk pelanggan yang tidak ada",
      blocks: [
        {
          title: "Foreign key harus cocok dengan baris di tabel lain",
          body: "Bayangkan ada pesanan untuk pelanggan 99, padahal tidak ada pelanggan dengan nomor itu. Join membuang pesanan ini, jadi uangnya tidak ikut di hasilmu, dan tidak ada error.\n\nForeign key mencegah itu. Kalau kamu menulis `REFERENCES customers (id)` di belakang sebuah kolom, setiap nomor di kolom itu harus sama dengan `id` sebuah baris di `customers`. Kalau tidak, barisnya ditolak. Dengan tabel di bawah, kamu tidak bisa menyimpan alamat untuk pelanggan 99.\n\nPostgres selalu mengecek ini. SQLite baru mengeceknya kalau programnya menyalakan fitur itu, dan Kelas menyalakannya. MySQL sebelum versi 9 cuma mengeceknya kalau aturannya ditulis di baris sendiri.",
        },
        {
          title: "Cuma terima pesanan dari pelanggan yang ada",
          prompt:
            "Tabel pesanan dibuat ulang. Tulis kolom `customer_id`. Isinya bilangan bulat, setiap pesanan harus punya, dan nilainya harus `id` dari pelanggan yang memang ada",
          outcomes: [
            "Pesanan untuk Ana",
            "Satu lagi untuk Ana",
            "Pesanan untuk pelanggan 99",
            "Pesanan tanpa pelanggan",
          ],
          hints: [
            "Kolomnya butuh tipe dan dua aturan: selalu ada nilainya, dan menunjuk ke pelanggan yang ada",
            "Foreign key saja masih menerima NULL, karena NULL tidak menunjuk ke mana-mana. Jadi kamu butuh satu aturan lagi",
            "Tulis namanya, tipenya, dan NOT NULL. Lalu tulis REFERENCES, tabelnya, dan kolomnya di dalam kurung",
          ],
        },
        {
          title: "Menghapus pelanggan yang punya pesanan",
          question:
            "Ana adalah pelanggan 1, dan punya tiga pesanan. `orders.customer_id` adalah foreign key, tanpa tambahan apa-apa di belakangnya. Seseorang menjalankan query ini. Apa yang terjadi?",
          options: [
            "Ana terhapus, dan pesanannya berisi nomor orang yang tidak ada",
            "Query-nya ditolak, karena ada pesanan yang menunjuk ke Ana",
            "Ana terhapus, dan ketiga pesanannya ikut terhapus",
            "Ana terhapus, dan pelanggan di pesanannya jadi NULL",
          ],
          why: "Foreign key bilang setiap pesanan menunjuk ke pelanggan yang ada. Tanpa Ana, itu tidak berlaku lagi untuk ketiga pesanannya, jadi database menolak penghapusannya. Pesanannya juga bisa ikut terhapus, atau diisi `NULL`, tapi cuma kalau kamu memintanya. Caranya ada di langkah berikutnya",
        },
        {
          title: "ON DELETE menentukan nasib baris yang lain",
          body: "Menolak penghapusan tidak selalu yang kamu mau. Setelah `REFERENCES` kamu bisa menulis apa yang harus terjadi dengan baris yang menunjuk ke baris yang dihapus.\n\n`ON DELETE CASCADE` ikut menghapus baris-baris itu. Di kode ini, setiap foto milik sebuah ulasan. Tanpa ulasannya, foto itu tidak ada gunanya, jadi ikut dihapus.\n\n`ON DELETE SET NULL` tetap menyimpan baris-baris itu, tapi kolomnya diisi `NULL`, jadi tidak menunjuk ke mana-mana lagi.\n\nHati-hati dengan `CASCADE`. Kalau ada baris lain yang menunjuk ke foto itu dengan cara yang sama, baris itu juga ikut terhapus. Jadi satu `DELETE` bisa menghapus banyak baris, dan database tidak bertanya dulu.",
        },
        {
          title: "Pilih apa yang terjadi saat menghapus",
          question:
            "Di setiap kasus ini, seseorang menghapus yang pertama. Apa yang sebaiknya dilakukan database dengan yang kedua?",
          groups: ["Tolak", "Hapus dua-duanya", "Isi NULL"],
          items: [
            {
              text: "Sebuah postingan, dan like di postingan itu",
              why: "Like itu tentang sebuah postingan. Tanpa postingannya, like itu tidak ada artinya",
            },
            {
              text: "Seorang pelanggan, dan faktur yang sudah dia bayar",
              why: "Kantor pajak bisa meminta faktur ini bertahun-tahun kemudian, dan di situ harus terlihat siapa yang membayar",
            },
            {
              text: "Sebuah rak, dan buku yang ada di rak itu",
              why: "Toko masih punya bukunya. Cuma untuk sekarang belum ada raknya",
            },
            {
              text: "Sebuah keranjang belanja, dan barang di dalamnya",
              why: "Barang itu cuma ada di situ sebagai bagian dari keranjangnya, dan belum ada yang membelinya",
            },
            {
              text: "Sebuah rekening bank, dan pembayaran yang keluar dari situ",
              why: "Bank harus bisa menunjukkan uangnya pergi ke mana, jadi pembayaran ini selalu butuh rekeningnya",
            },
            {
              text: "Karyawan yang berhenti kerja, dan tugas yang belum selesai atas namanya",
              why: "Tugasnya tetap harus dikerjakan, tapi belum diketahui siapa yang akan mengerjakannya",
            },
          ],
          hint: "Apakah yang kedua masih dibutuhkan tanpa yang pertama? Kalau ya, apakah harus tetap terlihat itu milik siapa?",
        },
        {
          title: "Buat tabel untuk isi pesanan",
          prompt:
            "Sebuah pesanan punya isi, dan setiap baris isi menyebut buku mana yang terjual dan berapa. Tulis dua kolom yang menunjuk ke tabel lain, `order_id` dan `book_id`. Keduanya harus selalu punya nilai. Kalau sebuah pesanan dihapus, isinya ikut terhapus. Tapi buku yang ada di sebuah isi pesanan tidak bisa dihapus",
          outcomes: [
            "Pesanan 1 berisi dua baris",
            "Pesanan 2 berisi satu",
            "Isi untuk pesanan 9",
            "Isi dengan buku 9",
            "Isi tanpa pesanan",
            "Isi tanpa buku",
            "Hapus Dracula",
            "Hapus pesanan 1",
            "Isi yang tersisa",
          ],
          hints: [
            "Awal kedua kolom itu sama: bilangan bulat yang selalu ada dan menunjuk ke tabel lain",
            "Cuma satu yang butuh tambahan. Untuk yang mana isi pesanannya harus ikut terhapus?",
            "Tulis ON DELETE CASCADE setelah REFERENCES orders (id). Tanpa itu, penghapusan ditolak, dan memang itu yang kamu mau untuk buku",
          ],
        },
      ],
    },
    unique: {
      title: "Memastikan sebuah nilai cuma ada satu",
      summary: "Biarkan database menolak baris kedua dengan nilai yang sama",
      blocks: [
        {
          title: "Mengecek dulu baru menyimpan menyisakan celah",
          body: "Dua orang mau username `luna`. Aplikasinya mengecek dulu apakah nama itu masih kosong, lalu menyimpannya. Di antara dua langkah itu, namanya belum ada di tabel. Kalau orang satunya mengecek tepat saat itu, buat dia namanya juga kelihatan kosong, dan akhirnya ada dua akun bernama `luna`. Ini namanya race condition.\n\nPengecekan yang lebih teliti di aplikasi tidak menyelesaikannya, karena selalu ada jeda antara mengecek dan menyimpan.\n\nDatabase bisa, karena semua baris baru harus lewat situ. Dengan `UNIQUE` di belakang sebuah kolom, `luna` pertama diterima dan yang kedua ditolak. Di kode di bawah, tidak mungkin ada dua kupon dengan `code` yang sama.",
        },
        {
          title: "Situs yang ramai tanpa UNIQUE",
          question:
            "Sebuah aplikasi tidak punya `UNIQUE` untuk namanya. Aplikasi itu menjalankan `SELECT` untuk mengecek nama, dan tepat setelahnya `INSERT`. Waktu dites oleh tim, nama yang sama tidak pernah muncul dua kali. Sekarang situsnya ramai. Apa yang terjadi?",
          options: [
            "Sesekali dua orang dapat nama yang sama, dan tidak ada yang melihat error",
            "`INSERT` kedua menunggu yang pertama selesai, jadi semua nama tetap berbeda",
            "Database menemukan dua baris dengan nama yang sama, lalu menggabungkannya",
            "Tidak ada masalah, karena pengecekannya jalan tepat sebelum `INSERT`",
          ],
          why: "Orang yang mengetes melakukan satu hal setiap kali, jadi tidak pernah ada pengecekan lain di celah itu. Kalau orangnya banyak sekaligus, dua pengecekan bisa jalan sebelum salah satu namanya tersimpan, dan dua-duanya bilang namanya kosong. Lalu kedua baris itu tersimpan. Tabelnya tidak punya aturan yang melarang itu, jadi error juga tidak ada",
        },
        {
          title: "Beri setiap akun username sendiri",
          prompt:
            "Tulis kolom `username`. Isinya teks, setiap akun harus punya, dan tidak boleh ada dua akun dengan username yang sama",
          outcomes: ["luna", "luna lagi", "luna2", "Tanpa nama", "Jumlah akun"],
          hints: [
            "Kamu butuh satu kolom, dengan satu tipe dan dua aturan",
            "Kalau cuma UNIQUE, akun tanpa username masih diterima",
            "Tulis kedua aturannya setelah tipe, dipisah spasi. Mana yang duluan tidak berpengaruh",
          ],
        },
        {
          title: "UNIQUE bisa berlaku untuk dua kolom sekaligus",
          body: "Kadang sebuah nilai boleh ada lebih dari sekali, tapi pasangan nilainya tidak. Seorang pelanggan boleh mengulas banyak buku, dan sebuah buku boleh punya banyak ulasan. Tapi satu pelanggan cuma boleh mengulas buku yang sama satu kali.\n\nAturannya ditulis di baris sendiri di bawah kolom-kolomnya, dengan kedua nama di dalamnya: `UNIQUE (customer_id, book_id)`. Pelanggan 1 dengan buku 1 dan pelanggan 1 dengan buku 2 sama-sama boleh. Baris kedua dengan pelanggan 1 dan buku 1 ditolak.\n\n`NULL` adalah pengecualian. Di kebanyakan database, kolom `UNIQUE` boleh punya banyak baris berisi `NULL`, karena database tidak bisa bilang bahwa dua nilai yang tidak diketahui itu sama.",
        },
        {
          title: "Nama yang sama dengan huruf besar",
          question:
            "Kolom `username` itu `UNIQUE`, dan sudah ada akun `luna`. Sekarang seseorang mendaftar sebagai `Luna`. Apa yang terjadi di SQLite dan di Postgres?",
          options: [
            "Ditolak, karena namanya sama",
            "Database mengubahnya jadi `luna`, lalu menolaknya",
            "Diterima, tapi login sebagai `luna` menemukan dua-duanya",
            "Diterima, karena itu dua teks yang berbeda",
          ],
          why: "`UNIQUE` membandingkan teks dengan cara yang sama seperti `=`, dan di kedua database ini `Luna` tidak sama dengan `luna`. MySQL biasanya mengabaikan perbedaan itu, jadi nama ini akan ditolak di sana. Kalau keduanya seharusnya orang yang sama, simpan semua nama dengan huruf kecil. Di MySQL, kolom teks dengan `UNIQUE` juga butuh panjang maksimal, misalnya `VARCHAR(50)`",
        },
        {
          title: "Buat daftar keinginan tanpa duplikat",
          prompt:
            "Pelanggan bisa menaruh buku di daftar keinginan, dan setiap baris adalah satu buku yang diinginkan satu pelanggan. Kolom-kolomnya sudah ada. Tambahkan aturan supaya seorang pelanggan tidak bisa menaruh buku yang sama dua kali",
          outcomes: [
            "Ana mau Emma",
            "Ana mau Dracula",
            "Budi mau Emma",
            "Ana mau Emma lagi",
            "Jumlah keinginan",
          ],
          hints: [
            "Ana boleh punya banyak buku di daftarnya, dan banyak pelanggan boleh menginginkan Emma. Jadi apa yang cuma boleh ada satu kali di tabel?",
            "Dengan satu aturan per kolom, Ana cuma bisa menginginkan satu buku, dan cuma satu pelanggan yang bisa menginginkan Emma",
            "Tulis satu baris: UNIQUE, dengan kedua kolom di dalam kurung yang sama",
          ],
        },
      ],
    },
    between: {
      title: "Menghubungkan dua tabel dengan tabel ketiga",
      summary: "Simpan buku mana yang ada di pesanan mana",
      blocks: [
        {
          title: "Setiap buku di sebuah pesanan punya baris sendiri",
          body: "Satu pesanan bisa berisi banyak buku, dan satu buku bisa ada di banyak pesanan. Hubungan seperti ini disebut many-to-many. Jadi di mana kamu menyimpan buku apa saja yang ada di sebuah pesanan?\n\nDengan kolom seperti `book_1` dan `book_2` di `orders`, tidak ada tempat untuk buku ketiga. Daftar di dalam satu sel, misalnya `'1, 2'`, juga bikin masalah, dan soal berikutnya membahas itu.\n\nYang berhasil adalah tabel ketiga. Setiap baris di `order_items` bilang bahwa satu buku ada di satu pesanan, dan `quantity` adalah jumlah eksemplarnya. Primary key-nya gabungan kedua kolom itu: `PRIMARY KEY (order_id, book_id)`. Jadi buku yang sama tidak bisa ada di dua baris untuk pesanan yang sama.",
        },
        {
          title: "Daftar buku di dalam satu sel",
          question:
            "Rekan kerjamu mau kolom `orders.book_ids` dengan teks seperti `'1, 2'`, karena jadi tidak butuh tabel lagi. Masalah apa yang pertama kali muncul?",
          options: [
            "Satu sel cuma bisa berisi satu angka, jadi buku kedua hilang",
            "Bisa jalan, tapi pesanan dengan banyak buku jadi lambat dibuka",
            "Database mengurutkan angkanya, jadi kamu tidak tahu buku mana yang duluan",
            "Tidak ada yang mengecek apakah buku itu ada, dan kamu tidak bisa memakainya untuk join",
          ],
          why: "Buat database, `'1, 2'` cuma sebuah teks, bukan dua angka. Jadi tidak bisa jadi foreign key, dan `ON` tidak bisa membandingkannya dengan `id` sebuah buku. Untuk mencari buku 1, kamu harus mencari di dalam setiap teks, padahal di angka 12 juga ada 1. Makanya setiap sel sebaiknya berisi satu nilai",
        },
        {
          title: "Hubungkan buku dan genre",
          prompt:
            "Satu buku bisa punya lebih dari satu genre, dan satu genre bisa punya banyak buku. Tulis tabel yang menghubungkannya, dengan kolom `book_id` dan `genre_id`. Keduanya harus menunjuk ke baris yang ada. Gabungan keduanya jadi primary key, supaya sebuah buku tidak bisa mendapat genre yang sama dua kali",
          outcomes: [
            "Emma itu romance",
            "Emma itu classic",
            "Dracula itu classic",
            "Emma classic lagi",
            "Emma dapat genre 9",
            "Buku 9 itu horror",
            "Genre tanpa buku",
          ],
          hints: [
            "Kamu butuh dua kolom yang menunjuk ke tabel lain, seperti di pelajaran tentang foreign key, dan satu baris untuk primary key-nya",
            "Emma bisa punya banyak genre, dan Classic bisa punya banyak buku. Jadi salah satu kolom saja tidak bisa jadi primary key",
            "Tulis kedua kolomnya beserta REFERENCES. Di bawahnya, tulis PRIMARY KEY dengan kedua nama di dalam kurung yang sama",
          ],
        },
        {
          title: "Hitung berapa eksemplar yang terjual",
          prompt:
            "Tampilkan judul setiap buku yang pernah terjual, dan berapa eksemplar. Satu baris isi pesanan bisa untuk lebih dari satu eksemplar, dan dua buku yang berbeda bisa punya judul yang sama",
          cases: [
            "sebuah sekolah membeli 30 eksemplar satu buku, dan ada buku lain yang berjudul Emma",
          ],
          hints: [
            "Kamu butuh satu kelompok untuk setiap buku. Apa yang mau kamu tahu tentang semua baris di kelompok itu?",
            "Pesanan 3 punya satu baris berisi 2 eksemplar. Kalau barisnya yang dihitung, hasilnya cuma 1",
            "Ambil SUM dari quantity, dan pakai GROUP BY dengan id dan judul bukunya",
          ],
        },
        {
          title: "Cari semua yang membeli Dracula",
          prompt:
            "Penulis Dracula versi baru mampir ke toko, dan toko mau mengundang para pembacanya. Tampilkan nama setiap pelanggan yang pernah membeli Dracula, buku nomor 2, satu kali per pelanggan. Kalau ada dua pelanggan dengan nama yang sama, keduanya harus ada di daftar",
          cases: [
            "pelanggan lain yang bernama Ana membelinya, dan Citra membelinya dua kali",
          ],
          hints: [
            "Ikuti nomornya: pelanggan punya pesanan, dan pesanan punya isi. Tabel mana yang harus di-join?",
            "Itu butuh dua join. Setelahnya, orang yang membeli buku itu dua kali punya dua baris",
            "Kamu mau satu baris untuk setiap pelanggan, jadi pakai GROUP BY dengan id dan nama. DISTINCT untuk nama saja akan membuang Ana yang kedua",
          ],
        },
      ],
    },
    copy: {
      title: "Menyimpan harga yang dibayar",
      summary:
        "Lihat kapan salinan sebuah angka itu benar, dan kapan itu berisiko",
      blocks: [
        {
          title: "Harga sekarang dan harga yang dibayar itu dua fakta",
          body: "Hari ini harga Emma 8, tapi bulan Maret ada yang membayar 6. Di `books` ada `price`, dan di `order_items` juga ada. Kelihatannya itu fakta yang sama di dua tempat, padahal artinya berbeda. Yang di `books` adalah harga bukunya sekarang. Yang di `order_items` adalah harga yang dibayar pelanggan waktu memesan.\n\nKalau struk memakai harga dari `books`, semua struk lama ikut berubah setiap kali harga sebuah buku diganti.\n\nDengan `*` kamu mengalikan dua kolom, jadi `quantity * price` adalah harga satu baris isi pesanan. Baris di pesanan 3 berisi 2 eksemplar seharga 12, jadi 2 × 12 = 24.",
        },
        {
          title: "Hitung harga setiap pesanan",
          prompt:
            "Untuk setiap `order_id`, tampilkan total harga pesanan itu waktu dibuat. Satu baris isi pesanan bisa untuk lebih dari satu eksemplar",
          cases: ["semua buku naik harga, dan ada pesanan baru"],
          hints: [
            "Semua yang kamu butuhkan ada di satu tabel. Harga mana yang dibayar pelanggan, yang di books atau yang di order_items?",
            "Pikirkan dulu satu baris: dua kolom mana yang dikalikan? Lalu jumlahkan semua baris dari satu pesanan",
            "Kamu bisa menulis quantity * price di dalam kurung SUM. Lalu pakai GROUP BY dengan pesanannya",
          ],
        },
        {
          title: "Pilih apa yang disimpan di faktur lama",
          question:
            "Seseorang membuka faktur lama, dan semua ini ada di situ. Mana yang harus disimpan sendiri oleh fakturnya, dan mana yang bisa dicari waktu dibuka?",
          groups: ["Simpan salinan", "Cari saat dibuka"],
          items: [
            {
              text: "Alamat tujuan faktur itu dikirim",
              why: "Tahun depan pelanggannya bisa pindah, tapi faktur ini tetap harus menunjukkan alamat waktu itu",
            },
            {
              text: "Nomor telepon toko untuk bertanya",
              why: "Pelanggan mau menelepon hari ini, jadi yang dibutuhkan nomor yang aktif hari ini",
            },
            {
              text: "Tarif pajak yang dipakai",
              why: "Kalau tarifnya berubah tahun depan, pajak yang dibayar tahun ini tetap sama",
            },
            {
              text: "Logo toko di bagian atas halaman",
              why: "Logo cuma soal tampilan halamannya. Yang terbaru tidak masalah, juga untuk faktur lama",
            },
            {
              text: "Diskon yang didapat pelanggan di kasir",
              why: "Diskon ini cuma diberikan untuk penjualan ini, dan tidak tercatat di tempat lain",
            },
          ],
          hint: "Kalau ini berubah besok, apakah faktur lamanya harus ikut berubah?",
        },
        {
          title: "Total yang disimpan itu cepat tapi bisa salah",
          body: "Ada satu alasan lagi untuk menyimpan sesuatu dua kali: kecepatan. Misalnya halaman depan toko menampilkan berapa eksemplar setiap buku yang terjual. Dengan jutaan baris isi pesanan, menjumlahkannya itu lambat. Jadi seseorang menambah kolom `sold` di `books`, dan menaikkannya di setiap penjualan. Sekarang halamannya cukup membaca satu angka untuk setiap buku.\n\nTapi kali ini memang fakta yang sama di dua tempat. Kalau di satu penjualan `sold` lupa diubah, angkanya salah, dan tidak ada error.\n\nJadi mulailah dengan satu tempat untuk setiap fakta. Baru tambah salinan kalau kamu sudah mengukur bahwa halamannya terlalu lambat tanpa itu.",
        },
        {
          title: "Cari buku yang totalnya salah",
          prompt:
            "Periksa kolom `sold`. Cari setiap buku yang isinya tidak sama dengan jumlah eksemplar di isi pesanan. Tampilkan judulnya, `sold`, dan jumlah eksemplar yang sebenarnya. Cukup lihat buku yang pernah terjual",
          cases: ["buku lain juga punya angka yang salah"],
          hints: [
            "Dapatkan dulu jumlah eksemplar yang sebenarnya untuk setiap buku, lalu taruh di sebelah angka di sold",
            "Kamu baru bisa membandingkan dengan sebuah jumlah setelah kelompoknya dibuat. Kata mana yang mengecek satu kelompok utuh?",
            "Pakai GROUP BY dengan id, judul, dan sold. Di HAVING, bandingkan sold dengan SUM dari quantity, pakai <>",
          ],
        },
        {
          title: "Pertahankan harga di isi pesanan",
          question:
            "Seorang rekan kerja membaca bahwa setiap fakta sebaiknya disimpan di satu tempat. Jadi dia mau menghapus `order_items.price`, karena di `books` sudah ada harga. Jelaskan apa yang akan salah, dan kenapa kedua harga itu bukan fakta yang sama. Kapan fakta yang sama boleh disimpan dua kali, dan apa biayanya?",
          sample:
            "Kalau kolom itu dihapus, semua pesanan lama memakai harga hari ini. Bulan Maret ada yang membayar 6 untuk Emma, dan sekarang harganya 8. Jadi struk bulan Maret tiba-tiba menulis 8, dan kita tidak bisa tahu lagi berapa yang sebenarnya dibayar. Kedua harga itu fakta yang berbeda: yang satu harga bukunya sekarang, yang lain harga yang dibayar pelanggan waktu itu. Fakta yang sama boleh disimpan dua kali kalau itu membuat halaman lebih cepat, misalnya kolom berisi jumlah eksemplar yang terjual. Tapi kita harus mengukur dulu bahwa menjumlahkannya memang terlalu lambat. Setelah itu, setiap penjualan harus mengubah dua tempat. Kalau salah satunya terlupa, angkanya tidak cocok lagi, jadi kita juga butuh query yang mengeceknya.",
        },
      ],
    },
    "left-join": {
      title: "Menyimpan baris yang tidak punya pasangan",
      summary: "Dapatkan semua pelanggan, juga yang belum pernah memesan",
      blocks: [
        {
          title: "LEFT JOIN menyimpan semua baris tabel pertama",
          body: "`JOIN` biasa membuang baris yang tidak punya pasangan. Dewi dan Eko belum pernah memesan, jadi mereka tidak ada di hasilnya. Tapi kadang kamu butuh semuanya, misalnya untuk daftar semua pelanggan.\n\n`LEFT JOIN` menyimpan semua baris dari tabel pertama, yaitu yang ditulis setelah `FROM`. Tabel itu disebut juga tabel kiri. Kalau sebuah baris tidak punya pasangan di tabel kedua, baris itu tetap ada di hasilnya, dengan `NULL` di semua kolom dari tabel kedua.\n\nDi query di bawah, `customers` adalah tabel kiri. Ana, Budi, dan Citra mendapat satu baris untuk setiap pesanan mereka. Dewi dan Eko masing-masing mendapat satu baris, dengan `NULL` sebagai `order_id`. Jadi di `LEFT JOIN`, tabel yang ditulis duluan memang berpengaruh.",
        },
        {
          title: "Cari pelanggan tanpa pesanan",
          prompt:
            "Setiap pelanggan yang belum pernah memesan apa pun mendapat voucer. Tampilkan nama mereka",
          cases: ["Dewi memesan sesuatu dan Fitri mendaftar"],
          hints: [
            "Lihat hasil query di teks tadi. Dari mana kelihatan siapa yang belum pernah memesan?",
            "order_id mereka NULL. Syarat apa yang kamu pakai untuk itu?",
            "Setelah LEFT JOIN, tulis WHERE, sebuah kolom dari orders yang biasanya selalu punya nilai, dan IS NULL",
          ],
        },
        {
          title: "Hitung pesanan, juga kalau tidak ada",
          prompt:
            "Tampilkan nama setiap pelanggan dan jumlah pesanannya. Pelanggan yang belum pernah memesan juga harus ada, dengan angka 0",
          cases: ["ada Eko lain yang mendaftar"],
          hints: [
            "Pastikan dulu semua orang ada di hasilnya. Lalu buat satu kelompok untuk setiap pelanggan",
            "Dewi mendapat 1? Di kelompoknya memang ada satu baris, tapi tidak ada pesanan di baris itu",
            "COUNT(*) menghitung baris. Kalau diisi sebuah kolom dari orders, COUNT tidak menghitung baris yang kolomnya NULL",
          ],
        },
        {
          title: "LEFT JOIN dengan WHERE",
          question:
            "Seseorang mau daftar semua pelanggan, dengan pesanan mereka sejak 5 Maret di sebelah namanya, kalau ada. Siapa yang tidak muncul di hasil query ini?",
          options: [
            "Tidak ada, karena `LEFT JOIN` menyimpan semua pelanggan",
            "Dewi dan Eko, karena `day` mereka `NULL`",
            "Cuma Eko, karena kotanya `NULL`",
            "Semua pelanggan yang pesanan pertamanya sebelum 5 Maret",
          ],
          why: "Setelah `LEFT JOIN`, Dewi dan Eko masih ada, dengan `NULL` di `day`. Lalu `WHERE` membandingkan `NULL` itu dengan 5 Maret. Hasilnya tidak diketahui, bukan benar, jadi baris mereka tetap terbuang. Kalau kamu membandingkan kolom dari tabel kedua di `WHERE`, `LEFT JOIN` jadi bekerja seperti `JOIN` biasa lagi",
        },
        {
          title: "Hitung pesanan sejak 5 Maret",
          prompt:
            "Tampilkan nama setiap pelanggan dan jumlah pesanannya pada 5 Maret 2026 atau setelahnya, dengan 0 kalau tidak ada. Setelah `ON` kamu bisa menulis lebih dari satu syarat, dengan `AND` di antaranya. Syarat-syarat itu menentukan baris mana yang berpasangan",
          cases: ["pesanan terakhir Ana dari sebelum 5 Maret"],
          hints: [
            "Semua pelanggan harus tetap ada di hasilnya, jadi tidak boleh ada syarat tentang orders di WHERE",
            "Pesanan dari sebelum 5 Maret sama sekali tidak boleh jadi pasangan. Di mana kamu menentukan apa yang berpasangan?",
            "Tulis dua syarat setelah ON: nomor pelanggannya sama, AND tanggalnya '2026-03-05' atau setelahnya",
          ],
        },
      ],
    },
    index: {
      title: "Mencari baris lebih cepat dengan index",
      summary: "Lihat apa yang dilakukan index, dan apa biayanya",
      blocks: [
        {
          title: "Index adalah salinan kolom yang terurut",
          body: "Untuk mencari semua pesanan satu pelanggan, database membaca setiap pesanan di tabel. Kalau pesanannya sepuluh juta, itu lambat.\n\nIndex adalah salinan sebuah kolom yang terurut, dan setiap isinya tahu letak barisnya. Karena terurut, database bisa langsung ke tempat yang tepat, seperti waktu kamu membuka kamus. Index cukup dibuat sekali, dan query memakainya sendiri. Primary key dan kolom `UNIQUE` sudah punya index.\n\nDi gambar ini, raknya adalah tabel dan lacinya adalah index. Setiap kartu berisi nama penulis dan tempat bukunya. Kode ini membuat index itu. `books_author` adalah nama yang kamu pilih sendiri, dan `author` adalah kolomnya.",
        },
        {
          title: "Buat halaman Pesanan saya lebih cepat",
          prompt:
            'Halaman "Pesanan saya" menjalankan query di bawah. Kalau isi tabelnya banyak, halamannya jadi lambat. Buat index yang membantu query ini. Namanya boleh apa saja',
          work: "10.000 pesanan dan pelanggan lain",
          hints: [
            "Apa yang dicari query ini? Index-nya harus terurut menurut itu",
            "Kolom setelah SELECT tidak berpengaruh di sini. Lihat kolom di WHERE",
            "Tulis CREATE INDEX, sebuah nama, ON orders, dan customer_id di dalam kurung",
          ],
        },
        {
          title: "Biaya index di setiap kolom",
          question:
            "Index itu sangat membantu, jadi rekan kerjamu mau satu index di setiap kolom `orders`. Apa biayanya?",
          options: [
            "Tidak ada, karena index yang tidak dipakai tidak melakukan apa-apa",
            "Cuma sedikit tempat di disk, dan itu murah",
            "Setiap pesanan baru juga harus ditulis di semua index",
            "Semua query jadi lebih lambat, karena database membaca semua index dulu",
          ],
          why: "Index adalah salinan, dan isinya harus tetap terurut dan benar. Jadi setiap `INSERT` dan `DELETE` mengubah semua index di tabel itu, dan `UPDATE` minimal mengubah index yang memuat kolom tersebut. Index juga memakan tempat di disk. Jadi buat index untuk query yang memang kamu punya, bukan untuk yang mungkin ada nanti",
        },
        {
          title: "Tentukan di mana index membantu",
          question: "Apakah ada gunanya membuat index untuk masing-masing ini?",
          groups: ["Perlu index", "Tidak perlu"],
          items: [
            {
              text: "Sebuah toko punya sejuta buku, dan setiap halaman mencari satu buku lewat alamat webnya",
              why: "Ini terjadi sepanjang hari, dan setiap kali database butuh satu baris dari sejuta",
            },
            {
              text: "Sebuah tabel berisi 7 nama hari, dan kamu mencarinya lewat namanya",
              why: "Membaca 7 baris hampir tidak butuh waktu, jadi index tidak bisa menghemat apa-apa",
            },
            {
              text: "Kamu mencari pesanan lewat `id`, primary key-nya",
              why: "Primary key sudah punya index, jadi yang kedua cuma menambah kerja",
            },
            {
              text: "Setiap halaman pesanan mengambil isinya lewat `order_id`, dari jutaan baris",
              why: "SQLite dan Postgres tidak membuat index sendiri untuk foreign key, padahal pencarian ini jalan terus-menerus",
            },
            {
              text: "Sebuah log mendapat 5.000 baris baru setiap detik, dan dibaca setahun sekali",
              why: "Setiap baris baru jadi lebih banyak kerjanya, cuma supaya satu pencarian dalam setahun lebih cepat",
            },
            {
              text: "Di setiap login, seorang pelanggan dicari lewat email di tabel berisi 300.000 orang",
              why: "Ini mencari satu baris dari banyak, ribuan kali sehari. Aturan `UNIQUE` untuk emailnya juga sudah memberi index itu",
            },
          ],
          hint: "Berapa baris yang tidak harus dibaca lagi oleh database, dan seberapa sering itu terjadi? Lalu seberapa sering ada baris baru?",
        },
        {
          title: "Pilih kolom terbaik untuk index",
          prompt:
            "Gudang punya layar berisi pesanan besar dari satu hari, dan layar itu menjalankan query di bawah. Toko ini punya 10.000 pesanan dari setahun penuh, dengan total dari 5 sampai 44. Buat index pada satu kolom. Pilih kolom yang paling membantu query ini",
          work: "10.000 pesanan",
          hints: [
            "Kedua syarat di WHERE sama-sama membuang pesanan. Dari 10.000, berapa yang tersisa setelah masing-masing?",
            "Setahun ada 365 hari, jadi ada berapa pesanan dari satu hari? Dan kira-kira berapa pesanan yang totalnya di atas 20?",
            "Tulis CREATE INDEX dengan sebuah nama, ON orders, dan kolom day di dalam kurung",
          ],
        },
      ],
    },
    transaction: {
      title: "Semua perubahan jadi, atau tidak sama sekali",
      summary:
        "Pakai transaction, supaya perubahanmu tidak bisa berhenti di tengah jalan",
      blocks: [
        {
          title: "Transaction menyatukan beberapa perubahan",
          body: "Ana memberi Budi 20 dari saldo di kartu tokonya, yaitu kolom `credit`. Itu butuh dua perubahan: saldo Ana turun 20, dan saldo Budi naik 20. Kalau listrik mati di antara keduanya, 20 itu sudah diambil dari Ana, tapi Budi tidak pernah menerimanya.\n\nDi dalam transaction, semua perubahan terjadi, atau tidak satu pun. `BEGIN` memulainya, dan `COMMIT` membuat semua perubahan permanen sekaligus. Kalau berhenti sebelum `COMMIT`, isi database kembali seperti sebelum `BEGIN`. Kamu juga bisa membatalkannya sendiri dengan `ROLLBACK`.\n\nKode ini memindahkan 3 eksemplar sebuah buku dari toko ke gudang dengan cara itu. Setiap perintah diakhiri titik koma.",
        },
        {
          title: "Pindahkan 20 dari satu kartu ke kartu lain",
          prompt:
            "Pindahkan 20 dari saldo di kartu Ana (kartu 1) ke kartu Budi (kartu 2). Tidak boleh terjadi bahwa cuma salah satu kartu yang berubah. Kodemu harus berhasil untuk berapa pun isi kartunya",
          cases: ["isi kartunya berbeda"],
          hints: [
            "Kamu butuh empat perintah: pembuka, dua perubahan, dan penutup",
            "Kurangi saldo di satu kartu dan tambah di kartu yang lain. Pakai saldo yang ada di kartu sekarang, jangan mengetik 30",
            "Tulis BEGIN, UPDATE dengan credit - 20 untuk kartu 1, UPDATE dengan credit + 20 untuk kartu 2, dan COMMIT. Masing-masing diakhiri titik koma",
          ],
        },
        {
          title: "Kalau database menolak satu perubahan",
          question:
            "Saldo di sebuah kartu tidak boleh di bawah 0. Budi punya 10, dan mau memberi 20 ke Citra. `UPDATE` pertama menaikkan saldo Citra, lalu yang kedua ditolak. Transaction-nya masih terbuka. Apa yang harus dikirim aplikasinya sekarang?",
          code: "BEGIN;\nUPDATE cards SET credit = credit + 20\nWHERE id = 3;\n-- berhasil\nUPDATE cards SET credit = credit - 20\nWHERE id = 2;\n-- ditolak: CHECK (credit >= 0)",
          options: [
            "`COMMIT`, karena perubahan yang ditolak ikut membatalkan yang pertama",
            "`ROLLBACK`, karena itu membatalkan semuanya sejak `BEGIN`",
            "Tidak ada, karena perubahan yang ditolak selalu mengakhiri transaction",
            "`UPDATE` yang kedua lagi, sampai berhasil",
          ],
          why: "Perubahan pertama masih menunggu untuk dibuat permanen. Dengan `COMMIT`, SQLite dan MySQL akan menyimpannya, jadi Citra mendapat 20 yang tidak dibayar siapa pun. Di sini Postgres mengubah `COMMIT` jadi rollback, tapi jangan mengandalkan itu. Kalau ada yang gagal di dalam transaction, selalu kirim `ROLLBACK`",
        },
        {
          title: "Yang bisa dan tidak bisa dibatalkan transaction",
          question:
            "Setiap kali ada yang salah. Apakah transaction cukup untuk kembali ke keadaan semula, atau kamu butuh backup?",
          groups: ["Sudah cukup", "Butuh backup"],
          items: [
            {
              text: "Server mati setelah perubahan pertama dari tiga, sebelum `COMMIT`",
              why: "Belum ada yang permanen. Setelah server menyala lagi, isi database seperti sebelum perubahan pertama",
            },
            {
              text: "Kemarin seseorang mengubah semua harga jadi 9, dan sudah mengirim `COMMIT`",
              why: "Perubahan itu sudah permanen sejak kemarin, dan database tidak punya harga lamanya lagi",
            },
            {
              text: "Disk server-nya rusak",
              why: "Semua yang ada di disk itu hilang, juga perubahan yang sudah tersimpan dengan benar",
            },
            {
              text: "Perubahan ketiga dari empat ditolak, karena bukunya sudah habis",
              why: "Transaction-nya masih terbuka, jadi dua perubahan pertama bisa dibatalkan dengan `ROLLBACK`",
            },
            {
              text: "Sebulan lalu seseorang menghapus sebuah tabel, dan sekarang kamu membutuhkannya",
              why: "Penghapusannya sudah permanen sejak sebulan lalu. Cuma salinan dari sebelum hari itu yang masih punya tabelnya",
            },
          ],
          hint: "Waktu ada yang sadar soal masalahnya, apakah perubahannya sudah permanen?",
        },
        {
          title: "Simpan pesanan dalam satu transaction",
          prompt:
            "Citra (pelanggan 3) membeli satu eksemplar Emma (buku 1) seharga 8, pada 2026-03-10. Aplikasinya sudah memilih nomor pesanannya: 8. Simpan pesanannya, simpan isinya, dan kurangi stoknya satu. Ketiganya harus terjadi, atau tidak satu pun",
          cases: ["jumlah eksemplar di toko berbeda"],
          outcomes: [
            "Pesanan 8",
            "Isinya",
            "Sisa stok Emma, dan harganya",
            "Stok semua buku lain, dan harganya",
            "Isi semua pesanan lain",
          ],
          hints: [
            "Ada tiga tabel yang berubah di sini: orders, order_items, dan books",
            "Isi pesanan menunjuk ke pesanannya dengan foreign key. Jadi mana yang harus ada duluan?",
            "Di antara BEGIN dan COMMIT, INSERT pesanannya, lalu INSERT isinya, lalu UPDATE stoknya jadi stock - 1",
          ],
        },
      ],
    },
    placeholder: {
      title: "Memisahkan teks yang diketik dari SQL",
      summary: "Cegah SQL injection dengan placeholder",
      blocks: [
        {
          title: "SQL injection mengubah teks yang diketik jadi kode",
          body: "Sebuah toko punya kotak pencarian. Aplikasinya membuat query dengan menempelkan teks yang diketik di antara dua kutip tunggal, seperti di bagian pertama di bawah. Kalau yang diketik `Emma`, itu berhasil.\n\nTapi pengunjung juga bisa mengetik tanda kutip. Di SQL, kutip itu mengakhiri teksnya, jadi sisa ketikannya dibaca database sebagai bagian dari query. Di bagian terakhir kelihatan bahwa syaratnya sekarang berisi `OR`, dan itu berasal dari pengunjung, bukan dari aplikasi.\n\nIni namanya SQL injection. Dengan cara ini pengunjung bisa membaca data yang bukan miliknya, dan penyerang masih memakainya untuk mencuri seluruh isi database.",
          code: "Aplikasinya membuat query seperti ini\n  \"SELECT title FROM books WHERE title = '\" + typed + \"'\"\n\nSeorang pengunjung mengetik ini\n  x' OR 'a' = 'a\n\nDatabase menerima ini\n  SELECT title FROM books WHERE title = 'x' OR 'a' = 'a'",
        },
        {
          title: "Yang dilihat pengunjung setelah injection",
          question:
            "Di halaman lain, kamu mengetik namamu dan melihat kota yang pernah kamu isi. Aplikasinya menempelkan nama itu ke dalam query. Seseorang tidak mengetik nama, tapi `x' OR 'a' = 'a`, jadi database menerima query di bawah. Apa yang dilihat pengunjung ini?",
          options: [
            "Tidak ada, karena tidak ada pelanggan bernama x",
            "Error, karena ada satu tanda kutip kelebihan",
            "Cuma pelanggan pertama di tabel",
            "Nama dan kota semua pelanggan",
          ],
          why: "`'a' = 'a'` benar untuk setiap baris, dan dengan `OR` satu syarat yang benar sudah cukup. Jadi database memberikan semua baris. Pengunjung itu sengaja tidak menulis kutip terakhirnya, karena aplikasinya sendiri yang menambahkannya. Makanya error pun tidak ada",
        },
        {
          title: "Tulis query dengan placeholder",
          prompt:
            "Tulis query untuk kotak pencarian itu dengan cara yang aman. Hasilnya judul dan harga buku yang judulnya persis sama dengan yang diketik. Di tempat nilai yang diketik, tulis `?`. Itu namanya placeholder: database menerima nilainya terpisah dari query, jadi nilainya tidak pernah dibaca sebagai SQL",
          cases: [
            "seseorang mengetik x' OR 'a' = 'a",
            "seseorang mengetik %",
            "ada judul yang berisi tanda kutip",
          ],
          hints: [
            "Tulis dulu query untuk satu judul yang kamu tahu. Lalu ganti judul itu",
            "Kalau diberi kutip, '?' jadi teks berisi tanda tanya, dan tidak ada buku dengan judul itu",
            "Tulis WHERE title = ? tanpa kutip sama sekali",
          ],
        },
        {
          title: "Membuang teks berbahaya sebelum ditempel",
          question:
            "Seorang rekan kerja tidak mau memakai placeholder. Dia tetap mau menempel, tapi semua tanda kutip dan kata `OR` dibuang dulu dari teks yang diketik. Apa jawabanmu?",
          options: [
            "Itu aman, karena tanpa tanda kutip tidak ada yang bisa mengakhiri teksnya lebih awal",
            "Itu hampir aman, tapi `AND`, `DROP`, dan `--` juga harus dibuang",
            "Nama seperti O'Neill jadi rusak, dan satu trik yang tidak terpikir sudah cukup untuk masuk",
            "Tidak masalah kalau halamannya cuma bisa dipakai orang yang sudah login",
          ],
          why: "Kamu tidak bisa membuat daftar lengkap dari semua yang berbahaya. Di syarat dengan angka, misalnya `customer_id = 1 OR 1 = 1`, penyerang bahkan tidak butuh tanda kutip. Dengan placeholder tidak ada yang perlu dibuang, karena nilainya tidak pernah dibaca sebagai SQL. Di beberapa database tandanya lain, misalnya `$1` di Postgres",
        },
        {
          title: "Mencari dengan dua placeholder",
          prompt:
            "Sebuah form pencarian menanyakan penulis, dan harga tertinggi yang mau dibayar. Tampilkan judul dan harga semua buku yang cocok, yang termurah duluan. Pakai dua placeholder. `?` pertama mendapat nama penulisnya, dan yang kedua mendapat harganya",
          cases: [
            "harga tertingginya 20, dan ada buku murah yang sudah habis",
            "penulisnya x' OR 'a' = 'a",
          ],
          hints: [
            "Ada dua syarat yang dua-duanya harus benar. Masing-masing membandingkan sebuah kolom dengan placeholder",
            "Database mengisi placeholder dari kiri ke kanan. Jadi syarat mana yang duluan?",
            "Tulis WHERE author = ? AND price <= ?, dan ORDER BY setelah itu",
          ],
        },
        {
          title: "Placeholder setelah ORDER BY",
          question:
            "Pengunjung bisa memilih bukunya diurutkan menurut apa, `title` atau `price`. Aplikasinya mengirim pilihan itu sebagai nilai untuk `?` di query ini. Apa yang terjadi?",
          options: [
            "Bukunya tidak terurut, karena nilainya sebuah teks, bukan nama kolom",
            "Bukunya terurut sesuai pilihan pengunjung",
            "Itu injection, karena pengunjung menentukan isi query-nya",
            "Bukunya cuma terurut kalau pengunjung memilih `title`",
          ],
          why: "Placeholder selalu berupa nilai. Jadi ini mengurutkan setiap baris menurut teks yang sama, misalnya `'price'`, dan itu tidak mengubah apa-apa. Placeholder tidak bisa dipakai untuk nama tabel atau kolom. Beri aplikasinya daftar tetap berisi `title` dan `price`, dan cuma masukkan nama dari daftar itu ke dalam query",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Tiket untuk teater kecil",
      summary:
        "Buat database yang tidak pernah menjual kursi yang sama dua kali",
      blocks: [
        {
          title: "Teaternya butuh database untuk tiket",
          body: "Sebuah teater kecil menjual tiketnya di kertas. Bulan lalu, dua keluarga punya tiket untuk kursi yang sama. Sebelum musim baru mulai, teater ini mau menjual tiket lewat website, dan kamu yang membuat database-nya.\n\nSudah ada dua tabel. `shows` berisi pertunjukan dan tanggalnya, dan `visitors` berisi pengunjung dan saldo mereka untuk membayar, di kolom `credit`. Tabel untuk tiketnya belum ada.\n\nKamu membuat tabel itu, menulis query yang menjual tiket, dan mengurus query untuk tiga halaman. Di malam pertama, ratusan orang akan membeli tiket di saat yang sama, dan waktu itu tidak boleh ada kursi yang terjual dua kali.",
        },
        {
          title: "Buat tabel untuk tiketnya",
          prompt:
            "Sebuah tiket berlaku untuk satu pertunjukan, satu kursi, dan satu pengunjung. Tulis kolom `show_id`, `seat` (teks seperti A1), dan `visitor_id`. Semuanya harus punya nilai, dan pertunjukan serta pengunjungnya harus memang ada. Tulis juga aturan bahwa satu kursi cuma bisa dijual satu kali untuk setiap pertunjukan",
          outcomes: [
            "Ana, pertunjukan 1, kursi A1",
            "Budi, pertunjukan 1, kursi A1",
            "Budi, pertunjukan 1, kursi A2",
            "Budi, pertunjukan 2, kursi A1",
            "Ana mengambil kursi kedua, A6",
            "Pertunjukan yang tidak ada",
            "Pengunjung yang tidak ada",
            "Tanpa kursi",
            "Tanpa pengunjung",
            "Tanpa pertunjukan",
          ],
          hints: [
            "Kamu butuh tiga kolom dengan tipe dan aturannya, dan satu baris lagi untuk aturan tentang kursi",
            "Kursi A1 ada di setiap pertunjukan, jadi boleh muncul berkali-kali di tabel. Apa yang cuma boleh ada satu kali?",
            "Tulis NOT NULL untuk ketiga kolom, dan REFERENCES untuk dua di antaranya. Lalu tulis UNIQUE, dengan show_id dan seat di dalam kurung yang sama",
          ],
        },
        {
          title: "Jual sebuah tiket",
          prompt:
            "Citra (pengunjung 3) membeli kursi B2 untuk pertunjukan 1. Harganya 30, dan dia membayar dengan saldonya. Simpan tiketnya dan kurangi saldonya 30. Tidak boleh terjadi bahwa cuma salah satunya yang jadi. Biarkan database yang memilih `id` tiketnya",
          cases: [
            "saldonya lebih banyak, dan orang lain membeli tiket tepat sebelum dia",
          ],
          outcomes: [
            "Pemilik B2 di pertunjukan 1",
            "Tiket yang terjual",
            "Saldo semua orang",
          ],
          hints: [
            "Ada dua tabel yang berubah di sini. Apa yang kamu tulis di sekeliling kedua perubahan itu supaya menyatu?",
            "Kurangi 30 dari saldonya yang sekarang, berapa pun itu",
            "Tulis BEGIN, INSERT tiketnya, UPDATE saldonya jadi credit - 30 untuk pengunjung 3, dan COMMIT",
          ],
        },
        {
          title: "Hitung tiket setiap pertunjukan",
          prompt:
            "Teaternya mau halaman berisi semua pertunjukan. Untuk setiap pertunjukan, tampilkan `id`, `title`, dan jumlah tiket yang terjual. Pertunjukan yang belum punya tiket juga harus ada, dengan angka 0",
          cases: ["ada pertunjukan baru, dan tiket yang terjual bertambah"],
          hints: [
            "Ada dua pertunjukan yang sama-sama berjudul Hamlet, tapi tanggalnya berbeda. Jadi kamu harus mengelompokkan menurut apa?",
            "Join mana yang menyimpan pertunjukan yang belum ada pembelinya?",
            "Pakai LEFT JOIN, dan GROUP BY dengan id dan judulnya. Lalu COUNT sebuah kolom dari tickets, bukan *",
          ],
        },
        {
          title: "Buat halaman Tiket saya lebih cepat",
          prompt:
            'Halaman "Tiket saya" menjalankan query di bawah untuk pengunjung yang sedang login, dan makin lambat setiap minggu. Aturanmu tentang kursi sudah membuat sebuah index, tapi index itu tidak membantu query ini. Buat index yang membantu',
          work: "10.000 tiket dan pengunjung lain",
          hints: [
            "Apa yang dicari query ini? Bukan pertunjukan, dan bukan kursi",
            "Index membantu kalau terurut menurut kolom di WHERE",
            "Tulis CREATE INDEX, sebuah nama, ON tickets, dan visitor_id di dalam kurung",
          ],
        },
        {
          title: "Cari kursi untuk sebuah nama",
          prompt:
            "Di pintu masuk pertunjukan 1, seseorang mengetik sebuah nama dan mau melihat kursi untuk nama itu. Tulis query-nya, dengan `?` untuk namanya. Tampilkan `seat`-nya saja, dan cuma untuk pertunjukan 1",
          cases: [
            "ada pengunjung lain bernama Budi yang punya tiket",
            "Citra juga punya tiket untuk pertunjukan 1",
            "seseorang mengetik x' OR 'a' = 'a",
          ],
          hints: [
            "Namanya ada di satu tabel dan kursinya di tabel lain. Apa yang menghubungkan keduanya?",
            "Kamu butuh dua syarat: satu untuk namanya, yang belum kamu ketahui, dan satu untuk pertunjukannya",
            "Join kedua tabelnya lewat nomor pengunjung. Setelah WHERE, bandingkan namanya dengan ?, AND pertunjukannya dengan 1",
          ],
        },
        {
          title: "Jelaskan kenapa aturan UNIQUE harus tetap ada",
          question:
            'Orang yang membuat website-nya bilang: "`UNIQUE` itu tidak perlu. Kodeku mengecek apakah kursinya masih kosong sebelum menjualnya." Jelaskan apa yang masih bisa salah di malam pertama, dan kenapa database bisa mencegahnya tapi website tidak. Apa yang harus dilakukan website kalau database menolak sebuah tiket?',
          sample:
            "Di kodemu, mengecek dan menjual itu dua langkah. Di malam pertama, dua orang bisa mengecek kursi A1 di saat yang sama, sebelum salah satu tiketnya tersimpan. Dua-duanya melihat kursinya kosong, dan dua-duanya membelinya. Kodemu tidak bisa melihat apa yang dilakukan pengunjung lain, apalagi kalau situsnya jalan di lebih dari satu server. Tapi semua tiket masuk ke database yang sama. Dengan UNIQUE, database menerima yang pertama dan menolak yang kedua, dari mana pun datangnya. Kalau itu terjadi, website harus melakukan rollback, supaya saldonya tidak terambil. Setelah itu beri tahu pengunjungnya bahwa kursi ini baru saja dibeli orang lain, dan biarkan dia memilih kursi lain. Pengecekanmu sendiri tetap dipakai, karena jadi kebanyakan orang tahu kursinya sudah terjual sebelum mencoba membeli. Tapi itu tidak boleh jadi satu-satunya pengecekan.",
        },
      ],
    },
  }
