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
  | "interfaces"
  | "errors"
  | "wrap"
  | "packages"
  | "checkpoint-intermediate"
> = {
  slices: {
    title: "Slice yang berbagi nilai",
    summary:
      "Ambil sebagian dari slice, dan kenali kapan dua slice menunjukkan nilai yang sama",
    blocks: [
      {
        title: "Slice menunjukkan sebagian dari array",
        body: 'Nilai sebuah slice disimpan di array, yaitu deretan tempat di memori. Slice-nya sendiri cuma mencatat mulai dari mana di array itu, dan berapa nilai yang ditunjukkan.\n\n`crates[1:3]` membuat slice baru yang mulai di posisi 1 dan berhenti sebelum posisi 3. Nilainya tidak disalin. Kedua slice menunjukkan array yang sama, jadi kalau nilai di satu slice diubah, slice yang lain ikut berubah. `crates[:2]` mulai dari awal, dan `crates[2:]` lanjut sampai akhir.\n\n`slices.Clone` menyalin nilainya ke array baru. Setelah itu, keduanya tidak berbagi apa-apa lagi.\n\nDi gambar ini, jajaran petinya adalah array, dan tiap bingkai adalah slice. Mengecat peti itu sama dengan `two[0] = "gold"` di kode.',
        code: `crates := []string{"red", "blue", "green", "gray"}
two := crates[1:3]         // dari posisi 1, berhenti sebelum 3
fmt.Println(two, len(two)) // [blue green] 2

two[0] = "gold"
fmt.Println(crates) // [red gold green gray]

mine := slices.Clone(crates)
mine[0] = "pink"
fmt.Println(crates[0])              // red
fmt.Println(crates[:2], crates[2:]) // [red gold] [green gray]`,
      },
      {
        title: "Bagi antrean jadi dua",
        prompt:
          "Dua orang pertama di `queue` boleh masuk. Buat slice `now` berisi dua orang itu, dan slice `later` berisi semua yang ada di belakang mereka. Antreannya selalu berisi minimal dua orang",
        cases: ["antreannya cuma dua orang"],
        hints: [
          "Kamu tidak butuh loop. Kedua slice baru itu bagian dari queue",
          "Bagian yang satu mulai dari awal dan berhenti sebelum posisi 2. Bagian yang lain mulai di posisi berapa?",
          "Tulis queue[:2] untuk bagian pertama dan queue[2:] untuk yang kedua. Kalau angkanya tidak ditulis, bagiannya sampai ke ujung itu",
        ],
      },
      {
        title: "Mengubah slice di dalam function",
        question: "Apa yang dicetak kode ini?",
        options: [
          "[5 8], karena function menerima salinan",
          "[0 8]",
          "Programnya tidak bisa di-build, karena free tidak mengembalikan apa-apa",
        ],
        why: "Function-nya memang menerima salinan, tapi cuma salinan slice-nya: mulai dari mana dan sepanjang apa. Salinan itu menunjukkan array yang sama, jadi `prices[0] = 0` mengubah nilainya untuk keduanya. Kalau yang masuk sebuah angka, angkanya yang disalin",
      },
      {
        title: "Kembalikan harga terendah",
        prompt:
          "Tulis function `cheapest`. Function ini menerima daftar harga, `prices`, dan sebuah angka `n`, lalu mengembalikan `n` harga terendah, mulai dari yang paling rendah. Daftarnya berisi minimal `n` harga. `slices.Sort(list)` mengurutkan daftar, tapi daftar itu sendiri yang diubah. Daftar milik pemanggilnya harus tetap seperti semula",
        cases: ["yang diminta cuma harga terendah"],
        hints: [
          "Function-mu dan pemanggilnya menunjukkan array yang sama. Jadi kalau itu kamu urutkan, daftar milik pemanggil ikut terurut",
          "Buat dulu salinan dengan array-nya sendiri. Function mana dari langkah bacaan yang melakukannya? Setelah salinannya diurutkan, kamu butuh n nilai pertamanya",
          "Tulis own := slices.Clone(prices), lalu slices.Sort(own), lalu return own[:n]",
        ],
      },
      {
        title: "Loop mana yang mengubah slice",
        prompt:
          "Dua loop mencoba mengalikan tiap harga dengan dua. Jalankan baris demi baris dan isi nilainya, supaya kelihatan loop mana yang mengubah `prices`",
        asks: [
          "Di setiap putaran, `p` berisi salinan dari satu harga. Di putaran pertama itu 5, dan baris ini mengalikan salinannya dengan dua",
          "`p` lagi-lagi salinan, kali ini dari harga kedua. Baris ini memberi `p` nilai baru, dan slice-nya tetap seperti semula",
          "`prices[i]` adalah tempat di slice itu sendiri, bukan salinan. Di sini `i` berisi 0. Loop pertama tidak pernah mengubah harga ini, jadi baru sekarang nilainya dikalikan dua",
          "Sekarang `i` berisi 1, jadi yang dikalikan dua adalah harga kedua di slice. Loop pertama cuma mengubah salinannya, jadi baru sekarang harga ini berubah",
        ],
      },
    ],
  },
  append: {
    title: "Menambah isi slice dengan append",
    summary:
      "Pahami apa yang dikembalikan append, dan kapan slice lain ikut berubah",
    blocks: [
      {
        title: "append bisa butuh array yang lebih panjang",
        body: "`append(list, 4)` mengembalikan slice dengan 4 ditambahkan di ujungnya. Yang dilakukannya bergantung pada tempat di array. Berapa nilai yang muat disebut kapasitas, dan `cap(list)` memberi tahu angkanya.\n\nKalau masih ada tempat setelah nilai terakhir, `append` menulis yang baru di situ, di array yang sama. Kalau array-nya penuh, Go membuat yang lebih panjang dan menyalin semuanya ke sana. Slice yang lama tetap menunjukkan array lama, jadi `more[0] = 99` tidak mengubah `list`.\n\nDi kedua kasus itu, simpan yang dikembalikan: `list = append(list, 4)`. Kamu juga bisa mulai dari slice kosong, misalnya `var empty []int`.\n\nDi gambar ini, dermaganya adalah array, dan bingkainya adalah slice.",
        code: `list := []int{1, 2, 3}  // array-nya penuh
more := append(list, 4) // jadi yang ini dapat array baru
more[0] = 99
fmt.Println(list, more) // [1 2 3] [99 2 3 4]

var empty []int // kosong, belum punya array
empty = append(empty, 7, 8)
fmt.Println(empty, len(empty)) // [7 8] 2`,
      },
      {
        title: "Ambil yang dewasa saja",
        prompt:
          "Tulis function `adults`. Function ini menerima daftar umur dan mengembalikan daftar baru yang isinya cuma umur 18 ke atas, dengan urutan yang sama. Daftar milik pemanggilnya harus tetap seperti semula",
        cases: ["tidak ada yang berumur 18, atau daftarnya kosong"],
        hints: [
          "Mulai dari daftar kosong, lalu tambahkan sebuah umur kalau 18 atau lebih",
          "var out []int memberimu daftar kosong. append mengembalikan daftar yang lebih panjang dan tidak mengubah out sendiri, jadi hasilnya harus diapakan?",
          "Telusuri ages dengan range. Kalau age >= 18, tulis out = append(out, age). Setelah loop, return out",
        ],
      },
      {
        title: "Kapan append menulis ke slice lain",
        prompt:
          "`first` adalah bagian awal `row`. Isi nilainya untuk melihat kapan `append` ikut mengubah `row`",
        asks: [
          "`first` menunjukkan dua tempat pertama di `row`, dan di belakangnya masih ada ruang. Jadi `append` menulis nilai baru di tempat berikutnya, dan tempat itu milik `row` juga",
          "`first` dan `row` menunjukkan array yang sama. Perubahan lewat yang satu juga terlihat di yang lain",
          "`row` sudah penuh waktu baris 5 jalan, jadi `append` menyalin semuanya ke array baru untuk `long`. Baris ini cuma mengubah salinan itu",
        ],
      },
      {
        title: "Append tanpa mengubah slice lain",
        prompt:
          "`first` adalah bagian dari `row`. Tambahkan `extra` di ujung `first`, tapi `row` harus tetap seperti semula",
        cases: ["first cuma berisi satu nilai"],
        hints: [
          "Tempat tepat setelah first juga milik row. Jadi first butuh array sendiri dulu sebelum kamu menambahkan sesuatu",
          "Di pelajaran tentang slice yang berbagi nilai, ada function yang menyalin nilainya ke array baru",
          "Append extra ke slices.Clone(first), lalu simpan hasilnya di first lagi",
        ],
      },
      {
        title: "Hapus satu nama dari daftar",
        prompt:
          "Tulis function `without`. Function ini menerima daftar nama dan sebuah posisi `at`, lalu mengembalikan daftar tanpa nama di posisi itu. Daftar milik pemanggilnya harus tetap seperti semula. `append(a, b...)` menambahkan semua nilai `b` ke `a`",
        cases: [
          "yang dihapus nama pertama atau terakhir",
          "ada dua orang yang namanya sama",
        ],
        hints: [
          "Hasilnya terdiri dari dua bagian: nama-nama sebelum posisi itu, dan nama-nama setelahnya",
          "Kedua bagian itu list[:at] dan list[at+1:]. Tapi kalau kamu append ke list[:at], kamu menulis di array milik pemanggil. Jadi apa yang harus dilakukan dulu?",
          "Simpan slices.Clone(list[:at]) di out. Lalu return append(out, list[at+1:]...), dengan tiga titik di ujungnya",
        ],
      },
    ],
  },
  maps: {
    title: "Map",
    summary: "Menyimpan nilai dengan key, dan memakainya untuk menghitung",
    blocks: [
      {
        title: "Map menyimpan nilai dengan key",
        body: 'Map menyimpan setiap nilai dengan sebuah key. Di `map[string]int`, key-nya teks dan nilainya bilangan bulat. `make` membuat map kosong, dan `delete` menghapus sebuah key. Di JavaScript, kamu akan memakai object atau `Map`.\n\nKalau key yang kamu minta tidak ada, itu bukan error. Kamu dapat zero value dari type-nya, jadi 0 untuk `int`. Di kode ini `milk` juga 0, karena sudah habis. Untuk membedakannya, ambil dua hasil: `left, ok := stock["milk"]`. `ok` berisi true kalau key-nya ada.\n\nNilai 0 untuk key yang tidak ada juga praktis: `counts["a"]++` langsung bisa dipakai.\n\nMap tidak punya urutan yang tetap. Dan setelah `b := a`, kedua nama itu menunjuk map yang sama, jadi tidak ada yang disalin.',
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
        title: "Hitung suara untuk tiap minuman",
        prompt:
          "Setiap item di `votes` adalah satu suara untuk sebuah minuman. Buat map `counts`, dengan nama minuman sebagai key dan jumlah suaranya sebagai nilai",
        cases: ["tidak ada yang memberi suara"],
        hints: [
          "Telusuri suaranya satu per satu. Setiap suara menambah 1 ke angka satu minuman",
          "Minuman yang belum ada di map dihitung 0, jadi itu tidak perlu dicek. Tapi map-nya harus ada dulu sebelum kamu bisa menulis ke dalamnya",
          "Buat map-nya dengan counts := make(map[string]int). Lalu telusuri votes dengan range, dan tulis counts[v]++",
        ],
      },
      {
        title: "Gratis, atau tidak ada di menu",
        prompt:
          "`menu` berisi harga tiap minuman. Cetak harga `item`, atau `not on the menu` kalau tidak ada di sana. Air putih (`water`) ada di menu, dan harganya 0",
        cases: ["ada yang minta cola", "ada yang minta teh"],
        hints: [
          "Untuk cola dan air putih, menu[item] hasilnya 0. Jadi harganya saja belum memberi tahu apakah minuman itu ada di menu",
          "Dari sebuah map kamu bisa mengambil dua hasil. Apa yang diberitahukan hasil kedua?",
          'Tulis price, ok := menu[item]. Kalau ok berisi false, cetak "not on the menu". Kalau tidak, cetak price',
        ],
      },
      {
        title: "Urutan di sebuah map",
        question:
          "Kamu menjalankan program ini sepuluh kali. Namanya dicetak dengan urutan apa?",
        options: [
          "Selalu Citra, Ana, Budi",
          "Tidak selalu sama",
          "Selalu Ana, Budi, Citra",
        ],
        why: "Loop pada map mulai dari tempat yang acak. Go sengaja melakukannya, supaya tidak ada kode yang bergantung pada urutan tertentu. Jangan terkecoh `fmt.Println(ages)`: kalau seluruh map dicetak sekaligus, Go memang mengurutkan key-nya",
      },
      {
        title: "Cetak map yang terurut menurut nama",
        prompt:
          "Cetak tiap nama di `ages` dengan umurnya, satu per baris, terurut menurut nama. `slices.Sorted(maps.Keys(m))` mengembalikan key dari map `m` sebagai daftar yang sudah terurut",
        cases: ["ada empat orang lain"],
        hints: [
          "Map-nya tidak punya urutan, tapi daftar key yang sudah diurutkan punya. Jadi telusuri daftar itu",
          "Daftar itu cuma berisi nama. Bagaimana mengambil umur untuk sebuah nama dari map?",
          "Loop dengan for _, name := range slices.Sorted(maps.Keys(ages)), lalu cetak name dan ages[name]",
        ],
      },
      {
        title: "Map yang cuma dibuat dengan var",
        question: "Apa yang terjadi kalau kode ini dijalankan?",
        options: [
          "false, lalu true",
          "Programnya tidak bisa di-build",
          "false, lalu programnya berhenti",
        ],
        why: "`var seen map[string]bool` belum membuat map, jadi `seen` berisi nil. Membaca dari map nil memberi zero value, di sini false. Menulis ke dalamnya menghentikan program, dan di Go itu disebut panic. Buat map-nya dulu dengan `make`. Slice nil berbeda, karena `append` membuat array kalau dibutuhkan",
      },
    ],
  },
  letters: {
    title: "Huruf, byte, dan rune",
    summary: "Hitung dan potong teks tanpa merusak hurufnya",
    blocks: [
      {
        title: "Satu huruf bisa butuh beberapa byte",
        body: 'Go menyimpan string sebagai byte. Satu byte adalah angka dari 0 sampai 255. Huruf `a` cukup satu byte, tapi `é` butuh dua, dan emoji butuh tiga atau lebih. `len` menghitung byte, jadi `len("café")` hasilnya 5.\n\nSatu karakter utuh disebut rune. Kalau `range` dipakai pada string, setiap putaran memberimu satu rune dan posisi byte pertamanya. Di `né!`, `é` mulai di posisi 1 dan butuh dua byte, jadi `!` ada di posisi 3. `string(r)` mengubah rune jadi teks.\n\nKalau mau menghitung, mengambil, atau memotong huruf, ubah dulu string-nya jadi `[]rune`. Dengan begitu tiap posisi berisi satu rune, jadi `letters[3]` itu `é`. Hati-hati: ada emoji dan huruf beraksen yang terdiri dari beberapa rune.',
        code: `word := "café"
fmt.Println(len(word)) // 5

for i, r := range "né!" {
	fmt.Println(i, string(r)) // 0 n, lalu 1 é, lalu 3 !
}

letters := []rune(word)
fmt.Println(string(letters[3])) // é`,
      },
      {
        title: "Memotong nama setelah 3",
        question: "Apa yang dicetak kode ini?",
        options: ["Zoë, seluruh namanya", "Zo dan satu huruf rusak", "Zo"],
        why: "`name[:3]` memotong setelah 3 byte. Z dan o masing-masing satu byte, sedangkan ë dua byte, jadi potongannya tepat di tengah huruf ë. Setengah huruf bukan karakter yang sah, dan muncul sebagai tanda tanya atau kotak kosong",
      },
      {
        title: "Huruf pertama sebuah nama",
        prompt:
          "Tulis function `initial`. Function ini menerima sebuah nama dan mengembalikan huruf pertamanya sebagai teks, juga kalau huruf itu butuh lebih dari satu byte, seperti `É`. Untuk nama kosong, yang dikembalikan teks kosong",
        cases: ["namanya kosong"],
        hints: [
          "name[0] memberimu satu byte, padahal É butuh dua. Jadi yang kamu butuhkan rune pertamanya",
          "[]rune(name) memberimu daftar hurufnya. Kalau namanya kosong, daftarnya juga kosong, dan tidak ada huruf pertama yang bisa diambil",
          'Tulis letters := []rune(name). Kalau len(letters) itu 0, return "". Kalau tidak, return string(letters[0])',
        ],
      },
      {
        title: "Pendekkan judul yang panjang",
        prompt:
          "Tulis function `shorten`. Function ini menerima `title` dan sebuah angka `most`. Kalau judulnya lebih dari `most` huruf, yang dikembalikan `most` huruf pertama dengan `...` di belakangnya. Kalau tidak, judulnya dikembalikan apa adanya. Huruf seperti è dan û dihitung satu",
        cases: ["jumlah huruf judulnya tepat sama dengan batasnya"],
        hints: [
          "len(title) menghitung byte, dan title[:most] memotong di antara byte. Dua-duanya harus bekerja dengan huruf",
          "Ubah dulu judulnya jadi []rune. Setelah itu len menghitung huruf, dan [:most] mengambil huruf yang utuh",
          'Tulis letters := []rune(title). Kalau len(letters) <= most, return title. Kalau tidak, return string(letters[:most]) + "..."',
        ],
      },
    ],
  },
  structs: {
    title: "Struct",
    summary: "Membuat type dengan field, untuk data yang satu paket",
    blocks: [
      {
        title: "Struct menyatukan beberapa field",
        body: 'Struct adalah nilai yang punya beberapa field, seperti object di JavaScript. Di Go, bentuknya kamu tulis dulu: `type Book struct` membuat type baru, dan tiap field punya nama dan type.\n\n`Book{Title: "Dune", Pages: 412}` membuat sebuah buku. Field yang tidak ditulis mendapat zero value, jadi `Read` berisi `false`. Dengan titik kamu membaca atau mengubah field, misalnya `dune.Pages = 420`. Di `Printf`, `%+v` mencetak struct lengkap dengan nama field-nya.\n\nStruct disalin seperti angka. Setelah `b := a`, `b` punya field sendiri. Cuma kalau ada field berupa slice atau map, kedua salinan tetap berbagi isinya.\n\nDi baris-baris terakhir, `[]Book` adalah daftar buku. Nama field-nya juga boleh tidak ditulis di situ.',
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

	// Tanpa nama, nilainya mengikuti urutan field-nya.
	shelf := []Book{dune, {"Emma", 474, true}}
	fmt.Println(shelf[1].Title) // Emma
}`,
      },
      {
        title: "Buat type untuk lagu",
        prompt:
          "Tulis type `Song`. Isinya tiga field yang dipakai `main`, masing-masing dengan type yang cocok. `Seconds` adalah bilangan bulat",
        cases: ["yang diisi cuma judulnya"],
        hints: [
          "Nama field-nya ada di main. Lihat apa yang diisikan ke masing-masing untuk memilih type-nya",
          "Baris pertamanya berisi kata type, namanya, kata struct, dan {. Tiap field ditulis di barisnya sendiri, tanpa koma",
          "Di dalam kurung kurawal type Song struct, tulis Title string, Artist string, dan Seconds int, masing-masing di barisnya sendiri",
        ],
      },
      {
        title: "Mengisi variabel lain dengan struct",
        question: "Apa yang dicetak kode ini?",
        options: ["Emma", "Programnya tidak bisa di-build", "Dune"],
        why: "`b := a` menyalin seluruh struct, jadi `b` punya judul sendiri. Mengubahnya tidak mengubah `a`. Di JavaScript, `a` dan `b` akan menunjuk object yang sama, dan yang tercetak Emma",
      },
      {
        title: "Cari lagu terpanjang",
        prompt:
          "Tulis function `longest`. Function ini menerima daftar lagu dan mengembalikan lagu dengan `Seconds` terbanyak. Untuk daftar kosong, yang dikembalikan `Song` yang isinya cuma zero value",
        cases: ["daftarnya kosong", "lagu pertama yang paling panjang"],
        hints: [
          "Telusuri lagunya, dan simpan lagu terpanjang sejauh ini di sebuah variabel",
          "var best Song membuat lagu dengan 0 detik, jadi setiap lagu sungguhan lebih panjang. Lalu apa yang dikembalikan kalau daftarnya kosong?",
          "Telusuri songs dengan range. Kalau s.Seconds > best.Seconds, isi best dengan s. Setelah loop, return best",
        ],
      },
      {
        title: "Ubah struct di dalam slice",
        prompt:
          "Isi `Read` dengan `true` untuk setiap buku di `books` yang halamannya kurang dari 100. Baris terakhir mencetak `books`, jadi yang berubah harus slice itu",
        cases: ["satu buku halamannya tepat 100"],
        hints: [
          "Di for _, b := range books, b adalah salinan sebuah buku. Mengubah salinannya tidak mengubah slice-nya",
          "Masalahnya sama seperti waktu harga di sebuah slice dikalikan dua. Di sana loop kedua memakai posisinya",
          "Loop dengan for i := range books. Kalau books[i].Pages di bawah 100, isi books[i].Read dengan true",
        ],
      },
      {
        title: "Mengubah struct dari dalam map",
        question: "Apa yang dicetak kode ini?",
        options: ["100", "5", "0"],
        why: '`fleet["Luna"]` memberimu salinan, jadi `b.Fuel = 100` cuma mengubah salinan itu. Menulis `fleet["Luna"].Fuel = 100` juga tidak bisa. Programnya gagal di-build, dan Go bilang: cannot assign to struct field fleet["Luna"].Fuel in map. Jadi ubah salinannya, lalu masukkan lagi ke map: `fleet["Luna"] = b`',
      },
      {
        title: "Jual barang dari stok",
        prompt:
          "Tulis function `sell`. Function ini menerima map `stock` dan nama sebuah barang. `Left` adalah sisa barang itu. Kalau masih ada minimal satu, `Left` di map dikurangi 1 dan yang dikembalikan `true`. Kalau sudah habis, atau barangnya tidak ada di map, tidak ada yang diubah dan yang dikembalikan `false`",
        cases: ["sisanya masih beberapa"],
        hints: [
          "Cari tahu dulu apakah barangnya bisa dijual. Apa yang diberikan map untuk barang yang tidak ada, dan berapa Left-nya?",
          "Yang kamu ambil dari map itu salinan. Setelah diubah, bagaimana supaya perubahannya masuk ke map?",
          "Tulis item := stock[name]. Kalau item.Left itu 0, return false. Lalu kurangi item.Left dengan 1, tulis stock[name] = item, dan return true",
        ],
      },
    ],
  },
  pointers: {
    title: "Pointer",
    summary: "Biarkan function mengubah nilai aslinya, bukan salinannya",
    blocks: [
      {
        title: "Pointer menunjuk ke nilai yang asli",
        body: "Kalau kamu memberikan struct ke sebuah function, yang diterimanya salinan. Perubahannya hilang setelah function itu selesai. Supaya struct-mu bisa diubah, berikan pointer. Pointer adalah nilai yang memberi tahu di mana nilai lain berada di memori.\n\n`&boat` membuat pointer ke `boat`. Type pointer itu `*Boat`. Di dalam `fill`, `b.Fuel = 100` mengikuti pointer-nya dan mengubah perahu yang asli. Pointer yang tidak menunjuk ke apa-apa isinya `nil`. Meminta field dari pointer nil menghentikan program dengan panic.\n\nDi gambar ini, `fill(boat)` awalnya mendapat salinan perahunya. Lalu `fill(&boat)` mendapat tali yang terikat ke perahu asli, dan tali itulah pointer-nya. Di kode, `same` juga menunjuk ke `boat`.",
      },
      {
        title: "Ganti nama sebuah perahu",
        prompt:
          "Tulis function `rename`. Function ini menerima pointer ke sebuah perahu dan nama baru, lalu memberi perahu itu nama tersebut. Tidak ada yang dikembalikan. Setelah itu `main` mencetak perahunya, jadi yang berubah harus perahu yang asli",
        cases: ["perahunya ada di sebuah slice"],
        hints: [
          "Lihat cara main memanggil rename. Apa yang dibuat tanda & di depan boat?",
          "Type untuk pointer ke Boat ditulis dengan * di depan Boat. Setelah itu kamu memakai titik, sama seperti perahunya sendiri",
          "Baris pertamanya func rename(b *Boat, name string). Di dalamnya, isi b.Name dengan name",
        ],
      },
      {
        title: "Kembalikan pointer ke isi daftar",
        prompt:
          "Tulis function `find`. Function ini menerima daftar perahu dan sebuah nama, lalu mengembalikan pointer ke perahu dengan nama itu di dalam daftar. Dengan pointer itu, pemanggilnya bisa mengubah perahu yang asli. Kalau tidak ada perahu dengan nama itu, yang dikembalikan `nil`",
        cases: ["perahunya yang pertama, atau daftarnya kosong"],
        hints: [
          "Pointer-nya harus menunjuk ke perahu di dalam daftar. Pointer ke salinan perahu itu tidak berguna buat pemanggilnya",
          "Di for _, b := range boats, b itu salinan, jadi &b menunjuk ke salinannya. Lewat posisinya, kamu bisa sampai ke perahu di dalam daftar",
          "Loop dengan for i := range boats. Kalau boats[i].Name sama dengan namanya, return &boats[i]. Setelah loop, return nil",
        ],
      },
      {
        title: "Pointer, lalu append",
        question: "Apa yang dicetak kode ini?",
        options: ["5", "100", "7"],
        why: "Array milik `boats` sudah penuh, jadi `append` membuat yang lebih panjang dan menyalin perahunya ke sana. `first` masih menunjuk ke perahu di array lama, jadi `first.Fuel = 100` tidak mengubah `boats`. Jangan simpan pointer ke isi slice kalau kamu masih mau append. Ambil yang baru setelah itu",
      },
      {
        title: "Salinan atau pointer",
        question:
          "Ini semua tugas sebuah function yang menerima struct. Apa yang sebaiknya kamu berikan?",
        groups: ["Salinan", "Pointer"],
        items: [
          {
            text: "Mencetak struk untuk sebuah pesanan",
            why: "Function-nya cuma membaca pesanannya. Tidak ada yang perlu berubah",
          },
          {
            text: "Mengurangi sisa tiket di sebuah loket dengan satu",
            why: "Untuk pembeli berikutnya angkanya harus sudah berkurang, jadi yang diubah nilai aslinya",
          },
          {
            text: "Menentukan mana dari dua tanggal yang lebih awal",
            why: "Function-nya cuma membaca dua nilai kecil dan mengembalikan jawabannya",
          },
          {
            text: "Mengisi pengaturan yang dipakai seluruh program",
            why: "Bagian lain dari program membaca pengaturan ini nanti, jadi isinya harus masuk ke struct yang asli",
          },
          {
            text: "Menghitung luas sebuah ruangan",
            why: "Menghitung luasnya tidak mengubah apa-apa di ruangan itu",
          },
        ],
        hint: "Setelah pemanggilan, apa pemanggilnya harus melihat ada yang berubah?",
      },
    ],
  },
  methods: {
    title: "Method",
    summary: "Menulis function yang jadi milik sebuah type",
    blocks: [
      {
        title: "Method adalah function milik sebuah type",
        body: "Method adalah function milik sebuah type. Type itu ditulis di depan namanya, di dalam kurungnya sendiri: `func (c *Counter) Click()`. Cara memanggilnya dengan titik: `c.Click()`. Di dalam method, `c` adalah counter yang ditulis di depan titik itu. Ini disebut receiver, dan di JavaScript namanya `this`.\n\n`Click` mengubah counter-nya, jadi receiver-nya pointer, `*Counter`. Waktu memanggil kamu tidak perlu menulis `&c`, karena Go yang melakukannya.\n\n`Total` cuma membaca, jadi sebenarnya tidak butuh pointer. Tapi kalau satu method sudah memakai pointer, kebanyakan orang memakainya untuk semua method type itu. Jadi kamu tidak perlu mengecek mana yang pakai dan mana yang tidak.\n\nDi kode ini `Click` jalan dua kali, jadi `Total` mengembalikan 2.",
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
        title: "Click tanpa tanda bintang",
        question:
          "Di kode ini, receiver dari `Click` adalah `Counter`, tanpa `*`. Apa yang dicetak?",
        options: ["0", "2", "1"],
        why: "Tanpa `*`, receiver-nya salinan, sama seperti struct lain yang kamu berikan ke function. Setiap `Click` menambah 1 ke salinannya sendiri, dan salinan itu hilang setelahnya. Jadi `c` di `main` tidak pernah berubah",
      },
      {
        title: "Isi tangki sampai batasnya",
        prompt:
          "Tulis method `Fill` untuk `Tank`. Method ini menerima jumlah liter sebagai bilangan bulat dan menambahkannya ke `liters`. Isi tangki tidak pernah lebih dari `size`, jadi yang tidak muat terbuang. `Fill` tidak mengembalikan apa-apa",
        cases: [
          "liternya muat dengan pas",
          "sekali isi sudah lebih banyak dari seluruh tangki",
        ],
        hints: [
          "Setelah Fill, isi tangki itu sendiri harus bertambah. Jadi receiver-nya harus salinan atau pointer?",
          "Di depan namanya tulis (t *Tank). Lalu tambahkan liternya, dan cek apakah sekarang lebih dari ukurannya",
          "Baris pertamanya func (t *Tank) Fill(liters int). Tambahkan liters ke t.liters. Kalau hasilnya lebih dari t.size, isi t.liters dengan t.size",
        ],
      },
      {
        title: "Tentukan cara tangki dicetak",
        prompt:
          "Kalau sebuah nilai punya method `String() string`, `fmt.Println` memanggilnya dan mencetak teks yang dikembalikannya. Tulis method itu untuk `Tank`, supaya tangki dicetak seperti `30 of 50 liters`. `main` memberi `Println` pointer ke sebuah tangki",
        cases: ["tangkinya kosong"],
        hints: [
          "Kodemu sendiri tidak pernah memanggil method ini. fmt mencarinya lewat nama, jadi nama dan type-nya harus persis",
          "Method ini mengembalikan teksnya, dan tidak mencetak apa-apa sendiri. Function mana dari fmt yang mengembalikan teks berisi nilai?",
          'Baris pertamanya func (t *Tank) String() string. Di dalamnya, return fmt.Sprintf("%d of %d liters", t.liters, t.size)',
        ],
      },
      {
        title: "Embed satu struct di struct lain",
        body: "Struct bisa punya struct lain sebagai field. Kalau field itu punya nama, misalnya `Home Address`, kamu harus lewat nama itu: `ana.Home.City`.\n\nKamu juga bisa menulis type-nya saja, tanpa nama. Itu disebut embedding. Dengan begitu, field dan method struct yang di dalam bisa dipakai langsung di struct luarnya. Di kode ini, `Ferry` meng-embed `Boat`. Jadi `f.Fill()` bisa dipakai dan itu singkatan dari `f.Boat.Fill()`, dan `f.Name` singkatan dari `f.Boat.Name`.\n\nIni mirip class di JavaScript yang memperluas class lain, tapi ada bedanya. `Ferry` punya `Boat` di dalamnya, dan bukan `Boat` itu sendiri. Buat Go, keduanya type yang terpisah.",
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
        title: "Ferry di tempat yang butuh Boat",
        question: "Apa yang terjadi kalau kode ini dijalankan?",
        options: [
          'Mencetak "Rosa is out"',
          'Mencetak "is out", tanpa nama di depannya',
          "Programnya tidak bisa di-build",
        ],
        why: "`launch` minta `Boat`. `Ferry` punya `Boat` di dalamnya, tapi type-nya sendiri `Ferry`, jadi programnya tidak bisa di-build. Dari sebuah feri `f`, kamu bisa memberikan perahu di dalamnya: `launch(f.Boat)`. Untuk function yang menerima beberapa type, Go punya interface, dan itu pelajaran berikutnya",
      },
      {
        title: "Anggota adalah orang yang punya poin",
        prompt:
          "Tulis type `Member`. Isinya `Person` yang di-embed, dan field `Points` berupa bilangan bulat. Setelah itu `main` bisa memanggil `m.Hello()` langsung dari anggotanya",
        cases: ["namanya diganti lewat anggotanya"],
        hints: [
          "Struct-nya punya dua bagian: orang dan angka. Cuma angkanya yang diberi nama field sendiri",
          "main memanggil m.Hello(), tanpa m.Person di tengahnya. Bagaimana Ferry di langkah bacaan membuat itu bisa?",
          "Di type Member struct, tulis Person saja di baris pertama, dan Points int di baris kedua",
        ],
      },
    ],
  },
  interfaces: {
    title: "Interface",
    summary: "Menulis satu function yang bisa dipakai banyak type",
    blocks: [
      {
        title: "Interface meminta method",
        body: "Interface adalah type yang berisi daftar method. Isi `Priced` cuma satu: `Price() int`. Semua type yang punya method itu cocok, dan itu tidak perlu ditulis di mana pun. Jadi `total` bisa menerima daftar berisi `Tea` dan `Book`. Yang dipakainya cuma `Price`, dan keduanya punya. Tehnya 2 × 3 = 6 dan bukunya 12, jadi totalnya 18.\n\nDi gambar ini, cincinnya adalah interface, dan kaitnya adalah method `Price()`. Semua perahu yang punya kait itu bisa bersandar.\n\nPerhatikan receiver-nya. Di sini receiver dari `Price` adalah `Tea`, jadi sebuah `Tea` cocok. Kalau receiver-nya `*Tea`, yang cocok cuma pointer seperti `&Tea{2}`.",
      },
      {
        title: "Buat Cake cocok dengan interface-nya",
        prompt:
          "`total` menerima daftar nilai `Priced`. Buat `Cake` juga bisa masuk ke daftar itu. Sepotong kue harganya 4, dan `Slices` adalah jumlah potongnya",
        cases: ["yang ada cuma kue"],
        hints: [
          "Lihat apa yang diminta interface Priced. Tea sudah punya, sedangkan Cake belum",
          "Kamu tidak perlu menulis di mana pun bahwa Cake itu Priced. Yang dibutuhkan cuma method dengan nama dan hasil yang tepat. Isi daftarnya sebuah Cake, bukan pointer, jadi apa receiver-nya?",
          "Baris pertamanya func (c Cake) Price() int. Di dalamnya, return c.Slices * 4",
        ],
      },
      {
        title: "Kapan Go mengecek apakah sebuah type cocok",
        question:
          "Kamu tidak pernah menulis bahwa `Cake` cocok dengan `Priced`. Kapan Go mengeceknya?",
        options: [
          "Saat di-build, di tempat Cake dipakai sebagai Priced",
          "Saat jalan, di pemanggilan Price yang pertama",
          "Tidak pernah, karena Cake harus menyebut dulu bahwa dia Priced",
        ],
        why: "Compiler membandingkan method-nya di tempat `Cake` dipakai sebagai `Priced`. Kalau ada method yang kurang, programnya tidak bisa di-build, dan error-nya menyebut method yang mana. Jadi kesalahannya ketahuan sebelum programnya dipakai siapa pun",
      },
      {
        title: "Tulis interface untuk yang bisa bicara",
        prompt:
          "`announce` harus bisa menerima `Dog`, `Robot`, dan type lain apa pun yang bisa bicara. Tulis interface `Speaker` yang dipakainya. Jangan minta lebih dari yang dibutuhkan `announce`",
        hints: [
          "Lihat apa yang dilakukan announce dengan s. Cuma itu yang perlu ada di interface-nya",
          "Di dalam interface, method ditulis tanpa func dan tanpa kodenya: namanya, yang masuk, dan type hasilnya. Apa yang dikembalikan Speak di Dog dan Robot?",
          "Di dalam type Speaker interface { }, tulis satu baris: Speak() string",
        ],
      },
      {
        title: "Jam untuk menguji",
        prompt:
          "`greet` menerima `Clock`, dan sapaannya di pagi hari beda dengan setelahnya. Untuk mengujinya, kamu tidak mau menunggu sampai jamnya pas. Tulis type `Fixed`, jam yang `Hour`-nya selalu mengembalikan angka yang diberikan waktu dibuat. Cara membuatnya kelihatan di `main`",
        cases: ["jamnya tepat tengah hari"],
        hints: [
          "Kamu butuh dua hal: type yang menyimpan jam, dan method yang membuatnya cocok dengan Clock",
          "Nama field-nya ada di main, di dalam kurung kurawal. Method yang kamu butuhkan ada di interface Clock",
          "Tulis type Fixed struct dengan field hour int. Lalu tulis func (f Fixed) Hour() int, yang mengembalikan f.hour",
        ],
      },
      {
        title: "Cari tahu type apa yang ada di dalamnya",
        body: "Variabel dengan type interface bisa berisi nilai dari banyak type. `any` adalah interface tanpa method, jadi semua nilai cocok. Sebelum bisa menghitung dengan nilai seperti itu, kamu harus tahu dulu type-nya.\n\n`n, ok := x.(int)` menanyakan apakah isi `x` itu `int`. Ini disebut type assertion. Kalau bukan, `ok` berisi false dan `n` berisi 0. Ambil dua-duanya, karena kalau cuma satu, type yang salah menghasilkan panic.\n\nUntuk mengecek beberapa type, pakai type switch: `switch v := x.(type)`. Tiap `case` menyebut satu type, dan di case itu `v` punya type tersebut. Jadi untuk `describe(4)`, `v` itu `int`. 2.5 adalah `float64`, yang tidak punya case di sini, jadi `default` yang jalan.",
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
        title: "Baca ukuran dengan type apa pun",
        prompt:
          'Sebuah formulir mengirim ukuran sebagai angka seperti 40, atau sebagai teks seperti `"42"`. Tulis function `size`. Function ini menerima nilai dengan type `any` dan mengembalikan ukurannya sebagai bilangan bulat. Untuk teks yang bukan angka, dan untuk type lain, yang dikembalikan `-1`',
        cases: ["teksnya large, atau ukurannya 0 atau 2.5"],
        hints: [
          "Yang harus dilakukan bergantung pada type di dalam x. Jadi cari tahu itu dulu",
          "Pakai type switch dengan v := x.(type). Di case int, v sudah berupa angka. Di case string, teksnya masih harus diubah jadi angka, dan itu bisa gagal",
          "Di case int, return v. Di case string, tulis n, err := strconv.Atoi(v) dan return n kalau err berisi nil. Setelah switch, return -1",
        ],
      },
    ],
  },
  errors: {
    title: "Mengembalikan error",
    summary:
      "Mengembalikan error kalau ada yang gagal, dan mengeceknya setelah pemanggilan",
    blocks: [
      {
        title: "Error adalah nilai yang dikembalikan",
        body: "Di JavaScript, function melempar error dan `catch` menangkapnya di tempat lain. Di Go, error itu nilai biasa. Function yang bisa gagal mengembalikan `error` sebagai hasil terakhirnya, dan isinya `nil` kalau semuanya lancar. `errors.New` membuat error dengan teks yang kamu berikan.\n\nTepat setelah pemanggilan, kamu cek apakah `err` bukan `nil`. Lalu kamu tangani di situ, atau kamu kembalikan ke function yang memanggil function-mu. Barisnya lebih banyak daripada `try` dan `catch`, tapi semua tempat yang bisa gagal jadi kelihatan.\n\nDi kode ini, 80 lebih besar dari saldo 50. Jadi `withdraw` mengembalikan saldo yang tidak berubah, bersama sebuah error. `main` mencetak error itu lalu berhenti.",
      },
      {
        title: "Ubah teks jadi umur",
        prompt:
          "Tulis function `parseAge`. Function ini menerima teks dan mengembalikan umurnya sebagai bilangan bulat, dan sebuah error. Kalau semuanya lancar, error-nya `nil`. Kalau teksnya bukan angka, kembalikan 0 dan error dari `strconv.Atoi`. Kalau angkanya di bawah 0, kembalikan 0 dan error baru dengan teks `below zero`",
        cases: ["bayi berumur 0 tahun", "angkanya terlalu besar untuk int"],
        hints: [
          "Ada dua hal yang bisa salah di sini: teksnya bukan angka, atau angkanya di bawah 0. Cek satu per satu",
          "Untuk yang pertama kamu sudah punya error, jadi kembalikan itu. Untuk yang kedua, buat dengan errors.New. Apa nilai keduanya kalau tidak ada yang salah?",
          'Tulis age, err := strconv.Atoi(text). Kalau err bukan nil, return 0, err. Kalau age < 0, return 0, errors.New("below zero"). Di akhir, return age, nil',
        ],
      },
      {
        title: "Error yang tidak dicek",
        question: "Apa yang dicetak kode ini?",
        options: [
          '"disk is full", lalu programnya berhenti',
          "Tidak ada, karena programnya tidak bisa di-build",
          "Saved",
        ],
        why: "`save` mengembalikan error, tapi `main` tidak melihatnya. Error tidak menghentikan program dengan sendirinya, jadi baris berikutnya jalan dan mencetak Saved, padahal tidak ada yang tersimpan. Go juga tetap mau mem-build kode ini. Alat seperti errcheck menemukan pemanggilan yang error-nya diabaikan",
      },
      {
        title: "Jumlahkan harga sampai ada yang salah",
        prompt:
          "Tulis function `sum`. Function ini menerima daftar harga berupa teks, lalu mengembalikan totalnya sebagai bilangan bulat, dan sebuah error. Kalau semua harganya angka, error-nya `nil`. Di harga pertama yang bukan angka, function-nya berhenti dan mengembalikan 0 dan error dari `strconv.Atoi`",
        cases: ["daftarnya kosong", "harga pertamanya terlalu besar untuk int"],
        hints: [
          "Telusuri harganya seperti menjumlahkan biasa, tapi ubah dulu tiap teks jadi angka. Itu bisa gagal, jadi cek di setiap putaran",
          "return di dalam loop mengakhiri seluruh function, jadi harga setelahnya diabaikan. Apa yang kamu kembalikan di situ?",
          "Di dalam loop, tulis price, err := strconv.Atoi(text). Kalau err bukan nil, return 0, err. Kalau tidak, tambahkan price ke total. Setelah loop, return total, nil",
        ],
      },
      {
        title: "Error atau panic",
        question:
          "Selain error, Go punya `panic`. Panic menghentikan program kecuali ada yang menangkapnya, dan dipakai untuk kesalahan di kodenya sendiri. Mana dari keduanya yang pas di sini?",
        groups: ["Kembalikan error", "Pakai panic"],
        items: [
          {
            text: "Wifi putus saat menunya sedang dimuat",
            why: "Wifi selalu bisa putus, walaupun kodenya benar. Pemanggilnya bisa mencoba lagi",
          },
          {
            text: "Kodenya meminta posisi 5 dari daftar yang isinya 3",
            why: "Yang menulis kodenya salah hitung. Kalau programnya jalan terus, tidak ada yang sadar",
          },
          {
            text: "Pelanggan mengetik tanggal lahir di tempat harga",
            why: "Orang bisa salah ketik. Programnya harus memberi tahu mereka, lalu mereka bisa mencoba lagi",
          },
          {
            text: "Bank menolak sebuah kartu",
            why: "Tidak ada yang rusak di kodenya. Kartu yang ditolak itu salah satu jawaban biasa dari bank",
          },
          {
            text: "Kodenya menulis ke map yang tidak pernah dibuat",
            why: "Tidak ada pelanggan yang bisa menyebabkan atau memperbaiki ini. Yang menulis kodenya lupa membuat map itu",
          },
        ],
        hint: "Apa ini juga bisa terjadi kalau di kodenya tidak ada satu kesalahan pun?",
      },
      {
        title: "Jalankan sesuatu di akhir dengan defer",
        body: 'Ada hal yang harus ditutup lagi, misalnya file. `defer` di depan sebuah pemanggilan menundanya sampai function-nya berakhir. Pemanggilan itu jalan di setiap `return`, setelah baris terakhir, bahkan setelah panic. Jadi kamu menulis penutupnya tepat di bawah pembukanya, dan tidak mungkin terlupa.\n\nDi kode ini, `visit("cellar")` mencetak `too dark` lalu return lebih awal. Setelah itu `close cellar` tetap dicetak, karena ada `defer`.\n\nNilai di dalam kurungnya dihitung di baris `defer` itu, bukan di akhir. Kalau sebuah function punya lebih dari satu `defer`, yang terakhir jalan duluan. Jadi urutan menutupnya kebalikan dari urutan membukanya.',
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
        title: "Ruangannya selalu ditutup lagi",
        prompt:
          "Tulis function `visit`. Function ini menerima nama sebuah ruangan dan mengembalikan error. Pertama, ruangannya dibuka dengan `open`. Kalau itu gagal, kembalikan error itu, tanpa mencari atau menutup apa pun. Kalau berhasil, kembalikan apa yang dikembalikan `search`, dan ruangannya selalu ditutup dengan `shut`, bahkan kalau `search` panic",
        cases: [
          "pencariannya mengembalikan error",
          "pencariannya panic, dan main menangkapnya",
        ],
        hints: [
          "Ada tiga pemanggilan: open, search, dan shut. Yang pertama menentukan apakah dua yang lain terjadi",
          "Yang kamu kembalikan hasil dari search, dan setelah return tidak ada baris yang jalan lagi. Jadi bagaimana menyimpan pemanggilan shut untuk akhir, dan di mana kamu menulisnya?",
          "Tulis if err := open(room); err != nil, dan return err di dalamnya. Lalu tulis defer shut(room), dan di bawahnya return search(room)",
        ],
      },
    ],
  },
  wrap: {
    title: "Menambah keterangan ke error",
    summary:
      "Sebutkan apa yang salah dan di mana, dan simpan error pertamanya di dalam",
    blocks: [
      {
        title: "Bungkus error supaya jelas terjadi di mana",
        body: 'Error `parsing "": invalid syntax` tidak memberi tahu ini soal harga yang mana atau file yang mana. Jadi sebelum mengembalikan error, kamu bisa menambahkan apa yang sedang kamu kerjakan: `fmt.Errorf("open menu: %w", err)`. Ini disebut membungkus error (wrapping). Hasilnya error baru dengan teks itu di depannya, dan `%w` menyimpan error lama di dalamnya.\n\nKarena error lama masih ada di dalam, `errors.Is(err, ErrSoldOut)` bisa menemukannya, berapa kali pun dibungkus. Dengan `==` tidak bisa, karena error yang sudah dibungkus itu nilai baru.\n\nDi kode ini, `order` membungkus `ErrSoldOut`, jadi pesannya `order tea: sold out`. Cetak error cuma di tempat yang akhirnya menanganinya. Kalau tidak, masalah yang sama muncul berkali-kali di log.',
        code: `var ErrSoldOut = errors.New("sold out")

func order(item string) error {
	return fmt.Errorf("order %s: %w", item, ErrSoldOut)
}

func main() {
	err := order("tea")
	fmt.Println(err)                        // order tea: sold out
	fmt.Println(err == ErrSoldOut)          // false, sudah dibungkus
	fmt.Println(errors.Is(err, ErrSoldOut)) // true
}`,
      },
      {
        title: "Sebutkan harga mana yang salah",
        prompt:
          "Tulis function `price`. Function ini menerima nama barang dan harganya sebagai teks, lalu mengembalikan harganya sebagai bilangan bulat, dan sebuah error. Kalau teksnya bukan angka, kembalikan 0 dan sebuah error. Di depan error itu harus tertulis barangnya, seperti `price of tea:`, lalu diikuti error dari `strconv.Atoi`. `errors.Is` harus tetap bisa menemukan error pertama itu",
        cases: [
          "harga cocoa berupa teks kosong",
          "angkanya terlalu besar untuk int",
        ],
        hints: [
          "Ini hampir sama dengan parseAge. Yang beda cuma error yang kamu kembalikan kalau teksnya bukan angka",
          "Teks error barunya punya dua placeholder: satu untuk barangnya, dan satu untuk error lama. Mana yang menyimpan error lama di dalam?",
          'Kalau err bukan nil, return 0 dan fmt.Errorf("price of %s: %w", item, err)',
        ],
      },
      {
        title: "Pilih pesan untuk tiap error",
        prompt:
          "`err` adalah yang dikembalikan sebuah pesanan. Cetak `Coming up` kalau tidak ada error. Cetak `Try again tomorrow` kalau itu `ErrSoldOut`, juga kalau sudah dibungkus. Untuk semua error lain, cetak `Call us`",
        cases: [
          "tidak ada error",
          "error-nya beda sekali",
          "error lain yang kebetulan berisi kata-kata yang sama",
        ],
        hints: [
          "Ada tiga pesan, dan cuma satu yang boleh dicetak. Kamu bisa memakai if dan else if, atau switch",
          "Error-nya bisa saja sudah dibungkus, jadi == tidak menemukan yang ada di dalam. Function mana yang bisa?",
          'Cek err == nil dulu, lalu errors.Is(err, ErrSoldOut). Selain itu, cetak "Call us"',
        ],
      },
      {
        title: "Membuat type error sendiri",
        body: "`error` adalah interface dengan satu method: `Error() string`. Jadi semua type yang punya method itu bisa jadi error, termasuk struct buatanmu. Itu berguna kalau pemanggilnya butuh lebih dari sekadar teks. Di kode ini, `TooLongError` punya field `Most`, yaitu jumlah huruf yang dibolehkan.\n\nUntuk mengambil error buatanmu lagi, pakai `errors.AsType`. Di dalam `[ ]` kamu tulis type yang dicari. Semua error yang dibungkus ditelusuri, dan hasilnya dua: error-nya, dan apakah ketemu.\n\nDi sini error-nya dibungkus dengan `save title:`, dan `AsType` tetap menemukan `*TooLongError` di dalamnya. Setelah itu, `long.Most` memberimu angka 80.",
        code: `type TooLongError struct {
	Most int
}

func (e *TooLongError) Error() string {
	return fmt.Sprintf("more than %d letters", e.Most)
}

func main() {
	err := fmt.Errorf("save title: %w", &TooLongError{Most: 80})
	// Sejak Go 1.26. Di kode lama kamu akan melihat errors.As
	if long, ok := errors.AsType[*TooLongError](err); ok {
		fmt.Println("At most", long.Most) // At most 80
	}
}`,
      },
      {
        title: "Error yang tahu jumlahnya",
        prompt:
          "Tulis type `ShortByError`, error dengan satu field: `Amount`, yaitu kekurangan uangnya, bilangan bulat. Pesannya jumlah itu dan kata short, seperti `13 short`. `pay` mengembalikan pointer ke error ini",
        cases: ["jumlahnya 1, dan tidak ada yang dibungkus"],
        hints: [
          "Kamu butuh dua hal: struct dengan field itu, dan method yang dimiliki semua error",
          "pay mengembalikan &ShortByError, yaitu pointer, jadi receiver-nya *ShortByError. Apa nama method-nya, dan apa yang dikembalikannya?",
          'Tulis type ShortByError struct dengan Amount int. Lalu tulis func (e *ShortByError) Error() string, yang mengembalikan fmt.Sprintf("%d short", e.Amount)',
        ],
      },
      {
        title: "Log yang kurang jelas",
        question:
          'Suatu malam, log programmu berisi baris yang sama seratus kali: `strconv.Atoi: parsing "": invalid syntax`. Tidak ada yang tahu ini soal harga yang mana. Seorang rekan setim mau mencetak error-nya di setiap function sebelum dikembalikan. Apa yang akan kamu lakukan sebagai gantinya, dan kenapa itu lebih baik?',
        sample:
          'Aku akan membungkus error-nya di setiap function yang mengembalikannya, seperti fmt.Errorf("price of %s: %w", item, err). Jadi satu baris di log sudah menjelaskan semuanya: "load menu: price of tea: strconv.Atoi: parsing "": invalid syntax". Yang mencetaknya cuma tempat yang akhirnya menangani error itu, misalnya main. Kalau setiap function mencetaknya, satu masalah muncul lima kali di log. Dan karena %w, error pertamanya tetap ada di dalam, jadi kodenya masih bisa mengecek dengan errors.Is itu error apa.',
      },
    ],
  },
  packages: {
    title: "Membagi kode jadi package",
    summary:
      "Tentukan apa yang bisa dipakai kode lain, dan apa yang tetap di dalam",
    blocks: [
      {
        title: "Huruf besar membuat nama bisa dipakai dari luar",
        body: "Program Go yang lebih besar dibagi jadi beberapa package, dan tiap folder adalah satu package. Nama yang diawali huruf besar itu diekspor, jadi package lain bisa memakainya. Nama yang diawali huruf kecil cuma bisa dipakai di package itu sendiri. Itu sebabnya ditulis `fmt.Println`, dengan P besar. Di JavaScript kamu menulis `export` untuk ini.\n\nDi kode ini, `Total` diekspor dan `discount` tidak. Kode lain bisa memanggil `cart.Total`, tapi dengan `cart.discount` programnya tidak bisa di-build. Jadi `discount` bisa kamu ubah nanti tanpa merusak kode orang lain.\n\nUntuk memakai package-mu sendiri, import dengan nama proyekmu, yang ada di file `go.mod`, lalu foldernya: `example.com/cart`.",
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
        title: "Pakai function dari package lain",
        prompt:
          "Package `cart` bisa menjumlahkan harga dan memotong diskonnya. Cetak total dari `prices` dengan package itu. Import-nya sudah ada",
        cases: ["harganya cuma satu"],
        hints: [
          "Lihat kedua function di cart.go. Mana yang bisa kamu pakai dari package lain?",
          "Di kodemu, tulis nama package-nya, titik, lalu nama function-nya, seperti dengan fmt",
          "Panggil cart.Total(prices), lalu cetak hasilnya dengan fmt.Println",
        ],
      },
      {
        title: "Kunci yang merahasiakan kodenya",
        prompt:
          "Tulis package `lock`, sesuai cara `main.go` memakainya. Isinya type `Lock`, yang menyimpan kode rahasia berupa bilangan bulat. Function `New` menerima sebuah kode dan mengembalikan pointer ke kunci dengan kode itu. Method `Open` menerima sebuah kode dan mengembalikan `true` kalau kodenya benar. Package lain tidak boleh bisa membaca kode rahasianya",
        cases: ["kuncinya ada dua"],
        needs:
          "Sudah jalan, tapi main juga bisa membaca kode rahasianya. Nama yang diawali huruf besar bisa dipakai dari luar. Jadi awali field-nya dengan huruf kecil, dan jangan buat method yang mengembalikan kodenya",
        hints: [
          "main memakai tiga nama, jadi ketiganya diekspor. Kode rahasianya harus tetap di dalam package",
          "Lock adalah struct dengan satu field, dan field itu diawali huruf kecil. Jadi main tidak bisa mengisinya. Function mana yang mengisinya?",
          "Tulis type Lock struct dengan code int. New(code int) *Lock mengembalikan &Lock{code: code}. Method Open(code int) bool, dengan receiver (l *Lock), mengembalikan code == l.code",
        ],
      },
      {
        title: "Yang bisa dilakukan main dengan Cart",
        question:
          "Package `cart` berisi kode ini. Di `main`, variabel `c` adalah pointer ke sebuah `Cart`. Apa yang bisa dilakukan `main` dengannya?",
        options: [
          "Semuanya, karena Cart diawali huruf besar",
          "Memakai c.Owner dan memanggil c.Add, tapi tidak memakai c.items",
          "Cuma memanggil c.Add",
        ],
        why: "Go melihat tiap nama secara terpisah, termasuk field dan method. `Owner` dan `Add` diawali huruf besar, jadi `main` bisa memakainya. `items` diawali huruf kecil, jadi `main` cuma bisa mengisinya dengan memanggil `Add`",
      },
      {
        title: "Semua nama diawali huruf besar",
        question:
          "Seorang rekan setim mengawali semua nama di sebuah package dengan huruf besar, biar aman. Jadi kode lain selalu bisa memakai apa pun yang dibutuhkan. Masalah apa yang muncul, dan apa yang akan kamu bilang kepada rekanmu?",
        sample:
          "Kalau sebuah nama diawali huruf besar, kode lain bisa memakainya, dan pasti ada yang memakainya. Setelah itu aku tidak bisa mengganti atau mengubahnya tanpa merusak kode mereka. Kalau yang diekspor cuma sedikit, cara memakai package-nya juga jelas, dan aku bebas mengubah semua yang lain di dalamnya. Jadi aku akan mulai dengan huruf kecil. Mengekspor sebuah nama nanti itu gampang, tapi menariknya kembali tidak.",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Bank desa",
    summary: "Tulis program yang memindahkan uang untuk sebuah bank kecil",
    blocks: [
      {
        title: "Bank yang masih memakai kertas",
        body: "Sebuah bank desa kecil mencatat semuanya di kertas. Itu makan waktu, dan kadang uang satu orang sudah dikurangi tapi belum ditambahkan ke penerimanya. Jadi bank itu mau punya program.\n\nKamu menulis bagian yang mengurus rekeningnya. Orang bisa menyetor uang dan mengirimkannya ke orang lain. Kalau ada yang tidak beres, misalnya rekeningnya tidak ada, tidak boleh ada uang yang berpindah, dan petugasnya harus tahu apa yang salah. Setiap malam, bank itu juga butuh daftar semua rekening. Lalu untuk pesta desa, programnya mengumpulkan 10 dari setiap orang yang datang.",
      },
      {
        title: "Setor uang ke sebuah rekening",
        prompt:
          "Tulis type `Bank`. Isinya field `balances`, sebuah map dengan nama orang sebagai key dan uangnya sebagai bilangan bulat. Lalu tulis method `Deposit`, yang menerima nama dan jumlah uang, dan menambahkannya ke uang orang itu. Method ini juga harus jalan untuk `Bank` baru yang belum diisi apa-apa",
        cases: ["banknya dibuat dengan var, dan bukan pointer"],
        hints: [
          "Di Bank yang baru, map-nya nil, karena belum ada yang membuatnya. Apa yang terjadi kalau kamu menulis ke map nil?",
          "Method ini mengubah banknya, jadi receiver-nya pointer. Kalau map-nya masih nil, method ini bisa membuatnya dulu",
          "Tulis type Bank struct dengan balances map[string]int. Di Deposit, kalau b.balances masih nil, isi dengan make(map[string]int). Setelah itu, tambahkan amount ke b.balances[name]",
        ],
      },
      {
        title: "Kirim uang ke orang lain",
        prompt:
          "Tulis method `Transfer`. Method ini menerima nama pengirim, nama penerima, dan jumlah uang di atas 0, lalu mengembalikan error, atau `nil` kalau uangnya sudah dipindahkan. Kalau salah satunya tidak punya rekening, error-nya `ErrNoAccount`. Kalau uang pengirimnya kurang, error-nya `ErrNoMoney`. Taruh nama orang itu di depannya, seperti `zoe: no such account`, dan `errors.Is` harus tetap bisa menemukan error-nya. Kalau ada error, tidak boleh ada uang yang berpindah",
        cases: [
          "pengirimnya tidak punya rekening, atau mengirim semua uangnya",
          "seseorang mengirim uang ke dirinya sendiri",
        ],
        hints: [
          "Lakukan semua pengecekan dulu. Ubah saldonya cuma kalau sudah tidak ada yang bisa salah",
          "Orang yang saldonya 0 tetap punya rekening. Jadi ambil dua hasil dari map untuk mengeceknya. Lalu placeholder mana di fmt.Errorf yang menyimpan error-nya di dalam?",
          'Untuk kedua nama, tulis _, ok := b.balances[name]. Kalau ok berisi false, return fmt.Errorf("%s: %w", name, ErrNoAccount). Kalau uang pengirimnya kurang dari amount, lakukan hal yang sama dengan ErrNoMoney. Lalu ubah kedua saldonya dan return nil',
        ],
      },
      {
        title: "Daftar semua rekening menurut nama",
        prompt:
          "Tulis method `Report`. Method ini mengembalikan daftar teks, satu untuk tiap rekening, terurut menurut nama. Tiap teks berisi nama dan saldonya, seperti `ana: 20`. Untuk bank tanpa rekening, daftarnya kosong",
        cases: [
          "belum ada rekening, lalu ada enam",
          "satu nama adalah awal dari nama lain",
        ],
        hints: [
          "Kalau map-nya langsung ditelusuri, urutan namanya beda-beda setiap kali",
          "Ambil dulu nama-namanya dari map sebagai daftar yang terurut. Lalu telusuri daftar itu, dan buat satu teks untuk tiap nama",
          'Loop dengan for _, name := range slices.Sorted(maps.Keys(b.balances)). Di dalamnya, append fmt.Sprintf("%s: %d", name, b.balances[name]) ke sebuah daftar, dan return daftar itu di akhir',
        ],
      },
      {
        title: "Kumpulkan uang untuk pesta",
        prompt:
          "Setiap orang yang datang ke pesta membayar 10 ke rekening `pot`. Tulis function `collect`. Function ini menerima sebuah `Mover` dan daftar nama, lalu memindahkan 10 dari tiap orang ke `pot`, sesuai urutan daftarnya. Di error pertama, function-nya berhenti dan mengembalikan error itu. Yang sudah membayar sebelumnya tidak dapat uangnya kembali. Kalau semuanya lancar, yang dikembalikan `nil`.\n\nTulis juga interface `Mover`, supaya `*Bank` dan `Practice` sama-sama cocok",
        cases: ["daftar namanya kosong"],
        hints: [
          "Cari method yang dimiliki Bank dan Practice. Cuma itu yang dibutuhkan collect, jadi cuma itu juga isi interface-nya",
          "Di dalam interface, tulis baris pertama method itu, tanpa func, receiver, dan kodenya. Di dalam loop, cek error dari tiap pemanggilan sebelum lanjut",
          'Mover berisi satu baris: Transfer(from, to string, amount int) error. Di dalam loop, tulis if err := m.Transfer(name, "pot", 10); err != nil, dan return err di dalamnya. Setelah loop, return nil',
        ],
      },
    ],
  },
}
