import type { LessonTexts } from "@/lessons/all"

export const hashTables: LessonTexts["paths"]["hash-tables"] = {
  title: "Cara kerja hash table",
  summary: "Pakai hash untuk menemukan apa pun dalam satu langkah",
  levels: {
    basic: {
      goal: "menemukan apa pun lewat namanya dalam satu langkah",
      needs: "Loop dan function di JavaScript",
    },
    intermediate: {
      goal: "membuat hash table sendiri, dengan tempat untuk key yang bentrok",
      needs: "Cara hash kecil memilih kotak",
    },
  },
  lessons: {
    why: {
      title: "Kenapa pakai table",
      summary: "Berhenti mengecek satu per satu",
      blocks: [
        {
          title: "Mencari tanpa table",
          body: "Mencari nama di daftar biasa itu seperti mencari tasmu di tumpukan tas: kamu cek satu per satu sampai ketemu. Hash table itu tempat penitipan barang, nomor di tiketmu langsung menunjuk ke satu loker.",
        },
        {
          title: "Hitung berapa kali mengecek",
          prompt:
            "Hitung tiap nama yang kamu lihat di `checks`, dan berhenti begitu ketemu `eka`. Kata `break` keluar dari loop lebih awal",
          cases: ["eka ada di urutan terakhir"],
          hints: [
            "Ada dua hal yang terjadi di tiap nama: hitungan bertambah, dan kamu lihat apakah itu orangnya",
            "Kalau kamu mengecek eka sebelum menghitung, apakah eka sendiri ikut terhitung?",
            "Pertama, tambah checks dengan 1. Lalu kalau name itu eka, break",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question:
            "Sebuah daftar berisi sejuta nama dan yang kamu cari ada di paling akhir. Berapa nama yang dicek loop biasa?",
          options: ["Satu", "Sekitar seribu", "Sejuta"],
          why: "Loop mengecek satu per satu, jadi untuk nama terakhir semuanya harus dicek dulu",
        },
      ],
    },
    put: {
      title: "Taruh key di bucket-nya",
      summary: "Hash yang memilih bucket",
      blocks: [
        {
          title: "Ubah huruf jadi angka",
          prompt:
            "Ini hash kecil dari Cara kerja hashing, sekarang di dalam sebuah table. Semua key ada di bucket 0 karena `sum` tidak pernah bertambah. Tambahkan angka tiap huruf di `key` ke situ. `charCodeAt(0)` memberi angka dari sebuah huruf",
          cases: ["key-nya dog", "bucket-nya ada 1000"],
          hints: [
            "Jumlah huruf di sebuah key bisa berapa saja, jadi kamu harus mendatanginya satu per satu",
            "for...of juga bisa dipakai di teks, dan memberimu satu huruf setiap putaran",
            "Loop key. Di dalamnya, tambahkan charCodeAt(0) huruf itu ke sum",
          ],
        },
        {
          title: "Simpan sebuah key",
          prompt:
            "Taruh `key` di bucket yang dipilih hash-nya. Harus masuk ke bucket yang benar, apa pun key-nya",
          cases: ["key-nya cat"],
          hints: [
            "Jangan hitung bucket-nya sendiri. Function di atas sudah tahu key itu masuk ke mana",
            "Panggil bucket untuk dapat nomornya, lalu pakai nomor itu untuk mengambil satu daftar dari table",
            "table[ nomor bucket ] itu sebuah daftar. Push key-nya ke situ",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Di mana table menyimpan sebuah key?",
          options: [
            "Di ujung, setelah key terakhir",
            "Di bucket yang dipilih hash-nya",
            "Di bucket acak",
          ],
          why: "Hash dari key itu yang memilih bucket, jadi selalu masuk ke bucket yang sama",
        },
      ],
    },
    collide: {
      title: "Dua key, satu bucket",
      summary: "Apa yang terjadi saat key bertabrakan",
      blocks: [
        {
          title: "Berbagi bucket",
          body: "Dengan 5 bucket saja, pasti ada key yang masuk ke bucket yang sama. Seperti dua tamu yang dapat nomor loker yang sama: lokernya diberi rak kecil, dan kedua tasnya ditaruh di situ. Kejadian ini disebut collision, artinya tabrakan.",
        },
        {
          title: "Simpan semua key",
          prompt:
            "Taruh semua key di bucket-nya. `cat` dan `a` mau bucket yang sama, dan dua-duanya tidak boleh hilang",
          cases: ["key-nya key, dog, dan zoe"],
          hints: [
            "Semua key diperlakukan sama, jadi tulis sekali lalu ulangi",
            "Mengisi bucket dengan = akan membuang key yang sudah ada di situ. Tambahkan ke daftarnya saja",
            "Loop keys, dan push masing-masing ke daftar yang dipilih nomor bucket-nya",
          ],
        },
        {
          title: "Hitung tabrakannya",
          prompt:
            "Hitung ada berapa bucket yang berisi lebih dari satu key, supaya `crowded` sudah benar saat dicetak",
          cases: [
            "tiga key ada di satu bucket",
            "tidak ada bucket yang dipakai bersama",
          ],
          hints: [
            "table itu daftar yang isinya daftar. Dari mana kamu tahu sebuah bucket dipakai bersama?",
            "Datangi bucket satu per satu, dan lihat seberapa panjang daftarnya",
            "Loop table. Kalau panjang daftar yang kamu pegang lebih dari 1, crowded bertambah 1",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question:
            "Hash dua key menunjuk ke bucket yang sama. Apa yang dilakukan table?",
          options: [
            "Membuang key kedua",
            "Mencarikan hash baru",
            "Menyimpan keduanya di daftar bucket itu",
          ],
          why: "Tiap bucket berisi daftar kecil, jadi kedua key muat",
        },
      ],
    },
    lookup: {
      title: "Cari sebuah key",
      summary: "Satu bucket, bukan seluruh table",
      blocks: [
        {
          title: "Langsung ke bucket-nya",
          body: "Mencari key itu seperti mengambil tas titipanmu: tunjukkan tiketnya, buka loker itu, selesai. Hash key-nya, buka bucket itu, dan cek beberapa key di daftarnya saja.",
        },
        {
          title: "Buka satu bucket",
          prompt:
            "table ini punya 3 bucket. Tulis isi `has`, supaya dia menjawab `true` atau `false` setelah membuka bucket milik key itu saja",
          cases: [
            "yang dicari cat",
            "zoe ada di bucket yang salah, karena kamu cuma membuka satu",
          ],
          hints: [
            "Hash memberi tahu bucket mana yang dibuka, tapi dia perlu tahu ada berapa bucket",
            "table di langkah bacaan punya 5 bucket. Apa yang berubah kalau cuma ada 3?",
            "Ambil daftar di bucket(key, 3), lalu return apakah daftar itu berisi key-nya",
          ],
        },
        {
          title: "Tambahkan sekali saja",
          prompt:
            "Tulis isi `add`. Dia menaruh key di bucket-nya, kecuali key itu sudah ada di sana",
          cases: ["dua key yang berbeda berbagi satu bucket"],
          hints: [
            "Sebelum menyimpan key, kamu perlu tahu apakah dia sudah ada di bucket-nya",
            "Buka dulu bucket milik key itu dan beri nama daftarnya. Setelah itu kamu bisa mengecek sekaligus menambah isinya",
            "Kalau daftarnya sudah berisi key itu, langsung return. Setelah itu, push key-nya ke daftar",
          ],
        },
        {
          title: "Yakinkan rekan setim",
          question:
            "Aplikasimu menyimpan sejuta username di daftar biasa, dan mengecek apakah sebuah nama sudah dipakai itu lambat. Jelaskan ke rekan setim kenapa daftar itu lambat dan bagaimana hash table bisa menemukan satu nama jauh lebih cepat.",
          sample:
            "Dengan daftar biasa, kita membandingkan nama satu per satu, dan kalau namanya di paling akhir atau tidak ada, itu artinya sejuta kali mengecek. Hash table meng-hash namanya dulu, dan hash itu memberi tahu dia seharusnya ada di bucket mana. Kita buka satu bucket itu dan lihat beberapa nama di dalamnya, jadi sisanya dari sejuta nama itu tidak pernah disentuh.",
        },
      ],
    },
    map: {
      title: "Map di JavaScript",
      summary: "Hash table yang sudah jadi",
      blocks: [
        {
          title: "Sudah disediakan",
          body: "Kamu tidak perlu membangun tempat penitipan sendiri. JavaScript sudah punya, namanya `Map`: `set` menyimpan nilai di sebuah key, `get` mengambilnya, dan `has` memberi tahu apakah key itu ada.",
        },
        {
          title: "Perbarui nilainya",
          prompt:
            "Datang 2 apel lagi. Perbarui isi map untuk `apple`, berapa pun angkanya sekarang",
          cases: ["tadinya ada 10 apel"],
          hints: [
            "Map menyimpan satu nilai per key. Kalau key yang sama di-set lagi, nilainya diganti",
            "Angka barunya bergantung pada angka lama, jadi baca dulu yang lama",
            "Set apple ke hasil get untuk apple, ditambah 2",
          ],
        },
        {
          title: "Tanya sebelum ambil",
          prompt:
            "Tulis isi `priceOf`. Dia mengembalikan harganya, atau teks `Not sold` kalau tokonya tidak punya barang itu",
          cases: ["yang ditanya water, yang gratis"],
          hints: [
            "Mencari key yang tidak ada memberimu undefined, bukan pesan yang enak dibaca",
            "water gratis, jadi harganya 0. Bagaimana kamu membedakan harga 0 dengan tidak ada harga sama sekali?",
            "Kalau map-nya punya nama itu, return hasil get-nya. Setelah itu, return teksnya",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question:
            'Kamu memanggil ages.get("zoe") padahal zoe tidak pernah di-set. Apa yang kembali?',
          options: ["undefined", "Error", "0"],
          why: "Key yang tidak ada tidak punya nilai, jadi get mengembalikan undefined",
        },
      ],
    },
    pairs: {
      title: "Simpan nilainya juga",
      summary: "Harga atau angka untuk tiap key",
      blocks: [
        {
          title: "Label dan isi kotaknya",
          body: "Table-mu bisa bilang apakah sebuah key ada, tapi `Map` yang asli juga menyimpan sesuatu bersamanya, misalnya harga. Seperti tempat penitipan yang mengikat tiketmu ke tasmu, jadi keduanya selalu bersama. Bucket-nya menyimpan daftar kecil berisi dua: key dulu, lalu nilainya.",
          code: 'const pair = ["tea", 2]\npair[0] // key\npair[1] // nilainya\npair[1] = 3 // mengganti nilainya',
        },
        {
          title: "Simpan sepasang",
          prompt:
            "Tulis isi `set`. Dia menaruh key dan nilainya, sebagai satu pasangan, di bucket milik key itu",
          cases: ["dua key berbagi satu bucket"],
          hints: [
            "Gerakannya sama dengan menyimpan key. Yang beda cuma isinya",
            "Pasangan itu daftar dengan dua slot. Bagaimana menulisnya dengan key dan value di dalamnya?",
            "Push [key, value] ke daftar di table[bucket(key, 5)]",
          ],
        },
        {
          title: "Ambil lagi",
          prompt:
            "Tulis isi `get`. Dia cuma membuka bucket milik key itu dan mengembalikan nilai yang jadi pasangannya",
          cases: [
            "kamu mencari cat",
            "a ada di bucket yang salah, karena kamu cuma membuka satu",
          ],
          hints: [
            "cat dan a tinggal di bucket yang sama, jadi membukanya saja belum cukup",
            "Lihat pasangan di bucket itu satu per satu. Kapan sebuah pasangan itu yang kamu cari?",
            "Loop table[bucket(key, 5)]. Kalau pair[0] itu key-nya, return pair[1]",
          ],
        },
        {
          title: "Tanpa key",
          question:
            "Supaya hemat tempat, seorang teman cuma menyimpan nilainya: isi bucket jadi [3, 1], bukan pasangan. Apa yang rusak?",
          options: [
            "Tidak ketahuan nilai mana milik key mana",
            "Table-nya jadi lebih lambat",
            "Tidak ada, hash-nya tetap menemukan yang benar",
          ],
          why: "cat dan a berbagi bucket, jadi tanpa key tidak ada yang tahu 3 itu milik siapa",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Barang hilang",
      summary: "Ganti pencarian yang lambat dengan map",
      blocks: [
        {
          title: "Payung nomor 48.211",
          body: "Sebuah stasiun besar menyimpan semua barang yang tertinggal. Tiap barang dapat label bernomor, lalu masuk ke daftar panjang. Kalau ada yang datang membawa nomor, petugas membaca daftarnya dari atas. Antreannya makin panjang, jadi buat lebih cepat.",
        },
        {
          title: "Dari daftar ke map",
          prompt:
            "Tiap item di `found` itu daftar kecil: labelnya dulu, lalu barangnya. Masukkan semuanya ke `byTag`, supaya sebuah label langsung menunjuk ke barangnya",
          cases: ["ada yang mencari T7", "ada tiga barang yang ditemukan"],
          hints: [
            "Tiap item di daftar jadi satu isi map",
            "Yang kamu pakai untuk mencari itu key-nya. Ada di slot yang mana?",
            "Loop found, lalu set item[1] di key item[0]",
          ],
        },
        {
          title: "Hitung tiap jenis",
          prompt:
            "Kepala stasiun mau tahu berapa banyak barang dari tiap jenis. Isi `counts`, supaya tiap jenis menunjuk ke jumlahnya",
          cases: ["yang ditemukan dua buku dan satu ponsel"],
          hints: [
            "Ponsel pertama dan ponsel kedua butuh perlakuan yang beda",
            "Pertama kali, map belum punya jenis itu. Setelahnya, angkanya naik 1",
            "Di dalam loop: kalau counts sudah punya kind, set ke angka lamanya tambah 1. Kalau belum, set ke 1",
          ],
        },
        {
          title: "Tanpa nomor",
          question:
            "Seseorang kehilangan labelnya. Dia cuma tahu barangnya payung hitam. Seberapa membantu map-nya?",
          options: [
            "Sangat, payungnya ketemu dalam satu langkah",
            "Tidak sama sekali, semua barang harus dicek",
            "Setengahnya, yang bukan payung dilewati",
          ],
          why: "Map cuma bisa langsung menuju key, dan di sini key-nya label. Untuk yang lain, kamu harus melihat semua barang lagi",
        },
        {
          title: "Jelaskan ke atasan",
          question:
            "Stasiun itu punya 200.000 barang hilang. Kata kepala stasiun, map pasti juga melihat semuanya, cuma lebih cepat. Jelaskan apa yang dikerjakan petugas dengan daftarnya, dan apa yang dikerjakan map.",
          sample:
            "Dengan daftar, kita membaca dari atas sampai labelnya cocok. Untuk barang yang ada di akhir, itu 200.000 kali melihat. Map tidak mencari. Dia mengubah label jadi sebuah tempat dan langsung ke sana, jadi tidak ada bedanya mau ada 200 barang atau 200.000.",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Map buatanmu",
      summary: "Ganti nilai, hitung key, rusak hash-nya",
      blocks: [
        {
          title: "Buka tutupnya",
          body: "Semua bagiannya sudah kamu punya: hash yang memilih bucket, bucket yang dipakai bersama, dan pasangan yang menyimpan nilai bersama key-nya. Sekarang gabungkan dengan cara `Map` yang asli, dan tidak ada lagi rahasia di dalamnya.",
        },
        {
          title: "Set dua kali",
          prompt:
            "Di `Map` yang asli, set key yang sama lagi akan mengganti nilainya. Tulis bagian `set` yang belum ada, yang jalan sebelum pasangan baru ditambahkan",
          cases: [
            "key kedua di sebuah bucket di-set lagi",
            "ada key baru yang masuk",
          ],
          hints: [
            "Sebelum menambah pasangan, cari tahu apakah key-nya sudah punya",
            "Kalau pasangannya ketemu, ganti slot keduanya. Apa yang harus terjadi supaya baris terakhir tidak menambah satu lagi?",
            "Lewati pasangan di bucket itu satu per satu. Kalau pair[0] itu key-nya, isi pair[1] dengan value lalu return",
          ],
        },
        {
          title: "Ada berapa isinya",
          prompt:
            "`Map` tahu jumlah isinya. Tulis isi `size`, supaya mengembalikan berapa key yang ada di seluruh table",
          cases: ["table-nya kosong", "satu bucket berisi tiga"],
          hints: [
            "table.length memberi tahu jumlah bucket, dan bukan itu yang dicari",
            "Tiap bucket tahu jumlah pasangannya. Lewati semuanya",
            "Mulai sum dari 0, loop table, tambahkan length dari tiap bucket, lalu return sum",
          ],
        },
        {
          title: "Hash yang parah",
          question:
            "Seseorang mengubah `bucket` supaya selalu mengembalikan 0. Semua test tetap lolos, tapi dengan sejuta key aplikasinya selambat daftar biasa. Kenapa jawabannya tetap benar, dan kenapa lambat?",
          sample:
            "Jawabannya benar karena get tetap membandingkan key di tiap pasangan, jadi dia tidak pernah salah ambil. Lambat karena sejuta pasangan itu semuanya ada di bucket 0. Tugas hash itu menyebar isinya, dan tanpa itu kita kembali mengecek satu per satu.",
        },
      ],
    },
  },
}
