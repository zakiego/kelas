import type { LessonTexts } from "@/lessons/all"

type Lessons = LessonTexts["paths"]["go"]["lessons"]

export const goIntermediate: Pick<
  Lessons,
  | "slices"
  | "append"
  | "maps"
  | "letters"
  | "structs"
  | "pointers"
  | "methods"
  | "nested"
  | "interfaces"
  | "errors"
  | "wrap"
  | "func-values"
  | "packages"
  | "checkpoint-intermediate"
> = {
  slices: {
    title: "Jendela di depan jajaran peti",
    summary: "Kenali kapan dua slice melihat nilai yang sama",
    blocks: [
      {
        title: "Dua bingkai, satu jajaran",
        body: "Bayangkan peti-peti berjajar di dermaga. Slice tidak menyimpan petinya. Dia bingkai tempat kamu melihat: mulai dari mana, dan berapa yang kelihatan. `crates[1:3]` memasang bingkai kedua di depan jajaran yang sama. Jadi kalau peti yang terlihat di satu bingkai dicat, bingkai lainnya ikut menampilkan warna baru. `slices.Clone` memberimu peti milik sendiri.",
        code: `crates := []string{"red", "blue", "green", "gray"}
two := crates[1:3]         // dari slot 1 sampai slot 3, slot 3 tidak ikut
fmt.Println(two, len(two)) // [blue green] 2

two[0] = "gold"
fmt.Println(crates) // [red gold green gray]

mine := slices.Clone(crates)
mine[0] = "pink"
fmt.Println(crates[0])              // red
fmt.Println(crates[:2], crates[2:]) // [red gold] [green gray]`,
      },
      {
        title: "Dua yang pertama, lalu sisanya",
        prompt:
          "Dua orang boleh masuk. Buat `now` berisi dua orang pertama dari `queue`, dan `later` berisi semua yang di belakangnya",
        cases: ["orangnya cuma dua"],
        hints: [
          "Kamu tidak butuh loop. Keduanya bingkai di jajaran yang sama",
          "Yang satu mulai dari awal dan berhenti sebelum slot 2. Yang satunya mulai dari mana?",
          "Kosongkan angka di sisi yang sampai ujung: queue[:2] dan queue[2:]",
        ],
      },
      {
        title: "Diskon di dalam function",
        question: "Apa yang dicetak kode ini?",
        options: [
          "[5 8], karena function mendapat salinan",
          "[0 8]",
          "Programnya tidak bisa di-build, karena free tidak mengembalikan apa-apa",
        ],
        why: "Function-nya memang mendapat salinan, tapi cuma salinan bingkainya. Kedua bingkai melihat jajaran yang sama, jadi nilai pertamanya 0 untuk semua",
      },
      {
        title: "Yang paling murah",
        prompt:
          "Tulis `cheapest`. Dia mengembalikan `n` harga terendah, mulai dari yang paling rendah. `slices.Sort(list)` mengurutkan daftar langsung di tempatnya, sedangkan daftar milik pemanggil `cheapest` harus tetap seperti semula",
        cases: ["cuma satu yang diminta"],
        hints: [
          "Mengurutkan lewat bingkaimu juga mengurutkan yang dilihat pemanggilnya",
          "Jadi ambil dulu jajaran milik sendiri. Function apa yang melakukannya? Setelah diurutkan, kamu cuma butuh n yang pertama",
          "own := slices.Clone(prices), lalu slices.Sort(own), lalu return own[:n]",
        ],
      },
      {
        title: "Dikali dua",
        question: "Apa yang dicetak kode ini?",
        options: ["[10 16]", "[5 16]", "[5 8]"],
        why: "Di tiap putaran, p adalah salinan dari satu nilai, dan yang dikali dua cuma salinannya. Untuk mengubah jajarannya sendiri, telusuri slotnya: for i := range prices { prices[i] *= 2 }",
      },
    ],
  },
  append: {
    title: "Saat dermaganya penuh",
    summary: "Pahami apa yang dikembalikan append, lalu simpan",
    blocks: [
      {
        title: "Masih ada tempat atau tidak",
        body: "`append` menambahkan di ujung dan memberimu bingkai baru. Masih ada tempat di belakang petimu? Petinya langsung ditaruh di situ. Dermaganya penuh? Go membangun yang lebih panjang dan menyalin semuanya ke sana, sementara bingkai lamamu tetap melihat dermaga lama. `cap(list)` bilang berapa yang muat sebelum itu. Jangan bergantung padanya, dan selalu simpan yang dikembalikan.",
        code: `list := []int{1, 2, 3}  // penuh
more := append(list, 4) // jadi yang ini di dermaga baru
more[0] = 99
fmt.Println(list, more) // [1 2 3] [99 2 3 4]

var empty []int // belum ada peti dan dermaga, dan itu tidak apa-apa
empty = append(empty, 7, 8)
fmt.Println(empty, len(empty)) // [7 8] 2`,
      },
      {
        title: "Cuma yang dewasa",
        prompt:
          "Tulis `adults`. Dia menerima daftar umur dan mengembalikan daftar baru berisi yang 18 tahun ke atas, dengan urutan yang sama. Daftar milik pemanggilnya tetap seperti semula",
        cases: ["ini pesta anak-anak"],
        hints: [
          "Mulai dari kosong, lalu tambahkan yang boleh masuk",
          "var out []int awal yang bagus. Lalu append tidak mengubah out sendiri, jadi jawabannya ditaruh di mana?",
          "Telusuri ages dengan range. Kalau age >= 18, out = append(out, age). Return out setelah loop",
        ],
      },
      {
        title: "Siapa yang mengubah jajaranku",
        question: "Apa yang dicetak kode ini?",
        options: ["[1 2 99 4]", "[1 2 3 4]", "[1 2 3 4 99]"],
        why: "first menampilkan 2 dari 4, jadi di belakangnya masih ada tempat. Tempat itu slot 2 milik row, dan append menulis tepat di atasnya",
      },
      {
        title: "Menambah tanpa jejak",
        prompt:
          "Taruh `extra` di ujung `first`, dan biarkan `row` seperti semula",
        cases: ["first cuma berisi satu"],
        hints: [
          "Tempat di belakang first itu milik row. Jadi first harus pindah dulu sebelum ada yang ditambahkan",
          "Pelajaran sebelum ini punya function yang memberi slice nilai miliknya sendiri",
          "Clone first, append extra ke hasilnya, lalu simpan lagi di first, semuanya dalam satu baris",
        ],
      },
      {
        title: "Satu nama dicoret",
        prompt:
          "Tulis `without`. Dia mengembalikan daftar tanpa slot `at`, dan daftar milik pemanggilnya tetap seperti semula. `append(a, b...)` menambahkan semua isi `b`",
        cases: [
          "yang dicoret yang pertama atau yang terakhir",
          "ada dua orang bernama sama",
        ],
        hints: [
          "Yang tersisa adalah semua yang di depan slot itu, dan semua yang di belakangnya",
          "Itulah list[:at] dan list[at+1:]. Tapi kalau kamu append ke yang pertama, daftar milik pemanggil ikut tertimpa",
          "Clone list[:at], lalu return append(hasilnya, list[at+1:]...) dengan tiga titik di ujungnya",
        ],
      },
    ],
  },
  maps: {
    title: "Cari lewat namanya",
    summary: "Hitung dan temukan sesuatu dengan map",
    blocks: [
      {
        title: "Nol bukan berarti tidak ada",
        body: "Map menemukan nilai lewat key-nya. Kalau key-nya tidak ada, kamu mendapat nilai nol dari type itu, bukan error. Jadi ambil dua hasil: yang kedua bilang apakah key itu ada. Map tidak punya urutan: telusuri dua kali, dan urutannya bisa berbeda. Dan `b := a` cuma memberi nama kedua untuk map yang sama.",
        code: `stock := map[string]int{"tea": 4, "milk": 0}
stock["sugar"] = 9
fmt.Println(stock["cocoa"]) // 0, padahal di sini tidak ada yang jual cocoa

left, ok := stock["milk"]
fmt.Println(left, ok) // 0 true
delete(stock, "milk")
fmt.Println(len(stock)) // 2

counts := make(map[string]int) // map kosong
counts["a"]++                  // dari 0 jadi 1
var none map[string]int        // belum dibuat, jadi cuma bisa dibaca
fmt.Println(none["a"])         // 0`,
      },
      {
        title: "Hitung suaranya",
        prompt:
          "Buat map `counts`, berisi berapa suara yang didapat tiap minuman",
        cases: ["tidak ada yang memilih"],
        hints: [
          "Tiap suara menaikkan satu angka, dan nama minumannya menentukan angka yang mana",
          "Minuman yang belum pernah muncul memberi 0, jadi tidak perlu dicek dulu. Tapi map-nya sendiri harus dibuat lebih dulu",
          "counts := make(map[string]int), lalu telusuri votes dengan range dan tulis counts[v]++",
        ],
      },
      {
        title: "Air putih gratis",
        prompt:
          "Cetak harga `item`, atau `not on the menu`. Air putih ada di menu, dan harganya 0",
        cases: ["ada yang minta cola", "ada yang minta teh"],
        hints: [
          "Cola dan air putih sama-sama memberi 0, jadi harganya saja tidak bisa membedakan",
          "Ambil dua hasil dari map-nya. Yang kedua ya atau tidak",
          'price, ok := menu[item]. Kalau !ok, cetak "not on the menu", kalau tidak cetak price',
        ],
      },
      {
        title: "Loop yang sama sepuluh kali",
        question:
          "Kamu menjalankan program ini sepuluh kali. Namanya keluar dengan urutan apa?",
        options: [
          "Selalu Citra, Ana, Budi",
          "Tidak selalu sama",
          "Selalu Ana, Budi, Citra",
        ],
        why: "Go sengaja mulai dari tempat acak, supaya tidak ada yang bergantung pada urutan yang tidak dijanjikan. Mencetak seluruh map sekaligus memang mengurutkan key-nya, dan itu sering mengecoh",
      },
      {
        title: "Urutan yang bisa diandalkan",
        prompt:
          "Cetak tiap nama dengan umurnya, diurutkan menurut nama. `slices.Sorted(maps.Keys(m))` memberi key sebuah map sebagai daftar yang sudah terurut",
        cases: ["orangnya lain lagi"],
        hints: [
          "Telusuri sesuatu yang memang punya urutan, dan cari sisanya sambil jalan",
          "Key yang terurut itu daftar, jadi range memberi posisi dan nama. Mana yang kamu butuhkan?",
          "for _, name := range slices.Sorted(maps.Keys(ages)), lalu cetak name dan ages[name] di dalamnya",
        ],
      },
      {
        title: "Belum pernah dibuat",
        question: "Apa yang terjadi?",
        options: [
          "false, lalu true",
          "Programnya tidak bisa di-build",
          "false, lalu programnya berhenti",
        ],
        why: "Map ini nil: dia belum pernah dibuat. Membacanya memberi nol, tapi tidak ada tempat untuk menulis, jadi programnya berhenti. Go menyebutnya panic. Slice nil berbeda, karena append membangun dermaga baru saat dibutuhkan",
      },
    ],
  },
  letters: {
    title: "Huruf dan byte",
    summary: "Hitung dan potong teks tanpa merusak huruf",
    blocks: [
      {
        title: "Huruf é butuh dua",
        body: "String di Go adalah deretan byte, dan `len` menghitung byte itu. Huruf `a` satu byte, `é` dua, dan emoji empat atau lebih. `range` pada string memberi rune, masing-masing dengan posisi byte pertamanya. Satu rune adalah satu huruf utuh, walaupun ada emoji yang terdiri dari beberapa. Untuk mengambil atau memotong huruf, ubah dulu jadi `[]rune`, lalu kembalikan dengan `string`.",
        code: `word := "café"
fmt.Println(len(word)) // 5

for i, r := range "né!" {
	fmt.Println(i, string(r)) // 0 n, lalu 1 é, lalu 3 !
}

letters := []rune(word)
fmt.Println(string(letters[3])) // é`,
      },
      {
        title: "Tiga yang pertama",
        question: "Apa yang dicetak kode ini?",
        options: ["Zoë utuh", "Zo dan satu huruf rusak", "Zo"],
        why: "name[:3] memotong setelah tiga byte, padahal ë itu byte ke-3 dan ke-4 sekaligus. Setengah huruf muncul sebagai tanda tanya atau kotak kosong",
      },
      {
        title: "Huruf di tanda nama",
        prompt:
          "Tulis `initial`. Dia mengembalikan huruf pertama sebuah nama, juga kalau hurufnya `É`. Untuk nama kosong, dia mengembalikan teks kosong",
        cases: ["namanya kosong"],
        hints: [
          "name[0] itu satu byte, sedangkan É butuh dua. Jadi mintalah huruf, bukan byte",
          "[]rune(name) adalah daftar huruf. Bagaimana kalau isinya kosong?",
          'letters := []rune(name). Kalau len(letters) == 0, return "". Kalau tidak, return string(letters[0])',
        ],
      },
      {
        title: "Judul yang kepanjangan",
        prompt:
          "Tulis `shorten`. Judul yang lebih dari `most` huruf dipotong setelah huruf ke-`most`, lalu diberi `...` di belakangnya. Yang lain tetap seperti semula",
        cases: ["judulnya pas"],
        hints: [
          "Menghitung dan memotongnya sama-sama harus per huruf",
          "Setelah jadi []rune, len menghitung huruf dan [:most] memotong di antara dua huruf",
          'letters := []rune(title). Kalau len(letters) <= most, return title. Kalau tidak, return string(letters[:most]) + "..."',
        ],
      },
    ],
  },
  structs: {
    title: "Yang memang satu paket",
    summary: "Gambarkan sebuah buku dengan struct",
    blocks: [
      {
        title: "Peti dengan tempat berlabel",
        body: "Judul, jumlah halaman, dan sudah dibaca atau belum itu satu paket. `struct` adalah peti dengan tempat berlabel untuk masing-masing. Kamu sebutkan sekali apa isinya, lalu isi sebanyak yang kamu mau. Yang tidak kamu isi mendapat nilai nol. Struct itu nilai, seperti angka: `b := a` mengemas peti kedua. Cuma slice atau map di dalamnya yang tetap dipakai bersama.",
        code: `type Book struct {
	Title string
	Pages int
	Read  bool
}

func main() {
	dune := Book{Title: "Dune", Pages: 412}
	dune.Pages = 420
	fmt.Println(dune.Title, dune.Read) // Dune false
	fmt.Printf("%+v\\n", dune)          // {Title:Dune Pages:420 Read:false}

	// Tanpa label, urutannya mengikuti type-nya.
	shelf := []Book{dune, {"Emma", 474, true}}
	fmt.Println(shelf[1].Title) // Emma
}`,
      },
      {
        title: "Sebuah lagu",
        prompt:
          "Tulis type `Song`, dengan tiga tempat yang dipakai `main`. Detiknya bilangan bulat",
        cases: ["penyanyinya tidak diketahui"],
        hints: [
          "main memberi tahu nama tempat-tempatnya. Kamu yang menentukan type masing-masing",
          "Awalnya kata type, namanya, lalu kata struct. Tiap tempat punya baris sendiri, tanpa koma",
          "type Song struct { }, dengan Title string, Artist string, dan Seconds int di tiga baris di dalamnya",
        ],
      },
      {
        title: "Nama kedua",
        question: "Apa yang dicetak kode ini?",
        options: ["Emma", "Programnya tidak bisa di-build", "Dune"],
        why: "b := a menyalin seluruh struct, jadi b punya judul sendiri. Object di JavaScript akan jadi benda yang sama dengan dua nama",
      },
      {
        title: "Lagu terpanjang",
        prompt:
          "Tulis `longest`. Dia menerima daftar lagu dan mengembalikan yang paling panjang. Untuk daftar kosong, dia mengembalikan `Song` kosong",
        cases: ["daftarnya kosong", "yang pertama paling panjang"],
        hints: [
          "Ingat yang terbaik sejauh ini, dan bandingkan tiap lagu dengannya",
          "var best Song mulai dari 0 detik, jadi lagu apa pun mengalahkannya. Dan daftar kosong langsung mengembalikan yang itu",
          "Telusuri songs dengan range. Kalau s.Seconds > best.Seconds, best = s. Return best setelah loop",
        ],
      },
      {
        title: "Yang tipis sudah selesai",
        prompt:
          "Tandai semua buku yang halamannya kurang dari 100 sebagai sudah dibaca, langsung di `books`",
        cases: ["ada buku yang halamannya tepat 100"],
        hints: [
          "Dengan for _, b := range books, b itu salinan. Apa yang terjadi pada tanda yang kamu taruh di salinan?",
          "Telusuri slotnya, seperti waktu harganya harus dikali dua",
          "for i := range books. Kalau books[i].Pages < 100, isi books[i].Read = true",
        ],
      },
    ],
  },
  pointers: {
    title: "Tempat aslinya",
    summary: "Biarkan function mengubah struct-mu",
    blocks: [
      {
        title: "Kirim talinya, bukan perahunya",
        body: "Function mendapat salinan struct-mu, jadi nama atau angka baru di dalamnya hilang setelah itu. Ingin punyamu yang berubah? Kirim tali yang terikat ke perahunya. `&boat` adalah tali itu, sebuah pointer, dan type-nya `*Boat`. Ikuti dengan titik, dan kamu sampai di perahu yang asli. Tali yang tidak terikat ke apa-apa disebut `nil`, dan mengikuti yang itu membuat programnya berhenti.",
      },
      {
        title: "Nama baru di lambungnya",
        prompt:
          "Tulis `rename`, yang memberi perahu nama baru. `main` harus ikut melihatnya",
        cases: ["perahunya diambil dari daftar"],
        hints: [
          "Lihat pemanggilannya: apa yang diserahkan oleh &?",
          "Type sebuah pointer ke Boat diawali bintang. Dengan titik kamu sampai di perahu yang asli",
          "func rename(b *Boat, name string), dan di dalamnya b.Name = name",
        ],
      },
      {
        title: "Perahu yang asli",
        prompt:
          "Tulis `find`. Dia mengembalikan pointer ke perahu dengan nama itu di dalam daftar, supaya yang menerimanya bisa mengubah yang asli. Kalau tidak ada, dia mengembalikan `nil`",
        cases: ["perahunya yang pertama"],
        hints: [
          "Talinya harus terikat ke perahu di dalam daftar, bukan ke salinannya",
          "Di for _, b := range boats, b itu salinan, jadi &b menuju salinan itu. Telusuri slotnya saja",
          "for i := range boats. Kalau boats[i].Name == name, return &boats[i]. Setelah loop, return nil",
        ],
      },
      {
        title: "Talinya dan dermaga baru",
        question: "Apa yang dicetak kode ini?",
        options: ["5", "100", "7"],
        why: "Dermaganya penuh, jadi append membangun yang lebih panjang dan menyalin perahunya ke sana. Talinya masih terikat ke perahu di dermaga lama. Jadi pakai pointer ke isi slice saat itu juga, jangan disimpan, dan minta lagi setelah append",
      },
      {
        title: "Salinan atau tali",
        question: "Apa yang sebaiknya diterima function-nya?",
        groups: ["Salinan", "Pointer"],
        items: [
          {
            text: "Mencetak struk untuk sebuah pesanan",
            why: "Dia cuma membaca, dan pesanannya sama saja setelah itu",
          },
          {
            text: "Mengambil satu tiket dari sisa yang ada di loket",
            why: "Untuk pembeli berikutnya, tiketnya harus sudah berkurang satu",
          },
          {
            text: "Menentukan mana dari dua tanggal yang lebih awal",
            why: "Dua nilai kecil masuk, dan yang keluar ya atau tidak",
          },
          {
            text: "Mengisi pengaturan yang dipakai seluruh program",
            why: "Yang diisi di sini akan dibaca di tempat lain nanti",
          },
          {
            text: "Menghitung luas sebuah ruangan",
            why: "Ruangannya tidak berubah karena diukur",
          },
        ],
        hint: "Apakah pemanggilnya harus melihat perubahannya setelah itu?",
      },
    ],
  },
  methods: {
    title: "Yang bisa dilakukan sebuah benda",
    summary: "Beri sebuah type function miliknya sendiri",
    blocks: [
      {
        title: "Di depan namanya",
        body: "Method adalah function milik sebuah type. Type-nya ditulis di depan nama, di dalam `( )` sendiri, bersama nama pendek untuk bendanya. Di JavaScript, itu `this`. Apakah method-nya mengubah benda itu? Berarti dia butuh pointer. Kebanyakan orang lalu memakai pointer untuk semua method type itu, supaya tidak ada yang perlu bertanya-tanya.",
        code: `type Counter struct {
	clicks int
}

func (c *Counter) Click() {
	c.clicks++
}

func (c *Counter) Total() int {
	return c.clicks
}

func main() {
	var c Counter // langsung bisa dipakai, clicks isinya 0
	c.Click()
	c.Click()
	fmt.Println(c.Total()) // 2
}`,
      },
      {
        title: "Kurang satu bintang",
        question: "Click kehilangan bintangnya. Apa yang tercetak?",
        options: ["0", "2", "1"],
        why: "Benda di depan titik masuk seperti nilai lain, jadi Click mendapat salinan dan menghitung di situ. Dua kali",
      },
      {
        title: "Tidak bisa luber",
        prompt:
          "Tulis method `Fill` untuk `Tank`. Dia menambahkan sejumlah liter, tapi isinya tidak pernah lebih dari `size`",
        cases: ["isinya pas penuh", "tangkinya kecil"],
        hints: [
          "Setelah itu tangkinya harus lebih penuh, jadi salinan tidak cukup",
          "Di depan namanya tertulis (t *Tank). Lalu tambahkan, dan lihat apakah kelebihan",
          "func (t *Tank) Fill(liters int). Tambahkan liters ke t.liters, dan kalau lebih dari t.size, jadikan t.size",
        ],
      },
      {
        title: "Sebutkan seberapa penuh",
        prompt:
          "`fmt.Println` melihat apakah sebuah nilai punya method `String() string`, dan mencetak yang dikembalikannya. Di sini dia menerima pointer ke `Tank`. Tulis method-nya, supaya tercetak seperti `30 of 50 liters`",
        cases: ["tangkinya kosong"],
        hints: [
          "Di sini tidak ada yang memanggil method-mu. fmt mencarinya lewat nama, jadi namanya harus persis",
          "Dia mengembalikan teks, dan tidak mencetak sendiri. Function apa dari fmt yang memberimu teks?",
          'func (t *Tank) String() string, dengan return fmt.Sprintf("%d of %d liters", t.liters, t.size)',
        ],
      },
      {
        title: "Ambil sedikit",
        prompt:
          "Tulis method `Take`. Dia mengambil sejumlah liter dan mengembalikan `true`. Kalau isinya tidak cukup, dia tidak mengubah apa-apa dan mengembalikan `false`",
        cases: ["ada yang mengambil sampai tetes terakhir"],
        hints: [
          "Lihat dulu apakah bisa, baru setelah itu sentuh tangkinya",
          "Di sini ada dua yang bernama liters: yang diminta, dan yang ada di tangki. Yang kedua ada di belakang t.",
          "Kalau liters > t.liters, return false. Setelah itu kurangi t.liters dan return true",
        ],
      },
    ],
  },
  nested: {
    title: "Peti di dalam peti",
    summary: "Taruh struct di dalam struct dan di dalam map",
    blocks: [
      {
        title: "Punya perahu, bukan perahu",
        body: "Struct bisa berisi struct lain. Beri nama, seperti `Home Address`, dan kamu lewat nama itu: `ana.Home.City`. Kalau namanya tidak ditulis, Go menyebutnya embed: tempat dan method-nya bisa dipakai seolah-olah ada di luar. Ini bukan induk seperti di class. Feri punya perahu di dalamnya, tapi dia bukan `Boat`.",
        code: `type Boat struct {
	Name string
	Fuel int
}

func (b *Boat) Fill() { b.Fuel = 100 }

type Ferry struct {
	Boat  // embed, tanpa nama sendiri
	Seats int
}

func main() {
	f := Ferry{Boat: Boat{Name: "Rosa"}, Seats: 80}
	f.Fill()
	fmt.Println(f.Name, f.Fuel, f.Seats) // Rosa 100 80
}`,
      },
      {
        title: "Ferinya berangkat",
        question: "Apa yang terjadi?",
        options: [
          'Yang tercetak "Rosa is out"',
          'Yang tercetak "is out", tanpa nama',
          "Programnya tidak bisa di-build",
        ],
        why: "Ferry punya sebuah Boat, sedangkan launch minta Boat. Serahkan yang ada di dalamnya: launch(f.Boat). Supaya beberapa type bisa masuk, Go punya cara lain, dan itu pelajaran berikutnya",
      },
      {
        title: "Anggota klub",
        prompt:
          "`Member` adalah orang yang punya poin. Tulis type-nya, dengan `Person` di-embed di dalamnya, supaya `main` bisa langsung menyapa",
        cases: ["ada yang ganti nama"],
        hints: [
          "Ada dua hal di dalamnya. Yang satu punya nama dan type, yang satunya cuma type",
          "m.Hello() harus jalan tanpa m.Person di tengahnya. Kapan Go melakukan itu?",
          "type Member struct { }, dengan Person sendirian di satu baris, dan Points int di baris berikutnya",
        ],
      },
      {
        title: "Perahu dari dalam map",
        question: "Apa yang dicetak kode ini?",
        options: ["100", "5", "0"],
        why: 'Map memberimu salinan. Menulis fleet["Luna"].Fuel = 100 juga tidak bisa di-build, dan Go bilang: cannot assign to struct field fleet["Luna"].Fuel in map. Ubah salinannya lalu masukkan lagi, atau simpan pointer di map-nya',
      },
      {
        title: "Berkurang satu di rak",
        prompt:
          "Tulis `sell`. Dia mengurangi `Left` barang dengan nama itu sebanyak satu, langsung di `stock`, dan mengembalikan `true`. Kalau barangnya tidak ada, atau sudah habis, dia tidak mengubah apa-apa dan mengembalikan `false`",
        cases: ["sisanya masih banyak"],
        hints: [
          "Lihat dulu apakah barangnya bisa dijual. Barang yang tidak ada juga sisanya 0",
          "Yang kamu ambil dari map itu salinan. Jadi yang sudah diubah harus ke mana?",
          "item := stock[name]. Kalau item.Left == 0, return false. Lalu kurangi item.Left satu, tulis stock[name] = item, dan return true",
        ],
      },
    ],
  },
  interfaces: {
    title: "Apa saja yang cocok",
    summary: "Tulis satu function untuk banyak type",
    blocks: [
      {
        title: "Cincin di dermaga",
        body: "Di dermaga ada sebuah cincin besi, dan perahu apa pun yang punya kait bisa bersandar. Tidak ada perahu yang harus mendaftar dulu. Interface adalah cincin itu: daftar pendek berisi method. Semua type yang punya method-nya langsung cocok, tanpa menuliskannya di mana pun. `Price` cuma membaca, jadi dia method milik `Tea` sendiri. Kalau dia milik `*Tea`, yang cocok cuma `&Tea{2}`.",
      },
      {
        title: "Kue di tagihan",
        prompt: "Sepotong kue harganya 4. Buat `Cake` juga bisa masuk tagihan",
        cases: ["isinya cuma kue"],
        hints: [
          "Priced cuma meminta satu hal. Apa yang belum dimiliki Cake?",
          "Tidak ada yang perlu bilang bahwa Cake itu Priced. Yang harus tepat cuma nama method-nya dan apa yang dikembalikannya. Dia cuma membaca, jadi tidak butuh pointer",
          "func (c Cake) Price() int, dan return c.Slices * 4",
        ],
      },
      {
        title: "Siapa yang bilang",
        question:
          "Di kode ini tidak ada yang menulis bahwa Cake itu Priced. Kapan Go tahu apakah dia cocok?",
        options: [
          "Saat di-build, di tempat Cake dipakai sebagai Priced",
          "Saat jalan, di pemanggilan Price yang pertama",
          "Tidak pernah, karena Cake harus bilang dulu",
        ],
        why: "Compiler membandingkan method-nya di tempat kamu menyerahkannya. Kalau ada yang kurang, programnya tidak bisa di-build, dan Go menyebutkan method yang mana. Karena itu orang menulis interface kecil di tempat mereka membutuhkannya, bukan di sebelah type-nya",
      },
      {
        title: "Temukan cincinnya",
        prompt:
          "`announce` menerima apa saja yang bisa bicara. Tulis type `Speaker` untuknya",
        hints: [
          "Apa yang dilakukan announce dengan s? Lebih dari itu dia tidak butuh",
          "Interface adalah type berisi daftar method: namanya, apa yang masuk, dan apa yang keluar, tanpa kodenya",
          "type Speaker interface { }, dengan Speak() string di satu baris di dalamnya",
        ],
      },
      {
        title: "Jam yang tidak bergerak",
        prompt:
          "Untuk menguji `greet` kamu harus menunggu sampai malam. Tulis `Fixed`, jam yang selalu menunjukkan pukul yang diberikan kepadanya",
        cases: ["jamnya tepat tengah hari"],
        hints: [
          "Kamu butuh dua hal: sebuah type, dan yang membuatnya cocok",
          "main menunjukkan tempat apa yang ada di struct-nya. Dan greet cuma pernah menanyakan satu hal ke sebuah jam",
          "type Fixed struct { hour int }, dan func (f Fixed) Hour() int yang mengembalikan f.hour",
        ],
      },
      {
        title: "Apa yang ada di baliknya",
        body: "Di balik sebuah interface bisa ada banyak type, dan kadang kamu perlu tahu yang mana. `x.(Tea)` menanyakannya, dan dengan dua hasil pertanyaannya aman. Untuk beberapa type, `switch` pada `x.(type)` lebih enak dibaca: di tiap case, `v` punya type itu. `any` adalah interface tanpa method, jadi semuanya cocok.",
        code: `func describe(x any) string {
	switch v := x.(type) {
	case int:
		return fmt.Sprintf("number %d", v)
	case string:
		return "string " + v
	default:
		return "no idea"
	}
}

func main() {
	fmt.Println(describe(4))     // number 4
	fmt.Println(describe("tea")) // string tea
	fmt.Println(describe(2.5))   // no idea

	var x any = "tea"
	n, ok := x.(int)
	fmt.Println(n, ok) // 0 false
}`,
      },
      {
        title: "Ukuran dari formulir",
        prompt:
          "Sebuah formulir mengirim ukuran sebagai angka atau sebagai teks seperti `42`. Tulis `size`. Dia mengembalikan bilangan bulatnya untuk keduanya, dan `-1` untuk yang lain",
        cases: ["ada yang mengetik large"],
        hints: [
          "Tanyakan dulu type apa yang ada di balik x, baru kamu tahu harus diapakan",
          "Di switch v := x.(type), v itu int di satu case dan string di case lain. Package apa yang mengubah teks jadi angka?",
          "case int: return v. case string: n, err := strconv.Atoi(v), dan return n kalau err isinya nil. Setelah switch, return -1",
        ],
      },
    ],
  },
  errors: {
    title: "Error itu nilai",
    summary: "Kembalikan sebuah error, dan tangani",
    blocks: [
      {
        title: "Tidak ada yang dilempar",
        body: "Di Go tidak ada yang dilempar. Kalau sebuah function bisa gagal, hasil terakhirnya berupa `error`, nilai biasa yang bisa kamu lihat. `nil` berarti semuanya lancar. Jadi setelah memanggilnya kamu periksa, dan sering kali kamu teruskan ke yang memanggilmu. Mengetiknya lebih banyak daripada `try`, tapi semua tempat yang bisa gagal kelihatan.",
      },
      {
        title: "Umur yang masuk akal",
        prompt:
          "Tulis `parseAge`. Dia mengubah teks jadi umur. Kalau bukan angka, dia mengembalikan 0 dan error dari `strconv.Atoi`. Kalau di bawah 0, dia mengembalikan 0 dan error yang berbunyi `below zero`",
        cases: ["bayinya berumur 0", "angkanya terlalu panjang"],
        hints: [
          "Ada dua hal yang bisa salah, dan salah satunya sudah datang bersama error",
          "Teruskan error pertama apa adanya. Yang kedua kamu buat sendiri, dengan errors.New. Lalu apa yang ditaruh di tempat error kalau semuanya lancar?",
          'age, err := strconv.Atoi(text). Kalau err != nil, return 0, err. Kalau age < 0, return 0, errors.New("below zero"). Di akhir, return age, nil',
        ],
      },
      {
        title: "Tidak ada yang melihat",
        question: "Apa yang dicetak kode ini?",
        options: [
          '"disk is full", lalu berhenti',
          "Tidak ada, programnya tidak bisa di-build",
          "Saved",
        ],
        why: "Error itu cuma nilai, dan yang ini tidak diambil siapa pun. Jadi programnya jalan terus dan mengatakan sesuatu yang tidak benar. Alat seperti errcheck menemukan pemanggilan seperti ini",
      },
      {
        title: "Berhenti di kesalahan pertama",
        prompt:
          "Tulis `sum`. Dia menjumlahkan harga yang datang sebagai teks. Begitu ketemu yang bukan angka, dia berhenti dan mengembalikan 0 dan error itu",
        cases: [
          "tidak ada yang dijumlahkan",
          "harga pertamanya terlalu panjang",
        ],
        hints: [
          "Ini loop yang sudah kamu kenal, dengan pemeriksaan di tengahnya",
          "return di dalam loop mengakhiri seluruh function, dan di sini memang itu yang kamu mau",
          "Di dalam loop: price, err := strconv.Atoi(text), dan kalau err != nil, return 0, err. Setelah loop, return total, nil",
        ],
      },
      {
        title: "Masalah biasa atau bug",
        question:
          "Go juga punya panic. Dia dipakai untuk kesalahan di kode, dan programnya berhenti kecuali ada yang menangkapnya. Masing-masing ini termasuk yang mana?",
        groups: ["Beri error", "Bug, panic"],
        items: [
          {
            text: "Wifi putus saat menunya sedang dimuat",
            why: "Ini terjadi pada program yang bagus setiap hari, dan pemanggilnya bisa mencoba lagi",
          },
          {
            text: "Kodenya meminta slot 5 dari daftar yang isinya 3",
            why: "Ada yang salah hitung waktu menulisnya, dan jalan terus cuma menyembunyikan itu",
          },
          {
            text: "Pelanggan mengetik tanggal lahir di tempat harga",
            why: "Orang memang begitu, dan mereka perlu pesan yang ramah",
          },
          {
            text: "Bank menolak sebuah kartu",
            why: "Tidak ada yang rusak di sini. Ini salah satu jawaban yang bisa diberikan bank",
          },
          {
            text: "Kodenya menulis ke map yang tidak pernah dibuat",
            why: "Tidak ada pelanggan yang bisa menyebabkan atau membereskan ini, cuma yang menulis kodenya",
          },
        ],
        hint: "Bisakah ini juga terjadi pada program yang tidak punya satu kesalahan pun?",
      },
    ],
  },
  wrap: {
    title: "Sebutkan di mana salahnya",
    summary: "Tambahkan keterangan ke error tanpa menghilangkannya",
    blocks: [
      {
        title: "Satu label lagi di paketnya",
        body: '`parsing "": invalid syntax`, kata log-nya. Apanya, dan di mana? Tiap function yang dilewati error itu bisa menambahkan keterangan di depannya: `fmt.Errorf("open menu: %w", err)`. Bayangkan paket yang dikembalikan: tiap meja menempelkan label. Selama semua label memakai `%w`, `errors.Is` masih menemukan error pertama di dalamnya. Yang mencetaknya cuma meja yang menanganinya.',
        code: `var ErrSoldOut = errors.New("sold out")

func order(item string) error {
	return fmt.Errorf("order %s: %w", item, ErrSoldOut)
}

func main() {
	err := order("tea")
	fmt.Println(err)                        // order tea: sold out
	fmt.Println(err == ErrSoldOut)          // false, sudah ada labelnya
	fmt.Println(errors.Is(err, ErrSoldOut)) // true
}`,
      },
      {
        title: "Harga yang mana",
        prompt:
          "Tulis `price`. Dia mengubah teks jadi angka. Kalau gagal, dia mengembalikan 0 dan error yang diawali `price of`, nama barangnya, dan titik dua. Error pertamanya tetap di dalam",
        cases: ["barangnya cocoa", "angkanya terlalu panjang"],
        hints: [
          "Yang berubah cuma bagian yang mengembalikan error. Sisanya seperti parseAge",
          "Satu bagian kosong untuk barangnya, dan satu untuk error-nya. Yang mana yang menyimpannya di dalam, supaya errors.Is bisa menemukannya?",
          'Kalau err != nil, return 0, fmt.Errorf("price of %s: %w", item, err)',
        ],
      },
      {
        title: "Tiga akhir cerita",
        prompt:
          "`err` datang dari sebuah pesanan. Cetak `Coming up` kalau tidak ada error, `Try again tomorrow` kalau ada yang habis, dan `Call us` untuk error lainnya",
        cases: ["semuanya lancar", "dapurnya kebakaran"],
        hints: [
          "Ada tiga akhir, dan cuma satu yang boleh tercetak. Kamu sudah tahu dua cara menulisnya",
          "Error ini sudah diberi label, jadi == tidak akan menemukan yang di dalam",
          "Periksa err == nil dulu, lalu errors.Is(err, ErrSoldOut), dan sisanya Call us",
        ],
      },
      {
        title: "Error yang membawa sesuatu",
        body: "Error bisa jadi type buatanmu sendiri, dengan fakta di dalamnya. Apa saja yang punya method `Error() string` cocok untuk `error`, karena itu sebuah interface. Untuk mengeluarkan faktanya lagi, pakai `errors.AsType`, dengan type yang kamu cari di dalam `[ ]`. Dia mencari di balik semua label dan memberi dua hasil: error-nya, dan apakah ketemu.",
      },
      {
        title: "Kurangnya berapa",
        prompt:
          "Tulis type `ShortByError`, error dengan satu tempat, `Amount`. Pesannya seperti `13 short`",
        cases: ["kurangnya cuma 1"],
        hints: [
          "Ada dua bagian: struct dengan satu tempatnya, dan yang membuatnya cocok untuk error",
          "pay menyerahkan pointer, dengan &. Jadi method-nya milik *ShortByError, dan dia mengembalikan teks",
          'type ShortByError struct { Amount int }, dan func (e *ShortByError) Error() string yang mengembalikan fmt.Sprintf("%d short", e.Amount)',
        ],
      },
      {
        title: "Log yang tidak bilang apa-apa",
        question:
          'Malam-malam log-nya cuma berisi `strconv.Atoi: parsing "": invalid syntax`, seratus kali. Seorang rekan setim mau memperbaikinya dengan mencetak error di tiap function sebelum diteruskan. Apa yang akan kamu lakukan, dan kenapa itu lebih baik?',
        sample:
          'Aku akan membungkusnya di tiap function yang dilewatinya, seperti fmt.Errorf("price of %s: %w", item, err), jadi pesan di atas menceritakan semuanya: "load menu: price of tea: strconv.Atoi: parsing "": invalid syntax". Yang mencetaknya cuma main atau penangan request-nya, sekali saja. Kalau semua mencetak lalu meneruskan, satu masalah muncul lima kali. Dan karena %w, kode paling atas masih bisa memakai errors.Is untuk tahu itu sebenarnya error apa.',
      },
    ],
  },
  "func-values": {
    title: "Function yang diserahkan",
    summary: "Berikan function ke function lain, dan bereskan dengan defer",
    blocks: [
      {
        title: "Pertanyaannya ikut dibawa",
        body: "Function juga sebuah nilai. Kamu bisa menyimpan, menyerahkan, atau mengembalikannya. Type-nya sama dengan yang tertulis di baris `func`: `func(int) bool` menerima angka dan menjawab ya atau tidak. Kamu bisa menulisnya langsung di tempat, tanpa nama. Dia memakai variabel di sekitarnya, yang asli dan bukan salinan.",
        code: `func count(list []int, ok func(int) bool) int {
	found := 0
	for _, n := range list {
		if ok(n) {
			found++
		}
	}
	return found
}

func main() {
	limit := 10
	big := func(n int) bool { return n > limit }
	fmt.Println(count([]int{5, 20, 13}, big)) // 2

	limit = 15                                // big juga melihat ini
	fmt.Println(count([]int{5, 20, 13}, big)) // 1
}`,
      },
      {
        title: "Lagu terpendek duluan",
        prompt:
          "Urutkan `songs`, mulai dari yang paling pendek. `slices.SortFunc(list, compare)` melakukannya dengan function buatanmu. Function itu menerima dua lagu. Dia mengembalikan angka di bawah 0 kalau yang pertama duluan, di atas 0 kalau yang kedua duluan, dan 0 kalau sama",
        cases: ["lagunya lain lagi"],
        hints: [
          "SortFunc tahu cara mengurutkan. Dia cuma tidak tahu mana dari dua lagu yang duluan, jadi itu bagianmu",
          "Ini function tanpa nama: func(a, b Song) int. Pengurangan mana yang hasilnya di bawah 0 kalau a lebih pendek?",
          "slices.SortFunc(songs, func(a, b Song) int { }), dan di dalam kurung kurawal return a.Seconds - b.Seconds",
        ],
      },
      {
        title: "Disimpan untuk akhir",
        body: "`defer` menyimpan sebuah pemanggilan untuk akhir function, bagaimana pun berakhirnya: di `return`, setelah error, bahkan saat panic. Jadi kamu menulis penutupnya tepat di belakang pembukanya, dan tidak ada yang lupa. Isi `( )`-nya dihitung saat itu juga. Kalau ada beberapa, yang terakhir jalan duluan.",
        code: `func visit(room string) {
	fmt.Println("open", room)
	defer fmt.Println("close", room)

	if room == "cellar" {
		fmt.Println("too dark")
		return
	}
	fmt.Println("look around")
}

func main() {
	visit("attic")  // open attic, look around, close attic
	visit("cellar") // open cellar, too dark, close cellar
}`,
      },
      {
        title: "Tiga untuk nanti",
        question: "Apa yang dicetak kode ini?",
        code: `func main() {
	for i := range 3 { // 0, 1, dan 2
		defer fmt.Print(i, " ")
	}
	fmt.Print("end ")
}`,
        options: ["0 1 2 end", "end 0 1 2", "end 2 1 0"],
        why: "Semuanya menunggu sampai main selesai, bukan sampai putaran loop-nya selesai. Lalu yang terakhir disimpan jalan duluan, seperti tumpukan piring",
      },
      {
        title: "Matikan lampunya",
        prompt:
          "Tulis `withLight`. Dia menyalakan lampu dengan `on()`, memanggil `work`, dan mengembalikan apa yang dikembalikan `work`. Setelah itu lampunya harus mati dengan `off()`, bagaimana pun `work` berakhir",
        cases: ["bukunya hilang", "rumahnya kebakaran"],
        hints: [
          "work adalah function yang tidak menerima apa-apa dan mengembalikan error. Jadi apa type-nya?",
          "Setelah return tidak ada lagi yang jalan, kecuali yang sudah kamu simpan untuk akhir",
          "func withLight(work func() error) error. Di dalamnya: on(), lalu defer off(), lalu return work()",
        ],
      },
    ],
  },
  packages: {
    title: "Yang boleh dilihat orang lain",
    summary: "Bagi program jadi package kecil",
    blocks: [
      {
        title: "Etalase dan ruang belakang",
        body: "Tiap folder adalah sebuah package, dan package itu seperti toko: ada etalase, dan ada ruang belakang. Nama yang diawali huruf besar ada di etalase, jadi package lain bisa memakainya. Yang diawali huruf kecil tinggal di belakang. Itu sebabnya ditulis `fmt.Println`. Untuk meng-import package-mu sendiri, tulis nama proyekmu, yang ada di file `go.mod`, lalu foldernya: `example.com/cart`.",
        code: `// cart/cart.go
package cart

// Total menjumlahkan harganya, sudah dengan diskon.
func Total(prices []int) int {
	sum := 0
	for _, p := range prices {
		sum += p
	}
	return sum - discount(sum)
}

// Cuma kode di folder ini yang bisa memanggil yang ini.
func discount(sum int) int {
	return sum / 10
}`,
      },
      {
        title: "Di etalase",
        prompt: "Cetak total dari `prices`, dihitung oleh package `cart`",
        cases: ["isi keranjangnya cuma satu"],
        hints: [
          "Lihat cart.go: mana dari kedua function yang ada di etalase?",
          "Import-nya sudah ada. Kamu memakainya lewat kata terakhir alamatnya, lalu titik",
          "fmt.Println( ) dengan cart.Total(prices) di dalamnya",
        ],
      },
      {
        title: "Di balik etalase",
        prompt:
          "`main.go` butuh kunci dengan kode rahasia. Tulis package `lock` untuknya: type `Lock`, `New` yang membuat satu, dan method `Open` yang bilang apakah sebuah kode benar. Kode rahasianya tidak boleh terbaca dari luar package",
        cases: ["kuncinya ada dua"],
        needs:
          "Jalan, tapi main juga bisa membaca kodenya. Awali nama tempatnya dengan huruf kecil",
        hints: [
          "Tiga nama ada di etalase, dan satu tinggal di ruang belakang",
          "Ini struct dengan satu tempat, dan tempat itu diawali huruf kecil. New yang mengisinya, karena main tidak bisa",
          "type Lock struct { code int }. func New(code int) *Lock mengembalikan &Lock{code: code}. func (l *Lock) Open(code int) bool mengembalikan code == l.code",
        ],
      },
      {
        title: "Meraih ke ruang belakang",
        question:
          "Package cart punya type ini. main punya c, salah satunya. Apa yang bisa dilakukan main?",
        options: [
          "Semuanya, karena Cart diawali huruf besar",
          "Memakai c.Owner dan memanggil c.Add, tapi tidak menyentuh c.items",
          "Cuma memanggil c.Add",
        ],
        why: "Aturannya berlaku untuk tiap nama sendiri-sendiri, juga untuk tempat di dalam struct dan untuk method. Jadi Add satu-satunya cara main memasukkan sesuatu ke items",
      },
      {
        title: "Semua diawali huruf besar",
        question:
          "Seorang rekan setim mengawali semua nama di sebuah package dengan huruf besar, biar aman. Jadi tidak ada yang perlu minta akses. Apa yang kamu bilang kepadanya?",
        sample:
          "Semua yang diawali huruf besar itu janji. Begitu kode lain memakainya, aku tidak bisa mengganti nama atau mengubahnya tanpa merusak kode itu. Kalau cuma ada sedikit nama di etalase, orang langsung tahu cara memakai package-nya, dan aku masih bisa membongkar ruang belakangnya. Mengubah huruf kecil jadi besar nanti itu gampang. Sebaliknya tidak.",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Bank desa",
    summary: "Pindahkan uang, atau jelaskan kenapa tidak bisa",
    blocks: [
      {
        title: "Uang di atas kertas",
        body: "Sebuah bank desa kecil mencatat semuanya di kertas, dan sekarang mau punya program. Uang berpindah dari satu orang ke orang lain. Kalau ada yang tidak beres, tidak boleh ada yang berpindah sama sekali, dan petugasnya harus tahu kenapa. Malamnya ada daftar yang ditempel di pintu. Tulis bagian yang mengerjakan semua ini.",
      },
      {
        title: "Setoran pertama",
        prompt:
          "Tulis type `Bank`. Dia menyimpan map `balances`, dari nama ke jumlah uang. Method-nya, `Deposit`, menerima nama dan jumlah, lalu menambahkannya. Dia juga harus jalan pada `Bank` yang baru dibuat dan masih kosong",
        cases: ["bank-nya bukan pointer"],
        hints: [
          "Di dalam Bank{} ada map yang belum pernah dibuat. Apa yang terjadi kalau kamu menulis ke situ?",
          "Method-nya mengubah bank itu, jadi dia butuh pointer. Dan dia bisa membuat sendiri map-nya, di kali pertama",
          "type Bank struct { balances map[string]int }. Di Deposit: kalau b.balances == nil, buat dulu. Lalu b.balances[name] += amount",
        ],
      },
      {
        title: "Dari satu ke yang lain",
        prompt:
          "Tulis method `Transfer`. Dia menerima siapa yang memberi, siapa yang menerima, dan jumlah di atas 0, lalu mengembalikan error. Orang tanpa rekening menghasilkan `ErrNoAccount`, dan pemberi yang uangnya kurang menghasilkan `ErrNoMoney`. Di depannya ada nama orang itu dan titik dua, seperti `zoe: no such account`. Kalau ada error, tidak ada uang yang berpindah",
        cases: [
          "yang memberi tidak punya rekening, atau memberikan semuanya",
          "ada yang mengirim uang ke dirinya sendiri",
        ],
        hints: [
          "Periksa semuanya dulu. Baru kalau semua beres, sentuh uangnya",
          "Orang yang saldonya 0 tetap punya rekening, jadi ambil dua hasil dari map. Dan %w menyimpan error-nya di dalam",
          'Untuk pemberi dan penerima: _, ok := b.balances[name], dan kalau !ok, return fmt.Errorf("%s: %w", name, ErrNoAccount). Lalu periksa jumlahnya dengan cara yang sama. Di akhir kurangi yang satu, tambahkan ke yang lain, dan return nil',
        ],
      },
      {
        title: "Daftar di pintu",
        prompt:
          "Tulis method `Report`. Dia mengembalikan daftar teks seperti `ana: 20`, satu untuk tiap orang, diurutkan menurut nama",
        cases: [
          "orangnya lebih banyak, atau tidak ada",
          "satu nama diawali nama lain",
        ],
        hints: [
          "Menelusuri map-nya langsung memberi urutan yang berbeda-beda",
          "Urutkan namanya dulu, dan cari tiap jumlah sambil jalan. Apa yang dikembalikan append?",
          'for _, name := range slices.Sorted(maps.Keys(b.balances)), dan lines = append(lines, fmt.Sprintf("%s: %d", name, b.balances[name]))',
        ],
      },
      {
        title: "Patungan untuk pesta",
        prompt:
          "Semua orang patungan 10 ke rekening bernama `pot`. Tulis `collect`. Dia menerima sesuatu yang bisa memindahkan uang dan daftar nama. Di error pertama dia berhenti dan mengembalikan error itu, dan yang sudah bayar tetap sudah bayar. Nilai pertamanya sebuah `Mover`. Tulis juga interface itu, supaya `Bank` dan `Practice` sama-sama cocok",
        cases: ["tidak ada yang datang ke pestanya"],
        hints: [
          "Apa yang dibutuhkan collect dari nilai pertamanya? Cuma satu hal, dan kedua type sudah punya",
          "Interface-nya satu baris: method-nya tanpa kode. Di dalam loop, lihat error-nya sebelum lanjut",
          'type Mover interface { Transfer(from, to string, amount int) error }. Di dalam loop: if err := m.Transfer(name, "pot", 10); err != nil, return err',
        ],
      },
    ],
  },
}
