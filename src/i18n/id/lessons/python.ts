import type { LessonTexts } from "@/lessons/all"
import { intermediate } from "./python-intermediate"

export const python: LessonTexts["paths"]["python"] = {
  title: "Belajar Python",
  summary: "Bahasa untuk data dan AI, dari baris paling pertama",
  levels: {
    basic: {
      goal: "menulis program Python kecil yang bisa memilih, mengulang, dan mencari data",
    },
    intermediate: {
      goal: "membereskan file yang berantakan dan menghitung isinya, tanpa loop untuk tiap angka",
      needs: "Python Dasar",
    },
  },
  lessons: {
    values: {
      title: "Nilai",
      summary: "Angka, teks, dan cara mencetaknya",
      blocks: [
        {
          title: "Angka dan teks",
          body: "Python bekerja dengan nilai, seperti kalkulator bekerja dengan angka. `print` menampilkan sebuah nilai, dan tiap `print` mulai di baris baru. Teks ditulis di dalam tanda kutip dan disebut string. Kutip dua dan kutip satu sama-sama boleh, asal kedua ujungnya sama. `*` artinya kali. Tulisan setelah `#` itu catatan untuk manusia, dan Python melewatinya.",
        },
        {
          title: "Kopi untuk sekantor",
          prompt:
            "Harga secangkir kopi 5 dan kamu beli 6. Cetak teks `Coffee`, lalu total harganya di baris berikutnya. Biarkan kode yang menghitung",
          needs:
            "30 memang benar, tapi biarkan kode yang menghitung dari harga dan jumlah cangkirnya",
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
          title: "Label nama",
          body: "Variabel itu label nama yang kamu tempel di sebuah nilai: tulis namanya, tanda sama dengan, lalu nilainya. Nanti labelnya boleh dipindah ke nilai lain. Namanya pakai huruf kecil, dengan `_` di antara kata, dan `Price` itu nama lain dari `price`, bukan nama yang sama. Dengan koma, `print` menaruh dua nilai bersebelahan.",
          code: 'user_name = "Ana"\nscore = 0\nscore = 10\nprint(user_name, score) # Ana 10\nscore = score + 5\nprint(score) # 15\nscore += 1 # cara singkatnya\nprint(score) # 16',
        },
        {
          title: "Jam parkir",
          prompt:
            "Baris berikutnya mengurangi waktu parkir 15 menit. Sebelum itu, beri `minutes` nilai awal 60",
          cases: ["waktunya berkurang 20 menit"],
          hints: [
            "Baris berikutnya memakai nama yang belum ada",
            "Di bacaan tadi, namanya ditulis duluan. Setelah nama, apa?",
            "Tulis namanya, satu tanda sama dengan, lalu angkanya",
          ],
        },
        {
          title: "Pengunjung bertambah",
          prompt:
            "Sepuluh orang lagi masuk ke museum. Tambahkan ke `visitors`, berapa pun isinya sekarang",
          cases: ["tadinya ada 40 pengunjung"],
          hints: [
            "Namanya sudah ada. Kamu cuma memberinya nilai lain",
            "Nilai barunya bergantung pada nilai lama, jadi visitors boleh ada di kedua sisi tanda sama dengan",
            "Isi visitors dengan visitors ditambah 10",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang dicetak kode ini?",
          options: ["5", "8", "Error"],
          why: "Huruf besar membuatnya jadi nama lain, jadi ini dua nama. Yang satu untuk 5, yang satu lagi untuk 8",
        },
      ],
    },
    strings: {
      title: "String",
      summary: "Susun teks dari beberapa nilai",
      blocks: [
        {
          title: "Isi titik-titiknya",
          body: "Taruh `f` tepat di depan tanda kutip, dan teksnya bisa punya bagian kosong, seperti formulir. Apa pun yang ada di antara `{` dan `}` dihitung dulu, lalu diisikan. Namanya f-string. `+` menyambung dua teks, tapi tidak pernah teks dengan angka. `len` menghitung jumlah karakter sebuah teks, termasuk spasi.",
        },
        {
          title: "Label harga",
          prompt:
            "Cetak kalimat di label harga, pakai isi kedua variabel itu. Kalimatnya harus tetap benar kalau barang atau harganya berubah",
          cases: ["barangnya susu seharga 2"],
          hints: [
            "Yang berubah cuma barang dan angkanya. Kata-kata di sekitarnya tetap",
            "Di bacaan tadi, nilai masuk ke teks lewat bagian kosong. Kalimat ini butuh dua",
            "Awali teksnya dengan f dan kutip, lalu apit tiap nama variabel dengan { }",
          ],
        },
        {
          title: "Masih muat berapa",
          prompt:
            "Sebuah papan muat 20 karakter. Setelah diisi `message`, sisa berapa? Cetak angkanya",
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
          why: "+ cuma menggabungkan teks dengan teks, sedangkan 30 itu angka. Pakai f-string, atau str(age) supaya jadi teks. Di JavaScript ini bisa digabung, di Python tidak",
        },
      ],
    },
    decisions: {
      title: "Keputusan",
      summary: "Jalankan sebuah baris cuma saat syaratnya terpenuhi",
      blocks: [
        {
          title: "Kalau ini, lakukan itu",
          body: "`if` itu seperti pertigaan: kalau syaratnya benar, kode lewat jalan yang satu, kalau tidak, `else` lewat jalan yang lain. Barisnya diakhiri `:`, dan isinya ditulis di baris berikutnya setelah 4 spasi. Editor menaruh spasinya saat kamu tekan Enter.",
        },
        {
          title: "Cuma saat hujan",
          prompt:
            "Cetak `Take an umbrella` kalau hujannya lebih dari 5 mm. Kalau tidak, jangan cetak apa-apa",
          cases: ["hujannya pas 5 mm", "tidak ada hujan", "hujannya 6 mm"],
          hints: [
            "Baris ini tidak selalu jalan. Apa yang menentukannya?",
            "Bandingkan rain dengan sebuah angka. Pas 5 itu belum lebih dari 5",
            "Tulis if dengan rain > 5 dan titik dua, lalu print di baris bawahnya. Tidak perlu else",
          ],
        },
        {
          title: "Lebih dari dua jalan",
          body: "`elif` itu singkatan dari else if: syarat berikutnya, untuk saat syarat di atasnya tidak terpenuhi. Jalan pertama yang cocok yang menang, sisanya dilewati. `elif` dan `else` sejajar dengan `if`-nya, jadi hapus dulu spasi dari editor. `>=` artinya segini atau lebih, `<=` segini atau kurang, dan `==` persis sama.",
        },
        {
          title: "Kotak yang mana",
          prompt:
            "Paket sampai 1 kg itu `Small`, sampai 5 kg `Medium`, dan yang lebih berat `Large`. Cetak kata yang tepat",
          cases: [
            "beratnya pas 1 kg",
            "beratnya pas 5 kg",
            "beratnya 2 kg",
            "beratnya 6 kg",
          ],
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
          body: "Banyak bahasa pemrograman mengapit baris yang satu kelompok dengan `{` dan `}`. Python melihat spasi di depannya, yang disebut indentasi. Semua baris yang lebih masuk dari `if`-nya ada di dalamnya, seperti ruangan di balik pintu. Begitu sejajar lagi dengan `if`, barisnya di luar dan tetap jalan. Jumlah spasinya bebas, tapi semua orang pakai 4.",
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
            "Letak awal baris menentukan apakah dia di dalam if. Setelah Enter, spasinya ikut ke baris baru, jadi hapus sendiri",
            'Bandingkan booked dengan "yes". print pertama masuk 4 spasi, dan yang kedua kembali ke tepi kiri. Di HP, pakai tombol panah di bawah kode',
          ],
        },
        {
          title: "Masuk satu tingkat lagi",
          prompt:
            "Kamu ada di dalam `if`. Cetak `Too heavy`. Kalau kopernya lebih dari 30, cetak juga `Needs two people`. Untuk itu perlu `if` di dalam `if`, dan isinya masuk 4 spasi lagi",
          cases: ["berat kopernya 18", "beratnya 25", "beratnya pas 30"],
          hints: [
            "Semua koper yang berat dapat teks pertama, dan cuma sebagian yang dapat teks kedua",
            "print pertamamu dan if buatanmu sama-sama masuk 4 spasi. Isi if buatanmu mulai dari 8",
            "Cetak Too heavy, di bawahnya if weight > 30 dengan titik dua, dan di baris berikutnya, masuk 8 spasi, cetak teks satunya",
          ],
        },
        {
          title: "Tidak error, tapi salah",
          question:
            "Semua pengunjung harusnya dapat Bye. Apa yang dicetak kode ini?",
          options: ["Bye", "Tidak ada", "Error"],
          why: "Spasinya membuat Bye ikut masuk ke dalam if. Python tidak tahu maksudmu lain, jadi tidak ada error, cuma ada baris yang hilang",
        },
      ],
    },
    "both-either-not": {
      title: "Dan, atau, bukan",
      summary: "Gabungkan dua syarat jadi satu aturan",
      blocks: [
        {
          title: "Dua gembok atau dua pintu",
          body: "Hasil sebuah syarat itu `True` atau `False`, dan dua syarat bisa digabung. `and` itu satu pintu dengan dua gembok: dua-duanya harus terbuka. `or` itu ruangan dengan dua pintu: satu saja cukup. `not` membalik jawabannya, dan `!=` artinya tidak sama. Di JavaScript, ini `&&`, `||`, `!`, dan `!==`.",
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
          title: "Ada kelas tidak",
          prompt:
            "Kelas ada kalau bukan hari libur dan gurunya tidak sakit. Cetak `Lesson today` di hari seperti itu, dan jangan cetak apa-apa di hari lain",
          cases: [
            "hari libur dan gurunya sehat",
            "gurunya sakit",
            "dua-duanya True",
          ],
          hints: [
            "Ucapkan dulu aturannya. Apa saja yang hari ini harus tidak terjadi?",
            "Kedua variabelnya sudah berisi True atau False. Ada satu kata yang membalik jawaban, dan satu kata yang menggabungkan dua syarat",
            "Tulis if dengan not di depan holiday, and, dan not di depan teacher_ill",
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
      summary: "Simpan banyak nilai sekaligus",
      blocks: [
        {
          title: "Rak berisi nilai",
          body: "List itu rak dengan slot bernomor, dan slot pertamanya 0, bukan 1. Slot -1 selalu yang terakhir. `.append` menaruh nilai baru di ujung, dan `len` memberi tahu jumlahnya. Saat list dicetak, teksnya biasanya pakai kutip satu.",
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
            "Di bacaan tadi, mango ditaruh di ujung rak. Caranya sama di sini",
            "Tulis playlist, titik, append, lalu judul lagunya sebagai teks di dalam kurung. Yang berubah list-nya sendiri, jadi tidak ada = di baris ini",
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
          body: "Loop itu seperti kasir yang men-scan belanjaan: ambil barang berikutnya, lakukan hal yang sama, ulangi sampai keranjangnya kosong. `for` mengambil isi list satu per satu dan menaruhnya di nama yang kamu pilih. Baris dengan 4 spasi jalan untuk tiap item. Baris setelahnya jalan sekali, di akhir.",
        },
        {
          title: "Ruang tunggu",
          prompt:
            "Panggil semua pasien masuk, masing-masing di barisnya sendiri, berapa pun jumlahnya",
          cases: ["yang menunggu Citra, Dodi, dan Eka"],
          hints: [
            "Kamu mau baris yang sama jalan sekali untuk tiap pasien",
            "Loop for mengambil satu pasien tiap putaran, dan kamu yang memilih namanya",
            "Buat loop untuk patients, akhiri barisnya dengan titik dua, lalu cetak f-string-nya dengan 4 spasi di depan",
          ],
        },
        {
          title: "Hitung totalnya",
          prompt:
            "Jumlahkan langkah di semua hari, supaya `total` sudah benar saat dicetak",
          cases: ["ada dua hari, 800 dan 200", "belum ada yang jalan kaki"],
          hints: [
            "total mulai dari 0 dan harus bertambah di tiap hari",
            "Ambil langkah tiap hari satu per satu dengan loop, dan ubah total di dalamnya",
            "Di dalam loop, tambahkan langkah hari itu ke total, lalu simpan lagi di total",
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
            "Taruh keputusan di dalam loop, seperti loop kedua di bacaan tadi. Isi if-nya masuk 8 spasi, karena dia ada di dalam dua-duanya",
            "Buat loop untuk steps. Kalau langkah hari itu di atas 5000, busy bertambah 1",
          ],
        },
        {
          title: "Total yang dicetak tiap putaran",
          prompt:
            "Di sini `print` ada di dalam loop. Jalankan kodenya baris demi baris dan isi nilainya",
          asks: [
            "Sisi kanan dihitung dulu: `total` yang lama, yaitu 0, ditambah `n`",
            "Indentasi baris ini sama dengan baris di atasnya, jadi dia jalan tiap putaran. Yang dicetak adalah nilai `total` saat itu",
            "Nilai `total` tetap tersimpan antarputaran. Baris ini menambahkan `n` dari putaran ketiga",
            "Loop-nya sudah selesai, tapi `n` masih ada. Isinya nilai dari putaran terakhir",
          ],
        },
      ],
    },
    range: {
      title: "Menghitung dengan range",
      summary: "Ulangi sesuatu beberapa kali",
      blocks: [
        {
          title: "Berhenti tepat sebelumnya",
          body: "Kadang tidak ada list, cuma ada jumlah pengulangan. `range(3)` memberi 0, 1, dan 2: tiga angka, mulai dari 0. Kalau diberi dua angka, dia mulai dari yang pertama. Dua-duanya berhenti tepat sebelum angka batasnya, seperti toko yang buka sampai jam 5 dan jam 5 sudah tutup.",
          code: "for n in range(3):\n    print(n) # 0, lalu 1, lalu 2\n\nfor n in range(1, 4):\n    print(n) # 1, lalu 2, lalu 3",
        },
        {
          title: "Berhenti di mana",
          question: "Angka mana saja yang dicetak?",
          options: ["1 sampai 4", "0 sampai 4", "0 sampai 3"],
          why: "Mulai dari 0 dan berhenti tepat sebelum 4. Jumlahnya tetap empat angka",
        },
        {
          title: "Nomor baris kursi",
          prompt:
            "Cetak papan nomor untuk tiap baris kursi, dari `Row 1` sampai yang terakhir. Variabel `rows` memberi tahu ada berapa baris",
          cases: ["ada 5 baris", "cuma ada 1 baris"],
          hints: [
            "Orang menghitung baris dari 1. Kalau diberi satu angka, range mulai dari mana?",
            "Beri dua angka. Dia berhenti tepat sebelum angka kedua, jadi untuk baris terakhir perlu ditambah sedikit",
            "Buat loop untuk range(1, rows + 1), lalu cetak Row dan nomornya dalam f-string",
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
            "Buat loop untuk range(months). Di dalamnya, tambah saved dengan 50 dan cetak di baris berikutnya",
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
          body: "Function itu resep: tulis langkahnya sekali, lalu masak dengan bahan yang berbeda-beda. `def` memulainya, dan bahan di dalam kurung disebut parameter. `return` menyajikan masakannya, dan resepnya langsung selesai di situ. Function tanpa `return` mengembalikan `None`, cara Python bilang kosong.",
        },
        {
          title: "Serahkan hasilnya",
          prompt:
            "Tulis isi `to_minutes`, supaya dia mengembalikan total menit sebuah perjalanan",
          cases: ["perjalanannya 0 jam 40 menit"],
          hints: [
            "Mencetak cuma menampilkan nilai. Function harus mengembalikannya ke yang memanggil",
            "Satu jam itu 60 menit. Nama bahannya sudah ada di baris atas",
            "Mulai dengan kata yang menyerahkan nilai, lalu hours dikali 60 ditambah minutes",
          ],
        },
        {
          title: "Resep yang memilih",
          prompt:
            "Anak di bawah 12 tahun dan orang berumur 65 ke atas membayar 20. Yang lain membayar 50. Tulis isi `ticket`, supaya dia mengembalikan harganya",
          cases: [
            "umurnya pas 12",
            "umurnya 64",
            "yang satu berumur 11 dan yang lain 80",
          ],
          hints: [
            "Ada dua kelompok yang dapat harga murah. Salah satu alasan saja sudah cukup",
            "Function boleh punya lebih dari satu return. Dia berhenti di return pertama yang ditemui, jadi baris terakhir cuma jalan untuk yang lain",
            "if age < 12 or age >= 65 mengembalikan 20, masuk satu tingkat lagi. Di bawahnya, sejajar dengan if, kembalikan 50",
          ],
        },
        {
          title: "Resep utuh",
          prompt:
            "Baris terakhir memanggil function yang belum ada. Tulis semuanya, supaya siapa pun bisa disapa seperti ini",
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
          title: "Kartu berlabel",
          body: "Di list, kamu harus ingat slot 1 itu untuk apa. Dictionary itu seperti satu kartu kontak di HP: tiap baris punya label dan isi. Label itu disebut key. Tulis key di dalam kurung siku untuk membaca isinya. Tambahkan tanda sama dengan untuk mengganti isinya, atau menambah baris baru.",
        },
        {
          title: "Di rak nomor berapa",
          prompt:
            "Perpustakaan mau tahu letak tiap buku. Tambahkan satu baris ke buku ini: key-nya `shelf` dan nilainya 12",
          cases: ["bukunya lain"],
          hints: [
            "Kartunya tetap sama, cuma bertambah satu baris",
            "Di bacaan tadi, Ana mendapat kota yang sebelumnya tidak ada",
            'Tulis book["shelf"], tanda sama dengan, lalu angkanya. Key-nya teks, jadi tetap pakai kutip',
          ],
        },
        {
          title: "Laporan cuaca",
          prompt:
            "Cetak laporannya dengan kalimat seperti di bawah. Kota dan suhunya bisa berubah",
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
              why: "Isinya tiga puluh nilai yang sejenis, berurutan. Nomor slotnya sudah memberi tahu harinya",
            },
            {
              text: "Berapa poin tiap pemain sejauh ini",
              why: "Begitu ada yang dapat poin, kamu langsung butuh angka pemain itu, lewat namanya",
            },
          ],
          hint: "Kalau nanti mau mencari satu nilai, kamu mencarinya lewat urutan atau lewat nama?",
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
            "Ini list berisi dictionary. Kamu sudah pernah mengambil isi list satu per satu",
            "Loop memberimu satu tanaman utuh setiap putaran. Satu key menentukan, key lain yang dicetak",
            'Buat loop untuk plants. Kalau plant["days"] di atas 3, cetak plant["name"]',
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
            "Satu kilo harganya 3. Pesanan di bawah 2 kilo dihitung 2 kilo, dan pesanan ekspres ditambah 5, berapa pun beratnya. `express` isinya `True` atau `False`. Tulis isi `price`, supaya dia mengembalikan harga pesanannya",
          cases: [
            "beratnya 2 kilo tanpa ekspres",
            "beratnya 1 kilo tanpa ekspres",
            "beratnya 1.5 kilo tanpa ekspres",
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
            "Cek semua pesanan. Kalau cuciannya sudah siap tapi belum dibayar, masukkan nama orangnya ke `waiting`",
          cases: [
            "belum ada yang siap",
            "cuma cucian Gita yang siap, dan dia belum bayar",
          ],
          hints: [
            "Cek pesanannya satu per satu. Dua hal menentukan apakah namanya masuk ke daftar",
            "ready harus True dan paid harus False. Ada satu kata yang mengubah False jadi True",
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
            "Keponakan Rina menulis function ini untuk pemasukan sehari. Tiap malam yang keluar cuma harga pesanan pertama. Jelaskan ke dia apa yang salah dan apa yang harus dia ubah",
          sample:
            "Spasi di depan return-mu sama dengan baris yang menjumlahkan, jadi Python menganggapnya bagian dari loop. Di putaran pertama dia menambahkan satu pesanan, lalu return langsung mengakhiri seluruh function. Pesanan lain tidak pernah kebagian giliran. Hapus spasinya sampai return sejajar dengan for. Dengan begitu dia ada di luar loop, dan jalan sekali, setelah semua pesanan masuk ke total.",
        },
      ],
    },
    ...intermediate,
  },
}
