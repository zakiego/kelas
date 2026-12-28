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
    title: "Satu function untuk semua type",
    summary: "Serahkan sebuah function, dan tulis satu untuk type apa saja",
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
        title: "Bagian kosong untuk type",
        body: "Kamu punya `first` untuk umur, dan sekarang butuh yang sama untuk nama. Kodenya sama, cuma type-nya beda. Jadi kosongkan bagian itu: `[T any]` berarti ada sebuah type T, dan kamu memakainya seperti type lain. Go mengisinya dari apa yang kamu berikan. Di tempat `any` kamu tulis apa yang harus bisa dilakukan T, misalnya `cmp.Ordered` untuk `<`.",
        code: `func first[T any](list []T) (T, bool) {
	if len(list) == 0 {
		var zero T // nol dari T, apa pun type-nya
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
        title: "Simpan yang cocok",
        prompt:
          "Tulis `keep`. Dia menerima daftar dengan type apa saja dan sebuah function yang menjawab ya atau tidak untuk satu nilai. Dia mengembalikan daftar baru berisi yang dijawab ya, dan daftar pertamanya tidak berubah",
        cases: ["type-nya buatan sendiri, atau tidak ada yang cocok"],
        hints: [
          "Ini loop dari adults, dengan dua hal yang dikosongkan: type-nya, dan pertanyaannya",
          "Bagian kosongnya ditulis di antara nama dan ( ). Function yang menerima T dan menjawab ya atau tidak punya type func(T) bool",
          "func keep[T any](list []T, fits func(T) bool) []T, dan di dalam loop: kalau fits(v), append",
        ],
      },
      {
        title: "Mana yang lebih besar",
        question: "Ini tidak bisa di-build. Kenapa?",
        options: [
          "a dan b bisa saja dua type yang berbeda",
          "Harus ada int di suatu tempat, karena > itu untuk angka",
          "any tidak menjanjikan apa-apa, dan tidak semua type mengenal >",
        ],
        why: "T bisa saja sebuah struct, dan struct tidak punya lebih besar atau lebih kecil. Dengan [T cmp.Ordered] cuma type yang mengenal < dan > yang cocok, jadi teks juga bisa. Go memeriksanya sebelum programnya jalan",
      },
      {
        title: "Bagian kosong, interface, atau bukan keduanya",
        question: "Mana yang paling cocok?",
        groups: ["Generic", "Interface", "Bukan keduanya"],
        items: [
          {
            text: "Membalik urutan sebuah daftar, apa pun isinya",
            why: "Kodenya tidak pernah melihat nilainya, dan yang keluar punya type yang sama dengan yang masuk",
          },
          {
            text: "Mengirim pesan lewat email, SMS, atau surat, dan masing-masing punya caranya sendiri",
            why: "Tiap jenis punya kodenya sendiri, dan pemanggilnya cuma tahu bahwa dia bisa mengirim",
          },
          {
            text: "Menghitung pajak di sebuah faktur",
            why: "Di sini cuma ada satu jenis benda, jadi function biasa paling jelas",
          },
          {
            text: "Tumpukan yang berisi angka di satu program dan perahu di program lain",
            why: "Yang kamu ambil harus punya type yang sama dengan yang kamu taruh, dan sisa kodenya sama",
          },
          {
            text: "Hari ini menyimpan ke file, dan besok ke database",
            why: "Dua benda yang mengerjakan tugas yang sama, tapi isinya tidak ada yang sama",
          },
        ],
        hint: "Apakah kodenya sama untuk semua type, atau tiap type mengerjakannya dengan caranya sendiri?",
      },
    ],
  },
  nil: {
    title: "nil yang bukan nil",
    summary: "Bedakan yang sama-sama kelihatan kosong",
    blocks: [
      {
        title: "Amplop yang sudah ada namanya",
        body: "`nil` itu bukan cuma satu hal. Slice nil siap untuk `append`. Map nil bisa dibaca, tapi tidak bisa ditulisi. Pointer nil tidak menuju ke mana-mana. Dan interface itu amplop berisi type dan nilai. Dia baru `nil` kalau dua-duanya tidak ada. Masukkan pointer nil, dan di amplopnya sudah tertulis type, jadi dia bukan nil lagi.",
        code: `type TooLongError struct{ Most int }

func (e *TooLongError) Error() string { return "too long" }

