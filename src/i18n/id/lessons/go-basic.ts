import type { LessonTexts } from "@/lessons/all"

type Lessons = LessonTexts["paths"]["go"]["lessons"]

export const goBasic: Pick<
  Lessons,
  | "hello"
  | "variables"
  | "loops"
  | "decisions"
  | "switch"
  | "until"
  | "numbers"
  | "printf"
  | "functions"
  | "two-results"
  | "checkpoint-basic"
> = {
  hello: {
    title: "Program Go pertamamu",
    summary: "Lihat dari mana program Go mulai, dan cetak satu baris dengannya",
    blocks: [
      {
        title: "Program Go mulai dari main",
        body: "Program Go mulai dari function `main`, dan function itu harus ada di `package main`. Package adalah sekumpulan kode yang punya nama. `import` menyebut package lain yang kamu pakai. Di sini cuma satu, yaitu `fmt`, yang bisa mencetak. Kalau baris import-nya belum ada, editor di sini yang menambahkannya.\n\n`fmt.Println` mencetak nilai di dalam kurungnya, lalu pindah baris. Di JavaScript, itu tugas `console.log`.\n\nSebelum program Go jalan, alat bernama compiler memeriksa semua kodenya dan mengubahnya jadi satu file untuk komputer. Ini disebut build. Kalau ada kode yang tidak cocok, build-nya berhenti dan kamu diberi tahu barisnya. Programnya jadi tidak jalan sama sekali, termasuk baris-baris di atasnya.",
      },
      {
        title: "Println dengan tiga nilai",
        question: "Apa yang dicetak kode ini?",
        options: ["Go 1 true", "Go1true", '"Go" 1 true'],
        why: "`Println` menaruh spasi di antara nilai-nilainya, dan teks dicetak tanpa kutipnya. Kutip itu cuma ada di kode, untuk menandai awal dan akhir teksnya",
      },
      {
        title: "Cetak dua nilai",
        prompt:
          "Cetak kata `Score` dan angka 7 dalam satu baris, dengan spasi di antaranya",
        hints: [
          "Langkah bacaan tadi mencetak satu teks. Function mana dari package fmt yang melakukannya?",
          "Function itu bisa diberi lebih dari satu nilai, dipisah koma. Spasinya akan ditambahkan sendiri",
          "Panggil fmt.Println. Di dalam kurungnya tulis katanya dalam kutip ganda, lalu koma, lalu angkanya",
        ],
      },
    ],
  },
  variables: {
    title: "Variabel",
    summary:
      "Buat variabel dengan var dan :=, dan ketahui isinya kalau belum diberi nilai",
    blocks: [
      {
        title: "Membuat variabel dengan var atau :=",
        body: 'Variabel menyimpan nilai dengan sebuah nama. `var age int` membuat variabel bernama `age`. Kata setelah namanya adalah type: `int` untuk bilangan bulat, `string` untuk teks. Di `var limit = 100` type-nya tidak ditulis, karena Go sudah tahu dari nilainya bahwa itu `int`.\n\nDi dalam function ada cara yang lebih singkat: `name := "Ana"` membuat variabelnya dan langsung mengisinya. Tanda `=` biasa cuma memberi nilai baru ke variabel yang sudah ada. Untuk nilai yang tidak pernah berubah, tulis `const`, bukan `var`.\n\nDi gambar ini, tiap kotak adalah variabel, dan type-nya menentukan nilai mana yang cocok. Di kotaknya tertulis number, dan di Go itu `int`. Di kode, `age` awalnya tidak diberi nilai, dan `int` seperti itu isinya 0.',
        code: `var limit = 100 // di luar function juga boleh

func main() {
	var age int // 0
	age = 31
	name := "Ana"                 // cuma di dalam function
	fmt.Println(name, age, limit) // Ana 31 100
}`,
      },
      {
        title: "Buat dua variabel",
        prompt:
          "Baris terakhir mencetak dua variabel yang belum ada. Buat keduanya: `city` isinya Jakarta, dan `year` isinya 2026. Nilai `year` bisa berubah nanti di programnya",
        cases: ["tahunnya bertambah satu"],
        hints: [
          "Kedua variabel itu belum ada, sedangkan = biasa cuma bisa untuk variabel yang sudah ada",
          "Langkah bacaan menunjukkan dua cara membuat variabel. Dua-duanya bisa dipakai di sini",
          "Tulis namanya, lalu :=, lalu nilainya, satu kali untuk tiap variabel. Yang teks cuma city, jadi cuma itu yang butuh kutip",
        ],
      },
      {
        title: "Menambah variabel yang belum diberi nilai",
        question: "Belum ada yang mencetak gol. Apa yang dicetak kode ini?",
        options: ["Error, karena goals belum punya nilai", "1", "0"],
        why: "`goals` tidak pernah diberi nilai, jadi sebagai `int` isinya mulai dari 0. Lalu baris kedua membuatnya 0 + 1 = 1. Di JavaScript, variabel tanpa nilai itu `undefined`, tapi di Go setiap type punya nilai awal, yang disebut zero value",
      },
      {
        title: "Variabel di luar function",
        question:
          "Kamu menulis baris ini di bagian atas file, di luar semua function. Mana yang error?",
        options: ["var x = 1", "x := 1", "const x = 1"],
        why: "Di luar function, setiap baris harus diawali kata seperti `var`, `const`, atau `func`. `x := 1` diawali sebuah nama, jadi cuma bisa dipakai di dalam function",
      },
    ],
  },
  loops: {
    title: "Loop dengan for",
    summary: "Menghitung dengan loop, dan menelusuri daftar dengan range",
    blocks: [
      {
        title: "Semua loop di Go memakai for",
        body: 'Loop menjalankan kode yang sama beberapa kali. Di Go, semua loop diawali `for`. Loop pertama di bawah menghitung, dan punya tiga bagian. Bagian awal, `i := 0`, jalan sekali. Syaratnya, `i < 3`, dicek sebelum setiap putaran, dan loop-nya berhenti kalau hasilnya false. Langkahnya, `i++`, menambah `i` dengan 1 setelah setiap putaran.\n\n`[]string{"Ana", "Budi"}` adalah daftar teks. Untuk menelusuri daftar, pakai `range`. Di setiap putaran kamu dapat posisi dan nilainya, jadi 0 dan Ana dulu, lalu 1 dan Budi. Kalau cuma ada satu nama sebelum `:=`, yang kamu dapat posisinya.\n\nGo menolak variabel di dalam function yang tidak pernah dipakai. Kalau posisinya tidak kamu butuhkan, tulis `_` sebagai gantinya, seperti di loop terakhir.',
        code: `for i := 0; i < 3; i++ {
	fmt.Println(i) // 0, lalu 1, lalu 2
}

names := []string{"Ana", "Budi"} // daftar teks
for i, name := range names {
	fmt.Println(i, name) // 0 Ana, lalu 1 Budi
}
for _, name := range names {
	fmt.Println(name) // Ana, lalu Budi
}`,
      },
      {
        title: "Angka yang dicetak loop ini",
        question:
          "`fmt.Print` mencetak nilai tanpa pindah baris. Apa yang dicetak loop ini?",
        options: ["0123", "123", "012"],
        why: "`i` mulai dari 0, jadi yang pertama dicetak 0. Setelah putaran dengan angka 2, `i++` membuatnya 3. Sekarang `i < 3` hasilnya false, jadi loop-nya berhenti sebelum mencetak 3",
      },
      {
        title: "Jumlahkan semua angka di daftar",
        prompt:
          "Tambahkan setiap angka di `nums` ke `total`, supaya baris terakhir mencetak jumlahnya. Hasilnya harus benar berapa pun banyaknya angka",
        cases: ["isi nums 10 dan 1"],
        hints: [
          "Setiap angka harus ditambahkan satu kali, jadi telusuri daftarnya dan buat total bertambah di setiap putaran",
          "range memberimu posisi dan nilainya. Mana yang kamu jumlahkan, dan apa yang kamu tulis untuk menggantikan yang satunya?",
          "Tulis for _, n := range nums. Di dalam kurung kurawal, isi total dengan total ditambah n",
        ],
      },
    ],
  },
  decisions: {
    title: "Keputusan dengan if",
    summary: "Menentukan kode mana yang jalan dengan if, else if, dan else",
    blocks: [
      {
        title: "Syarat harus true atau false",
        body: '`if` cuma menjalankan kodenya kalau syaratnya true. Di JavaScript, 0 dan teks kosong dianggap false, jadi di sana kamu bisa menulis `if (name)`. Di Go, syaratnya harus berupa `bool`, yaitu type yang isinya cuma `true` atau `false`. Jadi kamu menulis perbandingan, misalnya `name == ""`. Tanda `==` menanyakan apakah dua nilai sama.\n\nSyaratnya tidak diberi tanda kurung, tapi `{ }` harus selalu ada. `&&` (dan), `||` (atau), dan `!` (bukan) bekerja seperti di JavaScript, tapi cuma untuk `bool`.\n\nDi kode ini, `open, age := true, 15` membuat dua variabel sekaligus. Syarat pertama false, karena tempatnya buka dan 15 tidak di bawah 3. Syarat kedua true, jadi yang dicetak `Half price`.',
        code: `name := ""
if name == "" { // !name tidak bisa untuk teks
	fmt.Println("Who's there?")
}

open, age := true, 15
if !open || age < 3 {
	fmt.Println("Not today")
} else if age < 18 { // cuma ditanya kalau yang pertama false
	fmt.Println("Half price") // yang ini
} else {
	fmt.Println("Full price")
}`,
      },
      {
        title: "Angka sebagai syarat",
        question: "Apa yang terjadi kalau kode ini dijalankan?",
        options: [
          "Programnya tidak bisa di-build",
          "Yang tercetak Empty",
          "Yang tercetak Pay, karena cart ada",
        ],
        why: "`cart` itu angka, dan Go tidak pernah mengubah angka jadi true atau false untukmu. Jadi programnya tidak bisa di-build, dan pesannya: non-boolean condition in if statement. Tulis sendiri perbandingannya: `cart > 0`. Di JavaScript, kode seperti ini jalan dan mencetak Empty",
      },
      {
        title: "Cetak satu kata untuk tiap nilai",
        prompt:
          "Cetak `Great` kalau `score` 80 atau lebih, `Passed` kalau 50 atau lebih, dan `Again` kalau di bawah itu",
        cases: ["nilainya tepat 80", "nilainya tepat 50", "nilainya 12"],
        hints: [
          "Ada tiga kata, dan untuk setiap nilai cuma satu yang boleh dicetak",
          "Cek batas tertinggi dulu. Nilai yang sampai ke pengecekan berikutnya pasti di bawah batas itu, jadi tidak perlu ditulis lagi",
          "Tulis if dengan >= 80, else if dengan >= 50, lalu else. Di Go, else harus ada di baris yang sama dengan } sebelumnya",
        ],
      },
      {
        title: "Membuat variabel di dalam if",
        body: "Kadang kamu menghitung sebuah angka cuma untuk dipakai di `if`. Variabelnya bisa langsung dibuat di baris `if` itu. Pertama variabelnya, lalu `;`, lalu syaratnya: `if left := seats - sold; left > 0`.\n\nVariabel ini ada di dalam `if` dan `else`-nya, dan setelah itu tidak ada lagi. Bagian kode tempat sebuah nama bisa dipakai disebut scope. Scope yang kecil itu membantu, karena angkanya tidak bisa terpakai tanpa sengaja di bawah, dan namanya bebas dipakai lagi.\n\nDi kode ini, 5 kursi dikurangi 3 yang terjual membuat `left` berisi 2. Itu lebih dari 0, jadi yang dicetak `Only 2 left`. Kalau `left` kamu tulis lagi di bawah `}` terakhir, programnya tidak bisa di-build.",
        code: `seats, sold := 5, 3
if left := seats - sold; left > 0 {
	fmt.Println("Only", left, "left") // Only 2 left
} else {
	fmt.Println("Sold out")
}
// di sini left sudah tidak ada`,
      },
      {
        title: "Uang kembalian, atau uang yang kurang",
        prompt:
          "Sebuah barang harganya `price`, dan pelanggan memberimu `paid`. Kalau uangnya cukup, cetak `Change` dan jumlah kembaliannya, juga kalau itu 0. Kalau kurang, cetak `Missing` dan jumlah kekurangannya sebagai angka di atas 0. Baris di bawah membuat variabel `change` sendiri, jadi kalau kamu memakai nama itu, punyamu tidak boleh masih ada di sana",
        cases: ["bayarnya pas", "bayarnya kurang"],
        hints: [
          "Kurangkan yang satu dari yang lain. Hasilnya memberi tahu apakah uangnya cukup, dan juga berapa sisanya atau kurangnya",
          "Langkah bacaan membuat variabel yang cuma ada di dalam if dan else-nya. Apa yang memisahkan variabel itu dari syaratnya?",
          "Mulai dengan if change := paid - price; change >= 0. Di else, change di bawah 0, dan -change membuatnya jadi angka di atas 0",
        ],
      },
    ],
  },
  switch: {
    title: "Memilih dengan switch",
    summary: "Membandingkan satu nilai dengan beberapa case",
    blocks: [
      {
        title: "Switch menjalankan case pertama yang cocok",
        body: '`switch` membandingkan satu nilai dengan beberapa case, dari atas ke bawah. Case pertama yang cocok dijalankan, lalu seluruh `switch` selesai. Di JavaScript kamu harus menulis `break` untuk itu, di Go tidak perlu.\n\nSatu `case` bisa berisi beberapa nilai, dipisah koma. Kalau tidak ada case yang cocok, `default` yang jalan. Di kode ini `day` berisi `"sat"`, jadi yang dicetak cuma `Open late`.\n\nNilai setelah kata `switch` boleh tidak ditulis. Kalau begitu, tiap case punya syaratnya sendiri, dan yang jalan case pertama yang syaratnya true. Hasilnya sama dengan deretan `if` dan `else if`. Di sini `age` berisi 10, jadi `age < 4` false dan `age < 12` true: yang dicetak `Half price`.',
        code: `day := "sat"
switch day {
case "sat", "sun":
	fmt.Println("Open late") // cuma yang ini
case "mon":
	fmt.Println("Closed")
default:
	fmt.Println("Open")
}

age := 10
switch {
case age < 4:
	fmt.Println("Free")
case age < 12:
	fmt.Println("Half price") // yang ini
}`,
      },
      {
        title: "Harga gelas yang kecil",
        question: "Apa yang dicetak kode ini?",
        options: ["2 3 4", "2", "2 4"],
        why: "`size` berisi S, jadi case pertama jalan dan mencetak 2. Di Go, satu case selesai di tempat case berikutnya mulai. JavaScript akan lanjut ke case berikutnya di sini, karena tidak ada `break`. Dan `default` cuma jalan kalau tidak ada case yang cocok",
      },
      {
        title: "Harga di gedung parkir",
        prompt:
          "`kind` menyebut apa yang masuk ke gedung parkir. Isi `price` dengan angka yang benar: 5 untuk `car` atau `van`, 2 untuk `motorbike`, dan 0 untuk `bike`. Selain itu, `price` tetap 10",
        cases: [
          "yang datang motor",
          "yang datang sepeda",
          "yang datang mobil",
          "yang datang truk",
        ],
        hints: [
          "Kamu membandingkan satu nilai, yaitu kind, dengan beberapa kata yang mungkin. Pelajaran ini membahas kode yang melakukan itu",
          "Mobil dan van bayar sama, jadi keduanya bisa ada di satu case. Lalu price sudah ada, jadi kamu butuh = atau :=?",
          'Tulis switch kind. Case pertama "car", "van" dengan price = 5 di bawahnya. Motor dan sepeda masing-masing dapat case sendiri',
        ],
      },
      {
        title: "Dua syarat yang sama-sama true",
        question: "Apa yang dicetak kode ini?",
        options: [
          "silver, karena itu yang lebih tinggi",
          "bronze, lalu silver",
          "bronze",
        ],
        why: "15 lebih dari 5, jadi case pertama true dan mencetak bronze. Go berhenti di situ dan tidak mengecek yang kedua. Semua yang poinnya lebih dari 10 juga lebih dari 5, jadi tidak ada yang pernah dapat silver. Taruh batas tertinggi di atas supaya benar",
      },
    ],
  },
  until: {
    title: "Mengulang sampai cukup",
    summary: "Memakai loop dengan syarat, dan berhenti lebih awal dengan break",
    blocks: [
      {
        title: "For yang cuma berisi syarat",
        body: "Kadang kamu tidak tahu sebuah loop butuh berapa putaran, cuma tahu kapan harus berhenti. JavaScript punya `while` untuk itu. Go memakai `for` yang isinya cuma syarat. Syaratnya dicek sebelum setiap putaran, dan loop-nya jalan terus selama hasilnya true.\n\nDi kode ini, setiap putaran memasukkan 20 ke celengan sampai isinya minimal 50: 20, 40, 60. `jar += 20` itu singkatan dari `jar = jar + 20`, dan `jar -= 25` mengurangi 25 dengan cara yang sama.\n\n`for` tanpa apa-apa di belakangnya tidak pernah berhenti sendiri. `break` mengakhiri loop dari dalam, lalu programnya lanjut ke bawahnya. Di sini setiap putaran mengambil 25, sampai sisanya kurang dari 25: jadi 35, lalu 10.",
        code: `jar := 0
for jar < 50 {
	jar += 20 // singkatan dari jar = jar + 20
}
fmt.Println(jar) // 60

for {
	jar -= 25
	if jar < 25 {
		break // keluar dari loop
	}
}
fmt.Println(jar) // 10`,
      },
      {
        title: "Loop yang berhenti di batas",
        prompt:
          "Sebuah botol berisi 100 ml air, dan tiap gelas butuh 30. Loop ini mengisi gelas selama airnya masih lebih dari 10. Isi nilainya",
        asks: [
          "`water -= 30` mengurangi 30 dari nilai `water` sekarang, yaitu 100",
          "`glasses++` menambah 1 di setiap putaran, dan ini putaran kedua",
          "Sebelum putaran ini, `water` bernilai 40. Itu masih di atas batas, jadi loop-nya jalan lagi dan mengurangi 30",
          "Loop-nya berhenti karena `water > 10` hasilnya false. Syaratnya dicek sebelum putaran dimulai, jadi setelah itu tidak ada gelas yang diisi lagi. `Println` memberi spasi di antara dua nilai",
        ],
      },
      {
        title: "Menabung untuk sepeda",
        prompt:
          "Harga sepedanya `price`. Setiap minggu kamu memasukkan `weekly` ke celengan, `jar`. Hitung di `weeks` butuh berapa minggu sampai isi celengannya minimal `price`. Kalau dari awal sudah cukup, hasilnya 0 minggu",
        cases: [
          "minggu terakhir membuatnya pas",
          "isi celengannya sudah cukup dari awal",
        ],
        hints: [
          "Ada dua variabel yang berubah di setiap putaran: uang di celengan dan jumlah minggunya. Mana yang menentukan kapan selesai?",
          "Loop-nya jalan terus selama uangnya belum cukup. Bagaimana menulisnya dengan jar dan price?",
          "Tulis for jar < price. Di dalam kurung kurawal, tambahkan weekly ke jar dan 1 ke weeks",
        ],
      },
      {
        title: "Isi bus dengan rombongan",
        prompt:
          "Sebuah bus punya 40 kursi. Rombongan di `groups` naik satu per satu, dan sebuah rombongan cuma naik kalau semua orangnya muat. Hitung di `seated` berapa orang yang ada di bus. Di rombongan pertama yang tidak muat, busnya langsung berangkat, walaupun ada rombongan berikutnya yang cukup kecil",
        cases: [
          "rombongan pertama langsung memenuhi bus",
          "semuanya muat",
          "ada empat rombongan kecil",
        ],
        hints: [
          "Sebelum sebuah rombongan naik, kamu harus tahu apakah semua orangnya muat. Jadi cek dulu, baru tambahkan",
          "Hitung ada berapa orang di bus kalau rombongan ini ikut naik, lalu bandingkan dengan 40. Kata apa yang mengakhiri loop lebih awal?",
          "Telusuri groups dengan range. Kalau seated ditambah rombongannya lebih dari 40, pakai break. Di bawah if itu, tambahkan rombongannya ke seated",
        ],
      },
    ],
  },
  numbers: {
    title: "Bilangan bulat dan desimal",
    summary: "Berhitung dengan int dan float64, dan mencari sisa bagi dengan %",
    blocks: [
      {
        title: "Int membuang angka di belakang koma",
        body: "Di JavaScript, 7 dan 2.5 punya type yang sama. Di Go tidak. `int` untuk bilangan bulat, dan `float64` untuk angka desimal, yang di kode ditulis dengan titik. Go memilihnya dari cara kamu menulis nilainya: `7` jadi `int`, dan `2.5` jadi `float64`.\n\nKalau `int` dibagi `int`, hasilnya juga `int`, jadi semua angka di belakang koma dibuang. Di kode ini, 7 kue untuk 2 orang hasilnya 3, bukan 3,5.\n\nGo tidak mau menghitung variabel `int` dan variabel `float64` bersama-sama. Salah satunya harus diubah dulu. `float64(people)` memberimu angka yang sama sebagai `float64`, jadi `price * float64(people)` itu 2,5 × 2 = 5.",
        code: `cookies := 7
people := 2
fmt.Println(cookies / people) // 3

price := 2.5
fmt.Println(price * float64(people)) // 5
// price * people tidak bisa di-build`,
      },
      {
        title: "Dibagi 2, lalu dikali 2",
        question: "Apa yang dicetak kode ini?",
        options: ["3", "2", "4"],
        why: "Go menghitungnya dari kiri ke kanan. `3 / 2` hasilnya 1, karena keduanya bilangan bulat dan setengahnya dibuang. Lalu `1 * 2` hasilnya 2. Mengalikannya lagi tidak mengembalikan setengah yang tadi dibuang",
      },
      {
        title: "Harga semua cangkir",
        prompt:
          "Seseorang membeli cangkir sebanyak `cups`, dan harga satu cangkir `price`. Buat variabel `total` berisi harga semua cangkirnya",
        cases: ["ada 4 cangkir dengan harga 2,25"],
        hints: [
          "cups itu int dan price itu float64, jadi Go menolak mengalikannya begitu saja",
          "Salah satunya harus diubah. Mana yang bisa ganti type tanpa kehilangan angka di belakang koma?",
          "Masukkan cups ke dalam kurung float64( ), lalu kalikan hasilnya dengan price",
        ],
      },
      {
        title: "Rata-rata dengan desimal",
        prompt:
          "Buat variabel `average`: rata-rata `total` per hari selama `days` hari. Angka di belakang koma harus tetap ada, jadi 17 dalam 2 hari hasilnya 8.5",
        cases: ["totalnya 10 dalam 4 hari"],
        hints: [
          "Kedua variabel itu int. Jadi 17 / 2 hasilnya 8, dan setengahnya sudah hilang",
          "Setengah yang sudah dibuang tidak bisa kembali. Jadi kapan kamu harus mengubah type-nya, sebelum membagi atau sesudahnya?",
          "Ubah total dan days masing-masing dengan float64( ), dan taruh / di antaranya",
        ],
      },
      {
        title: "Mencari sisa bagi dengan %",
        body: "Kalau bilangan bulat dibagi, bisa ada yang tersisa. Itu disebut sisa bagi, dan `%` yang memberikannya. Di JavaScript cara kerjanya sama.\n\nDi kode ini, kamu punya 20 telur, dan satu kotak muat 6. `20 / 6` hasilnya 3, jadi ada 3 kotak yang penuh. Isinya 3 × 6 = 18 telur, jadi masih ada 2 yang tersisa, dan itulah hasil `20 % 6`. Kalau telurnya 18, tidak ada yang tersisa, jadi `18 % 6` hasilnya 0.\n\nJadi `/` menjawab berapa kali muatnya, dan `%` menjawab berapa sisanya. Keduanya sering dipakai bersama, misalnya untuk mengubah jumlah hari jadi minggu dan hari.",
        code: `eggs := 20
fmt.Println(eggs / 6) // 3
fmt.Println(eggs % 6) // 2
fmt.Println(18 % 6)   // 0, pas sekali`,
      },
      {
        title: "Dari menit ke jam dan menit",
        prompt:
          "`minutes` adalah panjang sebuah film. Cetak dalam jam dan menit, seperti `2 h 15 min`. Kalau kurang dari satu jam, jamnya dicetak 0",
        cases: ["filmnya 59 menit", "filmnya tepat 2 jam"],
        hints: [
          "Satu jam itu 60 menit. Kamu perlu tahu ada berapa jam penuh, dan setelah itu tersisa berapa menit",
          "Pertanyaannya sama dengan telur dan kotaknya tadi. Tanda mana yang memberi jumlah jam penuh, dan mana yang memberi sisanya?",
          'Cetak empat nilai yang dipisah koma: minutes/60, "h", minutes%60, dan "min"',
        ],
      },
    ],
  },
  printf: {
    title: "Menyusun teks dengan Printf",
    summary: "Memasukkan nilai ke dalam teks, dan menentukan tampilannya",
    blocks: [
      {
        title: "Printf memasukkan nilai ke dalam teks",
        table: {
          caption: "Placeholder untuk Printf",
          head: ["Placeholder", "Yang masuk ke situ", "Contoh"],
          rows: [
            ["%s", "Teks", "Ana"],
            ["%d", "Bilangan bulat", "3"],
            ["%.2f", "float64, dengan 2 digit di belakang koma", "2.50"],
          ],
        },
        body: "`Println` menaruh spasi di antara semua nilai, jadi harga tercetak sebagai `$ 2.5`. Di struk, yang kamu mau `$2.50`. Dengan `Printf`, kamu yang menentukan persis bagaimana barisnya terlihat.\n\nPertama, tulis teks yang berisi placeholder, yaitu tanda tempat untuk sebuah nilai. Placeholder diawali `%`, dan hurufnya menentukan jenis nilai yang masuk ke situ. Setelah teksnya, tulis nilai-nilainya dengan urutan yang sama. Di `Printf` pertama di kode ini, `%s` jadi Ana dan `%d` jadi 3.\n\n`Printf` tidak pindah baris sendiri. Tulis `\\n` di dalam teksnya, di tempat barisnya harus berakhir.",
      },
      {
        title: "Cetak satu baris struk",
        prompt:
          "Cetak satu baris struk: jumlah `cups`, nama `item`, dan harga semuanya, seperti `3 x tea = $7.50`. `price` itu harga satuannya, dan totalnya selalu punya 2 digit di belakang koma",
        cases: ["seseorang membeli satu kopi"],
        hints: [
          "Mulai dari baris yang kamu mau. Lalu cari bagian mana yang berubah kalau yang dibeli lain",
          "Ada tiga bagian yang berubah: bilangan bulat, teks, dan harga dengan 2 digit. Masing-masing butuh placeholder yang mana? Harga semuanya masih harus kamu hitung",
          'Teksnya "%d x %s = $%.2f\\n". Setelah itu cups, item, dan float64(cups) dikali price',
        ],
      },
      {
        title: "Teks di tempat yang butuh angka",
        question:
          "`%d` itu untuk bilangan bulat, tapi baris ini memberinya teks. Apa yang terjadi kalau dijalankan?",
        options: [
          "Programnya tidak bisa di-build",
          "Yang tercetak five apples",
          "Yang tercetak %!d(string=five) apples",
        ],
        why: "Compiler tidak memeriksa isi teksnya, jadi programnya bisa di-build dan jalan. Lalu `Printf` mencetak catatan di tempat nilai itu: `%!d` adalah placeholder yang salah, dan `string=five` adalah yang diterimanya. Alat `go vet`, yang sudah ada bersama Go, menemukan kesalahan ini tanpa menjalankan programnya",
      },
      {
        title: "Sprintf mengembalikan teksnya",
        body: "`Printf` langsung mencetak teksnya, jadi kodemu tidak bisa memakainya untuk hal lain. Sering kali yang kamu butuhkan teksnya itu sendiri, misalnya untuk nama file, atau untuk dikembalikan dari function. Untuk itu ada `Sprintf`. Placeholder-nya sama, tapi `Sprintf` tidak mencetak apa-apa dan mengembalikan teks yang sudah jadi. Huruf S-nya dari string.\n\nDi kode ini, `%s-%d` diisi B dan 12, jadi `seat` berisi teks `B-12`. Baris berikutnya mencetaknya dengan `Println`.\n\nAngka di `%.1f` menentukan berapa digit di belakang koma. Di sini 1, jadi 4.0 ditulis `4.0`, bukan `4.00`.",
      },
      {
        title: "Buat nama file untuk foto",
        prompt:
          "Setiap foto butuh nama file yang berisi `place` dan nomor fotonya, seperti `beach-1.jpg`. Di loop ini, `i` berisi 1, lalu 2, lalu 3. Buat variabel `name` berisi nama file untuk putaran itu",
        cases: ["tempatnya danau"],
        hints: [
          "Baris di bawahnya sudah mencetak name. Jadi di sini kamu cuma membuat teksnya dan menyimpannya di variabel",
          "Function mana yang mengembalikan teks tanpa mencetaknya? Ada dua bagian nama file yang berubah: teks dan angka",
          'Tulis name := lalu panggil fmt.Sprintf. Isinya "%s-%d.jpg", lalu place, lalu i',
        ],
      },
    ],
  },
  functions: {
    title: "Function",
    summary: "Menulis function dengan type untuk yang masuk dan yang keluar",
    blocks: [
      {
        title: "Function dengan type",
        body: 'Di Go, sebuah function menyebut type apa yang diterima dan type apa yang dikembalikan. Di kode ini, `func area(width, height int) int` punya dua parameter, `width` dan `height`. Type ditulis setelah namanya. Kalau dua parameter punya type yang sama, cukup ditulis sekali, setelah yang terakhir. `int` yang kedua, di belakang tanda kurung, adalah type hasilnya.\n\n`greet` tidak mengembalikan apa-apa, jadi di belakang kurungnya kosong.\n\nGo memeriksa setiap pemanggilan sebelum programnya jalan. Jadi `area("3", 4)` tidak bisa di-build, karena `"3"` itu teks.\n\nFunction menerima salinan dari angka atau teks. Kalau salinan itu diubah, variabel di luar tetap memegang nilainya.',
        code: `func area(width, height int) int {
	return width * height
}

func greet(name string) { // tidak mengembalikan apa-apa
	fmt.Println("Hi", name)
}

func main() {
	greet("Ana")            // Hi Ana
	fmt.Println(area(3, 4)) // 12
}`,
      },
      {
        title: "Tulis function yang mengalikan dua",
        prompt:
          "Tulis function `double`. Function ini menerima satu bilangan bulat dan mengembalikan 2 kali angka itu. Hasilnya juga harus benar untuk angka di bawah 0",
        cases: [
          "hasilnya dikalikan dua sekali lagi",
          "angkanya ada di variabel",
        ],
        hints: [
          "Go perlu tahu dua type di sini: type yang masuk, dan type yang keluar",
          "Baris pertamanya berisi func, namanya, parameter dengan type-nya di dalam ( ), lalu type hasilnya. Ingat, mengembalikan nilai itu beda dengan mencetaknya",
          "Baris pertamanya func double(n int) int. Di dalam kurung kurawal, return n dikali 2",
        ],
      },
      {
        title: "Harga tiket kolam renang",
        prompt:
          "Tulis function `ticket`. Function ini menerima umur dan mengembalikan harga tiket kolam renang. Di bawah 12 tahun harganya 5, dan mulai umur 12 harganya 9. Umur dan harganya sama-sama bilangan bulat",
        cases: [
          "yang satu berumur 11 dan yang lain 12",
          "harga untuk dua orang dijumlahkan",
        ],
        hints: [
          "Ada dua harga, jadi function-nya harus melihat umurnya dulu sebelum mengembalikan sesuatu",
          "Function berakhir di return pertama yang tercapai. Tapi berapa pun umurnya, harus ada return yang tercapai, kalau tidak Go bilang missing return",
          "Baris pertamanya func ticket(age int) int. Kalau age di bawah 12, return 5. Di bawah if itu, return 9",
        ],
      },
      {
        title: "Function menerima salinan",
        prompt:
          "`birthday` menambah 1 ke umur yang diterimanya. Jalankan programnya baris demi baris, lalu isi nilainya di dalam dan di luar function",
        asks: [
          "Nilai awal `age` sama dengan `ana`, yaitu 30. Lalu `age++` menambahnya dengan 1",
          "Function itu menerima salinan angkanya, dan yang diubah cuma salinan itu. Sekarang function-nya selesai dan salinannya hilang. Tidak ada yang memberi `ana` nilai baru",
          "Baris ini menambah 5 ke `ana` sendiri. Pemanggilan sebelumnya tidak mengubah `ana`, jadi hitungannya mulai dari angka yang sama seperti di atas",
        ],
      },
      {
        title: "Function bisa mengubah daftarmu",
        body: "Daftar bilangan bulat punya type `[]int`, daftar teks `[]string`, dan daftar nilai true atau false `[]bool`. Di Go, daftar seperti ini disebut slice. `names[0]` adalah isi pertamanya, dan `len(names)` adalah jumlah isinya. Hitungannya mulai dari 0, jadi isi terakhir ada di `len(names)-1`. Itulah yang dikembalikan `last`.\n\nAngka disalin waktu masuk ke function, tapi isi slice tidak. Function-nya memakai isi yang sama dengan kode yang memanggilnya. Jadi kalau ada isi yang diubah, perubahannya juga kelihatan di luar, seperti array di JavaScript.\n\nDi kode ini, `shut` mengubah pintu pertama jadi `false`, dan setelah itu `doors` di `main` ikut berubah.",
      },
      {
        title: "Cari nilai tertinggi",
        prompt:
          "Tulis function `highest`. Function ini menerima daftar bilangan bulat dan mengembalikan yang tertinggi. Daftarnya selalu berisi minimal satu angka, dan bisa saja semuanya di bawah 0",
        cases: ["angka pertama yang tertinggi", "angkanya cuma satu"],
        hints: [
          "Telusuri daftarnya, dan simpan angka tertinggi yang sudah kamu lihat di sebuah variabel",
          "Apa isi variabel itu di awal? Kalau 0, hasilnya salah untuk -7 dan -3, karena 0 tidak ada di daftar. Yang pasti, daftar itu punya angka pertama",
          "Baris pertamanya func highest(nums []int) int. Mulai dengan top := nums[0]. Di dalam loop, kalau n lebih tinggi dari top, isi top dengan n. Setelah loop, return top",
        ],
      },
    ],
  },
  "two-results": {
    title: "Mengembalikan dua nilai",
    summary: "Mengembalikan hasilnya, dan juga apakah berhasil",
    blocks: [
      {
        title: "Nilai kedua memberi tahu apakah berhasil",
        body: "Function di Go bisa mengembalikan lebih dari satu nilai. Itu berguna kalau hasilnya bisa saja tidak ada. Di kode ini, `find` mencari sebuah nama di daftar. Yang dikembalikan posisinya, dan sebuah `bool` yang isinya true kalau namanya ketemu. Kedua type itu ditulis di dalam kurung: `(int, bool)`.\n\nPemanggilnya mengambil keduanya dengan dua nama: `at, ok := find(...)`. Cek `ok` dulu. Kalau isinya false, angka di `at` tidak ada artinya.\n\nDi gambar ini, pelikannya adalah function. Angka di peti yang dibawanya adalah nilai pertama, dan benderanya nilai kedua: hijau untuk true, merah untuk false. Di kode, Citra tidak ada di daftar, jadi yang dicetak `not there`. `return` setelah itu mengakhiri `main`.",
        code: `func find(names []string, want string) (int, bool) {
	for i, name := range names {
		if name == want {
			return i, true
		}
	}
	return 0, false
}

func main() {
	at, ok := find([]string{"Ana", "Budi"}, "Citra")
	if !ok {
		fmt.Println("not there") // yang ini
		return                   // main selesai di sini
	}
	fmt.Println(at)
}`,
      },
      {
        title: "Memakai hasil tanpa mengeceknya",
        question:
          "`find` adalah function dari langkah bacaan. Kode ini mengabaikan nilai keduanya. Apa yang dicetak?",
        options: [
          "Error, karena Citra tidak ada di daftar",
          "Ana",
          "Baris kosong",
        ],
        why: "Citra tidak ada di daftar, jadi `find` mengembalikan 0 dan false. Nilai false itu diabaikan, jadi `at` berisi 0, dan `names[0]` itu Ana. Tidak ada yang mencegahmu memakai hasil yang tidak ada artinya, jadi cek nilai kedua dulu",
      },
      {
        title: "Bagi rata sebuah total",
        prompt:
          "Tulis function `share`. Function ini menerima `total` dan jumlah orang, `people`, dua-duanya bilangan bulat. Yang dikembalikan bagian tiap orang sebagai bilangan bulat, dan `true`. Kalau orangnya 0, yang dikembalikan 0 dan `false`",
        cases: ["totalnya 0", "ada sisa satu"],
        hints: [
          "Program yang membagi bilangan bulat dengan 0 akan berhenti dengan error. Jadi tangani jumlah orang yang itu dulu",
          "Ada dua nilai yang keluar, jadi kedua type-nya ditulis di dalam ( ), dipisah koma. Setiap return juga butuh dua nilai",
          "Baris pertamanya func share(total, people int) (int, bool). Kalau people itu 0, return 0, false. Setelah itu, return total / people, true",
        ],
      },
      {
        title: "Error menjelaskan apa yang salah",
        body: '`bool` cuma memberi tahu bahwa sesuatu gagal, bukan alasannya. Karena itu banyak function di Go mengembalikan `error` sebagai nilai kedua. `error` berisi alasannya, dan bisa kamu cetak. Kalau semuanya lancar, isinya `nil`, artinya kosong.\n\n`strconv.Atoi` menerima teks, lalu mengembalikan bilangan bulat di dalamnya dan sebuah error. Untuk `"12"` itu berhasil, jadi `crates` berisi 12 dan `err` berisi `nil`. `Println` mencetaknya sebagai `<nil>`. Untuk `"a dozen"` itu gagal, jadi `err` berisi alasannya.\n\n`!=` artinya tidak sama dengan. Jadi `if err != nil` menanyakan apakah ada error. Baris ini akan sering kamu lihat di Go, tepat setelah pemanggilan yang bisa gagal.',
      },
      {
        title: "Baca umur yang diketik orang",
        prompt:
          "`typed` adalah umur yang diketik seseorang, dan isinya teks. Ubah jadi bilangan bulat dengan `strconv.Atoi`. Kalau berhasil, cetak `Next year:` dan umurnya ditambah 1. Kalau bukan angka, cetak `Not a number` saja",
        cases: [
          "seseorang mengetik 4o, dengan huruf o",
          "bayi berumur 0 tahun",
        ],
        hints: [
          "strconv.Atoi mengembalikan dua nilai, jadi kamu butuh dua nama. Di Go, yang kedua biasanya diberi nama err",
          "Kalau gagal, angkanya 0. Tapi umur bayi juga 0. Jadi nilai mana yang memberi tahu apakah berhasil?",
          'Tulis age, err := strconv.Atoi(typed). Kalau err bukan nil, cetak "Not a number" lalu return. Di bawahnya, cetak "Next year:" dan age+1',
        ],
      },
      {
        title: "Function mana yang butuh nilai kedua",
        question:
          "Sebuah function bisa mengembalikan hasilnya saja, atau juga nilai kedua yang memberi tahu apakah berhasil. Mana yang pas untuk tiap function ini?",
        groups: ["Hasilnya saja", "Hasil dan statusnya"],
        items: [
          {
            text: "Mencari pelanggan dari alamat email yang dia sebutkan di meja depan",
            why: "Ada alamat yang bukan milik siapa-siapa, jadi tidak ada pelanggan yang bisa dikembalikan. Pemanggilnya harus tahu itu",
          },
          {
            text: "Menjumlahkan harga di keranjang yang mungkin kosong",
            why: "Keranjang kosong totalnya 0, dan itu jawaban yang benar",
          },
          {
            text: "Mengubah tanggal yang diketik orang jadi nama hari",
            why: "Orang bisa saja mengetik 31 Februari, dan tanggal itu tidak punya nama hari",
          },
          {
            text: "Menghitung huruf vokal di sebuah nama",
            why: "Huruf vokal di nama apa pun bisa dihitung. Nama tanpa huruf vokal memberi 0, dan itu benar",
          },
          {
            text: "Nilai tertinggi dari daftar yang bisa saja kosong",
            why: "Daftar kosong tidak punya nilai tertinggi. Angka 0 akan kelihatan seperti nilai sungguhan milik seseorang",
          },
          {
            text: "Menulis nama dengan huruf besar semua",
            why: "Teks apa pun bisa ditulis dengan huruf besar, termasuk teks kosong",
          },
        ],
        hint: "Tanyakan ini untuk tiap function: apa ada sesuatu yang bisa dimasukkan dan tidak punya jawaban yang benar?",
      },
      {
        title: "Kenapa ada barang yang harganya 0",
        question:
          "Rekan setimmu menulis baris-baris ini untuk mesin kasir. `price` mengembalikan harga sebuah barang, dan apakah barang itu ada di menu. Kadang ada pelanggan yang membayar 0 untuk sebuah barang, dan kata rekanmu `price` pasti rusak. Jelaskan apa yang sebenarnya terjadi, dan apa yang akan kamu ubah.",
        sample:
          "price baik-baik saja. Untuk barang yang tidak ada di menu, yang dikembalikan 0 dan false. Tanda _ membuang false itu, jadi kodenya menambahkan 0 ke total dan tidak ada yang sadar. Aku akan menulis cost, ok := price(item). Kalau ok true, harganya ditambahkan. Kalau false, tidak ada yang ditambahkan, dan aku menampilkan bahwa barangnya tidak ada di menu.",
      },
    ],
  },
  "checkpoint-basic": {
    title: "Penghitung langkah",
    summary:
      "Ubah angka dari penghitung langkah jadi laporan yang bisa dibaca orang",
    blocks: [
      {
        title: "Penghitung langkah yang cuma menyimpan angka",
        body: "Ana memakai penghitung langkah murah di tangannya. Alat itu tidak punya layar, dan cuma menyimpan satu angka untuk tiap hari: berapa langkah yang Ana jalani. Waktu disambungkan ke komputer, yang kelihatan cuma deretan angka seperti 4000, 7500, 6200, dan itu tidak banyak artinya buat Ana.\n\nKamu menulis program Go yang mengubah angka itu jadi laporan. Pertama, tiap hari dicetak di barisnya sendiri. Lalu programnya menghitung total langkahnya, dan berapa hari Ana mencapai targetnya. Terakhir, programnya membuat satu baris berisi rata-ratanya.",
      },
      {
        title: "Cetak langkah tiap hari",
        prompt:
          "Setiap angka di `steps` adalah satu hari. Cetak satu baris untuk masing-masing: kata `Day`, nomor harinya, dan jumlah langkahnya. Hari pertama nomornya 1",
        cases: ["cuma ada dua hari"],
        hints: [
          "Kamu butuh posisi tiap angka dan angkanya sendiri. range memberimu keduanya",
          "Posisinya mulai dari 0, padahal hari pertama nomornya 1. Harus diapakan dulu posisinya sebelum dicetak?",
          'Loop dengan for i, n := range steps, lalu cetak "Day", i+1, dan n',
        ],
      },
      {
        title: "Total langkah dan hari yang mencapai target",
        prompt:
          "Tulis function `week`. Function ini menerima daftar langkah dan sebuah target, yaitu jumlah langkah untuk satu hari. Yang dikembalikan dua bilangan bulat: total semua langkah, dan jumlah hari yang langkahnya minimal sebanyak target. Hari yang langkahnya tepat sama dengan target juga dihitung",
        cases: [
          "satu hari langkahnya tepat sama dengan target",
          "targetnya lebih tinggi",
          "tidak ada langkah sama sekali selama seminggu",
        ],
        hints: [
          "Sambil menelusuri daftarnya, kamu menyimpan dua angka. Yang satu bertambah setiap hari, yang lain cuma di hari yang mencapai target",
          "Type kedua hasilnya ditulis di dalam ( ), setelah parameternya. Type untuk daftar bilangan bulat adalah []int",
          "Baris pertamanya func week(steps []int, goal int) (int, int). Mulai dua variabel dari 0. Di dalam loop, tambahkan n ke totalnya, dan kalau n >= goal, tambah jumlah harinya dengan 1. Return keduanya",
        ],
      },
      {
        title: "Rata-rata sebagai satu baris teks",
        prompt:
          "Tulis function `report`. Function ini menerima total semua langkah dan jumlah hari, dua-duanya bilangan bulat. Yang dikembalikan teks berisi rata-ratanya, dengan 1 digit di belakang koma, seperti `5900.0 steps a day`. Kalau harinya 0, yang dikembalikan `No days yet`",
        cases: [
          "rata-ratanya bukan bilangan bulat",
          "teksnya dicetak setelah kata lain",
        ],
        hints: [
          "Kalau harinya 0, rata-ratanya tidak bisa dihitung. Jadi cek itu dulu sebelum membagi",
          "Kalau dua bilangan bulat dibagi, Go membuang angka di belakang komanya. Kamu juga butuh function yang mengembalikan teks berisi sebuah nilai, tanpa mencetaknya",
          'Kalau days itu 0, return "No days yet". Setelah itu, return fmt.Sprintf dengan "%.1f steps a day", dan beri float64(total) dibagi float64(days)',
        ],
      },
    ],
  },
}
