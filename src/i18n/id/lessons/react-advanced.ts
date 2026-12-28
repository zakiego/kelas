import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/react-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

export const advanced: Pick<LessonTexts["paths"]["react"]["lessons"], Slug> = {
  "what-a-draw-is": {
    title: "Yang terjadi dalam satu render",
    summary: "Lihat component mana yang jalan, dan apa yang berubah di halaman",
    blocks: [
      {
        title: "React cuma mengubah yang berbeda",
        body: "Waktu state berubah, React bekerja dalam dua tahap. Pertama render: React memanggil component-mu, dan membandingkan hasilnya dengan hasil sebelumnya. Setelah itu, cuma perbedaannya yang diubah di halaman asli. Tahap kedua itu namanya commit.\n\nJadi kalau sebuah component di-render lagi, halamannya belum tentu berubah. Kalau ada 100 component yang jalan dan cuma satu teks yang berbeda, React cuma mengganti teks itu.\n\nDi gambar, sketsanya adalah hasil component yang sekarang, dan lukisannya adalah halamannya. Kedua apel ada di sketsa, tapi yang baru cuma apel kedua.\n\nWaktu di level ini cuma menghitung component-mu. Kerja browser-nya sendiri belum termasuk.",
      },
      {
        title: "Centang satu baris di daftar 500 baris",
        question:
          "Sebuah daftar punya 500 baris, dan state untuk baris yang tercentang ada di induk daftarnya. Seseorang mencentang satu baris. Apa yang terjadi?",
        options: [
          "Satu baris di-render, dan berubah di halaman",
          "Semua 500 baris di-render, dan semuanya diganti di halaman",
          "Semua 500 baris di-render, dan satu yang berubah di halaman",
        ],
        why: "Kalau state berubah, React me-render component itu dan semua yang ada di bawahnya, jadi 500 baris. Lalu hasilnya dibandingkan dengan yang sebelumnya, dan yang berbeda cuma satu centang. Memanggil 500 function kecil butuh kira-kira satu milidetik, jadi sering kali ini bukan masalah",
      },
      {
        title: "Cegah daftarnya dibangun ulang",
        prompt:
          "Setiap kali `Like` ditekan, React membangun ulang seluruh daftarnya, dan apa pun yang diketik atau dipilih orang di sana hilang. Itu karena barisnya memakai `key={Math.random()}`. Tulis `li` untuk satu `song`, berisi judulnya, supaya yang berubah di halaman cuma jumlah like-nya",
        hints: [
          "React membandingkan daftar baru dengan yang lama. Dari mana React tahu bahwa sebuah baris masih baris yang sama?",
          "Dengan key acak yang baru, React mengira itu baris lain, jadi baris lamanya dibuang. Nilai mana yang tetap sama untuk setiap lagu?",
          "Tulis sebuah li dengan key={song.id} dan judulnya di dalam",
        ],
      },
      {
        title: "Kolom yang kehilangan kursor",
        question:
          "Kamu mengetik satu huruf di kolom ini, dan kursornya hilang dari sana. Kenapa?",
        options: [
          "Setiap render membuat Field baru, jadi React membuang input yang lama",
          "Input-nya tidak punya key",
          "setName mengambil fokusnya",
        ],
        why: "`Field` dibuat di dalam `Form`, jadi setiap render `Form` membuat function `Field` yang baru. React membandingkan component-nya, dan mengira ini component lain. Input lama beserta kursornya dibuang, lalu input baru ditaruh di halaman. Jadi jangan pernah membuat component di dalam component lain",
      },
      {
        title: "Yang membuat component di-render lagi",
        question:
          "`Card` ada di halaman. Setelah kejadian mana React me-render `Card` lagi?",
        groups: ["Di-render lagi", "Tidak di-render"],
        items: [
          {
            text: 'Induknya, yang berisi `<Card size="s" />`, mendapat state baru',
            why: "State baru di induk juga berpengaruh ke semua yang ada di bawahnya, walaupun props-nya sama seperti tadi",
          },
          {
            text: "Sebuah tombol mengisi angka lain ke ref yang dipakai `Card`",
            why: "React tidak tahu kalau isi ref berubah, jadi tidak terjadi apa-apa di halaman",
          },
          {
            text: "Context yang dibaca `Card` mendapat nilai lain",
            why: "React memperbarui setiap component yang membaca context itu, di mana pun letaknya",
          },
          {
            text: "`Card` mengisi state-nya dengan angka yang sudah ada di sana",
            why: "React membandingkan state baru dengan yang lama, dan melihat bahwa tidak ada yang berubah",
          },
          {
            text: "Induknya mendapat state baru, dan menulis `<Card />` tanpa props sama sekali",
            why: "Ada props atau tidak, itu tidak berpengaruh. Induknya jalan, jadi component di bawahnya ikut jalan",
          },
          {
            text: "Sebuah tombol melakukan push ke array yang diterima `Card` sebagai prop",
            why: "Isi array-nya memang berubah, tapi tidak ada function set yang dipanggil, jadi React tidak tahu",
          },
        ],
        hint: "Apakah ada state atau context yang berubah, di Card sendiri atau di component di atasnya?",
      },
    ],
  },
  "move-it-down": {
    title: "Memindahkan state ke tempat yang memakainya",
    summary:
      "Membuat mengetik lancar dengan menyimpan state di component yang lebih kecil",
    blocks: [
      {
        title: "State me-render component-nya dan semua di bawahnya",
        body: "Kalau state berubah, React me-render component yang punya state itu, dan semua component di bawahnya. Component di atasnya atau di sebelahnya tidak di-render.\n\nJadi kalau mengetik di sebuah kolom terasa lambat, lihat dulu teksnya disimpan di mana. Misalnya di `Page`, dan `Page` juga punya grafik yang butuh 200 milidetik. Setiap huruf jadi ikut me-render grafiknya, dan orang menunggu 200 milidetik untuk satu huruf.\n\nPindahkan state-nya ke component kecil yang isinya cuma kolom itu. Sekarang satu huruf cuma me-render component itu, dan grafik di sebelahnya tidak ikut. Ini sering disebut memindahkan state ke bawah. Kamu tidak butuh hook khusus, dan tidak ada hal tambahan yang harus dirawat.",
      },
      {
        title: "Mengetik catatan tanpa me-render grafik",
        prompt:
          "Dulu teks catatannya adalah state di `Page`, jadi setiap huruf juga me-render `Chart`. Di sini `slow(200)` membuat browser sibuk selama 200 milidetik, seperti grafik sungguhan. Tulis `Note`: sebuah kolom dengan label `Note` yang menyimpan teksnya sendiri, jadi mengetik di sana tidak me-render grafiknya",
        hints: [
          "Component mana yang perlu tahu apa yang diketik? Cuma yang punya kolomnya",
          "Ini kolom terkontrol seperti di React Dasar, dengan state di component-nya sendiri",
          "Tulis function Note dengan useState untuk teksnya. Isinya me-return sebuah label berisi input, dan input itu punya value dan onChange",
        ],
      },
      {
        title: "Bingkai di sekeliling grafik yang lambat",
        prompt:
          "Bingkai di sekeliling grafik bisa gelap atau terang. Bingkainya mengelilingi grafik, jadi state-nya tidak bisa dipindah ke component di sebelahnya. Tapi grafiknya bisa masuk lewat `children`. Tulis `Frame`: sebuah `section` dengan `className` `light` atau `dark`, mulai dari light. Di dalamnya ada tombol bertulisan `Dark`, atau `Light` kalau sudah gelap, dan di bawahnya apa pun yang ada di antara tag-nya. Menekan tombolnya mengganti keduanya",
        hints: [
          "Page yang menulis grafiknya dan memberikannya ke Frame. Frame cuma menentukan tempatnya",
          "Yang ada di antara tag masuk sebagai children. Jadi jangan menulis Chart di dalam Frame",
          "Tulis function Frame({ children }) dengan state untuk gelap. Isinya me-return sebuah section dengan class-nya, tombolnya, dan {children}",
        ],
      },
      {
        title: "Kenapa grafiknya tidak di-render",
        question:
          "Menekan Dark me-render `Frame` lagi, dan grafiknya ada di dalamnya. Kenapa `Chart` tidak ikut di-render?",
        options: [
          "React melihat Chart tidak punya props, jadi tidak mungkin ada yang berubah",
          "Chart cuma ditampilkan di dalam Frame, dan React tidak pernah me-render children lagi",
          "Page yang menulis <Chart />, dan Page tidak di-render, jadi Frame menerima elemen yang sama",
        ],
        why: "`<Chart />` membuat sebuah elemen, yaitu object kecil yang menyebutkan apa yang harus di-render. `Page` yang membuatnya dan memberikannya sebagai `children`. `Page` tidak di-render lagi, jadi `Frame` masih punya elemen yang persis sama, dan React mengabaikannya. Kalau `Frame` sendiri yang menulis `<Chart />`, setiap render membuat elemen baru, dan grafiknya selalu ikut di-render",
      },
      {
        title: "Pilih yang diperbaiki duluan",
        question:
          "React Profiler mengukur berapa lama setiap component di-render. Ini hasilnya setelah mengetik satu huruf. Mana yang kamu lihat duluan?",
        options: [
          "40 ikonnya, karena 40 render percuma itu menumpuk",
          "Report, karena hampir semua waktunya habis di sana",
          "Menu, karena di-render padahal tidak ada yang berubah",
        ],
        why: "Tanpa `Report`, 210 dari 211 milidetik itu hilang. Render percuma baru jadi masalah kalau lambat, dan 40 ikon itu semuanya butuh kurang dari satu milidetik, jadi biarkan saja. Ukur dengan cara orang memakainya: dengan build production, di HP yang lambat atau dengan CPU yang diperlambat di browser. Selama kamu membangun, React lebih lambat daripada di situs aslinya",
        table: {
          caption: "Lama render setelah mengetik satu huruf, totalnya 211 ms",
          head: ["Component", "Waktu", "Yang baru di sana"],
          rows: [
            ["Page", "0,2 ms", "Huruf yang diketik"],
            ["Menu", "0,4 ms", "Tidak ada"],
            ["40 ikon sekaligus", "0,8 ms", "Tidak ada"],
            ["Report", "210,0 ms", "Tidak ada"],
          ],
        },
      },
    ],
  },
  memo: {
    title: "Kapan memo membantu",
    summary: "Mengabaikan component lambat kalau props-nya tidak berubah",
    blocks: [
      {
        title: "memo mengabaikan component yang props-nya sama",
        body: "Kadang component yang lambat harus tetap ada di bawah state yang sering berubah. Dalam kasus itu, bungkus dengan `memo`. Waktu induknya di-render, React membandingkan setiap prop dengan yang sebelumnya. Kalau semuanya sama, component itu diabaikan.\n\nTeks dan angka dibandingkan dari nilainya. Object, array, function, dan elemen harus benar-benar yang itu juga. Kalau dibuat waktu render, hasilnya selalu baru, jadi `memo` tidak berefek. Di kode ini, itu terjadi pada `onPick` yang pertama.\n\n`useCallback` menyimpan sebuah function di antara render, sampai ada isi array-nya yang berubah. Jadi `pick` tetap sama, dan `List` diabaikan. Function set dari `useState` juga selalu sama.",
        code: "const List = memo(function List({ items, onPick }) {\n  …\n})\n\n// Function baru di setiap render, jadi memo tidak berefek\n<List items={items} onPick={(id) => setPicked(id)} />\n\n// useCallback menyimpan function-nya. Array-nya seperti di effect\nconst pick = useCallback((id) => setPicked(id), [])\n<List items={items} onPick={pick} />",
      },
      {
        title: "Buat memo berefek untuk sebuah tabel",
        prompt:
          "`Table` lambat, jadi ada yang membungkusnya dengan `memo`. Tapi setiap kali `Like` ditekan, tabelnya tetap di-render. Kode lamanya ada di komentar. Tulis versi `Page` yang lebih baik: tombol bertulisan `Like` dengan jumlah like-nya, dan di bawahnya `Table`, diurutkan menurut `price`. Menekan `Like` tidak boleh me-render tabelnya",
        hints: [
          "Di versi lama, prop options adalah object baru di setiap render, walaupun isinya sama",
          "Isi object itu tidak bergantung pada state atau props. Jadi di mana kamu bisa membuatnya, supaya cuma dibuat satu kali?",
          'Di atas Page, buat const options berisi { sort: "price" }. Tulis Page seperti semula, dengan options={options} di Table',
        ],
      },
      {
        title: "Simpan hasil hitungan yang lambat",
        prompt:
          "`countWords` butuh 100 milidetik, dan sekarang juga jalan waktu orang cuma menekan `Like`. `useMemo` menyimpan hasil sebuah hitungan, sampai ada isi array-nya yang berubah. Cara menulisnya: `useMemo(() => work(a), [a])`. Buat `words` dengan itu: jumlah kata di `text`",
        hints: [
          "Nilai mana yang menentukan jumlah katanya? Hasilnya cuma perlu dihitung lagi kalau nilai itu berubah",
          "useMemo mirip effect: sebuah function, dan array berisi yang dibacanya. Bedanya, useMemo mengembalikan hasil function itu",
          "Buat const words dengan useMemo. Function-nya memanggil countWords(text), dan array-nya berisi teksnya",
        ],
      },
      {
        title: "useMemo untuk dua teks pendek",
        question:
          "Rekan setimmu menaruh `useMemo` di mana-mana, supaya aman. Apa pengaruhnya untuk kecepatan di sini?",
        options: [
          "Kedua teksnya tidak disambung lagi, jadi setiap render sedikit lebih cepat",
          "Tidak ada, karena membandingkan array-nya kira-kira sama beratnya dengan menyambung dua teks",
          "Component yang menerima full sebagai prop tidak pernah di-render percuma lagi",
        ],
        why: "Di setiap render, `useMemo` membuat sebuah function dan membandingkan nilai di array-nya, dan hasil lamanya disimpan di memori. Untuk menyambung dua teks pendek, itu tidak ada untungnya. `useMemo` sepadan untuk kerja yang lambat, atau supaya sebuah object tetap sama untuk `memo`. Teks dibandingkan dari nilainya, jadi dengan `const full` biasa pun `memo` sudah berefek",
      },
      {
        title: "Props mana yang membuat memo mengabaikan grafik",
        question:
          "`Chart` lambat dan dibungkus `memo`. Induknya sering di-render. Dengan yang mana React mengabaikan grafiknya?",
        groups: ["Grafik diabaikan", "Grafik di-render"],
        items: [
          {
            text: '`<Chart title="Sales" year={2026} />`',
            why: "React membandingkan teks dan angka dari nilainya, dan keduanya tetap sama",
          },
          {
            text: "`<Chart data={rows.filter((r) => r.paid)} />`",
            why: "filter membuat array baru di setiap render, walaupun isinya baris yang sama",
          },
          {
            text: "`<Chart data={rows} />`, dan `rows` adalah state yang tidak berubah",
            why: "State adalah array yang sama di setiap render, sampai ada yang mengisinya dengan array baru",
          },
          {
            text: "`<Chart><Legend /></Chart>`",
            why: "Yang ada di antara tag juga prop, namanya children. Induknya membuat elemen Legend baru setiap kali",
          },
          {
            text: "`<Chart onZoom={setZoom} />`, dan `setZoom` berasal dari `useState`",
            why: "React memberimu function set yang sama di setiap render",
          },
          {
            text: "`<Chart onZoom={() => setZoom(2)} />`",
            why: "Arrow function yang ditulis di sini jadi function baru di setiap render",
          },
        ],
        hint: "Lihat props-nya satu per satu. Apakah nilainya sama, atau object dan function-nya benar-benar yang itu juga, seperti di render sebelumnya?",
      },
    ],
  },
  compiler: {
    title: "Yang dikerjakan React Compiler",
    summary: "Tahu layar lambat mana yang diperbaiki, dan mana yang tidak bisa",
    blocks: [
      {
        title: "Compiler menulis kode memo untukmu",
        body: "React Compiler adalah alat yang kamu nyalakan di proses build. Compiler ini membaca component-mu dan menambahkan kode yang menyimpan nilai, function, dan elemen di antara render. Jadi kamu mendapat efek `memo`, `useMemo`, dan `useCallback` tanpa menulisnya.\n\nKode ini kira-kira hasilnya. `_c(2)` memberi array dengan dua tempat, `$`, yang disimpan React di antara render. `if`-nya mengecek apakah `items` array yang berbeda dari tadi. Cuma kalau berbeda, jumlahnya dihitung lagi. `p` yang baru disimpan di `$[1]`, dan `items` yang dipakai di `$[0]`. Kalau sama, yang dikembalikan `p` lama, dan React mengabaikannya.\n\nIni cuma benar kalau component-mu mengikuti aturan React, misalnya bahwa render tidak mengubah props.",
        code: "// Kamu menulis\nfunction Cart({ items }) {\n  const total = sum(items)\n  return <p>{total}</p>\n}\n\n// Compiler membuat kira-kira ini\nfunction Cart({ items }) {\n  const $ = _c(2)\n  if ($[0] !== items) {\n    $[1] = <p>{sum(items)}</p>\n    $[0] = items\n  }\n  return $[1]\n}",
      },
      {
        title: "Masalah mana yang diselesaikan compiler",
        question:
          "Kamu menyalakan React Compiler. Masalah mana yang hilang, dan mana yang tetap kamu hadapi?",
        groups: ["Hilang", "Tetap ada"],
        items: [
          {
            text: "`Table` yang lambat di-render karena induknya selalu membuat arrow function baru untuknya",
            why: "Compiler menyimpan function dan elemennya, sampai sesuatu yang dipakai keduanya berubah",
          },
          {
            text: "Halamannya dibuka dengan 5.000 baris, dan itu butuh satu detik",
            why: "Di render pertama belum ada yang tersimpan, jadi semua 5.000 baris harus dibuat",
          },
          {
            text: "Membuka menu menjalankan lagi filter untuk 3.000 baris, karena tidak ada yang menulis `useMemo`",
            why: "Compiler melihat filter itu bergantung pada apa, dan menyimpan hasilnya selama itu tidak berubah",
          },
          {
            text: "Sebuah effect memuat data yang sama dua kali",
            why: "Compiler cuma menyimpan hasil render. Kapan sebuah effect jalan tergantung kodemu",
          },
          {
            text: "Daftar lambat disaring dengan sebuah teks, dan teks itu berubah di setiap huruf",
            why: "Setiap huruf menghasilkan daftar yang berbeda, jadi tidak ada hasil lama yang bisa dipakai lagi",
          },
          {
            text: "Hitungan yang lambat jalan lagi padahal orang cuma menambah satu like",
            why: "Jumlah like tidak dipakai di hitungan itu, jadi hasil lamanya bisa dipakai lagi",
          },
        ],
        hint: "Apakah kerja ini sudah pernah dilakukan dengan masukan yang sama, atau ini kerja baru?",
      },
      {
        title: "Urutkan lagu tanpa mengubah prop",
        prompt:
          "Versi lama `ByTitle` mengurutkan array yang diterima sebagai prop, jadi array milik induknya ikut berubah. Itu melanggar aturan React: render tidak boleh mengubah apa pun di luar component-nya. Compiler mengandalkan aturan itu, dan belum tentu memperingatkanmu. Di sini akibatnya kelihatan, karena `Newest` menampilkan lagu yang salah.\n\nBuat `sorted`: `songs` yang diurutkan menurut `title`, sedangkan `songs` sendiri tetap seperti semula. `a.title.localeCompare(b.title)` memberi tahu `sort` mana dari dua judul yang duluan",
        hints: [
          "sort mengubah array tempat method itu dipanggil, dan array ini milik induknya",
          "Di React Dasar kamu melihat dua cara mengurutkan yang tidak mengubah array lama",
          "Buat const sorted. Salin songs ke array baru dengan tiga titik, lalu urutkan array itu dengan function yang menerima a dan b. Kamu juga bisa memakai toSorted",
        ],
      },
      {
        title: "Kode memo lama dan compiler baru",
        question:
          "Aplikasimu jalan, dan di dalamnya ada 60 `useMemo` dan `memo`. Hari ini kamu menyalakan React Compiler. Kamu apakan yang 60 itu?",
        options: [
          "Hapus semuanya sekaligus, karena compiler sekarang mengerjakan hal yang sama",
          "Biarkan dulu, dan tulis kode baru tanpa itu",
          "Tambahkan juga di tempat lain, supaya keduanya menyimpan hal yang sama",
        ],
        why: "Compiler bisa bekerja bersama kode lama, jadi tidak ada yang rusak kalau dibiarkan. Menghapus satu bisa mengubah hasil compiler, misalnya kalau ada effect yang bergantung pada nilai itu. Jadi hapus satu per satu, sambil diuji. Kalau sebuah `useMemo` punya array yang salah, seluruh component itu diabaikan compiler. Karena itu, mulailah dari peringatan linter",
      },
      {
        title: "Jelaskan kenapa sebuah halaman masih lambat",
        question:
          "Timmu menyalakan React Compiler. Rekan setimmu bilang kalian tidak perlu lagi memikirkan layar yang lambat. Tapi mengetik di kolom pencarian halaman pesanan masih tersendat. Jelaskan apa yang dikerjakan compiler, dan kenapa halaman ini masih bisa lambat.",
        sample:
          "Compiler menghemat kerja yang diulang. Kalau tidak ada yang berubah dari yang dipakai sebuah component, component itu tidak di-render lagi. Tapi di pencarian ini, setiap huruf memberi daftarnya teks lain untuk menyaring. Jadi hasilnya selalu berbeda, dan tidak ada yang bisa dipakai lagi. Semua baris itu memang harus di-render. Supaya lebih cepat, kita bisa me-render lebih sedikit baris, atau menampilkan hurufnya dulu dan membiarkan daftarnya menyusul.",
      },
    ],
  },
  "draw-less": {
    title: "Me-render lebih sedikit baris",
    summary:
      "Membuat daftar panjang jadi cepat dengan menampilkan sebagian saja",
    blocks: [
      {
        title: "Render cuma baris yang bisa dilihat orang",
        body: "Layar HP menampilkan kira-kira 15 baris sekaligus. Kalau daftarmu punya 5.000 baris, React tetap me-render semuanya, dan browser harus menaruh semuanya di halaman. `memo` tidak membantu waktu daftarnya dibuka, karena di render pertama semua barisnya baru.\n\nAda dua cara untuk me-render lebih sedikit. Dengan pagination, kamu menampilkan misalnya 50 baris, dan sebuah tombol untuk 50 berikutnya. Dengan virtualisasi, yang di-render cuma baris yang sedang terlihat, dan isinya diganti waktu orang scroll. Biasanya ada library yang mengurus itu.\n\nIni seperti melihat keluar dari jendela kereta. Yang terlihat cuma bagian yang ada di jendela, dan bagian itu berganti selama keretanya jalan.",
      },
      {
        title: "Tampilkan 20 pesanan sekaligus",
        prompt:
          "`orders` berisi angka 1 sampai 1.000, dan me-render satu `Row` butuh satu milidetik. Buat `shown`: 20 item dari `orders` yang mulai di index `from`. `slice(start, end)` mengembalikan sebagian array, dari index `start` sampai `end`, tapi tanpa item di `end` itu sendiri",
        hints: [
          "Kamu butuh sebagian array-nya, dan state di atas menyebut index awalnya",
          "Di index berapa bagian itu berakhir, kalau isinya 20 item?",
          "Buat const shown. Panggil orders.slice(from, from + 20)",
        ],
      },
      {
        title: "Siapa yang kesulitan dengan daftar virtual",
        question:
          "Kamu memakai virtualisasi untuk daftar yang panjang, jadi yang ada di halaman cuma baris yang sedang terlihat. Sekarang daftarnya cepat, tapi ada yang mengeluh. Siapa?",
        options: [
          "Orang yang menekan Ctrl F untuk mencari sebuah nama di halaman",
          "Orang yang scroll dengan roda mouse",
          "Orang yang membuka halamannya untuk pertama kali",
        ],
        why: "Ctrl F cuma mencari di yang ada di halaman, padahal sebagian besar barisnya tidak ada di sana. Jadi sediakan kolom pencarian sendiri. Screen reader juga cuma menghitung baris yang ada di halaman, jadi beri tahu jumlah totalnya dengan `aria-setsize`. Dengan halaman berisi 50 baris, kolom pencarian juga dibutuhkan, tapi scroll dan focus bekerja seperti biasa",
      },
      {
        title: "Pilih perbaikan untuk layar yang lambat",
        question:
          "Perbaikan mana yang cocok untuk masing-masing layar lambat ini?",
        groups: ["Pindahkan state", "Kurangi render", "useMemo"],
        items: [
          {
            text: "Mengetik di kotak komentar ikut me-render artikel panjang di atasnya",
            why: "Yang memakai teks itu cuma kotak komentar, jadi artikelnya tidak perlu ada di bawahnya",
          },
          {
            text: "Membuka daftar 8.000 pelanggan butuh dua detik",
            why: "Daftarnya dibuka pertama kali, jadi tidak ada hasil lama yang bisa dipakai lagi. Barisnya memang terlalu banyak",
          },
          {
            text: "Sebuah laporan dihitung selama 300 ms, padahal yang berubah cuma judul di atas angkanya",
            why: "Angkanya sama seperti tadi, jadi hasil hitungan yang lama bisa disimpan",
          },
          {
            text: "Membuka menu kecil di pojok ikut me-render seluruh halaman",
            why: "Yang perlu tahu menunya terbuka cuma menu itu, tapi sekarang nilainya disimpan di paling atas halaman",
          },
          {
            text: "Halaman foto membuat 2.000 gambar, dan orang melihat sepuluh",
            why: "Hampir semua kerjanya untuk gambar yang tidak dilihat siapa pun",
          },
        ],
        hint: "Apakah kerjanya ada di tempat yang salah, terlalu banyak, atau kerja yang sama dilakukan dua kali?",
      },
    ],
  },
  "typing-first": {
    title: "Mendahulukan ketikan daripada daftar yang lambat",
    summary: "Membuat kolom tetap lancar walaupun daftar di sebelahnya lambat",
    blocks: [
      {
        title: "useDeferredValue membuat bagian lambat menyusul",
        body: "Kadang daftar yang lambat memang harus di-render lagi untuk setiap huruf. Kalau begitu, hurufnya jangan sampai menunggu daftar itu.\n\n`useDeferredValue(text)` mengembalikan teks yang sama, tapi sedikit lebih lambat. Waktu orang mengetik, React me-render dulu dengan nilai lama di `late`. Jadi hurufnya langsung tampil di kolom, dan `Results` masih menerima teks lama. Karena `Results` dibungkus `memo` dan prop-nya tidak berubah, React mengabaikannya. Tanpa `memo`, render pertama itu ikut lambat.\n\nSetelah itu React me-render di latar belakang dengan teks baru. Kalau ada huruf lain sementara itu, kerja tadi ditinggalkan dan dimulai lagi. Di gambar, papan kecilnya adalah kolom, dan dinding besarnya adalah daftar.",
        code: "const late = useDeferredValue(text)\n\n<input value={text} … />\n<Results text={late} /> // dibungkus memo",
      },
      {
        title: "Tampilkan huruf sebelum hasilnya",
        prompt:
          "`Results` menampilkan 100 baris untuk teksnya, butuh 200 milidetik untuk di-render, dan dibungkus `memo`. Buat `late`, nilai yang diterima `Results`. Huruf yang diketik harus langsung tampil di kolomnya, dan hasilnya boleh menyusul",
        hints: [
          "Kolomnya butuh teks terbaru saat itu juga. Hook mana yang memberi nilai yang boleh sedikit ketinggalan?",
          "Hook itu menerima teksnya, dan mengembalikan teks yang sama sedikit lebih lambat",
          "Buat const late dengan useDeferredValue(text)",
        ],
      },
      {
        title: "Berapa lama sampai daftar barunya tampil",
        question:
          "Dengan `useDeferredValue`, kolomnya langsung bereaksi. Sekarang butuh berapa lama sampai daftar barunya ada di layar?",
        options: [
          "Lebih singkat, karena React mengerjakannya di latar belakang",
          "Setengahnya, karena dua hal terjadi bersamaan",
          "Sama lamanya seperti tadi, atau sedikit lebih lama",
        ],
        why: "Kerjanya sama banyak, dan browser tetap mengerjakan satu hal dalam satu waktu. React cuma membaginya jadi bagian kecil, dan mendahulukan ketikan di antaranya. Kalau daftarnya sendiri terlalu lama, render lebih sedikit baris. React cuma bisa berhenti di antara dua component, jadi satu component yang butuh 200 milidetik tetap membuat kolomnya macet",
      },
      {
        title: "Ganti tab waktu tab yang lambat dibuka",
        prompt:
          "Membuka tab `Photos` butuh 300 milidetik, dan sebelum itu selesai, menekan `Contact` tidak ada reaksinya. `useTransition` mengembalikan array berisi dua hal: apakah transition-nya masih berjalan, di sini `busy`, dan sebuah function, di sini `startTransition`. Cara memakainya: `startTransition(() => { … })`. State yang diubah di dalam function itu tidak mendesak, jadi React boleh menyela render-nya untuk hal lain.\n\nTulis isi `open`, yang membuka tab `next`, supaya menekan tombol lain selalu langsung bereaksi",
        hints: [
          "Mengubah tab memulai render yang lambat. Jadi itu yang harus bisa disela React",
          "startTransition menerima sebuah function. Semua yang diubah di dalam function itu boleh menunggu",
          "Panggil startTransition dengan function yang memanggil setTab(next)",
        ],
      },
      {
        title: "Transition untuk teks kolomnya sendiri",
        question:
          "Seseorang mengubah teks kolomnya sendiri di dalam transition. Apa yang dirasakan orang waktu mengetik cepat?",
        options: [
          "Hurufnya terlambat muncul atau hilang",
          "Tidak ada, karena cuma satu huruf",
          "Daftarnya di-render lebih cepat",
        ],
        why: "Kolom terkontrol menampilkan isi state. Sekarang perubahan state itu boleh menunggu, jadi kolomnya tidak bisa langsung menampilkan hurufnya. Ubah teks kolom dengan `setText` biasa. Pakai `useDeferredValue` atau transition cuma untuk bagian lambat yang bergantung pada teks itu",
      },
    ],
  },
  suspense: {
    title: "Menampilkan fallback selama satu bagian dimuat",
    summary:
      "Memakai Suspense supaya satu bagian lambat tidak menahan seluruh halaman",
    blocks: [
      {
        title: "Suspense menunggu satu bagian halaman",
        body: "Sering kali satu bagian halaman lambat dimuat, misalnya ulasan sebuah produk. Dengan `Suspense`, cuma bagian itu yang menunggu, dan sisanya sudah bisa dipakai.\n\nDi kode ini, `Reviews` menerima sebuah promise dan membacanya dengan `use(promise)`. Selama promise itu belum selesai, React menampilkan `fallback` dari `Suspense` terdekat di sekelilingnya, di sini Loading. Setelah selesai, React me-render `Reviews` lagi, dan `use` mengembalikan daftarnya. Kalau promise-nya gagal, `use` melempar error.\n\nJangan membuat promise di component yang menunggunya. React memanggil component itu lagi setelah promise-nya selesai, jadi akan dibuat promise baru dan menunggu lagi, tanpa akhir. Buat di event handler, atau di luar component.",
        code: "<Suspense fallback={<p>Loading</p>}>\n  <Reviews promise={reviews} />\n</Suspense>\n\nfunction Reviews({ promise }) {\n  const list = use(promise) // menunggu di sini\n  return <p>{list.length} reviews</p>\n}",
      },
      {
        title: "Tampilkan harga sebelum ulasannya",
        prompt:
          "Harganya langsung ada, tapi promise `reviews` butuh satu detik. Tulis bagian halaman untuk ulasannya: component `Reviews` menerima promise itu, dan selama masih dimuat ada sebuah `p` bertulisan `Loading reviews`. Bagian halaman yang lain harus langsung tampil",
        hints: [
          "Tanpa Suspense, seluruh halaman menunggu bagian yang paling lambat",
          "Taruh Suspense cuma di sekeliling bagian yang menunggu. Suspense butuh prop berisi apa yang ditampilkan sementara itu",
          "Tulis sebuah Suspense dengan fallback={<p>Loading reviews</p>}, dan di dalamnya Reviews dengan promise={reviews}",
        ],
      },
      {
        title: "Muat nama dan foto bersamaan",
        prompt:
          "Dulu membuka satu orang butuh dua detik, karena fotonya baru mulai dimuat setelah namanya datang. Masing-masing butuh satu detik. Tulis isi `open`, supaya keduanya dimuat bersamaan. `loadName(id)` dan `loadPhotos(id)` mengembalikan promise. Taruh kedua promise itu di `person`: sebuah object dengan field `name` dan `photos`",
        hints: [
          "Keduanya bisa dimuat bersamaan, asal kodemu tidak menunggu yang pertama sebelum memulai yang kedua",
          "Memanggil function-nya langsung mulai memuat dan memberimu promise-nya. Yang menunggu adalah component Show, jadi kamu tidak butuh await",
          "Panggil setPerson dengan sebuah object, dengan name berisi loadName(id) dan photos berisi loadPhotos(id)",
        ],
      },
      {
        title: "Memuat orang berikutnya dalam transition",
        question:
          "Sebuah halaman menampilkan orang nomor 3. Menekan Berikutnya memuat orang nomor 4 di dalam `Suspense` yang sama. Apa yang dilihat orang selama nomor 4 dimuat, dengan `setPerson` biasa? Dan bagaimana kalau `setPerson` ada di dalam `startTransition`?",
        options: [
          "Loading di kedua kasus, karena Suspense selalu menampilkan fallback-nya",
          "Orang nomor 3 di kedua kasus",
          "Loading dengan yang biasa. Dengan transition, nomor 3 sampai nomor 4 siap",
        ],
        why: "Di dalam transition, React mempertahankan yang sudah ada di halaman sampai bagian barunya siap. (`Suspense` yang tadinya belum ada di halaman tetap menampilkan fallback-nya.) Jadi halamannya tidak hilang sebentar. Nilai pertama dari `useTransition` memberi tahu bahwa masih ada yang dimuat, dan bisa dipakai untuk membuat halaman lamanya sedikit pudar",
      },
      {
        title: "Menangkap error waktu render",
        question:
          "`Catch` adalah error boundary: component yang menampilkan `instead` kalau ada yang melempar error di dalamnya waktu render. React tidak punya hook untuk itu, jadi kebanyakan aplikasi memakai yang sudah jadi, seperti react-error-boundary. Di sini promise `reviews` gagal. Apa yang dilihat orang?",
        options: [
          "Halaman kosong, karena satu error menghentikan semuanya",
          "Tea, dan di bawahnya No reviews right now",
          "Tea, dan di bawahnya Loading yang tidak pernah hilang",
        ],
        why: "Waktu promise-nya gagal, `use` melempar error di dalam `Reviews`. Error itu naik sampai ketemu error boundary. Di sini itu `Catch`, jadi `instead` ditampilkan, dan sisa halamannya tetap ada. Tanpa error boundary, React menghapus seluruh halaman. `Suspense` tidak membantu di sini: tugasnya cuma menunggu, dan promise yang gagal sudah tidak menunggu lagi",
      },
    ],
  },
  hydration: {
    title: "Hydration untuk halaman dari server",
    summary: "Membuat server dan browser me-render hal yang sama",
    blocks: [
      {
        title: "Hydration menghubungkan React ke HTML dari server",
        body: "Banyak aplikasi me-render halamannya dua kali. Pertama server me-render halaman itu jadi HTML dan mengirimnya, jadi orang bisa mulai membaca sebelum JavaScript-nya datang. Lalu React mulai jalan di browser, me-render halaman yang sama, dan menghubungkan event handler-mu ke HTML yang sudah ada di layar. Ini namanya hydration.\n\nItu cuma berhasil kalau render pertama di browser hasilnya persis sama dengan server. Kalau berbeda, namanya hydration mismatch. Ini gampang terjadi, karena server tidak tahu jam di tempat pengunjungnya, ukuran layarnya, atau apa yang tersimpan di browser-nya.\n\nDi gambar, lukisan berbingkai adalah HTML dari server, dan lembaran bebeknya adalah render pertama di browser.",
      },
      {
        title: "Yang bisa berbeda antara server dan browser",
        question:
          "Server me-render masing-masing ini, lalu browser juga. Yang mana yang hasilnya selalu sama di render pertama?",
        groups: ["Pasti sama", "Bisa beda"],
        items: [
          {
            text: "Harga yang diterima halamannya sebagai prop dari server",
            why: "Server mengirim angka ini bersama halamannya, jadi browser memakai angka yang sama",
          },
          {
            text: "`new Date().toLocaleTimeString()`",
            why: "Browser me-render di saat yang lebih akhir, dan sering di zona waktu dan bahasa lain",
          },
          {
            text: '`localStorage.getItem("theme")`',
            why: "Ini tersimpan di browser satu pengunjung, dan server tidak bisa membacanya",
          },
          {
            text: "Jumlah item di array yang berasal dari props",
            why: "Keduanya punya array yang sama, jadi jumlah item yang dihitung juga sama",
          },
          {
            text: "`Math.random()`, untuk id sebuah kolom",
            why: "Server dan browser masing-masing membuat angka acak sendiri",
          },
          {
            text: "`window.innerWidth > 800 ? <Table /> : <Cards />`",
            why: "Server tidak punya window, jadi tidak tahu lebarnya. Untuk ini kamu bisa memakai CSS",
          },
        ],
        hint: "Apakah server punya semua yang dibutuhkan untuk menghitung ini dengan persis?",
      },
      {
        title: "Tampilkan tema yang tersimpan di browser",
        prompt:
          "Temanya tersimpan di `localStorage`, yang tidak bisa dibaca server. Jadi server me-render light. Kalau `localStorage` dibaca di `useState`, render pertama di browser sudah dark, dan itu mismatch. `useSyncExternalStore` menyelesaikan ini. Yang diterima tiga function. Yang pertama memberi tahu React soal perubahan. Di sini tidak ada yang melakukan itu, jadi pakai `() => () => {}`, function yang mengembalikan function kosong. Yang kedua mengembalikan nilai di browser, dan yang ketiga nilai untuk server.\n\nBuat `theme` dengan itu. Kalau tidak ada yang tersimpan, temanya light",
        cases: ["tidak ada yang tersimpan"],
        hints: [
          "Server tidak punya localStorage, jadi function ketiga harus mengembalikan nilai tanpa membacanya",
          "React memakai function ketiga di server dan untuk render pertama di browser. Setelah itu langsung yang kedua. Effect yang mengubah state juga bisa, dengan satu render tambahan",
          'Panggil useSyncExternalStore dengan () => () => {}, lalu function yang mengembalikan localStorage.getItem("theme") ?? "light", lalu satu lagi yang mengembalikan "light"',
        ],
      },
      {
        title: "Beri label dan kolomnya id yang sama",
        prompt:
          "Di sini `label` ada di sebelah `input`, jadi butuh `id` dari kolom itu. `Math.random()` memberi id yang berbeda di server dan di browser. Id yang tetap akan ada dua kali kalau halamannya punya dua kolom. `useId()` mengembalikan id yang sama di server dan di browser, dan berbeda untuk setiap component. Tulis `Field`: sebuah `label` berisi `text`, dan di sebelahnya sebuah `input` yang terhubung dengannya",
        hints: [
          "label dan input-nya butuh id yang sama, dan setiap Field butuh id sendiri",
          "Panggil useId di bagian atas, seperti hook lain. Di JSX, atribut for milik label ditulis htmlFor",
          "Buat const id dengan useId(). Return sebuah label dengan htmlFor={id} berisi teksnya, dan sebuah input dengan id={id}",
        ],
      },
      {
        title: "Yang dilakukan React kalau ada mismatch",
        question:
          "Server mengirim Good morning, tapi render pertama di browser menghasilkan Good evening. Apa yang dilakukan React di situs yang sudah online?",
        options: [
          "Good morning dibiarkan sampai ada yang menekan sesuatu",
          "Halamannya kosong dan menampilkan error",
          "Bagian itu dari HTML server dibuang dan di-render lagi",
        ],
        why: "React me-render semuanya lagi, sampai `Suspense` terdekat di sekeliling perbedaannya. Orang melihat halamannya berubah, dan halamannya siap lebih lambat daripada kalau keduanya cocok. Kalau yang berbeda cuma atribut, misalnya class, React sama sekali tidak memperbaikinya. Selama kamu membangun, console menyebutkan apa yang berbeda. Di situs yang sudah online, kamu baru tahu kalau mencatatnya sendiri dengan `onRecoverableError`",
      },
    ],
  },
  "server-components": {
    title: "Server component dan client component",
    summary:
      "Menentukan kode mana yang masuk ke browser, dan menjaga rahasia di server",
    blocks: [
      {
        title: "Server component cuma jalan di server",
        body: 'Di framework seperti Next.js, sebuah component cuma jalan di server, kecuali kamu menentukan lain. Itu namanya server component. Component ini bisa langsung membaca database, dan kodenya tidak pernah masuk ke browser. Orang cuma menerima hasilnya. Di kode ini, `Page` menunggu pesanannya dan mengembalikan satu `Order` untuk masing-masing.\n\nServer component tidak bisa memakai state, effect, atau event handler, karena semua itu butuh browser. Untuk itu kamu menulis client component. File-nya diawali `"use client"`, atau di-import oleh file yang begitu. `LikeButton` punya state, jadi harus client component.\n\nBandingkan dengan restoran. Memasaknya tetap di dapur, dan yang sampai ke mejamu cuma piringnya.',
        code: '// page.jsx: tetap di server\nexport default async function Page() {\n  const orders = await db.orders.all()\n  return orders.map((o) => <Order key={o.id} order={o} />)\n}\n\n// like-button.jsx: juga masuk ke browser\n"use client"\nexport function LikeButton() {\n  const [liked, setLiked] = useState(false)\n  …\n}',
      },
      {
        title: "Pilih kode mana yang masuk ke browser",
        question: "Kode untuk masing-masing ini tempatnya di mana?",
        groups: ["Tetap di server", "Ikut ke browser"],
        items: [
          {
            text: "Artikel dari database yang tidak pernah berubah di halaman",
            why: "Orang cuma butuh teks yang sudah jadi, dan database-nya ada di sana",
          },
          {
            text: "Kolom yang menampilkan sisa karakter yang boleh diketik",
            why: "Angkanya berubah di setiap huruf, jadi ini butuh state dan event handler",
          },
          {
            text: "Mengubah Markdown jadi HTML dengan library sebesar 200 KB",
            why: "Orang cuma butuh HTML yang sudah jadi, jadi tidak ada yang perlu mengunduh 200 KB itu",
          },
          {
            text: "Menu yang menutup waktu orang menekan Escape",
            why: "Menunya harus bereaksi ke keyboard pengunjung, dan itu butuh event handler",
          },
          {
            text: "Membaca daftar harga dengan kunci rahasia",
            why: "Pengunjung bisa membaca semua kode yang dikirim ke mereka, jadi kuncinya tidak akan rahasia lagi",
          },
          {
            text: "Peta yang bisa digeser orang",
            why: "Petanya bergerak mengikuti jari atau mouse, jadi butuh event handler",
          },
        ],
        hint: "Apakah ini harus bereaksi ke yang dilakukan pengunjung, atau hasil jadinya saja sudah cukup?",
      },
      {
        title: "Di mana client component jalan",
        question:
          'Sebuah file diawali `"use client"`. Di mana component di dalamnya jalan?',
        options: [
          "Di server untuk HTML pertamanya, dan di browser",
          "Cuma di browser, tidak pernah di server",
          "Cuma di browser, setelah ada yang menekan sesuatu",
        ],
        why: 'Namanya memang membingungkan. `"use client"` berarti kode ini juga masuk ke browser. Server tetap me-render component itu untuk HTML pertamanya, lalu browser melakukan hydration. Jadi hydration mismatch juga bisa terjadi di sini, misalnya karena `localStorage`',
      },
      {
        title: "Memberikan props dari server ke browser",
        question:
          "`Page` adalah server component, dan `LikeButton` client component. Apa yang salah dengan props ini?",
        code: '// page.jsx, di server\n<LikeButton\n  song={song}\n  onLike={() => console.log("liked")}\n/>',
        options: [
          "Tidak ada, karena props bekerja sama di mana pun",
          "song tidak boleh berupa object",
          "Function-nya tidak bisa dikirim ke browser",
        ],
        why: 'Props ini dikirim dari server ke browser, jadi harus berupa data: teks, angka, tanggal, array, dan object biasa, juga promise dan elemen. Function biasa tidak bisa dikirim, jadi tulis di client component. Seluruh isi `song` ikut terkirim, jadi berikan cuma yang boleh dilihat pengunjung. Server function, yang ditandai `"use server"`, boleh diberikan. Function itu tetap di server, dan browser menerima alamat untuk memanggilnya. Siapa pun bisa memanggil alamat itu, jadi function-nya sendiri harus mengecek siapa yang meminta',
      },
      {
        title: "Jelaskan kenapa tombol tersembunyi tidak aman",
        question:
          "Rekan setimmu membuat ini untuk halaman admin. Katanya aman, karena cuma admin yang melihat tombol Hapus. Apa yang salah, dan apa yang harus diubah?",
        sample:
          '"use server" memberi function ini sebuah alamat di server kita. Siapa pun bisa mengirim request ke alamat itu dengan id apa pun, walaupun tidak pernah melihat tombolnya. Jadi pengecekannya harus ada di dalam deleteUser. Function itu harus mencari tahu dari session siapa yang memanggil, berhenti kalau orang itu bukan admin, dan mengecek id-nya juga. Menyembunyikan tombolnya boleh saja, karena orang lain memang tidak bisa memakainya, tapi itu tidak melindungi apa-apa.',
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Dashboard toko yang lambat",
    summary: "Cari tahu kenapa tiga hal lambat, dan perbaiki masing-masing",
    blocks: [
      {
        title: "Orang mengeluh soal dashboard yang lambat",
        body: "Sebuah toko punya dashboard dengan grafik, daftar pesanan, dan kolom catatan. Orang yang memakainya seharian mengirim tiga keluhan. Mengetik di catatan tersendat. Setelah menekan `Like`, halamannya macet sebentar. Dan waktu mereka mencari pesanan, hurufnya terlambat muncul.\n\nKamu punya kodenya, dan waktu yang diukur React Profiler. Pertama kamu melihat waktu itu dan memilih perbaikan untuk setiap keluhan, yaitu yang mengubah paling sedikit. Lalu kamu membuat ketiga perbaikannya sendiri. Di akhir, kamu menjelaskan ke rekan setimmu kenapa `memo` di mana-mana tidak akan menyelesaikannya.",
      },
      {
        title: "Baca waktunya dan pilih perbaikan",
        question:
          "Tabel ini menunjukkan hasil ukur React Profiler untuk ketiga keluhan. Di antara kartunya ada dua layar lambat lain. Perbaikan mana yang mengubah paling sedikit untuk masing-masing?",
        table: {
          caption: "Lama render setiap component, untuk ketiga keluhan",
          head: [
            "Yang dilakukan orang",
            "Component",
            "Waktu",
            "Yang baru di sana",
          ],
          rows: [
            [
              "Mengetik satu huruf di catatan",
              "Dashboard",
              "0 ms",
              "State-nya, yaitu catatannya",
            ],
            ["Mengetik satu huruf di catatan", "Chart", "150 ms", "Tidak ada"],
            [
              "Menekan Like",
              "Dashboard",
              "0 ms",
              "State-nya, yaitu jumlah like",
            ],
            [
              "Menekan Like",
              "Orders, dengan memo",
              "200 ms",
              "Dua dari props-nya",
            ],
            [
              "Mengetik satu huruf di pencarian",
              "Orders",
              "0 ms",
              "State-nya, yaitu pencariannya",
            ],
            [
              "Mengetik satu huruf di pencarian",
              "100 baris sekaligus",
              "200 ms",
              "Teks di setiap baris",
            ],
          ],
        },
        groups: ["Pindahkan state", "Props tetap sama", "Biar menunggu"],
        items: [
          {
            text: "Mengetik di catatan. Cuma satu kolom kecil yang memakai teks itu",
            why: "Grafiknya tidak memakai catatan itu, jadi tidak perlu disimpan di component di atasnya",
          },
          {
            text: "Menekan `Like`. Component yang lambat sudah dibungkus `memo`",
            why: "memo tidak berefek, karena Orders menerima array baru dan function baru di setiap render",
          },
          {
            text: "Mengetik di pencarian. Setiap huruf menghasilkan daftar yang berbeda",
            why: "Semua baris memang berubah, jadi tidak ada hasil lama yang bisa dipakai. Tapi hurufnya bisa tampil sebelum daftarnya siap",
          },
          {
            text: "Membuka menu ikut me-render peta yang lambat. Cuma menunya yang perlu tahu kalau sedang terbuka",
            why: "Petanya tidak memakai nilai ini, jadi nilainya bisa disimpan di component kecil di sekeliling menu",
          },
          {
            text: 'Tabel besar dengan `memo` yang menerima `columns={["name", "price"]}`',
            why: "Array itu dibuat lagi di setiap render, jadi memo selalu melihat array yang berbeda",
          },
        ],
        hint: "Apakah ada yang benar-benar berubah untuk bagian yang lambat? Kalau tidak, apakah sudah dibungkus memo, atau cuma ada di bawah nilai yang tidak dipakainya?",
      },
      {
        title: "Perbaiki kolom catatannya",
        prompt:
          "Dulu teks catatannya adalah state di `Dashboard`, jadi setiap huruf juga me-render `Chart`, yang butuh 150 milidetik. Sekarang `Dashboard` memakai component `Notes` yang belum ada. Tulis component itu: sebuah kolom dengan label `Notes` yang menampilkan apa yang diketik. Mengetik di sana tidak boleh me-render grafiknya, dan `Chart` dan `Dashboard` tetap seperti sekarang",
        hints: [
          "Component mana yang harus tahu teks catatannya?",
          "Kalau state berubah, yang di-render cuma component yang punya state itu dan yang ada di bawahnya",
          "Tulis function Notes dengan state sendiri untuk teksnya. Isinya me-return sebuah label berisi kata Notes dan sebuah input dengan value dan onChange",
        ],
      },
      {
        title: "Perbaiki halaman yang macet setelah Like",
        prompt:
          "`Orders` dibungkus `memo`, tapi setiap kali `Like` ditekan tetap di-render, dan itu butuh 200 milidetik. Tulis dua const yang diterimanya sebagai props, `paid` dan `open`, supaya `Orders` cuma di-render kalau pesanannya berubah. `paid` berisi pesanan dari `orders` yang `paid`-nya `true`. `open` adalah function yang menerima sebuah `id` dan mencetaknya dengan `console.log`, seperti `open 1`",
        hints: [
          "memo membandingkan kedua prop dengan yang di render sebelumnya. Apa yang membuat masing-masing selalu baru?",
          "filter membuat array baru, dan arrow function adalah function baru. Ada hook yang menyimpan hasil, dan ada yang menyimpan function",
          "Buat paid dengan useMemo di sekeliling filter-nya, dengan orders di array-nya. Buat open dengan useCallback di sekeliling arrow function-nya, dengan array kosong",
        ],
      },
      {
        title: "Perbaiki pencarian yang lambat",
        prompt:
          "`Rows` butuh 200 milidetik untuk di-render dan dibungkus `memo`. Tulis sisa isi `Orders`: sebuah kolom dengan label `Search` yang menampilkan `text`, dan di bawahnya `Rows` untuk teks itu. Huruf yang diketik harus langsung tampil di kolomnya, dan barisnya boleh menyusul",
        hints: [
          "Kamu butuh dua versi teksnya: yang terbaru, dan yang boleh sedikit ketinggalan. Mana yang dipakai di mana?",
          "Kolomnya butuh teks terbaru saat itu juga. Barisnya boleh menunggu",
          "Buat const late dengan useDeferredValue(text). Return sebuah label bernama Search berisi input dengan value={text} dan onChange, dan Rows dengan text={late}",
        ],
      },
      {
        title: "Jelaskan kenapa memo di mana-mana tidak cukup",
        question:
          "Rekan setimmu melihat ketiga perbaikanmu dan merasa itu terlalu rumit. Dia lebih suka membungkus semua component dengan `memo` dan semua nilai dengan `useMemo`. Pakai paling sedikit dua dari tiga keluhan tadi untuk menjelaskan kenapa itu bukan jawabannya.",
        sample:
          "Orders sudah dibungkus memo, dan itu tidak berefek, karena di setiap render menerima array baru dan function baru. Jadi kamu harus tahu kenapa props-nya berubah. Di pencarian, setiap huruf menghasilkan daftar lain, dan memo tidak bisa menyimpan hasil yang selalu baru. Di sana yang membantu adalah menampilkan hurufnya dulu dan daftarnya belakangan. Untuk catatan, memo di sekeliling grafiknya memang bisa. Tapi yang butuh teks itu cuma kolomnya, jadi memindahkan state lebih sederhana, dan juga membantu component lambat berikutnya yang ditaruh orang di sana. Setiap memo dan useMemo juga harus membandingkan nilai di setiap render, dan satu prop baru sudah cukup untuk membuatnya percuma.",
      },
    ],
  },
}
