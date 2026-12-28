import type { LessonTexts } from "@/lessons/all"
import { intermediate } from "./python-intermediate"

export const python: LessonTexts["paths"]["python"] = {
  title: "Belajar Python",
  summary:
    "Tulis program pertamamu, dengan bahasa yang paling banyak dipakai untuk data dan AI",
  levels: {
    basic: {
      goal: "menulis program Python kecil yang bisa mengambil keputusan, menelusuri list, dan mencari nilai lewat namanya",
    },
    intermediate: {
      goal: "membaca file CSV yang berisi kesalahan, dan menghitung seluruh tabel angka dengan NumPy",
      needs: "Python Dasar",
    },
  },
  lessons: {
    values: {
      title: "Angka dan teks",
      summary:
        "Menampilkan angka dan teks di layar, dan menghitung dengan Python",
      blocks: [
        {
          title: "Menampilkan sesuatu dengan print",
          body: 'Program adalah daftar perintah untuk komputer. Python menjalankannya satu per satu, dari atas ke bawah. `print` adalah perintah untuk menampilkan sesuatu di layar, atau istilahnya mencetak. Yang mau kamu tampilkan ditulis di dalam tanda kurung, dan setiap `print` mulai di baris baru.\n\nKamu bisa mencetak angka atau teks. Angka ditulis apa adanya, misalnya `42`. Teks ditulis di antara tanda kutip, misalnya `"hello"`, dan disebut string. Kutip satu juga boleh, asal kedua ujungnya sama.\n\nPython juga bisa menghitung. `*` artinya kali, jadi baris terakhir mencetak 12. Semua yang ditulis setelah `#` adalah komentar, yaitu catatan untuk manusia yang diabaikan Python. Di sini komentarnya memberi tahu apa yang dicetak baris itu.',
        },
        {
          title: "Cetak harga enam kopi",
          prompt:
            "Harga secangkir kopi 5, dan kamu membeli 6 cangkir. Cetak teks `Coffee`, lalu di baris berikutnya cetak harga 6 cangkir itu. Biarkan Python yang menghitung harganya",
          needs:
            "30 memang benar, tapi biarkan Python yang menghitungnya dari harga dan jumlah cangkirnya",
          hints: [
            "Ada dua hal yang kamu cetak. Mana yang teks, dan mana yang angka?",
            "Lihat lagi kode di bacaan tadi. Ada baris yang mencetak teks, dan ada baris yang mencetak hasil hitungan",
            "Kamu butuh dua baris print. Teksnya ditulis di antara tanda kutip. Hitungannya tanpa tanda kutip, karena Python harus menghitungnya",
          ],
        },
        {
          title: "Hasil pembagian selalu punya titik desimal",
          body: "Python punya dua jenis angka. Bilangan bulat seperti 5 disebut integer. Angka dengan titik desimal seperti 2.5 disebut float. Yang dipakai memang titik, bukan koma.\n\nKalau bilangan bulat ditambah, dikurangi, atau dikali, hasilnya bilangan bulat lagi. Pembagian berbeda. Tandanya `/`, dan hasilnya selalu angka dengan titik desimal, walaupun habis dibagi.\n\nDua-duanya ada di kode di bawah. 7 dibagi 2 itu 3.5, jadi titiknya memang perlu. 10 dibagi 2 pas 5, tapi Python tetap mencetak `5.0`. Besarnya sama dengan 5, cuma ditulis sebagai jenis angka yang satunya.",
        },
        {
          title: "Bagi tagihan untuk empat teman",
          prompt:
            "Empat teman membayar tagihan 90 bersama-sama, dan semuanya membayar sama banyak. Cetak berapa yang dibayar satu orang, dan biarkan Python yang menghitung",
          needs:
            "22.5 memang benar, tapi biarkan Python yang membagi tagihannya",
          hints: [
            "Setiap orang membayar bagian yang sama besar dari 90. Hitungan apa yang menghasilkan itu?",
            "Bacaan terakhir menunjukkan tanda untuk membagi angka jadi bagian yang sama besar",
            "Cukup satu baris print. Di dalam kurungnya ada tagihannya, tanda bagi, dan jumlah temannya",
          ],
        },
        {
          title: "8 dibagi 4",
          question: "Apa yang dicetak kode ini?",
          options: ["2", "2.0", "8 / 4"],
          why: "`/` selalu memberi angka dengan titik desimal, walaupun habis dibagi seperti di sini. Jadi hasilnya 2.0, bukan 2. Dan karena tidak ada tanda kutip, Python menghitung dulu, jadi yang tercetak bukan `8 / 4`",
        },
      ],
    },
    variables: {
      title: "Variabel",
      summary: "Memberi nama pada nilai, supaya bisa dipakai lagi dan diubah",
      blocks: [
        {
          title: "Variabel adalah nama untuk sebuah nilai",
          body: "Cara membuat variabel: tulis namanya, tanda `=`, lalu nilainya, misalnya `score = 0`. Setelah itu `score` berarti 0, dan kamu bisa memakai nama itu di mana pun kamu butuh nilainya.\n\nNama yang sama bisa diberi nilai baru. Setelah `score = 10`, nilainya 10, bukan 0 lagi. Di `score = score + 5`, Python menghitung sisi kanan dulu. Itu 10 + 5, jadi `score` sekarang 15. `score += 1` adalah cara singkat menulis `score = score + 1`.\n\nNama variabel biasanya pakai huruf kecil, dengan `_` di antara kata. Huruf besar dan kecil dibedakan, jadi `Price` dan `price` itu dua nama yang berbeda. Dengan koma, `print` menampilkan dua nilai di satu baris, dipisahkan spasi.",
          code: 'user_name = "Ana"\nscore = 0\nscore = 10\nprint(user_name, score) # Ana 10\nscore = score + 5\nprint(score) # 15\nscore += 1 # cara singkatnya\nprint(score) # 16',
        },
        {
          title: "Isi waktu di tiket parkir",
          prompt:
            "Kode di bawah barismu mengurangi `minutes` dengan 15, lalu mencetak sisanya. Tapi `minutes` belum ada. Buat variabel itu, dengan nilai awal 60",
          cases: ["yang dikurangi 20 menit, bukan 15"],
          hints: [
            "Kode di bawahnya memakai nama yang belum punya nilai",
            "Di bacaan tadi, score mendapat nilai awal di barisnya sendiri. Bagian-bagian baris itu urutannya bagaimana?",
            "Tulis namanya, lalu satu tanda sama dengan, lalu angkanya",
          ],
        },
        {
          title: "Tambah sepuluh pengunjung",
          prompt:
            "Ada sepuluh orang lagi yang masuk ke museum. Ubah `visitors` supaya nilainya naik 10. Kodemu juga harus benar kalau nilai awalnya bukan 25",
          cases: ["tadinya ada 40 pengunjung"],
          hints: [
            "Variabelnya sudah ada. Kamu tinggal memberinya nilai baru",
            "Untuk menghitung nilai baru kamu butuh nilai lamanya, jadi visitors boleh ada di kedua sisi tanda sama dengan",
            "Di kiri tanda sama dengan ada visitors, dan di kanannya visitors ditambah 10",
          ],
        },
        {
          title: "Huruf besar di dalam nama",
          question: "Apa yang dicetak kode ini?",
          options: ["5", "8", "Error"],
          why: "`price` dan `Price` itu dua nama yang berbeda, karena Python membedakan huruf besar dan kecil. Baris kedua membuat variabel baru dengan nilai 8, dan `price` tetap 5. Ini bukan error, tapi gampang tertukar, jadi orang biasanya memakai huruf kecil saja",
        },
      ],
    },
    strings: {
      title: "Teks yang berisi nilai",
      summary:
        "Memasukkan variabel ke dalam teks dan menghitung jumlah karakternya",
      blocks: [
        {
          title: "Memasukkan nilai ke teks dengan f-string",
          body: 'Kamu sering butuh teks yang berisi nilai, misalnya sapaan dengan nama orang. Taruh huruf `f` tepat sebelum tanda kutip pertama. Setelah itu kamu bisa menulis variabel di antara `{` dan `}`, dan Python mengisinya dengan nilainya. Di kode di bawah, `{name}` jadi Ana. Teks seperti ini namanya f-string.\n\n`len` menghitung jumlah karakter di sebuah teks dan memberimu angka. Spasi juga dihitung satu karakter, jadi `len("a b")` itu 3. Angka itu bisa kamu pakai untuk menghitung, seperti angka lain.\n\nAda cara lain untuk menggabungkan teks. `"Hi, " + "Ana"` menyambung dua teks jadi `Hi, Ana`. Ini cuma bisa untuk teks dengan teks, jadi `+` tidak bisa menyambung teks dengan angka.',
        },
        {
          title: "Cetak label harga",
          prompt:
            "Cetak kalimat untuk label harga, dengan nama barang dari `item` dan angka dari `price`. Kalau isi kedua variabel itu berubah, kalimatnya harus ikut berubah",
          cases: ["barangnya susu dan harganya 2"],
          hints: [
            "Bandingkan kalimatnya dengan kedua variabel itu. Kata mana yang berasal dari variabel, dan mana yang selalu sama?",
            "Sapaan di bacaan tadi punya satu variabel di dalam teksnya. Kalimat ini butuh dua",
            "Awali dengan f dan tanda kutip. Tulis seluruh kalimatnya, tapi isi dengan item dan price, masing-masing di antara { dan }",
          ],
        },
        {
          title: "Hitung sisa tempat di papan",
          prompt:
            "Sebuah papan muat 20 karakter. Cetak berapa karakter yang masih kosong kalau `message` ditulis di situ. Pesannya bisa teks apa saja, paling panjang 20 karakter",
          cases: ["pesannya `Running late, sorry`", "pesannya kosong"],
          hints: [
            "Cari tahu dulu berapa karakter yang dipakai pesannya",
            "len memberimu angka, dan angka itu bisa dipakai untuk menghitung",
            "Di dalam print, kurangi 20 dengan len(message)",
          ],
        },
        {
          title: "Teks ditambah angka",
          question: "Apa yang terjadi kalau kode ini dijalankan?",
          options: ["Age: 30", "Error", "Age: age"],
          why: '`+` bisa menyambung dua teks, tapi `age` itu angka 30, jadi Python berhenti dengan error. Solusinya f-string: `f"Age: {age}"`. Kamu juga bisa mengubah angkanya jadi teks dulu dengan `str(age)`. Di bahasa lain seperti JavaScript ini memang bisa disambung, jadi banyak yang mengira di Python juga bisa',
        },
      ],
    },
    decisions: {
      title: "Keputusan dengan if",
      summary: "Menjalankan sebagian baris cuma kalau syaratnya benar",
      blocks: [
        {
          title: "if menjalankan baris cuma kalau syaratnya benar",
          body: "Tidak semua baris harus selalu jalan. Setelah `if` kamu menulis syarat. Syarat itu perbandingan yang hasilnya benar atau salah, misalnya `age > 17`. `>` artinya lebih dari, dan `<` artinya kurang dari.\n\nBarisnya diakhiri titik dua, `:`. Baris yang termasuk `if` ditulis di bawahnya dan diawali 4 spasi. Editor menambahkan spasi itu waktu kamu menekan Enter. Baris-baris ini cuma jalan kalau syaratnya benar. Baris di bawah `else` jalan kalau syaratnya salah.\n\nDi kode di bawah, `age` isinya 20. Itu lebih dari 17, jadi Python mencetak Welcome dan mengabaikan baris di bawah `else`. Kalau `age` isinya 15, `print` pertama yang diabaikan, dan yang tercetak Too young.",
        },
        {
          title: "Ingatkan orang untuk bawa payung",
          prompt:
            "`rain` berisi berapa milimeter hujan yang turun hari ini. Cetak `Take an umbrella` kalau lebih dari 5. Kalau 5 atau kurang, jangan cetak apa-apa",
          cases: ["hujannya pas 5 mm", "tidak ada hujan", "hujannya 6 mm"],
          hints: [
            "Teksnya tidak muncul setiap hari. Apa yang menentukan muncul atau tidaknya?",
            "Bandingkan rain dengan sebuah angka. Pas 5 mm itu tidak lebih dari 5, jadi tidak ada yang dicetak",
            "Tulis if, syarat rain > 5, dan titik dua. print-nya di baris berikutnya, masuk 4 spasi. Tidak perlu else",
          ],
        },
        {
          title: "Mengecek syarat lain dengan elif",
          body: "Dengan `elif` kamu menambahkan syarat lain di bawah `if`. Kepanjangannya else if. Python mengecek syaratnya dari atas ke bawah, dan cuma menjalankan baris di bawah syarat pertama yang benar. Sisanya diabaikan.\n\nDi kode di bawah, `temp` isinya 25. `temp > 30` salah, jadi Python lanjut ke `temp > 20`. Itu benar, jadi yang tercetak Nice dan `else` diabaikan. `else` cuma jalan kalau tidak ada syarat yang benar.\n\n`elif` dan `else` ditulis sejajar dengan `if`-nya, jadi hapus spasi yang ditambahkan editor. Ada tanda lain untuk membandingkan: `>=` artinya lebih dari atau sama dengan, `<=` kurang dari atau sama dengan, dan `==` sama dengan.",
        },
        {
          title: "Pilih ukuran paket",
          prompt:
            "`weight` berisi berat paket dalam kilo. Cetak `Small` untuk paket sampai 1 kilo, `Medium` untuk yang lebih berat dari itu sampai 5 kilo, dan `Large` untuk yang lebih berat lagi. Pas 1 kilo masih kecil, dan pas 5 kilo masih sedang",
          cases: [
            "beratnya pas 1 kg",
            "beratnya pas 5 kg",
            "beratnya 2 kg",
            "beratnya 6 kg",
          ],
          hints: [
            "Ada tiga jawaban yang mungkin, jadi satu if dan satu else tidak cukup. Apa yang ditulis di antaranya?",
            "Mulai dari paket yang paling ringan. Kalau syarat itu salah, kamu sudah tahu paketnya lebih berat dari 1 kilo",
            "Pakai if untuk weight <= 1, elif untuk weight <= 5, dan else untuk sisanya. Setiap baris itu diakhiri titik dua, dengan print di bawahnya",
          ],
        },
        {
          title: "Kalau dua syaratnya benar",
          question:
            "95 lebih dari 50, dan juga lebih dari 90. Apa yang dicetak kode ini?",
          options: ["Great", "Good dan Great", "Good"],
          why: "Python mengecek dari atas ke bawah. 95 lebih dari 50, jadi yang tercetak Good dan `elif`-nya diabaikan, padahal syarat itu juga benar. Supaya 95 poin dapat Great, syarat lebih dari 90 harus dicek duluan",
        },
      ],
    },
    indentation: {
      title: "Indentasi: spasi di depan baris",
      summary: "Membedakan baris yang termasuk if dan baris yang selalu jalan",
      blocks: [
        {
          title: "Spasinya menunjukkan baris mana yang termasuk if",
          body: "Python melihat spasi di depan sebuah baris untuk tahu tempatnya. Ini namanya indentasi. Baris yang lebih masuk daripada `if` di atasnya ada di dalam `if` itu, jadi cuma jalan kalau syaratnya benar. Begitu ada baris yang sejajar lagi dengan `if`, baris itu di luar dan tetap jalan.\n\nUntuk masuk satu tingkat, biasanya orang memakai 4 spasi. Banyak bahasa lain memakai `{` dan `}` untuk ini.\n\nDi gambar ini, ularnya adalah Python yang menelusuri kodemu. Ruangannya adalah isi `if`, dan pintunya adalah syaratnya: cuma terbuka kalau syarat itu benar. Lorongnya adalah kode di luar `if`, jadi baris di situ selalu dilewati ularnya.",
        },
        {
          title: "Baris mana yang jalan kalau tiketnya 0",
          question: "Apa yang dicetak kode ini?",
          options: ["Bye", "Enjoy the show, lalu Bye", "Tidak ada"],
          why: "`tickets` isinya 0, dan 0 tidak lebih dari 0, jadi syaratnya salah. Kedua baris yang diawali 4 spasi ada di dalam `if`, jadi dua-duanya diabaikan, bukan cuma yang pertama. Baris terakhir mulai dari tepi kiri, jadi ada di luar `if` dan selalu jalan",
        },
        {
          title: "Sapa tamu yang sudah dan belum pesan meja",
          prompt:
            '`booked` isinya `"yes"` kalau tamunya sudah pesan meja. Cetak `Your table is ready` cuma untuk tamu itu. Setelah itu, cetak `Enjoy your meal` untuk semua tamu, sudah pesan atau belum',
          cases: ["tamunya belum pesan meja"],
          hints: [
            "Dari dua kalimat itu, mana yang bergantung pada pesanan mejanya, dan mana yang tidak?",
            "Satu baris ditulis di dalam if, yang satunya di luar. Setelah Enter, editor tetap memasang 4 spasi, jadi untuk baris di luar if spasinya harus kamu hapus",
            'Bandingkan booked dengan "yes", pakai dua tanda sama dengan. print pertama masuk 4 spasi, dan yang kedua mulai dari tepi kiri. Di HP, pakai tombol panah di bawah kode',
          ],
        },
        {
          title: "Taruh if di dalam if",
          prompt:
            "Kodenya dimulai dengan `if` untuk koper yang beratnya lebih dari `limit`, dan kamu menulis isinya. Cetak `Too heavy` untuk semua koper itu. Kalau beratnya lebih dari 30, cetak juga `Needs two people`. Untuk itu kamu butuh `if` lagi di dalam `if` yang pertama, dan baris isinya diawali 8 spasi",
          cases: [
            "berat kopernya 18",
            "berat kopernya 25",
            "berat kopernya pas 30",
          ],
          hints: [
            "Semua koper di atas batas dapat teks pertama. Cuma sebagian yang juga dapat teks kedua",
            "print pertamamu dan if buatanmu sama-sama isi dari if yang sudah ada, jadi dua-duanya diawali 4 spasi",
            "Cetak Too heavy. Di bawahnya tulis if dengan weight > 30 dan titik dua. print yang satunya ada di baris berikutnya, dengan 8 spasi",
          ],
        },
        {
          title: "Baris dengan indentasi yang salah",
          question:
            "Semua pengunjung harusnya melihat Bye, juga kalau stoknya masih ada. Sekarang, apa yang dicetak kode ini?",
          options: ["Bye", "Tidak ada", "Error"],
          why: '`print("Bye")` diawali 4 spasi, jadi ada di dalam `if`. `stock` isinya 3, syaratnya salah, dan kedua baris itu diabaikan. Tidak ada error, karena untuk Python ini kode yang biasa saja. Perbaikannya: geser `print("Bye")` kembali ke tepi kiri',
        },
      ],
    },
    "both-either-not": {
      title: "Syarat dengan and, or, not",
      summary: "Menggabungkan dua syarat di dalam satu if",
      blocks: [
        {
          title: "Menggabungkan syarat dengan and, or, dan not",
          body: "Hasil sebuah syarat adalah nilai `True` (benar) atau `False` (salah), dan nilai itu bisa disimpan di variabel. Nilai seperti ini disebut boolean. Dua nilai bisa digabung. Dengan `and`, kedua sisinya harus benar. Dengan `or`, satu sisi yang benar sudah cukup. `not` mengubah `True` jadi `False`, dan sebaliknya. `!=` artinya tidak sama dengan.\n\nDi kode di bawah, `adult` isinya `True` dan `paid` isinya `False`. Cuma satu yang benar, jadi `adult and paid` hasilnya `False`, dan `adult or paid` hasilnya `True`. Di `if`, `not paid` hasilnya `True`. Sekarang kedua sisinya benar, jadi yang tercetak Pay first.\n\nKalau kamu tahu JavaScript, ini sama dengan `&&`, `||`, `!`, dan `!==`.",
        },
        {
          title: "Cek siapa yang parkir gratis",
          prompt:
            "Anggota klub parkir gratis kalau lamanya 120 menit atau kurang. Cetak `Free` untuk mereka, dan `Please pay` untuk yang lain. `member` memberi tahu apakah orangnya anggota, dan `minutes` berapa lama orang itu parkir",
          cases: [
            "anggota parkir 121 menit",
            "anggota parkir pas 120 menit",
            "orang yang bukan anggota parkir 30 menit",
          ],
          hints: [
            "Ada berapa hal yang harus benar supaya seseorang parkir gratis?",
            "Dua-duanya harus benar sekaligus. member sudah berisi True atau False, jadi tidak perlu dibandingkan dengan apa-apa",
            "Tulis if dengan member dan minutes <= 120, disambung dengan kata yang butuh kedua sisinya. Teks yang satunya ditulis di bawah else",
          ],
        },
        {
          title: "Cek apakah hari ini ada kelas",
          prompt:
            "Kelas ada di hari yang bukan hari libur, kalau gurunya tidak sakit. Cetak `Lesson today` di hari seperti itu, dan jangan cetak apa-apa di hari lain. `holiday` dan `teacher_ill` memberi tahu apakah itu terjadi hari ini",
          cases: [
            "hari libur dan gurunya sehat",
            "gurunya sakit",
            "hari libur dan gurunya sakit",
          ],
          hints: [
            "Ucapkan dulu aturannya dengan kata-katamu sendiri. Dua hal apa yang tidak boleh terjadi hari ini?",
            "Ada satu kata yang mengubah True jadi False dan False jadi True. Ada satu kata lagi yang menggabungkan dua syarat yang harus sama-sama benar",
            "Tulis if. Di satu sisi not holiday, di sisi lainnya not teacher_ill, dengan and di antaranya",
          ],
        },
        {
          title: "Toko yang tutup di akhir pekan",
          question:
            "Toko ini harusnya cuma tutup hari Sabtu dan Minggu, dan hari ini Senin. Apa yang dicetak kodenya?",
          options: ["Open", "Closed", "Error"],
          why: 'Python membacanya sebagai dua syarat: `day == "Saturday"`, atau `"Sunday"` saja. Yang pertama salah. Tapi yang kedua cuma teks, dan Python menganggap semua teks yang tidak kosong itu benar. Jadi yang tercetak Closed, hari apa pun itu. Tulis kedua perbandingannya lengkap: `day == "Saturday" or day == "Sunday"`',
        },
      ],
    },
    lists: {
      title: "List",
      summary: "Menyimpan banyak nilai berurutan di satu variabel",
      blocks: [
        {
          title: "List menyimpan nilai di slot bernomor",
          body: 'List menyimpan beberapa nilai di satu variabel. Nilainya ditulis di dalam kurung siku, dipisahkan koma. Setiap nilai punya tempatnya sendiri, yang disebut slot, dan slot itu bernomor. Nomornya mulai dari 0. Jadi di kode di bawah, `fruits[0]` itu apple dan `fruits[1]` itu banana. Nomor slot ini disebut index.\n\n`fruits[-1]` selalu nilai yang terakhir, sepanjang apa pun list-nya. `fruits.append("mango")` menambahkan nilai di ujung. Yang berubah list-nya sendiri, jadi sekarang mango yang terakhir. `len` juga bisa dipakai untuk list, dan memberimu jumlah nilainya.\n\nKalau seluruh list dicetak, Python biasanya menampilkan teksnya dengan kutip satu, walaupun kamu menulisnya dengan kutip dua.',
        },
        {
          title: "Baca satu nilai dari list hari",
          question: "Apa yang dicetak kode ini?",
          options: ["Tue", "Thu", "Wed"],
          why: "Nomor slot mulai dari 0: Mon di slot 0, Tue di slot 1, dan Wed di slot 2. Jadi slot 2 berisi nilai ketiga. Kalau kamu menghitung dari 1, hasilnya jadi Tue",
        },
        {
          title: "Tambah lagu di akhir playlist",
          prompt:
            "Ana mau mendengar lagu `Halo` setelah semua lagu di `playlist`. Tambahkan lagu itu ke list-nya. Kodemu juga harus benar kalau playlist-nya masih kosong",
          cases: ["playlist-nya masih kosong"],
          hints: [
            "Kamu bisa menambahkan nilai ke list yang sudah ada",
            "Di bacaan tadi, mango ditambahkan di ujung list buah. Di sini kamu melakukan hal yang sama dengan sebuah lagu",
            "Tulis playlist, titik, append, lalu judul lagunya sebagai teks di dalam kurung. Yang berubah list-nya sendiri, jadi tidak ada tanda sama dengan di baris ini",
          ],
        },
        {
          title: "Cetak rute sebuah bus",
          prompt:
            "`stops` berisi halte-halte sebuah bus, sesuai urutan. Cetak halte pertama, kata `to`, dan halte terakhir, seperti tulisan di depan bus. Kodemu harus benar untuk rute dengan jumlah halte berapa pun",
          cases: ["ada 5 halte", "ada 2 halte"],
          hints: [
            "Kalimatnya butuh dua nilai dari list, dengan satu kata di antaranya",
            "Nomor slot pertama selalu sama. Dan ada satu nomor yang selalu memberimu nilai terakhir, sepanjang apa pun list-nya",
            "Pakai f-string. Taruh stops[0] di antara { dan } yang pertama, dan stops[-1] di antara yang kedua",
          ],
        },
      ],
    },
    loops: {
      title: "Loop",
      summary: "Menjalankan baris yang sama untuk setiap nilai di list",
      blocks: [
        {
          title: "Loop for menelusuri list satu per satu",
          body: 'Loop menjalankan baris yang sama untuk setiap nilai di list. Loop pertama di bawah mengambil apple, memberinya nama `fruit`, lalu menjalankan baris yang diawali 4 spasi. Setelah itu hal yang sama terjadi dengan banana. Satu kali jalan disebut satu putaran, jadi 2 buah berarti 2 putaran. Nama setelah `for` boleh kamu pilih sendiri.\n\n`print("That\'s all")` mulai dari tepi kiri, jadi tidak termasuk loop. Baris itu jalan sekali, setelah loop selesai.\n\nDi loop kedua ada `if`. Di putaran pertama `n` isinya 3, tidak lebih dari 5, jadi tidak ada yang dicetak. Di putaran kedua isinya 8, jadi dicetak. `print`-nya diawali 8 spasi, karena ada di dalam `if`, dan `if` itu ada di dalam loop.',
        },
        {
          title: "Panggil semua pasien",
          prompt:
            "`patients` berisi nama orang di ruang tunggu. Cetak satu baris untuk setiap orang, seperti `Ana, come in`. Kodemu harus benar untuk berapa pun jumlah pasiennya",
          cases: ["yang menunggu Citra, Dodi, dan Eka"],
          hints: [
            "Baris yang sama harus jalan satu kali untuk setiap pasien",
            "Loop for mengambil nama di list satu per satu, dan kamu yang memilih sebutan untuk nama yang sedang diambil",
            "Buat loop untuk patients dan akhiri baris itu dengan titik dua. Di baris berikutnya, masuk 4 spasi, cetak f-string yang berisi nama pasiennya",
          ],
        },
        {
          title: "Jumlahkan langkah setiap hari",
          prompt:
            "`steps` berisi berapa langkah seseorang berjalan setiap hari. Jumlahkan semuanya di `total`, supaya baris terakhir mencetak angka yang benar. Kalau list-nya kosong, `total` tetap 0",
          cases: ["ada dua hari, 800 dan 200", "list-nya kosong"],
          hints: [
            "total mulai dari 0 dan harus bertambah setiap hari",
            "Telusuri harinya dengan loop, dan ubah total di dalam loop itu",
            "Di dalam loop, beri total nilai baru: total yang lama ditambah langkah hari itu",
          ],
        },
        {
          title: "Baris mana yang ada di dalam loop",
          question:
            "Sebuah program menelusuri barang di keranjang belanja dan mencetak struknya. Di bagian kode mana setiap tugas ini ditulis?",
          groups: ["Sebelum loop", "Di dalam loop", "Setelah loop"],
          items: [
            {
              text: "Mengisi total dengan 0",
              why: "Ini terjadi sekali, karena total butuh nilai awal. Kalau diulang untuk setiap barang, totalnya kembali ke 0 terus",
            },
            {
              text: "Menambahkan harga sebuah barang ke total",
              why: "Setiap barang punya harganya sendiri, jadi ini harus terjadi lagi untuk setiap barang",
            },
            {
              text: "Mencetak jumlah yang harus dibayar pembeli",
              why: "Pembeli membayar satu jumlah, dan jumlah itu baru benar kalau semua harga sudah ditambahkan",
            },
            {
              text: "Mencetak nama sebuah barang dengan harganya",
              why: "Setiap barang punya barisnya sendiri di struk, jadi ini harus terjadi untuk setiap barang",
            },
            {
              text: "Memotong 10 kalau belanjaannya lebih dari 100",
              why: "Ini soal seluruh belanjaan, jadi totalnya harus sudah lengkap. Dan potongannya cuma boleh sekali",
            },
            {
              text: "Mengabaikan barang yang harganya nol",
              why: "Ini keputusan soal satu barang, jadi harus dibuat lagi untuk setiap barang",
            },
          ],
          hint: "Ini terjadi sekali, atau untuk setiap barang? Kalau sekali, apakah totalnya harus sudah lengkap?",
        },
        {
          title: "Hitung hari dengan lebih dari 5000 langkah",
          prompt:
            "Hitung di `busy` ada berapa hari di `steps` yang langkahnya lebih dari 5000, supaya baris terakhir mencetak angka yang benar. Hari dengan pas 5000 langkah tidak dihitung",
          cases: [
            "semua hari lebih dari 5000 langkah",
            "tidak ada hari yang lebih dari 5000 langkah",
          ],
          hints: [
            "Yang dihitung di sini harinya, jadi langkahnya tidak dijumlahkan. Kapan hitungannya bertambah 1?",
            "Tidak semua hari dihitung, jadi kamu butuh if di dalam loop, seperti loop kedua di bacaan tadi. Baris di dalam if itu diawali 8 spasi",
            "Buat loop untuk steps. Kalau langkah hari itu lebih dari 5000, tambah busy dengan 1",
          ],
        },
        {
          title: "Total yang dicetak tiap putaran",
          prompt:
            "Di sini `print` ada di dalam loop. Jalankan kodenya baris demi baris dan isi nilainya",
          asks: [
            "Sisi kanan dihitung dulu: `total` yang lama, yaitu 0, ditambah `n`",
            "Baris ini diawali 4 spasi seperti baris di atasnya, jadi ada di dalam loop dan jalan di setiap putaran. Yang dicetak adalah nilai `total` saat itu",
            "Nilai `total` tetap tersimpan antarputaran. Baris ini menambahkan `n` dari putaran ketiga",
            "Loop-nya sudah selesai, tapi `n` masih ada. Isinya nilai dari putaran terakhir",
          ],
        },
      ],
    },
    range: {
      title: "Mengulang dengan range",
      summary: "Mengulang sesuatu beberapa kali, tanpa list",
      blocks: [
        {
          title: "range memberi angka untuk loop",
          body: "Kadang kamu mau mengulang sesuatu beberapa kali, tapi tidak ada list yang ditelusuri. `range(3)` memberi loop tiga angka, satu per putaran: 0, 1, dan 2. Jadi loop pertama di bawah punya 3 putaran, dan isi `n` berbeda di setiap putaran.\n\nKalau diberi satu angka, `range` mulai dari 0. Kalau diberi dua angka, mulainya dari angka pertama, jadi `range(1, 4)` memberi 1, 2, dan 3.\n\nAngka terakhirnya tidak pernah ikut. `range(3)` berhenti sebelum 3, dan `range(1, 4)` berhenti sebelum 4. Ini gampang terlupa, jadi cek angka mana yang benar-benar terakhir.",
          code: "for n in range(3):\n    print(n) # 0, lalu 1, lalu 2\n\nfor n in range(1, 4):\n    print(n) # 1, lalu 2, lalu 3",
        },
        {
          title: "Angka pertama dan terakhir dari range",
          question: "Angka mana saja yang dicetak kode ini?",
          options: ["1 sampai 4", "0 sampai 4", "0 sampai 3"],
          why: "Kalau diberi satu angka, `range` mulai dari 0, dan angka 4-nya sendiri tidak ikut. Jadi hasilnya 0, 1, 2, dan 3. Jumlahnya tetap 4 angka, jadi loop-nya 4 putaran",
        },
        {
          title: "Cetak nomor untuk setiap baris kursi",
          prompt:
            "Sebuah teater punya `rows` baris kursi. Cetak papan untuk setiap baris kursi, masing-masing di baris sendiri, dari `Row 1` sampai yang terakhir. Kodemu harus benar untuk berapa pun jumlah barisnya",
          cases: ["ada 5 baris kursi", "cuma ada 1 baris kursi"],
          hints: [
            "Nomor barisnya mulai dari 1. Kalau diberi satu angka, range mulai dari mana?",
            "Beri range dua angka. range berhenti sebelum angka kedua, jadi angka itu harus berapa supaya baris terakhir ikut?",
            "Buat loop dari 1 sampai rows + 1, lalu cetak Row dan nomornya di f-string",
          ],
        },
        {
          title: "Cetak tabunganmu setiap bulan",
          prompt:
            "Kamu menabung 50 setiap bulan, selama `months` bulan. `saved` adalah uang yang sudah kamu punya di awal. Untuk setiap bulan, tambahkan 50 dan cetak jumlah uangmu saat itu, masing-masing di barisnya sendiri",
          cases: [
            "kamu menabung selama 5 bulan",
            "kamu mulai dengan 20 dan menabung selama 2 bulan",
          ],
          hints: [
            "Setiap bulan terjadi dua hal yang sama. Dua hal apa itu?",
            "Di sini range cuma menentukan jumlah putarannya. Angkanya tidak kamu pakai, jadi tidak masalah kalau mulainya dari 0",
            "Buat loop untuk range(months). Di dalam loop, tambah saved dengan 50, lalu cetak di baris bawahnya",
          ],
        },
      ],
    },
    functions: {
      title: "Function",
      summary:
        "Memberi nama pada potongan kode, lalu menjalankannya kapan pun kamu butuh",
      blocks: [
        {
          title: "Function adalah kode yang bisa dijalankan lewat namanya",
          body: '`def` membuat sebuah function. Setelahnya ada nama, dan di dalam kurung ada parameter, yaitu nama untuk nilai yang dibutuhkan function itu. Baris isinya diawali 4 spasi. Baris-baris itu belum jalan, dan baru jalan waktu function-nya dipanggil. Memanggil artinya menulis namanya, dengan nilai di dalam kurung.\n\n`add(2, 3)` adalah satu panggilan. Di sini `a` isinya 2 dan `b` isinya 3. `return` mengembalikan hasilnya ke tempat function itu dipanggil, lalu mengakhiri function. Jadi di situ `add(2, 3)` berarti 5. Hasilnya bisa dicetak, atau disimpan di variabel seperti `total`.\n\nFunction tanpa `return` mengembalikan `None`, nilai Python untuk "tidak ada".',
        },
        {
          title: "Kembalikan lama perjalanan dalam menit",
          prompt:
            "`to_minutes` menerima lama perjalanan dalam jam dan menit, lalu mengembalikan seluruh perjalanan itu dalam menit. Tulis isi function-nya. Perjalanan 2 jam 15 menit hasilnya 135",
          cases: ["perjalanannya 0 jam 40 menit"],
          hints: [
            "Baris terakhir sudah mencetak. Function-mu tinggal mengembalikan angkanya",
            "Satu jam itu 60 menit. Jam dan menit perjalanannya ada di dua parameter di baris pertama",
            "Tulis return, lalu hours dikali 60 ditambah minutes. Barisnya diawali 4 spasi",
          ],
        },
        {
          title: "Kembalikan harga tiket",
          prompt:
            "`ticket` menerima umur seseorang dan mengembalikan harga tiketnya. Anak di bawah 12 tahun membayar 20, begitu juga orang berumur 65 atau lebih. Yang lain membayar 50. Tulis isi function-nya",
          cases: [
            "umurnya pas 12",
            "umurnya 64",
            "satu orang berumur 11 dan yang lain 80",
          ],
          hints: [
            "Ada dua kelompok yang membayar harga murah. Seseorang cukup termasuk salah satunya, jadi kata apa yang menggabungkan kedua syaratnya?",
            "Function boleh punya lebih dari satu return. Function berhenti di return pertama yang ditemui, jadi return di bawah if cuma jalan untuk umur yang lain",
            "Di dalam if age < 12 or age >= 65, return 20. Di bawahnya, sejajar dengan if, return 50",
          ],
        },
        {
          title: "Tulis function yang lengkap",
          prompt:
            "Baris terakhir memanggil `greet`, tapi function itu belum ada. Tulis seluruhnya. Function ini menerima nama, lalu mengembalikan sapaan yang berisi nama itu, seperti di bawah. Kodemu harus benar untuk nama apa pun",
          cases: ["dipanggil dengan Citra"],
          hints: [
            "Mulai dari baris yang membuat function. Isinya nama function dan parameternya",
            "Panggilannya memberi satu nilai, yaitu sebuah nama. Jadi kamu butuh satu parameter, dan parameter itu dipakai di teks yang kamu kembalikan",
            "Tulis def greet(name) dan titik dua. Di baris berikutnya, masuk 4 spasi, return f-string yang berisi sapaannya dan name",
          ],
        },
        {
          title: "Function yang cuma mencetak",
          question: "Apa yang dicetak kode ini, baris demi baris?",
          options: ["5, lalu 5", "5, lalu None", "Cuma 5"],
          why: "Waktu `add(2, 3)` dipanggil, `print` di dalamnya jalan, jadi 5 muncul dulu. Tapi function ini tidak punya `return`, jadi yang dikembalikan `None`, dan itu isi `result`. Baris terakhir mencetaknya. Mencetak cuma menampilkan nilai di layar, sedangkan `return` memberikannya ke kode yang memanggil",
        },
      ],
    },
    dictionaries: {
      title: "Dictionary",
      summary: "Menyimpan nilai dengan nama, lalu mencarinya lewat nama itu",
      blocks: [
        {
          title: "Dictionary mencari nilai lewat key",
          body: 'Di list, nilai dicari lewat nomornya, jadi kamu harus ingat kalau slot 1 itu umur. Di dictionary, setiap nilai punya nama, yang disebut key. Dictionary ditulis di antara `{` dan `}`, dengan titik dua di antara key dan nilainya.\n\n`user["name"]` membaca nilai dengan key `name`, yaitu Ana. Kalau diikuti `=`, kamu mengisi nilainya. `user["age"] = 31` mengganti umurnya, karena key itu sudah ada. `user["city"] = "Solo"` menambahkan key baru beserta nilainya.\n\nDictionary cocok kalau kamu punya beberapa fakta soal satu hal, atau kalau kamu mau mencari sesuatu lewat nama. Contohnya kontak di HP: kamu mencari sebuah nama dan mendapat nomornya.',
        },
        {
          title: "Tambahkan nomor rak ke buku",
          prompt:
            "Sebuah perpustakaan menyimpan data setiap buku di dictionary. Tambahkan satu data ke `book`: key-nya `shelf` dan nilainya angka 12",
          cases: ["bukunya lain"],
          hints: [
            "Dictionary-nya sudah ada, dan cuma bertambah satu key",
            "Di bacaan tadi, Ana mendapat kota yang sebelumnya tidak ada di dictionary. Baris itu ditulis bagaimana?",
            "Tulis book, key shelf di dalam kurung siku, tanda sama dengan, lalu angkanya. Key-nya teks, jadi harus pakai tanda kutip",
          ],
        },
        {
          title: "Cetak laporan cuaca",
          prompt:
            "`report` berisi nama kota dan suhunya. Cetak keduanya dalam kalimat seperti di bawah. Kodemu harus benar untuk kota dan suhu apa pun",
          cases: ["di Medan suhunya 33 derajat"],
          hints: [
            "Bandingkan kalimatnya dengan isi dictionary-nya. Dua kata mana yang berasal dari sana?",
            "Nilai dibaca lewat key-nya di dalam kurung siku. Simpan dulu kedua nilainya di variabel, supaya kalimatnya lebih gampang ditulis",
            "Buat variabel city dan temp dari report, lalu pakai dua-duanya di f-string",
          ],
        },
        {
          title: "Pilih list atau dictionary",
          question:
            "Kamu mau menyimpan semua ini di sebuah program. Masing-masing paling cocok pakai yang mana?",
          groups: ["List", "Dictionary"],
          items: [
            {
              text: "Harga setiap barang di toko, supaya bisa dicari di kasir",
              why: "Kasir tahu nama barangnya dan butuh harganya, jadi harganya dicari lewat nama",
            },
            {
              text: "Orang yang menunggu di dokter gigi, sesuai urutan datangnya",
              why: "Yang penting di sini cuma urutannya, dan orang baru masuk di ujung",
            },
            {
              text: "Nama, tanggal lahir, dan nomor telepon satu orang",
              why: "Ini tiga fakta berbeda soal satu orang. Kalau tiap fakta tidak punya nama, kamu harus ingat slot mana isinya apa",
            },
            {
              text: "Suhu jam 12 siang selama tiga puluh hari berturut-turut",
              why: "Ini tiga puluh nilai yang sejenis dan berurutan. Nomor slotnya sudah memberi tahu itu hari keberapa",
            },
            {
              text: "Jumlah poin setiap pemain di sebuah permainan",
              why: "Kalau Ana dapat poin, kamu butuh poin milik Ana, jadi poinnya dicari lewat nama pemain",
            },
          ],
          hint: "Bayangkan nanti kamu butuh salah satu nilainya. Kamu mencarinya lewat urutannya, atau lewat sebuah nama?",
        },
        {
          title: "Membaca key yang tidak ada",
          question:
            "Dictionary ini tidak punya key `email`. Apa yang terjadi kalau kodenya dijalankan?",
          options: ["Mencetak None", "Tidak mencetak apa-apa", "Error"],
          why: "Python tidak menemukan key itu, jadi programnya berhenti dengan error bernama `KeyError`. Ini berguna, karena salah ketik di key langsung ketahuan. Ada bahasa yang tidak berhenti di sini. JavaScript memberimu nilai `undefined` lalu lanjut, jadi di sana kesalahannya baru ketahuan belakangan",
        },
        {
          title: "Cari tanaman yang perlu disiram",
          prompt:
            "Di `plants`, setiap tanaman adalah satu dictionary, dan `days` berisi berapa hari yang lalu tanaman itu disiram. Cetak nama setiap tanaman yang disiram lebih dari 3 hari yang lalu, masing-masing di barisnya sendiri",
          cases: [
            "cuma bunga lili yang perlu disiram",
            "semua tanaman baru disiram hari ini",
          ],
          hints: [
            "plants itu list, dan setiap nilainya sebuah dictionary. Bagaimana caranya menelusuri list satu per satu?",
            "Di setiap putaran kamu mendapat satu tanaman, lengkap dengan semua key-nya. Satu key dipakai untuk syarat, dan satu lagi untuk dicetak",
            "Buat loop untuk plants. Kalau days tanaman itu lebih dari 3, cetak name-nya",
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Daftar harga untuk laundry Rina",
      summary:
        "Menghitung harga setiap pesanan, mencari yang belum bayar, dan mencetak ringkasan hari itu",
      blocks: [
        {
          title: "Yang harus dilakukan program Rina",
          body: "Rina punya usaha laundry. Setiap pesanan dia catat di buku: nama pelanggannya, beratnya dalam kilo, dan apakah itu pesanan ekspres. Setiap malam semua harganya dia hitung sendiri. Itu makan waktu berjam-jam, dan kadang ada yang salah.\n\nKamu menulis program Python kecil yang mengerjakan itu untuk Rina. Pertama, kamu menulis function yang memberi harga satu pesanan. Lalu kamu mencari pelanggan yang cuciannya sudah siap tapi belum dibayar, supaya Rina bisa menghubungi mereka. Setelah itu kamu mencetak ringkasan hari itu, lengkap dengan totalnya. Terakhir, kamu menjelaskan kesalahan di kode buatan orang lain.",
        },
        {
          title: "Hitung harga satu pesanan",
          prompt:
            "Harga cuci 3 per kilo. Pesanan di bawah 2 kilo harganya sama dengan pesanan 2 kilo, dan pesanan ekspres ditambah 5. Tulis isi `price`, yang mengembalikan harga pesanannya. `kilos` adalah beratnya, dan `express` isinya `True` atau `False`",
          cases: [
            "beratnya 2 kilo tanpa ekspres",
            "beratnya 1 kilo tanpa ekspres",
            "beratnya 1.5 kilo tanpa ekspres",
            "beratnya 6 kilo dengan ekspres",
          ],
          hints: [
            "Ada dua keputusan di sini, satu soal berat dan satu soal ekspres. Di akhir, kamu mengembalikan satu angka",
            "Pastikan dulu kilos paling sedikit 2. Lalu hitung harganya, dan tambahkan biaya ekstra kalau pesanannya ekspres",
            "Sebuah if bisa mengisi kilos dengan 2. Simpan kilos dikali 3 di variabel, lalu tambah 5 di dalam if kedua. Setelah itu, return variabelnya",
          ],
        },
        {
          title: "Cari siapa yang bisa datang membayar",
          prompt:
            "Rina mau menghubungi pelanggan yang cuciannya sudah siap tapi belum dibayar. Tambahkan nama mereka ke `waiting`, sesuai urutan di `orders`",
          cases: [
            "belum ada yang siap",
            "cuma cucian Gita yang siap, dan belum dibayar",
          ],
          hints: [
            "Kamu harus melihat setiap pesanan. Dua fakta menentukan apakah namanya masuk ke list",
            "ready harus True, dan paid harus False. Kata apa yang mengubah False jadi True?",
            'Buat loop untuk orders. Kalau order["ready"] benar dan order["paid"] tidak, tambahkan nama pesanan itu ke waiting dengan append',
          ],
        },
        {
          title: "Cetak ringkasan hari itu",
          prompt:
            "Cetak satu baris untuk setiap pesanan: nomornya mulai dari 1, namanya, dan harganya. Setelah semua pesanan, cetak total semua harganya. `price` adalah function dari soal sebelumnya, dan bisa kamu pakai di sini",
          cases: ["ada tiga pesanan", "tidak ada pesanan"],
          hints: [
            "Ada baris yang dicetak untuk setiap pesanan, dan ada yang cuma dicetak sekali. Mana yang ditulis di dalam loop?",
            "Ada dua angka yang bertambah selama kamu menelusuri pesanannya: satu menghitung jumlahnya, satu menjumlahkan harganya. Panggil price dengan kilos dan express dari setiap pesanan",
            "Mulai kedua angka itu dari 0. Di setiap putaran, tambah hitungannya dengan 1, simpan hasil price di variabel, tambahkan ke total, lalu cetak barisnya. Cetak totalnya setelah loop",
          ],
        },
        {
          title: "Jelaskan kenapa totalnya salah",
          question:
            "Keponakan Rina menulis function ini untuk menghitung total sehari. Tapi setiap malam yang dikembalikan cuma harga pesanan pertama. Jelaskan kenapa itu terjadi, dan apa yang harus diubah.",
          sample:
            "Spasi di depan `return` sama dengan spasi di depan baris yang menjumlahkan harganya, jadi Python menganggapnya bagian dari loop. Di putaran pertama, loop-nya menambahkan harga satu pesanan. Setelah itu Python sampai di `return`, dan itu mengakhiri seluruh function, jadi pesanan kedua tidak pernah dihitung. Makanya yang keluar cuma harga pertama. Geser `return` ke kiri sampai sejajar dengan `for`. Dengan begitu `return` ada di luar loop, dan cuma jalan sekali, setelah semua pesanan masuk ke total.",
        },
      ],
    },
    ...intermediate,
  },
}