func main() {
	var p *TooLongError   // tidak menuju ke mana-mana
	fmt.Println(p == nil) // true

	var err error = p       // masuk ke amplop
	fmt.Println(err == nil) // false
}`,
      },
      {
        title: "Semuanya beres, atau belum tentu",
        question: "Apa yang dicetak kode ini?",
        options: ["refused", "fine", "Berhenti karena panic"],
        why: "check selalu mengembalikan amplop bertuliskan *TooLongError, juga kalau pointer di dalamnya nil. Jadi err != nil itu true, untuk judul apa pun",
      },
      {
        title: "Perbaiki pemeriksanya",
        prompt:
          "Tulis `check` supaya dia mengembalikan `nil` yang sebenarnya kalau judulnya beres, dan `*TooLongError` kalau hurufnya lebih dari 10. `TooLongError` mengingat berapa huruf yang boleh",
        cases: ["hurufnya tepat 10, dan salah satunya é"],
        hints: [
          "Kapan amplopnya diberi nama? Saat sebuah pointer dikembalikan sebagai error",
          "Jadi jangan membawa-bawa pointer. Kembalikan error-nya di tempat kamu menemukannya, dan tulis kata nil di tempat semuanya beres",
          "Kalau len([]rune(title)) > 10, return &TooLongError{Most: 10}. Setelah if itu, return nil",
        ],
      },
      {
        title: "Apa yang bisa dilakukan dengan nil ini",
        question: "Semua ini nil. Apa yang terjadi?",
        groups: ["Aman", "Panic"],
        items: [
          {
            text: "Mengambil len dari slice nil",
            why: "Bingkai yang tidak menampilkan apa-apa panjangnya 0",
          },
          {
            text: "Menaruh nama pertama ke map nil",
            why: "Tidak ada tempat untuk menulis, karena belum ada yang membuatnya",
          },
          {
            text: "Mencari sebuah nama di map nil",
            why: "Di dalamnya tidak ada apa-apa, jadi kamu mendapat nolnya, seperti key lain yang tidak ada",
          },
          {
            text: "Membaca nama dari *Boat yang nil",
            why: "Talinya tidak terikat ke apa-apa, jadi tidak ada perahu yang punya nama",
          },
          {
            text: "Menelusuri slice nil dengan range",
            why: "Tidak ada slot, jadi loop-nya nol putaran",
          },
          {
            text: "Append ke slice nil",
            why: "Tidak ada tempat, dan memang saat itulah jajaran baru dibuat",
          },
        ],
        hint: "Apakah dia butuh sesuatu yang benar-benar ada, atau kosong sudah cukup?",
      },
    ],
  },
  goroutines: {
    title: "Tambah tangan",
    summary: "Kerjakan beberapa hal bersamaan, dan tunggu semuanya",
    blocks: [
      {
        title: "Taruh go di depannya",
        body: "Satu pekerja mengemas peti satu per satu. Tulis `go` di depan sebuah pemanggilan, dan pekerja baru mengerjakannya sementara kamu jalan terus. Itulah goroutine. Dia bukan thread: Go membagi ribuan goroutine ke beberapa thread saja. Begitu `main` selesai, semua pulang, sudah selesai atau belum. Jadi mulai goroutine-nya lewat `Go` dari `sync.WaitGroup`, dan `Wait` menunggu sampai yang terakhir selesai.",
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
        title: "Siapa yang masih di sini",
        question: "Apa yang paling sering kamu lihat?",
        options: ["packed, lalu closing", "closing", "closing, lalu packed"],
        why: "main tidak menunggu siapa pun. Dia mencetak barisnya lalu selesai, dan pekerjanya hampir tidak sempat mulai. Sesekali sempat juga, dan itu lebih parah, karena kamu jadi mengira kodenya benar",
      },
      {
        title: "Semua foto sekaligus",
        prompt:
          "Isi `small` dengan hasil `shrink` untuk tiap foto di `photos`, dengan urutan yang sama. Semua foto harus dikerjakan bersamaan, jadi totalnya satu detik dan bukan tiga",
        cases: ["fotonya ada sepuluh"],
        needs:
          "Fotonya benar, tapi cuma karena goroutine di browser ini bergantian. Biarkan masing-masing menulis di slotnya sendiri, dan tunggu semuanya dengan wg.Wait()",
        hints: [
          "Tiap foto punya pekerjanya sendiri, dan kamu menunggu yang terakhir",
          "wg.Go minta sebuah function. Di dalamnya, pekerja itu menulis di slot yang tidak disentuh orang lain. Lalu wg.Wait ditaruh di mana, di dalam loop atau setelahnya?",
          "var wg sync.WaitGroup. Untuk i, p := range photos: wg.Go(func() { small[i] = shrink(p) }). Setelah loop, wg.Wait()",
        ],
      },
      {
        title: "Urutannya bagaimana",
        question:
          "Tiga goroutine masing-masing mencetak namanya sendiri, dan main menunggu semuanya. Namanya keluar dengan urutan apa?",
        options: [
          "Sesuai urutan kamu memulainya",
          "Yang terakhir dimulai keluar duluan",
          "Go tidak menjanjikan urutan apa pun",
        ],
        why: "Siapa yang dapat giliran kapan, itu urusan Go dan komputernya. Kalau urutannya penting, biarkan masing-masing menaruh jawabannya di slotnya sendiri, lalu cetak slotnya setelah itu, dengan loop biasa",
      },
    ],
  },
  races: {
    title: "Berdua di satu papan tulis",
    summary: "Temukan data race, lalu kunci",
    blocks: [
      {
        title: "Baca, tambah, tulis",
        body: "Dua petugas menghitung pengunjung di satu papan tulis. Keduanya membaca 7. Keduanya menambah satu. Keduanya menulis 8, dan satu pengunjung hilang. Itulah data race: dua goroutine memakai variabel yang sama, minimal satu mengubahnya, dan tidak ada yang mengatur siapa duluan. Di browser ini goroutine bergantian, jadi race sering tidak kelihatan. Ini hasilnya di komputer biasa untuk 1.000 pengunjung, dijalankan tiga kali.",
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
        title: "Kapurnya cuma satu",
        body: "Beri mereka satu kapur saja, dan cuma yang memegangnya yang boleh memakai papan. Itulah `sync.Mutex`: `Lock` mengambil kapurnya dan `Unlock` mengembalikannya. Dengan `defer` kapurnya kembali, bagaimanapun function-nya selesai. Untuk menemukan race, pakai `go run -race` atau `go test -race`. Dia menyebutkan barisnya, tapi cuma untuk kode yang benar-benar jalan.",
        code: `type Counter struct {
	mu sync.Mutex // menjaga n
	n  int
}

func (c *Counter) Add() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.n++
}

