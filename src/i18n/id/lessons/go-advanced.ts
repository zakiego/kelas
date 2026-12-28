import type { LessonTexts } from "@/lessons/all"

type Lessons = LessonTexts["paths"]["go"]["lessons"]

export const goAdvanced: Pick<
  Lessons,
  | "generics"
  | "nil"
  | "goroutines"
  | "races"
  | "channels"
  | "close"
  | "select"
  | "context"
  | "tests"
  | "handlers"
  | "json"
  | "checkpoint-advanced"
> = {
  generics: {
    title: "Function untuk semua type",
    summary:
      "Berikan function ke function lain, dan tulis satu yang bisa dipakai semua type",
    blocks: [
      {
        title: "Function juga sebuah nilai",
        body: "Di Go, function adalah nilai, seperti di JavaScript. Kamu bisa menyimpannya di variabel, memberikannya ke function lain, atau mengembalikannya. Type-nya menyebut apa yang masuk dan apa yang keluar. Jadi `func(int) bool` menerima bilangan bulat dan mengembalikan true atau false.\n\nDi kode ini, `count` memanggil `ok` untuk tiap angka di daftar, dan menghitung berapa kali jawabannya true. Yang menentukan apa yang dicek `ok` adalah pemanggilnya. Di sini itu `big`, yang jawabannya true untuk angka di atas `limit`.\n\n`big` ditulis di dalam `main`, jadi bisa memakai variabel di sana. Ini disebut closure. Yang dipakai `limit` itu sendiri, bukan salinannya. Waktu `limit` jadi 15, `big` ikut memakai 15, dan cuma 20 yang di atas itu.",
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

	limit = 15                                // big memakai limit yang baru
	fmt.Println(count([]int{5, 20, 13}, big)) // 1
}`,
      },
      {
        title: "Urutkan lagu menurut panjangnya",
        prompt:
          "Urutkan `songs` menurut `Seconds`, mulai dari lagu terpendek. `slices.SortFunc(list, compare)` mengurutkan daftar dengan function yang kamu tulis. Function itu menerima dua lagu dan mengembalikan bilangan bulat: di bawah 0 kalau lagu pertama harus duluan, di atas 0 kalau lagu kedua yang duluan, dan 0 kalau sama panjang",
        cases: ["lagu-lagunya beda"],
        hints: [
          "Yang mengurutkan adalah SortFunc. Kamu cuma menulis function yang menentukan mana dari dua lagu yang duluan",
          "Function-nya bisa langsung ditulis di situ, tanpa nama: func(a, b Song) int. Pengurangan mana yang hasilnya di bawah 0 kalau a lebih pendek dari b?",
          "Panggil slices.SortFunc dengan songs dan func(a, b Song) int. Di dalam function itu, return a.Seconds - b.Seconds",
        ],
      },
      {
        title: "Function generic belum menentukan type-nya",
        body: "Function yang menerima `[]int` tidak bisa menerima `[]string`, walaupun kode di dalamnya sama. Dengan type parameter, kamu cukup menulisnya sekali. Di `func first[T any](list []T)`, `T` mewakili type yang belum ditentukan. Kalau `first` dipanggil dengan `[]string`, Go tahu bahwa kali ini `T` adalah `string`. Function seperti ini disebut generic.\n\nSetelah `T` kamu tulis apa yang harus bisa dilakukan type itu. `any` membolehkan semua type. `cmp.Ordered` cuma membolehkan type yang bisa dipakai dengan `<`, misalnya angka dan teks.\n\nDi kode ini, `var zero T` adalah zero value dari type itu. Untuk daftar teks isinya teks kosong, dan `%q` mencetaknya dengan tanda kutip.",
        code: `func first[T any](list []T) (T, bool) {
	if len(list) == 0 {
		var zero T // zero value dari T
		return zero, false
	}
	return list[0], true
}

func main() {
	fmt.Println(first([]int{4, 8}))     // 4 true
	fmt.Println(first([]string{"Ana"})) // Ana true
	name, ok := first([]string{})
	fmt.Printf("%q %v\\n", name, ok) // "" false
}`,
      },
      {
        title: "Saring daftar dengan type apa pun",
        prompt:
          "Tulis function `keep`. Function ini menerima daftar dengan type apa pun, dan sebuah function yang mengembalikan true atau false untuk satu nilai dari type itu. Yang dikembalikan daftar baru, isinya cuma nilai yang jawabannya true, dengan urutan yang sama. Daftar yang pertama harus tetap seperti semula",
        cases: ["isi daftarnya struct, atau tidak ada yang disimpan"],
        hints: [
          "Loop ini pernah kamu tulis di adults, untuk umur. Sekarang type dan pengecekannya datang dari pemanggil",
          "Type parameter ditulis di antara nama dan tanda kurung. Parameter keduanya adalah function yang menerima T dan mengembalikan bool. Bagaimana menulis type-nya?",
          "Baris pertamanya func keep[T any](list []T, fits func(T) bool) []T. Di dalam loop, kalau fits(v) hasilnya true, append v ke daftar baru",
        ],
      },
      {
        title: "Membandingkan dua nilai dengan type apa pun",
        question: "Function ini tidak bisa di-build. Kenapa?",
        options: [
          "a dan b bisa saja dua type yang berbeda",
          "Harus ada int di suatu tempat, karena > cuma untuk angka",
          "any membolehkan semua type, dan tidak semua type bisa dipakai dengan >",
        ],
        why: "Dengan `any`, `T` bisa juga sebuah struct, dan Go tidak tahu kapan satu struct lebih besar dari yang lain. Dengan `[T cmp.Ordered]`, yang dibolehkan cuma type yang bisa dipakai dengan `<` dan `>`, dan function-nya bisa di-build. Teks juga termasuk, jadi `>` bukan cuma untuk angka. Lalu `a` dan `b` selalu punya type yang sama, karena dua-duanya `T`",
      },
      {
        title: "Generic, interface, atau bukan keduanya",
        question:
          "Kamu bisa membuat sesuatu jadi generic, memakai interface, atau tidak memakai keduanya. Mana yang paling pas untuk masing-masing ini?",
        groups: ["Generic", "Interface", "Bukan keduanya"],
        items: [
          {
            text: "Membalik urutan sebuah daftar, dengan isi jenis apa pun",
            why: "Kodenya sama untuk semua type, dan daftar yang keluar punya type yang sama dengan yang masuk",
          },
          {
            text: "Mengirim pesan lewat email, SMS, atau surat, dan cara kerja masing-masing beda",
            why: "Tiap cara mengirim punya kodenya sendiri. Pemanggilnya cuma perlu tahu ada method untuk mengirim",
          },
          {
            text: "Menghitung pajak di sebuah faktur",
            why: "Type-nya di sini cuma satu, yaitu faktur. Function biasa sudah cukup",
          },
          {
            text: "Tumpukan yang berisi angka di satu program, dan berisi perahu di program lain",
            why: "Kodenya sama untuk angka dan perahu, dan yang kamu ambil punya type yang sama dengan yang kamu taruh",
          },
          {
            text: "Menyimpan pesanan ke file hari ini, dan ke database nanti",
            why: "Dua-duanya bisa menyimpan, tapi kode untuk file dan untuk database beda sama sekali",
          },
        ],
        hint: "Apa kodenya sama untuk semua type, apa tiap type butuh kodenya sendiri, atau type-nya memang cuma satu?",
      },
    ],
  },
  nil: {
    title: "Macam-macam nil",
    summary:
      "Pahami apa yang bisa dilakukan dengan nil, dan kenapa error yang kosong bisa bukan nil",
    blocks: [
      {
        title: "Interface berisi pointer nil itu bukan nil",
        body: "`nil` artinya kosong, tapi apa yang bisa kamu lakukan dengannya bergantung pada type-nya. Slice nil bisa ditambah dengan `append`. Map nil bisa dibaca, tapi menulis ke dalamnya menghasilkan panic. Pointer nil tidak menunjuk ke apa-apa, jadi tidak ada field yang bisa dibaca.\n\nPada interface, ini lebih susah kelihatan. Nilai interface punya dua bagian: type dari isinya, dan nilainya. Interface baru sama dengan `nil` kalau dua-duanya kosong.\n\nDi kode ini, `p` adalah pointer nil dengan type `*TooLongError`. Setelah `var err error = p`, nilai di dalam `err` itu nil, tapi type-nya sudah terisi. Jadi `err == nil` hasilnya false, padahal tidak ada error sungguhan di dalamnya.",
        code: `type TooLongError struct{ Most int }

func (e *TooLongError) Error() string { return "too long" }

func main() {
	var p *TooLongError   // tidak menunjuk ke apa-apa
	fmt.Println(p == nil) // true

	var err error = p       // sekarang err berisi sebuah type
	fmt.Println(err == nil) // false
}`,
      },
      {
        title: "Mengecek judul yang tidak bermasalah",
        question: "Apa yang dicetak kode ini?",
        options: ["refused", "fine", "Programnya berhenti karena panic"],
        why: "`check` mengembalikan `problem`, yang di sini berisi pointer nil. Waktu dikembalikan, type-nya jadi `error`, yaitu interface. Jadi nilai di dalamnya nil, tapi type `*TooLongError` sudah terisi, dan `err != nil` hasilnya true. Ini terjadi untuk semua judul, juga yang pendek",
      },
      {
        title: "Kembalikan nil yang sebenarnya",
        prompt:
          "Tulis function `check`. Function ini menerima judul dan mengembalikan `error`. Kalau judulnya lebih dari 10 huruf, kembalikan `*TooLongError` dengan field `Most` berisi 10. Kalau tidak, kembalikan error yang benar-benar sama dengan `nil`. Huruf seperti é dihitung satu",
        cases: ["judulnya tepat 10 huruf, dan salah satunya é"],
        hints: [
          "Kesalahan di soal sebelumnya adalah variabel pointer yang dikembalikan sebagai error, juga waktu isinya kosong",
          "Jadi jangan buat variabel untuk masalahnya. Kembalikan error-nya tepat di tempat kamu menemukannya. Apa yang dikembalikan kalau judulnya tidak bermasalah?",
          "Kalau len([]rune(title)) lebih dari 10, return &TooLongError{Most: 10}. Di bawah if itu, return nil",
        ],
      },
      {
        title: "Yang bisa dilakukan dengan nil",
        question:
          "Semua ini melakukan sesuatu dengan nilai yang nil. Apa yang terjadi?",
        groups: ["Aman", "Panic"],
        items: [
          {
            text: "Mengambil `len` dari slice nil",
            why: "Slice nil tidak menunjukkan nilai apa pun, jadi panjangnya 0",
          },
          {
            text: "Menyimpan sebuah nama di map nil",
            why: "Belum ada yang membuat map itu dengan `make`, jadi tidak ada tempat untuk menyimpannya",
          },
          {
            text: "Mencari sebuah nama di map nil",
            why: "Tidak ada key di dalamnya, jadi kamu dapat zero value, seperti untuk key lain yang tidak ada",
          },
          {
            text: "Membaca field `Name` dari `*Boat` yang nil",
            why: "Pointer-nya tidak menunjuk ke apa-apa, jadi tidak ada perahu yang field-nya bisa dibaca",
          },
          {
            text: "Menelusuri slice nil dengan `range`",
            why: "Tidak ada nilai di dalamnya, jadi loop-nya berputar nol kali",
          },
          {
            text: "Append ke slice nil",
            why: "`append` membuat array baru kalau tidak ada tempat, dan slice nil memang tidak pernah punya tempat",
          },
        ],
        hint: "Apa ini butuh tempat di memori yang harus sudah ada, atau kosong pun tidak masalah?",
      },
    ],
  },
  goroutines: {
    title: "Goroutine",
    summary:
      "Jalankan beberapa function bersamaan, dan tunggu sampai semuanya selesai",
    blocks: [
      {
        title: "go menjalankan pemanggilan secara bersamaan",
        body: 'Biasanya sebuah pemanggilan harus selesai dulu sebelum baris berikutnya jalan. Dengan `go` di depannya, misalnya `go pack("tea")`, pemanggilan itu jalan bersamaan dengan sisa kodemu. Ini disebut goroutine. Goroutine jauh lebih ringan daripada thread di komputer: Go menjalankan ribuan goroutine di beberapa thread saja.\n\nBegitu `main` selesai, seluruh program berhenti, termasuk goroutine yang belum selesai. Jadi kamu harus menunggunya. Untuk itu ada `sync.WaitGroup`. `wg.Go` memulai sebuah function sebagai goroutine, dan `wg.Wait()` menunggu sampai semuanya selesai.\n\nDi kode ini, tiap kotak butuh satu detik. Ketiganya dikemas bersamaan, jadi totalnya 1 detik, bukan 3.',
        code: `func pack(box string) {
	time.Sleep(time.Second) // sedetik bekerja
	fmt.Println("packed", box)
}

func main() {
	start := time.Now()
	var wg sync.WaitGroup
	for _, box := range []string{"tea", "rice", "salt"} {
		wg.Go(func() { pack(box) })
	}
	wg.Wait()
	fmt.Println(time.Since(start).Round(time.Second)) // 1s, bukan 3s
}`,
      },
      {
        title: "Goroutine yang tidak ditunggu",
        question:
          "Kamu menjalankan program ini berkali-kali. Apa yang paling sering kamu lihat?",
        options: ["packed, lalu closing", "closing", "closing, lalu packed"],
        why: "`main` tidak menunggu goroutine-nya. `main` mencetak closing lalu selesai, dan programnya berhenti, biasanya sebelum goroutine itu sempat mencetak apa-apa. Sesekali goroutine-nya cukup cepat. Itu membuat kesalahan ini susah ditemukan, karena programnya kelihatan benar",
      },
      {
        title: "Kecilkan semua foto secara bersamaan",
        prompt:
          "`shrink` mengecilkan satu foto, dan itu butuh satu detik. Panggil untuk setiap foto di `photos`, semuanya bersamaan, jadi totalnya cukup satu detik. Taruh tiap hasilnya di `small`, di posisi yang sama dengan fotonya",
        cases: ["ada sepuluh foto"],
        needs:
          "Fotonya benar, tapi cuma karena goroutine di browser ini bergantian. Biarkan tiap goroutine menulis di posisinya sendiri di small, dan tunggu semuanya dengan wg.Wait()",
        hints: [
          "Mulai satu goroutine untuk tiap foto, lalu tunggu sampai semuanya selesai",
          "wg.Go menerima sebuah function. Di dalamnya, kecilkan satu foto dan tulis hasilnya di posisi foto itu. wg.Wait() ditaruh di dalam loop, atau setelahnya?",
          "Tulis var wg sync.WaitGroup. Loop dengan for i, p := range photos, dan panggil wg.Go dengan func() { small[i] = shrink(p) }. Setelah loop, panggil wg.Wait()",
        ],
      },
      {
        title: "Urutan tiga goroutine",
        question:
          "Kamu memulai tiga goroutine satu per satu. Masing-masing mencetak namanya sendiri, dan `main` menunggu semuanya. Dengan urutan apa namanya dicetak?",
        options: [
          "Sesuai urutan kamu memulainya",
          "Yang terakhir dimulai keluar duluan",
          "Go tidak menjanjikan urutan apa pun",
        ],
        why: "Go dan komputernya yang menentukan goroutine mana yang jalan kapan, dan itu bisa berbeda setiap kali. Kalau kamu butuh urutan tertentu, biarkan tiap goroutine menulis hasilnya di posisinya sendiri di sebuah slice. Setelah `wg.Wait()`, cetak slice-nya dengan loop biasa",
      },
    ],
  },
  races: {
    title: "Data race",
    summary:
      "Lihat bagaimana dua goroutine bisa kehilangan hitungan, dan cegah dengan lock",
    blocks: [
      {
        title: "Dua goroutine, satu variabel",
        body: "`visitors++` kelihatan seperti satu langkah, padahal ada tiga: baca angkanya, tambah 1, lalu tulis lagi. Kalau dua goroutine melakukannya di saat yang sama, keduanya bisa membaca 7, dan keduanya menulis 8. Jadi ada satu pengunjung yang tidak terhitung. Ini disebut data race: beberapa goroutine memakai variabel yang sama di saat yang sama, minimal satu mengubahnya, dan tidak ada yang membuat mereka saling menunggu.\n\nDi gambar ini, pelikannya adalah goroutine dan angka di papan tulis adalah variabelnya.\n\nKode ini menghitung 1.000 pengunjung. Komputer biasa mencetak 1000 dua kali, lalu 963. Di browser ini goroutine bergantian, jadi race sering tidak kelihatan di sini, walaupun ada.",
        code: `visitors := 0
var wg sync.WaitGroup
for range 1000 { // 1.000 kali
	wg.Go(func() { visitors++ }) // baca, tambah, tulis
}
wg.Wait()
fmt.Println(visitors)
// pertama: 1000
// kedua:   1000
// ketiga:  963`,
      },
      {
        title: "Mutex cuma membolehkan satu goroutine sekaligus",
        body: "Lock memastikan cuma satu goroutine yang memakai sebuah variabel di satu saat. Di Go itu `sync.Mutex`. `Lock` mengambil lock-nya, dan kalau sedang dipegang goroutine lain, `Lock` menunggu sampai bebas. `Unlock` mengembalikannya. Dengan `defer`, itu terjadi bagaimanapun function-nya berakhir. Di gambar yang tadi, lock-nya adalah kapur tulis.\n\nDi kode ini, `Add` mengambil lock sebelum mengubah `n`. Goroutine lain tidak bisa membaca atau menulis `n` lewat `Add` sampai itu selesai, jadi tidak ada hitungan yang hilang.\n\nGo juga bisa mencari race untukmu, dengan `go run -race` atau `go test -race`. Yang disebutkan baris-baris yang saling bertabrakan, tapi cuma untuk kode yang benar-benar jalan.",
        code: `type Counter struct {
	mu sync.Mutex // menjaga n
	n  int
}

func (c *Counter) Add() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.n++
}

// Tanpa lock itu, go run -race mencetak, singkatnya:
// WARNING: DATA RACE
//   goroutine 10, main.go:13
//   goroutine 7, main.go:13`,
      },
      {
        title: "Mesin kasir yang tidak kehilangan uang",
        prompt:
          "Banyak pelanggan membayar di saat yang sama. Tulis method `Pay` untuk `Till`. Method ini menerima jumlah uang dan menambahkannya ke `sum`. Mesin kasir ini berbunyi di setiap pembayaran, jadi panggil `beep()` setelah membaca `sum` dan sebelum menulis nilai barunya. Tidak boleh ada pembayaran yang hilang, jadi pakai lock `mu`",
        cases: [
          "semua orang membayar dua kali",
          "beep mengecek apakah ada yang memegang lock",
        ],
        needs:
          "Di sini tidak ada uang yang hilang, tapi kamu membaca sum sebelum memegang lock. Di server, goroutine lain bisa sedang mengubahnya di saat itu, dan itu juga race. Ambil lock-nya dulu",
        hints: [
          "Selama satu goroutine membaca jumlahnya, berbunyi, dan menulis jumlah baru, goroutine lain tidak boleh melakukan hal yang sama",
          "Ambil lock t.mu sebelum membaca jumlahnya. Kata apa yang memastikan lock itu dikembalikan waktu function-nya berakhir?",
          "Tulis t.mu.Lock() dan defer t.mu.Unlock(). Lalu sum := t.sum, beep(), dan t.sum = sum + amount",
        ],
      },
      {
        title: "Temukan data race",
        question:
          "Banyak goroutine melakukan ini di saat yang sama. Apakah ini data race?",
        groups: ["Race", "Aman"],
        items: [
          {
            text: "Semuanya membaca daftar harga yang sama, dan tidak ada yang mengubahnya",
            why: "Tidak ada yang mengubah daftarnya, jadi semua selalu membaca harga yang benar. Harus ada minimal satu goroutine yang menulis",
          },
          {
            text: "Masing-masing menyimpan nama yang berbeda di map yang sama",
            why: "Tiap nama memang beda, tapi semuanya mengubah map yang sama. Menyimpan satu nama bisa memindahkan isi lainnya",
          },
          {
            text: "Masing-masing menulis di posisinya sendiri di sebuah slice",
            why: "Tiap posisi itu variabel sendiri, jadi tidak ada dua goroutine yang memakai variabel yang sama",
          },
          {
            text: "Satu menulis sebuah angka dengan lock, dan yang lain membacanya tanpa lock",
            why: "Lock cuma berguna kalau semuanya mengambilnya, termasuk yang cuma membaca",
          },
          {
            text: "Semuanya append hasilnya ke variabel slice yang sama",
            why: "Setiap `append` membaca dan mengubah panjang slice-nya, dan itu dipakai bersama",
          },
        ],
        hint: "Apa ada dua goroutine yang memakai variabel yang sama, minimal satu mengubahnya, dan tidak ada yang membuat mereka menunggu?",
      },
      {
        title: "Di laptopku hasilnya selalu benar",
        question:
          "Rekan setimmu punya penghitung yang ditambah oleh banyak goroutine, tanpa lock. Katanya: setiap kali kujalankan hasilnya benar, jadi tidak ada race. Apa jawabanmu, dan bagaimana kamu bisa menunjukkannya?",
        sample:
          "Hasil yang benar cuma berarti kali ini tidak ada dua goroutine yang bertabrakan. Di server dengan lebih banyak pengunjung itu akan terjadi, lalu ada hitungan yang hilang tanpa error apa pun. Ayo jalankan dengan go test -race. Alat itu mengamati goroutine mana yang membaca dan menulis variabel mana, dan melaporkan baris-baris yang jadi race, juga kalau angka akhirnya benar. Setelah itu, kita pasang mutex di sekeliling penghitungnya.",
      },
    ],
  },
  channels: {
    title: "Channel",
    summary: "Kirim nilai dari satu goroutine ke goroutine lain",
    blocks: [
      {
        title: "Channel menyerahkan sebuah nilai",
        body: 'Channel mengirim nilai dari satu goroutine ke goroutine lain. `make(chan string)` membuat channel untuk teks. `ch <- "rice"` mengirim sebuah nilai ke dalamnya, dan `<-ch` menerima satu nilai.\n\nKedua sisinya saling menunggu. Yang mengirim menunggu sampai ada yang menerima, dan yang menerima menunggu sampai ada yang mengirim. Jadi nilainya berpindah waktu dua-duanya sudah ada. Karena itu kamu sering tidak butuh lock.\n\nDi gambar ini, petinya adalah nilai, dan celah antara kapal dan dermaga adalah channel. Di kode, `main` menunggu 2 detik di `<-ch`, sampai goroutine-nya mengirim. Setelah `go` harus ada pemanggilan, dan `()` di belakang `}` terakhir itulah yang memanggil function-nya.',
        code: `func main() {
	ch := make(chan string)
	go func() {
		time.Sleep(2 * time.Second)
		ch <- "rice" // menunggu sampai ada yang menerima
	}() // ( ) memanggilnya
	fmt.Println("waiting")
	crate := <-ch             // menunggu di sini selama 2 detik
	fmt.Println("got", crate) // got rice
}`,
      },
      {
        title: "Mengirim dan menerima di goroutine yang sama",
        question: "Apa yang terjadi kalau program ini dijalankan?",
        options: [
          "Mencetak 7",
          "Mencetak 0, karena tidak ada yang menerima angka 7",
          'Go menghentikannya dengan "all goroutines are asleep - deadlock!"',
        ],
        why: "`ch <- 7` menunggu sampai ada yang menerima angka 7. Yang bisa menerimanya cuma `main` sendiri, di baris berikutnya, tapi baris itu tidak pernah tercapai. Ini disebut deadlock: semuanya menunggu, dan tidak ada yang bisa lanjut. Go baru melaporkannya kalau semua goroutine sedang menunggu. Di server yang sibuk, satu goroutine yang menunggu selamanya tidak dilaporkan",
      },
      {
        title: "Bagi penjumlahan ke dua goroutine",
        prompt:
          "Jumlahkan semua `nums`, dengan pekerjaan yang dibagi dua. Sebuah goroutine lain menjumlahkan bagian sebelum posisi `half`, dan di saat yang sama `main` menjumlahkan bagian mulai dari `half`. Function `sum` menjumlahkan sebuah daftar. Cetak gabungan kedua hasilnya",
        cases: [
          "banyaknya angka ganjil",
          "menjumlahkan satu bagian butuh satu detik",
        ],
        needs:
          "Totalnya benar. Sekarang biarkan sebuah goroutine menjumlahkan bagian pertama, dan mengirim hasilnya ke main lewat channel. Jangan menunggu dengan Sleep, atau dengan mengecek variabel berulang-ulang. Di server, dua goroutine yang memakai variabel yang sama itu race",
        hints: [
          "Goroutine-nya menghitung angka yang dibutuhkan main. Bagaimana cara menyampaikan angka itu?",
          "Buat channel untuk bilangan bulat. Goroutine-nya mengirim hasilnya ke sana. main menjumlahkan bagiannya sendiri dulu, lalu menerima hasil yang satunya",
          "Tulis ch := make(chan int), lalu go func() { ch <- sum(nums[:half]) }(). Simpan sum(nums[half:]) di second, lalu cetak <-ch + second",
        ],
      },
      {
        title: "Cari harga terendah dari semua toko",
        prompt:
          "`ask` mengembalikan harga satu toko, dan itu bisa butuh beberapa detik. Tanyakan ke semua `shops` bersamaan, lalu cetak harga terendahnya. Total waktunya tidak boleh lebih lama dari toko yang paling lambat, yaitu 6 detik di sini. Tokonya selalu minimal satu",
        cases: ["tokonya cuma satu"],
        needs:
          "Harganya benar, tapi cuma karena goroutine di browser ini bergantian. Di server, semuanya mengubah satu variabel di saat yang sama, dan itu race. Kirim setiap harga lewat channel, dan jangan menebak berapa lama tokonya butuh waktu",
        hints: [
          "Mulai dulu satu goroutine untuk tiap toko. Baru setelah itu terima jawabannya",
          "Setiap goroutine mengirim satu harga ke channel yang sama. Jadi berapa kali kamu harus menerima? Dari toko mana harganya datang tidak penting",
          "Di satu loop yang menelusuri shops, tulis go func() { ch <- ask(shop) }(). Lalu terima len(shops) harga dari ch, dan simpan yang terendah di sebuah variabel",
        ],
      },
      {
        title: "Mengirim slice lalu mengubahnya",
        question:
          "Sebuah goroutine mengirim slice lewat channel. Tepat setelah itu, nilai pertama di slice itu diubahnya, sementara penerimanya sedang membaca nilai itu. Apakah ini aman?",
        options: [
          "Tidak, karena sekarang keduanya memakai array yang sama",
          "Ya, karena channel melindungi semua yang dikirim lewat channel itu",
          "Ya, karena penerimanya mendapat salinan semua nilainya",
        ],
        why: "Yang disalin waktu dikirim cuma slice-nya, bukan nilai-nilainya. Jadi pengirim dan penerima menunjukkan array yang sama, dan ini data race. Setelah sebuah slice dikirim, jangan diubah lagi, atau kirim salinannya dengan `slices.Clone`",
      },
    ],
  },
  close: {
    title: "Menutup channel",
    summary:
      "Beri tahu bahwa tidak ada lagi yang datang, dan bagi pekerjaan ke beberapa goroutine",
    blocks: [
      {
        title: "close mengakhiri loop pada channel",
        body: "Dengan `range` pada sebuah channel, kamu menerima nilainya satu per satu. Tapi loop-nya tidak bisa tahu nilai mana yang terakhir. Pengirimnya yang memberi tahu, dengan `close(ch)`. Setelah itu loop-nya mengambil nilai yang masih tersisa, lalu selesai. Tanpa `close`, loop-nya menunggu selamanya.\n\nYang menutup channel sebaiknya cuma pengirimnya, karena mengirim ke channel yang sudah ditutup menghasilkan panic. Kalau ada beberapa goroutine yang mengirim, tunggu semuanya dulu. Dan `close` cuma perlu kalau penerimanya harus tahu bahwa sudah selesai.\n\nDi kode ini, `unload` memulai goroutine yang mengirim petinya, dan langsung mengembalikan channel-nya. Type `<-chan string` berarti pemanggilnya cuma bisa menerima dari channel itu.",
        code: `func unload(crates []string) <-chan string { // cuma untuk menerima
	ch := make(chan string)
	go func() {
		defer close(ch)
		for _, c := range crates {
			ch <- c
		}
	}()
	return ch
}

func main() {
	for c := range unload([]string{"tea", "rice"}) {
		fmt.Println(c) // tea, lalu rice
	}
	fmt.Println("empty")
}`,
      },
      {
        title: "Kirim hitungan mundur lewat channel",
        prompt:
          "Tulis function `countdown`. Function ini menerima bilangan bulat `n` dan mengembalikan sebuah channel. Lewat channel itu datang angka dari `n` turun sampai 1, dengan urutan itu. Setelah itu, loop `range` pada channel-nya harus selesai. Kalau `n` itu 0, tidak ada angka yang datang",
        cases: ["mulainya dari 0"],
        needs:
          "Urutan angkanya benar, tapi cuma karena goroutine di browser ini bergantian. Dengan satu goroutine untuk tiap angka, yang mana saja bisa duluan. Biarkan satu goroutine mengirim semua angkanya",
        hints: [
          "Mengirim itu menunggu sampai ada yang menerima. Jadi kalau countdown sendiri yang mengirim angkanya, return-nya tidak pernah tercapai",
          "Buat channel-nya, mulai goroutine yang mengirim angkanya, dan langsung kembalikan channel itu. Apa yang memberi tahu loop di main bahwa sudah selesai?",
          "Di dalam goroutine, tulis defer close(ch), lalu loop yang mengirim n dan menguranginya dengan 1, selama n masih di atas 0. Di bawah goroutine itu, return ch",
        ],
      },
      {
        title: "Channel dengan buffer",
        question:
          "`make(chan int, 2)` membuat channel dengan buffer: tempat untuk 2 nilai yang belum diterima siapa pun. Apa yang dicetak program ini?",
        options: [
          "put away, lalu done",
          "put away, lalu Go melaporkan deadlock",
          "Tidak ada, karena pengiriman pertama sudah menunggu",
        ],
        why: "Dengan buffer, mengirim baru menunggu kalau buffer-nya penuh. Angka 1 dan 2 muat, jadi put away tercetak. Untuk angka 3 tidak ada tempat, jadi `main` menunggu sampai ada yang menerima satu nilai. Tidak ada goroutine lain yang bisa melakukannya, jadi ini deadlock",
      },
      {
        title: "Menerima dari channel yang sudah ditutup",
        question: "Apa yang dicetak kode ini?",
        options: [
          "5, lalu 0 false",
          "0 false, lalu 0 false",
          "5, lalu Go melaporkan deadlock",
        ],
        why: "Nilai yang dikirim sebelum `close` masih bisa diterima, jadi yang pertama kamu dapat angka 5. Setelah itu channel-nya kosong dan tertutup. Sekarang `<-ch` tidak menunggu, tapi langsung memberi zero value. Hasil keduanya false, jadi kamu tahu angka 0 itu tidak dikirim siapa pun",
      },
      {
        title: "Beberapa worker berbagi pekerjaan",
        body: "Goroutine itu murah, tapi yang dipakainya sering tidak. Kalau kamu memulai 1.000 unduhan sekaligus, server di seberang bisa menolakmu. Jadi kamu memulai beberapa goroutine saja, yang disebut worker, dan memberi mereka pekerjaan lewat channel. Ini disebut worker pool.\n\nDi kode ini, tiga worker menelusuri `jobs` dengan `range`. Setiap pekerjaan cuma sampai ke satu worker, dan worker yang sudah selesai mengambil yang berikutnya. Setelah `close(jobs)`, worker-nya menyelesaikan pekerjaan terakhir, lalu loop-nya berakhir. `wg.Wait()` menunggu sampai itu terjadi.\n\nAda 9 pekerjaan, masing-masing 1 detik. Tiga dikerjakan bersamaan, jadi totalnya 9 ÷ 3 = 3 detik.",
        code: `jobs := make(chan int)
var wg sync.WaitGroup
for range 3 { // tiga worker
	wg.Go(func() {
		for j := range jobs {
			time.Sleep(time.Second)
			fmt.Println("done", j)
		}
	})
}
for j := range 9 {
	jobs <- j
}
close(jobs)
wg.Wait() // 9 tugas masing-masing sedetik, selesai dalam 3 detik`,
      },
      {
        title: "Kecilkan dua foto sekaligus",
        prompt:
          "Panggil `shrink` untuk semua `photos`, tapi tidak pernah lebih dari dua di saat yang sama. Taruh tiap hasilnya di `small`, di posisi yang sama dengan fotonya. Satu foto butuh satu detik, jadi enam foto butuh tiga detik",
        cases: ["ada lima foto", "tiap foto butuh dua detik"],
        needs:
          "Jawabannya benar, tapi cuma karena goroutine di browser ini bergantian. Di server, dua worker bisa membaca angka yang sama di saat yang sama, lalu mengecilkan foto yang sama. Bagikan posisinya lewat channel, atau pasang lock di sekeliling penghitungnya",
        hints: [
          "Dua worker bisa mengerjakannya, dengan channel yang memberi mereka pekerjaan. Apa yang harus diketahui worker untuk menemukan fotonya dan menyimpan hasilnya?",
          "Posisinya cukup untuk keduanya. Mulai dulu kedua worker-nya, lalu kirim semua posisi ke channel. Apa yang harus terjadi setelah yang terakhir?",
          "Mulai dua worker dengan wg.Go. Masing-masing menelusuri dengan for i := range slots dan menulis small[i] = shrink(photos[i]). Setelah itu, kirim setiap posisi ke slots, tutup channel-nya, lalu panggil wg.Wait()",
        ],
      },
      {
        title: "Apa buffer yang lebih besar menyelesaikannya",
        question:
          "Sebuah program kadang macet. Seorang rekan setim mengubah `make(chan Job)` jadi `make(chan Job, 1000)`, dan kelihatannya jalan lagi. Apakah masalahnya sudah selesai? Jelaskan apa akibat perubahan itu, dan apa yang akan kamu lakukan.",
        sample:
          "Belum, perubahan itu cuma menyembunyikan masalahnya. Di suatu tempat ada goroutine yang mengirim pekerjaan dan tidak ada lagi yang menerimanya, mungkin karena worker-nya berhenti setelah sebuah error. Dengan tempat untuk 1.000 pekerjaan, butuh waktu lebih lama sampai pengirimnya harus menunggu, jadi programnya akan macet di hari yang ramai. Aku akan mencari siapa yang seharusnya menerima pekerjaan itu, dan kenapa tidak terjadi. Buffer cocok untuk lonjakan sebentar, kalau kita tahu kenapa ukurannya cukup.",
      },
    ],
  },
  select: {
    title: "Menunggu beberapa channel dengan select",
    summary:
      "Lanjut dengan yang datang duluan, atau berhenti menunggu setelah beberapa saat",
    blocks: [
      {
        title: "select mengambil yang siap duluan",
        body: "Dengan `<-ch` kamu menunggu satu channel. `select` menunggu beberapa sekaligus. Setiap `case` adalah satu hal yang ditunggu. Begitu salah satunya bisa lanjut, kode di case itu jalan, dan `select` selesai. Kalau ada lebih dari satu yang siap, Go memilih secara acak.\n\nDengan cara ini kamu juga bisa memasang batas waktu. `time.After(5 * time.Second)` memberimu channel yang mengirim sebuah nilai setelah 5 detik. Di dalam `select`, itu cuma satu `case` tambahan.\n\nDi kode ini, `north` mengirim setelah 3 detik dan `south` setelah 1 detik. Jadi `case` untuk `south` yang jalan, dan yang dicetak `south brings salt`.",
        code: `func main() {
	north, south := make(chan string), make(chan string)
	go func() { time.Sleep(3 * time.Second); north <- "fish" }()
	go func() { time.Sleep(1 * time.Second); south <- "salt" }()

	select {
	case c := <-north:
		fmt.Println("north brings", c)
	case c := <-south:
		fmt.Println("south brings", c) // yang ini
	case <-time.After(5 * time.Second):
		fmt.Println("nobody came")
	}
}`,
      },
      {
        title: "Berhenti menunggu setelah 2 detik",
        prompt:
          "Laporan cuaca keluar dari channel `ch`, tapi bisa lama. Cetak laporannya kalau datang dalam 2 detik. Kalau tidak, cetak `too slow`, tepat setelah 2 detik itu habis",
        cases: [
          "laporannya datang setelah 1 detik",
          "laporannya datang setelah 3 detik",
        ],
        hints: [
          "Kamu menunggu dua hal sekaligus: laporannya, dan habisnya waktu 2 detik",
          "time.After memberimu channel yang mengirim sesuatu waktu waktunya habis. Di dalam select, masing-masing channel dapat case sendiri",
          'Tulis select dengan dua case. case weather := <-ch: mencetak weather. case <-time.After(2 * time.Second): mencetak "too slow"',
        ],
      },
      {
        title: "Select dengan default",
        question:
          "Belum ada yang mengirim apa-apa ke `messages`. Apa yang dilakukan `select` ini?",
        options: [
          "Menunggu, lalu mencetak pesan pertama",
          "Mencetak no mail, dan langsung lanjut",
          "Mencetak no mail setelah beberapa saat",
        ],
        why: "Kalau ada `default`, `select` tidak pernah menunggu. Kalau saat itu tidak ada channel yang siap, `default` langsung jalan. Hati-hati memakainya di dalam loop: kalau tidak ada pekerjaan lain, loop-nya mengecek terus-menerus dan membuat komputer sibuk percuma",
      },
      {
        title: "Ambil jawaban yang paling cepat",
        prompt:
          "Dua server punya file yang sama. Salinan seperti ini disebut mirror. Tulis function `fastest`. Function ini menerima nama dua mirror, meminta ke keduanya bersamaan dengan `get`, dan mengembalikan jawaban yang datang duluan. Goroutine untuk mirror yang lebih lambat juga harus selesai, dan tidak boleh menunggu selamanya",
        cases: ["mirror pertama lebih cepat"],
        needs:
          "Di sini jalan, tapi dua goroutine yang memakai variabel yang sama itu race. Biarkan masing-masing mengirim jawabannya lewat channel",
        hints: [
          "Kedua goroutine mengirim jawaban, tapi kamu cuma menerima satu. Apa yang terjadi pada goroutine yang mengirim jawaban kedua?",
          "Kalau tidak ada yang menerima, pengiriman menunggu selamanya. Kecuali ada tempat di channel-nya. Butuh tempat untuk berapa jawaban?",
          "Tulis ch := make(chan string, 2). Mulai dua goroutine, satu mengirim get(a) dan satu mengirim get(b). Lalu return <-ch",
        ],
      },
    ],
  },
  context: {
    title: "Menghentikan pekerjaan dengan context",
    summary: "Batalkan pekerjaan yang sudah tidak ditunggu siapa pun",
    blocks: [
      {
        title: "Context memberi tahu kapan harus berhenti",
        body: "Seseorang menutup halaman, padahal servermu masih menanyakan harga ke tiga toko. Jawabannya sudah tidak dibutuhkan, jadi pekerjaan itu harus berhenti. Untuk itu, kamu memberikan `context.Context` ke setiap function yang pekerjaannya lama. Letaknya di parameter pertama, dan biasanya bernama `ctx`.\n\n`ctx.Done()` adalah channel yang ditutup waktu pekerjaannya harus berhenti. Setelah itu `ctx.Err()` memberi tahu alasannya. Context tidak bisa menghentikan goroutine secara paksa. Goroutine-nya sendiri yang harus memperhatikan `ctx.Done()`, misalnya di dalam `select`.\n\nDi gambar ini, klaksonnya adalah context. Pelikan yang memakai headphone tidak memperhatikannya, jadi jalan terus. Di kode, `WithTimeout` membuat context yang berakhir setelah 2 detik, jadi `fish` berhenti jauh sebelum satu jamnya habis.",
        code: `func fish(ctx context.Context) error {
	select {
	case <-time.After(time.Hour): // pekerjaannya
		return nil
	case <-ctx.Done(): // context-nya sudah berakhir
		return ctx.Err()
	}
}

func main() {
	// Untuk angka n, tulis time.Duration(n) * time.Second.
	// Background tidak pernah berakhir. Yang ini berakhir setelah 2 detik, atau
	// saat kamu memanggil cancel. Selalu defer cancel, atau timer-nya jalan terus.
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	fmt.Println(fish(ctx)) // context deadline exceeded
}`,
      },
      {
        title: "Memasak sampai matang atau dibatalkan",
        prompt:
          "Tulis function `cook`. Function ini menerima context `ctx` dan jumlah menit, `minutes`, sebagai bilangan bulat. Function-nya menunggu selama itu, seolah-olah sedang memasak, lalu mengembalikan `nil`. Kalau `ctx` berakhir sebelum itu, function-nya langsung berhenti dan mengembalikan alasan dari context itu",
        cases: [
          "dibatalkan setelah 5 setengah menit",
          "goroutine yang masih sibuk dihitung",
        ],
        hints: [
          "Ada dua hal yang bisa mengakhiri penantiannya: menitnya habis, atau context-nya berakhir",
          "Dua-duanya bisa dipantau sebagai channel, jadi select cocok di sini. Untuk mengubah angkanya jadi waktu, tulis time.Duration(minutes) * time.Minute",
          "Tulis select dengan dua case. Yang berisi <-time.After(...) return nil, dan yang berisi <-ctx.Done() return ctx.Err()",
        ],
      },
      {
        title: "Beri halaman yang lambat satu detik",
        prompt:
          "`load` memuat sebuah halaman, dan itu bisa lama sekali. Function itu memperhatikan context yang kamu berikan. Tulis function `quick`. Function ini menerima `ctx` dan nama halaman, lalu mengembalikan apa yang dikembalikan `load`. `load` dapat waktu paling lama satu detik, dan juga harus berhenti kalau `ctx` yang diterima `quick` berakhir lebih awal",
        cases: [
          "pengunjungnya pergi sebelum dimulai",
          "context yang baru harus dibatalkan di akhir",
        ],
        needs:
          "Sudah jalan, tapi timer di context-mu terus berputar setelah load selesai. WithTimeout mengembalikan nilai kedua, yaitu cancel. Tulis defer cancel() tepat di bawahnya",
        hints: [
          "load berhenti kalau context-nya berakhir. Jadi beri function itu context yang berakhir setelah satu detik",
          "Kalau context baru dibuat dari ctx yang kamu terima, context itu juga ikut berakhir bersama ctx tersebut. Dengan context.Background() tidak begitu",
          "Tulis ctx, cancel := context.WithTimeout(ctx, time.Second), lalu defer cancel(). Setelah itu, return load(ctx, page)",
        ],
      },
      {
        title: "Goroutine mana yang ikut berakhir",
        question:
          "Sebuah context dibatalkan. Apa yang dilakukan tiap goroutine ini tepat setelah itu?",
        groups: ["Berhenti", "Jalan terus"],
        items: [
          {
            text: "Goroutine ini punya `ctx`, dan mengolah sejuta baris tanpa pernah mengeceknya",
            why: "Punya context saja tidak mengubah apa-apa. Goroutine-nya harus sesekali mengecek `ctx.Err()`",
          },
          {
            text: "Goroutine ini menunggu di `select` yang punya `case` untuk `ctx.Done()`",
            why: "Channel dari `ctx.Done()` sekarang tertutup, jadi `case` itu siap dan kodenya dijalankan",
          },
          {
            text: "Goroutine ini mengirim ke channel tanpa buffer, dan tidak ada lagi yang menerima dari situ",
            why: "Goroutine ini menunggu di pengiriman itu sampai programnya selesai. Goroutine yang menunggu selamanya disebut kebocoran",
          },
          {
            text: "Goroutine ini menunggu sebuah website, dengan request yang dibuat memakai `ctx` ini",
            why: "Package `net/http` memperhatikan context itu untukmu, dan memutus request-nya",
          },
          {
            text: "Goroutine ini mendapat `context.Background()` dari yang memulainya",
            why: "Context itu tidak pernah berakhir, dan tidak ada hubungannya dengan yang dibatalkan",
          },
        ],
        hint: "Apa goroutine ini punya context yang dibatalkan, dan apa ada sesuatu di dalamnya yang memperhatikan context itu?",
      },
    ],
  },
  tests: {
    title: "Menulis test di Go",
    summary:
      "Periksa kodemu dengan tabel contoh, dan temukan kesalahan di batas-batasnya",
    blocks: [
      {
        title: "Menguji function dengan tabel",
        body: "Test sudah ada di dalam Go. Kamu menulisnya di file yang namanya berakhir dengan `_test.go`. Test adalah function yang namanya diawali `Test`, dan menerima `t *testing.T`. Perintah `go test` menjalankan semuanya. Tidak ada `expect`: kamu membandingkan dengan `if`, dan `t.Errorf` membuat test-nya gagal dengan pesanmu.\n\nUntuk mengecek beberapa contoh, taruh semuanya di sebuah tabel. Bentuknya slice berisi struct, dengan satu contoh per baris. Loop-nya menelusuri tabel itu, dan `t.Run` menjalankan masing-masing sebagai test dengan namanya sendiri. Kalau ada yang gagal, kelihatan yang mana.\n\nDi kode ini, test-nya mengecek bahwa `double(0)` hasilnya 0 dan `double(-3)` hasilnya -6. `got` adalah yang dikembalikan function-nya, dan `want` yang seharusnya.",
      },
      {
        title: "Uji potongan harga mulai 10 cangkir",
        prompt:
          "`Total` mengembalikan harga sejumlah cangkir. Satu cangkir harganya 3, dan mulai 10 cangkir totalnya dipotong 5. Tulis test untuk function itu. Test-mu harus lolos untuk kode yang benar, dan gagal untuk setiap versi yang salah, juga kalau potongannya mulai di jumlah cangkir yang keliru",
        copies: [
          "Untuk 10 cangkir belum ada potongan",
          "Untuk 9 cangkir sudah dipotong 5",
          "Tiap cangkir harganya 2",
          "Potongannya tidak pernah ada",
          "Kodenya benar, tapi ditulis dengan cara lain",
        ],
        hints: [
          "Hitung dulu sendiri berapa seharusnya harga beberapa jumlah cangkir",
          "Potongan harga sering mulai satu cangkir terlalu awal atau terlambat. Dua jumlah cangkir mana yang memperlihatkan itu?",
          "Tulis func TestTotal(t *testing.T). Cek harga 1 cangkir, lalu jumlah terakhir tanpa potongan dan jumlah pertama dengan potongan. Kalau harganya tidak sama dengan hitunganmu, panggil t.Errorf",
        ],
      },
      {
        title: "Beda Errorf dan Fatalf",
        question:
          "`t.Errorf` dan `t.Fatalf` sama-sama membuat test gagal. Apa bedanya?",
        options: [
          "Errorf cuma memperingatkan, dan test-nya tetap lolos",
          "Errorf melanjutkan sisa test ini, dan Fatalf mengakhiri test ini di situ juga",
          "Fatalf juga menghentikan semua test yang lain",
        ],
        why: "Setelah `Errorf`, test-nya lanjut, jadi semua yang salah kelihatan dalam sekali jalan. Pakai `Fatalf` kalau sisanya sudah tidak masuk akal, misalnya kamu dapat error dan tidak punya hasil untuk dicek. `Fatalf` cuma bisa dipakai di goroutine milik test itu sendiri, bukan di goroutine yang kamu mulai di dalamnya",
      },
      {
        title: "Uji function yang bisa gagal",
        prompt:
          "`Split` membagi sebuah `total` ke sejumlah orang, `people`, lalu mengembalikan yang dibayar tiap orang dan sebuah error. Jumlahnya dibulatkan ke atas, jadi 10 untuk 3 orang itu masing-masing 4. Kalau orangnya kurang dari 1, ada error, dan selain itu error-nya `nil`. Tulis test yang lolos untuk kode yang benar, dan gagal untuk setiap versi yang melanggar salah satu aturan ini",
        copies: [
          "10 untuk 3 orang jadi masing-masing 3, jadi tokonya kurang 1",
          "30 untuk 3 orang jadi masing-masing 11, jadi semua orang bayar kelebihan",
          "Untuk 0 orang hasilnya 0 tanpa error",
          "Untuk 1 orang hasilnya error",
          "Kodenya benar, tapi ditulis dengan cara lain",
        ],
        hints: [
          "Ada tiga aturan di teksnya: dibulatkan ke atas, error kalau orangnya kurang dari 1, dan selain itu tidak ada error. Cari contoh untuk masing-masing",
          "Pembulatannya baru kelihatan kalau totalnya tidak bisa dibagi rata. Untuk 0 orang, yang dicek error-nya, bukan jumlahnya. Lalu apa yang seharusnya terjadi kalau orangnya tepat 1?",
          "Cek 30 untuk 3 orang (10), 10 untuk 3 orang (4), dan 7 untuk 1 orang (7), dan setiap kali error-nya harus nil. Lalu panggil Split dengan 0 orang, dan panggil t.Errorf kalau err berisi nil",
        ],
      },
    ],
  },
  handlers: {
    title: "Menjawab request dengan handler",
    summary: "Tulis handler HTTP kecil, dan coba tanpa server sungguhan",
    blocks: [
      {
        title: "Handler menjawab sebuah request",
        body: 'Untuk web server, kamu cuma butuh library bawaan Go. Handler adalah function yang menjawab sebuah request. Function itu menerima dua nilai: `r` adalah request-nya, dan jawabannya kamu tulis ke `w`. `fmt.Fprintf` bekerja seperti `Printf`, tapi menulis ke nilai pertama yang kamu berikan, jadi di sini ke `w`.\n\nMux memilih handler untuk tiap request, dari method dan alamatnya. `"GET /hello/{name}"` cocok dengan alamat `/hello/ana`, dan `r.PathValue("name")` berisi ana.\n\nUntuk mencoba handler, kamu tidak butuh server sungguhan. Package `httptest` bisa membuat request dan menyimpan jawabannya, di sini di `rec`. Baris terakhir mencetak 200, status yang artinya OK, dan teks `Hi ana`.',
        code: `func hello(w http.ResponseWriter, r *http.Request) {
	name := r.PathValue("name")
	fmt.Fprintf(w, "Hi %s", name) // menulis ke dalam jawabannya
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /hello/{name}", hello)
	// Server sungguhan, dengan ReadHeaderTimeout di http.Server untuk pengunjung yang lambat:
	// log.Fatal(http.ListenAndServe(":8080", mux))

	rec := httptest.NewRecorder()
	mux.ServeHTTP(rec, httptest.NewRequest("GET", "/hello/ana", nil))
	fmt.Println(rec.Code, rec.Body) // 200 Hi ana
}`,
      },
      {
        title: "Jawab dengan harga dari menu",
        prompt:
          'Tulis handler `price`. Nama barangnya ada di alamat, di tempat `{item}`. Jawab dengan harganya dari `menu`. Kalau barangnya tidak ada di `menu`, jawab dengan `http.Error(w, "not on the menu", http.StatusNotFound)`. Barang yang harganya 0 tetap ada di menu',
        hints: [
          "Ambil dulu nama barangnya dari alamat. Langkah bacaan melakukan hal yang sama dengan nama orang",
          "Air putih harganya 0, jadi harganya saja tidak memberi tahu apakah barangnya ada di menu. Setelah http.Error, function-nya jalan terus kalau tidak kamu akhiri. Bagaimana caranya?",
          'Tulis p, ok := menu[r.PathValue("item")]. Kalau ok berisi false, panggil http.Error lalu return. Di bawahnya, tulis fmt.Fprint(w, p)',
        ],
      },
      {
        title: "Status yang diisi setelah teks",
        question: "Status mana yang diterima pengunjung dari handler ini?",
        options: [
          "201, karena itu yang tertulis di kodenya",
          "Dua-duanya, 200 dulu lalu 201",
          "200",
        ],
        why: "Di jawaban HTTP, status datang sebelum teksnya. Kalau handler menulis teks dan status-nya belum diisi, Go mengirim 200. Setelah itu status-nya sudah dikirim ke pengunjung, dan `WriteHeader` tidak bisa mengubahnya lagi. Jadi urutannya: header dulu, lalu status, lalu teks",
      },
      {
        title: "Semua request jalan bersamaan",
        body: "Server Go menangani setiap request di goroutine-nya sendiri, jadi banyak request jalan di saat yang sama. Kalau beberapa handler mengubah variabel yang sama, kamu butuh lock.\n\nSetiap request punya context sendiri, `r.Context()`. Context itu berakhir waktu pengunjungnya pergi. Teruskan ke pekerjaan yang lama, seperti `measure` di kode ini, supaya pekerjaan itu juga bisa berhenti.\n\nHandler juga bisa berupa type buatanmu, dengan method `ServeHTTP`. Field-nya tetap ada di antara dua request. Di kode ini, `Tide` menyimpan nama sebuah tempat. Tidak ada yang mengubah nama itu, jadi tidak butuh lock. Kalau pengukurannya gagal, handler-nya menjawab dengan `StatusBadGateway`. Itu status 502: server-nya tidak mendapat jawaban yang benar dari tempat lain.",
        code: `type Tide struct {
	place string // semua membacanya dan tidak ada yang mengubahnya, jadi tanpa lock
}

func (t *Tide) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	level, err := measure(r.Context(), t.place) // berhenti saat pengunjungnya pergi
	if err != nil {
		http.Error(w, "no level", http.StatusBadGateway)
		return
	}
	fmt.Fprintf(w, "%d cm", level)
}

// mux.Handle("GET /tide", &Tide{place: "harbor"})`,
      },
      {
        title: "Hitung pengunjung tanpa ada yang hilang",
        prompt:
          "Tulis method `ServeHTTP` untuk `Visits`, supaya pointer ke `Visits` jadi handler. Untuk setiap request, method ini menambah `n` dengan 1 dan menjawab dengan angka barunya, seperti `visitor 3`. Panggil `look()` setelah membaca `n` dan sebelum menulisnya. Banyak request datang di saat yang sama, dan setiap pengunjung harus dapat angka yang berbeda. Untuk itu ada lock, `mu`",
        cases: ["look mengecek apakah ada yang memegang lock"],
        needs:
          "Di sini jalan, tapi kamu membaca n setelah mengembalikan lock-nya. Di server, request lain bisa sudah mengubahnya. Simpan angka barunya di variabelmu sendiri, dan jawab dengan itu",
        hints: [
          "Masalahnya sama dengan mesin kasir tadi: baca, tunggu, tulis. Yang baru cuma jawaban untuk pengunjungnya",
          "Ambil lock sebelum membaca n, dan kembalikan setelah menulisnya. Simpan angka barunya di sebuah variabel, supaya kamu tidak perlu membaca v.n lagi tanpa lock",
          'Baris pertamanya func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request). Lock, lalu n := v.n + 1, look(), v.n = n, dan unlock. Di akhir, panggil fmt.Fprintf(w, "visitor %d", n)',
        ],
      },
    ],
  },
  json: {
    title: "Mengirim dan membaca JSON",
    summary: "Jawab dengan JSON, dan periksa JSON yang masuk",
    blocks: [
      {
        title: "Mengubah struct jadi JSON",
        body: "Aplikasi dan server sering mengirim data sebagai JSON, format teks yang mirip object di JavaScript. Package `encoding/json` bisa mengubah struct jadi JSON. Yang dilihatnya cuma field yang diawali huruf besar, karena yang lain milik package-mu sendiri. Di belakang type sebuah field kamu bisa menulis tag. Tag menentukan nama field itu di JSON, jadi `Name` menjadi `name`.\n\n`json.NewEncoder(w).Encode(...)` langsung menulis JSON-nya ke jawaban. Isi header sebelum itu. Begitu teks pertama ditulis, header-nya sudah dikirim dan tidak bisa diubah lagi.\n\nDi kode ini, `code` diawali huruf kecil, jadi 4711 tidak ada di jawabannya.",
        code: `type Boat struct {
	Name string \`json:"name"\`
	Fuel int    \`json:"fuel"\`
	code int    // tidak ikut ke JSON
}

func boat(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	err := json.NewEncoder(w).Encode(Boat{"Rosa", 40, 4711})
	if err != nil {
		log.Println("boat:", err)
	}
}

// Pengunjung menerima: {"name":"Rosa","fuel":40}`,
      },
      {
        title: "Struct tanpa tag",
        question: "Apa yang dicetak kode ini?",
        options: [
          '{"Title":"Dune","pages":412}',
          '{"Title":"Dune"}',
          "Error, karena tidak ada tag",
        ],
        why: "`pages` diawali huruf kecil, jadi package `json` tidak bisa melihatnya dan mengabaikannya. Tidak ada error atau peringatan untuk itu. Tag tidak wajib: tanpa tag, field memakai namanya sendiri di JSON, jadi `Title` tetap `Title`",
      },
      {
        title: "Jawab dengan daftar buku",
        prompt:
          "Tulis handler `list`. Handler ini menjawab dengan semua `books` sebagai JSON. Header `Content-Type` di jawabannya harus `application/json`",
        cases: ["cuma ada satu buku"],
        hints: [
          "Langkah bacaan menjawab dengan satu struct. Slice berisi struct caranya sama",
          "Header bisa diisi dengan w.Header().Set. Itu harus sebelum kamu menulis JSON-nya, atau setelahnya?",
          'Tulis w.Header().Set("Content-Type", "application/json"). Setelah itu, panggil json.NewEncoder(w).Encode(books), dan catat error-nya di log kalau ada',
        ],
      },
      {
        title: "Membaca JSON dari request",
        body: "Yang dikirim pengunjung ada di `r.Body`. `Decode(&ask)` membaca JSON di situ dan menaruh nilainya di struct-mu. Tanda `&` dibutuhkan, karena yang harus diubah struct-mu, bukan salinannya. Di kode ini, type dari `ask` adalah struct yang langsung ditulis di situ, tanpa nama.\n\n`Decode` mengembalikan error kalau isinya tidak diawali JSON, atau kalau ada field dengan type yang salah, misalnya teks di tempat angka. Field yang tidak dikirim tidak menghasilkan error. Isinya tetap zero value, jadi itu harus kamu cek sendiri.\n\nUntuk request yang tidak benar, jawab dengan `http.StatusBadRequest`, yaitu status 400. Setelah itu `return`, kalau tidak function-nya jalan terus.",
      },
      {
        title: "Tambahkan buku kiriman pengunjung",
        prompt:
          "Tulis handler `add`. Handler ini membaca sebuah `Book` berupa JSON dari request, dan menambahkannya ke `books`. Lalu jawabannya status `http.StatusCreated`. Kalau isi request-nya tidak benar, atau judulnya tidak ada atau kosong, jawabannya `http.StatusBadRequest` dan tidak ada yang ditambahkan. Banyak request bisa datang di saat yang sama, dan `mu` adalah lock untuk `books`",
        cases: ["jumlah halamannya berupa teks, atau tidak dikirim"],
        needs:
          "Sudah jalan, tapi dua pengunjung bisa menambahkan buku di saat yang sama, lalu satu buku hilang. Ambil lock sebelum memakai books, dan kembalikan setelahnya",
        hints: [
          "Ada tiga kemungkinan akhir: JSON-nya tidak bisa dibaca, judulnya tidak ada, atau bukunya ditambahkan. Di dua yang pertama, function-nya harus berhenti di situ",
          "Buat var b Book, dan decode ke &b. Setelah itu kamu bisa mengecek b.Title. Lock cuma dibutuhkan selama kamu memakai books",
          "Setelah kedua pengecekan, panggil mu.Lock(), tulis books = append(books, b), dan panggil mu.Unlock(). Lalu panggil w.WriteHeader(http.StatusCreated)",
        ],
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Pemantau harga",
    summary:
      "Tanya banyak toko sekaligus, dan jawab tepat waktu, juga kalau ada yang diam",
    blocks: [
      {
        title: "Toko termurah sebelum feri berangkat",
        body: "Orang-orang di ruang tunggu feri ingin tahu toko mana yang harganya paling murah. Sekarang mereka harus menelepon tokonya satu per satu, dan itu terlalu lama. Ada toko yang lambat, satu tidak pernah menjawab, dan satu sudah tutup tahun lalu.\n\nKamu menulis program yang bertanya ke semua toko di saat yang sama. Jawabannya harus ada dalam beberapa detik, dengan harga yang sudah didapat sampai saat itu.\n\nPertama, kamu bertanya ke satu toko dan menyerah tepat waktu. Lalu kamu bertanya ke semuanya. Setelah itu programnya dipasang di web, supaya semua orang di ruang tunggu bisa memakainya. Di akhir, kamu melihat kode tim lain, yang servernya kehabisan memori.",
      },
      {
        title: "Tanya satu toko, paling lama 3 detik",
        prompt:
          "`fetch` menanyakan harga ke sebuah toko, dan berhenti kalau context-nya berakhir. Tulis function `ask`. Function ini menerima `ctx` dan nama toko, lalu mengembalikan harganya dan sebuah error. Waktu tunggunya paling lama 3 detik, dan lebih pendek kalau `ctx` berakhir lebih awal. Kalau ada error, kembalikan 0 dan error yang diawali nama tokonya dan titik dua, seperti `castle: no such shop`. `errors.Is` harus tetap bisa menemukan error pertamanya",
        cases: [
          "context-nya sudah dibatalkan sebelum mulai",
          "context yang baru harus dibatalkan di akhir",
        ],
        needs:
          "Sudah jalan, tapi timer di context-mu terus berputar setelah jawabannya ada. WithTimeout mengembalikan nilai kedua, yaitu cancel. Tulis defer cancel() tepat di bawahnya",
        hints: [
          "fetch berhenti kalau context-nya berakhir. Jadi beri context yang berakhir setelah 3 detik",
          "Buat context baru dari ctx yang kamu terima, dan batalkan di akhir. Untuk error-nya, placeholder mana di fmt.Errorf yang menyimpan error pertama di dalam?",
          'Tulis ctx, cancel := context.WithTimeout(ctx, 3*time.Second) dan defer cancel(). Lalu price, err := fetch(ctx, shop). Kalau err bukan nil, return 0, fmt.Errorf("%s: %w", shop, err)',
        ],
      },
      {
        title: "Tanya semua toko di saat yang sama",
        prompt:
          "Tulis function `askAll`. Function ini menerima `ctx` dan daftar toko, lalu bertanya ke semuanya di saat yang sama dengan `ask`. Yang dikembalikan map dengan nama toko sebagai key dan harganya sebagai nilai. Toko yang memberi error tidak masuk ke map. Kalau tidak ada toko, map-nya kosong",
        cases: [
          "tidak ada toko, atau cuma toko yang cepat",
          "context-nya sudah dibatalkan sebelum mulai",
        ],
        needs:
          "Jawabannya benar, tapi cuma karena goroutine di browser ini bergantian. Di server, beberapa goroutine yang menulis ke satu map tanpa lock yang sama bisa menghentikan programnya dengan: concurrent map writes. Pakai satu lock untuk semuanya, atau kirim harganya lewat channel",
        hints: [
          "Mulai satu goroutine untuk tiap toko, lalu tunggu sampai semuanya selesai. Variabel mana yang dipakai semuanya?",
          "Beberapa goroutine yang menulis ke map yang sama itu race, walaupun nama tokonya beda. Pasang lock di sekeliling map-nya, atau biarkan tiap goroutine mengirim jawabannya lewat channel",
          "Untuk tiap toko, panggil wg.Go dengan function yang memanggil ask(ctx, shop). Kalau err bukan nil, return. Kalau tidak, ambil lock mu, simpan harganya di prices[shop], dan kembalikan lock-nya. Setelah loop, panggil wg.Wait() dan return map-nya",
        ],
      },
      {
        title: "Tampilkan toko termurah di web",
        prompt:
          'Tulis handler `cheapest`. Toko yang harus ditanya ada di query request-nya, dan `r.URL.Query()["shop"]` memberikannya sebagai daftar.\n\nJawab dengan nama toko termurah dan harganya, seperti `south 25`. Kalau tidak ada toko yang memberi harga, jawab dengan teks `no prices` dan status `http.StatusBadGateway`. Kalau pengunjungnya pergi, programnya harus berhenti bertanya. Server sungguhan juga akan membatasi jumlah toko dalam satu request, tapi di sini itu tidak perlu',
        cases: ["satu toko tidak pernah menjawab, atau daftarnya kosong"],
        hints: [
          "Handler ini mengerjakan tiga hal: mengambil harganya, mencari yang terendah, dan menulis jawabannya",
          "Context mana yang berakhir waktu pengunjungnya pergi? Request-nya punya itu. Lalu kalau kamu mulai tanpa toko termurah, di akhir kelihatan apakah ada harga atau tidak",
          'Telusuri askAll(r.Context(), r.URL.Query()["shop"]), dan simpan nama dan harga toko termurah. Kalau namanya tidak ada, panggil http.Error(w, "no prices", http.StatusBadGateway) lalu return. Kalau ada, panggil fmt.Fprintf(w, "%s %d", best, lowest)',
        ],
      },
      {
        title: "Server yang kehabisan memori",
        question:
          "Tim lain menulis function ini untuk tugas yang sama. Harganya benar, tapi setelah kira-kira seminggu server mereka kehabisan memori. Itu selalu terjadi setelah hari-hari ketika tokonya lambat. Jelaskan apa yang salah, dan bagaimana kamu memperbaikinya.",
        sample:
          "Kalau sebuah toko butuh lebih dari 3 detik, price sudah selesai, dan setelah itu tidak ada lagi yang menerima dari ch. Goroutine-nya tetap menyelesaikan fetch, lalu menunggu selamanya untuk mengirim jawabannya. Jadi setiap toko yang lambat meninggalkan satu goroutine, lengkap dengan memorinya, dan dalam seminggu jumlahnya banyak. Dengan make(chan int, 1), goroutine itu bisa menaruh jawabannya di buffer lalu selesai. Lebih baik lagi kalau slowFetch diberi ctx dengan batas waktu. Dengan begitu request-nya sendiri berhenti, dan goroutine tambahan itu tidak dibutuhkan.",
      },
    ],
  },
}
