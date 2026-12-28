import type { LessonTexts } from "@/lessons/all"
import type { basic as english } from "@/lessons/paths/algorithms-basic"

type Slug = (typeof english)["lessons"][number]["slug"]

export const basic: Pick<LessonTexts["paths"]["algorithms"]["lessons"], Slug> =
  {
    "count-the-steps": {
      title: "Menghitung langkah",
      summary: "Mengukur banyaknya kerja kode tanpa memakai waktu",
      blocks: [
        {
          title: "Mengukur kerja kode dengan menghitung langkah",
          body: "Untuk setiap pesanan, sebuah toko mencari pelanggannya dengan menelusuri daftar pelanggan dari awal. Kalau pelanggannya cuma 10, itu cepat. Kalau sudah 100.000, nama yang harus dilihat jauh lebih banyak, jadi halamannya lambat.\n\nMengukurnya dengan detik kurang pas, karena kode yang sama butuh waktu lebih lama di HP lama daripada di laptop baru. Jadi programmer menghitung langkah. Satu langkah adalah satu kerja kecil, misalnya melihat satu nama, dan jumlah langkahnya sama di perangkat apa pun.\n\nDi gambar ini, semutnya adalah kodemu dan kendinya adalah isi daftar. Dia mencari madu, dan setiap kendi yang dia buka dihitung satu langkah.",
        },
        {
          title: "Hitung nama yang dilihat",
          prompt:
            "`stepsTo` mengembalikan berapa nama yang dilihat loop-nya sampai ketemu `wanted`, dan `wanted` sendiri ikut dihitung. Tulis isi loop-nya: hitung namanya, lalu berhenti kalau itu nama yang dicari. `return` langsung menghentikan loop dan function-nya",
          cases: ["nama pertama yang dicari", "namanya tidak ada di daftar"],
          hints: [
            "Untuk setiap nama ada dua hal yang terjadi: namanya dihitung, dan dicek apakah itu yang dicari",
            "Nama yang dicari juga dihitung satu langkah. Jadi mana yang harus duluan, menghitung atau mengecek?",
            "Tambah steps dengan 1. Setelah itu, kalau name sama dengan wanted, return steps",
          ],
        },
        {
          title: "Mencari nama yang tidak ada",
          question:
            "Toko ini punya 100.000 pelanggan, dan urutannya acak. Kamu mencari Zoe, yang belum pernah belanja. Berapa nama yang dilihat loop-mu?",
          options: [
            "Cuma beberapa, karena cepat ketahuan kalau dia tidak ada",
            "Sekitar 50.000, karena rata-rata orang ketemu di tengah",
            "Semuanya, 100.000",
          ],
          why: "Karena urutannya acak, bisa saja Zoe ada di urutan paling akhir. Loop-mu baru tahu dia tidak ada setelah melihat semua 100.000 nama. Ini namanya kasus terburuk (worst case): jumlah langkah paling banyak yang mungkin dibutuhkan. Biasanya kasus ini yang dihitung, karena di situ halamannya paling lambat",
        },
        {
          title: "Pencarian yang sama di dua perangkat",
          question:
            "Ana dan Budi menjalankan pencarian yang sama di daftar yang sama. Laptop Ana butuh 4 milidetik, HP lama Budi butuh 90. Apa yang pasti benar?",
          options: [
            "Jumlah langkah keduanya sama",
            "HP Budi butuh lebih banyak langkah",
            "Laptop Ana bisa melompati sebagian namanya",
          ],
          why: "Kode dan daftarnya sama, jadi jumlah langkahnya juga sama. HP Budi cuma butuh waktu lebih lama untuk setiap langkah. Jadi bedanya berasal dari perangkatnya, bukan dari kodenya",
        },
        {
          title: "Tugas mana yang langkahnya bertambah",
          question:
            "Array-mu makin panjang setiap hari. Tugas mana yang langkahnya ikut bertambah karena itu?",
          groups: ["Tetap sama", "Ikut bertambah"],
          items: [
            {
              text: "Cetak nama terakhir, pakai `names[names.length - 1]`",
              why: "Kamu tahu nomor slotnya, jadi kodenya langsung ke sana tanpa melihat nama yang lain",
            },
            {
              text: "Cari harga termurah di toko",
              why: "Harga termurah bisa ada di slot mana saja, jadi kodenya harus melihat semua harga",
            },
            {
              text: "Sebutkan jumlah pesanan yang masuk, pakai `orders.length`",
              why: "Array mencatat panjangnya sendiri, jadi tidak ada yang perlu dihitung lagi waktu kamu memintanya",
            },
            {
              text: "Taruh satu tamu di ujung pakai `push`",
              why: "Tamunya masuk ke slot kosong berikutnya, dan tamu yang lain tidak perlu digeser",
            },
            {
              text: "Pastikan tidak ada pesanan di atas 500",
              why: "Pesanan di atas 500 bisa ada di mana saja, jadi semuanya harus dicek sampai yang terakhir",
            },
          ],
          hint: "Apa tugas ini bisa selesai tanpa melihat isi yang lain?",
        },
      ],
    },
    "loop-in-a-loop": {
      title: "Loop di dalam loop",
      summary:
        "Lihat kenapa membandingkan semua dengan semua butuh banyak sekali langkah",
      blocks: [
        {
          title: "Nested loop membandingkan semua pasangan",
          body: "Kamu mau mencari foto yang tersimpan dua kali. Cara paling sederhana: bandingkan setiap foto dengan semua foto di daftar. Di kode, itu berarti loop di dalam loop, dan namanya nested loop. Loop luar mengambil satu foto, `a`. Lalu loop dalam menelusuri seluruh daftar, jadi `a` dibandingkan dengan setiap foto `b`.\n\nSatu putaran loop dalam itu satu langkah. Kalau fotonya 4, ada 4 putaran untuk masing-masing dari 4 foto itu: 4 × 4 = 16 langkah. Kalau fotonya 8, jadinya 8 × 8 = 64. Jadi daftar yang dua kali lebih panjang butuh kerja empat kali lipat.\n\nDi gambar ini, satu semut adalah satu putaran loop luar, dan satu lampu adalah satu langkah. Kode di bawah menghitung langkahnya untuk 3 foto.",
        },
        {
          title: "Cari teman yang sama",
          prompt:
            "Dua orang ingin tahu siapa saja teman mereka yang sama. Untuk setiap teman di `mine`, telusuri semua nama di `yours`. Kalau kedua namanya sama, masukkan nama itu ke `shared` dengan push",
          cases: ["tidak ada teman yang sama", "cuma teman terakhir yang sama"],
          hints: [
            "Ambil nama pertama dari mine, lalu bandingkan dengan setiap nama di yours. Setelah itu lakukan hal yang sama dengan nama berikutnya",
            "Itu nested loop. Kedua namanya cuma ada di loop dalam, jadi di situlah kamu membandingkannya",
            "Telusuri mine, dan di dalam loop itu telusuri yours. Kalau kedua namanya sama, push salah satunya ke shared",
          ],
        },
        {
          title: "Dua daftar yang panjangnya beda",
          question:
            "Sekarang kamu punya 300 teman, dan orang satunya punya 200. Berapa kali kode di dalam kedua loop itu jalan?",
          options: ["500 kali", "60.000 kali", "90.000 kali"],
          why: "Loop luar berputar 300 kali, dan setiap kali loop dalam menelusuri semua 200 nama. Jadi 300 × 200 = 60.000. Di nested loop, panjang kedua daftarnya dikalikan",
        },
        {
          title: "Putaran untuk total dan yang belum dibayar",
          question:
            "`orders` berisi 1.000 pesanan. Kalau dijumlah, kedua loop ini berputar berapa kali?",
          options: ["1.000.000", "1.000", "2.000"],
          why: "Loop kedua baru mulai setelah yang pertama selesai, jadi putarannya dijumlahkan: 1.000 + 1.000 = 2.000. Perkalian cuma dipakai kalau satu loop ada di dalam loop yang lain",
        },
        {
          title: "Hitung putaran sebuah laporan",
          prompt:
            "Sebuah laporan dibuat dari `n` pesanan. Pertama, semua pesanan ditelusuri satu kali untuk menghitung totalnya. Setelah itu, setiap pesanan dibandingkan dengan semua pesanan untuk mencari yang duplikat. Tulis isi `rounds`: kembalikan jumlah putaran keduanya. Hitung tanpa loop",
          cases: ["pesanannya cuma satu", "pesanannya 2.000"],
          hints: [
            "Laporannya punya dua bagian, dan bagian kedua baru mulai setelah yang pertama selesai",
            "Bagian pertama satu loop biasa, bagian kedua nested loop. Mana yang dikalikan? Lalu bagaimana kedua bagian itu digabung?",
            "Return n untuk totalnya, ditambah n kali n untuk mencari yang duplikat",
          ],
        },
      ],
    },
    "twice-the-data": {
      title: "Datanya dua kali lipat",
      summary:
        "Cari tahu jumlah langkahnya kalau daftarnya dua kali lebih panjang",
      blocks: [
        {
          title: "Bagaimana jumlah langkahnya bertambah",
          body: "Hari ini kodemu butuh 10.000 langkah. Angka itu saja belum memberi tahu apakah tahun depan masih cepat, waktu datanya sudah lebih banyak. Jadi lihat bagaimana langkahnya bertambah: kalau daftarnya dua kali lebih panjang, langkahnya jadi berapa kali lipat? Programmer menyebut ini time complexity.\n\nTabel ini menunjukkan tiga jenis kode. Mengambil data pertama selalu 1 langkah. Dengan satu loop, daftar yang dua kali lebih panjang butuh langkah dua kali lipat. Dengan nested loop jadi empat kali lipat, karena 200 × 200 itu empat kalinya 100 × 100.\n\nItu sebabnya nested loop bisa terasa cepat waktu daftarnya kecil, lalu jadi terlalu lambat waktu daftarnya memanjang.",
          table: {
            caption: "Jumlah langkah yang dibutuhkan kodenya",
            head: ["Yang dilakukan kodenya", "100 data", "200 data"],
            rows: [
              ["Ambil data pertama", "1", "1"],
              ["Satu loop menelusuri daftar", "100", "200"],
              ["Nested loop, bandingkan semua pasangan", "10.000", "40.000"],
            ],
          },
        },
        {
          title: "Perkirakan langkah untuk 400 pesanan",
          question:
            "Kamu tidak bisa melihat kodenya, cuma jumlah langkahnya: 5.000 untuk 100 pesanan dan 20.000 untuk 200 pesanan. Untuk 400 pesanan, kira-kira berapa langkah?",
          options: ["40.000", "80.000", "320.000"],
          why: "Waktu pesanannya naik dari 100 ke 200, langkahnya naik dari 5.000 ke 20.000, jadi empat kali lipat. Kalau pesanannya naik dua kali lipat lagi jadi 400, hal yang sama terjadi: 4 × 20.000 = 80.000",
        },
        {
          title: "Kalau daftarnya jadi dua kali lebih panjang",
          question:
            "Semua daftar di sini jadi dua kali lebih panjang. Jumlah langkahnya jadi bagaimana?",
          groups: ["Sama saja", "Dua kali", "Sekitar 4 kali"],
          items: [
            {
              text: "Telusuri semua pesanan untuk totalnya, lalu telusuri semuanya lagi untuk yang termahal",
              why: "Ini dua loop yang berurutan. Tiap loop jadi lebih panjang, tapi jumlah loop-nya tidak bertambah",
            },
            {
              text: "Bandingkan tiap foto dengan semua foto, untuk mencari yang duplikat",
              why: "Foto yang dibandingkan lebih banyak, dan tiap foto juga dibandingkan dengan lebih banyak foto",
            },
            {
              text: "Tampilkan sepuluh postingan pertama di feed",
              why: "Loop ini selalu berhenti setelah sepuluh postingan, sepanjang apa pun feed-nya",
            },
            {
              text: "Kirim satu pengingat ke tiap pelanggan",
              why: "Setiap pelanggan baru menambah satu pengingat. Kerja untuk pelanggan yang lain tidak berubah",
            },
            {
              text: "Setiap pemain di klub bertanding melawan semua pemain lain",
              why: "Pemainnya lebih banyak, dan tiap pemain juga harus melawan lebih banyak orang",
            },
            {
              text: "Tampilkan pesan terbaru, yang selalu ada di ujung array",
              why: "Kamu tahu nomor slotnya, jadi kodenya tidak perlu melihat pesan-pesan yang lama",
            },
          ],
          hint: "Coba hitung untuk daftar berisi 10, lalu untuk daftar berisi 20. Masing-masing butuh berapa langkah?",
        },
        {
          title: "Komputer yang lebih cepat membantu sejauh apa",
          question:
            "Halamanmu membandingkan setiap nama dengan semua nama. Untuk 10.000 nama, itu butuh satu detik. Kamu membeli komputer yang 100 kali lebih cepat. Berapa nama yang bisa dibandingkan dalam satu detik?",
          options: ["100.000", "1.000.000", "Tetap 10.000"],
          why: "Dalam satu detik, komputer baru itu sanggup melakukan 100 kali lebih banyak langkah. Tapi kalau namanya 10 kali lebih banyak, nested loop sudah butuh 10 × 10 = 100 kali lebih banyak langkah. Jadi komputer yang 100 kali lebih cepat cuma sanggup menangani 10 kali lebih banyak nama",
        },
        {
          title: "Perkirakan jumlah langkah berikutnya",
          prompt:
            "Seseorang menghitung langkah sebuah program dua kali: `first` untuk 100 data, dan `second` untuk 200 data. Di program ini, setiap kali datanya jadi dua kali lipat, langkahnya dikalikan dengan angka yang sama. Tulis isi `next`: kembalikan jumlah langkah untuk 400 data",
          cases: ["hitungannya tetap 3", "naiknya dari 50 ke 400"],
          hints: [
            "Hitungan kedua itu berapa kali lipat dari yang pertama? Dari 200 ke 400 data, hal yang sama terjadi sekali lagi",
            "Untuk tahu berapa kali lipatnya, bagi hitungan kedua dengan hitungan pertama",
            "Bagi second dengan first, lalu kalikan second dengan hasilnya",
          ],
        },
      ],
    },
    "hidden-loops": {
      title: "Loop yang tersembunyi",
      summary: "Lihat bagaimana satu includes bisa butuh banyak langkah",
      blocks: [
        {
          title: "Cara includes mencari di array",
          body: "`includes` memberi tahu apakah sebuah nilai ada di array. Kamu cuma menulis satu kata, tapi komputernya butuh banyak langkah. Isi array-nya dilihat satu per satu, sampai nilainya ketemu atau array-nya habis. Jadi di dalam `includes` ada loop, cuma loop itu tidak kelihatan di kodemu.\n\nDi kode di bawah, `budi` itu nama kedua, jadi pencariannya 2 langkah. `zoe` tidak ada di array, jadi ketiga namanya dilihat dulu sebelum jawabannya `false`.\n\nIni paling terasa kalau kamu memakai `includes` di dalam loop. Hasilnya jadi nested loop, padahal kamu cuma menulis satu `for`.",
          code: 'const names = ["ana", "budi", "eka"]\n\nconsole.log(names.includes("budi")) // true, 2 langkah\nconsole.log(names.includes("zoe")) // false, 3 langkah',
        },
        {
          title: "Cek apakah namanya masih bebas",
          prompt:
            "Seseorang memilih nama untuk akunnya. Tulis isi `isFree`: kembalikan `true` kalau nama itu belum ada di `taken`, dan `false` kalau sudah ada",
          cases: ["belum ada yang punya akun", "ada yang mau pakai nama ana"],
          hints: [
            "includes menjawab pertanyaan yang kebalikannya. Pertanyaan apa itu?",
            "includes memberi true kalau namanya sudah dipakai. JavaScript punya operator yang mengubah true jadi false, dan false jadi true",
            "Return tanda seru, dan tepat setelahnya taken.includes(name)",
          ],
        },
        {
          title: "Buang nama yang duplikat",
          prompt:
            "Ada orang yang mendaftar dua kali. Isi `result` dengan nama-nama dari `signups`, supaya setiap nama cuma ada satu kali, sesuai urutan mereka mendaftar",
          cases: ["ada satu orang yang mendaftar tiga kali"],
          hints: [
            "Telusuri pendaftarannya satu per satu, dan tambahkan nama cuma kalau nama itu masih baru",
            "Sebuah nama masih baru kalau belum ada di result. Pertanyaan ini hampir sama dengan soal sebelumnya",
            "Telusuri signups dengan loop. Kalau namanya belum ada di result, push ke result",
          ],
        },
        {
          title: "Hitung langkah di dalam includes",
          question:
            "Kode ini mengecek 1.000 email ke daftar berisi 5.000 alamat yang diblokir. Ternyata tidak ada email yang diblokir. `includes` butuh berapa langkah untuk semuanya?",
          options: ["5.000.000", "6.000", "25.000.000"],
          why: "Tidak ada email yang ada di daftar blokir, jadi setiap kali `includes` harus melihat semua 5.000 alamat. Loop-nya melakukan itu untuk 1.000 email, jadi 1.000 × 5.000 = 5.000.000 langkah",
        },
        {
          title: "Kenapa feed yang panjang jadi lambat",
          question:
            "Sebuah feed menambah 20 postingan setiap kali kamu scroll. Setelah itu kodenya menelusuri lagi seluruh feed, dan memakai `includes` supaya setiap postingan cuma ada satu kali. Awalnya lancar. Setelah lama scroll, halamannya macet sebentar di setiap scroll. Kenapa?",
          options: [
            "push butuh waktu lebih lama kalau array-nya makin panjang",
            "includes cuma sanggup untuk array yang pendek",
            "Kalau postingannya dua kali lipat, langkahnya jadi empat kali lipat",
          ],
          why: "Untuk setiap postingan, `includes` mencari di antara postingan sebelumnya. Dengan 100 postingan, itu rata-rata 50, jadi 100 × 50 = 5.000 langkah. Dengan 10.000 postingan jadi 10.000 × 5.000 = 50 juta, di setiap scroll. `push` bukan masalahnya, karena dia cuma mengisi slot kosong berikutnya",
        },
      ],
    },
    remember: {
      title: "Mencari cepat dengan Set",
      summary:
        "Mengecek dalam kira-kira satu langkah apakah sesuatu sudah pernah muncul",
      blocks: [
        {
          title: "Set menemukan nilai dalam kira-kira satu langkah",
          body: "`includes` makin lambat kalau array-nya makin panjang, karena isinya dilihat satu per satu. `Set` adalah kumpulan nilai yang dibuat khusus untuk mengecek apakah sebuah nilai ada di dalamnya. Set menghitung sebuah angka dari nilai itu sendiri, dan angka itu menunjukkan tempat nilainya disimpan. Jadi waktu mencari, cukup satu tempat itu yang dilihat. Kira-kira cukup satu langkah, sebanyak apa pun isinya.\n\n`new Set()` membuat Set kosong, `add` memasukkan nilai, dan `has` menjawab `true` atau `false`.\n\nDi gambar ini, penjaga mengecek apakah budi ada di dalam. Awalnya tamunya dicek satu per satu, seperti `includes`. Lalu ada papan dengan gantungan untuk setiap huruf, dan dia cukup melihat huruf b. Set juga begitu, tapi Set yang asli memakai seluruh nilainya, bukan cuma huruf pertamanya.",
        },
        {
          title: "Cari nama pertama yang muncul lagi",
          prompt:
            "`firstTwice` mengembalikan nama pertama yang muncul untuk kedua kalinya. Tulis isi loop-nya, dan pakai `seen` untuk mengingat nama yang sudah lewat. Telusuri `names` satu kali saja: kodemu juga dijalankan dengan 1.000 nama, dan kami menghitung berapa putaran dan pencarian yang dibutuhkan",
          cases: [
            "nama yang muncul lagi ada di urutan terakhir",
            "tidak ada nama yang muncul lagi",
          ],
          work: "1.000 nama",
          hints: [
            "Untuk setiap nama ada dua hal yang harus dilakukan: mengecek apakah nama itu sudah pernah lewat, dan mengingatnya untuk nanti",
            "Cek seen dulu. Kalau namanya kamu tambahkan sebelum dicek, semua nama akan kelihatan sudah pernah lewat",
            "Kalau namanya sudah ada di seen, return nama itu. Kalau belum, tambahkan namanya ke seen",
          ],
        },
        {
          title: "Buang yang duplikat dalam sekitar 1.000 langkah",
          prompt:
            "Tulis isi `once`: kembalikan setiap nama satu kali saja, sesuai urutan datangnya. Dengan `includes`, ini butuh 500.500 langkah untuk 1.000 nama. Kali ini harus sekitar 1.000",
          cases: ["ada nama yang muncul tiga kali"],
          work: "1.000 nama",
          hints: [
            "Loop-nya sama seperti tadi. Yang lambat itu caramu mengecek apakah sebuah nama sudah pernah lewat",
            "Kamu butuh dua hal: array untuk nama yang dikembalikan, dan Set untuk mengecek nama mana yang sudah lewat",
            "Buat Set baru. Untuk setiap nama: kalau belum ada di Set, push ke result. Lalu tambahkan namanya ke Set",
          ],
        },
        {
          title: "Biaya memakai Set",
          question:
            "Dengan `Set`, langkah kodemu turun dari 500.500 jadi sekitar 1.000. Apa ruginya?",
          options: [
            "Tidak ada, semuanya jadi lebih baik",
            "Memori, karena tiap nama sekarang disimpan di dua tempat",
            "Urutannya, karena namanya jadi acak",
          ],
          why: "Namanya sekarang ada di array dan di Set, jadi memori yang dipakai lebih banyak. Kalau namanya jutaan, itu bisa jadi masalah. Selain itu, mengecek Set sedikit lebih lama daripada melihat satu isi array, jadi untuk daftar yang pendek sekali Set tidak membantu",
        },
        {
          title: "Cari teman yang sama di daftar besar",
          prompt:
            "Dua orang masing-masing punya 1.000 teman. Dengan nested loop, mencari teman yang sama butuh sejuta langkah. Tulis isi `sharedFriends` supaya cukup beberapa ribu langkah, dengan urutan nama seperti di `mine`. `new Set(yours)` langsung membuat Set dari semua nama di sebuah array",
          cases: ["tidak ada teman yang sama"],
          work: "masing-masing 1.000 teman",
          hints: [
            "Untuk setiap nama dari 1.000 nama itu, yang dicek selalu sama: apa nama ini ada di daftar satunya? Buat pengecekan itu cepat dulu",
            "Membuat Set berarti menelusuri seluruh daftar satu kali. Jadi baris itu harus ada di mana, di dalam loop atau sebelumnya?",
            "Sebelum loop, buat Set dari yours. Lalu telusuri mine, dan push namanya kalau ada di Set",
          ],
        },
      ],
    },
    "repeat-until": {
      title: "Mengulang dengan while",
      summary: "Mengulang kode kalau kamu belum tahu butuh berapa putaran",
      blocks: [
        {
          title: "Loop while jalan selama syaratnya true",
          body: "Loop `for...of` berputar satu kali untuk setiap isi daftar. Kadang tidak ada daftarnya, dan kamu juga belum tahu butuh berapa putaran. Di situ kamu pakai `while`. Sebelum setiap putaran, `while` mengecek syarat di dalam tanda kurung. Kalau true, loop-nya jalan lagi. Kalau false, loop-nya berhenti.\n\nDi kode di bawah, seekor semut menemukan remah 64 gram, padahal dia cuma sanggup membawa 10 gram. Selama remahnya lebih berat dari 10, dia menggigitnya jadi setengah: 64, 32, 16, 8. Jadi 3 gigitan.\n\nKode di dalam loop harus mengubah sesuatu yang dicek di syaratnya, di sini `crumb`. Kalau tidak, syaratnya true terus dan loop-nya tidak pernah berhenti.",
        },
        {
          title: "Apa yang dicetak loop ini",
          question: "Apa yang terjadi kalau kode ini dijalankan?",
          options: [
            "Mencetak 3, 2, 1",
            "Mencetak 3 satu kali",
            "Mencetak 3 dan tidak pernah berhenti",
          ],
          why: "Tidak ada yang mengubah `left` di dalam loop, jadi nilainya tetap 3 dan `left > 0` selalu true. Loop-nya mencetak 3 terus-menerus. Loop `for...of` berhenti sendiri di akhir daftar, tapi loop `while` baru berhenti kalau kodemu membuat syaratnya false",
        },
        {
          title: "Hitung berapa kali angka bisa dibagi dua",
          prompt:
            "Tulis isi `halvings`. Function ini mengembalikan berapa kali `n` bisa dibagi dua sampai nilainya 1 atau kurang, jadi simpan hitungannya di `count`",
          cases: ["n-nya 1", "n-nya 100"],
          hints: [
            "Kamu tidak tahu butuh berapa putaran, cuma tahu kapan harus berhenti. Loop mana yang dibuat untuk itu?",
            "Syaratnya harus true selama kamu masih mau lanjut. Untuk nilai n berapa kamu masih harus membagi?",
            "Selama n lebih dari 1: bagi n dengan 2, dan tambah count dengan 1",
          ],
        },
        {
          title: "Sejuta bisa dibagi dua berapa kali",
          question:
            "Function-mu bilang 1.000 bisa dibagi dua sepuluh kali sampai jadi 1 atau kurang. Sejuta itu 1.000 kali lebih besar. Berapa kali sejuta bisa dibagi dua?",
          options: ["20 kali", "10.000 kali", "500.000 kali"],
          why: "Setelah dibagi dua sepuluh kali, sejuta tinggal sekitar 1.000. Dari situ tinggal sepuluh kali lagi, seperti yang sudah kamu hitung, jadi totalnya 20. Kalau angkanya dua kali lebih besar, kamu cuma perlu membaginya satu kali lebih banyak",
        },
        {
          title: "Kapan servernya tidak kuat lagi",
          prompt:
            "Sebuah aplikasi baru punya `users` pengguna, dan setiap bulan jumlahnya jadi dua kali lipat. Servernya paling banyak sanggup menampung `limit` orang. Tulis isi `monthsLeft`: hitung di `months` berapa bulan lagi sampai jumlahnya lebih dari itu. `<=` artinya kurang dari atau sama dengan",
          cases: [
            "jumlah penggunanya sempat pas sama dengan batasnya",
            "dari awal penggunanya sudah kebanyakan",
          ],
          hints: [
            "Satu putaran loop itu satu bulan. Apa yang berubah dalam sebulan, dan kapan kamu berhenti?",
            "Kalau jumlahnya pas sama dengan batasnya, servernya masih sanggup. Jadi untuk jumlah berapa loop-nya masih lanjut?",
            "Selama users kurang dari atau sama dengan limit: kalikan users dengan 2, dan tambah months dengan 1",
          ],
        },
      ],
    },
    "cut-in-half": {
      title: "Mencari dengan binary search",
      summary: "Menemukan satu di antara sejuta dalam sekitar 20 langkah",
      blocks: [
        {
          title: "Binary search membuang setengah daftar tiap kali",
          body: "Kalau daftarnya terurut, kamu tidak perlu mencari dari awal. Lihat dulu isi yang di tengah. Kalau itu terlalu kecil, semua yang sebelumnya juga pasti terlalu kecil, jadi setengah daftar itu bisa diabaikan. Lalu ulangi di setengah yang tersisa, sampai yang dicari ketemu. Cara ini namanya binary search.\n\nDi gambar ini, kendinya berjajar dari yang ringan sampai yang berat, dan semutnya mencari kendi 47 gram. Dia menemukannya setelah 4 kali lihat. Kalau mulai dari kendi pertama, dia butuh 11 kali.\n\nCara ini cuma bisa dipakai kalau daftarnya terurut. Di daftar yang acak, isi yang di tengah tidak memberi tahu apa-apa soal yang lain.",
        },
        {
          title: "Kapan binary search bisa dipakai",
          question: "Di daftar mana kamu bisa memakai binary search?",
          options: [
            "Pesan yang diurutkan menurut jam kirim, untuk mencari yang dikirim jam 3",
            "Pengguna yang diurutkan menurut waktu daftar, untuk mencari yang namanya Maya",
            "Foto yang diurutkan menurut tanggal, untuk mencari file terbesar",
          ],
          why: "Pesannya diurutkan menurut jam, dan yang kamu cari juga jam. Jadi pesan yang di tengah langsung memberi tahu apakah jam 3 ada sebelum atau sesudahnya. Penggunanya tidak diurutkan menurut nama, dan fotonya tidak diurutkan menurut ukuran, jadi di sana yang di tengah tidak memberi tahu setengah mana yang bisa diabaikan",
        },
        {
          title: "Cari slot yang di tengah",
          prompt:
            "`low` dan `high` adalah slot pertama dan terakhir dari bagian yang masih harus dicari. Buat const `mid` yang isinya slot di tengah keduanya. Tengahnya 0 dan 5 itu 2,5, tapi nomor slot harus bulat, jadi bulatkan ke bawah. `Math.floor(2.5)` hasilnya 2",
          cases: ["bagiannya dari slot 7 sampai slot 10", "tinggal satu slot"],
          hints: [
            "Tengah dari dua angka itu rata-ratanya",
            "Jumlahkan kedua angkanya, lalu bagi hasilnya dengan 2. Beri tanda kurung di penjumlahannya, supaya itu dihitung duluan",
            "Buat const bernama mid: Math.floor dari (low + high) / 2",
          ],
        },
        {
          title: "Abaikan setengah yang tidak mungkin",
          prompt:
            'Loop-nya jalan terus selama masih ada slot dari `low` sampai `high`. Nama yang di tengah bukan yang dicari. Geser `low` atau `high`, supaya yang tersisa cuma setengah yang masih mungkin berisi `wanted`. Semua namanya huruf kecil, jadi `<` membandingkannya menurut abjad: `"ana" < "budi"` itu true. Kodemu juga dijalankan dengan 1.000 nama, dan kami hitung berapa nama yang dicek kodemu',
          cases: ["yang dicari nama pertama", "yang dicari nama terakhir"],
          work: "1.000 nama",
          hints: [
            "Nama yang di tengah itu sebelum atau sesudah nama yang kamu cari? Dari situ kamu tahu setengah mana yang bisa diabaikan",
            "Nama yang di tengah sudah kamu lihat, jadi yang itu juga bisa diabaikan. Jadi low atau high pindah ke slot tepat di sebelahnya",
            "Kalau names[mid] < wanted, low jadi mid + 1. Kalau tidak, high jadi mid - 1",
          ],
        },
        {
          title: "Mencari satu kali di daftar yang acak",
          question:
            "Kamu punya 50.000 pesanan yang urutannya acak, dan perlu mencari satu pesanan, sekali saja. Cara mana yang butuh paling sedikit langkah?",
          options: [
            "Urutkan dulu, lalu pakai binary search",
            "Langsung pakai binary search, karena lebih cepat",
            "Telusuri dari awal",
          ],
          why: "Untuk mengurutkan, komputer harus melihat setiap pesanan paling tidak satu kali, dan itu saja sudah sebanyak menelusuri dari awal. Tanpa diurutkan, binary search bisa melewatkan pesanan yang kamu cari. Mengurutkan baru menguntungkan kalau kamu mencari di daftar yang sama berkali-kali, karena cukup diurutkan satu kali",
        },
        {
          title: "Cari rilis yang merusak aplikasi",
          prompt:
            "Aplikasimu rusak, padahal rilis 1 masih jalan. Semua rilis setelah rilis rusak yang pertama juga rusak. Mengetes satu rilis butuh sepuluh menit, jadi tes sesedikit mungkin. `isBroken` itu function yang sudah disediakan: panggil dengan nomor rilis, dan hasilnya `true` kalau rilis itu rusak. Lengkapi `firstBroken`: geser `low` atau `high`, supaya keduanya berakhir di rilis rusak yang pertama",
          cases: [
            "cuma rilis terakhir yang rusak",
            "rilis 2 yang pertama rusak",
          ],
          work: "1.000 rilis",
          hints: [
            "Misalkan rilis yang di tengah rusak. Rilis mana saja yang masih mungkin jadi rilis rusak yang pertama?",
            "Kalau yang di tengah rusak, bisa jadi justru itu yang pertama, jadi jangan diabaikan. Kalau masih jalan, tidak mungkin, jadi abaikan",
            "Kalau isBroken(mid), high jadi mid. Kalau tidak, low jadi mid + 1",
          ],
        },
      ],
    },
    "big-o": {
      title: "Big O",
      summary: "Nama yang dipakai programmer untuk pertumbuhan kerja kode",
      blocks: [
        {
          title: "Big O menunjukkan pertumbuhan langkah",
          body: "Big O adalah cara programmer menulis bagaimana jumlah langkah bertambah. `n` itu jumlah isi daftarnya. Kamu sudah ketemu empat jenisnya.\n\nO(1): langkahnya tetap, seperti `has` di Set. O(log n): `log n` itu kira-kira berapa kali n bisa dibagi dua, jadi daftar dua kali lipat cuma menambah satu langkah, seperti binary search. O(n): daftar dua kali lipat berarti langkah dua kali lipat, seperti satu loop. O(n²): n² artinya n × n, jadi daftar dua kali lipat berarti langkah empat kali lipat, seperti nested loop.\n\nDi gambar ini, setiap tangga adalah satu jenis, dan satu anak tangga adalah satu langkah. Gandakan daftarnya, lalu lihat mana yang jadi jauh lebih dalam.",
        },
        {
          title: "Cocokkan kode dengan Big O-nya",
          question:
            "`n` itu jumlah isi daftarnya. Big O mana yang cocok untuk masing-masing?",
          groups: ["O(log n)", "O(n)", "O(n²)"],
          items: [
            {
              text: "Mencari kata di kamus cetak dengan membuka bagian tengahnya, berulang-ulang",
              why: "Setiap kali kamu membukanya, setengah dari halaman yang tersisa bisa diabaikan",
            },
            {
              text: "Memanggil `includes` di daftar alamat yang diblokir, satu kali",
              why: "Panggilannya cuma satu, tapi di dalamnya alamatnya dicek satu per satu",
            },
            {
              text: "Untuk tiap tamu, pakai `includes` di daftar yang sama panjangnya, untuk mengecek apakah dia sudah bayar",
              why: "Loop-nya menelusuri semua tamu, dan untuk setiap tamu `includes` menelusuri daftar satunya",
            },
            {
              text: "Memasukkan semua nama ke `Set`, lalu menelusurinya sekali lagi",
              why: "Ini dua loop yang berurutan. Memasukkan satu nama ke Set kira-kira satu langkah",
            },
            {
              text: "Membandingkan tiap lagu dengan semua lagu, untuk mencari yang mirip",
              why: "Kalau lagunya dua kali lipat, pasangan yang harus dibandingkan jadi empat kali lipat",
            },
          ],
          hint: "Kalau daftarnya dua kali lebih panjang, langkahnya jadi berapa?",
        },
        {
          title: "Big O cuma memakai bagian yang paling cepat bertambah",
          body: "Laporan yang tadi butuh n + n × n putaran: satu loop untuk totalnya, dan nested loop untuk mencari yang duplikat. Coba lihat porsi tiap bagian. Dengan 10 pesanan, loop pertama itu 10 dari 110 putaran. Dengan 1.000 pesanan, cuma 1.000 dari 1.001.000. Itu kecil sekali, jadi boleh diabaikan. Jadi laporan itu O(n²).\n\nAngka di depan n juga dibuang. Dua loop berurutan butuh 2n langkah. Tapi kalau datanya dua kali lipat, langkahnya tetap dua kali lipat, sama seperti satu loop. Jadi tulisnya O(n), bukan O(2n).",
        },
        {
          title: "Pesanan untuk setiap hari",
          question: "`orders` berisi `n` pesanan. Apa Big O kode ini?",
          options: [
            "O(n²), karena ada loop di dalam loop",
            "O(n), karena loop yang dalam selalu 7 putaran",
            "O(1), karena seminggu selalu 7 hari",
          ],
          why: "Kalau pesanannya dua kali lipat, loop luarnya berputar dua kali lebih banyak, tapi seminggu tetap 7 hari. Jadi kodenya butuh 7 × n langkah, dan angka 7 dibuang di Big O. Menghitung jumlah loop saja tidak cukup: cek loop mana yang makin panjang kalau datanya bertambah",
        },
        {
          title: "Bandingkan dua program di daftar pendek",
          question:
            "Program A itu O(n) dan program B itu O(n²). Keduanya kamu jalankan dengan daftar 5 nama. Mana yang selesai duluan?",
          options: [
            "A, karena O(n) lebih cepat daripada O(n²)",
            "Selesainya bersamaan, karena 5 nama terlalu sedikit",
            "Belum bisa dipastikan dari sini",
          ],
          why: "Big O menunjukkan bagaimana langkahnya bertambah, bukan berapa lama programnya jalan. Bisa saja A melakukan sesuatu yang lambat untuk setiap nama, jadi di daftar pendek B yang menang. Tapi kalau daftarnya cukup panjang, A pasti lebih cepat, karena langkahnya bertambah lebih pelan",
        },
        {
          title: "Big O dari sebuah Set",
          question:
            "Kamu memakai `has` untuk mengecek apakah sebuah nama ada di `Set` berisi `n` nama. Apa Big O pengecekan itu?",
          options: [
            "O(n), karena namanya dilihat satu per satu",
            "O(1), karena langsung ke tempat nama itu seharusnya ada",
            "O(log n), karena setiap kali setengah namanya diabaikan",
          ],
          why: "Walau namanya dua kali lipat, `has` tetap kira-kira satu langkah. Membuat Set-nya beda lagi: setiap nama harus dimasukkan satu kali, jadi itu O(n)",
        },
        {
          title: "Di laptopku cepat, kok",
          question:
            'Rekan setimmu membuat halaman yang membandingkan setiap pelanggan dengan semua pelanggan. Katanya: "Aman, di laptopku cuma sepersepuluh detik." Dia mencobanya dengan 3.000 pelanggan, padahal tokonya punya 300.000. Apa yang kamu bilang ke dia?',
          sample:
            "Percobaanmu cuma menunjukkan kalau 3.000 pelanggan itu aman. Halamannya membandingkan setiap pelanggan dengan semua pelanggan, jadi ini O(n²): kalau pelanggannya 10 kali lipat, langkahnya 100 kali lipat. Pelanggan toko ini 100 kali lebih banyak dari percobaanmu, jadi kerjanya sekitar 10.000 kali lipat, dan sepersepuluh detik jadi lebih dari seperempat jam. Laptop yang lebih cepat cuma membantu sedikit. Kalau pelanggan yang sudah dilihat kita simpan di Set, daftarnya cukup ditelusuri satu kali.",
        },
      ],
    },
    "fast-enough": {
      title: "Kapan kode sederhana sudah cukup",
      summary: "Memutuskan kapan kode perlu dipercepat",
      blocks: [
        {
          title: "Tiga pertanyaan sebelum mempercepat kode",
          body: "Nested loop tidak selalu jadi masalah. Kalau daftarnya pendek, kode yang sederhana selesai begitu cepat sampai tidak ada yang sadar. Kode yang lebih cepat juga ada biayanya: sering lebih panjang, lebih gampang salah, dan kadang butuh memori tambahan atau daftar yang harus selalu diurutkan.\n\nJadi sebelum mengubah kode yang sederhana, jawab tiga pertanyaan. Daftarnya bisa jadi sepanjang apa? Seberapa sering kodenya jalan? Apa ada orang yang menunggu? Misalnya, nested loop untuk 10 pengaturan yang jalan sekali sehari cuma 100 langkah per hari, jadi biarkan saja.",
        },
        {
          title: "Kode mana yang perlu dipercepat",
          question:
            "Semua kode ini jalan, dan semuanya ditulis dengan cara yang sederhana. Mana yang perlu kamu percepat?",
          groups: ["Biarkan saja", "Percepat"],
          items: [
            {
              text: "Tiap makanan di menu berisi 12 dibandingkan dengan semua makanan di menu, waktu kafenya buka",
              why: "Itu 144 langkah, sekali sehari. Menu tidak akan sepanjang itu sampai ada yang merasa lambat",
            },
            {
              text: "Tiap kali orang mengetik satu huruf, masing-masing dari 20.000 produk dibandingkan dengan semua yang lain",
              why: "Itu 400 juta langkah selagi orangnya menunggu, dan terulang lagi di huruf berikutnya",
            },
            {
              text: "Skrip yang kamu jalankan sekali malam ini butuh empat menit, lalu kamu hapus",
              why: "Mengubahnya butuh lebih dari empat menit waktumu sendiri, padahal cuma dipakai sekali",
            },
            {
              text: "Waktu halaman dibuka, tiap pesanan dibandingkan dengan semua pesanan, dan tiap hari pesanannya bertambah",
              why: "Minggu ini mungkin masih aman, tapi daftarnya makin panjang, dan orang menunggu halamannya terbuka",
            },
            {
              text: "Kalender punya loop 7 hari di dalam loop 24 jam",
              why: "Ini nested loop, tapi hari dan minggu tidak pernah jadi lebih panjang. Jadi selalu 168 putaran",
            },
          ],
          hint: "Daftarnya bisa sepanjang apa, seberapa sering jalannya, dan apa ada yang menunggu?",
        },
        {
          title: "Bagian mana yang diperbaiki dulu",
          question:
            "Sebuah halaman terasa lambat. Di dalamnya ada tiga pekerjaan ini. Mana yang kamu perbaiki duluan?",
          options: [
            "Nested loop untuk 40 menu",
            "Satu loop untuk 200.000 pesanan",
            "Loop yang membandingkan 5.000 pelanggan dengan 5.000 pesanan",
          ],
          why: "Masukkan angkanya: 40 × 40 = 1.600 langkah, 200.000 langkah, dan 5.000 × 5.000 = 25.000.000 langkah. Big O memberi tahu bagaimana langkahnya bertambah, tapi untuk tahu bagian mana yang lambat sekarang, kamu juga perlu tahu panjang daftarnya",
        },
        {
          title: "Cari pelanggan yang belum pernah pesan",
          prompt:
            "Ini bagian halaman yang lambat, dan sekarang kamu memperbaikinya. `customers` berisi semua nama, dan `ordered` berisi nama-nama di pesanan. Tulis isi `quiet`: kembalikan pelanggan yang belum pernah pesan. Harus cepat walau kedua daftarnya berisi 1.000 nama",
          cases: ["belum ada yang pesan"],
          work: "1.000 nama di kedua daftar",
          hints: [
            "Untuk setiap pelanggan yang dicek selalu sama: apa dia pernah pesan? Bagaimana supaya pengecekan itu cepat?",
            "Mirip dengan mencari teman yang sama, tapi sekarang yang kamu ambil nama yang tidak ada di daftar satunya",
            "Buat Set dari ordered sebelum loop. Lalu push setiap pelanggan yang tidak ada di Set itu",
          ],
        },
        {
          title: "Perlukah binary search untuk 20 pengaturan",
          question:
            'Sebuah aplikasi punya 20 pengaturan. Untuk mencari satu pengaturan menurut namanya, dia menelusuri semuanya dengan loop. Rekan setimmu mau menyimpan pengaturannya terurut dan memakai binary search, "karena O(log n) lebih bagus daripada O(n)". Apa yang kamu bilang?',
          sample:
            "Betul, langkah O(log n) bertambah lebih pelan, tapi daftar ini hampir tidak bertambah. Sekarang pengaturannya 20, tahun depan mungkin 25. Loop-nya paling banyak 20 langkah dan binary search sekitar 5, dan bedanya tidak akan terasa. Sebagai gantinya kita harus menjaga daftarnya tetap terurut dan merawat kode yang lebih gampang salah. Di sini aku tetap pakai loop sederhana, dan binary search kita pakai di daftar yang panjang, misalnya untuk mencari satu dari semua pesanan kita.",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Daftar tamu",
      summary: "Buat pemindai tiket yang lambat jadi cepat lagi",
      blocks: [
        {
          title: "Pemindai tiketnya jadi terlalu lambat",
          body: "Budi membuat aplikasi yang memindai tiket di gerbang festival. Di setiap pindaian, aplikasinya melakukan dua hal: mencari kursi tamu itu, dan membuat ulang daftar semua kursi yang masih kosong.\n\nTahun lalu tamunya 500, dan aplikasinya cukup cepat. Tahun ini tamunya 20.000, dan waktu gladi bersih satu pindaian lama sekali sampai tidak ada yang bisa masuk. Semua kodenya ditulis dengan cara sederhana. Di checkpoint ini kamu mencari tahu kenapa lambat, membuat kedua bagian itu cepat, dan menjelaskan ke panitia apa yang kamu ubah.",
        },
        {
          title: "Hitung langkah satu kali pindai",
          question:
            "Kode ini jalan di setiap pindaian, untuk mendaftar kursi yang kosong. Hari sudah malam, dan hampir semua dari 20.000 tamu sudah masuk. Kira-kira berapa langkah untuk satu kali pindai?",
          options: [
            "20.000, satu untuk setiap tamu",
            "40.000, semua tamu dulu, lalu yang sudah datang",
            "200.000.000, karena setiap tamu dicari di antara yang sudah datang",
          ],
          why: "`includes` juga sebuah loop, jadi ini nested loop. Tamu yang sudah masuk rata-rata ketemu di tengah daftar: 20.000 × 10.000 = 200.000.000 langkah. Tahun lalu 500 × 250 = 125.000. Jadi tamu 40 kali lebih banyak berarti kerjanya 1.600 kali lipat",
        },
        {
          title: "Daftar kursi yang kosong",
          prompt:
            "Tulis isi `emptySeats`: kembalikan `seat` dari setiap tamu yang namanya belum ada di `arrived`, sesuai urutan di `guests`. Harus tetap cepat walau daftarnya panjang",
          cases: ["semua tamu sudah masuk", "belum ada tamu yang datang"],
          work: "1.000 tamu dan 900 sudah masuk",
          hints: [
            "Untuk setiap tamu, yang kamu cek cuma satu: apa dia sudah datang?",
            "Buat pengecekan itu cepat sebelum loop-nya mulai. Lalu apa yang harus dikembalikan, tamunya atau kursinya?",
            "Buat Set dari arrived. Telusuri guests, push guest.seat kalau guest.name tidak ada di Set, lalu kembalikan hasilnya",
          ],
        },
        {
          title: "Cari kursi seorang tamu",
          prompt:
            "Tamunya diurutkan menurut nama. Lengkapi `seatOf`: kalau `guest` adalah tamu yang dicari, kembalikan `seat`-nya. Kalau bukan, geser `low` atau `high`, supaya putaran berikutnya mencari di setengah yang benar. Kodemu dijalankan dengan 1.000 tamu, dan kami menghitung berapa tamu yang kamu lihat",
          cases: ["yang dicari tamu pertama di daftar"],
          work: "1.000 tamu",
          hints: [
            "Ada tiga kemungkinan: ini tamunya, tamunya ada setelah ini di daftar, atau tamunya ada sebelum ini",
            "Daftarnya diurutkan menurut nama, jadi bandingkan guest.name dengan name. Dari situ kamu tahu setengah mana yang bisa diabaikan",
            "Return guest.seat kalau namanya sama. Kalau guest.name < name, low jadi mid + 1. Kalau tidak, high jadi mid - 1",
          ],
        },
        {
          title: "Paling banyak berapa tamu yang dilihat",
          prompt:
            "Panitia bertanya, di kasus terburuk pencarianmu yang baru harus melihat berapa tamu? Setiap kali satu tamu dilihat, yang tersisa tinggal setengahnya, dibulatkan ke bawah, dan pencariannya selesai kalau sudah tidak ada yang tersisa. Tulis isi `looksFor`: kembalikan berapa tamu yang harus dilihat kalau semuanya ada `n`",
          cases: ["tamunya cuma satu", "tamunya 40.000"],
          hints: [
            "Kamu belum tahu dari awal butuh berapa putaran. Loop mana yang dibuat untuk itu?",
            "Di setiap putaran, n jadi setengahnya, dan Math.floor membulatkannya ke bawah. Di nilai n berapa sudah tidak ada yang tersisa?",
            "Mulai penghitungnya dari 0. Selama n lebih dari 0: ubah n jadi Math.floor(n / 2), dan tambah penghitungnya dengan 1. Kembalikan penghitungnya",
          ],
        },
        {
          title: "Jelaskan ke panitia",
          question:
            "Tahun depan tamunya 40.000, dua kali lipat. Panitia mau tetap memakai aplikasi lama dan menyewa komputer yang dua kali lebih cepat. Untuk mencari kursi kosong, aplikasi lama mencari setiap tamu dengan `includes`, dan itu sudah kamu ubah. Apa menyewa itu rencana yang bagus? Jelaskan bagaimana langkahnya bertambah di cara lama dan di cara baru. Aplikasinya juga mencari di daftar 15 penjual makanan dengan cara sederhana. Apa itu perlu kamu ubah juga?",
          sample:
            "Menurutku jangan menyewa. Untuk setiap tamu, aplikasi lama menelusuri tamu yang sudah datang, jadi itu O(n²). Tamu dua kali lipat berarti kerjanya empat kali lipat, dan komputer yang dua kali lebih cepat tetap butuh waktu dua kali lebih lama. Aplikasi yang baru menyimpan semua yang sudah datang di Set, lalu mengecek setiap tamu dalam kira-kira satu langkah. Itu O(n), jadi tamu dua kali lipat berarti kerjanya cuma dua kali lipat, dan itu masih cepat sekali. Daftar penjual makanan biarkan saja. Mencari di antara 15 penjual paling banyak 15 langkah, dan kode yang sederhana lebih gampang diubah.",
        },
      ],
    },
  }
