import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./react-advanced"
import { intermediate } from "./react-intermediate"

export const react: LessonTexts["paths"]["react"] = {
  title: "Belajar React",
  summary: "Buat layar yang berubah saat orang memakainya",
  levels: {
    basic: {
      goal: "membuat aplikasi daftar kecil yang bisa ditambah, dicentang dan disaring, juga lewat keyboard",
      needs:
        "JavaScript Menengah sampai Bongkar isinya, HTML dan CSS Dasar sampai Tiap kolom punya label",
    },
    intermediate: {
      goal: "memuat data dan menyusun aplikasi yang tidak pernah menampilkan layar yang basi atau mustahil",
      needs: "React Dasar, JavaScript Menengah",
    },
    advanced: {
      goal: "mencari tahu kenapa sebuah layar lambat, dan memilih perbaikan yang paling murah",
      needs: "React Menengah",
    },
  },
  lessons: {
    components: {
      title: "Layar itu function",
      summary: "Kembalikan apa yang harus ada di halaman",
      blocks: [
        {
          title: "Tinta sama, cap sama",
          body: "Component React itu function yang mengembalikan apa yang harus ada di layar. Mirip stempel: tinta yang sama selalu memberi cap yang sama. Yang dikembalikan mirip HTML dan namanya JSX. Kurung kurawal adalah jendela ke JavaScript, untuk nama, angka atau satu hitungan utuh.",
          code: 'function Welcome() {\n  const name = "Ana"\n  return <h1>Hi, {name}</h1>\n}\n\n// Di halaman, <Welcome /> sekarang jadi heading: Hi, Ana',
        },
        {
          title: "Papan nama toko",
          prompt:
            "Semua halaman toko dimulai dengan `<Sign />`. Buat dia mengembalikan sebuah `h1` berisi `Welcome to`, lalu nama di `shop`",
          cases: ["tokonya bernama Toko Budi"],
          hints: [
            "Function-nya jalan, tapi belum mengembalikan apa-apa",
            "Welcome di langkah bacaan bentuknya sama. Kata-katanya ada di antara tag, dan namanya datang dari variabel",
            "return sebuah h1 berisi kata Welcome to, lalu shop di dalam kurung kurawal",
          ],
        },
        {
          title: "Biar dia yang menghitung",
          prompt:
            "Kembalikan sebuah paragraf, `p`, berisi `Total:` lalu harga semua tehnya. Harga dan jumlahnya bisa berubah, jadi biarkan component-nya yang menghitung",
          cases: ["ada yang beli 4 dengan harga 5"],
          hints: [
            "Di luar kurung kurawal semuanya cuma teks, hitungan juga",
            "Kurung kurawal muat satu hitungan utuh, bukan cuma satu nama",
            "return sebuah p berisi Total: lalu price dikali count di dalam kurung kurawal",
          ],
        },
        {
          title: "Dua sekaligus",
          question: "Apa yang ditaruh component ini di halaman?",
          options: [
            "Keduanya, yang satu di bawah yang lain",
            "Cuma Ready, karena dia yang terakhir",
            "Tidak ada. Kodenya bahkan tidak jalan",
          ],
          why: "return menyerahkan satu hal, dan ini dua hal yang berjejer. Taruh di dalam satu induk, atau di antara <> dan </>. Itu namanya fragment: dia menyatukan isinya dan tidak menambah apa-apa ke halaman",
        },
        {
          title: "Satukan mereka",
          prompt:
            "Kembalikan sebuah `h2` berisi `Order` dan nomornya, lalu di bawahnya sebuah `p` berisi statusnya. Jangan bungkus dengan `div`, karena halamannya tidak butuh kotak itu",
          cases: ["pesanan 12 sedang di jalan"],
          hints: [
            "Kamu butuh dua tag, sedangkan return cuma menerima satu hal",
            "Jawaban soal sebelumnya menyebut apa yang menyatukan tanpa menambah kotak",
            "return ( lalu <>, h2-nya, p-nya, </> dan )",
          ],
        },
        {
          title: "Huruf kecil",
          question:
            "Ada yang menulis `<sign />`, bukan `<Sign />`. Apa yang dia lihat?",
          options: [
            "Papan nama yang sama, karena besar kecil huruf tidak berpengaruh di tag",
            "Tidak ada. React menaruh tag kosong bernama sign di halaman",
            "Error bahwa sign belum dibuat",
          ],
          why: "Huruf pertamanya memberi tahu React itu apa. Huruf kecil berarti tag untuk browser, seperti p. Huruf besar berarti component buatanmu. Browser tidak kenal tag sign, jadi yang tampil kosong",
        },
      ],
    },
    props: {
      title: "Titip ke bawah",
      summary: "Satu component untuk sepuluh orang",
      blocks: [
        {
          title: "Formulir dengan titik-titik",
          body: "Salin satu kartu sepuluh kali, dan satu perubahan jadi sepuluh kali kerja. Buat satu component saja, seperti formulir dengan titik-titik, lalu isi yang berbeda. Isian itu namanya props. Cara menulisnya seperti atribut, dan semuanya datang sebagai satu object yang bisa langsung kamu bongkar. Teks pakai kutip, sisanya pakai kurung kurawal.",
        },
        {
          title: "Satu kartu untuk semua",
          prompt:
            "`Team` memakai component bernama `Person`, tapi belum ada yang membuatnya. Dia menerima `name` dan `job`, lalu mengembalikan sebuah `article` dengan nama di `h2` dan pekerjaan di `p`",
          cases: ["cuma ada Citra si pilot"],
          hints: [
            "Ini function biasa. Apa yang masuk, dan apa yang keluar?",
            "Seat di langkah bacaan membongkar props-nya di antara tanda kurung. Punyamu mengembalikan satu article dengan dua tag di dalamnya",
            "function Person dengan { name, job } di antara tanda kurung. Dia me-return sebuah article, dengan name di h2 dan job di p",
          ],
        },
        {
          title: "Kutip atau kurawal",
          question: "Apa yang tampil?",
          options: ["25", "205", "Error, karena price harus berupa angka"],
          why: 'Di antara kutip isinya selalu teks, dan "20" + 5 menempelkan keduanya. Angka ditulis di kurung kurawal: price={20}',
        },
        {
          title: "Serahkan",
          prompt:
            "`Shelf` tahu semua soal `tea`. Kembalikan sebuah `Price` untuknya, supaya harganya benar dan ada tulisannya saat sedang diskon. Di `Price`, bagian dengan `?` dan `:` itu if pendek: teks pertama kalau `sale` itu true, kalau tidak yang kedua",
          cases: ["tehnya seharga 20 dan tidak diskon"],
          hints: [
            "Price cuma tahu apa yang kamu serahkan, dan dia punya nama sendiri untuk dua hal itu",
            "Lihat di antara tanda kurung Price untuk namanya, dan di tea untuk nilainya. Nilai dari variabel butuh kurung kurawal",
            "return sebuah Price dengan amount berisi tea.cost dan sale berisi tea.onSale, dua-duanya di kurung kurawal",
          ],
        },
        {
          title: "Apa pun isinya",
          prompt:
            "Yang kamu taruh di antara tag component buatanmu datang sebagai prop bernama `children`. Tulis `Box`: sebuah `section` dengan `title` di `h2`, dan di bawahnya apa pun yang ditaruh orang di dalam",
          cases: ["kotaknya berisi tombol"],
          hints: [
            "Box tidak tahu apa yang akan ada di dalamnya, dan memang tidak perlu tahu",
            "children itu prop seperti title. Ambil di tempat yang sama, lalu taruh di tempat isinya",
            "function Box dengan { title, children }. Dia me-return sebuah section berisi h2, lalu children di dalam kurung kurawal",
          ],
        },
        {
          title: "Nama jadi huruf besar",
          question:
            "Dua component di halaman menerima `user` yang sama. Salah satunya melakukan ini sebelum menggambar. Apa masalahnya?",
          options: [
            "Yang satunya bisa ikut tampil huruf besar, tergantung siapa yang digambar duluan",
            "Tidak ada, karena tiap component dapat salinan sendiri",
            "React berhenti dengan error",
          ],
          why: "Props menyerahkan object yang sama, bukan salinannya. Jadi jangan pernah mengubahnya. Hitung nilai baru: const loud = user.name.toUpperCase()",
        },
      ],
    },
    "show-or-not": {
      title: "Tampilkan atau tidak",
      summary: "Tag yang cuma kadang-kadang tampil",
      blocks: [
        {
          title: "Naik panggung atau tidak",
          body: "Bayangkan pengatur panggung dengan daftar aturan. `sick && <p>…</p>` menyuruh tag itu naik panggung saat `sick` benar, dan membiarkan panggungnya kosong saat salah. `sick ? a : b` selalu mengirim salah satu. Dan `if` dengan `return` sendiri mengakhiri pertunjukan lebih awal. `false`, `null` dan `undefined` tidak menampilkan apa pun.",
        },
        {
          title: "Habis",
          prompt:
            "Di bawah nama produknya, tampilkan sebuah `p` berisi `Sold out`, tapi cuma kalau `stock` 0",
          cases: ["tehnya tinggal satu cangkir"],
          hints: [
            "Di satu keadaan dia ada, di keadaan lain sama sekali tidak ada",
            "Di langkah bacaan, baris soal surat yang belum dibaca melakukan ini. Apa yang harus benar di sini?",
            "Di dalam kurung kurawal: stock === 0, lalu &&, lalu p-nya",
          ],
        },
        {
          title: "Angka 0 yang nyasar",
          question:
            "Belum ada yang mengirimi kamu pesan, jadi `messages` berupa daftar kosong. Apa yang tampil?",
          options: ["Tidak ada apa-apa", "You have mail", "0"],
          why: "&& mengembalikan sisi kirinya kalau sisi itu dianggap salah. Di sini itu angka 0, dan React menampilkan angka. Ajukan pertanyaan ya atau tidak yang sebenarnya: messages.length > 0",
        },
        {
          title: "Jadilah yang pertama",
          prompt:
            "Kembalikan sebuah `p` yang menyebut jumlah ulasannya, seperti `12 reviews`. Kalau belum ada, tulisannya `Be the first to write one`",
          cases: ["ada 3 ulasan"],
          hints: [
            "Selalu ada satu kalimat, dan yang mana tergantung count",
            "Memilih satu dari dua itu tugas tanda tanya dan titik dua. if dengan dua return juga bisa",
            "return sebuah p. Di dalam kurung kurawalnya: apakah count lebih dari 0? Kalau ya, angkanya dan kata reviews, dan setelah titik dua kalimat satunya",
          ],
        },
        {
          title: "Belum datang",
          prompt:
            "Saat halaman ini dibuka, `order` masih `undefined`, dan itu merusak semuanya. Selama belum ada, tampilkan sebuah `p` berisi `Loading`",
          hints: [
            "Baris-baris terakhir meminta order.name. Baris itu tidak boleh jalan tanpa order",
            "Function berhenti di return pertamanya. Jadi apa yang harus terjadi di atas return yang sudah ada?",
            "Kalau order tidak ada, return p yang berisi Loading",
          ],
        },
      ],
    },
    press: {
      title: "Lakukan sesuatu saat ditekan",
      summary: "Serahkan function-nya, jangan dipanggil",
      blocks: [
        {
          title: "Titip nomor telepon",
          body: "Di loket yang ramai kamu meninggalkan nomor telepon, lalu mereka menelepon saat pesananmu siap. Tombol juga begitu. Kamu memberinya sebuah function, dan React memanggilnya saat ada yang menekan. `onClick={save}` meninggalkan nomornya. `onClick={save()}` malah menelepon sendiri, saat halamannya masih digambar.",
        },
        {
          title: "Bunyikan belnya",
          prompt:
            "Kembalikan sebuah tombol bertulisan `Ring`, yang memanggil `ring` tiap kali ditekan",
          hints: [
            "Belnya harus diam sampai ditekan pertama kali",
            "Serahkan ring itu sendiri. Apa yang dilakukan tanda kurung di belakangnya?",
            "return sebuah button dengan onClick berisi ring di dalam kurung kurawal, dan Ring di antara tag-nya",
          ],
        },
        {
          title: "Keburu dipanggil",
          question: "Apa yang terjadi dengan tombol ini?",
          options: [
            "Dia mencetak Bought tiap ditekan",
            "Dia mencetak Bought saat halaman digambar, dan ditekan pun tidak terjadi apa-apa",
            "Dia mencetak Bought cuma di tekanan pertama",
          ],
          why: 'Kurung kurawal menjalankan isinya saat menggambar. console.log mengembalikan undefined, dan itu yang diterima tombolnya. Bungkus dalam function: () => console.log("Bought")',
        },
        {
          title: "Mirip tombol",
          question:
            "Rekan setim membuat ini dan memberinya tampilan tombol. Diklik jalan. Siapa yang tidak bisa membayar?",
          options: [
            "Orang yang memakai keyboard atau screen reader",
            "Orang yang memakai ponsel",
            "Tidak ada. Klik ya klik",
          ],
          why: "Tab melewati div, Enter tidak berefek, dan screen reader membacanya sebagai teks biasa. Button asli melakukan semua itu sendiri, dan tampilannya tetap bisa kamu atur",
        },
        {
          title: "Yang mana",
          prompt:
            "Tiap baris menerima `onRemove` yang sama, dan dia minta `id` dari baris yang harus hilang. Tulis tombolnya. Tulisannya `Remove` lalu namanya, supaya screen reader bisa membedakan tiap baris",
          hints: [
            "Tombolnya butuh function yang menunggu ditekan, baru kemudian memanggil onRemove",
            "Kamu tidak bisa langsung menulis onRemove(id), karena itu sudah memanggil. Apa yang bisa membungkusnya?",
            "onClick menerima arrow function tanpa masukan, dan function itu memanggil onRemove dengan id",
          ],
        },
      ],
    },
    state: {
      title: "Yang diingat React",
      summary: "Angka yang tidak pernah bergerak",
      blocks: [
        {
          title: "Buku catatan tiap component",
          body: "Tiap kali React menggambar ulang layar (di dokumentasinya: render), dia memanggil function-mu lagi, dan variabel di dalamnya mulai dari awal. Untuk mengingat sesuatu, component butuh state: satu halaman di buku catatan yang disimpan React. `useState(0)` memberimu yang tertulis di sana sekarang, dan sebuah function untuk menulis yang baru. Menulis berarti meminta gambar baru, dan gambar itu membaca halaman barunya.",
        },
        {
          title: "Angka yang tidak bergerak",
          question:
            "Kamu menekan tombol ini lima kali, dan tulisannya tetap 0. Kenapa?",
          options: [
            "Tidak ada yang memberi tahu React untuk menggambar lagi",
            "count harus dibuat dengan const",
            "Tombol tidak bisa mengubah variabel di luar function-nya sendiri",
          ],
          why: "Tekanannya memang mengubah count, dan isinya sekarang 5. Tidak ada yang melihatnya, karena layarnya masih gambar pertama. Dan gambar baru pun mulai lagi dari let count = 0",
        },
        {
          title: "Hitung yang suka",
          prompt:
            "Tombolnya memakai `likes` dan `setLikes`, tapi keduanya belum ada. Buat keduanya, mulai dari 0",
          hints: [
            "Component-nya harus mengingat ini di antara dua gambar",
            "useState mengembalikan daftar berisi dua hal. Langkah bacaan membongkarnya dalam satu baris",
            "const, lalu [likes, setLikes], dan di sisi satunya useState berisi 0",
          ],
        },
        {
          title: "Tampilkan jawabannya",
          prompt:
            "Tulis tombol untuk pertanyaan ini. Tulisannya `Show answer`, lalu `Hide answer` kalau jawabannya sudah tampil. Tiap ditekan, dia berganti dari yang satu ke yang lain",
          hints: [
            "open sudah menentukan jawabannya tampil atau tidak. Tombolnya harus mengubah open, dan membacanya juga",
            "Nilai barunya selalu yang satunya. Dan tulisannya satu dari dua, seperti di Tampilkan atau tidak",
            "onClick menerima function yang memanggil setOpen dengan !open. Di antara tag-nya, open memilih satu dari dua teks",
          ],
        },
        {
          title: "Dua di satu halaman",
          question:
            "Halamannya punya dua Photo dari soal tadi: `<Photo />` dan `<Photo />`. Kamu menekan yang pertama tiga kali. Apa tulisan di yang kedua?",
          options: [
            "Like (3), karena component-nya sama",
            "Like (0), karena masing-masing punya buku catatan sendiri",
            "Like (1), karena dia digambar sekali lagi",
          ],
          why: "State milik satu tempat di halaman, bukan milik function-nya. Dua component yang sama tidak pernah saling tahu. Karena itu juga useState selalu ditaruh di paling atas component, tidak pernah di dalam if atau di bawah return: React menemukan tiap halaman dari urutannya",
        },
        {
          title: "Paling banyak empat",
          prompt:
            "Tulis tombol di bawah angkanya. Tulisannya `Add` dan dia menambah satu kursi, tapi tidak bisa ditekan lagi kalau sudah ada 4. Tombol dengan `disabled={true}` tidak bisa ditekan",
          hints: [
            "Ada dua hal: apa yang terjadi saat ditekan, dan kapan tombolnya mati",
            "disabled menerima ya atau tidak, jadi isinya bisa pertanyaan soal seats. Dia tidak butuh state sendiri",
            "Sebuah button dengan disabled berisi seats >= 4, dan onClick yang memanggil setSeats dengan seats + 1",
          ],
        },
      ],
    },
    snapshot: {
      title: "State itu potret",
      summary: "Hitungan yang selalu telat satu",
      blocks: [
        {
          title: "Potret satu saat",
          body: "Tiap gambar itu potret dari satu saat. Function yang dibuat di gambar itu cuma tahu angka di gambarnya sendiri, walaupun dia baru jalan jauh setelahnya. `setCount` tidak mengubah gambarnya, dia meminta gambar baru. Kalau angka berikutnya bergantung pada yang terakhir, beri `setCount` sebuah function. React memanggilnya dengan angka yang paling baru. Isinya cuma hitungan, tidak ada yang lain.",
          code: "// Di gambar ini, count itu 0\nsetCount(count + 1) // minta 1\nsetCount(count + 1) // minta 1 lagi\n\nsetCount((c) => c + 1) // berapa pun sekarang, ditambah 1",
        },
        {
          title: "Tepat setelahnya",
          question: "`count` itu 0, lalu ada yang menekan. Apa yang tercetak?",
          options: ["1", "undefined, karena React masih sibuk", "0"],
          why: "Di gambar ini count itu const, jadi tidak bisa berubah. setCount cuma meminta gambar berikutnya, dan di sana isinya 1",
        },
        {
          title: "Tiga sekaligus",
          prompt:
            "`Add 1` sudah benar, tapi `Add 3` juga cuma menambah 1. Tulis isi `addOne`, supaya hasilnya benar berapa kali pun dia dipanggil",
          hints: [
            "Ketiga panggilan itu terjadi di gambar yang sama, jadi count di ketiganya angka yang sama",
            "Baris terakhir di langkah bacaan sama sekali tidak memakai count. Siapa yang memberinya angka?",
            "Panggil setCount dengan function kecil: dia menerima angka terbaru dan mengembalikan satu lebih banyak",
          ],
        },
        {
          title: "Tiga detik kemudian",
          question:
            "Kamu menulis ke Ana, menekan Send, dan sebelum tiga detik berlalu kamu pindah ke Budi. Apa yang tercetak?",
          options: ["Sent to Budi", "Sent to Ana", "Dua-duanya, satu per satu"],
          why: "send dibuat di gambar yang to-nya Ana, dan dia memegang itu terus. Di sini untung begitu: pesannya sampai ke orang yang memang kamu tuju",
        },
        {
          title: "Telat satu",
          prompt:
            "Tiap ditekan, hitungannya bertambah satu dan `save` dipanggil dengan angka barunya. Versi lamanya selalu menyimpan kurang satu. Tulis isi `add`",
          hints: [
            "Setelah setCount, count masih angka yang lama",
            "Kamu tahu angka barunya lebih dulu daripada React. Di mana kamu bisa menyimpannya sebentar?",
            "Simpan count + 1 di sebuah const, lalu beri const yang sama itu ke setCount dan ke save",
          ],
        },
      ],
    },
    "new-not-changed": {
      title: "Beri React yang baru",
      summary: "Daftar yang berubah tapi tidak kelihatan",
      blocks: [
        {
          title: "Amplop yang sama",
          body: "Beri React sebuah amplop, dan dia cuma mengecek satu hal: ini amplop yang sama dengan yang tadi? Kalau ya, berarti tidak ada apa-apa, dan amplopnya tidak dibuka. Menyelipkan sesuatu ke amplop lama tidak dihitung. Jadi jangan pernah mengubah daftar atau object di state. Buat yang baru dengan perubahannya di dalam, seperti yang kamu pelajari dengan tiga titik.",
          code: 'items.push("Tea")\nsetItems(items) // daftar yang sama, jadi tidak digambar lagi\n\nsetItems([...items, "Tea"]) // daftar baru',
        },
        {
          title: "Satu tamu lagi",
          prompt:
            "Tulis isi `add`. Dia menaruh `name` di akhir daftar, dan halamannya langsung menampilkannya",
          hints: [
            "push mengubah daftar lamanya, dan React tidak akan melihat daftar itu lagi",
            "Mulai daftar baru berisi semua yang ada di daftar lama. Apa yang ada di belakangnya?",
            "Panggil setGuests dengan kurung siku: pertama ...guests, lalu name",
          ],
        },
        {
          title: "A sampai Z",
          question:
            "`sort` mengurutkan sebuah daftar. Tombol ini harusnya melakukan itu dengan nama-nama. Di layar tidak terjadi apa-apa. Kenapa?",
          options: [
            "sort butuh function yang membandingkan dua nama",
            "setNames harus dipanggil sebelum sort",
            "sort mengubah names itu sendiri dan mengembalikan daftar yang sama",
          ],
          why: "Variabel baru belum tentu daftar baru. sort dan reverse bekerja di daftar yang kamu punya. toSorted memberimu yang baru, begitu juga [...names].sort()",
        },
        {
          title: "Kota baru",
          prompt:
            "Ana pindah rumah. Tulis isi `move`, supaya halamannya menampilkan `city` yang baru dan isi `profile` yang lain tidak berubah",
          hints: [
            "setProfile mengganti semuanya. Yang tidak kamu tulis akan hilang",
            "Pertama semua yang sudah ada di profile, lalu yang berbeda. Kalau namanya sama, yang terakhir menang",
            "Panggil setProfile dengan object baru: ...profile dulu, lalu city",
          ],
        },
        {
          title: "Keluar dari daftar",
          prompt:
            "Tulis isi `remove`. Barang dengan `id` ini hilang, dan yang lain tetap ada",
          hints: [
            "Kamu butuh daftar baru berisi semuanya kecuali satu",
            "filter menyimpan yang kamu jawab ya. Yang mana yang mau kamu simpan?",
            "Panggil setItems dengan items.filter, dan simpan tiap item yang id-nya bukan id ini",
          ],
        },
        {
          title: "Centang, lalu batalkan",
          prompt:
            "Tulis sisa `toggle`. Dia membalik `done` untuk barang dengan `id` ini. `Undo` mengembalikan daftar lama, jadi daftar lama itu harus tetap seperti semula",
          hints: [
            "Satu item berubah dan yang lain tetap, jadi hasilnya daftar yang sama panjang",
            "map bisa mengembalikan item yang sama, atau yang baru dengan done yang dibalik. Kalau kamu menulis item.done = …, daftar lamanya ikut berubah",
            "Di dalam map: kalau item.id sama dengan id ini, kembalikan { ...item, done: !item.done }, kalau tidak kembalikan item. Beri hasilnya ke setItems",
          ],
        },
      ],
    },
    fields: {
      title: "Siapa yang memegang teksnya",
      summary: "Kolom yang menolak diketik",
      blocks: [
        {
          title: "Harus minta izin dulu",
          body: "Kolom isian biasa memegang teksnya sendiri. Beri dia `value`, dan sekarang state-mu yang memegangnya, seperti satpam di pintu. Tiap huruf harus minta izin: `onChange` menerima teks barunya di `e.target.value`, dan hurufnya baru masuk kalau kamu menaruhnya di state. Jadi kodemu selalu tahu apa yang diketik.",
        },
        {
          title: "Kartu nama",
          prompt:
            "Tulis sebuah kolom isian dengan label `Name` yang selalu menampilkan isi `name`. Yang diketik orang masuk ke `name`, supaya kartu di bawahnya ikut berubah",
          cases: ["namanya dari awal sudah Ana"],
          hints: [
            "Kolomnya menampilkan isi name, dan memberi tahu kamu saat ada yang mengetik",
            "Dua prop di input-nya, seperti di langkah bacaan. Dan kata Name ada di sebuah label, dengan input di dalamnya",
            "Sebuah label berisi Name dan sebuah input. Input-nya punya value={name}, dan onChange yang memanggil setName dengan e.target.value",
          ],
        },
        {
          title: "Tidak mau diketik",
          question:
            "Orang mengetik namanya di sini, dan tidak ada yang muncul. Apa yang salah?",
          options: [
            'Input-nya butuh type="text"',
            "name tidak pernah berubah, dan kolomnya menampilkan name",
            "useState tidak bisa menyimpan teks",
          ],
          why: "Kamu yang memegang teksnya, dan tidak ada yang mempersilakan hurufnya masuk. React bahkan memperingatkannya: value butuh onChange. Cuma mau teks awal yang boleh diubah orang? Pakai defaultValue",
        },
        {
          title: "Berapa lagi",
          prompt:
            'Password butuh 8 karakter. Selama belum cukup, sebutkan kurangnya berapa, seperti `5 to go`. Taruh di sebuah `p` dengan `role="status"`. Screen reader membacakan yang berubah di dalamnya, tapi cuma kalau `p` itu sudah ada di halaman sebelumnya. Jadi dia selalu ada, dan isinya kosong kalau tidak ada yang kurang',
          hints: [
            "Kamu sudah punya teksnya, jadi ini bisa dihitung. Tidak perlu state tambahan",
            "p-nya selalu ada. Isinya tergantung text.length, dan kurangnya berapa itu hitungan kecil",
            'Sebuah p dengan role="status". Di dalamnya, di kurung kurawal: text.length < 8, lalu &&, lalu teks berisi 8 - text.length dan kata to go',
          ],
        },
        {
          title: "Kirim",
          prompt:
            "Browser yang mengirim form akan memuat halaman baru, dan semua state hilang. `e.preventDefault()` mencegahnya. Tulis isi `send`: tetap di halaman ini, beri teksnya ke `onAdd`, lalu kosongkan kolomnya untuk yang berikutnya",
          hints: [
            "Ada tiga hal yang terjadi berurutan, dan salah satunya soal browser",
            "Siapa yang memegang teks kolomnya? Untuk mengosongkan kolomnya, ubah itu",
            "Panggil e.preventDefault(), lalu onAdd dengan teksnya, lalu setText dengan teks kosong",
          ],
        },
      ],
    },
    keys: {
      title: "Yang mana yang mana",
      summary: "Daftar yang menukar catatannya",
      blocks: [
        {
          title: "Tanda pengenal, bukan urutan",
          body: "Daftar di halaman dibuat dengan `map`. Untuk gambar berikutnya, React harus tahu baris lama yang mana jadi baris baru yang mana. Tanpa tanda pengenal dia memakai urutan: pertama ya pertama, kedua ya kedua. Lalu ada orang baru masuk di paling atas, dan dia kebagian jaket orang yang tadinya pertama. `key` itu tanda pengenalnya. Ambil dari datamu, misalnya `id`.",
        },
        {
          title: "Daftar tamu",
          prompt:
            "Isi daftarnya dengan satu `li` untuk tiap tamu, berisi namanya. React harus bisa membedakan mereka",
          cases: ["ada dua tamu bernama Dewi"],
          hints: [
            "Masuk satu tamu, keluar satu li. Kamu kenal method untuk itu",
            "Ini JavaScript di dalam JSX, jadi butuh kurung kurawal. Dan tiap li butuh sesuatu yang tidak dimiliki tamu lain",
            "Di dalam kurung kurawal: guests.map dengan function yang mengembalikan sebuah li, dengan key berisi guest.id dan namanya di dalam",
          ],
        },
        {
          title: "Catatan yang pindah",
          question:
            "Tiap baris punya kolom sendiri. Kamu mengetik `kacang` di sebelah Ana, yang ada di baris pertama. Lalu Zul ditambahkan di paling atas. Di mana catatanmu sekarang?",
          options: [
            "Di sebelah Zul",
            "Tetap di sebelah Ana",
            "Hilang, karena daftarnya baru",
          ],
          why: "Index menyebut tempat, bukan orang. Baris 0 tadinya Ana dan sekarang Zul, jadi React mempertahankan kolom baris 0 dan cuma mengganti nama di sebelahnya",
        },
        {
          title: "Jaga catatannya",
          prompt:
            "Tulis barisnya: nama tamunya dan sebuah `NoteField` untuk tamu itu, di dalam `li`. Catatan harus tetap bersama tamunya walaupun ada yang ditambahkan di atas",
          hints: [
            "Catatannya itu state di dalam NoteField. React yang menentukan NoteField mana milik siapa",
            "key ditaruh di tag terluar yang kamu kembalikan di dalam map. Apa yang dimiliki tiap tamu dan tidak pernah berubah?",
            "Sebuah li dengan key={guest.id}. Di dalamnya guest.name di kurung kurawal, dan sebuah NoteField dengan name={guest.name}",
          ],
        },
        {
          title: "Tanda pengenal yang bagus",
          question:
            "Key mana yang menjaga state tiap baris di baris yang benar?",
          groups: ["Tetap benar", "Tertukar"],
          items: [
            {
              text: "Id yang diberikan database ke tiap pesanan",
              why: "Dia milik satu pesanan dan tidak berubah, di mana pun pesanan itu berada",
            },
            {
              text: "Index, di daftar yang urutannya bisa digeser orang",
              why: "Setelah digeser, nomor yang sama jadi milik baris lain",
            },
            {
              text: "`Math.random()`, supaya tidak ada dua baris yang sama",
              why: "Tiap gambar membuat angka baru, jadi tiap baris terlihat seperti orang asing dan mulai dari awal",
            },
            {
              text: "Nomor induk yang diberikan sekolah ke tiap murid, selama dia di sana",
              why: "Tidak ada orang lain yang punya, dan dia tidak pernah diganti",
            },
            {
              text: "Index, di daftar nama hari yang tidak pernah berubah",
              why: "Senin selalu baris 0. Tempat baru jadi masalah kalau ada baris yang datang, pergi atau pindah",
            },
            {
              text: "Nama depan, di sekolah dengan 400 murid",
              why: "Dua murid bisa bernama sama, dan mereka jadi berbagi satu tanda",
            },
          ],
          hint: "Tambahkan baris di atas atau ubah urutannya. Apakah tiap baris masih punya tanda yang sama, dan cuma baris itu?",
        },
        {
          title: "Mulai dari kosong",
          prompt:
            "Kamu mengetik pesan untuk Ana, pindah ke Budi, dan pesan untuk Ana masih ada di kotaknya. React melihat sebuah `MessageBox` di tempat yang sama, jadi state-nya dipertahankan. `key` juga berguna di luar daftar: dengan key lain, bagi React itu kotak lain, dan kotak itu mulai dari kosong. Tulis `MessageBox` untuk `person` ini",
          hints: [
            "Kamu mau React melihat kotak lain, bukan kotak yang sama dengan nama lain",
            "Kapan dia harus jadi kotak lain, dan kapan tetap kotak yang sama? key-nya harus berubah tepat di saat itu",
            "Sebuah MessageBox dengan name={person.name}, dan key yang berbeda untuk tiap orang",
          ],
        },
      ],
    },
    "lift-it-up": {
      title: "Naikkan ke atas",
      summary: "Dua bagian halaman yang tidak sepakat",
      blocks: [
        {
          title: "Dua jam dinding tidak pernah sama",
          body: "Pasang dua jam dinding di rumah, dan suatu hari keduanya berbeda. State di dua component juga begitu. Kalau keduanya butuh, simpan sekali saja, di induk terdekat yang sama-sama mereka punya. Nilainya turun sebagai prop. Perubahannya naik: si anak memanggil function yang diberikan induknya.",
        },
        {
          title: "Cari dan daftar",
          prompt:
            "`Search` dan `Results` sudah jadi, tapi mereka tidak saling tahu. Taruh keduanya di halaman, Search di atas, supaya hasilnya mengikuti yang diketik",
          hints: [
            "Induknya sudah memegang teksnya. Dua-duanya butuh sesuatu dari sana",
            "Baca baris pertama kedua component itu: prop apa yang mereka minta? Salah satunya juga harus memberi tahu saat teksnya berubah",
            "Search menerima value={text} dan onChange={setText}. Results menerima text={text}",
          ],
        },
        {
          title: "Salinan dari prop",
          question:
            "Halamannya pertama menampilkan `<Price amount={10} />`. Lalu induknya mengubahnya jadi `amount={20}`. Apa tulisannya?",
          options: ["20", "10", "10 dulu, lalu 20 satu gambar kemudian"],
          why: "useState cuma membaca masukannya di gambar pertama. Setelah itu dia jadi jam dinding kedua. Pakai prop-nya langsung: <p>{amount}</p>",
        },
        {
          title: "Kabari induknya",
          prompt:
            'Tulis `Toggle`. Dia menerima `label`, apakah dia `on`, dan `onChange`. Dia mengembalikan checkbox dengan label itu: sebuah `input` dengan `type="checkbox"`, yang menampilkan `checked` seperti kolom teks menampilkan `value`. Dia tidak menyimpan apa-apa sendiri: saat ditekan, dia memanggil `onChange` dengan nilai barunya, `true` atau `false`',
          hints: [
            "Nilainya datang dari atas dan perubahannya naik lagi, jadi tidak ada useState di Toggle",
            "Checkbox memakai checked, bukan value. Event-nya membawa keadaan baru di e.target.checked, atau kamu bisa menghitungnya dari on",
            'Sebuah label berisi input: type="checkbox", checked={on}, dan onChange yang memanggil onChange dari props dengan !on. Lalu teks labelnya',
          ],
        },
        {
          title: "Tinggalnya di mana",
          question: "Di mana kamu menyimpan masing-masing ini?",
          groups: ["State sendiri", "Di induknya"],
          items: [
            {
              text: "Apakah satu menu ini terbuka. Tidak ada bagian lain di halaman yang melihatnya",
              why: "Cuma satu component yang membacanya, jadi yang lain tidak perlu tahu",
            },
            {
              text: "Warna yang dipilih, dipakai oleh foto, harga dan tombolnya",
              why: "Tiga component membutuhkannya, dan ketiganya harus sepakat",
            },
            {
              text: "Pertanyaan mana dari lima yang terbuka. Membuka satu menutup yang lain",
              why: "Tiap pertanyaan harus tahu soal empat yang lain",
            },
            {
              text: "Teks di kotak komentar. Daftarnya baru diberi tahu setelah Send",
              why: "Sampai dikirim, cuma kotak itu yang butuh teksnya",
            },
            {
              text: "Jumlah barang di keranjang, tampil di atas dan di sebelah tiap produk",
              why: "Dia tampil di dua tempat yang harus menyebut angka yang sama",
            },
          ],
          hint: "Siapa yang harus membacanya? Hitung mereka",
        },
        {
          title: "Tiga atau dua",
          question:
            "Halaman berisi foto menulis 3 dipilih di atas dan 2 dipilih di bawah. Baris atas dan baris bawah masing-masing menyimpan hitungan sendiri, dan tiap foto cuma memberi tahu salah satunya. Jelaskan ke rekan setimmu apa yang salah, dan di mana pilihannya harus disimpan.",
          sample:
            "Kedua baris itu menyimpan angkanya sendiri-sendiri, dan foto cuma memberi tahu salah satunya, jadi cepat atau lambat isinya berbeda. Simpan foto yang dipilih sekali saja, di component yang memuat foto-foto dan kedua baris itu. Barisnya menerima angkanya sebagai prop, dan tiap foto menerima function untuk dipanggil saat ditekan. Dengan begitu cuma ada satu sumber, dan keduanya tidak bisa berbeda.",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Daftar bawaan",
      summary: "Tambah, centang dan sembunyikan yang sudah masuk tas",
      blocks: [
        {
          title: "Rina berangkat besok",
          body: "Rina terbang ke Lombok besok pagi, dan selalu ada yang ketinggalan. Dia mau daftar di ponselnya: tambah barang, centang kalau sudah masuk tas, dan sembunyikan yang sudah beres. Dia mengetuk dengan satu jempol, dan adiknya memakai daftar yang sama dengan screen reader. Buat untuk mereka berdua, sepotong demi sepotong.",
        },
        {
          title: "Satu barang",
          prompt:
            "Tulis `Thing`. Dia menerima `thing` dan `onToggle`, dan mengembalikan sebuah `li` berisi checkbox yang namanya nama barang itu, dan tercentang kalau `packed`. Dia tidak menyimpan apa-apa sendiri. Saat ditekan, dia memanggil `onToggle` dengan `id` barangnya",
          cases: ["barang dan centangnya berbeda"],
          hints: [
            "Ada dua prop yang masuk: barangnya dan apa yang harus dipanggil. Daftar di atasnya yang memegang state",
            "Checkbox dapat namanya dari label yang membungkusnya. Dan onToggle butuh id, jadi harus ada yang menunggu ditekan",
            "function Thing dengan { thing, onToggle }. Sebuah li berisi label, di dalamnya input dengan type, checked dan onChange, lalu namanya",
          ],
        },
        {
          title: "Tambah barang",
          prompt:
            "Tulis isi `add`. Halamannya tidak dimuat ulang, kolom kosong tidak menambah apa-apa, dan setelah menambah, kolomnya kosong untuk barang berikutnya",
          hints: [
            "Empat hal kecil, dan untuk salah satunya urutan itu penting",
            "Browser juga mau pergi dari halaman saat kolomnya kosong. Jadi apa yang harus duluan?",
            "e.preventDefault(), lalu return kalau name kosong, lalu onAdd dengan name, lalu kosongkan name",
          ],
        },
        {
          title: "Masuk tas",
          prompt:
            "Daftarnya tinggal di `Packing`. Tulis `add` dan `toggle`. `add` menerima sebuah nama dan menaruh barang baru di akhir, dengan `newId()` sebagai `id` dan belum masuk tas. `toggle` menerima `id` dan membalik `packed` untuk barang itu saja",
          cases: ["sebelumnya ada barang yang sudah dihapus dari daftar"],
          hints: [
            "Dua function, dan dua-duanya memberi setThings daftar baru. Yang satu lebih panjang, yang satu sama panjang",
            "Tiga titik untuk yang menambah, map untuk yang mengubah. Jangan menulis ke barang yang sudah ada di daftar",
            "add: setThings dengan [...things, sebuah object baru]. toggle: setThings dengan things.map, dan barang dengan id ini jadi { ...t, packed: !t.packed }",
          ],
        },
        {
          title: "Sembunyikan yang beres",
          prompt:
            "Tulis yang dikembalikan `Bag`: sebuah `ul` dengan sebuah `Thing` untuk tiap barang yang harus tampil. Kalau `hide` bernilai `true`, barang yang sudah masuk tas tidak ada di sana. Dan kalau tidak ada yang bisa ditampilkan, daftarnya berisi satu `li` bertulisan `Nothing to show`",
          cases: ["belum ada apa-apa di daftarnya"],
          hints: [
            "Tentukan dulu barang mana yang tampil, dan simpan di sebuah const. Lalu ubah barang-barang itu jadi tag",
            "Barang tampil kalau hide false, atau kalau dia belum masuk tas. Dan ada tidaknya yang tampil bisa dilihat dari panjang daftar yang sama itu",
            "const shown dengan things.filter. Return sebuah ul: shown.map jadi Thing dengan key, thing dan onToggle, lalu li-nya kalau shown.length itu 0",
          ],
        },
        {
          title: "Centang yang melompat",
          question:
            "Teman Rina membuat daftar yang sama. Di versinya, tiap `Thing` mengingat centangnya sendiri, barisnya memakai `key={index}`, dan barang baru masuk di paling atas. Dia mencentang Socks, menambah Hat, dan sekarang Hat yang tercentang. Jelaskan kenapa itu terjadi, dan apa yang harus diubah.",
          sample:
            "Key-mu itu tempatnya di daftar. Socks tadinya baris 0 dan punya centang, sekarang Hat yang di baris 0, jadi React memberi Hat centang milik baris 0. Pakai id barangnya sebagai key, karena id ikut pindah bersama barangnya. Lebih bagus lagi kalau packed disimpan di daftarnya, di sebelah nama, karena dengan begitu kamu juga bisa menghitung dan menyembunyikannya.",
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
