import type { LessonTexts } from "@/lessons/all"

export const testing: LessonTexts["paths"]["testing"] = {
  title: "Testing",
  summary: "Tulis test yang menangkap kesalahan sebelum pengguna menemukannya",
  levels: {
    basic: {
      goal: "menulis test yang menangkap kesalahan sungguhan, dan tahu mana yang tidak akan pernah menangkap apa-apa",
      needs: "JavaScript Menengah",
    },
  },
  lessons: {
    "first-test": {
      title: "Kode yang mengecek kode",
      summary:
        "Bilang apa yang harusnya terjadi dan biarkan komputer membandingkan",
      blocks: [
        {
          title: "Truk dulu sebelum orang banyak",
          body: "Sebelum jembatan baru dibuka, truk berat disuruh lewat dulu sambil diperhatikan. Test melakukan itu untuk kode. Dia memanggil function dengan sesuatu yang jawabannya sudah kamu tahu. `expect` menerima apa yang kamu dapat, dan `toBe` bilang harusnya apa. Jalankan test-mu setelah tiap perubahan, dan kamu yang pertama tahu kalau ada yang rusak.",
          code: '// Vitest itu alat untuk menjalankan test\nimport { expect, test } from "vitest"\nimport { total } from "./total.js"\n\ntest("adds up two prices", () => {\n  expect(total([8, 15])).toBe(23)\n})',
        },
        {
          title: "Test pertamamu",
          prompt:
            "Pesanan mulai dari 50 gratis ongkir, yang lain bayar 5. Tulis satu test: pesanan 80 gratis ongkir. Nama di dalam kutipnya terserah kamu",
          copies: ["semua pesanan bayar 5"],
          hints: [
            "Test punya nama dan sebuah function. Di dalam function itu kamu membandingkan yang kamu dapat dengan yang seharusnya",
            "Test di langkah bacaan bentuknya sama. Di sini function apa yang dipanggil, dengan apa, dan harusnya keluar apa?",
            'test("...", () => { }), dan di dalamnya: expect(shipping(80)).toBe(0)',
          ],
        },
        {
          title: "Siapa yang salah di sini",
          question:
            "Test ini gagal dengan pesan: Harusnya 24, dapatnya 23. Apa yang kamu lakukan?",
          options: [
            "Perbaiki total, karena test yang menentukan mana yang benar",
            "Perbaiki test-nya, karena 8 dan 15 jadi 23",
            "Jalankan lagi sampai lolos",
          ],
          why: "Test merah cuma bilang bahwa kode dan test-nya tidak sepakat. Cari tahu sendiri mana yang salah. Jangan pernah mengganti angkanya cuma supaya hijau",
        },
        {
          title: "Separuh yang lain",
          prompt:
            "Sekarang orang bisa saja menggratiskan ongkir semua pesanan, dan test-mu tetap hijau. Tulis test yang memastikan kedua jenis pesanan membayar jumlah yang benar",
          copies: [
            "semua pesanan gratis ongkir",
            "semua pesanan bayar 5",
            "pesanan kecil bayar 15",
          ],
          hints: [
            "Function ini bisa memberi dua jawaban. Apakah masing-masing sudah ada test-nya?",
            "Dua test, masing-masing dengan namanya sendiri. Satu pesanan di atas 50 dan satu di bawahnya",
            "Satu test mengharapkan shipping(80) jadi 0, yang lain mengharapkan shipping(20) jadi 5",
          ],
        },
        {
          title: "Jam tiga pagi",
          question:
            "Test-nya jalan tiap malam. Jam tiga pagi ada satu yang merah, dan yang kamu lihat cuma namanya. Nama mana yang paling membantumu?",
          options: [
            "ongkir jalan dengan benar",
            "test ongkir 3",
            "memanggil shipping dengan 50",
            "pesanan 50 gratis ongkir",
          ],
          why: "Nama ini bilang apa yang harusnya benar, jadi kamu langsung tahu apa yang sudah tidak benar. Yang ketiga bilang apa yang dilakukan test-nya, tapi tidak bilang harusnya keluar apa",
        },
      ],
    },
    "see-it-fail": {
      title: "Lihat dia gagal dulu",
      summary: "Test yang tidak bisa gagal tidak membuktikan apa-apa",
      blocks: [
        {
          title: "Lampu yang tetap hijau",
          body: "Lampu di sebelah jembatan hijau selama jembatannya aman. Suatu malam jembatannya ambruk ke sungai, dan lampunya tetap hijau. Ternyata tidak pernah ada yang mencolokkannya. Test bisa seperti lampu itu. Jadi rusak kodenya dengan sengaja, sekali saja, dan lihat test-mu jadi merah. Setelah itu, hijaunya baru ada artinya.",
        },
        {
          title: "Dibandingkan dengan apa",
          question: "`total` rusak dan selalu memberi 0. Apa kata test ini?",
          options: ["Gagal, 0 bukan 23", "Lolos", "Error, sum ada dua kali"],
          why: "Dia membandingkan jawaban dengan jawaban itu sendiri, dan itu selalu sama. Hasil yang seharusnya harus datang darimu, bukan dari kode yang sedang kamu test",
        },
        {
          title: "Siapa yang sadar",
          question:
            "Ada yang sengaja merusak `total`: harga terakhir dilupakan. Test mana yang sadar?",
          groups: ["Jadi merah", "Tetap hijau"],
          items: [
            {
              text: "`expect(total([8, 15])).toBe(23)`",
              why: "Dia mendapat 8, padahal harusnya 23",
            },
            {
              text: "`expect(total([8, 15]) === 23)`",
              why: "Tidak ada apa-apa di belakang expect. Dia menerima false, dan tidak ada yang menyuruhnya membandingkan",
            },
            {
              text: "`expect(total([])).toBe(0)`",
              why: "Di daftar kosong tidak ada harga terakhir yang bisa dilupakan, jadi 0 masih benar",
            },
            {
              text: "`expect(total([5])).toBe(5)`",
              why: "Harga satu-satunya sekaligus yang terakhir, jadi hasilnya 0",
            },
            {
              text: "`expect(total([8, 15])).toBeGreaterThan(0)`",
              why: "8 juga lebih dari 0. Yang dicek memang benar, tapi bukan hal yang penting",
            },
            {
              text: "`expect(total([1, 1, 1])).toBe(3)`",
              why: "Dia menjumlahkan dua di antaranya dan mendapat 2",
            },
          ],
          hint: "Hitung apa yang diberikan total yang rusak untuk tiap kartu. Apakah itu masih cocok dengan yang diminta test-nya?",
        },
        {
          title: "Pilih angkamu",
          prompt:
            "Member dapat potongan 10 persen, yang lain bayar penuh. Tulis test-nya. Pikirkan bagaimana orang bisa salah membuatnya, dan pilih jumlah yang akan menunjukkannya",
          copies: [
            "tidak ada yang dapat potongan",
            "semua orang dapat potongan 10 persen",
            "potongan member 10, bukan 10 persen",
          ],
          hints: [
            "Ada dua jenis pelanggan, jadi ada dua hal yang dicek",
            "Adakah jumlah yang potongannya sama, baik 10 maupun 10 persen? Test dengan jumlah itu tidak bisa membedakannya",
            "Jangan pakai 100. Harapkan toPay(200, true) jadi 180, dan toPay(200, false) jadi 200",
          ],
        },
        {
          title: "Baris yang tidak dicari siapa pun",
          question:
            "Kamu tidak sengaja menghapus satu baris di kode diskon. Semua 200 test tetap lolos. Rekan setim bilang: bagus, berarti baris itu tidak perlu. Apa jawabanmu, dan apa yang kamu lakukan setelah itu?",
          sample:
            "Hijau tidak berarti barisnya tidak berguna, cuma berarti tidak satu pun dari 200 test itu melihat apa yang dia kerjakan. Aku akan mencari tahu baris itu untuk apa, dan menulis test untuk itu. Tanpa baris itu, test-nya harus merah. Lalu aku kembalikan barisnya dan test-nya jadi hijau. Kalau tidak ada yang tahu baris itu untuk apa, termasuk yang menulisnya, baru kita bicarakan apakah boleh dihapus.",
        },
      ],
    },
    compare: {
      title: "Bandingkan isinya",
      summary: "Test untuk daftar, object, dan error",
      blocks: [
        {
          title: "Sama atau cuma mirip",
          body: "`toBe` bertanya: apakah ini benar-benar hal yang itu juga? Untuk angka atau teks, itu yang kamu mau. Tapi dua daftar dengan isi yang sama tetap dua daftar, seperti dua rumah yang mirip. `toEqual` masuk ke dalam dan membandingkan tiap ruangan. Untuk error, beri `expect` sebuah function. Dia memanggilnya sendiri, jadi dia bisa menangkap yang keluar.",
          code: 'expect([1, 2]).toBe([1, 2]) // gagal\nexpect([1, 2]).toEqual([1, 2]) // lolos\n\n// ship berhenti dengan error\nexpect(() => ship([])).toThrow("Empty")',
        },
        {
          title: "Yang ada di rak",
          prompt:
            "`inStock` memberi nama semua barang yang masih bisa dibeli, dengan urutan yang sama. Tulis test dengan beberapa produk buatanmu sendiri, supaya tidak ada kesalahan yang lolos",
          copies: [
            "sama, tapi pakai loop",
            "yang sudah habis juga ada di daftar",
            "yang keluar produknya, bukan namanya",
            "urutannya terbalik",
          ],
          hints: [
            "Yang keluar itu daftar. Yang mana dari keduanya yang membandingkan isinya?",
            "Dengan satu produk kamu tidak bisa melihat urutannya, dan tanpa yang habis kamu tidak tahu apakah dia dibuang",
            "Buat tiga produk, satu dengan stock 0. Panggil inStock dengan itu dan pakai toEqual dengan nama dua yang lain",
          ],
        },
        {
          title: "Padahal memang error",
          question:
            "`ship` berhenti dengan error Empty order, dan memang harusnya begitu. Tapi test ini merah. Kenapa?",
          options: [
            "toThrow tidak menerima teks",
            "Error-nya datang sebelum expect sempat melakukan apa pun",
            "Test-nya butuh try dan catch",
          ],
          why: "JavaScript mengerjakan ship([]) duluan, dan error-nya langsung menghentikan test. Serahkan function saja, expect(() => ship([])), dan toThrow memanggilnya saat dia siap menangkap",
        },
        {
          title: "Uangnya kurang",
          prompt:
            "`withdraw` mengembalikan sisa uang di rekening. Kalau yang diminta lebih dari yang ada, dia berhenti dengan `Not enough money`. Tulis test untuk keduanya, dan cek juga isi pesannya",
          copies: [
            "rekeningnya jadi minus tanpa peringatan",
            "selalu berhenti, juga kalau uangnya cukup",
            "pesan error-nya cuma Error 17",
          ],
          hints: [
            "Satu test untuk yang berjalan lancar, satu untuk yang tidak",
            "Untuk yang kedua, expect yang harus memanggilnya. Dan tanpa teks, toThrow puas dengan error apa pun",
            'Harapkan withdraw(100, 30) jadi 70. Lalu expect(() => withdraw(100, 130)).toThrow("Not enough money")',
          ],
        },
        {
          title: "Sepuluh sen dan dua puluh sen",
          question: "Apa kata test ini?",
          options: [
            "Gagal, jumlahnya tidak persis 0.3",
            "Lolos",
            "Error, toBe cuma menerima bilangan bulat",
          ],
          why: "Komputer tidak bisa menyimpan 0.1 dengan persis, jadi jumlahnya 0.30000000000000004. Untuk hasil pengukuran ada toBeCloseTo(0.3). Untuk uang, hitung dalam sen bulat, dan ini tidak pernah terjadi",
        },
      ],
    },
    edges: {
      title: "Lihat di batasnya",
      summary: "Kesalahan tinggal di nol, satu, dan batas",
      blocks: [
        {
          title: "Pas sepuluh ton",
          body: "Rambunya bilang: paling berat 10 ton. Mobil kecil jelas boleh, truk 30 ton jelas tidak. Yang menarik itu truk yang pas 10. Di situ juga kode biasanya salah, dengan `>` padahal maksudnya `>=`. Jadi pilih nilaimu di batasnya: tidak ada, satu, pas di batas, dan tepat di sebelahnya.",
        },
        {
          title: "Satu kali coba",
          question:
            "Harusnya gratis ongkir mulai dari 50. Kamu cuma boleh mencoba satu pesanan. Total berapa yang menunjukkan kesalahannya?",
          options: ["0", "49", "50", "51"],
          why: "49 dan 51 hasilnya benar dengan > maupun >=. Cuma yang pas 50 yang membedakannya, dan itu harusnya gratis",
        },
        {
          title: "Gelas kesepuluh",
          prompt:
            "Satu gelas harganya 10. Mulai 10 gelas, tiap gelas jadi 8. Ada empat salinan rusak yang menunggu, masing-masing salah di tempat yang berbeda. Tulis test yang menemukan keempatnya",
          copies: [
            "yang pas 10 gelas masih kena harga 10",
            "9 gelas sudah dapat harga 8",
            "nol gelas harganya 10",
            "cuma gelas setelah yang kesembilan yang lebih murah",
          ],
          hints: [
            "Di mana harganya berubah? Dan pesanan paling kecil itu berapa?",
            "Test tepat di perubahannya dan tepat sebelumnya. Lalu satu untuk yang tidak pesan apa-apa",
            "Harapkan cost(0) jadi 0, cost(9) jadi 90, dan cost(10) jadi 80",
          ],
        },
        {
          title: "Satu test untuk banyak nilai",
          body: "Batas datangnya beramai-ramai, dan menyalin test lima kali itu membosankan. `test.each` menerima daftar, dan menjalankan test-nya sekali untuk tiap baris. Di namanya, tiap `%i` diisi angka berikutnya. Kalau ada yang gagal, namanya bilang baris yang mana.",
          code: 'test.each([\n  [49, 5],\n  [50, 0],\n])("%i pays %i", (total, pays) => {\n  expect(shipping(total)).toBe(pays)\n})\n\n// Dua test: 49 pays 5, dan 50 pays 0',
        },
        {
          title: "Halaman terakhir",
          prompt:
            "Toko menampilkan 10 produk per halaman, dan `pages` bilang butuh berapa halaman. Temukan semua kesalahannya dengan test-mu. Satu test dengan banyak baris atau beberapa test terpisah, terserah kamu",
          copies: [
            "sama, tapi dihitung halaman demi halaman",
            "10 produk butuh 2 halaman",
            "produk ke-11 tidak dapat halaman",
            "toko kosong punya satu halaman",
            "satu produk saja tidak dapat halaman",
          ],
          hints: [
            "Kapan halaman baru dimulai? Lihat di kedua sisinya",
            "Tidak ada, beberapa, pas satu halaman penuh, dan lebih satu dari itu",
            "Harapkan 0 produk butuh 0 halaman, 1 butuh 1, 10 butuh 1, dan 11 butuh 2",
          ],
        },
        {
          title: "Yang dicoba pertama kali",
          question:
            "Rekan setim membuat pencarian yang menampilkan hasil pertama dengan huruf besar. Kamu dapat jatah satu test. Mana yang paling mungkin menemukan kesalahan?",
          options: [
            "Mencari tea, yang menemukan tiga produk",
            "Pencarian yang sama dua kali berturut-turut",
            "Pencarian yang tidak menemukan apa-apa",
          ],
          why: "Semua orang mencoba pencarian biasa selagi membuatnya, jadi itu pasti jalan. Kalau tidak ada yang ketemu, tidak ada hasil pertama, dan kode yang tetap mengambilnya akan rusak",
        },
      ],
    },
    covered: {
      title: "Semua baris sudah jalan",
      summary: "Apa yang bisa dan tidak bisa dikatakan laporan coverage",
      blocks: [
        {
          title: "Tutup mata di tiap papan",
          body: "Laporan coverage menghitung baris mana yang jalan selama test-mu. Bayangkan pengawas yang menyeberangi jembatan dengan mata tertutup. Semua papan sudah dia injak, jadi laporannya 100%. Papan yang longgar tidak pernah dia lihat. Laporan seperti itu berguna untuk satu hal: menunjukkan papan yang belum pernah diinjak. Dia tidak bisa bilang bahwa ada yang melihat.",
          code: "File         Baris  Belum jalan\nshipping.js   100%\nrefund.js      40%  baris 8 sampai 21",
        },
        {
          title: "Hijau semua dan lengkap",
          question:
            "Tokonya menjanjikan gratis ongkir mulai dari 50. Kedua test lolos, dan semua baris sudah jalan. Masih adakah kesalahan?",
          options: [
            "Ada, pesanan yang pas 50 bayar 5",
            "Tidak, dengan 100% semua kemungkinan sudah dicoba",
            "Tidak, kalau ada pasti salah satu test merah",
          ],
          why: "Kedua jalannya sudah dilewati, tapi tidak ada yang berdiri di titik cabangnya. Coverage menghitung baris, bukan nilai yang kamu coba di situ",
        },
        {
          title: "Buka matamu",
          prompt:
            "Kode `TEA10` memotong 10, dan tidak ada yang bayar kurang dari 0. Test di atas kodemu menjalankan semua baris, jadi laporannya 100%, padahal dia tidak mengecek apa-apa. Tambahkan test yang benar-benar melihat",
          copies: [
            "TEA10 tidak memotong apa-apa",
            "kode apa pun memotong 10",
            "dengan TEA10, pesanan murah jadi minus",
          ],
          hints: [
            "Ada tiga hal yang dijanjikan di sini. Apakah masing-masing ada yang mengecek?",
            "Kode yang benar, kode yang salah, dan total yang lebih kecil dari potongannya",
            'Harapkan withCode(50, "TEA10") jadi 40, withCode(50, "CAKE") jadi 50, dan withCode(5, "TEA10") jadi 0',
          ],
        },
        {
          title: "Yang terlihat di laporan",
          question: "Apakah laporan coverage akan membuatmu menemukan ini?",
          groups: ["Ada di laporan", "Dia tidak tahu"],
          items: [
            {
              text: "Tidak ada test yang pernah menjalankan kode pengembalian uang",
              why: "Baris-baris itu tidak pernah jalan, dan memang itu yang dia hitung",
            },
            {
              text: "Sebuah test memanggil `total` dan tidak pernah melihat jawabannya",
              why: "Barisnya jalan. Ada yang membandingkan jawabannya atau tidak, itu tidak kelihatan dari hitungan baris",
            },
            {
              text: "Tokonya menjanjikan bungkus kado, dan belum ada yang membuatnya",
              why: "Kode yang belum ada tidak punya baris untuk dihitung",
            },
            {
              text: "Isi sebuah `catch` belum pernah dicoba",
              why: "Di semua test tidak ada yang gagal, jadi baris di dalamnya tidak pernah jalan",
            },
            {
              text: "Sebuah `if` memakai `>` padahal maksudnya `>=`, dan kedua jalannya sudah dilewati",
              why: "Semua baris jalan. Cuma satu nilai yang membedakannya yang belum pernah dicoba",
            },
          ],
          hint: "Yang dia tahu cuma baris mana yang jalan. Apakah itu cukup untuk menemukan yang ini?",
        },
        {
          title: "Bos minta 100%",
          question:
            "Ada aturan baru: kode dengan coverage di bawah 100% tidak boleh di-merge. Kata bosmu, itu artinya tidak akan ada bug lagi. Apa yang akan dilakukan orang untuk mencapai angka itu, dan apa usulmu sebagai gantinya?",
          sample:
            "Orang akan menulis test yang memanggil semuanya dan tidak mengecek apa-apa, karena itu cara tercepat ke 100%. Angkanya kelihatan bagus dan tidak menangkap apa pun yang baru. Aku tetap akan melihat laporannya, tapi untuk mencari kode penting yang belum pernah dijalankan test, seperti pembayaran atau pengembalian uang. Dan untuk kode yang paling penting aku akan bertanya satu hal: kalau baris ini kurusak, adakah test yang jadi merah? Itu memberi tahu lebih banyak daripada persentase.",
        },
      ],
    },
    behavior: {
      title: "Test apa yang dikerjakan",
      summary: "Simpan test yang tetap benar setelah kodenya ditulis ulang",
      blocks: [
        {
          title: "Truk tidak menghitung papan",
          body: "Tahun depan jembatan kayunya diganti baja. Truknya tetap bisa lewat, jadi pemeriksaan itu tetap berguna. Pengawas yang mencatat 40 papan sekarang bilang jembatan barunya salah. Test kode dengan cara dia dipakai: apa yang masuk, dan apa yang keluar. Setelah itu kamu bebas membangun ulang isinya, dan test-nya bilang apakah semuanya masih jalan.",
          code: '// Menghitung papan\nexpect(cart.items.length).toBe(1)\n\n// Lewat di atasnya\ncart.add("tea", 8)\nexpect(cart.total()).toBe(8)',
        },
        {
          title: "Siap untuk keranjang baru",
          prompt:
            "Tiap pelanggan dapat keranjangnya sendiri. Minggu depan ada yang menulis ulang keranjang ini, dan `items` mungkin hilang atau bentuknya lain. Tulis test yang tetap benar setelah itu, dan yang menangkap keranjang yang salah menjumlahkan",
          copies: [
            "ditulis ulang supaya cuma menyimpan jumlahnya",
            "ditulis ulang supaya menghitung di dalam Map",
            "dua teh dihitung satu",
            "cuma barang terakhir yang dihitung",
            "semua keranjang berbagi satu daftar",
          ],
          hints: [
            "Apa yang dilakukan orang dengan keranjang, dan apa yang mau mereka tahu?",
            "Pakai add dan total saja. Masukkan beberapa barang, salah satunya dua kali. Dan bagaimana kamu bisa tahu kalau dua keranjang berbagi sesuatu?",
            "Cek bahwa total keranjang baru 0, juga setelah keranjang lain diisi. Dan bahwa tea, tea, dan cake menjumlahkan ketiga harganya",
          ],
        },
        {
          title: "Empat belas test merah",
          question:
            "Kamu menulis ulang isi sebuah file, dan 14 test jadi merah. Di aplikasinya semua tetap jalan, juga saat kamu coba sendiri. Apa yang dilihat test-test itu?",
          options: [
            "Yang dilihat pengguna, jadi pasti ada yang rusak di aplikasinya",
            "Cara kodenya dibangun, bukan apa yang dikerjakannya",
            "Terlalu sedikit, kalau tidak pasti hijau",
          ],
          why: "Mereka menghitung papan. Test seperti itu merah padahal tidak ada yang salah, dan lama-lama tidak ada yang percaya lagi. Lihat apa yang harusnya dikerjakan kodenya, dan tulis test untuk itu",
        },
        {
          title: "Setelah ditulis ulang",
          question:
            "Ada yang memberi `search` cara yang lebih cepat untuk mencari produk. Bagi pengguna tidak ada yang berubah. Test mana yang tetap hijau?",
          groups: ["Tetap hijau", "Jadi merah"],
          items: [
            {
              text: "Mencari tea memberi iced tea dan teapot",
              why: "Untuk inilah orang memakainya, dan ini sama seperti sebelumnya",
            },
            {
              text: "`search` memanggil `filter` tepat satu kali",
              why: "Cara yang lebih cepat mungkin tidak memakai filter sama sekali. Tidak ada yang pernah menjanjikan itu",
            },
            {
              text: "Mencari tanpa kata apa pun memberi daftar kosong",
              why: "Yang memanggilnya mengandalkan ini, apa pun yang terjadi di dalam",
            },
            {
              text: "Setelah mencari, isi `search.notes` ada satu",
              why: "Di situ dia menyimpan catatannya sendiri. Versi baru boleh menyimpannya di tempat lain",
            },
            {
              text: "Produk termurah muncul duluan, sesuai tulisan di halaman",
              why: "Urutan itu janji ke pengguna, jadi termasuk apa yang dikerjakannya",
            },
          ],
          hint: "Orang yang cuma memakainya, dan tidak pernah membuka file-nya, akan sadar tidak kalau ini berubah?",
        },
        {
          title: "Kata-kata baru tiap minggu",
          prompt:
            "Tim marketing mengganti kata-kata di struk ini tiap minggu. Nama dan jumlahnya harus selalu ada. Tulis test yang cuma peduli dengan dua hal itu. `toContain` mengecek apakah sesuatu ada di dalam teks",
          copies: [
            "dengan kata-kata yang lebih ramah",
            "dengan jumlahnya di depan",
            "jumlahnya tidak ada",
            "tertulis undefined di tempat namanya",
          ],
          hints: [
            "Kalau seluruh teksnya dibandingkan, test-mu merah begitu kata-katanya diganti",
            "Ada dua hal yang harus ada di situ, jadi cek satu per satu",
            'Simpan receipt("Ana", 40) di const, lalu cek dengan toContain bahwa "Ana" ada di situ, dan sekali lagi untuk "40"',
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Bug diskon",
      summary: "Tangkap bug dengan test, perbaiki, dan jangan biarkan kembali",
      blocks: [
        {
          title: "Dua pelanggan marah",
          body: "Toko Ana punya dua aturan. Mulai dari 100, pesanan dapat potongan 10. Setelah itu kartu hadiah memotong sebanyak isinya, tapi tidak ada yang bayar kurang dari 0. Kemarin ada yang pesanannya pas 100 dan membayar harga penuh. Ada juga yang pesanannya 5 dengan kartu hadiah 20, dan tokonya jadi berutang 15. Perbaiki untuk seterusnya.",
        },
        {
          title: "Tunjukkan kedua bug",
          prompt:
            "Jangan perbaiki apa pun dulu. Tulis test untuk dua keluhan itu, dengan jumlah yang harusnya dibayar kedua pelanggan. Sekarang test-nya harus merah, dan jadi hijau begitu kodenya benar",
          copies: [
            "kedua bug sudah diperbaiki",
            "cuma kartu hadiahnya yang diperbaiki",
            "cuma pesanan 100 yang diperbaiki",
          ],
          hints: [
            "Baca lagi kedua keluhannya. Apa yang masuk, dan harusnya keluar apa?",
            "Satu test untuk tiap keluhan. toPay menerima totalnya dan isi kartu hadiahnya",
            "Harapkan toPay(100, 0) jadi 90, dan toPay(5, 20) jadi 0",
          ],
        },
        {
          title: "Jadikan hijau",
          prompt:
            "Sekarang tulis `toPay` supaya semua test lolos. Aturannya: mulai dari 100 dapat potongan 10, lalu dipotong kartu hadiah, dan tidak ada yang bayar kurang dari 0",
          cases: [
            "pesanannya di bawah 100",
            "orang punya pesanan besar dan kartu hadiah",
          ],
          hints: [
            "Ada tiga aturan berurutan. Apakah urutannya berpengaruh?",
            "Potongan 10 melihat totalnya, sebelum kartu hadiah. Langkah terakhir memastikan hasilnya tidak di bawah 0. Dan apakah test-nya bisa melihat function-mu?",
            "Export toPay. Kurangi 10 kalau total >= 100, kurangi isi kartunya, dan kembalikan 0 kalau sisanya kurang dari itu",
          ],
        },
        {
          title: "Sebelum ditulis ulang lagi",
          prompt:
            "Bulan depan ada yang mau menulis ulang `toPay`. Tulis test yang dia butuhkan, supaya semua aturannya aman. Test-mu dijalankan di versi baru yang benar, dan di salinan dengan kesalahan yang tidak ditemukan dua test lama",
          copies: [
            "ditulis ulang dalam satu baris",
            "pesanan 99 juga dapat potongan 10",
            "potongan pesanan besar 10 persen, bukan 10",
            "kartu hadiahnya dipotong sebelum mengecek 100",
            "kalau dapat potongan, kartu hadiahnya tidak dihitung",
          ],
          hints: [
            "Dua test lama cuma kenal 100 dan 5. Pesanan mana lagi yang ada di batas, atau yang kena dua aturan sekaligus?",
            "Tepat di bawah 100. Pesanan yang hasilnya beda antara 10 dan 10 persen. Dan pesanan besar yang turun di bawah 100 karena kartu hadiah",
            "Coba 99 tanpa kartu, 200 tanpa kartu, 200 dengan kartu 50, dan 105 dengan kartu 10, di samping dua yang lama",
          ],
        },
        {
          title: "Kok bisa terjadi",
          question:
            "Kata Ana: laporannya bilang coverage 100% dan semua test hijau, tapi dua pelanggan tetap dapat harga yang salah. Kok bisa? Dan dari mana kamu tahu dua bug ini tidak akan kembali?",
          sample:
            "Laporannya cuma menghitung baris mana yang jalan. Semuanya memang jalan, tapi tidak ada test yang pernah mencoba pesanan yang pas 100, atau kartu hadiah yang lebih besar dari pesanannya, jadi tidak ada yang melihat hasilnya. Sekarang masing-masing punya test. Aku sudah melihat keduanya gagal dengan kode lama dan lolos dengan yang baru, jadi aku tahu test itu benar-benar melihat bug ini. Mereka jalan di tiap perubahan. Kalau ada yang membawa salah satunya kembali, test-nya merah sebelum pelanggan menemukannya.",
        },
      ],
    },
  },
}
