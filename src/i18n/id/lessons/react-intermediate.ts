import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/react-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["react"]["lessons"],
  Slug
> = {
  "work-it-out": {
    title: "Hitung, jangan disimpan",
    summary: "Total yang lupa berubah",
    blocks: [
      {
        title: "Catatan di pintu",
        body: "Kamu menghitung kursi dan menulis 12 di catatan yang ditempel di pintu. Ada yang mengambil satu kursi, dan catatannya jadi salah. State yang sebenarnya bisa kamu hitung dari state lain itu catatan seperti itu. Hitung saja saat menggambar. Hasilnya selalu benar, dan untuk daftar yang masih bisa dibaca orang, biayanya tidak akan terasa.",
        code: "const [chairs, setChairs] = useState([])\n\n// Catatan: tiap chairs berubah, ini harus ikut diubah\nconst [count, setCount] = useState(0)\n\n// Dihitung: selalu benar\nconst count = chairs.length",
      },
      {
        title: "Masih harus dikerjakan",
        prompt:
          "Halamannya menampilkan berapa tugas yang tersisa, `left`, yaitu yang belum selesai. Buat `left`, dengan cara yang tidak mungkin salah",
        hints: [
          "tasks sudah tahu jawabannya, jadi tidak ada yang lain yang perlu mengingatnya",
          "Simpan tugas yang belum selesai, lalu lihat ada berapa",
          "Sebuah const left, dengan tasks.filter untuk yang done-nya false, lalu .length",
        ],
      },
      {
        title: "Nama setengah",
        question:
          "Nama depannya Ana dan nama belakangnya Putri. Ada yang mengganti nama belakangnya jadi Dewi. Apa isi `full`?",
        options: ["Ana Dewi", "Ana Putri", "Dewi saja"],
        why: 'Ada yang lupa mengubah catatannya di onLast, dan cepat atau lambat itu pasti terjadi. Dengan const full = first + " " + last tidak ada yang bisa lupa',
      },
      {
        title: "Catatan yang terbuka",
        prompt:
          "Dulu halamannya menyimpan salinan catatan yang terbuka di state. Setelah namanya diganti, yang tampil masih nama lama. Sekarang yang disimpan cuma `openId`. Buat `open`, yaitu catatan dengan `id` itu. `find` mirip filter, tapi cuma mengembalikan item pertama yang kamu jawab ya",
        hints: [
          "Daftarnya punya versi terbaru dari semua catatan. Kamu cuma butuh yang tepat",
          "find mengembalikan item pertama yang kamu jawab ya",
          "Sebuah const open, dengan notes.find untuk yang id-nya openId",
        ],
      },
      {
        title: "Ingat atau hitung",
        question:
          "Sebuah halaman punya daftar produk dan kolom pencarian. Apa yang masuk state?",
        groups: ["State", "Hitung saja"],
        items: [
          {
            text: "Yang diketik orang di kolom pencarian",
            why: "Tidak ada bagian lain di halaman yang bisa memberitahumu apa yang mereka ketik",
          },
          {
            text: "Produk yang cocok dengan pencariannya",
            why: "Semua produk dan teks yang diketik sudah memberimu ini",
          },
          {
            text: "Baris yang menulis 14 hasil",
            why: "Itu panjang dari daftar yang sudah kamu punya",
          },
          {
            text: "Id produk yang mereka buka",
            why: "Cuma orangnya yang tahu dia memilih yang mana, jadi harus diingat",
          },
          {
            text: "Apakah tombol Berikutnya mati, karena ini halaman terakhir",
            why: "Nomor halaman dan jumlah halamannya sudah menjawab itu",
          },
          {
            text: "Nomor halaman yang sedang mereka lihat",
            why: "Dia berubah karena ditekan, dan tidak bisa disimpulkan dari yang lain",
          },
        ],
        hint: "Kalau ini hilang, bisakah kamu mendapatkannya lagi dari yang tersisa?",
      },
    ],
  },
  refs: {
    title: "Pegang tag aslinya",
    summary: "Taruh kursor di tempat yang diharapkan orang",
    blocks: [
      {
        title: "Saku yang tidak dilihat React",
        body: "Kadang kamu butuh tag asli di halaman, misalnya untuk menaruh kursor di sebuah kolom. `useRef(null)` memberimu saku berisi satu hal, `current`. Beri saku itu ke sebuah tag sebagai `ref`, dan setelah digambar, tag-nya ada di dalam. Kamu juga bisa menyimpan hal lain di sana. React tidak melihat isinya, jadi perubahannya tidak pernah meminta render baru.",
      },
      {
        title: "Kembali ke kolomnya",
        prompt:
          "Setelah `Clear`, orang mau langsung mengetik lagi, dan tanpa mouse itu butuh menekan Tab beberapa kali. Tulis sisa `clear`, supaya kursornya kembali ke kolomnya",
        hints: [
          "Kolom aslinya sudah ada di saku, karena input-nya menerima saku itu sebagai ref",
          "Isi sebuah ref ada di current. Dan sebuah kolom tahu cara menerima kursor",
          "Panggil focus() di field.current",
        ],
      },
      {
        title: "Hitungan di dalam saku",
        question: "Ada yang menekan tombol ini tiga kali. Apa tulisannya?",
        options: ["3", "Error, karena ref cuma bisa berisi tag", "0"],
        why: "Sakunya sudah berisi 3, tapi tidak ada yang meminta render baru. Yang tampil di layar tempatnya di state",
      },
      {
        title: "Simpan saat mereka berhenti",
        prompt:
          "Tiap huruf menyimpan teksnya, dan server-nya kewalahan. Simpan satu detik, 1000, setelah huruf terakhir saja. `setTimeout` mengembalikan sebuah nomor, dan `clearTimeout` menghentikan timer dengan nomor itu. Simpan nomornya di `timer` dan tulis sisa `onType`",
        hints: [
          "Tiap huruf memulai tunggu yang baru. Apa yang harus terjadi dengan yang lama?",
          "Nomor timer-nya harus selamat sampai render berikutnya, tapi tidak ada yang perlu melihatnya. Itu gunanya saku",
          "Pertama clearTimeout dengan timer.current. Lalu simpan yang dikembalikan setTimeout di timer.current. Timer-nya memanggil save dengan next",
        ],
      },
      {
        title: "State atau saku",
        question: "Yang ini cocoknya ditaruh di mana?",
        groups: ["State", "Ref"],
        items: [
          {
            text: "Apakah menunya terbuka",
            why: "Orang melihat bedanya, jadi perubahannya harus digambar",
          },
          {
            text: "Nomor timer yang sedang jalan, untuk dihentikan nanti",
            why: "Tidak ada yang pernah melihatnya, dan dia harus selamat sampai render berikutnya",
          },
          {
            text: "Video di halaman, supaya sebuah tombol bisa memanggil `play()`",
            why: "Kamu butuh benda aslinya di halaman, bukan sesuatu untuk ditampilkan",
          },
          {
            text: "Sisa lagunya berapa detik, di sebelah barisnya",
            why: "Dia ada di layar, dan harus bergerak",
          },
          {
            text: "Foto mana yang tampil, dari sepuluh foto",
            why: "Foto lain berarti render lain di layar",
          },
        ],
        hint: "Kalau ini berubah, apakah layarnya harus ikut berubah?",
      },
    ],
  },
  effects: {
    title: "Seirama dengan dunia luar",
    summary: "Chat yang tidak pernah ditutup",
    blocks: [
      {
        title: "Colok, lalu cabut",
        body: "Ada hal yang hidup di luar React: koneksi chat, timer, judul tab. Effect menjaga salah satunya tetap seirama dengan component-mu. Setelah menggambar, `useEffect` mencolokkannya. Function yang dia kembalikan mencabutnya. Daftar di akhir menyebut dia bergantung pada apa. Kalau ada isinya yang berubah, React mencabut colokan lama dulu, baru memasang yang baru.",
        code: "useEffect(() => {\n  const chat = connect(room) // colok\n  return () => chat.leave() // cabut\n}, [room]) // lagi kalau room berubah",
      },
      {
        title: "Judul tab",
        prompt:
          "Tulis effect yang menjaga judul tab browser tetap seirama: dengan 3 pesan yang belum dibaca, `document.title` isinya `3 unread`",
        hints: [
          "Tab bukan bagian dari yang kamu gambar, jadi dia harus diberi tahu",
          "Di sini tidak ada yang perlu dicabut, jadi cuma dua bagian: apa yang dilakukan, dan bergantung pada apa",
          "useEffect dengan function yang mengisi document.title dengan unread dan kata unread, lalu daftar berisi unread",
        ],
      },
      {
        title: "Pindah ruangan",
        prompt:
          "Tulis effect yang masuk ke `room` dengan `connect` dari `chat.js`. Kalau orangnya pindah ruangan atau menutup chat, dia keluar dari yang lama",
        hints: [
          "Tiga hal: colok, cara mencabutnya, dan bergantung pada apa",
          "Yang dikembalikan connect tahu cara keluar. Effect-nya harus mengembalikan function yang melakukan itu nanti, bukan langsung melakukannya",
          "Di dalam useEffect: simpan connect(room) di sebuah const, dan return function yang memanggil leave-nya. Daftarnya berisi room",
        ],
      },
      {
        title: "Masuk, keluar, masuk",
        question:
          "Di komputermu sendiri, membuka chat mencetak join, leave, join. Di situs aslinya cuma satu join. Proyek baru membungkus aplikasinya dengan `<StrictMode>`, yang mencari kesalahan selama kamu membangun. Apa yang terjadi?",
        options: [
          "Daftar di akhir salah, jadi effect-nya jalan dua kali",
          "React menguji pembersihanmu: dia memasang, mencabut, lalu memasang lagi",
          "Component-nya ada dua kali di halaman",
        ],
        why: "Strict Mode melakukan ini cuma selama kamu membangun. Kalau leave bekerja dengan benar, tidak ada yang merasakannya. Kalau join yang kedua jadi masalah, berarti pembersihannya yang kurang. Jangan matikan Strict Mode untuk menyembunyikannya",
      },
      {
        title: "Escape menutupnya",
        prompt:
          "Selama `Hint` ada di halaman, menekan Escape di mana pun memanggil `onClose`. Dengarkan di `window` dengan `addEventListener`, dan berhenti dengan `removeEventListener` dan function yang sama. Tombol yang ditekan ada di `e.key`",
        hints: [
          "window bukan sesuatu yang digambar React, jadi mendengarkannya berarti mencolokkan sesuatu",
          "Kedua panggilan itu butuh function yang persis sama, jadi beri nama dulu. Di dalamnya, lihat e.key",
          'Di dalam useEffect: sebuah const berisi function yang memanggil onClose kalau e.key itu "Escape". Pasang di window untuk "keydown", return function yang melepasnya, dan taruh onClose di daftarnya',
        ],
      },
    ],
  },
  dependencies: {
    title: "Yang dibaca effect",
    summary: "Jam yang tiba-tiba berhenti",
    blocks: [
      {
        title: "Ini bukan jadwal",
        body: "Daftar di akhir bukan soal kapan kamu mau effect-nya jalan. Isinya semua props, state dan nilai dari render itu yang dibaca effect-nya. Kalau ada yang tidak ditulis, effect-nya terus memegang nilai lama. Kalau seluruh daftarnya tidak ada, dia jalan setelah tiap render. React membandingkan seperti dengan amplop: object baru dianggap berbeda, walaupun isinya sama. Function setter state dan ref selalu sama, jadi boleh tidak ditulis.",
        code: "useEffect(() => { … }) // setelah tiap render\nuseEffect(() => { … }, []) // tidak membaca yang bisa berubah\nuseEffect(() => { … }, [room]) // membaca room",
      },
      {
        title: "Jam yang berhenti",
        question: "Apa yang ditampilkan jam ini setelah lima detik?",
        options: ["1", "5", "0"],
        why: "Effect-nya jalan sekali, di render yang seconds-nya 0. Jadi tiap detik dia meminta 0 + 1. Daftar kosong berarti dia tidak membaca apa-apa, dan itu tidak benar",
      },
      {
        title: "Biar dia jalan terus",
        prompt:
          "Tulis baris di dalam timer-nya, supaya jamnya terus jalan. Effect-nya harus memulai satu timer dan tidak pernah yang kedua, jadi daftarnya tetap kosong",
        hints: [
          "Effect-nya tidak boleh membaca seconds, karena kalau begitu seconds harus ada di daftarnya",
          "Di State itu potret, Add 3 punya masalah yang sama. Siapa yang bisa memberimu angka terbaru?",
          "Panggil setSeconds dengan function yang menerima angka terbaru dan mengembalikan satu lebih banyak",
        ],
      },
      {
        title: "Selalu yang baru",
        question:
          "Halamannya punya chat dan kolom teks. Apa yang terjadi kalau ada yang mengetik hello di kolomnya?",
        options: [
          "Tidak ada apa-apa dengan chat-nya, karena room tetap sama",
          "Chat-nya masuk sekali lagi, setelah huruf terakhir",
          "Dia keluar dan masuk lagi di tiap huruf",
        ],
        why: "Tiap huruf menggambar ulang, dan tiap render membuat options baru. Kelihatannya sama, tapi itu object lain. Buat di dalam effect-nya, dan taruh room di daftarnya. React Compiler mungkin menjaga options tetap sama, tapi jangan mengandalkannya untuk menentukan kapan sebuah effect jalan",
      },
      {
        title: "Mengetik dengan tenang",
        prompt:
          "Sekarang perbaiki. Tulis effect-nya: dia masuk dengan object yang berisi `room`, dan mengetik tidak mengganggu chat-nya",
        hints: [
          "Ada isi daftar yang baru di tiap render. Apa yang sebenarnya dibaca effect ini?",
          "Buat object-nya di tempat yang tidak dilihat siapa pun. Maka dia tidak perlu ada di daftar",
          "Di dalam useEffect: connect dengan object yang dibuat di situ juga, dan function yang keluar. Daftarnya cuma berisi room",
        ],
      },
      {
        title: "Tanpa masuk lagi",
        prompt:
          "Chat-nya berbunyi untuk tiap pesan, kecuali kalau `muted`. Dengan `muted` di daftar, membisukan berarti keluar lalu masuk lagi. `useEffectEvent` membuat function yang bisa dipanggil effect dan selalu melihat nilai terbaru, jadi dia tidak masuk daftar. Dia cuma untuk dipanggil effect, tidak pernah diserahkan ke component, dan bukan cara untuk menghilangkan sesuatu yang memang harus ditanggapi effect-nya. Buat `onMessage` dengannya: dia menerima `text`, dan memanggil `play` dengan teks itu kalau chat-nya tidak dibisukan",
        hints: [
          "Ini function dengan satu pengecekan di dalamnya, dibungkus useEffectEvent",
          "Dia menerima teksnya dari chat, dan boleh membaca muted, karena dia selalu melihat yang terbaru",
          "const onMessage itu useEffectEvent dengan function di dalamnya. Function itu menerima teksnya, dan memanggil play(text) kalau muted false",
        ],
      },
    ],
  },
  "not-an-effect": {
    title: "Mungkin kamu tidak butuh",
    summary: "Pesan yang muncul lagi setelah refresh",
    blocks: [
      {
        title: "Kenapa dia harus jalan",
        body: "Sebelum menulis effect, tanya dulu kenapa kodenya harus jalan. Karena ada yang menekan sesuatu? Tempatnya di function untuk tekanan itu. Karena bisa disimpulkan dari yang sudah ada? Hitung saat menggambar. Baru kalau ada sesuatu di luar React yang harus mengikuti selama component-nya di layar, itu effect. Kebanyakan effect yang ditulis orang sebenarnya salah satu dari dua yang pertama.",
      },
      {
        title: "Tiga tempat",
        question: "Yang ini cocoknya ditaruh di mana?",
        groups: ["Saat ditekan", "Saat render", "Effect"],
        items: [
          {
            text: "Mengirim pesanan ke server setelah orang membayar",
            why: "Membayar itu alasannya. Membuka halamannya lagi tidak boleh mengirimnya lagi",
          },
          {
            text: "Total harga dari isi keranjang",
            why: "Keranjangnya sudah berisi semua yang kamu butuhkan untuk tahu itu",
          },
          {
            text: "Menjaga peta dari library lain tetap di kota yang dipilih",
            why: "Petanya bukan milik React, dan dia harus mengikuti selama ditampilkan",
          },
          {
            text: "Mengucapkan terima kasih setelah orang mengirim form",
            why: "Ini soal yang baru dilakukan orangnya, bukan soal yang ada di layar",
          },
          {
            text: "Cuma menampilkan tugas yang belum selesai",
            why: "Daftarnya dan saringannya langsung memberimu jawabannya",
          },
          {
            text: "Tetap terhubung ke chat selama ruangannya terbuka",
            why: "Koneksinya hidup di luar, dan harus berakhir saat ruangannya ditutup",
          },
        ],
        hint: "Apa yang membuatnya jalan: orang, data yang kamu punya, atau karena dia ada di layar?",
      },
      {
        title: "Satu render cukup",
        prompt:
          "Versi lamanya menyimpan `shown` di state dan mengisinya di sebuah effect. Jadi tiap huruf menggambar halamannya dua kali, dan yang pertama masih dengan daftar lama. Buat `shown` tanpa state dan tanpa effect: nama-nama yang mengandung `text`",
        hints: [
          "Daftar nama dan teksnya dua-duanya ada saat menggambar",
          "Satu baris dengan filter cukup",
          "Sebuah const shown, dengan names.filter untuk nama yang mengandung teksnya",
        ],
      },
      {
        title: "Cuma setelah ditekan",
        prompt:
          "Dulu ada effect yang bilang Added tiap kali `cart` tidak kosong. Jadi dia juga mengatakannya saat orang membuka halaman dengan keranjang yang sudah berisi. Tulis isi `add` tanpa effect: produknya masuk keranjang, dan `say` menyebut produk yang mana",
        cases: ["keranjangnya kosong"],
        hints: [
          "Di sini kamu tahu persis apa yang terjadi, dan produknya yang mana",
          "Dua baris: satu untuk keranjangnya, satu untuk pesannya",
          "setCart dengan daftar baru yang punya name di akhir, lalu say dengan Added dan namanya",
        ],
      },
      {
        title: "Domino",
        question:
          "Form-nya berisi Indonesia, Solo dan sebuah jalan, dan siap dikirim. Ada yang memilih negara lain, satu kali. Berapa kali React menggambar form-nya?",
        options: ["Sekali", "Dua kali", "Empat kali"],
        why: "Tiap effect menunggu satu render, lalu meminta render berikutnya. Di antaranya, halamannya menampilkan negara baru dengan kota lama. Satu function untuk pilihannya mengubah keempatnya sekaligus, dalam satu render. (Selama kamu membangun, Strict Mode memanggil component-mu dua kali untuk masing-masing)",
      },
      {
        title: "Dua pesanan",
        question:
          "Tombol Bayar buatan rekan setimmu mengubah `paid` jadi true, dan sebuah effect mengirim pesanannya kalau `paid` true. Beberapa pelanggan membayar sekali tapi dapat dua pesanan: mereka mengubah isi keranjang selagi halaman terima kasihnya masih dimuat. Dia mau menambah state kedua, `sent`, untuk mencegahnya. Apa yang kamu katakan?",
        sample:
          "Effect-nya tidak jalan karena ada yang membayar. Dia jalan karena ada isi daftarnya yang berubah, dan cart ada di daftar itu. Jadi keranjang yang berubah setelah dibayar mengirim pesanannya sekali lagi. State bernama sent cuma menambal satu kasus itu, dan jadi satu hal lagi yang harus dijaga. Kirim pesanannya di function tombol Bayar. Dengan begitu satu tekanan berarti satu pesanan, dan effect-nya tidak dibutuhkan sama sekali.",
      },
    ],
  },
  loading: {
    title: "Menunggu juga satu layar",
    summary: "Toko yang bilang tidak punya apa-apa",
    blocks: [
      {
        title: "Yang dikatakan pelayan",
        body: "Kamu memesan di restoran. Pelayannya bisa bilang: sedang dibuat, dapurnya tutup, sudah habis, atau silakan dinikmati. Empat jawaban yang berbeda. Halaman yang memuat data punya empat jawaban yang sama, dan orang melihat semuanya. Jadi simpan satu state yang menyebut sekarang yang mana. Tiga state terpisah bisa bilang sedang dibuat dan tutup di saat yang sama.",
        code: '{ is: "loading" }\n{ is: "failed", error }\n{ is: "done", orders: [] } // sudah habis\n{ is: "done", orders: [tea, cake] }',
      },
      {
        title: "Tanya, lalu ingat",
        prompt:
          "Tulis effect-nya. Dia memanggil `loadOrders` sekali, saat halamannya dibuka, dan setelah itu tidak lagi. Nanti promise itu memberimu `orders`, atau gagal dengan sebuah `error`. Simpan salah satunya di `state`, dengan bentuk seperti di langkah bacaan",
        cases: ["server-nya sibuk"],
        hints: [
          "Memuat halaman bukan tekanan tombol. Datanya harus datang karena component-nya ada di layar",
          "Method .then menerima dua function: satu untuk jawabannya, dan satu untuk kalau gagal. Function async dengan try dan catch di dalam effect juga bisa",
          'Di dalam useEffect dengan daftar kosong: loadOrders().then dengan function yang menyimpan { is: "done", orders }, dan satu lagi yang menyimpan { is: "failed", error }',
        ],
      },
      {
        title: "Keempatnya",
        prompt:
          "`Orders` menerima `state`-nya. Tulis layar-layar di atas daftarnya, masing-masing sebuah `p`: `Loading` selama memuat, `Couldn't load your orders` kalau gagal, dan `No orders yet` kalau tidak ada pesanan. `Page` membungkusnya dengan `section` yang punya `aria-live`, jadi screen reader membacakan yang berubah di dalamnya",
        hints: [
          "Tiap layar itu sebuah if dengan return sendiri, seperti Belum datang di Dasar",
          "Yang mana dari keempatnya yang punya pesanan untuk dihitung? Minta length-nya cuma kalau memang ada",
          "Tiga if: state.is loading, state.is failed, lalu state.orders.length sama dengan 0. Masing-masing return p-nya sendiri",
        ],
      },
      {
        title: "Tiga sakelar",
        question:
          "Percobaan pertama gagal. Orangnya menekan Coba lagi, dan sekarang berhasil. Apa yang tampil di halaman ini?",
        options: [
          "Cuma daftarnya",
          "Daftarnya, dan Couldn't load masih ada",
          "Cuma Couldn't load",
        ],
        why: "Tidak ada yang mematikan error lagi. Dengan satu state yang cuma bisa satu hal, done menggantikan failed dengan sendirinya",
      },
      {
        title: "Coba lagi",
        prompt:
          "Effect-nya jalan lagi kalau `round` berubah. Tulis `retry` dengan itu, dan orang langsung melihat ada yang terjadi: `Loading` muncul lagi",
        hints: [
          "Ada dua hal yang berubah saat ditekan: yang dilihat orang, dan angka yang diperhatikan effect-nya",
          "React melakukan keduanya dalam satu render. Urutannya tidak penting",
          'Sebuah function retry yang memanggil setState dengan { is: "loading" } dan setRound dengan satu lebih banyak',
        ],
      },
    ],
  },
  "late-answer": {
    title: "Jawaban yang datang terlambat",
    summary: "Dua pertanyaan dan satu layar",
    blocks: [
      {
        title: "Dua yang sedang di jalan",
        body: "Kamu mengetik te lalu tea. Sekarang ada dua pertanyaan di jalan, dan tidak ada yang menjamin jawabannya kembali dengan urutan yang sama. Kalau jawaban untuk te datang terakhir, dia yang menang, dan daftarnya salah. Jadi beri tiap effect bendera sendiri.\n\nPembersihannya mengangkat bendera itu, dan jawaban yang terlambat tahu tidak ada yang menunggunya. Di aplikasi sungguhan ini tugas framework atau library seperti TanStack Query, yang juga mengingat jawabannya. Di sini kamu melihat masalah yang mereka selesaikan.",
      },
      {
        title: "Siapa yang menang",
        question:
          "Ada yang mengetik te, dan 0,1 detik kemudian tea. Jawaban untuk te butuh 0,8 detik, untuk tea 0,3. Effect ini tidak punya bendera. Apa yang ada di layar setelah dua detik?",
        options: [
          "Hasil untuk tea, karena itu yang ada di kolomnya",
          "Kedua daftar, yang satu setelah yang lain",
          "Hasil untuk te",
        ],
        why: "tea kembali lebih dulu dan sempat tampil. Lalu te datang dan menggantikannya. Dengan koneksimu sendiri yang cepat, kamu tidak akan pernah melihat ini",
      },
      {
        title: "Cuma yang terakhir",
        prompt:
          "Tulis effect-nya: dia menanyakan `text` ke `search` dan menyimpan jawabannya di `results`, tapi jawaban untuk teks yang lebih lama tidak pernah tampil",
        hints: [
          "Effect untuk teks yang lama dibersihkan saat teksnya berubah. Itu saatnya memberi tahu dia",
          "Bentuknya sama seperti di langkah bacaan. Variabel di dalam effect milik satu kali jalan itu saja",
          "Di dalam useEffect: let old = false. search(text).then mengecek old sebelum setResults. Return function yang mengubah old jadi true. Daftarnya berisi teksnya",
        ],
      },
      {
        title: "Async di depan",
        question:
          "Ada yang membuat effect-nya sendiri async. React protes. Kenapa?",
        options: [
          "Function async mengembalikan promise, padahal React mengharapkan pembersihan di sana",
          "await tidak jalan di dalam component",
          "Effect tidak bisa mengubah state belakangan",
        ],
        why: "Yang dikembalikan effect itu cara mencabut colokannya, dan promise tidak bisa dipanggil. Buat function async di dalam effect-nya, lalu panggil di sana",
      },
      {
        title: "Tunggu sampai berhenti",
        prompt:
          "Sekarang tiap huruf jadi pertanyaan untuk server. Tulis effect-nya supaya dia baru bertanya kalau tidak ada yang mengetik selama 300 milidetik. Jawaban lama tetap tidak pernah tampil, juga kalau dia sudah di jalan. `setTimeout` memulai tunggu dan mengembalikan nomornya, `clearTimeout` menghentikannya",
        hints: [
          "Pertanyaannya sendiri pindah ke dalam timer. Apa yang terjadi dengan timer itu saat huruf berikutnya datang?",
          "Pembersihannya jalan di tiap huruf baru. Sekarang tugasnya dua",
          "Di sekeliling search: const id = setTimeout(…, 300). Di pembersihannya: old = true dan clearTimeout(id)",
        ],
      },
    ],
  },
  "own-hook": {
    title: "Hook buatanmu",
    summary: "Tiga salinan kode yang sama, dan satu yang sudah diperbaiki",
    blocks: [
      {
        title: "Resep, bukan panci",
        body: "Dua component butuh state dan effect yang sama. Kalau kodenya disalin, suatu hari cuma satu yang diperbaiki orang. Taruh di function buatanmu saja. Namanya diawali `use`, dan dia bisa memakai hook lain. Ini resep, bukan panci: semua yang mengikutinya memasak masakannya sendiri. Yang dibagi itu caranya, bukan isinya.",
      },
      {
        title: "Nyala dan mati",
        prompt:
          "Kedua component memakai `useToggle`, tapi belum ada yang menulisnya. Dia menerima nilai awalnya, dan mengembalikan daftar berisi dua: nilainya sekarang, dan function yang membaliknya",
        hints: [
          "Ini function biasa yang memakai useState dan mengembalikan sesuatu",
          "useCount di langkah bacaan bentuknya sama. Apa yang dilakukan hal keduamu?",
          "function useToggle(start): useState(start), sebuah function yang mengisi kebalikannya, dan return [on, toggle]",
        ],
      },
      {
        title: "Keranjang yang sama",
        question:
          "`Header` dan `Shop` dua-duanya memanggil `useCart()`, dan di dalamnya ada `useState([])`. Shop menambah satu teh. Apa yang ditampilkan Header?",
        options: [
          "Satu teh",
          "Satu teh, setelah render berikutnya",
          "Keranjang kosong",
        ],
        why: "Masing-masing punya keranjang sendiri. Hook berbagi kode, bukan state. Untuk berbagi keranjangnya, simpan di induk yang sama-sama mereka punya",
      },
      {
        title: "Besok masih ada",
        prompt:
          "Tulis `useSaved`. Dia bekerja seperti `useState` untuk sebuah teks, tapi juga menyimpannya di `localStorage`, yang masih ada setelah halamannya dimuat ulang. `localStorage.getItem(key)` memberi teks yang tersimpan, atau `null` kalau tidak ada, dan `localStorage.setItem(key, value)` menyimpannya. Awalnya dia memakai yang tersimpan, dan kalau tidak ada, `start`. Beri `useState` sebuah function, dan React cuma memanggilnya untuk render pertama",
        hints: [
          "Dua saat: membaca yang tersimpan di awal, dan mencatatnya saat berubah. (Di halaman yang digambar server lebih dulu, membacanya harus menunggu. Itu untuk Lanjutan)",
          "localStorage hidup di luar React, jadi menjaganya seirama itu tugas effect. getItem mengembalikan null kalau tidak ada apa-apa",
          "useState dengan function yang mengembalikan localStorage.getItem(key) ?? start. Sebuah effect yang memanggil setItem dengan key dan value, dan keduanya di daftarnya. Return [value, setValue]",
        ],
      },
      {
        title: "Hook di balik if",
        question:
          "Ini jalan, sampai orangnya keluar dari akunnya. Lalu React berhenti dengan error. Kenapa?",
        options: [
          "user.name sudah tidak ada lagi",
          "React menghitung hook, dan render ini punya satu lebih sedikit dari yang tadi",
          "Satu component cuma boleh punya satu useState",
        ],
        why: "Hook tidak punya nama, jadi React memakai urutannya: pertama, kedua, ketiga. Tiap render harus memanggil hook yang sama dengan urutan yang sama. Taruh semuanya di atas return pertama, atau pecah component-nya jadi dua",
      },
      {
        title: "Selangkah di belakang",
        prompt:
          "Tulis `useLater`. Dia mengembalikan `value` yang dia terima, tapi baru setelah nilai itu tidak berubah selama `ms` milidetik. Sebelum itu dia mengembalikan yang sebelumnya",
        hints: [
          "Ini Tunggu sampai berhenti dari pelajaran sebelumnya, tanpa pencariannya",
          "Dia butuh state untuk nilai yang terlambat, dan effect yang mengubahnya setelah beberapa saat. Nilai baru harus menghentikan timer lama",
          "useState(value), effect dengan setTimeout yang memanggil setLate(value) dan pembersihan dengan clearTimeout, value dan ms di daftarnya, lalu return late",
        ],
      },
    ],
  },
  context: {
    title: "Lewati yang di tengah",
    summary: "Prop yang berpindah lima tangan",
    blocks: [
      {
        title: "Stasiun radio",
        body: "Halamannya tahu siapa yang login, dan foto kecil jauh di dalam membutuhkannya. Semua yang di tengah harus mengopernya. Context itu stasiun radio: halamannya memancarkan, dan component mana pun di bawahnya bisa menyetel lewat `useContext`. Kalau nilainya berubah, semua yang mendengarkan digambar lagi. Asal nilainya jadi tidak kelihatan, jadi pakai untuk yang dibutuhkan banyak orang, dan coba props dulu.",
        code: 'import { createContext, useContext } from "react"\n\nconst Theme = createContext("light")\n\nfunction Page() {\n  return (\n    <Theme value="dark">\n      <Menu />\n    </Theme>\n  )\n}\n\n// Di mana pun di dalam Menu\nconst theme = useContext(Theme)',
      },
      {
        title: "Setel radionya",
        prompt:
          "`User` itu context berisi orang yang sedang login. Tulis `Avatar`: sebuah `p` berisi `Hi,` dan `name`-nya. `Header` dan `Bar` tidak mengoper apa pun, dan itu harus tetap begitu",
        cases: ["tidak ada yang memancarkan apa-apa"],
        hints: [
          "Avatar tidak menerima props. Dia harus meminta user-nya sendiri",
          "useContext mau tahu stasiun yang mana, lalu mengembalikan yang dipancarkannya",
          "Di dalam Avatar: const user = useContext(User). Lalu sebuah p berisi Hi, dan user.name",
        ],
      },
      {
        title: "Mengudara",
        prompt:
          "`Text` mendengarkan `Lang`. Taruh `Text` dan `Footer` di halaman, supaya semuanya menerima bahasa dari state `lang`, juga setelah tombolnya ditekan",
        hints: [
          "Harus ada yang memancarkan isi lang ke semua yang ada di bawahnya",
          "Context dipakai sebagai tag, dengan nilainya di sana, mengelilingi semua yang harus mendengar. Component teksnya minta dua kata",
          'Sebuah Lang dengan value={lang}. Di dalamnya component teksnya dengan en="Hello" dan id="Halo", lalu Footer-nya',
        ],
      },
      {
        title: "Dua stasiun",
        question: "Apa yang diterima `Label` dari `useContext(Theme)`?",
        options: [
          "light, karena itu yang terdekat di atasnya",
          "dark, karena yang di luar lebih dulu",
          "Error, karena ada dua",
        ],
        why: "useContext mencari ke atas dari tempatnya, dan berhenti di yang pertama ketemu. Jadi satu bagian halaman bisa punya tema yang berbeda dari sisanya",
      },
      {
        title: "Tanpa stasiun",
        prompt:
          "Sebelum memakai context, lihat dulu siapa yang benar-benar butuh. `Layout` cuma mengoper `user` ke `Menu`. Tulis yang dikembalikan `Page`, supaya `Layout` tidak pernah mendengar soal user: taruh `Menu` di dalamnya",
        hints: [
          "Yang di paling atas punya user-nya, dan dia juga bisa membuat Menu-nya",
          "Layout menampilkan apa pun yang ada di antara tag-nya. Kamu melakukan ini dengan Box di Dasar",
          "return sebuah Layout, dan di antara tag-nya sebuah Menu dengan user={user}",
        ],
      },
      {
        title: "Radio atau diantar",
        question:
          "Bagaimana cara masing-masing ini sampai ke tempat yang butuh?",
        groups: ["Context", "Props"],
        items: [
          {
            text: "Bahasanya, untuk hampir semua teks di aplikasi",
            why: "Ratusan tempat membutuhkannya, dan yang di tengah tidak peduli",
          },
          {
            text: "Judul dari satu kartu",
            why: "Yang menaruh kartunya di halaman sudah tahu judulnya. Cuma satu langkah ke bawah",
          },
          {
            text: "Yang diketik di kolom pencarian, untuk daftar tepat di bawahnya",
            why: "Induk mereka bisa menyimpannya dan memberikannya ke keduanya",
          },
          {
            text: "Siapa yang login, untuk menu, komentar dan pengaturan",
            why: "Semuanya berjauhan, dan yang di antaranya cuma akan mengoper",
          },
          {
            text: "Apa yang harus dilakukan sebuah tombol saat ditekan",
            why: "Kamu mau membacanya di sebelah tombolnya, bukan mencarinya dulu",
          },
        ],
        hint: "Berapa banyak yang membutuhkannya, dan sejauh apa mereka?",
      },
    ],
  },
  reducer: {
    title: "Sebutkan apa yang terjadi",
    summary: "Lima state yang harus berubah bersama",
    blocks: [
      {
        title: "Slip di bank",
        body: "Di bank kamu tidak masuk ke balik loket untuk mengubah saldomu. Kamu menyerahkan slip berisi apa yang terjadi, dan petugasnya yang mencatat. `useReducer` bekerja seperti itu. Tombol melakukan `dispatch` sebuah slip, yaitu action. Satu function, reducer-nya, menerima state dan slipnya, lalu mengembalikan state berikutnya. Jadi semua cara mengubahnya ada di satu tempat.",
      },
      {
        title: "Satu lagi yang sama",
        prompt:
          "Tulis aturan untuk action `added`. Dia punya `name`. Barang yang sudah ada di keranjang `count`-nya bertambah satu, dan barang baru masuk di akhir dengan `count` 1",
        hints: [
          "Ada dua keadaan: sudah ada yang bernama ini, atau belum?",
          "some memberi tahu kamu apakah dia ada. Setelah itu sama seperti mencentang satu, atau menambah satu, dari Beri React yang baru",
          "Kalau action.type itu added: kalau ada item bernama action.name, return cart.map dengan count + 1 untuk yang itu. Kalau tidak, return [...cart, { name: action.name, count: 1 }]",
        ],
      },
      {
        title: "Serahkan slipnya",
        prompt:
          "Reducer-nya sudah jadi. Tulis kedua tombolnya: `Play` mengirim action bertipe `played` dengan `song` `Bintang`, dan `Stop` mengirim action bertipe `stopped`",
        hints: [
          "Tombolnya sendiri tidak mengubah apa-apa. Mereka menyebutkan apa yang terjadi",
          "dispatch menerima satu object. Reducer-nya membaca type-nya, dan untuk salah satunya juga song-nya",
          'Dua tombol dengan arrow function di onClick. Yang satu memanggil dispatch dengan { type: "played", song: "Bintang" }, yang lain dengan { type: "stopped" }',
        ],
      },
      {
        title: "Petugas yang menghapus",
        question:
          "Ada yang menekan Tambah, dan halamannya tidak berubah. Apa yang salah dengan reducer ini?",
        options: [
          "dispatch harusnya menerima itemnya, bukan object dengan type",
          "Baris terakhir mengembalikan items yang lama, jadi push-nya hilang",
          "Dia mengembalikan daftar yang sama, jadi React tidak melihat perubahan",
        ],
        why: "Ini amplop itu lagi. Reducer harus mengembalikan state baru dan tidak menyentuh yang lama: [...items, action.item]",
      },
      {
        title: "Tidak pernah dua sekaligus",
        prompt:
          "Tulis reducer untuk halaman yang memuat data. `started` membuat `is` jadi loading. `failed` membuat `is` jadi failed, dengan `error` dari action-nya. `loaded` membuat `is` jadi done, dengan `items` dari action-nya. Tidak ada sisa dari state lama, dan action yang tidak dia kenal tidak mengubah apa-apa. Beri nama `reducer`",
        hints: [
          "Tiga slip, tiga state baru. Dan apa yang dia lakukan dengan slip yang tidak dia kenal?",
          "Kembalikan object yang benar-benar baru tiap kali. Jangan mulai dengan ...state di sini, atau error lama ikut terbawa",
          "function reducer(state, action) dengan tiga if untuk action.type. Masing-masing return object-nya sendiri, dan di akhir return state",
        ],
      },
      {
        title: "Di sini pakai yang mana",
        question:
          "Sebuah halaman cuma perlu mengingat satu hal: apakah menunya terbuka? Satu tombol membaliknya. Kamu pakai apa?",
        options: [
          "useReducer, supaya nanti bisa ditambah action lain",
          "useState",
          "useRef, supaya halamannya tidak digambar percuma",
        ],
        why: "Reducer berguna kalau ada banyak cara untuk mengubah hal yang sama, atau kalau beberapa nilai harus berubah bersama. Untuk satu sakelar, dia cuma menambah bacaan. Dan ref tidak menggambar, jadi tidak ada yang melihat menunya terbuka",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Pencarian perpustakaan",
    summary: "Pencarian yang tidak pernah bohong",
    blocks: [
      {
        title: "Perpustakaan buka sampai malam",
        body: "Perpustakaan kota mau punya halaman pencarian. Server-nya lambat dan kadang mati, dan kata yang pendek paling lama dijawab. Orang mengetik cepat dan berubah pikiran. Sebagian memakai screen reader. Apa pun yang terjadi, halamannya harus mengatakan yang benar saat ini. Dan buku yang mereka suka masuk ke daftar, untuk diambil nanti.",
      },
      {
        title: "Pencariannya",
        prompt:
          'Tulis isi `useSearch`. Dia mengembalikan keadaan pencariannya. Dengan `text` kosong itu `{ is: "idle" }`, dan tidak ada yang bertanya ke server. Selain itu `{ is: "loading" }` sampai jawaban untuk teks yang persis ini datang, lalu `{ is: "done", books }` atau `{ is: "failed" }`. Jawaban untuk teks yang lebih lama tidak pernah tampil',
        hints: [
          "Cuma jawabannya yang harus diingat. Idle atau loading bisa kamu simpulkan dari teksnya",
          "Simpan bersama tiap jawaban, itu untuk teks yang mana. Kalau bukan teks yang sekarang, berarti kamu masih menunggu. Dan kegagalan juga bisa datang terlambat",
          "Sebuah state untuk jawabannya. Effect yang berhenti kalau teksnya kosong, dan kalau tidak: bertanya, mengecek bendera di kedua function, dan menyimpan teksnya bersama jawabannya. Di bawahnya tiga return: idle, loading, atau jawabannya",
        ],
      },
      {
        title: "Yang dilihat orang",
        prompt:
          "Tulis `Results`. Dia menerima `state`. Idle tidak menampilkan apa-apa. Loading: sebuah `p` berisi `Searching`. Failed: sebuah `p` berisi `The library doesn't answer`. Tidak ada buku: sebuah `p` berisi `Nothing found`. Selain itu sebuah `ul` dengan satu `li` untuk tiap judul. Halamannya sudah membacakan yang berubah, itu sudah terpasang",
        hints: [
          "Lima layar, dan cuma satu yang punya buku untuk ditampilkan",
          "Satu if dengan return untuk masing-masing. Minta length dari books cuma kalau memang ada yang bisa dihitung",
          "Component yang mengembalikan null, salah satu dari tiga p, atau sebuah ul dengan map dan key",
        ],
      },
      {
        title: "Daftar yang mau diambil",
        prompt:
          "Tulis reducer untuk daftar judulnya. `saved` menaruh `title` di akhir, tapi judul yang sama tidak pernah dua kali. `removed` mengeluarkan `title` itu. Daftar lamanya tidak pernah berubah, dan action yang tidak dia kenal tidak mengubah apa-apa. Beri nama `reducer`",
        cases: ["yang dikeluarkan judul terakhir"],
        hints: [
          "Dua slip, dan satu lagi yang belum pernah dia dengar",
          "Apa yang dia kembalikan kalau judulnya sudah ada?",
          "function reducer(titles, action): untuk saved, daftar yang sama kalau judulnya sudah ada, dan kalau belum, daftar baru dengan judul itu di akhir. Untuk removed, sebuah filter. Di akhir, return titles",
        ],
      },
      {
        title: "Dua effect terlalu banyak",
        question:
          "Rekan setimmu menambahkan ini ke halamannya. Apa yang salah dengan masing-masing, dan apa yang harus ditulis sebagai gantinya?",
        sample:
          "count sudah ada di dalam titles, jadi const count = titles.length sudah cukup. Dengan effect, selalu ada satu render dengan angka lama. Pesannya harus datang dari menekan Simpan. Effect ini jalan tiap kali daftarnya berubah, jadi dia juga bilang tersimpan setelah kamu menghapus buku, atau saat halamannya dibuka dengan daftar dari kemarin. Panggil say di function tombol Simpan, dan kedua effect itu bisa dihapus.",
      },
    ],
  },
}
