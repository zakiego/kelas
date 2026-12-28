import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/javascript-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

export const advanced: Pick<
  LessonTexts["paths"]["javascript"]["lessons"],
  Slug
> = {
  "one-at-a-time": {
    title: "Event loop",
    summary:
      "Cari tahu kenapa klik harus menunggu, dan kenapa halaman bisa macet",
    blocks: [
      {
        title: "JavaScript mengerjakan satu hal setiap kali",
        body: "Di sebuah halaman, JavaScript mengerjakan satu hal setiap kali. Selama kodemu jalan, klik, timer, dan jawaban dari server harus menunggu di antrean. Tiap hal di antrean itu disebut task. Kalau kode yang jalan sudah selesai, browser mengambil task berikutnya. Ini namanya event loop.\n\n`setTimeout(fn, ms)` memanggil function `fn` setelah sekian milidetik. Dengan 0 pun, `fn` tidak jalan saat itu juga. Function itu masuk antrean, jadi kode yang sedang jalan diselesaikan dulu.\n\nDi gambar ini, juru masak menjalankan kodemu, dan piring-piringnya adalah loop yang panjang. Timer dan klik adalah orang di antrean. Mereka baru dilayani setelah loop-nya selesai, dan sampai saat itu halamannya macet.",
      },
      {
        title: "Timer 0 milidetik",
        question: "Apa yang dicetak kode ini, dari pertama sampai terakhir?",
        options: ["timer 1 2 end", "1 timer 2 end", "1 2 end timer"],
        why: "Dengan 0 milidetik, timernya langsung masuk antrean. Tapi kode yang sedang jalan diselesaikan dulu, sampai baris terakhirnya. Jadi 1, 2, dan end dicetak, dan baru setelah itu timernya dapat giliran",
      },
      {
        title: "Timer selama loop yang panjang",
        question:
          "Loop `while` mengulang selama syaratnya true, jadi loop ini jalan terus selama dua detik. `Date.now()` adalah waktu dalam milidetik. Kapan kode ini mencetak hi?",
        options: [
          "Setelah 2 detik",
          "Setelah 0,1 detik, di tengah loop",
          "Setelah 2,1 detik, karena timer baru mulai saat loop selesai",
        ],
        why: "Timernya langsung mulai, dan setelah 0,1 detik masuk antrean. Tapi saat itu loop-nya masih jalan, dan yang lain tidak dapat giliran sampai loop-nya selesai. Jadi hi dicetak setelah 2 detik. Angka di `setTimeout` adalah waktu paling cepat, dan selalu bisa lebih lama",
      },
      {
        title: "Halamannya macet, atau cuma menunggu",
        question:
          "Masing-masing butuh sekitar sepuluh detik. Selama itu, apa orang masih bisa menekan tombol di halamannya?",
        groups: ["Tombol jalan", "Halaman macet"],
        items: [
          {
            text: "`await fetch(url)` meminta sesuatu ke server, dan server-nya butuh sepuluh detik",
            why: "Yang bekerja server-nya, bukan halamanmu. Di sini tidak ada kode yang jalan sampai jawabannya datang",
          },
          {
            text: "Loop yang menjumlahkan 5 miliar angka",
            why: "Loop itu satu potong kode, dan yang lain tidak dapat giliran sebelum angka terakhir",
          },
          {
            text: "Loop yang sama, tapi di dalam function `async`",
            why: "`async` membuat function bisa menunggu sesuatu. Loop-nya tidak pindah ke tempat lain. Yang bisa memindahkannya itu Web Worker",
          },
          {
            text: "`setTimeout(save, 10000)`",
            why: "Browser yang mengawasi waktunya. Tidak ada kode yang jalan sampai sepuluh detik itu lewat",
          },
          {
            text: "Mengurutkan daftar raksasa, tepat setelah `await` yang langsung siap",
            why: "Menunggunya sudah selesai. Yang ada setelah `await` itu kode biasa, dan jalan tanpa jeda",
          },
          {
            text: "Menggambar daftar raksasa, 100 baris per timer, dan tiap timer memulai timer berikutnya",
            why: "Di antara dua timer, task lain dapat giliran. Jadi klik paling lama menunggu 100 baris",
          },
        ],
        hint: "Tanyakan ini di setiap kartu: selama sepuluh detik itu ada kode yang jalan, atau halamannya cuma menunggu sesuatu?",
      },
      {
        title: "Gambar daftar panjang sedikit demi sedikit",
        prompt:
          "Menggambar 200.000 baris sekaligus membuat halaman macet. Tulis isi `drawFrom`. Function ini menggambar paling banyak dua baris, mulai dari baris dengan index `start`. Kalau masih ada baris lain, itu digambar di task berikutnya, supaya klik yang menunggu bisa duluan. `rows.slice(2, 4)` memberi baris dengan index 2 dan 3. Timer di atas mewakili orang yang mengklik",
        cases: [
          "barisnya empat dan ada dua klik",
          "tidak ada yang perlu digambar",
        ],
        hints: [
          "Function-nya melakukan dua hal. Dua baris digambar sekarang, dan baris yang lain ditinggalkan untuk giliran nanti",
          "Timer 0 menaruh sesuatu di ujung antrean. Apa yang harus dipanggilnya, dan dengan start berapa? Lalu kapan barisnya habis?",
          "Telusuri rows.slice(start, start + 2) dan gambar tiap barisnya. Kalau start + 2 lebih kecil dari rows.length, pasang timer 0 yang memanggil drawFrom(start + 2)",
        ],
      },
    ],
  },
  microtasks: {
    title: "Microtask",
    summary: "Cari tahu kenapa kode setelah await jalan sebelum timer",
    blocks: [
      {
        title: "Promise mendahului timer",
        body: "Kalau sebuah promise sudah siap, kode yang menunggunya masuk antrean khusus. Itu function di `.then`, atau kode setelah `await`. Namanya microtask.\n\nSetelah satu task selesai, semua microtask jalan dulu, juga yang baru ditambahkan sementara itu. Baru kalau semuanya habis, browser mengambil task berikutnya, misalnya timer atau klik.\n\nDi kode ini, now dicetak pertama, karena kode yang sedang jalan selalu diselesaikan dulu. `Promise.resolve()` membuat promise yang sudah siap, jadi `.then`-nya adalah microtask dan jalan berikutnya. Timernya adalah task, jadi paling akhir.\n\nDi gambar ini, catatan di papan juru masak adalah microtask, dan orang di antrean adalah task.",
        code: '// Promise yang sudah siap dari awal\nconst ready = Promise.resolve()\n\nsetTimeout(() => console.log("timer"), 0)\nready.then(() => console.log("promise"))\nconsole.log("now")\n\n// Mencetak now, promise, timer',
      },
      {
        title: "Kapan kode setelah await jalan",
        question: "Apa yang dicetak kode ini, dari pertama sampai terakhir?",
        options: ["4 1 2 3", "1 4 2 3", "1 2 4 3", "1 4 3 2"],
        why: "`load()` jalan seperti function lain sampai `await` pertama, jadi 1 langsung dicetak. Kode setelah `await` jadi microtask, walaupun tidak ada yang perlu ditunggu. Jadi kode yang sedang jalan selesai dulu dengan 4, lalu microtask dengan 2, dan timer dengan 3 paling akhir",
      },
      {
        title: "Dua timer dan dua .then",
        question:
          "Apa yang dicetak kode ini, dari pertama sampai terakhir? Lebih gampang kalau task dan microtask-nya kamu tulis di kertas",
        options: ["e a b d c", "e b c d a", "a e b d c", "e b d a c"],
        why: "Kode yang sedang jalan duluan: e. Lalu semua microtask jalan. `.then` pertama mencetak b dan memasang timer untuk c, dan setelah itu `.then` kedua siap dan mencetak d. Sekarang microtask-nya habis, jadi task dapat giliran: a masuk antrean sebelum c",
      },
      {
        title: "Simpan sekali untuk tiga perubahan",
        prompt:
          "`add` memanggil `changed` setelah setiap barang, jadi tiga barang juga akan disimpan tiga kali. Tulis isi `changed`, supaya semua perubahan di kode yang sama disimpan dengan satu panggilan `save`. Panggilan itu datang setelah kode yang sedang jalan selesai, tapi sebelum task berikutnya. Kalau setelah itu ada perubahan lagi, disimpan lagi. Pakai `planned` untuk mengingat apakah penyimpanannya sudah direncanakan",
        cases: ["nanti ada tambahan lagi"],
        hints: [
          "Perubahan pertama merencanakan penyimpanan. Apa yang harus dicek perubahan kedua dan ketiga?",
          "Dengan timer, penyimpanannya terlambat, setelah task berikutnya. Apa yang jalan sebelum itu? Dan setelah menyimpan, penyimpanan baru harus bisa direncanakan lagi",
          "Return kalau planned sudah true. Kalau belum, isi dengan true, lalu beri Promise.resolve().then sebuah function yang mengisi planned dengan false lagi dan memanggil save()",
        ],
      },
      {
        title: "Menunggu klik di dalam loop",
        question:
          "Kode ini menunggu sampai sebuah klik mengubah `ready` jadi true. Loop-nya jalan terus selama `ready` false. Apa yang terjadi di halamannya?",
        options: [
          "Jalan, karena klik bisa masuk di setiap await",
          "Jalan, tapi lambat",
          "Halamannya macet dan kliknya tidak pernah masuk",
        ],
        why: "Setiap `await null` menambah satu microtask baru, dan browser menjalankan semua microtask sebelum mengambil task berikutnya. Jadi selalu ada yang tersisa, dan klik, yang merupakan task, tidak pernah dapat giliran. Tunggu kliknya langsung dengan listener, atau tunggu timer",
      },
    ],
  },
  "new-promise": {
    title: "Membuat promise sendiri",
    summary:
      "Mengubah timer atau function lama jadi sesuatu yang bisa di-await",
    blocks: [
      {
        title: "new Promise dengan resolve dan reject",
        body: "Ada function yang tidak mengembalikan promise, misalnya `setTimeout`. Dengan `new Promise`, kamu bisa membuatnya sendiri. Kamu memberinya sebuah function, yang langsung jalan dan menerima dua function. Panggil `resolve` dengan nilainya kalau sudah ada, dan `reject` dengan error kalau gagal.\n\nCuma panggilan pertama yang dihitung. Kalau tidak ada yang dipanggil, kode yang menunggu promise itu menunggu selamanya.\n\nDi kode ini, timernya memanggil `resolve` setelah `ms` milidetik, jadi `await wait(1000)` menunggu satu detik. `flip` bisa berakhir dengan dua cara. `Math.random()` memberi angka antara 0 dan 1. Kalau di bawah 0,5, promise-nya mendapat nilai heads, dan kalau tidak, gagal dengan error tails.",
      },
      {
        title: "Kapan function di dalam promise jalan",
        question: "Apa yang dicetak kode ini, dari pertama sampai terakhir?",
        options: ["4 1 2 3", "1 3 2 4", "1 2 4 3"],
        why: "Function yang kamu berikan ke `new Promise` langsung jalan, jadi 1 dicetak duluan. `resolve()` bukan `return`, jadi function-nya lanjut dan mencetak 2. Kode di `.then` adalah microtask. Itu harus menunggu sampai kode yang sedang jalan selesai, jadi 4 dicetak sebelum 3",
      },
      {
        title: "Ubah callback jadi promise",
        prompt:
          "`scan` adalah function lama yang belum memakai promise. Kamu memberinya callback, `done`: function yang dipanggil waktu pekerjaannya selesai. Kalau pemindaiannya gagal, `done` menerima error. Kalau berhasil, yang diterima `null` dulu, lalu kodenya. Tulis `scanCode`. Function ini menerima `shelf` (rak) dan mengembalikan promise untuk kodenya. Kalau pemindainya memberi error, promise-nya gagal dengan error itu",
        cases: ["baterainya habis"],
        hints: [
          "scan butuh callback, sedangkan kamu mau mengembalikan promise. Dua function mana yang bisa mengakhiri promise itu?",
          "Panggil scan di dalam new Promise. Callback yang kamu berikan punya dua parameter: error dulu, lalu kodenya",
          "Return new Promise dengan resolve dan reject. Di dalamnya, panggil scan dengan shelf dan function yang menerima error dan code. Kalau ada error, panggil reject dengan error itu. Kalau tidak, panggil resolve dengan kodenya",
        ],
      },
      {
        title: "await di dalam new Promise",
        question:
          "Pesanan 99 tidak ada, jadi `loadOrder(99)` gagal. Apa yang didapat kode yang menunggu `nameOf(99)`?",
        options: [
          "Error-nya, dan catch bisa menanganinya",
          "Tidak ada, kode itu menunggu selamanya",
          "undefined",
        ],
        why: "`loadOrder` gagal, jadi `await`-nya melempar error dan function di dalamnya berhenti. Karena itu `resolve` maupun `reject` tidak pernah dipanggil, dan promise luarnya tidak pernah selesai. Di sini tidak perlu promise baru, karena `loadOrder` sudah mengembalikan promise. Jadikan `nameOf` function `async` yang mengembalikan `order.name`, dan error-nya akan sampai",
      },
      {
        title: "Berhenti menunggu setelah beberapa saat",
        prompt:
          "Ada server yang tidak pernah menjawab. Tulis `withLimit`. Function ini menerima promise dan jumlah milidetik, lalu mengembalikan promise baru. Promise baru itu berakhir sama seperti promise yang diterima, dengan nilai yang sama atau error yang sama. Tapi kalau lebih lama dari batasnya, promise-nya gagal dengan error yang pesannya `Too slow`",
        cases: ["server-nya menolak sebelum waktunya habis"],
        hints: [
          "Ada dua hal yang bisa mengakhiri promise baru: promise yang kamu terima, atau timer. Yang dihitung cuma yang datang duluan",
          "Buat satu new Promise, dengan timer di dalamnya yang memanggil reject. Promise yang kamu terima juga harus mengakhiri promise baru itu, waktu berhasil dan juga waktu gagal",
          'Di dalam new Promise, pasang timer yang memanggil reject dengan new Error("Too slow") setelah ms. Di bawahnya, tulis promise.then(resolve).catch(reject)',
        ],
      },
    ],
  },
  this: {
    title: "Arti this di sebuah function",
    summary: "Lihat kenapa isi this tergantung cara function dipanggil",
    blocks: [
      {
        title: "Isi this tergantung cara memanggil function",
        body: "Function di dalam object disebut method. Kamu bisa menulisnya sebagai `hi() { }`. Di dalamnya, `this` adalah object yang method-nya kamu panggil. Jadi di `ana.hi()`, `this` adalah yang ada di depan titik: `ana`.\n\nItu ditentukan waktu dipanggil, bukan waktu ditulis. `const hi = ana.hi` melepas function itu dari object-nya. Di `hi()` tidak ada apa-apa di depan titik, jadi di dalam modul `this` itu `undefined`, dan `this.name` jadi error. `bind` membuat salinan yang `this`-nya selalu object yang kamu berikan.\n\nArrow function tidak punya `this` sendiri. Yang dipakai `this` dari kode di sekitarnya.\n\nDi gambar ini, kertas bertuliskan I'm adalah function-nya, dan orang yang berdiri di belakangnya adalah `this`.",
        code: "const ana = {\n  name: \"Ana\",\n  hi() {\n    return `I'm ${this.name}`\n  },\n}\n\nana.hi() // I'm Ana\n\nconst hi = ana.hi\nhi() // error di dalam modul\n\n// bind membuat salinan yang\n// this-nya selalu ana\nconst always = ana.hi.bind(ana)\nalways() // I'm Ana",
      },
      {
        title: "Budi memakai function milik Ana",
        question: "Apa yang dicetak kode ini?",
        options: ["I'm Budi", "I'm Ana", "Error"],
        why: "`budi.hi` dan `ana.hi` adalah function yang sama, dan function itu tidak ingat asalnya dari object mana. Di `budi.hi()`, yang ada di depan titik adalah `budi`. Jadi `this` adalah `budi`, dan `this.name` isinya Budi",
      },
      {
        title: "Memberikan method ke function lain",
        question:
          "`onScan` menerima sebuah function dan memanggilnya dengan setiap barang yang dipindai. `{ cart }` adalah cara pendek untuk menulis `{ cart: cart }`. Di kode yang mana tehnya sampai ke keranjang?",
        groups: ["Masuk keranjang", "Gagal"],
        items: [
          {
            text: '`cart.add("tea")`',
            why: "`cart` ada di depan titik waktu function-nya dipanggil, jadi `this` adalah `cart`",
          },
          {
            text: "`onScan(cart.add)`",
            why: "Tanpa tanda kurung, yang diberikan cuma function-nya. `onScan` memanggilnya nanti tanpa apa-apa di depan titik",
          },
          {
            text: "`onScan((item) => cart.add(item))`",
            why: "`onScan` memanggil arrow function itu, lalu arrow function itu memanggil `cart.add` dengan `cart` di depan titik",
          },
          {
            text: '`const { add } = cart` lalu `add("tea")`',
            why: "`add` sekarang variabel yang isinya cuma function. Waktu dipanggil tidak ada apa-apa di depan titik, jadi `this` itu `undefined`",
          },
          {
            text: "`onScan(cart.add.bind(cart))`",
            why: "`bind` membuat function yang `this`-nya selalu `cart`, siapa pun yang memanggilnya",
          },
          {
            text: '`const shop = { cart }` lalu `shop.cart.add("tea")`',
            why: "Yang dihitung adalah bagian tepat di depan titik terakhir. Itu `shop.cart`, object yang punya `items`",
          },
        ],
        hint: "Cari tempat function-nya benar-benar dipanggil. Apa ada titik tepat di depan namanya, dan object apa yang ada di depan titik itu?",
      },
      {
        title: "Tambahkan biaya ke setiap harga",
        prompt:
          "Tulis isi `withFee`. Method ini mengembalikan array berisi harga dari toko yang memanggilnya, masing-masing ditambah biaya (`fee`) toko itu. Kiosnya memakai function yang sama, jadi `kiosk.withFee()` harus jalan dengan harga dan biaya milik kios",
        cases: ["tokonya menaikkan biaya"],
        hints: [
          "Harga dan biayanya harus diambil dari object yang ada di depan titik. Bagaimana cara mendapat object itu di dalam method?",
          "Kamu butuh this dua kali: untuk array harganya, dan di dalam function yang kamu berikan ke map. Function jenis apa yang memakai this di sekitarnya?",
          "Return this.prices.map dengan arrow function yang menerima price dan mengembalikan price + this.fee",
        ],
      },
      {
        title: "Method yang ditulis sebagai arrow function",
        question:
          "Rekan setim membaca bahwa arrow function menyelesaikan masalah dengan `this`, dan sekarang semua method ditulis sebagai arrow function. Apa yang terjadi kalau kode ini jalan di sebuah modul?",
        code: "// Di bagian terluar modul,\n// this itu undefined\nconst cart = {\n  total: 40,\n  show: () => {\n    console.log(this.total)\n  },\n}\n\ncart.show()",
        options: ["Mencetak 40", "Error", "Mencetak 0"],
        why: "Arrow function memakai `this` dari kode di sekitarnya. Kurung kurawal sebuah object tidak mengubah `this`, jadi di sini yang dipakai `this` milik modul, yaitu `undefined`. Membaca `total` dari situ menghasilkan error. Tulis method sebagai `show() { }`, dan pakai arrow function untuk function di dalam method",
      },
    ],
  },
  prototypes: {
    title: "Prototype dan class",
    summary:
      "Cari tahu dari mana object mendapat method yang tidak dipunyainya sendiri",
    blocks: [
      {
        title: "Object berbagi method lewat prototype",
        body: 'Kamu tidak pernah menulis `map`, tapi semua array punya. Itu karena sebuah object bisa punya object lain di belakangnya, yaitu prototype-nya. Kalau kamu membaca sesuatu yang tidak ada di object itu, JavaScript mencari di prototype-nya, lalu di prototype milik prototype itu, dan seterusnya.\n\nSemua array punya `Array.prototype` sebagai prototype, dan `map` ada di situ. Jadi cuma ada satu `map` untuk semua array. Di kode ini, `Object.hasOwn(list, "map")` mengecek apakah `list` punya `map` sendiri, dan hasilnya `false`.\n\nKamu juga bisa menentukan prototype sendiri. `Object.create(waiter)` membuat object baru yang kosong dengan `waiter` sebagai prototype-nya. `budi` tidak punya `greet`, jadi `budi.greet()` memakai yang dari `waiter`.',
        code: 'const list = [1, 2]\nObject.hasOwn(list, "map") // false\nlist.map === Array.prototype.map // true\n\n// Prototype yang kamu tentukan sendiri\nconst waiter = {\n  greet: () => "Welcome",\n}\nconst budi = Object.create(waiter)\nbudi.greet() // Welcome',
      },
      {
        title: "Memberi field nilai baru",
        question:
          "`car` punya `basic` sebagai prototype. Apa yang dicetak kode ini?",
        options: ["blue", "undefined", "red"],
        why: 'Waktu membaca field, prototype-nya ikut dicari, tapi menulis seperti ini tidak mengubah prototype. `car.color = "blue"` memberi `car` field `color` miliknya sendiri. `basic` tidak tersentuh, jadi warnanya tetap red. Mulai sekarang, `car.color` menemukan blue miliknya sendiri duluan',
      },
      {
        title: "class menaruh method-nya di prototype",
        body: "`class` menjelaskan satu jenis object, dan `new Door()` membuat satu object seperti itu. Method di class, misalnya `press`, ditaruh di sebuah prototype. Jadi `press` cuma ada satu, sebanyak apa pun pintu yang kamu buat, dan `this` adalah pintu yang kamu panggil.\n\nBaris dengan `=`, misalnya `open = false`, berbeda. Setiap object baru mendapat field miliknya sendiri dari situ. Karena itu `front.press()` membuka `front`, dan `back.open` tetap `false`.\n\n`onRing` juga baris dengan `=`, jadi tiap pintu punya miliknya sendiri. Isinya arrow function, dan `this` di sekitarnya adalah pintu yang baru. Jadi function ini tetap jalan waktu diberikan ke `setTimeout`, walaupun tidak ada lagi yang di depan titik. Sedetik kemudian, `front` ditutup.",
        code: "class Door {\n  open = false\n  press() {\n    this.open = !this.open\n  }\n  // Arrow ini tetap ingat pintunya\n  onRing = () => this.press()\n}\n\nconst front = new Door()\nconst back = new Door()\nfront.press()\nfront.open // true\nback.open // false\nfront.press === back.press // true\n\n// Menutup front sedetik kemudian\nsetTimeout(front.onRing, 1000)",
      },
      {
        title: "Tulis class untuk keranjang belanja",
        prompt:
          "Tulis class `Cart`. `add` menerima sebuah harga dan menaruhnya di keranjang ini. `total` mengembalikan jumlah semua harga di keranjang ini, dan 0 kalau kosong. Setiap keranjang punya harganya sendiri. Tapi method-nya harus ada di prototype, jadi baris terakhir mencetak false",
        cases: ["ada keranjang yang masih kosong"],
        hints: [
          "Bagian mana yang harus dipunyai tiap keranjang sendiri, dan bagian mana yang bisa dipakai bersama?",
          "Class Door di langkah bacaan punya keduanya. Baris dengan tanda sama dengan memberi tiap object field-nya sendiri, dan method dipakai bersama",
          "Di dalam class Cart, tulis prices = []. Di add(price), push harganya ke this.prices. Di total(), telusuri this.prices dan return jumlahnya",
        ],
      },
      {
        title: "Dua keranjang dengan satu prototype",
        question:
          "Kedua keranjang punya `cart` sebagai prototype. Ana menambah teh. Berapa barang yang dipunyai Budi?",
        options: ["1", "0", "Error"],
        why: "`ana` dan `budi` tidak punya `items` sendiri, jadi keduanya menemukan array di prototype `cart`. `push` mengubah array yang satu itu, jadi tehnya ada di kedua keranjang. Di sini `ana` tidak mendapat field sendiri, karena `items` tidak pernah diberi nilai baru dengan `=`. Di sebuah class, `items = []` memberi tiap keranjang array-nya sendiri",
      },
      {
        title: "Review perubahan di Array.prototype",
        question:
          "Rekan setim mau semua array punya method `last()`, dan menambahkan ini ke kode tokomu: `Array.prototype.last = function () { return this[this.length - 1] }`. Kodenya jalan. Apa kamu mau me-merge-nya? Jelaskan apa yang bisa salah, dan apa yang akan kamu lakukan sebagai gantinya",
        sample:
          "Aku tidak akan me-merge ini. Semua array di halaman punya Array.prototype yang sama, jadi ini juga mengubah array di dalam library kita. Sebuah library, atau versi JavaScript berikutnya, bisa menambahkan last sendiri yang cara kerjanya beda. Kalau begitu, yang satu menimpa yang lain, dan ada yang rusak di tempat yang tidak ada hubungannya dengan baris ini. JavaScript sudah punya list.at(-1) untuk item terakhir. Kalau belum ada, aku akan menulis function biasa last(list), lalu meng-import-nya di file yang butuh.",
      },
    ],
  },
  generators: {
    title: "Generator",
    summary: "Membuat nilai satu per satu, cuma waktu dibutuhkan",
    blocks: [
      {
        title: "Generator membuat nilai waktu diminta",
        body: "Di sebuah array, semua nilainya sudah ada. Generator membuat nilainya satu per satu, cuma waktu ada yang meminta. Generator ditulis dengan `function*`, dan `yield` mengeluarkan satu nilai.\n\nSetelah `yield`, generatornya berhenti sementara. Waktu nilai berikutnya diminta, generatornya lanjut dari tempat yang sama. `for...of` meminta satu nilai di setiap putaran. Kalau loop-nya berhenti meminta, sisa generatornya tidak pernah jalan.\n\nDi kode ini, loop-nya meminta nilai pertama. Generatornya mencetak cooking soup, mengeluarkan soup, lalu berhenti sementara. Loop-nya mencetak eating soup, lalu `break` mengakhiri loop. Tidak ada yang meminta nilai kedua, jadi cooking rice tidak pernah dicetak.",
        code: 'function* menu() {\n  console.log("cooking soup")\n  yield "soup"\n  console.log("cooking rice")\n  yield "rice"\n}\n\nfor (const dish of menu()) {\n  console.log(`eating ${dish}`)\n  break\n}\n\n// Mencetak cooking soup,\n// lalu eating soup',
      },
      {
        title: "Memanggil generator tanpa loop",
        question: "Apa yang dicetak kode ini?",
        options: ["start, lalu ready", "ready, lalu start", "Cuma ready"],
        why: "Memanggil `numbers()` belum menjalankan kodenya sama sekali. Kamu cuma dapat object yang bisa dimintai nilai. Di sini tidak ada yang meminta, jadi start tidak pernah dicetak",
      },
      {
        title: "Bagikan nomor tanpa akhir",
        prompt:
          "Sebuah mesin membagikan nomor antrean, dan nomornya tidak pernah habis. Tulis isi generator `tickets`. Yang dikeluarkan pertama `start`, lalu nomor setelahnya, dan seterusnya, selama masih ada yang meminta",
        cases: ["ada yang mengambil lima ribu nomor"],
        hints: [
          "Kamu butuh loop yang tidak pernah berakhir sendiri. Kenapa itu tidak membuat halamannya macet di sini?",
          "Di setiap yield, generatornya berhenti sementara sampai ada yang meminta nilai berikutnya. Jadi while (true), loop yang syaratnya selalu true, aman di sini",
          "Di dalam while (true), yield start, lalu tambah start dengan 1",
        ],
      },
      {
        title: "for...of memanggil next() di setiap putaran",
        body: "Kalau sebuah generator dipanggil, kamu dapat object dengan method `next()`. Setiap panggilan `next()` menjalankan kodenya sampai `yield` berikutnya, lalu mengembalikan sebuah object. Di dalamnya, `value` adalah nilainya, dan `done` memberi tahu apakah generatornya sudah selesai. Object dengan `next()` seperti ini disebut iterator.\n\nDi kode ini, dua panggilan pertama memberi soup dan rice. Panggilan ketiga tidak menemukan `yield` lagi, jadi `done` isinya `true`.\n\nLoop `for...of` melakukan hal yang sama untukmu: `next()` dipanggil sampai `done` jadi `true`. Array dan string juga bisa memberi iterator, jadi loop yang sama jalan untuk keduanya. Dan `[...menu()]` meminta semua nilainya dengan cara itu, lalu menaruhnya di array.",
      },
      {
        title: "Memakai generator yang sama dua kali",
        question:
          "`menu` mengeluarkan soup dan rice, seperti di langkah bacaan terakhir. Apa yang dicetak kode ini?",
        options: ["2 2", "2 0", "Error"],
        why: "`dishes` adalah satu generator. `[...dishes]` yang pertama meminta semua nilainya, dan setelah itu generatornya selesai. Di kali kedua tidak ada yang tersisa, jadi hasilnya array kosong, tanpa error. Kalau nilainya dibutuhkan dua kali, simpan array-nya, atau panggil `menu()` lagi untuk generator baru",
      },
      {
        title: "Muat halaman cuma waktu dibutuhkan",
        prompt:
          "Sebuah toko punya banyak pesanan, dan server memberikannya halaman demi halaman. `loadPage(1)` mengembalikan promise untuk `{ items, more }`: nama-nama di halaman 1, dan apakah masih ada halaman setelahnya. Tulis isi `allOrders`. Generator ini mengeluarkan semua nama satu per satu, dan baru memuat sebuah halaman kalau ada yang butuh nama dari situ. Di `async function*` kamu bisa memakai `await` dan `yield`, dan `for await` menelusurinya",
        cases: ["ada yang mau semuanya, dan isinya tiga"],
        hints: [
          "Orang yang berhenti di Citra tidak boleh membuat halaman ketiga dimuat. Jadi kapan halaman berikutnya dimuat?",
          "Pakai loop yang memuat satu halaman di setiap putaran, lalu mengeluarkan isinya satu per satu. Dari mana kamu tahu masih perlu putaran lagi?",
          "Mulai dari halaman 1. Di dalam loop, await loadPage(page), yield tiap nama di items-nya, lalu naikkan nomor halamannya. Berhenti kalau tidak ada halaman berikutnya",
        ],
      },
    ],
  },
  debounce: {
    title: "Debounce dan throttle",
    summary: "Menjalankan kode lebih jarang waktu panggilannya datang beruntun",
    blocks: [
      {
        title: "Debounce menunggu jeda",
        body: "Kotak pencarian bisa saja meminta hasil ke server setelah setiap huruf. Untuk teapot itu 6 pertanyaan, padahal yang dibutuhkan cuma jawaban terakhir. Dengan debounce, kodemu menunggu jeda sebentar, lalu jalan satu kali. Setiap huruf baru membuat waktu tunggunya mulai lagi. Mungkin kamu sudah kenal ini dari React.\n\nUntuk itu, kamu harus bisa menghentikan timer. `setTimeout` memberimu nomor timernya, dan `clearTimeout` dengan nomor itu menghentikannya. Dengan `undefined`, tidak terjadi apa-apa.\n\nDi kode ini, `debounce(ask, 300)` membuat function `search`. Function itu dipanggil tiga kali beruntun, tapi `ask` cuma jalan sekali: 300 milidetik setelah panggilan terakhir, dengan teks terakhir.",
        code: 'const timer = setTimeout(ring, 1000)\nclearTimeout(timer) // batal\n// Boleh, tidak terjadi apa-apa\nclearTimeout(undefined)\n\n// Yang akan kamu buat\nconst search = debounce(ask, 300)\nsearch("t")\nsearch("te")\nsearch("tea")\n// 300 ms kemudian: ask("tea"), sekali',
      },
      {
        title: "Tulis sebuah debounce",
        prompt:
          "Tulis isi `debounce`. Function ini mengembalikan function lain yang menerima sebuah nilai, dan boleh dipanggil sesering apa pun. Kalau tidak ada panggilan baru selama `ms` milidetik, `run` dipanggil satu kali, dengan nilai terakhir. Dua debounce di halaman yang sama tidak saling memengaruhi",
        cases: ["ada dua kotak di halaman"],
        hints: [
          "Setiap panggilan memulai waktu tunggu baru. Apa yang harus terjadi dengan waktu tunggu yang masih berjalan?",
          "Function yang dikembalikan harus mengingat timernya di antara dua panggilan, dan tiap debounce butuh timernya sendiri. Closure bisa melakukan itu",
          "Buat let timer. Return function yang menerima value. Function itu memanggil clearTimeout(timer), lalu mengisi timer dengan setTimeout baru yang memanggil run(value) setelah ms",
        ],
      },
      {
        title: "Membuat debounce di dalam listener",
        question:
          "`debounce` buatanmu jalan, tapi ada yang memakainya begini. `onType` dipanggil setelah setiap huruf dengan teks sejauh itu. Ana mengetik tea dengan cepat. Apa yang diterima server?",
        options: [
          "Satu pertanyaan, untuk tea",
          "Tiga pertanyaan, telat 300 ms",
          "Tidak ada sama sekali",
        ],
        why: "Setiap panggilan `onType` membuat debounce baru, dengan timernya sendiri. Yang kedua tidak bisa menghentikan timer yang pertama, jadi ketiganya jalan, masing-masing 300 ms setelah hurufnya. Buat `search` satu kali saja, di luar `onType`. Di komponen React kesalahannya sama, karena kodenya jalan lagi di setiap perubahan",
      },
      {
        title: "Throttle jalan paling banyak sekali per periode",
        body: "Debounce cuma jalan kalau ada jeda. Tulisan orang yang mengetik sepuluh menit tanpa jeda tidak akan pernah tersimpan. Untuk itu ada throttle. Throttle jalan paling banyak satu kali di setiap periode, juga selama panggilannya terus berdatangan.\n\nDi kode ini, panggilan pertama memulai timer. Selama timer itu berjalan, panggilan lain cuma menyimpan nilainya di `latest` lalu return. Waktu timernya berbunyi, `run` menerima nilai yang paling baru. `timer` diisi `undefined` lagi, jadi panggilan berikutnya bisa memulai timer baru.\n\nDengan 2.000 untuk `ms`, tulisan orang yang terus mengetik disimpan kira-kira setiap dua detik. Dengan debounce 2.000, tulisannya baru disimpan waktu dia berhenti.",
      },
      {
        title: "Pilih antara debounce dan throttle",
        question:
          "Mana yang cocok untuk masing-masing? Pilih kelompok terakhir kalau kodenya harus jalan setiap kali, tanpa ditunda",
        groups: ["Debounce", "Throttle", "Langsung"],
        items: [
          {
            text: "Mengecek apakah username masih tersedia, selagi orang mengetiknya",
            why: "Nama yang baru setengah tidak perlu ditanyakan ke server. Jawabannya baru dibutuhkan waktu orangnya berhenti mengetik",
          },
          {
            text: "Menampilkan posisi taksi di peta selama taksinya berjalan",
            why: "Posisi baru terus datang selama setengah jam, dan orang mau melihat taksinya bergerak sepanjang waktu itu",
          },
          {
            text: "Menampilkan setiap huruf di kotak teks waktu diketik",
            why: "Di sini telat sedikit saja sudah terasa, dan menampilkan satu huruf hampir tidak butuh kerja",
          },
          {
            text: "Menggambar ulang grafik yang berat setelah orang mengubah ukuran jendela",
            why: "Ukuran di tengah-tengahnya sudah lewat sesaat kemudian. Yang perlu digambar cuma ukuran terakhir",
          },
          {
            text: "Menyimpan surat yang ditulis orang sepuluh menit tanpa berhenti",
            why: "Bisa saja tidak ada jeda sama sekali, dan kalau halamannya rusak, semua tulisannya hilang",
          },
          {
            text: "Mengirim pembayaran waktu orang menekan Bayar",
            why: "Pembayaran harus mulai saat itu juga. Untuk mencegah tekanan kedua, matikan tombolnya",
          },
        ],
        hint: "Tanyakan dua hal. Apa yang dibutuhkan cuma panggilan terakhir? Dan apa akan ada jeda yang bisa ditunggu?",
      },
      {
        title: "Meninggalkan halaman selama menunggu",
        question:
          "Sebuah aplikasi catatan menyimpan dengan debounce dua detik. Ana mengetik kalimat terakhirnya, lalu langsung menutup halamannya. Apa yang akan kamu ubah?",
        options: [
          "Waktu halamannya disembunyikan, simpan yang masih menunggu",
          "Tidak ada, karena timernya tetap jalan",
          "Buat waktu tunggunya lebih lama, supaya sekali simpan muat lebih banyak teks",
        ],
        why: "Kalau halamannya ditutup, timernya juga hilang, jadi kalimat terakhirnya tidak pernah disimpan. Waktu tunggu yang lebih lama cuma membuat lebih banyak yang hilang. Jadi waktu halamannya disembunyikan, langsung simpan yang masih ditahan debounce. Kirim request itu dengan `keepalive: true`, karena kalau tidak, browser bisa menghentikannya waktu halamannya ditutup",
      },
    ],
  },
  cache: {
    title: "Menyimpan jawaban di cache",
    summary:
      "Menyimpan jawaban supaya tidak bertanya dua kali, dan membuangnya pada waktunya",
    blocks: [
      {
        title: "Cache menyimpan jawaban untuk nanti",
        body: "Ada jawaban yang butuh waktu, misalnya jawaban dari server. Kalau jawaban yang sama dibutuhkan lagi, lebih cepat memakai yang sudah kamu punya. Tempat untuk menyimpan jawaban seperti itu disebut cache.\n\n`Map` cocok untuk dijadikan cache. Mungkin kamu sudah kenal `Map` dari hash table. Isinya satu nilai untuk tiap key: `set` memasukkan, `has` mengecek apakah key-nya ada, `get` memberi nilainya, dan `delete` menghapusnya. Di kode ini, key-nya nama dan nilainya nomor telepon.\n\nCache cuma tahu apa yang benar waktu disimpan. Kalau nomor Ana ganti, cache tetap memberi nomor lama, dan tidak kelihatan kalau itu salah. Jadi selalu tentukan kapan sebuah jawaban harus dibuang.",
        code: 'const cache = new Map()\ncache.set("Ana", "0812")\ncache.has("Ana") // true\ncache.get("Ana") // 0812\ncache.delete("Ana")\ncache.get("Ana") // undefined\ncache.clear() // lupa semuanya',
      },
      {
        title: "Kerjakan sekali untuk tiap pertanyaan",
        prompt:
          "`remember` menerima function `work`, yang menerima pertanyaan dan mengembalikan jawaban. Tulis isinya. `remember` mengembalikan function baru yang memberi jawaban yang sama. Tapi `work` cuma dipanggil waktu sebuah pertanyaan datang pertama kali. Setelah itu yang dipakai jawaban yang sudah disimpan, juga kalau jawabannya 0 atau `undefined`",
        cases: [
          "jawabannya 0 atau kosong",
          "ada dua function yang mengingat",
          "pertanyaan lama muncul lagi setelah pertanyaan lain",
        ],
        hints: [
          "Jawabannya harus tetap ada di antara dua panggilan. Di mana kamu menaruh Map-nya, supaya semua panggilan melihat Map yang sama?",
          "Buat di luar function yang kamu kembalikan. Lalu cek apakah pertanyaannya ada di Map, bukan apakah jawabannya true, karena 0 juga jawaban",
          "Buat Map. Return function yang menerima question. Kalau question itu belum ada di Map, simpan work(question) di situ. Setelah itu, return isi Map untuk question itu",
        ],
      },
      {
        title: "Jawaban yang gagal di cache",
        question:
          "`const load = remember(loadOrder)` menyimpan promise untuk setiap pesanan. `load(7)` yang pertama gagal, karena server-nya mati satu detik. Semenit kemudian server-nya jalan lagi, dan ada yang memanggil `load(7)`. Apa yang didapat?",
        options: [
          "Pesanannya, karena kegagalan tidak ikut disimpan",
          "Error yang sama, karena server tidak ditanya lagi",
          "undefined",
        ],
        why: "Yang disimpan cache adalah promise-nya, dan promise yang sudah gagal tetap gagal. `remember` menemukannya untuk 7 dan mengembalikannya, tanpa bertanya lagi ke server. Jadi hapus promise-nya dari cache kalau gagal. Menyimpan promise tetap berguna: dua orang yang bertanya di saat yang sama cukup dengan satu pertanyaan ke server",
      },
      {
        title: "Hapus jawaban yang gagal dari cache",
        prompt:
          "Tulis isi `load`. Function ini mengembalikan promise untuk pesanan dengan `id` itu, dan menyimpan promise-nya di `cache`. Kalau beberapa orang meminta pesanan yang sama, cuma satu pertanyaan yang pergi ke server, juga kalau mereka meminta di saat yang sama. Kalau sebuah pertanyaan gagal, kegagalannya tidak disimpan, jadi panggilan berikutnya bertanya lagi ke server",
        cases: ["sebuah pesanan diminta lagi belakangan"],
        hints: [
          "Orang kedua bertanya sebelum jawaban pertama sampai. Jadi mana yang sudah bisa disimpan, pesanannya atau promise-nya?",
          "Simpan promise-nya di Map saat itu juga. Lalu tentukan apa yang terjadi di Map kalau promise itu gagal",
          "Kalau id-nya belum ada di Map, simpan promise dari loadOrder(id) di situ. Beri promise itu .catch yang menghapus id-nya dari Map. Lalu return isi Map-nya",
        ],
      },
      {
        title: "Simpan harga selama satu menit",
        prompt:
          "Harga kadang berubah, jadi harga lama tidak boleh ada di cache selamanya. Tulis isi `priceOf`. Kalau harga di `cache` umurnya kurang dari 60.000 milidetik, harga itu yang dikembalikan. Kalau pas 60.000, sudah terlalu lama. Kalau harganya belum ada atau sudah terlalu lama, ambil yang baru dari `loadPrice` dan simpan",
        cases: [
          "ada yang bertanya soal cake juga, lalu bertanya lagi dua menit kemudian",
          "harganya berumur tepat satu menit",
        ],
        hints: [
          "Dari sebuah harga tidak kelihatan sudah berapa lama umurnya. Apa lagi yang harus kamu simpan bersamanya?",
          "Simpan object berisi harga dan waktu kamu mendapatkannya. Date.now() dikurangi waktu itu adalah umur harganya",
          "Ambil object-nya dari cache. Kalau ada dan Date.now() - saved.at < 60000, return harganya. Kalau tidak, await loadPrice(id), simpan object berisi price dan at: Date.now(), lalu return harganya",
        ],
      },
      {
        title: "Pakai cache atau bertanya lagi",
        question:
          "Masing-masing kamu butuhkan untuk kedua kalinya hari ini, dan jawaban pertamanya ada di cache. Apa yang kamu lakukan?",
        groups: ["Pakai cache", "Tanya lagi"],
        items: [
          {
            text: "Akar kuadrat dari 5.041",
            why: "Akar kuadrat sebuah angka tidak pernah berubah, jadi jawaban pertama selalu benar",
          },
          {
            text: "Berapa kue yang tersisa, tepat waktu seseorang membayar satu kue",
            why: "Bisa saja pelanggan lain baru membeli yang terakhir sedetik lalu. Kalau begitu, kamu menjual kue yang tidak ada",
          },
          {
            text: "Foto di `/tea.v7.png`, kalau setiap foto baru dapat nomor baru",
            why: "Alamat ini selalu berisi foto yang sama. Foto baru dapat alamat lain, jadi itu pertanyaan baru",
          },
          {
            text: "Saldo di layar, tepat setelah orang mengirim uang",
            why: "Saldonya baru saja dia ubah sendiri. Kalau angka lama yang muncul, kirim uangnya kelihatan seperti gagal",
          },
          {
            text: "Daftar provinsi di Indonesia, di formulir alamat",
            why: "Daftar ini berubah sekali dalam bertahun-tahun, dan tidak masalah kalau yang baru muncul telat sehari",
          },
          {
            text: "Pesan milik orang yang sedang login, di komputer yang dipakai banyak orang",
            why: "Bisa saja sekarang yang login orang lain, dan dia tidak boleh melihat pesan orang sebelumnya",
          },
        ],
        hint: "Tanyakan dua hal untuk tiap kartu. Apa jawabannya bisa berubah sejak pertama kali? Dan separah apa kalau yang lama ditampilkan?",
      },
    ],
  },
  memory: {
    title: "Kebocoran memori",
    summary: "Menemukan apa yang membuat object lama tetap ada di memori",
    blocks: [
      {
        title: "Object tetap di memori selama masih ada yang menuju ke situ",
        body: "JavaScript membersihkan memori sendiri. Sebuah object tetap ada selama halamannya masih bisa sampai ke situ, misalnya lewat variabel atau array. Kalau tidak ada lagi yang menuju ke object itu, object-nya dibuang. Ini disebut garbage collection.\n\nObject yang tidak kamu butuhkan, tapi masih ada yang menuju ke situ, tidak dibuang. Itulah kebocoran memori (memory leak).\n\nDi kode ini, `draw` adalah listener: halaman memanggilnya di setiap resize. Jadi halaman memegang `draw`, dan `draw` memegang `rows`. Selama listener-nya ada, `rows` tetap di memori. `removeEventListener` melepasnya, tapi cuma kalau diberi function yang sama.\n\nDi gambar ini, balonnya adalah object, dan tiap tali adalah jalan menuju ke situ. Balonnya baru terbang kalau semua talinya sudah lepas.",
        code: '// Halaman memanggil draw di tiap\n// resize. Jadi halaman memegang draw,\n// dan draw memegang rows\nconst draw = () => paint(rows)\npage.addEventListener("resize", draw)\n\n// Lepas, dengan function yang sama\npage.removeEventListener("resize", draw)',
      },
      {
        title: "Mengisi variabel dengan null",
        question:
          "Seseorang mengisi variabel `photo` dengan `null`, supaya fotonya dibuang dari memori. Apa itu berhasil di sini?",
        options: [
          "Ya, null menghapus fotonya",
          "Ya, tapi bisa butuh waktu",
          "Tidak, karena recent masih menuju ke foto itu",
        ],
        why: "`photo = null` cuma berarti variabel ini tidak lagi menuju ke fotonya. Array `recent` masih berisi foto itu, jadi fotonya tetap ada. Di JavaScript kamu tidak bisa menghapus object sendiri. Object baru dibuang kalau tidak ada lagi yang menuju ke situ",
      },
      {
        title: "Object mana yang bisa dibuang",
        question:
          "Halamannya terbuka seharian. Apa yang terjadi dengan tiap object ini?",
        groups: ["Tetap di memori", "Dibersihkan"],
        items: [
          {
            text: "Array yang dibuat di function yang sudah selesai, dan tidak dikembalikan atau disimpan di mana pun",
            why: "Yang menuju ke situ cuma variabel milik function itu, dan sekarang variabelnya sudah tidak ada",
          },
          {
            text: "Baris data sebuah panel yang sudah ditutup, tapi listener resize-nya tidak dilepas",
            why: "Halaman masih memegang listener-nya, dan listener itu memakai baris datanya. Menutup panel tidak mengubah itu",
          },
          {
            text: "Dua object lama yang saling menyimpan di field-nya, dan tidak ada lagi yang menuju ke keduanya",
            why: "Keduanya saling menuju, tapi halaman tidak bisa sampai ke salah satunya. Itu yang menentukan",
          },
          {
            text: "Jawaban di cache halaman yang tidak pernah menghapus apa pun",
            why: "Halaman bisa sampai ke cache itu, dan cache-nya menuju ke setiap jawaban yang pernah dimasukkan",
          },
          {
            text: "Object yang dipakai `setInterval`, timer yang berulang, dan belum dihentikan siapa pun",
            why: "Browser akan memanggil function itu lagi, jadi function-nya dan semua yang dipakainya masih dibutuhkan",
          },
          {
            text: "Object yang dipakai `setTimeout` satu detik, sejam yang lalu",
            why: "Timer itu sudah jalan satu kali dan selesai. Browser tidak butuh function-nya lagi",
          },
        ],
        hint: "Mulai dari halaman, dan cari jalan ke object-nya: lewat variabel, array, listener, dan timer. Apa masih ada jalannya?",
      },
      {
        title: "Lepas listener waktu panel ditutup",
        prompt:
          "Setiap panel harus digambar ulang waktu ada `resize`. Tulis isi `openPanel`. Function ini menambahkan listener ke `page` yang memanggil `draw(name)` di setiap resize. Yang dikembalikan adalah function yang menutup panel ini. Setelah function itu dipanggil, halaman tidak punya listener dari panel ini lagi, dan panel lain yang masih terbuka tetap jalan",
        cases: ["ada dua panel terbuka dan satu ditutup"],
        hints: [
          "Untuk melepas listener, kamu harus memberi function yang sama dengan yang kamu tambahkan. Dua arrow function dengan kode yang sama tetap dua function yang berbeda",
          "Jadi simpan dulu function-nya di variabel. Pakai variabel itu untuk menambahkannya, dan sekali lagi di function yang kamu kembalikan",
          'Simpan () => draw(name) di sebuah const, dan tambahkan untuk "resize". Return function yang memanggil page.removeEventListener dengan "resize" dan const yang sama',
        ],
      },
      {
        title: "Data tentang gambar yang datang dan pergi",
        question:
          "Sebuah galeri menyimpan ukuran tiap gambar di halaman dalam sebuah `Map`, dengan gambarnya sebagai key. Seharian ada gambar yang ditambah dan dihapus, dan memorinya cuma bertambah. Apa yang kamu pilih?",
        options: [
          "Tidak perlu apa-apa, karena gambar yang dihapus pasti dibersihkan sendiri",
          "WeakMap, karena di situ menjadi key tidak menahan object di memori",
          "Object biasa, karena memorinya lebih sedikit daripada Map",
        ],
        why: "`Map` menuju ke semua key-nya, jadi setiap gambar yang pernah ada di halaman tetap disimpan. `WeakMap` tidak dihitung sebagai jalan ke key-nya. Kalau sebuah gambar dihapus dari halaman dan tidak ada lagi yang menuju ke situ, gambar itu dibersihkan bersama ukurannya. Kekurangannya, isi `WeakMap` tidak bisa dihitung atau didaftar",
      },
      {
        title: "Jelaskan kenapa dashboard makin lambat",
        question:
          "Sebuah dashboard cepat di pagi hari. Sorenya dashboard itu memakai 2 GB memori, dan setiap resize jendela butuh satu detik. Orang membuka dan menutup panelnya seharian. Rekan setim bilang ini tidak mungkin kebocoran memori, karena JavaScript punya garbage collection. Apa yang kamu katakan, dan di mana kamu akan mencari dulu?",
        sample:
          "Garbage collection cuma membuang object yang tidak bisa lagi dicapai halaman. Kalau masih ada yang menuju ke panel-panel lama, semuanya tetap di memori, walaupun tidak ada yang butuh. Jadi aku akan mencari apa yang ditambahkan waktu panel dibuka, dan tidak dilepas waktu ditutup. Resize-nya makin lambat sepanjang hari, jadi listener resize kucek duluan. Kalau setiap panel yang ditutup meninggalkan satu listener, semuanya masih jalan dan menggambar. Aku akan melepas listener-nya waktu panel ditutup, lalu mengecek timer dan cache dengan cara yang sama. Di DevTools browser kamu bisa mengambil heap snapshot sebelum dan sesudah membuka lalu menutup sebuah panel, dan membandingkan apa yang masih ada.",
      },
    ],
  },
  cancel: {
    title: "Menghentikan yang tidak dibutuhkan lagi",
    summary: "Mencegah jawaban lama menimpa jawaban yang lebih baru",
    blocks: [
      {
        title: "Jawaban yang lambat bisa menimpa yang lebih baru",
        body: "Ana mengetik te lalu tea, dan halamannya bertanya ke server untuk keduanya. Jawaban tidak selalu kembali sesuai urutan bertanya. Kalau jawaban untuk te lebih lambat, jawaban itu datang terakhir dan menimpa hasil yang benar. Ini disebut race condition.\n\nDengan `AbortController`, pertanyaan yang lama bisa dihentikan. `signal`-nya kamu berikan ke pekerjaan itu. Waktu `abort()` dipanggil, pekerjaan dengan signal itu berhenti, dan promise-nya gagal dengan `AbortError`.\n\nDi kode ini, `fetch` bertanya ke server dan menerima signal-nya. `{ signal }` adalah cara pendek menulis `{ signal: signal }`. `controller.abort()` menghentikannya, jadi `.catch` mencetak AbortError.\n\nDi gambar ini, tiap kurir adalah satu pertanyaan yang pergi ke server.",
      },
      {
        title: "Membuka dua pesanan dengan cepat",
        question:
          "`textContent` adalah teks di sebuah bagian halaman. Pesanan 7 butuh 900 ms untuk dimuat, dan pesanan 8 butuh 200 ms. Ana membuka 7, sadar itu salah, lalu langsung membuka 8. Apa yang akhirnya ditampilkan halamannya?",
        options: [
          "Pesanan 8, dengan nama dari pesanan 8",
          "Pesanan 7, dengan nama dari pesanan 7",
          "Pesanan 8, dengan nama dari pesanan 7",
        ],
        why: "Judulnya ditulis sebelum `await`, jadi langsung berubah, dan yang terakhir adalah 8. Namanya baru ditulis waktu jawabannya sampai. Jawaban untuk 8 datang setelah 200 ms, dan jawaban untuk 7 lebih lambat, jadi menimpa nama yang benar. Di koneksi cepat ini jarang terjadi, jadi gampang terlewat waktu kamu mengetesnya",
      },
      {
        title: "Abaikan jawaban yang sudah lama",
        prompt:
          "`onType` dipanggil dengan teksnya di setiap ketikan. Tulis isinya. Function ini mencetak hasil `find` untuk `text`. Tapi kalau orangnya sudah mengetik hal lain sebelum jawabannya datang, tidak ada yang dicetak. Pencarian lama tidak dihentikan di sini, cuma jawabannya yang diabaikan. Kamu bisa memakai variabel `latest` untuk ini",
        cases: [
          "orangnya mengetik tea lalu menghapus satu huruf",
          "jarak waktunya cukup jauh",
        ],
        hints: [
          "Waktu sebuah jawaban datang, dari mana panggilan ini tahu apakah orangnya sudah mengetik hal lain?",
          "latest dipakai bersama oleh semua panggilan, dan tiap panggilan punya teksnya sendiri. Tulis ke salah satunya sebelum menunggu, dan bandingkan keduanya setelah itu",
          "Isi latest dengan teks dari panggilan ini. Await find(text). Cetak hasilnya cuma kalau text === latest",
        ],
      },
      {
        title: "Hentikan pencarian sebelumnya",
        prompt:
          "Kali ini pencarian yang lama juga dihentikan. Tulis isi `onType`. Function ini menghentikan pencarian yang masih berjalan. Lalu `find` dipanggil dengan teksnya dan `signal` miliknya sendiri, dan hasilnya dicetak. Kalau pencarian ini nanti dihentikan, jangan cetak apa-apa. Untuk error lain, cetak `Sorry`",
        cases: [
          "server-nya terlalu sibuk untuk milk",
          "sudah tidak ada yang berjalan",
        ],
        hints: [
          "Setelah abort() dipanggil di sebuah controller, signal-nya tetap berhenti. Jadi apa yang dibutuhkan setiap pencarian baru?",
          "Panggil abort di controller yang lama, isi variabel controller dengan yang baru, dan berikan signal-nya ke find. Kalau sebuah pencarian dihentikan, promise-nya gagal, jadi await-nya melempar error",
          'Panggil controller.abort(), lalu isi controller dengan new AbortController(). Di dalam try, cetak await find(text, controller.signal). Di dalam catch, cetak Sorry kalau error.name !== "AbortError"',
        ],
      },
      {
        title: "Menghentikan request untuk memesan",
        question:
          "Ana membuat pesanan, dan tepat setelah itu menekan Batal. Halamannya memanggil `abort()` untuk request itu. Apa pesanannya masuk?",
        options: [
          "Mungkin, karena bisa saja sudah sampai di server",
          "Tidak, karena abort menarik pesanannya kembali",
          "Ya, karena request tidak bisa dihentikan",
        ],
        why: "`abort()` membuat halamannya berhenti menunggu jawaban. Kalau request-nya sudah sampai di server, server tetap bisa memproses pesanannya. Untuk pencarian itu tidak masalah, tapi di sini Ana bisa membayar sesuatu yang sudah dia batalkan. Untuk menarik pesanan, halamannya harus meminta server membatalkannya",
      },
      {
        title: "Satu signal untuk dua listener",
        question:
          "`addEventListener` juga bisa menerima `signal`. Di kode ini, seseorang menutup panelnya, dan setelah itu ukuran jendelanya berubah. Apa yang terjadi?",
        code: 'const panel = new AbortController()\nconst { signal } = panel\n\npage.addEventListener("resize", draw, {\n  signal,\n})\npage.addEventListener("keydown", type, {\n  signal,\n})\n\n// Saat ditutup\npanel.abort()',
        options: [
          "draw jalan, karena abort cuma menghentikan request",
          "Tidak ada, kedua listener-nya sudah dilepas",
          "Error, karena panelnya sudah ditutup",
        ],
        why: "`abort()` melepas semua listener yang menerima signal ini, jadi `draw` tidak dipanggil lagi. Kamu tidak perlu menyimpan function-nya untuk dilepas satu per satu, jadi juga tidak ada yang kelupaan. Ini cara yang bagus untuk mencegah kebocoran memori waktu sesuatu ditutup",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Kotak pencarian",
    summary:
      "Memperbaiki pencarian yang membuat halaman macet, bocor memorinya, dan menampilkan hasil lama",
    blocks: [
      {
        title: "Pencarian di toko Ana bermasalah",
        body: "Toko Ana punya 200.000 produk dan satu kotak pencarian, dan pelanggan mengeluh soal itu. Halamannya macet selama mereka mengetik. Tab yang terbuka seharian makin lama makin lambat. Ada pelanggan yang melihat hasil untuk kata yang dia ketik sebelumnya, dan ada yang melihat harga lama. Orang yang membuat pencarian itu sudah tidak bekerja di sana.\n\nDi checkpoint ini kamu membuat ulang pencariannya, dalam empat bagian. Kamu mencari tanpa membuat halaman macet, membuka dan menutup kotaknya tanpa meninggalkan apa pun, menyimpan jawaban di cache, dan menghentikan pencarian lama. Terakhir, kamu menulis catatan singkat untuk developer berikutnya tentang apa yang salah.",
      },
      {
        title: "Mencari tanpa membuat halaman macet",
        prompt:
          "Tulis isi generator `search`. Generator ini menelusuri `names` dua nama sekaligus. Untuk setiap dua nama, yang dikeluarkan adalah array berisi nama yang mengandung `text`, dan array itu boleh kosong. Setelah itu, tekanan tombol yang menunggu dapat giliran dulu sebelum pencariannya lanjut. `name.includes(text)` mengecek apakah sebuah nama mengandung teks itu. Halaman sungguhan mengambil ribuan nama sekaligus, karena tiap giliran makan waktu sekitar 4 ms",
        cases: ["ada empat nama dan orang mencari cake"],
        hints: [
          "Tekanan tombol itu sebuah task. Gilirannya baru datang kalau kode yang jalan sudah selesai dan microtask-nya habis",
          "Jadi await untuk sesuatu yang sudah siap tidak cukup. Apa yang harus kamu tunggu? Untuk menghitung, kamu bisa memakai loop penghitung dari JavaScript Dasar: for (let i = 0; i < 10; i = i + 1). i mulai dari 0, loop-nya lanjut selama i di bawah 10, dan i ditambah 1 setelah tiap putaran. Di sini lompatannya harus lebih besar",
          "Mulai i dari 0 dan tambah 2 di tiap putaran, selama masih di bawah names.length. Yield nama yang cocok dari names.slice(i, i + 2). Lalu await new Promise yang di-resolve oleh setTimeout 0",
        ],
      },
      {
        title: "Buka dan tutup kotak pencarian",
        prompt:
          'Selesaikan class `SearchBox`. Halaman memanggil listener untuk `"key"` dengan setiap tombol keyboard yang ditekan. Setelah `open`, setiap tombol harus masuk ke `type` milik kotak ini. Setelah `close`, halaman tidak punya listener dari kotak ini lagi, dan tombol baru tidak mengubah teksnya. Kotak yang sudah ditutup bisa dibuka lagi',
        cases: ["ada dua kotak, dan salah satunya dibuka lagi"],
        hints: [
          "Halaman memanggil function-mu sendiri, jadi this di situ bukan kotaknya. Dan yang bisa dilepas cuma function yang sama dengan yang kamu tambahkan",
          "Setiap kali kamu menulis arrow function atau memanggil bind, kamu dapat function baru. Jadi buat satu kali untuk tiap kotak, dan simpan di sebuah field",
          'Di dalam class, tulis onKey = (key) => this.type(key). Di open, tambahkan this.onKey untuk "key". Di close, lepas this.onKey untuk "key"',
        ],
      },
      {
        title: "Simpan jawabannya di cache",
        prompt:
          "`find` mengembalikan promise untuk hasil sebuah teks. Tulis dua function yang memakai cache di `cache`. `ask` mengembalikan promise yang sama seperti `find`, tapi cuma bertanya sekali untuk tiap teks, juga kalau jawaban pertamanya belum sampai. Kalau sebuah pertanyaan gagal, `ask` berikutnya untuk teks itu bertanya lagi. `priceChanged` memastikan bahwa setelah itu tidak ada yang mendapat harga lama dari cache",
        cases: [
          "orang mencari dua hal",
          "tokonya mati saat pertama kali ada yang mencari milk",
        ],
        hints: [
          "Pertanyaan kedua bisa datang sebelum jawaban pertama. Jadi apa yang sudah bisa kamu simpan saat itu?",
          "Simpan promise-nya sendiri, bukan hasilnya. Apa yang harus dihapus kalau satu pertanyaan gagal, dan apa yang dihapus kalau harganya berubah?",
          "Di ask, kalau teksnya belum ada di cache, simpan promise dari find(text) di situ, dan beri promise itu .catch yang menghapusnya dari cache. Lalu return isi cache untuk teks itu. priceChanged mengosongkan cache",
        ],
      },
      {
        title: "Mencari selama orang mengetik",
        prompt:
          "Tulis `onType`, yang dipanggil dengan teksnya di setiap ketikan. Pencarian yang masih berjalan langsung dihentikan. Setelah jeda 300 ms, `find(text, signal)` dipanggil dan hasilnya dicetak. Kalau sebuah pencarian dihentikan, jangan cetak apa-apa. Untuk error lain, cetak `Sorry`. `debounce` di sini jalan seperti yang kamu tulis sebelumnya",
        cases: ["tokonya terlalu sibuk untuk milk, lalu datang cake"],
        hints: [
          "Sebagian terjadi di setiap ketikan, dan sebagian baru setelah jeda. Jadi kamu butuh dua function",
          "Kalau pencarian lama baru dihentikan setelah jeda, jawabannya masih bisa datang dalam 300 ms itu. Jadi panggil abort di luar debounce, dan buat controller baru di dalamnya",
          'Buat search dengan debounce(async (text) => ..., 300). Di dalamnya, isi controller dengan new AbortController(), dan di dalam try cetak await find(text, controller.signal). Di dalam catch, cetak Sorry kalau error.name !== "AbortError". onType memanggil controller.abort() lalu search(text)',
        ],
      },
      {
        title: "Tulis catatan untuk developer berikutnya",
        question:
          "Tulis catatan singkat untuk developer berikutnya tentang kotak pencarian yang lama. Halamannya macet selama orang mengetik, makin lambat sepanjang hari, dan kadang menampilkan hasil untuk kata sebelumnya. Apa penyebab tiap masalah itu, dan apa yang memperbaikinya?",
        sample:
          "Halamannya macet karena satu loop menelusuri semua 200.000 nama, dan selama itu yang lain tidak bisa jalan. Itu terjadi lagi di setiap huruf. Sekarang pencariannya menunggu jeda, lalu bekerja sedikit demi sedikit dengan timer di antaranya, supaya tekanan tombol dapat giliran. Halamannya makin lambat sepanjang hari karena setiap kotak yang dibuka menambah satu listener, dan listener itu tidak dilepas waktu kotaknya ditutup. Jadi kotak-kotak lama terus jalan. Sekarang close melepas listener-nya. Hasil lama muncul karena jawabannya datang dengan urutan yang beda: jawaban untuk te bisa datang setelah jawaban untuk tea. Sekarang setiap ketikan menghentikan pencarian sebelumnya.",
      },
    ],
  },
}
