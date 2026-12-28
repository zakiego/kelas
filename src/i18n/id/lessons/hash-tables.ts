import type { LessonTexts } from "@/lessons/all"

export const hashTables: LessonTexts["paths"]["hash-tables"] = {
  title: "Cara kerja hash table",
  summary:
    "Pelajari bagaimana hash table menemukan apa pun dalam kira-kira satu langkah, lalu buat sendiri",
  levels: {
    basic: {
      goal: "memakai Map untuk menemukan data lewat namanya dalam kira-kira satu langkah",
      needs: "Loop dan function di JavaScript",
    },
    intermediate: {
      goal: "membuat hash table sendiri yang tetap benar waktu dua key berbagi satu bucket",
      needs: "Hash function kecil dari Cara kerja hashing",
    },
  },
  lessons: {
    why: {
      title: "Kenapa hash table cepat",
      summary: "Bandingkan mencari di daftar dengan melihat di satu tempat",
      blocks: [
        {
          title: "Hash table tahu harus melihat ke mana",
          body: "Di daftar biasa, kamu mencari sebuah nama dengan mengecek isinya satu per satu. Makin panjang daftarnya, makin banyak nama yang mungkin harus kamu lihat.\n\nHash table menyimpan data yang sama di tempat-tempat bernomor. Waktu kamu mencari sebuah nama, hitungan kecil mengubah nama itu jadi nomor satu tempat. Hitungan itu namanya hash function. Jadi yang dilihat cuma tempat itu, tanpa menelusuri sisanya.\n\nDi gambar ini, tumpukan tas itu daftarnya. Penitipan barang itu hash table-nya: lokernya adalah tempat-tempat bernomor, dan nomor di tiket Ana dihitung dari namanya. Papannya menghitung berapa tas yang dilihat, pertama dengan 5 tas, lalu dengan 30.",
        },
        {
          title: "Hitung berapa nama yang dicek",
          prompt:
            "Loop-nya menelusuri `names` dari awal. Hitung di `checks` berapa nama yang dilihat sampai ketemu eka, dan eka sendiri ikut dihitung. Hentikan loop-nya begitu eka ketemu. Kata `break` menghentikan loop lebih awal",
          cases: ["eka ada di urutan terakhir"],
          hints: [
            "Untuk setiap nama ada dua hal yang terjadi: namanya dihitung, dan dicek apakah itu eka",
            "eka juga ikut dihitung. Jadi mana yang harus duluan, menghitung atau mengecek?",
            "Pertama, tambah checks dengan 1. Setelah itu, kalau name adalah eka, pakai break",
          ],
        },
        {
          title: "Nama terakhir dari sejuta nama",
          question:
            "Sebuah daftar berisi sejuta nama, dan yang kamu cari ada di urutan paling akhir. Berapa nama yang dilihat loop sampai ketemu?",
          options: ["1", "Sekitar 1.000", "1.000.000"],
          why: "Loop mulai dari nama pertama dan tidak bisa tahu kalau yang kamu cari ada di akhir. Jadi 999.999 nama sebelumnya harus dilihat dulu, lalu nama itu sendiri: totalnya 1.000.000. Di hash table, tempatnya dihitung dari namanya, jadi nama yang lain tidak perlu dilihat",
        },
      ],
    },
    put: {
      title: "Simpan key di bucket-nya",
      summary: "Biarkan hash function memilih bucket-nya",
      blocks: [
        {
          title: "Selesaikan hash function-nya",
          prompt:
            "Hash table menyimpan key di kotak-kotak bernomor, namanya bucket. `bucket` ini hash function kecil dari Cara kerja hashing: angka dari huruf-hurufnya dijumlahkan, lalu `%` mengubah jumlahnya jadi nomor bucket. Bagian penjumlahannya belum ada, jadi `sum` tetap 0 dan semua key dapat bucket 0. Tulis bagian itu: tambahkan `charCodeAt(0)` dari setiap huruf di `key` ke `sum`",
          cases: ["key-nya dog", "bucket-nya ada 1000"],
          hints: [
            "Jumlah huruf di sebuah key bisa berapa saja, jadi kamu harus menelusurinya satu per satu",
            "Loop for...of juga bisa dipakai di teks. Kamu dapat satu huruf di setiap putaran",
            "Telusuri key dengan loop. Di dalam loop itu, tambahkan charCodeAt(0) dari hurufnya ke sum",
          ],
        },
        {
          title: "Masukkan sebuah key ke table",
          prompt:
            "`table` itu hash table dengan 5 bucket, dan setiap bucket adalah array yang masih kosong. Masukkan `key` ke bucket miliknya. Pakai `bucket` untuk tahu bucket yang mana, supaya kodemu benar untuk key apa pun",
          cases: ["key-nya cat"],
          hints: [
            "Jangan hitung nomornya sendiri. Function di atas sudah melakukannya untuk key apa pun",
            "bucket memberimu sebuah nomor. Pakai nomor itu untuk mengambil satu array dari table",
            "table[ nomor bucket ] itu sebuah array. Push key-nya ke situ",
          ],
        },
        {
          title: "Tempat untuk key yang baru",
          question:
            "Sebuah hash table punya 5 bucket dan sudah berisi 3 key. Kamu menambahkan key baru. Masuknya ke mana?",
          options: [
            "Di ujung, setelah key terakhir",
            "Di bucket yang diberikan hash-nya",
            "Di bucket pertama yang masih kosong",
          ],
          why: "Hash function menghitung bucket dari huruf-huruf di key dan jumlah bucket. Bucket mana yang kosong dan key mana yang terakhir masuk tidak berpengaruh. Karena itu key yang sama selalu dapat bucket yang sama, dan nanti bisa kamu temukan lagi",
        },
      ],
    },
    collide: {
      title: "Dua key di satu bucket",
      summary: "Simpan kedua key waktu bucket-nya sama",
      blocks: [
        {
          title: "Collision: dua key dapat bucket yang sama",
          body: "Dua key yang berbeda bisa dapat nomor bucket yang sama. Huruf di `cat` dan `act` sama, jadi jumlah char code-nya juga sama: 99 + 97 + 116 = 312. Dan `312 % 5` hasilnya 2. Ini namanya collision, artinya tabrakan. Itu hal biasa: kalau cuma ada 5 bucket, key keenam pasti harus berbagi.\n\nKarena itu setiap bucket adalah array. Key kedua ditambahkan ke array itu, di sebelah key yang pertama, jadi tidak ada key yang hilang. Programmer menyebut cara ini chaining.\n\nDi gambar ini, lokernya itu bucket dan tasnya itu key. `act` dapat loker 2, padahal `cat` sudah ada di situ. Jadi lokernya diberi rak, dan kedua tasnya muat. Rak itu slot kedua di array-nya.",
        },
        {
          title: "Simpan tiga key tanpa ada yang hilang",
          prompt:
            "Masukkan setiap key dari `keys` ke bucket miliknya di `table`. Ada yang dapat bucket yang sama, seperti cat dan a, dan keduanya harus tetap ada di situ",
          cases: ["key-nya key, dog, dan zoe"],
          hints: [
            "Yang kamu lakukan sama untuk setiap key, jadi tulis sekali saja di dalam loop",
            "Kalau bucket-nya kamu isi dengan =, key yang sudah ada di situ hilang. Tambahkan key yang baru ke array-nya",
            "Telusuri keys dengan loop, lalu push setiap key ke array di nomor bucket-nya",
          ],
        },
        {
          title: "Hitung bucket yang punya collision",
          prompt:
            "`table` itu hash table yang sudah berisi key. Hitung di `crowded` ada berapa bucket yang berisi lebih dari satu key",
          cases: [
            "tiga key ada di satu bucket",
            "tidak ada bucket yang dipakai bersama",
          ],
          hints: [
            "table itu array yang isinya array, dan setiap array di dalamnya adalah satu bucket. Dari mana kamu tahu sebuah bucket berisi lebih dari satu key?",
            "Telusuri bucket-nya satu per satu, dan lihat panjang setiap array",
            "Telusuri table dengan loop. Kalau panjang bucket-nya lebih dari 1, tambah crowded dengan 1",
          ],
        },
        {
          title: "Nomor yang sama untuk kedua kalinya",
          question:
            "web ada di bucket 3. Sekarang kamu menambahkan bew, dan hash-nya juga 3. Setelah itu, apa isi bucket 3?",
          options: [
            "Cuma bew, karena web digantikan",
            "Cuma web, karena bew pindah ke bucket lain",
            "web dan bew",
          ],
          why: "Bucket itu array, jadi keduanya muat, dan bew ditambahkan setelah web. Kalau bew ditaruh di bucket lain, nanti kamu tidak bisa menemukannya, karena hash-nya tetap menunjuk ke bucket 3",
        },
      ],
    },
    lookup: {
      title: "Cari sebuah key",
      summary: "Temukan key dengan membuka satu bucket",
      blocks: [
        {
          title: "Cukup satu bucket yang dibuka",
          body: "Untuk mencari sebuah key, hitungannya sama dengan waktu kamu menyimpannya. Hash-nya memberi nomor bucket. Kalau key itu ada di table, pasti adanya di bucket itu, jadi yang lain tidak perlu dilihat.\n\nDi kode ini, `bucket(key, 5)` memberi nomornya, dan `table[...]` mengambil bucket itu dari table. Jadi `list` adalah array kecil berisi beberapa key. `includes` mengecek apakah key-mu ada di situ, dan hasilnya `true` atau `false`.\n\nDi gambar ini, Ana mencari `act`. Petugasnya membuka loker 2 dan membaca label kedua tasnya. Untuk `zoe` nomornya 4, dan isinya cuma `dog`, jadi `zoe` tidak ada di table.",
        },
        {
          title: "Cek apakah sebuah key ada di table",
          prompt:
            "Table ini punya 3 bucket. Tulis isi `has`: kembalikan `true` kalau `key` ada di bucket miliknya, dan `false` kalau tidak ada. Buka bucket itu saja",
          cases: [
            "yang dicari cat",
            "zoe ditaruh di bucket yang salah, jadi has tidak menemukannya",
          ],
          hints: [
            "bucket memberi tahu bucket mana yang harus dibuka, tapi harus tahu dulu ada berapa bucket di table",
            "Di langkah bacaan, table-nya punya 5 bucket. Apa yang harus berubah kalau cuma ada 3?",
            "Ambil array di bucket(key, 3), lalu return apakah key-nya ada di array itu",
          ],
        },
        {
          title: "Simpan setiap key satu kali saja",
          prompt:
            "Tulis isi `add`: masukkan `key` ke bucket miliknya. Kalau key itu sudah ada di sana, tidak ada yang boleh berubah",
          cases: ["dua key yang berbeda berbagi satu bucket"],
          hints: [
            "Sebelum menyimpan sebuah key, kamu perlu tahu apakah key itu sudah ada di bucket-nya",
            "Ambil dulu array dari bucket itu dan beri nama. Setelah itu kamu bisa mengeceknya dan menambah isinya",
            "Kalau key-nya sudah ada di array itu, pakai return untuk menghentikan function-nya. Setelah itu, push key-nya ke array",
          ],
        },
        {
          title: "Jelaskan ke rekan setim",
          question:
            "Aplikasimu menyimpan sejuta username di daftar biasa, dan mengecek apakah sebuah nama sudah dipakai itu lambat. Jelaskan ke rekan setim kenapa daftar itu lambat, dan bagaimana hash table bisa menemukan satu nama jauh lebih cepat.",
          sample:
            "Dengan daftar biasa, kita membandingkan nama satu per satu. Kalau namanya ada di akhir atau tidak ada sama sekali, itu sejuta kali mengecek. Hash table menghitung dulu nomor bucket dari nama itu. Kalau namanya ada di table, pasti adanya di bucket itu. Jadi kita cukup membuka satu bucket dan membandingkan beberapa nama di dalamnya, tanpa melihat sisanya.",
        },
      ],
    },
    map: {
      title: "Memakai Map di JavaScript",
      summary: "Simpan nilai dengan sebuah key, lalu ambil lagi",
      blocks: [
        {
          title: "Map adalah hash table di JavaScript",
          body: "JavaScript sudah menyediakan hash table yang siap dipakai, namanya `Map`. Isinya pasangan. Key adalah yang kamu pakai untuk mencari, dan nilai adalah data milik key itu. Sebuah key cuma ada satu kali di dalam map.\n\n`new Map()` membuat map kosong. `set` menerima key dan nilai, lalu menyimpan keduanya bersama. `get` menerima key dan mengembalikan nilainya. `has` menerima key dan menjawab apakah key itu ada di map, dengan `true` atau `false`.\n\nDi kode di bawah, namanya itu key dan umurnya itu nilai. ana disimpan dengan 30, jadi `get` memberi 30. budi tidak pernah disimpan, jadi `has` memberi `false`.",
        },
        {
          title: "Tambah 2 apel ke stok",
          prompt:
            "Map `stock` mencatat jumlah apel di toko. Sekarang datang 2 apel lagi. Ubah nilai untuk apple, supaya jadi 2 lebih banyak dari sebelumnya. Kodemu harus benar untuk berapa pun jumlah apel yang ada sekarang",
          cases: ["tadinya ada 10 apel"],
          hints: [
            "Map menyimpan satu nilai untuk setiap key. Kalau kamu set key yang sudah ada, nilai yang baru menggantikan yang lama",
            "Angka barunya bergantung pada angka yang lama, jadi baca dulu yang lama",
            "Set apple ke nilai yang diberikan get untuk apple, ditambah 2",
          ],
        },
        {
          title: "Beri tahu kalau barangnya tidak dijual",
          prompt:
            "Map `prices` berisi harga semua barang yang dijual toko. Tulis isi `priceOf`: kembalikan harga dari `name`, atau teks `Not sold` kalau tokonya tidak menjual barang itu. Harganya juga bisa 0, karena water gratis",
          cases: ["yang ditanya water, yang gratis"],
          hints: [
            "Kalau key-nya tidak ada di map, get memberimu undefined, bukan teks Not sold. Jadi kamu harus mengecek dulu",
            "Harga water itu 0, dan itu harga sungguhan. Bagaimana membedakan harga 0 dengan tidak ada harga sama sekali?",
            "Kalau name ada di map-nya, return yang diberikan get. Setelah itu, return teksnya",
          ],
        },
        {
          title: "Ambil nama yang tidak pernah disimpan",
          question:
            'Map ages cuma berisi ana. Kamu memanggil ages.get("zoe"). Apa hasilnya?',
          options: ["undefined", "Error", "0"],
          why: "Tidak ada error, karena menanyakan key yang tidak ada itu boleh. get mengembalikan undefined, artinya nilainya tidak ada. Hasilnya juga bukan 0, karena nanti kamu tidak bisa membedakan key yang tidak ada dengan 0 yang sungguhan",
        },
      ],
    },
    pairs: {
      title: "Simpan nilai bersama key-nya",
      summary: "Tulis set dan get buatanmu sendiri",
      blocks: [
        {
          title: "Pasangan menyimpan key bersama nilainya",
          body: "Table-mu sudah bisa memberi tahu apakah sebuah key ada. `Map` yang asli juga menyimpan nilai untuk setiap key, misalnya harga tea. Jadi bucket-nya harus berisi keduanya.\n\nCaranya dengan pasangan: array kecil dengan dua slot. Key-nya dulu, lalu nilainya. Jadi isi sebuah bucket adalah array berisi pasangan. Key-nya harus ikut disimpan, karena dua key bisa berbagi satu bucket, dan kamu perlu tahu nilai mana milik key yang mana.\n\nDi kode ini, `pair[0]` membaca slot pertama, yaitu key tea. `pair[1]` membaca slot kedua, yaitu nilai 2. Baris terakhir mengisi slot kedua dengan 3, jadi harganya berubah dan key-nya tetap sama.",
          code: 'const pair = ["tea", 2]\npair[0] // key\npair[1] // nilainya\npair[1] = 3 // mengganti nilainya',
        },
        {
          title: "Tulis set",
          prompt:
            "Tulis isi `set`: simpan `key` dan `value` bersama, sebagai satu pasangan, di bucket milik key itu. Di soal ini, setiap key cuma di-set satu kali",
          cases: ["dua key berbagi satu bucket"],
          hints: [
            "Caranya seperti menyimpan key tanpa nilai. Yang beda cuma apa yang kamu masukkan ke bucket-nya",
            "Pasangan itu array dengan dua slot. Bagaimana menulis array yang berisi key dan value?",
            "Push array [key, value] ke bucket di table[bucket(key, 5)]",
          ],
        },
        {
          title: "Tulis get",
          prompt:
            "Tulis isi `get`: buka bucket milik `key` saja, lalu kembalikan nilai milik key itu. Kalau key-nya tidak ada di situ, `get` memberi undefined. Function memang memberi itu dengan sendirinya kalau selesai tanpa `return`",
          cases: [
            "kamu mencari cat",
            "a ditaruh di bucket yang salah, jadi get tidak menemukannya",
          ],
          hints: [
            "cat dan a ada di bucket yang sama, jadi setelah membukanya kamu masih harus mencari pasangan yang benar",
            "Telusuri pasangan di bucket itu satu per satu. Dari mana kamu tahu sebuah pasangan milik key-mu?",
            "Telusuri table[bucket(key, 5)] dengan loop. Kalau pair[0] sama dengan key, return pair[1]",
          ],
        },
        {
          title: "Table yang cuma menyimpan nilainya",
          question:
            "Supaya hemat tempat, seorang teman cuma menyimpan nilainya. Bucket yang berisi cat dan a sekarang isinya [3, 1], bukan dua pasangan. Apa yang salah?",
          options: [
            "Tidak ketahuan nilai mana milik key yang mana",
            "Mencari sesuatu jadi jauh lebih lama",
            "Tidak ada, hash-nya tetap menemukan nilai yang benar",
          ],
          why: "Hash cuma memberi tahu bucket mana yang harus dibuka. cat dan a berbagi bucket itu, jadi setelah dibuka kamu melihat 3 dan 1, dan tidak ada petunjuk mana yang untuk cat. Untuk tahu itu, kamu harus membandingkan key-nya, padahal key-nya sudah tidak ada",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Barang hilang",
      summary: "Ganti pencarian lambat di daftar dengan Map",
      blocks: [
        {
          title: "Mencari payung yang hilang terlalu lama",
          body: "Sebuah stasiun besar menyimpan semua barang yang tertinggal. Setiap barang dapat label bernomor, lalu dicatat di satu daftar panjang. Kalau ada yang datang membawa nomor, petugas membaca daftarnya dari atas sampai nomornya cocok. Dengan ribuan barang di daftar, itu butuh beberapa menit, dan antreannya jadi panjang.\n\nTugasmu membuatnya lebih cepat. Di checkpoint ini kamu memasukkan barang-barangnya ke map, menghitung berapa yang ditemukan dari tiap jenis, dan menjelaskan ke kepala stasiun kenapa map lebih cepat dari daftar.",
        },
        {
          title: "Pindahkan daftarnya ke map",
          prompt:
            'Setiap item di `found` itu array kecil: labelnya dulu, lalu barangnya. Masukkan semuanya ke map `byTag`, supaya barang bisa dicari lewat labelnya. Misalnya, `byTag.get("T2")` harus memberi `phone`',
          cases: ["ada yang mencari T7", "ada tiga barang yang ditemukan"],
          hints: [
            "Setiap item di found jadi satu key dengan nilainya di map",
            "Key adalah yang kamu pakai untuk mencari. Letaknya di slot pertama atau kedua dari sebuah item?",
            "Telusuri found dengan loop. Untuk tiap item, set key item[0] ke nilai item[1]",
          ],
        },
        {
          title: "Hitung jumlah tiap jenis",
          prompt:
            "Kepala stasiun mau tahu berapa barang yang ditemukan dari tiap jenis. `kinds` berisi satu kata untuk setiap barang. Isi map `counts`: setiap jenis jadi key, dan nilainya adalah berapa kali jenis itu muncul di `kinds`",
          cases: ["yang ditemukan dua buku dan satu HP"],
          hints: [
            "Yang harus kamu lakukan untuk phone pertama beda dengan untuk phone berikutnya",
            "Di phone pertama, map-nya belum punya jenis itu. Di setiap phone setelahnya, angkanya naik 1",
            "Di dalam loop: kalau counts sudah punya kind, set ke angka lamanya ditambah 1. Kalau belum, set ke 1",
          ],
        },
        {
          title: "Orang yang kehilangan labelnya",
          question:
            "Seseorang datang tanpa label. Dia cuma tahu payungnya hitam. Bisakah map byTag menemukannya dengan cepat?",
          options: [
            "Bisa, payungnya ketemu dalam satu langkah",
            "Tidak, semua barang harus dicek",
            "Sebagian, yang bukan payung tidak perlu dilihat",
          ],
          why: "Map cuma bisa langsung menuju sebuah key, dan key di sini adalah labelnya. Barangnya sendiri itu nilai, dan map tidak tahu payung hitam ada di tempat yang mana. Jadi petugasnya harus menelusuri semua barang, seperti dulu",
        },
        {
          title: "Jelaskan ke kepala stasiun kenapa lebih cepat",
          question:
            "Stasiun itu punya 200.000 barang hilang. Menurut kepala stasiun, map pasti juga melihat semuanya, cuma lebih cepat. Jelaskan apa yang dilakukan petugas dengan daftarnya, dan apa yang dilakukan map.",
          sample:
            "Dengan daftar, petugasnya membaca dari atas sampai labelnya cocok. Untuk barang yang ada di akhir, itu berarti melihat 200.000 barang. Map tidak menelusuri isinya. Dari labelnya, map menghitung barang itu ada di tempat mana, lalu langsung ke sana. Jadi waktunya kira-kira sama, mau ada 200 barang atau 200.000.",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Buat Map sendiri",
      summary: "Ganti nilai, hitung key, dan jelaskan hash yang buruk",
      blocks: [
        {
          title: "Table-mu belum bisa semua yang bisa dilakukan Map",
          body: "Timmu mau menunjukkan ke anggota baru bagaimana `Map` bekerja di dalamnya, dengan versi kecil yang bisa mereka baca. Table yang sekarang sudah menyimpan pasangan di bucket, tapi belum selesai. Kalau key yang sama di-set dua kali, key itu masuk dua kali juga. Dan belum ada cara untuk tahu ada berapa key di dalamnya.\n\nDi checkpoint ini kamu memperbaiki keduanya, supaya table-mu bekerja seperti `Map` yang asli. Terakhir, kamu menjelaskan apa yang terjadi kalau hash function-nya diganti dengan yang sangat buruk.",
        },
        {
          title: "Set key yang sama lagi",
          prompt:
            "Kalau kamu set key yang sudah ada di `Map` yang asli, nilainya diganti. Di sini, `set` selalu menambah pasangan baru. Tulis bagian yang belum ada, yang jalan sebelum baris terakhir `set`: kalau `key` sudah punya pasangan di `list`, ganti nilai di pasangan itu dan jangan tambah yang baru",
          cases: [
            "key kedua di sebuah bucket di-set lagi",
            "ada key baru yang masuk",
          ],
          hints: [
            "Sebelum pasangan ditambahkan, cari tahu apakah key-nya sudah punya pasangan di bucket ini",
            "Kalau pasangannya ketemu, ganti isi slot keduanya. Bagaimana caranya supaya setelah itu baris terakhir tidak menambah pasangan lagi?",
            "Telusuri pasangan di bucket itu dengan loop. Kalau pair[0] sama dengan key, isi pair[1] dengan value lalu return",
          ],
        },
        {
          title: "Hitung key di dalam table",
          prompt:
            "`Map` yang asli bisa memberi tahu ada berapa key di dalamnya. Tulis isi `size`: kembalikan jumlah key di seluruh table. Satu pasangan itu satu key, dan table yang kosong memberi 0",
          cases: ["table-nya kosong", "satu bucket berisi tiga"],
          hints: [
            "table.length itu jumlah bucket, dan sebuah bucket bisa kosong, berisi satu pasangan, atau lebih",
            "Panjang sebuah bucket adalah jumlah pasangan di dalamnya. Kamu butuh itu dari semua bucket",
            "Mulai sum dari 0, telusuri table dengan loop, tambahkan panjang setiap bucket, lalu return sum",
          ],
        },
        {
          title: "Hash function yang selalu memberi 0",
          question:
            "Seseorang mengubah `bucket` supaya selalu mengembalikan 0. Semua test tetap lolos, tapi dengan sejuta key aplikasinya selambat daftar biasa. Kenapa jawabannya tetap benar, dan kenapa jadi lambat?",
          sample:
            "Jawabannya benar karena get membandingkan key dari setiap pasangan di bucket itu, jadi nilai milik key lain tidak pernah ikut dikembalikan. Lambat karena sejuta pasangan itu sekarang ada di bucket 0, jadi get harus mengeceknya satu per satu. Hash function yang bagus menyebar key ke semua bucket, jadi isi setiap bucket cuma sedikit.",
        },
      ],
    },
  },
}
