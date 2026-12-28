import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/typescript-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

export const advanced: Pick<
  LessonTexts["paths"]["typescript"]["lessons"],
  Slug
> = {
  "mapped-types": {
    title: "Semua field sekaligus",
    summary: "Buat satu bentuk mengikuti bentuk lain, field demi field",
    blocks: [
      {
        title: "Cap untuk tiap laci",
        body: "`[K in keyof T]` mendatangi semua field di T, dan kamu menentukan isi field yang baru. `T[K]` itu isi lamanya. Setelah `in` ada daftar nama, union apa pun boleh. Kalau sebuah field tadinya opsional atau `readonly`, yang baru juga begitu, kecuali kamu lepas: `-?`. Kamu pernah memakainya: `Partial` cuma satu baris seperti ini.",
      },
      {
        title: "Apa yang salah di form",
        prompt:
          "Form-nya dapat field baru, tapi error-nya tidak pernah muncul: `Errors` ditulis tangan. Tulis `Errors<T>` untuk form apa pun. Tiap field boleh punya pesan, isinya teks, dan field yang tidak ada di form itu error",
        probes: [
          "Pesannya masih bisa berupa angka",
          "Pesannya masih bisa berupa true atau false",
          "Harus jalan untuk form apa pun, termasuk yang field-nya berisi angka",
          "Field yang tidak ada di form masih bisa masuk",
        ],
        again: ["Form-nya dapat phone, dan Errors tidak mengenalnya"],
        hints: [
          "Datangi semua field di T. Apa isi bentuk barunya di tiap nama?",
          "Ada dua yang berubah: isinya, dan bahwa isinya boleh tidak ada",
          "Di dalam kurung kurawal ada [K in keyof T] dengan ? di belakangnya, lalu titik dua dan type sebuah pesan",
        ],
      },
      {
        title: "Katanya readonly",
        question:
          "Readonly memberi readonly di tiap field. Apa yang terjadi di sini?",
        options: [
          "Error: hosts itu readonly",
          "Mencetak 2, dan TypeScript diam saja",
          "Mencetak 1, push-nya tidak berpengaruh",
        ],
        why: "readonly itu soal lacinya: kamu tidak bisa menaruh daftar lain di situ. Isi daftarnya tetap bisa berubah. Dan saat kodenya jalan, readonly sudah hilang, jadi JavaScript yang memakai library-mu bisa mengubah semuanya. Object.freeze berlaku saat kodenya jalan, tapi juga cuma satu lapis",
      },
      {
        title: "Satu aturan untuk tiap field",
        prompt:
          "`failed` menyebut field yang tidak lolos. `for...in` di dalamnya menelusuri nama-nama di sebuah object. Tulis `Rules<T>`: untuk tiap field, sebuah function yang menerima isi field itu dan menjawab ya atau tidak. Yang memakainya tidak perlu lagi menulis type untuk `name` atau `age`",
        probes: [
          "Field tanpa aturan masih lolos",
          "Aturan untuk age tidak tahu bahwa dia menerima angka",
          "Aturannya masih bisa mengembalikan selain ya atau tidak",
        ],
        hints: [
          "Satu function untuk tiap field. Input-nya beda di tiap field",
          "Isi lama field itu T[K]. Itu type untuk input function-nya, dan di type function, input juga butuh nama",
          "Setelah [K in keyof T] dan titik dua ada type function: value, sebuah T[K], masuk, dan boolean keluar",
        ],
      },
      {
        title: "Sepadan tidak",
        question:
          "Mapped type mengikat dua bentuk jadi satu. Untuk mana kamu mau itu?",
        groups: ["Ikat", "Tulis saja"],
        items: [
          {
            text: "Status memuat untuk tiap field di form yang berubah tiap bulan",
            why: "Keduanya harus selalu sama, dan pasti ada yang lupa",
          },
          {
            text: "Dua bentuk di bagian aplikasi yang berbeda, yang kebetulan punya tiga field sama",
            why: "Keduanya tidak berhubungan. Kalau disatukan, perubahan di satu tempat merusak yang lain",
          },
          {
            text: "Library yang menerima config apa pun dan mengembalikannya dengan semua field terisi",
            why: "Tidak ada yang tahu field-nya dari awal, jadi tidak ada yang bisa ditulis tangan",
          },
          {
            text: "Bentuk dengan dua field, dipakai sekali, tepat di bawahnya",
            why: "Dua baris selesai dibaca dalam sedetik. Type yang pintar butuh semenit, setiap kali",
          },
          {
            text: "Satu terjemahan untuk tiap teks, dan yang belum ada harus jadi error",
            why: "Daftarnya bertambah terus, dan tidak ada yang sanggup mengeceknya dengan mata",
          },
        ],
        hint: "Kalau salah satunya berubah, apakah yang lain juga harus berubah?",
      },
    ],
  },
  "conditional-types": {
    title: "Type dengan if",
    summary: "Pilih satu dari dua type, dan tahu kapan jangan",
    blocks: [
      {
        title: "Satu pertanyaan di gerbang",
        body: "`T extends string ? A : B` mengajukan satu pertanyaan: apakah T cocok dengan string? Ya jadi A, tidak jadi B. Tanda `?` dan `:` juga berlaku untuk nilai: `age >= 18 ? 1 : 0` itu if yang mengembalikan sesuatu. Kalau T yang berdiri sendiri itu union, tiap anggotanya lewat gerbang satu per satu. Dan yang jadi `never` hilang.",
      },
      {
        title: "Satu per satu",
        question: "Apa isi Rest?",
        options: [
          "never, karena di dalamnya ada string",
          "string | number | boolean, karena union itu bukan string",
          "number | boolean",
        ],
        why: "Masing-masing lewat sendiri: string jadi never, number dan boolean keluar apa adanya. Saat disatukan lagi, never tidak menambah apa-apa. Exclude dan NonNullable isinya cuma satu baris, persis seperti ini. Yang dipecah cuma T yang berdiri sendiri di depan extends. Tulis [T] extends [string], dan union-nya tetap utuh",
      },
      {
        title: "Event yang tepat",
        prompt:
          "Di `on`, yang mendengarkan paid harus menerima event dengan `amount`, tanpa menulis type. Tulis `EventOf<E, K>`: dari union `E`, cuma event yang `kind`-nya `K`",
        probes: [
          "Yang mendengarkan paid masih bisa membaca days",
          "Harus jalan untuk union event apa pun, bukan cuma AppEvent",
          "Event untuk paid dan untuk sent masih bertipe sama",
        ],
        hints: [
          "Tiap event lewat gerbang sendiri. Pertanyaan mana yang cuma meloloskan satu?",
          "Tanyakan apakah event-nya cocok dengan bentuk yang isinya cuma { kind: K }",
          "E extends { kind: K }, lalu E itu sendiri, atau never",
        ],
      },
      {
        title: "Benar, tapi ditolak",
        question: "Kedua return-nya benar. Kenapa TypeScript menolaknya?",
        options: [
          "Di dalam sini T belum terisi, jadi pertanyaannya belum punya jawaban",
          "Function tidak bisa kadang mengembalikan daftar dan kadang teks",
          "if (all) tidak jalan, karena T belum tentu boolean",
        ],
        why: "T baru terisi saat dipanggil. Di dalam sini gerbangnya masih tertutup, dan tidak ada yang cocok dengan pertanyaan yang belum dijawab. Jadi orang menulis as, dan setelah itu tidak ada lagi yang memeriksa isinya. Itu harga dari type hasil yang bersyarat: enak untuk yang memanggil, buta untuk yang menulis",
      },
      {
        title: "Jalan yang lebih sederhana",
        body: "Sering kali kamu tidak butuh gerbang. Dua function dengan dua nama paling jelas, dan isinya ikut diperiksa. Kalau harus satu, tulis overload: satu baris pertama untuk tiap cara memanggil, lalu function aslinya. Yang memanggil cuma melihat baris-baris pertama itu. Isinya hampir tidak diperiksa TypeScript, dan nilai yang cuma diketahui sebagai `boolean` tidak cocok dengan keduanya.",
        code: 'function load(all: true): string[]\nfunction load(all: false): string\nfunction load(\n  all: boolean\n): string | string[] {\n  return all ? ["Ana", "Budi"] : "Ana"\n}\n\nload(true).length // daftar\nload(false).toUpperCase() // teks',
      },
      {
        title: "Opsi yang pintar",
        question:
          "Rekan setim menulis `loadOrder(id, options)` untuk library bersama. Dengan `{ full: true }` hasilnya pesanan lengkap dengan isinya, kalau tidak, tanpa isinya. Type hasilnya conditional type, dan ada tiga `as` di dalamnya supaya TypeScript tidak protes. Caranya tidak akan pernah lebih dari dua itu. Apa saranmu, dan kenapa?",
        sample:
          "Aku akan membuatnya jadi dua function, loadOrder dan loadFullOrder. Di dalam function-nya, T belum diketahui, jadi TypeScript tidak tahu sisi mana dari syaratnya yang berlaku. Karena itu ada tiga as, dan artinya kesalahan di dalamnya tidak akan ketahuan. Dengan dua function, masing-masing punya type hasil yang biasa, isinya diperiksa, dan namanya sudah menyebut apa yang didapat. Kalau memang harus satu function, dua overload lebih gampang dibaca daripada syarat, tapi isinya tetap hampir tidak diperiksa. Conditional type baru sepadan kalau type-nya datang dari pemakai library, dan kamu tidak bisa mendaftarnya.",
      },
    ],
  },
  infer: {
    title: "Keluarkan sebuah type",
    summary: "Beri nama sebagian dari sebuah type dengan infer",
    blocks: [
      {
        title: "Cetakan yang berlubang",
        body: "Kadang type yang kamu mau ada di dalam type lain. `T extends Promise<infer V> ? V : T` menempelkan sebuah cetakan ke T: apakah ini promise? Kalau ya, sebut isinya V, dan berikan V. `infer` cuma jalan setelah `extends`, di type seperti ini. TypeScript sudah menyediakan beberapa: `ReturnType` dan `Parameters` untuk function, `Awaited` untuk promise.",
      },
      {
        title: "Dua lapis",
        question: "Apa isi Name?",
        options: ["string", "Promise<string>", "never, karena tidak cocok"],
        why: "Cetakannya dipakai sekali, dan isinya ternyata promise lagi. await membuka semuanya, jadi untuk await sungguhan pakai Awaited, yang terus membuka sampai tidak ada promise tersisa. Sebelum menulis sendiri, cek dulu apakah TypeScript sudah punya. Cetakan yang tidak cocok menghasilkan never, dan dari never tidak ada yang tahu apa yang salah",
      },
      {
        title: "Isi halamannya",
        prompt:
          "Sebuah library memberi daftar di dalam `Page`, dan kamu butuh type satu itemnya. Tulis `ItemOf<P>`. Untuk yang bukan `Page`, hasilnya `never`",
        probes: [
          "Item dari halaman berisi angka harus berupa angka",
          "Item dari halaman berisi angka masih bisa berupa yang lain",
          "Yang bukan halaman harus menghasilkan never",
          "Yang bukan halaman harus menghasilkan never",
        ],
        hints: [
          "Tempelkan cetakan ke P. Seperti apa bentuk halaman itu, dengan lubang di dalamnya?",
          "Lubangnya ada di tempat T milik halaman itu. Beri nama di situ",
          "Tanyakan apakah P extends Page<infer T>. Ya menghasilkan T, tidak menghasilkan never",
        ],
      },
      {
        title: "Mereka lupa meng-export-nya",
        prompt:
          "Library ini tidak meng-export type pesanan, cuma `loadOrder`. Tulis type `Order`: apa yang kamu pegang setelah menunggu `loadOrder`. Kalau library-nya menambah field, punyamu juga harus ikut",
        probes: [
          "Pesanan tanpa total masih cocok",
          "total masih bisa berupa teks",
        ],
        again: ["Library-nya menambah paid, dan Order tidak punya itu"],
        hints: [
          "loadOrder itu nilai. Kamu butuh type-nya dulu",
          "Lalu dua langkah: apa yang dikembalikan function-nya, dan apa isi promise itu. Langkah bacaan menyebut alat untuk masing-masing",
          "Awaited membungkus ReturnType membungkus typeof loadOrder",
        ],
      },
      {
        title: "Bungkus, tapi tetap sama",
        prompt:
          "`logged` membungkus function apa pun dan memberi tahu saat dipanggil. Hasil bungkusannya harus punya type yang sama dengan yang lama, selama function itu cuma punya satu cara panggil. Tulis baris pertamanya, sampai tanda `{`. `...args: A` mengumpulkan semua input di satu daftar, dan `A extends unknown[]` artinya A itu daftar",
        probes: [
          "Function yang dibungkus harus mengembalikan apa yang dikembalikan function lamanya",
          "Function yang dibungkus menerima apa saja, padahal yang lama minta angka",
          "Function yang dibungkus bisa dipanggil tanpa apa-apa",
          "Hasil function yang dibungkus masih bisa apa saja",
        ],
        cases: ["function-nya tidak menerima apa-apa"],
        hints: [
          "Ada dua hal yang harus diingat: apa yang masuk dan apa yang keluar. Jadi dua bagian kosong",
          "Tidak perlu infer. TypeScript mengisi bagian kosongnya dari function yang kamu serahkan",
          "logged<A extends unknown[], R>, dan run itu (...args: A) => R",
        ],
      },
    ],
  },
  "template-types": {
    title: "Nama dari nama lain",
    summary: "Susun type teks dari type lain",
    blocks: [
      {
        title: "Satu set stempel",
        body: "Template juga jalan di type. `cup-${Size}` di dalam backtick mencetak satu nama untuk tiap ukuran, dan kalau isinya dua union, satu untuk tiap pasangan. Jadi beberapa daftar pendek menghasilkan banyak nama, dan salah ketik di salah satunya langsung jadi error.",
        code: 'type Size = "small" | "large"\n\ntype Cup = `cup-${Size}`\n// "cup-small" | "cup-large"\n\nconst mine: Cup = "cup-small" // aman\nconst oops: Cup = "cup-smal" // error',
      },
      {
        title: "Tidak ada lagi salah ketik jarak",
        prompt:
          "Sebuah library desain menerima `m-2` atau `p-4` sebagai teks, dan yang salah ketik tidak berefek apa-apa. Tulis `Space`: huruf m atau p, tanda hubung, lalu 1, 2, atau 4. Selain itu error",
        probes: [
          "Keenamnya harus cocok",
          "m-3 masih bisa masuk",
          "x-2 masih bisa masuk",
          "m2, tanpa tanda hubung, masih bisa masuk",
        ],
        hints: [
          "Dua pilihan dengan tanda hubung di tengahnya. Kamu bisa menulis keenamnya, tapi satu angka lagi jadi delapan",
          "Di template, tiap bagian kosong bisa berisi union",
          'Backtick, lalu ${"m" | "p"}, tanda hubung, dan ${1 | 2 | 4}',
        ],
      },
      {
        title: "Semua kode PIN",
        question:
          "Ada yang membuat type untuk kode PIN lima angka. Apa yang terjadi?",
        options: [
          "Error: union-nya terlalu besar",
          "Jalan, type tidak memakan apa-apa",
          "Jalan, tapi halamannya jadi lebih lambat",
        ],
        why: "TypeScript menulis semua kombinasinya, dan 100.000 itu kebanyakan. Empat angka masih bisa, dengan 10.000 type yang harus diseret editormu. Halamannya tidak merasakan apa-apa, karena saat itu type sudah hilang. Untuk teks seperti ini, cek sekali saat kodenya jalan",
      },
      {
        title: "Nama baru di laci",
        body: "Di mapped type, `as` memberi nama baru untuk tiap field. `Capitalize` membuat huruf pertamanya besar. Dan `&` menggabungkan dua type: hasilnya harus memenuhi keduanya. Nama field juga bisa berupa angka, dan angka tidak punya huruf pertama, jadi `keyof T & string` cuma menyimpan nama yang berupa teks.",
      },
      {
        title: "Kabari kalau berubah",
        prompt:
          "Untuk tiap field di form ada function yang dipanggil saat isinya berubah: `name` dapat `onNameChange`, dan function itu diberi nilai barunya. Tulis `Listeners<T>`. Tidak harus semuanya didengarkan. Karena itu baris terakhir memanggilnya dengan `?.`, yang diam saja kalau function-nya tidak ada",
        probes: [
          "Nama yang tidak ada masih bisa masuk",
          "Function untuk name tidak tahu bahwa dia menerima teks",
          "Harus jalan untuk form apa pun",
          "Nama-nama lamanya masih bisa masuk",
        ],
        hints: [
          "Ada tiga yang berubah: namanya, isinya, dan bahwa itu boleh tidak ada",
          "Getters punya kerangka yang sama. Function-nya tidak menerima apa-apa dan mengembalikan nilainya, sedangkan punyamu menerima nilainya",
          "[K in keyof T & string as `on${Capitalize<K>}Change`]?: lalu function yang menerima T[K]",
        ],
      },
      {
        title: "Tidak ada yang menemukannya",
        question:
          "Rekan setim mencari `onNameChange` di seluruh proyek dan cuma menemukan pemanggilannya, karena tidak ada baris yang menulis nama itu. Kapan itu sepadan?",
        groups: ["Distempel", "Ditulis", "Cek saat jalan"],
        items: [
          {
            text: "Function untuk tiap field, di library form yang tidak tahu form-nya seperti apa",
            why: "Kamu tidak bisa menyebut nama yang belum kamu ketahui",
          },
          {
            text: "Tiga function di satu halaman pengaturan",
            why: "Cuma tiga baris, dan yang mencari sebuah nama langsung menemukan asalnya",
          },
          {
            text: "Nomor telepon dengan kode negara",
            why: "Kebanyakan kalau disebut semua. Sekali melihat teksnya sudah cukup",
          },
          {
            text: "Jarak seperti `m-2`: dua huruf, delapan ukuran",
            why: "Dua daftar pendek menghasilkan enam belas nama, dan mengetik semuanya pasti ada yang salah",
          },
          {
            text: "Alamat email. Ada yang mengusulkan `${string}@${string}`",
            why: "Type itu juga menerima tanda @ saja. Kelihatannya aman, padahal hampir tidak bilang apa-apa",
          },
          {
            text: "Dua event, `saved` dan `deleted`, yang didengarkan separuh kodenya",
            why: "Semua orang membaca dan mencarinya, dan daftarnya hampir tidak bertambah",
          },
        ],
        hint: "Kamu tahu semua namanya tidak, dan apakah nanti ada yang mau mencarinya?",
      },
    ],
  },
  "recursive-types": {
    title: "Type di dalam dirinya sendiri",
    summary:
      "Beri type pada hal yang terus bersambung, dan berhenti tepat waktu",
    blocks: [
      {
        title: "Komentar di bawah komentar",
        body: "Sebuah komentar punya balasan, dan tiap balasan juga komentar. Jadi type-nya boleh memakai namanya sendiri. Begitu juga type dengan if: dia bisa memanggil dirinya sendiri untuk sisanya, sampai habis. Tiap putaran harus makin kecil, atau tidak pernah selesai. Dan `infer` juga jalan di dalam teks: dia memotong di tempat pertama yang cocok.",
      },
      {
        title: "Folder di dalam folder",
        prompt:
          "Tulis `Folder`. Dia punya `name` dan `inside`, yaitu daftar file dan folder. File cuma teks, yaitu namanya. Folder boleh sedalam apa pun",
        probes: [
          "Folder di dalam folder di dalam folder harus cocok",
          "Tiga folder ke dalam, angka masih bisa masuk",
          "Folder di dalam folder masih boleh tidak punya inside",
          "Nama folder masih bisa berupa angka",
          "Folder tanpa name masih bisa masuk",
        ],
        hints: [
          "Apa saja isi daftarnya? Ada dua jenis, dan salah satunya yang sedang kamu tulis",
          "Daftar yang isinya ini atau itu butuh kurung di depan [ ]",
          "inside berisi (string | Folder)[]",
        ],
      },
      {
        title: "Tiap potongan kunci",
        prompt:
          "Terjemahan punya kunci seperti `cart.empty.title`. Tulis `Parts<K>`: union dari potongan di antara titik-titiknya. Kunci tanpa titik itu satu potongan",
        probes: [
          "Dari a.b.c.d, keempat potongannya harus cocok",
          "b.c masih dihitung satu potongan. Sisanya harus dipotong lagi",
          "Yang tidak ada di kuncinya masih cocok",
        ],
        hints: [
          "Ambil potongan pertama. Sisanya kamu apakan?",
          "Words di langkah bacaan memotong di spasi",
          "K extends `${infer First}.${infer Rest}`, lalu First | Parts<Rest>, atau kalau tidak, K",
        ],
      },
      {
        title: "Kelewat dalam",
        question:
          'Repeat membuat type daftar dengan N item. Dia mulai dari daftar kosong, "All = []", dan menambah satu item tiap putaran. Baris terakhirnya gagal: "excessively deep and possibly infinite". Apa yang salah?',
        options: [
          "Daftar di TypeScript tidak bisa punya lebih dari 1.000 item",
          "Tiap item itu satu putaran, dan TypeScript berhenti di sekitar 1.000",
          "Repeat tidak pernah sampai ke N, jadi jalan terus selamanya",
        ],
        why: "Repeat sudah benar, cuma kepanjangan. TypeScript tidak bisa tahu apakah sebuah type akan selesai, jadi suatu saat dia menyerah. Parts yang tadi masih harus menambahkan First setelah tiap putaran, jadi sudah berhenti di sekitar 50. Pesan itu muncul di kode pemakaimu, bukan di kodemu. string[] biasa dengan pengecekan length jalan untuk 5 maupun 5.000",
        code: 'type Repeat<\n  T,\n  N extends number,\n  All extends T[] = [],\n> = All["length"] extends N\n  ? All\n  : Repeat<T, N, [...All, T]>\n\ntype Year = Repeat<string, 365> // aman\ntype Rows = Repeat<string, 5000>',
      },
      {
        title: "Berhenti di mana",
        question:
          "Haruskah type di sebuah library mengikuti ini sampai ke dasar, atau dibuat sederhana saja?",
        groups: ["Sampai dasar", "Sederhana saja"],
        items: [
          {
            text: "Menu berisi menu, sedalam yang orang mau",
            why: "Datanya memang begitu, dan type-nya cuma tiga baris",
          },
          {
            text: "Mencari tahu kolom sebuah query dengan membaca teks query-nya",
            why: "Lebih satu koma saja sudah rusak, dengan error yang tidak dimengerti siapa pun. Alat yang menuliskan type-nya lebih cocok",
          },
          {
            text: "Nama-nama di alamat seperti `/users/:id`, paling banyak beberapa",
            why: "Teksnya pendek, putarannya sedikit, dan salahnya langsung muncul di tempat dipanggil",
          },
          {
            text: "Daftar yang isinya harus tepat 5.000 item",
            why: "Ribuan putaran untuk sesuatu yang bisa dicek satu if saat kodenya jalan",
          },
          {
            text: "Semua jalur ke dalam object sebesar apa pun, seperti `a.b.c.d`",
            why: "Di demo jalan. Dengan object besar editornya merangkak, karena semua jalurnya ditulis satu per satu",
          },
        ],
        hint: "Bisa sampai berapa putaran, dan apa yang dilihat orang kalau ada yang salah?",
      },
    ],
  },
  inference: {
    title: "Biar mereka menulis lebih sedikit",
    summary: "Pastikan tiap bagian kosong memang ada gunanya",
    blocks: [
      {
        title: "Siapa yang mengisi bagian kosong",
        body: "Library yang bagus tahu type-nya dari apa yang kamu berikan. Itu cuma jalan kalau bagian kosongnya menghubungkan sesuatu: yang masuk dengan yang keluar, atau dua input satu sama lain. Jadi hitung: bagian kosong yang cuma muncul sekali tidak menghubungkan apa-apa. Berarti type biasa hasilnya sama, atau ada yang sedang disembunyikan.",
        code: "// T menghubungkan daftar dan hasil\nfunction last<T>(\n  list: T[]\n): T | undefined {\n  return list.at(-1)\n}\n\n// T muncul sekali, tidak ada gunanya\nfunction count<T>(list: T[]): number {\n  return list.length\n}\n\n// Sama saja, dan lebih gampang dibaca\nfunction size(list: unknown[]): number {\n  return list.length\n}",
      },
      {
        title: "Kelihatannya rapi",
        question: "Di parse, T cuma muncul sekali. Apa gunanya?",
        options: [
          "Mengecek bahwa teksnya berisi Order",
          "Tidak ada, TypeScript menolak kode ini",
          "Itu as yang menyamar, dan kode ini crash",
        ],
        why: "Tidak ada yang menghubungkan T dengan teksnya, jadi isinya terserah yang memanggil. JSON.parse memberi any, dan any masuk ke T tanpa protes. Kalau as, setidaknya kelihatan. Banyak library sungguhan punya ini, jadi waspadai T yang cuma ada di hasil",
      },
      {
        title: "Buat jadi jujur",
        prompt:
          "Sekarang tulis `parse` supaya T ada artinya. Selain teksnya, dia menerima `check`, sebuah guard untuk T, seperti `isOrder` untuk Order. Dia mengembalikan T-nya, atau `undefined` kalau pengecekannya menjawab tidak",
        probes: [
          "TypeScript harus tahu hasilnya Order, tanpa ada yang menulisnya",
          "Harus menerima guard untuk type apa pun, bukan cuma Order",
          "Tidak ada peringatan bahwa pengecekannya bisa menjawab tidak",
          "Hasilnya tidak terhubung dengan pengecekannya",
          "Masih jalan tanpa pengecekan",
          "Function yang cuma mengembalikan true atau false masih bisa masuk. Harus berupa guard",
        ],
        cases: ["isinya daftar angka"],
        hints: [
          "Sekarang T harus muncul dua kali: di jawaban check, dan di hasilnya",
          'Type sebuah guard mirip type function, dengan "data is T" di tempat hasilnya',
          'check menerima data, sebuah unknown, dan hasilnya "data is T". Parse teksnya ke sebuah unknown, dan kembalikan cuma kalau check menjawab ya',
        ],
      },
      {
        title: "Pilihan awal yang tidak ada",
        prompt:
          'Di library sebuah toko, `select(["small", "large"], "huge")` lolos: TypeScript malah menambahkan huge ke T. Tulis baris pertama `select`, sampai tanda `{`. Dia menerima `options`, daftar T, dan `start`, salah satunya. Dengan `T extends string`, TypeScript mengingat kata persisnya, bukan cuma bahwa itu teks. `NoInfer<T>` artinya: ini harus cocok, tapi jangan belajar dari sini',
        probes: [
          "huge masih bisa jadi pilihan awal",
          "Hasilnya lupa pilihannya apa saja",
          "Hasilnya masih bisa apa saja",
          "Dia masih menerima pilihan yang bukan teks",
        ],
        cases: ["pilihannya warna"],
        hints: [
          "TypeScript melihat kedua input untuk mengisi T. Harusnya dia cuma melihat daftarnya",
          "Soalnya menyebut kedua alatnya. Satu untuk T itu sendiri, satu lagi untuk start",
          "select<T extends string>, options itu T[], start itu NoInfer<T>",
        ],
      },
      {
        title: "Dia lupa katanya",
        question:
          "focus harusnya cuma menerima nama sebuah field. Kenapa salah ketiknya lolos?",
        options: [
          "Di dalam object, TypeScript cuma mengingat bahwa name itu teks",
          "T[number] cuma melihat panjang daftarnya",
          "Aturannya bilang name itu string, jadi tidak bisa lebih dari itu",
        ],
        why: "Object-nya masih bisa kamu ubah nanti, jadi TypeScript tidak mengunci katanya. Tulis <const T extends readonly { name: string }[]>, dan dia membaca yang masuk seolah ada as const di belakangnya. Setelah itu emial jadi error, dan pemakai library-mu tidak perlu melakukan apa-apa",
      },
      {
        title: "Pantas ada tidak",
        question: "Apakah bagian kosongnya berguna di sini?",
        groups: ["Menghubungkan", "Buang saja"],
        items: [
          {
            text: "`<T>(list: T[], item: T) => boolean`",
            why: "Kamu tidak bisa mencari teks di daftar angka",
          },
          {
            text: "`<T extends string>(name: T) => void`",
            why: "Muncul sekali. string biasa menerima dan menolak hal yang persis sama",
          },
          {
            text: "`<T, K extends keyof T>(thing: T, key: K) => T[K]`",
            why: "Bendanya menentukan nama mana yang cocok, dan namanya menentukan apa yang keluar",
          },
          {
            text: "`<T>(key: string) => T`",
            why: "Cuma yang memanggil yang mengisinya, jadi tidak ada yang dicek. unknown bilang hal yang sama, dengan jujur",
          },
          {
            text: "`<T>(run: () => T) => T`",
            why: "Apa yang dikembalikan function-nya, itu yang kamu dapat",
          },
          {
            text: "`<T>(items: T[]) => void`",
            why: "Tidak ada yang keluar dan tidak ada input lain. unknown[] sudah cukup",
          },
        ],
        hint: "Hitung berapa kali dia muncul. Adakah dua tempat yang harus sama?",
      },
    ],
  },
  variance: {
    title: "Kapan cocok, kapan tidak",
    summary: "Lihat kenapa input sebuah function arahnya terbalik",
    blocks: [
      {
        title: "Dokter khusus kucing",
        body: "Tiap kucing itu hewan, jadi kalau yang diminta hewan, kucing boleh. Untuk apa yang diterima sebuah function, arahnya terbalik. Kalau yang dicari dokter untuk semua hewan, orang yang cuma paham kucing tidak bisa: besok ada anjing masuk. Tapi dokter untuk semua hewan bisa menggantikan dokter kucing. Namanya variance.",
        code: "type Animal = { name: string }\ntype Cat = {\n  name: string\n  indoor: boolean\n}\n\ntype Vet<T> = (patient: T) => void\n\nfunction hire(\n  cats: Vet<Cat>,\n  all: Vet<Animal>\n) {\n  const a: Vet<Cat> = all // aman\n  const b: Vet<Animal> = cats // error\n}",
      },
      {
        title: "Bisa menggantikan tidak",
        question:
          "Tiap Cat itu Animal. Apakah yang pertama cocok di tempat yang meminta yang kedua?",
        groups: ["Cocok", "Error"],
        items: [
          {
            text: "`() => Cat`, padahal yang diminta `() => Animal`",
            why: "Kamu mau seekor hewan dari situ, dan kucing itu hewan",
          },
          {
            text: "`(cat: Cat) => void`, padahal yang diminta `(animal: Animal) => void`",
            why: "Suatu hari dia diberi anjing, lalu membaca indoor dari situ",
          },
          {
            text: "`Promise<Cat>`, padahal yang diminta `Promise<Animal>`",
            why: "Promise cuma mengeluarkan sesuatu, seperti function yang mengembalikan nilai",
          },
          {
            text: "`(animal: Animal) => void`, padahal yang diminta `(cat: Cat) => void`",
            why: "Sekarang dia cuma dapat kucing, dan dia bisa menangani semua hewan",
          },
          {
            text: "`() => Animal`, padahal yang diminta `() => Cat`",
            why: "Nanti ada yang bertanya apakah dia tinggal di dalam rumah, dan anjing tidak punya jawabannya",
          },
        ],
        hint: "Siapa yang menerima sesuatu yang tidak bisa ditangani: yang memanggil, atau function-nya sendiri?",
      },
      {
        title: "Anjing di daftar kucing",
        question: "Apa kata TypeScript?",
        options: [
          "Tidak ada, dan sekarang ada anjing di daftar kucing",
          "Error: Cat[] itu bukan Animal[]",
          "Error: Rex tidak punya indoor",
        ],
        why: "Sebuah daftar mengeluarkan dan menerima, jadi sebenarnya tidak ada arah yang aman. TypeScript membiarkannya, karena praktis dan biasanya tidak masalah. Di library-mu, minta readonly Animal[] kalau kamu cuma membaca. Dengan begitu tidak ada yang bisa push lewat situ, dan daftar dengan as const juga cocok",
      },
      {
        title: "Method yang meloloskannya",
        prompt:
          "Type ini tadinya `{ handle(event: T): void }`, dan listener khusus paid menerima semua event. TypeScript longgar untuk method yang ditulis begitu, tapi ketat untuk field yang berisi function. Tulis `Listener<T>` dengan `handle` sebagai field seperti itu",
        probes: [
          "Listener yang cuma paham paid masih cocok di tempat semua event dikirim",
          "Harus jalan untuk type apa pun, bukan cuma AppEvent",
          "Listener untuk semua event harusnya cocok di tempat yang cuma mengirim paid",
        ],
        hints: [
          "Keduanya hampir sama. Yang satu ditulis seperti function di dalam object, yang lain seperti field dengan type",
          "Sebuah field punya titik dua setelah namanya. Setelah itu type sebuah function",
          "handle, titik dua, lalu type function yang menerima event, sebuah T, dan tidak mengembalikan apa-apa",
        ],
      },
      {
        title: "Dengan any jalan kok",
        question:
          "Sebuah library memanggil semua listener dengan semua event. Seorang rekan setim punya `(event: PaidEvent) => showTotal(event.amount)` dan menyerahkannya. TypeScript menolak, jadi dia menulis `as any`, dan waktu dicoba kodenya jalan. Kenapa ditolak, apa yang akan salah, dan apa yang harusnya dia tulis?",
        sample:
          'Ditolak karena library-nya tidak cuma mengirim event paid. Dia berjanji memanggil function-mu dengan semua event, sedangkan punyamu cuma bisa menerima satu jenis. Di percobaan tadi yang datang cuma event paid, jadi kelihatannya baik-baik saja. Begitu event sent pertama datang, event.amount isinya undefined dan halamannya menampilkan total yang salah. Terima AppEvent dan cek event.kind dulu: kalau paid, baru tampilkan totalnya. Lebih bagus lagi kalau library-nya membolehkanmu menyebut jenis yang kamu mau, seperti on("paid", ...), karena function-nya jadi cuma menerima itu.',
      },
    ],
  },
  branding: {
    title: "Dua id yang kelihatan sama",
    summary: "Jangan sampai id user dipakai sebagai id pesanan",
    blocks: [
      {
        title: "Gantungan di kunci",
        body: "TypeScript melihat bentuknya, bukan namanya. Id user dan id pesanan sama-sama teks, jadi bisa saling menggantikan, seperti dua kunci yang bentuknya sama. Brand itu gantungan di kuncinya: `&` menambah field yang cuma ada di type. Teks biasa tidak punya itu, jadi cuma ada satu tempat yang membagikan gantungan.",
        code: 'type Meters = number & {\n  readonly brand: "Meters"\n}\n\n// Satu-satunya tempat as boleh dipakai\nconst meters = (n: number) =>\n  n as Meters\n\nfunction run(distance: Meters) {\n  console.log(distance * 2)\n}\nrun(meters(5)) // 10\nrun(5) // error',
      },
      {
        title: "Pesanan yang salah dibatalkan",
        question: "Apa kata TypeScript soal baris terakhir?",
        options: [
          "Error: OrderId itu bukan UserId",
          "Tidak ada masalah, dua-duanya cuma string",
          "Error: namanya tidak sama",
        ],
        why: "type memberi nama kedua untuk sebuah bentuk, bukan membuat jenis baru. Buat TypeScript semua ini string. Namanya cuma menolong orang yang membacanya",
        code: 'type UserId = string\ntype OrderId = string\n\nfunction cancel(\n  user: UserId,\n  order: OrderId\n) {\n  // Membatalkan pesanan\n}\n\nconst user: UserId = "u-1"\nconst order: OrderId = "o-7"\ncancel(order, user)',
      },
      {
        title: "Gantungan untuk semua",
        prompt:
          "Tulis `Brand<T, Name>` sekali saja, supaya kedua baris di bawahnya jalan: sebuah T dengan gantungan yang berisi namanya. Id tetap teks, jadi bisa dipakai sebagai teks",
        probes: [
          "Kedua id itu masih bisa tertukar",
          "Teks biasa masih diterima sebagai id",
          "Kata UserId itu sendiri sekarang diterima sebagai id. Namanya harus ada di dalam field",
          "Sebuah id harusnya tetap cocok di tempat yang minta teks",
          "Harus jalan untuk angka juga",
        ],
        hints: [
          "Harus berisi semua milik T, ditambah sesuatu yang tidak dimiliki teks biasa",
          "& menggabungkan dua bentuk jadi satu yang punya keduanya. Meters melakukannya untuk satu nama",
          "T, lalu &, lalu object dengan satu field readonly yang berisi Name",
        ],
      },
      {
        title: "Yang membagikan gantungan",
        prompt:
          "Tiap id user diawali huruf u dan tanda hubung. Tulis `toUserId`: dia menerima teks apa pun, dan mengembalikan `UserId`, atau `undefined` kalau bukan. `startsWith` memberi tahu awalan sebuah teks",
        probes: [
          "Tidak ada peringatan bahwa hasilnya bisa saja bukan id user",
          "Hasilnya masih bisa apa saja",
        ],
        cases: ["teksnya kosong, ada u- di tengah, atau tanpa tanda hubung"],
        hints: [
          "Lihat dulu, baru bagikan gantungannya. Apa yang dikembalikan kalau teksnya bukan itu?",
          "Di sini as memang tepat, karena kamu baru saja mengeceknya",
          "Kalau awalannya cocok, kembalikan teksnya dengan as UserId, kalau tidak undefined",
        ],
      },
      {
        title: "Gantungannya di mana",
        question: "Server menerima ini sebagai JSON. Apa isinya?",
        options: [
          '{"id":{"brand":"UserId"}}',
          '{"id":"u-1","brand":"UserId"}',
          '{"id":"u-1"}',
        ],
        why: "Gantungannya cuma ada di type. Saat kodenya jalan isinya teks biasa, jadi tidak memakan apa-apa. Tapi artinya id yang kembali dari server juga tidak punya gantungan. Cek di tempat dia masuk, dan bagikan yang baru. Library memakai unique symbol sebagai nama gantungannya, supaya tidak ada yang bisa mencoba membacanya",
      },
      {
        title: "Gantungan di mana-mana",
        question:
          "Setelah satu id tertukar, rekan setim mau memberi gantungan ke semua teks. Tiap gantungan ada harganya: semua nilai harus lewat yang membagikannya, di test juga. Di mana itu sepadan?",
        groups: ["Beri gantungan", "Biarkan polos"],
        items: [
          {
            text: "Rekening asal uang dan id pelanggan, bersebelahan di satu pemanggilan",
            why: "Dua-duanya teks, dan kalau tertukar uang sungguhan yang berpindah",
          },
          {
            text: "Kota di halaman profil",
            why: "Di sebelahnya tidak ada yang bisa tertukar, dan salahnya langsung kelihatan",
          },
          {
            text: "Harga dalam sen, di sebelah kode yang menghitung dalam dolar",
            why: "Dua-duanya angka, dan selisih seratus kali lipat kelihatan seperti angka biasa",
          },
          {
            text: "Dua input di satu function, `width` dan `height`, dipanggil dari tiga tempat",
            why: "Terima satu object berisi kedua namanya. Dengan begitu susah tertukar, dan tidak ada yang perlu membagikan apa-apa",
          },
          {
            text: "Teks yang sudah dibersihkan, dan boleh tampil di halaman sebagai HTML",
            why: "Teks mentah kelihatan sama dan meloloskan penyerang. Cuma pembersihnya yang boleh bilang aman",
          },
        ],
        hint: "Adakah hal lain yang cocok di tempatnya, dan kalau tertukar, apakah merugikan tanpa ada yang sadar?",
      },
    ],
  },
  "type-tests": {
    title: "Uji apa yang mereka lihat",
    summary: "Sadari saat type-mu diam-diam berhenti bekerja",
    blocks: [
      {
        title: "Alarm yang kamu uji",
        body: "Kamu menekan tombol di alarm asap untuk mendengar bunyinya. Type juga butuh itu: kalau salah satunya berubah jadi `any`, tidak ada lagi yang berbunyi. Jadi tulis apa yang harusnya error. `// @ts-expect-error` artinya: baris berikutnya harus salah. Kalau tiba-tiba benar, komentarnya yang jadi error. Itu cuma berbunyi saat `tsc` jalan, jadi jalankan di tiap perubahan.",
        code: 'function add(a: number, b: number) {\n  return a + b\n}\n\n// Harus jalan\nconst sum: number = add(2, 3)\n\n// @ts-expect-error teks bukan angka\nadd("2", 3)',
      },
      {
        title: "Semuanya hijau",
        question:
          "Ada yang mengubah first jadi mengembalikan any. Test di bawah tetap lolos. Baris mana yang akan menangkapnya?",
        options: [
          'const c: string = first(["Budi"])',
          '@ts-expect-error di atas const c: number = first(["Budi"])',
          'if (first(["Ana"]) !== "Ana") throw new Error("wrong")',
        ],
        why: "any cocok di mana saja, jadi baris yang harusnya jalan selalu jalan. Baru ketahuan kalau ada yang harusnya ditolak tapi tidak ditolak. Karena itu test untuk type butuh baris yang harus gagal. Tulis untuk beberapa function yang diandalkan orang, karena tiap test juga harus dirawat",
      },
      {
        title: "Tekan tombolnya",
        prompt:
          "Tulis test type untuk `first`. Test-nya harus sadar kalau dia mengembalikan `any`, dan kalau dia berhenti bilang bahwa daftarnya bisa kosong. Satu atau dua baris yang harus error sudah cukup, masing-masing dengan komentarnya. Barisnya juga ikut jalan, jadi simpan hasilnya di variabel, jangan memanggil sesuatu dari situ",
        again: [
          "first sekarang mengembalikan any, dan test-mu tetap tidak protes",
          "first tidak lagi bilang bahwa daftarnya bisa kosong, dan test-mu tetap tidak protes",
        ],
        hints: [
          "Apa yang tidak boleh dilakukan orang dengan hasil first? Sebutkan dua hal",
          "names itu daftar teks. Simpan hasilnya di tempat yang bukan untuknya, dan di tempat yang tidak bisa undefined",
          "Di atas tiap baris tulis // @ts-expect-error. Yang satu menyimpan first(names) di number | undefined, yang lain di string",
        ],
      },
      {
        title: "Test yang mana",
        question: "Apa yang akan menangkap kesalahan ini?",
        groups: ["Test type", "Dijalankan"],
        items: [
          {
            text: "`last` mengembalikan item pertama, bukan yang terakhir",
            why: "Type keduanya sama. Baru ketahuan kalau nilainya dilihat",
          },
          {
            text: "`get` meloloskan nama field yang salah ketik",
            why: "Baris yang salah ketik harus ditolak, dan itu bisa kamu tulis",
          },
          {
            text: "Setelah update, editor semua orang berhenti menyarankan pilihannya",
            why: "Di suatu tempat pilihannya berubah jadi teks biasa. Nilainya sendiri masih benar",
          },
          {
            text: "`parse` crash saat menerima teks yang bukan JSON",
            why: "Input-nya tetap teks. Isinya baru berpengaruh saat kodenya bekerja",
          },
          {
            text: "`isOrder` menjawab ya untuk pesanan tanpa total",
            why: "TypeScript percaya pada guard. Cuma dengan mencoba data yang salah kesalahannya kelihatan",
          },
        ],
        hint: "Nilainya yang salah, atau cuma yang diketahui TypeScript tentang nilai itu?",
      },
      {
        title: "Salah karena hal lain",
        question:
          "Test ini lolos. Apakah itu membuktikan bahwa total tidak bisa berupa teks?",
        options: [
          "Tidak, baris itu juga salah karena id tidak ada",
          "Ya, ada error dan itu saja yang dibutuhkan",
          "Tidak, @ts-expect-error mematikan pengecekannya",
        ],
        why: "Komentar itu menerima error apa pun di baris berikutnya, termasuk yang tidak kamu maksud. Kalau suatu hari total jadi teks, test ini tetap lolos, gara-gara id. Buat baris yang benar kecuali satu hal. Alat untuk test type, seperti tsd atau Vitest, bisa mengecek type persisnya",
        code: 'type Order = {\n  id: number\n  total: number\n}\n\n// @ts-expect-error total itu angka\nconst order: Order = { total: "40" }',
      },
    ],
  },
  "public-types": {
    title: "Type itu janji",
    summary: "Ubah library tanpa merusak kode pemakainya",
    blocks: [
      {
        title: "Menu di dinding",
        body: "Begitu orang memesan dari sebuah menu, kamu boleh menambah masakan, tapi tidak boleh diam-diam menghapusnya. Type yang kamu rilis juga begitu: kode orang lain bergantung padanya. Minta lebih sedikit dan beri lebih banyak, tidak ada yang terganggu. Minta lebih banyak atau janjikan lebih sedikit, dan kode mereka error, walaupun sebenarnya masih jalan. Jadi mengubah type bisa berarti versi major baru.",
        code: "type Order = {\n  id: string\n  total: number\n}\n\n// Versi 1\ntype Load1 = (id: string) => Order\n\n// Versi 2 memberi lebih, semua aman\ntype Paid = Order & { paid: boolean }\ntype Load2 = (id: string) => Paid",
      },
      {
        title: "Kode siapa yang rusak",
        question:
          "Kamu mengubah satu hal di sebuah library. Apakah kode yang tadinya aman sekarang bisa error?",
        groups: ["Tetap aman", "Bisa rusak"],
        items: [
          {
            text: "`save(order)` sekarang juga menerima daftar pesanan",
            why: "Yang diminta lebih sedikit dari sebelumnya. Semua pemanggilan lama masih cocok",
          },
          {
            text: "`find` tadinya memberi pesanan, sekarang pesanan atau `undefined`",
            why: "Janjinya berkurang. Semua yang langsung memakai hasilnya sekarang harus mengecek",
          },
          {
            text: "Hasil `load` dapat satu field tambahan",
            why: "Yang membaca field lama tetap menemukannya di tempat yang sama",
          },
          {
            text: "Opsi untuk `connect` dapat field yang wajib ada",
            why: "Tidak ada pemanggil hari ini yang punya field itu",
          },
          {
            text: "Status yang diberikan `load` sekarang juga bisa `lost`",
            why: "Yang menangani semua status dengan never dapat error. Memang itu yang mereka minta, tapi tetap saja kode mereka berhenti",
          },
          {
            text: "Opsi untuk `connect` dapat field yang boleh dikosongkan",
            why: "Pemanggilan lama tidak punya field itu, dan memang tidak perlu",
          },
        ],
        hint: "Apakah sekarang dia minta lebih banyak, atau menjanjikan lebih sedikit?",
      },
      {
        title: "Opsi lebih, cara lama tetap jalan",
        prompt:
          'Ratusan proyek memanggil `connect("a.com")`. Sekarang ada yang mau menentukan berapa kali mencoba ulang, dengan `{ host: "b.com", retries: 1 }`. Tulis baris pertama `connect`, sampai tanda `{`, supaya keduanya jalan. Satu-satunya input bernama `to`, dan `retries` boleh dikosongkan',
        probes: [
          "host masih boleh tidak ada",
          "Opsi yang salah ketik masih bisa masuk",
          "retries masih bisa berupa teks",
          "connect masih menerima yang bukan keduanya",
        ],
        cases: ["ada yang tidak mau mencoba ulang sama sekali"],
        hints: [
          "Minta lebih sedikit dari sebelumnya: yang tadinya boleh tetap boleh, dan yang baru juga boleh",
          "Input-nya salah satu dari dua hal. Yang satu teks biasa, yang lain sebuah object",
          "to itu string | { host: string; retries?: number }",
        ],
      },
      {
        title: "Di laptopku jalan",
        question:
          "Sebuah library mengirim file .d.ts: isinya type tanpa kodenya. Di editor pembuatnya, load memberi Row. Di tempat orang lain hasilnya any, dan tidak ada peringatan. Apa yang terjadi?",
        options: [
          "File .d.ts tidak bisa berisi type yang di-import",
          "Type hilang saat kodenya jalan, jadi load itu any",
          "internal-types tidak terpasang di sana, jadi Row jadi any",
        ],
        why: "Pembuatnya punya paket itu, yang lain tidak. Kebanyakan proyek menyalakan skipLibCheck, yang menyembunyikan error di type milik paket, dan type yang tidak ketemu jadi any. Jadi pasang paketmu sendiri di proyek kosong sebelum dirilis, dan arahkan kursor ke hal-hal yang akan dipakai orang. Dan export type yang akan mereka butuhkan namanya",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Client API dengan type",
    summary: "Tulis client yang tahu semua alamat dan jawabannya",
    blocks: [
      {
        title: "Undefined di dalam alamat",
        body: "Tiga tim memakai API toko lewat satu client kecil. Bulan lalu ada yang menulis `/order/7`, padahal harusnya `/orders/7`, dan ada yang lupa mengisi id, jadi server diminta membuka `/orders/undefined`. Dua-duanya lolos dari TypeScript. Kamu akan menulis ulang type untuk client itu. Pemakainya tidak perlu menulis type satu pun.",
      },
      {
        title: "Isi alamatnya",
        prompt:
          "Di sebuah alamat, titik dua mengawali nama yang harus diisi, sampai garis miring berikutnya atau sampai habis. Tulis `Params<P>`: union dari nama-nama itu. Alamat yang tidak punya menghasilkan `never`",
        probes: [
          "orders bukan nama yang harus diisi, tapi masih cocok",
          "Semua yang ada setelah titik dua pertama dihitung sebagai satu nama",
          "Alamat tanpa titik dua harus menghasilkan never",
          "Di /a/:b/c namanya b",
          "Di /a/:b/c, c bukan nama yang harus diisi",
          "Tiga nama berturut-turut harus ketemu semua",
        ],
        hints: [
          "Sebuah nama bisa berakhir di garis miring, dengan sisa di belakangnya, atau di ujung alamat",
          "Tanyakan yang dengan garis miring dulu. Kalau cocok, simpan namanya dan lihat sisanya lagi",
          "P extends `${string}:${infer Name}/${infer Rest}`, lalu Name | Params<Rest>. Kalau tidak, tanyakan lagi tanpa garis miringnya, dan kalau tidak juga, never",
        ],
      },
      {
        title: "Satu baris untuk tiga tim",
        prompt:
          "`Api` menyebut jawaban tiap alamat. Tulis baris pertama `get`, sampai tanda `{`. Dia menerima `path` dari Api, dan `params`, object berisi teks untuk tiap nama di path itu. Dia mengembalikan jawaban untuk path itu",
        probes: [
          "Alamat yang tidak ada masih bisa masuk",
          "Orang masih bisa lupa mengisi id",
          "Nama id yang salah ketik masih bisa masuk",
          "id masih bisa berupa angka",
          "id masih bisa undefined",
          "TypeScript tidak tahu jawaban tiap alamat",
          "Satu pesanan masih dianggap daftar",
        ],
        again: ["API-nya dapat alamat baru, dan get tidak mengenalnya"],
        cases: ["ada dua nama di alamatnya"],
        hints: [
          "Satu bagian kosong cukup: path-nya. Yang lain mengikuti dari situ",
          "path itu salah satu nama di Api. Apa type untuk object dengan satu nilai untuk tiap nama di sebuah union?",
          "get<P extends keyof Api>, params itu Record<Params<P>, string>, dan yang kembali Api[P]",
        ],
      },
      {
        title: "Ingat jawabannya",
        prompt:
          "Client-nya menyimpan apa yang sudah didapat, supaya tidak bertanya dua kali. Tulis `Cache`: untuk tiap alamat di `Api`, sebuah function yang memberi jawaban terakhirnya. Namanya `last` lalu alamatnya, seperti `last/orders`. Belum semua alamat punya",
        probes: [
          "Nama-nama lamanya masih bisa masuk",
          "Alamat yang tidak ada masih bisa masuk",
          "Jawabannya masih bisa apa saja",
        ],
        again: ["API-nya dapat alamat baru, dan Cache tidak mengenalnya"],
        hints: [
          "Datangi tiap alamat. Namanya, isinya, dan wajib tidaknya sama-sama berubah",
          "Nama baru ditulis setelah as, di dalam backtick",
          "[P in keyof Api as `last${P}`]?: lalu function yang mengembalikan Api[P]",
        ],
      },
      {
        title: "Jaga supaya tetap begitu",
        prompt:
          "Bulan depan orang lain yang mengerjakan `get`. Tulis test type yang sadar kalau dia mengembalikan `any`, dan kalau dia meloloskan nama yang salah di `params` di sebelah nama yang benar. Dua baris yang harus error, masing-masing dengan komentarnya. Barisnya juga ikut jalan, jadi simpan hasilnya di variabel, jangan memanggil sesuatu dari situ",
        again: [
          "get sekarang mengembalikan any, dan test-mu tetap tidak protes",
          "get sekarang menerima nama apa pun di params, dan test-mu tetap tidak protes",
          "get sekarang meloloskan nama yang salah di sebelah nama yang benar, dan test-mu tetap tidak protes",
        ],
        hints: [
          "Apa yang tidak boleh bisa dilakukan siapa pun? Tulis sebagai kode yang salah cuma karena alasan itu",
          "Satu baris memakai jawabannya sebagai sesuatu yang bukan. Satu lagi memberi params nama yang tidak ada di alamatnya",
          "// @ts-expect-error di atas masing-masing: yang satu menyimpan pesanan di string, yang lain memanggil get dengan id yang benar dan satu nama kelebihan, jadi salahnya cuma karena satu hal",
        ],
      },
      {
        title: "Berarti sekarang aman",
        question:
          "Client-nya sudah rilis. Rekan setim bilang: sekarang type-nya tahu semua jawaban, jadi pengecekan lain bisa dibuang, dan berikutnya kita lakukan hal yang sama untuk query string, dengan memotong-motongnya di type. Mana yang benar dan mana yang tidak? Apa yang akan kamu lakukan?",
        sample:
          "Benar bahwa alamat yang salah dan id yang lupa diisi sekarang ditolak TypeScript, dan tidak ada yang perlu menulis type. Tapi jawaban server itu baru janji: di dalam get ada as, dan saat kodenya jalan tidak ada type yang tersisa. Kalau server-nya berubah, kita baru tahu di halamannya. Jadi aku akan mengecek jawabannya sekali di client, dengan satu guard untuk tiap alamat. Dan aku tidak akan memotong query string di type. Isinya bisa apa saja dengan urutan apa saja, jadi type-nya panjang, editornya lambat, dan yang salah ketik melihat error yang tidak bisa dibaca. Object biasa dengan field opsional sudah cukup, dan semua orang mengerti.",
      },
    ],
  },
}
