import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/react-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["react"]["lessons"],
  Slug
> = {
  "work-it-out": {
    title: "Menghitung nilai tanpa menyimpannya",
    summary: "Menyimpan di state cuma yang tidak bisa didapat dari tempat lain",
    blocks: [
      {
        title: "Yang bisa dihitung tidak perlu disimpan di state",
        body: "Kadang sebuah nilai bisa didapat dari state lain. Kalau `chairs` adalah array di state, jumlah kursinya adalah `chairs.length`. Angka itu bisa saja kamu simpan di state juga, tapi setiap perubahan `chairs` jadi harus mengubah keduanya. Sekali lupa, halamannya menampilkan angka yang salah.\n\nJadi hitung nilainya di dalam component, setiap kali di-render. Kalau `chairs` berubah, React me-render lagi dan baris itu jalan lagi, jadi `count` selalu benar. Ini namanya derived state.\n\nKode ini menunjukkan kedua cara, dan kamu cuma menulis salah satunya. `count` yang pertama adalah state kedua. Yang kedua cuma `const` biasa. Untuk daftar berisi beberapa ratus item, hitungan ini cepat sekali sampai tidak terasa.",
        code: "const [chairs, setChairs] = useState([])\n\n// Disimpan: setiap chairs berubah, ini harus ikut diubah\nconst [count, setCount] = useState(0)\n\n// Dihitung: selalu benar\nconst count = chairs.length",
      },
      {
        title: "Tampilkan berapa tugas yang tersisa",
        prompt:
          "Halamannya menampilkan berapa tugas yang belum selesai. Buat `left`, yaitu jumlah tugas di `tasks` yang `done`-nya `false`. Angkanya harus tetap benar waktu ada yang mencentang tugas, tanpa mengubah `toggle`",
        hints: [
          "Jumlahnya bisa didapat dari tasks, jadi kamu tidak perlu state lain",
          "Ambil dulu tugas yang belum selesai saja, lalu lihat ada berapa",
          "Buat const left. Pakai tasks.filter untuk mengambil tugas yang done-nya false, lalu .length",
        ],
      },
      {
        title: "Nama lengkap di state",
        question:
          "Nama depannya Ana dan nama belakangnya Putri. Seseorang mengganti nama belakangnya jadi Dewi, jadi `onLast` jalan. Apa isi `full` setelah itu?",
        options: ["Ana Dewi", "Ana Putri", "Dewi saja"],
        why: '`onLast` mengubah `last`, tapi tidak memanggil `setFull`. Jadi `full` masih berisi teks lama, Ana Putri. Ini gampang terjadi kalau informasi yang sama ada dua kali di state. Dengan `const full = first + " " + last`, nama lengkapnya dihitung di setiap render, dan tidak ada yang bisa terlupa',
      },
      {
        title: "Cari catatan yang sedang dibuka",
        prompt:
          "Dulu halamannya menyimpan salinan catatan yang terbuka di state, jadi setelah namanya diganti, yang tampil masih nama lama. Sekarang yang disimpan cuma id-nya, di `openId`. Buat `open`: catatan di `notes` yang punya `id` itu. Method array `find` mirip filter, tapi cuma mengembalikan item pertama yang function-nya mengembalikan `true`",
        hints: [
          "Array notes selalu berisi versi terbaru dari setiap catatan. Kamu cuma butuh yang tepat",
          "Panggil find di notes. Bagaimana function-mu mengenali catatan yang terbuka?",
          "Buat const open, dengan notes.find dan function yang mengecek apakah id catatannya sama dengan openId",
        ],
      },
      {
        title: "Tentukan mana yang butuh state",
        question:
          "Sebuah halaman punya daftar produk dan kolom pencarian. Mana yang kamu simpan di state, dan mana yang kamu hitung?",
        groups: ["State", "Hitung saja"],
        items: [
          {
            text: "Yang diketik seseorang di kolom pencarian",
            why: "Tidak ada bagian lain di halaman yang memberi tahu apa yang diketik, jadi harus diingat",
          },
          {
            text: "Produk yang cocok dengan pencariannya",
            why: "Ini didapat dengan menyaring semua produk memakai teks yang diketik",
          },
          {
            text: "Angka di baris yang menulis 14 hasil",
            why: "Itu panjang array yang sudah kamu punya",
          },
          {
            text: "Id produk yang dibuka seseorang",
            why: "Cuma orangnya yang menentukan produk mana yang dibuka, jadi tidak bisa dicari dari nilai lain",
          },
          {
            text: "Apakah tombol Berikutnya mati, karena ini halaman terakhir",
            why: "Bandingkan nomor halaman dengan jumlah halamannya, dan kamu sudah tahu jawabannya",
          },
          {
            text: "Nomor halaman yang sedang dilihat seseorang",
            why: "Nomornya berubah waktu Berikutnya ditekan, dan tidak ada nilai lain yang menunjukkan halaman mana yang dibuka",
          },
        ],
        hint: "Bayangkan nilai ini hilang. Bisakah kamu mendapatkannya lagi dari nilai yang lain?",
      },
    ],
  },
  refs: {
    title: "Mengakses elemen lewat ref",
    summary: "Memindahkan kursor ke kolom, dan mengingat sesuatu tanpa render",
    blocks: [
      {
        title: "Ref menyimpan nilai tanpa memicu render",
        body: "Biasanya React yang mengubah halamannya untukmu. Tapi kadang kamu butuh elemen aslinya, misalnya untuk menaruh kursor di sebuah kolom. Untuk itu ada ref.\n\n`useRef(null)` mengembalikan object dengan satu field, `current`, yang awalnya `null`. Kalau object itu diberikan ke sebuah elemen lewat `ref={field}`, React menaruh elemennya di `field.current` setelah render. Di kode ini, menekan Edit memanggil `focus()` di input aslinya, jadi kursornya pindah ke sana.\n\nNilai lain juga bisa disimpan di ref, misalnya nomor sebuah timer. React mengingatnya di antara dua render, sama seperti state. Bedanya: waktu isi ref berubah, React tidak me-render lagi. Jadi pakai state untuk yang tampil di layar, dan ref untuk yang tidak dilihat siapa pun.",
      },
      {
        title: "Kembalikan kursor ke kolomnya",
        prompt:
          "Setelah menekan `Clear`, orang mau langsung mengetik lagi. Tanpa mouse, mereka harus kembali dulu ke kolomnya dengan tombol Tab. Tulis sisa isi `clear`, supaya kursornya ada di kolom `Search` lagi",
        hints: [
          "Input-nya menerima field sebagai ref, jadi elemen aslinya sudah bisa kamu pakai",
          "Elemennya ada di current milik ref itu. Di langkah bacaan ada satu method yang menaruh kursor di sana",
          "Panggil focus() di field.current",
        ],
      },
      {
        title: "Hitungan yang disimpan di ref",
        question:
          "Seseorang menekan tombol ini tiga kali. Apa tulisan di tombolnya?",
        options: ["3", "Error, karena ref cuma bisa berisi elemen", "0"],
        why: "Setelah ditekan tiga kali, `count.current` isinya 3, tapi mengubah ref tidak membuat React me-render lagi. Jadi tombolnya masih menampilkan 0 dari render pertama. Nilai yang tampil di layar tempatnya di state",
      },
      {
        title: "Simpan waktu orang berhenti mengetik",
        prompt:
          "Sekarang setiap huruf menyimpan teksnya, dan itu terlalu berat untuk server. Tulis sisa isi `onType`, supaya `save` dipanggil dengan teksnya cuma kalau tidak ada yang mengetik selama satu detik. `setTimeout` menerima sebuah function dan jumlah milidetik, di sini 1.000. Function itu dipanggil setelah waktunya lewat, dan yang dikembalikan `setTimeout` adalah nomor timer-nya. `clearTimeout` dengan nomor itu menghentikan timer-nya. Simpan nomornya di `timer`",
        hints: [
          "Setiap huruf memulai timer baru. Apa yang harus terjadi dengan timer dari huruf sebelumnya?",
          "Pemanggilan onType berikutnya butuh nomor timer-nya, tapi nomor itu tidak pernah tampil di layar. Karena itu disimpan di ref",
          "Panggil dulu clearTimeout dengan timer.current. Lalu panggil setTimeout dengan function yang menyimpan next, dan taruh hasilnya di timer.current",
        ],
      },
      {
        title: "Pilih antara state dan ref",
        question: "Di mana kamu menyimpan masing-masing ini?",
        groups: ["State", "Ref"],
        items: [
          {
            text: "Apakah menunya terbuka",
            why: "Menu yang terbuka terlihat beda di layar, jadi React harus me-render waktu ini berubah",
          },
          {
            text: "Nomor timer yang sedang jalan, untuk dihentikan nanti",
            why: "Nomornya tidak pernah tampil di layar, tapi kamu masih membutuhkannya setelah render berikutnya",
          },
          {
            text: "Video di halaman, supaya sebuah tombol bisa memanggil `play()`",
            why: "Di sini kamu butuh elemen aslinya, bukan nilai yang tampil di halaman",
          },
          {
            text: "Sisa lagunya berapa detik, tampil di sebelah judulnya",
            why: "Orang melihat angka ini, jadi React harus me-render setiap kali angkanya berubah",
          },
          {
            text: "Foto mana yang tampil dari sepuluh foto",
            why: "Waktu ini berubah, foto di layar harus ikut berganti",
          },
        ],
        hint: "Waktu ini berubah, apakah ada sesuatu di layar yang harus ikut berubah?",
      },
    ],
  },
  effects: {
    title: "Terhubung ke sesuatu di luar React",
    summary:
      "Memulai koneksi dengan effect, dan menghentikannya dengan pembersihan",
    blocks: [
      {
        title: "Effect memulai sesuatu dan membersihkannya lagi",
        body: "Ada hal yang bukan bagian dari hasil render React, misalnya koneksi ke chat, timer, atau judul tab browser. Supaya hal seperti itu selalu sesuai dengan component-mu, pakai effect.\n\n`useEffect` menerima sebuah function, dan React menjalankannya setelah render. Function itu bisa mengembalikan function lain, yaitu pembersihan (cleanup), yang menghentikan apa yang dimulai effect-nya. Array di akhir berisi dependency: nilai-nilai yang dipakai effect itu. Kalau salah satunya berubah, React menjalankan pembersihan dulu, baru effect-nya lagi. Pembersihan juga jalan waktu component-nya hilang dari halaman.\n\nDi kode ini, effect-nya masuk ke `room`, dan pembersihannya keluar dari sana. Di gambar, teleponnya adalah component, stopkontak adalah ruangan, dan colokannya adalah koneksi.",
        code: "useEffect(() => {\n  const chat = connect(room) // mulai koneksinya\n  return () => chat.leave() // pembersihan: hentikan\n}, [room]) // jalan lagi kalau room berubah",
      },
      {
        title: "Tampilkan pesan yang belum dibaca di judul tab",
        prompt:
          "Tulis effect yang menaruh jumlah pesan yang belum dibaca di judul tab browser. Kalau ada 3, isi `document.title` harus `3 unread`. Waktu `unread` berubah, judulnya ikut berubah",
        hints: [
          "Judul tab tidak di-render React, jadi kamu harus mengisinya sendiri di dalam effect",
          "Di sini tidak ada yang perlu dihentikan, jadi tidak butuh pembersihan. Apa yang dilakukan effect-nya, dan nilai mana yang dipakai?",
          "Panggil useEffect dengan function yang mengisi document.title dengan unread dan kata unread. Setelah function itu, tulis array berisi unread",
        ],
      },
      {
        title: "Masuk dan keluar dari ruang chat",
        prompt:
          "Tulis effect yang masuk ke chat `room` dengan `connect` dari `chat.js`. Kalau orangnya pindah ke ruangan lain, ruangan lama ditinggalkan dulu sebelum masuk ke yang baru. Kalau chat-nya ditutup, ruangannya juga ditinggalkan",
        hints: [
          "Effect punya tiga bagian: apa yang dimulai, cara menghentikannya, dan nilai apa yang dipakai",
          "connect mengembalikan object dengan function leave. Effect-nya harus mengembalikan function yang memanggil leave nanti, bukan langsung memanggilnya",
          "Di dalam useEffect, simpan connect(room) di sebuah const, dan return function yang memanggil leave miliknya. Array-nya berisi room",
        ],
      },
      {
        title: "Effect yang jalan dua kali waktu kamu membangun",
        question:
          "Di komputermu sendiri, membuka chat mencetak join, leave, join. Di situs aslinya cuma satu join. Proyek baru membungkus aplikasinya dengan `<StrictMode>`, yang membantu menemukan kesalahan selama kamu membangun. Kenapa chat-nya masuk dua kali?",
        options: [
          "Array di akhir salah, jadi effect-nya jalan dua kali",
          "React menguji pembersihannya: effect jalan, lalu pembersihan, lalu effect lagi",
          "Component-nya ada dua kali di halaman",
        ],
        why: "Strict Mode melakukan ini cuma selama kamu membangun, tidak di situs aslinya. Kalau pembersihannya menghentikan semua yang dimulai effect, putaran tambahan ini tidak mengubah apa-apa untuk pengguna. Kalau join kedua jadi masalah, berarti pembersihannya belum ada atau belum lengkap. Jadi perbaiki pembersihannya, dan jangan mematikan Strict Mode untuk menyembunyikan masalahnya",
      },
      {
        title: "Tutup petunjuk dengan tombol Escape",
        prompt:
          'Selama `Hint` ada di halaman, menekan Escape di mana pun harus memanggil `onClose`. Tombol lain tidak berefek. Untuk mendengarkan, pakai `window.addEventListener`, yang menerima nama event-nya, `"keydown"`, dan sebuah function. Function itu dipanggil dengan event `e` setiap kali tombol keyboard ditekan, dan `e.key` adalah nama tombolnya. `window.removeEventListener` menghentikannya, tapi cuma kalau nama dan function yang diberikan sama. Setelah `Hint` hilang, tidak ada lagi yang mendengarkan',
        hints: [
          "window tidak di-render React, jadi mendengarkannya adalah sesuatu yang dimulai dan dihentikan di dalam effect",
          "Memasang dan melepas butuh function yang sama, jadi simpan dulu di sebuah const. Di dalam function itu, cek e.key",
          'Di dalam useEffect, buat const berisi function yang memanggil onClose kalau e.key isinya "Escape". Pasang di window untuk "keydown", dan return function yang melepasnya. Array-nya berisi onClose',
        ],
      },
    ],
  },
  dependencies: {
    title: "Dependency array sebuah effect",
    summary:
      "Menulis semua nilai yang dibaca effect, supaya tidak memakai nilai lama",
    blocks: [
      {
        title: "Array-nya berisi semua yang dibaca effect",
        body: "Array di akhir effect namanya dependency array. Gunanya bukan untuk memilih kapan effect-nya jalan. Array itu harus berisi semua nilai dari component yang dibaca effect, misalnya props dan state. Kalau salah satunya berubah, React menjalankan effect-nya lagi.\n\nKalau ada nilai yang tidak ditulis, effect-nya tidak jalan lagi waktu nilai itu berubah, dan yang dipakai tetap nilai lama. Tanpa array, effect jalan setelah setiap render. Dengan array kosong, effect jalan satu kali, karena tidak ada isinya yang bisa berubah.\n\nReact membandingkan nilainya seperti pada state: object baru dianggap perubahan, walaupun isinya sama. Function set dan ref boleh tidak ditulis, karena selalu sama di setiap render.",
        code: "useEffect(() => { … }) // setelah setiap render\nuseEffect(() => { … }, []) // tidak membaca yang bisa berubah\nuseEffect(() => { … }, [room]) // membaca room",
      },
      {
        title: "Jam dengan dependency array kosong",
        question:
          "`setInterval` memanggil function-nya setiap 1.000 milidetik. Apa yang ditampilkan jam ini setelah lima detik?",
        options: ["1", "5", "0"],
        why: "Array-nya kosong, jadi effect-nya cuma jalan satu kali, di render yang `seconds`-nya 0. Function di dalam timer terus memegang angka 0 itu, jadi setiap detik yang dipanggil `setSeconds(0 + 1)`. Karena itu jamnya berhenti di 1. Effect ini membaca `seconds`, jadi array kosong di sini tidak benar",
      },
      {
        title: "Buat jamnya terus menghitung",
        prompt:
          "Tulis baris di dalam timer-nya, supaya jamnya bertambah satu setiap detik. Effect-nya harus memulai satu timer dan tidak pernah memulai yang kedua, jadi array-nya tetap kosong",
        hints: [
          "Kalau effect-nya membaca seconds, maka seconds harus ada di array, dan setiap perubahan akan memulai timer baru",
          "Di React Dasar, tombol Add 3 punya masalah yang sama. Bagaimana kamu mendapat nilai terbaru di sana, tanpa membacanya sendiri?",
          "Panggil setSeconds dengan function yang menerima nilai terbaru dan mengembalikan nilai itu ditambah satu",
        ],
      },
      {
        title: "Object di dalam dependency array",
        question:
          "Component ini punya chat, dan kolom teks yang menampilkan `text`. Apa yang terjadi kalau ada yang mengetik hello di kolomnya?",
        options: [
          "Chat-nya tetap tersambung, karena room masih sama",
          "Chat-nya keluar dan masuk satu kali, setelah huruf terakhir",
          "Chat-nya keluar dan masuk lagi di setiap huruf",
        ],
        why: "Setiap huruf mengubah `text`, jadi component-nya di-render lagi dan membuat object `options` baru. Isinya sama, tapi bagi React itu object lain, jadi effect-nya jalan lagi. Buat object-nya di dalam effect, dan taruh `room` di array. React Compiler, alat yang menghemat kerja di antara render, mungkin membuat `options` tetap sama. Tapi jangan mengandalkan itu untuk menentukan kapan sebuah effect jalan",
      },
      {
        title: "Tetap tersambung waktu orang mengetik",
        prompt:
          "Sekarang perbaiki chat itu. Tulis effect-nya: panggil `connect` dengan object yang punya field `room` berisi ruangannya, dan tinggalkan ruangan itu kalau `room` berubah. Mengetik di kolomnya tidak boleh membuat chat-nya keluar atau masuk",
        hints: [
          "Di soal sebelumnya, array-nya berisi object yang baru di setiap render. Nilai apa yang sebenarnya dibutuhkan effect ini?",
          "Kalau object-nya dibuat di dalam effect, itu bukan lagi nilai dari component, jadi tidak perlu ada di array",
          "Di dalam useEffect, panggil connect dengan object yang langsung dibuat di situ, dan return function yang memanggil leave. Array-nya cuma berisi room",
        ],
      },
      {
        title: "Membaca nilai tanpa menjalankan effect lagi",
        prompt:
          "Chat-nya berbunyi untuk setiap pesan, kecuali kalau `muted` isinya `true`. Kalau `muted` ada di array, menekan `Mute` akan membuat chat-nya keluar lalu masuk lagi. `useEffectEvent` menerima sebuah function dan mengembalikan function yang selalu melihat props dan state terbaru, dan function itu tidak ditulis di array. Panggil cuma dari effect, jangan pernah diberikan ke component, dan jangan dipakai untuk menyembunyikan nilai yang memang harus ditanggapi effect-nya.\n\nBuat `onMessage` dengan itu: function-nya menerima `text`, dan memanggil `play(text)` kalau chat-nya tidak dibisukan",
        hints: [
          "onMessage adalah function dengan satu pengecekan di dalamnya, dan function itu dibungkus useEffectEvent",
          "Chat-nya memberikan teks ke function-mu. Function itu boleh membaca muted, karena selalu melihat nilai terbaru",
          "Buat const onMessage dengan useEffectEvent, dan beri sebuah function. Function itu menerima teksnya, dan memanggil play(text) kalau muted false",
        ],
      },
    ],
  },
  "not-an-effect": {
    title: "Kapan kamu tidak butuh effect",
    summary: "Memilih antara event handler, hitungan biasa, dan effect",
    blocks: [
      {
        title: "Tanyakan kenapa kodenya harus jalan",
        table: {
          caption: "Tempat menaruh kode, tergantung kenapa kodenya jalan",
          head: ["Kenapa jalan", "Ditaruh di mana", "Contoh"],
          rows: [
            [
              "Seseorang melakukan sesuatu",
              "Event handler",
              "Menyimpan foto setelah Simpan ditekan",
            ],
            [
              "Nilainya didapat dari props atau state",
              "Di component, waktu render",
              "Umur, dari tahun lahir",
            ],
            [
              "Sesuatu di luar React harus mengikuti",
              "Effect",
              "Memulai dan menghentikan timer",
            ],
          ],
        },
        body: "Banyak effect sebenarnya tidak dibutuhkan, dan malah menimbulkan bug. Effect jalan setelah render, jadi mengubah state di dalamnya membuat React me-render sekali lagi. Effect juga jalan kalau ada nilai di array-nya yang berubah, apa pun alasannya.\n\nJadi sebelum menulis effect, tanyakan kenapa kodenya harus jalan. Kalau karena ada yang menekan atau mengetik sesuatu, taruh kodenya di event handler, misalnya function di `onClick`. Kalau nilainya bisa didapat dari props atau state, hitung waktu render.\n\nPakai effect cuma untuk kasus ketiga: sesuatu di luar React harus selalu sesuai, selama component-nya ada di layar. Tabel ini berisi satu contoh untuk masing-masing.",
      },
      {
        title: "Pilih tempat yang tepat untuk kodenya",
        question: "Di mana kode untuk masing-masing ini ditaruh?",
        groups: ["Di event handler", "Waktu render", "Effect"],
        items: [
          {
            text: "Mengirim pesanan ke server saat seseorang membayar",
            why: "Pesanannya dikirim karena seseorang menekan Bayar. Membuka halamannya lagi tidak boleh mengirimnya lagi",
          },
          {
            text: "Total harga semua isi keranjang",
            why: "Keranjangnya ada di state, dan totalnya didapat dengan menjumlahkan harganya",
          },
          {
            text: "Menjaga peta dari library lain tetap di kota yang dipilih",
            why: "Petanya tidak dibuat React, dan harus mengikuti kotanya selama petanya ada di halaman",
          },
          {
            text: "Mengucapkan terima kasih setelah seseorang mengirim formulir",
            why: "Alasannya adalah yang baru saja dilakukan orangnya, bukan yang ada di layar",
          },
          {
            text: "Menampilkan cuma tugas yang belum selesai",
            why: "Ini didapat dengan menyaring tugas yang sudah ada di state",
          },
          {
            text: "Tetap tersambung ke chat selama ruangannya terbuka",
            why: "Koneksinya ada di luar React, dan harus berhenti waktu ruangannya ditutup",
          },
        ],
        hint: "Kenapa kode ini jalan? Karena seseorang melakukan sesuatu, karena data yang sudah ada, atau karena component-nya ada di layar?",
      },
      {
        title: "Saring nama tanpa effect",
        prompt:
          "Versi lamanya menyimpan `shown` di state dan mengisinya di dalam effect. Jadi setelah setiap huruf halamannya di-render dua kali, dan yang pertama masih dengan daftar lama. Buat `shown` tanpa state dan tanpa effect: nama-nama di `names` yang mengandung `text`. Untuk string, `name.includes(text)` memberi tahu apakah teks itu ada di dalamnya",
        hints: [
          "Waktu component-nya di-render, daftar nama dan teksnya sudah ada",
          "Method array mana yang cuma mengambil sebagian item?",
          "Buat const shown, dengan names.filter untuk nama yang mengandung teksnya",
        ],
      },
      {
        title: "Tampilkan pesan setelah menambah produk",
        prompt:
          "Di versi lamanya, ada effect yang menampilkan pesan `Added` setiap kali `cart` tidak kosong. Jadi pesannya juga muncul waktu orang membuka halaman dengan keranjang yang sudah berisi. Tulis isi `add` tanpa effect: taruh `name` di akhir keranjang, dan panggil `say` dengan `Added` dan namanya, seperti `Added Tea`",
        cases: ["keranjangnya kosong"],
        hints: [
          "Function ini jalan karena seseorang menekan tombol, jadi di sini kamu tahu produk mana yang ditambahkan",
          "Ada dua hal yang harus dilakukan: mengubah keranjangnya, dan menampilkan pesannya",
          "Panggil setCart dengan array baru yang punya name di akhir. Lalu panggil say dengan Added dan namanya",
        ],
      },
      {
        title: "Effect yang memicu effect lain",
        question:
          "Sebuah formulir alamat sudah berisi Indonesia, Solo, dan sebuah jalan, dan `ready` isinya `true`. Seseorang memilih negara lain, satu kali. Berapa kali React me-render formulirnya?",
        options: ["Satu kali", "Dua kali", "Empat kali"],
        why: "Negara yang baru adalah render pertama. Setelah itu, effect pertama mengosongkan kotanya, dan itu render kedua. Lalu jalannya dikosongkan, render ketiga. Mengubah `ready` jadi `false` memicu render keempat. Di antaranya, halamannya menampilkan negara baru dengan kota lama. Ubah keempatnya di function yang menangani pilihannya, dan React cukup me-render satu kali. (Selama kamu membangun, Strict Mode memanggil component dua kali untuk setiap render)",
      },
      {
        title: "Jelaskan kenapa pelanggan dapat dua pesanan",
        question:
          "Tombol Bayar buatan rekan setimmu mengubah `paid` jadi `true`, dan sebuah effect mengirim pesanannya kalau `paid` isinya `true`. Beberapa pelanggan membayar satu kali tapi mendapat dua pesanan, karena mereka mengubah isi keranjang waktu halaman terima kasihnya masih dimuat. Rekanmu mau menambah state kedua, `sent`, untuk mencegahnya. Apa yang kamu katakan?",
        sample:
          "Effect-nya jalan bukan karena seseorang membayar, tapi karena ada nilai di array-nya yang berubah, dan cart ada di array itu. Jadi kalau keranjangnya berubah setelah dibayar, pesanannya dikirim lagi. State bernama sent cuma memperbaiki satu kasus ini, dan jadi satu nilai lagi yang harus dijaga supaya benar. Kirim pesanannya di function milik tombol Bayar. Dengan begitu setiap tekanan mengirim satu pesanan, dan effect-nya tidak dibutuhkan.",
      },
    ],
  },
  loading: {
    title: "Menampilkan data yang dimuat atau gagal",
    summary: "Menyimpan satu state yang menyebut sampai mana datanya dimuat",
    blocks: [
      {
        title: "Memuat data punya empat tampilan berbeda",
        body: 'Halaman yang memuat data dari server melewati beberapa keadaan. Awalnya datanya masih dimuat. Setelah itu datanya datang, atau gagal dimuat. Dan kalau datanya datang, isinya bisa juga kosong. Orang perlu tahu yang mana dari keempatnya, karena "belum ada pesanan" artinya lain dari "pesananmu gagal dimuat".\n\nSimpan ini di satu state: object dengan satu field yang menyebut keadaannya. Di kode ini nama field-nya `is`, dan `done` juga punya `orders`.\n\nBisa saja kamu memakai tiga state terpisah, misalnya `loading`, `error`, dan `orders`. Tapi dengan begitu halamannya bisa menampilkan error dan daftar sekaligus. Dengan satu state, keadaan yang baru selalu menggantikan yang lama.',
        code: '{ is: "loading" }\n{ is: "failed", error }\n{ is: "done", orders: [] } // berhasil dimuat, tapi kosong\n{ is: "done", orders: [tea, cake] }',
      },
      {
        title: "Muat pesanan waktu halamannya dibuka",
        prompt:
          "Tulis effect-nya. Panggil `loadOrders` satu kali, waktu halamannya dibuka, dan function itu mengembalikan promise. Kalau promise itu memberimu `orders`, isi `state` dengan object done dari langkah bacaan. Kalau gagal, isi dengan object failed yang berisi `error`",
        cases: ["server-nya sibuk"],
        hints: [
          "Di sini tidak ada yang menekan tombol. Datanya harus dimuat karena component-nya ada di layar",
          "Method .then bisa diberi dua function: satu untuk hasilnya, dan satu untuk kalau promise-nya gagal. Function async dengan try dan catch di dalam effect juga bisa",
          'Panggil useEffect dengan array kosong. Di dalamnya, panggil loadOrders().then dengan function yang menyimpan { is: "done", orders }, dan satu lagi yang menyimpan { is: "failed", error }',
        ],
      },
      {
        title: "Tampilkan layar yang tepat untuk setiap keadaan",
        prompt:
          "`Orders` menerima `state`, dan daftarnya sudah ada. Tulis bagian di atasnya. Masing-masing mengembalikan sebuah `p`: `Loading` selama pesanannya dimuat, `Couldn't load your orders` kalau gagal dimuat, dan `No orders yet` kalau pesanannya kosong. `Page` membungkusnya dengan `section` yang punya `aria-live`, jadi screen reader membacakan perubahan di dalamnya",
        hints: [
          "Setiap layar adalah sebuah if dengan return sendiri, seperti pesanan yang belum datang di React Dasar",
          "Cuma satu object yang punya orders di dalamnya. Jadi cek dulu dua yang lain, baru lihat length-nya",
          "Tulis tiga if: kalau state.is isinya loading, kalau isinya failed, dan kalau state.orders.length sama dengan 0. Masing-masing me-return p sendiri",
        ],
      },
      {
        title: "Tiga state terpisah untuk memuat data",
        question:
          "Halaman ini punya tiga state: `loading`, `error`, dan `orders`. Pertama kali, datanya gagal dimuat. Seseorang menekan Coba lagi, `load` jalan lagi, dan sekarang berhasil. Apa yang tampil di halaman?",
        options: [
          "Cuma daftarnya",
          "Daftarnya, dan Couldn't load di atasnya",
          "Cuma Couldn't load",
        ],
        why: "Pertama kali, `setError(e)` menyimpan error-nya. Kedua kali, `setOrders` dipanggil, tapi tidak ada yang mengosongkan `error` lagi, jadi keduanya tampil. Dengan satu state, done menggantikan failed, jadi error lama tidak bisa tertinggal",
      },
      {
        title: "Tulis tombol untuk mencoba lagi",
        prompt:
          "Effect-nya punya `round` di array, jadi jalan lagi kalau `round` berubah. Tulis function `retry` untuk tombol `Try again`. Kalau ditekan, pesanannya dimuat lagi dan `Loading` langsung tampil, supaya orang tahu ada yang sedang terjadi",
        hints: [
          "Satu tekanan mengubah dua hal: yang dilihat orang, dan angka di array milik effect-nya",
          "React memproses kedua perubahan itu dalam satu render, jadi tidak masalah mana yang kamu tulis duluan",
          'Tulis function retry yang memanggil setState dengan { is: "loading" }, dan setRound dengan round ditambah 1',
        ],
      },
    ],
  },
  "late-answer": {
    title: "Mengabaikan jawaban yang terlambat",
    summary: "Memastikan jawaban lama tidak menggantikan yang lebih baru",
    blocks: [
      {
        title: "Jawaban bisa datang dengan urutan lain",
        body: "Waktu seseorang mengetik te lalu tea, halamannya bertanya dua kali ke server. Tidak ada jaminan jawabannya kembali dengan urutan yang sama. Kalau jawaban untuk te datang terakhir, hasil yang benar tergantikan. Ini namanya race condition.\n\nUntuk mencegahnya, setiap kali jalan, effect punya variabel sendiri, di sini `old`. Kalau `id` berubah, pembersihan dari effect sebelumnya mengubah `old` miliknya jadi `true`. Kalau jawabannya tetap datang, `if (!old)` membuatnya diabaikan.\n\nDi gambar, kedua siput adalah jawabannya, dan bebek dengan bendera adalah pengecekan ini. Di aplikasi sungguhan, framework atau library seperti TanStack Query yang mengurus ini untukmu.",
      },
      {
        title: "Pencarian tanpa pengecekan jawaban lama",
        question:
          "Seseorang mengetik te, dan 0,1 detik kemudian tea. Jawaban untuk te butuh 0,8 detik, dan untuk tea 0,3 detik. Effect ini tidak punya pembersihan. Apa yang ada di layar setelah dua detik?",
        options: [
          "Hasil untuk tea, karena itu yang ada di kolomnya",
          "Kedua daftar, yang satu di bawah yang lain",
          "Hasil untuk te",
        ],
        why: "Jawaban untuk tea datang setelah 0,1 + 0,3 = 0,4 detik, dan sempat tampil. Jawaban untuk te datang setelah 0,8 detik dan menggantikannya. Di komputermu sendiri dengan koneksi cepat, ini hampir tidak pernah terjadi, jadi gampang terlewat",
      },
      {
        title: "Tampilkan cuma hasil terbaru",
        prompt:
          "Tulis effect-nya. Panggil `search` dengan `text`, dan simpan buku-buku yang kembali di `results`. Kalau teksnya sudah berubah sementara itu, jawaban untuk teks yang lebih lama diabaikan",
        hints: [
          "Waktu teksnya berubah, React menjalankan pembersihan dari effect untuk teks yang lama. Di situ kamu bisa mencatat bahwa jawabannya sudah ketinggalan",
          "Bentuk effect-nya sama seperti di langkah bacaan. Variabel yang dibuat di dalam effect cuma berlaku untuk satu kali jalan itu",
          "Di dalam useEffect, mulai dengan let old = false. Panggil search(text).then, dan cek old sebelum setResults. Return function yang mengubah old jadi true. Array-nya berisi teksnya",
        ],
      },
      {
        title: "Effect dengan async di depannya",
        question:
          "Seseorang menaruh `async` di depan function milik effect-nya. React mencetak error soal itu. Kenapa?",
        options: [
          "Function async mengembalikan promise, padahal React mengharapkan function pembersihan di sana",
          "await tidak jalan di dalam component",
          "Effect tidak bisa mengubah state setelah await",
        ],
        why: "Yang dikembalikan effect dipakai React sebagai pembersihan, jadi harus berupa function atau tidak ada sama sekali. Function `async` selalu mengembalikan promise, dan itu tidak bisa dipanggil React. Buat function `async` di dalam effect-nya, lalu panggil di sana",
      },
      {
        title: "Cari waktu orang berhenti mengetik",
        prompt:
          "Sekarang setiap huruf mengirim pertanyaan ke server. Tulis effect-nya supaya `search` dipanggil cuma kalau tidak ada yang mengetik selama 300 milidetik. Jawaban untuk teks yang lebih lama tetap tidak boleh tampil, juga kalau pencariannya sudah telanjur mulai. Kamu sudah kenal `setTimeout`, yang mengembalikan nomor timer-nya, dan `clearTimeout`, yang menghentikan timer dengan nomor itu",
        hints: [
          "Taruh pemanggilan search di dalam timer. Apa yang harus terjadi dengan timer itu waktu huruf berikutnya datang?",
          "Pembersihannya jalan di setiap huruf baru. Sekarang ada dua hal yang harus dilakukan di sana",
          "Taruh pencariannya di const id = setTimeout(…, 300). Di pembersihannya, ubah old jadi true dan panggil clearTimeout(id)",
        ],
      },
    ],
  },
  "own-hook": {
    title: "Menulis hook sendiri",
    summary: "Memakai state dan effect yang sama di beberapa component",
    blocks: [
      {
        title: "Custom hook adalah function yang memakai hook",
        body: "Function seperti `useState` dan `useEffect` namanya hook. Kalau dua component butuh state dan effect yang sama, kodenya bisa kamu taruh di function buatanmu sendiri, yaitu custom hook. Namanya diawali `use`, dan di dalamnya boleh memanggil hook lain. Kalau ada kesalahan, kamu cukup memperbaikinya di satu tempat.\n\nDi kode ini, `useCount` menyimpan sebuah angka di state. Hasilnya array berisi angka itu dan function yang menambah satu. `Likes` mengambil keduanya, dengan nama pilihannya sendiri.\n\nYang dibagi sebuah hook adalah kodenya, bukan state-nya. Setiap component yang memanggil `useCount` punya angka sendiri. Bandingkan dengan resep: dua orang bisa memasak dari resep yang sama, tapi masakannya masing-masing.",
      },
      {
        title: "Tulis hook yang berganti di antara dua nilai",
        prompt:
          "`Menu` dan `Lamp` sama-sama memakai `useToggle`, tapi belum ada yang menulisnya. Hook ini menerima nilai awal, `true` atau `false`. Yang dikembalikan array berisi dua hal: nilainya sekarang, dan function yang mengubah `true` jadi `false` dan `false` jadi `true`",
        hints: [
          "Ini function biasa yang memanggil useState dan mengembalikan sesuatu",
          "useCount di langkah bacaan bentuknya sama. Apa yang harus dilakukan function di dalam array-mu?",
          "Tulis function useToggle yang menerima start. Panggil useState(start), buat function yang menyimpan kebalikannya, dan return [on, toggle]",
        ],
      },
      {
        title: "Dua component dengan hook yang sama",
        question:
          "`Header` dan `Shop` sama-sama memanggil `useCart()`, hook yang di dalamnya ada `useState([])`. Sebuah tombol di `Shop` menambah satu teh ke keranjang. Apa yang ditampilkan `Header`?",
        options: [
          "Satu teh",
          "Satu teh, setelah render berikutnya",
          "Keranjang kosong",
        ],
        why: "Setiap pemanggilan `useCart` membuat state sendiri, jadi keranjang `Shop` berisi teh dan keranjang `Header` masih kosong. Yang dibagi hook adalah kodenya, bukan state-nya. Supaya keduanya menampilkan keranjang yang sama, simpan di induk terdekat mereka dan berikan sebagai prop",
      },
      {
        title: "Simpan state di browser",
        prompt:
          "Tulis `useSaved`. Cara kerjanya seperti `useState` untuk sebuah teks, dan teksnya juga disimpan di `localStorage`, yang masih ada setelah halamannya dimuat ulang. `localStorage.setItem(key, value)` menyimpan teks. `localStorage.getItem(key)` mengembalikan teks yang tersimpan, atau `null` kalau tidak ada, dan saat itu `useSaved` memakai `start`. Operator `??` membantu di sini: kalau nilai di kirinya `null`, hasilnya nilai di kanannya. Kalau `useState` diberi sebuah function, React cuma memanggilnya di render pertama",
        hints: [
          "Ada dua saat: membaca teks yang tersimpan di awal, dan menyimpannya waktu berubah. (Kalau server yang me-render halamannya duluan, membacanya harus menunggu. Itu ada di React Lanjutan)",
          "localStorage ada di luar React, jadi menyimpan teks di sana adalah tugas effect. Nilai apa saja yang dibaca effect itu?",
          "Beri useState function yang mengembalikan localStorage.getItem(key) ?? start. Tambahkan effect yang memanggil setItem dengan key dan value, dengan keduanya di array. Return [value, setValue]",
        ],
      },
      {
        title: "Hook di bawah sebuah if",
        question:
          "Component ini jalan, sampai orangnya logout dan `user` jadi kosong. Lalu React berhenti dengan error. Kenapa?",
        options: [
          "user.name sudah tidak ada lagi",
          "Di render ini, hook yang dipanggil lebih sedikit dari render sebelumnya",
          "Satu component cuma boleh punya satu useState",
        ],
        why: "React mengenali hook dari urutan pemanggilannya: pertama, kedua, ketiga. Kalau ada user, `useState` dipanggil dua kali. Kalau tidak ada, function-nya sudah return setelah yang pertama, jadi panggilan kedua hilang. Setiap render harus memanggil hook yang sama dengan urutan yang sama. Taruh semuanya di atas `return` pertama, atau pecah jadi dua component",
      },
      {
        title: "Tulis hook yang menunggu jeda",
        prompt:
          "Tulis `useLater`. Hook ini menerima `value` dan jumlah milidetik, `ms`. Awalnya yang dikembalikan nilai yang pertama diterima. Kalau `value` berubah, yang dikembalikan tetap nilai lama, sampai nilai baru itu tidak berubah selama `ms` milidetik",
        hints: [
          "Di pelajaran sebelumnya, sebuah pencarian menunggu sampai orangnya berhenti mengetik. Idenya sama, cuma tanpa pencarian",
          "Simpan nilai yang kamu kembalikan di state, dan ubah lewat timer di dalam effect. Kalau ada nilai baru, timer yang lama harus berhenti",
          "Mulai dengan useState(value). Tulis effect berisi setTimeout yang memanggil setLate(value), dan pembersihan dengan clearTimeout. Taruh value dan ms di array, lalu return late",
        ],
      },
    ],
  },
  context: {
    title: "Berbagi nilai lewat context",
    summary: "Memberi nilai ke component jauh di bawah tanpa mengoper props",
    blocks: [
      {
        title: "Context tidak lewat component di tengah",
        body: 'Kadang component jauh di dalam halaman butuh nilai dari paling atas, misalnya temanya. Dengan props, setiap component di tengah harus mengopernya, walaupun tidak memakainya. Dengan context, itu tidak perlu.\n\n`createContext("light")` membuat context dengan nilai default. `<Theme value="dark">` memberi nilai ke semua yang ada di dalamnya, sedalam apa pun. Sebuah component membacanya dengan `useContext(Theme)`. Kalau tidak ada `Theme` di atasnya, hasilnya nilai default, light. Kalau nilainya berubah, React me-render lagi semua component yang membacanya.\n\nDi gambar, bebeknya mengirim nilai, dan beruangnya yang membaca. Dengan context, asal nilainya tidak terlihat di props. Jadi coba props dulu, dan pakai context kalau banyak component butuh nilai yang sama.',
        code: 'import { createContext, useContext } from "react"\n\nconst Theme = createContext("light")\n\nfunction Page() {\n  return (\n    <Theme value="dark">\n      <Menu />\n    </Theme>\n  )\n}\n\n// Di mana pun di dalam Menu\nconst theme = useContext(Theme)',
      },
      {
        title: "Sapa orang yang sedang login",
        prompt:
          "`User` adalah context berisi orang yang sedang login. Tulis `Avatar`: kembalikan sebuah `p` berisi `Hi,` lalu `name` orang itu. `Header` dan `Bar` tidak mengoper props apa pun, dan itu harus tetap begitu",
        cases: ["tidak ada User di sekelilingnya"],
        hints: [
          "Avatar tidak menerima props, jadi harus membaca user-nya sendiri",
          "Beri useContext context yang mau kamu baca, dan hasilnya adalah nilainya",
          "Di dalam Avatar, buat const user dengan useContext(User). Return sebuah p berisi Hi, dan user.name",
        ],
      },
      {
        title: "Ganti bahasa seluruh halaman",
        prompt:
          "`Text` menerima teks bahasa Inggris di `en` dan bahasa Indonesia di `id`, lalu menampilkan yang sesuai dengan bahasa di context `Lang`. Taruh sebuah `Text` yang bertulisan `Hello` atau `Halo` di halaman, dan di bawahnya `Footer`. Keduanya harus memakai bahasa dari state `lang`, juga setelah tombolnya ditekan",
        hints: [
          "Component teksnya membaca bahasa dari Lang. Jadi nilai Lang harus sama dengan isi state lang",
          "Context dipakai sebagai tag dengan sebuah value, mengelilingi component yang harus membacanya. Component teksnya menerima dua props",
          'Tulis sebuah Lang dengan value={lang}. Di dalamnya, taruh component teksnya dengan en="Hello" dan id="Halo", lalu Footer',
        ],
      },
      {
        title: "Context di dalam context yang sama",
        question:
          "Halaman ini memakai `Theme` dua kali. Apa yang didapat `Label` dari `useContext(Theme)`?",
        options: [
          "light, karena itu yang terdekat di atasnya",
          "dark, karena yang di luar lebih dulu",
          "Error, karena ada dua nilai",
        ],
        why: "`useContext` mencari ke atas mulai dari component itu, dan memakai `Theme` pertama yang ketemu. Untuk `Label` itu yang nilainya light, dan untuk `Menu` yang nilainya dark. Dengan cara ini, satu bagian halaman bisa punya tema yang berbeda dari bagian lain",
      },
      {
        title: "Lewati satu component tanpa context",
        prompt:
          "Sering kali kamu tidak butuh context. `Page` punya `user`, dan yang membutuhkannya cuma `Menu`. Sampai sekarang, `Page` memberikan user ke `Layout`, yang cuma mengopernya. Tulis yang dikembalikan `Page`: sebuah `Layout` dengan `Menu` di antara tag-nya, jadi `Layout` sama sekali tidak menerima user. `Layout` mencetak pesan kalau menerima prop selain `children`",
        hints: [
          "Component paling atas punya user-nya, dan bisa juga menulis Menu-nya sendiri",
          "Layout menampilkan apa pun yang ada di antara tag-nya, seperti Box di React Dasar",
          "Return sebuah Layout, dan taruh Menu dengan user={user} di antara tag-nya",
        ],
      },
      {
        title: "Pilih antara context dan props",
        question:
          "Bagaimana cara memberikan masing-masing nilai ini ke component yang membutuhkannya?",
        groups: ["Context", "Props"],
        items: [
          {
            text: "Bahasa, untuk hampir semua teks di aplikasi",
            why: "Ratusan component butuh bahasanya, di semua bagian aplikasi",
          },
          {
            text: "Judul sebuah kartu",
            why: "Component yang menaruh kartunya di halaman tahu judulnya, jadi cuma turun satu tingkat",
          },
          {
            text: "Yang diketik di kolom pencarian, untuk daftar tepat di bawahnya",
            why: "Kolom dan daftarnya punya induk yang sama. Induk itu bisa menyimpan teksnya dan memberikannya ke keduanya",
          },
          {
            text: "Siapa yang sedang login, untuk menu, komentar, dan pengaturan",
            why: "Ketiganya berjauhan, dan semua component di tengah harus ikut mengoper",
          },
          {
            text: "Apa yang dilakukan sebuah tombol waktu ditekan",
            why: "Ini berbeda untuk setiap tombol, jadi kamu mau melihatnya tepat di tempat tombolnya ditulis",
          },
        ],
        hint: "Berapa component yang butuh nilai ini, dan berapa tingkat jaraknya dari nilai itu?",
      },
    ],
  },
  reducer: {
    title: "Mengubah state lewat reducer",
    summary: "Menaruh semua cara mengubah state di satu function",
    blocks: [
      {
        title: "Reducer menghitung state berikutnya",
        body: "Kalau state bisa berubah dengan banyak cara, kodenya tersebar di banyak event handler. Reducer mengumpulkan semuanya di satu function.\n\nEvent handler cuma menyebutkan apa yang terjadi. Dia memanggil `dispatch` dengan sebuah action: object dengan `type`, dan nilai lain yang dibutuhkan. React lalu memanggil reducer-mu dengan state sekarang dan action itu, dan reducer-nya mengembalikan state berikutnya.\n\nDi kode ini, `balance` mulai dari 0. Action-nya punya type `paid in` dan `amount` 50, jadi reducer-nya mengembalikan object baru dengan `balance` 50. Untuk action yang tidak dikenal, state-nya dikembalikan apa adanya. Ini mirip bank: kamu mengisi slip berisi apa yang terjadi, dan petugasnya yang mengubah saldo.",
      },
      {
        title: "Tambah produk ke keranjang",
        prompt:
          "Tulis bagian reducer untuk action dengan type `added`. Action itu punya `name`, yaitu nama produknya. Kalau produk dengan nama itu sudah ada di keranjang, `count`-nya bertambah satu. Kalau belum, produknya masuk di akhir dengan `count` 1. Keranjang yang lama tidak boleh berubah",
        hints: [
          "Ada dua keadaan: di keranjang sudah ada produk dengan nama ini, atau belum",
          "cart.some mirip find, tapi hasilnya true atau false: apakah ada item yang function-nya mengembalikan true? Setelah itu kamu mengubah satu item, atau menambah satu, seperti dengan array di React Dasar",
          "Kalau action.type isinya added, cek dengan some apakah ada item yang namanya action.name. Kalau ada, return cart.map, dengan count + 1 untuk item itu. Kalau tidak, return [...cart, { name: action.name, count: 1 }]",
        ],
      },
      {
        title: "Kirim action dari dua tombol",
        prompt:
          "Reducer untuk pemutar musik ini sudah jadi. Tulis dua tombol. `Play` mengirim action dengan type `played` dan `song` `Bintang`. `Stop` mengirim action dengan type `stopped`",
        hints: [
          "Tombolnya tidak mengubah state sendiri. Tugasnya cuma memberi tahu reducer apa yang terjadi",
          "dispatch menerima satu object. Lihat di reducer-nya, field apa yang dibaca untuk setiap type",
          'Tulis dua tombol dengan arrow function di onClick. Yang satu memanggil dispatch dengan { type: "played", song: "Bintang" }, yang lain dengan { type: "stopped" }',
        ],
      },
      {
        title: "Reducer yang memakai push",
        question:
          "Seseorang menekan Tambah, dan tombolnya mengirim action `added`. Tapi halamannya tidak berubah. Apa yang salah dengan reducer ini?",
        options: [
          "dispatch seharusnya menerima itemnya, bukan object dengan type",
          "Baris terakhir mengembalikan items yang lama, jadi push-nya hilang",
          "Yang dikembalikan array yang sama, jadi React tidak melihat perubahan",
        ],
        why: "`push` mengubah array yang sudah ada di state, lalu reducer-nya mengembalikan array itu juga. React membandingkannya dengan yang lama, melihat bahwa itu array yang sama, dan tidak mengubah apa-apa di halaman. Reducer harus mengembalikan array baru dan tidak mengubah yang lama: `return [...items, action.item]`",
      },
      {
        title: "Tulis reducer untuk memuat data",
        prompt:
          "Tulis `reducer` untuk halaman yang memuat data. Untuk `started`, `is` di state berikutnya bernilai `loading`. Untuk `failed`, `is` bernilai `failed`, bersama `error` dari action-nya. Untuk `loaded`, `is` bernilai `done`, bersama `items` dari action-nya. Tidak boleh ada sisa dari state lama. Untuk action yang tidak dikenal, state-nya tetap seperti semula",
        hints: [
          "Tiga action menghasilkan state baru. Apa yang kamu kembalikan untuk action yang tidak dikenal?",
          "Kembalikan object yang benar-benar baru setiap kali. Kalau mulai dengan ...state, error lama ikut terbawa",
          "Tulis function reducer(state, action) dengan tiga if untuk action.type. Masing-masing me-return object sendiri, dan baris terakhir me-return state",
        ],
      },
      {
        title: "Pilih hook untuk sebuah menu",
        question:
          "Sebuah halaman harus mengingat satu hal: apakah menunya terbuka. Satu tombol membuka dan menutupnya. Hook mana yang paling cocok?",
        options: [
          "useReducer, supaya nanti bisa ditambah action lain",
          "useState",
          "useRef, supaya halamannya tidak di-render kalau tidak perlu",
        ],
        why: "Cuma ada satu nilai dan satu cara mengubahnya, jadi `useState(false)` sudah cukup. Reducer sepadan dengan kode tambahannya kalau state yang sama berubah dengan banyak cara, atau kalau beberapa nilai berubah bersama. Dengan `useRef`, React tidak me-render, jadi menunya tidak akan terlihat terbuka",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Halaman pencarian perpustakaan",
    summary: "Membuat pencarian yang tetap benar walaupun server-nya lambat",
    blocks: [
      {
        title: "Perpustakaan butuh halaman pencarian",
        body: "Perpustakaan kota mau punya halaman untuk mencari buku. Server-nya lambat, dan kadang mati. Kata yang pendek paling lama dijawab. Orang mengetik cepat dan berubah pikiran, jadi jawabannya bisa datang dengan urutan yang salah.\n\nHalamannya harus menampilkan keadaan yang benar saat ini: masih mencari, gagal, tidak ada hasil, atau buku untuk teks yang persis itu. Sebagian pengunjung memakai screen reader.\n\nPertama kamu menulis hook yang mencari, lalu component yang menampilkan setiap keadaan. Setelah itu reducer untuk daftar buku yang mau diambil orang. Di akhir, kamu menjelaskan apa yang salah dengan dua effect yang ditambahkan rekan setimmu.",
      },
      {
        title: "Tulis hook yang mencari",
        prompt:
          'Tulis isi `useSearch`, yang mengembalikan keadaan pencariannya. Kalau `text` kosong, hasilnya `{ is: "idle" }`, dan server-nya tidak ditanya. Kalau ada isinya, hasilnya `{ is: "loading" }` sampai jawaban untuk teks yang persis itu datang. Setelah itu `{ is: "done", books }`, atau `{ is: "failed" }` kalau pencariannya gagal. Jawaban atau error untuk teks yang lebih lama tidak pernah tampil',
        hints: [
          "Yang harus diingat cuma jawabannya. Idle atau loading bisa kamu tentukan dari teksnya waktu render",
          "Simpan bersama setiap jawaban, itu untuk teks yang mana. Kalau bukan teks yang sekarang, berarti kamu masih menunggu. Error juga bisa datang terlambat",
          "Simpan jawabannya di state. Effect-nya berhenti kalau teksnya kosong. Kalau tidak, dia mencari, mengecek variabel seperti old di kedua function, dan menyimpan teksnya bersama jawabannya. Di bawahnya ada tiga return: idle, loading, atau jawabannya",
        ],
      },
      {
        title: "Tampilkan hasil pencariannya",
        prompt:
          "Tulis `Results`, yang menerima `state` pencariannya. Untuk idle, tidak ada yang tampil. Untuk loading, sebuah `p` berisi `Searching`. Untuk failed, sebuah `p` berisi `The library doesn't answer`. Untuk done tanpa buku, sebuah `p` berisi `Nothing found`, dan kalau ada bukunya, sebuah `ul` dengan satu `li` untuk setiap judul di `books`. `Page` sudah mengatur supaya screen reader membacakan perubahannya",
        hints: [
          "Ada lima keadaan, dan cuma satu yang punya buku untuk ditampilkan",
          "Tulis satu if dengan return untuk setiap keadaan. Lihat length dari books cuma kalau state-nya punya books",
          "Tulis component yang mengembalikan null, salah satu dari tiga p, atau sebuah ul dengan map dan key untuk setiap li",
        ],
      },
      {
        title: "Simpan daftar buku yang mau diambil",
        prompt:
          "Tulis `reducer` untuk sebuah array berisi judul. Untuk `saved`, `title` dari action-nya masuk di akhir, tapi judul yang sudah ada tidak ditambahkan lagi. Untuk `removed`, `title` itu dikeluarkan. Array yang lama tidak pernah berubah, dan action yang tidak dikenal tidak mengubah apa-apa",
        cases: ["yang dikeluarkan judul terakhir"],
        hints: [
          "Ada dua action yang harus ditangani, dan yang ketiga di log tidak dikenal",
          "Apa yang kamu kembalikan kalau judulnya sudah ada di array?",
          "Tulis function reducer(titles, action). Untuk saved, return titles kalau judulnya sudah ada, dan kalau belum, array baru dengan judul itu di akhir. Untuk removed, pakai filter. Baris terakhir me-return titles",
        ],
      },
      {
        title: "Jelaskan apa yang salah dengan dua effect",
        question:
          "Rekan setimmu menambahkan ini ke halamannya. `titles` adalah daftar buku yang disimpan. Apa yang salah dengan masing-masing effect, dan apa yang seharusnya ditulis?",
        sample:
          "Effect pertama menyimpan angka yang sebenarnya bisa dihitung. Dengan const count = titles.length, state dan effect-nya tidak dibutuhkan. Sekarang selalu ada satu render dengan angka lama. Effect kedua jalan setiap kali daftarnya berubah. Jadi pesan tersimpan juga muncul setelah orang menghapus buku, atau waktu halamannya dibuka dengan daftar dari kemarin. Pesannya terkait dengan tombol Simpan, jadi panggil say di function milik tombol itu.",
      },
    ],
  },
}