// Tanpa kunci itu, go run -race bilang, singkatnya:
// WARNING: DATA RACE
//   goroutine 10, main.go:13
//   goroutine 7, main.go:13`,
      },
      {
        title: "Kasir yang kehilangan uang",
        prompt:
          "Pelanggan membayar bersamaan, dan ada uang yang hilang. Tulis method `Pay` supaya tidak ada yang hilang. Kasirnya punya kunci, `mu`. Dia menambahkan jumlahnya ke `sum`, dan memanggil `beep()` di antara membaca `sum` dan menulisnya, karena mesin kasirnya juga begitu",
        cases: [
          "semua orang membayar dua kali",
          "bunyi bip-nya melihat apakah ada yang memegang kunci",
        ],
        needs:
          "Di sini tidak ada yang hilang, tapi kamu melihat sum sebelum memegang kuncinya. Di server, orang lain bisa sedang mengubahnya saat itu juga, dan itu race juga. Ambil kuncinya dulu",
        hints: [
          "Dari membaca sampai menulis, tidak boleh ada orang lain di kasir itu. Jadi satu kunci untuk keduanya",
          "Kapurnya sudah ada: t.mu. Ambil sebelum kamu membaca. Kata apa yang mengembalikannya di akhir, lewat jalan mana pun function-nya selesai?",
          "t.mu.Lock(), defer t.mu.Unlock(), lalu sum := t.sum, beep(), dan t.sum = sum + amount",
        ],
      },
      {
        title: "Race atau bukan",
        question: "Banyak goroutine melakukan ini bersamaan. Apakah ini race?",
        groups: ["Race", "Aman"],
        items: [
          {
            text: "Semuanya membaca daftar harga yang sama, dan tidak ada yang mengubahnya",
            why: "Membaca bersama tidak merugikan siapa pun. Harus ada paling sedikit satu yang menulis",
          },
          {
            text: "Masing-masing menaruh nama yang berbeda di map yang sama",
            why: "Tiap nama memang beda, tapi map-nya sendiri memindahkan isinya saat ada yang masuk",
          },
          {
            text: "Masing-masing menulis di slotnya sendiri di sebuah slice",
            why: "Slot yang berbeda itu variabel yang berbeda, selama tidak ada yang append",
          },
          {
            text: "Satu menulis dengan kunci, dan yang lain membaca tanpa kunci",
            why: "Kunci cuma berguna kalau semua memakainya, juga yang cuma melihat",
          },
          {
            text: "Semuanya append hasilnya ke slice yang sama",
            why: "append membaca dan mengubah panjangnya, dan itu satu angka yang mereka pakai bersama",
          },
        ],
        hint: "Apakah dua di antaranya menyentuh variabel yang sama, salah satunya mengubahnya, dan tidak ada yang memisahkan mereka?",
      },
      {
        title: "Di laptopku selalu benar",
        question:
          "Penghitung buatan rekan setimmu dinaikkan dari banyak goroutine, tanpa kunci. `Tiap kali kujalankan hasilnya benar`, katanya, `jadi tidak ada race`. Apa jawabmu, dan bagaimana kamu menunjukkannya?",
        sample:
          "Hasil yang benar cuma berarti kali ini dua goroutine tidak bertabrakan. Di server dengan lebih banyak core dan pengunjung, mereka akan bertabrakan, lalu beberapa hitungan hilang dan tidak ada yang melihat error. Ayo jalankan dengan go test -race. Dia mengamati goroutine mana yang membaca dan menulis apa, dan menyebutkan barisnya, juga kalau angka akhirnya benar. Setelah itu kita pasang mutex.",
      },
    ],
  },
  channels: {
    title: "Dari tangan ke tangan",
    summary: "Serahkan nilai dari satu goroutine ke yang lain",
    blocks: [
      {
        title: "Dua-duanya harus ada",
        body: "Sebuah peti melewati celah antara kapal dan dermaga. Ada yang mengulurkan, dan ada yang menerima. Kalau salah satunya belum datang, yang lain menunggu. Itulah channel: `ch <- crate` mengulurkannya, dan `<-ch` menerimanya. Jadi channel menyerahkan nilai, dan juga mempertemukan dua goroutine. Itu sebabnya kamu sering tidak butuh kunci.",
        code: `func main() {
	ch := make(chan string)
	go func() {
		time.Sleep(2 * time.Second)
		ch <- "rice" // diulurkan sampai ada yang menerima
	}() // ( ) memanggilnya
	fmt.Println("waiting")
	crate := <-ch             // berdiri di sini selama 2 detik
	fmt.Println("got", crate) // got rice
}`,
      },
      {
        title: "Sendirian di dermaga",
        question: "Apa yang terjadi?",
        options: [
          "Yang tercetak 7",
          "Yang tercetak 0, karena tidak ada yang menerimanya",
          'Go menghentikannya dengan "all goroutines are asleep - deadlock!"',
        ],
        why: "main mengulurkan angka 7 dan menunggu ada yang menerima. Yang akan menerimanya adalah main sendiri, satu baris di bawahnya. Go melihat bahwa tidak ada yang bisa lanjut lagi. Dia baru sadar kalau semua goroutine tersangkut. Di server yang ramai, satu yang tersangkut diam saja di situ",
      },
      {
        title: "Dibagi dua",
        prompt:
          "Biarkan sebuah goroutine menjumlahkan separuh pertama `nums` sementara `main` menjumlahkan separuh kedua. `sum` sudah ada. Cetak gabungan kedua jumlahnya",
        cases: ["banyaknya ganjil", "menjumlahkan separuhnya butuh satu detik"],
        needs:
          "Jumlahnya benar. Sekarang biarkan sebuah goroutine mengerjakan separuh pertama, dan menyerahkan jumlahnya lewat channel. Tidur sebentar atau mengecek berulang-ulang bukan cara menunggu: di server, dua goroutine di satu variabel itu race",
        hints: [
          "Goroutine-nya harus menyampaikan jawabannya ke main dengan suatu cara",
          "Buat channel untuk satu angka. Goroutine-nya mengirim jumlahnya ke situ, dan main mengambilnya setelah separuhnya sendiri selesai",
          "ch := make(chan int), lalu go func() { ch <- sum(nums[:half]) }(). Lalu second := sum(nums[half:]), dan di akhir cetak <-ch + second",
        ],
      },
      {
        title: "Tanya semua toko",
        prompt:
          "Tanyakan harga ke semua `shops` bersamaan lewat `ask`, dan cetak yang terendah. Waktunya paling lama sama dengan toko yang paling lambat, yaitu 6 detik",
        cases: ["tokonya cuma satu"],
        needs:
          "Harganya benar di sini, karena goroutine di browser ini bergantian. Di server mereka mengubah satu variabel di saat yang sama, dan itu race. Kirim tiap harga lewat channel, dan jangan menebak berapa lama mereka butuh",
        hints: [
          "Mulai semuanya dulu, baru setelah itu ambil jawabannya",
          "Jawaban yang datang sebanyak tokonya, dengan urutan apa saja. Kamu tidak perlu tahu siapa yang mengirim yang mana",
          "Di satu loop: go func() { ch <- ask(shop) }(). Di loop kedua, sama panjangnya, ambil <-ch dan ingat yang terendah",
        ],
      },
      {
        title: "Daftar yang baru kukirim",
        question:
          "Sebuah goroutine mengirim slice lewat channel, lalu mengubah slot 0-nya. Yang satunya sedang membaca slot 0 saat itu. Apakah itu aman?",
        options: [
          "Tidak, sekarang keduanya melihat jajaran yang sama",
          "Ya, channel membuat semua yang melewatinya aman",
          "Ya, yang satunya mendapat salinan semua nilainya",
        ],
        why: "Yang berpindah adalah bingkainya, dan kedua bingkai menampilkan jajaran yang sama. Jadi serahkan lalu biarkan: yang sudah mengirim sesuatu tidak menyentuhnya lagi",
      },
    ],
  },
  close: {
    title: "Tidak ada lagi yang datang",
    summary: "Tutup sebuah channel, dan bagi pekerjaan di dalamnya",
    blocks: [
      {
        title: "Peti terakhir",
        body: "Bagaimana orang di dermaga tahu bahwa kapalnya sudah kosong? Kapalnya berseru: `close(ch)`. `range` pada sebuah channel mengambil peti sampai seruan itu, lalu loop-nya selesai. Cuma sisi pengirim yang boleh menutup, karena mengirim setelah itu berakhir dengan panic. Kalau pengirimnya beberapa, tunggu semuanya dulu. Dan tutup cuma kalau sisi satunya perlu tahu.",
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
        title: "Hitung mundur",
        prompt:
          "Tulis `countdown`. Dia mengembalikan channel berisi angka dari `n` turun sampai 1, satu per satu, lalu tidak ada lagi",
        cases: ["mulainya dari 0"],
        needs:
          "Di sini angkanya keluar berurutan, karena goroutine di browser ini bergantian. Dengan satu goroutine untuk tiap angka, tidak ada yang mengatur siapa duluan. Biarkan satu goroutine mengirim semuanya",
        hints: [
          "Yang mengisi channel-nya tidak boleh sama dengan yang mengembalikannya, atau dia menunggu selamanya",
          "Buat channel-nya, mulai goroutine yang mengirim, dan langsung kembalikan channel-nya. Dari mana loop di main tahu sudah selesai?",
          "Di dalam goroutine: defer close(ch), lalu loop yang mengirim n selama masih di atas 0. Di luarnya: return ch",
        ],
      },
      {
        title: "Ada rak di antaranya",
        question:
          "make(chan int, 2) punya rak dengan 2 tempat. Apa yang tercetak?",
        options: [
          "put away, lalu done",
          "put away, lalu deadlock",
          "Tidak ada, kiriman pertama saja sudah menunggu",
        ],
        why: "Dengan rak kamu bisa menaruh sesuatu tanpa ada orang di sana, sampai raknya penuh. Untuk angka 3 tidak ada tempat, jadi main menunggu ada yang mengambil satu, dan tidak ada siapa-siapa",
      },
      {
        title: "Mengambil dari yang sudah ditutup",
        question: "Apa yang dicetak kode ini?",
        options: [
          "5, lalu 0 false",
          "0 false, lalu 0 false",
          "5, lalu deadlock",
        ],
        why: "Yang masih ada di dalam keluar dulu. Setelah itu channel yang ditutup langsung memberi nol, dan hasil yang kedua bilang nol itu tidak dikirim siapa pun",
      },
      {
        title: "Bertiga di ban berjalan",
        body: "Goroutine itu murah, tapi yang mereka pakai belum tentu. Seribu unduhan sekaligus, dan server di seberang menolakmu. Jadi pekerjakan tiga orang, dan taruh tugasnya di ban berjalan. Itu sebuah channel dengan tiga goroutine yang menelusurinya dengan `range`: tiap tugas sampai ke satu orang saja. Kalau bannya ditutup dan kosong, mereka pulang.",
        code: `jobs := make(chan int)
var wg sync.WaitGroup
for range 3 { // tiga pekerja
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
        title: "Dua sekaligus",
        prompt:
          "Kecilkan semua `photos`, tapi tidak pernah lebih dari dua di saat yang sama. Taruh tiap jawaban di slotnya sendiri di `small`. Enam foto jadi butuh tiga detik",
        cases: ["fotonya ada lima", "tiap foto butuh dua detik"],
        needs:
          "Di sini jawabannya benar, karena goroutine di browser ini bergantian. Di server, dua pekerja bisa membaca nomor yang sama di saat yang sama dan mengecilkan foto yang sama. Bagikan slotnya lewat channel, atau kunci penghitungnya",
        hints: [
          "Apa yang ditaruh di ban berjalan? Pekerjanya harus tahu itu foto yang mana, dan slot mana yang diisi",
          "Nomor slotnya cukup untuk keduanya. Mulai dulu pekerjanya, baru taruh nomor di bannya",
          "Dua kali wg.Go dengan for i := range slots { small[i] = shrink(photos[i]) }. Lalu kirim tiap i, close(slots), dan wg.Wait()",
        ],
      },
      {
        title: "Tambah saja buffer-nya",
        question:
          "Sebuah program kadang macet. Seorang rekan setim mengubah `make(chan Job)` jadi `make(chan Job, 1000)`, dan masalahnya kelihatan hilang. Apa pendapatmu?",
        sample:
          "Itu menyembunyikan masalahnya. Di suatu tempat ada goroutine yang mengirim dan tidak ada yang menerima lagi, mungkin karena pekerjanya berhenti setelah sebuah error. Dengan tempat untuk 1.000 tugas, butuh waktu lebih lama sampai pengirimnya macet, jadi itu akan terjadi di hari yang ramai dan bukan di laptop kita. Aku akan mencari siapa yang seharusnya menerima dan kenapa dia tidak menerima. Buffer cocok untuk lonjakan sebentar, kalau kita bisa menjelaskan kenapa ukurannya cukup.",
      },
    ],
  },
  select: {
    title: "Siapa yang datang duluan",
    summary: "Tunggu lebih dari satu hal di saat yang sama",
    blocks: [
      {
        title: "Mengawasi dua kapal",
        body: "Kamu menunggu dua kapal. Kalau cuma menunggu yang pertama, yang kedua terlewat. `select` menunggu semua case-nya, dan mengambil yang siap duluan. Kalau dua-duanya bisa, dia memilih secara acak. Jam juga sebuah channel: `time.After` memberimu channel yang mengirim sesuatu setelah beberapa waktu. Jadi batas waktu itu cuma satu case tambahan.",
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
        title: "Dua detik dan tidak lebih",
        prompt:
          "Cetak jawaban yang keluar dari `ch`. Kalau setelah 2 detik belum ada, cetak `too slow`",
        cases: [
          "jawabannya datang setelah 1 detik",
          "jawabannya datang setelah 3 detik",
        ],
        hints: [
          "Kamu menunggu dua hal: sebuah jawaban, dan habisnya kesabaranmu",
          "time.After memberi sebuah channel. Masing-masing dari keduanya mendapat case sendiri",
          'select dengan case weather := <-ch: yang mencetaknya, dan case <-time.After(2 * time.Second): yang mencetak "too slow"',
        ],
      },
      {
        title: "Dengan default",
        question:
          "Belum ada yang mengirim apa-apa. Apa yang dilakukan select di sini?",
        options: [
          "Dia menunggu, lalu mencetak pesan pertama",
          "Dia mencetak no mail, dan langsung lanjut",
          "Dia mencetak no mail setelah beberapa saat",
        ],
        why: "default artinya: kalau sekarang tidak ada yang bisa jalan, jangan menunggu. Di dalam loop yang tidak punya pekerjaan lain, itu membuat komputer sibuk percuma, jadi kebanyakan select tidak memakainya",
      },
      {
        title: "Mirror yang lebih cepat",
        prompt:
          "Dua mirror punya file yang sama. Tulis `fastest`, yang meminta ke keduanya bersamaan lewat `get` dan mengembalikan jawaban pertama. Yang lebih lambat juga harus bisa selesai, dan tidak tersangkut selamanya",
        cases: ["yang pertama lebih cepat"],
        needs:
          "Di sini jalan, tapi dua goroutine yang memakai satu variabel bersama itu race. Biarkan mereka menyerahkan jawabannya lewat channel",
        hints: [
          "Keduanya mengirim, dan kamu cuma mengambil satu. Di mana yang satunya menaruh jawabannya?",
          "Beri channel-nya rak yang cukup untuk semua. Jadi tidak ada yang menunggu tangan yang tidak pernah datang",
          "ch := make(chan string, 2). Mulai dua goroutine yang mengirim get(a) dan get(b) ke situ, dan return <-ch",
        ],
      },
    ],
  },
  context: {
    title: "Berhenti semuanya",
    summary: "Batalkan pekerjaan yang tidak ditunggu siapa pun lagi",
    blocks: [
      {
        title: "Klakson di atas pelabuhan",
        body: "Seorang pengunjung menutup halaman. Server masih menanyakan harga ke tiga toko, padahal tidak ada yang akan membacanya. `context.Context` adalah klakson yang menyuruh semua berhenti. Kamu meneruskannya, sebagai nilai pertama. `ctx.Done()` adalah channel yang tertutup saat klaksonnya berbunyi, dan `ctx.Err()` bilang kenapa. Tidak ada yang dihentikan paksa: yang bekerja harus ikut mendengarkan.",
        code: `func fish(ctx context.Context) error {
	select {
	case <-time.After(time.Hour): // pekerjaannya
		return nil
	case <-ctx.Done(): // klaksonnya
		return ctx.Err()
	}
}

func main() {
	// Kalau angkanya ada di n: time.Duration(n) * time.Second.
	// Background tidak pernah berbunyi. Yang ini berbunyi setelah 2 detik, atau
	// saat kamu memanggil cancel. Selalu defer, atau jamnya jalan terus.
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	fmt.Println(fish(ctx)) // context deadline exceeded
}`,
      },
      {
        title: "Dengarkan klaksonnya",
        prompt:
          "Tulis `cook`. Dia butuh `minutes` menit untuk memasak sesuatu dan mengembalikan `nil`. Kalau `ctx` selesai lebih dulu, dia langsung berhenti dan mengembalikan alasannya",
        cases: [
          "ada yang membatalkannya",
          "ada yang menghitung siapa yang masih memasak",
        ],
        hints: [
          "Dua hal bisa mengakhiri ini: masakannya matang, atau klaksonnya berbunyi",
          "Keduanya channel. Dan sejumlah menit jadi waktu dengan time.Duration(minutes) * time.Minute",
          "select dengan case <-time.After(...) yang return nil, dan case <-ctx.Done() yang return ctx.Err()",
        ],
      },
      {
        title: "Tidak lebih dari sedetik",
        prompt:
          "`load` bisa lama sekali. Tulis `quick`, yang memberinya paling lama satu detik, dan juga berhenti lebih awal kalau `ctx` miliknya sendiri selesai. Dia mengembalikan apa yang dikembalikan `load`",
        cases: [
          "pengunjungnya sudah pergi",
          "ada yang melihat apakah jamnya sudah dikembalikan",
        ],
        needs:
          "Jalan, tapi jamnya terus berputar setelah jawabannya ada. Ambil cancel sebagai hasil kedua, dan tulis defer cancel() di belakangnya",
        hints: [
          "load sudah mendengarkan. Dia cuma butuh klakson yang berbunyi setelah sedetik",
          "Buat context barunya dari yang kamu terima, bukan dari Background. Jadi keduanya bisa menghentikannya",
          "ctx, cancel := context.WithTimeout(ctx, time.Second), lalu defer cancel(), dan return load(ctx, page)",
        ],
      },
      {
        title: "Berhenti atau tidak",
        question: "Klaksonnya berbunyi. Goroutine mana yang segera berhenti?",
        groups: ["Berhenti", "Jalan terus"],
        items: [
          {
            text: "Dia punya ctx, dan mengolah sejuta baris tanpa pernah meliriknya",
            why: "Punya klakson tidak sama dengan mendengarkannya. Dia harus sesekali bertanya ke ctx.Err()",
          },
          {
            text: "Dia menunggu di select yang punya case untuk ctx.Done()",
            why: "Channel itu tertutup saat klaksonnya berbunyi, dan case-nya jadi bisa jalan",
          },
          {
            text: "Dia mengirim jawabannya ke channel tanpa rak, dan tidak ada yang membacanya lagi",
            why: "Dia berdiri di sana dengan tangan penuh sampai programnya selesai, dan itu kebocoran",
          },
          {
            text: "Dia meminta sebuah halaman web, dengan request yang dibuat memakai ctx ini",
            why: "net/http yang mendengarkan untukmu, dan memutus request-nya",
          },
          {
            text: "Dia mendapat context.Background() dari yang memulainya",
            why: "Yang itu tidak pernah selesai. Dia tidak terhubung ke klakson pengunjung ini",
          },
        ],
        hint: "Apakah dia punya ctx ini, dan apakah dia memperhatikannya?",
      },
    ],
  },
  tests: {
    title: "Biar Go yang memeriksa",
    summary: "Tulis test yang menemukan kesalahannya",
    blocks: [
      {
        title: "Tabel berisi contoh",
        body: "Test adalah bagian dari Go. Taruh di file yang berakhiran `_test.go`, beri nama `TestSomething`, dan `go test` menjalankannya. Tidak ada `expect`: kamu menulis `if`, dan `t.Errorf` menyebutkan apa yang kamu dapat dan apa yang kamu mau. Kalau contohnya banyak, taruh di tabel, masing-masing dengan nama untuk `t.Run`. Jadi kalau gagal, kamu tahu yang mana.",
      },
      {
        title: "Potongan lima",
        prompt:
          "Satu cangkir harganya 3, dan mulai 10 cangkir kamu dapat potongan 5. Tulis test untuk `Total` yang gagal kalau ada yang salah hitung, juga tepat di batasnya",
        copies: [
          "10 cangkir belum dapat potongan",
          "9 cangkir sudah dapat potongan 5",
          "Tiap cangkir harganya 2",
          "Tidak ada yang pernah dapat potongan",
          "Ditulis dengan cara lain",
        ],
        hints: [
          "Hitung sendiri berapa harga beberapa jumlah cangkir",
          "Kesalahan suka bersembunyi di batasnya. Dua jumlah cangkir mana yang tepat bersebelahan di situ?",
          "Di func TestTotal(t *testing.T), periksa 1 cangkir dan dua jumlah yang bersebelahan di batasnya. Kalau got tidak sama dengan hitunganmu, panggil t.Errorf dengan keduanya",
        ],
      },
      {
        title: "Error atau Fatal",
        question:
          "t.Errorf dan t.Fatalf sama-sama membuat test gagal. Apa bedanya?",
        options: [
          "Errorf cuma memperingatkan, dan test-nya tetap lolos",
          "Errorf melanjutkan sisa test-nya, dan Fatalf berhenti di situ",
          "Fatalf juga menghentikan semua test lain",
        ],
        why: "Pakai Errorf kalau pemeriksaan berikutnya masih ada artinya, jadi kamu melihat semua yang salah sekaligus. Pakai Fatalf kalau lanjut tidak masuk akal, misalnya setelah error padahal kamu mau sebuah nilai. Dia cuma bisa dipakai di test-nya sendiri, bukan di goroutine yang kamu mulai di situ",
      },
      {
        title: "Tidak ada yang bayar",
        prompt:
          "`Split` menyebutkan berapa yang dibayar tiap orang, dibulatkan ke atas. Kalau orangnya kurang dari 1 dia memberi error, dan selain itu tidak. Tulis test yang gagal kalau salah satu aturan itu dilanggar",
        copies: [
          "10 dibagi 3 jadi 3, jadi tokonya kurang 1",
          "30 dibagi 3 jadi 11, jadi semua orang bayar kelebihan",
          "Dengan 0 orang dia bilang 0 tanpa error",
          "Orang yang sendirian tidak bisa membayar",
          "Ditulis dengan cara lain",
        ],
        hints: [
          "Ada tiga janji di teks itu. Masing-masing butuh contoh yang akan melanggarnya",
          "Pembulatan ke atas baru kelihatan kalau hasil baginya tidak bulat. Dan kalau tidak ada orang, yang kamu periksa adalah error-nya, bukan angkanya",
          "Periksa 30 dibagi 3 (10), 10 dibagi 3 (4), dan 7 dibagi 1 (7), masing-masing tanpa error. Lalu periksa bahwa 0 orang memang memberi error: kalau err == nil, panggil t.Errorf",
        ],
      },
    ],
  },
  handlers: {
    title: "Jawab request dari web",
    summary: "Tulis handler HTTP kecil, lalu coba",
    blocks: [
      {
        title: "Request masuk, jawaban keluar",
        body: "Sebuah web server cuma butuh library bawaan Go. Handler adalah function yang menerima dua hal: `w`, tempat menulis jawabannya, dan `r`, yang diminta pengunjung. Mux memilih handler dari method dan alamatnya, dan `r.PathValue` memberi isi `{ }`-nya. `httptest` mencobanya tanpa jaringan: dia membuat request sendiri dan menangkap jawabannya.",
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
        title: "Ada di menu atau tidak",
        prompt:
          "Tulis handler `price`. Alamatnya berakhir dengan nama barang. Jawab dengan harganya dari `menu`. Kalau tidak ada, pakai `http.Error` dengan `not on the menu` dan `http.StatusNotFound`",
        hints: [
          "Yang ada di dalam { } di alamatnya memberi tahu apa yang harus dicari",
          "Air putih harganya 0 dan ada di menu. Lalu setelah http.Error function-nya harus selesai, atau dia terus menulis",
          'p, ok := menu[r.PathValue("item")]. Kalau !ok: http.Error(w, "not on the menu", http.StatusNotFound) lalu return. Setelah itu, fmt.Fprint(w, p)',
        ],
      },
      {
        title: "Kodenya datang terlambat",
        question: "Status mana yang diterima pengunjung?",
        options: [
          "201, itu yang tertulis di kodenya",
          "Dua-duanya, 200 dulu lalu 201",
          "200",
        ],
        why: "Status adalah hal pertama di sebuah jawaban. Bersama potongan teks pertama, dia berangkat sebagai 200, dan setelah itu tidak bisa diubah lagi. Jadi header dulu, lalu status, lalu teksnya",
      },
      {
        title: "Semuanya di saat yang sama",
        body: "Request datang bersamaan, masing-masing di goroutine sendiri. Jadi yang mereka pakai bersama butuh kunci. `r.Context()` adalah klakson milik pengunjung yang ini: dia berbunyi saat pengunjungnya pergi, jadi teruskan ke pekerjaan yang lambat. Type yang punya method `ServeHTTP` juga sebuah handler, dan dia bisa menyimpan sesuatu di antara dua kunjungan.",
        code: `type Tide struct {
	place string // semua membacanya dan tidak ada yang mengubahnya, jadi tanpa kunci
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
        title: "Dua pengunjung sekaligus",
        prompt:
          "Tulis method `ServeHTTP` untuk `Visits`, supaya dia sendiri bisa jadi handler. Dia menghitung satu lagi, dan menjawab `visitor` dan nomornya. `look()` harus ada di antara membaca dan menulis `n`, dan banyak request datang bersamaan. Kuncinya sudah ada, `mu`",
        cases: ["look() melihat apakah ada yang memegang kunci"],
        needs:
          "Di sini jalan, tapi kamu membaca n setelah mengembalikan kuncinya. Di server, orang lain bisa sudah mengubahnya. Simpan angkanya di variabelmu sendiri",
        hints: [
          "Ini kasir yang tadi, dengan pengunjung sebagai ganti jumlah uang",
          "Ambil kuncinya sebelum membaca n, dan kembalikan setelah menulisnya. Simpan angka barunya di variabelmu sendiri, supaya kamu tidak membaca v.n tanpa kunci",
          'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request). Lock, n := v.n + 1, look(), v.n = n, Unlock, dan fmt.Fprintf(w, "visitor %d", n)',
        ],
      },
    ],
  },
  json: {
    title: "Bicara JSON",
    summary: "Kirim JSON, dan periksa yang datang",
    blocks: [
      {
        title: "Keluar sebagai JSON",
        body: "Aplikasi bicara ke server dengan JSON, dan `encoding/json` mengubah struct jadi JSON. Dia cuma melihat nama yang diawali huruf besar, karena yang lain milik package-mu sendiri. Tag di belakang sebuah tempat menentukan namanya di JSON. Isi header-nya dulu: begitu teks pertama ditulis, header sudah berangkat dan kamu terlambat.",
        code: `type Boat struct {
	Name string \`json:"name"\`
	Fuel int    \`json:"fuel"\`
	code int    // tetap di dalam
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
        title: "Yang diterima aplikasinya",
        question: "Apa yang dicetak kode ini?",
        options: [
          '{"Title":"Dune","pages":412}',
          '{"Title":"Dune"}',
          "Error, karena tidak ada tag",
        ],
        why: "pages diawali huruf kecil, jadi package json tidak bisa melihatnya. Dia melewatkannya tanpa bilang apa-apa. Tanpa tag, Title memakai namanya sendiri",
      },
      {
        title: "Jawaban dalam JSON",
        prompt:
          "Tulis handler `list`. Dia menjawab dengan semua `books` sebagai JSON. Isi dulu header `Content-Type` dengan `application/json`",
        cases: ["bukunya cuma satu"],
        hints: [
          "Ini langkah bacaan tadi, dengan daftar sebagai ganti satu perahu. Urutannya penting",
          "Header-nya ada di w.Header(), semacam map yang punya Set. Semuanya harus sudah ada sebelum teks pertama berangkat",
          'w.Header().Set("Content-Type", "application/json"), lalu json.NewEncoder(w).Encode(books). Kalau hasilnya error, catat di log',
        ],
      },
      {
        title: "Dan masuk lagi",
        body: "Yang dikirim pengunjung ada di `r.Body`. `Decode(&ask)` menaruhnya di struct-mu, dengan `&` karena dia harus mengubah punyamu. Kamu mendapat error kalau isinya tidak diawali JSON, atau kalau ada teks di tempat angka. Tapi tempat yang tidak dikirim tetap nol, jadi periksa itu sendiri. Untuk pertanyaan yang salah, jawabannya 400.",
      },
      {
        title: "Buku baru",
        prompt:
          "Tulis handler `add`. Dia membaca sebuah `Book` dari body, menaruhnya di `books`, dan menjawab dengan status `http.StatusCreated`. Kalau isinya bukan JSON, atau judulnya kosong, dia menjawab dengan `http.StatusBadRequest` dan tidak menambahkan apa-apa. `mu` menjaga `books`",
        cases: ["halamannya berupa teks"],
        needs:
          "Jalan, tapi dua pengunjung bisa menambahkan buku di saat yang sama, lalu satu hilang. Ambil kuncinya sebelum menyentuh books, dan kembalikan setelahnya",
        hints: [
          "Ada tiga akhir: bukan JSON, tidak ada judul, atau semuanya beres. Setelah dua yang pertama, function-nya harus berhenti",
          "Decode ke var b Book, dengan &b. Baru setelah itu kamu bisa melihat b.Title. Kuncinya dipasang di mana, di sekeliling semuanya atau cuma di sekeliling books?",
          "Setelah kedua pemeriksaan: mu.Lock(), books = append(books, b), mu.Unlock(), dan w.WriteHeader(http.StatusCreated)",
        ],
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Pemantau harga",
    summary: "Tanya semua toko sekaligus, dan jangan menunggu kelamaan",
    blocks: [
      {
        title: "Sebelum ferinya berangkat",
        body: "Para penumpang ingin tahu toko mana yang paling murah sebelum ferinya berangkat. Jadi programmu bertanya ke semua toko bersamaan. Ada yang lambat, satu tidak pernah menjawab, dan satu sudah tutup tahun lalu. Jawabannya tetap harus ada dalam beberapa detik, dengan yang sudah diketahui saat itu. Setelah itu dipasang di web, untuk semua orang di ruang tunggu.",
      },
      {
        title: "Satu toko, tiga detik",
        prompt:
          "Tulis `ask`. Dia menerima `ctx` dan nama sebuah toko, lalu mengembalikan harga dari `fetch`. Dia menunggu paling lama 3 detik, atau lebih pendek kalau `ctx` selesai. Kalau ada error, taruh nama toko dan titik dua di depannya, dan `errors.Is` tetap harus bisa menemukan error aslinya",
        cases: [
          "penumpangnya pergi",
          "ada yang melihat apakah jamnya sudah dikembalikan",
        ],
        needs:
          "Jalan, tapi jamnya terus berputar setelah jawabannya ada. Ambil cancel sebagai hasil kedua, dan tulis defer cancel() di belakangnya",
        hints: [
          "fetch sudah mendengarkan sebuah context. Dia cuma butuh yang selesai setelah 3 detik",
          "Buat dari ctx yang kamu terima, dan jangan lupa melepaskannya. Tanda apa di fmt.Errorf yang menyimpan error pertamanya di dalam?",
          'ctx, cancel := context.WithTimeout(ctx, 3*time.Second), defer cancel(), dan price, err := fetch(ctx, shop). Kalau err != nil, return 0, fmt.Errorf("%s: %w", shop, err)',
        ],
      },
      {
        title: "Semuanya sekaligus",
        prompt:
          "Tulis `askAll`. Dia bertanya ke semua toko bersamaan lewat `ask`, dan mengembalikan map dari nama toko ke harganya. Toko yang memberi error tidak diikutkan",
        cases: [
          "tidak ada toko, atau cuma yang cepat",
          "penumpangnya sudah pergi",
        ],
        needs:
          "Jawabannya benar di sini, karena goroutine di browser ini bergantian. Di server, banyak goroutine yang menulis di satu map tanpa kunci yang sama bisa menghentikan programnya dengan: concurrent map writes. Pakai satu kunci bersama, atau kirim harganya lewat channel",
        hints: [
          "Tiap toko mendapat goroutine, dan kamu menunggu semuanya. Apa yang mereka pakai bersama?",
          "Dua goroutine di satu map itu race, juga kalau namanya berbeda. Kunci map-nya, atau biarkan masing-masing mengirim jawabannya lewat channel",
          "Untuk tiap toko: wg.Go(func() { ... }) dengan price, err := ask(ctx, shop). Kalau err != nil, return. Lalu mu.Lock(), defer mu.Unlock(), prices[shop] = price. Setelah loop wg.Wait()",
        ],
      },
      {
        title: "Tampil di web",
        prompt:
          'Tulis handler `cheapest`. Tokonya ada di query: `r.URL.Query()["shop"]` adalah sebuah daftar. Jawab dengan nama toko termurah dan harganya, seperti `south 25`. Kalau tidak ada harga sama sekali, jawab `no prices` dengan `http.StatusBadGateway`. Kalau pengunjungnya pergi, programmu harus berhenti bertanya. Yang sungguhan juga membatasi berapa toko yang boleh disebut satu request, tapi itu tidak dibahas di sini',
        cases: [
          "ada toko yang tidak pernah menjawab, atau tidak ada yang ditanya",
        ],
        hints: [
          "Ada tiga bagian: ambil harganya, cari yang terendah, dan tulis jawabannya",
          "Request-nya membawa klaksonnya sendiri: r.Context(). Lalu mulai tanpa toko terbaik, supaya map kosong gampang dikenali",
          'Telusuri askAll(r.Context(), r.URL.Query()["shop"]) dan ingat yang terendah. Tidak ketemu: http.Error(w, "no prices", http.StatusBadGateway) lalu return. Kalau ada, fmt.Fprintf(w, "%s %d", best, lowest)',
        ],
      },
      {
        title: "Server yang makin penuh",
        question:
          "Tim lain menulis ini untuk tugas yang sama. Kodenya jalan, tapi setelah seminggu server mereka kehabisan memori, selalu setelah hari-hari ketika tokonya lambat. Apa yang salah, dan bagaimana kamu memperbaikinya?",
        sample:
          "Kalau sebuah toko butuh lebih dari 3 detik, price sudah kembali, dan tidak ada yang akan mengambil dari ch lagi. Goroutine-nya menyelesaikan fetch-nya, mengulurkan jawabannya, dan menunggu selamanya. Itu satu goroutine bocor untuk tiap toko yang lambat, dan dalam seminggu memorinya penuh. Dengan make(chan int, 1) dia bisa menaruh jawabannya lalu pulang. Lebih baik lagi, beri slowFetch sebuah ctx dengan batas waktu, jadi request-nya sendiri diputus dan kita tidak butuh goroutine tambahan itu.",
      },
    ],
  },
}
