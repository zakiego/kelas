import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/typescript-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

export const advanced: Pick<
  LessonTexts["paths"]["typescript"]["lessons"],
  Slug
> = {
  "mapped-types": {
    title: "Mapped type",
    summary: "Membuat type yang mengikuti field dari type lain",
    blocks: [
      {
        title: "Mapped type membuat satu field untuk tiap nama",
        body: "Kamu sudah kenal `Partial`, yang membuat semua field sebuah type jadi opsional. Itu mapped type: type yang menelusuri daftar nama, lalu membuat satu field untuk masing-masing. Kamu bisa menulisnya sendiri.\n\n`[K in keyof T]` menelusuri nama-nama field di `T`. Di tiap putaran, `K` adalah satu nama. Setelah titik dua ada type untuk field yang baru. Di `Flags`, isinya selalu `boolean`. Di `MyPartial`, isinya `T[K]`, yaitu type lama field itu, dan `?` membuatnya opsional.\n\nSetelah `in` kamu bisa memakai union nama apa pun. Dengan `keyof T`, field yang tadinya opsional atau `readonly` (nilainya tidak bisa diganti) tetap begitu. Untuk membuat field opsional jadi wajib, tulis `-?`.",
      },
      {
        title: "Tulis type untuk error sebuah form",
        prompt:
          "Ada yang menambah field ke sebuah form, tapi pesan error-nya tidak pernah muncul, karena type `Errors` ditulis tangan. Tulis `Errors<T>` yang bisa dipakai untuk form apa pun. Tiap field di form bisa punya pesan error, yaitu teks. Field yang tidak ada salahnya tidak ditulis, dan field yang tidak ada di form harus jadi error",
        probes: [
          "Pesan error-nya masih bisa berupa angka",
          "Pesan error-nya masih bisa berupa true atau false",
          "Harus bisa dipakai untuk form apa pun, juga kalau ada field berisi angka. Pesannya selalu teks",
          "Field yang tidak ada di form masih diterima",
        ],
        again: ["Form-nya mendapat field phone, dan Errors tidak punya itu"],
        hints: [
          "Telusuri nama-nama field di T. Apa isi type yang baru untuk tiap nama?",
          "Ada dua yang beda dari form-nya: semua nilainya berupa pesan, dan semua field-nya boleh tidak ada",
          "Di dalam kurung kurawal ada [K in keyof T], dengan ? di belakangnya. Lalu titik dua, dan type untuk sebuah pesan",
        ],
      },
      {
        title: "Push ke array di object Readonly",
        question:
          "`Readonly` memberi `readonly` di tiap field. Apa yang terjadi di sini?",
        options: [
          "TypeScript memberi error, karena hosts itu readonly",
          "Mencetak 2, dan TypeScript tidak melaporkan apa pun",
          "Mencetak 1, karena push-nya tidak berpengaruh",
        ],
        why: "`readonly` cuma melindungi field-nya sendiri: kamu tidak bisa menaruh array lain di `hosts`. Isi array-nya tetap bisa berubah. Waktu kodenya jalan, type juga sudah hilang, jadi kode JavaScript yang memakai library-mu bisa mengganti semua field. `Object.freeze` memang berlaku waktu kodenya jalan, tapi yang dilindungi juga cuma field milik object itu sendiri",
      },
      {
        title: "Tulis type aturan untuk tiap field",
        prompt:
          "`failed` mengembalikan nama field yang melanggar aturannya. Di dalamnya ada `for...in`, loop yang menelusuri nama-nama di sebuah object. Tulis `Rules<T>`: untuk tiap field di `T` ada sebuah function yang menerima nilai field itu, dan mengembalikan `true` atau `false`. Pemakainya tidak perlu lagi menulis type untuk `name` atau `age`",
        probes: [
          "Field tanpa aturan masih diterima",
          "Aturan untuk age tidak tahu bahwa yang diterimanya angka",
          "Aturannya masih bisa mengembalikan teks. Hasilnya harus true atau false",
        ],
        hints: [
          "Tiap field dapat satu function. Type parameternya beda untuk tiap field",
          "T[K] adalah type nilai di sebuah field, dan itulah yang diterima function-nya. Di function type, parameternya juga butuh nama",
          "Setelah [K in keyof T] dan titik dua ada function type. Parameternya value, sebuah T[K], dan hasilnya boolean",
        ],
      },
      {
        title: "Kapan memakai mapped type",
        question:
          "Mapped type menghubungkan dua type: kalau yang satu mendapat field baru, yang lain ikut mendapatnya. Untuk mana kamu mau itu?",
        groups: ["Hubungkan", "Tulis sendiri"],
        items: [
          {
            text: "Status memuat untuk tiap field di form yang berubah tiap bulan",
            why: "Keduanya selalu butuh field yang sama, dan cepat atau lambat ada yang lupa mengubah salah satunya",
          },
          {
            text: "Dua type di bagian aplikasi yang berbeda, yang kebetulan punya tiga field yang sama",
            why: "Keduanya tidak berkaitan. Kalau dijadikan satu, perubahan untuk satu bagian merusak bagian lain",
          },
          {
            text: "Library yang menerima config apa pun dan mengembalikannya dengan semua field terisi",
            why: "Kamu tidak tahu field-nya dari awal, jadi tidak bisa mendaftarnya",
          },
          {
            text: "Type dengan dua field, dipakai sekali, tepat di bawahnya",
            why: "Dua baris langsung dimengerti semua orang. Type yang rumit butuh waktu lebih lama, setiap kali dibaca",
          },
          {
            text: "Satu terjemahan untuk tiap teks, dan yang belum ada harus jadi error",
            why: "Daftarnya bertambah terus, dan susah melihat mana yang belum ada",
          },
        ],
        hint: "Kalau salah satunya berubah, apakah yang lain juga selalu harus berubah?",
      },
    ],
  },
  "conditional-types": {
    title: "Conditional type",
    summary:
      "Memilih satu dari dua type, dan tahu kapan cara yang lebih sederhana lebih baik",
    blocks: [
      {
        title: "Conditional type memilih satu dari dua type",
        body: "Conditional type mengajukan pertanyaan soal sebuah type. `T extends string ? A : B` menanyakan apakah `T` cocok dengan `string`. Kalau ya, hasilnya `A`, kalau tidak, `B`. Tanda `?` dan `:` juga bisa dipakai untuk nilai: `age >= 18 ? 1 : 0` menghasilkan 1 atau 0.\n\nKalau `T` sebuah union, TypeScript menanyakannya untuk tiap pilihan, lalu membuat union baru dari jawabannya. Pilihan yang jadi `never` hilang.\n\nDi kode ini, `Item` menanyakan apakah `T` sebuah array. Kalau ya, `T[number]` memberi type satu itemnya.\n\nDi gambar ini, gerbangnya adalah pertanyaan dari type `T extends string ? never : T`, dan tiap peti adalah satu pilihan di union-nya.",
      },
      {
        title: "Union di dalam conditional type",
        question: "Apa isi Menu?",
        options: [
          "never, karena 5 dan true tidak cocok dengan string",
          "string, karena itu type yang ada di pertanyaannya",
          '`"tea" | "cake"`',
        ],
        why: 'TypeScript menanyakannya untuk tiap pilihan. `"tea"` dan `"cake"` cocok dengan `string`, jadi tetap seperti semula. `5` dan `true` tidak cocok, jadi berubah jadi `never`. Di sebuah union, `never` tidak menambah apa pun, jadi yang tersisa cuma dua teks itu. Type bawaan `Extract` juga bekerja seperti ini, dan `Exclude` kebalikannya. Union cuma dipecah kalau `T` berdiri sendiri di depan `extends`. Dengan `[T] extends [string]`, pertanyaannya diajukan sekali, untuk union yang utuh',
      },
      {
        title: "Ambil satu event dari sebuah union",
        prompt:
          "`on` memanggil function-mu untuk tiap event dengan jenis tertentu. Orang yang mendengarkan paid harus menerima event dengan `amount`, tanpa menulis type untuk itu. Tulis `EventOf<E, K>`: dari union `E`, simpan cuma event yang `kind`-nya `K`",
        probes: [
          "Yang mendengarkan paid masih bisa membaca days, padahal event paid tidak punya itu",
          "Harus bisa dipakai untuk union event apa pun, bukan cuma AppEvent",
          "Event untuk paid dan event untuk sent masih punya type yang sama",
        ],
        hints: [
          "TypeScript mengajukan pertanyaanmu untuk tiap event di union-nya. Pertanyaan mana yang dijawab ya cuma oleh satu event?",
          "Tanyakan apakah event-nya cocok dengan type object yang cuma punya field kind, berisi K",
          "Tanyakan apakah E extends { kind: K }. Kalau ya, hasilnya E itu sendiri, kalau tidak, never",
        ],
      },
      {
        title: "Mengembalikan nilai untuk conditional type",
        question:
          "Kedua return mengembalikan nilai yang benar. Kenapa TypeScript memberi error?",
        options: [
          "Di dalam function, T belum diketahui, jadi TypeScript tidak bisa memilih",
          "Function tidak bisa kadang mengembalikan array dan kadang teks",
          "if (all) tidak bisa dipakai, karena T belum tentu boolean",
        ],
        why: "`T` baru terisi waktu ada yang memanggil `load`. Di dalam function, TypeScript belum tahu apakah hasilnya harus `string[]` atau `string`, jadi keduanya tidak diterima. Orang lalu menambahkan `as`, dan setelah itu tidak ada yang memeriksa apa yang dikembalikan. Jadi conditional type sebagai return type membantu orang yang memanggil function-nya, tapi menyembunyikan kesalahan dari orang yang menulisnya",
      },
      {
        title: "Dua function atau overload sering sudah cukup",
        body: "Sering kali kamu tidak butuh conditional type. Dua function dengan nama masing-masing lebih gampang dibaca, dan TypeScript memeriksa apa yang dikembalikan keduanya.\n\nKalau harus satu function, kamu bisa memakai overload. Di kode ini, dua baris pertama adalah overload: tiap baris menyebut satu cara memanggil `load`, dan apa hasilnya. Di bawahnya ada function yang sebenarnya. Orang yang memanggilnya cuma melihat overload-nya. Jadi `load(true)` menghasilkan array dan `load(false)` menghasilkan teks.\n\nOverload punya dua kelemahan. TypeScript hampir tidak memeriksa apakah function yang sebenarnya sesuai dengan baris-baris itu. Dan nilai yang cuma diketahui sebagai `boolean` tidak cocok dengan keduanya, jadi pemanggilannya error.",
        code: 'function load(all: true): string[]\nfunction load(all: false): string\nfunction load(\n  all: boolean\n): string | string[] {\n  return all ? ["Ana", "Budi"] : "Ana"\n}\n\nload(true).length // daftar\nload(false).toUpperCase() // teks',
      },
      {
        title: "Review return type dari loadOrder",
        question:
          "Seorang rekan setim menulis `loadOrder(id, options)` untuk library yang dipakai beberapa tim. Dengan `{ full: true }`, hasilnya pesanan lengkap dengan isinya, dan kalau tidak, pesanan tanpa isinya. Return type-nya conditional type, dan function-nya butuh tiga `as` supaya diterima TypeScript. Cara memanggilnya tidak akan pernah lebih dari dua itu. Apa saranmu, dan kenapa?",
        sample:
          "Aku akan membuatnya jadi dua function, loadOrder dan loadFullOrder. Di dalam function, T belum diketahui, jadi TypeScript tidak tahu sisi mana dari syaratnya yang berlaku. Itu sebabnya ada tiga as, dan artinya kesalahan di dalamnya tidak akan ketahuan. Dengan dua function, masing-masing punya return type yang biasa, isinya diperiksa, dan namanya sudah menyebut apa yang didapat. Kalau memang harus satu function, dua overload lebih gampang dibaca daripada conditional type, tapi isinya tetap hampir tidak diperiksa. Conditional type baru sepadan kalau type-nya datang dari pemakai library, dan kamu tidak bisa mendaftarnya.",
      },
    ],
  },
  infer: {
    title: "Mengambil bagian sebuah type dengan infer",
    summary: "Memberi nama pada bagian sebuah type, lalu memakainya",
    blocks: [
      {
        title: "infer mengambil type dari dalam type lain",
        body: "Kadang type yang kamu butuhkan ada di dalam type lain, misalnya `string` di `Promise<string>`. Kamu bisa mengambilnya dengan `infer`, yang cuma bisa dipakai setelah `extends` di sebuah conditional type.\n\nDi kode ini, `Opened` menanyakan apakah `T` cocok dengan `Promise<infer V>`. `infer V` di sini artinya: type apa pun yang ada di tempat ini, namai `V`. Untuk `Promise<string>` jawabannya ya dan `V` adalah `string`, jadi itu hasilnya. `number` bukan promise, jadi hasilnya `T` itu sendiri.\n\nTypeScript sudah punya beberapa type seperti ini. `ReturnType` memberi apa yang dikembalikan sebuah function, dan `Parameters` apa yang diterimanya. `Awaited` memberi isi sebuah promise. Untuk type function `add` itu sendiri, tulis `typeof add`.",
      },
      {
        title: "Membuka promise di dalam promise",
        question: "Apa isi Name?",
        options: ["string", "Promise<string>", "never, karena tidak cocok"],
        why: "`Opened` cuma bertanya satu kali. Promise yang luar cocok, dan `V` adalah isinya: `Promise<string>`. `await` yang sebenarnya terus membuka sampai tidak ada promise yang tersisa, dan type bawaan `Awaited` juga begitu. Jadi cek dulu apakah TypeScript sudah punya type-nya sebelum menulis sendiri. `never` tidak mungkin keluar di sini, karena untuk type yang tidak cocok, `Opened` memberi `T`",
      },
      {
        title: "Ambil type satu item di sebuah halaman",
        prompt:
          "Sebuah library mengembalikan semua daftar sebagai `Page`, dan kamu butuh type satu item di dalamnya. Tulis `ItemOf<P>`. Kalau `P` sebuah `Page`, hasilnya type itemnya. Untuk type lain, hasilnya `never`",
        probes: [
          "Untuk halaman berisi angka, satu itemnya harus berupa angka",
          "Untuk halaman berisi angka, itemnya masih bisa berupa yang lain, misalnya true",
          "Untuk type yang bukan halaman, hasilnya harus never",
          "Untuk type yang bukan halaman, hasilnya harus never",
        ],
        hints: [
          "Pakai conditional type yang menanyakan apakah P cocok dengan Page. Bagian mana dari Page yang ingin kamu ketahui?",
          "Di tempat T milik Page, beri nama type-nya dengan infer",
          "Tanyakan apakah P extends Page<infer T>. Ya menghasilkan T, tidak menghasilkan never",
        ],
      },
      {
        title: "Ambil type dari sebuah function",
        prompt:
          "Library ini meng-export function `loadOrder`, tapi tidak meng-export type sebuah pesanan. Tulis type `Order`: yang kamu pegang setelah menunggu `loadOrder`. Kalau library-nya menambah field ke pesanannya, type-mu juga harus mendapat field itu",
        probes: [
          "Pesanan tanpa total masih diterima",
          "total masih menerima teks",
        ],
        again: ["Library-nya menambah field paid, dan Order tidak punya itu"],
        hints: [
          "loadOrder itu nilai, jadi pertama kamu butuh type-nya. Kamu sudah tahu kata untuk itu",
          "Dari type itu kamu maju dua kali: apa yang dikembalikan function-nya, dan apa isi promise itu. Langkah bacaan menyebut satu type untuk masing-masing",
          "Tulis Awaited yang membungkus ReturnType, dan ReturnType yang membungkus typeof loadOrder",
        ],
      },
      {
        title: "Bungkus sebuah function dan jaga type-nya",
        prompt:
          "`logged` menerima sebuah function dan mengembalikan function baru, yang juga mencetak dipanggil dengan berapa nilai. Function yang baru harus menerima type yang sama seperti yang lama, dan mengembalikan type yang sama. Function dengan overload tidak harus bisa.\n\nTulis baris pertama `logged`, sampai tanda `{`. Di function type, `...args: A` mengumpulkan semua nilai dari satu pemanggilan ke satu array, dan `A extends unknown[]` artinya `A` itu array",
        probes: [
          "Function yang baru harus mengembalikan type yang sama seperti yang lama",
          "Function yang baru menerima teks, padahal yang lama butuh angka",
          "Function yang baru bisa dipanggil tanpa nilai, padahal yang lama butuh satu",
          "Hasil function yang baru bisa dipakai sebagai teks, padahal yang lama mengembalikan angka",
        ],
        cases: ["function-nya tidak punya parameter"],
        hints: [
          "TypeScript harus mengingat dua hal dari function lamanya: apa yang masuk dan apa yang keluar. Jadi kamu butuh dua type parameter, yaitu bagian kosong di antara < dan >",
          "Kamu tidak butuh infer untuk ini. TypeScript mengisi keduanya dari function yang kamu berikan",
          "Setelah logged ada <A extends unknown[], R>. Parameter run punya type (...args: A) => R",
        ],
      },
    ],
  },
  "template-types": {
    title: "Template literal type",
    summary: "Membuat union nama yang persis dari beberapa daftar pendek",
    blocks: [
      {
        title: "Sebuah template bisa membuat union nama",
        body: 'Kamu sudah kenal template string: teks di antara backtick, dengan tempat untuk sebuah nilai. Type juga bisa ditulis seperti itu. Namanya template literal type, dan di tempat kosongnya ditulis type lain.\n\nDi kode ini, `Size` punya dua pilihan. Template di `Cup` menaruh masing-masing di belakang `cup-`, jadi `Cup` adalah union `"cup-small" | "cup-large"`. Dengan dua union di satu template, kamu mendapat semua kombinasinya. Misalnya, 2 ukuran dan 3 warna menghasilkan 2 × 3 = 6 nama.\n\nJadi daftarnya tidak perlu ditulis semua, dan TypeScript tetap tahu tiap nama dengan persis. Itu sebabnya salah ketik `"cup-smal"` jadi error.',
        code: 'type Size = "small" | "large"\n\ntype Cup = `cup-${Size}`\n// "cup-small" | "cup-large"\n\nconst mine: Cup = "cup-small" // aman\nconst oops: Cup = "cup-smal" // error',
      },
      {
        title: "Tulis type untuk nama jarak",
        prompt:
          "Sebuah library desain menerima nama seperti `m-2` dan `p-4` sebagai teks. Nama yang salah ketik tidak berpengaruh apa-apa, dan tidak ada yang mendapat error. Tulis type `Space`: pertama huruf m atau p, lalu tanda hubung, lalu 1, 2, atau 4. Teks lain harus jadi error",
        probes: [
          "Keenam namanya harus diterima, dari m-1 sampai p-4",
          "m-3 masih diterima, padahal 3 bukan salah satu angkanya",
          "x-2 masih diterima, padahal harus diawali m atau p",
          "m2 masih diterima, tanpa tanda hubung",
        ],
        hints: [
          "Ada dua pilihan, dengan tanda hubung di tengahnya. Kamu bisa menulis keenam namanya, tapi kalau angkanya tambah satu, jadi delapan",
          "Di template literal type, tiap tempat kosong bisa berisi union",
          'Di antara backtick, tulis ${"m" | "p"}, lalu tanda hubung, lalu ${1 | 2 | 4}',
        ],
      },
      {
        title: "Type untuk semua kode PIN",
        question:
          "Ada yang menulis type ini untuk kode PIN lima angka. Apa yang terjadi?",
        options: [
          "Error: union-nya terlalu besar",
          "Bisa, karena type tidak memakan apa-apa",
          "Bisa, tapi halamannya jadi lebih lambat",
        ],
        why: "TypeScript menulis semua kombinasinya. Untuk lima angka, itu 10 × 10 × 10 × 10 × 10 = 100.000 teks, dan itu terlalu banyak untuk satu union. Empat angka masih bisa, tapi 10.000 teks itu membuat editormu lambat. Halamannya tidak ikut lambat, karena type sudah hilang waktu kodenya jalan. Untuk teks seperti ini, cek sekali waktu kodenya jalan",
      },
      {
        title: "Memberi field nama baru di mapped type",
        body: "Di mapped type, tiap field bisa diberi nama baru. Tulis `as` setelah nama-namanya, lalu nama barunya, sering kali berupa template. `Capitalize` membuat huruf pertama sebuah teks jadi huruf besar, jadi `name` berubah jadi `Name`, dan template-nya membuat `getName` dari itu.\n\nSetelah titik dua ada type untuk field yang baru: function tanpa parameter yang mengembalikan `T[K]`. Untuk `name`, itu string.\n\nAda satu masalah: nama field juga bisa berupa angka, dan `Capitalize` cuma menerima teks. `&` menggabungkan dua type, dan sebuah nilai harus cocok dengan keduanya. Jadi `keyof T & string` cuma menyimpan nama yang berupa teks.",
      },
      {
        title: "Tulis listener untuk sebuah form",
        prompt:
          "Kalau sebuah field di form berubah, ada function yang dipanggil dengan nilai barunya. Untuk field `name`, function itu bernama `onNameChange`. Tulis `Listeners<T>`, dengan function seperti itu untuk tiap field di `T`. Yang tidak dibutuhkan boleh tidak ditulis. Itu sebabnya baris-baris terakhir memanggilnya dengan `?.`, yang tidak melakukan apa-apa kalau function-nya tidak ada",
        probes: [
          "Nama yang tidak ada, onAgeChanged, masih diterima",
          "Function untuk name tidak tahu bahwa yang diterimanya teks",
          "Harus bisa dipakai untuk form apa pun, juga yang cuma punya city",
          "Nama lamanya masih diterima, misalnya name dan bukan onNameChange",
        ],
        hints: [
          "Ada tiga yang beda dari form-nya: nama tiap field, type nilainya, dan bahwa field itu boleh tidak ditulis",
          "Getters di langkah bacaan disusun dengan cara yang sama. Function di sana mengembalikan nilainya, sedangkan punyamu menerima nilai itu sebagai parameter",
          "[K in keyof T & string as `on${Capitalize<K>}Change`]?: lalu function yang menerima T[K]",
        ],
      },
      {
        title: "Kapan membuat nama dengan template",
        question:
          "Template membuat nama yang tidak tertulis di mana pun. Kalau rekan setim mencari `onNameChange` di seluruh proyek, yang ketemu cuma tempat memanggilnya, bukan tempat membuatnya. Apa yang kamu pilih untuk masing-masing?",
        groups: ["Pakai template", "Tulis sendiri", "Cek saat jalan"],
        items: [
          {
            text: "Function untuk tiap field, di library form yang tidak tahu form-nya seperti apa",
            why: "Kamu tidak tahu field-nya dari awal, jadi namanya tidak bisa didaftar",
          },
          {
            text: "Tiga function di satu halaman pengaturan",
            why: "Itu cuma tiga baris, dan yang mencari sebuah nama langsung menemukan tempat membuatnya",
          },
          {
            text: "Nomor telepon dengan kode negara",
            why: "Terlalu banyak untuk didaftar. Lihat teksnya sekali, waktu datanya masuk",
          },
          {
            text: "Nama jarak seperti `m-2`, dengan dua huruf dan delapan ukuran",
            why: "Dua daftar pendek menghasilkan 2 × 8 = 16 nama, dan salah ketik di nama mana pun jadi error",
          },
          {
            text: "Alamat email. Ada yang mengusulkan type `${string}@${string}`",
            why: "Type itu juga menerima `@` saja. Kelihatannya aman, tapi hampir tidak ada artinya",
          },
          {
            text: "Dua event, `saved` dan `deleted`, yang didengarkan separuh kodenya",
            why: "Cuma ada dua, dan banyak orang yang membaca dan mencarinya",
          },
        ],
        hint: "Apakah semua namanya bisa didaftar, ada berapa, dan apakah nanti ada yang mau mencarinya?",
      },
    ],
  },
  "recursive-types": {
    title: "Type rekursif",
    summary:
      "Menulis type untuk hal yang berisi hal serupa, dan tahu kapan berhenti",
    blocks: [
      {
        title: "Sebuah type bisa memakai namanya sendiri",
        body: 'Sebuah komentar punya balasan, dan tiap balasan juga komentar. Jadi di type `Comment`, field `replies` adalah `Comment[]`. Type yang memakai namanya sendiri disebut type rekursif.\n\nConditional type juga bisa begitu. `Words` memotong sebuah teks dengan `infer`: `First` adalah yang ada sebelum spasi pertama, dan `Rest` semua yang ada di belakangnya. Lalu `Words` dipakai lagi untuk `Rest`. Untuk `"tea and cake"`, putaran pertama menemukan `"tea"` dan putaran kedua menemukan `"and"`. Setelah itu tinggal `"cake"`, tanpa spasi, jadi berhenti.\n\nTiap putaran harus menyisakan teks yang lebih pendek dari sebelumnya. Kalau tidak, putarannya tidak pernah selesai, dan TypeScript memberi error.',
      },
      {
        title: "Tulis type untuk sebuah folder",
        prompt:
          "Tulis type `Folder`. Sebuah folder punya `name`, dan `inside`, yaitu array berisi file dan folder lain dengan urutan bebas. File cuma berupa teks: namanya. Folder boleh sedalam apa pun",
        probes: [
          "Folder di dalam folder di dalam folder harus diterima",
          "Tiga folder ke dalam, angka masih diterima sebagai file",
          "Folder di dalam folder lain masih diterima tanpa inside",
          "Nama folder masih bisa berupa angka",
          "Folder tanpa name masih diterima",
        ],
        hints: [
          "Ada dua jenis hal yang bisa ada di array-nya. Yang satu teks, yang satu lagi type yang sedang kamu tulis",
          "Untuk array berisi union, taruh kurung di sekeliling union-nya, dan kurung siku di belakangnya",
          "inside berisi (string | Folder)[]",
        ],
      },
      {
        title: "Potong sebuah key jadi bagian-bagiannya",
        prompt:
          "Terjemahan punya key seperti `cart.empty.title`. Tulis `Parts<K>`, union dari semua bagian di antara titik-titiknya, berapa pun jumlahnya. Key tanpa titik adalah satu bagian",
        probes: [
          "Untuk a.b.c.d, keempat bagiannya harus diterima",
          "b.c masih jadi satu bagian. Yang ada di belakang titik pertama harus dipotong lagi",
          "Teks yang tidak ada di key-nya masih diterima",
        ],
        hints: [
          "Ambil bagian sebelum titik pertama. Setelah itu, hal yang sama harus terjadi pada semua yang ada di belakangnya",
          "Words di langkah bacaan melakukan ini untuk spasi. Apa yang harus diubah untuk titik?",
          "Tanyakan apakah K extends `${infer First}.${infer Rest}`. Kalau ya, hasilnya First | Parts<Rest>, kalau tidak, K",
        ],
      },
      {
        title: "Type array dengan 5.000 item",
        question:
          '`Repeat` membuat type array dengan tepat `N` item. Mulainya dari array kosong, `All = []`, dan tiap putaran menambah satu item. Baris terakhirnya menghasilkan error "excessively deep and possibly infinite". Apa yang salah?',
        options: [
          "Type array tidak bisa punya lebih dari 1.000 item",
          "Tiap item butuh satu putaran, dan TypeScript berhenti di sekitar 1.000",
          "Repeat tidak pernah sampai ke N, jadi putarannya tidak pernah selesai",
        ],
        why: "`Repeat` sudah benar, tapi 5.000 putaran itu terlalu banyak. TypeScript tidak bisa tahu apakah type rekursif akan selesai, jadi ada batasnya. Untuk `Parts` batasnya lebih rendah, sekitar 50, karena `First` masih harus ditambahkan setelah tiap putaran. Error ini muncul di kode orang yang memakai library-mu. Sering kali `string[]` biasa lebih baik, dengan pengecekan `length` waktu kodenya jalan",
        code: 'type Repeat<\n  T,\n  N extends number,\n  All extends T[] = [],\n> = All["length"] extends N\n  ? All\n  : Repeat<T, N, [...All, T]>\n\ntype Year = Repeat<string, 365> // aman\ntype Rows = Repeat<string, 5000>',
      },
      {
        title: "Sejauh mana sebuah type perlu dibuat",
        question:
          "Haruskah type di sebuah library menjelaskan ini sampai lengkap, atau lebih baik yang lebih sederhana?",
        groups: ["Sampai lengkap", "Sederhana saja"],
        items: [
          {
            text: "Menu yang bisa berisi menu lain, sedalam yang orang mau",
            why: "Menunya sendiri memang tersusun begitu, dan type-nya cuma tiga baris",
          },
          {
            text: "Mencari tahu kolom hasil sebuah query, dengan membaca teksnya di sebuah type",
            why: "Satu koma lebih saja sudah merusaknya, dengan error yang tidak dimengerti siapa pun. Alat yang menuliskan type-nya lebih cocok",
          },
          {
            text: "Nama-nama di alamat seperti `/users/:id`, paling banyak beberapa",
            why: "Teksnya pendek, jadi putarannya sedikit. Kesalahannya juga langsung muncul di tempat memanggilnya",
          },
          {
            text: "Array yang harus berisi tepat 5.000 item",
            why: "Itu butuh 5.000 putaran, padahal satu `if` bisa mengeceknya waktu kodenya jalan",
          },
          {
            text: "Semua jalur ke dalam object sebesar apa pun, seperti `a.b.c.d`",
            why: "Untuk contoh kecil bisa. Untuk object besar, TypeScript menulis semua jalurnya, dan editornya jadi lambat",
          },
        ],
        hint: "Bisa sampai berapa putaran, dan error apa yang dilihat orang kalau ada yang salah?",
      },
    ],
  },
  inference: {
    title: "Biarkan TypeScript mengisi type-nya",
    summary:
      "Menulis generic yang mencari tahu type-nya dari apa yang diberikan",
    blocks: [
      {
        title: "Type parameter harus menghubungkan dua hal",
        body: "Di library yang bagus, TypeScript mencari tahu type-nya dari apa yang diberikan orang. Ini disebut inference. Untuk itu, type parameter (bagian kosong di antara `<` dan `>`, misalnya `T`) harus menghubungkan dua hal, contohnya yang masuk dengan yang keluar.\n\nDi `last`, `T` ada di type array-nya dan juga di return type-nya. Jadi array berisi string menghasilkan string. (`list.at(-1)` membaca item terakhir, dan menghasilkan `undefined` untuk array kosong.)\n\nDi `count`, `T` cuma ada di satu tempat, jadi tidak menghubungkan apa pun. `size` melakukan hal yang sama tanpa `T`, dan lebih gampang dibaca. Kalau kamu melihat `T` seperti itu, hapus saja, atau cari tahu apa yang disembunyikannya.",
        code: "// T menghubungkan daftar dan hasil\nfunction last<T>(\n  list: T[]\n): T | undefined {\n  return list.at(-1)\n}\n\n// T muncul sekali, tidak ada gunanya\nfunction count<T>(list: T[]): number {\n  return list.length\n}\n\n// Sama saja, dan lebih gampang dibaca\nfunction size(list: unknown[]): number {\n  return list.length\n}",
      },
      {
        title: "T yang cuma ada di hasilnya",
        question:
          "Di `parse`, `T` cuma ada di satu tempat: return type-nya. Apa gunanya?",
        options: [
          "Mengecek apakah teksnya berisi Order",
          "Tidak ada, karena TypeScript tidak menerima kode ini",
          "Sama seperti as yang tidak kelihatan, dan kode ini crash",
        ],
        why: "Tidak ada yang menghubungkan `T` dengan teksnya, jadi `T` adalah apa pun yang ditulis pemanggilnya. `JSON.parse` mengembalikan `any`, dan TypeScript menerima itu untuk semua type. Padahal field di teksnya `totl`, jadi `order.total` isinya `undefined`, dan itu tidak punya `toFixed`. Dengan `as`, setidaknya kelihatan bahwa tidak ada yang mengecek. Library sungguhan juga punya function seperti ini, jadi waspadai `T` yang cuma ada di hasilnya",
      },
      {
        title: "Hubungkan T dengan sebuah pengecekan",
        prompt:
          "Tulis `parse` yang `T`-nya memang menghubungkan dua hal. Function ini menerima teks berisi JSON, dan `check`, type guard untuk `T`, seperti `isOrder` untuk `Order`. Kalau pengecekannya mengembalikan `true`, kembalikan datanya sebagai `T`. Kalau tidak, kembalikan `undefined`",
        probes: [
          "TypeScript harus tahu sendiri bahwa hasilnya Order",
          "parse harus menerima guard untuk type apa pun, bukan cuma untuk Order",
          "TypeScript tidak memperingatkan bahwa hasilnya bisa undefined",
          "Type hasilnya tidak terhubung dengan pengecekannya",
          "parse masih bisa dipanggil tanpa pengecekan",
          "Function yang cuma mengembalikan true atau false masih diterima. Harus berupa type guard",
        ],
        cases: ["teksnya berisi array angka"],
        hints: [
          "Sekarang T harus ada di dua tempat: di type check, dan di return type-nya",
          'Type sebuah guard mirip function type. Di tempat return type-nya tertulis "data is T"',
          'check menerima data, sebuah unknown, dan hasilnya "data is T". Simpan hasil JSON.parse di sebuah unknown, dan kembalikan cuma kalau check menjawab ya',
        ],
      },
      {
        title: "Terima pilihan awal yang ada di daftar saja",
        prompt:
          'Di library sebuah toko, TypeScript menerima `select(["small", "large"], "huge")`, karena huge ikut dipakai untuk mengisi `T`.\n\nTulis baris pertama `select`, sampai tanda `{`. Function ini menerima `options`, array berisi `T`, dan `start`, salah satu pilihan itu. Kamu butuh dua hal baru. Dengan `T extends string`, TypeScript mengingat teks persisnya, bukan cuma bahwa itu teks. Dan dengan `NoInfer<T>`, sebuah nilai harus cocok dengan `T`, tapi tidak dipakai untuk mengisi `T`',
        probes: [
          "huge masih diterima sebagai pilihan awal, padahal tidak ada di daftarnya",
          "Hasilnya tidak tahu lagi pilihannya apa saja",
          "start di hasilnya bisa dipakai sebagai angka, jadi type-nya terlalu longgar",
          "select masih menerima pilihan yang bukan teks",
        ],
        cases: ["pilihannya warna"],
        hints: [
          "Sekarang TypeScript mengisi T dari kedua parameter. Harusnya cuma dari options",
          "Soalnya menyebut dua hal baru. Yang satu ditulis tepat setelah nama function, yang satu lagi jadi type untuk start",
          "Setelah select ada <T extends string>. options berupa T[], dan start berupa NoInfer<T>",
        ],
      },
      {
        title: "Fokus ke field yang tidak ada",
        question:
          '`focus` harusnya cuma menerima nama field yang ada di form. Kenapa TypeScript menerima `"emial"`?',
        options: [
          "Di dalam object, TypeScript cuma mengingat bahwa name itu string",
          "T[number] cuma melihat panjang array-nya",
          "Constraint-nya bilang name itu string, jadi tidak bisa lebih persis dari itu",
        ],
        why: 'Teks di dalam object masih bisa berubah nanti, jadi TypeScript memberi `name` type `string`. Kalau kamu menulis `<const T extends readonly { name: string }[]>`, TypeScript membaca apa yang diberikan orang seolah ada `as const` di belakangnya. Dengan begitu satu-satunya nama adalah `"email"`, dan `"emial"` jadi error. Pemakai library-mu tidak perlu mengubah apa pun',
      },
      {
        title: "Type parameter mana yang berguna",
        question:
          "Apakah type parameter di function type ini menghubungkan dua hal, atau bisa dihapus saja?",
        groups: ["Menghubungkan", "Hapus saja"],
        items: [
          {
            text: "`<T>(list: T[], item: T) => boolean`",
            why: "`list` dan `item` harus cocok satu sama lain. Di array berisi angka, kamu tidak bisa mencari teks",
          },
          {
            text: "`<T extends string>(name: T) => void`",
            why: "`T` cuma ada di satu tempat. Kalau diganti `string`, yang diterima dan ditolak tetap sama",
          },
          {
            text: "`<T, K extends keyof T>(thing: T, key: K) => T[K]`",
            why: "`thing` menentukan key mana yang boleh dipakai, dan `key` menentukan type yang keluar",
          },
          {
            text: "`<T>(key: string) => T`",
            why: "`T` cuma ada di hasilnya, jadi tidak ada yang mengeceknya. Kalau ditulis `unknown`, orang bisa melihat itu",
          },
          {
            text: "`<T>(run: () => T) => T`",
            why: "Apa yang dikembalikan `run`, itu juga yang kamu dapat",
          },
          {
            text: "`<T>(items: T[]) => void`",
            why: "`T` cuma ada di satu tempat, dan tidak ada yang keluar. `unknown[]` menerima array yang sama",
          },
        ],
        hint: "Di berapa tempat tiap type parameter dipakai, tanpa menghitung bagian di antara `<` dan `>`?",
      },
    ],
  },
  variance: {
    title: "Variance",
    summary:
      "Mencari tahu kapan sebuah function type cocok di tempat function type lain",
    blocks: [
      {
        title: "Untuk parameter, arah kecocokannya terbalik",
        body: "Setiap `Cat` adalah `Animal`, karena sama-sama punya `name`. Jadi di tempat yang butuh `Animal`, `Cat` cocok. Untuk parameter sebuah function, arahnya terbalik.\n\n`Vet<T>` adalah function yang menerima pasien dengan type `T`. `Vet<Cat>` bisa membaca `indoor`, yang cuma dimiliki kucing. Jadi itu tidak cocok di tempat yang butuh `Vet<Animal>`: di sana yang datang bisa juga anjing. `Vet<Animal>` cuma memakai apa yang dimiliki semua hewan, jadi itu cocok di tempat yang butuh `Vet<Cat>`. Aturan ini disebut variance.\n\nDi gambar ini, papannya adalah type yang dibutuhkan. Budi adalah `Vet<Cat>`, dan Citra adalah `Vet<Animal>`.",
        code: "type Animal = { name: string }\ntype Cat = {\n  name: string\n  indoor: boolean\n}\n\ntype Vet<T> = (patient: T) => void\n\nfunction hire(\n  cats: Vet<Cat>,\n  all: Vet<Animal>\n) {\n  const a: Vet<Cat> = all // aman\n  const b: Vet<Animal> = cats // error\n}",
      },
      {
        title: "Apakah type pertama bisa menggantikan yang kedua",
        question:
          "Setiap `Cat` adalah `Animal`. Kamu punya type yang pertama, dan yang dibutuhkan type yang kedua. Apakah TypeScript menerimanya?",
        groups: ["Cocok", "Error"],
        items: [
          {
            text: "`() => Cat`, padahal yang dibutuhkan `() => Animal`",
            why: "Yang dikembalikan kucing, dan setiap kucing itu hewan",
          },
          {
            text: "`(cat: Cat) => void`, padahal yang dibutuhkan `(animal: Animal) => void`",
            why: "Di sini function ini bisa menerima anjing, lalu membaca `indoor` dari situ",
          },
          {
            text: "`Promise<Cat>`, padahal yang dibutuhkan `Promise<Animal>`",
            why: "Promise cuma memberimu sebuah nilai, seperti return sebuah function. Dan nilai itu kucing",
          },
          {
            text: "`(animal: Animal) => void`, padahal yang dibutuhkan `(cat: Cat) => void`",
            why: "Di sini yang diterimanya cuma kucing, dan function ini bisa menangani semua hewan",
          },
          {
            text: "`() => Animal`, padahal yang dibutuhkan `() => Cat`",
            why: "Yang dikembalikan bisa saja anjing, lalu ada yang membaca `indoor` dari situ",
          },
        ],
        hint: "Bayangkan seekor anjing. Bisakah anjing itu sampai ke function atau orang yang mengharapkan kucing?",
      },
      {
        title: "Array kucing dipakai sebagai array hewan",
        question: "Apa kata TypeScript soal kode ini?",
        options: [
          "Tidak ada, dan sekarang ada anjing di array kucing",
          "Error: Cat[] itu bukan Animal[]",
          "Error: Rex tidak punya indoor",
        ],
        why: "`animals` dan `cats` adalah array yang sama. Kalau kamu cuma mengambil hewan dari situ, itu aman, karena setiap kucing itu hewan. Tapi kamu juga bisa memasukkan anjing. TypeScript tetap membolehkannya, karena praktis dan biasanya tidak bermasalah. Kalau library-mu cuma membaca sebuah array, minta `readonly Animal[]`. Dengan begitu kodemu tidak bisa push ke situ, dan orang juga bisa memberikan array dengan `as const`",
      },
      {
        title: "Tulis listener dengan type yang ketat",
        prompt:
          "Type ini tadinya `{ handle(event: T): void }`. Akibatnya, TypeScript menerima listener yang cuma mengenal event paid di tempat semua event dikirim. Untuk method yang ditulis seperti ini, parameternya tidak diperiksa dengan ketat. Untuk field yang berisi function, parameternya diperiksa. Tulis `Listener<T>` dengan `handle` sebagai field seperti itu. Function-nya menerima event dengan type `T`, dan hasilnya tidak dipakai siapa pun",
        probes: [
          "Listener yang cuma mengenal event paid masih diterima di tempat semua event dikirim",
          "Harus bisa dipakai untuk type apa pun, bukan cuma AppEvent",
          "Listener untuk semua event harus diterima di tempat yang cuma mengirim event paid",
        ],
        hints: [
          "Type lamanya menulis handle seperti sebuah method. Kamu mau field biasa, dengan function type sebagai type-nya",
          "Di sebuah field, titik dua ditulis tepat setelah namanya. Di belakangnya ada function type, dengan panah",
          "Tulis handle, titik dua, lalu function type. Parameternya event, sebuah T, dan hasilnya void",
        ],
      },
      {
        title: "Listener yang cuma mengenal event paid",
        question:
          "Sebuah library memanggil semua listener dengan semua event. Seorang rekan setim memberinya `(event: PaidEvent) => showTotal(event.amount)`. TypeScript menolaknya, jadi dia menulis `as any` di belakangnya, dan waktu dicoba kodenya jalan. Kenapa TypeScript menolaknya, apa yang akan salah, dan apa yang harusnya dia tulis?",
        sample:
          'Ditolak karena library-nya tidak cuma mengirim event paid. Dia berjanji memanggil function-mu dengan semua event, sedangkan punyamu cuma bisa menerima satu jenis. Di percobaan tadi yang datang cuma event paid, jadi kelihatannya baik-baik saja. Begitu event sent pertama datang, event.amount isinya undefined dan halamannya menampilkan total yang salah. Terima AppEvent dan cek event.kind dulu: kalau paid, baru tampilkan totalnya. Lebih bagus lagi kalau library-nya membolehkanmu menyebut jenis yang kamu mau, seperti on("paid", ...), karena function-nya jadi cuma menerima itu.',
      },
    ],
  },
  branding: {
    title: "Branded type",
    summary: "Membedakan id, walaupun semuanya berupa teks",
    blocks: [
      {
        title: "Brand membuat dua type yang sama jadi berbeda",
        body: "TypeScript membandingkan type dari bentuknya, bukan dari namanya. Id user dan id pesanan sama-sama teks, jadi yang satu diterima di tempat yang lain. Branded type mencegah itu. Dengan `&`, kamu menambahkan field yang cuma ada di type-nya.\n\nDi kode ini, `Meters` adalah angka dengan field tambahan `brand`. Angka biasa tidak punya field itu, jadi `run(5)` error. Function `meters` adalah satu-satunya tempat yang membuat `Meters`, dengan `as`.\n\nDi gambar ini, kuncinya adalah id. Bentuknya sama, jadi kunci yang salah pun bisa membuka lokernya. Gantungan di kunci itu adalah brand-nya.",
        code: 'type Meters = number & {\n  readonly brand: "Meters"\n}\n\n// Satu-satunya tempat as boleh dipakai\nconst meters = (n: number) =>\n  n as Meters\n\nfunction run(distance: Meters) {\n  console.log(distance * 2)\n}\nrun(meters(5)) // 10\nrun(5) // error',
      },
      {
        title: "Memanggil cancel dengan dua id",
        question: "Apa kata TypeScript soal baris terakhir?",
        options: [
          "Error: OrderId itu bukan UserId",
          "Tidak ada masalah, karena keduanya cuma string",
          "Error: nama variabelnya tidak sama",
        ],
        why: "`type UserId = string` cuma memberi `string` nama kedua. Itu tidak membuat type baru. Jadi buat TypeScript, kedua id dan kedua parameternya adalah `string`, dan urutan apa pun diterima. Nama-nama itu cuma membantu orang yang membaca kodenya",
        code: 'type UserId = string\ntype OrderId = string\n\nfunction cancel(\n  user: UserId,\n  order: OrderId\n) {\n  // Membatalkan pesanan\n}\n\nconst user: UserId = "u-1"\nconst order: OrderId = "o-7"\ncancel(order, user)',
      },
      {
        title: "Tulis satu type untuk semua brand",
        prompt:
          "Tulis `Brand<T, Name>`, supaya kedua type di bawahnya bisa dipakai. Isinya `T` dengan satu field tambahan, dan `Name` ada di field itu. Id tetap bisa dipakai sebagai teks biasa, tapi teks biasa tidak diterima sebagai id",
        probes: [
          "Kedua id itu masih bisa tertukar",
          "Teks biasa masih diterima sebagai id",
          "Teks UserId sekarang diterima sebagai id. Namanya harus ada di dalam sebuah field",
          "Sebuah id harus diterima di tempat yang butuh teks",
          "Harus bisa dipakai untuk angka juga, bukan cuma untuk teks",
        ],
        hints: [
          "Type yang baru butuh semua yang dimiliki T, ditambah sesuatu yang tidak dimiliki teks biasa",
          "Dengan &, kamu menggabungkan dua type jadi satu yang punya keduanya. Meters di langkah bacaan melakukan ini untuk satu nama",
          "Tulis T, lalu &, lalu type object dengan satu field readonly yang berisi Name",
        ],
      },
      {
        title: "Cek teksnya sebelum jadi id",
        prompt:
          "Setiap id user diawali huruf u dan tanda hubung. Tulis `toUserId`. Function ini menerima teks apa pun, dan mengembalikannya sebagai `UserId` kalau awalannya begitu. Kalau tidak, kembalikan `undefined`. Method `startsWith` memberi tahu apakah sebuah teks diawali teks lain",
        probes: [
          "TypeScript tidak memperingatkan bahwa hasilnya bisa undefined",
          "Hasilnya bisa dipakai sebagai angka, jadi type-nya terlalu longgar",
        ],
        cases: ["teksnya kosong, ada u- di tengah, atau tanpa tanda hubung"],
        hints: [
          "Cek dulu teksnya, baru jadikan UserId. Apa yang dikembalikan kalau pengecekannya gagal?",
          "Di sini as memang tepat, karena teksnya baru saja kamu cek",
          "Kalau awalannya cocok, return teksnya dengan as UserId. Kalau tidak, return undefined",
        ],
      },
      {
        title: "Mengirim id dengan brand ke server",
        question:
          "Kode ini mengubah object berisi id dengan brand jadi JSON untuk sebuah server. Apa isinya?",
        options: [
          '{"id":{"brand":"UserId"}}',
          '{"id":"u-1","brand":"UserId"}',
          '{"id":"u-1"}',
        ],
        why: "Brand cuma ada di type-nya. Waktu kodenya jalan, `id` itu teks biasa, jadi brand tidak memakan apa-apa. Artinya id yang kembali dari server juga tidak punya brand. Cek di tempat id itu masuk, lalu beri brand lagi. Library sering memakai `unique symbol` sebagai nama field-nya, supaya tidak ada yang bisa mencoba membacanya",
      },
      {
        title: "Kapan memakai branded type",
        question:
          "Dua id sempat tertukar, dan sekarang seorang rekan setim mau memberi brand ke semua teks. Tapi itu artinya semua nilai harus lewat function yang mengecek dan menambahkan brand-nya, di test juga. Di mana itu sepadan?",
        groups: ["Beri brand", "Biarkan polos"],
        items: [
          {
            text: "Rekening asal uang dan id pelanggan, bersebelahan di satu pemanggilan",
            why: "Keduanya teks, dan kalau tertukar, uang sungguhan masuk ke tempat yang salah",
          },
          {
            text: "Kota di halaman profil",
            why: "Di sebelahnya tidak ada nilai yang bisa tertukar, dan kesalahannya langsung kelihatan",
          },
          {
            text: "Harga dalam sen, di sebelah kode yang menghitung dalam euro",
            why: "Keduanya angka, dan harga yang 100 kali terlalu tinggi tetap kelihatan seperti angka biasa",
          },
          {
            text: "Dua parameter di satu function, `width` dan `height`, dipanggil dari tiga tempat",
            why: "Pakai satu object berisi kedua namanya. Dengan begitu keduanya susah tertukar, dan kamu tidak butuh apa-apa lagi",
          },
          {
            text: "Teks yang sudah dibersihkan, dan boleh tampil di halaman sebagai HTML",
            why: "Teks yang belum dibersihkan kelihatan sama, dan meloloskan penyerang. Cuma function yang membersihkannya yang boleh menyebutnya aman",
          },
        ],
        hint: "Bisakah nilai lain masuk ke tempatnya karena salah, dan apakah itu merugikan tanpa ada yang sadar?",
      },
    ],
  },
  "type-tests": {
    title: "Menguji type buatanmu",
    summary: "Menyadari kalau type-mu tidak lagi menolak kesalahan",
    blocks: [
      {
        title: "Menguji bahwa kode yang salah tetap error",
        body: 'Kalau sebuah type di library-mu tidak sengaja berubah jadi `any`, semua kode yang memakainya diterima, termasuk yang salah. Tidak ada yang mendapat error, jadi tidak ada yang sadar. Itu sebabnya type juga perlu diuji, dengan kode yang harus error.\n\nTulis `// @ts-expect-error` di atas baris yang harus salah. Di kode ini, `add("2", 3)` memang salah, jadi TypeScript tidak melaporkan apa pun. Kalau suatu hari baris itu diterima, TypeScript memberi error di komentarnya. Baris `sum` menguji kebalikannya: kode yang benar harus diterima.\n\nTest ini cuma bekerja kalau TypeScript memeriksa file-mu, dengan perintah `tsc`. Jadi jalankan itu untuk tiap perubahan.',
        code: 'function add(a: number, b: number) {\n  return a + b\n}\n\n// Harus jalan\nconst sum: number = add(2, 3)\n\n// @ts-expect-error teks bukan angka\nadd("2", 3)',
      },
      {
        title: "Cari test yang menyadari any",
        question:
          "Ada yang mengubah `first`, dan sekarang hasilnya `any`. Kedua test di bawahnya tetap lolos. Test tambahan mana yang bisa menemukan kesalahan ini?",
        options: [
          'const c: string = first(["Budi"])',
          '@ts-expect-error di atas const c: number = first(["Budi"])',
          'if (first(["Ana"]) !== "Ana") throw new Error("wrong")',
        ],
        why: '`any` diterima di mana saja, jadi baris yang harus jalan tetap jalan. `any` cuma ketahuan lewat baris yang harus ditolak. Di sini `first(["Budi"])` berupa teks, jadi menyimpannya di `number` harusnya error. Dengan `any`, baris itu diterima, dan komentar di atasnya yang jadi error. Tulis test seperti ini untuk function yang dipakai banyak orang, karena tiap test juga harus dirawat',
      },
      {
        title: "Tulis test type untuk first",
        prompt:
          "Tulis test type yang menemukan dua kesalahan di `first`. Kesalahan pertama: hasilnya `any`. Yang kedua: return type-nya tidak lagi menunjukkan bahwa array bisa kosong. Satu atau dua baris yang harus error sudah cukup, masing-masing dengan komentar di atasnya. Baris ini juga ikut jalan, jadi simpan saja hasilnya di variabel, dan jangan memanggil apa pun dari situ",
        again: [
          "first sekarang mengembalikan any, dan test-mu tidak menyadarinya",
          "Return type first tidak lagi menunjukkan bahwa array bisa kosong, dan test-mu tidak menyadarinya",
        ],
        hints: [
          "Apa yang harus ditolak TypeScript dengan hasil first? Pikirkan satu baris untuk tiap kesalahan",
          "names adalah array berisi teks. Simpan hasilnya di variabel dengan type yang salah, dan di variabel yang tidak menerima undefined",
          "Tulis // @ts-expect-error di atas kedua baris. Yang satu menyimpan first(names) di number | undefined, yang lain di string",
        ],
      },
      {
        title: "Pilih antara test type dan menjalankan kodenya",
        question:
          "Test mana yang menemukan kesalahan ini: yang memeriksa type-nya, atau yang menjalankan kodenya?",
        groups: ["Test type", "Dijalankan"],
        items: [
          {
            text: "`last` mengembalikan item pertama, bukan yang terakhir",
            why: "Kedua item punya type yang sama. Kesalahannya baru kelihatan dari nilai yang keluar",
          },
          {
            text: "`get` menerima nama field yang salah ketik",
            why: "Tulis baris dengan salah ketik yang harus ditolak",
          },
          {
            text: "Setelah update, editor semua orang berhenti menyarankan pilihannya",
            why: "Di suatu tempat, pilihan yang persis berubah jadi teks biasa. Semua nilainya masih benar",
          },
          {
            text: "`parse` crash saat menerima teks yang bukan JSON",
            why: "Buat TypeScript, keduanya cuma teks. Isinya baru berpengaruh waktu kodenya dipakai",
          },
          {
            text: "`isOrder` menjawab ya untuk pesanan tanpa total",
            why: "TypeScript percaya pada semua type guard. Kamu harus mencobanya dengan data yang salah",
          },
        ],
        hint: "Apakah nilainya yang salah, atau cuma yang diketahui TypeScript soal nilai itu?",
      },
      {
        title: "Yang dibuktikan test type yang lolos",
        question:
          "Test ini lolos. Apakah itu membuktikan bahwa `total` tidak bisa berupa teks?",
        options: [
          "Tidak, baris itu juga salah karena id tidak ada",
          "Ya, ada error, dan cuma itu yang diminta komentarnya",
          "Tidak, @ts-expect-error mematikan pengecekannya",
        ],
        why: 'Komentar itu menerima error apa pun di baris berikutnya, termasuk yang tidak kamu maksud. Kalau suatu hari `total` menerima teks, test ini tetap lolos, karena `id` tidak ada. Jadi tulis baris dengan satu kesalahan saja, seperti `{ id: 1, total: "40" }`. Alat untuk test type, seperti tsd dan Vitest, juga bisa mengecek apakah sebuah type persis benar',
        code: 'type Order = {\n  id: number\n  total: number\n}\n\n// @ts-expect-error total itu angka\nconst order: Order = { total: "40" }',
      },
    ],
  },
  "public-types": {
    title: "Mengubah type tanpa merusak proyek lain",
    summary: "Mengetahui perubahan mana yang aman untuk type sebuah library",
    blocks: [
      {
        title: "Proyek lain bergantung pada type-mu",
        body: "Kalau kamu merilis sebuah library, TypeScript memeriksa proyek lain dengan type di dalamnya. Jadi waktu kamu mengubah sebuah type, kode mereka bisa tiba-tiba error, walaupun sebenarnya masih bisa jalan.\n\nAda dua jenis perubahan yang aman. Function-mu boleh meminta lebih sedikit dari sebelumnya, atau memberi lebih banyak. Di kode ini, versi 2 juga memberi `paid`. Proyek yang sudah ada tidak membaca field itu, jadi tidak ada yang berubah untuk mereka.\n\nKebalikannya merusak proyek. Kalau function-mu meminta lebih banyak, pemanggilan mereka jadi kurang lengkap. Kalau janjinya berkurang, kode mereka memakai sesuatu yang mungkin tidak ada. Perubahan seperti itu butuh versi major baru. Itu angka yang pertama, jadi 1.4 jadi 2.0.",
        code: "type Order = {\n  id: string\n  total: number\n}\n\n// Versi 1\ntype Load1 = (id: string) => Order\n\n// Versi 2 memberi lebih, semua aman\ntype Paid = Order & { paid: boolean }\ntype Load2 = (id: string) => Paid",
      },
      {
        title: "Perubahan mana yang merusak proyek lain",
        question:
          "Kamu mengubah satu hal di sebuah library. Bisakah kode yang tadinya tidak punya error sekarang jadi error?",
        groups: ["Tetap aman", "Bisa rusak"],
        items: [
          {
            text: "`save(order)` sekarang juga menerima array berisi pesanan",
            why: "Yang diterima jadi lebih longgar. Semua pemanggilan lama masih boleh",
          },
          {
            text: "`find` tadinya selalu mengembalikan pesanan, sekarang pesanan atau `undefined`",
            why: "Janjinya berkurang. Semua yang langsung memakai hasilnya sekarang harus mengeceknya dulu",
          },
          {
            text: "Object yang dikembalikan `load` mendapat satu field tambahan",
            why: "Yang diberikan lebih banyak. Kode yang membaca field lama masih menemukannya",
          },
          {
            text: "Opsi untuk `connect` mendapat field baru yang wajib diisi",
            why: "Yang diminta lebih banyak. Belum ada pemanggilan yang punya field itu",
          },
          {
            text: "Status yang dikembalikan `load` sekarang bisa juga `lost`",
            why: "Kode yang mengecek semua status dengan `never` jadi error. Itu memang gunanya `never`, tapi proyek mereka harus diubah",
          },
          {
            text: "Opsi untuk `connect` mendapat field baru yang opsional",
            why: "Pemanggilan lama tidak punya field itu, dan memang tidak membutuhkannya",
          },
        ],
        hint: "Apakah library-nya meminta lebih banyak dari sebelumnya, atau janjinya berkurang?",
      },
      {
        title: "Tambah opsi tanpa merusak pemanggilan lama",
        prompt:
          'Ratusan proyek memanggil `connect("a.com")`. Sekarang ada yang juga mau menentukan berapa kali mencoba lagi, dengan `{ host: "b.com", retries: 1 }`. Tulis baris pertama `connect`, sampai tanda `{`, supaya kedua pemanggilan itu bisa dipakai. Parameternya cuma satu, namanya `to`. Di object-nya, `retries` boleh tidak ditulis',
        probes: [
          "Object tanpa host masih diterima",
          "Opsi yang salah ketik masih diterima, misalnya retry",
          "retries masih menerima teks",
          "connect masih menerima angka, padahal butuh teks atau object",
        ],
        cases: ["ada yang tidak mau mencoba lagi sama sekali"],
        hints: [
          "Yang tadinya diterima harus tetap diterima. Object itu kemungkinan yang kedua",
          "Jadi type untuk to adalah sebuah union. Pilihan yang satu teks biasa, yang satu lagi type object",
          "Type untuk to adalah string | { host: string; retries?: number }",
        ],
      },
      {
        title: "Type yang cuma benar di komputer pembuatnya",
        question:
          "Sebuah library punya file `.d.ts`, yang berisi type-nya tanpa kodenya. Di editor pembuatnya, `load` mengembalikan `Row`. Di tempat orang lain hasilnya `any`, dan tidak ada peringatan. Apa yang terjadi?",
        options: [
          "File .d.ts tidak bisa memakai type dari paket lain",
          "Type hilang waktu kodenya jalan, jadi load mengembalikan any",
          "internal-types tidak terpasang di sana, jadi Row berubah jadi any",
        ],
        why: "Pembuatnya punya paket `internal-types`, orang lain tidak. Kalau TypeScript tidak bisa menemukan sebuah type, type itu jadi `any`. Kebanyakan proyek menyalakan pengaturan `skipLibCheck`, yang menyembunyikan error di type milik paket, jadi tidak ada yang melihat peringatan. Sebelum merilis, pasang paketmu di proyek kosong dan lihat type-nya di sana. Export juga type yang akan dibutuhkan orang dengan namanya",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Client API dengan type",
    summary: "Menulis type untuk client yang tahu jawaban dari tiap alamat",
    blocks: [
      {
        title: "Dua alamat yang salah tanpa error",
        body: "Tiga tim memakai API sebuah toko lewat satu client kecil. Bulan lalu ada yang menulis `/order/7`, padahal harusnya `/orders/7`. Ada juga yang lupa mengisi id, jadi client-nya meminta `/orders/undefined` ke server. TypeScript tidak melaporkan apa pun untuk keduanya.\n\nKamu akan menulis ulang type untuk client ini, supaya kedua kesalahan itu jadi error. Tim yang memakainya tidak perlu menulis type sama sekali.\n\nPertama, kamu mengambil nama-nama dari sebuah alamat, dan memakainya di baris pertama function `get`. Lalu kamu menulis type untuk jawaban yang disimpan, dan test untuk type-mu. Terakhir, kamu menjawab rekan setim yang mengira pengecekan lain tidak dibutuhkan lagi.",
      },
      {
        title: "Cari nama-nama di sebuah alamat",
        prompt:
          "Di alamat seperti `/orders/:id`, titik dua mengawali nama yang harus diisi. Nama itu berakhir di garis miring berikutnya, atau di ujung alamatnya. Tulis `Params<P>`, union dari semua nama seperti itu di alamat `P`. Untuk alamat tanpa titik dua, hasilnya `never`",
        probes: [
          "orders bukan nama yang harus diisi, tapi masih diterima",
          "Semua yang ada di belakang titik dua pertama masih jadi satu nama. Sebuah nama berakhir di garis miring berikutnya",
          "Untuk alamat tanpa titik dua, hasilnya harus never",
          "Di /a/:b/c, nama b harus ditemukan",
          "Di /a/:b/c, c masih diterima, padahal tidak ada titik dua di depannya",
          "Di /:a/:b/:c, ketiga namanya harus ditemukan",
        ],
        hints: [
          "Sebuah nama bisa berakhir dengan dua cara: di garis miring dengan teks lain di belakangnya, atau di ujung alamat. Jadi kamu butuh dua pertanyaan",
          "Pertama tanyakan apakah ada garis miring di belakang namanya. Kalau ada, simpan namanya dan periksa sisanya dengan cara yang sama",
          "Tanyakan apakah P extends `${string}:${infer Name}/${infer Rest}`. Kalau ya, hasilnya Name | Params<Rest>. Kalau tidak, tanyakan lagi tanpa garis miring dan sisanya, lalu akhiri dengan never",
        ],
      },
      {
        title: "Tulis baris pertama get",
        prompt:
          "`Api` berisi semua alamat dengan type jawabannya. Tulis baris pertama `get`, sampai tanda `{`. Function ini menerima `path`, salah satu alamat di `Api`, dan `params`, object berisi teks untuk tiap nama di alamat itu. Yang dikembalikan jawaban untuk alamat itu. Orang yang memanggil `get` tidak menulis type sama sekali",
        probes: [
          "Alamat yang tidak ada di Api masih diterima",
          "id masih bisa lupa diisi",
          "Salah ketik di nama id masih diterima",
          "id masih menerima angka",
          "id masih menerima undefined",
          "TypeScript tidak tahu type jawaban untuk tiap alamat",
          "Jawaban untuk satu pesanan masih bisa dipakai sebagai array",
        ],
        again: ["Api mendapat alamat baru, dan get tidak menerimanya"],
        cases: ["alamatnya punya dua nama"],
        hints: [
          "Kamu cuma butuh satu type parameter, untuk path-nya. Type yang lain mengikuti dari situ",
          "path adalah salah satu nama di Api. Dan kamu tahu type untuk object dengan satu nilai untuk tiap nama di sebuah union",
          "Setelah get ada <P extends keyof Api>. params berupa Record<Params<P>, string>, dan return type-nya Api[P]",
        ],
      },
      {
        title: "Tulis type untuk jawaban yang disimpan",
        prompt:
          "Client-nya menyimpan jawaban yang sudah didapat, supaya tidak perlu bertanya dua kali. Tulis type `Cache`. Untuk tiap alamat di `Api`, ada function yang mengembalikan jawaban terakhirnya. Nama field-nya `last` dengan alamatnya tepat di belakangnya, seperti `last/orders`. Belum semua alamat punya jawaban, jadi tiap field boleh tidak ada",
        probes: [
          "Nama lamanya masih diterima, misalnya /orders tanpa last",
          "Alamat yang tidak ada di Api masih diterima, misalnya last/order",
          "Function untuk last/orders masih bisa mengembalikan angka",
        ],
        again: ["Api mendapat alamat baru, dan Cache tidak punya itu"],
        hints: [
          "Telusuri semua alamat di Api. Tiap field dapat nama baru dan type baru, dan boleh tidak ada",
          "Di mapped type, nama barunya ditulis setelah as, di dalam template dengan backtick",
          "[P in keyof Api as `last${P}`]?: lalu function yang mengembalikan Api[P]",
        ],
      },
      {
        title: "Tulis test type untuk get",
        prompt:
          "Bulan depan, orang lain yang mengerjakan `get`. Tulis test type yang menemukan dua kesalahan. Kesalahan pertama: hasilnya `any`. Yang kedua: `params` menerima nama yang salah di samping nama yang benar. Kamu butuh dua baris yang harus error, masing-masing dengan komentar di atasnya. Baris ini juga ikut jalan, jadi simpan saja hasilnya di variabel, dan jangan memanggil apa pun dari situ",
        again: [
          "get sekarang mengembalikan any, dan test-mu tidak menyadarinya",
          "get sekarang menerima nama apa pun di params, dan test-mu tidak menyadarinya",
          "get sekarang menerima nama yang salah di samping nama yang benar, dan test-mu tidak menyadarinya",
        ],
        hints: [
          "Apa yang harus selalu ditolak TypeScript di sini? Tulis masing-masing sebagai baris dengan satu kesalahan itu saja",
          "Satu baris menyimpan jawabannya di variabel dengan type yang salah. Baris yang lain memberi params nama yang tidak ada di alamatnya",
          "Tulis // @ts-expect-error di atas keduanya. Yang satu menyimpan pesanan di string. Yang lain memanggil get dengan id yang benar dan satu nama tambahan, jadi cuma nama itu yang salah",
        ],
      },
      {
        title: "Jawab rekan setim soal type yang baru",
        question:
          'Client-nya sekarang sudah dipakai. Seorang rekan setim bilang: "Type-nya tahu semua jawaban, jadi semua pengecekan lain bisa dihapus. Setelah ini, ayo lakukan hal yang sama untuk query string, bagian alamat di belakang `?`, dan potong-potong di type-nya." Mana yang benar dari itu, dan mana yang tidak? Apa yang akan kamu lakukan?',
        sample:
          "Benar bahwa alamat yang salah dan id yang lupa diisi sekarang ditolak TypeScript, dan tidak ada yang perlu menulis type. Tapi jawaban server itu baru janji: di dalam get ada as, dan saat kodenya jalan tidak ada type yang tersisa. Kalau server-nya berubah, kita baru tahu di halamannya. Jadi aku akan mengecek jawabannya sekali di client, dengan satu guard untuk tiap alamat. Dan aku tidak akan memotong query string di type. Isinya bisa apa saja dengan urutan apa saja, jadi type-nya panjang, editornya lambat, dan yang salah ketik melihat error yang tidak bisa dibaca. Object biasa dengan field opsional sudah cukup, dan semua orang mengerti.",
      },
    ],
  },
}
