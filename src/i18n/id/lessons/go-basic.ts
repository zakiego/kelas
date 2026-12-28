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
    title: "Halo, Go",
    summary: "Tulis dan baca program Go pertamamu",
    blocks: [
      {
        title: "Semua program mulai dari main",
        body: "Program Go jalan mulai dari `func main` di dalam `package main`. `import` menyebut package yang kamu pakai, dan editor di sini menambahkannya untukmu. `fmt.Println` mencetak satu baris. Sebelum menjalankannya, Go memeriksa seluruh program dan mengubahnya jadi satu file yang dimengerti komputer. Kalau ada kode yang tidak cocok, dia bilang saat itu juga, lengkap dengan barisnya.",
      },
      {
        title: "Tebak output-nya",
        question: "Apa yang dicetak kode ini?",
        options: ["Go 1 true", "Go1true", '"Go" 1 true'],
        why: "Println menaruh spasi di antara nilai dan pindah baris di akhir",
      },
      {
        title: "Cetak dua nilai",
        prompt: "Cetak kata `Score` dan angka 7 dalam satu baris",
        hints: [
          "Go mencetak dengan function dari package fmt",
          "Function yang sama bisa mencetak lebih dari satu nilai. Pisahkan dengan koma",
          "Panggil fmt.Println dengan katanya dalam kutip ganda, koma, lalu angkanya",
        ],
      },
    ],
  },
  variables: {
    title: "Variabel",
    summary: "Buat variabel dengan var dan :=",
    blocks: [
      {
        title: "Dua cara mendeklarasikan",
        body: "Variabel itu kotak berlabel. `var` membuatnya, dan di dalam function `:=` adalah cara singkatnya. Kalau type tidak ditulis, Go mengambilnya dari nilainya: teks itu `string`, bilangan bulat itu `int`. Tanpa nilai, `int` mulai dari 0. Tanda `=` biasa cuma mengganti isi kotaknya. `const` dipakai untuk yang tidak pernah berubah.",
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
          "Baris terakhir butuh dua variabel. Buat keduanya: city isinya Jakarta, dan year untuk sekarang isinya 2026",
        cases: ["setahun sudah lewat"],
        hints: [
          "Kedua variabel itu belum ada, jadi = biasa belum cukup",
          "Langkah bacaan membuat kotak baru dengan dua cara. Dua-duanya bisa dipakai di sini",
          "Tulis tiap nama, lalu :=, lalu nilainya. Yang teks cuma city",
        ],
      },
      {
        title: "Nilai nol",
        question: "Belum ada yang mencetak gol. Apa yang tercetak?",
        options: ["Error, goals masih kosong", "1", "0"],
        why: "int mulai dari 0, jadi kamu langsung bisa menambahnya",
      },
      {
        title: "Di luar function",
        question: "Baris mana yang gagal kalau ditulis di level package?",
        options: ["var x = 1", "x := 1", "const x = 1"],
        why: ":= cuma bisa dipakai di dalam function",
      },
    ],
  },
  loops: {
    title: "Loop",
    summary: "Hitung, telusuri daftar, dan lewati yang tidak dibutuhkan",
    blocks: [
      {
        title: "Go cuma punya for",
        body: "`for` itu satu-satunya loop di Go. `i := 0` jalan sekali, `i < 3` diperiksa sebelum tiap putaran, dan `i++` menambah 1 sesudahnya. Untuk menelusuri daftar, `range` memberi dua hal tiap putaran: posisi dan nilainya. Dengan satu nama, kamu cuma dapat posisinya. Go menolak variabel yang tidak pernah dipakai, jadi tulis `_` untuk yang tidak kamu butuhkan.",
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
        title: "Tebak output-nya",
        question: "Apa yang dicetak kode ini?",
        options: ["0123", "123", "012"],
        why: "Mulai dari 0 dan berhenti sebelum 3. Print tidak menambah baris baru",
      },
      {
        title: "Jumlahkan isi daftar",
        prompt:
          "Tambahkan semua angka di `nums` ke `total`, berapa pun banyaknya",
        cases: ["isi nums 10 dan 1"],
        hints: [
          "Kamu perlu mendatangi tiap angka sekali dan membuat total bertambah",
          "range memberimu dua hal setiap putaran: posisi dan nilainya. Mana yang mau kamu jumlahkan?",
          "Loop dengan for _, n := range nums, dan tambahkan n ke total di dalam kurung kurawal",
        ],
      },
    ],
  },
  decisions: {
    title: "Keputusan",
    summary: "Pakai if yang cuma mengenal true atau false",
    blocks: [
      {
        title: "Ya atau tidak yang tegas",
        body: "Di JavaScript, 0 dan teks kosong dianggap false. Go minta ya atau tidak yang tegas, jadi kamu menulis perbandingannya. Syaratnya tidak dikurung `( )`, dan `{ }` selalu ada. `&&`, `||`, dan `!` bekerja seperti di JavaScript, tapi cuma untuk true atau false.",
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
        title: "Keranjang kosong",
        question: "Apa yang terjadi?",
        options: [
          "Programnya tidak bisa di-build",
          "Yang tercetak Empty",
          "Yang tercetak Pay, karena cart ada",
        ],
        why: "cart itu angka, bukan ya atau tidak, dan Go tidak pernah mengubahnya sendiri. Katanya: non-boolean condition in if statement. Tulis cart > 0",
      },
      {
        title: "Satu kata untuk nilai",
        prompt:
          "Cetak `Great` kalau `score` 80 atau lebih, `Passed` kalau 50 atau lebih, dan `Again` kalau di bawah itu",
        cases: ["nilainya tepat 80", "nilainya tepat 50", "nilainya 12"],
        hints: [
          "Ada tiga kata, dan cuma satu yang boleh tercetak",
          "Mulai dari batas tertinggi. Yang lolos ke pemeriksaan berikutnya pasti lebih rendah, jadi syarat selanjutnya bisa pendek",
          "Tulis if dengan >= 80, else if dengan >= 50, lalu else. Tiap else ada di baris yang sama dengan } sebelumnya",
        ],
      },
      {
        title: "Hilang setelah if",
        body: "Kadang kamu butuh sebuah angka cuma untuk memutuskan sesuatu, dan setelah itu dia malah mengganggu. `if` bisa membuat variabelnya sendiri dulu. Setelah itu `;`, lalu syaratnya. Variabel itu hidup di dalam `if` dan `else`-nya, lalu hilang.",
        code: `seats, sold := 5, 3
if left := seats - sold; left > 0 {
	fmt.Println("Only", left, "left") // Only 2 left
} else {
	fmt.Println("Sold out")
}
// di sini left sudah tidak ada`,
      },
      {
        title: "Kembalian atau kurang",
        prompt:
          "Kalau `paid` minimal sebesar `price`, cetak `Change` dan kembaliannya. Kalau tidak, cetak `Missing` dan kurangnya berapa. Baris di bawah membuat `change` sendiri, jadi punyamu harus sudah hilang saat itu",
        cases: ["bayarnya pas", "bayarnya kurang"],
        hints: [
          "Satu pengurangan sudah memberi tahu yang mana dari keduanya, dan berapa jumlahnya",
          "if bisa membuat variabel untuk dirinya sendiri, sebelum syaratnya. Apa yang memisahkan keduanya?",
          "Mulai dengan if change := paid - price; change >= 0. Di else, change di bawah 0, dan -change membaliknya",
        ],
      },
    ],
  },
  switch: {
    title: "Satu dari banyak",
    summary: "Pilih satu dari banyak dengan switch",
    blocks: [
      {
        title: "Berhenti sendiri",
        body: "`switch` membandingkan satu nilai dengan banyak pilihan. Case pertama yang cocok dijalankan, dan setelah itu seluruh `switch` selesai. Satu case bisa berisi beberapa nilai, dipisah koma. Kalau tidak ada yang cocok, `default` yang jalan. Kalau di belakang `switch` tidak ada apa-apa, dia mengambil case pertama yang benar, seperti deretan `if`.",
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
        title: "Harga gelasnya",
        question: "Apa yang dicetak kode ini?",
        options: ["2 3 4", "2", "2 4"],
        why: "Satu case selesai di tempat case berikutnya mulai. Di beberapa bahasa lain dia terus masuk ke case berikutnya, tapi di Go tidak. default cuma dipakai kalau tidak ada yang cocok",
      },
      {
        title: "Gedung parkir",
        prompt:
          "Isi `price` sesuai yang masuk. `car` dan `van` bayar 5, `motorbike` bayar 2, dan `bike` bayar 0. Selain itu bayar 10",
        cases: [
          "yang datang motor",
          "yang datang sepeda",
          "yang datang mobil",
          "yang datang truk",
        ],
        hints: [
          "Satu nilai yang menentukan, dan kemungkinannya cuma beberapa",
          "Dua di antaranya bayar sama, jadi muat di satu case. Lalu price sudah ada, jadi tanda apa yang mengubahnya?",
          'Tulis switch kind, lalu case "car", "van": dengan price = 5 di bawahnya, dan satu case lagi untuk masing-masing sisanya',
        ],
      },
      {
        title: "Dua-duanya benar",
        question: "Apa yang dicetak kode ini?",
        options: [
          "silver, karena lebih cocok",
          "bronze, lalu silver",
          "bronze",
        ],
        why: "Yang diambil case pertama yang benar, dan sisanya tidak dilihat lagi. Jadi di sini tidak ada yang pernah dapat silver, sampai case itu dipindah ke atas",
      },
    ],
  },
  until: {
    title: "Loop tanpa hitungan",
    summary: "Ulangi selama masih perlu, dan berhenti di tengah jalan",
    blocks: [
      {
        title: "Selama masih perlu",
        body: "Kadang kamu tidak tahu butuh berapa putaran. Kamu menabung di celengan sampai cukup untuk beli sepeda. Bahasa lain memakai `while` di sini, sedangkan Go tetap memakai `for`: kalau isinya cuma syarat, dia terus berputar selama syarat itu benar. Kalau tidak ada apa-apa di belakangnya, dia berputar terus sampai `break` mengeluarkanmu.",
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
          "Loop-nya berhenti karena `water > 10` sudah salah. Pemeriksaannya terjadi sebelum putaran dimulai, jadi setelah itu tidak ada gelas yang diisi lagi. `Println` memberi spasi di antara dua nilai",
        ],
      },
      {
        title: "Cukup untuk sepeda",
        prompt:
          "Tiap minggu `weekly` masuk ke `jar`. Hitung di `weeks` berapa lama sampai isinya minimal sebesar `price`",
        cases: [
          "setoran terakhir membuatnya pas",
          "isi celengannya sudah cukup dari awal",
        ],
        hints: [
          "Ada dua hal yang bertambah tiap putaran, dan salah satunya menentukan kapan selesai",
          "Loop-nya jalan terus selama uangnya masih kurang. Bagaimana menulisnya dengan jar dan price?",
          "Tulis for jar < price, lalu di dalam kurung kurawal weekly masuk ke jar dan weeks bertambah satu",
        ],
      },
      {
        title: "Busnya penuh",
        prompt:
          "Rombongan naik sesuai urutan di `groups`, dan busnya punya 40 kursi. Tambahkan mereka ke `seated`. Kalau ada rombongan yang tidak muat, busnya langsung berangkat, walaupun di belakangnya ada yang lebih kecil",
        cases: [
          "rombongan pertama langsung memenuhi bus",
          "semuanya muat",
          "ada empat rombongan kecil",
        ],
        hints: [
          "Sebelum satu rombongan naik, kamu harus tahu apakah kursinya cukup. Setelah naik sudah terlambat",
          "Bandingkan jumlahnya kalau rombongan ini ikut, yaitu seated ditambah rombongannya, dengan 40. Lalu apa yang menghentikan loop di tengah jalan?",
          "Telusuri groups dengan range. Kalau seated+g > 40, break. Setelah if itu, tambahkan g ke seated",
        ],
      },
    ],
  },
  numbers: {
    title: "Dua jenis angka",
    summary: "Berhitung dengan bilangan bulat dan angka berkoma",
    blocks: [
      {
        title: "Tempat untuk setengahnya",
        body: "Di JavaScript semua angka ini satu jenis. Go punya `int` untuk bilangan bulat dan `float64` untuk yang berkoma, dan dua variabel yang beda jenis tidak pernah bercampur sendiri. Bilangan bulat tidak punya tempat untuk setengah: bagi 7 kue untuk 2 orang, dan masing-masing dapat 3. `float64(n)` memberimu angka yang sama dalam jenis satunya.",
        code: `cookies := 7
people := 2
fmt.Println(cookies / people) // 3

price := 2.5
fmt.Println(price * float64(people)) // 5
// price * people tidak bisa di-build`,
      },
      {
        title: "Pergi dan kembali",
        question: "Apa yang dicetak kode ini?",
        options: ["3", "2", "4"],
        why: "3 / 2 sudah jadi 1, dan 1 * 2 itu 2. Yang hilang di jalan tidak kembali lagi",
      },
      {
        title: "Tiga cangkir",
        prompt: "Buat `total`: harga semua cangkirnya",
        cases: ["ada 4 cangkir"],
        hints: [
          "Yang satu bilangan bulat dan yang satu berkoma, jadi Go tidak mau mengalikannya begitu saja",
          "Mana dari keduanya yang bisa diubah ke jenis satunya tanpa kehilangan apa-apa?",
          "Masukkan cups ke dalam float64( ), lalu kalikan dengan price",
        ],
      },
      {
        title: "Rata-rata yang sebenarnya",
        prompt:
          "Buat `average` dari `total` dan `days`, lengkap dengan angka di belakang koma",
        cases: ["jumlahnya 10 dalam 4 hari"],
        hints: [
          "Sebagai bilangan bulat, 17 / 2 itu 8. Di titik itu setengahnya sudah hilang",
          "Jadi keduanya harus diubah sebelum dibagi, bukan sesudahnya",
          "Bungkus total dan days masing-masing dengan float64( ), dengan / di antaranya",
        ],
      },
      {
        title: "Yang tersisa",
        body: "Untuk bilangan bulat, `/` memberi tahu berapa kali muatnya, dan `%` memberi tahu sisanya. Keduanya berpasangan. Satu kotak muat 6 telur, dan kamu punya 20: ada 3 kotak yang penuh, dan 2 telur tidak kebagian.",
        code: `eggs := 20
fmt.Println(eggs / 6) // 3
fmt.Println(eggs % 6) // 2
fmt.Println(18 % 6)   // 0, pas sekali`,
      },
      {
        title: "Berapa lama filmnya",
        prompt:
          "Cetak panjang filmnya dalam jam dan menit, seperti `2 h 15 min`",
        cases: ["filmnya 59 menit", "filmnya tepat 2 jam"],
        hints: [
          "Kali ini enak kalau bilangan bulat membuang sisanya",
          "Berapa kali 60 muat di dalamnya, dan tanda apa yang memberi sisanya?",
          'Cetak minutes/60, "h", minutes%60, dan "min", dipisah koma',
        ],
      },
    ],
  },
  printf: {
    title: "Isi bagian yang kosong",
    summary: "Taruh nilai di tengah teks",
    blocks: [
      {
        title: "Teks yang ada kosongnya",
        body: "`Println` memberi spasi di antara semuanya, dan `$ 2.5` kelihatan aneh di struk. `Printf` menerima teks yang ada bagian kosongnya, lalu isinya secara berurutan: `%s` untuk teks, `%d` untuk bilangan bulat, `%.2f` untuk angka dengan 2 digit di belakang koma. `Printf` tidak pindah baris sendiri, jadi tulis `\\n` di akhir barisnya.",
      },
      {
        title: "Satu baris struk",
        prompt:
          "Cetak berapa, apa, dan harga semuanya, seperti `3 x tea = $7.50`",
        cases: ["orang membeli satu kopi"],
        hints: [
          "Tulis dulu seluruh barisnya sebagai teks, lalu kosongkan semua yang bisa berubah",
          "Ada tiga bagian kosong: bilangan bulat, teks, dan angka dengan dua digit di belakang koma. Yang terakhir masih harus dihitung",
          'Teksnya "%d x %s = $%.2f\\n". Di belakangnya cups, item, dan float64(cups) dikali price',
        ],
      },
      {
        title: "Salah pasang",
        question:
          "%d itu untuk bilangan bulat, dan di sini diisi teks. Apa yang terjadi?",
        options: [
          "Programnya tidak bisa di-build",
          "Yang tercetak five apples",
          "Yang tercetak %!d(string=five) apples",
        ],
        why: "Compiler tidak melihat isi teksnya, jadi programnya tetap bisa di-build. Lalu Go mencetak kesalahannya tepat di bagian yang kosong itu. Alat go vet, yang ikut bersama Go, menemukannya sebelum kamu jalankan",
      },
      {
        title: "Teks untuk disimpan",
        body: "`Printf` menampilkan teksnya, lalu selesai. Sering kali kamu mau menyimpannya, misalnya untuk nama file atau untuk dikembalikan sebuah function. `Sprintf` mengisi bagian kosong yang sama, tidak mencetak apa-apa, dan memberikan teksnya kepadamu.",
      },
      {
        title: "Nama untuk foto",
        prompt:
          "Tiga foto butuh nama file. Buat `name` untuk masing-masing, seperti `beach-1.jpg`",
        cases: ["fotonya diambil di danau"],
        hints: [
          "Baris di bawah yang mencetak, jadi di sini kamu cuma butuh teksnya",
          "Mana dari keduanya yang memberikan teks, bukan mencetaknya? Lalu ada dua bagian nama yang berubah",
          'Tulis name := fmt.Sprintf( ), isinya "%s-%d.jpg", lalu place dan i',
        ],
      },
    ],
  },
  functions: {
    title: "Apa yang masuk dan keluar",
    summary: "Tulis function yang menyebut type-nya",
    blocks: [
      {
        title: "Label di mesinnya",
        body: "Function di Go menyebut apa yang diterima dan apa yang dikembalikan, seperti label di sebuah mesin. Type ditulis setelah namanya, dan dua nama dengan type sama bisa berbagi. Di belakang `( )` ada type hasilnya. Yang masuk ke mesin itu salinan: ubah angka di dalamnya, dan punyamu tetap seperti semula.",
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
        title: "Dua kali lipat",
        prompt:
          "Tulis function `double`. Dia menerima satu bilangan bulat dan mengembalikan dua kalinya",
        cases: ["digandakan dua kali", "angkanya ada di variabel"],
        hints: [
          "Di sini Go mau tahu dua type: yang masuk, dan yang keluar",
          "Baris pertamanya berisi kata func, namanya, yang masuk di dalam ( ), dan type hasilnya. Mencetak itu bukan mengembalikan",
          "Tulis func double(n int) int, dan di dalam kurung kurawal return n * 2",
        ],
      },
      {
        title: "Di kolam renang",
        prompt:
          "Tulis function `ticket`. Dia menerima umur dan mengembalikan harganya sebagai bilangan bulat: 5 untuk di bawah 12, dan 9 mulai umur 12",
        cases: ["ada yang umurnya 11 dan 12", "mereka bayar bersama"],
        hints: [
          "Function berhenti di return pertama, jadi kamu bisa keluar lebih awal",
          "Semua jalan di dalam function harus berakhir dengan return, kalau tidak Go bilang missing return",
          "Tulis func ticket(age int) int. Di dalamnya: kalau age < 12, return 5. Setelah if itu, return 9",
        ],
      },
      {
        title: "Function menerima salinan",
        prompt:
          "`birthday` menambah satu tahun ke umur yang diterimanya. Isi apa yang terjadi di dalam dan di luar function",
        asks: [
          "Nilai awal `age` sama dengan `ana`, yaitu 30. `age++` menambahkan 1",
          "Yang masuk ke function cuma salinan angkanya. Salinan itu yang bertambah, dan sekarang sudah hilang karena function-nya selesai",
          "Baris ini menambahkan 5 ke `ana` sendiri. Pemanggilan sebelumnya tidak mengubah `ana`",
        ],
      },
      {
        title: "Daftar juga bisa masuk",
        body: "Daftar bilangan bulat punya type `[]int`, dan daftar teks `[]string`. `names[0]` adalah isi pertamanya, dan `len(names)` memberi tahu ada berapa. Satu hal berbeda dari angka: daftar tidak disalin seluruhnya. Kalau kamu mengubah isinya, yang memberikan daftar itu juga melihat perubahannya.",
      },
      {
        title: "Nilai tertinggi",
        prompt:
          "Tulis function `highest`. Dia menerima daftar bilangan bulat yang isinya minimal satu, dan mengembalikan yang tertinggi",
        cases: ["yang pertama sudah yang tertinggi", "isinya cuma satu"],
        hints: [
          "Telusuri daftarnya dan ingat yang tertinggi sejauh ini",
          "Mulai dari apa? Kalau dari 0, daftar yang semua angkanya di bawah 0 jadi salah. Isi pertamanya selalu ada",
          "Tulis func highest(nums []int) int. Mulai dengan top := nums[0]. Kalau n > top, isi top dengan n. Return top setelah loop",
        ],
      },
    ],
  },
  "two-results": {
    title: "Dua jawaban sekaligus",
    summary: "Kembalikan hasilnya, dan apakah berhasil",
    blocks: [
      {
        title: "Ini dia, atau tidak ada",
        body: "Suruh seseorang mengambil petimu di pelabuhan. Dia kembali membawa petinya, atau dengan tangan kosong dan bendera merah. Function di Go juga begitu: di belakang `( )` ada dua type, hasilnya dan sebuah `bool`, yang isinya true kalau berhasil. Ambil keduanya dengan dua nama, dan lihat yang kedua dulu sebelum percaya pada yang pertama.",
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
        title: "Benderanya tidak dilihat",
        question:
          "find adalah function dari langkah bacaan. Apa yang dicetak kode ini?",
        options: ["Error, Citra tidak ada", "Ana", "Baris kosong"],
        why: "0 kembali bersama false, dan 0 itu tempatnya Ana. Go tidak melarangmu memakai hasil yang tidak ada artinya, jadi periksa yang kedua",
      },
      {
        title: "Bagi rata",
        prompt:
          "Tulis function `share`. Dia menerima `total` dan jumlah orang, `people`, lalu mengembalikan bagian tiap orang sebagai bilangan bulat, dan `true`. Kalau orangnya 0, dia mengembalikan 0 dan `false`",
        cases: ["tidak ada yang bisa dibagi", "ada sisa satu"],
        hints: [
          "Ada satu jumlah orang yang tidak bisa jadi pembagi. Bereskan itu dulu",
          "Yang keluar ada dua type, jadi keduanya ditulis di dalam ( ) dengan koma. Lalu tiap return butuh dua-duanya",
          "Tulis func share(total, people int) (int, bool). Kalau people == 0, return 0, false. Setelah itu return total / people, true",
        ],
      },
      {
        title: "Kalau dia bilang alasannya",
        body: "Kadang kamu mau tahu apa yang salah. Kalau begitu, hasil yang kedua berupa `error` yang berisi alasannya. Kalau semuanya lancar, isinya `nil`, artinya tidak ada apa-apa di situ. `strconv.Atoi` mengubah teks jadi bilangan bulat, dan memberi tahu kalau tidak bisa. `!=` dipakai Go untuk bertanya apakah sesuatu tidak sama.",
      },
      {
        title: "Yang diketik orang",
        prompt:
          "Seseorang mengetik umurnya. Ubah `typed` jadi bilangan bulat dengan `strconv.Atoi`. Cetak `Next year:` dan umurnya ditambah 1, atau `Not a number`",
        cases: ["orang mengetik 4o", "bayinya berumur 0"],
        hints: [
          "Yang kembali ada dua, jadi kamu butuh dua nama. Yang kedua biasanya diberi nama err",
          "Angka 0 yang datang bersama error kelihatan seperti umur bayi. Jadi yang mana yang kamu lihat dulu?",
          'age, err := strconv.Atoi(typed). Kalau err != nil, cetak "Not a number" lalu return. Setelah itu cetak age+1',
        ],
      },
      {
        title: "Satu hasil atau dua",
        question: "Apa yang sebaiknya dikembalikan tiap function?",
        groups: ["Hasilnya saja", "Hasil dan statusnya"],
        items: [
          {
            text: "Mencari pelanggan dari alamat email yang dia sebutkan di meja depan",
            why: "Ada alamat yang bukan milik siapa-siapa, dan pelanggan kosong mirip sekali dengan yang asli",
          },
          {
            text: "Menjumlahkan harga di keranjang yang mungkin kosong",
            why: "Keranjang kosong harganya 0, dan itu jawaban yang benar",
          },
          {
            text: "Mengubah tanggal yang diketik orang jadi nama hari",
            why: "Ada yang mengetik 31 Februari, dan tanggal itu tidak punya hari",
          },
          {
            text: "Menghitung huruf vokal di sebuah nama",
            why: "Semua nama punya jawaban, juga kalau jawabannya 0",
          },
          {
            text: "Nilai tertinggi dari daftar yang bisa saja kosong",
            why: "Tanpa satu nilai pun tidak ada yang tertinggi, dan 0 berarti mengarang",
          },
          {
            text: "Menulis nama dengan huruf besar semua",
            why: "Tidak ada teks yang membuat ini gagal",
          },
        ],
        hint: "Adakah sesuatu yang bisa kamu masukkan dan tidak punya jawaban yang jujur?",
      },
      {
        title: "Kopi gratis",
        question:
          "Mesin kasir buatan rekan setimmu punya baris-baris ini. `price` mengembalikan harga barangnya, dan apakah barang itu ada di menu. Kadang ada pelanggan yang bayar 0 untuk sesuatu, dan kata rekanmu `price` pasti rusak. Apa yang sebenarnya terjadi, dan apa yang akan kamu ubah?",
        sample:
          "price baik-baik saja. Untuk barang yang tidak ada di menu, dia mengembalikan 0 dan false. Tanda _ membuang false itu, jadi kasirnya menambahkan 0 dan tidak ada yang sadar. Aku akan menulis cost, ok := price(item), dan kalau ok false, tampilkan bahwa barangnya tidak ada di menu, tanpa menambahkan apa-apa.",
      },
    ],
  },
  "checkpoint-basic": {
    title: "Penghitung langkah",
    summary: "Ubah angka seminggu jadi sesuatu yang bisa dibaca orang",
    blocks: [
      {
        title: "Jam tanpa layar",
        body: "Sebuah penghitung langkah murah cuma menyimpan angka, satu untuk tiap hari. Pemiliknya mau membacanya di komputer. Tulis program Go yang mengubah angka itu jadi sesuatu yang bisa dipakai orang. Di komputermu sendiri, ini jadi file bernama `main.go`, dan `go run main.go` menjalankannya.",
      },
      {
        title: "Hari demi hari",
        prompt:
          "Cetak satu baris untuk tiap angka di `steps`: kata `Day`, hari ke berapa, dan jumlah langkahnya. Orang menghitung hari dari 1",
        cases: ["cuma ada dua hari"],
        hints: [
          "Kamu butuh dua-duanya dari range: posisinya dan isinya",
          "range mulai menghitung dari 0. Apa yang kamu cetak supaya hari pertama jadi 1?",
          'Loop dengan for i, n := range steps, lalu cetak "Day", i+1, dan n',
        ],
      },
      {
        title: "Seminggu penuh",
        prompt:
          "Tulis function `week`. Dia menerima daftar langkah dan sebuah target, lalu mengembalikan dua bilangan bulat: jumlah semua langkah, dan berapa hari yang langkahnya mencapai target",
        cases: [
          "ada hari yang tepat sama dengan target",
          "targetnya lebih tinggi",
          "jamnya mati seminggu penuh",
        ],
        hints: [
          "Dua angka bertambah di loop yang sama, dan salah satunya cuma kadang-kadang",
          "Yang keluar ditulis di dalam ( ) di belakang yang masuk. Type daftar bilangan bulat adalah []int",
          "Tulis func week(steps []int, goal int) (int, int). Mulai dua variabel dari 0, tambahkan n ke yang satu, dan naikkan yang lain kalau n >= goal. Kembalikan keduanya",
        ],
      },
      {
        title: "Baris di layar",
        prompt:
          "Tulis function `report`. Dia menerima jumlah semua langkah dan jumlah hari, lalu mengembalikan teks berisi rata-ratanya, seperti `5900.0 steps a day`. Kalau harinya 0, dia mengembalikan `No days yet`",
        cases: ["hasil baginya tidak bulat", "ada kata lain di depannya"],
        hints: [
          "Ada satu jumlah hari yang tidak punya rata-rata, jadi itu keluar duluan",
          "Dua bilangan bulat membuang sisanya kalau dibagi. Lalu function mana yang memberimu teks dengan bagian kosong yang sudah terisi?",
          'Setelah memeriksa 0 hari, return fmt.Sprintf("%.1f steps a day", ...) dengan float64( ) di kedua angkanya dan / di antaranya',
        ],
      },
    ],
  },
}
