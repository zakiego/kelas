import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./react-advanced"
import { intermediate } from "./react-intermediate"

export const react: LessonTexts["paths"]["react"] = {
  title: "Belajar React",
  summary: "Buat halaman web dari component yang berubah saat orang memakainya",
  levels: {
    basic: {
      goal: "membuat aplikasi daftar kecil yang isinya bisa ditambah, dicentang, dan disaring, juga cuma lewat keyboard",
      needs:
        "JavaScript Menengah sampai Mengambil field dari object, HTML dan CSS Dasar sampai Formulir dengan label di setiap kolom",
    },
    intermediate: {
      goal: "membuat aplikasi yang memuat data dari server dan selalu menampilkan keadaan yang benar, juga kalau server-nya lambat atau gagal",
      needs: "React Dasar, JavaScript Menengah",
    },
    advanced: {
      goal: "mencari tahu kenapa sebuah layar lambat, dan memilih perbaikan yang mengubah paling sedikit",
      needs: "React Menengah",
    },
  },
  lessons: {
    components: {
      title: "Component mengembalikan isi layar",
      summary:
        "Menulis function yang mengembalikan JSX berisi nilai dari JavaScript",
      blocks: [
        {
          title: "Component adalah function yang mengembalikan JSX",
          body: "React adalah library JavaScript untuk membuat halaman dari component. Component itu function yang mengembalikan apa yang harus ada di layar. Yang dikembalikan mirip HTML, tapi ditulis langsung di JavaScript. Namanya JSX.\n\nTeks di antara tag tampil apa adanya. Di dalam kurung kurawal kamu bisa menulis nilai atau hitungan JavaScript, dan hasilnya yang muncul di halaman.\n\nDi kode ini, `Welcome` adalah component. Function itu mengembalikan `h1` dengan kata Hi dan nilai dari `name`, jadi halamannya menampilkan: Hi, Ana. Cara memakainya, tulis namanya seperti tag: `<Welcome />`. Garis miringnya berarti tidak ada isi di dalamnya. React lalu memanggil function itu dan menaruh hasilnya di halaman. Proses ini namanya render.",
          code: 'function Welcome() {\n  const name = "Ana"\n  return <h1>Hi, {name}</h1>\n}\n\n// Di halaman, <Welcome /> sekarang jadi heading: Hi, Ana',
        },
        {
          title: "Tampilkan nama toko",
          prompt:
            "Semua halaman toko dimulai dengan `<Sign />`, tapi `Sign` belum mengembalikan apa-apa. Buat supaya mengembalikan sebuah `h1` berisi `Welcome to`, lalu nama di `shop`",
          cases: ["tokonya bernama Toko Budi"],
          hints: [
            "Function-nya jalan, tapi belum mengembalikan apa-apa, jadi tidak ada yang muncul di halaman",
            "Welcome di langkah bacaan bentuknya sama. Kata-katanya ada di antara tag, dan namanya datang dari variabel",
            "Return sebuah h1 berisi kata Welcome to, lalu shop di dalam kurung kurawal",
          ],
        },
        {
          title: "Tampilkan harga semua tehnya",
          prompt:
            "Seseorang membeli teh. Satu teh harganya `price`, dan yang dibeli sebanyak `count`. Kembalikan sebuah `p` berisi `Total:` lalu harga semua tehnya. Harga dan jumlahnya bisa berubah, jadi biarkan component-nya yang menghitung",
          cases: ["ada yang beli 4 dengan harga 5"],
          hints: [
            "Di luar kurung kurawal semuanya teks biasa. Hitungan yang ditulis di sana juga tampil sebagai teks",
            "Kurung kurawal bisa berisi satu hitungan utuh, bukan cuma nama variabel",
            "Return sebuah p berisi Total: lalu price dikali count di dalam kurung kurawal",
          ],
        },
        {
          title: "Dua elemen setelah satu return",
          question: "Apa yang ditaruh component ini di halaman?",
          options: [
            "Keduanya, yang satu di bawah yang lain",
            "Cuma Ready, karena itu yang terakhir",
            "Tidak ada, karena kodenya bahkan tidak jalan",
          ],
          why: "`return` cuma bisa mengembalikan satu elemen, padahal di sini ada dua yang bersebelahan. Jadi ini syntax error, dan tidak ada yang jalan. Taruh keduanya di dalam satu elemen induk, atau di antara `<>` dan `</>`. Itu namanya fragment: isinya jadi satu kelompok, dan tidak ada elemen tambahan di halaman",
        },
        {
          title: "Kembalikan dua elemen tanpa div",
          prompt:
            "Kembalikan sebuah `h2` berisi `Order` lalu `number`, dan di bawahnya sebuah `p` berisi `status`. Jangan bungkus dengan `div`, karena halamannya tidak butuh elemen tambahan itu",
          cases: ["pesanan 12 sedang di jalan"],
          hints: [
            "Kamu butuh dua elemen, padahal return cuma menerima satu",
            "Jawaban soal sebelumnya menyebut cara mengelompokkan elemen tanpa menambah elemen baru di halaman",
            "Tulis return dan kurung buka. Lalu <>, h2-nya, p-nya, dan </>, kemudian kurung tutup",
          ],
        },
        {
          title: "Nama component dengan huruf kecil",
          question:
            "Seseorang menulis `<sign />`, bukan `<Sign />`. Apa yang terlihat di halaman?",
          options: [
            "Papan nama yang sama, karena huruf besar tidak berpengaruh di tag",
            "Tidak ada, karena React menaruh elemen kosong bernama sign di halaman",
            "Error bahwa sign belum dibuat",
          ],
          why: "React melihat huruf pertamanya. Dengan huruf kecil, `sign` adalah tag untuk browser, seperti `p`. Dengan huruf besar, `Sign` adalah component buatanmu. Browser tidak kenal tag bernama sign, jadi yang ada di halaman cuma elemen kosong. Karena itu nama component selalu dimulai dengan huruf besar",
        },
      ],
    },
    props: {
      title: "Memberi nilai ke component lewat props",
      summary: "Memakai satu component untuk orang dan produk yang berbeda",
      blocks: [
        {
          title: "Props adalah masukan untuk component",
          body: 'Halaman sering menampilkan hal yang sejenis berkali-kali, misalnya satu kartu untuk setiap orang. Kamu cukup menulis satu component, lalu memberinya nilai yang berbeda setiap kali. Nilai-nilai itu namanya props.\n\nCara menulis props seperti atribut HTML: `<Seat name="Ana" row={4} />`. Teks ditulis di dalam tanda kutip, dan yang lain di dalam kurung kurawal.\n\nReact mengumpulkan semua props di satu object, lalu memanggil function-mu dengan object itu. Di kode ini, `{ name, row }` di dalam tanda kurung mengambil `name` dan `row` dari object tadi. Itu destructuring. `Bus` memakai `Seat` dua kali, jadi halamannya menampilkan dua baris: Ana di baris 4 dan Budi di baris 12.\n\nKalau teksnya harus berubah, kamu cukup mengubahnya di `Seat`.',
        },
        {
          title: "Tulis kartu untuk setiap orang",
          prompt:
            "`Team` memakai component bernama `Person`, tapi belum ada yang membuatnya. `Person` menerima props `name` dan `job`, lalu mengembalikan sebuah `article` dengan nama di `h2` dan pekerjaan di `p`",
          cases: ["cuma ada Citra si pilot"],
          hints: [
            "Ini function biasa. Apa yang diterima, dan apa yang dikembalikan?",
            "Seat di langkah bacaan mengambil props-nya dari object di dalam tanda kurung. Person mengembalikan satu article dengan dua elemen di dalamnya",
            "Tulis function Person dengan { name, job } di dalam tanda kurung. Isinya me-return sebuah article, dengan name di h2 dan job di p",
          ],
        },
        {
          title: "Harga di dalam tanda kutip",
          question: "Apa yang tampil di halaman?",
          options: ["25", "205", "Error, karena price harus berupa angka"],
          why: '`price="20"` ditulis di dalam tanda kutip, jadi `price` itu teks, bukan angka. Untuk teks, `+` menyambung keduanya, jadi "20" + 5 hasilnya "205". Untuk memberikan angka, pakai kurung kurawal: `price={20}`. Hasilnya jadi 25',
        },
        {
          title: "Berikan harga sebuah produk",
          prompt:
            "`Shelf` punya sebuah produk di `tea`. Kembalikan sebuah `Price` yang menampilkan harga tehnya, dan juga tulisan (sale) kalau tehnya sedang diskon. Di `Price`, bagian dengan `?` dan `:` itu if pendek, namanya operator ternary. Kalau `sale` true, hasilnya yang ada setelah `?`, dan kalau tidak, yang ada setelah `:`",
          cases: ["tehnya seharga 20 dan tidak diskon"],
          hints: [
            "Price cuma tahu nilai yang kamu berikan, dan nama untuk nilai itu ditentukan di Price sendiri",
            "Nama props-nya ada di dalam tanda kurung Price, dan nilainya ada di tea. Nilai dari variabel ditulis di dalam kurung kurawal",
            "Return sebuah Price dengan amount berisi tea.cost dan sale berisi tea.onSale, dua-duanya di kurung kurawal",
          ],
        },
        {
          title: "Tampilkan yang ada di antara tag",
          prompt:
            "`Page` menaruh elemen lain di antara tag pembuka dan tag penutup `Box`. React memberikan isi itu sebagai prop bernama `children`. Tulis `Box`: kembalikan sebuah `section` dengan `title` di `h2`, dan di bawahnya apa pun yang ada di antara kedua tag itu",
          cases: ["kotaknya berisi tombol"],
          hints: [
            "Box tidak tahu apa isinya nanti. Tugasnya cuma menaruh isi itu di tempat yang benar",
            "children itu prop seperti title. Ambil di tempat yang sama, lalu tampilkan dengan kurung kurawal",
            "Tulis function Box dengan { title, children }. Isinya me-return sebuah section berisi h2, lalu children di dalam kurung kurawal",
          ],
        },
        {
          title: "Mengubah prop di dalam component",
          question:
            "Dua component di halaman menerima object `user` yang sama. `Badge` salah satunya, dan mengubah namanya jadi huruf besar sebelum return. Apa yang bisa salah?",
          options: [
            "Yang satunya bisa ikut tampil huruf besar, tergantung mana yang di-render duluan",
            "Tidak ada, karena setiap component menerima salinan sendiri",
            "React berhenti dengan error",
          ],
          why: "Kedua component menerima object yang sama, tanpa salinan. Jadi kalau `Badge` mengubah `user.name`, component yang lain juga mendapat nama yang sudah berubah kalau di-render belakangan. Karena itu, props tidak pernah diubah. Buat nilai baru saja: `const loud = user.name.toUpperCase()`",
        },
      ],
    },
    "show-or-not": {
      title: "Menampilkan elemen kalau dibutuhkan saja",
      summary: "Memakai &&, ? : dan if untuk memilih isi halaman",
      blocks: [
        {
          title: "Tiga cara memilih isi halaman",
          body: 'Ada bagian halaman yang cuma perlu tampil di keadaan tertentu, misalnya info soal surat yang belum dibaca. Ini namanya conditional rendering, dan caranya pakai JavaScript biasa.\n\n`online ? "Online" : "Offline"` selalu menampilkan salah satu dari dua. `unread > 0 && <p>…</p>` menampilkan `p` itu kalau syarat sebelum `&&` true. Kalau false, hasilnya `false`, dan React tidak menampilkan apa-apa untuk `false`, `null`, dan `undefined`.\n\nJadi kalau `online` true dan `unread` 3, kode ini menampilkan Online dan 3 new. Kalau `unread` 0, `p` yang kedua sama sekali tidak ada di halaman.\n\nCara ketiga adalah `if` dengan `return` sendiri di bagian atas function. Function berhenti di `return` pertama yang ditemui, jadi sisanya tidak jalan.',
        },
        {
          title: "Beri tahu kalau produknya habis",
          prompt:
            "Di bawah nama produknya, tampilkan sebuah `p` berisi `Sold out` kalau `stock` 0. Kalau stoknya masih ada, `p` itu sama sekali tidak ada",
          cases: ["tehnya tinggal satu cangkir"],
          hints: [
            "Di satu keadaan ada elemen tambahan, di keadaan lain tidak ada apa-apa",
            "Di langkah bacaan, baris soal surat yang belum dibaca melakukan ini. Apa syaratnya di sini?",
            "Di dalam kurung kurawal, tulis stock === 0, lalu &&, lalu p-nya",
          ],
        },
        {
          title: "Kotak masuk tanpa pesan",
          question:
            "Belum ada yang mengirimi kamu pesan, jadi `messages` berupa array kosong. Apa yang ditampilkan component ini?",
          options: ["Tidak ada apa-apa", "You have mail", "0"],
          why: "Kalau sisi kiri `&&` dianggap false, hasilnya adalah sisi kiri itu sendiri. Di sini itu `messages.length`, yaitu 0. React tidak menampilkan apa-apa untuk `false`, tapi angka tetap ditampilkan, jadi ada angka 0 di halaman. Tulis syarat yang hasilnya benar-benar true atau false: `messages.length > 0`",
        },
        {
          title: "Tampilkan jumlah ulasannya",
          prompt:
            "Kembalikan sebuah `p` yang menyebut jumlah ulasannya, seperti `12 reviews`. Kalau `count` 0, tulisannya `Be the first to write one`",
          cases: ["ada 3 ulasan"],
          hints: [
            "Selalu ada satu kalimat, dan count yang menentukan kalimat mana",
            "Tanda tanya dan titik dua memilih satu dari dua. if dengan dua return juga bisa",
            "Return sebuah p. Di dalam kurung kurawalnya, cek apakah count lebih dari 0. Kalau ya, tampilkan angkanya dan kata reviews, dan setelah titik dua tulis kalimat satunya",
          ],
        },
        {
          title: "Tunggu pesanan yang belum datang",
          prompt:
            "Saat halaman ini dibuka, data pesanannya masih dimuat, jadi `order` masih `undefined`. Membaca namanya menghasilkan error, dan seluruh halamannya hilang. Selama `order` belum ada, kembalikan sebuah `p` berisi `Loading`",
          hints: [
            "Baris-baris terakhir membaca order.name. Baris itu tidak boleh jalan kalau order belum ada",
            "Function berhenti di return pertama yang ditemui. Jadi apa yang harus ada di atas return yang sudah ada?",
            "Kalau order tidak ada, return p yang berisi Loading",
          ],
        },
      ],
    },
    press: {
      title: "Menjalankan kode saat tombol ditekan",
      summary: "Memberikan function ke onClick tanpa memanggilnya",
      blocks: [
        {
          title: "onClick menerima function untuk dipanggil nanti",
          body: "Untuk melakukan sesuatu saat tombol ditekan, beri tombolnya prop bernama `onClick`. Nilainya sebuah function. React menyimpan function itu, lalu memanggilnya setiap kali tombolnya ditekan. Function seperti ini namanya event handler.\n\nDi kode ini, `save` mencetak Saved. `onClick={save}` memberikan function-nya sendiri, jadi tidak ada yang dicetak sampai ada yang menekan.\n\nHati-hati dengan tanda kurung. `onClick={save()}` langsung memanggil `save`, saat React masih me-render tombolnya.\n\nIni mirip menitipkan nomor telepon di loket. Nomornya itu function-nya: kamu menyerahkan nomor itu, lalu mereka menelepon saat pesananmu siap. Dengan tanda kurung, kamu sendiri yang menelepon, padahal belum ada yang bisa diambil.",
        },
        {
          title: "Buat bel yang bisa berbunyi",
          prompt:
            "Kembalikan sebuah tombol bertulisan `Ring`, yang memanggil `ring` setiap kali ditekan. Sebelum ditekan pertama kali, tidak ada yang dicetak",
          hints: [
            "Belnya harus diam sampai ditekan pertama kali",
            "Berikan ring itu sendiri ke tombolnya. Apa yang terjadi kalau ada tanda kurung di belakangnya?",
            "Return sebuah button dengan onClick berisi ring di dalam kurung kurawal, dan Ring di antara tag-nya",
          ],
        },
        {
          title: "Tombol yang seharusnya mencetak Bought",
          question: "Apa yang terjadi dengan tombol ini?",
          options: [
            "Bought dicetak setiap kali ditekan",
            "Bought dicetak saat tombolnya di-render, dan menekannya tidak berefek apa-apa",
            "Bought dicetak cuma waktu ditekan pertama kali",
          ],
          why: 'React butuh nilai di dalam kurung kurawal saat me-render tombolnya, jadi `console.log("Bought")` langsung jalan saat itu. Hasilnya `undefined`, dan itu yang diterima `onClick`, jadi tidak ada yang bisa dipanggil saat tombolnya ditekan. Bungkus dengan function: `onClick={() => console.log("Bought")}`',
        },
        {
          title: "Div yang terlihat seperti tombol",
          question:
            "Rekan setim membuat ini dan mengatur tampilannya seperti tombol. Kalau diklik, jalan. Siapa yang tidak bisa membayar?",
          options: [
            "Orang yang memakai keyboard atau screen reader",
            "Orang yang memakai HP",
            "Tidak ada, karena klik jalan dengan cara yang sama di mana pun",
          ],
          why: "`div` tidak bisa dicapai dengan tombol Tab, dan Enter tidak berefek di sana. Screen reader membacanya sebagai teks biasa, tanpa memberi tahu bahwa itu bisa ditekan. `button` yang asli sudah melakukan semua itu sendiri, dan tampilannya tetap bisa kamu atur",
        },
        {
          title: "Hapus baris yang benar",
          prompt:
            "Setiap `Row` menerima function yang sama di `onRemove`. Function itu butuh `id` dari baris yang harus hilang. Tulis tombol untuk satu baris: saat ditekan, `onRemove` dipanggil dengan `id` itu. Tulisannya `Remove` lalu `name`, supaya pengguna screen reader bisa membedakan tombol-tombolnya",
          hints: [
            "Tombolnya butuh function yang menunggu ditekan, baru setelah itu memanggil onRemove",
            "Kalau kamu menulis onRemove(id) di dalam kurung kurawal, function itu langsung dipanggil. Apa yang bisa membungkusnya supaya menunggu?",
            "Beri onClick sebuah arrow function tanpa parameter, dan di dalamnya panggil onRemove dengan id",
          ],
        },
      ],
    },
    state: {
      title: "Mengingat nilai dengan state",
      summary: "Menyimpan nilai dengan useState, supaya layarnya ikut berubah",
      blocks: [
        {
          title: "State adalah nilai yang diingat React",
          body: "Setiap kali me-render sebuah component, React memanggil function-mu lagi, dan variabel di dalamnya mulai dari awal. Supaya ada yang diingat di antara dua render, component butuh state.\n\n`useState(0)` membuat satu state yang mulai dari 0. Hasilnya array berisi dua hal: nilainya sekarang, dan function untuk mengubahnya. `const [count, setCount]` mengambil keduanya dalam satu baris. Kalau `setCount` dipanggil, React menyimpan nilai barunya dan me-render component itu lagi.\n\nDi kode ini, menekan tombol memanggil `setCount(count + 1)`. Jadi setelah ditekan pertama kali, `count` jadi 1 dan tombolnya bertulisan: Pressed 1 times.\n\nDi gambar, bebeknya adalah React, buku catatannya state, dan lukisannya layar. Kalau belnya ditekan, isi buku catatan berubah, lalu bebeknya melukis lagi.",
        },
        {
          title: "Hitungan yang tetap 0",
          question:
            "Kamu menekan tombol ini lima kali, dan tulisannya masih 0. Kenapa?",
          options: [
            "React tidak diberi tahu bahwa harus me-render lagi",
            "count harus dibuat dengan const",
            "Tombol tidak bisa mengubah variabel di luar function-nya sendiri",
          ],
          why: "Setiap kali ditekan, `count` memang berubah, jadi isinya sekarang 5. Tapi variabel biasa tidak membuat React me-render lagi, jadi layarnya masih menampilkan render pertama. Kalaupun React me-render lagi, function-nya mulai dari awal dengan `let count = 0`. State menyelesaikan keduanya: nilainya diingat React, dan perubahannya memicu render",
        },
        {
          title: "Hitung like sebuah foto",
          prompt:
            "Tombolnya memakai `likes` dan `setLikes`, tapi keduanya belum ada. Buat state ini, mulai dari 0",
          hints: [
            "Component-nya harus mengingat jumlah like di antara dua render",
            "useState mengembalikan array berisi dua hal. Di langkah bacaan, satu baris mengambil keduanya",
            "Tulis const, lalu likes dan setLikes di dalam kurung siku, dan setelah tanda sama dengan useState berisi 0",
          ],
        },
        {
          title: "Tampilkan dan sembunyikan jawaban",
          prompt:
            "Tulis tombol untuk pertanyaan ini. Kalau jawabannya tersembunyi, tulisannya `Show answer`, dan menekannya menampilkan jawaban. Kalau jawabannya sudah tampil, tulisannya `Hide answer`, dan menekannya menyembunyikan lagi",
          hints: [
            "open sudah menentukan jawabannya tampil atau tidak. Tombolnya harus mengubah open, dan juga membacanya untuk tulisannya sendiri",
            "Setiap kali ditekan, true jadi false dan false jadi true. Tulisannya satu dari dua, dan kamu sudah kenal if pendek untuk itu",
            "Beri onClick sebuah function yang memanggil setOpen dengan !open. Di antara tag-nya, pakai open untuk memilih satu dari dua teks",
          ],
        },
        {
          title: "Component yang sama dua kali di halaman",
          question:
            "Sebuah halaman punya dua component `Photo` dari soal tadi: `<Photo />` dan `<Photo />`. Kamu menekan yang pertama tiga kali. Apa tulisan di yang kedua?",
          options: [
            "Like (3), karena component-nya sama",
            "Like (0), karena masing-masing punya state sendiri",
            "Like (1), karena di-render sekali lagi",
          ],
          why: "React menyimpan state untuk setiap tempat component itu dipakai di halaman, bukan untuk function-nya. Jadi `Photo` kedua masih punya 0 sendiri. Di dalam satu component, React mengenali setiap state dari urutan pemanggilan `useState`. Karena itu `useState` ditaruh di bagian atas, tidak pernah di dalam `if` atau di bawah `return`",
        },
        {
          title: "Berhenti di empat kursi",
          prompt:
            "Tulis tombol di bawah jumlah kursinya. Tulisannya `Add`, dan setiap kali ditekan, kursinya bertambah satu. Kalau kursinya sudah 4, tombolnya tidak bisa ditekan lagi. Tombol dengan `disabled={true}` tidak bisa ditekan",
          hints: [
            "Tombolnya butuh dua hal: apa yang terjadi saat ditekan, dan kapan tidak bisa ditekan",
            "disabled menerima true atau false, jadi isinya bisa perbandingan dengan seats. Tidak perlu state sendiri",
            "Tulis sebuah button dengan disabled berisi seats >= 4, dan onClick yang memanggil setSeats dengan seats + 1",
          ],
        },
      ],
    },
    snapshot: {
      title: "State tidak berubah selama satu render",
      summary: "Cari tahu kenapa hitungan bisa telat satu",
      blocks: [
        {
          title: "Setiap render punya nilai state sendiri",
          body: "Selama satu render, nilai `count` tetap. Function yang dibuat di render itu menyimpan nilai tersebut, walaupun baru jalan jauh setelahnya. Ini namanya snapshot, atau potret. Di gambar, lukisannya adalah render dan siputnya adalah function seperti itu: dia masih menyebut 0 padahal di layar sudah 1.\n\n`setCount` tidak mengubah `count` di render yang sedang jalan, tapi meminta render baru dengan nilai baru. Jadi kalau `count` 0, memanggil `setCount(count + 1)` dua kali berarti dua kali meminta 1, dan hasilnya 1.\n\nKalau nilai barunya bergantung pada nilai terakhir, berikan function: `setCount((c) => c + 1)`. React memanggilnya dengan nilai terbaru. Function itu tugasnya cuma menghitung nilai baru, jangan melakukan hal lain di sana.",
          code: "// Di render ini, count itu 0\nsetCount(count + 1) // minta 1\nsetCount(count + 1) // minta 1 lagi\n\nsetCount((c) => c + 1) // ambil nilai terbaru, tambah 1",
        },
        {
          title: "Mencetak count setelah mengubahnya",
          question:
            "`count` itu 0, lalu ada yang menekan tombol yang memanggil `onPress`. Apa yang tercetak?",
          options: ["1", "undefined, karena React masih me-render", "0"],
          why: "Di render ini `count` itu `const`, jadi tidak bisa berubah. `setCount(count + 1)` cuma meminta render berikutnya, dan di sana `count` nilainya 1. `console.log` ini masih bagian dari render yang sekarang, jadi yang tercetak 0",
        },
        {
          title: "Tambah tiga dengan sekali tekan",
          prompt:
            "Tombol `Add 3` memanggil `addOne` tiga kali, tapi di versi lamanya cuma bertambah 1. Tulis isi `addOne`, supaya setiap panggilan menambah satu, berapa kali pun dipanggil",
          hints: [
            "Ketiga panggilan itu terjadi di render yang sama, jadi nilai count di ketiganya sama",
            "Baris terakhir kode di langkah bacaan sama sekali tidak memakai count. Angkanya didapat dari mana?",
            "Panggil setCount dengan function kecil yang menerima nilai terbaru dan mengembalikan nilai itu ditambah satu",
          ],
        },
        {
          title: "Pesan yang terkirim tiga detik kemudian",
          question:
            'Kamu menulis ke Ana dan menekan tombol yang memanggil `send`. Sebelum tiga detik berlalu, kamu pindah ke Budi dengan `setTo("Budi")`. Apa yang tercetak?',
          options: [
            "Sent to Budi",
            "Sent to Ana",
            "Sent to Ana dulu, lalu Sent to Budi",
          ],
          why: "`send` yang ini dibuat di render yang `to`-nya Ana, dan nilai itu tetap disimpan. Waktu kamu pindah ke Budi, render baru membuat `send` yang baru, tapi timer-nya masih menjalankan function dari render lama. Di sini memang itu yang kamu mau: pesannya sampai ke orang yang sedang kamu tulisi",
        },
        {
          title: "Simpan hitungan yang baru",
          prompt:
            "Setiap kali ditekan, hitungannya bertambah satu langkah dan `save` dipanggil dengan angka barunya. Versi lamanya selalu menyimpan angka yang kurang satu. Tulis isi `add`",
          hints: [
            "Setelah setCount dipanggil, count di render ini masih nilai yang lama",
            "Angka barunya bisa kamu hitung sendiri. Di mana kamu menyimpannya, supaya bisa dipakai dua kali?",
            "Simpan count + 1 di sebuah const, lalu berikan const itu ke setCount dan ke save",
          ],
        },
      ],
    },
    "new-not-changed": {
      title: "Mengubah array dan object di state",
      summary:
        "Membuat array atau object baru, supaya React melihat perubahannya",
      blocks: [
        {
          title: "React cuma melihat array atau object yang baru",
          body: 'Waktu kamu memanggil `setItems`, React membandingkan nilai baru dengan yang lama. Untuk array dan object, yang dicek cuma apakah itu array atau object yang sama dengan sebelumnya. Isinya tidak dilihat. Kalau sama, React menganggap tidak ada yang berubah, jadi perubahanmu tidak tampil.\n\nDi kode ini, `items.push("Tea")` mengubah array yang sudah ada di state. Jadi `setItems(items)` memberikan array yang sama, dan layarnya tetap seperti tadi.\n\n`[...items, "Tea"]` membuat array baru berisi semua yang ada di array lama, ditambah Tea. React melihat array yang lain dan me-render lagi.\n\nJadi jangan pernah mengubah array atau object yang ada di state. Buat salinan yang berisi perubahannya, lalu set salinan itu.',
          code: 'items.push("Tea")\nsetItems(items) // array yang sama, jadi tidak ada render baru\n\nsetItems([...items, "Tea"]) // array baru',
        },
        {
          title: "Tambah tamu ke daftar",
          prompt:
            "Tulis isi `add`. `name` masuk di akhir `guests`, dan halamannya langsung menampilkan nama baru itu",
          hints: [
            "push mengubah array yang lama, dan React tidak akan melihat itu",
            "Mulai array baru berisi semua yang ada di array lama. Apa yang datang setelah itu?",
            "Panggil setGuests dengan array baru: ...guests dulu, lalu name",
          ],
        },
        {
          title: "Tombol urutkan yang tidak berefek",
          question:
            "`sort` mengurutkan sebuah array. Tombol ini memanggil `sortNames` untuk mengurutkan nama-namanya, tapi di layar tidak ada yang berubah. Kenapa?",
          options: [
            "sort butuh function yang membandingkan dua nama",
            "setNames harus dipanggil sebelum sort",
            "sort mengubah names itu sendiri dan mengembalikan array yang sama",
          ],
          why: "`sorted` memang variabel baru, tapi array-nya bukan array baru. `sort` mengubah array yang kamu punya lalu mengembalikan array itu juga, dan `reverse` sama. Jadi React menerima array yang sudah ada tadi. `names.toSorted()` mengembalikan array baru, begitu juga `[...names].sort()`",
        },
        {
          title: "Ubah satu field di profil",
          prompt:
            "Ana pindah ke kota lain. Tulis isi `move`: halamannya menampilkan `city` yang baru, dan isi `profile` yang lain tetap sama",
          hints: [
            "setProfile mengganti seluruh object-nya. Field yang tidak kamu tulis akan hilang",
            "Mulai dengan semua field yang sudah ada di profile, lalu tulis yang berbeda. Kalau sebuah field ada dua kali, yang terakhir yang dipakai",
            "Panggil setProfile dengan object baru: ...profile dulu, lalu city",
          ],
        },
        {
          title: "Keluarkan barang dari keranjang",
          prompt:
            "Tulis isi `remove`. Function ini menerima sebuah `id`. Barang dengan `id` itu hilang dari halaman, dan yang lain tetap ada",
          hints: [
            "Kamu butuh array baru berisi semua barang kecuali satu",
            "filter menyimpan item yang function-nya mengembalikan true. Barang mana yang mau kamu simpan?",
            "Panggil setItems dengan items.filter, dan simpan setiap item yang id-nya berbeda dari id ini",
          ],
        },
        {
          title: "Centang barang dan batalkan lagi",
          prompt:
            "Tulis sisa isi `toggle`. Untuk barang dengan `id` ini, `done` berubah dari `true` ke `false` atau sebaliknya. Tombol `Undo` mengembalikan daftar yang lama, jadi daftar lama itu tidak boleh berubah",
          hints: [
            "Satu item berubah dan yang lain tetap sama, jadi panjang array barunya sama",
            "Di dalam map, kamu bisa mengembalikan item yang sama, atau object baru dengan nilai done yang dibalik. Kalau kamu menulis item.done = …, daftar lamanya ikut berubah",
            "Di dalam map, kalau item.id sama dengan id ini, return { ...item, done: !item.done }, dan kalau tidak, return item. Berikan hasilnya ke setItems",
          ],
        },
      ],
    },
    fields: {
      title: "Menyimpan teks kolom di state",
      summary: "Membaca, mengecek, dan mengosongkan yang diketik orang",
      blocks: [
        {
          title: "Kolom terkontrol menampilkan isi state",
          body: 'Biasanya browser yang menyimpan teks sebuah kolom isian. Di React, teksnya bisa kamu simpan di state, jadi kodemu selalu tahu apa yang diketik. Ini namanya controlled input, dan butuh dua props.\n\n`value={city}` membuat kolomnya menampilkan isi `city`. `onChange` menerima function yang dipanggil React setiap kali ada yang mengetik. Function itu menerima object berisi info kejadiannya, namanya event, di sini `e`. `e.target` adalah kolomnya, dan `e.target.value` teks barunya.\n\nJadi waktu orang mengetik S, `onChange` memanggil `setCity("S")`. React me-render lagi, dan kolomnya menampilkan S. Kalau teks barunya tidak kamu simpan di state, kolomnya tetap seperti tadi, karena yang ditampilkan cuma isi `city`.',
        },
        {
          title: "Sapa orang yang sedang mengetik",
          prompt:
            "Tulis sebuah kolom isian dengan label `Name` yang selalu menampilkan isi `name`. Waktu ada yang mengetik, `name` mendapat teks barunya, jadi sapaan di bawah kolomnya ikut berubah",
          cases: ["namanya dari awal sudah Ana"],
          hints: [
            "Kolomnya menampilkan isi name, dan memanggil function-mu saat ada yang mengetik",
            "Input-nya butuh dua props, seperti di langkah bacaan. Kata Name ditaruh di sebuah label, dengan input di dalamnya",
            "Tulis sebuah label berisi Name dan sebuah input. Input-nya punya value={name}, dan onChange yang memanggil setName dengan e.target.value",
          ],
        },
        {
          title: "Kolom yang tetap kosong",
          question:
            "Seseorang mengetik namanya di kolom ini, tapi tidak ada yang muncul. Apa yang salah?",
          options: [
            'Input-nya butuh type="text"',
            "name tidak pernah berubah, dan kolomnya menampilkan name",
            "useState tidak bisa menyimpan teks",
          ],
          why: "Kolomnya menampilkan isi `name`, dan isinya tetap kosong karena tidak ada `onChange` yang menyimpan teks baru ke state. React juga mencetak peringatan soal `value` tanpa `onChange`. Kalau kamu cuma mau teks awal yang bisa diubah orang, dan tidak perlu menyimpannya di state, pakai `defaultValue`",
        },
        {
          title: "Sebutkan berapa karakter yang kurang",
          prompt:
            'Password butuh 8 karakter. Selama belum cukup, sebutkan kurangnya berapa, seperti `5 to go`. Taruh di sebuah `p` dengan `role="status"`. Screen reader membacakan perubahan di dalamnya, tapi cuma kalau `p` itu sudah ada di halaman sebelum isinya berubah. Jadi `p` itu selalu ada, dan isinya kosong kalau tidak ada yang kurang',
          hints: [
            "Ini bisa kamu hitung dari teks yang sudah ada di state, jadi tidak perlu state tambahan",
            "p-nya selalu ada, dan cuma isinya yang tergantung text.length. Berapa yang kurang itu hitungan kecil",
            'Tulis sebuah p dengan role="status". Di dalam kurung kurawalnya, tulis text.length < 8, lalu &&, lalu teks berisi 8 - text.length dan kata to go',
          ],
        },
        {
          title: "Kirim formulir tanpa pindah halaman",
          prompt:
            "Saat formulir dikirim, browser memuat halaman baru, dan semua state hilang. `e.preventDefault()` mencegahnya. Tulis isi `send`: tetap di halaman ini, berikan teksnya ke `onAdd`, lalu kosongkan kolomnya untuk catatan berikutnya",
          hints: [
            "Ada tiga hal yang harus terjadi, dan salah satunya mencegah browser memuat halaman baru",
            "Kolomnya menampilkan isi state. Jadi apa yang harus kamu ubah untuk mengosongkannya?",
            "Panggil e.preventDefault(), lalu onAdd dengan isi kolomnya, lalu setText dengan teks kosong",
          ],
        },
      ],
    },
    keys: {
      title: "Memberi key ke setiap baris daftar",
      summary: "Membantu React menyimpan isi baris di baris yang benar",
      blocks: [
        {
          title: "Key memberi tahu React baris mana yang mana",
          body: "Untuk menampilkan array di halaman, pakai `map` supaya setiap item jadi satu elemen. Kalau array-nya berubah, React harus mencocokkan baris lama dengan baris baru. Dengan begitu setiap baris bisa mempertahankan state-nya, misalnya teks yang diketik orang di sana.\n\nTanpa bantuan, React mencocokkan baris dari urutannya. Kalau ada orang baru di paling atas, state baris pertama jadi berpindah ke orang yang salah.\n\nDengan `key`, React mencocokkan baris dari nilai itu. Key harus berbeda untuk setiap baris di daftar, dan tetap sama untuk item yang sama. Di kode ini key-nya `song.id`, yang berasal dari datanya.\n\nDi gambar, tempat di bangku adalah barisnya, balonnya state, dan tanda nama adalah key.",
        },
        {
          title: "Tampilkan tamu dalam daftar",
          prompt:
            "Isi `ul` dengan satu `li` untuk setiap tamu di `guests`, berisi namanya. Dua tamu bisa punya nama yang sama, dan React tetap harus bisa membedakan baris mereka",
          cases: ["ada dua tamu bernama Dewi"],
          hints: [
            "Setiap tamu di array jadi satu li. Kamu sudah kenal method array untuk itu",
            "Ini JavaScript di dalam JSX, jadi ditulis di dalam kurung kurawal. Dan setiap li butuh nilai yang tidak dimiliki tamu lain",
            "Di dalam kurung kurawal, panggil guests.map dengan function yang mengembalikan sebuah li. Isi key-nya dengan guest.id, dan taruh namanya di dalam",
          ],
        },
        {
          title: "Catatan di sebelah tamu pertama",
          question:
            "Key di daftar ini adalah `index`, yaitu urutan tamu di array. Setiap baris punya kolom untuk catatan. Kamu mengetik `kacang` di sebelah Ana, yang ada di baris pertama. Lalu Zul ditambahkan di paling atas. Di mana catatanmu sekarang?",
          options: [
            "Di sebelah Zul",
            "Tetap di sebelah Ana",
            "Hilang, karena daftarnya baru",
          ],
          why: "Key-nya menyebut urutan di array, bukan orangnya. Baris dengan key 0 tadinya milik Ana, dan sekarang milik Zul. Bagi React itu tetap baris yang sama, jadi kolom berisi catatanmu dipertahankan, dan cuma nama di sebelahnya yang diganti",
        },
        {
          title: "Catatan tetap bersama tamunya",
          prompt:
            "Tulis satu baris daftarnya: sebuah `li` berisi nama tamu dan sebuah `NoteField` untuk tamu itu. `NoteField` menerima `name` sebagai prop. Kalau ada yang ditambahkan di paling atas, setiap catatan harus tetap bersama tamunya",
          hints: [
            "Catatannya adalah state di dalam NoteField, jadi React harus tahu NoteField mana milik tamu mana",
            "key ditaruh di elemen terluar yang kamu return di dalam map. Apa yang dimiliki setiap tamu dan tidak pernah berubah?",
            "Tulis sebuah li dengan key={guest.id}. Di dalamnya, taruh guest.name di kurung kurawal, dan sebuah NoteField dengan name={guest.name}",
          ],
        },
        {
          title: "Nilai mana yang cocok jadi key",
          question:
            "Setiap baris di daftar-daftar ini punya state. Dengan key yang mana state-nya tetap di baris yang benar?",
          groups: ["Tetap benar", "Tertukar"],
          items: [
            {
              text: "Id yang diberikan database ke setiap pesanan",
              why: "Id itu milik satu pesanan dan tidak pernah berubah, di mana pun pesanan itu ada di daftar",
            },
            {
              text: "Index, di daftar yang barisnya bisa digeser orang ke tempat lain",
              why: "Setelah digeser, index 0 jadi milik baris lain, dan baris itu mengambil state milik baris yang lama",
            },
            {
              text: "`Math.random()`, supaya dua baris tidak pernah punya key yang sama",
              why: "Setiap render membuat angka baru, jadi React tidak mengenali satu baris pun, dan semuanya mulai lagi dengan state kosong",
            },
            {
              text: "Nomor induk yang diberikan sekolah ke setiap murid",
              why: "Tidak ada murid lain yang punya nomor itu, dan nomornya tidak berubah selama dia bersekolah di sana",
            },
            {
              text: "Index, di daftar nama hari yang tidak pernah berubah",
              why: "Senin selalu punya index 0. Index baru jadi masalah kalau ada baris yang ditambah, dihapus, atau dipindah",
            },
            {
              text: "Nama depan, di sekolah dengan 400 murid",
              why: "Dua murid bisa punya nama depan yang sama, dan akibatnya dua baris punya key yang sama",
            },
          ],
          hint: "Bayangkan ada baris yang ditambahkan di paling atas, atau urutannya berubah. Apakah setiap baris masih punya key sendiri, sama seperti sebelumnya?",
        },
        {
          title: "Kosongkan kotak untuk orang lain",
          prompt:
            "Kamu mengetik pesan untuk Ana lalu pindah ke Budi, tapi pesan untuk Ana masih ada di kotaknya. Bagi React itu `MessageBox` yang sama di tempat yang sama, jadi state-nya dipertahankan. `key` juga bisa dipakai di luar daftar: kalau key-nya berubah, React membuat component baru dengan state baru. Tulis `MessageBox` untuk `person`, yang menerima `name` sebagai prop. Teksnya cuma hilang kalau kamu pindah ke orang lain",
          hints: [
            "React harus melihat kotak yang berbeda untuk Budi, bukan kotak yang sama dengan nama lain",
            "Kapan React harus membuat kotak baru, dan kapan kotak lamanya dipertahankan? Key-nya harus berubah tepat di saat itu",
            "Tulis sebuah MessageBox dengan name={person.name}, dan key yang berbeda untuk setiap orang",
          ],
        },
      ],
    },
    "lift-it-up": {
      title: "Berbagi state antar component",
      summary: "Menyimpan nilai di induk kalau dua component membutuhkannya",
      blocks: [
        {
          title: "State yang dipakai bersama ditaruh di induk",
          body: "State itu milik satu component, dan component lain tidak bisa melihatnya. Kalau dua component menyimpan nilai yang sama sendiri-sendiri, isinya bisa berbeda, seperti dua jam dinding di satu rumah. Jadi simpan nilainya satu kali saja, di induk terdekat dari keduanya. Ini namanya lifting state up, atau menaikkan state.\n\nDi kode ini, `SizePicker` dan `Price` sama-sama butuh ukurannya, jadi `Page` yang menyimpannya. Nilainya turun ke keduanya sebagai prop.\n\n`SizePicker` juga harus bisa mengubah ukuran. Itu tidak bisa dilakukan sendiri, karena state-nya ada di `Page`. Jadi `Page` memberikan `setSize` sebagai prop `onChange`. Waktu `SizePicker` memanggil `onChange(2)`, state di `Page` berubah. `Page` di-render lagi, dan kedua component menerima 2.",
        },
        {
          title: "Hubungkan kolom pencarian dan hasilnya",
          prompt:
            "`Search` dan `Results` sudah jadi, tapi keduanya tidak saling tahu. Taruh keduanya di `Page`, dengan `Search` di atas. Waktu ada yang mengetik di kolomnya, hasilnya harus ikut berubah",
          hints: [
            "Page sudah menyimpan teksnya di state. Kedua component butuh sesuatu dari sana",
            "Lihat baris pertama kedua component itu untuk tahu props apa yang diterima. Salah satunya juga harus memberi tahu Page kalau teksnya berubah",
            "Search menerima value={text} dan onChange={setText}. Results menerima text={text}",
          ],
        },
        {
          title: "State yang diisi dari prop",
          question:
            "Halamannya awalnya menampilkan `<Price amount={10} />`. Lalu induknya mengubahnya jadi `<Price amount={20} />`. Apa yang tampil setelah itu?",
          options: ["20", "10", "10 dulu, lalu 20 satu render kemudian"],
          why: "`useState(amount)` cuma memakai `amount` di render pertama, sebagai nilai awal. Di render berikutnya React mengembalikan state yang sudah ada, jadi `price` tetap 10. Sekarang nilainya disimpan di dua tempat, dan isinya berbeda. Pakai prop-nya langsung: `<p>{amount}</p>`",
        },
        {
          title: "Tulis checkbox tanpa state sendiri",
          prompt:
            'Tulis `Toggle`. Yang diterima: `label` berisi teksnya, `on` yang nilainya `true` atau `false`, dan function `onChange`. Kembalikan sebuah checkbox dengan label itu: `input` dengan `type="checkbox"`. Checkbox memakai prop `checked`, seperti kolom teks memakai `value`. `Toggle` tidak punya state sendiri. Saat ditekan, `onChange` dipanggil dengan nilai barunya, `true` atau `false`',
          hints: [
            "Nilainya datang dari induk, dan perubahannya kembali ke induk. Jadi tidak ada useState di Toggle",
            "Checkbox memakai checked, bukan value. Di event-nya, e.target.checked adalah nilai yang baru. Kamu juga bisa menghitungnya dari on",
            'Tulis sebuah label berisi input: type="checkbox", checked={on}, dan onChange yang memanggil onChange dari props dengan !on. Setelah input-nya, tulis teks labelnya',
          ],
        },
        {
          title: "Tentukan tempat menyimpan setiap nilai",
          question: "Di mana sebaiknya masing-masing nilai ini disimpan?",
          groups: ["State sendiri", "Di induknya"],
          items: [
            {
              text: "Apakah satu menu ini terbuka. Bagian lain di halaman tidak memakainya",
              why: "Cuma menu itu sendiri yang memakai nilai ini, jadi yang lain tidak perlu tahu",
            },
            {
              text: "Warna yang dipilih, dipakai oleh foto, harga, dan tombolnya",
              why: "Tiga component butuh warna itu, dan ketiganya harus menampilkan warna yang sama",
            },
            {
              text: "Pertanyaan mana dari lima yang terbuka. Membuka satu akan menutup yang lain",
              why: "Sebuah pertanyaan harus tertutup waktu yang lain dibuka, jadi tergantung juga pada empat pertanyaan lainnya",
            },
            {
              text: "Teks di kotak komentar. Daftarnya baru menerima teks itu setelah Send",
              why: "Sebelum Send ditekan, cuma kotak itu yang butuh teksnya",
            },
            {
              text: "Jumlah barang di keranjang, tampil di atas dan di sebelah setiap produk",
              why: "Angkanya tampil di beberapa tempat, dan semuanya harus menyebut angka yang sama",
            },
          ],
          hint: "Component mana saja yang harus membaca nilai ini? Hitung jumlahnya",
        },
        {
          title: "Jelaskan kenapa dua hitungan berbeda",
          question:
            "Di halaman berisi foto, baris atas menulis 3 dipilih dan baris bawah menulis 2 dipilih. Setiap baris menyimpan hitungannya sendiri, dan setiap foto cuma memberi tahu salah satunya. Jelaskan ke rekan setimmu apa yang salah, dan di mana pilihannya sebaiknya disimpan.",
          sample:
            "Kedua baris itu menyimpan hitungannya sendiri, dan foto cuma memberi tahu salah satunya. Akibatnya kedua angka itu berbeda. Simpan foto yang dipilih satu kali saja, di component yang memuat foto-foto dan kedua baris itu. Barisnya menerima hitungan itu sebagai prop, dan setiap foto menerima function yang dipanggil saat fotonya ditekan. Dengan begitu cuma ada satu hitungan, dan kedua baris selalu menampilkan angka yang sama.",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Daftar bawaan untuk bepergian",
      summary:
        "Membuat daftar yang isinya bisa ditambah, dicentang, dan disembunyikan",
      blocks: [
        {
          title: "Rina butuh daftar bawaan",
          body: "Rina terbang ke Lombok besok pagi, dan selalu ada yang ketinggalan. Dia mau punya daftar bawaan di HP-nya. Dia harus bisa menambah barang, mencentangnya kalau sudah masuk tas, dan menyembunyikan semua yang sudah beres. Adiknya memakai daftar yang sama dengan screen reader, jadi setiap checkbox dan setiap kolom butuh nama.\n\nKamu membuat daftarnya bagian demi bagian. Pertama satu baris dengan checkbox, lalu formulir untuk menambah barang. Setelah itu function yang mengubah daftarnya, dan daftar yang bisa menyembunyikan barang yang sudah masuk tas. Di akhir, kamu menjelaskan bug di daftar milik seorang teman.",
        },
        {
          title: "Tampilkan satu barang dengan checkbox",
          prompt:
            "Tulis `Thing`. Props-nya `thing` dan `onToggle`, dan yang dikembalikan sebuah `li` berisi checkbox. Label checkbox-nya adalah `name` barang itu, dan checkbox-nya tercentang kalau `packed` bernilai `true`. `Thing` tidak punya state sendiri. Saat checkbox-nya ditekan, `onToggle` dipanggil dengan `id` barangnya",
          cases: ["barang dan centangnya berbeda"],
          hints: [
            "Ada dua props yang masuk: barangnya, dan function yang harus dipanggil. State-nya ada di component yang memakai Thing",
            "Checkbox mendapat nama dari label yang membungkusnya. Dan onToggle butuh id, jadi kamu perlu function yang menunggu ditekan",
            "Tulis function Thing dengan { thing, onToggle }. Isinya me-return sebuah li berisi label. Di dalam label ada input dengan type, checked, dan onChange, lalu namanya",
          ],
        },
        {
          title: "Tambah barang lewat formulir",
          prompt:
            "Tulis isi `add`, yang jalan saat formulirnya dikirim. Browser tetap di halaman ini. Kalau `name` kosong, tidak ada yang ditambahkan. Kalau ada isinya, `onAdd` dipanggil dengan `name`, dan kolomnya kosong lagi untuk barang berikutnya",
          hints: [
            "Ada empat hal yang harus dilakukan, dan salah satunya harus yang pertama",
            "Browser juga memuat halaman baru waktu kolomnya kosong. Jadi apa yang harus ada sebelum pengecekannya?",
            "Panggil e.preventDefault(), lalu return kalau name kosong. Setelah itu panggil onAdd dengan name, dan kosongkan name",
          ],
        },
        {
          title: "Tambah dan centang barang di daftar",
          prompt:
            "State daftarnya ada di `Packing`. Tulis `add` dan `toggle`. `add` menerima sebuah nama dan menaruh barang baru di akhir daftar, dengan `newId()` sebagai `id` dan `packed` bernilai `false`. `toggle` menerima sebuah `id`, lalu mengubah `packed` dari `true` ke `false` atau sebaliknya, untuk barang itu saja",
          cases: ["sebelumnya ada barang yang sudah dihapus dari daftar"],
          hints: [
            "Kedua function memberikan array baru ke setThings. Di add panjangnya bertambah satu, di toggle panjangnya sama",
            "Pakai tiga titik untuk menambah barang, dan map untuk mengubah satu barang. Jangan mengubah barang yang sudah ada di daftar",
            "Di add, panggil setThings dengan [...things, object baru]. Di toggle, panggil setThings dengan things.map, dan barang dengan id ini jadi { ...t, packed: !t.packed }",
          ],
        },
        {
          title: "Sembunyikan yang sudah masuk tas",
          prompt:
            "Tulis isi `Bag`. Kembalikan sebuah `ul` dengan satu `Thing` untuk setiap barang yang harus tampil. Kalau `hide` bernilai `true`, barang yang sudah masuk tas tidak tampil. Kalau tidak ada yang bisa ditampilkan, `ul` itu berisi satu `li` bertulisan `Nothing to show`",
          cases: ["belum ada apa-apa di daftarnya"],
          hints: [
            "Tentukan dulu barang mana yang harus tampil, dan simpan di sebuah const. Lalu ubah jadi elemen",
            "Barang tampil kalau hide bernilai false, atau kalau barangnya belum masuk tas. Dari panjang array itu kamu tahu ada yang bisa ditampilkan atau tidak",
            "Buat const shown dengan things.filter. Return sebuah ul berisi shown.map, yang mengembalikan Thing dengan key, thing, dan onToggle. Setelah itu ada li untuk waktu shown.length 0",
          ],
        },
        {
          title: "Jelaskan kenapa barang yang salah tercentang",
          question:
            "Teman Rina membuat daftar yang sama. Di versinya, setiap `Thing` menyimpan centangnya sendiri di state, barisnya memakai `key={index}`, dan barang baru ditambahkan di paling atas. Dia mencentang Socks yang ada di paling atas, lalu menambah Hat. Sekarang Hat yang tercentang, dan Socks tidak. Jelaskan kenapa itu terjadi, dan apa yang harus dia ubah.",
          sample:
            "Key-mu adalah urutannya di daftar. Tadinya Socks punya key 0 dan tercentang. Sekarang Hat ada di paling atas dan punya key 0, jadi React memberikan state baris itu ke Hat, termasuk centangnya. Pakai id barangnya sebagai key, karena id tetap sama waktu barangnya pindah. Lebih bagus lagi kalau packed disimpan di daftarnya, di sebelah nama, karena dengan begitu kamu juga bisa menghitung barang yang sudah masuk tas dan menyembunyikannya.",
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
