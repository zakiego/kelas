import type { LessonTexts } from "@/lessons/all"

export const typescript: LessonTexts["paths"]["typescript"] = {
  title: "Belajar TypeScript",
  summary: "Tambahkan type ke JavaScript dan jalankan tiap contohnya di sini",
  lang: "TypeScript",
  lessons: {
    types: {
      title: "Type yang kamu tulis",
      summary: "Tentukan isi yang boleh masuk",
      blocks: [
        {
          title: "JavaScript plus type",
          body: "Variabel itu kotak berlabel, dan type setelah titik dua menentukan apa yang boleh masuk. Kotak bertanda `number` tidak menerima teks, dan kotak bertanda `string` cuma menerima teks.",
        },
        {
          title: "Dua kotak dengan type",
          prompt:
            "Buat dua variabel yang dibutuhkan baris terakhir, lengkap dengan type-nya. Kotanya Bogor, dan sungainya ada 5",
          probes: [
            "Salah satu type tidak cocok dengan nilainya",
            "Type di city masih menerima apa saja",
            "Type di rivers masih menerima apa saja",
          ],
          hints: [
            "Yang satu berisi teks, yang satu lagi berisi angka",
            "Type ditulis di antara nama dan tanda sama dengan, setelah titik dua",
            "Tulis const, nama, titik dua, type, tanda sama dengan, lalu nilainya. Lakukan dua kali",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa kata TypeScript soal baris ini?",
          options: ["Error", "age jadi 30", "Tidak ada masalah"],
          why: '"30" itu string, sedangkan age cuma menerima number',
        },
      ],
    },
    functions: {
      title: "Function dengan type",
      summary: "Beri type untuk input dan hasilnya",
      blocks: [
        {
          title: "Input dan output",
          body: "Beri type di tiap parameter, dan type hasilnya setelah `)`. Setelah itu TypeScript memeriksa setiap pemanggilan.",
        },
        {
          title: "Tulis baris pertamanya",
          prompt:
            "Tulis baris pertama `echo`, sampai tanda `{`. Dia menerima `word` berupa teks dan `times` berupa angka, lalu mengembalikan teks",
          probes: [
            "echo harus mengembalikan teks",
            "word masih menerima angka",
            "times masih menerima teks",
            "echo harus mengembalikan teks, bukan yang lain",
          ],
          cases: ["dipanggil dengan go dan 2"],
          hints: [
            "Ada tiga hal yang butuh type di sini: kedua input dan hasilnya",
            "Type tiap input ditulis tepat setelah namanya. Type hasilnya setelah kurung tutup )",
            "Urutannya sama dengan add di langkah bacaan, tapi type-nya tidak semuanya number",
          ],
        },
        {
          title: "Tepati janjinya",
          prompt:
            "Baris pertamanya menjanjikan angka, padahal kedua inputnya teks. Kembalikan jumlah huruf keduanya digabung",
          cases: ["dipanggil dengan hi dan you"],
          hints: [
            "Kalau keduanya teks, a + b jadi apa? TypeScript tidak menerimanya di sini",
            "Tiap teks bisa memberi tahu jumlah hurufnya sendiri",
            "Return length dari a ditambah length dari b",
          ],
        },
      ],
    },
    arrays: {
      title: "Daftar dengan type",
      summary: "Daftar yang semua itemnya punya type sama",
      blocks: [
        {
          title: "Satu jenis item",
          body: "Type array itu seperti rak telur: isinya boleh banyak, tapi cuma telur. `number[]` itu daftar angka, dan `string[]` itu daftar teks.",
        },
        {
          title: "Mulai dari daftar kosong",
          prompt:
            "Buat `names`, daftar yang awalnya kosong dan cuma menerima teks",
          probes: [
            "names harus menerima teks",
            "names masih menerima angka. Tulis type-nya",
          ],
          cases: ["ada satu nama lagi yang masuk"],
          hints: [
            "Daftar kosong tidak memperlihatkan isinya nanti apa, jadi TypeScript perlu kamu beri tahu",
            "Type sebuah daftar itu type satu itemnya, ditambah tanda yang artinya banyak",
            "Setelah names ada titik dua, type daftar teks, tanda sama dengan, lalu kurung siku kosong",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa kata TypeScript soal baris ini?",
          options: [
            "Tidak ada masalah, kodenya jalan",
            "Error",
            "names membuang 42",
          ],
          why: "42 itu number, padahal semua itemnya harus string",
        },
        {
          title: "Cari yang terpanjang",
          prompt:
            "Telusuri `words`, dan simpan jumlah huruf kata terpanjang di `max`",
          cases: [
            "kata terpanjangnya ada di urutan pertama",
            "daftarnya kosong",
          ],
          hints: [
            "max mulai dari 0. Saat kamu melihat sebuah kata, kapan max harus berubah?",
            "Loop semua kata, dan bandingkan jumlah huruf tiap kata dengan max",
            "Kalau sebuah kata punya huruf lebih banyak dari max, jumlah hurufnya jadi max yang baru",
          ],
        },
      ],
    },
    objects: {
      title: "Bentuk object",
      summary: "Beri nama bentuk object sekali saja dengan type",
      blocks: [
        {
          title: "Formulir dengan kolom tetap",
          body: "`type` itu seperti formulir pendaftaran: setiap user mengisi kolom (field) yang sama. Tulis bentuknya sekali, lalu semua object yang ditandai dengannya harus cocok.",
        },
        {
          title: "Tulis bentuknya",
          prompt:
            "`dune` bilang dirinya sebuah Book, tapi belum ada yang menjelaskan Book itu apa. Tulis bentuknya",
          probes: [
            "Buku lain yang punya title dan pages harusnya juga cocok",
            "Book tanpa title masih lolos",
            "Book tanpa pages masih lolos",
            "pages masih menerima teks",
            "title masih menerima angka",
          ],
          hints: [
            "Lihat isi dune. Bentuknya adalah daftar field yang dia punya",
            "Tiap field di dune butuh satu baris di bentuknya, isinya type, bukan nilai",
            "Mulainya dengan type Book = { lalu satu baris untuk title dan satu untuk pages",
          ],
        },
        {
          title: "Field yang hilang",
          question: "Apa kata TypeScript soal bo?",
          options: ["age jadi 0", "Tidak ada masalah", "Error"],
          why: "User butuh semua field yang tertulis di type-nya, dan age belum ada",
        },
        {
          title: "Pakai field-nya",
          prompt:
            "Kembalikan kalimat seperti contoh output di bawah, untuk user mana pun yang masuk",
          cases: ["yang masuk Budi, 9 tahun"],
          hints: [
            "Yang berubah cuma nama dan umurnya. Keduanya ada di dalam user",
            "Langkah Book tadi membaca judul dengan dune.title. Field milik user cara bacanya sama",
            "Return template string dengan user.name di satu bagian kosong dan user.age di bagian lainnya",
          ],
        },
      ],
    },
    optional: {
      title: "Field opsional",
      summary: "Field yang boleh dikosongkan",
      blocks: [
        {
          title: "Boleh dikosongkan",
          body: "Di formulir, ada kolom yang opsional, misalnya nama panggilan. Tanda `?` setelah nama field artinya boleh tidak diisi, dan kalau begitu nilainya `undefined`. Pakai `??` untuk menyiapkan nilai pengganti.",
          code: 'type User = {\n  name: string\n  nickname?: string\n}\n\nconst ana: User = { name: "Ana" } // aman',
        },
        {
          title: "Bolehkan field kosong",
          prompt:
            "Kedua hewan di bawah sah, walaupun umur Tom tidak diketahui. Tulis type Pet yang membolehkan keduanya",
          probes: [
            "Pet tanpa name masih lolos",
            "age masih menerima teks",
            "name masih menerima angka",
          ],
          hints: [
            "Bandingkan kedua hewan itu. Field mana yang dimiliki keduanya, dan mana yang boleh tidak ada?",
            "Di langkah bacaan ada nickname yang boleh dikosongkan. Tanda apa yang ditambahkan di namanya?",
            "name itu field teks biasa. age berisi angka, dengan ? tepat setelah namanya",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "ana tidak punya nickname. Apa isi ana.nickname?",
          options: ["String kosong", "undefined", "Error"],
          why: "Field yang tidak diisi nilainya undefined",
        },
        {
          title: "Siapkan pengganti",
          prompt:
            "Sapa orang dengan nama panggilannya. Kalau tidak punya, pakai namanya",
          cases: ["Citra tidak punya nama panggilan"],
          hints: [
            "Budi tidak punya nickname, jadi user.nickname miliknya undefined",
            "Di langkah bacaan ada tanda yang artinya pakai yang ini, kalau tidak ada pakai yang itu",
            "Return sapaan yang bagian kosongnya mencoba user.nickname dulu, lalu user.name sebagai pengganti lewat ??",
          ],
        },
      ],
    },
    unions: {
      title: "Salah satu dari beberapa",
      summary: "Bolehkan cuma nilai yang kamu daftar",
      blocks: [
        {
          title: "Pilih dari menu",
          body: "Union itu seperti menu kopi: small, medium, atau large, tidak ada yang lain. Tanda `|` artinya atau, jadi type-nya mendaftar semua nilai yang boleh.",
          code: 'type Size = "small" | "medium" | "large"\n\nlet cup: Size = "small"\ncup = "large" // aman',
        },
        {
          title: "Tidak ada di menu",
          question: "Apa kata TypeScript soal baris terakhir?",
          options: ["Error", "cup jadi huge", "cup jadi large"],
          why: "huge bukan salah satu ukurannya",
        },
        {
          title: "Teks atau angka",
          prompt:
            "`id` awalnya teks, lalu berubah jadi angka. Deklarasikan supaya kedua baris itu aman, tapi yang lain tidak bisa masuk",
          probes: [
            "id masih menerima true dan false. Sebutkan dua type yang boleh diisi",
            "id harus menerima teks apa saja dan angka apa saja",
          ],
          hints: [
            "id berubah, jadi pikirkan kata mana yang membuat kotaknya. Type-nya harus membolehkan dua jenis nilai",
            "Menu di langkah bacaan memisahkan pilihannya dengan tanda yang artinya atau. Tanda itu juga bisa dipakai untuk type utuh",
            "Tulis let id, titik dua, lalu kedua type dengan | di antaranya",
          ],
        },
        {
          title: "Tulis menunya",
          prompt:
            "Lampu lalu lintas itu red, yellow, atau green, tidak pernah yang lain. Tulis type `Light`, lalu buat `now`, sebuah Light yang isinya red",
          probes: [
            "Light harus membolehkan red, yellow, dan green",
            "Light masih membolehkan yang lain, misalnya blue",
            "Light masih membolehkan blue",
            "now harus berupa Light",
            "Type di now masih menerima apa saja",
          ],
          hints: [
            "string membolehkan teks apa saja. Kamu cuma mau tiga kata tertentu",
            "Type bisa mendaftar nilai yang persis, seperti ukuran kopi di langkah bacaan",
            "Pertama type Light = lalu ketiga kata dalam kutip dengan | di antaranya. Setelah itu now, dengan Light sebagai type-nya",
          ],
        },
      ],
    },
    narrowing: {
      title: "Cek sebelum dipakai",
      summary: "Cari tahu type apa yang kamu pegang",
      blocks: [
        {
          title: "Buka dulu kotaknya",
          body: "`string | number` itu seperti kado yang masih terbungkus: kamu belum tahu isinya. Cek dengan `typeof` di dalam `if`, dan di dalam `if` itu TypeScript sudah tahu type-nya.",
          code: 'function show(id: string | number) {\n  if (typeof id === "number") {\n    return id.toFixed(2) // di sini number\n  }\n  return id.toUpperCase() // di sini string\n}',
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa kata TypeScript soal function ini?",
          options: [
            "Aman, kodenya jalan",
            "x jadi string",
            "Error: x bisa saja number",
          ],
          why: "number tidak punya toUpperCase. Cek typeof x dulu",
        },
        {
          title: "Cek, lalu pakai",
          prompt:
            "Teks mengembalikan jumlah hurufnya. Angka mengembalikan dirinya sendiri. Tulis isi `size`",
          cases: ["x isinya hi, atau 100"],
          hints: [
            "Cuma teks yang punya length, jadi TypeScript mau kamu cari tahu dulu x itu apa",
            "typeof x menyebut jenisnya dalam satu kata. Pakai itu di dalam if",
            'Kalau typeof x adalah "string", return length-nya. Setelah if itu, x pasti number',
          ],
        },
        {
          title: "Dua jenis, dua jawaban",
          prompt:
            "Angka dikembalikan dua kali lipat. Teks dikembalikan dalam huruf besar dengan ! di ujungnya. Tulis isi `boost`",
          cases: ["x isinya 50, atau go"],
          hints: [
            "Dikali dua cuma masuk akal untuk satu jenis, dan huruf besar cuma untuk jenis yang lain",
            "Pisahkan kedua jenis itu dengan typeof. Langkah bacaan juga memperlihatkan cara membuat teks jadi huruf besar",
            'Untuk number, return x * 2. Untuk teks, return x.toUpperCase() ditambah "!" di belakangnya',
          ],
        },
      ],
    },
  },
}
