import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/javascript-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["javascript"]["lessons"],
  Slug
> = {
  "function-values": {
    title: "Function sebagai nilai",
    summary:
      "Memberikan sebuah function ke function lain, supaya dipanggil di sana",
    blocks: [
      {
        title: "Function bisa diberikan ke function lain",
        body: "Function itu nilai, sama seperti angka atau string. Jadi function bisa disimpan di variabel, dan bisa diberikan ke function lain.\n\n`=>` adalah cara yang lebih pendek untuk menulis function, namanya arrow function. Di kiri panah ada parameternya, di kanannya nilai yang dikembalikan. `(age) => age >= 18` menerima umur, lalu mengembalikan `true` atau `false`.\n\nDi kode ini, `isAdult` berisi function itu. Dengan tanda kurung, `isAdult(20)` memanggilnya. Tanpa tanda kurung, `isAdult` adalah function-nya sendiri. Jadi `check(12, isAdult)` memberikan function itu ke `check`. Di dalam `check` namanya jadi `rule`, dan `rule(age)` memanggilnya dengan 12. Dengan cara ini, `check` bisa dipakai dengan aturan apa pun.",
      },
      {
        title: "Tulis function yang menambah ongkir",
        prompt:
          "Halamannya memanggil `withShipping` dengan sebuah harga, tapi function itu belum ada. Tulis function-nya, supaya mengembalikan harga itu ditambah 5 untuk ongkir",
        cases: ["harganya 100"],
        hints: [
          "Ini function kecil: satu harga masuk, dan harga yang lain dikembalikan",
          "Bentuknya bisa sama seperti isAdult di langkah bacaan. Yang beda cuma namanya dan bagian di kanan panah",
          "Buat const bernama withShipping. Isinya arrow function yang menerima price dan mengembalikan price + 5",
        ],
      },
      {
        title: "Kirim pesan lewat email atau SMS",
        prompt:
          "Ada pelanggan yang mau email, ada yang mau SMS. `notify` menerima `text` yang mau dikirim, dan `send`, yaitu function yang mengirimnya. Tulis isi `notify`, supaya jalan untuk `email`, untuk `sms`, dan untuk cara lain yang ditambahkan toko nanti",
        cases: ["tokonya menambah notifikasi push"],
        hints: [
          "notify tidak perlu mengecek apakah yang diterima itu email atau sms. Keduanya dipanggil dengan cara yang sama",
          "Parameter kedua berisi sebuah function. Di langkah bacaan, check juga menerima function lalu memanggilnya",
          "Panggil send, dan masukkan pesannya di dalam tanda kurung",
        ],
      },
      {
        title: "Yang diterima tombol simpan",
        question:
          "Tombol ini seharusnya menyimpan waktu ditekan. `save` adalah arrow function tanpa parameter, dan kurung kurawalnya ada karena isinya lebih dari satu baris. Apa yang diterima `onPress` di sini?",
        options: [
          "Function save, untuk dipanggil nanti",
          'Teks "saved", karena save sudah jalan duluan',
          "Tidak ada, sampai tombolnya ditekan",
        ],
        why: 'Karena ada tanda kurung, `save()` langsung jalan, sebelum ada yang menekan tombolnya. `onPress` cuma menerima hasilnya: teks "saved". Supaya function-nya dipanggil nanti oleh tombolnya, berikan function-nya sendiri, tanpa tanda kurung: `onPress(save)`',
      },
      {
        title: "Cari pesanan besar yang pertama",
        prompt:
          "`firstMatch` menelusuri pesanan, dan mengembalikan pesanan pertama yang membuat `rule` menghasilkan true. Pakai function ini untuk menyimpan pesanan pertama dengan `total` lebih dari 100 di `big`. Pesanan yang pas 100 tidak termasuk",
        cases: ["ada pesanan yang pas 100"],
        hints: [
          "Loop-nya sudah ada di dalam firstMatch, jadi kamu tidak perlu menulisnya. Kamu cuma menentukan aturan yang dipakai",
          "Lihat cara firstMatch memakai rule. rule dipanggil dengan satu pesanan, dan hasilnya harus true atau false",
          "Panggil firstMatch dengan orders, dan dengan arrow function yang menerima order lalu mengembalikan order.total > 100. Simpan hasilnya di big",
        ],
      },
    ],
  },
  map: {
    title: "Mengubah semua item dengan map",
    summary: "Membuat array baru berisi versi yang sudah diubah dari tiap item",
    blocks: [
      {
        title: "map membuat array baru dari setiap item",
        body: "Sering kali kamu butuh versi yang sudah diubah dari setiap item di array, misalnya semua harga dikali dua. Dengan loop, kamu mulai dari array kosong lalu push tiap hasilnya. `map` melakukan itu untukmu. `map` adalah method: function yang dipanggil di sebuah nilai lewat titik, seperti `push`.\n\n`map` memanggil function-mu satu kali untuk setiap item, dan menaruh hasilnya di array baru. Jumlah itemnya sama dengan array lama, dan array lamanya tidak berubah.\n\nDi kode ini, function-nya menerima 5 dan mengembalikan 10, lalu menerima 10 dan mengembalikan 20. Arrow function ini memakai kurung kurawal supaya bisa berisi beberapa baris, tapi `return` harus ditulis sendiri. Tanpa kurung kurawal, yang dikembalikan adalah isi di kanan panah.",
      },
      {
        title: "Buat daftar nama",
        prompt:
          "Menu di sebuah halaman butuh array yang isinya cuma nama. Buat `names` dari `users`, dengan urutan yang sama. Kalau belum ada pengguna, hasilnya array kosong",
        cases: ["ada tiga pengguna lain", "belum ada yang mendaftar"],
        hints: [
          "Jumlah namanya sama dengan jumlah penggunanya. Apa yang masuk ke function-mu, dan apa yang harus dikembalikan?",
          "Function-mu menerima satu object user yang utuh. Yang perlu dikembalikan cuma satu field-nya",
          "Panggil map di users, dengan function yang menerima user dan mengembalikan user.name. Simpan hasilnya di names",
        ],
      },
      {
        title: "Kurung kurawal setelah panah",
        question: "Apa yang dicetak kode ini?",
        options: ['["Ana","Budi"]', "[]", "[undefined,undefined]"],
        why: "Arrow function ini memakai kurung kurawal, tapi tidak ada `return`-nya. Jadi `user.name` cuma dibaca dan tidak dipakai. Function tanpa `return` mengembalikan `undefined`, dan `map` menaruh itu di array baru, satu untuk masing-masing dari kedua pengguna",
      },
      {
        title: "Ubah produk jadi baris teks",
        prompt:
          "Buat `lines` dari `products`: array berisi satu teks untuk tiap produk. Biasanya isinya nama, titik dua, dan harga. Kalau `stock`-nya 0, harganya diganti dengan `sold out`",
        cases: ["tehnya habis dan ada jus baru"],
        hints: [
          "Tiap produk menghasilkan satu teks, tapi teksnya ada dua macam",
          "Function-mu bisa memakai if, seperti function lain. Untuk itu perlu kurung kurawal, dan satu return untuk masing-masing teks",
          "Di dalam map, return namanya dengan sold out kalau stoknya 0. Di bawahnya, return namanya dengan harganya",
        ],
      },
      {
        title: "Mencetak dengan map",
        question:
          "Kode ini mencetak id semua pesanan dengan benar. Tapi rekan setim tetap minta kodenya ditulis dengan loop `for...of`. Kenapa?",
        options: [
          "map membuat array baru, dan tidak ada yang memakainya",
          "map bisa melompati sebuah item",
          "console.log tidak jalan di dalam map",
        ],
        why: "`map` selalu membuat array baru. Di sini function-nya tidak mengembalikan apa-apa, jadi array itu isinya `undefined` semua dan tidak ada yang memakainya. Orang yang membaca kodenya juga jadi bingung, karena `map` membuat mereka mengira ada daftar baru. Kalau cuma mau melakukan sesuatu dengan tiap item, pakai loop",
      },
      {
        title: "Gabungkan nama depan dan belakang",
        prompt:
          "Server mengirim `first` dan `last` sebagai dua field, tapi halamannya butuh satu `name`. Buat `people` dari `rows`: untuk tiap baris, satu object baru berisi `id` dan `name` lengkapnya. Object di `rows` harus tetap seperti semula",
        cases: ["barisnya Citra Dewi"],
        hints: [
          "Untuk tiap baris, satu object baru dikembalikan. Baris kode terakhir mengecek bahwa baris yang lama tidak dapat name",
          "Return object baru, jangan menambah field ke yang lama. Tanda { tepat setelah panah dibaca JavaScript sebagai awal isi function, jadi tulis return di dalamnya",
          "Di dalam map, pakai kurung kurawal dan return sebuah object berisi id: row.id, dan name yang disusun dari row.first dan row.last",
        ],
      },
    ],
  },
  filter: {
    title: "Memilih item dengan filter",
    summary: "Membuat array baru yang isinya cuma item yang lolos pengecekan",
    blocks: [
      {
        title: "filter menyimpan item yang lolos pengecekan",
        body: "`filter` membuat array baru yang isinya cuma sebagian item. Kamu memberinya function yang menerima satu item dan mengembalikan `true` atau `false`. Kalau `true`, itemnya masuk ke array baru. Kalau `false`, itemnya tidak ikut.\n\nDi kode ini, function-nya mengecek setiap umur. 12 hasilnya `false`, 30 `true`, 17 `false`, dan 45 `true`. Jadi `adults` berisi [30,45]. Array lamanya tidak berubah: `ages` tetap punya 4 item.\n\nIni beda dengan `map`. Dengan `map`, jumlah itemnya sama seperti sebelumnya, dan tiap item bisa diubah. Dengan `filter`, itemnya tetap sama, tapi jumlahnya bisa berkurang. Kalau tidak ada yang lolos, hasilnya array kosong, bukan error.",
      },
      {
        title: "Tampilkan yang stoknya masih ada",
        prompt:
          "Sebuah halaman cuma boleh menampilkan produk yang masih bisa dibeli. Buat `available` dari `products`, berisi semua produk yang `stock`-nya minimal satu",
        cases: ["semuanya habis"],
        hints: [
          "Kamu mau object produk yang sama, cuma lebih sedikit. Untuk produk yang mana function-mu harus mengembalikan true?",
          "Function-mu menerima satu produk. Hasilnya harus true atau false, dan itu bergantung pada stoknya",
          "Panggil filter di products, dengan function yang mengembalikan product.stock > 0. Simpan hasilnya di available",
        ],
      },
      {
        title: "Pengecekan yang sama dengan map",
        question:
          "Seseorang mau mengambil yang sudah dewasa, tapi menulis `map`, padahal butuhnya `filter`. Apa yang dicetak kode ini?",
        options: ["[30]", "[false,true]", "[12,30]"],
        why: "`map` menaruh hasil function-mu di array baru. Di sini hasilnya adalah jawaban dari `age >= 18`: `false` untuk 12 dan `true` untuk 30. `filter` memakai jawaban itu untuk memilih umur mana yang disimpan, dan hasilnya [30]",
      },
      {
        title: "Keluarkan barang dari keranjang",
        prompt:
          "Ana mengeluarkan satu barang dari keranjangnya. `gone` adalah `id` barang itu. Buat `rest`, array baru berisi semua barang yang lain. `cart` harus tetap sama, supaya dia masih bisa membatalkannya. Kalau tidak ada barang dengan id itu, isi `rest` lengkap",
        cases: ["id itu tidak ada di keranjang"],
        hints: [
          "Mengeluarkan satu barang sama saja dengan menyimpan semua yang lain",
          "Jadi function-mu harus mengembalikan true untuk setiap barang yang id-nya beda. Kamu tahu tanda untuk tidak sama",
          "Filter cart, dengan function yang mengembalikan item.id !== gone",
        ],
      },
      {
        title: "Mencari satu pengguna",
        question:
          "Cuma ada satu pengguna dengan id 7. Apa yang dicetak kode ini?",
        options: ["Ana", "Error", "undefined"],
        why: "`filter` selalu memberi array, juga kalau cuma satu pengguna yang lolos. Jadi `found` adalah array berisi object Ana, dan array tidak punya field `name`. Kalau kamu mau satu item, pakai `find`. Function yang diberikan sama, tapi yang dikembalikan item pertama yang lolos, atau `undefined` kalau tidak ada",
      },
      {
        title: "Kumpulkan alamat untuk newsletter",
        prompt:
          "Buat `emails` dari `users`: array berisi `email` semua orang yang mau menerima kabar (`news`) dan tidak diblokir (`blocked`). Kalau tidak ada, hasilnya array kosong",
        cases: ["tidak ada yang mau menerima kabar"],
        hints: [
          "Ada dua hal yang harus dilakukan. Simpan dulu sebagian penggunanya, lalu ambil satu field dari masing-masing",
          "filter mengembalikan array, jadi kamu bisa langsung memanggil map di belakangnya, di hasilnya",
          "Filter dengan user.news && !user.blocked, lalu map tiap user jadi user.email",
        ],
      },
    ],
  },
  copies: {
    title: "Menyalin object dan array",
    summary:
      "Kapan dua variabel memakai satu object yang sama, dan cara membuat salinan sungguhan",
    blocks: [
      {
        title: "Dua variabel bisa memakai satu object",
        body: 'Untuk angka dan teks, `const b = a` menyalin nilainya. Untuk object dan array tidak begitu. Di situ variabelnya berisi referensi, yang cuma menunjukkan di mana object-nya berada. `const b = a` menyalin referensi itu, jadi kedua variabel menuju object yang sama.\n\nDi kode ini, `a` dan `b` adalah dua nama untuk satu object. `b.door = "blue"` mengubah object itu, jadi `a.door` juga jadi blue.\n\nDi gambar ini, rumahnya adalah object, dan tiap catatan berisi alamat adalah variabel. Budi menyalin catatan Ana, bukan rumahnya. Waktu dia mengecat pintunya, Ana juga melihat pintu biru. Setelah itu ada salinan sungguhan, yaitu rumah kedua. Yang membuatnya `{ ...a }`, dan titik-titik itu dijelaskan di langkah bacaan berikutnya.',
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
        title: "Tiga titik membuat salinan sungguhan",
        body: 'Untuk benar-benar menyalin object atau array, ada tiga titik yang disebut spread. Tiga titik ini mengeluarkan semua isinya. Taruh itu di dalam kurung kurawal atau kurung siku yang baru, dan kamu dapat object atau array baru dengan isi yang sama.\n\nDi kode ini, `{ ...a }` adalah object baru dengan field milik `a`. Waktu `b.door` jadi blue, `a.door` tetap yellow. `[...list, "cake"]` adalah array baru: pertama semua isi `list`, lalu cake. `list` sendiri tetap punya 1 item.\n\nHati-hati, yang baru cuma object atau array yang paling luar. Kalau sebuah field berisi object lain, yang disalin cuma referensinya, jadi object itu masih dipakai bersama.',
      },
      {
        title: "Tambah barang di keranjang baru",
        prompt:
          "`addItem` menerima `cart` dan `item`. Tulis isinya, supaya mengembalikan keranjang dengan semua isi yang lama dan barang baru di ujungnya. Keranjang yang masuk harus tetap sama",
        cases: ["keranjangnya masih kosong"],
        hints: [
          "push tidak cocok di sini, karena mengubah keranjang yang diberikan kepadamu",
          "Return array baru. Langkah bacaan melakukannya waktu menambahkan cake",
          "Return kurung siku yang baru. Di dalamnya, taruh dulu semua isi cart dengan tiga titik, lalu item",
        ],
      },
      {
        title: "Harga lebih murah untuk member",
        prompt:
          "Member membayar 10 lebih murah untuk sebuah produk. Tulis isi `forMembers`, supaya mengembalikan produk dengan `price` yang lebih rendah itu. Field lainnya tetap sama. Produk yang masuk tetap punya harga lama, karena pelanggan lain masih membayar harga itu",
        cases: ["produknya juga punya stock"],
        hints: [
          "Baris terakhir mencetak lagi harga produk yang pertama. Apa yang muncul kalau function-mu mengubah object itu?",
          "Buat salinan produknya dulu, lalu ubah salinannya",
          "Simpan { ...product } di sebuah const, kurangi price-nya 10, lalu return",
        ],
      },
      {
        title: "Membandingkan dua object",
        question:
          "Kedua object ini punya field yang sama dengan nilai yang sama. Apa yang dicetak kode ini?",
        options: ["false", "true", "Error"],
        why: "Untuk object, `===` mengecek apakah kedua variabel menuju object yang sama. Field-nya tidak dilihat. `first` dan `second` adalah dua object terpisah yang cuma kelihatan sama, jadi hasilnya `false`",
      },
      {
        title: "Menyalin pesanan yang berisi daftar",
        question: "Apa yang dicetak kode ini?",
        options: ["1", "Error", "2"],
        why: "Tiga titik membuat object pesanan yang baru, tapi field `items` berisi array, dan yang disalin cuma referensinya. Jadi kedua pesanan memakai satu array yang sama, dan cake ada di keduanya. Supaya tidak begitu, salin juga array-nya: `items: [...order.items]`",
      },
    ],
  },
  "take-apart": {
    title: "Mengambil field dari object",
    summary:
      "Menaruh field di variabel sendiri, dan menyalin object dengan satu perubahan",
    blocks: [
      {
        title: "Destructuring menaruh field di variabel",
        body: "Kalau `order.name` dan `order.total` dipakai beberapa kali, lebih enak kalau keduanya punya variabel sendiri. Destructuring melakukannya dalam satu baris. Nama field-nya ditulis di dalam kurung kurawal, di kiri tanda sama dengan, dan object-nya di kanan.\n\nJadi `const { name, total } = order` membuat variabel `name` berisi nilai `order.name`, dan `total` berisi nilai `order.total`. Namanya harus sama dengan nama field-nya, tapi kamu boleh mengambil yang perlu saja, dengan urutan bebas. Object-nya sendiri tidak berubah.\n\nIni juga bisa dipakai di parameter function. `line` dipanggil dengan satu pesanan utuh, lalu langsung mengambil `name` dan `total` dari situ.",
      },
      {
        title: "Ambil kota dan kode pos dari alamat",
        prompt:
          "Baris terakhir mencetak label pengiriman dengan `zip` (kode pos) dan `city` (kota), tapi kedua variabel itu belum ada. Buat keduanya, dengan nilai dari dua field itu di `address`",
        cases: ["dikirim ke Malang"],
        hints: [
          "Ada dua variabel yang belum ada. Namanya sama dengan nama field di address",
          "Di langkah bacaan, satu baris mengambil dua field dari sebuah pesanan. Untuk alamat caranya sama",
          "Tulis const, lalu zip dan city di dalam kurung kurawal, tanda sama dengan, dan address",
        ],
      },
      {
        title: "Menyalin object dan mengubah satu field",
        body: 'Sering kali kamu butuh object yang hampir sama dengan object lain, cuma satu field-nya yang beda, dan object lamanya harus tetap utuh. Caranya: salin object itu dengan tiga titik, lalu tulis field yang berubah di belakangnya.\n\nDi kode ini, `{ ...user, city: "Malang" }` pertama menerima semua field dari `user`, jadi juga `city` dengan nilai Bogor. Setelah itu ada `city` lagi, dengan nilai Malang. Kalau sebuah field ditulis dua kali, yang dipakai nilai terakhir. Jadi `moved` punya nama Ana dan kota Malang, dan `user` tetap Bogor.\n\nKarena itu tiga titiknya ditulis duluan, dan perubahanmu setelahnya.',
      },
      {
        title: "Kalau tiga titiknya di belakang",
        question: "Pesanannya belum dibayar. Apa yang dicetak kode ini?",
        options: ["false", "true", "Error, karena paid ditulis dua kali"],
        why: "`done` pertama menerima `paid: true`. Lalu tiga titik menambahkan semua field dari `order`, termasuk `paid: false`. Yang dipakai nilai terakhir, jadi `done.paid` itu `false`. Tulis `...order` dulu, lalu `paid: true` setelahnya",
      },
      {
        title: "Tandai pesanan sudah dibayar",
        prompt:
          "Tulis isi `pay`. Function ini mengembalikan pesanan dengan field yang sama seperti pesanan yang masuk, tapi `paid`-nya true. Pesanan yang masuk harus tetap belum dibayar",
        cases: ["pesanannya juga punya total"],
        hints: [
          "Akhirnya ada dua pesanan: yang lama, dan yang baru yang hampir sama",
          "Di langkah bacaan, object Ana disalin dengan kota yang lain. Ini sama, cuma field-nya beda",
          "Return kurung kurawal yang baru, isinya tiga titik dan order dulu, lalu paid: true",
        ],
      },
      {
        title: "Ubah jumlah satu barang",
        prompt:
          "Seseorang mengubah jumlah satu barang yang dia beli. Tulis isi `setCount`. Function ini mengembalikan keranjang baru, di mana barang dengan `id` itu punya `count` yang baru, dan barang lainnya sama. Keranjang lama dan barang di dalamnya harus tetap seperti semula",
        cases: ["yang diganti barang pertama, dan barangnya juga punya price"],
        hints: [
          "Jumlah barang di keranjang baru sama dengan yang lama. Method mana yang menghasilkan itu?",
          "Barang dengan id lain bisa langsung masuk ke keranjang baru. Untuk yang id-nya cocok, buat salinan dengan satu field yang berubah",
          "Di dalam map, return item itu sendiri kalau item.id !== id. Di bawahnya, return salinannya dengan tiga titik, dan count: count di ujungnya",
        ],
      },
    ],
  },
  closures: {
    title: "Closure",
    summary: "Membuat function yang mengingat nilai di antara dua panggilan",
    blocks: [
      {
        title: "Function menyimpan variabel di sekitarnya",
        body: "Function bisa memakai variabel yang ada di tempat function itu dibuat. Kalau tempatnya di dalam function lain, variabel itu tetap disimpan, juga setelah function luarnya selesai. Function bersama variabel yang disimpannya disebut closure.\n\nDi kode ini, `makeCounter` membuat variabel `count` dan mengembalikan function yang menambah 1 ke situ. `front` adalah function itu. Setiap panggilan `front` memakai `count` yang sama, jadi panggilan pertama memberi 1 dan yang kedua 2.\n\nDi gambar ini, `front` adalah kurir, dan ranselnya berisi apa yang disimpan function itu. Isinya variabelnya sendiri, bukan salinan nilainya. Dan setiap panggilan `makeCounter` membuat `count` baru, untuk function yang baru.",
      },
      {
        title: "Dua penghitung dari satu function",
        prompt:
          "`makeCounter` mengembalikan function yang menghitung. `front` dan `back` menghitung pengunjung di dua pintu. Isi nilainya",
        asks: [
          "`front` masih menyimpan `count` yang dibuat waktu `makeCounter` jalan untuknya. Isinya 0, dan baris ini menaikkannya satu",
          "Ini `front` lagi, jadi `count`-nya sama dengan pemanggilan sebelumnya. Nilainya tetap tersimpan di antara dua pemanggilan",
          "Ini `back`. Untuk `back`, `makeCounter` jalan sekali lagi, jadi dia punya `count` sendiri yang belum pernah ditambah",
          "`c` berisi nilai yang dikembalikan `back`, yaitu `count` milik `back` saja",
        ],
      },
      {
        title: "Buat function yang menambahkan biaya",
        prompt:
          "`addFee` menerima `fee` dan mengembalikan sebuah function. Function itu menerima harga dan mengembalikan harga ditambah biayanya. Jadi `addFee(5)` memberi function yang menambahkan 5 ke setiap harga. Tulis isi `addFee`",
        cases: ["biayanya 100"],
        hints: [
          "Waktu addFee dipanggil, harganya belum ada. Jadi yang dikembalikan tidak bisa berupa jumlah. Lalu apa?",
          "Yang dikembalikan adalah function dengan parameter untuk harganya. Function itu tetap bisa memakai fee, karena dibuat di dalam addFee",
          "Return arrow function yang menerima price dan mengembalikan price + fee",
        ],
      },
      {
        title: "Variabelnya berubah setelah itu",
        question:
          "`name` diberi nilai baru setelah function-nya dibuat. Apa yang dicetak kode ini?",
        options: ["Hi, Ana", "Hi, Budi", "Hi, undefined"],
        why: "Yang disimpan function itu variabel `name`, bukan nilainya waktu function dibuat. Variabelnya baru dibaca waktu function dipanggil. Saat itu isi `name` sudah Budi",
      },
      {
        title: "Bagikan nomor antrean",
        prompt:
          "Di sebuah aula besar, tiap loket memberi nomor ke pengunjungnya. Tulis isi `makeTickets`. Function ini mengembalikan function lain, yang memberi nomor berikutnya setiap kali dipanggil. Nomor pertamanya adalah `start` itu sendiri, dan tiap loket punya urutan nomornya sendiri",
        cases: ["mulainya dari 10"],
        hints: [
          "Di antara dua panggilan, function-nya harus ingat nomor berikutnya. Nomor itu disimpan di mana?",
          "Simpan di variabel di luar function yang kamu kembalikan, tapi masih di dalam makeTickets. Kalau di dalam function yang dikembalikan, nomornya mulai dari awal lagi di setiap panggilan. Dan nomor pertamanya start, bukan start + 1",
          "Simpan nomor berikutnya di sebuah let. Function yang kamu return menaruh nomor itu di const, menambah let-nya dengan 1, lalu return const itu",
        ],
      },
      {
        title: "Jalankan function cuma satu kali",
        prompt:
          "Seseorang menekan Bayar dua kali, dan tokonya menagih dua kali. Tulis isi `once`. Function ini menerima function `action`, dan mengembalikan function yang memanggil `action` di panggilan pertama. Kalau dipanggil lagi, tidak terjadi apa-apa",
        cases: ["ada dua tombol", "tidak ada yang menekannya"],
        hints: [
          "Apa yang harus diingat function yang dikembalikan, supaya tahu apakah ini panggilan pertama?",
          "Simpan true atau false di sebuah let, di luar function yang kamu kembalikan. Kapan isinya harus berubah?",
          "Mulai dengan let done = false. Return function yang mengecek !done, dan di dalam if itu mengisi done dengan true lalu memanggil action()",
        ],
      },
    ],
  },
  errors: {
    title: "Melempar dan menangkap error",
    summary:
      "Berhenti kalau ada yang salah, dan menentukan apa yang terjadi setelahnya",
    blocks: [
      {
        title: "throw menghentikan kode, dan catch menanganinya",
        body: "Kadang sebuah function tidak bisa menyelesaikan tugasnya, misalnya karena uang pelanggan kurang. Dengan `throw`, kamu menghentikannya dan memberi tahu alasannya. `new Error(...)` membuat error, dan teksmu disimpan di field `message`.\n\n`throw` langsung mengakhiri function itu. Function yang memanggilnya ikut berhenti, dan seterusnya, sampai kodenya berada di dalam `try`. Lalu kode di `catch` jalan dan menerima error itu, dan programnya lanjut di bawahnya. Kalau tidak ada `try` sama sekali, seluruh program berhenti.\n\nDi kode ini, 5 lebih kecil dari 20, jadi `change` melempar error dan `return`-nya tidak pernah tercapai. `console.log` di dalam `try` tidak mencetak apa-apa. Lalu `catch` mencetak pesannya, dan setelah itu Next, please dicetak.",
      },
      {
        title: "Baris mana yang masih jalan setelah throw",
        question: "Huruf apa saja yang dicetak kode ini?",
        options: ["a c", "a b c d", "a c d"],
        why: "a dicetak duluan. Lalu `throw` menghentikan isi `try`, jadi b tidak dicetak. `catch` mencetak c. Sekarang error-nya sudah ditangani, jadi programnya lanjut di bawahnya dan mencetak d juga",
      },
      {
        title: "Tolak pesanan yang kosong",
        prompt:
          "Pesanan tanpa barang tidak bisa dikirim. Tulis baris pertama `ship`. Kalau `items` kosong, function-nya harus berhenti di situ dengan error yang pesannya `Empty order`. Pesanan lain tetap dikirim seperti biasa",
        cases: [
          "pesanannya berisi 3 barang",
          "kurirnya dipanggil tepat setelah itu",
        ],
        hints: [
          "Ada dua pesanan yang masuk, dan cuma satu yang bermasalah. Bagaimana itu kelihatan dari items-nya?",
          "Di langkah bacaan, function-nya berhenti kalau uangnya kurang. Lakukan itu juga di sini. Kalau cuma return, kode yang memanggil ship mengira pesanannya sudah dikirim",
          "Kalau order.items.length itu 0, throw new Error dengan pesan itu",
        ],
      },
      {
        title: "Lanjut setelah pesanan yang bermasalah",
        prompt:
          "`lineOf` membuat satu baris teks untuk sebuah pesanan, tapi melempar error kalau ada yang salah dengan pesanan itu. Cetak baris untuk setiap pesanan di `orders`. Untuk pesanan yang error, cetak `id`-nya, titik dua, dan pesan error-nya, lalu lanjut ke pesanan berikutnya",
        cases: ["dua yang pertama rusak", "lineOf berhenti karena alasan lain"],
        hints: [
          "Setelah catch, programnya lanjut di bawahnya. Di sini lanjutannya harus pesanan berikutnya",
          "Kalau sebuah error mengakhiri loop, pesanan yang lain tidak pernah dicetak. Jadi try-nya di luar loop, atau di dalamnya?",
          "Telusuri orders. Di dalam loop, cetak lineOf(order) di dalam try, dan di catch cetak order.id dan error.message",
        ],
      },
      {
        title: "Jelaskan akibat catch yang kosong",
        question:
          "Pelanggan sebuah toko melihat pesan error merah, jadi rekan setim mengganti kodenya jadi `try { save(order) } catch {}`. Pesannya hilang. Tapi sekarang ada pelanggan yang bilang pesanannya tidak pernah datang, dan tidak ada orang toko yang tahu. Apa yang dilakukan `catch` kosong itu, dan apa yang akan kamu lakukan dengan error-nya?",
        sample:
          "Catch kosong itu menyembunyikan error-nya, tapi tidak menyelesaikan apa-apa. Penyimpanannya tetap gagal, dan kodenya lanjut seolah-olah berhasil. Jadi pelanggan mengira pesanannya aman, dan tokonya tidak tahu apa-apa. Aku akan memberi tahu pelanggan bahwa pesanannya belum tersimpan, supaya bisa dicoba lagi. Error-nya juga akan kucatat di log, supaya kami bisa mencari penyebabnya. Kalau kode ini tidak bisa berbuat apa-apa dengan error itu, lebih baik error-nya tidak ditangkap di sini.",
      },
    ],
  },
  modules: {
    title: "Membagi kode ke beberapa file",
    summary: "Berbagi function dan nilai antar file dengan export dan import",
    blocks: [
      {
        title: "export dan import menghubungkan file",
        body: "Di satu file yang panjang, mencari sesuatu jadi susah. Karena itu program dibagi ke beberapa file. File seperti ini disebut modul.\n\nYang kamu buat di sebuah modul cuma bisa dipakai di file itu sendiri. Kalau mau dipakai di tempat lain juga, tulis `export` di depannya, lalu file lain mengambilnya dengan `import`.\n\nKode ini menunjukkan dua file. `prices.js` punya `fee`, dan function `withFee` yang menambahkannya ke sebuah harga. Yang diberi `export` cuma `withFee`. `main.js` mengambil function itu dengan `import`: namanya ditulis di dalam kurung kurawal, dan nama file-nya setelah `from`. `./` artinya file itu ada di folder yang sama. Setelah itu, `main.js` bisa memanggil `withFee` seperti function-nya sendiri.",
      },
      {
        title: "Import function dari file lain",
        prompt:
          "`money.js` punya function `format` yang menulis jumlah uang dengan cara toko ini. Ambil function itu dari file tersebut, supaya baris terakhir jalan",
        cases: ["tokonya pindah ke dolar"],
        hints: [
          "Function-nya sudah di-export oleh file yang lain. File ini tinggal meng-import",
          "main.js di langkah bacaan punya satu baris untuk ini. Isinya nama yang dibutuhkan, dan file asalnya",
          'Tulis import, lalu { format }, lalu sebut file-nya, "./money.js", seperti di langkah bacaan',
        ],
      },
      {
        title: "Export function untuk file lain",
        prompt:
          "Kali ini kamu menulis file yang satunya, `offers.js`. `main.js` meng-import `forMembers` dari situ. Tulis function itu, yang menerima harga dan mengembalikan harga yang 10 lebih murah",
        cases: ["harganya 99"],
        needs:
          "Di sini memang jalan, tapi di browser, file lain cuma bisa meng-import yang diberi export di depannya",
        hints: [
          "Tulis dulu function-nya. Apa main.js sudah bisa memakainya?",
          "Yang kamu buat di sebuah file tetap di file itu, kecuali kamu menandainya untuk file lain. Di langkah bacaan, prices.js melakukannya dengan withFee",
          "Tulis export di depan const, atau di depan function",
        ],
      },
      {
        title: "Memakai variabel dari file lain",
        question: "Apa yang dicetak `main.js`?",
        options: ["Error", "4", "5"],
        why: "`left` tidak punya `export`, jadi `main.js` tidak kenal nama itu, dan baris terakhirnya berhenti dengan error. `sell` tetap bisa mengubah `left`, karena function itu dibuat di `stock.js`. Function ini closure, jadi menyimpan variabel dari file-nya sendiri",
      },
      {
        title: "Cetak pesanan memakai dua file lain",
        prompt:
          "Cetak satu baris untuk tiap pesanan: namanya, titik dua, dan totalnya yang ditulis dengan `format`. Pesanannya ada di `orders.js`, dan `format` ada di `money.js`",
        cases: ["yang pesan cuma Citra"],
        hints: [
          "Kamu butuh sesuatu dari dua file, jadi mulai dengan dua baris import",
          "Satu file memberi array berisi pesanan, yang lain memberi function untuk jumlah uangnya. Setelah itu kamu butuh loop untuk pesanannya",
          "Import orders dan format. Telusuri orders, lalu cetak namanya, titik dua, dan format(order.total)",
        ],
      },
    ],
  },
  promises: {
    title: "Promise",
    summary: "Memakai nilai yang baru datang nanti",
    blocks: [
      {
        title: "Promise mewakili nilai yang datang nanti",
        body: "Meminta sesuatu ke server butuh waktu, dan JavaScript tidak menghentikan kodemu untuk itu. `loadOrder(7)` langsung memberimu promise: object yang mewakili nilai yang baru datang nanti.\n\nDengan `.then`, kamu memberi promise itu sebuah function. Function-nya jalan waktu nilainya sudah ada, dan menerima nilai itu. Function di `.catch` jalan kalau gagal, dan menerima error-nya.\n\nDi kode ini, ask dicetak duluan. Selama pesanannya dimuat, kodenya lanjut ke baris terakhir dan mencetak go on. Ana dicetak paling akhir.\n\nDi gambar ini, Ana memesan makanan dan dapat struk bernomor. Struknya adalah promise, dan makanannya adalah nilainya. Dia bisa melakukan hal lain sampai nomornya muncul.",
        code: 'console.log("ask")\nloadOrder(7)\n  .then((order) => console.log(order.name))\n  .catch((error) => console.log(error.message))\nconsole.log("go on")\n\n// Mencetak ask, lalu go on, lalu Ana',
      },
      {
        title: "Urutan baris yang dicetak",
        question: "Apa yang dicetak kode ini, dari pertama sampai terakhir?",
        options: ["1 2 3", "1 3 2", "2 1 3"],
        why: "1 dicetak duluan. Baris berikutnya cuma mulai memuat pesanan, dan menentukan apa yang dilakukan waktu pesanannya sudah ada. Kodenya tidak menunggu itu, jadi berikutnya 3. Begitu pesanannya sampai, 2 dicetak",
      },
      {
        title: "Cetak nama di sebuah pesanan",
        prompt:
          "`loadOrder` menerima id pesanan dan mengembalikan promise untuk pesanan itu. Cetak `name` di pesanan 7. Kamu tidak perlu membuka `shop.js` untuk ini. Server-nya butuh satu detik, tapi di soal ini waktunya dipercepat, jadi hasilnya langsung muncul",
        cases: ["pesanan 7 punya Siti"],
        hints: [
          "Yang dikembalikan loadOrder bukan pesanannya, tapi promise. Pesanannya datang nanti",
          "Kamu harus menentukan apa yang terjadi waktu pesanannya sudah ada. Di langkah bacaan, itu dilakukan sebuah function",
          "Panggil .then di loadOrder(7), dengan function yang menerima order dan mencetak order.name",
        ],
      },
      {
        title: "Memakai nilainya di bawah .then",
        question:
          "Seseorang mau memakai namanya di luar `.then`, jadi namanya disimpan di variabel. Apa yang dicetak kode ini?",
        options: ["nobody", "Ana", "undefined"],
        why: "Baris terakhir langsung jalan, waktu pesanannya masih dimuat. Saat itu `name` masih berisi nobody. Isinya baru jadi Ana nanti, tapi baris yang mencetaknya sudah jalan duluan. Jadi kode yang butuh pesanan itu harus ada di dalam `.then`",
      },
      {
        title: "Tampilkan pesan kalau gagal dimuat",
        prompt:
          "Tulis isi `show`. Function ini memuat pesanan dengan `id` itu dan mencetak namanya. Kalau gagal, misalnya untuk pesanan 99 yang tidak ada, yang dicetak `Sorry:` dan pesan error-nya",
        cases: ["server-nya terlalu sibuk untuk pesanan 12, lalu datang 8"],
        hints: [
          "Promise bisa berakhir dengan dua cara: pesanannya sampai, atau ada error. Kamu butuh function untuk keduanya",
          "try dan catch di luarnya tidak membantu, karena error-nya baru datang nanti, waktu try-nya sudah selesai. Promise punya cara sendiri untuk memberimu error itu",
          "Tulis .catch tepat di belakang .then, dalam satu rangkaian, supaya error dari situ juga tertangkap. Function-nya menerima error dan mencetak Sorry: dengan error.message",
        ],
      },
    ],
  },
  await: {
    title: "Menunggu dengan await",
    summary: "Menulis kode yang menunggu dari atas ke bawah, tanpa .then",
    blocks: [
      {
        title: "await menahan function sampai nilainya ada",
        body: "Kalau ada `.then` di dalam `.then`, kodenya jadi susah dibaca. Dengan `await`, kamu menulis hal yang sama dari atas ke bawah. `await loadOrder(id)` menahan function-nya sampai promise-nya siap, lalu memberimu nilainya langsung. Jadi di sini `order` adalah pesanannya, bukan promise.\n\nFunction yang memakai `await` harus ditandai dengan `async`. Function seperti itu selalu mengembalikan promise. Di dalam modul, `await` juga bisa dipakai di luar function.\n\nYang tertahan cuma function ini, bagian lain dari program tetap jalan. Di kode ini, `show(7)` mulai memuat pesanan. Selama function itu menunggu, baris di bawahnya sudah jalan. Itu sebabnya go on dicetak sebelum Ana.",
        code: 'async function show(id) {\n  const order = await loadOrder(id)\n  console.log(order.name)\n}\n\nshow(7)\nconsole.log("go on")\n\n// Mencetak go on, lalu Ana',
      },
      {
        title: "Cari alamat email untuk sebuah pesanan",
        prompt:
          "Sebuah toko mau mengirim email ke orang yang membuat pesanan. Pesanannya cuma punya `userId`. `loadUser` menerima id itu dan mengembalikan promise untuk penggunanya, yang punya `email`. Tulis isi `emailFor`: function ini menerima `id` pesanan, dan mengembalikan alamat email-nya",
        cases: ["ini pesanan 8"],
        hints: [
          "Kamu baru bisa meminta penggunanya kalau sudah tahu itu pesanan siapa. Jadi apa yang harus dimuat dulu?",
          "Kamu meminta dua hal ke server, satu setelah yang lain. Dua-duanya memberi promise, jadi dua-duanya harus ditunggu",
          "Simpan await loadOrder(id) di order. Lalu simpan await loadUser(order.userId) di user, dan return user.email",
        ],
      },
      {
        title: "Memuat pesanan tanpa await",
        question: "Apa yang dicetak `show(7)`?",
        options: ["Ana", "Error", "undefined"],
        why: "Tanpa `await`, `order` masih berupa promise, bukan pesanannya. Promise tidak punya field `name`, jadi hasilnya `undefined`, tanpa error. Kalau kamu melihat undefined di tempat yang seharusnya berisi nilai dari server, cek apakah `await`-nya kelupaan",
      },
      {
        title: "Yang dikembalikan function async",
        question:
          "Total pesanan 7 adalah 40. Apa yang terjadi di baris terakhir?",
        options: [
          "Mencetak true, karena totalOf sudah menunggu",
          "Mencetak false, karena total itu promise",
          "Menunggu satu detik, lalu mencetak true",
        ],
        why: "Function `async` selalu mengembalikan promise, walaupun baris terakhirnya `return order.total`. Jadi `total` di sini adalah promise, dan promise tidak sama dengan 40. Kode yang memanggil `totalOf` juga harus memakai `await`",
      },
      {
        title: "Tangani pesanan yang gagal dimuat",
        prompt:
          "Kalau sebuah promise gagal, `await` melempar error-nya. Tulis isi `nameOn`. Function ini mengembalikan nama di pesanan dengan `id` itu, atau teks `Unknown order` kalau pesanannya tidak bisa dimuat",
        cases: ["pesanan 9 tidak ada dan 7 punya Siti"],
        hints: [
          "Error-nya dilempar di baris yang berisi await. Kamu sudah tahu cara menangkap error yang dilempar",
          "Taruh baris yang berisi await di dalam try. Apa yang harus dikembalikan function ini kalau masuk ke catch?",
          'Di dalam try, await loadOrder(id) lalu return nama di pesanan itu. Di dalam catch, return "Unknown order"',
        ],
      },
    ],
  },
  together: {
    title: "Menunggu beberapa promise sekaligus",
    summary: "Memuat banyak hal di waktu yang sama dengan Promise.all",
    blocks: [
      {
        title: "Promise.all menunggu banyak promise sekaligus",
        body: "Kalau dua pesanan dimuat satu per satu, dan masing-masing butuh satu detik, kamu menunggu dua detik. Kalau keduanya diminta dulu sebelum kamu mulai menunggu, server mengerjakannya di waktu yang sama. Jadi kamu cuma menunggu sekitar satu detik.\n\n`Promise.all` menerima array berisi promise, dan mengembalikan satu promise untuk semuanya. Dengan `await`, kamu dapat array berisi nilainya, dengan urutan yang sama seperti promise-nya. Kalau salah satunya gagal, `Promise.all` juga gagal, dengan error itu.\n\nDi bagian kedua kode ini, `map` memanggil `loadOrder` untuk setiap id. Semuanya mulai dimuat, dan hasilnya array berisi promise bernama `tickets`. Lalu `await Promise.all(tickets)` menunggu semuanya sekaligus.",
        code: "// Dua detik\nconst first = await loadOrder(7)\nconst second = await loadOrder(8)\n\n// Satu detik\nconst ids = [7, 8]\nconst tickets = ids.map((id) =>\n  loadOrder(id)\n)\nconst both = await Promise.all(tickets)\nconsole.log(both.length) // 2",
      },
      {
        title: "Muat tiga pesanan dalam satu detik",
        prompt:
          "Muat pesanan dari semua `ids`, dan simpan di array `orders`, dengan urutan yang sama seperti id-nya. Server butuh satu detik untuk tiap pesanan. `Date.now()` memberi waktu dalam milidetik, jadi baris terakhir mencetak berapa lama semuanya dimuat. Hasilnya harus satu detik, berapa pun jumlah id-nya",
        cases: ["pesanannya 9 dan 7"],
        hints: [
          "Waktunya baru cukup kalau semua pesanan sudah diminta sebelum kamu menunggu yang pertama",
          "Kamu punya array berisi id, dan butuh array berisi promise yang sama panjangnya. Method mana yang membuat itu?",
          "Panggil loadOrder(id) untuk setiap id dengan ids.map. Berikan hasilnya ke Promise.all, await itu, dan simpan di orders",
        ],
      },
      {
        title: "Dua await yang berurutan",
        question:
          "Server butuh satu detik untuk tiap pesanan. Berapa lama sampai baris terakhir mencetak sesuatu?",
        options: [
          "Dua detik, karena ada dua await",
          "Langsung, tidak ada yang menunggu server",
          "Satu detik, dua-duanya sudah diminta di awal",
        ],
        why: "Yang memulai pemuatannya adalah panggilan `loadOrder`, dan kedua panggilan itu ada sebelum `await` pertama. Jadi kedua pesanan dimuat di detik yang sama. Waktu `a` siap, `b` juga sudah siap, dan `await` kedua hampir tidak perlu menunggu. `Promise.all` tetap lebih baik, karena langsung memberi tahu kalau salah satunya gagal",
      },
      {
        title: "Kalau tidak bisa dimuat bersamaan",
        question: "Mana yang harus dimuat satu per satu?",
        options: [
          "Cuaca dan berita untuk halaman depan",
          "Sebuah pesanan, lalu pengguna yang id-nya ada di pesanan itu",
          "Foto dari sepuluh produk",
        ],
        why: "Untuk memuat penggunanya kamu butuh id-nya, dan id itu ada di pesanan. Jadi pesanannya harus ada dulu. Cuaca dan berita tidak saling membutuhkan, begitu juga kesepuluh foto itu, jadi semuanya bisa dimuat bersamaan",
      },
      {
        title: "Simpan pesanan lain kalau satu gagal",
        prompt:
          "Pesanan 99 tidak ada, dan karena itu `Promise.all` gagal untuk seluruh daftarnya. Tulis isi `loadSafe`, supaya tidak pernah gagal. Function ini mengembalikan pesanan dengan `id` itu, atau `null` kalau tidak bisa dimuat. `null` adalah nilai yang artinya memang sengaja kosong",
        cases: ["tidak ada satu pun yang ketemu"],
        hints: [
          "Promise.all cuma gagal kalau salah satu promise-nya gagal. Jadi pastikan promise dari loadSafe tidak pernah gagal",
          "Tangkap error-nya di dalam loadSafe, dan kembalikan hal lain di situ. Await-nya harus ada di dalam try, karena kalau tidak, error-nya datang waktu function itu sudah keluar dari try",
          "Di dalam try, return await loadOrder(id). Di dalam catch, return null",
        ],
      },
      {
        title: "Jelaskan kenapa halamannya lambat",
        question:
          "Rekan setim membuat halaman dengan 20 produk. Produknya dimuat di dalam loop `for...of`, dengan `await` di dalam loop itu. Tiap produk butuh satu detik, dan pengunjung sudah pergi sebelum halamannya selesai. Produk-produk itu tidak saling berhubungan. Kenapa halamannya lambat sekali, dan apa yang akan kamu ubah?",
        sample:
          "Await di dalam loop menunggu sampai satu produk datang, dan baru setelah itu loop-nya meminta produk berikutnya. Jadi waktunya dijumlahkan: 20 produk yang masing-masing satu detik butuh 20 detik. Produk-produk itu tidak saling membutuhkan, jadi bisa dimuat bersamaan. Aku akan memakai map untuk memanggil function pemuatnya untuk setiap produk, yang menghasilkan array berisi promise, lalu menunggu semuanya dengan Promise.all. Waktunya jadi kira-kira selama produk yang paling lambat, sekitar satu detik. Dua puluh permintaan sekaligus belum terlalu banyak untuk sebuah server.",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Laporan pesanan",
    summary:
      "Memuat pesanan, tetap lanjut kalau ada yang gagal, lalu melaporkan totalnya",
    blocks: [
      {
        title: "Ana mau laporan setiap Senin",
        body: "Warung Ana sekarang juga menerima pesanan online. Setiap Senin dia mau laporan berisi pesanan yang masuk, dan berapa nilai masing-masing. Pesanan yang dibatalkan tidak dihitung.\n\nSekarang dia masih mencari setiap pesanan dengan tangan. Server-nya lambat, dan cuma memberi satu pesanan setiap kali diminta. Kadang ada pesanan yang tidak bisa dimuat sama sekali. Kalau begitu, dia mau lihat di laporan pesanan mana itu, dan tetap mendapat semua yang lain.\n\nDi checkpoint ini kamu menulis laporan itu dalam lima bagian. Kamu memuat satu pesanan dengan aman, memuat semuanya sekaligus, dan menghitung totalnya. Lalu kamu membuat filter untuk pesanan besar, dan terakhir mencetak laporannya.",
      },
      {
        title: "Muat satu pesanan tanpa gagal",
        prompt:
          "`loadOrder` mengembalikan promise untuk satu pesanan, dan promise itu bisa gagal. Tulis isi `tryLoad`, supaya tidak pernah gagal. Function ini mengembalikan pesanannya. Kalau pesanannya tidak bisa dimuat, yang dikembalikan object dengan dua field: `id`, dan `problem` berisi pesan error-nya",
        cases: ["server-nya terlalu sibuk untuk pesanan 8"],
        hints: [
          "Ini bisa berakhir dengan dua cara, dan di keduanya function-nya harus mengembalikan object",
          "Kalau sebuah promise gagal, await melempar error-nya. Tangkap error itu di dalam function ini",
          "Di dalam try, return await loadOrder(id). Di dalam catch, return sebuah object berisi id, dan problem: error.message",
        ],
      },
      {
        title: "Muat semua pesanan sekaligus",
        prompt:
          "Tiap pesanan butuh satu detik, dan Ana tidak mau menunggu satu detik untuk masing-masing. Tulis isi `loadAll`. Function ini menerima array `ids`, dan mengembalikan array berisi hasil `tryLoad` untuk tiap id, dengan urutan yang sama. Berapa pun jumlah id-nya, waktunya harus kira-kira selama yang paling lambat",
        cases: ["tidak ada pesanan", "pesanan pertama paling lama datangnya"],
        hints: [
          "Waktu yang dicetak di akhir harus tetap satu detik, juga kalau id-nya lebih banyak",
          "Mulai memuat semuanya sebelum kamu menunggu salah satunya. Untuk itu kamu butuh array berisi satu promise untuk tiap id",
          "Map ids jadi tryLoad(id), lalu return Promise.all dengan hasilnya",
        ],
      },
      {
        title: "Hitung totalnya",
        prompt:
          "`main.js` meng-import `withTotals` dari file-mu. Tulis function itu: yang masuk array berisi pesanan, dan yang dikembalikan array baru berisi pesanan yang dihitung saja. Pesanan yang dibatalkan dan pesanan yang punya `problem` tidak dihitung. Setiap pesanan di array baru juga punya `total`. Pesanan yang masuk harus tetap sama. Bentuk pesanannya bisa kamu lihat di `orders.js`",
        cases: ["semuanya dihitung, dan main.js juga butuh id-nya"],
        hints: [
          "Ada dua hal yang harus dilakukan. Buang dulu sebagian pesanannya, lalu tambahkan satu field ke masing-masing yang tersisa",
          "Baris terakhir main.js mengecek bahwa pesanan yang lama tidak dapat total, jadi buat salinan. Dan apa yang dibutuhkan file-mu supaya main.js bisa meng-import dari situ?",
          "Export withTotals. Filter dengan !order.canceled && !order.problem, lalu map tiap order jadi salinan dengan total: totalOf(order.items)",
        ],
      },
      {
        title: "Filter pesanan berdasarkan nilainya",
        prompt:
          "Minggu ini Ana mau melihat pesanan yang lebih dari 50, dan minggu depan yang lebih dari 100. Tulis function `over`, supaya kedua baris di bawah jalan dengan `filter`. Pesanan yang totalnya pas sebesar itu tidak termasuk",
        cases: ["ada pesanan yang pas 50"],
        hints: [
          "filter butuh sebuah function. Jadi apa yang harus dikembalikan over(50)?",
          "Yang dikembalikan adalah function yang mengecek satu pesanan, dan function itu masih harus tahu batasnya",
          "over menerima amount dan mengembalikan function. Function itu menerima order, dan mengembalikan order.total > amount",
        ],
      },
      {
        title: "Cetak laporannya",
        prompt:
          "`report.js` berisi function `loadAll` dan `withTotals` buatanmu. Muat pesanan 7, 8, 9, dan 10, lalu simpan semuanya di `orders`. Setelah itu cetak satu baris untuk tiap pesanan yang dihitung: namanya, titik dua, dan totalnya. Kode di bawah kodemu memakai `orders` untuk mencetak pesanan mana yang gagal",
        cases: ["pesanan 7 dibatalkan dan server-nya terlalu sibuk untuk 8"],
        hints: [
          "Ada tiga hal yang harus dilakukan, dengan urutan ini: import function-nya, muat pesanannya, lalu cetak barisnya",
          "loadAll mengembalikan promise, dan di luar function kamu juga boleh memakai await. Kode di bawah kodemu butuh semua pesanannya, jadi pakai withTotals cuma untuk baris yang kamu cetak",
          "Import kedua function-nya, lalu simpan await loadAll([7, 8, 9, 10]) di orders. Setelah itu telusuri withTotals(orders), dan cetak namanya, titik dua, dan totalnya",
        ],
      },
    ],
  },
}
