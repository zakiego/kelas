import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/typescript-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

const NO_ANY =
  "any mematikan pengecekannya, padahal di sini kamu membutuhkannya. Ini bisa ditulis tanpa any"

export const intermediate: Pick<
  LessonTexts["paths"]["typescript"]["lessons"],
  Slug
> = {
  "function-types": {
    title: "Function type",
    summary: "Menjelaskan function yang kamu berikan ke function lain",
    blocks: [
      {
        title: "Function type menentukan yang masuk dan yang keluar",
        body: "Function bisa diberikan ke function lain, dan di TypeScript function itu juga butuh type. Di function type, parameternya ada di kiri `=>`, dan type hasilnya di kanan. Jadi `(price: number) => number` adalah function yang menerima angka dan mengembalikan angka.\n\nDi kode ini, `Change` adalah nama untuk type itu. `show` menerima function apa pun dengan type ini, lalu memanggilnya dengan harganya. `half` salah satunya, jadi 20 berubah jadi 10. Di `half`, `price` tidak perlu diberi type, karena `Change` sudah menyebutkan bahwa itu angka.\n\nFunction yang mengabaikan salah satu parameternya juga diterima. Kalau hasilnya tidak dipakai siapa pun, tulis `void` sebagai type di kanan.",
        code: "type Change = (price: number) => number\n\n// price itu number, kata Change\nconst half: Change = (price) =>\n  price / 2\n\nfunction show(\n  price: number,\n  change: Change\n) {\n  return `Now ${change(price)}`\n}\nconsole.log(show(20, half)) // Now 10",
      },
      {
        title: "Memberikan function ke sebuah tombol",
        question:
          "`save` harusnya jalan saat tombolnya ditekan. Apa kata TypeScript soal baris terakhir?",
        code: 'function onPress(run: () => void) {\n  // Memanggil run tiap kali ditekan\n}\n\nconst save = () => "saved"\nonPress(save())',
        options: [
          "Tidak ada masalah, karena `void` menerima apa saja",
          "Error: teks bukan function",
          "Error: `save` tidak boleh mengembalikan apa pun",
        ],
        why: "Karena ada kurungnya, `save()` langsung jalan, dan `onPress` menerima teks yang dikembalikannya. Teks bukan function. Di JavaScript, ini baru ketahuan saat tombolnya pertama kali ditekan. `onPress(save)` memberikan function-nya sendiri, dan itu benar. Hasilnya memang teks, tapi `void` cuma berarti hasilnya tidak dipakai siapa pun",
      },
      {
        title: "Tulis type untuk parameter berupa function",
        prompt:
          "`notify` menerima `message`, yaitu teks, dan `send`, function yang mengirimkannya. Tulis baris pertama `notify`, sampai tanda `{`. Function `send` menerima teks, dan hasilnya tidak dipakai oleh `notify`",
        probes: [
          "send juga harus menerima function yang mengembalikan sesuatu, karena notify tidak memakai hasilnya",
          "send masih menerima yang bukan function",
          "send masih menerima function yang butuh angka, padahal notify memanggilnya dengan teks",
          "message masih menerima angka",
        ],
        cases: ["tokonya mengirim notifikasi push"],
        hints: [
          "Ada dua parameter. Yang satu teks, yang satu lagi function yang menerima teks",
          "Function type mirip arrow function, tapi isinya type, bukan nilai. Contohnya Change di langkah bacaan",
          "Type untuk send dimulai dengan parameternya sendiri di dalam kurung. Setelah itu panah, lalu kata untuk hasil yang tidak dipakai",
        ],
      },
      {
        title: "Tulis type untuk sebuah aturan filter",
        prompt:
          "`pick` mengembalikan pesanan yang disetujui sebuah aturan. Type `Rule` belum ada, jadi tulis type itu. Aturan adalah function yang menerima satu pesanan dan menjawab ya atau tidak dengan `true` atau `false`. Type untuk kedua nilai itu `boolean`",
        probes: [
          "Aturan harus bisa memakai semua field di pesanan",
          "Rule masih menerima function yang butuh teks, padahal pick memberinya pesanan",
          "Rule masih menerima function yang mengembalikan nama. Hasilnya harus true atau false",
          "Rule masih menerima function yang mengembalikan angka. Hasilnya harus true atau false",
        ],
        hints: [
          "Lihat isBig. Apa yang diterimanya, dan apa yang dikembalikannya?",
          "filter memanggil aturannya dengan satu item, dan butuh true atau false sebagai hasilnya. Sekarang tulis itu sebagai function type",
          "Setelah type Rule = tulis parameter order dengan type-nya, di dalam kurung. Lalu panah, lalu boolean",
        ],
      },
      {
        title: "Function mana yang sesuai dengan type-nya",
        question:
          "`Show` dipanggil dengan sebuah nama dan sebuah angka, dan harus mengembalikan teks. Function mana yang bisa jadi `Show`?",
        groups: ["Cocok", "Error"],
        items: [
          {
            text: "`(name, at) => name`",
            why: "Kedua nilainya diterima, dan yang dikembalikan nama, yaitu teks",
          },
          {
            text: "`(name, at) => at`",
            why: "`at` itu angka, jadi yang keluar angka. Type-nya minta teks",
          },
          {
            text: "`(name) => name`",
            why: "Nilai kedua boleh diabaikan. `map` juga memberi index ke function-mu, dan biasanya kamu tidak menulisnya",
          },
          {
            text: "`(name, at, list) => name`",
            why: "Function ini butuh nilai ketiga, padahal `Show` cuma dipanggil dengan dua nilai",
          },
          {
            text: '`() => "Ana"`',
            why: "Kedua nilai boleh diabaikan, dan yang dikembalikan teks",
          },
          {
            text: "`(name) => name.length`",
            why: "Nilai kedua boleh diabaikan. Tapi `name.length` itu angka, padahal type-nya minta teks",
          },
        ],
        hint: "Apakah function-nya cukup diberi sebuah nama dan sebuah angka? Dan apakah hasilnya teks?",
      },
    ],
  },
  "read-errors": {
    title: "Membaca error type yang panjang",
    summary:
      "Mencari apa yang salah dan di mana, kalau error-nya beberapa baris",
    blocks: [
      {
        title: "Mulai dari baris terakhir sebuah error",
        body: 'Error soal type bisa terdiri dari beberapa baris. Kata yang perlu dicari `is not assignable to`, artinya "tidak cocok untuk". Type yang kamu berikan ada di depannya, dan type yang diminta ada di belakangnya.\n\nTiap baris berikutnya melihat makin dalam ke isi nilainya. Di sini, baris pertama bilang bahwa `Form` tidak cocok di tempat yang butuh `User`. Baris kedua menyebut di mana bedanya: di field `zip`, di dalam `address`. Baris terakhir menyebut apa yang salah: `zip` berupa number, padahal harusnya string.\n\nJadi mulai dari baris terakhir untuk tahu apa yang salah. Lalu naik baris demi baris, sampai kamu tahu di mana tempatnya.',
      },
      {
        title: "Baca error soal sebuah alamat",
        question:
          "Kamu memanggil `save(form)` dan mendapat error ini. Apa yang pertama kamu lakukan?",
        options: [
          "Tambahkan `zip` ke alamat di `form`",
          "Tambahkan `address` ke `form`",
          "Tulis type `Order` di `form`",
        ],
        why: "Baris terakhir bilang bahwa `zip` tidak ada di object yang sudah punya `city`. Jadi alamatnya ada, cuma `zip`-nya yang belum. Menulis `Order` di `form` tidak menambahkan `zip`. Error yang sama akan muncul, cuma pindah ke baris tempat `form` dibuat",
      },
      {
        title: "Tentukan langkah untuk tiap error",
        question: "Apa yang pertama kamu lakukan untuk tiap error?",
        groups: ["Lengkapi", "Ganti", "Cek dulu"],
        items: [
          {
            text: "`Property 'zip' is missing in type 'Form' but required in type 'Address'.`",
            why: "`Form` tidak punya `zip` sama sekali, padahal `Address` harus punya",
          },
          {
            text: "`Argument of type 'string | undefined' is not assignable to parameter of type 'string'.`",
            why: "Di sebelah kiri tertulis teks atau `undefined`. Jadi nilainya tidak selalu ada",
          },
          {
            text: "`Type 'number' is not assignable to type 'string'.`",
            why: "Nilainya ada, tapi berupa angka di tempat yang butuh teks",
          },
          {
            text: "`Expected 2 arguments, but got 1.`",
            why: "Function-nya butuh dua nilai, dan pemanggilannya cuma memberi satu",
          },
          {
            text: "`'order.note' is possibly 'undefined'.`",
            why: "Ada pesanan yang punya catatan, ada yang tidak. `if` atau `??` bisa menangani keduanya",
          },
          {
            text: '`Type \'"slow"\' is not assignable to type \'"normal" | "fast"\'.`',
            why: "Kecepatannya ada, tapi `slow` bukan salah satu kata di union-nya",
          },
        ],
        hint: "Apakah ada nilai yang belum ada, nilainya salah, atau nilainya cuma kadang-kadang ada?",
      },
      {
        title: "Pilih sisi mana yang diperbaiki",
        question:
          "TypeScript menandai `title` di object `dune` dan bertanya: \"Did you mean to write 'titel'?\" Apa yang kamu perbaiki?",
        options: [
          "Object-nya, karena error-nya ada di situ",
          "Tidak ada, karena itu cuma pertanyaan",
          "Type-nya, karena salah ketiknya ada di situ",
        ],
        why: "Error-nya muncul di object, karena di situlah TypeScript membandingkan keduanya. TypeScript cuma tahu bahwa `title` dan `titel` berbeda, bukan mana yang benar. Kamu tahu bahwa `titel` itu salah ketik, jadi yang diperbaiki type-nya. Kalau sarannya diikuti, semua buku memakai nama yang salah",
      },
      {
        title: "Perbaiki form satu error demi satu error",
        prompt:
          'Buat `shipment`, sebuah `Shipment` dari data di `form`. Tidak semua nilai di `form` punya type yang benar. Coba dulu dengan `form` apa adanya, dan lihat dari tiap error apa yang harus diubah. `String(5)` mengubah angka jadi teks, dan `Number("5")` mengubah teks jadi angka',
        probes: [
          "shipment harus berupa Shipment",
          "Type di shipment terlalu longgar",
        ],
        cases: ["seseorang di Solo memesan 12 jus"],
        hints: [
          "const shipment: Shipment = form menghasilkan error. Baris terakhirnya menyebut apa yang salah, dan baris di atasnya menyebut di mana",
          "Masalah pertama ada di to. Buat object baru, ubah nilai itu jadi teks, lalu jalankan lagi. Setelah itu kamu melihat error berikutnya",
          "to berisi city, dan zip yang dibuat dengan String. Untuk items, pakai map di form.items dan return object berisi name dan Number(item.count)",
        ],
      },
    ],
  },
  generics: {
    title: "Generic",
    summary:
      "Menulis satu function untuk banyak type, tanpa kehilangan type yang masuk",
    blocks: [
      {
        title: "Generic menjaga type dari yang masuk",
        body: '`last` mengembalikan item terakhir sebuah array, apa pun isinya. Bisa saja kamu memakai type `any` untuk itu. Tapi `any` mematikan pengecekan, jadi TypeScript tidak tahu apa yang keluar.\n\nDengan `<T>`, `last` jadi generic. `T` adalah type yang masih kosong, dan tiap pemanggilan mengisinya. Di `last(["Ana", "Bo"])` itemnya string, jadi `T` adalah `string` dan yang keluar juga string. TypeScript mencari tahu itu sendiri. Sebuah type juga bisa punya bagian kosong: `Jar<string>` adalah `Jar` yang isinya teks.\n\nDi gambar ini, mesinnya adalah function, stoplesnya sebuah nilai, dan labelnya type nilai itu. Dengan `any` labelnya hilang. Dengan `<T>` labelnya tetap ada.',
        code: 'function last<T>(list: T[]): T {\n  return list[list.length - 1]\n}\nconst name = last(["Ana", "Bo"]) // string\nconst score = last([90, 75]) // number\n\n// Type juga bisa punya bagian kosong\ntype Jar<T> = { content: T }\nconst jam: Jar<string> = {\n  content: "jam",\n}',
      },
      {
        title: "Akibat any pada item terakhir",
        question: "Versi `last` ini memakai `any`. Apa yang terjadi?",
        options: [
          "TypeScript memberi error, karena teks tidak punya toFixed",
          "Mencetak Budi",
          "Kodenya jalan, lalu crash di baris terakhir",
        ],
        why: "`any` menyuruh TypeScript tidak mengecek. `last` mengembalikan `any`, jadi `name` juga `any`, dan apa pun boleh ditulis di belakangnya. Waktu kodenya jalan, `name` berisi teks Budi, dan teks tidak punya `toFixed`. Dengan `T`, `name` itu string, dan TypeScript sudah melaporkan baris terakhir sebelum kodenya jalan",
      },
      {
        title: "Jaga type dari itemnya",
        prompt:
          "`skipFirst` mengembalikan array tanpa item pertamanya, dengan `list.slice(1)`. Tulis baris pertamanya, sampai tanda `{`. Function ini harus bisa dipakai untuk array dengan item jenis apa pun, dan type yang keluar sama dengan type yang masuk",
        probes: [
          "Array berisi teks harus menghasilkan array berisi teks, dan array berisi angka harus menghasilkan angka",
          "skipFirst cuma menerima array tertentu. Harusnya bisa untuk item dengan type apa pun",
          "Type-nya hilang: array berisi teks bisa keluar sebagai array berisi angka",
          "skipFirst masih menerima yang bukan array",
        ],
        cases: ["array-nya berisi nama lain"],
        hints: [
          "Kamu belum tahu type itemnya. Itu baru ketahuan waktu ada yang memanggil function-nya",
          "Lihat di mana last menulis <T> di langkah bacaan. Setelah itu, T bisa dipakai seperti type lain",
          "Tulis <T> tepat setelah skipFirst. Parameternya array berisi T, dan yang dikembalikan juga",
        ],
      },
      {
        title: "Kembalikan item pertama, kalau ada",
        prompt:
          "Sebuah halaman menyapa orang pertama di antrean. Minggu lalu antreannya kosong, dan halamannya crash. Tulis seluruh function `first`, untuk array dengan item jenis apa pun. Yang dikembalikan item pertamanya. Return type-nya harus menunjukkan bahwa item itu bisa tidak ada",
        probes: [
          "first harus mengembalikan type item yang ada di array-nya, atau tidak ada isinya",
          "first cuma menerima array tertentu. Harusnya bisa untuk item dengan type apa pun",
          "Type-nya hilang: angka bisa keluar dari array berisi teks",
          "TypeScript tidak memperingatkan orang yang lupa soal array kosong. Tulis itu di return type-nya",
        ],
        cases: [
          "yang pertama Citra",
          "first dipanggil dua kali untuk array yang sama",
        ],
        hints: [
          "Apa isi list[0] kalau array-nya kosong? TypeScript tidak memperingatkan soal itu, kecuali ada pengaturan tambahan yang dinyalakan. TypeScript mengira itemnya selalu ada",
          "Jadi return type-nya butuh dua pilihan. Tandanya sudah kamu kenal dari union type",
          "Function-nya mengembalikan T atau undefined. Di dalamnya cukup return list[0]",
        ],
      },
      {
        title: "Dua parameter dengan T yang sama",
        question: "Apa kata TypeScript soal baris terakhir?",
        options: [
          "Error: 5 bukan teks",
          "Tidak ada masalah, karena T bisa apa saja",
          "Tidak ada masalah, karena T jadi string | number",
        ],
        why: '`T` bisa type apa pun, tapi tiap pemanggilan mengisinya dengan satu type. Di sini nilai pertamanya "Ana", jadi `T` adalah `string`, dan `b` juga harus string. Kalau kedua nilainya boleh beda type, kamu butuh dua bagian kosong, seperti `<A, B>`',
      },
      {
        title: "Tulis type untuk satu halaman dari daftar apa pun",
        prompt:
          "Sebuah server mengirim daftar panjang satu halaman demi satu halaman. `items` adalah array berisi item di halaman ini, dan `total` jumlah semua item di seluruh halaman. Tulis type `Page`, supaya bisa dipakai untuk nama, harga, dan item jenis lain",
        probes: [
          "Page<string> masih menerima angka di items",
          "Page juga harus bisa dipakai untuk item jenis lain, misalnya true dan false",
          "Halaman tanpa total masih diterima",
          "total masih menerima teks",
          "items harus berupa array, tapi satu nilai saja masih diterima",
        ],
        hints: [
          "Bandingkan names dan prices. Apa yang sama di kedua type itu, dan apa yang beda?",
          "Yang beda itulah bagian kosongnya. Di sebuah type, tempatnya sama seperti di function, tepat setelah namanya",
          "Tulis type Page<T> = dengan dua field. items berisi array dari T, dan total berupa angka",
        ],
      },
      {
        title: "Memakai hasil sebuah function async",
        question:
          "Function `async` mengembalikan promise. `Promise` adalah type generic, dan di antara `<` dan `>` ada type dari nilai yang datang nanti. Apa kata TypeScript soal baris terakhir?",
        options: [
          "Tidak ada masalah, karena name itu teks",
          "Error: Promise<string> tidak punya toUpperCase",
          "Error: load mengembalikan teks, bukan promise",
        ],
        why: "Tidak ada `await`, jadi `name` masih berupa promise. `Promise<string>` adalah promise yang nanti memberi teks, dan promise tidak punya `toUpperCase`. Dengan `await load()` kamu mendapat teksnya sendiri. Di JavaScript, kesalahan ini baru ketahuan waktu kodenya jalan",
      },
    ],
  },
  constraints: {
    title: "Membatasi generic dengan extends",
    summary:
      "Menentukan apa yang harus dimiliki sebuah type supaya diterima function-mu",
    blocks: [
      {
        title: "extends menentukan apa yang harus dimiliki T",
        body: 'Di dalam function generic, `T` masih bisa berupa type apa pun. Jadi TypeScript tidak membolehkan `a.length`, karena tidak semua type punya `length`. Dengan `extends`, kamu membatasi type mana yang diterima. Batasan ini disebut constraint.\n\n`T extends { length: number }` menerima semua type yang punya `length` berisi angka. Teks punya itu, dan array juga. Sekarang di dalam `longest` kamu bisa membandingkan kedua length-nya.\n\n`T` tetap type yang lengkap, bukan cuma bagian `length`-nya. Jadi `longest("Ana", "Bo")` mengembalikan string, dan `toUpperCase` bisa dipakai pada hasilnya. Pemanggilan kedua mengembalikan array, jadi di situ `push` bisa dipakai.',
        code: 'function longest<\n  T extends { length: number },\n>(a: T, b: T): T {\n  if (a.length > b.length) return a\n  return b\n}\n\nlongest("Ana", "Bo").toUpperCase() // teks\nlongest([1, 2], [3]).push(4) // daftar',
      },
      {
        title: "Memanggil longest dengan dua angka",
        question:
          "`longest` adalah function dari langkah bacaan. Apa yang terjadi dengan `longest(10, 100)`?",
        options: [
          "Mengembalikan 100, yang lebih panjang",
          "Error: angka tidak punya length",
          "Mengembalikan 100, karena lebih besar",
        ],
        why: "`T` harus punya `length`, dan angka tidak punya itu. TypeScript memeriksa constraint-nya di tempat function-nya dipanggil. Jadi error-nya muncul di `longest(10, 100)`, tempat kesalahannya dibuat, bukan di dalam `longest`",
      },
      {
        title: "Cari item termurah dari array apa pun",
        prompt:
          "`cheapest` mengembalikan item termurah dari sebuah array, dengan semua field-nya. Function ini harus bisa dipakai untuk minuman, rumah, dan apa pun yang punya `price`. Tulis baris pertamanya, sampai tanda `{`",
        probes: [
          "Apa pun yang punya price harus diterima, dan kembali dengan semua field-nya",
          "Yang tidak punya price masih diterima",
          "price berupa teks masih diterima",
          "Type-nya hilang: dari hasilnya bisa dibaca field yang tidak pernah ada",
        ],
        cases: ["yang pertama paling murah"],
        hints: [
          "Field mana yang dibaca function ini dari tiap item? Setiap type yang diterima butuh field itu",
          "Kalau type-nya cuma { price: number }[], hasilnya kehilangan name. Jadi kamu butuh T, dengan constraint",
          "Setelah cheapest ada <T extends { price: number }>. Parameternya array berisi T, dan yang dikembalikan satu T",
        ],
      },
      {
        title: "Mengembalikan object yang cuma punya harga",
        question:
          "TypeScript tidak menerima `{ price: 0 }` di sini: \"Type '{ price: number; }' is not assignable to type 'T'\". Kenapa?",
        options: [
          "T bisa punya field lain, dan object ini tidak punya itu",
          "0 tidak dihitung sebagai harga",
          "Array kosong bukan T[]",
        ],
        why: "Constraint menyebut apa yang minimal dimiliki `T`, dan isinya boleh lebih dari itu. Kalau function ini dipanggil dengan menu, `T` juga punya `name`, jadi yang memanggil berharap ada nama di hasilnya. `{ price: 0 }` tidak punya nama. Untuk array kosong, kamu bisa mengembalikan `undefined`, dan menulis itu di return type-nya",
      },
      {
        title: "Buang yang sudah dihapus",
        prompt:
          "Post, user, dan komentar semuanya punya field `deleted`, yang isinya `true` atau `false`. Tulis satu function `visible` yang bisa dipakai untuk semuanya. Function ini menerima array dan mengembalikan array baru, isinya cuma item yang tidak dihapus. Item itu tetap punya semua field-nya",
        probes: [
          "Yang tidak punya field deleted masih diterima",
          "deleted masih menerima teks",
          "Type-nya hilang: dari hasilnya bisa dibaca field yang tidak pernah ada",
        ],
        cases: [
          "semuanya dihapus, atau tidak ada yang dihapus",
          "array yang lama masih dipakai lagi setelahnya",
        ],
        needs: NO_ANY,
        hints: [
          "Field mana yang dibaca function-mu? Setiap type yang diterima butuh field itu",
          "Sebuah array masuk, dan array yang lebih pendek dengan type yang sama keluar. Kamu sudah kenal method yang menyimpan sebagian item saja",
          "T extends sebuah object dengan deleted: boolean. Di dalamnya, pakai filter pada array-nya dan simpan item kalau !item.deleted hasilnya true",
        ],
      },
    ],
  },
  "types-from-types": {
    title: "Membuat type dari type lain",
    summary:
      "Memakai lagi field dari sebuah type dengan Pick, Omit, dan Partial",
    blocks: [
      {
        title: "Pick, Omit, dan Partial mengubah type yang sudah ada",
        body: 'Kalau field yang sama ditulis di dua type, cepat atau lambat ada yang mengubah satu dan lupa yang lain. Jadi di TypeScript kamu bisa membuat type baru dari type yang sudah ada.\n\n`Pick<Book, "title">` cuma menyimpan field yang kamu sebut. `Omit<Book, "id" | "title">` membuang field itu dan menyimpan sisanya, jadi `Size` cuma punya `pages`. `Partial<Book>` menyimpan semua field dan membuatnya opsional. Ini berguna untuk perubahan, karena di situ kamu cuma menulis yang beda.\n\nKalau `Book` mendapat field baru, `Size` dan `Changes` ikut mendapatnya. `Cover` tidak, karena isinya cuma yang kamu sebut. Hati-hati menulis nama di `Omit`: field yang tidak ada tidak menghasilkan error, jadi salah ketik membuat tidak ada yang dibuang.',
        code: 'type Book = {\n  id: number\n  title: string\n  pages: number\n}\n\ntype Cover = Pick<Book, "title">\ntype Size = Omit<Book, "id" | "title">\ntype Changes = Partial<Book>\n\nconst fix: Changes = { pages: 9 } // aman',
      },
      {
        title: "Dua type dengan field yang sama",
        question:
          "Minggu lalu `User` mendapat field `phone`. Sejak itu, nomor telepon siapa pun tidak tersimpan. Apa kata TypeScript soal kode ini?",
        code: "type User = {\n  name: string\n  email: string\n  phone: string\n}\n\ntype UserForm = {\n  name: string\n  email: string\n}\n\nfunction save(form: UserForm) {\n  // Mengirim form ke server\n}",
        options: [
          "Error: UserForm tidak punya phone",
          "Tidak ada, TypeScript tidak tahu bahwa kedua type itu berhubungan",
          "Error: save tidak memakai phone",
        ],
        why: "Buat TypeScript, `UserForm` adalah type sendiri yang kebetulan mirip `User`. Tidak ada yang menghubungkan keduanya, jadi tidak ada yang salah. Kalau `UserForm` dibuat dari `User`, field yang ditambahkan ke `User` langsung ada di keduanya",
      },
      {
        title: "Tulis type untuk formulir pendaftaran",
        prompt:
          "Orang yang mendaftar belum punya `id` dan tanggal `joined`, karena keduanya dibuat server. Tulis type `SignUp`, dengan semua field `User` yang lain. Kalau ada yang menambah field ke `User`, field itu juga harus ada di `SignUp`, tanpa mengubah barismu",
        probes: [
          "Orang tanpa email masih diterima",
          "SignUp masih menerima id",
          "SignUp masih menerima tanggal joined",
        ],
        again: [
          "Waktu User mendapat phone, SignUp tidak ikut mendapatnya. Sebutkan field yang dibuang, bukan field yang disimpan",
          "Waktu User mendapat age, yaitu angka, SignUp tidak menerimanya seperti itu. Buat SignUp dari User",
        ],
        hints: [
          "SignUp hampir sama dengan User. Cuma dua field yang harus dibuang",
          "Salah satu dari tiga type di langkah bacaan membuang field. Kamu bisa menyebut lebih dari satu field, dengan union",
          'Tulis Omit dengan dua hal di antara < dan >: pertama User, lalu nama-namanya "id" | "joined"',
        ],
      },
      {
        title: "Perbarui user dengan yang berubah saja",
        prompt:
          "Halaman pengaturan cuma mengirim field yang berubah. Tulis `update`. Function ini menerima `user` dan `changes`, lalu mengembalikan user baru dengan perubahan itu. Type `changes` tidak membolehkan `id`. Tapi TypeScript cuma menolak field tambahan kalau object-nya ditulis langsung di pemanggilannya. Dari sebuah variabel, field itu masih bisa masuk, jadi pastikan user yang baru selalu memakai `id` yang lama",
        probes: [
          "Object tanpa perubahan apa pun juga harus diterima",
          "changes masih menerima id",
          "changes masih menerima angka untuk city",
          "update harus mengembalikan User yang lengkap",
        ],
        again: [
          "Waktu User mendapat phone, update tidak menerima phone baru. Buat type perubahannya dari User",
        ],
        cases: [
          "nama dan kotanya sama-sama berubah",
          "halamannya tetap mengirim id",
        ],
        needs: NO_ANY,
        hints: [
          "Lihat apa yang bisa ada di changes: beberapa field dari User, atau tidak ada sama sekali, tapi tidak pernah id",
          "Untuk type-nya kamu butuh dua alat dari langkah bacaan, yang satu di dalam yang lain. Untuk isinya, ingat cara menyalin object sambil mengubah satu field",
          'changes adalah Partial dari Omit<User, "id">. Return object baru dengan ...user dulu, lalu ...changes, dan id yang lama paling akhir',
        ],
      },
      {
        title: "Memperbarui kota dengan undefined",
        question: "Apa yang dicetak kode ini?",
        options: [
          "Bogor, karena kotanya tidak diisi",
          "Tidak ada, TypeScript memberi error",
          "undefined, dan TypeScript tidak memberi error",
        ],
        why: "`{ city: undefined }` tetap punya field `city`, dan nilainya `undefined`. Tiga titik itu ikut menyalinnya, jadi Bogor tergantikan. `Partial` menambahkan `?`, dan itu membolehkan field yang tidak ada dan juga nilai `undefined`. TypeScript bahkan mengira `next.city` itu teks. Jadi jangan tulis field yang tidak berubah. Dengan pengaturan `exactOptionalPropertyTypes`, TypeScript bisa melihat bedanya",
      },
      {
        title: "Pilih type yang tepat untuk tiap keperluan",
        question:
          "Masing-masing butuh type sendiri, dibuat dari `User`. Mana yang kamu pakai?",
        groups: ["Pick", "Omit", "Partial"],
        items: [
          {
            text: "Halaman pencarian, tempat orang mengisi beberapa field atau tidak sama sekali",
            why: "Semua field bisa dipakai, dan tidak ada yang wajib diisi",
          },
          {
            text: "Daftar komentar yang menampilkan nama dan foto tiap penulisnya",
            why: "Yang dibutuhkan dua dari lima field, jadi cukup sebut dua field itu",
          },
          {
            text: "Salinan cadangan berisi semuanya kecuali password",
            why: "Hampir semua field tetap ada, jadi sebut yang dibuang saja. Hapus juga dari object-nya, karena type tidak melakukan itu",
          },
          {
            text: "Data user yang bisa dilihat siapa saja. Field rahasia yang ditambahkan tahun depan tidak boleh ikut tampil",
            why: "Kalau kamu menyebut yang boleh dilihat, field baru tidak ikut. Salin itu saja ke object-nya, karena type tidak menghapus apa pun",
          },
          {
            text: "User baru yang belum diberi id oleh server",
            why: "Isinya user yang lengkap, cuma satu field yang belum ada",
          },
        ],
        hint: "Apakah kamu menyebut field yang tetap ada, menyebut yang dibuang, atau membolehkan semua field kosong?",
      },
    ],
  },
  lookups: {
    title: "Tabel dengan Record",
    summary:
      "Memberi nilai untuk tiap nama, dan mendapat error kalau ada yang belum diisi",
    blocks: [
      {
        title: "Record punya satu nilai untuk tiap nama",
        body: "Kadang sebuah object adalah tabel, dengan satu nilai untuk tiap nama. Misalnya satu harga untuk tiap ukuran. Type untuk itu `Record<Size, number>`: pertama type nama-namanya, lalu type nilainya.\n\nDi kode ini `Size` punya dua pilihan, jadi `prices` butuh angka untuk `small` dan untuk `large`. Kalau ada yang lupa diisi, itu error. Meminta nama yang tidak ada di `Size` juga error. `prices[size]` membaca field yang namanya ada di variabel `size`. Di sini isinya `large`, jadi yang dicetak 30.\n\nKamu juga bisa menulis `Record<string, number>`. Artinya teks apa pun boleh jadi nama, jadi TypeScript tidak bisa memberi tahu kalau ada nama yang kurang atau salah.",
      },
      {
        title: "Meminta ukuran yang tidak dijual",
        question:
          "Toko ini tidak punya ukuran `medium`. Apa yang dicetak kode ini?",
        options: [
          "Tidak ada, TypeScript memberi error",
          "5, karena medium dihitung 0",
          "NaN, karena medium itu undefined",
        ],
        why: 'Type-nya `Record<string, number>`, jadi TypeScript percaya bahwa tiap nama punya angka, termasuk `medium`. Waktu kodenya jalan, `prices.medium` isinya `undefined`. `undefined + 5` menghasilkan `NaN`, artinya "bukan angka". Dengan pengaturan `noUncheckedIndexedAccess`, TypeScript memberi peringatan di sini. Tapi kalau kamu tahu nama-namanya, lebih baik tulis daftarnya',
      },
      {
        title: "Tulis teks untuk tiap status",
        prompt:
          "Sebuah halaman menampilkan `Received` untuk status `new`, `Paid` untuk `paid`, dan `On its way` untuk `sent`. Buat `texts`, object berisi teks untuk tiap status. Kalau ada yang menambah status dan lupa teksnya, TypeScript harus memberi error",
        probes: [
          "TypeScript menerima texts.lost, padahal status itu tidak ada",
          "TypeScript tidak tahu bahwa texts.paid itu teks",
          "texts.paid bisa dipakai sebagai angka, jadi type-nya terlalu longgar",
        ],
        again: [
          "Ada yang menambah status lost, dan TypeScript tidak bilang bahwa teksnya belum ada. Hubungkan type texts dengan Status",
        ],
        cases: ["urutan statusnya lain"],
        hints: [
          "texts adalah tabel dengan satu nilai untuk tiap status",
          "Type setelah titik dua butuh dua hal: type nama-namanya, dan type nilainya",
          "texts itu Record<Status, string>. Object-nya punya field new, paid, dan sent",
        ],
      },
      {
        title: "Hitung pesanan tiap kota",
        prompt:
          "Pelanggan bisa tinggal di mana saja, jadi nama kotanya tidak bisa diketahui dari awal. `counts` adalah tabel yang mulai kosong. Tulis isi `perCity`, supaya `counts` berisi jumlah pesanan tiap kota. Untuk pesanan pertama dari sebuah kota belum ada angkanya, dan TypeScript tidak memperingatkanmu soal itu",
        cases: ["tiga pesanan ke Malang dan tidak ada yang ke Solo"],
        hints: [
          "Telusuri pesanannya. Nama kotanya juga jadi nama field di counts",
          "Apa isi counts[city] waktu sebuah kota muncul pertama kali? Ada operator yang memakai nilai lain kalau begitu",
          "Untuk tiap pesanan, ambil counts[order.city] ?? 0, tambah 1, lalu simpan hasilnya kembali di counts[order.city]",
        ],
      },
      {
        title: "Pilih type untuk nama-namanya",
        question:
          "Apa yang ditulis pertama di `Record`: union berisi semua namanya, atau `string`?",
        groups: ["Union", "string saja"],
        items: [
          {
            text: "Jam buka untuk tiap hari dalam seminggu",
            why: "Harinya ada tujuh, dan kamu mau tahu kalau ada hari yang belum punya jam buka",
          },
          {
            text: "Skor tiap pemain, dengan nama yang mereka pilih waktu ikut main",
            why: "Orang bisa ikut dengan nama apa pun, jadi daftarnya tidak bisa ditulis dari awal",
          },
          {
            text: "Warna untuk tiap status pesanan. Tahun depan mungkin tambah satu",
            why: "Daftarnya bisa bertambah, tapi cuma lewat kodemu. Kalau ada warna yang belum diisi, itu harus jadi error",
          },
          {
            text: "Berapa kali tiap kata muncul di sebuah teks",
            why: "Kata apa saja yang ada baru ketahuan setelah teksnya dibaca",
          },
          {
            text: "Kata Simpan dalam tiap bahasa yang ada di aplikasi",
            why: "Kamu yang menentukan bahasanya apa saja, dan tidak boleh ada yang terlupa",
          },
        ],
        hint: "Apakah nama-namanya tertulis di kodemu, atau baru datang waktu kodenya jalan?",
      },
    ],
  },
  keyof: {
    title: "Nama field dengan keyof",
    summary: "Cuma menerima nama field yang memang ada",
    blocks: [
      {
        title: "keyof memberi nama-nama field",
        body: '`Record` membuat type dari nama-nama. `keyof` melakukan kebalikannya: mengambil nama-nama dari sebuah type, sebagai union. `keyof Order` adalah `"name" | "total"`. Kalau ada yang menambah field ke `Order`, namanya langsung ada di union itu.\n\nDi kode ini, `Field` adalah union tersebut. Jadi `"total"` diterima untuk `sortBy`, dan salah ketik `"totl"` jadi error.\n\nKamu juga bisa mengambil type dari satu field. Tulis nama field-nya di dalam kurung siku, di belakang type-nya. `Order["total"]` adalah `number`. Bentuknya mirip membaca field dari sebuah object, tapi di sini yang ditanya adalah type `Order`, dan yang kamu dapat juga sebuah type.',
        code: 'type Order = {\n  name: string\n  total: number\n}\n\n// "name" | "total"\ntype Field = keyof Order\n\ntype Total = Order["total"] // number\n\nconst sortBy: Field = "total" // aman\nconst oops: Field = "totl" // error',
      },
      {
        title: "Biarkan orang memilih field",
        prompt:
          "Di sebuah halaman, orang memilih field mana dari pesanan yang mau dilihat. Tulis baris pertama `cell`, sampai tanda `{`. Function ini menerima `order`, dan `field`, yaitu nama salah satu field-nya. Nama lain harus jadi error. Kalau `Order` mendapat field baru, namanya harus langsung diterima",
        probes: [
          "Nama field yang salah ketik masih diterima",
          "Object yang bukan Order lengkap masih diterima",
        ],
        again: [
          "Order mendapat field city, tapi meminta city malah error. Ambil nama-namanya dari Order langsung",
        ],
        cases: ["Budi punya pesanan seharga 25"],
        hints: [
          "Ada dua parameter: sebuah pesanan yang lengkap, dan nama salah satu field-nya",
          "Bisa saja kamu menulis sendiri union nama-namanya. Tapi nanti harus ada yang ingat menambahkan tiap nama baru",
          "Type untuk order adalah Order, dan type untuk field adalah keyof Order",
        ],
      },
      {
        title: "Memakai total yang dikembalikan read",
        question: "Apa kata TypeScript soal baris terakhir?",
        options: [
          "Tidak ada masalah, karena totalnya angka",
          "Error: hasilnya bisa juga berupa teks",
          "Error: order[field] tidak dibolehkan",
        ],
        why: 'Type `field` adalah `keyof Order`, jadi `read` cuma tahu bahwa itu salah satu namanya, bukan yang mana. Hasilnya bisa nilai dari field mana pun: `string | number`. Bahwa kamu meminta `"total"` tidak tercatat di type-nya. Dan teks tidak punya `toFixed`',
      },
      {
        title: "Mengingat field mana yang diminta",
        body: 'Supaya ingat field mana yang diminta, namanya diberi bagian kosong sendiri: `K extends keyof T`. `T` adalah type object-nya. `K` harus salah satu namanya, dan tiap pemanggilan mengisi yang mana.\n\nDi pemanggilan `read(order, "total")`, `T` adalah type dari `order` dan `K` adalah `"total"`. Jadi TypeScript tahu bahwa hasilnya nilai dari `total`, yaitu angka, dan `toFixed` boleh dipakai. Dengan `"name"` hasilnya teks, jadi kamu bisa membaca `length`-nya. Pemanggilan terakhir error, karena `order` tidak punya field `totl`.\n\nDi `read` tidak ada kata `Order` sama sekali. `T` bisa type dari object apa pun, jadi function ini juga bisa dipakai untuk pelanggan atau produk.',
        code: 'function read<T, K extends keyof T>(\n  thing: T,\n  field: K\n) {\n  return thing[field]\n}\n\nconst order = { name: "Ana", total: 40 }\nread(order, "total").toFixed(2) // angka\nread(order, "name").length // teks\nread(order, "totl") // error',
      },
      {
        title: "Ambil satu kolom dari sebuah tabel",
        prompt:
          "Tabel di sebuah halaman menampilkan satu field dari tiap baris. Tulis `column`. Function ini menerima array berisi baris dan nama sebuah field, lalu mengembalikan array berisi nilai field itu untuk tiap baris, dengan urutan yang sama. TypeScript harus tahu type nilai-nilai itu. Nama field yang tidak ada harus jadi error",
        probes: [
          "Nama field yang salah ketik masih diterima",
          "TypeScript tidak tahu type nilainya. Kolom total harus memberi angka, dan kolom name harus memberi teks",
          "Kolom total masih bisa keluar sebagai teks",
        ],
        cases: ["barisnya berisi kota"],
        hints: [
          "Ini mirip read di langkah bacaan, tapi sekarang untuk satu array",
          "Kamu butuh dua bagian kosong yang sama seperti di read. Parameter pertamanya sekarang array, dan field-nya dibaca dari tiap baris",
          "Setelah column ada <T, K extends keyof T>. Parameternya rows, sebuah T[], dan field, sebuah K. Pakai map untuk mengubah tiap row jadi row[field]",
        ],
      },
      {
        title: "Menelusuri nama-nama di sebuah object",
        question:
          "`Object.keys` memberi array berisi nama-nama di sebuah object, jadi kode ini harusnya mencetak 8 dan 15. Kenapa TypeScript tidak menerima `prices[name]`?",
        options: [
          "Buat TypeScript, name bisa teks apa pun, bukan cuma tea dan cake",
          "prices harus diberi type dulu setelah namanya",
          "Field tidak bisa dibaca dengan kurung siku",
        ],
        why: "Sebuah object bisa punya lebih banyak field daripada yang tertulis di type-nya. Itu sebabnya type dari `Object.keys(prices)` adalah `string[]`, dan `name` bisa teks apa pun. Type `prices` cuma mengenal tea dan cake. `Object.entries(prices)` memberimu tiap nama bersama nilainya, jadi tidak perlu dicari lagi. Kalau ada field tambahan, field itu juga ada di daftarnya",
      },
    ],
  },
  states: {
    title: "Discriminated union",
    summary:
      "Memberi tiap status bentuknya sendiri, supaya kombinasi yang salah jadi error",
    blocks: [
      {
        title: "Satu field menyebut statusnya",
        body: 'Halaman berisi daftar bisa sedang memuat, gagal, atau selesai. Dengan tiga boolean, tidak ada yang mencegah ketiganya `true` bersamaan. Union dari beberapa bentuk bisa mencegahnya. Tiap bentuk punya field yang sama, di sini `state`, dengan teksnya sendiri. Field lain cuma ada di bentuk yang memilikinya. Namanya discriminated union.\n\nDi kode ini, `reason` cuma ada di bentuk failed. Setelah pengecekan `page.state === "failed"`, TypeScript tahu itu bentuk yang mana, jadi `page.reason` bisa dibaca. `join(", ")` menggabungkan semua nama jadi satu teks, dengan koma di antaranya.\n\nDi gambar ini, sakelarnya adalah ketiga boolean itu, dan kenop putarnya adalah field `state`.',
      },
      {
        title: "Halaman dengan tiga field terpisah",
        question:
          "Halaman ini menampilkan tanda memuat, error, dan daftar bersamaan. Apa kata TypeScript soal ini?",
        options: [
          "Error: loading harus false kalau names sudah ada",
          "Tidak ada, karena semua kombinasi cocok dengan type ini",
          "Error: error dan names tidak boleh ada bersamaan",
        ],
        why: "Tiap field punya nilai dengan type yang benar. Type-nya tidak menyebut field mana yang tidak boleh ada bersamaan, jadi TypeScript tidak bisa mengeceknya. Dengan satu field `state`, dan satu bentuk untuk tiap status, aturan itu ada di type-nya, dan object ini jadi error",
      },
      {
        title: "Tulis type untuk foto yang diunggah",
        prompt:
          "Isi `state` sebuah foto `waiting`, `sending`, atau `done`. Selama sending, ada juga `percent`, yaitu angka. Kalau sudah done, ada `url`, yaitu teks. Tulis type `Upload`, supaya semua kombinasi lain jadi error",
        probes: [
          "Foto yang done, tapi tidak punya url, masih diterima",
          "Foto yang sending, tapi tidak punya percent, masih diterima",
          "Foto yang masih waiting diterima dengan url",
          "Foto yang sudah done diterima dengan percent",
          "percent masih menerima teks",
          "url masih menerima angka",
          "state masih menerima kata lain, misalnya lost",
        ],
        hints: [
          "Ada berapa status? Tulis bentuk sendiri untuk masing-masing",
          "Ketiga bentuk punya field state, isinya satu teks yang persis. Field lain cuma ada di bentuk yang memilikinya",
          'Tulis tiga bentuk dengan | di antaranya. Yang pertama { state: "waiting" }. Bentuk untuk sending juga punya percent, dan bentuk untuk done juga punya url',
        ],
      },
      {
        title: "Tulis teks untuk tiap status",
        prompt:
          "Tulis isi `show`. Untuk foto yang waiting, hasilnya `Waiting`. Untuk yang sending, hasilnya persentasenya, seperti `40%`. Untuk yang done, hasilnya alamat fotonya, seperti `See /cat.png`",
        cases: ["sebuah foto baru saja mulai dikirim"],
        needs: NO_ANY,
        hints: [
          "TypeScript belum membolehkanmu membaca upload.percent, karena tidak semua bentuk memilikinya. Kapan kamu tahu pasti bahwa itu ada?",
          "Bandingkan upload.state dengan sebuah teks di dalam if. Di dalam if itu cuma tersisa satu bentuk",
          'Kalau state-nya "sending", return percent dengan % di belakangnya. Kalau "done", return See dan url-nya. Di bawah itu yang tersisa cuma waiting',
        ],
      },
      {
        title: "Object mana yang diterima type-nya",
        question: "Object mana yang bisa jadi `Page`?",
        groups: ["Cocok", "Error"],
        items: [
          {
            text: '`{ state: "done", names: [] }`',
            why: "Array kosong tetap array. Halamannya sudah selesai, dan tidak ada nama yang ditemukan",
          },
          {
            text: '`{ state: "failed" }`',
            why: "Bentuk untuk `failed` juga butuh `reason`",
          },
          {
            text: '`{ state: "loading", reason: "Slow" }`',
            why: "`reason` milik bentuk lain. TypeScript menolak field tambahan kalau object-nya ditulis langsung di tempat type itu diminta, seperti di sini",
          },
          {
            text: '`{ state: "failed", reason: "" }`',
            why: "Teks kosong tetap teks. Type menyebut jenis nilainya, bukan apakah nilainya berguna",
          },
          {
            text: '`{ state: "ready", names: ["Ana"] }`',
            why: "`names` ada, tapi `ready` bukan salah satu dari tiga statusnya",
          },
          {
            text: '`{ state: "loading" }`',
            why: "Bentuk ini cuma punya field `state`, jadi tidak ada yang kurang",
          },
        ],
        hint: "Cari bentuk dengan state ini. Apakah object-nya punya semua field bentuk itu, dan tidak punya field lain?",
      },
      {
        title: "Tiga boolean atau satu state",
        question:
          "Seorang rekan setim menyimpan `isLoading`, `isError`, dan `isDone` di satu object, bersama `error` opsional dan `data` opsional. Katanya itu lebih gampang dari union, dan dia akan hati-hati. Kemarin seorang pelanggan melihat error di atas data lama. Apa yang kamu bilang ke dia?",
        sample:
          "Tiga boolean menghasilkan delapan kombinasi, dan cuma tiga yang masuk akal. Type-mu membolehkan kedelapannya, ditambah error yang berdampingan dengan data, jadi TypeScript tidak bisa menolong dan semuanya bergantung pada apakah semua orang selalu hati-hati. Pakai satu field yang menyebut statusnya, dan beri tiap status cuma miliknya sendiri: error kalau gagal, data kalau selesai. Dengan begitu error bersama data lama tidak lolos TypeScript, dan setelah statusnya dicek kamu bisa membaca data tanpa bertanya-tanya apakah isinya ada.",
      },
    ],
  },
  never: {
    title: "Memeriksa semua kasus dengan never",
    summary:
      "Mendapat error kalau kodemu melupakan satu pilihan dari sebuah union",
    blocks: [
      {
        title: "never artinya tidak ada pilihan yang tersisa",
        body: 'Kalau pilihan sebuah union ditangani satu per satu, sisanya makin sedikit setelah tiap `if`. Setelah yang terakhir, tidak ada yang tersisa. TypeScript punya type untuk itu: `never`. Tidak ada nilai yang cocok di situ.\n\nDi kode ini, `Light` isinya red atau green, dan keduanya sudah return. Jadi di baris `left`, tidak ada lagi pilihan untuk `light`, dan TypeScript menerimanya.\n\nBaris ini ditulis untuk nanti. Misalnya ada yang menambah `"yellow"` ke `Light` dan lupa function ini. Setelah kedua `if`, yellow masih tersisa. Itu tidak cocok dengan `never`, jadi error-nya muncul tepat di function yang harus diubah. Tanpa baris ini, kamu harus mengingat semua tempatnya sendiri.',
      },
      {
        title: "Status yang ditambahkan belakangan",
        question:
          "Minggu lalu `refunded` ditambahkan ke `Status`, dan tidak ada yang mengubah `label`. Apa yang dilihat pelanggan yang uangnya sudah dikembalikan?",
        options: [
          "Tidak ada, TypeScript memberi error",
          "undefined, karena belum ada labelnya",
          "Paid",
        ],
        why: "Baris terakhir mengembalikan Paid untuk semua status selain `new`. Waktu baris itu ditulis, sisanya cuma `paid`. Sekarang `refunded` ikut masuk ke situ. Function-nya tetap mengembalikan string untuk semua status, jadi buat TypeScript tidak ada yang salah",
      },
      {
        title: "Beri tiap status sebuah badge",
        prompt:
          "Tulis isi `badge`. Hasilnya `Received` untuk new, `Paid` untuk paid, dan `On its way` untuk sent. Kalau ada yang menambah status, TypeScript harus memberi error di function ini sampai status baru itu juga punya badge",
        again: [
          "Ada yang menambah refunded, dan TypeScript tidak melaporkan apa pun. Cek ketiga statusnya, lalu tulis bahwa tidak boleh ada status lain yang tersisa",
        ],
        hints: [
          "Kalau return terakhir menangani semua sisanya, status baru juga ikut masuk, dan kamu tidak pernah diberi tahu. Jadi cek ketiganya",
          "Setelah tiga pengecekan, tidak ada lagi pilihan untuk status. Type apa yang cocok di situ?",
          "Beri masing-masing sebuah if dengan return. Lalu simpan status di const dengan type never, dan return itu",
        ],
      },
      {
        title: "Nilai yang tidak ada di union-nya",
        question:
          "Server-nya lebih baru daripada halamannya, dan mengirim `blue`. Halamannya memanggil `act` dengan nilai itu. Apa yang terjadi di browser?",
        options: [
          "Kodenya jalan terus, dan act mengembalikan blue",
          "Ada error yang dilempar, karena never tidak bisa berisi nilai",
          "TypeScript menghentikannya sebelum dipanggil",
        ],
        why: "Type cuma ada selama TypeScript memeriksa kodemu. Waktu kodenya jalan, type sudah hilang, termasuk `never`. Jadi `left` isinya blue begitu saja, dan `act` mengembalikannya. `never` membantumu waktu menulis kode. Untuk nilai dari luar, lempar error di tempat terakhir itu",
      },
      {
        title: "Tulis kalimat untuk tiap kabar",
        prompt:
          "Tulis isi `news`: kembalikan satu kalimat untuk tiap `kind`, seperti di hasil di bawah. Kalau ada yang menambah kind ke type-nya, TypeScript harus memberi error di sini sampai kind itu ditangani. Kalau tetap ada kind yang tidak dikenal waktu kodenya jalan, lempar error dengan pesan `Unknown update`",
        again: [
          "Ada yang menambah kind lost, dan TypeScript tidak melaporkan apa pun. Apa type update kalau semua kind sudah ditangani?",
        ],
        cases: ["server yang lebih baru mengirim kind lost"],
        hints: [
          "Kamu butuh tiga kalimat, dan sesuatu di akhir untuk kind yang tidak ada di type-nya",
          "Cek update.kind untuk ketiganya. Setelah itu tidak ada bentuk yang tersisa, jadi tulis itu sebagai type. Lalu lempar error-nya",
          'Tulis tiga if dengan return. Lalu const dengan type never yang berisi update, dan setelah itu throw new Error("Unknown update")',
        ],
      },
    ],
  },
  unknown: {
    title: "Memeriksa data dari luar",
    summary: "Memakai unknown dan type guard sebelum mempercayai sebuah nilai",
    blocks: [
      {
        title: "unknown mewajibkan kamu mengecek dulu",
        body: '`JSON.parse` mengubah teks dari server jadi nilai, dan TypeScript tidak bisa tahu isinya. Type untuk itu `unknown`. Nilai seperti ini baru bisa dipakai setelah kamu mengecek isinya.\n\nKode ini mengecek empat hal, disambung dengan `&&`. `typeof null` hasilnya juga `"object"`, kesalahan lama di JavaScript, jadi `null` butuh pengecekan sendiri. `"name" in data` menanyakan apakah ada field `name`. Pengecekan terakhir menanyakan apakah isinya teks. Setelah itu TypeScript membolehkan `data.name.length`.\n\nKamu juga bisa menulis `as User`. Itu cuma menyuruh TypeScript percaya. Di gambar ini, paketnya adalah nilainya. `as User` menempelkan label tanpa melihat isinya, sedangkan pengecekan membukanya dulu.',
      },
      {
        title: "Memakai as untuk data dari server",
        question:
          "`as User` menyuruh TypeScript menganggap nilainya sebagai `User`. Tapi server ini menamai field-nya `nama`. Apa yang terjadi?",
        options: [
          "as melempar error, karena bentuknya salah",
          "Crash di user.name.length",
          "TypeScript melaporkan bahwa nama harusnya name",
        ],
        why: "`as` tidak mengecek apa pun. TypeScript percaya padamu, dan waktu kodenya jalan, `as` sudah hilang. Object-nya tidak punya field `name`, jadi `user.name` isinya `undefined`. Membaca `length` dari `undefined` menghasilkan error",
      },
      {
        title: "Ambil pesan dari apa pun yang dilempar",
        prompt:
          "Nilai apa pun bisa dilempar, bukan cuma error, jadi yang kamu terima di `catch` itu `unknown`. Tulis isi `messageOf`. Untuk error sungguhan, kembalikan `message`-nya, dan untuk teks, kembalikan teks itu sendiri. Untuk yang lain, kembalikan `Something went wrong`. Untuk mengecek apakah itu error sungguhan, pakai `error instanceof Error`",
        cases: [
          "yang masuk null, undefined, atau error dengan pesan lain",
          "sebuah object cuma mirip error",
        ],
        hints: [
          "Ada tiga jenis nilai yang bisa masuk, dan masing-masing butuh jawaban sendiri. Cek dulu mana yang kamu pegang",
          "Pengecekan untuk error sungguhan ada di soalnya. Pengecekan untuk teks sudah kamu kenal dari narrowing",
          "Pertama if dengan instanceof Error, lalu if dengan typeof untuk string. Di akhir, return kalimat untuk yang lain",
        ],
      },
      {
        title: "Menaruh pengecekan di sebuah type guard",
        body: "Kamu tidak mau mengulang pengecekan ini di semua tempat yang memakai user. Jadi taruh semuanya di satu function, dan panggil function itu di tempat datanya masuk. Return type `data is User` membuatnya jadi type guard. Function-nya mengembalikan `true` atau `false`, dan setelah `true`, TypeScript menganggap `data` sebagai `User`.\n\nDi kode ini, datanya angka 5. `isUser` mengembalikan `false`, jadi tidak ada yang dicetak.\n\nTypeScript tidak memeriksa apakah guard-nya sendiri sudah benar. TypeScript percaya padamu, seperti dengan `as`. Kalau ada field yang lupa dicek, data yang salah ikut masuk. Jadi cek semua field. Untuk type yang besar, orang memakai library yang melakukan pengecekannya.",
      },
      {
        title: "Cek apakah datanya sebuah pesanan",
        prompt:
          "Tulis isi `isOrder`. Hasilnya `true` cuma kalau `data` adalah object dengan semua field dari `Order`, dan nilai di tiap field punya type yang benar",
        cases: [
          "name tidak ada atau berupa angka, total tidak ada, atau isinya cuma teks",
        ],
        hints: [
          "Tulis dulu semua yang harus benar. Itu object, bukan null, lalu ada dua pengecekan untuk tiap field",
          "isUser di langkah bacaan melakukan ini untuk satu field. Order punya dua, dan salah satunya angka",
          "Sambung semua pengecekannya dengan &&: itu object, bukan null, name ada di data dan isinya teks, total ada di data dan isinya angka",
        ],
      },
      {
        title: "Nilai mana yang butuh pengecekan",
        question:
          "Apakah nilai ini harus dicek waktu kodenya jalan, atau type-nya bisa dipercaya?",
        groups: ["Cek dulu", "Percaya type"],
        items: [
          {
            text: "Jawaban server yang berjanji selalu mengirim sebuah `Order`",
            why: "Server-nya bisa berubah, atau menjawab dengan halaman error. Janji tidak mencegah itu",
          },
          {
            text: "Total yang baru dijumlahkan function-mu sendiri satu baris sebelumnya",
            why: "Nilainya dibuat di kode ini, jadi TypeScript mengikutinya dari awal",
          },
          {
            text: "Pengaturan yang disimpan aplikasimu sendiri di browser tahun lalu",
            why: "Yang menulisnya versi aplikasi yang lama, mungkin bentuknya lain. Orang juga bisa mengubah isi browser-nya",
          },
          {
            text: "Pesanan yang sudah lewat `isOrder` saat masuk",
            why: "Function itu sudah melihat semua field-nya, jadi mengulanginya tidak menambah apa pun",
          },
          {
            text: "Nomor halaman di address bar",
            why: "Siapa pun bisa mengetik apa saja di situ, dan isinya selalu datang sebagai teks",
          },
          {
            text: "Daftar kota yang ditulis langsung di kode",
            why: "TypeScript bisa membaca seluruh daftarnya di kodemu, jadi isinya sudah diketahui",
          },
        ],
        hint: "Apakah TypeScript melihat bagaimana nilai ini dibuat, atau nilainya datang dari luar?",
      },
    ],
  },
  satisfies: {
    title: "Mengecek nilai dengan satisfies",
    summary:
      "Mencocokkan nilai dengan sebuah type tanpa kehilangan type persisnya",
    blocks: [
      {
        title: "satisfies mengecek nilai dan menjaga type persisnya",
        body: "Kalau kamu menulis type setelah titik dua, cuma type itu yang diingat TypeScript. Dengan `const prices: Record<string, number>`, semua nama boleh. Bahwa isinya cuma tea dan cake sudah terlupakan, jadi salah ketik nama tidak menghasilkan error.\n\n`satisfies` ditulis setelah nilainya. Nilainya dicek apakah cocok dengan type itu, tapi variabelnya tetap punya type persisnya sendiri.\n\nDi kode ini, TypeScript mengecek bahwa semua nilai di `prices` berupa angka. Harga berupa teks akan jadi error. Kedua namanya juga masih dikenal. Jadi `prices.tea` adalah angka, dan `prices.juice` error, karena tidak ada juice.",
        code: "const prices = {\n  tea: 8,\n  cake: 15,\n} satisfies Record<string, number>\n\nprices.tea // angka\nprices.juice // error, tidak ada juice",
      },
      {
        title: "Buat object berisi semua halaman",
        prompt:
          "Buat `routes`, object berisi kedua halaman, dengan nama `home` dan `cart`. TypeScript harus memberi error kalau salah satunya bukan `Route` yang lengkap, misalnya kalau `login` tidak ada. Nama yang tidak ada, seperti `routes.crat`, juga harus jadi error",
        probes: [
          "TypeScript menerima routes.crat, padahal halaman itu tidak ada",
        ],
        again: [
          "Halaman tanpa login masih diterima. Tidak ada yang mengecek apakah isinya Route",
          "Halaman tanpa path masih diterima. Cocokkan halamannya dengan Route",
        ],
        cases: ["keranjangnya pindah ke /basket"],
        hints: [
          "TypeScript harus melakukan dua hal: mengecek tiap halaman, dan mengingat namanya. Type setelah titik dua cuma melakukan yang pertama",
          "Taruh satisfies di belakang object-nya. Type setelahnya adalah tabel, dengan sebuah Route untuk tiap nama",
          "Tulis const routes = dan object berisi home dan cart. Di belakangnya tulis satisfies Record<string, Route>",
        ],
      },
      {
        title: "Mengambil type sebuah nilai dengan typeof",
        body: 'Kamu kenal `typeof` dari pengecekan seperti `typeof id === "number"`. Di dalam type, gunanya lain: `typeof` memberi type dari variabel yang sudah ada. Di kode ini, `typeof prices` adalah type object dengan `tea` dan `cake`, keduanya number.\n\nDengan `keyof` di depannya, kamu dapat nama-nama di type itu. Baca `keyof typeof prices` dari kanan ke kiri: pertama type dari `prices`, lalu nama-namanya. Hasilnya `"tea" | "cake"`.\n\nSekarang namanya cuma ditulis sekali, di object-nya sendiri. Kalau kamu menambah juice ke `prices`, `Drink` juga menerima `"juice"`. Ini butuh type persis yang dijaga `satisfies`. Kalau setelah titik dua ditulis `Record<string, number>`, `Drink` jadi `string`.',
      },
      {
        title: "Cuma menerima halaman yang ada",
        prompt:
          "`go` menerima nama sebuah halaman. Tulis type `PageName`, supaya nama yang tidak ada di `pages` jadi error. Kalau ada yang menambah halaman ke `pages`, namanya harus langsung diterima",
        probes: ["Nama halaman yang tidak ada masih diterima"],
        again: [
          'Ada yang menambah help ke pages, tapi go("help") jadi error. Ambil nama-namanya dari pages langsung',
        ],
        hints: [
          "Nama-namanya sudah tertulis di pages. Jangan sampai ditulis dua kali",
          "pages itu nilai. Pertama kamu butuh type-nya, lalu nama-nama di type itu",
          "Ada dua kata di depan pages: yang untuk nama-namanya, lalu yang untuk type dari sebuah nilai",
        ],
      },
      {
        title: "Ukuran yang tidak ada di array-nya",
        question:
          '`(typeof sizes)[number]` adalah type dari sebuah item di array `sizes`. Kenapa TypeScript menerima `"huge"` di sini?',
        options: [
          "Buat TypeScript ini array berisi teks apa pun, karena isinya masih bisa berubah",
          "[number] cuma mengecek jumlah itemnya",
          "Type tidak bisa dibuat dari sebuah array",
        ],
        why: '`const` cuma berarti `sizes` tetap array yang sama. Kamu masih bisa push huge ke dalamnya, jadi TypeScript memberi tiap item type `string`. Kalau `as const` ditulis di belakang array-nya, TypeScript tidak membolehkan perubahan lagi, dan `Size` jadi `"small" | "large"`. `as` ini beda dengan yang di `as User`: tidak ada kesalahan yang disembunyikan, dan type-nya malah jadi lebih persis',
      },
      {
        title: "Pilih titik dua atau satisfies",
        question: "Di mana kamu menulis type-nya?",
        groups: ["Setelah titik dua", "Dengan satisfies"],
        items: [
          {
            text: "`user` sekarang `undefined`, dan jadi `User` setelah ada yang login",
            why: "Nilainya berubah nanti, jadi dari awal variabelnya butuh type yang lebih luas",
          },
          {
            text: "Tabel warna. Nama-namanya jadi type `Color`",
            why: "TypeScript harus mengingat nama persisnya, dan tetap melihat tiap warna",
          },
          {
            text: "Pesanan yang diterima sebuah function sebagai parameter",
            why: "Belum ada nilai di sini. Kamu cuma menyebut apa yang akan masuk",
          },
          {
            text: "Array yang mulai kosong lalu terisi pesanan",
            why: "Array kosong tidak menunjukkan isinya nanti apa, jadi kamu yang harus menyebutkannya",
          },
          {
            text: "Pengaturan tiap halaman. Judul yang tidak ada itu error, begitu juga `settings.hoem`",
            why: "Ada dua hal yang kamu mau: tiap halaman dicek, dan nama persisnya tetap dikenal",
          },
        ],
        hint: "Apakah nilainya sudah lengkap di sini, dan apakah kamu butuh nama persisnya nanti?",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Status pembayaran",
    summary:
      "Menulis type dan function untuk pembayaran, supaya status yang salah jadi error",
    blocks: [
      {
        title: "Pembayaran yang lunas sekaligus ditolak",
        body: "Jumat lalu, halaman sebuah toko menampilkan Paid dengan warna hijau, dan tepat di bawahnya Card declined. Pelanggannya sampai menelepon dua kali. Sekarang toko itu juga melayani pengembalian uang, dan pesanan itu tetap menampilkan Paid.\n\nKode lamanya menyimpan beberapa boolean dan percaya semua yang dikirim bank. Kamu akan menulisnya ulang, supaya TypeScript menolak status yang tidak masuk akal.\n\nKamu mulai dari type untuk pembayaran. Setelah itu kamu menulis teks untuk pelanggan, mengecek kiriman bank, dan memilih warna untuk tiap status. Terakhir, kamu menulis satu function yang mengubah pesanan, pelanggan, dan pengembalian uang dengan aman.",
      },
      {
        title: "Tulis type untuk sebuah pembayaran",
        prompt:
          "Isi `status` sebuah pembayaran `waiting`, `paid`, atau `failed`. Yang paid juga punya `amount`, yaitu angka, dan `receipt`, yaitu teks. Yang failed punya `reason`, yaitu teks. Tulis type `Payment`, supaya semua kombinasi lain jadi error",
        probes: [
          "Pembayaran yang paid masih diterima dengan alasan gagal",
          "Yang paid tanpa receipt masih diterima",
          "Yang paid tanpa amount masih diterima",
          "amount masih menerima teks",
          "receipt masih menerima angka",
          "Yang failed tanpa reason masih diterima",
          "reason masih menerima angka",
          "Pembayaran yang masih waiting diterima dengan amount",
          "status masih menerima kata lain, misalnya lost",
        ],
        hints: [
          "Ada tiga status, dan masing-masing punya field sendiri. Jadi tulis satu bentuk untuk tiap status",
          "Ketiga bentuk punya field status, isinya satu teks yang persis",
          'Tulis tiga bentuk dengan | di antaranya. Yang pertama { status: "waiting" }, dan dua yang lain juga punya field sendiri',
        ],
      },
      {
        title: "Tulis teks untuk pelanggan",
        prompt:
          "Tulis isi `message`: kembalikan satu teks untuk tiap status, seperti di hasil di bawah. Pembayaran yang failed menampilkan alasannya. Bulan depan, pengembalian uang ditambahkan ke `Payment`. TypeScript harus memberi error di sini sampai itu juga punya teks",
        again: [
          "Ada yang menambah refunded, dan TypeScript tidak melaporkan apa pun. Pelanggan yang uangnya dikembalikan akan membaca teks yang salah",
        ],
        cases: [
          "ada yang membayar 125, atau pembayaran gagal karena alasan lain",
        ],
        hints: [
          "Kalau return terakhir menangani semua sisanya, pengembalian uang ikut masuk ke situ. Jadi cek ketiga statusnya",
          "Kalau ketiganya sudah ditangani, tidak ada bentuk yang tersisa. Ada type untuk itu",
          "Tulis tiga if dengan return, lalu const dengan type never yang berisi payment",
        ],
      },
      {
        title: "Cek apa yang dikirim bank",
        prompt:
          "Kalau pembayarannya berhasil, bank mengirim object berisi `amount` dan `receipt`. Tulis isi `toPayment`. Kalau `data` memang object seperti itu, kembalikan `Payment` yang paid dengan kedua nilai itu. Untuk yang lain, kembalikan yang `waiting`, bukan `failed`. Belum ada yang tahu uangnya sudah masuk atau belum, dan orang yang membaca failed bisa membayar dua kali",
        cases: [
          "receipt tidak ada atau berupa angka, jawabannya cuma teks, atau amount-nya 0",
        ],
        hints: [
          "TypeScript belum tahu apa pun soal data. Apa yang harus dicek sebelum kamu bisa menyebutnya paid?",
          "Itu object dan bukan null. Lalu untuk kedua field-nya: apakah ada, dan apakah type-nya benar?",
          "Tulis satu if dengan semua pengecekan yang disambung &&. Di dalamnya, return bentuk paid dengan data.amount dan data.receipt. Di bawahnya, return yang waiting",
        ],
      },
      {
        title: "Pilih warna untuk tiap status",
        prompt:
          "Buat `colors`, object berisi warna untuk tiap status: `orange` untuk waiting, `green` untuk paid, dan `red` untuk failed. Status tanpa warna harus jadi error, juga kalau statusnya baru ditambahkan nanti. Salah ketik seperti `colors.piad` juga harus jadi error",
        probes: [
          "TypeScript menerima colors.piad, padahal status itu tidak ada",
          "TypeScript tidak tahu bahwa warnanya berupa teks",
          "Warnanya bisa dipakai sebagai angka, jadi type-nya terlalu longgar",
        ],
        again: [
          "Ada yang menambah refunded, dan TypeScript tidak bilang bahwa warnanya belum ada. Ambil nama-namanya dari Payment",
        ],
        hints: [
          "Daftar statusnya sudah ada, di dalam Payment",
          "Kamu tahu cara mengambil type satu field dari type lain. Dan kamu tahu type untuk tabel dengan satu nilai untuk tiap nama",
          'Payment["status"] adalah union dari semua status. Pakai itu sebagai bagian pertama dari Record',
        ],
      },
      {
        title: "Ubah baris apa pun tanpa kehilangan id-nya",
        prompt:
          "Pesanan, pelanggan, dan pengembalian uang semuanya punya `id`, yaitu angka. Tulis satu function `change` untuk semuanya. Function ini menerima sebuah baris dan cuma field yang berubah, lalu mengembalikan baris baru dengan type yang sama. Field yang tidak ada di baris itu harus jadi error, begitu juga `id`. Kalau `id` tetap masuk lewat sebuah variabel, baris barunya memakai yang lama",
        probes: [
          "changes masih menerima id",
          "Nama field yang salah ketik masih diterima",
          "changes masih menerima teks untuk total",
          "Barisnya harus kembali dengan semua field-nya, juga kalau tidak ada yang berubah",
          "Type-nya hilang: dari baris barunya bisa dibaca field yang tidak pernah ada",
          "Baris tanpa id masih diterima",
        ],
        cases: [
          "dua field berubah, atau tidak ada sama sekali",
          "sebuah formulir ikut mengirim id lain",
        ],
        needs: NO_ANY,
        hints: [
          "Type barisnya baru ketahuan waktu ada yang memanggil function-nya. Tapi tiap baris punya id",
          "Buat type perubahannya dari type barisnya: tanpa id, dan semua field-nya opsional",
          'Setelah change ada <T extends { id: number }>. row adalah T, dan changes adalah Partial dari Omit<T, "id">. Return object baru yang berisi keduanya, dengan id yang lama paling akhir',
        ],
      },
    ],
  },
}
