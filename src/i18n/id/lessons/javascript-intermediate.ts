import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/javascript-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["javascript"]["lessons"],
  Slug
> = {
  "function-values": {
    title: "Function itu nilai",
    summary: "Serahkan sebuah function ke function lain",
    blocks: [
      {
        title: "Resep yang bisa diserahkan",
        body: "Function itu nilai, sama seperti angka. Kamu bisa menyimpannya di variabel atau menyerahkannya ke function lain, seperti memberi kartu resep ke teman. `isAdult` itu kartunya. `isAdult(20)` langsung memasaknya. `=>` menulis versi pendeknya: yang masuk di kiri, yang dikembalikan di kanan.",
      },
      {
        title: "Tambah ongkir",
        prompt:
          "Halamannya memanggil `withShipping` dengan sebuah harga, tapi function itu belum ada. Buat dulu: dia mengembalikan harga itu ditambah 5",
        cases: ["harganya 100"],
        hints: [
          "Ini function kecil: satu hal masuk, satu hal keluar",
          "isAdult di langkah bacaan bentuknya sama. Yang beda cuma namanya dan isi di kanan panah",
          "Simpan function di const bernama withShipping. Dia menerima price dan mengembalikan price + 5",
        ],
      },
      {
        title: "Terserah mereka",
        prompt:
          "Ada pelanggan yang mau email, ada yang mau SMS. `notify` menerima pesannya dan sebuah cara untuk mengirim, `send`. Tulis isinya, supaya jalan untuk kedua cara itu dan cara baru apa pun",
        cases: ["tokonya menambah notifikasi push"],
        hints: [
          "notify tidak tahu dia sedang memegang email atau sms, dan memang tidak perlu tahu",
          "Hal kedua yang masuk itu sebuah function. Di langkah bacaan, check memanggil rule yang diberikan kepadanya",
          "Panggil send, dan beri dia pesannya",
        ],
      },
      {
        title: "Kecepatan",
        question:
          "Tombol ini harusnya menyimpan saat ditekan. Apa yang diterima `onPress`?",
        options: [
          "Function save, untuk dipanggil nanti",
          'Teks "saved", karena save sudah jalan duluan',
          "Tidak ada, sampai tombolnya ditekan",
        ],
        why: "Tanda kurungnya menjalankan save saat itu juga, sebelum ada yang menekan. Serahkan kartunya saja: onPress(save)",
      },
      {
        title: "Bawa aturanmu sendiri",
        prompt:
          "`firstMatch` mencari pesanan pertama yang disetujui aturanmu. Pakai dia untuk menyimpan pesanan pertama yang lebih dari 100 di `big`",
        cases: ["ada pesanan yang pas 100"],
        hints: [
          "firstMatch yang mendatangi tiap pesanan. Kamu cuma membawa aturannya",
          "Lihat cara firstMatch memakai rule: dia memberi satu pesanan dan minta jawaban ya atau tidak",
          "Panggil firstMatch dengan orders dan sebuah function yang menerima order dan mengembalikan order.total > 100. Simpan jawabannya di big",
        ],
      },
    ],
  },
  map: {
    title: "Ubah tiap item",
    summary: "Buat daftar baru dari daftar lama dengan map",
    blocks: [
      {
        title: "Masuk satu, keluar satu",
        body: "Kamu kenal loop ini: mulai dari array kosong, ubah tiap item, lalu push hasilnya. `map` itu loop tersebut. Dia mesin di ban berjalan: tiap item masuk, function-mu menentukan apa yang keluar. Hasilnya array baru dengan jumlah item yang sama, dan yang lama tidak berubah.",
      },
      {
        title: "Namanya saja",
        prompt:
          "Menu di halaman butuh daftar yang isinya cuma nama. Buat `names` dari `users`",
        cases: ["ada tiga pengguna lain", "belum ada yang mendaftar"],
        hints: [
          "Jumlah namanya sama dengan jumlah penggunanya. Apa yang masuk, dan apa yang keluar?",
          "Function-mu menerima satu user utuh. Dia cuma perlu mengembalikan satu field-nya",
          "Panggil map di users dengan function yang menerima user dan mengembalikan user.name. Simpan di names",
        ],
      },
      {
        title: "Hilang di jalan",
        question: "Apa yang dicetak kode ini?",
        options: ['["Ana","Budi"]', "[]", "[undefined,undefined]"],
        why: "Tanda { tepat setelah => membuka isi function, dan setelah itu tidak ada yang kembali tanpa return. map menyimpan apa yang dia dapat: undefined, dua kali",
      },
      {
        title: "Baris untuk halaman",
        prompt:
          "Ubah tiap produk jadi teks yang tampil di halaman, seperti di hasil di bawah. Yang stoknya habis tertulis `sold out`",
        cases: ["tehnya habis dan ada jus baru"],
        hints: [
          "Tiap produk menghasilkan satu teks, tapi teksnya ada dua macam",
          "Function-mu bisa memilih seperti function lain. Untuk itu dia butuh kurung kurawal, lalu return di tiap jalannya",
          "Di dalam map, return namanya dengan sold out kalau stoknya 0. Setelah itu, return namanya dengan harganya",
        ],
      },
      {
        title: "Jalan sih, tapi",
        question:
          "Kode ini mencetak semua id dengan benar. Kenapa rekan setim tetap minta diganti loop `for...of`?",
        options: [
          "map membuat array baru, dan tidak ada yang memakainya",
          "map bisa melewatkan sebuah item",
          "console.log tidak jalan di dalam map",
        ],
        why: "map itu artinya: aku sedang membuat daftar baru. Di sini dia membuat array berisi undefined semua, lalu membuangnya. Kalau cuma mau melakukan sesuatu untuk tiap item, pakai loop",
      },
      {
        title: "Kiriman dari server",
        prompt:
          "Server menyimpan nama depan dan belakang terpisah, tapi halamannya mau satu `name`. Buat `people`: untuk tiap baris di `rows`, sebuah object berisi `id` dan `name` lengkapnya",
        cases: ["barisnya Citra Dewi"],
        hints: [
          "Satu baris masuk, satu object baru keluar. Baris kode terakhir mengecek bahwa baris lamanya tidak berubah",
          "Buat object baru untuk tiap baris, jangan menambah field ke yang lama. Dan tanda { tepat setelah => membuka isi function, bukan object, jadi di dalamnya kamu butuh return",
          "Di dalam map, pakai kurung kurawal dan return sebuah object berisi id: row.id dan name yang disusun dari row.first dan row.last",
        ],
      },
    ],
  },
  filter: {
    title: "Simpan sebagian",
    summary: "Buang yang tidak lolos pengecekan dengan filter",
    blocks: [
      {
        title: "Satpam di gerbang",
        body: "`filter` itu satpam di gerbang. Tiap item datang, function-mu menjawab `true` atau `false`, dan cuma yang `true` boleh masuk ke array baru. Itemnya tetap sama, jumlahnya saja yang berkurang. Kalau tidak ada yang lolos, kamu dapat array kosong, bukan error.",
      },
      {
        title: "Yang bisa dibeli",
        prompt:
          "Halamannya cuma menampilkan yang stoknya ada. Buat `available` dari `products`",
        cases: ["semuanya habis"],
        hints: [
          "Produknya sama, cuma lebih sedikit. Apa pertanyaan di gerbangnya?",
          "Function-mu menerima satu produk dan harus menjawab true atau false soal stoknya",
          "Panggil filter di products, dengan function yang mengembalikan product.stock > 0. Simpan di available",
        ],
      },
      {
        title: "Salah alat",
        question: "Ada yang tertukar method-nya. Apa yang dicetak kode ini?",
        options: ["[30]", "[false,true]", "[12,30]"],
        why: "map menyimpan apa pun yang dikembalikan function-mu, jadi yang kamu dapat jawabannya. filter memakai jawaban itu untuk memilih itemnya",
      },
      {
        title: "Keluar dari keranjang",
        prompt:
          "Ana mengeluarkan sesuatu dari keranjangnya. `gone` itu id-nya. Buat `rest`, keranjang tanpa barang itu. Keranjang lamanya tetap utuh, supaya dia bisa membatalkan",
        cases: ["id itu tidak ada di keranjang"],
        hints: [
          "Mengeluarkan satu sama saja dengan menyimpan semua yang lain",
          "Jadi pertanyaan di gerbangnya: apakah ini barang yang berbeda dari yang dikeluarkan?",
          "Filter cart, dan simpan barang kalau item.id !== gone",
        ],
      },
      {
        title: "Mencari satu orang",
        question:
          "Cuma ada satu pengguna dengan id 7. Apa yang dicetak kode ini?",
        options: ["Ana", "Error", "undefined"],
        why: "filter selalu memberi array, walaupun isinya cuma satu pengguna, dan array tidak punya name. Untuk satu item ada find. Aturannya ditulis dengan cara yang sama, dan dia mengembalikan itemnya langsung, atau undefined kalau tidak ada",
      },
      {
        title: "Siapa yang dikirimi kabar",
        prompt:
          "Buat `emails`: alamat semua orang yang mau menerima kabar dan tidak diblokir",
        cases: ["tidak ada yang mau menerima kabar"],
        hints: [
          "Ada dua pekerjaan: kurangi dulu penggunanya, lalu ambil hal lain dari masing-masing",
          "filter mengembalikan array, jadi kamu bisa langsung memanggil map di hasilnya",
          "Filter dengan user.news && !user.blocked, lalu map tiap user jadi user.email",
        ],
      },
    ],
  },
  copies: {
    title: "Salinan dan tautan",
    summary: "Dua nama bisa menunjuk object yang sama",
    blocks: [
      {
        title: "Dua catatan, satu rumah",
        body: "Kotak berlabel itu agak terlalu sederhana. Kalau isinya object, variabel cuma menyimpan jalan ke sana, seperti catatan berisi alamat. `const b = a` menyalin catatannya, bukan rumahnya. Kalau rumahnya dicat lewat satu catatan, yang datang lewat catatan lain juga melihat warna barunya. Angka dan teks lebih sederhana: itu benar-benar disalin.",
      },
      {
        title: "Dua nama untuk satu array",
        prompt:
          "Ada yang menyimpan cadangan keranjang, lalu cadangan sebuah harga. Isi nilainya selagi kodenya berjalan",
        asks: [
          "`const backup = cart` tidak menyalin array-nya. `cart` dan `backup` adalah dua nama untuk array yang sama, jadi item yang ditambahkan lewat satu nama juga ada di nama lainnya",
          "Array-nya cuma satu. Isinya sudah dua item, dan baris ini menambah satu lagi",
          "Angka itu disalin. `oldPrice` punya salinannya sendiri, dan baris ini cuma mengubah `price`",
        ],
      },
      {
        title: "Bangun rumah kedua",
        body: "Tiga titik membongkar isi object atau array. Taruh di dalam kurung baru, dan kamu dapat yang kedua dengan isi yang sama. Sekarang mengubah salinannya tidak mengubah yang pertama. Tapi yang baru cuma bagian luarnya: object di dalamnya tidak ikut disalin, jadi dua-duanya masih memakai object yang sama.",
      },
      {
        title: "Tambah tanpa menyentuh",
        prompt:
          "Tulis isi `addItem`. Dia mengembalikan keranjang dengan barang baru di ujungnya, dan keranjang yang masuk tetap seperti semula",
        cases: ["keranjangnya masih kosong"],
        hints: [
          "push akan mengubah keranjang yang diberikan kepadamu",
          "Buat array baru dulu. Langkah bacaan melakukannya dengan daftar belanja dan cake",
          "Return kurung siku baru, berisi semua isi cart yang dibongkar, lalu item",
        ],
      },
      {
        title: "Harga untuk member",
        prompt:
          "Member bayar 10 lebih murah. Tulis isi `forMembers`: dia mengembalikan produk yang sama dengan harga lebih rendah. Orang lain tetap melihat harga lama",
        cases: ["produknya juga punya stock"],
        hints: [
          "Baris terakhir mencetak lagi produk yang pertama. Apa yang muncul kalau kamu mengubah yang itu?",
          "Salin dulu, baru ubah salinannya",
          "Simpan { ...product } di const, kurangi price-nya 10, lalu return",
        ],
      },
      {
        title: "Kembar",
        question: "Dua object dengan isi yang sama. Apa yang dicetak kode ini?",
        options: ["false", "true", "Error"],
        why: "Untuk object, === bertanya apakah dua catatan menuju rumah yang sama. Ini dua rumah berbeda yang kebetulan mirip",
      },
      {
        title: "Pesanan yang disalin",
        question: "Apa yang dicetak kode ini?",
        options: ["1", "Error", "2"],
        why: "Tiga titik membuat order baru, tapi menyalin catatan ke items. Jadi kedua order berbagi satu daftar. Supaya aman, salin juga daftar itu",
      },
    ],
  },
  "take-apart": {
    title: "Bongkar isinya",
    summary: "Ambil field-nya, dan ubah satu dengan cara aman",
    blocks: [
      {
        title: "Keluarkan isi tasnya",
        body: "`order.name`, `order.total`, `order.paid`: kata yang sama berulang terus. Lebih enak tasnya dibongkar sekali saja. Kurung kurawal di sebelah kiri mengambil field lewat namanya, dan menaruh masing-masing di variabel sendiri. Bisa juga langsung di tempat function menerima sesuatu. Namanya destructuring.",
      },
      {
        title: "Label di kardus",
        prompt:
          "Baris terakhir mencetak label pengiriman, tapi `zip` dan `city` tidak ketemu. Ambil keduanya dari `address`",
        cases: ["dikirim ke Malang"],
        hints: [
          "Ada dua variabel yang belum ada, dan dua-duanya field di address",
          "Langkah bacaan mengambil dua variabel dari order dalam satu baris",
          "Kurung kurawal berisi zip dan city di kiri tanda sama dengan, address di kanannya",
        ],
      },
      {
        title: "Sama, kecuali satu",
        body: "Untuk mengubah satu field tanpa menyentuh yang asli, bongkar object lama ke dalam object baru, lalu tulis nilai barunya setelah itu. Kalau sebuah field muncul dua kali, yang terakhir menang. Jadi tiga titiknya di depan, perubahanmu di belakang.",
      },
      {
        title: "Kalau dibalik",
        question: "Pesanannya belum dibayar. Apa yang dicetak kode ini?",
        options: ["false", "true", "Error, karena paid ditulis dua kali"],
        why: "Yang terakhir menang, dan di sini itu paid lama dari tiga titik. Bongkar dulu, baru tulis perubahanmu",
      },
      {
        title: "Tandai sudah dibayar",
        prompt:
          "Tulis isi `pay`. Dia mengembalikan pesanan dengan `paid` berisi true, dan pesanan yang masuk tetap belum dibayar",
        cases: ["pesanannya juga punya total"],
        hints: [
          "Akhirnya ada dua pesanan: yang lama, dan yang baru yang hampir sama",
          "Langkah bacaan memindahkan Ana ke kota lain dengan cara yang sama",
          "Return kurung kurawal baru: isi order dibongkar dulu, lalu paid: true",
        ],
      },
      {
        title: "Satu baris di keranjang",
        prompt:
          "Ada yang mengganti jumlah satu barang. Tulis isi `setCount`. Dia mengembalikan keranjang baru yang cuma mengubah `count` di barang dengan `id` itu. Keranjang lama dan isinya tetap sama",
        cases: ["yang diganti barang pertama, dan barangnya juga punya price"],
        hints: [
          "Jumlah barang yang keluar sama dengan yang masuk. Method mana yang begitu?",
          "Kebanyakan barang boleh lewat apa adanya. Untuk yang id-nya cocok, kamu butuh salinan yang hampir sama",
          "Di dalam map, return item kalau item.id !== id. Setelah itu, return isi item yang dibongkar di kurung kurawal baru, dengan count: count di ujungnya",
        ],
      },
    ],
  },
  closures: {
    title: "Function yang mengingat",
    summary: "Function menyimpan variabel di sekitarnya",
    blocks: [
      {
        title: "Pergi membawa ransel",
        body: "Function yang dibuat di dalam function lain bisa memakai variabel di sekitarnya, juga setelah function luarnya selesai. Dia pergi membawa ransel, dan isinya variabel itu sendiri, bukan salinannya. Tiap panggilan ke function luar mengemas ransel baru. Function beserta ranselnya disebut closure.",
      },
      {
        title: "Dua pintu",
        question:
          "Dua pintu menghitung pengunjungnya dengan `makeCounter` dari langkah tadi. Apa yang dicetak baris terakhir?",
        options: ["1", "3", "0"],
        why: "Tiap panggilan makeCounter mengemas count-nya sendiri. Pintu depan sudah 2, dan ini pengunjung pertama di pintu belakang",
      },
      {
        title: "Atur biayanya sekali",
        prompt:
          "`addFee(5)` harusnya mengembalikan function yang menambahkan 5 ke harga apa pun yang kamu beri nanti. Tulis isi `addFee`",
        cases: ["biayanya 100"],
        hints: [
          "Saat addFee dipanggil, belum ada yang tahu harganya. Jadi apa yang bisa dia kembalikan?",
          "Function yang menunggu harga. Dia tetap bisa melihat fee, karena dibuat di sebelahnya",
          "Return function yang menerima price dan mengembalikan price + fee",
        ],
      },
      {
        title: "Isi ranselnya",
        question:
          "Namanya diganti setelah function-nya dibuat. Apa yang dicetak kode ini?",
        options: ["Hi, Ana", "Hi, Budi", "Hi, undefined"],
        why: "Function menyimpan variabelnya, bukan foto isinya. Dia baru melihat ke dalam saat dijalankan",
      },
      {
        title: "Nomor antrean",
        prompt:
          "Tiap loket membagikan nomornya sendiri. Tulis isi `makeTickets`: dia mengembalikan function, dan tiap kali function itu dipanggil, keluar nomor berikutnya, dimulai dari `start` itu sendiri",
        cases: ["mulainya dari 10"],
        hints: [
          "Ada yang harus diingat di antara dua panggilan. Tempatnya di mana?",
          "Di sebelah function yang kamu kembalikan, bukan di dalamnya, karena nanti mulai dari awal terus. Dan nomor pertamanya start, bukan start + 1",
          "Simpan nomor berikutnya di let sebelum return. Function yang kamu return mengingatnya di const, menambah 1 ke let, lalu mengembalikan const itu",
        ],
      },
      {
        title: "Cukup sekali",
        prompt:
          "Ada yang menekan Bayar dua kali, dan tokonya menagih dua kali. Tulis isi `once`: dia mengembalikan function yang menjalankan `action` di panggilan pertama, dan setelah itu tidak melakukan apa-apa",
        cases: ["ada dua tombol", "tidak ada yang menekannya"],
        hints: [
          "Apa yang harus diingat function itu supaya tahu ini yang pertama atau bukan?",
          "Sebuah let berisi true atau false, di sebelah function yang kamu kembalikan. Kapan isinya berubah?",
          "Mulai dengan let done = false. Return function yang mengecek !done, mengisi done dengan true, dan memanggil action()",
        ],
      },
    ],
  },
  errors: {
    title: "Kalau ada yang salah",
    summary: "Berhenti dengan throw, tangani dengan catch",
    blocks: [
      {
        title: "Tarik rem darurat",
        body: "`throw` itu rem darurat. Function-nya berhenti di situ, begitu juga yang memanggilnya, terus ke atas sampai ketemu `try`. `catch`-nya menerima error itu, lalu kode lanjut di bawahnya. Kalau tidak ada `try` sama sekali, programnya berhenti. `error.message` itu teks yang kamu tulis.",
      },
      {
        title: "Apa yang masih jalan",
        question: "Huruf apa saja yang dicetak kode ini?",
        options: ["a c", "a b c d", "a c d"],
        why: "Setelah throw, sisa isi try dilewati. catch jalan, lalu kode lanjut seperti tidak terjadi apa-apa",
      },
      {
        title: "Tidak ada yang dikirim",
        prompt:
          "Pesanan tanpa barang tidak bisa dikirim. Tulis baris pertama `ship`, supaya dia berhenti di situ dengan pesan `Empty order`",
        cases: [
          "pesanannya berisi 3 barang",
          "kurirnya dipanggil tepat setelah itu",
        ],
        hints: [
          "Ada dua pesanan yang masuk. Cuma satu yang bermasalah",
          "Langkah bacaan berhenti saat uangnya kurang. Di sini return tidak cukup, karena pemanggilnya akan mengira pesanannya terkirim",
          "Kalau order.items.length 0, throw new Error dengan pesan itu",
        ],
      },
      {
        title: "Satu pesanan rusak",
        prompt:
          "`lineOf` berhenti di pesanan yang tidak punya `total`. Cetak baris tiap pesanan. Untuk yang rusak, cetak id-nya dan apa masalahnya, lalu lanjut ke berikutnya",
        cases: ["dua yang pertama rusak", "lineOf berhenti karena alasan lain"],
        hints: [
          "Setelah catch, kode lanjut di bawahnya. Di bawahnya harus ada pesanan berikutnya",
          "Jadi try-nya membungkus loop, atau ada di dalam loop?",
          "Loop orders. Di dalam loop, try untuk mencetak lineOf(order), dan di catch cetak id serta error.message",
        ],
      },
      {
        title: "Toko yang sunyi",
        question:
          "Orang takut melihat error merah, jadi rekan setim mengganti kodenya jadi `try { save(order) } catch {}`. Error-nya hilang. Sekarang ada pelanggan yang bilang pesanannya tidak pernah datang, dan tidak ada satu pun orang toko yang tahu. Apa yang dilakukan catch kosong itu, dan apa yang akan kamu lakukan dengan error-nya?",
        sample:
          "Catch kosong itu menyembunyikan error-nya, tapi tidak memperbaiki apa-apa. Penyimpanannya tetap gagal, kodenya lanjut seolah berhasil, dan pelanggan maupun toko tidak tahu. Aku akan memberi tahu pelanggan bahwa pesanannya belum tersimpan supaya bisa dicoba lagi, dan mencatat error-nya supaya kami bisa mencari penyebabnya. Kalau kode ini tidak bisa berbuat apa-apa dengan error itu, lebih baik tidak usah ditangkap di sini.",
      },
    ],
  },
  modules: {
    title: "Satu file, satu tugas",
    summary: "Bagi kode antar file dengan export dan import",
    blocks: [
      {
        title: "Etalase di depan",
        body: "Satu file yang panjang bikin susah mencari, jadi program sungguhan dipecah. Tiap file itu toko kecil: yang di gudang tetap di gudang. `export` menaruh sesuatu di etalase, dan file lain mengambilnya lewat nama dengan `import`. `./` artinya di folder yang sama.",
      },
      {
        title: "Ambil dari etalase",
        prompt:
          "Tokonya sudah punya function yang menulis uang dengan benar. Ambil dari `money.js`, supaya baris terakhir jalan",
        cases: ["tokonya pindah ke dolar"],
        hints: [
          "Function-nya sudah ada di etalase file lain. File ini tinggal memintanya",
          "main.js di langkah bacaan punya satu baris untuk itu: nama apa, dan dari file mana",
          'Tulis import, lalu { format }, lalu sebut file-nya, "./money.js", seperti di langkah bacaan',
        ],
      },
      {
        title: "Taruh di etalase",
        prompt:
          "Kali ini kamu menulis file yang satunya. `main.js` meminta `forMembers` dari `offers.js`. Function itu menerima harga dan mengembalikan harga yang 10 lebih murah",
        cases: ["harganya 99"],
        needs:
          "Di sini memang jalan, tapi browser cuma melihat yang kamu taruh di etalase dengan export",
        hints: [
          "Tulis dulu function-nya. Apakah main.js sudah bisa melihatnya?",
          "Isi sebuah file tetap di file itu, sampai kamu menaruhnya di etalase",
          "Tulis export di depan const, atau di depan function",
        ],
      },
      {
        title: "Di gudang",
        question: "Apa yang dicetak `main.js`?",
        options: ["Error", "4", "5"],
        why: "left tidak pernah di-export, jadi main.js tidak kenal nama itu. sell tetap bisa memakainya, karena dibuat di sebelahnya. Ingat ranselnya?",
      },
      {
        title: "Dari dua toko",
        prompt:
          "Cetak satu baris untuk tiap pesanan, dengan total yang ditulis seperti cara toko menulis uang. Semua yang kamu butuhkan ada di dua file itu",
        cases: ["yang pesan cuma Citra"],
        hints: [
          "Ada dua file, jadi ada dua hal yang diambil sebelum mulai",
          "Yang satu memberi daftarnya, yang lain function untuk angkanya. Sisanya loop yang sudah pernah kamu tulis",
          "Import orders dan format, loop orders, lalu cetak namanya, titik dua, dan format(order.total)",
        ],
      },
    ],
  },
  promises: {
    title: "Nanti, bukan sekarang",
    summary: "Promise itu struk untuk nilai yang masih ditunggu",
    blocks: [
      {
        title: "Nomor pesanan di kasir",
        body: "Bertanya ke server butuh waktu, dan kodemu tidak berhenti menunggu. Jadi `loadOrder(7)` memberimu promise, seperti struk bernomor saat kamu pesan makanan. Itu belum makanannya. Kamu lanjut dulu, dan begitu siap, yang kamu titipkan di `.then` jalan. Kalau gagal, `.catch` yang jalan.",
        code: 'console.log("ask")\nloadOrder(7)\n  .then((order) => console.log(order.name))\n  .catch((error) => console.log(error.message))\nconsole.log("go on")\n\n// Mencetak ask, lalu go on, lalu Ana',
      },
      {
        title: "Urutannya bagaimana",
        question: "Apa yang dicetak kode ini, dari pertama sampai terakhir?",
        options: ["1 2 3", "1 3 2", "2 1 3"],
        why: "Baris 2 cuma bertanya, dan bilang apa yang dilakukan nanti. Kodenya langsung lanjut ke 3, dan 2 muncul begitu pesanannya sampai",
      },
      {
        title: "Begitu siap",
        prompt:
          "Cetak nama di pesanan 7. `loadOrder` menerima id, dan memberimu promise untuk pesanan itu. Kamu tidak perlu membuka `shop.js`. Di latihan ini, satu detiknya dipercepat, jadi hasilnya langsung muncul",
        cases: ["pesanan 7 punya Siti"],
        hints: [
          "Yang langsung kamu terima cuma struknya",
          "Bilang apa yang harus terjadi begitu pesanannya sampai. Langkah bacaan melakukannya dengan function",
          "Panggil .then di loadOrder(7), dengan function yang menerima order dan mencetak order.name",
        ],
      },
      {
        title: "Di luar, di bawahnya",
        question:
          "Ada yang mau memakai namanya di luar `.then`. Apa yang dicetak kode ini?",
        options: ["nobody", "Ana", "undefined"],
        why: "Baris terakhir jalan sebelum pesanannya sampai. Apa pun yang butuh pesanan itu harus ada di dalam .then",
      },
      {
        title: "Maaf, tidak ada",
        prompt:
          "Tulis isi `show`. Dia mencetak nama di pesanan. Pesanan 99 tidak ada, jadi promise-nya gagal dengan error. Kalau begitu, cetak `Sorry` dan pesannya, seperti di bawah",
        cases: ["server-nya terlalu sibuk untuk pesanan 12, lalu datang 8"],
        hints: [
          "Tiap struk berakhir dengan salah satu dari dua cara. Kamu butuh rencana untuk keduanya",
          "try dan catch di luarnya tidak menolong, karena error-nya datang belakangan. Promise punya cara sendiri untuk itu",
          "Sambung .catch tepat di belakang .then, dalam satu rangkaian. Kalau ditulis di baris sendiri, dia tidak menjaga hasil .then. Isinya function yang menerima error dan mencetak Sorry: dengan error.message",
        ],
      },
    ],
  },
  await: {
    title: "Tunggu dulu",
    summary: "Tulis kode yang menunggu dari atas ke bawah",
    blocks: [
      {
        title: "Duduk memegang struk",
        body: "Kalau ada `.then` di dalam `.then`, kodenya susah diikuti. `await` menahan function sampai promise-nya siap, lalu memberimu nilainya langsung. Yang duduk menunggu cuma function ini, bagian lain di halaman tetap jalan. Function-nya harus ditandai `async`, dan sejak itu dia sendiri selalu mengembalikan promise. Di dalam modul, `await` juga jalan di luar function.",
        code: 'async function show(id) {\n  const order = await loadOrder(id)\n  console.log(order.name)\n}\n\nshow(7)\nconsole.log("go on")\n\n// Mencetak go on, lalu Ana',
      },
      {
        title: "Ini dulu, baru itu",
        prompt:
          "Tokonya mau mengirim email ke pemesan. Pesanan cuma tahu `userId`, dan `loadUser` mengubahnya jadi pengguna yang punya `email`. Tulis isi `emailFor`, supaya dia mengembalikan alamat itu",
        cases: ["ini pesanan 8"],
        hints: [
          "Kamu tidak bisa meminta penggunanya sebelum tahu itu pesanan siapa",
          "Dua pertanyaan ke server, satu setelah yang lain. Masing-masing memberi promise, jadi masing-masing perlu ditunggu",
          "Await loadOrder(id) ke order, await loadUser(order.userId) ke user, lalu return user.email",
        ],
      },
      {
        title: "Kurang satu kata",
        question: "Apa yang dicetak `show(7)`?",
        options: ["Ana", "Error", "undefined"],
        why: "Tanpa await, order masih berupa struk, dan struk tidak punya name. Tidak ada error, cuma undefined. Kalau kamu melihat itu, cari await yang kelupaan",
      },
      {
        title: "Apa yang kembali",
        question: "Total pesanannya 40. Apa yang terjadi di baris terakhir?",
        options: [
          "Mencetak true, karena totalOf sudah menunggu",
          "Mencetak false, karena total itu promise",
          "Menunggu satu detik, lalu mencetak true",
        ],
        why: "Function async selalu mengembalikan promise, walaupun baris terakhirnya return order.total. Jadi yang memanggilnya juga harus await",
      },
      {
        title: "Kalau yang ditunggu gagal",
        prompt:
          "Kalau sebuah promise gagal, `await` melempar error-nya. Tulis isi `nameOn`: dia mengembalikan nama di pesanan, atau `Unknown order` kalau pesanannya tidak bisa dimuat",
        cases: ["pesanan 9 tidak ada dan 7 punya Siti"],
        hints: [
          "Error-nya keluar dari await. Kamu sudah tahu cara menangani error yang dilempar",
          "Taruh bagian yang menunggu di dalam try. Apa yang dikembalikan function ini kalau sampai di catch?",
          'Di dalam try, await loadOrder(id) dan return name-nya. Di dalam catch, return "Unknown order"',
        ],
      },
    ],
  },
  together: {
    title: "Barengan, bukan antre",
    summary: "Tunggu banyak hal sekaligus",
    blocks: [
      {
        title: "Tiga masakan, sekali tunggu",
        body: "Pesan satu masakan, tunggu, baru pesan berikutnya: tiga masakan yang masing-masing satu menit jadi tiga menit. Kalau dipesan semua sejak awal, kamu cuma menunggu satu menit. `Promise.all` menerima array berisi promise dan menunggu semuanya. Kamu dapat array jawaban, sesuai urutan bertanya. Satu saja gagal, semuanya ikut gagal.",
        code: "// Dua detik\nconst first = await loadOrder(7)\nconst second = await loadOrder(8)\n\n// Satu detik\nconst ids = [7, 8]\nconst tickets = ids.map((id) =>\n  loadOrder(id)\n)\nconst both = await Promise.all(tickets)\nconsole.log(both.length) // 2",
      },
      {
        title: "Bikin lebih cepat",
        prompt:
          "Server butuh satu detik untuk tiap pesanan. Muat pesanan dari semua `ids` ke `orders`, sesuai urutannya. Baris terakhir bilang berapa lama waktunya, dan harus satu detik",
        cases: ["pesanannya 9 dan 7"],
        hints: [
          "Apakah semua pesanan sudah diminta sebelum kamu menunggu yang pertama? Dan apakah caranya jalan untuk daftar id apa pun?",
          "Minta semuanya dulu. Kamu punya array berisi id dan butuh array berisi promise, jadi method mana?",
          "Beri Promise.all hasil ids.map dengan function yang memanggil loadOrder(id). Await itu, dan simpan di orders",
        ],
      },
      {
        title: "Ke mana waktunya",
        question:
          "Tiap pesanan butuh satu detik. Berapa lama sampai kode ini mencetak?",
        options: [
          "Dua detik, karena ada dua await",
          "Langsung, tidak ada yang menunggu server",
          "Satu detik, dua-duanya sudah diminta di awal",
        ],
        why: "Yang memulai pekerjaannya itu panggilannya, await cuma menunggu. Saat a siap, b juga sudah siap. Promise.all tetap lebih baik, karena dia langsung tahu kalau ada yang gagal",
      },
      {
        title: "Tidak semuanya bisa",
        question: "Mana yang harus satu per satu?",
        options: [
          "Cuaca dan berita untuk halaman depan",
          "Sebuah pesanan, lalu pengguna yang id-nya ada di pesanan itu",
          "Foto dari sepuluh produk",
        ],
        why: "Id penggunanya baru ketahuan setelah pesanannya sampai. Yang lain tidak saling butuh, jadi bisa mulai barengan",
      },
      {
        title: "Satu yang gagal",
        prompt:
          "Pesanan 99 tidak ada, dan sekarang seluruh daftarnya ikut gagal. Tulis isi `loadSafe`: dia mengembalikan pesanannya, atau `null` kalau tidak bisa dimuat. `null` artinya memang sengaja kosong",
        cases: ["tidak ada satu pun yang ketemu"],
        hints: [
          "Promise.all cuma gagal kalau salah satu promise-nya gagal. Jadi pastikan tidak ada yang gagal",
          "Bungkus pemuatannya dengan try, dan kembalikan hal lain di catch. Await-nya harus di dalam try, atau error-nya datang saat kamu sudah keluar dari situ",
          "Di dalam try, return await loadOrder(id). Di dalam catch, return null",
        ],
      },
      {
        title: "Halaman yang lambat",
        question:
          "Halaman buatan rekan setim memuat 20 produk di dalam loop `for...of` yang berisi `await`. Tiap produk butuh satu detik, dan orang sudah pergi sebelum halamannya selesai. Produk-produk itu tidak saling berhubungan. Kenapa lambat sekali, dan apa yang akan kamu ubah?",
        sample:
          "Tiap await di dalam loop menahan kodenya sampai produk itu sampai, jadi produk berikutnya bahkan belum diminta sebelum itu. Dua puluh kali satu detik jadi dua puluh detik. Produk-produk itu tidak saling butuh, dan dua puluh belum terlalu banyak untuk server, jadi aku akan meminta semuanya sekaligus dengan mengubahnya jadi promise lewat map, lalu menunggu semuanya barengan dengan Promise.all. Waktunya jadi kira-kira selama yang paling lambat, sekitar satu detik.",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Laporan pesanan",
    summary:
      "Muat pesanan, tetap jalan walaupun ada yang gagal, lalu laporkan totalnya",
    blocks: [
      {
        title: "Senin pagi di warung",
        body: "Warung Ana sekarang menerima pesanan online. Tiap Senin dia mau laporan tentang apa saja yang masuk dan berapa nilainya. Server-nya lambat dan cuma memberi satu pesanan sekali tanya. Pesanan yang dibatalkan tidak dihitung. Kadang ada yang tidak bisa dimuat sama sekali, dan dia mau tahu yang mana, bukan laporan yang berhenti di tengah jalan. Kamu membuatnya bagian demi bagian.",
      },
      {
        title: "Minta satu pesanan",
        prompt:
          "`loadOrder` memberi promise untuk satu pesanan, dan bisa gagal. Tulis isi `tryLoad`, yang tidak pernah gagal: dia mengembalikan pesanannya, atau sebuah object berisi `id` dan `problem`, yaitu pesan dari error-nya",
        cases: ["server-nya terlalu sibuk untuk pesanan 8"],
        hints: [
          "Ada dua akhir yang mungkin, dan dua-duanya harus mengembalikan sesuatu",
          "Await yang gagal melempar error. Tangkap di sini, supaya yang lain tidak perlu",
          "Di dalam try, return await loadOrder(id). Di dalam catch, return sebuah object berisi id dan problem: error.message",
        ],
      },
      {
        title: "Minta semuanya",
        prompt:
          "Tiap pesanan butuh satu detik, dan Ana tidak mau menunggu sedetik untuk masing-masing. Tulis isi `loadAll`: dia mengembalikan hasil `tryLoad` untuk tiap id, dengan urutan yang sama, secepat mungkin",
        cases: ["tidak ada pesanan", "pesanan pertama paling lama datangnya"],
        hints: [
          "Waktu di bawah harus tetap satu detik, berapa pun jumlah id-nya",
          "Mulai semuanya sebelum menunggu satu pun. Kamu butuh satu promise untuk tiap id",
          "Map ids jadi tryLoad(id), dan return Promise.all dari hasilnya",
        ],
      },
      {
        title: "Yang dihitung",
        prompt:
          "`main.js` butuh `withTotals` dari file-mu. Dia mengembalikan daftar baru berisi pesanan yang dihitung saja, jadi tidak ada yang dibatalkan dan tidak ada yang punya `problem`. Masing-masing juga dapat `total`. Pesanan yang masuk tetap seperti semula. Bentuknya bisa dilihat di `orders.js`",
        cases: ["semuanya dihitung, dan main.js juga butuh id-nya"],
        hints: [
          "Ada dua pekerjaan: kurangi dulu pesanannya, lalu tambahkan sesuatu di masing-masing",
          "Baris terakhir main.js mengecek bahwa pesanan lama tidak dapat total. Dan apakah main.js bisa melihat isi file-mu?",
          "Export withTotals. Filter dengan !order.canceled && !order.problem, lalu map tiap order jadi salinan dengan total: totalOf(order.items)",
        ],
      },
      {
        title: "Yang besar saja",
        prompt:
          "Minggu ini Ana mau pesanan yang lebih dari 50, minggu depan yang lebih dari 100. Tulis `over`, supaya dua baris di bawah jalan. Pesanan yang pas sejumlah itu tidak termasuk",
        cases: ["ada pesanan yang pas 50"],
        hints: [
          "filter mau sebuah function. Jadi apa yang harus dikembalikan over(50)?",
          "Aturan untuk satu pesanan, yang masih ingat batasnya",
          "over menerima amount dan mengembalikan function. Function itu menerima order dan mengembalikan order.total > amount",
        ],
      },
      {
        title: "Laporannya",
        prompt:
          "`report.js` berisi `loadAll` dan `withTotals` buatanmu. Muat pesanan 7, 8, 9, dan 10 ke `orders`, lalu cetak satu baris berisi nama dan total untuk tiap pesanan yang dihitung. Pesanan yang gagal sudah dicetak oleh kode di bawah kodemu",
        cases: ["pesanan 7 dibatalkan dan server-nya terlalu sibuk untuk 8"],
        hints: [
          "Ada tiga hal berurutan: ambil alatnya, muat pesanannya, cetak barisnya",
          "loadAll memberi promise, dan di sini kamu ada di luar function, jadi bisa langsung menunggunya. Kode di bawah butuh daftar lengkapnya, jadi withTotals dipakai di mana?",
          "Import dua-duanya, await loadAll([7, 8, 9, 10]) ke orders, lalu loop withTotals(orders) dan cetak name, titik dua, dan total",
        ],
      },
    ],
  },
}
