import type { LessonTexts } from "@/lessons/all"

type Lessons = LessonTexts["paths"]["html"]["lessons"]

export const htmlIntermediate: Pick<
  Lessons,
  | "who-wins"
  | "one-place"
  | "photos-that-fit"
  | "rows-and-columns"
  | "as-many-as-fit"
  | "more-room"
  | "ask-the-box"
  | "order-you-hear"
  | "longer-words"
  | "stay-in-view"
  | "where-am-i"
  | "checkpoint-intermediate"
> = {
  "who-wins": {
    title: "Siapa yang menang",
    summary: "Kenapa sebuah gaya kadang tidak berefek, dan harus bagaimana",
    blocks: [
      {
        title: "Dua catatan untuk satu layangan",
        body: "Dua aturan bisa menginginkan hal yang beda untuk elemen yang sama. Kalau begitu, selector yang lebih spesifik yang menang. Satu class mengalahkan berapa pun tag, dan dua class mengalahkan satu. `.card .sale` punya dua: spasinya berarti `.sale` di dalam sebuah `.card`. Baru kalau seri, aturan yang belakangan menang. Baris yang kalah bukan error. Dia dilewati tanpa kabar.",
      },
      {
        title: "Hijau atau hitam",
        question: 'Di halaman ada `<p class="price">$12</p>`. Warnanya apa?',
        options: [
          "Hitam, karena aturan terakhir selalu menang",
          "Hijau, karena class lebih spesifik dari tag",
          "Dua-duanya tidak, karena kedua aturan saling membatalkan",
        ],
        why: "Datang belakangan cuma menolong kalau dua selector sama spesifiknya. Makanya memindahkan aturan ke akhir file sering tidak mengubah apa-apa. `id` lebih spesifik lagi, jadi hampir tidak ada yang memakainya untuk tampilan",
      },
      {
        title: "Diskon yang tidak kelihatan",
        prompt:
          "Naganya sedang diskon, jadi harganya harus `#b00020`, merah tua. Aturan paling bawah di kode yang sudah ada mencobanya, dan tidak terjadi apa-apa. Tulis yang berhasil, tanpa `!important`",
        checks: [
          "Harga naganya masih abu-abu. Ada aturan yang lebih spesifik, atau aturanmu tidak menemukan harganya",
          "Warnanya berubah, tapi bukan #b00020",
          "Sekarang ikannya juga kelihatan sedang diskon",
          "Berhasil, tapi dengan !important. Orang berikutnya yang mau warna lain harus berteriak lebih keras lagi",
        ],
        hints: [
          "Hitung class di selector yang sekarang menang",
          "Dia punya dua class, dan yang untuk diskon cuma punya satu. Buat punyamu sama spesifiknya, dan dia menang karena datang belakangan",
          "Selector .card .sale juga punya dua class. Atau .price.sale, tanpa spasi: dua class di satu elemen",
        ],
      },
      {
        title: "Mana yang berlaku",
        question:
          "Di tiap kartu ada dua aturan soal harga yang sama, dengan urutan ini. Mana yang menang?",
        groups: ["Yang atas", "Yang bawah"],
        items: [
          {
            text: "`p`, dan di bawahnya `.price`",
            why: "Class lebih spesifik dari tag. Dia menang dari posisi mana pun",
          },
          {
            text: "`.card .price`, dan di bawahnya `.price`",
            why: "Dua class lawan satu. Datang belakangan tidak menolong",
          },
          {
            text: "`.price`, dan di bawahnya `.price` lagi",
            why: "Sama spesifiknya, jadi sekarang urutan di file yang menentukan",
          },
          {
            text: "`.card .sale`, dan di bawahnya `.card p`",
            why: "Dua class lawan satu class dan satu tag",
          },
          {
            text: "`main div p`, dan di bawahnya `.sale`",
            why: "Tiga tag kedengarannya banyak, tapi satu class mengalahkan berapa pun tag",
          },
          {
            text: "`.card p`, dan di bawahnya `.card p`",
            why: "Seri, apa pun isinya. Kalau begitu urutannya yang menentukan",
          },
        ],
        hint: "Hitung class-nya dulu. Baru kalau seri, hitung tag-nya, dan baru setelah itu lihat urutannya",
      },
      {
        title: "Aturan yang paling keras",
        question:
          "Rekan setimmu menambahkan `!important` ke setiap aturan yang tidak berefek, dan itu selalu berhasil. Lama-lama apa yang terjadi?",
        options: [
          "Halamannya makin lambat dengan tiap aturan penting",
          "Tidak apa-apa, karena aturan penting toh selalu menang",
          "Aturan berikutnya juga butuh itu, dan tidak ada yang tahu lagi kenapa sesuatu menang",
        ],
        why: "Dia mengalahkan semua aturan biasa, jadi cuma !important lain yang bisa mengalahkannya. Dia menutupi pertanyaan yang sebenarnya menolong: selector mana yang menang sekarang, dan kenapa?",
      },
    ],
  },
  "one-place": {
    title: "Warna yang punya nama",
    summary: "Ubah tampilan seluruh situs di satu tempat",
    blocks: [
      {
        title: "Diwariskan",
        body: "Ada properti yang diwariskan. Atur `color` atau `font-family` di `body`, dan semua isinya ikut. `padding` dan `border` tetap di tempat kamu menaruhnya. Properti karanganmu sendiri juga diwariskan. Namanya dimulai dengan dua tanda hubung. Taruh di `:root`, batang pohon halamannya, dan pakai di mana saja dengan `var()`.",
      },
      {
        title: "Warnanya sendiri",
        prompt:
          "Header, harga, dan tombolnya semua memakai `var(--brand)`, tapi tidak ada yang pernah bilang itu warna apa. Pilih satu warna untuk seluruh halaman. Tulisan di atasnya putih, jadi warnanya harus cukup gelap",
        checks: [
          "Header-nya belum berwarna",
          "Header-nya sudah memakai warnamu, tapi harga atau ada tombol yang belum. Warnanya harus datang dari tempat yang mengelilingi semuanya",
          "Tulisan putih di atas warna ini susah dibaca. Kontrasnya di bawah 4,5",
        ],
        hints: [
          "Namanya dipakai di tiga tempat. Dia butuh nilai di satu tempat, di atas semuanya",
          "Di langkah bacaan, --leaf mendapat warnanya di bagian paling atas halaman",
          "Aturan untuk :root dengan --brand, titik dua, dan warna gelap",
        ],
      },
      {
        title: "Apa yang ikut",
        question:
          "Sebuah halaman cuma berisi judul dan paragraf. Kamu memberi `body` dua baris: `color: teal` dan `border: 1px solid`. Apa yang kamu lihat?",
        options: [
          "Semua teks jadi teal, dan cuma halamannya secara utuh yang punya garis tepi",
          "Semua teks jadi teal, dan tiap elemen punya garis tepi",
          "Cuma teks yang langsung ada di body yang jadi teal, dan halamannya punya garis tepi",
        ],
        why: "Yang menyangkut teks diwariskan, kalau tidak kamu harus mengulangnya di tiap elemen. Yang menyangkut kotaknya tidak, kalau tidak halamannya penuh bingkai",
      },
      {
        title: "Merah untuk diskon",
        prompt:
          "Harga dan tombol di kartu dengan class `sale` harus merah tua. Kamu cuma butuh satu baris di satu aturan, karena dua-duanya sudah meminta `--brand`",
        checks: [
          "Tombol dan harga di kartu diskon masih memakai warna tokonya",
          "Tombol dan harga di kartu diskon harus berwarna sama",
          "Sudah berubah, tapi ini bukan merah",
          "Harganya tidak terbaca di atas latar ini",
          "Bagian lain tokonya ikut berubah warna",
          "Tulisan putih di atas merah ini susah dibaca. Kontrasnya di bawah 4,5",
        ],
        hints: [
          "Sesuatu yang diwariskan bisa diubah di tengah jalan",
          "Semua isi kartu diskon mengambil --brand dari elemen terdekat yang mengaturnya",
          "Aturan untuk .sale dengan --brand dan merah tua seperti #b00020",
        ],
      },
      {
        title: "Tombol yang tidak menurut",
        prompt:
          "Teksnya punya ukuran dan font sendiri, tapi tombolnya tidak ikut, karena browser memberi tombol `font` sendiri. Nilai `inherit` artinya: ambil dari sekitarmu",
        checks: [
          "Huruf di tombolnya masih lebih kecil dari teks di atasnya",
          "Ukurannya sudah pas, tapi tombolnya masih memakai font sendiri",
          "Judulnya kehilangan ukurannya. Yang berubah harus cuma tombolnya",
          "Ada orang yang teksnya dua kali lebih besar, dan tombolnya tetap kecil",
        ],
        hints: [
          "Teksnya diwariskan ke semuanya, tapi tombolnya mendapat yang lain dari browser",
          "Kamu tidak perlu mengulang ukuran dan nama font-nya. Satu kata artinya: sama seperti sekitarku",
          "Aturan untuk button dengan font berisi inherit",
        ],
      },
    ],
  },
  "photos-that-fit": {
    title: "Foto yang pas",
    summary: "Buat semua foto menurut, dibuat dengan ukuran apa pun",
    blocks: [
      {
        title: "Selebar waktu dibuat",
        body: "Foto tampil selebar waktu dia dibuat. Yang dari kamera lebih lebar dari HP mana pun, dan mendorong seluruh halaman ke samping. `max-width: 100%` artinya: jangan pernah lebih lebar dari kotak tempatmu. Halamannya juga perlu tahu bentuk fotonya sebelum fotonya sampai, kalau tidak teksnya melompat turun waktu dia datang. Itu gunanya `width` dan `height` di HTML.",
      },
      {
        title: "Langsung dari kamera",
        prompt:
          "Lebar foto ini 1600, jadi orang harus menggeser ke samping untuk melihat semuanya. Buat setiap foto muat di kotaknya, tanpa menggencetnya. Tingginya juga tertulis di HTML, dan dengan `height: auto` dia mengikuti lebarnya",
        checks: [
          "Fotonya masih keluar dari halaman",
          "Di laptop ada tempat untuk foto yang jauh lebih besar. Lebar yang dipatok cuma pas di satu layar",
          "Sudah muat, tapi layangannya tergencet. Tingginya tidak mengikuti lebarnya",
        ],
        hints: [
          "Ada dua masalah: selebar apa dia boleh jadi, dan bagaimana tingginya setelah itu",
          "Untuk lebarnya ada properti yang artinya jangan pernah lebih lebar dari. Tingginya harus ikut sendiri",
          "Aturan untuk img dengan max-width 100% dan height auto",
        ],
      },
      {
        title: "Lebih lebar dari semuanya",
        question:
          "Kotak ini harusnya persis selebar halamannya. Di HP dia keluar sedikit di kanan. Kenapa?",
        options: [
          "100% itu lebar layarnya, bukan lebar halamannya",
          "Lebarnya cuma untuk isinya, dan padding-nya ditambahkan lagi",
          "Padding mendorong halamannya sendiri ke kanan",
        ],
        why: "Dengan `box-sizing: border-box`, lebarnya adalah seluruh kotaknya, termasuk padding dan border. Kebanyakan situs memberikannya ke semuanya, dengan `* { box-sizing: border-box; }` di awal file. Bintangnya berarti semua elemen",
      },
      {
        title: "Satu bentuk untuk semua",
        body: "Tidak semua foto punya bentuk yang sama, dan kalau bersebelahan jadi kelihatan berantakan. `aspect-ratio` memberi kotak sebuah bentuk, misalnya `4 / 3`. Dia butuh `height: auto`, kalau tidak tinggi di HTML yang menang. Fotonya digencet supaya pas, kecuali kamu menambahkan `object-fit: cover`. Dengan itu dia memenuhi kotaknya, dan yang berlebih dipotong.",
      },
      {
        title: "Salah satunya jangkung",
        prompt:
          "Dua foto, dan salah satunya diambil dengan HP yang dipegang tegak. Beri dua-duanya bentuk `4 / 3`, selebar kartunya, tanpa menggencet layangannya",
        checks: [
          "Belum semua foto selebar kartunya",
          "Bentuk fotonya belum sama, lebar 4 dan tinggi 3",
          "Layangan ungunya sekarang tergencet jadi pipih",
        ],
        hints: [
          "Selebar apa, setinggi apa, bentuk apa, dan bagaimana kalau bentuk fotonya lain",
          "Potret di langkah bacaan punya empat baris yang sama, dengan bentuk lain",
          "Aturan untuk img dengan width 100%, height auto, aspect-ratio 4 / 3, dan object-fit cover",
        ],
      },
    ],
  },
  "rows-and-columns": {
    title: "Baris dan kolom",
    summary: "Susun isi halaman ke dua arah sekaligus",
    blocks: [
      {
        title: "Selembar kertas bergaris",
        body: "Flexbox membuat satu jajaran. Grid itu selembar kertas bergaris: isinya sejajar ke samping dan juga ke bawah. `grid-template-columns` menyebutkan kolomnya. `1fr` adalah satu bagian dari ruang yang ada. Jadi `1fr 1fr` membuat dua kolom sama lebar, selama isinya bisa menyempit. Di `2fr 1fr` yang pertama dua kali lebih lebar.",
      },
      {
        title: "Enam layangan, tiga kolom",
        prompt:
          "Tampilkan layangannya dalam tiga kolom yang sama lebar, dengan jarak sekitar `1rem` di antaranya, juga di antara barisnya",
        checks: [
          "Tiga layangan pertama belum bersebelahan",
          "Layangan keempat harus memulai baris baru, tepat di bawah yang pertama",
          "Lebar kolomnya belum sama",
          "Jarak di antara layangannya kurang. Lihat juga di antara barisnya",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Kotak yang mengelilingi layangannya yang menentukan. Dia harus jadi grid, dengan tiga kolom",
          "Di langkah bacaan ada dua kolom sama lebar. Apa yang kamu tambahkan untuk yang ketiga?",
          "Aturan untuk .kites dengan display grid, grid-template-columns 1fr 1fr 1fr, dan sebuah gap",
        ],
      },
      {
        title: "Sisanya berapa",
        question:
          "Sebuah kotak lebarnya 800px, tanpa jarak. Isinya `grid-template-columns: 200px 1fr 2fr`. Berapa lebar kolom terakhir?",
        options: ["533px", "600px", "400px"],
        why: "Kolom yang dipatok mengambil 200px dulu. Sisa 600px dibagi jadi tiga bagian masing-masing 200px, dan kolom terakhir dapat dua",
      },
      {
        title: "Fotonya dapat lebih",
        prompt:
          "Di halaman satu layangan, foto dan tulisannya bersebelahan. Beri fotonya ruang dua kali lebih banyak dari tulisannya, dengan jarak `1rem`",
        checks: [
          "Foto dan tulisannya belum bersebelahan",
          "Ruang fotonya belum dua kali ruang tulisannya",
          "Tulisannya menempel di fotonya",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Dua kolom, dan yang pertama dapat dua bagian",
          "Elemen mana yang langsung mengelilingi foto dan tulisannya?",
          "Aturan untuk .kite dengan display grid, grid-template-columns 2fr 1fr, dan sebuah gap",
        ],
      },
      {
        title: "Dari tepi ke tepi",
        prompt:
          "Sekarang judulnya ada di grid yang sama, jadi dia cuma di kolom pertama. Biarkan dia melintasi keduanya. `grid-column` menyebut dari garis mana sampai garis mana: `1 / -1` artinya dari yang pertama sampai yang terakhir",
        checks: [
          "Judulnya masih cuma dapat satu kolom",
          "Foto dan tulisannya harus tetap bersebelahan, di bawah judulnya",
        ],
        hints: [
          "Kali ini soal satu isi di dalam grid, bukan soal grid-nya",
          "Grid dengan dua kolom punya tiga garis: kiri, tengah, dan kanan. Judulnya membentang dari yang pertama sampai yang terakhir",
          "Aturan untuk h1 dengan grid-column berisi 1 / -1",
        ],
      },
    ],
  },
  "as-many-as-fit": {
    title: "Sebanyak yang muat",
    summary: "Satu aturan untuk HP, laptop, dan semua di antaranya",
    blocks: [
      {
        title: "Biar browser yang menghitung",
        body: "Tiga kolom bagus di laptop, dan terlalu sempit di HP. Sebut saja selebar apa sebuah kolom paling sedikit, dan browser menghitung berapa yang muat. `minmax(12rem, 1fr)` adalah kolom yang lebarnya paling sedikit `12rem` dan ikut berbagi sisanya. `repeat(auto-fit, ...)` membuatnya sebanyak tempat yang ada.",
      },
      {
        title: "Di layar mana pun",
        prompt:
          "Biarkan browser menentukan berapa layangan yang bersebelahan: kolom paling sedikit `14rem`, dengan jarak `1rem`. Geser layarnya dan lihat mereka pindah",
        checks: [
          "Ada yang keluar dari halaman",
          "Di layar lebar ada tempat untuk tiga yang bersebelahan",
          "Di HP cuma ada tempat untuk satu, jadi mereka harus tersusun ke bawah",
          "Di tengah-tengahnya, dua harus muat bersebelahan",
          "Layangannya saling menempel",
        ],
        hints: [
          "Kamu tidak menyebut berapa kolomnya, cuma sekecil apa satu kolom boleh jadi",
          "Kue di langkah bacaan melakukan hal yang sama. Di sini ada dua yang beda",
          "Aturan untuk .kites dengan display grid, repeat(auto-fit, minmax(14rem, 1fr)) sebagai kolomnya, dan sebuah gap",
        ],
      },
      {
        title: "Dua kali lebih besar",
        question:
          "Di laptop ini tiga layangan muat bersebelahan. Seseorang mengatur teksnya dua kali lebih besar. Apa yang dilakukan galerinya?",
        options: [
          "Yang bersebelahan jadi lebih sedikit, karena sekarang 14rem dua kali lebih lebar",
          "Tetap tiga, dan namanya terpotong",
          "Jadi lebih banyak, karena fotonya mengecil",
        ],
        why: "Lebar paling sedikitnya dalam rem, jadi dia membesar bersama teksnya, dan kata-katanya tetap punya ruang",
      },
      {
        title: "Terlalu lebar untuk HP",
        prompt:
          "Kartu ini butuh paling sedikit `24rem`. Itu lebih lebar dari HP, jadi di sana mereka keluar, dan dengan teks besar `14rem` pun begitu. Kolom tidak boleh lebih lebar dari kotaknya: `min(100%, 24rem)` adalah yang lebih kecil dari keduanya",
        checks: [
          "Layangannya keluar dari halaman",
          "Di layar lebar, dua harus muat bersebelahan",
          "Di layar lebar, kolomnya jadi lebih sempit dari 24rem",
          "Dengan teks yang lebih besar di HP, layangannya keluar lagi",
        ],
        hints: [
          "Cuma satu angka di kode yang sudah ada yang jadi masalah. Apa yang harus menggantikannya?",
          "minmax menerima dua nilai, dan yang pertama lebar paling sedikit. Taruh yang lebih kecil dari dua lebar di situ",
          "Kolom yang sama lagi, dengan minmax(min(100%, 24rem), 1fr)",
        ],
      },
      {
        title: "Satu jajaran, atau selembar",
        question: "Apa yang akan kamu pakai untuk masing-masing ini?",
        groups: ["Flexbox", "Grid"],
        items: [
          {
            text: "Kata di bawah cerita, seperti angin, kertas dan festival, masing-masing selebar dirinya",
            why: "Mereka cuma saling menyusul. Kalau sejajar ke bawah, jadinya bolong-bolong",
          },
          {
            text: "Empat puluh foto yang harus sejajar ke dua arah",
            why: "Dua arah itu memang gunanya kertas bergaris",
          },
          {
            text: "Logo di satu ujung header dan menunya di ujung lain",
            why: "Satu garis, dan sisanya masuk di antaranya",
          },
          {
            text: "Kalender sebulan, dengan nama hari di atasnya",
            why: "Tiap Senin berdiri di bawah Senin sebelumnya",
          },
          {
            text: "Ikon dan sebuah kata yang bersebelahan di tombol",
            why: "Dua hal di satu garis. Tidak ada baris kedua untuk disejajarkan",
          },
          {
            text: "Kartu harga yang tepinya lurus, juga di baris terakhir",
            why: "Kalau tiap baris pindah sendiri, kartu terakhirnya melar atau menyusut. Di sini mereka harus tetap di kolomnya",
          },
        ],
        hint: "Apakah isi baris kedua harus sejajar dengan baris pertama?",
      },
    ],
  },
  "more-room": {
    title: "Kalau tempatnya lebih luas",
    summary: "Mulai dari HP, lalu tambahkan waktu layarnya melebar",
    blocks: [
      {
        title: "Yang kecil dulu",
        body: "Tidak semuanya bisa dihitung browser. Kadang sebuah halaman butuh susunan lain waktu tempatnya cukup. Tulis yang sempit dulu: semuanya tersusun ke bawah, dan itu memang yang terjadi dengan sendirinya. Lalu tambahkan yang berubah di dalam `@media (width >= 45rem)`. Aturan di dalamnya cuma berlaku di layar yang paling sedikit selebar itu. Yang lain tetap seperti semula.",
      },
      {
        title: "Menunya menepi",
        prompt:
          "Di HP, menunya ada di atas teks, dan itu sudah pas. Mulai `45rem` ada tempat untuk menaruhnya di kiri, di kolom selebar `12rem`, dengan teksnya di sebelahnya",
        checks: [
          "Di layar lebar, menunya belum bersebelahan dengan teksnya",
          "Di HP, menunya memakan tempat teksnya. Di sana dia harus tetap di atas",
          "Berubahnya terlalu awal. Di 640px, yaitu 40rem, menunya masih harus di atas teksnya",
          "Berubahnya terlambat. Di 740px tempatnya sudah lebih dari 45rem",
          "Menunya memakan terlalu banyak tempat. Dia cuma butuh sekitar 12rem",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Di HP sudah benar, jadi tulis cuma yang berubah waktu tempatnya lebih luas",
          "Aturan di dalam aturan. Yang luar bertanya selebar apa layarnya, yang dalam sebuah grid",
          "@media (width >= 45rem), dan di dalamnya kotak yang mengelilingi keduanya jadi grid dengan kolom 12rem 1fr",
        ],
      },
      {
        title: "Angka yang mana",
        question:
          "Dari mana `45rem` itu? Bagaimana kamu memilih di lebar berapa susunannya berubah?",
        options: [
          "Cari ukuran HP dan tablet yang paling laku",
          "Lebarkan jendelanya, dan lihat kapan ada tempat untuk susunan berikutnya",
          "Selalu pakai tiga lebar yang sama, untuk HP, tablet, dan laptop",
        ],
        why: "Tiap bulan ada perangkat baru, dan jendela di laptop bisa selebar apa saja. Yang tidak berubah itu isinya: teksnya butuh ruang tertentu, dan itulah angkamu",
      },
      {
        title: "Tombol untuk jempol",
        prompt:
          "Di HP, tombol pesannya harus selebar halaman, gampang dikenai jempol mana pun. Mulai `40rem` dia cuma selebar kata-katanya, yaitu `width: auto`",
        checks: [
          "Di HP, tombolnya belum selebar halaman",
          "Berubahnya terlalu awal. Di 600px tempatnya belum sampai 40rem, jadi dia masih harus selebar halaman",
          "Di layar lebar, tombolnya masih raksasa. Mulai 40rem, aturan mana yang datang terakhir?",
          "Di layar lebar, tombolnya masih raksasa. Aturan mana yang datang terakhir?",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Dua aturan soal tombol yang sama. Yang pertama untuk semua layar",
          "Yang di dalam @media sama spesifiknya, jadi dia cuma menang kalau datang belakangan",
          "Pertama button dengan width 100%, dan di bawahnya @media (width >= 40rem) berisi button dengan width auto",
        ],
      },
      {
        title: "Hilang di HP",
        question:
          "Di HP halamannya penuh, jadi rekan setimmu menyembunyikan jam bukanya di sana dengan `display: none`. Apa katamu?",
        options: [
          "Tidak masalah, yang butuh tinggal membukanya di laptop",
          "Tidak masalah, screen reader tetap membaca yang disembunyikan begitu",
          "Jangan: orang di jalan justru paling butuh. Pindahkan atau pendekkan, tapi jangan dihilangkan",
        ],
        why: "Layar kecil bukan berarti kebutuhannya kecil. Dengan display none, dia hilang untuk semua orang, juga untuk telinga. Kalau sesuatu bisa hilang di HP, tanya apakah di laptop memang perlu",
      },
    ],
  },
  "ask-the-box": {
    title: "Tanya kotaknya, bukan layarnya",
    summary: "Satu kartu yang pas di tempat lebar dan di tempat sempit",
    blocks: [
      {
        title: "Kartu yang sama, dua tempat",
        body: "Sebuah kartu bisa ada di tengah halaman dan di kolom sempit di sebelahnya, di layar yang sama. `@media` cuma tahu layarnya, jadi tidak menolong. `@container` bertanya ke kotak di sekeliling kartunya. Kotak itu harus bilang dulu bahwa dia boleh ditanya, dengan `container-type: inline-size`. Inline itu arah jalannya teks, jadi maksudnya lebarnya.",
      },
      {
        title: "Di sini lebar, di sana sempit",
        prompt:
          "Naganya di tengah, ikannya di kolom sempit. Kalau kotak di sekeliling sebuah kartu lebarnya paling sedikit `22rem`, taruh foto dan tulisannya bersebelahan. Kalau tidak, biarkan tersusun ke bawah. Dua kotak itu punya class `place`",
        checks: [
          "Untuk naganya ada tempat, tapi foto dan tulisannya masih tersusun ke bawah. Apakah kotak di sekeliling kartunya boleh ditanya?",
          "Ikannya terjepit: di kolom sempitnya tidak ada tempat untuk foto di sebelah tulisan",
          "Di HP tidak ada kotak yang cukup lebar, jadi semuanya harus tersusun ke bawah",
          "Dua kartunya saling menimpa",
          "Di layar 600px dua kotaknya lebar, jadi dua kartunya punya tempat",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Dua aturan: satu membuat kotaknya boleh ditanya, satu lagi yang bertanya",
          "Pertanyaannya soal .place. Yang berubah .card, yang ada di dalamnya",
          ".place dengan container-type inline-size, lalu @container (width >= 22rem) berisi .card sebagai grid dua kolom",
        ],
      },
      {
        title: "Tidak ada yang menjawab",
        question:
          "Seseorang menulis ini. Kartunya tidak pernah berubah, selebar apa pun dia. Kenapa?",
        options: [
          "Kartunya tidak bisa bertanya ke dirinya sendiri, dan tidak ada kotak di sekelilingnya yang bilang boleh ditanya",
          "Container juga butuh tinggi, kalau tidak dia tidak punya ukuran",
          "Harusnya @media, karena flex bergantung pada layar",
        ],
        why: "Elemen tidak bisa bertanya ke dirinya sendiri: jawabannya bisa mengubah ukurannya, lalu jawabannya jadi salah lagi. Jadi yang ditanya selalu kotak di sekelilingnya",
      },
      {
        title: "Kamu bertanya ke siapa",
        question: "Apa yang menentukan di masing-masing ini?",
        groups: ["Layarnya", "Kotaknya"],
        items: [
          {
            text: "Seluruh halaman dapat kolom kedua di laptop",
            why: "Ini soal halamannya sendiri, dan tidak ada apa pun yang mengelilinginya",
          },
          {
            text: "Kolom pencarian yang dipakai di header dan di panel kecil",
            why: "Dua-duanya terbuka bersamaan, dan cuma satu yang sempit",
          },
          {
            text: "Kalender yang bisa dipasang tim lain di mana saja",
            why: "Kamu tidak tahu dia berakhir di mana, jadi dia cuma bisa melihat sekelilingnya sendiri",
          },
          {
            text: "Menu utama jadi jajaran di atas kalau tempatnya cukup",
            why: "Dia cuma satu, selalu di tempat yang sama, dan selebar jendelanya",
          },
          {
            text: "Berita yang besar di halaman depan dan kecil di daftar",
            why: "Jendela yang sama menampilkan keduanya, jadi jendelanya tidak bisa membedakan",
          },
        ],
        hint: "Bisakah hal yang sama jadi lebar dan sempit di saat yang bersamaan?",
      },
    ],
  },
  "order-you-hear": {
    title: "Urutan yang kamu dengar",
    summary: "Yang pindah di layar tidak pindah untuk semua orang",
    blocks: [
      {
        title: "Layangan di satu benang",
        body: "CSS bisa menampilkan isi halaman dengan urutan lain: `order` memajukan atau memundurkan sesuatu, dan `row-reverse` membalik sebuah jajaran. Yang berubah cuma gambarnya. Tombol Tab dan screen reader tetap mengikuti HTML-nya, seperti manik-manik di seutas benang. Kalau layarnya bilang lain, garis yang menunjukkan posisimu jadi melompat-lompat. Jadi susun urutan yang benar di HTML.",
      },
      {
        title: "Tiga tombol",
        question:
          "Di HTML urutannya Save, Delete, Back. Dengan `flex-direction: row-reverse`, layarnya menampilkan Back, Delete, Save. Seseorang menekan Tab sekali. Dia ada di mana?",
        options: [
          "Di Back, yang pertama di kiri",
          "Di Save, paling ujung kanan",
          "Di Delete, karena dari dua arah dia di tengah",
        ],
        why: "Tab mengikuti HTML, dan di sana Save yang pertama. Tekan lagi dan kamu bergerak ke kiri. Orang yang memperbesar sisi kirinya tidak melihat apa pun terjadi",
      },
      {
        title: "Namanya dulu",
        prompt:
          "Seseorang memindah-mindahkan isinya dengan `order`: angka terkecil datang duluan, dan tanpa itu nilainya `0`. Sekarang tombolnya paling atas, lalu harganya, lalu namanya. Screen reader menyebutnya dengan urutan yang masuk akal. Samakan lagi layarnya dengan itu",
        checks: [
          "Di layar urutannya belum nama, lalu harga, lalu tombol. Apakah aturanmu menang dari yang di atasnya?",
        ],
        hints: [
          "Tanpa order, semuanya berdiri sesuai urutan HTML",
          "Yang angkanya sama tetap memakai urutan penulisannya. Tapi aturanmu harus menang",
          "Tiga selector yang sama seperti di kode yang sudah ada, semuanya dengan order 0",
        ],
      },
      {
        title: "Tulis sesuai cara membacanya",
        prompt:
          "File untuk satu layangan ini masih kosong. Dengan urutan ini, untuk mata dan telinga: nama `Bird` sebagai judul tingkat 2, lalu harganya `$18`, lalu tombol `Order Bird`. CSS-nya yang menjajarkan, jadi kamu tidak perlu",
        checks: [
          'Belum ada judul bernama "Bird" sebagai bagian halaman ini',
          'Belum ada tombol bertuliskan "Order Bird"',
          "Harganya belum ada di halaman",
          "Dengarkan urutannya: nama dulu, lalu harga, lalu tombol",
        ],
        hints: [
          "Tiga elemen, satu di bawah yang lain. Urutan kamu mengetiknya adalah urutan orang menerimanya",
          "Judul halamannya tingkat 1. Kalau begitu yang ini tingkat berapa?",
          "Sebuah h2 berisi Bird, sebuah p berisi $18, dan sebuah button berisi Order Bird",
        ],
      },
      {
        title: "Tombol di paling atas",
        question:
          "Di tokonya, urutan HTML-nya: totalnya, aturan pengembalian barang, tombol Bayar sekarang. Rekan setimmu mau orang membayar lebih cepat, dan memberi tombolnya `order: -1`, jadi dia di paling atas layar. Cuma satu baris. Jelaskan apa yang sekarang didapat orang yang cuma memakai keyboard, atau cuma mendengarkan. Apa yang akan kamu lakukan?",
        sample:
          "Baris itu cuma memindahkan gambarnya. Orang yang mendengarkan tetap mendengar totalnya, lalu semua aturannya, dan baru setelah itu tombolnya. Orang dengan keyboard melihat tombolnya di atas, menekan Tab, dan malah mendarat di sebuah link di aturannya. Beberapa tekan kemudian, garisnya tiba-tiba melompat ke atas. Kalau membayar memang harus duluan, pindahkan tombolnya di HTML. Dengan begitu mata, telinga, dan keyboard mendapat urutan yang sama, dan baris itu tidak diperlukan lagi.",
      },
    ],
  },
  "longer-words": {
    title: "Tempat untuk kata lain",
    summary:
      "Nama, terjemahan, dan teks lebih besar yang tidak merusak halaman",
    blocks: [
      {
        title: "Papan yang dibuat untuk satu kata",
        body: 'Kamu mengetes dengan Fish. Lalu datang "The Great Dragon of the Southern Sea", halamannya diterjemahkan, atau pengunjung memperbesar teksnya. Kotak dengan `height` yang dipatok tidak bisa tumbuh, jadi kata-katanya keluar atau terpotong. Biarkan kata-katanya menentukan setinggi apa kotaknya. Pakai `min-height` untuk paling sedikit segini, dan lebih kalau perlu.',
      },
      {
        title: "Namanya jadi lebih panjang",
        prompt:
          'Dengan Fish, kartunya kelihatan rapi. Layangan berikutnya bernama "The Great Dragon of the Southern Sea", dan separuh namanya hilang. Biarkan kartunya tumbuh mengikuti kata-katanya, dan jaga tingginya paling sedikit `6rem`',
        checks: [
          "Nama yang panjang tidak muat di kartunya: ada kata yang terpotong, atau keluar dari kartu",
          "Nama ini sekarang muat, dan yang lebih panjang lagi terpotong lagi. Tidak ada tinggi patokan yang pas untuk semua nama",
          "Dengan nama yang pendek, kartunya jadi lebih rendah dari 6rem",
          "Kata-katanya menimpa yang ada di bawah kartunya",
          "Sekarang kartunya lebih lebar dari HP",
        ],
        hints: [
          "Ada satu baris di kode yang sudah ada yang menahan kartunya",
          "Kembalikan tingginya seperti semula, dan sebut paling sedikit berapa",
          "Aturan untuk .card dengan height auto dan min-height 6rem",
        ],
      },
      {
        title: "Kata tanpa ujung",
        prompt:
          "Di HP alamat ini keluar layar, karena browser cuma pindah baris di spasi atau tanda hubung. Biarkan dia pindah baris di tengah kata kalau tidak ada cara lain. Isi `overflow-wrap` biasanya `normal`, dan dia bisa diisi `anywhere`",
        checks: [
          "Alamatnya hilang",
          "Alamatnya masih keluar dari halaman",
          "Sebagian alamatnya tersembunyi, atau orang harus menggeser untuk melihatnya",
          "Sekarang muat karena hurufnya kecil sekali, dan tidak ada yang bisa membacanya",
          "Dengan teks yang lebih besar, alamatnya keluar lagi",
        ],
        hints: [
          "Semua yang kamu butuhkan ada di tugasnya. Cuma satu baris di satu aturan",
          "Elemen mana yang berisi kata panjang itu?",
          "Aturan untuk p dengan overflow-wrap berisi anywhere",
        ],
      },
      {
        title: "Awal dan akhir",
        body: "Bahasa Arab dan Ibrani dibaca dari kanan ke kiri, dan halamannya dicerminkan: menunya di sisi lain, begitu juga garis di depan sebuah catatan. Kalau kamu menulis `left`, seseorang harus memperbaiki tiap barisnya. Tulis `start` dan `end`, dan dia berbalik sendiri. `inline` adalah arah jalannya teks, `block` adalah arah bertumpuknya baris.",
      },
      {
        title: "Garis di depan",
        prompt:
          "Beri catatannya garis di depan: `border-inline-start`, berisi `4px solid teal`. Tambahkan ruang `1rem` antara garis dan kata-katanya. Versi bahasa Arabnya juga harus pas, dan di sana depan itu di kanan",
        checks: [
          "Belum ada garis di depan catatannya",
          "Kata-katanya menempel di garisnya",
          "Garisnya harus cuma di depan, bukan di sekelilingnya",
          "Di versi yang dibaca dari kanan ke kiri, garisnya ada di ujung kata-katanya",
          "Di versi yang dibaca dari kanan ke kiri, ruangnya ada di sisi yang salah",
        ],
        hints: [
          "Dua baris di satu aturan: garisnya, dan ruang antara garis dan kata-katanya",
          "Ruangnya ada di dalam border. Dari dua jenis ruang, itu yang mana, dan di sisi mana?",
          "Aturan untuk .note dengan border-inline-start 4px solid teal dan padding-inline-start 1rem",
        ],
      },
    ],
  },
  "stay-in-view": {
    title: "Tetap kelihatan",
    summary: "Jaga header di layar tanpa menutupi teksnya",
    blocks: [
      {
        title: "Dia berhenti di tepi",
        body: "`position: sticky` membiarkan sesuatu ikut bergulir sampai ke sebuah tepi. Di situ dia bertahan, selama kotak di sekelilingnya masih ada di layar. Kamu harus menyebut tepi yang mana: `top: 0`, atau `bottom: 0`. Dia tetap punya tempat sendiri di halaman. `position: fixed` kelihatannya mirip, tapi yang itu melepas tempatnya. Isi lainnya naik, dan dia menutupi yang ada di sana.",
      },
      {
        title: "Header-nya ikut",
        prompt:
          "Gulir halamannya: header dengan menunya menghilang. Biarkan dia bertahan di bagian atas layar, tanpa menutupi awal halamannya",
        checks: [
          "Setelah digulir, header-nya hilang",
          "Sebelum digulir pun, header-nya sudah menutupi nama layangannya",
          "Header-nya memakan sebagian besar layar",
          "Waktu digulir, teksnya melintas di atas header-nya",
          "Teksnya tembus di balik header waktu kamu menggulir",
        ],
        hints: [
          "Dia harus tetap punya tempat sendiri, dan berhenti di sebuah tepi",
          "Dua baris: jenis position yang mana, dan tepi yang mana",
          "Aturan untuk .top dengan position sticky dan top 0",
        ],
      },
      {
        title: "Tetap ikut hilang",
        question:
          "Seseorang menulis `position: sticky` dan tidak ada yang lain. Header-nya ikut bergulir seperti biasa. Apa yang kurang?",
        options: [
          "Warna latar, supaya browser tahu apa yang harus bertahan",
          "Tinggi yang dipatok, supaya browser tahu berapa ruang yang disisakan",
          "Tepi tempat dia harus berhenti, misalnya top: 0",
        ],
        why: "Tanpa tepi, tidak ada saat untuk berhenti. Dan seperti banyak hal di CSS, tidak ada yang memberi tahu: ini bukan error, dia cuma tidak berefek",
      },
      {
        title: "Di balik header",
        prompt:
          'Tekan Care di header-nya. Halamannya melompat ke "Taking care of it", dan judulnya tersembunyi di balik header. `scroll-padding-top` di `html` menjaga bagian atas layar tetap kosong, untuk lompatan dan untuk tombol Tab. Tinggi header-nya sekitar `3.5rem`',
        checks: [
          "Setelah melompat, judulnya masih ada di balik header",
          "Sekarang judulnya mendarat terlalu rendah di layar, jadi orang tidak tahu mereka di mana",
          "Header-nya tidak bertahan lagi. Masalahnya selesai, tapi orang kehilangan menunya",
          "Ada orang yang teksnya lebih besar, jadi header-nya lebih tinggi, dan judulnya tertutup lagi",
        ],
        hints: [
          "Header-nya ada di atas halaman, jadi bagian atas layar tidak kosong",
          "Kosongkan sebanyak yang dipakai header, dan sedikit lebih. Satuan mana yang ikut membesar?",
          "Aturan untuk html dengan scroll-padding-top sekitar 4.5rem",
        ],
      },
      {
        title: "Setengah layar",
        question:
          "Sebuah header dengan logo, kolom pencarian, dan dua baris link tetap kelihatan terus. Seseorang memegang HP-nya melintang, dengan teks yang besar. Apa yang terjadi?",
        options: [
          "Tidak ada, karena tinggi header di mana-mana sama",
          "Header-nya memakan sebagian besar layar, dan hampir tidak ada tempat untuk membaca",
          "Browser menyembunyikan header-nya sendiri kalau tempatnya sempit",
        ],
        why: "Yang selalu kelihatan juga selalu memakan tempat. Jaga supaya cuma satu baris kecil, atau tahan dia cuma kalau layarnya cukup tinggi: @media (height >= 30rem)",
      },
    ],
  },
  "where-am-i": {
    title: "Tunjukkan posisinya",
    summary: "Garis untuk keyboard, dan tempat untuk jempol",
    blocks: [
      {
        title: "Penunjuk milik keyboard",
        body: "Dengan mouse kamu melihat panahnya. Dengan keyboard kamu melihat garis di sekeliling link atau tombol tempatmu berada, dan cuma itu yang kamu punya. `:focus-visible` adalah aturan untuk saat itu. `:hover` untuk mouse yang ada di atas sesuatu, dan jari tidak bisa melayang. Jadi jangan pernah biarkan cuma hover yang menampilkan sesuatu, dan jangan pernah hilangkan garisnya.",
      },
      {
        title: "Garis yang hilang",
        prompt:
          "Seseorang merasa garisnya jelek lalu menghapusnya. Klik halamannya, tekan Tab, dan kamu tersesat. Beri link dan tombol garisnya lagi waktu keyboard ada di sana: paling sedikit `2px`, dengan warna yang kelihatan di atas putih. Dengan koma di antaranya, dua selector berbagi satu aturan, seperti di atas",
        checks: [
          "Keyboard ada di sebuah link, dan tidak ada yang menunjukkannya",
          "Link-nya sudah punya garis, tapi di tombolnya tidak ada yang kelihatan",
          "Garisnya selalu ada, jadi dia tidak menunjukkan keyboard ada di mana",
          "Garisnya begitu tipis sampai gampang terlewat",
          "Garisnya ada, tapi warnanya hampir sama dengan putih di sekelilingnya",
        ],
        hints: [
          "Garisnya itu outline. Dia harus ada cuma waktu keyboard ada di sana",
          "Di langkah bacaan, link yang mendapatkannya. Di sini juga tombol, dan dua selector bisa berbagi satu aturan dengan koma",
          "a:focus-visible, button:focus-visible dengan outline 3px solid dan warna gelap",
        ],
      },
      {
        title: "Cuma waktu hover",
        question:
          "Di tiap foto, harganya muncul waktu mouse ada di atasnya. Kelihatannya tenang dan bersih. Siapa yang belum tentu bisa melihat harganya?",
        options: [
          "Tidak ada, HP menampilkannya setelah ditekan lama",
          "Cuma orang dengan browser lama",
          "Orang yang memakai HP, dan orang yang memakai keyboard",
        ],
        why: "Jari itu menyentuh atau tidak, dan keyboard berpindah dari link ke link. Hover boleh mempercantik sesuatu, tapi yang dibutuhkan orang harus ada tanpa itu",
      },
      {
        title: "Langsung ke layangannya",
        prompt:
          "Link pertama di halaman ini membuat orang bisa melewati menunya. Dia ada di atas tepi layar, jadi tidak ada yang melihatnya, juga tidak waktu keyboard ada di sana. Munculkan dia di saat itu, dan cuma di saat itu",
        checks: [
          "Keyboard ada di link-nya, dan dia masih di atas tepi layar",
          "Tempatnya sudah pas, tapi tulisannya tidak terbaca",
          "Sekarang dia selalu kelihatan. Harusnya dia muncul cuma waktu keyboard ada di sana",
          "Sekarang tidak ada yang bisa sampai ke sana, dengan keyboard maupun dengan screen reader",
        ],
        hints: [
          "Ada yang berubah soal .skip selama keyboard ada di sana",
          "Sekarang dia 10rem di atas tepi. Di saat itu dia harus di mana?",
          "Aturan untuk .skip:focus-visible dengan top berisi 0",
        ],
      },
      {
        title: "Tiga angka mungil",
        prompt:
          "Halaman tokonya ada 1, 2, dan 3, dan di HP kamu selalu mengenai yang salah. Buat tiap link paling sedikit `2.75rem` lebar dan tingginya. Link di dalam baris teks mengabaikan itu, jadi jadikan dia `inline-grid`, dan `place-items: center` menaruh angkanya di tengah",
        checks: [
          "Link-nya masih terlalu kecil untuk jempol",
          "Angkanya belum di tengah link-nya",
          "Dengan teks yang lebih besar, angkanya tidak muat di link-nya, atau mereka keluar dari halaman",
        ],
        hints: [
          "Paling sedikit selebar ini dan setinggi ini. Dan pertama-tama dia harus jadi sesuatu yang punya ukuran",
          "Empat baris di satu aturan, dan keempatnya ada di tugasnya",
          "Aturan untuk a dengan display inline-grid, place-items center, min-width dan min-height 2.75rem",
        ],
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Tanaman Dewi",
    summary: "Perbaiki halaman yang cuma jalan di laptop pembuatnya",
    blocks: [
      {
        title: "Di rumah kelihatannya bagus",
        body: "Dewi menjual tanaman. Sepupunya membuat situsnya di layar besar, dan di sana indah sekali. Lalu pelanggan pertama mulai menulis. Di HP mereka harus menggeser ke samping. Tanaman dengan nama panjang merusak daftarnya. Orang yang tidak memakai mouse tidak tahu dia ada di mana. Dan bilah dengan tombol pesan menutupi baris terakhir. Sepupunya sedang liburan. Kamu tidak.",
      },
      {
        title: "Halaman satu tanaman",
        prompt:
          "Kolom yang sudah ada terlalu lebar. Di HP semuanya tersusun ke bawah dan tidak ada yang keluar, fotonya juga tidak. Mulai `45rem`, foto dan tulisannya bersebelahan, sama lebarnya. Jangan gencet fotonya",
        checks: [
          "Masih ada yang keluar dari halaman. Lihat kolomnya, dan fotonya",
          "Di HP, foto dan tulisannya harus tersusun ke bawah",
          "Di layar lebar, foto dan tulisannya harus bersebelahan",
          "Lebar foto dan tulisannya belum sama",
          "Tanamannya tergencet. Tingginya tidak mengikuti lebarnya",
          "Di 640px, yaitu 40rem, berubahnya terlalu awal",
          "Dengan teks yang lebih besar di HP, ada yang keluar",
        ],
        hints: [
          "Tiga hal: fotonya, susunan di HP, dan apa yang berubah waktu tempatnya cukup",
          "Mulai dengan satu kolom untuk semua orang. Fotonya butuh dua baris sendiri",
          "img dengan max-width dan height, .plant dengan satu kolom, dan @media (width >= 45rem) berisi .plant dengan dua kolom sama lebar",
        ],
      },
      {
        title: "Semua tanamannya",
        prompt:
          "Jumlah kolom daftarnya dipatok, dan tinggi kartunya juga. Biarkan browser menentukan berapa yang muat, dengan kartu paling sedikit sekitar `12rem`, dan biarkan tiap kartu tumbuh mengikuti kata-katanya. Dengan teks yang lebih besar pun harus muat di HP. Ada tanaman yang bernama Philodendron xanadu variegata",
        checks: [
          "Di HP, tanamannya masih berdesakan ke samping",
          "Di layar lebar, ketiganya muat bersebelahan",
          "Di layar 480px, dua harus muat bersebelahan",
          "Nama yang panjang terpotong di bagian bawah kartunya",
          "Nama yang lebih panjang lagi terpotong lagi. Biarkan kata-katanya menentukan setinggi apa kartunya",
          "Dengan teks yang lebih besar di HP, ada kolom yang jadi lebih lebar dari layarnya",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Dua aturan: satu untuk daftarnya, satu untuk kartunya",
          "Sebut sekecil apa satu kolom boleh jadi, dan tidak pernah lebih dari kotaknya. Dan apa yang menahan kartunya?",
          ".plants dengan repeat(auto-fit, minmax(min(100%, 12rem), 1fr)), dan .card dengan height auto",
        ],
      },
      {
        title: "Bilah dan garisnya",
        prompt:
          "Bilah dengan tombolnya harus tetap di bagian bawah layar selama orang membaca, dan di akhir halaman baris terakhirnya tidak boleh tersembunyi di baliknya. Dan orang yang memakai keyboard harus melihat dia ada di mana, di link dan di tombolnya",
        checks: [
          "Selama orang membaca, bilahnya tidak ada di bagian bawah layar",
          "Di akhir halaman, baris soal hari Jumat ada di balik bilahnya",
          "Keyboard ada di link atau tombolnya, dan tidak ada yang menunjukkannya dengan jelas",
          "Garisnya hampir sama dengan warna di sekelilingnya",
          "Dengan teks yang lebih besar, bilahnya lebih tinggi, dan baris soal hari Jumat tertutup lagi",
        ],
        hints: [
          "Salah satu dari dua jenis position tetap punya tempat sendiri di halaman",
          "Di HTML bilahnya paling akhir, jadi tempatnya sendiri ada di akhir. Untuk garisnya, lihat aturan terakhir di kode yang sudah ada",
          ".bar dengan position sticky, dan a:focus-visible, button:focus-visible dengan outline 3px berwarna gelap",
        ],
      },
      {
        title: "Sepupunya sudah pulang",
        question:
          "Sepupunya melihat versimu dan punya tiga rencana. Memberi `!important` ke warnanya, karena ada yang tidak berefek. Memakai `order` supaya tombolnya tampil di atas foto. Dan mengatur semua teks dalam `px`, supaya kelihatan sama untuk semua orang. Jawab ketiganya, dengan kata-kata yang bisa dia pakai lain kali.",
        sample:
          "Warnamu tidak berefek karena ada selector lain yang lebih spesifik, dua class lawan satu. Tulis yang sama spesifiknya, dan kamu tidak perlu berteriak. Dengan !important, orang berikutnya harus berteriak lebih keras. Baris order cuma memindahkan gambarnya: orang dengan keyboard atau screen reader tetap mendapat tombolnya paling akhir, jadi pindahkan di HTML kalau memang harus duluan. Dan kelihatan sama untuk semua orang itu justru masalahnya px. Ibunya Dewi memperbesar teksnya, dan px mengabaikan itu. Dengan rem, teksnya membesar untuk ibunya dan tetap sama untukmu.",
      },
    ],
  },
}
