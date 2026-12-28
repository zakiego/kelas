import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./javascript-advanced"
import { intermediate } from "./javascript-intermediate"

export const javascript: LessonTexts["paths"]["javascript"] = {
  title: "Belajar JavaScript",
  summary:
    "Belajar menulis kode dari nol, dan langsung menjalankannya di browser",
  levels: {
    basic: {
      goal: "menulis program kecil yang menjumlahkan belanjaan, memotong diskon, dan mencetak struknya",
    },
    intermediate: {
      goal: "memuat data dari server yang lambat, mengubahnya jadi yang dibutuhkan halaman, dan tetap jalan kalau sebagian gagal",
      needs: "JavaScript Dasar",
    },
    advanced: {
      goal: "menjelaskan kenapa kode lambat, memakai makin banyak memori, atau jalan dengan urutan yang tidak disangka, lalu memperbaikinya",
      needs: "JavaScript Menengah",
    },
  },
  lessons: {
    values: {
      title: "Nilai",
      summary: "Mencetak angka dan teks, dan menghitung dengan kode",
      blocks: [
        {
          title: "Mencetak angka dan teks",
          body: 'Kode adalah daftar perintah untuk komputer. Perintahnya dijalankan baris demi baris, dari atas ke bawah. Yang diolah oleh kode disebut nilai. Di sini ada dua jenis: angka, misalnya `42`, dan teks, misalnya `"hello"`.\n\nTeks ditulis di antara tanda kutip, supaya komputer tahu di mana awal dan akhirnya. Teks di dalam kode disebut string. Angka ditulis tanpa kutip dan bisa dihitung: `+` untuk menambah, `*` untuk mengalikan.\n\n`console.log` menampilkan nilai di dalam kurungnya ke layar. Ini disebut mencetak. Di baris ketiga, komputer menghitung `2 + 3` dulu, lalu mencetak 5. Tulisan setelah `//` disebut komentar, yaitu catatan untuk orang yang diabaikan komputer. Di sini komentarnya menunjukkan apa yang dicetak baris itu.',
        },
        {
          title: "Cetak sebuah kata dan hasil hitungan",
          prompt:
            "Kamu jalan kaki 4 km hari Senin dan 7 km hari Selasa. Cetak teks `Total` di baris pertama, lalu jumlah kilometernya di baris kedua. Biarkan kode yang menjumlahkan kedua angka itu",
          needs: "11 memang benar, tapi biarkan kode yang menjumlahkan 4 dan 7",
          hints: [
            "Ada dua hal yang dicetak: sebuah kata dan sebuah angka. Mana yang string?",
            "Lihat lagi langkah bacaan tadi. Di sana ada baris yang mencetak teks, dan ada baris yang mencetak hasil hitungan",
            "Kamu butuh dua baris console.log. Teksnya ditulis di antara kutip, hitungannya tanpa kutip",
          ],
        },
        {
          title: "Membedakan teks dan angka",
          question: "Mana yang string?",
          options: ["42", '"42"', "4 + 2"],
          why: '"42" ada di antara kutip, jadi untuk komputer itu teks, walaupun isinya cuma angka. 42 tanpa kutip itu angka, dan 4 + 2 itu hitungan dengan dua angka',
        },
      ],
    },
    variables: {
      title: "Variabel",
      summary: "Menyimpan nilai dengan sebuah nama, supaya bisa dipakai lagi",
      blocks: [
        {
          title: "Variabel menyimpan nilai dengan sebuah nama",
          body: "Program sering butuh nilai yang sama lagi nanti, misalnya skor di sebuah game. Variabel menyimpan nilai dengan sebuah nama. Cara membuatnya: tulis `const` atau `let`, lalu namanya, tanda sama dengan, dan nilainya.\n\nDengan `let`, variabelnya bisa kamu beri nilai baru nanti. Di kode ini `score` mulai dari 0, lalu `score = 10` menggantinya jadi 10. `let` cuma ditulis waktu pertama kali. Variabel yang dibuat dengan `const` selalu memegang nilai pertamanya. Kalau diberi nilai baru, hasilnya error.\n\nDi gambar ini, tiap kotak adalah satu variabel: `name` dibuat dengan `const`, dan `age` dengan `let`. Coba ganti isi keduanya. Di baris terakhir kodenya, tanda koma membuat `console.log` mencetak dua nilai bersebelahan.",
        },
        {
          title: "Buat variabel yang nilainya bisa berubah",
          prompt:
            "Di sebuah game, pemain mulai dengan 3 nyawa. Buat variabel `lives` dengan nilai itu. Baris berikutnya, `lives = lives - 1`, mengurangi satu nyawa dan menyimpan hasilnya di `lives`",
          cases: ["game-nya mengurangi 2 nyawa"],
          hints: [
            "Ada dua kata untuk membuat variabel. Bedanya ada di apa yang boleh terjadi pada nilainya nanti",
            "Baris berikutnya memberi lives nilai baru. Kata mana yang membolehkan itu?",
            "Tulis kata itu, nama lives, tanda sama dengan, dan angka 3. Katanya bukan const, karena nilainya berubah",
          ],
        },
        {
          title: "Tambahkan poin ke skor",
          prompt:
            "Pemain menemukan koin dan dapat 5 poin. Tambahkan ke `score`. Hasilnya harus benar untuk nilai `score` berapa pun sebelumnya",
          cases: ["score mulai dari 40"],
          hints: [
            "Variabel score sudah ada, jadi kamu tidak membuat yang baru. Kamu cuma memberinya nilai lain",
            "Nilai barunya bergantung pada nilai lama. Jadi score boleh ditulis di kedua sisi tanda sama dengan, seperti lives di soal sebelumnya",
            "Tulis score, tanda sama dengan, lalu score ditambah 5",
          ],
        },
        {
          title: "Nilai baru untuk age",
          question: "Apa yang terjadi kalau kode ini dijalankan?",
          options: ["age jadi 31", "Tidak terjadi apa-apa", "Error"],
          why: "`age` dibuat dengan `const`, jadi tidak bisa diberi nilai baru. Baris kedua menghentikan programnya dengan error. Kalau nilainya perlu berubah nanti, buat variabelnya dengan `let`",
        },
      ],
    },
    strings: {
      title: "String",
      summary: "Memasukkan nilai ke dalam teks, dan menghitung karakternya",
      blocks: [
        {
          title: "Memasukkan nilai ke dalam teks",
          body: "Sering kali sebuah teks perlu berisi nilai, misalnya sapaan dengan nama seseorang. Untuk itu ada template string. Teksnya ditulis di antara backtick, bukan tanda kutip biasa. Backtick adalah kutip miring yang di banyak keyboard ada di sebelah angka 1.\n\nDi dalam template string, `${}` menandai tempat untuk sebuah nilai, dan nama variabelnya ditulis di antara kurung kurawalnya. Di kode ini `${name}` diganti jadi Ana, jadi yang dicetak Hi, Ana! Ini cuma berlaku di antara backtick. Di antara kutip biasa, `${name}` dicetak persis seperti yang kamu ketik.\n\n`.length` setelah sebuah string memberi jumlah karakternya. Spasi juga dihitung. `name.length` hasilnya 3, karena Ana terdiri dari tiga huruf. Hasilnya berupa angka, jadi bisa dihitung lagi.",
        },
        {
          title: "Cetak cuaca dalam satu kalimat",
          prompt:
            "Cetak kalimat tentang cuaca, dengan nilai `city` dan `temp` di dalamnya. Kalimatnya harus tetap benar kalau kota atau suhunya berubah",
          cases: ["di Malang suhunya 19 derajat"],
          hints: [
            "Yang berubah cuma kota dan angkanya. Kata-kata lain di kalimat itu selalu sama",
            "Di langkah bacaan, sebuah variabel dimasukkan ke dalam teks. Kalimat ini butuh itu dua kali",
            "Apit seluruh kalimatnya dengan backtick. Di tempat kota dan angkanya, tulis variabelnya di antara ${ dan }",
          ],
        },
        {
          title: "Hitung huruf nama lengkap",
          prompt:
            "Nama seseorang disimpan di dua variabel, `first` dan `last`. Cetak satu angka: jumlah huruf kedua nama itu kalau digabung",
          cases: ["namanya Budi Santoso"],
          hints: [
            "Dari sebuah string kamu bisa tahu jumlah karakternya",
            "Cari jumlah huruf tiap nama, lalu jumlahkan kedua angkanya",
            "first.length itu angka pertama. Di dalam console.log, tambahkan panjang last",
          ],
        },
        {
          title: "Menjumlahkan angka atau menyambung teks",
          prompt:
            "`+` menjumlahkan dua angka. Kalau salah satunya teks, `+` menyambung keduanya jadi satu teks yang lebih panjang. Isi nilainya, dan apit teks dengan tanda kutip",
          asks: [
            "`age` itu angka, dan 1 juga. Jadi `+` menjumlahkan keduanya",
            "`word` diapit tanda kutip, jadi isinya teks. Di sini `+` tidak menjumlahkan: angka 1 ditaruh di belakang teks yang sudah ada",
            "`.length` menghitung jumlah karakter di teks. Lihat isi `word` sekarang, tanpa tanda kutipnya. Hasilnya angka",
          ],
        },
      ],
    },
    decisions: {
      title: "Keputusan dengan if",
      summary: "Menjalankan kode cuma kalau syaratnya benar",
      blocks: [
        {
          title: "if menjalankan kode cuma kalau syaratnya benar",
          body: "Dengan `if`, kamu menentukan kode mana yang jalan. Syaratnya ditulis di dalam tanda kurung, dan kode yang bergantung pada syarat itu di dalam kurung kurawal `{ }`. Kalau isinya cuma satu baris, kurung kurawalnya boleh tidak ditulis.\n\nSyarat sering membandingkan dua nilai. `===` mengecek apakah keduanya sama, `>=` apakah yang pertama sama besar atau lebih besar, dan `<` apakah yang pertama lebih kecil.\n\nKalau syaratnya benar, cuma kode setelah `if` yang jalan. Kalau tidak, komputer mengecek syarat berikutnya, setelah `else if`. Kalau tidak ada yang benar, yang jalan kode setelah `else`. `else if` dan `else` boleh tidak ada.\n\nDi kode ini 20 >= 18 benar, jadi yang dicetak Welcome dan sisanya diabaikan. Kalau `age` 15, yang dicetak Bring a parent, dan kalau 10, Too young.",
        },
        {
          title: "Cetak pesan kalau stoknya habis",
          prompt:
            "`stock` adalah sisa barang di toko. Cetak `Sold out` kalau sudah tidak ada sisanya. Kalau masih ada, jangan cetak apa-apa",
          cases: ["stock-nya 4"],
          hints: [
            "Pesannya tidak selalu dicetak. Itu bergantung pada apa?",
            "Habis artinya stock sama dengan satu angka tertentu. Tanda mana yang mengecek apakah dua nilai sama?",
            "Tulis if yang membandingkan stock dengan 0, lalu cetak pesannya di dalamnya. Tidak perlu else",
          ],
        },
        {
          title: "Lulus atau mengulang tes",
          prompt:
            "Dengan `score` 70 atau lebih, kamu lulus tes. Cetak `Pass` untuk nilai seperti itu, dan `Retry` untuk semua nilai di bawahnya",
          cases: ["score-nya 69", "score-nya 95"],
          hints: [
            "Ada dua kata yang mungkin, dan score menentukan mana yang dicetak",
            "Yang nilainya pas 70 juga lulus. Perbandingan mana yang juga benar untuk 70?",
            "Pakai if dengan score >= 70 dan cetak Pass di dalamnya. Cetak kata yang satunya di else",
          ],
        },
        {
          title: "Bagian mana yang jalan",
          question: "Apa yang dicetak kode ini?",
          options: ["yes", "Tidak ada", "no"],
          why: "`x` isinya 3, jadi `x === 5` tidak benar. Kode setelah `if` diabaikan, dan yang jalan kode setelah `else`, yang mencetak no. Kalau ada `else`, salah satu dari kedua bagian itu pasti jalan",
        },
      ],
    },
    arrays: {
      title: "Array",
      summary: "Menyimpan banyak nilai dalam satu daftar",
      blocks: [
        {
          title: "Array adalah daftar nilai yang bernomor",
          body: 'Array menyimpan banyak nilai secara berurutan dengan satu nama. Nilainya ditulis di dalam kurung siku dan dipisahkan koma. Satu nilai di dalamnya disebut item, dan tiap item menempati satu slot bernomor. Nomor itu disebut index. Hitungannya mulai dari 0, jadi item pertama punya index 0.\n\n`fruits[0]` membaca item dengan index 0, yaitu apple. `fruits.push("mango")` menambah satu item di ujung. `fruits.length` adalah jumlah itemnya, jadi setelah push hasilnya 3.\n\n`fruits` tetap bisa ditambah walaupun dibuat dengan `const`. Kata itu cuma berarti `fruits` selalu array yang sama. Isi array-nya boleh berubah.\n\nDi gambar ini, raknya adalah array dan tiap barang di rak adalah satu item.',
        },
        {
          title: "Baca item lewat index-nya",
          question: "Apa yang dicetak kode ini?",
          options: ["green", "red", "blue"],
          why: "Index mulai dari 0. Jadi red punya index 0, green index 1, dan blue index 2. Banyak yang mengira jawabannya red, karena item pertama dihitung sebagai 1",
        },
        {
          title: "Tambahkan orang ke antrean",
          prompt:
            '`queue` berisi nama orang yang sedang antre, dan yang pertama dilayani duluan. Citra ikut antre di belakang semua orang. Ubah `queue` supaya `"Citra"` ada di dalamnya, di tempat yang benar',
          cases: ["antreannya masih kosong"],
          hints: [
            "Antreannya sebuah array, dan array masih bisa ditambah setelah dibuat",
            "Di langkah bacaan, mango ditambahkan di belakang buah yang lain. Lakukan hal yang sama di sini",
            "Tulis queue, titik, dan push, dengan namanya sebagai string di dalam kurung",
          ],
        },
        {
          title: "Cetak nama terakhir dari daftar apa pun",
          prompt:
            "Cetak nama terakhir di `names`. Hasilnya harus benar berapa pun panjang daftarnya, asalkan ada minimal satu nama",
          cases: ["ada 5 nama", "cuma ada 1 nama"],
          hints: [
            "Hitungannya mulai dari 0. Jadi kalau ada 3 nama, berapa index item terakhirnya? Kalau ada 5?",
            "Index terakhir selalu satu lebih kecil dari jumlah namanya, dan kamu tahu cara mendapat jumlah itu",
            "Di dalam kurung siku kamu juga boleh menulis hitungan. Pakai names.length di situ",
          ],
        },
      ],
    },
    loops: {
      title: "Loop",
      summary: "Menjalankan kode yang sama untuk setiap item di array",
      blocks: [
        {
          title: "Loop menjalankan kode yang sama untuk setiap item",
          body: "Sering kali kamu mau melakukan hal yang sama pada setiap item di array, misalnya mencetaknya. Bisa saja kamu menulis satu baris untuk tiap item, tapi kamu harus tahu dulu jumlahnya. Loop menjalankan kode yang sama berulang kali untuk setiap item, berapa pun jumlahnya.\n\n`for...of` menelusuri array dari item pertama sampai terakhir. Setiap kali kode di dalam kurung kurawal jalan, itu disebut satu putaran. Di putaran pertama `fruit` berisi apple, jadi itu yang dicetak. Di putaran kedua isinya banana. Setelah itu itemnya habis, jadi loop-nya berhenti.\n\nNama sebelum `of` kamu pilih sendiri. Di tiap putaran itu variabel baru, jadi boleh pakai `const`. Setelah `of` ada array-nya, atau variabel yang berisi array.",
        },
        {
          title: "Sapa semua tamu",
          prompt:
            "Cetak sapaan untuk setiap nama di `guests`, masing-masing di barisnya sendiri, seperti `Hi, Ana`. Hasilnya harus benar berapa pun jumlah tamunya",
          cases: ["yang datang Citra, Dodi, dan Eka"],
          hints: [
            "Semua tamu dapat baris yang sama, yang beda cuma namanya. Jadi satu baris kode harus jalan satu kali untuk tiap tamu",
            "Telusuri guests dengan for...of. Di setiap putaran, variabel yang kamu beri nama di situ berisi satu tamu",
            "Telusuri guests. Di dalam loop, cetak template string berisi Hi, koma, dan nama di putaran itu",
          ],
        },
        {
          title: "Menjumlahkan di dalam loop",
          prompt:
            "Kode ini menjumlahkan harga di keranjang. Jalankan baris demi baris dan isi nilainya",
          asks: [
            "Sisi kanan dihitung dulu: `total` yang lama ditambah `price`. Di sini `total` masih 0",
            "Tiap putaran, `price` berisi item array berikutnya. Ini putaran kedua",
            "`total` masih menyimpan nilai dari putaran sebelumnya. Baris ini menambahkan `price` ke situ, lalu menyimpan hasilnya",
            "Barisnya melakukan hal yang sama tiap putaran: `total` yang lama ditambah `price` di putaran ini",
          ],
        },
        {
          title: "Hitung nilai yang lulus",
          prompt:
            "Nilai 70 atau lebih berarti lulus. Hitung ada berapa nilai di `scores` yang lulus, supaya `passed` berisi jumlah itu waktu dicetak di baris terakhir",
          cases: ["semuanya lulus", "tidak ada yang lulus"],
          hints: [
            "Di sini nilainya tidak dijumlahkan, tapi dihitung ada berapa. Untuk nilai yang mana hitungannya bertambah?",
            "Lihat tiap nilai dengan loop, dan cek nilainya dengan if di dalam loop itu",
            "Telusuri scores. Kalau nilai di putaran itu 70 atau lebih, tambah passed dengan 1",
          ],
        },
      ],
    },
    functions: {
      title: "Function",
      summary:
        "Memberi nama pada potongan kode, lalu menjalankannya sesering yang kamu mau",
      blocks: [
        {
          title: "Function adalah kode yang bisa dijalankan lewat namanya",
          body: "Function adalah potongan kode yang punya nama. Kamu menulisnya sekali, lalu bisa menjalankannya berkali-kali dengan nilai yang berbeda. Menjalankannya disebut memanggil function.\n\nDi kode ini, `function add(a, b)` membuat function bernama `add`. Nama di dalam kurungnya disebut parameter, yaitu variabel yang baru dapat nilai waktu function-nya dipanggil. Di `add(2, 3)`, `a` berisi 2 dan `b` berisi 3.\n\n`return` mengembalikan nilai ke tempat function itu dipanggil. Jadi `add(2, 3)` menjadi 5, dan `console.log` mencetaknya. `add(10, 1)` menjalankan kode yang sama dan mengembalikan 11.\n\n`return` juga mengakhiri function. Setelah sebuah `return` jalan, baris di bawahnya di function itu tidak dijalankan.",
        },
        {
          title: "Kembalikan luas persegi panjang",
          prompt:
            "`area` menerima `width` (lebar) dan `height` (tinggi) sebuah persegi panjang. Tulis isi function-nya, supaya mengembalikan luasnya",
          cases: ["dipanggil dengan 5 dan 2"],
          hints: [
            "Baris terakhir sudah mencetak hasil dari area. Jadi function-nya sendiri tidak mencetak, tapi mengembalikan",
            "Luas persegi panjang didapat dengan mengalikan kedua sisinya. Kedua sisi itu parameter, jadi namanya sudah ada",
            "Tulis return, lalu width dikali height",
          ],
        },
        {
          title: "Dua harga tiket",
          prompt:
            "Anak di bawah 12 tahun membayar 20 untuk satu tiket, dan yang lain membayar 50. Tulis isi `ticket`, supaya mengembalikan harga untuk `age` itu",
          cases: ["umurnya pas 12", "umurnya 11"],
          hints: [
            "Harganya bergantung pada age, jadi function-nya harus mengecek age dulu sebelum mengembalikan sesuatu",
            "Satu function boleh punya lebih dari satu return. Function-nya berakhir di return pertama yang tercapai",
            "Cek apakah age di bawah 12, dan return harga untuk anak di situ. Di bawah if itu, return harga yang satunya",
          ],
        },
        {
          title: "Ikuti pemanggilan function",
          prompt:
            "`addTip` menambahkan 2 ke tagihan. Ikuti apa yang masuk ke function dan apa yang dikembalikan, lalu isi nilainya",
          asks: [
            "`amount` mendapat nilai `bill`, yaitu 10. Baris ini menambahkan 2",
            "Function-nya selesai. Nilai yang dikembalikan menjadi nilai `addTip(bill)`, lalu disimpan di `paid`",
            "Function tadi mengubah `amount`, bukan `bill`. Jadi sebelum baris ini `bill` masih 10, lalu ditambah 5",
            "Baris ini mengurangi `bill` dengan `paid` dan mencetak hasilnya. `paid` disimpan sebelum `bill` naik, dan tidak ikut naik",
          ],
        },
      ],
    },
    objects: {
      title: "Object",
      summary:
        "Menyimpan nilai yang saling terkait, masing-masing dengan namanya",
      blocks: [
        {
          title: "Object memberi nama untuk setiap nilai",
          body: "Object menyimpan nilai yang saling terkait, misalnya semua data tentang satu pengguna. Kalau pakai array, kamu harus ingat bahwa index 1 itu umurnya. Di object, setiap nilai punya namanya sendiri.\n\nObject ditulis di dalam kurung kurawal. Satu nama bersama nilainya disebut field. Di antara keduanya ada titik dua, dan setelah tiap field ada koma. Di kode ini `user` punya dua field, `name` dan `age`.\n\nTitik dipakai untuk membaca field: `user.name` isinya Ana. Dengan tanda sama dengan, field diberi nilai baru, jadi setelah `user.age = 31` umurnya 31.\n\nItu bisa walaupun `user` dibuat dengan `const`. Seperti array, `user` selalu object yang sama, tapi isi field-nya boleh berubah.",
        },
        {
          title: "Cetak harga sebuah produk",
          prompt:
            "Cetak harga sebuah produk dalam satu kalimat, seperti `Tea costs 8`. Nama dan harganya diambil dari `product`, jadi harus benar untuk produk apa pun",
          cases: ["produknya Cake seharga 15"],
          hints: [
            "Ada dua hal di kalimat itu yang berbeda untuk tiap produk. Keduanya field dari product",
            "Langkah bacaan membaca nama seorang pengguna dengan titik. Nama dan harga produk dibaca dengan cara yang sama",
            "Pakai template string, dengan product.name di tempat pertama dan product.price di tempat kedua",
          ],
        },
        {
          title: "Buat object untuk sebuah buku",
          prompt:
            "Baris terakhir memakai object `book` yang belum ada. Buat object itu, dengan judul `Emma` dan tebal 474 halaman. Di baris terakhir kelihatan nama field yang dibutuhkan",
          cases: ["ada yang menambah satu halaman"],
          hints: [
            "Satu variabel harus menyimpan kedua nilai itu. Lihat baris terakhir: apa nama variabelnya, dan apa yang ada setelah tiap titik?",
            "Apit field-nya dengan kurung kurawal, taruh titik dua di antara nama dan nilainya, dan koma di antara kedua field",
            "Mulai dengan const book = { lalu isi field title dan pages. Judulnya string, jadi harus pakai kutip",
          ],
        },
        {
          title: "Kurangi stoknya satu",
          prompt:
            "Ada yang membeli satu barang ini. Ubah `product` supaya `stock`-nya berkurang satu. Hasilnya harus benar berapa pun jumlah awalnya",
          cases: ["awalnya ada 12"],
          hints: [
            "Tidak perlu membuat object baru. Cuma satu field yang diberi nilai baru",
            "Stok yang baru bergantung pada stok yang lama, seperti skor yang bertambah 5 waktu itu",
            "Beri product.stock nilai baru: product.stock dikurangi 1",
          ],
        },
        {
          title: "Salah ketik di nama field",
          question:
            "Ada yang mengetik `nmae`, padahal maksudnya `name`. Apa yang dicetak kode ini?",
          options: ["Ana", "Error", "undefined"],
          why: 'Object ini tidak punya field bernama `nmae`. Kalau kamu membaca field yang tidak ada, JavaScript memberi `undefined`, yaitu nilai yang artinya "tidak ada isinya". Programnya tidak berhenti dengan error, jadi salah ketik seperti ini gampang terlewat. Kalau kamu melihat undefined, cek lagi ejaan namanya',
        },
        {
          title: "Daftar produk yang habis",
          prompt:
            "`products` adalah array, dan tiap item di dalamnya adalah object. Cetak nama setiap produk yang stoknya habis, masing-masing di barisnya sendiri. Kalau semuanya masih ada, jangan cetak apa-apa",
          cases: ["cuma kopinya yang habis", "semuanya masih ada"],
          hints: [
            "Kamu harus melihat setiap item di sebuah array, dan kamu sudah tahu caranya",
            "Di setiap putaran loop kamu dapat satu object utuh. Satu field-nya kamu cek, field yang lain kamu cetak",
            "Telusuri products. Kalau stok produk di putaran itu 0, cetak namanya",
          ],
        },
      ],
    },
    "both-either-not": {
      title: "Menggabungkan syarat",
      summary: "Mengecek dua hal sekaligus dengan dan, atau, dan bukan",
      blocks: [
        {
          title: "Menggabungkan dua syarat dengan dan, atau, dan bukan",
          body: "Perbandingan seperti `20 >= 18` menghasilkan salah satu dari dua nilai: `true` (benar) atau `false` (salah). Nilai itu bisa disimpan di variabel, seperti `adult` di kode ini. Dengan `&&`, `||`, dan `!`, beberapa syarat bisa dijadikan satu.\n\n`&&` artinya dan. Hasilnya `true` cuma kalau kedua sisinya true. `adult && paid` hasilnya `false`, karena `paid` itu `false`.\n\n`||` artinya atau. Hasilnya `true` kalau minimal satu sisinya true, jadi `adult || paid` hasilnya `true`.\n\n`!` artinya bukan. Tanda ini ditulis di depan sebuah nilai, dan mengubah `true` jadi `false`, `false` jadi `true`. Jadi `!paid` hasilnya `true`. `!==` mengecek apakah dua nilai berbeda, kebalikan dari `===`.",
        },
        {
          title: "Gratis ongkir untuk member",
          prompt:
            "Member yang belanja 50 atau lebih dapat gratis ongkir. Cetak `Free delivery` untuk `order` (pesanan) seperti itu. Untuk pesanan lain, jangan cetak apa-apa. Isi field `member` itu true atau false",
          cases: [
            "seorang member belanja 49",
            "yang bukan member belanja 200",
            "seorang member belanja pas 50",
          ],
          hints: [
            "Ada berapa hal yang harus benar sebelum ongkirnya gratis? Apa salah satunya sudah cukup?",
            "Dua-duanya harus benar. Untuk yang pertama kamu tidak perlu membandingkan apa-apa, karena order.member sudah berisi true atau false",
            "Tulis if dengan order.member di satu sisi && dan order.total >= 50 di sisi lainnya",
          ],
        },
        {
          title: "Hari ini buka atau tutup",
          prompt:
            "Sebuah toko tutup hari Sabtu dan Minggu. `day` berisi nama hari dalam bahasa Inggris. Cetak `Closed` di dua hari itu, dan `Open` di hari lainnya",
          cases: ["harinya Monday", "harinya Saturday"],
          hints: [
            "Apa day bisa berisi Sabtu dan Minggu sekaligus? Jadi tanda mana yang cocok, && atau ||?",
            "Tiap sisi tandanya butuh perbandingan yang lengkap, dengan day di dalamnya. Teks saja sudah dianggap true, jadi tokonya akan tutup setiap hari",
            'Bandingkan day dengan "Saturday", lalu tulis ||, lalu bandingkan day dengan "Sunday". Cetak Closed di if, dan Open di else',
          ],
        },
        {
          title: "Siapa yang tidak boleh masuk",
          question:
            "Kode ini jalan di pintu masuk sebuah pesta. Tamu bisa punya tiket, ada di daftar tamu, atau dua-duanya. Untuk tamu yang mana Sorry dicetak?",
          options: [
            "Yang tidak punya tiket, ada di daftar atau tidak",
            "Yang tidak punya tiket dan juga tidak ada di daftar",
            "Yang punya tiket tapi tidak ada di daftar",
          ],
          why: "`!guest.ticket` benar untuk orang yang tidak punya tiket, dan `!guest.onList` untuk orang yang tidak ada di daftar. Di antaranya ada `&&`, jadi dua-duanya harus benar. Orang yang punya tiket atau ada di daftar tidak mendapat Sorry",
        },
        {
          title: "Cari pesanan yang belum dibayar",
          prompt:
            "Cetak nama di setiap pesanan yang masih harus dibayar, masing-masing di barisnya sendiri. Pesanan yang dibatalkan tidak perlu dibayar, jadi yang itu jangan dicetak",
          cases: [
            "Dodi dan Eka belum bayar",
            "Fani sudah bayar lalu membatalkan",
          ],
          hints: [
            "Sebutkan dulu aturannya dengan kata-katamu sendiri. Dua hal apa yang tidak boleh benar untuk sebuah pesanan?",
            "Kamu butuh field paid dan canceled, dan dua-duanya harus false. Tanda mana yang mengubah false jadi true?",
            "Telusuri orders. Kalau pesanannya belum dibayar dan juga tidak dibatalkan, cetak namanya. Taruh tanda seru di depan kedua field itu",
          ],
        },
      ],
    },
    "counting-loop": {
      title: "Loop penghitung",
      summary:
        "Menghitung dengan for, lalu memakai angkanya untuk mengambil item dari array",
      blocks: [
        {
          title: "Loop penghitung mengubah angka di tiap putaran",
          body: "`for...of` memberimu item-item di array. Kadang yang kamu butuhkan justru angka yang berubah tiap putaran, misalnya 0, 1, 2. Untuk itu ada loop `for` biasa. Di sini kita sebut loop penghitung, supaya tidak tertukar dengan `for...of`.\n\nDi dalam kurungnya ada tiga bagian, dipisahkan `;`. Bagian awal, `let i = 0`, jalan satu kali dan membuat variabel penghitungnya. Syaratnya, `i < 3`, dicek sebelum tiap putaran. Langkahnya, `i++`, jalan setelah tiap putaran dan menambahkan 1. Itu singkatan dari `i = i + 1`.\n\nTabel ini mengikuti nilai `i`. Setelah putaran dengan angka 2, `i` jadi 3. Syaratnya sekarang `false`, jadi loop-nya berhenti dan 3 tidak dicetak.",
          table: {
            caption: "Yang terjadi setiap kali loop mengecek syaratnya",
            head: ["Pengecekan", "`i`", "`i < 3`", "Lalu"],
            rows: [
              ["Pertama", "0", "true", "mencetak 0"],
              ["Kedua", "1", "true", "mencetak 1"],
              ["Ketiga", "2", "true", "mencetak 2"],
              ["Keempat", "3", "false", "berhenti"],
            ],
          },
        },
        {
          title: "Ikuti nilai i di tiap putaran",
          prompt:
            "Kode ini menambahkan angka di tiap putaran ke `total`. Jalankan baris demi baris dan isi nilainya",
          asks: [
            "Di putaran pertama, `i` masih berisi nilai dari bagian awal, `let i = 0`. Menambahkan itu ke `total` tidak mengubah apa-apa",
            "Putaran pertama sudah selesai, jadi langkah `i++` baru saja jalan untuk pertama kali dan menaikkan `i`",
            "Ini putaran terakhir, karena `i < 3` masih benar untuk `i` ini. Barisnya menambahkan `i` ke nilai `total` setelah putaran kedua",
            "Loop-nya berhenti sebelum ada putaran dengan `i` bernilai 3, jadi tidak ada lagi yang ditambahkan. Baris ini mencetak `total` dikali 10",
          ],
        },
        {
          title: "Cetak papan nomor untuk tiap meja",
          prompt:
            "Sebuah restoran punya meja sebanyak `tables`, dan tiap meja butuh papan nomor. Kamu sudah kenal `<` dan `>=`. Ada juga `<=`, yang hasilnya benar kalau angka pertama lebih kecil, dan juga kalau keduanya sama.\n\nCetak `Table 1`, `Table 2`, dan seterusnya, masing-masing di barisnya sendiri, sampai meja terakhir juga tercetak",
          cases: ["ada 6 meja", "cuma ada 1 meja"],
          hints: [
            "Di sini tidak ada array, cuma ada angka. Jadi kamu butuh loop yang menghitung. Angka pertama di papannya berapa, dan angka terakhirnya berapa?",
            "Hitungannya tidak harus mulai dari 0. Di meja terakhir, `i` sama dengan `tables`, dan syaratnya juga harus benar untuk putaran itu",
            "Mulai dengan let i = 1, lanjut selama i <= tables, dan tambah 1 setelah tiap putaran. Di dalam loop, cetak template string berisi Table dan i",
          ],
        },
        {
          title: "Memakai angkanya sebagai index",
          body: 'Item di array juga punya nomor, yaitu index-nya. Jadi di dalam loop penghitung, `names[i]` adalah item untuk putaran itu.\n\nIndex pertama itu 0, jadi `i` mulai dari 0. Di kode ini ada 3 nama, jadi `names.length` nilainya 3 dan index terakhirnya 2. Karena itu syaratnya memakai `<`. Dengan `<=` akan ada satu putaran lagi, dengan `i` bernilai 3. Tidak ada item di index itu, jadi `names[3]` hasilnya `undefined`, nilai yang artinya "tidak ada isinya".\n\nKalau kamu cuma butuh item-nya, lebih baik pakai `for...of`. Kodenya lebih pendek, dan awal atau akhirnya tidak mungkin salah. Pakai loop penghitung kalau kamu juga butuh angkanya, atau kalau `i` harus bergerak dengan cara lain. Langkahnya bisa juga `i = i + 2`, misalnya.',
        },
        {
          title: "Loop dengan dua kesalahan",
          question:
            "Seseorang mau mencetak semua warna, tapi bagian awal dan syaratnya sama-sama salah. Apa yang dicetak kode ini?",
          options: [
            "`green, blue, undefined`",
            "`red, green, blue`",
            "`green, blue`",
            "`red, green, blue, undefined`",
          ],
          why: "`i` mulai dari 1, dan `colors[1]` itu green, jadi red terlewat. `colors.length` nilainya 3, dan dengan `<=` ada juga putaran dengan `i` bernilai 3. Index terakhirnya 2, jadi `colors[3]` hasilnya `undefined`. Supaya hasilnya red, green, blue, tulis `let i = 0` dan `i < colors.length`",
        },
        {
          title: "Pilih loop untuk tiap tugas",
          question:
            "Dua loop ini sama-sama bisa menelusuri array. Mana yang paling cocok untuk tiap tugas?",
          groups: ["for...of", "Loop penghitung"],
          items: [
            {
              text: "Menjumlahkan semua harga di keranjang",
              why: "Tiap harga dibutuhkan satu kali, dan tempatnya di array tidak penting",
            },
            {
              text: "Mencetak lima pelari tercepat, dengan angka 1 sampai 5 di depan namanya",
              why: "Selain nama, kamu juga butuh urutan pelarinya, dan sebuah item tidak tahu urutannya sendiri",
            },
            {
              text: "Mencari tahu ada berapa tamu yang umurnya lebih dari 18",
              why: "Jumlahnya naik di variabel yang kamu buat sendiri. Untuk mengecek satu tamu, kamu cuma butuh tamu itu",
            },
            {
              text: "Mencetak garis putus-putus sebanyak 20 baris",
              why: "Di sini tidak ada array yang ditelusuri. Yang ada cuma jumlah pengulangannya",
            },
            {
              text: "Menentukan apakah tiap hari lebih panas dari hari sebelumnya",
              why: "Dalam satu putaran kamu butuh dua item yang bersebelahan: yang di `i` dan yang di `i - 1`",
            },
            {
              text: "Mencetak nama semua produk yang stoknya habis",
              why: "Tiap produk dilihat sendiri-sendiri, dari yang pertama sampai terakhir, lalu sebagian dicetak",
            },
          ],
          hint: "Apakah item di putaran itu sudah cukup, atau kamu juga butuh urutannya, item lain, atau cuma jumlah putarannya?",
        },
        {
          title: "Cetak pesan terbaru lebih dulu",
          prompt:
            "`messages` berisi pesan di sebuah chat, dari yang paling lama sampai yang terbaru. Cetak dengan urutan sebaliknya: yang terbaru di baris pertama dan yang paling lama di baris terakhir, masing-masing di barisnya sendiri. Kalau tidak ada pesan, jangan cetak apa-apa",
          cases: [
            "ada 4 pesan",
            "cuma ada 1 pesan",
            "belum ada yang menulis apa-apa",
          ],
          hints: [
            "Ketiga bagian loop-nya boleh berbeda. Index berapa yang kamu butuhkan di putaran pertama, dan berapa di putaran terakhir?",
            "Mulai dari index item terakhir, yang sudah kamu kenal dari pelajaran tentang array. Setelah tiap putaran, `i` harus turun, bukan naik. Putaran dengan index 0 juga harus jalan",
            "Mulai dengan let i = messages.length - 1, lanjut selama i >= 0, dan kurangi i dengan 1 setelah tiap putaran. Di dalam loop, cetak messages[i]",
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Struk warung",
      summary:
        "Menjumlahkan belanjaan, memotong diskon, lalu mencetak struknya",
      blocks: [
        {
          title: "Ana butuh struk untuk warungnya",
          body: "Ana berjualan camilan di sebuah warung kecil. Setiap pesanan dia jumlahkan dengan tangan, dan kalau lagi ramai dia sering salah hitung. Member dapat diskon kalau belanjanya banyak, dan itu juga kadang terlupa.\n\nDia mau program yang membuatkan struknya. Di checkpoint ini kamu menulisnya dalam tiga bagian. Pertama, function yang menghitung harga semua isi keranjang. Lalu function yang memotong diskon untuk member. Terakhir, kamu mencetak struknya, dengan satu baris untuk tiap produk dan jumlah yang harus dibayar di paling bawah.",
        },
        {
          title: "Hitung harga isi keranjang",
          prompt:
            "`total` menerima array berisi produk. `price` adalah harga satu barang, dan `count` adalah jumlah yang diambil. Tulis isi function-nya, supaya mengembalikan harga semuanya. Kalau keranjangnya kosong, hasilnya 0",
          cases: ["ada yang ambil 3 jus seharga 7", "belum ada yang dipesan"],
          hints: [
            "Kamu butuh jumlah yang mulai dari 0 dan bertambah untuk setiap produk di keranjang",
            "Itu berarti satu variabel, loop yang mengubahnya, dan satu baris yang mengembalikannya di akhir. Berapa harga dua teh yang satuannya 8?",
            "Sebelum loop, buat sum dengan nilai 0. Di dalam loop, tambahkan price dikali count produk itu. Setelah loop, return sum",
          ],
        },
        {
          title: "Potong diskon untuk member",
          prompt:
            "Member dapat potongan 10 kalau isi keranjangnya seharga 50 atau lebih. Yang lain membayar harga penuh. Tulis isi `toPay`, supaya mengembalikan jumlah yang harus dibayar. Pakai `total` untuk menjumlahkan isi keranjang. Isi `member` itu true atau false",
          cases: [
            "seorang member beli satu barang seharga 49",
            "keranjang si member kosong",
          ],
          hints: [
            "Kamu harus tahu dulu harga isi keranjangnya sebelum bisa menentukan diskonnya",
            "Kamu bisa memanggil total di dalam toPay, dan menyimpan hasilnya di variabel. Ada dua hal yang harus benar supaya dapat diskon. Kalau pas 50, dapat juga?",
            "Simpan total(items) di sebuah const. Kalau member true dan jumlah itu 50 atau lebih, return jumlahnya dikurangi 10. Setelah if, return jumlah penuhnya",
          ],
        },
        {
          title: "Cetak struknya",
          prompt:
            "Cetak satu baris untuk tiap produk di `cart`: jumlahnya, namanya, titik dua, dan harga semuanya. Lalu cetak satu baris terakhir berisi `To pay:` dan jumlah yang harus dibayar pelanggan ini. Pelanggannya seorang member",
          cases: ["isi keranjangnya 1 pai seharga 12 dan 3 jus seharga 7"],
          hints: [
            "Ada baris yang dicetak untuk tiap produk, dan baris terakhir cuma dicetak sekali. Mana yang harus ada di dalam loop?",
            "Di setiap putaran kamu punya satu produk dengan field count, name, dan price. Untuk baris terakhir kamu bisa memanggil toPay, yang butuh isi keranjangnya dan apakah pelanggannya member",
            "Telusuri cart, lalu cetak template string berisi count, name, titik dua, dan price dikali count. Setelah loop, cetak To pay: dan hasil toPay(cart, true)",
          ],
        },
        {
          title: "let diganti jadi const",
          question:
            "Di `total`, variabel `sum` dibuat dengan `let`. Seorang teman menggantinya jadi `const`. Apa yang terjadi sekarang kalau keranjangnya berisi satu teh?",
          options: [
            "Totalnya tetap benar",
            "Hasilnya 0",
            "Berhenti dengan error",
          ],
          why: "Di putaran pertama loop, kodenya memberi `sum` nilai baru. Variabel yang dibuat dengan `const` tidak bisa diberi nilai baru, jadi programnya langsung berhenti dengan error di situ. `return`-nya tidak pernah tercapai",
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
