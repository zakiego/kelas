import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./typescript-advanced"
import { intermediate } from "./typescript-intermediate"

export const typescript: LessonTexts["paths"]["typescript"] = {
  title: "Belajar TypeScript",
  summary:
    "Menambahkan type ke JavaScript, supaya kesalahan ketahuan sebelum kodenya jalan",
  levels: {
    basic: {
      goal: "menulis type untuk variabel, function, dan object, dan menangani nilai yang bisa berupa teks atau angka",
      needs: "JavaScript Dasar",
    },
    intermediate: {
      goal: "menulis type yang membuat status yang salah jadi error sebelum kodenya jalan",
      needs: "TypeScript Dasar dan JavaScript Menengah",
    },
    advanced: {
      goal: "menulis type untuk sebuah library sampai pemakainya tidak perlu menulis type sendiri",
      needs: "TypeScript Menengah",
    },
  },
  lessons: {
    types: {
      title: "Type untuk variabel",
      summary: "Menentukan jenis nilai yang boleh disimpan sebuah variabel",
      blocks: [
        {
          title: "Type menentukan nilai yang boleh masuk",
          body: "TypeScript adalah JavaScript yang ditambah type. Type menentukan jenis nilai yang boleh ada di suatu tempat. Type `string` untuk teks, dan `number` untuk angka. Type ditulis setelah nama variabelnya, dipisah titik dua: `const age: number = 30`.\n\nTypeScript memeriksa type sebelum kodemu jalan. Kalau sebuah nilai tidak cocok dengan type-nya, kamu langsung melihat error. Di JavaScript, kesalahan seperti itu baru ketahuan nanti, waktu programnya bertingkah aneh.\n\nDi gambar ini, tiap kotak adalah variabel, dan type di kotaknya menentukan apa yang bisa masuk. Coba juga masukkan nilai ke kotak yang salah. Kode di bawah membuat dua variabel yang sama, dan baris terakhir mencetak keduanya.",
        },
        {
          title: "Buat dua variabel dengan type",
          prompt:
            "Baris terakhir mencetak kalimat yang berisi `city` dan `rivers`. Buat kedua variabel itu, dan tulis type masing-masing setelah namanya. Kotanya Bogor, dan sungainya ada 5",
          probes: [
            "city harus bisa dipakai sebagai teks dan rivers sebagai angka. Salah satu type-nya belum membolehkan itu",
            "Sekarang city bisa dipakai sebagai angka, jadi type-nya terlalu longgar",
            "Sekarang rivers bisa dipakai sebagai teks, jadi type-nya terlalu longgar",
          ],
          hints: [
            "Lihat kedua nilainya. Yang satu teks, yang satu lagi angka",
            "Di langkah bacaan, type ditulis setelah nama variabel dan sebelum tanda sama dengan",
            "Tulis const, nama, titik dua, type, tanda sama dengan, lalu nilainya. Lakukan itu sekali untuk tiap variabel",
          ],
        },
        {
          title: "Cocokkan nilai dengan type-nya",
          question: "Apa kata TypeScript soal baris ini?",
          options: [
            "Error",
            "Tidak ada masalah, dan age jadi angka 30",
            "Tidak ada masalah, dan age berisi teks 30",
          ],
          why: 'Tanda kutip membuat "30" jadi string, padahal `age` cuma menerima number. TypeScript tidak mengubah teks jadi angka untukmu, walaupun isinya cuma angka. Kesalahannya dilaporkan, dan kamu memperbaikinya dengan menghapus tanda kutipnya',
        },
      ],
    },
    functions: {
      title: "Type untuk function",
      summary: "Menentukan apa yang masuk ke function dan apa yang keluar",
      blocks: [
        {
          title: "Memberi type pada parameter dan hasilnya",
          body: 'Tiap parameter sebuah function diberi type, dan cara menulisnya sama seperti di variabel: nama, titik dua, lalu type-nya. Setelah kurung tutup `)` ada satu type lagi. Itu return type, yang menentukan jenis nilai yang dikembalikan function-nya.\n\nDi kode ini, `add` menerima dua angka, `a` dan `b`, dan mengembalikan angka. TypeScript memeriksanya di dua tempat. Di dalam function, nilai setelah `return` harus berupa angka. Lalu di setiap tempat kamu memanggil `add`, kedua nilainya harus angka. Jadi `add(2, 3)` boleh, dan `add("2", 3)` error.\n\nIni juga membantu orang yang memakai function-mu. Dari baris pertama saja mereka tahu apa yang harus dimasukkan dan apa yang didapat.',
        },
        {
          title: "Tulis baris pertama sebuah function",
          prompt:
            "`echo` mengulang sebuah kata: `word.repeat(times)` menghasilkan teks itu berturut-turut sebanyak yang diminta. Tulis baris pertama function-nya, sampai tanda `{`. Function ini menerima `word` berupa teks dan `times` berupa angka, lalu mengembalikan teks",
          probes: [
            "Hasil echo harus bisa dipakai sebagai teks",
            "word masih menerima angka",
            "times masih menerima teks",
            "Hasil echo bisa dipakai sebagai angka, jadi return type-nya terlalu longgar",
          ],
          cases: ["dipanggil dengan go dan 2"],
          hints: [
            "Ada tiga hal yang butuh type di sini: kedua parameter, dan nilai yang dikembalikan",
            "Type tiap parameter ditulis tepat setelah namanya. Return type ditulis setelah kurung tutup )",
            "Barisnya mirip baris pertama add di langkah bacaan. Yang beda cuma namanya, dan tidak semua type-nya number",
          ],
        },
        {
          title: "Kembalikan yang diminta return type-nya",
          prompt:
            "`letters` menerima dua teks, dan return type-nya `number`. Tulis isi function-nya: kembalikan jumlah huruf kedua teks itu kalau digabung",
          cases: ["dipanggil dengan hi dan you"],
          hints: [
            "Kalau a dan b teks, a + b menyambung keduanya jadi satu teks yang lebih panjang. Return type di sini tidak membolehkan teks",
            "Kamu butuh jumlah huruf di tiap teks. Di JavaScript Dasar, itu didapat dengan sesuatu yang ditulis setelah teksnya",
            "Return length dari a ditambah length dari b",
          ],
        },
      ],
    },
    arrays: {
      title: "Type untuk array",
      summary: "Menentukan jenis item yang boleh ada di sebuah array",
      blocks: [
        {
          title: "Type array menyebut type itemnya",
          body: "Type sebuah array menentukan jenis item di dalamnya. Tulis type satu itemnya, lalu tambahkan `[]` di belakangnya. Jadi `number[]` itu array berisi angka, dan `string[]` itu array berisi string. Jumlah itemnya bebas, dan array-nya juga boleh kosong.\n\nDi kode ini, `scores` berisi tiga angka dan `names` berisi dua string. TypeScript mencocokkan setiap item dengan type-nya, termasuk item yang baru kamu tambahkan nanti dengan `push`.\n\nIni juga membantu waktu kamu mengambil itemnya. Di `for (const name of names)`, TypeScript tahu bahwa `name` itu string, jadi `name.length` bisa langsung dipakai tanpa menulis type lagi.",
        },
        {
          title: "Beri type pada array kosong",
          prompt:
            "Buat `names`, array yang awalnya kosong. Type-nya harus memastikan bahwa cuma teks yang bisa ditambahkan",
          probes: [
            "names belum menerima teks",
            "names masih menerima angka. Tulis type-nya",
          ],
          cases: ["ada satu nama lagi yang masuk"],
          hints: [
            "Array kosong belum punya item yang bisa dilihat TypeScript. Jadi kamu yang harus menyebutkan jenis itemnya nanti",
            "Type sebuah array itu type satu itemnya, dengan sepasang kurung siku di belakangnya",
            "Tulis const names, titik dua, type untuk array berisi teks, tanda sama dengan, lalu array kosong",
          ],
        },
        {
          title: "Periksa item di sebuah array",
          question: "Apa kata TypeScript soal baris ini?",
          options: [
            "Tidak ada masalah, array boleh berisi apa saja",
            "Error",
            "Tidak ada masalah, tapi 42 tidak ikut masuk ke names",
          ],
          why: "`string[]` artinya setiap item harus string, sedangkan 42 itu number. Di JavaScript keduanya boleh dicampur dalam satu array, jadi di sana baris ini tidak masalah. TypeScript melaporkan item yang tidak cocok, dan tidak pernah membuangnya sendiri",
        },
        {
          title: "Cari panjang kata terpanjang",
          prompt:
            "`longest` menerima array berisi kata dan mengembalikan jumlah huruf kata yang terpanjang. Tulis bagian tengahnya, supaya di akhir `max` berisi jumlah itu. Untuk array kosong, isinya tetap 0",
          cases: [
            "kata terpanjangnya ada di urutan pertama",
            "daftarnya kosong",
          ],
          hints: [
            "max mulai dari 0. Pikirkan satu kata dulu: kapan max harus berubah?",
            "Telusuri words dengan loop, dan bandingkan jumlah huruf tiap kata dengan max",
            "Kalau sebuah kata punya lebih banyak huruf daripada max, isi max dengan jumlah huruf kata itu",
          ],
        },
      ],
    },
    objects: {
      title: "Type untuk object",
      summary:
        "Menuliskan field apa saja yang dimiliki sebuah object, lalu memakai type itu lagi",
      blocks: [
        {
          title: "Menjelaskan object dengan type buatanmu",
          body: "Dengan kata `type`, kamu membuat type sendiri dan memberinya nama. Untuk object, tulis daftar field-nya di antara kurung kurawal. Setelah titik dua yang ditulis type, bukan nilai. Daftar ini disebut bentuk (shape) object-nya.\n\nDi kode ini, `User` adalah type dengan dua field: `name` berupa string dan `age` berupa angka. Biasanya nama type diawali huruf besar. `const ana: User` artinya `ana` harus punya bentuk ini, jadi TypeScript mencocokkan object-nya dengan daftar itu, field demi field.\n\nBentuknya cukup ditulis sekali, lalu dipakai untuk semua user di programmu. Kalau kamu salah mengetik nama field, misalnya `ana.nmae`, itu juga error.",
        },
        {
          title: "Tulis type untuk sebuah buku",
          prompt:
            "`dune` ditandai sebagai `Book`, tapi type itu belum ada. Tulis type-nya. Setiap buku harus punya judul dan jumlah halaman",
          probes: [
            "Buku lain yang punya title dan pages juga harus cocok, bukan cuma dune",
            "Book tanpa title masih diterima",
            "Book tanpa pages masih diterima",
            "pages masih menerima teks",
            "title masih menerima angka",
          ],
          hints: [
            "Lihat object di dune. Field-nya apa saja, dan jenis nilainya apa?",
            "Tiap field di dune dapat satu baris di type-nya. Setelah titik dua, tulis type di tempat dune punya nilai",
            "Mulai dengan type Book = dan kurung kurawal buka. Lalu tulis satu baris untuk title dan satu untuk pages, dan tutup kurungnya",
          ],
        },
        {
          title: "Cocokkan object dengan type-nya",
          question: "Apa kata TypeScript soal bo?",
          options: [
            "Tidak ada masalah, dan age jadi 0",
            "Tidak ada masalah, dan age isinya undefined",
            "Error",
          ],
          why: "`User` punya dua field, dan object-nya harus punya keduanya. `bo` tidak punya `age`, jadi TypeScript melaporkannya. Di JavaScript, `bo.age` isinya `undefined` dan tidak ada yang memberi tahu kamu. TypeScript juga tidak mengisikan nilainya untukmu",
        },
        {
          title: "Pakai field dari user mana pun",
          prompt:
            "Tulis isi `intro`: kembalikan kalimat berisi nama dan umur user-nya, seperti `Ana is 31`. Hasilnya harus benar untuk user mana pun",
          cases: ["user-nya Budi, umurnya 9"],
          hints: [
            "Yang beda di tiap user cuma nama dan umurnya. Keduanya field milik user",
            "Di soal buku tadi, dune.title membaca judulnya. Field milik user dibaca dengan cara yang sama",
            "Return template string, dengan user.name di tempat pertama dan user.age di tempat kedua",
          ],
        },
      ],
    },
    optional: {
      title: "Field opsional",
      summary: "Membolehkan field tidak diisi, dan menentukan penggantinya",
      blocks: [
        {
          title: "Tanda tanya membuat field jadi opsional",
          body: 'Kadang sebuah field tidak selalu ada. User yang satu punya nama panggilan, yang lain tidak. Dengan `?` setelah nama field, field itu jadi opsional, artinya object boleh tidak mengisinya. Di kode ini `ana` tidak punya `nickname`, dan TypeScript menerimanya. Tanpa `?`, itu error.\n\nWaktu memakai field opsional, kamu harus memikirkan kedua kemungkinannya. Operator `??` membantu di sini. Hasilnya adalah nilai di sebelah kiri kalau ada, dan kalau tidak ada, nilai di sebelah kanan. Misalnya, `ana.nickname ?? "none"` menghasilkan nama panggilan `ana`, atau teks `"none"` kalau dia tidak punya.',
          code: 'type User = {\n  name: string\n  nickname?: string\n}\n\nconst ana: User = { name: "Ana" } // aman',
        },
        {
          title: "Bolehkan hewan tanpa umur",
          prompt:
            "Tidak ada yang tahu umur Tom, jadi `tom` tidak punya `age`. Tulis type `Pet` supaya kedua hewan ini diterima. Setiap hewan harus punya nama",
          probes: [
            "Pet tanpa name masih diterima",
            "age masih menerima teks",
            "name masih menerima angka",
          ],
          hints: [
            "Bandingkan rex dan tom. Field mana yang ada di keduanya, dan mana yang tidak ada di salah satunya?",
            "Di langkah bacaan, nickname boleh tidak diisi. Lihat apa yang ditulis di belakang nama field itu",
            "name itu field biasa berisi teks. age berisi angka, dan ada tanda tanya tepat setelah namanya",
          ],
        },
        {
          title: "Membaca field yang tidak diisi",
          question:
            "Di langkah bacaan, `ana` tidak punya nama panggilan. Apa yang kamu dapat kalau membaca `ana.nickname`?",
          options: ["String kosong", "undefined", "Error"],
          why: "Membaca field yang tidak ada menghasilkan `undefined`, sama seperti di JavaScript. Tanda `?` membuat TypeScript menerimanya, tapi tidak mengisi nilai apa pun. `??` memakai nilai di kanannya kalau yang di kiri `undefined` atau `null`. String kosong itu tetap sebuah nilai, jadi `??` memakainya",
        },
        {
          title: "Sapa orang dengan nama panggilannya",
          prompt:
            "Tulis isi `hello`: kembalikan sapaan dengan nama panggilannya, seperti `Hi, Nana`. Kalau user-nya tidak punya nama panggilan, pakai namanya",
          cases: ["Citra tidak punya nama panggilan"],
          hints: [
            "Budi tidak punya nickname, jadi user.nickname miliknya undefined",
            "Di langkah bacaan ada operator yang memakai nilai kedua kalau yang pertama tidak ada",
            "Return template string berisi Hi dan koma. Di tempat kosongnya, tulis user.nickname, lalu ??, lalu user.name",
          ],
        },
      ],
    },
    unions: {
      title: "Union type",
      summary: "Mendaftar apa saja yang boleh jadi isi sebuah nilai",
      blocks: [
        {
          title: "Union mendaftar semua kemungkinan sebuah nilai",
          body: 'Union type adalah daftar pilihan yang dipisah tanda `|`. Tanda itu dibaca "atau". Pilihannya bisa berupa nilai tertentu. Di kode ini, `Size` adalah union dari tiga teks, jadi sebuah `Size` isinya `"small"`, `"medium"`, atau `"large"`. Variabel `cup` mulai dengan salah satunya, lalu diganti dengan yang lain.\n\nBisa saja `cup` diberi type `string`, tapi itu artinya teks apa pun boleh. Salah ketik seperti `"smal"` juga ikut diterima, dan baru ketahuan nanti.\n\nPilihannya juga bisa berupa type, jadi semua nilai dari type itu boleh. `number | boolean` menerima angka apa pun, dan juga `true` dan `false`, karena `boolean` adalah type untuk kedua nilai itu.',
          code: 'type Size = "small" | "medium" | "large"\n\nlet cup: Size = "small"\ncup = "large" // aman',
        },
        {
          title: "Beri cup nilai baru",
          question: "Apa kata TypeScript soal baris terakhir?",
          options: [
            "Error",
            "Tidak ada masalah, dan cup jadi huge",
            "Tidak ada masalah, dan cup jadi large, ukuran yang paling dekat",
          ],
          why: '`"huge"` tidak ada di antara ketiga pilihan di `Size`, jadi TypeScript memberi error. Itu memang teks, sama seperti yang lain, tapi kalau union-nya berisi teks tertentu, yang diterima cuma teks yang ada di daftarnya',
        },
        {
          title: "Buat variabel untuk teks atau angka",
          prompt:
            "Baris yang sudah ada mengisi `id` dengan teks dulu, lalu dengan angka. Buat variabel `id` sebelum itu, tanpa nilai. Type-nya menerima teks apa pun dan angka apa pun, dan tidak menerima yang lain",
          probes: [
            "id masih menerima true dan false, jadi type-nya terlalu longgar",
            "id harus menerima teks apa pun dan angka apa pun, bukan cuma kedua nilai di bawah",
          ],
          hints: [
            "id diberi nilai baru nanti, jadi pikirkan const atau let. Dan type-nya butuh dua pilihan",
            "Di langkah bacaan, number | boolean adalah union dari dua type utuh. Di sini kamu butuh dua type yang mana?",
            "Tulis let id, titik dua, lalu type untuk teks dan type untuk angka dengan | di antaranya. Tanda sama dengan dan nilainya tidak perlu",
          ],
        },
        {
          title: "Tulis type untuk lampu lalu lintas",
          prompt:
            "Lampu lalu lintas isinya `red`, `yellow`, atau `green`, tidak ada yang lain. Tulis type `Light` untuk itu. Setelah itu buat `now`, variabel dengan type `Light` yang nilainya `red`",
          probes: [
            "Light harus menerima red, yellow, dan green",
            "Light masih menerima yang lain, misalnya blue",
            "Light masih menerima blue",
            "now harus berupa Light",
            "Type now terlalu longgar. Pakai type yang baru kamu buat",
          ],
          hints: [
            "Type string menerima teks apa pun. Di sini cuma tiga teks tertentu yang boleh",
            "Lihat Size di langkah bacaan. Itu juga union dari tiga teks yang persis",
            "Pertama tulis type Light = dan ketiga katanya, masing-masing di antara kutip, dengan | di antaranya. Lalu buat now, dengan Light setelah titik duanya",
          ],
        },
      ],
    },
    narrowing: {
      title: "Narrowing",
      summary: "Mencari tahu type mana dari sebuah union yang kamu pegang",
      blocks: [
        {
          title: "Memeriksa type sebuah nilai dengan typeof",
          body: '`string | number` bisa berisi teks atau angka, dan ada hal yang cuma bisa dilakukan pada salah satunya. `toFixed(2)` menulis angka dengan dua desimal, dan `toUpperCase()` mengubah teks jadi huruf besar. Jadi cari tahu dulu mana yang kamu pegang.\n\n`typeof id` menghasilkan jenis nilainya sebagai teks, misalnya `"number"` atau `"string"`. Di kode ini, `if` membandingkannya dengan `"number"`. TypeScript memahami pengecekan itu: di dalam `if`, `id` sudah pasti angka.\n\n`return` di dalam `if` mengakhiri function untuk semua angka. Jadi di bawah `if` cuma mungkin string, dan TypeScript juga tahu itu. Mempersempit union jadi type yang lebih kecil seperti ini disebut narrowing.',
          code: 'function show(id: string | number) {\n  if (typeof id === "number") {\n    return id.toFixed(2) // di sini number\n  }\n  return id.toUpperCase() // di sini string\n}',
        },
        {
          title: "Memakai nilai tanpa mengeceknya",
          question: "Apa kata TypeScript soal function ini?",
          options: [
            "Tidak ada masalah dengan function-nya",
            "Tidak ada masalah, karena x diubah jadi string dulu",
            "Error: x bisa saja number",
          ],
          why: "`x` bisa juga berupa angka, dan angka tidak punya `toUpperCase`. Untuk sebuah union, TypeScript cuma membolehkan yang bisa dilakukan pada semua type di dalamnya. Jadi kamu butuh `if` dengan `typeof x` dulu, dan setelah itu `toUpperCase` bisa dipakai di tempat `x` berupa string",
        },
        {
          title: "Kembalikan ukuran untuk teks dan angka",
          prompt:
            "`size` menerima teks atau angka, dan selalu mengembalikan angka. Untuk teks, hasilnya jumlah hurufnya. Untuk angka, hasilnya angka itu sendiri. Tulis isi function-nya",
          cases: ["x isinya hi, atau 100"],
          hints: [
            "Cuma teks yang punya length. Jadi sebelum memakainya, kamu harus tahu dulu x itu apa",
            "typeof x menghasilkan jenis nilainya sebagai teks. Bandingkan di dalam if, seperti di langkah bacaan",
            'Kalau typeof x sama dengan "string", return length dari x. Di bawah if itu x pasti angka, jadi return x',
          ],
        },
        {
          title: "Ubah teks dan angka dengan cara yang berbeda",
          prompt:
            "`boost` menerima teks atau angka. Angka dikembalikan setelah dikali dua. Teks dikembalikan dalam huruf besar, dengan `!` di ujungnya. Tulis isi function-nya",
          cases: ["x isinya 50, atau go"],
          hints: [
            "Yang bisa dikali cuma angka, dan yang bisa dijadikan huruf besar cuma teks. Jadi keduanya butuh kode yang berbeda",
            "Bedakan keduanya dengan typeof. Langkah bacaan juga menunjukkan cara mengubah teks jadi huruf besar",
            'Kalau x angka, return x * 2. Di bawah if itu, return x.toUpperCase() yang disambung dengan "!"',
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Label pengiriman",
      summary:
        "Menulis type dan function untuk mencetak label paket sebuah kurir",
      blocks: [
        {
          title: "Label paket yang salah tetap dicetak",
          body: "Sebuah kurir mencetak label untuk setiap paket. Minggu lalu ada paket yang tidak punya kota, dan ada paket dengan kecepatan yang tidak ditawarkan kurir itu. Programnya tetap mencetak kedua label itu.\n\nKamu akan menulis type untuk paketnya, supaya TypeScript menemukan kesalahan seperti ini sebelum programnya jalan. Setelah itu kamu menulis tiga function kecil. Yang pertama menjumlahkan berat semua paket di mobil. Yang kedua menulis semua berat dengan bentuk yang sama, untuk pesanan lama dan baru. Yang ketiga membuat teks labelnya.",
        },
        {
          title: "Tulis type untuk sebuah paket",
          prompt:
            "Tulis type `Parcel`, dengan field `city`, `weight`, `speed`, dan `note`. Beratnya berupa angka dalam kilo. Kecepatannya `normal` atau `fast`, tidak ada yang lain. Paket boleh tidak punya catatan, tapi ketiga field lainnya selalu ada",
          probes: [
            "Paket tanpa city masih diterima",
            "Paket tanpa weight masih diterima",
            "weight masih menerima teks",
            "speed masih menerima slow, padahal kurirnya tidak menawarkan itu",
            "note masih menerima angka",
            "city masih menerima angka",
          ],
          hints: [
            "Ada empat field, dan dua di antaranya butuh tambahan. Yang satu cuma membolehkan dua teks tertentu, yang satu lagi boleh tidak diisi",
            "Teks yang persis didaftar dengan | di antaranya. Field yang boleh tidak diisi punya tanda tepat setelah namanya",
            'speed itu "normal" | "fast", dan note diberi ? sebelum titik duanya. city dan weight type biasa',
          ],
        },
        {
          title: "Jumlahkan berat paket di mobil",
          prompt:
            "Tulis seluruh function `loadWeight`, dengan type untuk yang masuk dan untuk yang keluar. Function ini menerima array berisi paket dan mengembalikan berat semuanya dalam kilo. Untuk mobil yang kosong, hasilnya 0",
          probes: [
            "Hasil loadWeight harus bisa dipakai sebagai angka",
            "Hasil loadWeight bisa dipakai sebagai teks, jadi return type-nya terlalu longgar",
            "loadWeight masih menerima yang bukan paket",
          ],
          cases: ["mobilnya kosong"],
          hints: [
            "Baris pertama butuh dua type: satu untuk parameternya dan satu untuk hasilnya",
            "Satu paket punya type Parcel. Apa yang ditambahkan untuk array berisi paket?",
            "Awalnya function loadWeight(parcels: Parcel[]): number {. Di dalamnya, mulai jumlahnya dari 0 dan tambahkan parcel.weight di setiap putaran loop",
          ],
        },
        {
          title: "Tulis semua berat dengan bentuk yang sama",
          prompt:
            "Di pesanan lama, beratnya berupa teks, seperti `2 kg`. Di pesanan baru, beratnya angka dalam kilo, seperti `5`. Tulis isi `showWeight`: hasilnya selalu teks yang bentuknya seperti berat di pesanan lama",
          cases: ["pesanan lama beratnya 12 kg", "paketnya setengah kilo"],
          hints: [
            "Salah satu dari dua jenis itu bentuknya sudah benar. Mana yang masih harus diubah?",
            "Sebelum mengubah apa pun, cek dulu weight itu jenis nilai apa",
            'Kalau typeof weight sama dengan "number", return template string berisi beratnya, spasi, dan kg. Di bawah if itu, return weight',
          ],
        },
        {
          title: "Buat teks labelnya",
          prompt:
            "Tulis isi `label`: kembalikan kotanya, titik dua, dan catatannya, seperti `Solo: Fragile`. Kalau paketnya tidak punya catatan, isi tempat itu dengan `No note`",
          cases: ["catatannya Keep cold", "ada paket ke Malang tanpa catatan"],
          hints: [
            "Kotanya selalu ada, tapi catatannya bisa tidak ada. Kalau begitu, apa yang kamu dapat waktu membaca parcel.note?",
            "Ada operator yang memakai nilai kedua kalau yang pertama tidak ada",
            'Return template string berisi parcel.city, titik dua, dan parcel.note ?? "No note"',
          ],
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
