import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/typescript-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

const NO_ANY =
  "any mematikan pengecekan, justru di tempat kamu membutuhkannya. Tanpa itu juga bisa"

export const intermediate: Pick<
  LessonTexts["paths"]["typescript"]["lessons"],
  Slug
> = {
  "function-types": {
    title: "Function juga punya type",
    summary:
      "Tulis apa yang diterima dan dikembalikan function yang kamu serahkan",
    blocks: [
      {
        title: "Lowongan kerja",
        body: "Function bisa menerima function lain, dan yang diterima itu juga butuh type. Bayangkan lowongan kerja: di situ tertulis apa yang kamu dapat dan apa yang harus diserahkan, bukan cara kerjanya. `(price: number) => number` itu salah satunya. Yang tidak butuh semua yang didapat tetap bisa mengerjakannya. Kalau hasilnya tidak dipakai siapa pun, tulis `void`.",
        code: "type Change = (price: number) => number\n\n// price itu number, kata Change\nconst half: Change = (price) =>\n  price / 2\n\nfunction show(\n  price: number,\n  change: Change\n) {\n  return `Now ${change(price)}`\n}\nconsole.log(show(20, half)) // Now 10",
      },
      {
        title: "Kecepatan lagi",
        question:
          "save harusnya jalan saat tombolnya ditekan. Apa kata TypeScript soal baris terakhir?",
        code: 'function onPress(run: () => void) {\n  // Memanggil run tiap kali ditekan\n}\n\nconst save = () => "saved"\nonPress(save())',
        options: [
          "Tidak ada masalah, void menerima apa saja",
          "Error: teks bukan function",
          "Error: save tidak boleh mengembalikan apa pun",
        ],
        why: "save() sudah jalan duluan, jadi yang diterima onPress adalah teks hasilnya. JavaScript baru protes saat tombolnya ditekan. onPress(save) aman: void artinya tidak ada yang memakai hasilnya, jadi function yang mengembalikan teks juga cocok",
      },
      {
        title: "Terserah cara kirimnya",
        prompt:
          "Tulis baris pertama `notify`, sampai tanda `{`. Dia menerima `message`, yaitu teks, dan `send`, sebuah function yang menerima teks. Apa pun yang dikembalikan `send` tidak masalah",
        probes: [
          "Function yang mengembalikan sesuatu harusnya juga boleh jadi send. Tidak ada yang memakai hasilnya",
          "send masih menerima yang bukan function",
          "send masih menerima function yang minta angka",
          "message masih menerima angka",
        ],
        cases: ["tokonya mengirim notifikasi push"],
        hints: [
          "Ada dua hal yang masuk. Yang satu teks, yang satu lagi lowongan untuk sebuah function",
          "Type sebuah function mirip arrow function, tapi isinya type, bukan nilai. Change di langkah bacaan contohnya",
          "Type untuk send ditulis setelah titik dua: apa yang masuk, di dalam kurung, lalu panah, lalu kata yang artinya hasilnya tidak dipakai",
        ],
      },
      {
        title: "Tulis lowongannya",
        prompt:
          "`pick` menyimpan pesanan yang disetujui sebuah aturan, tapi belum ada yang menulis `Rule` itu apa. Tulis type-nya. `true` dan `false` bersama-sama namanya `boolean`",
        probes: [
          "Aturan harusnya bisa melihat semua field di pesanan",
          "Aturan untuk teks masih cocok, padahal pick memberinya pesanan",
          "Aturan yang mengembalikan nama masih cocok. Jawabannya harus ya atau tidak",
          "Aturan yang mengembalikan angka masih cocok. Jawabannya harus ya atau tidak",
        ],
        hints: [
          "Lihat cara pick memakai rule, dan apa yang dikembalikan isBig",
          "filter memberi satu item dan minta true atau false",
          "type Rule = lalu order dengan type-nya di dalam kurung, panah, dan boolean",
        ],
      },
      {
        title: "Siapa yang diterima",
        question: "Mana yang bisa jadi `Show`?",
        groups: ["Cocok", "Error"],
        items: [
          {
            text: "`(name, at) => name`",
            why: "Dia menerima keduanya dan mengembalikan teks, persis seperti yang diminta",
          },
          {
            text: "`(name, at) => at`",
            why: "Yang diminta teks, tapi yang kembali angka",
          },
          {
            text: "`(name) => name`",
            why: "Dia boleh mengabaikan sesuatu yang diberikan. Itu sebabnya map juga bisa memberi index, dan kamu tidak perlu menulisnya",
          },
          {
            text: "`(name, at, list) => name`",
            why: "Dia minta hal ketiga, dan tidak ada yang akan memberinya",
          },
          {
            text: '`() => "Ana"`',
            why: "Dia mengabaikan keduanya, dan yang kembali teks. Yang memanggilnya tidak akan sadar",
          },
          {
            text: "`(name) => name.length`",
            why: "Menerima lebih sedikit itu tidak apa-apa, tapi lihat apa yang kembali",
          },
        ],
        hint: "Cukupkah dia dengan sebuah nama dan sebuah angka, dan apakah yang kembali teks?",
      },
    ],
  },
  "read-errors": {
    title: "Baca error dari belakang",
    summary: "Temukan satu baris yang memberi tahu apa yang salah",
    blocks: [
      {
        title: "Paketnya tidak muat",
        body: "`is not assignable to` artinya tidak cocok dengan. Yang kamu berikan disebut dulu, baru yang diminta. Baris berikutnya melihat makin ke dalam, seperti membuka paket: paketnya tidak muat, gara-gara kotak di dalamnya, gara-gara angka di kotak itu. Jadi mulai dari baris terakhir, lalu naik sampai kamu tahu tempatnya. Di sini `address.zip`.",
      },
      {
        title: "Di baris terakhir",
        question:
          "Kamu memanggil save(form) dan dapat ini. Apa yang pertama kamu lakukan?",
        options: [
          "Isi zip di alamat pada form",
          "Beri form itu sebuah alamat",
          "Beri form type Order",
        ],
        why: "Alamatnya ada, dan kotanya juga ada. Cuma zip yang belum. Menulis Order di form tidak menolong: zip-nya tetap tidak ada, dan error yang sama pindah ke baris itu",
      },
      {
        title: "Lalu apa",
        question: "Apa yang pertama kamu lakukan untuk tiap error?",
        groups: ["Lengkapi", "Ganti", "Cek dulu"],
        items: [
          {
            text: "`Property 'zip' is missing in type 'Form' but required in type 'Address'.`",
            why: "Form itu tidak punya zip sama sekali, padahal alamat membutuhkannya",
          },
          {
            text: "`Argument of type 'string | undefined' is not assignable to parameter of type 'string'.`",
            why: "Lihat sisi kirinya: bisa teks, bisa juga tidak ada isinya",
          },
          {
            text: "`Type 'number' is not assignable to type 'string'.`",
            why: "Nilainya ada, cuma jenisnya salah",
          },
          {
            text: "`Expected 2 arguments, but got 1.`",
            why: "Function-nya minta satu hal lagi yang belum diberikan",
          },
          {
            text: "`'order.note' is possibly 'undefined'.`",
            why: "Ada pesanan yang tidak punya catatan. Tangani dengan if atau ??",
          },
          {
            text: '`Type \'"slow"\' is not assignable to type \'"normal" | "fast"\'.`',
            why: "Kecepatannya ada, tapi katanya tidak termasuk di daftar",
          },
        ],
        hint: "Nilainya tidak ada, nilainya salah, atau nilainya cuma kadang-kadang ada?",
      },
      {
        title: "Tempat sakitnya",
        question:
          "TypeScript menandai title di baris terakhir dan bertanya: \"Did you mean to write 'titel'?\" Apa yang kamu perbaiki?",
        options: [
          "Baris terakhir, karena error-nya di situ",
          "Tidak ada, itu cuma pertanyaan",
          "Type-nya, karena salah ketiknya di situ",
        ],
        why: "Error muncul di tempat dua hal bertemu, belum tentu di tempat salahnya dibuat. TypeScript cuma tahu keduanya berbeda. Kamu yang tahu mana yang benar",
      },
      {
        title: "Ikuti error-nya",
        prompt:
          'Buat `shipment`, sebuah `Shipment` dari isi `form`. Coba dulu `form` apa adanya, lalu ikuti error-nya. `String(5)` mengubah angka jadi teks, dan `Number("5")` mengubah teks jadi angka',
        probes: [
          "shipment harus berupa Shipment",
          "Type di shipment masih menerima apa saja",
        ],
        cases: ["seseorang di Solo memesan 12 jus"],
        hints: [
          "const shipment: Shipment = form menghasilkan error. Baris terakhirnya menyebut apa yang salah, baris di atasnya menyebut di mana",
          "Yang pertama ada di to. Buat object baru, ubah nilai itu jadi teks, lalu jalankan lagi. Setelah itu error berikutnya muncul",
          "to berisi city dan String(form.to.zip). items itu map dari form.items yang mengembalikan tiap name, dan Number(item.count)",
        ],
      },
    ],
  },
  generics: {
    title: "Type-nya diisi nanti",
    summary: "Jaga type dari apa yang masuk dengan <T>",
    blocks: [
      {
        title: "Bagian kosong di label",
        body: "`any` menyobek labelnya: apa pun yang masuk, tidak ada yang tahu apa yang keluar. Generic menjaganya. `<T>` itu bagian kosong di label, dan tiap pemanggilan mengisinya. Beri `last` daftar teks, dan untuk pemanggilan itu T adalah `string`, jadi yang keluar teks. Kamu tidak perlu menulisnya, TypeScript membacanya dari apa yang kamu berikan.",
        code: 'function last<T>(list: T[]): T {\n  return list[list.length - 1]\n}\nconst name = last(["Ana", "Bo"]) // string\nconst score = last([90, 75]) // number\n\n// Type juga bisa punya bagian kosong\ntype Jar<T> = { content: T }\nconst jam: Jar<string> = {\n  content: "jam",\n}',
      },
      {
        title: "Tanpa label",
        question: "Ada yang menulis last dengan any. Apa yang terjadi?",
        options: [
          "TypeScript menghentikannya, karena teks tidak punya toFixed",
          "Mencetak Budi",
          "Crash saat kodenya jalan",
        ],
        why: "any bukan berarti semua type ditangani. Artinya: jangan periksa ini. Dan dia menular, karena name sekarang juga any. Dengan T, name itu string dan baris terakhirnya jadi error",
      },
      {
        title: "Jaga labelnya",
        prompt:
          "Tulis baris pertama `skipFirst`, sampai tanda `{`. Dia menerima daftar berisi apa saja, dan mengembalikan daftar dengan jenis yang sama",
        probes: [
          "Kalau masuk teks, yang keluar harus teks. Kalau masuk angka, yang keluar harus angka",
          "Dia cuma menerima daftar tertentu. Harusnya daftar berisi apa saja",
          "Labelnya hilang: daftar teks bisa keluar sebagai daftar angka",
          "skipFirst masih menerima yang bukan daftar",
        ],
        cases: ["daftarnya berisi nama lain"],
        hints: [
          "Yang masuk dan yang keluar jenisnya sama. Jenis yang mana, baru ketahuan saat dipanggil",
          "Bagian kosongnya ditulis tepat setelah nama function. Setelah itu kamu bisa memakainya seperti type lain",
          "Setelah skipFirst ada <T>. Daftarnya T[], dan yang kembali juga",
        ],
      },
      {
        title: "Antreannya kosong",
        prompt:
          "Halamannya menyapa orang pertama di antrean. Minggu lalu antreannya kosong dan halamannya crash. Tulis seluruh function `first`, untuk daftar apa pun, dengan type hasil yang bilang bahwa isinya bisa tidak ada",
        probes: [
          "first harus mengembalikan jenis yang ada di daftarnya, atau tidak ada",
          "first cuma menerima daftar tertentu. Harusnya daftar apa saja",
          "Labelnya hilang: angka bisa keluar dari daftar teks",
          "Yang lupa soal daftar kosong tidak dapat peringatan. Tulis itu di type hasilnya",
        ],
        cases: ["yang pertama Citra", "kamu bertanya dua kali"],
        hints: [
          "Apa isi list[0] kalau daftarnya kosong? Kecuali ada pengaturan yang menyuruhnya, TypeScript tidak memperingatkan soal itu. Dia percaya isinya ada",
          "Jadi tulis di type hasilnya. Kamu sudah tahu tanda untuk yang ini atau yang itu",
          "Hasilnya T atau undefined, dan isinya cuma return list[0]",
        ],
      },
      {
        title: "Dua kali bagian yang sama",
        question: "Apa kata TypeScript soal baris terakhir?",
        options: [
          "Error: 5 bukan teks",
          "Tidak ada masalah, T bisa apa saja",
          "Tidak ada masalah, T jadi string atau number",
        ],
        why: "T bisa apa saja, tapi cuma satu jenis tiap pemanggilan. Ana datang duluan dan mengisinya dengan teks, jadi b juga harus teks. Dua jenis butuh dua bagian kosong, seperti <A, B>",
      },
      {
        title: "Bungkus yang sama",
        prompt:
          "Server mengirim semua daftar dalam bungkus yang sama: daftarnya di `items`, dan jumlah seluruhnya di `total`. Tulis `Page`, supaya cocok untuk nama, harga, dan apa pun yang datang nanti",
        probes: [
          "Halaman berisi nama masih menerima angka",
          "Halaman berisi hal baru harusnya juga cocok",
          "Halaman tanpa total masih bisa masuk",
          "total masih menerima teks",
          "items harus berupa daftar",
        ],
        hints: [
          "Bandingkan kedua halaman itu. Apa yang sama, dan apa yang beda?",
          "Yang beda itu bagian kosongnya. Di type, tempatnya sama seperti di function, tepat setelah namanya",
          "type Page<T> = dengan dua field: items, daftar T, dan total, sebuah angka",
        ],
      },
      {
        title: "Bagian kosong yang kamu kenal",
        question:
          "Function async mengembalikan promise, dan Promise punya bagian kosong untuk isinya. Apa kata TypeScript soal baris terakhir?",
        options: [
          "Tidak ada masalah, name itu teks",
          "Error: Promise<string> tidak punya toUpperCase",
          "Error: load mengembalikan teks, bukan promise",
        ],
        why: "await-nya belum ada, jadi name masih berupa promise. Di JavaScript kamu baru tahu saat kodenya jalan. Di sini type-nya sudah bilang: Promise<string> itu promise yang isinya teks, bukan teksnya. await yang membukanya",
      },
    ],
  },
  constraints: {
    title: "Cuma type yang punya itu",
    summary: "Batasi generic dengan extends",
    blocks: [
      {
        title: "Tinggi minimal",
        body: "T bisa apa saja, jadi di dalam function kamu hampir tidak bisa berbuat apa-apa dengannya. TypeScript tidak mau membaca `length` dari sesuatu yang mungkin tidak punya. `extends` memasang syarat di gerbang, seperti tinggi minimal di wahana: siapa pun yang punya `length` boleh masuk. Dan mereka keluar sebagai diri mereka sendiri, dengan semua yang mereka punya.",
        code: 'function longest<\n  T extends { length: number },\n>(a: T, b: T): T {\n  if (a.length > b.length) return a\n  return b\n}\n\nlongest("Ana", "Bo").toUpperCase() // teks\nlongest([1, 2], [3]).push(4) // daftar',
      },
      {
        title: "Di gerbang",
        question: "Apa yang terjadi dengan longest(10, 100)?",
        options: [
          "Mengembalikan 100, yang lebih panjang",
          "Error: angka tidak punya length",
          "Mengembalikan 100, karena lebih besar",
        ],
        why: "Teks dan daftar punya length, angka tidak. Syaratnya dicek saat dipanggil, jadi salahnya muncul di tempat dibuatnya dan bukan di dalam longest",
      },
      {
        title: "Yang paling murah",
        prompt:
          "`cheapest` jalan untuk teh, untuk rumah, untuk apa pun yang punya harga. Tulis baris pertamanya, sampai tanda `{`. Yang kembali harus barangnya utuh, bukan cuma harganya",
        probes: [
          "Apa pun yang punya price harus boleh masuk, dan keluar dengan semua field-nya",
          "Yang tidak punya price masih bisa masuk",
          "price berupa teks masih bisa masuk",
          "Labelnya hilang: yang keluar bisa punya field yang tidak pernah ada",
        ],
        cases: ["yang pertama paling murah"],
        hints: [
          "Apa yang dibaca dari tiap item di dalamnya? Itu syarat di gerbangnya",
          "Tanpa T, daftar { price: number } kehilangan namanya saat keluar. Jadi kamu butuh T, dengan syarat",
          "Setelah cheapest ada <T extends { price: number }>. Daftarnya T[], dan yang kembali satu T",
        ],
      },
      {
        title: "Kan sudah ada harganya",
        question:
          "TypeScript menolak { price: 0 } di sini: \"Type '{ price: number; }' is not assignable to type 'T'\". Apa maksudnya?",
        options: [
          "T bisa punya field lebih banyak, dan object ini tidak",
          "0 tidak dihitung sebagai harga",
          "Daftar kosong bukan T[]",
        ],
        why: "extends menyebut minimal yang dimiliki T, bukan semuanya. Panggil dengan menu, dan kamu dijanjikan sesuatu yang juga punya nama. { price: 0 } tidak punya. Kembalikan undefined saja, dan tulis itu di type-nya",
      },
      {
        title: "Sembunyikan yang dihapus",
        prompt:
          "Post, user, dan komentar semuanya punya `deleted`, isinya `true` atau `false`. Tulis `visible` sekali saja untuk semuanya: dia mengembalikan yang tidak dihapus, lengkap dengan semua isinya",
        probes: [
          "Yang tidak punya deleted masih bisa masuk",
          "deleted masih menerima teks",
          "Labelnya hilang: yang keluar bisa punya field yang tidak pernah ada",
        ],
        cases: [
          "semuanya dihapus, atau tidak ada yang dihapus",
          "daftar lamanya masih dipakai",
        ],
        needs: NO_ANY,
        hints: [
          "Field mana yang dibaca function-mu? Semua yang masuk harus punya itu",
          "Sebuah daftar masuk, dan daftar yang lebih pendek dengan jenis yang sama keluar. Kamu tahu method untuk isinya",
          "T extends sebuah object dengan deleted: boolean. Lalu filter daftarnya dengan !item.deleted",
        ],
      },
    ],
  },
  "types-from-types": {
    title: "Type dari type lain",
    summary: "Potong bentuk baru dari bentuk yang sudah ada",
    blocks: [
      {
        title: "Satu cetakan",
        body: "Kalau sebuah bentuk ditulis dua kali, suatu hari ada yang mengubah yang pertama dan lupa yang kedua. Jadi potong yang baru dari yang lama. `Pick` menyimpan field yang kamu sebut, `Omit` membuangnya, dan `Partial` membuat semua field opsional. Ubah bentuk pertamanya, dan yang lain ikut berubah. Hati-hati salah ketik di `Omit`: dia tidak sadar kalau field-nya tidak ada.",
        code: 'type Book = {\n  id: number\n  title: string\n  pages: number\n}\n\ntype Cover = Pick<Book, "title">\ntype Size = Omit<Book, "id" | "title">\ntype Changes = Partial<Book>\n\nconst fix: Changes = { pages: 9 } // aman',
      },
      {
        title: "Dua salinan",
        question:
          "Minggu lalu User dapat phone. Sejak itu nomor telepon siapa pun tidak tersimpan. Apa kata TypeScript?",
        code: "type User = {\n  name: string\n  email: string\n  phone: string\n}\n\ntype UserForm = {\n  name: string\n  email: string\n}\n\nfunction save(form: UserForm) {\n  // Mengirim form ke server\n}",
        options: [
          "Error: UserForm tidak punya phone",
          "Tidak ada, dia tidak tahu keduanya berhubungan",
          "Error: save tidak memakai phone",
        ],
        why: "Buat TypeScript ini dua bentuk yang kebetulan mirip. Buat UserForm dari User, dan phone langsung ada di keduanya begitu ditambahkan",
      },
      {
        title: "Belum jadi user",
        prompt:
          "Orang yang mendaftar belum punya `id` dan tanggal `joined`, karena keduanya dibuat server. Tulis `SignUp`, berisi semua field User yang lain. Field yang besok ditambahkan ke User harus ikut ada di situ, tanpa ada yang mengubahnya",
        probes: [
          "Orang tanpa email masih bisa masuk",
          "SignUp masih menerima id",
          "SignUp masih menerima tanggal joined",
        ],
        again: [
          "Saat User dapat phone, SignUp tidak ikut dapat. Sebutkan apa yang dibuang, bukan apa yang disimpan",
          "Saat User dapat age, sebuah angka, SignUp tidak menerimanya apa adanya. Buat dari User",
        ],
        hints: [
          "Hampir semua isi User, dikurangi dua field",
          "Satu dari tiga alat itu menyebut field yang dibuang. Dia bisa menerima lebih dari satu, seperti union",
          'Omit<User, ...>, dengan "id" | "joined" sebagai bagian keduanya',
        ],
      },
      {
        title: "Yang berubah saja",
        prompt:
          "Halaman pengaturan cuma mengirim yang berubah. Tulis `update`: dia menerima sebuah `user` dan perubahannya, `changes`, lalu mengembalikan user baru. Type perubahannya tidak punya `id`. Tapi TypeScript cuma menolak field tambahan yang kamu tulis langsung di situ, bukan yang ada di dalam variabel. Jadi pastikan `id` yang lama selalu menang",
        probes: [
          "Tidak mengubah apa pun harusnya juga boleh",
          "id masih bisa diubah",
          "city masih bisa jadi angka",
          "update harus mengembalikan User yang utuh",
        ],
        again: [
          "Saat User dapat phone, update tidak bisa mengubahnya. Buat type perubahannya dari User",
        ],
        cases: [
          "nama dan kotanya sama-sama berubah",
          "halamannya tetap mengirim sebuah id",
        ],
        needs: NO_ANY,
        hints: [
          "Perubahannya itu apa? Beberapa field dari User, boleh yang mana saja atau tidak ada, asal bukan id",
          "Itu dua alat, satu di dalam yang lain. Dan isi function-nya sudah kamu kenal dari menyalin object",
          'Type perubahannya Partial dari Omit<User, "id">. Return object baru: user disebar dulu, lalu changes, dan id lama paling akhir',
        ],
      },
      {
        title: "Kosong itu bukan hilang",
        question: "Apa yang dicetak kode ini?",
        options: [
          "Bogor, karena kotanya tidak diberikan",
          "Tidak ada, TypeScript menghentikannya",
          "undefined, dan TypeScript tidak protes",
        ],
        why: "Field yang tidak ditulis dan field yang isinya undefined itu beda. Yang ini ada, jadi dia yang menang. Tanda ? membolehkan keduanya, dan TypeScript bahkan percaya next.city itu teks. Jadi jangan tulis yang tidak berubah. Ada pengaturan, exactOptionalPropertyTypes, yang membuat TypeScript membedakan keduanya",
      },
      {
        title: "Pilih alatnya",
        question:
          "Masing-masing butuh bentuk sendiri, dibuat dari `User`. Alat mana yang kamu pakai?",
        groups: ["Pick", "Omit", "Partial"],
        items: [
          {
            text: "Halaman pencarian, tempat orang mengisi beberapa field atau tidak sama sekali",
            why: "Semua field bisa dipakai, dan tidak ada yang wajib",
          },
          {
            text: "Daftar komentar menampilkan nama dan foto",
            why: "Dua dari lima field, jadi sebut saja yang dua itu",
          },
          {
            text: "Salinan untuk cadangan, berisi semuanya kecuali password",
            why: "Hampir semuanya tinggal, jadi sebut saja yang pergi. Dan buang juga dari object-nya",
          },
          {
            text: "Yang dilihat orang asing. Field rahasia yang ditambahkan tahun depan tidak boleh lolos",
            why: "Sebut apa yang boleh keluar. Dan buang sisanya dari object-nya juga, karena type tidak menghapus apa pun",
          },
          {
            text: "User yang belum diberi id oleh server",
            why: "Isinya user utuh, cuma satu field yang belum ada",
          },
        ],
        hint: "Kamu menyebut field yang tinggal, menyebut yang pergi, atau membolehkan tiap field tidak ada?",
      },
    ],
  },
  lookups: {
    title: "Satu nilai untuk tiap nama",
    summary: "Beri type pada tabel nilai dengan Record",
    blocks: [
      {
        title: "Laci untuk tiap ukuran",
        body: "Bayangkan lemari dengan satu laci untuk tiap ukuran. `Record<Size, number>` artinya tiap laci berisi angka. Ada laci yang lupa diisi, TypeScript protes. Kamu minta laci yang tidak ada, dia juga protes. `prices[size]` membuka laci yang namanya ada di `size`. Tapi `Record<string, number>` tidak punya daftar laci. Di situ semua nama boleh, termasuk yang salah.",
      },
      {
        title: "Laci yang tidak ada",
        question: "Tokonya tidak punya medium. Apa yang dicetak kode ini?",
        options: [
          "Tidak ada, TypeScript menghentikannya",
          "5, karena medium dihitung 0",
          "NaN, karena medium itu undefined",
        ],
        why: "NaN artinya bukan angka, dan itu hasil undefined ditambah 5. Type-nya bilang tiap nama punya angka, jadi TypeScript percaya. Ada pengaturan bernama noUncheckedIndexedAccess yang membuatnya memberi peringatan di sini. Tapi kalau kamu tahu nama-namanya, tulis daftarnya",
      },
      {
        title: "Teks untuk tiap status",
        prompt:
          "Halamannya menampilkan `Received` untuk new, `Paid` untuk paid, dan `On its way` untuk sent. Buat `texts`, dengan satu teks di tiap status. Kalau ada yang menambah status dan lupa teksnya, itu harus jadi error",
        probes: [
          "TypeScript membolehkan texts.lost, padahal tidak ada status itu",
          "TypeScript tidak tahu bahwa isi paid itu teks",
          "Isi paid masih bisa apa saja",
        ],
        again: [
          "Ada yang menambah status lost, dan tidak ada peringatan bahwa teksnya belum ada. Hubungkan texts dengan Status",
        ],
        cases: ["urutan datangnya lain"],
        hints: [
          "Lemari dengan satu laci untuk tiap status",
          "Type setelah titik dua butuh dua hal: daftar lacinya dan apa isinya",
          "texts itu Record<Status, string>, dengan field new, paid, dan sent",
        ],
      },
      {
        title: "Pesanan per kota",
        prompt:
          "Di sini tidak ada yang tahu nama-namanya dari awal: pelanggan bisa tinggal di mana saja. Tulis isi `perCity`. Dia mengembalikan jumlah pesanan tiap kota. Pesanan pertama dari sebuah kota menemukan laci kosong, dan TypeScript tidak akan memperingatkanmu soal itu",
        cases: ["tiga pesanan ke Malang dan tidak ada yang ke Solo"],
        hints: [
          "Telusuri pesanannya, dan buka laci dengan nama kotanya",
          "Apa isi counts[city] saat pertama kali? Kamu tahu tanda yang artinya pakai ini, atau kalau tidak ada, pakai itu",
          "Untuk tiap order, simpan (counts[order.city] ?? 0) + 1 kembali di counts[order.city]",
        ],
      },
      {
        title: "Kamu tahu namanya atau tidak",
        question:
          "Apa yang ditulis di depan: union berisi nama-namanya, atau `string`?",
        groups: ["Union", "string saja"],
        items: [
          {
            text: "Jam buka untuk tiap hari dalam seminggu",
            why: "Ada tujuh, dan hari tanpa jam buka itu kesalahan yang mau kamu ketahui",
          },
          {
            text: "Skor tiap pemain yang ikut sebuah game",
            why: "Siapa pun bisa ikut dengan nama apa pun, jadi tidak ada yang bisa menulis daftarnya",
          },
          {
            text: "Warna untuk tiap status. Tahun depan mungkin tambah satu",
            why: "Daftarnya bertambah, tapi selalu lewat kode. Dan saat itu warna yang belum ada harus jadi error",
          },
          {
            text: "Berapa kali tiap kata muncul di sebuah teks",
            why: "Kata apa saja yang ada, baru ketahuan setelah teksnya dibaca",
          },
          {
            text: "Kata Simpan dalam tiap bahasa yang ada di aplikasi",
            why: "Kamu yang menentukan bahasanya apa saja, dan tidak boleh ada yang kelupaan",
          },
        ],
        hint: "Daftar namanya ada di kodemu, atau baru datang saat kodenya jalan?",
      },
    ],
  },
  keyof: {
    title: "Nama-nama field",
    summary: "Minta field yang memang ada dengan keyof",
    blocks: [
      {
        title: "Tulisan di laci",
        body: '`Record` mulai dari nama-nama dan membuat sebuah bentuk. `keyof` mulai dari sebuah bentuk dan memberimu nama-namanya. `keyof Order` itu `"name" | "total"`, dan tetap benar saat Order berubah. `Order["total"]` itu type dari isi satu field tersebut.',
        code: 'type Order = {\n  name: string\n  total: number\n}\n\n// "name" | "total"\ntype Field = keyof Order\n\ntype Total = Order["total"] // number\n\nconst sortBy: Field = "total" // aman\nconst oops: Field = "totl" // error',
      },
      {
        title: "Pilih field yang tampil",
        prompt:
          "Di halaman, orang memilih field mana dari pesanan yang mau dilihat. Tulis baris pertama `cell`, sampai tanda `{`. Dia menerima sebuah `order` dan nama sebuah `field`. Nama yang tidak ada itu error, dan field yang ditambahkan ke Order langsung bisa dipakai",
        probes: [
          "Field yang salah ketik masih bisa masuk",
          "Yang bukan Order utuh masih bisa masuk",
        ],
        again: [
          "Order dapat city, dan memintanya malah error. Ambil nama-namanya dari Order langsung",
        ],
        cases: ["Budi memesan seharga 25"],
        hints: [
          "Ada dua hal yang masuk: sebuah pesanan utuh, dan salah satu namanya",
          "Kamu bisa menulis kedua namanya sebagai union. Tapi nanti harus ada yang ingat menambahkan yang berikutnya",
          "Yang pertama sebuah Order, yang kedua keyof Order",
        ],
      },
      {
        title: "Salah satu field",
        question: "Apa kata TypeScript soal baris terakhir?",
        options: [
          "Tidak ada masalah, total itu angka",
          "Error: bisa jadi isinya teks",
          "Error: order[field] tidak boleh",
        ],
        why: "read cuma bilang bahwa field itu salah satu namanya, bukan yang mana. Jadi yang kembali bisa isi yang mana saja: string | number. TypeScript sudah lupa bahwa yang kamu minta itu total",
      },
      {
        title: "Ingat yang mana",
        body: "Bagian kosong mengingat apa yang masuk. Jadi beri namanya satu bagian sendiri: `K extends keyof Order` itu salah satu namanya, dan pemanggilannya mengisi yang mana. Sekarang TypeScript tahu apa isinya. Lakukan juga untuk bendanya, dan itu jalan untuk bentuk apa pun: T bendanya, dan K salah satu nama di T.",
        code: 'function read<T, K extends keyof T>(\n  thing: T,\n  field: K\n) {\n  return thing[field]\n}\n\nconst order = { name: "Ana", total: 40 }\nread(order, "total").toFixed(2) // angka\nread(order, "name").length // teks\nread(order, "totl") // error',
      },
      {
        title: "Satu kolom",
        prompt:
          "Tabel di halaman menampilkan satu field dari tiap baris. Tulis `column`: dia menerima daftar baris dan nama sebuah field, lalu mengembalikan isi field itu, baris demi baris. Field yang tidak ada harus jadi error",
        probes: [
          "Field yang salah ketik masih bisa masuk",
          "TypeScript tidak tahu isi kolomnya. total harusnya memberi angka dan name memberi teks",
          "total masih bisa keluar sebagai teks",
        ],
        cases: ["barisnya berisi kota"],
        hints: [
          "Ini read dari langkah bacaan, untuk satu daftar penuh",
          "Bagian kosongnya tetap sama. Yang berubah, rows itu daftar, dan kamu melakukannya untuk tiap baris",
          "column<T, K extends keyof T> menerima rows, sebuah T[], dan field, sebuah K. Map tiap row jadi row[field]",
        ],
      },
      {
        title: "Kenapa hati-hati sekali",
        question:
          "Object.keys memberi daftar nama di sebuah object, jadi kode ini akan mencetak 8 dan 15. Kenapa TypeScript menolak prices[name]?",
        options: [
          "name bisa teks apa saja, bukan cuma tea dan cake",
          "prices tidak ditulis type-nya",
          "Isi object tidak bisa dibaca dengan [ ]",
        ],
        why: "Sebuah object bisa punya field lebih banyak dari yang ditulis di type-nya, jadi Object.keys cuma menjanjikan teks. Object.entries(prices) memberimu nama dan nilainya sekaligus. Itu lebih praktis, tapi field tambahan juga ikut di situ",
      },
    ],
  },
  states: {
    title: "Status yang tidak bisa bentrok",
    summary: "Bedakan tiap bentuk lewat satu field yang sama",
    blocks: [
      {
        title: "Satu kenop, bukan tiga sakelar",
        body: "Tiga sakelar untuk loading, failed, dan done bisa menyala bersamaan. Kenop putar cuma menunjuk satu. Di type, itu union dari beberapa bentuk dengan satu field yang sama, di sini `state`, dan tiap bentuk cuma punya isinya sendiri. Cek field itu, dan TypeScript tahu bentuk mana yang kamu pegang. Namanya discriminated union.",
      },
      {
        title: "Semuanya sekaligus",
        question:
          "Halamannya menampilkan tanda memuat, error, dan daftar, semuanya bersamaan. Apa kata TypeScript soal ini?",
        options: [
          "Error: loading harus false kalau names sudah ada",
          "Tidak ada, semua campuran cocok dengan type ini",
          "Error: error dan names tidak boleh ada bersamaan",
        ],
        why: "Tiap field sendiri-sendiri memang benar, dan tidak ada yang menulis mana yang boleh bersamaan. Aturannya cuma ada di kepala seseorang. Dengan satu field state, aturannya ada di type",
      },
      {
        title: "Mengunggah foto",
        prompt:
          "Sebuah foto sedang waiting, sending, atau done, dan itu ada di `state`. Cuma saat sending ada `percent`, sebuah angka. Cuma saat done ada `url`, isinya teks. Tulis `Upload`, supaya campuran lain tidak cocok",
        probes: [
          "Foto yang sudah done tanpa url masih cocok",
          "Foto yang sedang sending tanpa percent masih cocok",
          "Foto yang masih waiting sudah bisa punya url",
          "Foto yang sudah done masih bisa punya percent",
          "percent masih menerima teks",
          "url masih menerima angka",
          "state masih menerima kata lain",
        ],
        hints: [
          "Ada berapa bentuk yang berbeda? Tulis masing-masing seolah cuma itu satu-satunya",
          "Ketiganya punya satu field yang sama. Sisanya cuma ada di bentuk yang memilikinya",
          'Tiga bentuk dengan | di antaranya: { state: "waiting" }, satu untuk sending dengan percent, dan satu untuk done dengan url',
        ],
      },
      {
        title: "Tulisan di halaman",
        prompt:
          "Tulis isi `show`. Foto yang masih waiting bertuliskan `Waiting`. Yang sending menyebut sudah sampai mana, dan yang done menyebut alamatnya, seperti di hasil di bawah",
        cases: ["pengirimannya baru saja mulai"],
        needs: NO_ANY,
        hints: [
          "TypeScript belum membolehkanmu membaca upload.percent. Kapan kamu bisa yakin itu ada?",
          "Bandingkan upload.state dengan sebuah kata. Di dalam if itu cuma tersisa satu bentuk",
          'Kalau state-nya "sending", return percent dengan % di belakangnya. Kalau "done", return See dan url-nya. Sisanya berarti waiting',
        ],
      },
      {
        title: "Campuran mana yang boleh",
        question: "Mana yang termasuk `Page`?",
        groups: ["Cocok", "Error"],
        items: [
          {
            text: '`{ state: "done", names: [] }`',
            why: "Daftar kosong tetap daftar. Tidak ada yang ketemu, tapi sudah selesai",
          },
          {
            text: '`{ state: "failed" }`',
            why: "Yang gagal harus menyebut alasannya",
          },
          {
            text: '`{ state: "loading", reason: "Slow" }`',
            why: "reason itu milik bentuk lain. TypeScript protes karena ditulis langsung di sini. Lewat variabel, dia akan lolos",
          },
          {
            text: '`{ state: "failed", reason: "" }`',
            why: "Teks kosong tetap teks. Type menyebut jenis nilainya, bukan apakah nilainya bagus",
          },
          {
            text: '`{ state: "ready", names: ["Ana"] }`',
            why: "names memang ada, tapi ready tidak ada di kenopnya",
          },
          {
            text: '`{ state: "loading" }`',
            why: "Selama masih memuat, memang belum ada yang lain",
          },
        ],
        hint: "Cari bentuk dengan state itu. Apakah semua yang dia butuhkan ada, dan tidak ada yang lain?",
      },
      {
        title: "Tapi boolean lebih gampang",
        question:
          "Seorang rekan setim menyimpan `isLoading`, `isError`, dan `isDone` di satu object, bersama `error` opsional dan `data` opsional. Katanya itu lebih gampang dari union, dan dia akan hati-hati. Kemarin seorang pelanggan melihat error di atas data lama. Apa yang kamu bilang ke dia?",
        sample:
          "Tiga boolean menghasilkan delapan kombinasi, dan cuma tiga yang masuk akal. Type-mu membolehkan kedelapannya, ditambah error yang berdampingan dengan data, jadi TypeScript tidak bisa menolong dan semuanya bergantung pada apakah semua orang selalu hati-hati. Pakai satu field yang menyebut statusnya, dan beri tiap status cuma miliknya sendiri: error kalau gagal, data kalau selesai. Dengan begitu error bersama data lama tidak lolos TypeScript, dan setelah statusnya dicek kamu bisa membaca data tanpa bertanya-tanya apakah isinya ada.",
      },
    ],
  },
  never: {
    title: "Sudah semuanya belum",
    summary: "Dapat error untuk kasus yang kelupaan",
    blocks: [
      {
        title: "Kosongkan mejanya",
        body: "Tangani kasusnya satu per satu, dan angkat masing-masing dari meja. Kalau semua selesai, mejanya kosong, dan TypeScript punya type yang artinya sudah tidak ada sisa: `never`. Jadi di akhir, simpan sisanya di variabel bertipe `never`. Kalau mejanya kosong, aman. Tapi kasus baru yang belum ditangani masih tergeletak di situ, tidak muat di `never`, dan kamu dapat error.",
      },
      {
        title: "Uang kembali",
        question:
          "Minggu lalu refunded ditambahkan ke Status, dan tidak ada yang mengubah label. Apa yang dilihat orang yang uangnya sudah dikembalikan?",
        options: [
          "Tidak ada, TypeScript menghentikannya",
          "undefined, karena belum ada labelnya",
          "Paid",
        ],
        why: "Baris terakhir menampung semua sisanya, termasuk yang belum ada saat baris itu ditulis. Hasilnya string, jadi TypeScript tidak punya alasan untuk protes",
      },
      {
        title: "Badge untuk semua",
        prompt:
          "Tulis isi `badge`: new menghasilkan `Received`, paid menghasilkan `Paid`, dan sent menghasilkan `On its way`. Kalau ada yang menambah status, TypeScript harus menolak function ini sampai status itu juga punya badge",
        again: [
          "Ada yang menambah refunded, dan TypeScript tidak protes. Tangani ketiganya, lalu tulis bahwa tidak boleh ada yang tersisa",
        ],
        hints: [
          "Kalau return terakhir menampung semuanya, yang baru juga ikut masuk. Jadi tidak boleh ada dari ketiganya yang jadi sisa",
          "Setelah tiga pengecekan, mejanya kosong. Apa type status di situ?",
          "Beri masing-masing if sendiri. Lalu simpan status di const bertipe never, dan return itu",
        ],
      },
      {
        title: "Warna dari luar",
        question:
          "Server-nya lebih baru dari halamannya, dan act menerima blue darinya. Apa yang terjadi di browser?",
        options: [
          "Jalan terus, dan act mengembalikan blue",
          "Melempar error, karena never tidak bisa berisi nilai",
          "TypeScript menghentikannya sebelum sampai di situ",
        ],
        why: "Type sudah hilang saat kodenya jalan, begitu juga never. Dia menolongmu saat menulis kode, bukan menolong pengunjung. Kalau nilainya datang dari luar, lempar error di tempat terakhir itu",
      },
      {
        title: "Kabar soal pesanan",
        prompt:
          "Tulis isi `news`: satu kalimat untuk tiap jenis, seperti di hasil di bawah. Jenis baru harus jadi error di sini sampai ditangani. Dan kalau tetap ada yang lolos, lempar error yang bertuliskan `Unknown update`",
        again: [
          "Ada yang menambah jenis lost, dan TypeScript tidak protes. Apa type update kalau semua jenis sudah ditangani?",
        ],
        cases: ["server yang lebih baru mengirim jenis lost"],
        hints: [
          "Ada empat hal: tiga kalimat, dan rencana untuk yang harusnya tidak mungkin",
          "Cek update.kind untuk masing-masing. Setelah itu tidak ada yang tersisa, jadi tulis itu sebagai type, lalu lempar error",
          'Tiga if yang masing-masing punya return, lalu const bertipe never berisi update, lalu throw new Error("Unknown update")',
        ],
      },
    ],
  },
  unknown: {
    title: "Jangan percaya, cek dulu",
    summary: "Lihat isi data dari luar sebelum memakainya",
    blocks: [
      {
        title: "Paket yang masih tersegel",
        body: '`JSON.parse` mengubah teks dari server jadi nilai. Apa isinya? `any` bilang: pakai saja, apa pun itu. `unknown` bilang: masih tersegel, lihat dulu. `typeof` mengenali object, tapi untuk `null` dia juga menjawab "object", kesalahan lama di JavaScript. `in` bertanya apakah sebuah field ada. Setelah tiap pengecekan, TypeScript tahu sedikit lebih banyak.',
      },
      {
        title: "Pokoknya percaya",
        question:
          "as User menyuruh TypeScript menganggap nilainya User. Tapi server ini menulis nama, bukan name. Apa yang terjadi?",
        options: [
          "as melempar error, karena bentuknya salah",
          "Crash di user.name.length",
          "TypeScript bilang nama itu bukan name",
        ],
        why: "as tidak mengecek apa pun. Dia menyuruh TypeScript percaya, dan sudah hilang saat kodenya jalan. user.name isinya undefined, dan undefined tidak punya length",
      },
      {
        title: "Apa yang kamu tangkap",
        prompt:
          "Apa pun bisa dilempar, jadi yang kamu terima di `catch` itu `unknown`. Tulis isi `messageOf`: error sungguhan mengembalikan `message`-nya, teks mengembalikan dirinya sendiri, dan sisanya mengembalikan `Something went wrong`. `error instanceof Error` memberi tahu apakah itu error sungguhan",
        cases: [
          "yang masuk null, atau error dengan teks lain",
          "yang dilempar cuma mirip error",
        ],
        hints: [
          "Ada tiga jenis yang bisa masuk, dan kamu baru tahu setelah melihatnya",
          "Pengecekan untuk error sungguhan ada di soalnya. Untuk teks, kamu sudah tahu dari level Dasar",
          "Pertama instanceof Error, lalu typeof untuk string, dan di akhir kalimat untuk semua sisanya",
        ],
      },
      {
        title: "Cek sekali, di pintu masuk",
        body: "Kamu tidak mau mengulang pengecekan ini di tiap halaman. Taruh di satu function yang mengembalikan `data is User`, namanya type guard. Setelah `true`, TypeScript menganggap nilainya User. Dia percaya padamu, seperti dengan `as`: guard yang lupa satu field meloloskan yang salah. Jadi cek semua field. Untuk bentuk yang besar, orang memakai library yang melakukannya.",
      },
      {
        title: "Ini pesanan bukan",
        prompt:
          "Tulis isi `isOrder`. Dia cuma menjawab `true` kalau semua isi Order ada, dan jenis isi tiap field benar",
        cases: [
          "name tidak ada, name berupa angka, atau sama sekali bukan object",
        ],
        hints: [
          "Tulis dulu apa saja yang harus benar: dia object, dia bukan null, lalu dua hal untuk tiap field",
          "isUser melakukannya untuk satu field. Order punya dua, dan salah satunya angka",
          "Sambung semuanya dengan &&: object, bukan null, name ada dan isinya teks, total ada dan isinya angka",
        ],
      },
      {
        title: "Lihat dulu, atau lanjut",
        question: "Apakah nilai ini harus dicek saat kodenya jalan?",
        groups: ["Cek dulu", "Percaya type"],
        items: [
          {
            text: "Jawaban server yang berjanji selalu mengirim sebuah `Order`",
            why: "Janji itu bukan pengecekan. Server-nya bisa berubah, atau menjawab dengan halaman error",
          },
          {
            text: "Total yang baru dijumlahkan function-mu sendiri satu baris sebelumnya",
            why: "Dibuat di kode ini juga, dan TypeScript mengikutinya dari awal",
          },
          {
            text: "Pengaturan yang disimpan aplikasimu sendiri di browser tahun lalu",
            why: "Yang menulisnya versi lama, mungkin bentuknya lain, dan siapa pun bisa mengubahnya di situ",
          },
          {
            text: "Pesanan yang sudah lewat `isOrder` saat masuk",
            why: "Sudah dilihat sekali, di pintu masuk, dan itu cukup",
          },
          {
            text: "Nomor halaman di address bar",
            why: "Siapa pun bisa mengetik apa saja di situ, dan isinya selalu teks",
          },
          {
            text: "Daftar kota yang ditulis langsung di kode",
            why: "TypeScript membaca daftarnya sebelum kodenya jalan, jadi isinya tidak bisa jadi lain nanti",
          },
        ],
        hint: "Apakah TypeScript melihat nilai ini dibuat, atau nilainya datang dari luar?",
      },
    ],
  },
  satisfies: {
    title: "Dicek, tapi tetap persis",
    summary: "Cek sebuah nilai tanpa kehilangan isi aslinya",
    blocks: [
      {
        title: "Petugas pemeriksa",
        body: "Type setelah titik dua itu label baru yang menutupi label lama, dan TypeScript mengikuti label itu. Kalau tulisannya `Record<string, number>`, nama-namanya terlupakan. `satisfies` itu petugas pemeriksa. Dia mengecek apakah nilainya cocok, dan membiarkan label aslinya. Jadi nilai yang salah tetap error, dan nama-nama di dalamnya tetap dikenal.",
        code: "const prices = {\n  tea: 8,\n  cake: 15,\n} satisfies Record<string, number>\n\nprices.tea // angka\nprices.juice // error, tidak ada juice",
      },
      {
        title: "Semua halaman",
        prompt:
          "Taruh kedua halaman di `routes`, dengan nama `home` dan `cart`. Masing-masing harus berupa `Route`, jadi halaman tanpa `login` itu error. Dan nama yang tidak ada, seperti `routes.crat`, juga harus error",
        probes: [
          "TypeScript membolehkan routes.crat, padahal tidak ada halaman itu",
        ],
        again: [
          "Halaman tanpa login masih bisa masuk. Tidak ada yang mengecek apakah isinya Route",
          "Halaman tanpa path masih bisa masuk. Cocokkan dengan Route",
        ],
        cases: ["keranjangnya pindah ke /basket"],
        hints: [
          "Ada dua keinginan: cek tiap halaman, dan ingat namanya. Label setelah titik dua cuma melakukan salah satunya",
          "Petugasnya berdiri di belakang object. Dia mencocokkannya dengan apa? Nama-nama yang isinya Route",
          "const routes = sebuah object berisi home dan cart, lalu satisfies Record<string, Route>",
        ],
      },
      {
        title: "Type dari sebuah nilai",
        body: 'Di dalam type, `typeof` mengambil type dari nilai yang sudah ada. Taruh `keyof` di depannya dan kamu dapat nama-namanya: `keyof typeof prices` itu `"tea" | "cake"`. Sekarang namanya cuma ditulis di satu tempat, di nilainya sendiri. Tambah minuman di situ, dan type-nya ikut tahu.',
      },
      {
        title: "Cuma halaman yang ada",
        prompt:
          "`go` menerima nama sebuah halaman. Tulis type `PageName`, supaya nama yang tidak ada di `pages` jadi error. Kalau ada yang menambah halaman, namanya harus langsung bisa dipakai",
        probes: ["Halaman yang tidak ada masih bisa masuk"],
        again: [
          'Ada yang menambah help ke pages, dan go("help") jadi error. Ambil nama-namanya dari pages langsung',
        ],
        hints: [
          "Nama-namanya sudah ditulis satu kali. Jangan ditulis lagi",
          "pages itu nilai. Ambil dulu type-nya, lalu nama-nama di type itu",
          "Dua kata di depan pages: satu untuk nama-namanya, dan satu untuk type dari sebuah nilai",
        ],
      },
      {
        title: "Gelas yang kelewat besar",
        question:
          "(typeof sizes)[number] itu type dari item mana pun di daftar. Kenapa huge boleh?",
        options: [
          "Buat TypeScript itu daftar teks apa saja, karena masih bisa bertambah",
          "[number] cuma mengecek jumlah itemnya",
          "Daftar yang dibuat dengan const tidak bisa dipakai di type",
        ],
        why: 'const cuma mengunci namanya ke daftar ini. Orang masih bisa push huge ke dalamnya, jadi buat TypeScript tiap item itu teks biasa. Tulis as const di belakang daftarnya, dan isinya tidak bisa berubah lagi: sekarang Size itu "small" | "large". Yang ini tidak menyembunyikan apa pun, type-nya malah jadi lebih ketat',
      },
      {
        title: "Label atau petugas",
        question: "Type-nya ditulis di mana?",
        groups: ["Setelah titik dua", "Dengan satisfies"],
        items: [
          {
            text: "`user` sekarang `undefined`, dan jadi `User` setelah ada yang login",
            why: "Isinya berubah nanti, jadi dari awal dia butuh type yang lebih luas",
          },
          {
            text: "Tabel warna, dan nama-namanya jadi type `Color`",
            why: "Nama-namanya harus tetap dikenal, dan tiap warna tetap dicek",
          },
          {
            text: "Pesanan yang diterima sebuah function",
            why: "Nilainya belum ada, baru janji soal apa yang akan datang",
          },
          {
            text: "Daftar yang mulai kosong lalu terisi pesanan",
            why: "Daftar kosong tidak bilang apa yang masuk nanti, jadi kamu yang harus bilang",
          },
          {
            text: "Pengaturan tiap halaman. Judul yang hilang itu error, begitu juga `settings.hoem`",
            why: "Dua keinginan sekaligus: cek isinya, dan ingat nama persisnya",
          },
        ],
        hint: "Apakah nilainya sudah lengkap di sini, dan apakah nama persisnya kamu butuhkan nanti?",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Status pembayaran",
    summary: "Susun type pembayaran supaya status yang salah jadi error",
    blocks: [
      {
        title: "Lunas, tapi juga ditolak",
        body: "Jumat lalu halaman sebuah toko menampilkan Paid dengan warna hijau, dan tepat di bawahnya Card declined. Pelanggannya sampai menelepon dua kali. Dan sejak ada pengembalian uang, pesanan itu juga tampil sebagai Paid. Kode lamanya menyimpan beberapa boolean dan percaya apa pun yang dikirim bank. Kamu akan menulisnya ulang, supaya status yang salah ditolak TypeScript.",
      },
      {
        title: "Semua kemungkinannya",
        prompt:
          "Tulis `Payment`. Isi `status`-nya waiting, paid, atau failed. Cuma yang paid punya `amount`, sebuah angka, dan `receipt`, sebuah teks. Cuma yang failed punya `reason`. Campuran lain tidak cocok",
        probes: [
          "Pembayaran masih bisa lunas dan ditolak sekaligus",
          "Yang paid tanpa receipt masih cocok",
          "Yang paid tanpa amount masih cocok",
          "amount masih menerima teks",
          "receipt masih menerima angka",
          "Yang failed tanpa reason masih cocok",
          "reason masih menerima angka",
          "Yang waiting sudah bisa punya amount",
          "status masih menerima kata lain",
        ],
        hints: [
          "Tiga bentuk, masing-masing cuma berisi miliknya sendiri",
          "Ada satu field di ketiganya, dan isinya satu kata yang persis di tiap bentuk",
          'Sambung tiga object dengan |. Yang pertama { status: "waiting" }, yang lain juga punya field sendiri',
        ],
      },
      {
        title: "Yang dibaca pelanggan",
        prompt:
          "Tulis isi `message`: satu kalimat untuk tiap status, seperti di hasil di bawah. Bulan depan ada pengembalian uang. Kalau itu ditambahkan ke `Payment`, TypeScript harus menolak function ini sampai punya kalimat untuknya",
        again: [
          "Ada yang menambah refunded, dan TypeScript tidak protes. Orang yang uangnya dikembalikan membaca kalimat yang salah",
        ],
        cases: ["ada yang membayar 125, atau uangnya habis"],
        hints: [
          "Tidak boleh ada dari ketiganya yang jadi sisa, atau pengembalian uang ikut masuk ke situ",
          "Cek status untuk masing-masing. Type apa yang tersisa kalau semuanya sudah ditangani?",
          "Tiga if yang punya return, lalu const bertipe never berisi payment",
        ],
      },
      {
        title: "Yang dikirim bank",
        prompt:
          "Kalau pembayarannya berhasil, bank mengirim object berisi `amount` dan `receipt`. Tulis isi `toPayment`: dia mengubahnya jadi `Payment` yang paid. Yang lain tetap `waiting`. Belum ada yang tahu uangnya sudah masuk atau belum, dan orang yang membaca failed bisa membayar dua kali",
        cases: ["receipt tidak ada, jawabannya cuma teks, atau amount-nya 0"],
        hints: [
          "Belum ada yang diketahui soal data. Apa saja yang harus benar sebelum kamu boleh menyebutnya paid?",
          "Sebuah object, bukan null, lalu kedua field-nya: apakah ada, dan apakah jenisnya benar?",
          "Satu if berisi semua pengecekan yang disambung &&. Di dalamnya return bentuk paid, dengan data.amount dan data.receipt disebut satu per satu, karena cuma itu yang sudah dicek. Setelahnya, yang waiting",
        ],
      },
      {
        title: "Warna untuk masing-masing",
        prompt:
          "Buat `colors`: orange untuk waiting, green untuk paid, dan red untuk failed. Status tanpa warna harus jadi error, termasuk yang baru ditambahkan nanti, dan begitu juga salah ketik seperti `colors.piad`",
        probes: [
          "TypeScript membolehkan colors.piad",
          "Warnanya harus berupa teks",
          "Isi warnanya masih bisa apa saja",
        ],
        again: [
          "Ada yang menambah refunded, dan tidak ada peringatan bahwa warnanya belum ada. Ambil nama-namanya dari Payment",
        ],
        hints: [
          "Daftar namanya sudah ada, di dalam Payment",
          "Kamu bisa meminta type salah satu field dari sebuah bentuk. Dan kamu tahu type untuk satu nilai per nama",
          'Payment["status"] itu daftar namanya. Pakai itu sebagai bagian pertama dari Record',
        ],
      },
      {
        title: "Ubah dengan aman",
        prompt:
          "Pesanan, pelanggan, dan pengembalian uang semuanya punya `id`, sebuah angka. Tulis satu function, `change`, untuk semuanya. Dia menerima satu baris dan cuma field yang berubah, lalu mengembalikan baris baru dengan jenis yang sama. Field yang tidak ada itu error, begitu juga `id`. Dan kalau tetap ada `id` yang lolos, yang dipakai yang lama",
        probes: [
          "id masih bisa diubah",
          "Field yang salah ketik masih bisa masuk",
          "total masih bisa jadi teks",
          "Barisnya harus kembali dengan semua isinya, walaupun tidak ada yang berubah",
          "Labelnya hilang: barisnya kembali dengan field yang tidak pernah ada",
          "Baris tanpa id masih bisa masuk",
        ],
        cases: [
          "dua field berubah, atau tidak ada sama sekali",
          "sebuah form ikut mengirim id lain",
        ],
        needs: NO_ANY,
        hints: [
          "Jenis barisnya baru ketahuan saat dipanggil, tapi tiap baris punya id",
          "Perubahannya dibuat dari jenis yang sama: tanpa id, dan semua field-nya opsional",
          'change<T extends { id: number }> menerima row, sebuah T, dan changes, yaitu Partial dari Omit<T, "id">. Return keduanya disebar di object baru, dengan id lama paling akhir',
        ],
      },
    ],
  },
}
