import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/javascript-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

export const advanced: Pick<
  LessonTexts["paths"]["javascript"]["lessons"],
  Slug
> = {
  "one-at-a-time": {
    title: "Satu per satu",
    summary: "Kenapa klik harus menunggu dan halaman bisa macet",
    blocks: [
      {
        title: "Warung dengan satu juru masak",
        body: "Halamanmu itu warung dengan satu juru masak. Dia menyelesaikan pesanan di tangannya dulu, baru melihat yang berikutnya, apa pun yang terjadi di luar. Klik, timer yang berbunyi, jawaban dari server: semuanya masuk antrean, dan masing-masing disebut task. `setTimeout(fn, 0)` tidak menjalankan `fn` sekarang. Dia menaruhnya di antrean itu.",
      },
      {
        title: "Nol milidetik",
        question: "Apa yang dicetak kode ini, dari pertama sampai terakhir?",
        options: ["timer 1 2 end", "1 timer 2 end", "1 2 end timer"],
        why: "Nol artinya: langsung masuk antrean. Kode yang sedang jalan tetap duluan, sampai baris terakhirnya",
      },
      {
        title: "Timer yang telat",
        question:
          "`while` mengulang selama pengecekannya benar, jadi loop ini jalan terus selama dua detik. Kapan dia mencetak `hi`?",
        options: [
          "Setelah 2 detik",
          "Setelah 0,1 detik, di tengah loop",
          "Setelah 2,1 detik, karena timer baru mulai saat loop selesai",
        ],
        why: "Jamnya tetap jalan, jadi setelah 0,1 detik timernya masuk antrean. Tapi loop-nya masih di tangan juru masak. Menggambar halaman juga menunggu saat yang sama. Angka itu bilang paling cepat kapan timer jalan, bukan tepatnya kapan",
      },
      {
        title: "Macet atau cuma menunggu",
        question:
          "Semuanya butuh sepuluh detik. Selama itu, apakah tombol masih bisa ditekan?",
        groups: ["Tombol jalan", "Halaman macet"],
        items: [
          {
            text: "`await fetch(url)`, dan server butuh sepuluh detik untuk menjawab",
            why: "Tidak ada kode yang jalan di sini selama server sibuk. Tangan juru masaknya kosong",
          },
          {
            text: "Loop yang menjumlahkan 5 miliar angka",
            why: "Ini satu pesanan yang tidak lepas dari tangannya sampai angka terakhir",
          },
          {
            text: "Loop yang sama, di dalam function `async`",
            why: "`async` membuat function bisa menunggu. Pekerjaannya tidak pindah ke orang lain. Yang bisa memindahkannya itu Web Worker",
          },
          {
            text: "`setTimeout(save, 10000)`",
            why: "Browser yang mengawasi jamnya. Sebelum berbunyi, tidak ada yang perlu dikerjakan",
          },
          {
            text: "Mengurutkan daftar raksasa tepat setelah `await` yang langsung selesai",
            why: "Menunggunya sudah selesai, dan yang datang setelahnya pekerjaan lagi, sekaligus",
          },
          {
            text: "Menggambar daftar raksasa, 100 baris per timer, tiap timer memulai yang berikutnya",
            why: "Di antara dua timer antreannya maju, jadi tekanan tombol dapat giliran setelah 100 baris",
          },
        ],
        hint: "Tanyakan ke tiap kartu: apakah selama itu ada kode yang jalan, atau semuanya cuma menunggu?",
      },
      {
        title: "Beri jalan untuk klik",
        prompt:
          "Menggambar 200.000 baris sekaligus membuat halaman macet. Tulis isi `drawFrom`. Dia menggambar dua baris, yaitu baris di `start` dan satu setelahnya, lalu masuk antrean lagi untuk sisanya. `rows.slice(2, 4)` memberi baris 2 dan 3. Timer di atas itu orang yang menekan tombol",
        cases: [
          "barisnya empat dan ada dua klik",
          "tidak ada yang perlu digambar",
        ],
        hints: [
          "Ada dua pekerjaan: gambar sebagian kecil sekarang, dan tinggalkan sisanya untuk giliran nanti",
          "Timer 0 menaruh sesuatu di ujung antrean. Apa yang harus dia panggil, dan dengan start berapa? Lalu kapan sisanya habis?",
          "Loop rows.slice(start, start + 2) dan gambar tiap barisnya. Kalau start + 2 kurang dari rows.length, pasang timer 0 yang memanggil drawFrom(start + 2)",
        ],
      },
    ],
  },
  microtasks: {
    title: "Promise yang siap mendahului timer",
    summary: "Yang ada setelah await punya antrean lebih cepat",
    blocks: [
      {
        title: "Catatan di papannya sendiri",
        body: "Juru masak juga punya papan berisi catatan untuk dirinya sendiri. Begitu sebuah promise siap, yang menunggunya ditempel di situ: isi `.then`, atau kode setelah `await`. Itu microtask. Setelah satu pesanan selesai, dia mengerjakan semua catatan dulu, juga yang baru ditambahkan. Baru setelah itu dia melihat antrean. Jadi promise yang siap tetap menunggu giliran, tapi tidak pernah di belakang timer.",
        code: '// Promise yang sudah siap dari awal\nconst ready = Promise.resolve()\n\nsetTimeout(() => console.log("timer"), 0)\nready.then(() => console.log("promise"))\nconsole.log("now")\n\n// Mencetak now, promise, timer',
      },
      {
        title: "Sampai await pertama",
        question: "Apa yang dicetak kode ini, dari pertama sampai terakhir?",
        options: ["4 1 2 3", "1 4 2 3", "1 2 4 3", "1 4 3 2"],
        why: "Function async langsung jalan, sama seperti function lain. Baru di await sisanya jadi catatan. Walaupun tidak ada yang perlu ditunggu, kode yang sedang jalan tetap selesai dulu",
      },
      {
        title: "Catatan yang membuat catatan",
        question: "Kalau yang ini? Coba ikuti papan dan antreannya di kertas",
        options: ["e a b d c", "e b c d a", "a e b d c", "e b d a c"],
        why: "Pertama kode yang sedang jalan: e. Lalu papannya sampai kosong: b, dan catatan yang ditinggalkan b, yaitu d. Baru antreannya: a sudah lebih dulu di sana, c menyusul belakangan",
      },
      {
        title: "Tiga perubahan sekali simpan",
        prompt:
          "`add` memanggil `changed` untuk tiap barang, dan dulu tiga barang berarti tiga kali simpan. Tulis isi `changed`. Dia menyimpan sekali saja, setelah kode yang sedang jalan selesai dan sebelum task berikutnya. Perubahan setelah itu menyimpan lagi",
        cases: ["nanti ada tambahan lagi"],
        hints: [
          "Perubahan pertama merencanakan penyimpanan. Apa yang harus diketahui perubahan kedua dan ketiga?",
          "Timer datangnya kelamaan, setelah task berikutnya. Antrean mana yang lebih cepat? Dan setelah menyimpan, perubahan baru harus bisa merencanakan lagi",
          "Return kalau planned sudah true. Isi dengan true, lalu beri Promise.resolve().then sebuah function yang mengembalikannya ke false dan memanggil save()",
        ],
      },
      {
        title: "Menunggu klik",
        question:
          "Kode ini menunggu klik yang mengubah `ready` jadi true. Apa yang terjadi?",
        options: [
          "Jalan, tiap await memberi jalan untuk klik",
          "Jalan, tapi lambat",
          "Halamannya macet dan kliknya tidak pernah masuk",
        ],
        why: "Tiap await null itu catatan baru, dan juru masak mengerjakan semua catatan sebelum melihat antrean. Klik ada di antrean. Tunggu timer saja, atau lebih baik lagi, tunggu kliknya langsung",
      },
    ],
  },
  "new-promise": {
    title: "Buat promise sendiri",
    summary: "Ubah callback atau timer jadi sesuatu yang bisa di-await",
    blocks: [
      {
        title: "Sekarang kamu dapurnya",
        body: "Selama ini orang lain yang memberimu struk. Dengan `new Promise`, kamu yang membagikannya. Function yang kamu berikan langsung jalan dan dapat dua tombol: `resolve` memanggil nomornya dan menyerahkan makanan, `reject` bilang makanannya tidak ada. Cuma tekanan pertama yang dihitung. Kalau tidak ada yang menekan, pemegang struknya menunggu selamanya.",
      },
      {
        title: "Kapan mulainya",
        question: "Apa yang dicetak kode ini, dari pertama sampai terakhir?",
        options: ["4 1 2 3", "1 3 2 4", "1 2 4 3"],
        why: "Function-nya jalan saat itu juga, sebelum ada yang menunggu. resolve bukan return, jadi 2 tetap dicetak. Dan isi .then itu catatan, jadi 4 duluan",
      },
      {
        title: "Pemindai lama",
        prompt:
          "Pemindai ini dibuat sebelum ada promise. Dia memanggil `done` dengan error, atau dengan `null` dan kodenya. Tulis `scanCode`. Dia menerima nama rak dan mengembalikan promise berisi kodenya, yang gagal kalau pemindainya gagal",
        cases: ["baterainya habis"],
        hints: [
          "Pemindainya minta function, sedangkan kamu mau promise. Jadi siapa yang menekan kedua tombol itu?",
          "Panggil scan di dalam new Promise, dan beri dia function yang menerima dua hal: error dulu, lalu kodenya",
          "Kembalikan new Promise dengan resolve dan reject. Di dalamnya, panggil scan(shelf, ...). Kalau ada error, reject error itu, kalau tidak, resolve kodenya",
        ],
      },
      {
        title: "Promise yang membungkus promise",
        question:
          "Pesanan 99 tidak ada, jadi `loadOrder(99)` gagal. Apa yang didapat kode yang menunggu `nameOf(99)`?",
        options: [
          "Error-nya, dan catch bisa menanganinya",
          "Tidak ada, dia menunggu selamanya",
          "undefined",
        ],
        why: "Error-nya menghentikan function di dalam, jadi tidak ada yang menekan resolve atau reject. loadOrder sudah memberi promise, jadi tidak perlu yang baru. Jadikan nameOf function async dan return order.name",
      },
      {
        title: "Tahu kapan menyerah",
        prompt:
          "Ada server yang tidak pernah menjawab. Tulis `withLimit`. Dia menerima promise dan jumlah milidetik, lalu mengembalikan promise dengan jawaban atau error yang sama. Kalau kelamaan, dia gagal dengan pesan `Too slow`. Pekerjaan yang lambat itu tetap jalan, kamu cuma berhenti menunggunya",
        cases: ["server-nya menolak sebelum waktunya habis"],
        hints: [
          "Ada dua yang balapan: promise yang kamu terima dan sebuah timer. Ingat tekanan mana yang dihitung",
          "Satu new Promise, dengan timer di dalamnya yang menekan reject. Promise yang kamu terima juga harus menekan tombol, apa pun akhirnya",
          'Di dalam new Promise, pasang timer yang memanggil reject dengan new Error("Too slow") setelah ms. Lalu promise.then(resolve).catch(reject)',
        ],
      },
    ],
  },
  this: {
    title: "Siapa yang dimaksud this",
    summary: "Tergantung cara memanggilnya, bukan tempat menulisnya",
    blocks: [
      {
        title: "Satu dialog di panggung",
        body: 'Di naskah drama ada dialog "Akulah rajanya". Siapa si aku? Yang mengucapkannya, bukan yang menulisnya. `this` juga begitu: di `ana.hi()`, dia itu yang ada di depan titik. Lepaskan function dari object-nya lalu panggil sendirian, dan tidak ada yang bicara: `this` jadi `undefined`. Arrow function tidak punya `this` sendiri. Dia memakai yang ada di sekitarnya.',
        code: "const ana = {\n  name: \"Ana\",\n  hi() {\n    return `I'm ${this.name}`\n  },\n}\n\nana.hi() // I'm Ana\n\nconst hi = ana.hi\nhi() // error di dalam modul\n\n// bind membuat salinan yang\n// this-nya selalu ana\nconst always = ana.hi.bind(ana)\nalways() // I'm Ana",
      },
      {
        title: "Dialog yang sama untuk Budi",
        question: "Apa yang dicetak kode ini?",
        options: ["I'm Budi", "I'm Ana", "Error"],
        why: "Function-nya cuma satu, dan dia tidak ingat dulu milik siapa. Yang ada di depan titik itu Budi, jadi dia yang bicara",
      },
      {
        title: "Lepas dari object-nya",
        question:
          "`onScan` memanggil function yang diterimanya dengan tiap barang. Apakah tehnya masuk ke keranjang?",
        groups: ["Masuk keranjang", "Gagal"],
        items: [
          {
            text: '`cart.add("tea")`',
            why: "Object-nya ada di depan titik tepat saat dipanggil",
          },
          {
            text: "`onScan(cart.add)`",
            why: "Yang diserahkan cuma function-nya. onScan memanggilnya sendirian, tanpa apa pun di depannya",
          },
          {
            text: "`onScan((item) => cart.add(item))`",
            why: "onScan memanggil arrow-nya, dan arrow itu melakukan panggilan yang ada titiknya",
          },
          {
            text: '`const { add } = cart` lalu `add("tea")`',
            why: "Diambil lewat namanya, object-nya tertinggal, jadi tidak ada yang bicara",
          },
          {
            text: "`onScan(cart.add.bind(cart))`",
            why: "bind membuat function yang pembicaranya selalu sama, siapa pun yang memanggil",
          },
          {
            text: '`const shop = { cart }` lalu `shop.cart.add("tea")`',
            why: "Yang dihitung cuma yang tepat di depan titik terakhir, dan itu object yang punya items",
          },
        ],
        hint: "Cari saat function-nya benar-benar dipanggil. Apakah ada titik di depannya, dan apa yang ada sebelum titik itu?",
      },
      {
        title: "Hilang di method sendiri",
        prompt:
          "`withFee` harusnya mengembalikan semua harga milik toko yang memanggilnya, masing-masing ditambah biayanya. Tulis isinya. Dia juga harus jalan untuk kios yang meminjam method ini",
        cases: ["tokonya menaikkan biaya"],
        hints: [
          "Harga siapa, dan biaya siapa? Jawabannya harus ikut berubah sesuai yang memanggil",
          "Kamu butuh ini dua kali: sekali untuk daftarnya, dan sekali di dalam function yang kamu berikan ke map. Function jenis apa yang tetap memakai this di sekitarnya?",
          "Return this.prices.map dengan arrow function yang menerima price dan mengembalikan price + this.fee",
        ],
      },
      {
        title: "Semua pakai arrow",
        question:
          "Rekan setim membaca bahwa arrow membereskan masalah `this`, lalu mengubah semua method jadi arrow. Apa yang terjadi di sebuah modul?",
        code: "// Di bagian terluar modul,\n// this itu undefined\nconst cart = {\n  total: 40,\n  show: () => {\n    console.log(this.total)\n  },\n}\n\ncart.show()",
        options: ["Mencetak 40", "Error", "Mencetak 0"],
        why: "Arrow memakai this di sekitarnya. Di sekitar cart cuma ada modulnya. Kurung kurawal object tidak membuat this baru. Jadi: method untuk object-nya, arrow untuk yang kamu tulis di dalamnya",
      },
    ],
  },
  prototypes: {
    title: "Dari mana datangnya method",
    summary: "Yang tidak dipunyai object, dia tanyakan satu tingkat ke atas",
    blocks: [
      {
        title: "Tanya satu tingkat ke atas",
        body: "Kamu tidak pernah menulis `map`, tapi semua array punya. Kalau sebuah object tidak punya sesuatu, dia bertanya satu tingkat ke atas, ke prototype-nya, dan yang itu bertanya ke atasnya lagi. Pelayan baru juga begitu: yang dia tidak tahu, dia tanyakan ke kepala pelayan. Jadi `map` cuma ada satu untuk semua array, di `Array.prototype`.",
        code: 'const list = [1, 2]\nObject.hasOwn(list, "map") // false\nlist.map === Array.prototype.map // true\n\n// Buatanmu sendiri, satu tingkat ke atas\nconst waiter = {\n  greet: () => "Welcome",\n}\nconst budi = Object.create(waiter)\nbudi.greet() // Welcome',
      },
      {
        title: "Mobil biru",
        question:
          "`basic` ada satu tingkat di atas `car`. Apa yang dicetak kode ini?",
        options: ["blue", "undefined", "red"],
        why: "Membaca bisa naik ke atas, tapi menulis nilai seperti ini tidak. Tanda = memberi car warnanya sendiri, dan sejak itu warna itulah yang ketemu duluan",
      },
      {
        title: "Yang ditulis class untukmu",
        body: "`class` menyusun hal yang sama. Method-nya ditaruh satu tingkat ke atas, jadi `press` cuma ada satu, sebanyak apa pun pintu yang kamu buat. Baris dengan `=` berbeda: tiap object baru dapat miliknya sendiri. `new` membuat object, menaruh prototype class itu di atasnya, lalu mengisi baris-baris tadi, dengan `this` sebagai object barunya.",
        code: "class Door {\n  open = false\n  press() {\n    this.open = !this.open\n  }\n  // Arrow ini tetap ingat pintunya\n  onRing = () => this.press()\n}\n\nconst front = new Door()\nconst back = new Door()\nfront.press()\nfront.open // true\nback.open // false\nfront.press === back.press // true\n\n// Menutup front sedetik kemudian\nsetTimeout(front.onRing, 1000)",
      },
      {
        title: "Keranjang untuk semua orang",
        prompt:
          "Tulis class `Cart`. `add` menaruh sebuah harga di keranjang ini, dan `total` mengembalikan jumlahnya. Tiap orang punya harganya sendiri, tapi method-nya cuma ada satu, jadi baris terakhir mencetak false",
        cases: ["ada keranjang yang masih kosong"],
        hints: [
          "Apa yang harus dipunyai tiap keranjang sendiri, dan apa yang bisa dipakai bersama?",
          "Pintu di langkah bacaan punya dua-duanya: baris dengan = untuk miliknya sendiri, dan method di bawahnya",
          "Di dalam class Cart, tulis prices = []. add(price) melakukan push ke this.prices. total() me-loop this.prices dan mengembalikan jumlahnya",
        ],
      },
      {
        title: "Dua keranjang",
        question: "Ana menambah teh. Berapa barang yang dipunyai Budi?",
        options: ["1", "0", "Error"],
        why: "Dua-duanya tidak punya items sendiri, jadi mereka menemukan daftar yang sama satu tingkat di atas, dan push mengubah daftar itu. Tidak ada yang ditulis dengan =. Yang bisa berubah harus ada di object-nya sendiri, seperti prices = [] di dalam class",
      },
      {
        title: "Method untuk semua array",
        question:
          "Rekan setim menambahkan ini ke kode tokomu, supaya semua daftar punya `last()`: `Array.prototype.last = function () { return this[this.length - 1] }`. Kodenya jalan, dan praktis. Kamu mau me-merge-nya? Jelaskan apa yang bisa salah, dan apa yang akan kamu lakukan sebagai gantinya",
        sample:
          "Aku tidak akan me-merge ini. Array.prototype dipakai bersama oleh semua array di halaman, jadi ini juga mengubah array di dalam library kita. Kalau salah satunya, atau JavaScript sendiri, nanti punya last yang cara kerjanya beda, yang satu menimpa yang lain dan ada yang rusak jauh dari baris ini. JavaScript sudah punya list.at(-1) untuk ini. Kalau belum ada, aku akan menulis function biasa last(list), lalu meng-import-nya di tempat yang butuh.",
      },
    ],
  },
  generators: {
    title: "Satu nilai saat diminta",
    summary: "Tulis loop yang membuat nilainya sambil jalan",
    blocks: [
      {
        title: "Dimasak kalau dipesan",
        body: "Array itu prasmanan: semuanya sudah dimasak sebelum ada yang makan. Generator memasak kalau ada pesanan. `function*` menulisnya. Dia jalan sampai ketemu `yield`, menyerahkan nilai itu, lalu berhenti sebentar tepat di situ. `for...of` meminta yang berikutnya, dan dia lanjut dari tempat yang sama. Kalau kamu berhenti meminta, sisanya tidak pernah dibuat.",
        code: 'function* menu() {\n  console.log("cooking soup")\n  yield "soup"\n  console.log("cooking rice")\n  yield "rice"\n}\n\nfor (const dish of menu()) {\n  console.log(`eating ${dish}`)\n  break\n}\n\n// Mencetak cooking soup,\n// lalu eating soup',
      },
      {
        title: "Dua cetakan",
        question: "Apa yang dicetak kode ini?",
        options: ["start, lalu ready", "ready, lalu start", "Cuma ready"],
        why: "Memanggil generator belum menjalankan kodenya sama sekali. Kamu dapat sesuatu yang bisa ditanya, dan belum ada yang meminta nilainya",
      },
      {
        title: "Nomor tanpa akhir",
        prompt:
          "Mesin nomor antrean tidak pernah kehabisan. Tulis isi `tickets`. Dia mengeluarkan `start`, lalu nomor berikutnya, dan seterusnya, selama masih ada yang meminta",
        cases: ["ada yang mengambil lima ribu nomor"],
        hints: [
          "Loop tanpa akhir terdengar seperti kesalahan. Apa yang membuatnya aman di sini?",
          "Di tiap yield dia berhenti sampai ada yang meminta lagi, jadi while (true) tidak membuat apa pun macet",
          "Di dalam while (true), yield start lalu tambahkan 1",
        ],
      },
      {
        title: "Yang sebenarnya ditanyakan loop",
        body: "`for...of` tidak ajaib. Dia memanggil `next()` terus sampai jawabannya bilang `done`. Apa pun yang menjawab seperti itu disebut iterator. Array dan teks bisa memberimu iterator, dan karena itu loop yang sama jalan untuk semuanya. `[...menu()]` bertanya dengan cara yang sama, lalu menaruh semua nilainya di array.",
      },
      {
        title: "Dihitung dua kali",
        question:
          "`menu` mengeluarkan soup dan rice, seperti di langkah tadi. Apa yang dicetak kode ini?",
        options: ["2 2", "2 0", "Error"],
        why: "Generator cuma jalan satu arah, dan setelah sekali dia selesai. Tidak ada error, cuma daftar kosong. Butuh nilainya dua kali? Simpan array-nya, atau panggil menu() lagi",
      },
      {
        title: "Halaman demi halaman",
        prompt:
          "`loadPage(1)` memberi promise berisi `{ items, more }`, dan `more` bilang apakah masih ada halaman berikutnya. Tulis isi `allOrders`. Dia mengeluarkan semua nama, dan baru memuat halaman kalau ada yang butuh. Di `async function*`, `await` boleh dipakai di samping `yield`, dan `for await` me-loop-nya",
        cases: ["ada yang mau semuanya, dan isinya tiga"],
        hints: [
          "Orang yang berhenti di Citra tidak boleh membuat halaman ketiga dimuat. Jadi kapan kamu memuatnya?",
          "Pakai loop: muat satu halaman, keluarkan isinya satu per satu, lalu cek apakah masih ada halaman berikutnya",
          "Mulai dari halaman 1. Di dalam loop, await loadPage(page), yield tiap nama di items-nya, lalu naikkan nomor halamannya. Berhenti kalau tidak ada halaman berikutnya",
        ],
      },
    ],
  },
  debounce: {
    title: "Tunggu sampai jeda",
    summary: "Jadikan sepuluh panggilan satu saja, dan tahu kapan itu salah",
    blocks: [
      {
        title: "Pintu lift",
        body: "Kotak pencarian yang bertanya ke server di tiap huruf mengirim enam pertanyaan untuk teapot, dan lima di antaranya sia-sia. Lift lebih pintar: tiap orang baru membuat pintunya menunggu lagi, dan dia baru berangkat setelah tidak ada yang datang sebentar. Itu namanya debounce, dan mungkin kamu sudah pernah membuatnya di React. `setTimeout` memberimu nomor timernya, dan `clearTimeout` dengan nomor itu menghentikannya.",
        code: 'const timer = setTimeout(ring, 1000)\nclearTimeout(timer) // batal\n// Boleh, tidak terjadi apa-apa\nclearTimeout(undefined)\n\n// Yang akan kamu buat\nconst search = debounce(ask, 300)\nsearch("t")\nsearch("te")\nsearch("tea")\n// 300 ms kemudian: ask("tea"), sekali',
      },
      {
        title: "Baru setelah huruf terakhir",
        prompt:
          "Tulis isi `debounce`. Dia mengembalikan function yang boleh dipanggil sesering apa pun. Baru setelah tidak ada panggilan selama `ms` milidetik, dia memanggil `run`, dengan nilai terakhir",
        cases: ["ada dua kotak di halaman"],
        hints: [
          "Tiap panggilan memulai waktu tunggu baru. Apa yang harus terjadi dengan waktu tunggu yang sedang berjalan?",
          "Ada yang harus diingat di antara dua panggilan, dan tiap debounce butuh miliknya sendiri. Kamu tahu tempatnya di mana",
          "Buat let timer. Return function yang menerima value, memanggil clearTimeout(timer), lalu mengisi timer dengan setTimeout baru yang memanggil run(value) setelah ms",
        ],
      },
      {
        title: "Pintu baru untuk tiap orang",
        question:
          "`debounce` buatanmu sudah benar, tapi ada yang memakainya begini. Ana mengetik tea dengan cepat. Apa yang diterima server?",
        options: [
          "Satu pertanyaan, untuk tea",
          "Tiga pertanyaan, telat 300 ms",
          "Tidak ada sama sekali",
        ],
        why: "Tiap huruf membuat debounce baru dengan timernya sendiri, dan mereka tidak saling kenal. Buat sekali saja, di luar function-nya. Di komponen React kesalahannya sama, karena komponen jalan lagi di tiap perubahan",
      },
      {
        title: "Kalau jedanya tidak pernah datang",
        body: "Orang yang menulis sepuluh menit tanpa berhenti tidak pernah memberi debounce jeda, jadi tidak ada yang tersimpan. Bus tidak menunggu begitu. Dia berangkat tiap sepuluh menit, siapa pun yang sudah naik. Itu namanya throttle: dia jalan paling banyak sekali dalam jangka waktu tertentu, juga selama panggilannya terus berdatangan.",
      },
      {
        title: "Lift atau bus",
        question: "Mana yang kamu pilih untuk masing-masing?",
        groups: ["Debounce", "Throttle", "Langsung"],
        items: [
          {
            text: "Mengecek apakah username masih tersedia, selagi orang mengetiknya",
            why: "Nama yang baru setengah tidak perlu ditanyakan. Cukup yang sudah selesai",
          },
          {
            text: "Menampilkan posisi taksi di peta selama dia melaju",
            why: "Perjalanannya setengah jam, dan orang mau melihatnya bergerak sepanjang jalan",
          },
          {
            text: "Menampilkan tiap huruf di kotak begitu diketik",
            why: "Telat sedikit saja terasa seperti keyboard rusak, dan menampilkan huruf hampir tanpa beban",
          },
          {
            text: "Menggambar ulang grafik yang berat setelah ukuran jendela berubah",
            why: "Semua ukuran di tengah jalan akan dibuang. Cuma yang terakhir yang penting",
          },
          {
            text: "Menyimpan surat yang ditulis orang sepuluh menit tanpa berhenti",
            why: "Dia mungkin tidak berhenti sama sekali, lalu kalau halamannya rusak semua tulisannya hilang",
          },
          {
            text: "Mengirim pembayaran saat orang menekan Bayar",
            why: "Harus mulai saat itu juga. Untuk mencegah tekanan kedua, matikan tombolnya",
          },
        ],
        hint: "Dua pertanyaan: apakah cuma yang terakhir yang dihitung, dan apakah bisa menunggu jeda?",
      },
      {
        title: "Kalimat terakhir",
        question:
          "Aplikasi catatan menyimpan dengan debounce dua detik. Ana mengetik kalimat terakhirnya lalu langsung menutup halaman. Apa yang akan kamu ubah?",
        options: [
          "Langsung simpan yang masih menunggu begitu halamannya disembunyikan",
          "Tidak ada, timernya tetap jalan",
          "Tunggu lebih lama, supaya sekali simpan muat lebih banyak",
        ],
        why: "Kalau halamannya hilang, timernya juga hilang, beserta kalimat terakhirnya. Debounce selalu menahan sesuatu, jadi tanyakan apa yang terjadi dengan itu kalau orangnya pergi. Kirim simpanan terakhir itu dengan `keepalive: true`, karena browser bisa ikut membuangnya",
      },
    ],
  },
  cache: {
    title: "Ingat jawabannya",
    summary: "Kerjakan sekali, simpan, lalu buang pada waktunya",
    blocks: [
      {
        title: "Catatan di pintu kulkas",
        body: "Kamu mencari nomor telepon, menulisnya di catatan, dan lain kali tinggal membaca catatannya. Itu cache. `Map`, yang mungkin kamu kenal dari hash table, memegang catatannya: pertanyaan di satu sisi, jawaban di sisi lain. Tapi catatan itu berisi apa yang benar saat kamu menulisnya. Kalau nomornya ganti, catatannya salah dan dia tidak bilang apa-apa. Membuangnya tepat waktu, itu yang sulit.",
        code: 'const notes = new Map()\nnotes.set("Ana", "0812")\nnotes.has("Ana") // true\nnotes.get("Ana") // 0812\nnotes.delete("Ana")\nnotes.get("Ana") // undefined\nnotes.clear() // lupa semuanya',
      },
      {
        title: "Sekali kerja per pertanyaan",
        prompt:
          "Tulis isi `remember`. Dia mengembalikan function yang jawabannya sama dengan `work`, tapi pekerjaannya cuma dilakukan saat pertanyaan itu muncul pertama kali",
        cases: [
          "jawabannya 0 atau kosong",
          "ada dua function yang mengingat",
          "pertanyaan lama muncul lagi setelah pertanyaan lain",
        ],
        hints: [
          "Di mana catatannya disimpan, supaya semua panggilan melihat catatan yang sama?",
          "Di sebelah function yang kamu kembalikan. Dan tanyakan apakah catatannya ada, bukan apakah jawabannya kelihatan berisi, karena 0 juga jawaban",
          "Buat Map. Return function yang menerima question. Kalau belum ada di Map, simpan work(question) di situ. Lalu return isi Map-nya",
        ],
      },
      {
        title: "Server mati satu detik",
        question:
          "`const load = remember(loadOrder)` menyimpan promise untuk tiap pesanan. `load(7)` yang pertama gagal, karena server mati satu detik. Semenit kemudian ada yang mencoba `load(7)` lagi. Apa yang dia dapat?",
        options: [
          "Pesanannya, kegagalan tidak ikut disimpan",
          "Error yang sama, server bahkan tidak ditanya",
          "undefined",
        ],
        why: "Catatannya memegang promise itu, dan promise yang gagal akan tetap gagal. Jadi buang catatannya kalau gagal. Menyimpan promise-nya sendiri ide bagus: dua orang yang bertanya bersamaan cukup dengan satu pertanyaan ke server",
      },
      {
        title: "Lupakan kegagalan",
        prompt:
          "Tulis isi `load`. Semua yang meminta pesanan yang sama berbagi satu pertanyaan ke server, juga kalau mereka meminta bersamaan. Tapi setelah gagal, yang berikutnya bertanya lagi",
        cases: ["sebuah pesanan diminta lagi belakangan"],
        hints: [
          "Apa yang ditulis di catatan: pesanannya, atau promise untuk pesanan itu? Orang kedua bertanya sebelum jawaban pertama sampai",
          "Taruh promise-nya di catatan saat itu juga. Lalu tentukan apa yang terjadi dengan catatannya kalau promise itu gagal",
          "Kalau belum ada catatan, isi dengan loadOrder(id) dan beri promise itu .catch yang menghapus catatannya. Return isi catatannya",
        ],
      },
      {
        title: "Berlaku satu menit",
        prompt:
          "Harga kadang berubah. Tulis isi `priceOf`. Dia memakai catatannya selama umurnya kurang dari 60.000 ms, kalau tidak dia bertanya ke `loadPrice`",
        cases: [
          "ada yang bertanya soal cake juga, lalu bertanya lagi dua menit kemudian",
          "catatannya berumur tepat satu menit",
        ],
        hints: [
          "Harga saja tidak memberi tahu umurnya. Apa lagi yang harus ada di catatan?",
          "Simpan object berisi harga dan waktu kamu mendapatkannya. Catatan berlaku kalau dia ada dan Date.now() dikurangi waktunya masih cukup kecil",
          "Ambil catatannya. Kalau ada dan Date.now() - note.at < 60000, return harganya. Kalau tidak, await loadPrice(id), simpan catatan berisi price dan at: Date.now(), lalu return harganya",
        ],
      },
      {
        title: "Pakai atau tanya lagi",
        question:
          "Ada yang bertanya untuk kedua kalinya hari ini. Apa yang kamu lakukan?",
        groups: ["Pakai catatan", "Tanya lagi"],
        items: [
          {
            text: "Akar kuadrat dari 5.041",
            why: "Pertanyaannya sama, jawabannya sama, selamanya. Tidak ada apa pun yang bisa mengubahnya",
          },
          {
            text: "Sisa kue, tepat saat seseorang membayar",
            why: "Pelanggan lain bisa mengambil yang terakhir di antaranya, lalu kamu menjual barang yang tidak ada",
          },
          {
            text: "Foto di `/tea.v7.png`, dan tiap foto baru dapat nomor baru",
            why: "Isi alamat ini tidak pernah berubah. Versi baru itu pertanyaan baru",
          },
          {
            text: "Saldo di layar, tepat setelah orang mengirim uang",
            why: "Dia sendiri yang mengubahnya barusan, dan angka lama akan terlihat seperti gagal",
          },
          {
            text: "Daftar provinsi di Indonesia, untuk formulir alamat",
            why: "Berubahnya sekali dalam bertahun-tahun, dan telat sehari tidak merugikan siapa pun",
          },
          {
            text: "Pesan milik siapa pun yang sedang login, di komputer yang dipakai bersama",
            why: "Pertanyaannya kelihatan sama, tapi orangnya bisa sudah berbeda",
          },
        ],
        hint: "Apa yang bisa berubah sejak pertama kali, dan separah apa kalau yang lama ditampilkan?",
      },
    ],
  },
  memory: {
    title: "Yang tertinggal di memori",
    summary: "Temukan siapa yang masih memegang barang lama",
    blocks: [
      {
        title: "Balon dan talinya",
        body: "Tiap object itu balon, dan apa pun yang bisa mencapainya memegang talinya: variabel, daftar, listener. Kalau tidak ada lagi tali dari halaman yang menuju ke sana, balonnya terbang sendiri. Itu garbage collection. Satu tali yang kelupaan sudah cukup untuk menahannya. Itulah kebocoran memori: sesuatu yang tidak dibutuhkan, tapi masih ada yang memegang.",
        code: '// Halaman memanggil draw di tiap\n// resize. Jadi dia memegang draw,\n// dan draw memegang rows\nconst draw = () => paint(rows)\npage.addEventListener("resize", draw)\n\n// Lepas, dengan function yang sama\npage.removeEventListener("resize", draw)',
      },
      {
        title: "Diisi null",
        question:
          "Ada yang mengisi variabelnya dengan `null` supaya fotonya hilang dari memori. Sudah hilang?",
        options: [
          "Ya, null menghapusnya",
          "Ya, tapi baru beberapa saat lagi",
          "Belum, recent masih menuju ke sana",
        ],
        why: "null cuma memotong satu tali: tali variabelnya. Di JavaScript tidak ada yang menghapus object. Dia hilang kalau jalan terakhir ke sana sudah tidak ada, dan daftar itu masih satu jalan",
      },
      {
        title: "Siapa yang masih memegang",
        question:
          "Halamannya terbuka seharian. Apa yang terjadi dengan tiap object ini?",
        groups: ["Tertahan", "Terbang"],
        items: [
          {
            text: "Daftar yang dibuat di function yang sudah selesai, dan tidak diberikan ke siapa pun",
            why: "Satu-satunya tali itu variabel di function tadi, dan variabel itu sudah tidak ada",
          },
          {
            text: "Baris data panel yang sudah ditutup, tapi listener resize-nya masih ada",
            why: "Halaman memegang listener-nya, dan ransel listener itu berisi baris datanya. Menutup panel tidak memotong keduanya",
          },
          {
            text: "Dua object lama yang saling menunjuk, dan tidak ditunjuk yang lain",
            why: "Saling terikat, tapi tidak ada tali dari halaman ke sana. Yang dihitung: apakah halaman bisa sampai ke mereka",
          },
          {
            text: "Jawaban di cache halaman, yang isinya tidak pernah dihapus",
            why: "Cache tanpa batas memegang semua yang pernah dia lihat, dibutuhkan atau tidak",
          },
          {
            text: "Object yang dipakai `setInterval`, timer yang berulang, dan tidak pernah dihentikan",
            why: "Browser akan memanggil function itu lagi, jadi dia harus menyimpannya beserta semua yang dipakainya",
          },
          {
            text: "Object yang dipakai `setTimeout` satu detik, sejam yang lalu",
            why: "Timernya sudah jalan sekali lalu dibuang, dan function-nya ikut dibuang",
          },
        ],
        hint: "Mulai dari halaman dan ikuti talinya. Apakah kamu masih bisa sampai ke sana?",
      },
      {
        title: "Tutup sampai bersih",
        prompt:
          "Tiap panel menggambar ulang dirinya saat ada `resize`. Tulis isi `openPanel`. Dia mendengarkan, menggambar dengan `draw(name)` di tiap resize, dan mengembalikan function yang menutup panelnya, sampai tidak ada yang tertinggal",
        cases: ["ada dua panel terbuka dan satu ditutup"],
        hints: [
          "Untuk melepaskan, kamu harus menyerahkan function yang sama dengan yang kamu berikan dulu. Dua arrow yang mirip bukan function yang sama",
          "Jadi beri dulu function itu nama. Pakai nama itu untuk menambahkannya, dan sekali lagi di function yang kamu kembalikan",
          'Simpan () => draw(name) di const. Tambahkan untuk "resize". Return function yang memanggil page.removeEventListener dengan "resize" dan const yang sama',
        ],
      },
      {
        title: "Catatan untuk tiap gambar",
        question:
          "Sebuah galeri menyimpan ukuran tiap gambar di halaman dalam `Map`, dengan gambarnya sebagai key. Gambar datang dan pergi seharian, dan memorinya cuma bertambah. Apa yang kamu pilih?",
        options: [
          "Tidak ada, gambar yang sudah pergi pasti dibuang sendiri",
          "WeakMap, di situ key tidak dihitung sebagai tali",
          "Object biasa, karena lebih ringan dari Map",
        ],
        why: "Map memegang tali ke tiap key, begitu juga daftar atau object yang berisi gambarnya. Di WeakMap tali itu tidak dihitung, jadi gambar yang sudah tidak ada di halaman bisa hilang, dan catatannya ikut hilang. Kekurangannya: kamu tidak bisa menghitung atau mendaftar isinya",
      },
      {
        title: "Makin sore makin lambat",
        question:
          "Sebuah dashboard cepat di pagi hari. Menjelang malam dia memakai 2 GB, dan tiap resize butuh satu detik. Orang membuka dan menutup panelnya seharian. Rekan setim bilang ini tidak mungkin kebocoran memori, karena JavaScript punya garbage collection. Apa jawabanmu, dan di mana kamu akan mencari?",
        sample:
          "Garbage collection cuma membuang yang tidak bisa dicapai halaman. Kalau masih ada yang memegang panel lama, dia harus menyimpannya. Aku akan mencari apa yang ditambahkan saat panel dibuka dan tidak diambil lagi saat ditutup. Resize yang makin lambat mengarah ke listener resize: kalau tiap panel yang ditutup meninggalkan satu, semuanya masih jalan dan menggambar. Aku akan melepas listener-nya saat panel ditutup, dan mengecek timer serta cache dengan cara yang sama. Dua heap snapshot di DevTools browser, sebelum dan sesudah membuka panel, menunjukkan apa yang masih ada.",
      },
    ],
  },
  cancel: {
    title: "Hentikan yang tidak perlu",
    summary: "Jangan sampai jawaban lama menimpa yang baru",
    blocks: [
      {
        title: "Jawaban yang datang terlambat",
        body: "Ketik te, lalu tea. Dua pertanyaan berangkat, dan tidak ada yang menjamin mereka pulang sesuai urutan. Kalau te lebih lambat, dia sampai terakhir dan menimpa hasil yang benar. Di React, jawaban yang terlambat cuma diabaikan. `AbortController` lebih jauh lagi: tombol stop dengan kabel. Berikan kabelnya, `signal`, ke pekerjaannya, dan tekan dengan `abort()`. Pekerjaan yang mendengarkannya berhenti, dan gagal dengan `AbortError`.",
      },
      {
        title: "Nama yang salah",
        question:
          "Pesanan 7 butuh 900 ms untuk dimuat, pesanan 8 butuh 200 ms. Ana membuka 7, sadar salah, lalu langsung membuka 8. Apa yang akhirnya ada di halaman?",
        options: [
          "Pesanan 8, dengan nama dari pesanan 8",
          "Pesanan 7, dengan nama dari pesanan 7",
          "Pesanan 8, dengan nama dari pesanan 7",
        ],
        why: "Judulnya langsung berubah, dan 8 yang terakhir. Tapi tiap panggilan menunggu jawabannya sendiri lalu menuliskannya, apa pun yang terjadi sementara itu. 7 sampai terakhir. Di koneksi cepat kamu jarang melihatnya, dan karena itu bug ini sampai ke pengguna",
      },
      {
        title: "Cuma yang terbaru yang bicara",
        prompt:
          "Perbaiki tanpa menghentikan apa pun. Tulis isi `onType`. Dia mencetak hasil `find` untuk `text`, tapi diam kalau sementara itu orangnya sudah mengetik hal lain. `latest` boleh kamu pakai",
        cases: [
          "orangnya mengetik tea lalu menghapus satu huruf",
          "jarak waktunya cukup jauh",
        ],
        hints: [
          "Saat jawabannya sampai, dari mana panggilan ini tahu dia masih yang terbaru?",
          "latest dipakai bersama oleh semua panggilan, dan teksnya cuma milik panggilan ini. Tulis ke salah satunya sebelum menunggu, dan bandingkan keduanya setelahnya",
          "Tulis latest = text. Await find(text). Cetak hasilnya cuma kalau text === latest",
        ],
      },
      {
        title: "Tekan stop",
        prompt:
          "Sekarang hentikan juga pencarian yang lama. Tulis isi `onType`. Dia menghentikan pencarian yang masih berjalan, memberi `find` teksnya dan `signal` baru, lalu mencetak hasilnya. Dihentikan itu bukan masalah, jadi diam saja. Untuk error lain, cetak `Sorry`",
        cases: [
          "server-nya terlalu sibuk untuk milk",
          "sudah tidak ada yang berjalan",
        ],
        hints: [
          "Tombol yang sudah ditekan tetap tertekan. Jadi apa yang dibutuhkan tiap pencarian baru?",
          "Tekan tombol lama, taruh yang baru di tempatnya, dan beri find signal-nya. Pencarian yang dihentikan itu gagal, jadi await-nya melempar error",
          'Panggil button.abort(), lalu isi button dengan new AbortController(). Di dalam try, cetak await find(text, button.signal). Di dalam catch, cetak Sorry kalau error.name !== "AbortError"',
        ],
      },
      {
        title: "Berubah pikiran",
        question:
          "Ana memesan, lalu langsung menekan Batal. Halamannya memanggil `abort()` untuk request itu. Apakah pesanannya masuk?",
        options: [
          "Mungkin, bisa saja sudah sampai di server",
          "Tidak, abort menariknya kembali",
          "Ya, request tidak bisa dihentikan",
        ],
        why: "abort membuat halamanmu berhenti menunggu. Yang sudah sampai di server tetap bisa dikerjakan. Untuk pencarian tidak masalah, tapi untuk pesanan, itu masalah. Kalau mau menariknya, minta server membatalkannya",
      },
      {
        title: "Panel dengan dua listener",
        question:
          "Listener juga menerima `signal`. Ada yang menutup panel ini, lalu ukuran jendelanya berubah. Apa yang terjadi?",
        code: 'const panel = new AbortController()\nconst { signal } = panel\n\npage.addEventListener("resize", draw, {\n  signal,\n})\npage.addEventListener("keydown", type, {\n  signal,\n})\n\n// Saat ditutup\npanel.abort()',
        options: [
          "draw jalan, abort cuma menghentikan request",
          "Tidak ada, dua listener itu sudah hilang",
          "Error, karena panelnya sudah ditutup",
        ],
        why: "Satu tekanan melepas semua listener yang menerima signal ini, jadi tidak ada daftar function yang harus disimpan dan tidak ada yang kelupaan. Cara yang bagus untuk menutup sesuatu tanpa kebocoran memori",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Kotak pencarian",
    summary:
      "Perbaiki pencarian yang lambat, bocor memorinya, dan menampilkan hasil lama",
    blocks: [
      {
        title: "Tehnya tidak ketemu",
        body: "Toko Ana punya 200.000 produk dan satu kotak pencarian, dan orang mengeluh. Halamannya macet selagi mereka mengetik. Tab yang terbuka seharian makin lama makin lambat. Ada yang melihat hasil untuk kata yang sudah dia ganti, ada yang melihat harga kemarin. Yang membuatnya sudah pergi. Kamu membangunnya ulang, sedikit demi sedikit.",
      },
      {
        title: "Cari tanpa macet",
        prompt:
          "Tulis isi `search`. Dia melihat dua nama sekali jalan, mengeluarkan array berisi yang mengandung `text`, dan memberi jalan dulu untuk tekanan tombol yang menunggu sebelum melihat lagi. `name.includes(text)` memberi tahu apakah teksnya ada di situ. Halaman sungguhan mengambil ribuan sekali jalan, karena tiap giliran makan waktu sekitar 4 ms",
        cases: ["ada empat nama dan orang mencari cake"],
        hints: [
          "Tekanan tombol menunggu di antrean, di belakang kode yang sedang jalan dan di belakang semua catatan",
          "Jadi menunggu sesuatu yang sudah siap tidak cukup. Apa yang harus kamu tunggu, supaya antreannya maju? Dan names.slice(i, i + 2) memberi dua nama",
          "Loop i dari 0 dengan langkah 2. Yield nama yang cocok dari potongan itu, lalu await new Promise yang di-resolve oleh setTimeout 0",
        ],
      },
      {
        title: "Buka dan tutup",
        prompt:
          "Halaman memanggil listener dengan tiap tombol keyboard. Selesaikan class-nya. Setelah `open`, tiap tombol itu masuk ke `type`. Setelah `close`, tidak ada apa pun dari kotak ini yang tertinggal di halaman, dan dia bisa dibuka lagi",
        cases: ["ada dua kotak, dan salah satunya dibuka lagi"],
        hints: [
          "Halaman memanggil function-mu dengan dirinya sendiri sebagai this, bukan kotaknya. Dan dia cuma melepas function yang persis sama",
          "bind dan arrow masing-masing membuat function baru tiap kali. Jadi buat sekali per kotak, dan simpan di kotaknya",
          'Tulis onKey = (key) => this.type(key) di dalam class. open menambahkan this.onKey untuk "key", close melepas this.onKey',
        ],
      },
      {
        title: "Jangan tanya dua kali",
        prompt:
          "`find` memberi promise berisi hasilnya. Tulis `ask`, yang memberi hal yang sama tapi berbagi satu pertanyaan untuk tiap teks, juga saat jawaban pertama masih di jalan. Kegagalan tidak ikut disimpan. Tulis juga `priceChanged`, supaya setelah itu tidak ada yang melihat harga lama",
        cases: [
          "orang mencari dua hal",
          "tokonya mati saat pertama kali ada yang mencari milk",
        ],
        hints: [
          "Pertanyaan kedua datang sebelum jawaban pertama. Jadi apa yang sudah bisa ditulis di catatan?",
          "Simpan promise-nya sendiri, bukan isinya. Catatan mana yang harus hilang kalau dia gagal, dan mana yang hilang kalau harganya berubah?",
          "Di ask, simpan find(text) di notes kalau belum ada, dan beri .catch yang menghapus catatannya. Return isi catatannya. priceChanged menghapus semua catatan",
        ],
      },
      {
        title: "Pasang di kotaknya",
        prompt:
          "`debounce` ini yang kamu tulis sendiri. Tulis `onType`, yang menerima teksnya di tiap ketikan. Dia langsung menghentikan pencarian yang masih berjalan. Setelah jeda 300 ms, dia mencetak hasil `find(text, signal)`. Diam saja soal pencarian yang kamu hentikan, dan cetak `Sorry` untuk error lain",
        cases: ["tokonya terlalu sibuk untuk milk, lalu datang cake"],
        hints: [
          "Apa yang harus terjadi di tiap ketikan, dan apa yang baru terjadi setelah jeda? Itu dua function",
          "Kalau pencarian lama baru dihentikan setelah jeda, jawabannya masih bisa sampai dalam 300 ms itu. Jadi tekan stop di luar debounce, dan buat tombol barunya di dalam",
          'Isi search dengan debounce(async (text) => ..., 300), yang membuat tombol baru dan di dalam try mencetak await find(text, button.signal). Di dalam catch, cetak Sorry kalau error.name !== "AbortError". onType menekan abort di tombolnya lalu memanggil search(text)',
        ],
      },
      {
        title: "Untuk yang datang berikutnya",
        question:
          "Tulis catatan singkat untuk developer berikutnya. Kotak yang lama macet selagi orang mengetik, makin lambat sepanjang hari, dan kadang menampilkan hasil untuk kata sebelumnya. Apa penyebab masing-masing, dan apa yang memperbaikinya?",
        sample:
          "Dia macet karena satu loop menelusuri 200.000 nama sementara yang lain tidak bisa jalan, dan itu terjadi di tiap huruf. Sekarang dia menunggu jeda, lalu bekerja per potong dengan timer di antaranya. Dia makin lambat sepanjang hari karena tiap kotak yang dibuka menambah listener yang tidak dilepas saat ditutup, jadi kotak lama terus jalan. Sekarang close melepasnya. Dan dia menampilkan hasil lama karena jawaban untuk te bisa sampai setelah jawaban untuk tea. Sekarang tiap ketikan menghentikan pencarian sebelumnya.",
      },
    ],
  },
}
