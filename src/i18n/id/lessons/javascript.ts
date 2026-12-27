import type { LessonTexts } from "@/lessons/all"

export const javascript: LessonTexts["paths"]["javascript"] = {
  title: "Belajar JavaScript",
  summary: "Tulis baris kode pertamamu dan jalankan langsung di sini",
  levels: {
    basic: {
      goal: "menulis program kecil yang bisa memilih, mengulang, dan memakai ulang kode",
    },
  },
  lessons: {
    values: {
      title: "Nilai",
      summary: "Angka, teks, dan cara mencetaknya",
      blocks: [
        {
          title: "Angka dan teks",
          body: "Kode bekerja dengan nilai, seperti kalkulator bekerja dengan angka. Teks ditulis di dalam tanda kutip dan disebut string. `console.log` mencetak sebuah nilai supaya kamu bisa melihatnya.",
        },
        {
          title: "Biar kode yang berhitung",
          prompt:
            "Kamu jalan kaki 4 km hari Senin dan 7 km hari Selasa. Cetak teks `Total`, lalu jumlahnya di baris berikutnya. Biarkan kode yang menjumlahkan",
          needs:
            "11 memang benar, tapi biarkan kode yang menjumlahkan kedua jarak itu",
          hints: [
            "Teks dan angka ditulis dengan cara berbeda. Dari dua baris ini, cuma satu yang teks",
            "Lihat lagi langkah bacaan tadi. Satu baris mencetak teks, baris lain mencetak hasil penjumlahan",
            "Kamu butuh dua baris console.log. Teksnya pakai kutip, penjumlahannya tidak",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Mana yang string?",
          options: ["42", '"42"', "4 + 2"],
          why: 'Tanda kutip menjadikannya teks, jadi "42" itu string',
        },
      ],
    },
    variables: {
      title: "Variabel",
      summary: "Beri nama untuk sebuah nilai",
      blocks: [
        {
          title: "Kotak berlabel",
          body: "Variabel itu kotak yang ditempeli label. Pakai `const` kalau isinya cukup dimasukkan sekali, atau `let` kalau isinya nanti mau kamu ganti.",
        },
        {
          title: "Buat kotaknya",
          prompt:
            "Di baris berikutnya, game mengurangi satu nyawa. Sebelum itu, beri `lives` nilai awal 3",
          cases: ["game-nya mengurangi 2 nyawa"],
          hints: [
            "Ada dua jenis kotak. Yang satu langsung disegel begitu diisi",
            "Baris berikutnya memasukkan nilai baru ke lives. Kata mana di langkah bacaan yang membolehkan itu?",
            "Variabel baru terdiri dari satu kata kunci, nama, tanda sama dengan, dan nilai. Kata kuncinya di sini bukan const",
          ],
        },
        {
          title: "Ganti isinya",
          prompt:
            "Pemain menemukan koin senilai 5. Tambahkan ke `score`, berapa pun isinya sekarang",
          cases: ["score mulai dari 40"],
          hints: [
            "Kotaknya sudah ada dan kamu cuma mengubah isinya, jadi tidak perlu membuat yang baru",
            "Nilai barunya bergantung pada nilai lama. score boleh muncul di kedua sisi tanda sama dengan",
            "Masukkan score ditambah 5 kembali ke score",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang terjadi di sini?",
          options: ["age jadi 31", "Tidak terjadi apa-apa", "Error"],
          why: "Kotak const sudah disegel. Pakai let kalau nilainya perlu berubah",
        },
      ],
    },
    strings: {
      title: "String",
      summary: "Susun teks dari beberapa nilai",
      blocks: [
        {
          title: "Isi titik-titiknya",
          body: "Template string itu seperti formulir surat yang masih ada bagian kosongnya. Tulis di dalam backtick, lalu masukkan nilai ke tiap bagian kosong `${}`.",
        },
        {
          title: "Susun kalimat",
          prompt:
            "Cetak kalimat cuaca dari kedua variabel itu. Kalimatnya harus tetap benar kalau kota atau suhunya berubah",
          cases: ["di Malang suhunya 19 derajat"],
          hints: [
            "Yang berubah cuma kota dan angkanya. Kata-kata di sekitarnya tetap",
            "Langkah bacaan memasukkan nilai ke teks lewat bagian kosong. Kalimat ini butuh dua",
            "Apit seluruh kalimat dengan backtick, dan tiap nama variabel dengan ${ }",
          ],
        },
        {
          title: "Hitung hurufnya",
          prompt:
            "Cetak satu angka: jumlah huruf nama depan dan nama belakang digabung",
          cases: ["namanya Budi Santoso"],
          hints: [
            "Setiap string tahu jumlah karakternya sendiri",
            "Ambil jumlah huruf tiap nama, lalu tambahkan keduanya",
            "Satu length ditambah length yang lain, di dalam console.log",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang dicetak kode ini?",
          options: ["cat", "3", "1"],
          why: ".length menghitung karakternya: c, a, t",
        },
      ],
    },
    decisions: {
      title: "Keputusan",
      summary: "Jalankan kode cuma saat syaratnya terpenuhi",
      blocks: [
        {
          title: "Kalau ini, lakukan itu",
          body: "`if` itu seperti pertigaan jalan: kalau syaratnya benar, kode lewat jalan yang satu, kalau tidak, `else` lewat jalan yang lain. `===` mengecek apakah dua nilai sama.",
        },
        {
          title: "Kadang jalan, kadang tidak",
          prompt:
            "Cetak `Sold out` kalau stoknya habis. Kalau masih ada, jangan cetak apa-apa",
          cases: ["stock-nya 4"],
          hints: [
            "Baris ini tidak selalu jalan. Apa yang menentukannya?",
            "Stok habis artinya stock sama dengan satu angka tertentu",
            "Tulis if yang membandingkan stock dengan 0 memakai ===. Tidak perlu else",
          ],
        },
        {
          title: "Lulus atau ulang",
          prompt:
            "Nilai 70 ke atas dapat `Pass`. Di bawah itu dapat `Retry`. Cetak kata yang tepat",
          cases: ["score-nya 69", "score-nya 95"],
          hints: [
            "Ada dua jalan, dan score yang memilih",
            "Kalau pas 70, dapat Pass atau Retry? Pilih syarat yang benar untuk angka itu juga",
            "Pakai if dengan score >= 70, cetak Pass di dalamnya, dan cetak kata satunya di else",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang dicetak kode ini?",
          options: ["yes", "Tidak ada", "no"],
          why: "3 bukan 5, jadi yang jalan bagian else",
        },
      ],
    },
    arrays: {
      title: "Array",
      summary: "Simpan banyak nilai berderet",
      blocks: [
        {
          title: "Rak berisi nilai",
          body: "Array itu rak dengan slot bernomor, dan slot pertamanya 0, bukan 1. `.push` menaruh item baru di ujung, dan `.length` memberi tahu jumlah itemnya. `const` menyegel nama raknya, bukan isinya, jadi kamu tetap bisa menambah.",
        },
        {
          title: "Cari slotnya",
          question: "Apa yang dicetak kode ini?",
          options: ["green", "red", "blue"],
          why: "Slot mulai dari 0, jadi slot 1 itu item kedua",
        },
        {
          title: "Ikut antre",
          prompt:
            "Citra ikut antre di belakang semua orang. Ubah `queue` supaya dia ada di dalamnya",
          cases: ["antreannya masih kosong"],
          hints: [
            "Antreannya sebuah array, dan array bisa bertambah setelah dibuat",
            "Langkah bacaan menaruh mango di ujung rak. Caranya sama di sini",
            "Panggil push di queue, dengan namanya sebagai teks di dalam kurung",
          ],
        },
        {
          title: "Ambil yang terakhir",
          prompt:
            "Cetak nama terakhir di daftar. Harus tetap benar berapa pun panjang daftarnya",
          cases: ["ada 5 nama", "cuma ada 1 nama"],
          hints: [
            "Slot mulai dari 0. Kalau ada 3 nama, slot terakhirnya nomor berapa?",
            "Nomor slot terakhir selalu satu lebih kecil dari jumlah namanya",
            "Tulis hitungan kecil di dalam kurung siku, pakai names.length",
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
          body: "Loop itu seperti kasir yang memindai belanjaan: ambil barang berikutnya, lakukan hal yang sama, ulangi sampai keranjangnya kosong. `for...of` memberimu item array satu per satu.",
        },
        {
          title: "Sapa semua tamu",
          prompt:
            "Sapa tiap tamu dengan `Hi`, masing-masing di barisnya sendiri, berapa pun jumlah tamunya",
          cases: ["yang datang Citra, Dodi, dan Eka"],
          hints: [
            "Kamu mau baris yang sama jalan sekali untuk tiap tamu",
            "Loop for...of memberimu satu tamu setiap putaran, dengan nama yang kamu pilih",
            "Loop guests, dan di dalamnya cetak Hi, lalu tamu yang sedang kamu pegang",
          ],
        },
        {
          title: "Hitung totalnya",
          prompt:
            "Jumlahkan semua harga di keranjang, supaya `total` sudah benar saat dicetak",
          cases: ["harganya 7 dan 3", "keranjangnya kosong"],
          hints: [
            "total mulai dari 0 dan harus bertambah di tiap harga",
            "Datangi tiap harga dengan loop, dan ubah total di dalam loop",
            "Di dalam loop, masukkan total ditambah harga ini kembali ke total",
          ],
        },
        {
          title: "Hitung sebagian saja",
          prompt:
            "Hitung ada berapa nilai yang 70 ke atas, supaya `passed` sudah benar saat dicetak",
          cases: ["semuanya lulus", "tidak ada yang lulus"],
          hints: [
            "Kamu menghitung ada berapa, bukan menjumlahkan nilainya. Kapan hitungannya bertambah?",
            "Taruh keputusan di dalam loop: lihat tiap nilai, dan ubah passed cuma saat perlu",
            "Loop scores. Kalau yang kamu pegang 70 ke atas, passed bertambah 1",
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
          body: "Function itu resep: tulis langkahnya sekali, lalu masak dengan bahan yang berbeda-beda. Bahannya disebut parameter, dan `return` menyerahkan masakan jadinya.",
        },
        {
          title: "Serahkan hasilnya",
          prompt:
            "Tulis isi `area`, supaya dia mengembalikan luas persegi panjang",
          cases: ["dipanggil dengan 5 dan 2"],
          hints: [
            "Mencetak cuma menampilkan nilai. Resep harus menyerahkannya ke yang memanggil",
            "Luas itu satu sisi dikali sisi lainnya. Nama bahannya sudah ada di baris atas",
            "Mulai dengan kata yang menyerahkan nilai, lalu width dikali height",
          ],
        },
        {
          title: "Resep yang memilih",
          prompt:
            "Anak di bawah 12 tahun bayar 20, yang lain bayar 50. Tulis isi `ticket`, supaya dia mengembalikan harganya",
          cases: ["umurnya pas 12", "umurnya 11"],
          hints: [
            "Jawabannya bergantung pada age, jadi resepnya harus memilih dulu",
            "Satu function boleh punya lebih dari satu return. Dia berhenti di return pertama yang tercapai",
            "Cek apakah age di bawah 12 dan return satu harga di situ. Setelah itu, return harga yang lain",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang dicetak kode ini?",
          options: ["Hi, name", "Hi, Budi", "greet"],
          why: '"Budi" masuk sebagai name, jadi bagian kosongnya terisi Budi',
        },
      ],
    },
    "checkpoint-basic": {
      title: "Struk warung",
      summary: "Jumlahkan belanjaan, potong diskon, lalu cetak",
      blocks: [
        {
          title: "Warung camilan Ana",
          body: "Ana menghitung tiap pesanan dengan tangan, dan kalau lagi ramai sering salah. Dia mau struk yang menghitung sendiri: jumlahkan harganya, potong diskon untuk pesanan besar, lalu cetak tiap barisnya. Kamu membuatnya bagian demi bagian.",
        },
        {
          title: "Jumlahkan",
          prompt:
            "Tulis isi `total`, supaya mengembalikan jumlah harga dari pesanan apa pun",
          cases: ["pesanannya cuma satu barang", "belum ada yang dipesan"],
          hints: [
            "Kamu butuh sesuatu yang mulai dari nol dan bertambah di tiap harga",
            "Itu berarti satu variabel, loop yang mengubahnya, dan satu baris terakhir yang mengembalikannya",
            "Mulai sum dari 0 sebelum loop, tambahkan tiap harga di dalamnya, lalu return sum setelahnya",
          ],
        },
        {
          title: "Diskon",
          prompt:
            "Pesanan 50 ke atas dapat potongan 10. Tulis isi `toPay`, dan biarkan `total` yang menjumlahkan",
          cases: ["ada yang beli satu barang seharga 100", "pesanannya kosong"],
          hints: [
            "Cari tahu dulu berapa harga pesanannya, baru putuskan",
            "Kamu bisa memanggil total di dalam toPay dan menyimpan jawabannya di variabel. Kalau pas 50, dapat diskon atau tidak?",
            "Simpan total(prices) di const. Kalau 50 atau lebih, return nilainya dikurangi 10. Setelah if, return apa adanya",
          ],
        },
        {
          title: "Cetak struknya",
          prompt:
            "Cetak satu baris untuk tiap harga, bernomor mulai dari 1, lalu baris terakhir berisi yang harus dibayar. Tulisan di struknya `To pay`",
          cases: ["pesanannya 5, 12, dan 3"],
          hints: [
            "Loop memberimu harganya, tapi bukan nomornya. Siapa yang menghitung?",
            "Simpan nomor baris di variabel. Baris terakhir cuma dicetak sekali, jadi letaknya di mana?",
            "Mulai line dari 1, cetak bersama harganya di template string, lalu tambah 1. Setelah loop, cetak To pay: dan toPay(prices)",
          ],
        },
        {
          title: "Diubah teman",
          question:
            "Seorang teman membuat sum di `total` dengan const, bukan let. Apa yang terjadi pada pesanan 12, 8, 5?",
          options: ["Hasilnya tetap 25", "Hasilnya 0", "Berhenti dengan error"],
          why: "Harga pertama saja sudah mencoba mengisi ulang kotak yang disegel",
        },
      ],
    },
  },
}
