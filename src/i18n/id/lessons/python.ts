import type { LessonTexts } from "@/lessons/all"

export const python: LessonTexts["paths"]["python"] = {
  title: "Belajar Python",
  summary: "Bahasa untuk data dan AI, dari baris paling pertama",
  levels: {
    basic: {
      goal: "menulis program Python kecil yang bisa memilih, mengulang, dan mencari data",
    },
  },
  lessons: {
    values: {
      title: "Nilai",
      summary: "Angka, teks, dan cara mencetaknya",
      blocks: [
        {
          title: "Angka dan teks",
          body: "Python bekerja dengan nilai, seperti kalkulator bekerja dengan angka. `print` menampilkan sebuah nilai, masing-masing di barisnya sendiri. Teks ditulis di dalam tanda kutip dan disebut string. Kutip dua dan kutip satu sama-sama boleh, asal kedua ujungnya sama. Tulisan setelah `#` itu catatan untuk manusia, dan Python melewatinya.",
        },
        {
          title: "Kopi untuk sekantor",
          prompt:
            "Harga secangkir kopi 4 dan kamu beli 3. Cetak teks `Coffee`, lalu total harganya di baris berikutnya. Biarkan kode yang menghitung",
          needs:
            "12 memang benar, tapi biarkan kode yang menghitung dari harga dan jumlah cangkirnya",
          hints: [
            "Teks dan angka ditulis dengan cara berbeda. Dari dua baris ini, cuma satu yang teks",
            "Lihat lagi langkah bacaan tadi. Satu baris mencetak teks, baris lain mencetak hasil hitungan",
            "Kamu butuh dua baris print. Teksnya pakai kutip, hitungannya tidak",
          ],
        },
        {
          title: "Pakai titik atau tidak",
          body: "Python punya dua jenis angka: bilangan bulat seperti 5, dan angka dengan titik desimal seperti 2.5. Bilangan bulat yang ditambah atau dikali hasilnya bulat lagi. Membagi dengan `/` selalu memberi angka dengan titik, juga kalau hasilnya pas. Jadi 5.0 itu sama besarnya dengan 5, cuma tampilannya beda.",
        },
        {
          title: "Patungan",
          prompt:
            "Empat teman patungan membayar tagihan 90. Cetak berapa yang dibayar tiap orang, dan biarkan kode yang menghitung",
          needs: "22.5 memang benar, tapi biarkan kode yang membagi tagihannya",
          hints: [
            "Tiap orang membayar bagian yang sama dari 90 itu",
            "Tanda apa di langkah bacaan yang membagi angka jadi beberapa bagian sama besar?",
            "Cukup satu baris print, isinya tagihan, tandanya, dan jumlah temannya",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang dicetak kode ini?",
          options: ["2", "2.0", "8 / 4"],
          why: "Hasilnya pas, tapi membagi dengan / selalu memberi angka dengan titik",
        },
      ],
    },
    variables: {
      title: "Variabel",
      summary: "Beri nama untuk sebuah nilai",
      blocks: [
        {
          title: "Kotak berlabel",
          body: "Variabel itu kotak yang ditempeli label. Bikinnya cukup dengan nama, tanda sama dengan, dan nilai. Nanti isinya boleh kamu ganti. Namanya pakai huruf kecil, dengan `_` di antara kata. Sudah bisa JavaScript? Di sini tidak ada `const` atau `let`.",
        },
        {
          title: "Jam parkir",
          prompt:
            "Baris berikutnya mengurangi waktu parkir 15 menit. Sebelum itu, beri `minutes` nilai awal 60",
          cases: ["waktunya berkurang 20 menit"],
          hints: [
            "Baris berikutnya membaca kotak yang belum ada",
            "Di langkah bacaan, kotak diawali namanya. Setelah nama, apa?",
            "Tulis namanya, satu tanda sama dengan, lalu angkanya",
          ],
        },
        {
          title: "Pengunjung bertambah",
          prompt:
            "Sepuluh orang lagi masuk ke museum. Tambahkan ke `visitors`, berapa pun isinya sekarang",
          cases: ["tadinya ada 40 pengunjung"],
          hints: [
            "Kotaknya sudah ada. Kamu cuma mengubah isinya",
            "Nilai barunya bergantung pada nilai lama, jadi visitors boleh ada di kedua sisi tanda sama dengan",
            "Masukkan visitors ditambah 10 kembali ke visitors",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang dicetak kode ini?",
          options: ["5", "8", "Error"],
          why: "Huruf besar membuatnya jadi nama lain, jadi ini dua kotak. Yang satu berisi 5, yang satu lagi 8",
        },
      ],
    },
    strings: {
      title: "String",
      summary: "Susun teks dari beberapa nilai",
      blocks: [
        {
          title: "Isi titik-titiknya",
          body: "Taruh `f` tepat di depan tanda kutip, dan teksnya boleh punya bagian kosong, seperti formulir. Apa pun yang ada di antara `{` dan `}` dihitung dulu, lalu diisikan. Namanya f-string. `len` menghitung jumlah karakter sebuah teks, dan spasi ikut dihitung.",
        },
        {
          title: "Label harga",
          prompt:
            "Cetak kalimat di label dari kedua variabel itu. Kalimatnya harus tetap benar kalau barang atau harganya berubah",
          cases: ["barangnya susu seharga 2"],
          hints: [
            "Yang berubah cuma barang dan angkanya. Kata-kata di sekitarnya tetap",
            "Langkah bacaan memasukkan nilai ke teks lewat bagian kosong. Kalimat ini butuh dua",
            "Awali teksnya dengan f dan kutip, lalu apit tiap nama variabel dengan { }",
          ],
        },
        {
          title: "Masih muat berapa",
          prompt:
            "Sebuah papan muat 20 karakter. Cetak berapa yang masih kosong setelah `message`",
          cases: ["pesannya Running late, sorry", "pesannya masih kosong"],
          hints: [
            "Cari tahu dulu berapa tempat yang dipakai pesannya",
            "len memberimu angka, dan angka itu bisa dipakai menghitung",
            "Kurangi 20 dengan len(message), di dalam print",
          ],
        },
        {
          title: "Teks dan angka",
          question: "Apa yang dicetak kode ini?",
          options: ["Age: 30", "Error", "Age: age"],
          why: "+ cuma menggabungkan teks dengan teks, sedangkan 30 itu angka. Pakai f-string, atau str(age) supaya jadi teks. JavaScript mau menggabungkannya, Python tidak",
        },
      ],
    },
    decisions: {
      title: "Keputusan",
      summary: "Jalankan sebuah baris cuma saat syaratnya terpenuhi",
      blocks: [
        {
          title: "Kalau ini, lakukan itu",
          body: "`if` itu seperti pertigaan: kalau syaratnya benar, kode lewat jalan yang satu, kalau tidak, `else` lewat jalan yang lain. Barisnya diakhiri `:`, dan isinya ditulis di baris berikutnya setelah 4 spasi. `==` mengecek apakah dua nilai sama, karena satu `=` sudah berarti isi kotaknya.",
        },
        {
          title: "Cuma saat hujan",
          prompt:
            "Cetak `Take an umbrella` kalau hujannya lebih dari 5 mm. Kalau tidak, jangan cetak apa-apa",
          cases: ["hujannya pas 5 mm", "tidak ada hujan"],
          hints: [
            "Baris ini tidak selalu jalan. Apa yang menentukannya?",
            "Bandingkan rain dengan sebuah angka. Pas 5 itu belum lebih dari 5",
            "Tulis if dengan rain > 5 dan titik dua, lalu print di baris bawahnya. Tidak perlu else",
          ],
        },
        {
          title: "Lebih dari dua jalan",
          body: "`elif` itu singkatan dari else if: syarat berikutnya, untuk saat syarat di atasnya tidak terpenuhi. Python membaca dari atas ke bawah, masuk ke jalan pertama yang cocok, lalu melewati semua yang lain. `>=` artinya segini atau lebih, dan `<=` segini atau kurang.",
        },
        {
          title: "Kotak yang mana",
          prompt:
            "Paket sampai 1 kg itu `Small`, sampai 5 kg `Medium`, dan yang lebih berat `Large`. Cetak kata yang tepat",
          cases: ["beratnya pas 1 kg", "beratnya pas 5 kg", "beratnya 12 kg"],
          hints: [
            "Ada tiga jalan. Mana yang dicek duluan supaya sisanya tetap gampang?",
            "Mulai dari yang paling kecil. Kalau syarat itu tidak terpenuhi, kamu sudah tahu beratnya di atas 1. Kalau pas 1, masih kecil tidak?",
            "if weight <= 1 mencetak Small, elif weight <= 5 mencetak Medium, dan else mencetak Large. Ketiganya diakhiri titik dua",
          ],
        },
        {
          title: "Dua yang cocok",
          question: "Di sini kedua syaratnya terpenuhi. Apa yang dicetak?",
          options: ["Great", "Good dan Great", "Good"],
          why: "Jalan pertama yang cocok yang menang, sisanya dilewati. Supaya dapat Great, syarat 90 harus dicek duluan",
        },
      ],
    },
    indentation: {
      title: "Spasi yang ada artinya",
      summary: "Mana yang di dalam, dan mana yang selalu jalan",
      blocks: [
        {
          title: "Spasi di depan baris",
          body: "Banyak bahasa mengapit baris yang satu kelompok dengan `{` dan `}`. Python melihat spasi di depannya, yang disebut indentasi. Semua baris dengan 4 spasi di bawah `if` ada di dalamnya, seperti isi di bawah sebuah judul. Baris pertama yang kembali ke tepi kiri sudah di luar, jadi selalu jalan.",
          code: 'stock = 0\nif stock == 0:\n    print("Sold out") # di dalam\n    print("Try Monday") # di dalam\nprint("Bye") # selalu',
        },
        {
          title: "Baris mana yang jalan",
          question: "Apa yang dicetak kode ini?",
          options: ["Bye", "Enjoy the show, lalu Bye", "Tidak ada"],
          why: "Dua baris yang diawali spasi ada di dalam if, jadi keduanya dilewati. Baris terakhir mulai dari tepi kiri",
        },
        {
          title: "Satu di dalam, satu di luar",
          prompt:
            "Cetak `Your table is ready` cuma untuk tamu yang sudah pesan tempat. Lalu cetak `Enjoy your meal` untuk semua tamu",
          cases: ["tamunya belum pesan tempat"],
          hints: [
            "Satu dari dua kalimat ini bergantung pada sesuatu, yang satu lagi tidak",
            "Letak awal baris menentukan apakah dia di dalam if. Setelah Enter, editor mempertahankan spasinya, jadi hapus sendiri",
            'Bandingkan booked dengan "yes". print pertama masuk 4 spasi, dan yang kedua kembali ke tepi kiri. Di HP, pakai tombol panah di bawah kode',
          ],
        },
        {
          title: "Kelebihan berat",
          prompt:
            "Kamu ada di dalam `if`. Cetak `Too heavy`, dan di bawahnya berapa kilo koper itu melebihi batas. Untuk koper yang ringan, cuma baris terakhir yang tercetak",
          cases: ["berat kopernya 18", "beratnya 32 dan batasnya 30"],
          hints: [
            "Kamu menulis dua baris, dan keduanya cuma berlaku untuk koper yang berat",
            "Kedua baris mulai dari tempat yang sama, masuk 4 spasi. Yang kedua mencetak hasil hitungan",
            "Cetak teksnya dalam kutip, dan di bawahnya weight dikurangi limit, dua-duanya dengan 4 spasi di depan",
          ],
        },
        {
          title: "Python protes",
          question:
            "Di sini Python berhenti dengan IndentationError. Apa yang dia minta?",
          options: [
            "{ dan } di sekitar baris terakhir",
            "4 spasi di depan print",
            "else di akhir",
          ],
          why: "Setelah baris yang diakhiri titik dua, Python menunggu paling tidak satu baris yang lebih masuk. Kalau tidak, if-nya tidak punya isi",
        },
      ],
    },
    "both-either-not": {
      title: "Dan, atau, bukan",
      summary: "Gabungkan dua syarat jadi satu aturan",
      blocks: [
        {
          title: "Dua gembok atau dua pintu",
          body: "Sebuah syarat memberi `True` atau `False`, dan dua syarat bisa digabung. `and` itu satu pintu dengan dua gembok: dua-duanya harus terbuka. `or` itu ruangan dengan dua pintu: satu saja cukup. `not` membalik jawabannya, dan `!=` artinya tidak sama. Di JavaScript, ini `&&`, `||`, dan `!`.",
        },
        {
          title: "Parkir gratis",
          prompt:
            "Anggota boleh parkir gratis, paling lama 120 menit. Cetak `Free` untuk mereka, dan `Please pay` untuk yang lain",
          cases: [
            "anggota parkir 121 menit",
            "anggota parkir pas 120 menit",
            "yang bukan anggota parkir 30 menit",
          ],
          hints: [
            "Berapa hal yang harus terpenuhi supaya gratis?",
            "Ini pintu dengan dua gembok. Salah satu gemboknya variabel yang isinya sudah True atau False",
            "Pakai if dengan member di satu sisi and, dan minutes <= 120 di sisi lainnya",
          ],
        },
        {
          title: "Hari ini tidak ada kelas",
          prompt:
            "Tidak ada kelas saat hari libur, dan juga saat gurunya sakit. Cetak `No lesson` di hari seperti itu, dan jangan cetak apa-apa di hari lain",
          cases: ["hari libur dan gurunya sehat", "hari biasa"],
          hints: [
            "Perlu dua-duanya, atau satu alasan saja sudah cukup?",
            "Ini ruangan dengan dua pintu. Kedua variabelnya sudah berisi True atau False, jadi tidak ada yang perlu dibandingkan",
            "Tulis if dengan holiday, kata untuk salah satu, dan teacher_ill",
          ],
        },
        {
          title: "Buka hari Senin",
          question: "Toko ini harusnya buka hari Senin. Apa yang dicetak?",
          options: ["Open", "Closed", "Error"],
          why: 'Tiap sisi or itu syarat sendiri, dan teks yang ada isinya dianggap True. Harusnya day == "Saturday" or day == "Sunday"',
        },
      ],
    },
    lists: {
      title: "List",
      summary: "Simpan banyak nilai berderet",
      blocks: [
        {
          title: "Rak berisi nilai",
          body: "List itu rak dengan slot bernomor, dan slot pertamanya 0, bukan 1. Slot -1 selalu yang terakhir. `.append` menaruh nilai baru di ujung, dan `len` memberi tahu jumlahnya. Saat mencetak list, Python mengapit teks dengan kutip satu.",
        },
        {
          title: "Cari slotnya",
          question: "Apa yang dicetak kode ini?",
          options: ["Tue", "Thu", "Wed"],
          why: "Slot mulai dari 0, jadi slot 2 itu yang ketiga",
        },
        {
          title: "Satu lagu lagi",
          prompt:
            "Ana mau dengar `Halo` setelah semua lagu lain. Ubah `playlist` supaya lagu itu ada di dalamnya",
          cases: ["playlist-nya masih kosong"],
          hints: [
            "List bisa bertambah setelah dibuat",
            "Langkah bacaan menaruh mango di ujung rak. Caranya sama di sini",
            "Tulis playlist, titik, append, lalu judul lagunya sebagai teks di dalam kurung",
          ],
        },
        {
          title: "Dari mana ke mana",
          prompt:
            "Cetak halte pertama, kata `to`, dan halte terakhir, seperti tulisan di depan bus. Jumlah haltenya bisa berapa saja",
          cases: ["ada 5 halte", "ada 2 halte"],
          hints: [
            "Kamu butuh dua nilai dari list dan satu kata di tengahnya",
            "Nomor slot pertama selalu sama. Dan ada satu nomor yang artinya yang terakhir, sepanjang apa pun list-nya",
            "Pakai f-string dengan stops[0] di satu bagian kosong dan stops[-1] di yang lain",
          ],
        },
      ],
    },
    loops: {
      title: "Loop",
      summary: "Lakukan sesuatu untuk tiap item",
      blocks: [
        {
          title: "Satu per satu",
          body: "Loop itu seperti kasir yang memindai belanjaan: ambil barang berikutnya, lakukan hal yang sama, ulangi sampai keranjangnya kosong. `for` memberimu isi list satu per satu, dengan nama yang kamu pilih. Baris dengan 4 spasi jalan untuk tiap item. Baris setelahnya jalan sekali, di akhir.",
        },
        {
          title: "Ruang tunggu",
          prompt:
            "Panggil semua pasien masuk, masing-masing di barisnya sendiri, berapa pun jumlahnya",
          cases: ["yang menunggu Citra, Dodi, dan Eka"],
          hints: [
            "Kamu mau baris yang sama jalan sekali untuk tiap pasien",
            "Loop for memberimu satu pasien setiap putaran, dengan nama yang kamu pilih",
            "Loop patients, akhiri barisnya dengan titik dua, lalu cetak f-string-nya dengan 4 spasi di depan",
          ],
        },
        {
          title: "Hitung totalnya",
          prompt:
            "Jumlahkan langkah di semua hari, supaya `total` sudah benar saat dicetak",
          cases: ["ada dua hari, 800 dan 200", "belum ada yang jalan kaki"],
          hints: [
            "total mulai dari 0 dan harus bertambah di tiap hari",
            "Datangi tiap hari dengan loop, dan ubah total di dalam loop",
            "Di dalam loop, masukkan total ditambah hari ini kembali ke total",
          ],
        },
        {
          title: "Barisnya ditaruh di mana",
          question:
            "Sebuah program menelusuri keranjang belanja dan mencetak struk. Tiap tugas ini tempatnya di mana?",
          groups: ["Sebelum loop", "Di dalamnya", "Setelah loop"],
          items: [
            {
              text: "Mengisi total dengan 0",
              why: "Terjadi sekali saja, dan total butuh nilai awal. Kalau diulang untuk tiap barang, dia balik ke 0 terus",
            },
            {
              text: "Menambahkan harga sebuah barang ke total",
              why: "Harus terjadi lagi untuk tiap barang",
            },
            {
              text: "Mencetak berapa yang harus dibayar pembeli",
              why: "Dicetak sekali, dan baru benar kalau semua harga sudah masuk",
            },
            {
              text: "Mencetak nama barang beserta harganya",
              why: "Ini juga mencetak, tapi tiap barang dapat barisnya sendiri",
            },
            {
              text: "Memotong 10 kalau belanjaannya lebih dari 100",
              why: "Ini soal seluruh belanjaan, jadi butuh total yang lengkap, dan cuma boleh terjadi sekali",
            },
            {
              text: "Melewati barang yang harganya nol",
              why: "Ini keputusan soal satu barang, jadi diambil lagi untuk tiap barang",
            },
          ],
          hint: "Tanya ini untuk tiap tugas: terjadinya sekali atau untuk tiap barang, dan apa butuh total yang lengkap?",
        },
        {
          title: "Hitung sebagian saja",
          prompt:
            "Hitung ada berapa hari dengan lebih dari 5000 langkah, supaya `busy` sudah benar saat dicetak",
          cases: ["semua harinya sibuk", "tidak ada hari yang sibuk"],
          hints: [
            "Kamu menghitung jumlah hari, bukan menjumlahkan langkahnya. Kapan hitungannya bertambah?",
            "Taruh keputusan di dalam loop. Isi if-nya masuk 8 spasi, karena dia ada di dalam dua-duanya",
            "Loop steps. Kalau hari yang kamu pegang di atas 5000, busy bertambah 1",
          ],
        },
        {
          title: "Masuk satu tingkat",
          question: "Baris terakhir ada di dalam loop. Apa yang dicetak?",
          options: ["6", "1, 2, dan 3", "1, 3, dan 6"],
          why: "Dia mencetak setelah tiap putaran, jadi kamu melihat total bertambah. Kalau di tepi kiri, yang tercetak cuma 6",
        },
      ],
    },
    range: {
      title: "Menghitung dengan range",
      summary: "Ulangi sesuatu beberapa kali",
      blocks: [
        {
          title: "Berhenti tepat sebelumnya",
          body: "Kadang tidak ada list, cuma ada jumlah pengulangan. `range(3)` memberi 0, 1, dan 2: tiga angka, mulai dari 0. Kalau diberi dua angka, dia mulai dari yang pertama. Dua-duanya berhenti tepat sebelum angka terakhir, seperti toko yang buka sampai jam 5 dan jam 5 sudah tutup.",
        },
        {
          title: "Berhenti di mana",
          question: "Angka mana saja yang dicetak?",
          options: ["2, 3, dan 4", "2, 3, 4, dan 5", "2 dan 5"],
          why: "Mulai dari 2 dan berhenti tepat sebelum 5",
        },
        {
          title: "Nomor baris kursi",
          prompt:
            "Cetak tanda untuk tiap baris kursi, dari `Row 1` sampai yang terakhir. Variabel `rows` memberi tahu ada berapa baris",
          cases: ["ada 5 baris", "cuma ada 1 baris"],
          hints: [
            "Orang menghitung baris dari 1. Kalau diberi satu angka, range mulai dari mana?",
            "Beri dua angka. Dia berhenti tepat sebelum angka kedua, jadi untuk baris terakhir perlu ditambah sedikit",
            "Loop range(1, rows + 1), lalu cetak Row dan nomornya dalam f-string",
          ],
        },
        {
          title: "Menabung tiap bulan",
          prompt:
            "Kamu menabung 50 tiap bulan. Untuk tiap bulan, cetak berapa tabunganmu saat itu",
          cases: [
            "kamu menabung 5 bulan",
            "kamu sudah punya 20 dan menabung 2 bulan",
          ],
          hints: [
            "Dua hal yang sama terjadi tiap bulan",
            "range cuma dipakai untuk mengulang, jadi angka yang dia berikan tidak penting. Satu angka di dalam kurung sudah cukup",
            "Loop range(months). Di dalamnya, tambah saved dengan 50 dan cetak di baris berikutnya",
          ],
        },
      ],
    },
    functions: {
      title: "Function",
      summary: "Beri nama untuk potongan kode dan pakai berulang kali",
      blocks: [
        {
          title: "Resep yang bisa dipakai lagi",
          body: "Function itu resep: tulis langkahnya sekali, lalu masak dengan bahan yang berbeda-beda. `def` memulainya, dan bahan di dalam kurung disebut parameter. `return` menyerahkan masakan jadinya, dan resepnya langsung selesai di situ. Function tanpa `return` mengembalikan `None`, kata Python untuk tidak ada isinya.",
        },
        {
          title: "Serahkan hasilnya",
          prompt:
            "Tulis isi `to_minutes`, supaya dia mengembalikan total menit sebuah perjalanan",
          cases: ["perjalanannya 0 jam 40 menit"],
          hints: [
            "Mencetak cuma menampilkan nilai. Resep harus menyerahkannya ke yang memanggil",
            "Satu jam itu 60 menit. Nama bahannya sudah ada di baris atas",
            "Mulai dengan kata yang menyerahkan nilai, lalu hours dikali 60 ditambah minutes",
          ],
        },
        {
          title: "Resep yang memilih",
          prompt:
            "Anak di bawah 12 tahun dan orang berumur 65 ke atas membayar 20. Yang lain membayar 50. Tulis isi `ticket`, supaya dia mengembalikan harganya",
          cases: ["umurnya pas 12", "umurnya 64"],
          hints: [
            "Ada dua kelompok yang dapat harga murah. Salah satu alasan saja sudah cukup",
            "Function boleh punya lebih dari satu return. Dia berhenti di return pertama yang ditemui, jadi baris terakhir cuma jalan untuk yang lain",
            "if age < 12 or age >= 65 mengembalikan 20, masuk satu tingkat lagi. Di bawahnya, sejajar dengan if, kembalikan 50",
          ],
        },
        {
          title: "Resep utuh",
          prompt:
            "Baris terakhir memanggil function yang belum ada. Tulis semuanya, supaya nama siapa pun mendapat sapaan ini",
          cases: ["dipanggil dengan Citra"],
          hints: [
            "Function butuh baris pertama yang berisi nama dan bahannya",
            "Baris terakhir memberinya satu bahan. Pilih namanya, lalu pakai di teks yang kamu kembalikan",
            "Mulai dengan def greet(name) dan titik dua. Di baris berikutnya, masuk 4 spasi, return f-string dengan name di bagian kosongnya",
          ],
        },
        {
          title: "Tidak ada yang diserahkan",
          question: "Apa yang dicetak kode ini?",
          options: ["5, lalu 5", "5, lalu None", "Cuma 5"],
          why: "Function ini menampilkan 5 tapi tidak pernah return apa-apa, jadi result berisi None",
        },
      ],
    },
    dictionaries: {
      title: "Dictionary",
      summary: "Cari nilai lewat namanya",
      blocks: [
        {
          title: "Kontak di HP",
          body: "Di list, kamu harus ingat slot 1 itu untuk apa. Dictionary itu seperti kontak di HP: cari namanya, dan kamu dapat isinya. Nama itu disebut key. Kurung siku berisi key membaca nilainya, dan kalau diikuti tanda sama dengan, nilainya diganti atau ditambahkan.",
        },
        {
          title: "Satu dipinjam",
          prompt:
            "Ada yang meminjam satu buku. Ubah datanya, supaya `copies` benar berapa pun jumlah sebelumnya",
          cases: ["tadinya ada 12"],
          hints: [
            "Bukunya tetap buku yang sama. Cuma satu nilainya yang berubah",
            "Ini seperti menambah skor: nilai barunya dihitung dari yang lama",
            'Masukkan book["copies"] dikurangi 1 kembali ke book["copies"]',
          ],
        },
        {
          title: "Laporan cuaca",
          prompt:
            "Cetak laporan untuk kota mana pun yang masuk, dengan kalimat yang sama seperti di bawah",
          cases: ["di Medan suhunya 33 derajat"],
          hints: [
            "Dua kata di kalimat itu berubah mengikuti laporannya. Dua-duanya punya key",
            "Baca tiap nilai lewat key-nya di dalam kurung siku. Lebih enak dibaca kalau ditaruh di variabel dulu",
            "Buat city dan temp dari report, lalu pakai kedua nama itu di f-string",
          ],
        },
        {
          title: "List atau dictionary",
          question: "Masing-masing ini lebih cocok disimpan di mana?",
          groups: ["List", "Dictionary"],
          items: [
            {
              text: "Harga tiap barang di toko, untuk dicari di kasir",
              why: "Di kasir kamu tahu barangnya dan mau tahu harganya, jadi dicari lewat nama",
            },
            {
              text: "Orang yang antre di dokter gigi, siapa datang duluan dilayani duluan",
              why: "Yang penting cuma urutannya, dan orang baru masuk di ujung",
            },
            {
              text: "Nama, tanggal lahir, dan nomor telepon satu orang",
              why: "Tiga fakta berbeda soal satu hal. Tiap fakta butuh nama, kalau tidak kamu harus ingat slot mana untuk apa",
            },
            {
              text: "Suhu jam 12 siang selama tiga puluh hari berturut-turut",
              why: "Isinya tiga puluh kali jenis nilai yang sama, berurutan. Nomor slotnya sudah memberi tahu harinya",
            },
            {
              text: "Berapa poin tiap pemain sejauh ini",
              why: "Begitu ada yang mencetak poin, kamu langsung butuh angka pemain itu, lewat namanya",
            },
          ],
          hint: "Kalau mau menemukan satu nilai lagi, kamu mencarinya lewat urutan atau lewat nama?",
        },
        {
          title: "Key yang tidak ada",
          question: "Di sini Ana tidak punya email. Apa yang terjadi?",
          options: ["Mencetak None", "Tidak mencetak apa-apa", "Error"],
          why: "Python berhenti dengan KeyError, jadi salah ketik di key langsung ketahuan. JavaScript diam-diam memberimu undefined",
        },
        {
          title: "Tanaman yang haus",
          prompt:
            "`days` memberi tahu sudah berapa hari tanaman tidak disiram. Cetak nama tiap tanaman yang sudah menunggu lebih dari 3 hari, masing-masing di barisnya sendiri",
          cases: [
            "cuma bunga lili yang haus",
            "semua tanaman baru disiram hari ini",
          ],
          hints: [
            "Ini list berisi dictionary. Kamu sudah pernah mendatangi tiap isi list",
            "Loop memberimu satu tanaman utuh setiap putaran. Satu key menentukan, key lain yang dicetak",
            'Loop plants. Kalau plant["days"] di atas 3, cetak plant["name"]',
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Laundry Rina",
      summary:
        "Hitung harga pesanan, cari yang belum bayar, cetak hasil hari ini",
      blocks: [
        {
          title: "Buku catatan penuh pesanan",
          body: "Rina punya usaha laundry dan mencatat tiap pesanan di buku: namanya, beratnya dalam kilo, dan apakah itu pesanan ekspres. Menghitung harganya makan waktu semalaman. Dia mau program kecil yang menghitung harga tiap pesanan, memberi tahu siapa yang bisa datang membayar, dan mencetak hasil hari itu.",
        },
        {
          title: "Harga satu pesanan",
          prompt:
            "Satu kilo harganya 3. Pesanan di bawah 2 kilo dihitung 2 kilo, dan ekspres menambah 5 untuk pesanan apa pun. `express` isinya `True` atau `False`. Tulis isi `price`, supaya dia mengembalikan harga pesanannya",
          cases: [
            "beratnya 2 kilo tanpa ekspres",
            "beratnya 1 kilo tanpa ekspres",
            "beratnya 6 kilo dengan ekspres",
          ],
          hints: [
            "Ada dua keputusan kecil, dan satu angka di akhir",
            "Pastikan dulu kilos paling sedikit 2. Lalu hitung harganya, dan tambah kalau ekspres",
            "Sebuah if bisa mengisi kilos dengan 2. Simpan kilos dikali 3 di variabel, tambah 5 di dalam if express, lalu return setelah itu",
          ],
        },
        {
          title: "Siapa yang bisa datang membayar",
          prompt:
            "Telusuri pesanannya, dan masukkan ke `waiting` nama semua orang yang cuciannya sudah siap tapi belum bayar",
          cases: [
            "belum ada yang siap",
            "cuma cucian Gita yang siap, dan dia belum bayar",
          ],
          hints: [
            "Datangi tiap pesanan. Dua hal menentukan apakah namanya masuk ke daftar",
            "ready harus benar dan paid harus tidak. Ada satu kata yang mengubah False jadi True",
            'Di dalam loop: kalau order["ready"] and not order["paid"], append order["name"] ke waiting',
          ],
        },
        {
          title: "Cetak hasil hari ini",
          prompt:
            "Cetak satu baris bernomor untuk tiap pesanan, berisi nama dan harganya. Lalu cetak pemasukan sepanjang hari itu",
          cases: ["ada tiga pesanan", "tidak ada yang datang"],
          hints: [
            "Satu jenis baris berulang dan satu lagi cuma sekali. Masing-masing tempatnya di mana?",
            "Kamu butuh dua angka yang bertambah: satu menghitung jumlah pesanan, satu menjumlahkan harga. price sudah siap dipakai, dan dia minta kilos dan express dari pesanan yang kamu pegang",
            'Mulai number dan total dari 0. Di dalam loop, tambah number dengan 1, simpan price(order["kilos"], order["express"]) di variabel, tambahkan ke total, lalu cetak barisnya. Cetak total setelah loop',
          ],
        },
        {
          title: "Cuma pesanan pertama",
          question:
            "Keponakan Rina menulis function sendiri untuk pemasukan sehari. Loop-nya menambahkan harga pesanan ke total, dan tepat di bawahnya, dengan jumlah spasi yang sama, tertulis return total. Tiap malam yang keluar cuma harga pesanan pertama. Jelaskan ke dia apa yang salah dan apa yang harus dia ubah",
          sample:
            "return-mu punya spasi yang sama di depannya dengan baris yang menjumlahkan, jadi Python menganggapnya bagian dari loop. Di putaran pertama dia menambahkan satu pesanan, lalu return langsung mengakhiri seluruh function. Pesanan lain tidak pernah kebagian giliran. Hapus spasinya sampai return sejajar dengan for. Dengan begitu dia ada di luar loop, dan jalan sekali, setelah semua pesanan masuk ke total.",
        },
      ],
    },
  },
}
