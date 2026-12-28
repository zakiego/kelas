import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/react-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

export const advanced: Pick<LessonTexts["paths"]["react"]["lessons"], Slug> = {
  "what-a-draw-is": {
    title: "Biaya sekali menggambar",
    summary: "Kenapa 500 gambar bisa mengubah satu kata saja",
    blocks: [
      {
        title: "Cari perbedaannya",
        body: "Tiap kali menggambar, yang di dokumentasi disebut render, ada dua tahap. Pertama React memanggil component-mu dan mendapat deskripsi halamannya. Lalu dia membandingkannya dengan yang sebelumnya, dan cuma mengubah yang berbeda di halaman aslinya. Jadi component yang digambar ulang belum tentu berarti halamannya berubah. Waktu di level ini cuma menghitung component-mu, bukan pekerjaan browser-nya sendiri.",
      },
      {
        title: "Satu dari lima ratus",
        question:
          "Sebuah daftar punya 500 baris. Ada yang mencentang satu, dan state-nya ada di induk daftarnya. Apa yang terjadi?",
        options: [
          "Satu baris digambar dan diubah",
          "Semua 500 digambar, dan semua 500 diganti di halaman",
          "Semua 500 digambar, dan satu yang berubah di halaman",
        ],
        why: "State baru di sebuah component menggambar semua yang ada di bawahnya. Lalu React membandingkan, dan menemukan satu centang yang berbeda. 500 function kecil butuh kira-kira satu milidetik, jadi sering kali itu tidak masalah",
      },
      {
        title: "Daftar yang selalu mulai lagi",
        prompt:
          "Tiap `Like` ditekan, seluruh daftar di halaman dibangun ulang. Apa pun yang diketik atau dipilih orang di sana hilang. Dulu barisnya memakai `key={Math.random()}`. Tulis `li` untuk tiap `song`, supaya yang berubah cuma jumlah likes-nya",
        hints: [
          "React membandingkan daftar baru dengan yang lama. Apa yang memberi tahu dia bahwa sebuah baris masih baris yang sama?",
          "Key acak yang baru berarti: ini orang lain. Jadi React membuang baris lamanya",
          "Sebuah li dengan key={song.id} dan judulnya di dalam",
        ],
      },
      {
        title: "Satu huruf lalu keluar",
        question:
          "Kamu mengetik satu huruf di kolom ini, dan kursornya terlempar keluar. Kenapa?",
        options: [
          "Tiap gambar membuat Field baru, jadi React membuang input yang lama",
          "Input-nya tidak punya key",
          "setName mengambil fokusnya",
        ],
        why: "React juga membandingkan component-nya yang mana. Field ini function baru di tiap gambar, jadi bagi React dia component lain. Jangan pernah membuat component di dalam component lain",
      },
      {
        title: "Siapa yang meminta gambar",
        question:
          "`Card` ada di halaman. Kejadian mana yang membuat React menggambarnya lagi?",
        groups: ["Digambar", "Dibiarkan"],
        items: [
          {
            text: 'Component yang menulis `<Card size="s" />` dapat state baru',
            why: "Itu membuat tag baru untuknya, dan React mengikutinya. Props yang isinya sama tidak menghentikannya",
          },
          {
            text: "Ada yang menaruh angka lain di ref yang dia pakai",
            why: "React tidak melihat ke dalam sana, jadi tidak ada yang memanggilnya kembali",
          },
          {
            text: "Nilai context yang dia dengarkan berubah",
            why: "Semua yang mendengarkan ikut tahu, di mana pun mereka berada",
          },
          {
            text: "Dia mengisi state-nya dengan angka yang memang sudah ada di sana",
            why: "React membandingkan keduanya dan tidak melihat pekerjaan",
          },
          {
            text: "Component yang menulis `<Card />` dipanggil lagi, dan di sana sama sekali tidak ada props",
            why: "Tanpa props pun itu tag baru, dan React masuk ke dalamnya",
          },
          {
            text: "Ada yang push satu item ke array yang dia terima sebagai prop",
            why: "Bagi React itu array yang sama, dan tidak ada yang meminta apa-apa",
          },
        ],
        hint: "Apakah ada yang meminta React bekerja lagi, di sini atau lebih ke atas?",
      },
    ],
  },
  "move-it-down": {
    title: "Turunkan state-nya",
    summary: "Kolom yang menyeret sebuah grafik",
    blocks: [
      {
        title: "Cuma yang di bawahnya",
        body: "State baru menggambar component tempat dia tinggal, dan semua yang ada di bawahnya. Tidak yang di atasnya, dan tidak yang di sebelahnya. Jadi kalau mengetik terasa lambat, lihat dulu di mana teksnya tinggal. Kalau tinggi di atas, tiap huruf menggambar seluruh halaman. Kalau di component kecil di sekeliling kolomnya, cuma kolomnya yang digambar. Tidak perlu trik, dan tidak ada yang harus dirawat nanti.",
      },
      {
        title: "Jangan ganggu grafiknya",
        prompt:
          "Dulu catatannya jadi state di `Page`, jadi tiap huruf juga menggambar grafiknya, dan itu butuh 200 milidetik. Tulis `Note`: sebuah kolom dengan label `Note` yang menyimpan teksnya sendiri",
        hints: [
          "Siapa yang perlu tahu apa yang diketik? Cuma kolomnya sendiri",
          "Ini kartu nama dari Dasar, di component-nya sendiri",
          "function Note dengan useState untuk teksnya, dan sebuah label berisi input yang punya value dan onChange",
        ],
      },
      {
        title: "Mengelilingi, bukan di atasnya",
        prompt:
          "Bingkai di sekeliling grafiknya bisa gelap atau terang. State-nya tidak bisa pindah ke bawah grafik, tapi grafiknya bisa datang dari luar. Tulis `Frame`: sebuah `section` dengan tombol bertulisan `Dark`, atau `Light` kalau sudah gelap, dan di bawahnya apa pun yang ditaruh di antara tag-nya. `className`-nya `dark` atau `light`",
        hints: [
          "Page yang membuat grafiknya dan menyerahkannya. Frame cuma menentukan tempatnya",
          "Yang ada di antara tag datang sebagai children. Jangan menulis Chart di dalam Frame",
          "function Frame({ children }) dengan state untuk gelap, sebuah section dengan class-nya, tombolnya, dan {children}",
        ],
      },
      {
        title: "Kenapa grafiknya tidak",
        question:
          "Menekan Dark menggambar `Frame` lagi, dan grafiknya ada di dalamnya. Kenapa grafiknya tidak digambar?",
        options: [
          "React melihat Chart tidak punya props, jadi tidak mungkin ada yang berubah",
          "Chart tidak ditulis di dalam Frame, jadi dia tidak ada di bawahnya",
          "Page yang membuat tag itu, dan Page tidak digambar. Jadi itu tag yang persis sama",
        ],
        why: "children itu tag yang dibuat orang lain. Kalau React menemukan tag yang persis sama seperti tadi, dia berhenti di situ. Kalau Frame sendiri yang menulis <Chart />, dia membuat tag baru di tiap gambar",
      },
      {
        title: "Lihat dulu, baru perbaiki",
        question:
          "Profiler React menampilkan ini untuk satu huruf. Kamu lihat yang mana dulu?",
        options: [
          "40 ikonnya, karena 40 gambar percuma itu menumpuk",
          "Report, karena waktunya habis di sana",
          "Menu, karena dia digambar padahal tidak ada yang berubah",
        ],
        why: "Menggambar sesuatu tanpa hasil baru jadi masalah kalau lambat. Singkirkan Report, dan 210 dari 212 milidetik itu hilang. Ikonnya tidak layak ditambahi satu baris kode pun. Dan ukur seperti yang dirasakan orang: build production, di ponsel yang lambat atau dengan CPU yang diperlambat. Selama kamu membangun, semuanya lebih lambat dari aslinya",
        code: "Mengetik satu huruf: 212 ms\n\nPage           0,2 ms\nMenu           0,4 ms   (digambar, tidak ada yang berubah)\n40 x Icon      0,8 ms   (digambar, tidak ada yang berubah)\nReport       210,0 ms   (digambar, tidak ada yang berubah)",
      },
    ],
  },
  memo: {
    title: "Kapan memo membantu",
    summary: "Memo yang tidak melakukan apa-apa",
    blocks: [
      {
        title: "Penjaga pintu",
        body: "Kadang component yang lambat terpaksa ada di bawah state yang sibuk. `memo` menaruh penjaga di pintunya. Dia membandingkan props-nya dengan yang tadi, dan baru mempersilakan React masuk kalau ada yang berbeda. Tapi dia teliti sekali: object, array, tag atau function yang dibuat saat menggambar selalu dianggap baru. Function pengisi dari `useState` tidak pernah.",
        code: "const List = memo(function List({ items, onPick }) {\n  …\n})\n\n// Function baru di tiap gambar, jadi memo tidak berguna\n<List items={items} onPick={(id) => setPicked(id)} />\n\n// useCallback menyimpan yang pertama. Daftarnya seperti daftar effect\nconst pick = useCallback((id) => setPicked(id), [])\n<List items={items} onPick={pick} />",
      },
      {
        title: "Penjaga yang melihat orang asing",
        prompt:
          "`Table` lambat, jadi ada yang membungkusnya dengan `memo`. Menekan `Like` tetap saja menggambarnya. Tulis `Page` yang lebih baik: tombol Like dengan angkanya, dan di bawahnya `Table`, diurutkan menurut `price`. Menekan `Like` tidak mengganggu tabelnya",
        hints: [
          "Penjaganya melihat object lain tiap kali, walaupun isinya sama",
          "Tidak ada isi object itu yang bergantung pada Page. Jadi di mana dia bisa dibuat sekali saja?",
          'Sebuah const options berisi { sort: "price" } di atas Page. Lalu Page seperti semula, dengan options={options} di Table',
        ],
      },
      {
        title: "Jangan hitung lagi",
        prompt:
          "`countWords` butuh 100 milidetik, dan dia jalan lagi walaupun orang cuma menekan `Like`. `useMemo` menyimpan jawabannya sampai ada isi daftarnya yang berubah: `useMemo(() => work(a), [a])`. Buat `words` dengannya, dari `text`",
        hints: [
          "Jawabannya cuma bergantung pada satu hal",
          "Bentuknya seperti effect: sebuah function, dan daftar yang dia baca. Tapi dia mengembalikan jawaban",
          "Sebuah const words dengan useMemo. Function-nya memanggil countWords(text), dan daftarnya berisi teksnya",
        ],
      },
      {
        title: "Buat jaga-jaga",
        question:
          "Rekan setimmu membungkus semuanya, supaya aman. Apa untungnya baris ini?",
        options: [
          "Teksnya tidak ditempel lagi, jadi tiap gambar sedikit lebih cepat",
          "Tidak ada. Membandingkan daftarnya semahal menempelkan dua teks",
          "Component yang menerima full sebagai prop tidak pernah digambar percuma",
        ],
        why: "Tiap useMemo membuat function, menyimpan jawaban lama dan membandingkan daftarnya, di tiap gambar. Itu sepadan untuk pekerjaan yang lambat, atau supaya sebuah object tetap sama untuk memo. Teks memang dibandingkan dari isinya, jadi memo juga tidak membutuhkannya",
      },
      {
        title: "Apakah penjaganya membantu",
        question:
          "`Chart` lambat dan dibungkus `memo`. Induknya sering digambar. Yang mana yang membuat grafiknya tidak ikut?",
        groups: ["Tidak ikut", "Tetap ikut"],
        items: [
          {
            text: '`<Chart title="Sales" year={2026} />`',
            why: "Teks dan angka dibandingkan dari isinya",
          },
          {
            text: "`<Chart data={rows.filter((r) => r.paid)} />`",
            why: "filter membuat daftar baru di tiap gambar, walaupun isinya baris yang sama",
          },
          {
            text: "`<Chart data={rows} />`, dan `rows` itu state yang tidak berubah",
            why: "State adalah daftar yang persis sama sampai ada yang mengisinya dengan yang lain",
          },
          {
            text: "`<Chart><Legend /></Chart>`",
            why: "Yang ada di antara tag juga prop, dan induknya membuat yang baru tiap kali",
          },
          {
            text: "`<Chart onZoom={setZoom} />`, dengan `setZoom` langsung dari `useState`",
            why: "React memberimu function pengisi yang sama di tiap gambar",
          },
          {
            text: "`<Chart onZoom={() => setZoom(2)} />`",
            why: "Arrow function yang ditulis di sini jadi function lain tiap kali",
          },
        ],
        hint: "Apakah tiap prop itu benda yang persis sama seperti di gambar sebelumnya?",
      },
    ],
  },
  compiler: {
    title: "Compiler yang mengerjakannya",
    summary: "Apa yang dia ubah soal memo, dan apa yang tidak bisa",
    blocks: [
      {
        title: "Rekan yang tidak pernah lupa",
        body: "React Compiler membaca component-mu saat aplikasinya di-build. Dia menulis kode di sekelilingnya yang menyimpan tiap nilai, function dan tag sampai ada yang berubah dari yang dibutuhkannya. Jadi kamu dapat yang diberikan `memo`, `useMemo` dan `useCallback`, tanpa menulisnya. Dia alat terpisah yang harus kamu nyalakan. Dia percaya pada satu hal: component-mu mengikuti aturan React.",
        code: "// Kamu menulis\nfunction Cart({ items }) {\n  const total = sum(items)\n  return <p>{total}</p>\n}\n\n// Dia membuat kira-kira ini\nfunction Cart({ items }) {\n  const $ = _c(2)\n  if ($[0] !== items) {\n    $[1] = <p>{sum(items)}</p>\n    $[0] = items\n  }\n  return $[1]\n}",
      },
      {
        title: "Siapa yang membereskannya",
        question:
          "Compiler-nya menyala. Yang mana yang sudah beres, dan yang mana masih tugasmu?",
        groups: ["Dia bereskan", "Masih kamu"],
        items: [
          {
            text: "`Table` yang lambat ikut digambar karena induknya selalu memberinya arrow function baru",
            why: "Function dan tag-nya disimpan sampai ada yang berubah dari yang mereka pakai",
          },
          {
            text: "Halamannya dibuka dengan 5.000 baris, dan itu butuh satu detik",
            why: "Pertama kali belum ada yang bisa disimpan. Semuanya memang harus dibuat",
          },
          {
            text: "Saringan untuk 3.000 baris ditulis tanpa `useMemo`, dan menunya dibuka",
            why: "Sebuah nilai bergantung pada apa ditemukan sendiri, lalu nilainya disimpan",
          },
          {
            text: "Sebuah effect memuat data yang sama dua kali",
            why: "Apa yang jalan di luar gambar, dan kapan, itu urusan kodemu",
          },
          {
            text: "Tiap huruf mengubah teks yang dipakai daftar lambat untuk menyaring",
            why: "Daftarnya memang sudah lain, jadi pekerjaannya harus dilakukan",
          },
          {
            text: "Sebuah hitungan jalan lagi padahal cuma ada satu like tambahan",
            why: "Jawabannya disimpan selama masukannya sendiri tetap sama",
          },
        ],
        hint: "Ini pekerjaan yang pernah dilakukan dengan masukan yang sama, atau pekerjaan baru?",
      },
      {
        title: "Ikuti aturannya",
        prompt:
          "Component ini mengurutkan daftar dari induknya langsung di tempat. Itu melanggar aturan bahwa sebuah gambar tidak mengubah apa pun di luar dirinya. Compiler mengandalkan aturan itu, dan belum tentu menyadarinya. Kamu bisa: `Newest` menampilkan lagu yang salah setelah diurutkan. Buat `sorted`: `songs` menurut `title`, tanpa menyentuh daftarnya sendiri. `a.title.localeCompare(b.title)` membandingkan dua judul",
        hints: [
          "sort bekerja di daftar tempat dia dipanggil, dan di sini itu milik orang lain",
          "Di Beri React yang baru, ada dua cara mengurutkan yang tidak menyentuh daftar lama",
          "Sebuah const sorted: salin songs ke daftar baru dengan tiga titik, lalu urutkan yang itu. Atau pakai toSorted",
        ],
      },
      {
        title: "Kode lama, alat baru",
        question:
          "Aplikasimu punya 60 `useMemo` dan `memo`, dan semuanya jalan. Hari ini kamu menyalakan compiler. Kamu apakan yang 60 itu?",
        options: [
          "Hapus semuanya sekaligus. Compiler sekarang mengerjakan hal yang sama",
          "Biarkan dulu, dan tulis kode baru tanpa itu",
          "Bungkus sisanya juga, supaya keduanya menyimpan hal yang sama",
        ],
        why: "Keduanya bisa bekerja bersama. Mencabut satu bisa mengubah hasil compiler untuk component itu, misalnya kalau ada effect yang bergantung pada nilainya. Dan useMemo dengan daftar yang salah membuat component itu dilewati, jadi mulailah dari peringatan linter",
      },
      {
        title: "Jadi sudah selesai",
        question:
          "Timmu menyalakan React Compiler. Rekan setimmu bilang: bagus, sekarang kita tidak perlu lagi memikirkan layar yang lambat. Mengetik di pencarian halaman pesanan masih tersendat. Jelaskan apa yang dilakukan compiler, dan kenapa halaman ini masih bisa lambat.",
        sample:
          "Compiler membereskan pekerjaan yang diulang: kalau yang dibutuhkan sebuah component tidak berubah, dia tidak digambar lagi. Tapi tiap huruf memberi daftar ini teks lain untuk menyaring, jadi tidak ada yang bisa dipakai lagi. Semua baris itu memang harus digambar ulang. Kita tetap harus menggambar lebih sedikit baris, atau mendahulukan ketikannya dan membiarkan daftarnya menyusul.",
      },
    ],
  },
  "draw-less": {
    title: "Gambar lebih sedikit",
    summary: "Tidak ada yang sanggup membaca 5.000 baris",
    blocks: [
      {
        title: "Jendela kereta",
        body: "Dari kereta kamu melihat yang ada di jendela, bukan seluruh negeri. Ponsel menampilkan kira-kira 15 baris. Kalau daftarmu punya 5.000, React membuat semuanya. Memo tidak membantu, karena pertama kali semuanya baru. Buat cuma yang ada di jendela, namanya virtualisasi, atau per halaman berisi 50. Di halaman sungguhan, pekerjaan browser-nya sendiri juga ikut berkurang.",
      },
      {
        title: "Cuma jendelanya",
        prompt:
          "Tiap `Row` butuh satu milidetik, dan ada 1.000. Buat `shown`, yaitu 20 `orders` mulai dari `from`. `slice(start, end)` mengembalikan sepotong daftar, tanpa yang di posisi `end`",
        hints: [
          "Kamu cuma butuh sepotong daftarnya, dan state-nya menyebut mulainya dari mana",
          "Berakhirnya di mana, kalau panjangnya 20?",
          "Sebuah const shown dengan orders.slice(from, from + 20)",
        ],
      },
      {
        title: "Yang dirusak jendela itu",
        question:
          "Kamu cuma menyimpan baris yang sedang terlihat di halaman, dan menggantinya selagi orang menggulir. Daftarnya sekarang ngebut. Tetap ada yang mengeluh. Siapa?",
        options: [
          "Orang yang menekan Ctrl F untuk mencari sebuah nama di halaman",
          "Orang yang menggulir dengan roda mouse",
          "Orang yang membuka halamannya untuk pertama kali",
        ],
        why: "Browser cuma menemukan yang ada di halaman. Jadi sediakan pencarian sendiri, dan beri tahu screen reader jumlah seluruhnya, dengan aria-setsize. Halaman berisi 50 juga butuh pencarian itu, tapi menggulir dan fokusnya tetap normal",
      },
      {
        title: "Yang termurah dan berhasil",
        question: "Perbaikan mana yang cocok untuk layar lambat yang mana?",
        groups: ["Pindah state", "Gambar dikit", "useMemo"],
        items: [
          {
            text: "Mengetik di kotak komentar ikut menggambar artikel panjang di atasnya",
            why: "Cuma kotaknya yang butuh teks itu, dan dia ada di sebelah artikelnya",
          },
          {
            text: "Membuka daftar 8.000 pelanggan butuh dua detik",
            why: "Ini pertama kalinya, jadi tidak ada yang lama yang bisa dipakai lagi",
          },
          {
            text: "Sebuah laporan dihitung selama 300 ms, juga kalau cuma judul yang tercetak di dalamnya yang berubah",
            why: "Jawabannya sama seperti tadi, jadi simpan jawaban itu",
          },
          {
            text: "Membuka menu kecil di pojok menggambar seluruh halaman",
            why: "Selain menunya, tidak ada yang peduli apakah dia terbuka",
          },
          {
            text: "Halaman foto membuat 2.000 foto, dan orang melihat sepuluh",
            why: "Hampir semua pekerjaannya untuk sesuatu yang tidak pernah dilihat",
          },
        ],
        hint: "Ini pekerjaan baru, pekerjaan lama yang diulang, atau pekerjaan di tempat yang salah?",
      },
    ],
  },
  "typing-first": {
    title: "Dahulukan yang mengetik",
    summary: "Daftar lambat di sebelah kolom yang cepat",
    blocks: [
      {
        title: "Lukisannya bisa menunggu",
        body: "Ada pekerjaan yang lambat dan memang harus dilakukan. Kalau begitu, sebutkan mana yang bisa menunggu. `useDeferredValue` memberimu nilainya sedikit lebih lambat: pertama React menggambar dengan yang lama, jadi hurufnya langsung tampil. Setelah itu dia mengerjakan daftarnya, component demi component, dan meninggalkannya kalau huruf berikutnya datang. Daftarnya butuh `memo`, atau gambar pertamanya ikut lambat.",
        code: "const late = useDeferredValue(text)\n\n<input value={text} … />\n<Results text={late} /> // dengan memo",
      },
      {
        title: "Hurufnya dulu",
        prompt:
          "`Results` butuh 200 milidetik dan dibungkus `memo`. Buat `late`, supaya hurufnya langsung tampil dan hasilnya menyusul",
        hints: [
          "Kolom dan daftarnya mau teks yang sama, tapi tidak di saat yang sama",
          "Dia menerima teksnya, dan mengembalikan teks yang sama sedikit lebih lambat",
          "Sebuah const late dengan useDeferredValue(text)",
        ],
      },
      {
        title: "Lebih cepat atau tidak",
        question:
          "Dengan nilai yang ditunda, halamannya terasa cepat. Berapa lama sampai daftar barunya ada?",
        options: [
          "Lebih singkat, karena React mengerjakannya di belakang layar",
          "Setengahnya, karena dua hal terjadi sekaligus",
          "Sama lama, atau sedikit lebih lama",
        ],
        why: "Thread-nya tetap satu dan pekerjaannya tetap sama. React cuma memotongnya kecil-kecil dan mendahulukan orangnya. Kalau daftarnya sendiri terlalu lambat, gambar lebih sedikit. Dan React cuma bisa berhenti di antara component: satu component yang butuh 200 ms sendirian tetap menghalangi",
      },
      {
        title: "Berubah pikiran",
        prompt:
          "Foto-fotonya butuh 300 milidetik. Yang tidak sengaja menekannya harus menunggu sebelum `Contact` bereaksi. `useTransition` memberimu apakah masih ada yang berjalan, dan sebuah function untuk memulai. Function itu menerima function, `startTransition(() => { … })`, dan yang kamu isi di dalamnya tidak mendesak. Tulis isi `open`, supaya tekanan berikutnya selalu bisa lewat",
        hints: [
          "Mengisi tab yang memulai pekerjaan lambatnya. Sebutkan bahwa itu bisa menunggu",
          "useTransition memberimu sebuah function. Function itu menerima function, dan semua yang diisi di dalamnya boleh disela",
          "Panggil startTransition dengan function yang memanggil setTab(next)",
        ],
      },
      {
        title: "Kolom gerak lambat",
        question:
          "Ada yang memasang ini di sekeliling teks kolomnya sendiri. Apa yang dirasakan orang saat mengetik cepat?",
        options: [
          "Hurufnya terlambat atau hilang",
          "Tidak ada, karena cuma satu huruf",
          "Daftarnya jadi lebih cepat",
        ],
        why: "Sekarang hurufnya sendiri yang boleh menunggu, padahal kolom yang kamu pegang dengan value harus langsung mengikuti. Isi teksnya dengan cara biasa, dan tunda yang dihasilkan darinya",
      },
    ],
  },
  suspense: {
    title: "Menunggu di tempat yang tepat",
    summary: "Satu bagian lambat yang menyembunyikan seluruh halaman",
    blocks: [
      {
        title: "Papan di satu pintu",
        body: "Kalau satu kamar sedang dibersihkan, kamu menggantung papan di pintu kamar itu, dan hotelnya tetap buka. `Suspense` itu papannya. Component di dalamnya bisa menunggu sebuah promise dengan `use`, dan sementara itu orang melihat `fallback`-nya. Jangan pernah membuat promise-nya di gambar yang menunggunya: tiap percobaan akan membuat yang baru. Buat saat ditekan, atau di luar.",
        code: "<Suspense fallback={<p>Loading</p>}>\n  <Reviews promise={reviews} />\n</Suspense>\n\nfunction Reviews({ promise }) {\n  const list = use(promise) // menunggu di sini\n  return <p>{list.length} reviews</p>\n}",
      },
      {
        title: "Ulasannya saja",
        prompt:
          "Ulasannya butuh satu detik, sedangkan harganya langsung ada. Tulis bagian ulasannya, supaya orang bisa membaca harganya selagi ulasannya bertuliskan `Loading reviews`",
        hints: [
          "Tanpa papan di mana pun, seluruh halaman menunggu bagian yang paling lambat",
          "Papannya mengelilingi yang menunggu, dan tidak yang lain. Dia juga harus tahu apa yang ditampilkan sementara itu",
          "Sebuah Suspense dengan fallback={<p>Loading reviews</p>}, dan di dalamnya Reviews dengan promise={reviews}",
        ],
      },
      {
        title: "Minta keduanya sekaligus",
        prompt:
          "Membuka satu orang butuh dua detik: pertama namanya, dan baru setelah itu ada, foto-fotonya. Tulis isi `open`. Dia langsung memanggil `loadName` dan `loadPhotos` saat ditekan, dan menaruh kedua promise itu di `person`, sebagai `name` dan `photos`",
        hints: [
          "Keduanya bisa berjalan bersamaan, asal tidak ada yang menunggu di antaranya",
          "Memanggil function-nya langsung memulainya dan memberimu promise-nya. Show yang menunggu, jadi kamu tidak butuh await",
          "setPerson dengan sebuah object: name berisi loadName(id), dan photos berisi loadPhotos(id)",
        ],
      },
      {
        title: "Halaman yang berkedip",
        question:
          "Sebuah halaman menampilkan orang nomor 3. Menekan Berikutnya memuat orang nomor 4 di dalam `Suspense` yang sama. Kamu sudah kenal keduanya: `Suspense` menampilkan fallback-nya, dan transition berarti halaman barunya boleh butuh waktu. Apa yang dilihat orang selama nomor 4 dimuat, dengan `setPerson` biasa? Dan dengan yang di dalam transition?",
        options: [
          "Loading dua-duanya, karena Suspense selalu menampilkannya",
          "Orang nomor 3 dua-duanya",
          "Loading dengan yang biasa, dan nomor 3 sampai nomor 4 siap dengan transition",
        ],
        why: "Di dalam transition, React tidak menyembunyikan yang sudah ada di halaman. (Suspense yang baru muncul tetap menampilkan fallback-nya.) Pakai nilai pertamanya untuk menunjukkan ada yang berjalan, misalnya dengan membuat halaman lamanya sedikit pucat",
      },
      {
        title: "Class terakhir yang kamu temui",
        question:
          "Ini masih satu-satunya cara menangkap error saat menggambar, dan belum ada hook-nya. Ulasannya gagal dimuat. Apa yang dilihat orang?",
        options: [
          "Halaman kosong, karena satu error menghentikan semuanya",
          "Tea, dan di bawahnya No reviews right now",
          "Tea, dan di bawahnya Loading selamanya",
        ],
        why: "Promise yang gagal di dalam use itu error saat menggambar. Dia naik sampai ada yang menangkapnya, dan cuma bagian itu yang diganti. Tanpa Catch, React mencabut seluruh halaman. Kebanyakan aplikasi memakai yang sudah jadi, seperti react-error-boundary",
      },
    ],
  },
  hydration: {
    title: "Digambar dua kali",
    summary: "Halaman yang bilang selamat pagi lalu berubah pikiran",
    blocks: [
      {
        title: "Drama yang sama, dua kali",
        body: "Banyak aplikasi menggambar halamannya dua kali. Server menggambarnya duluan dan mengirimnya sebagai HTML, jadi orang bisa langsung membaca. Lalu React menyala di browser, menggambarnya lagi dan menyambungkan function-nya ke yang sudah ada. Itu namanya hydration, dan cuma berhasil kalau keduanya mengatakan hal yang persis sama. Padahal server tidak tahu jam di tempatmu, layarmu atau yang disimpan browser-mu.",
      },
      {
        title: "Sama di dua sisi",
        question:
          "Yang mana yang mengatakan hal sama di server dan di gambar pertama di browser?",
        groups: ["Pasti sama", "Bisa beda"],
        items: [
          {
            text: "Harga yang ikut datang bersama halamannya sebagai prop",
            why: "Browser menerima angka itu persis dari server",
          },
          {
            text: "`new Date().toLocaleTimeString()`",
            why: "Saatnya lain, dan sering kali zona waktu dan bahasanya juga lain",
          },
          {
            text: '`localStorage.getItem("theme")`',
            why: "Itu ada di browser satu orang, dan server tidak pernah melihatnya",
          },
          {
            text: "Jumlah item di daftar yang datang dari props",
            why: "Itu dihitung dari data yang dipunyai keduanya",
          },
          {
            text: "`Math.random()`, untuk id sebuah kolom",
            why: "Dua kali lempar dadu, satu di tiap sisi",
          },
          {
            text: "`window.innerWidth > 800 ? <Table /> : <Cards />`",
            why: "Server tidak punya window. CSS bisa memutuskan ini sebagai gantinya",
          },
        ],
        hint: "Bisakah server yang jauh tahu ini, persis?",
      },
      {
        title: "Tema pilihan mereka",
        prompt:
          "Server tidak bisa tahu tema yang tersimpan di `localStorage`, jadi dia menggambar light. Kalau itu dibaca di `useState`, gambar pertama di browser bilang dark, dan keduanya tidak cocok. `useSyncExternalStore` dibuat untuk ini. Dia menerima tiga function: cara mendengar perubahan (di sini tidak ada yang memberi tahu, jadi `() => () => {}`), isinya di browser, dan jawaban dari server. Buat `theme` dengannya, supaya dua-duanya mulai dengan light",
        cases: ["tidak ada yang tersimpan"],
        hints: [
          "Server sama sekali tidak punya localStorage, jadi gambar pertama tidak boleh memintanya",
          "React memakai function ketiga di server dan untuk gambar pertama di browser, lalu langsung setelahnya yang kedua. Effect yang mengisi state juga bisa, dengan satu gambar tambahan",
          'useSyncExternalStore dengan () => () => {}, lalu function yang mengembalikan localStorage.getItem("theme") ?? "light", lalu satu lagi yang mengembalikan "light"',
        ],
      },
      {
        title: "Id untuk labelnya",
        prompt:
          "Labelnya butuh `id` dari kolomnya. `Math.random()` memberi angka lain di server, dan id yang tetap akan bentrok kalau kolomnya ada dua di halaman. `useId` memberi id yang sama di dua sisi dan berbeda untuk tiap component. Tulis `Field`: sebuah `label` berisi `text`, dan di sebelahnya sebuah `input`",
        hints: [
          "Kedua tag-nya butuh id yang sama, dan tiap Field butuh id yang lain",
          "Panggil useId seperti hook lain, di paling atas. Di JSX, atribut for milik label namanya htmlFor",
          "const id = useId(). Lalu sebuah label dengan htmlFor={id} dan teksnya, dan sebuah input dengan id={id}",
        ],
      },
      {
        title: "Kalau berbeda",
        question:
          "Server mengirim selamat pagi, dan gambar pertama di browser bilang selamat malam. Apa yang dilakukan React di situs yang sudah online?",
        options: [
          "Dia membiarkan selamat pagi sampai ada yang menekan sesuatu",
          "Halamannya kosong dan menampilkan error",
          "Dia membuang bagian itu dari halaman server dan menggambarnya lagi",
        ],
        why: "Sampai Suspense terdekat, semuanya dibuat ulang. Orang melihatnya melompat, dan keuntungan waktunya hilang. Kalau yang berbeda cuma atribut, seperti class, React bahkan tidak memperbaikinya. Selama kamu membangun, console menyebutkan apa yang berbeda. Di situs yang sudah online, kamu cuma tahu kalau mencatatnya, dengan onRecoverableError",
      },
    ],
  },
  "server-components": {
    title: "Server atau browser",
    summary: "Component yang tidak pernah sampai ke browser",
    blocks: [
      {
        title: "Dapur dan meja",
        body: 'Ada pekerjaan yang tetap di dapur, dan kamu cuma menerima piringnya. Di framework seperti Next.js, server component begitu. Dia cuma jalan di server, dekat dengan database, dan kodenya tetap di sana. Tapi piring tidak bisa bereaksi. Yang punya state, effect atau tombol itu client component: file-nya diawali `"use client"`, atau di-import oleh file yang begitu.',
        code: '// page.jsx: tetap di server\nexport default async function Page() {\n  const orders = await db.orders.all()\n  return orders.map((o) => <Order key={o.id} order={o} />)\n}\n\n// like-button.jsx: juga masuk ke browser\n"use client"\nexport function LikeButton() {\n  const [liked, setLiked] = useState(false)\n  …\n}',
      },
      {
        title: "Dapur atau meja",
        question: "Masing-masing ini tempatnya di mana?",
        groups: ["Tetap di server", "Ikut ke browser"],
        items: [
          {
            text: "Artikel yang dibaca dari database dan tidak pernah berubah di halaman",
            why: "Orang cuma butuh hasilnya, dan dia bisa tepat di sebelah datanya",
          },
          {
            text: "Kolom yang menampilkan sisa huruf yang boleh diketik",
            why: "Dia harus bereaksi di tiap huruf, dan itu butuh state",
          },
          {
            text: "Mengubah Markdown jadi tag, dengan library sebesar 200 KB",
            why: "Dengan begitu tidak ada yang harus mengunduh 200 KB itu",
          },
          {
            text: "Menu yang menutup saat kamu menekan Escape",
            why: "Dia mendengarkan keyboard orang yang sedang melihat",
          },
          {
            text: "Daftar harga yang butuh kunci rahasia untuk dibaca",
            why: "Yang dikirim ke orang bisa dibaca orang, jadi rahasianya tinggal di rumah",
          },
          {
            text: "Peta yang bisa digeser",
            why: "Dia bergerak di bawah jari seseorang, berkali-kali tiap detik",
          },
        ],
        hint: "Apakah dia harus bereaksi ke orang, atau hasilnya saja sudah cukup?",
      },
      {
        title: "Arti use client",
        question:
          'Sebuah file diawali `"use client"`. Di mana component-nya jalan?',
        options: [
          "Di server untuk HTML pertamanya, dan di browser",
          "Cuma di browser, tidak pernah di server",
          "Baru setelah ada yang menekan sesuatu",
        ],
        why: "Namanya mengecoh banyak orang. Artinya: mulai dari sini kodenya juga masuk ke browser. HTML pertamanya tetap digambar di server, jadi semua soal harus cocok dari pelajaran sebelumnya berlaku di sini",
      },
      {
        title: "Menyerahkan ke meja",
        question:
          "Sebuah server component memberikan ini ke client component. Apa yang salah?",
        code: '// page.jsx, di server\n<LikeButton\n  song={song}\n  onLike={() => console.log("liked")}\n/>',
        options: [
          "Tidak ada, props ya props",
          "song tidak boleh berupa object",
          "Function-nya tidak bisa dikirim lewat jaringan",
        ],
        why: 'Props-nya berjalan dari server ke browser, jadi harus berupa data: teks, angka, tanggal, array, object biasa, juga promise dan tag. Seluruh isi song ikut terkirim, jadi berikan cuma yang boleh dilihat browser. Taruh function-nya di client component. Server function, yang ditandai "use server", boleh ikut. Dia tetap di server, dan browser menerima alamat untuk memanggilnya. Siapa pun bisa memanggil alamat itu, jadi function-nya sendiri yang harus mengecek siapa yang meminta',
      },
      {
        title: "Tombolnya disembunyikan",
        question:
          "Rekan setimmu membuat ini untuk halaman admin. Katanya aman, karena cuma admin yang melihat tombol Hapus. Apa yang salah, dan apa yang harus diubah?",
        code: '"use server"\n\nexport async function deleteUser(id) {\n  await db.users.delete(id)\n}\n\n// Di halamannya\n{user.isAdmin && <DeleteButton action={deleteUser} />}',
        sample:
          '"use server" mengubah function ini jadi sebuah alamat di server kita. Siapa pun bisa mengirim request ke sana dengan id apa pun, entah dia melihat tombolnya atau tidak. Jadi pengecekannya harus ada di dalam deleteUser: cari tahu dari session siapa yang memanggil, berhenti kalau bukan admin, dan cek juga id-nya. Menyembunyikan tombolnya cuma enak untuk orang yang memang tidak bisa memakainya.',
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Dashboard yang lambat",
    summary: "Tiga keluhan dengan tiga penyebab yang berbeda",
    blocks: [
      {
        title: "Lambat, katanya",
        body: "Sebuah toko punya dashboard dengan grafik, daftar pesanan dan kolom catatan. Orang yang memakainya seharian mengirimmu tiga keluhan: kolom catatannya tersendat, menekan `Like` membuat halamannya membeku, dan mencari pesanan rasanya seperti mengetik di dalam lumpur. Kamu punya kodenya dan sebuah jam. Cari tahu harga masing-masing, dan pilih perbaikan yang mengubah paling sedikit.",
      },
      {
        title: "Apa kata jamnya",
        question:
          "Ini yang ditampilkan profiler untuk tiap keluhan. Perbaikan mana yang mengubah paling sedikit?",
        code: "Satu huruf di catatan: 151 ms\n  Dashboard   0 ms   (state baru: catatannya)\n  Chart     150 ms   (digambar, tidak ada yang berubah)\n\nSatu Like: 201 ms\n  Dashboard   0 ms   (state baru: jumlah Like)\n  Orders    200 ms   (dengan memo, dua prop-nya baru)\n\nSatu huruf di pencarian: 201 ms\n  Orders      0 ms   (state baru: pencariannya)\n  100 x Row 200 ms   (tiap baris menampilkan teks lain)",
        groups: ["Pindah state", "Prop sama", "Biar nunggu"],
        items: [
          {
            text: "Catatannya. Cuma satu kolom kecil yang memakai teks itu",
            why: "Tidak ada yang lain yang perlu tahu, jadi dia tidak harus tinggal setinggi itu",
          },
          {
            text: "Tombol `Like`. Bagian yang lambat sudah punya penjaga",
            why: "Penjaganya ada, tapi dia melihat dua orang asing tiap kali. Beri dia yang sudah dikenalnya",
          },
          {
            text: "Pencariannya. Tiap huruf memang memberi daftar yang lain",
            why: "Tidak ada yang lama yang bisa dipakai lagi. Tapi hurufnya tidak perlu antre di belakangnya",
          },
          {
            text: "Menu yang dibuka ikut menggambar peta lambat di sebelahnya. Cuma menunya yang tahu dia terbuka",
            why: "Satu component yang peduli, dan setelah ini petanya tidak lagi ada di bawahnya",
          },
          {
            text: 'Tabel besar dengan `memo` yang menerima `columns={["name", "price"]}`',
            why: "Array itu dibuat lagi di tiap gambar, walaupun isinya sama",
          },
        ],
        hint: "Pekerjaannya percuma, atau memang baru? Dan kalau percuma, sudah ada penjaganya belum?",
      },
      {
        title: "Kolom catatannya tersendat",
        prompt:
          "Tiap huruf di catatan juga menggambar grafiknya, 150 milidetik per huruf. Perbaiki dengan menulis yang belum ada di sini, dan biarkan `Chart` dan `Dashboard` seperti apa adanya",
        hints: [
          "Siapa yang harus tahu teks catatannya?",
          "State cuma menggambar component tempat dia tinggal, dan yang ada di bawahnya",
          "function Notes dengan state sendiri, dan sebuah label bernama Notes berisi input yang dipegang state itu",
        ],
      },
      {
        title: "Menekan Like membekukan halaman",
        prompt:
          "`Orders` dibungkus `memo`, tapi tiap `Like` tetap menggambarnya, 200 milidetik. Tulis kedua const-nya, `paid` dan `open`, supaya `Orders` cuma digambar kalau pesanannya berubah. `paid` berisi pesanan yang `paid`-nya true, dan `open` mencetak `open` dan id-nya dengan `console.log`",
        hints: [
          "Penjaganya membandingkan dua prop. Yang mana yang benda sama seperti di gambar sebelumnya?",
          "filter membuat daftar baru, dan arrow function itu function baru. Satu hook menyimpan jawaban, satu lagi menyimpan function",
          "paid itu useMemo dengan filter-nya, dan orders di daftarnya. open itu useCallback dengan arrow function-nya, dan daftar kosong",
        ],
      },
      {
        title: "Mengetik di dalam lumpur",
        prompt:
          "`Rows` butuh 200 milidetik dan dibungkus `memo`. Tulis sisanya: sebuah `const` untuk teks yang boleh terlambat, dan yang dikembalikan `Orders`. Isinya sebuah kolom bernama `Search`, dan `Rows`-nya. Hurufnya didahulukan",
        hints: [
          "Ada dua versi teksnya. Yang mana untuk siapa?",
          "Kolomnya tidak pernah boleh menunggu. Daftarnya boleh",
          "const late dengan useDeferredValue(text). Lalu sebuah label bernama Search berisi input dengan value={text}, dan Rows dengan text={late}",
        ],
      },
      {
        title: "Memo di mana-mana",
        question:
          "Rekan setimmu melihat tiga perbaikanmu dan bilang: kenapa ribet? Bungkus saja semua component dengan memo dan semua nilai dengan useMemo. Pakai paling sedikit dua dari tiga keluhan tadi untuk menjelaskan kenapa itu bukan jawabannya.",
        sample:
          "Orders sudah memakai memo, dan itu tidak berguna, karena tiap kali dia menerima daftar baru dan function baru. Jadi membungkus semuanya tidak cukup, kamu harus tahu kenapa props-nya berubah. Di pencarian, tiap huruf memberi daftar lain, dan memo tidak bisa menyimpan sesuatu yang baru. Di sana yang membantu cuma urutannya: huruf dulu, daftar belakangan. Untuk catatannya, memo di sekeliling grafiknya memang bisa. Tapi state-nya cuma ada di tempat yang salah, dan memindahkannya memperbaiki semua yang lambat di sebelahnya, juga yang ditambahkan orang nanti. Tiap memo berarti satu daftar yang dibandingkan di tiap gambar, dan satu prop baru sudah cukup untuk merusaknya.",
      },
    ],
  },
}
