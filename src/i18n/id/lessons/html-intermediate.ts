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
    title: "Aturan CSS mana yang menang",
    summary:
      "Cari tahu kenapa sebuah aturan tidak berefek, dan tulis yang berhasil",
    blocks: [
      {
        title: "Selector yang lebih spesifik menang",
        body: "Dua aturan bisa memberi warna yang berbeda ke elemen yang sama. Browser memakai aturan dengan selector yang lebih spesifik, dan ini disebut specificity. Untuk aturan yang kalah tidak ada pesan error, jadi aturan itu kelihatan seperti tidak berefek.\n\nHitung class-nya dulu. Satu class mengalahkan berapa pun tag, dan dua class mengalahkan satu. `.card .sale` punya dua class. Spasinya berarti: elemen dengan class `sale`, di dalam elemen dengan class `card`. Baru kalau dua selector sama spesifiknya, aturan yang ditulis belakangan yang menang.\n\nDi gambar ini, catatan di papan adalah aturan dan layangannya adalah elemen `p`. Layangan yang di tengah juga punya class `sale`.",
      },
      {
        title: "Perkirakan warna harganya",
        question:
          'Di halaman ada `<p class="price">$12</p>`, dan ini dua aturan untuknya. Apa warna harganya?',
        options: [
          "Hitam, karena aturan terakhir selalu menang",
          "Hijau, karena class lebih spesifik daripada tag",
          "Bukan keduanya, karena dua aturan itu saling membatalkan",
        ],
        why: "`.price` punya class dan `p` cuma tag, jadi `.price` menang, di mana pun letaknya di file. Ditulis belakangan cuma berpengaruh kalau dua selector sama spesifiknya. Makanya memindahkan aturan ke akhir file sering tidak mengubah apa-apa. `id` di selector lebih spesifik lagi daripada class, jadi kebanyakan orang menghindarinya untuk tampilan",
      },
      {
        title: "Perbaiki aturan yang tidak berefek",
        prompt:
          "Dragon sedang diskon, jadi harganya harus merah tua, `#b00020`. Aturan untuk `.sale` di kode yang sudah ada mencoba itu, tapi harganya tetap abu-abu. Tulis aturan di bawahnya yang berhasil, dan biarkan harga Fish tetap abu-abu. Jangan pakai `!important`, yang membuat sebuah nilai menang dari semua aturan biasa",
        checks: [
          "Harga Dragon masih abu-abu. Ada aturan lain yang lebih spesifik, atau aturanmu tidak memilih harga ini",
          "Warnanya berubah, tapi bukan #b00020",
          "Harga Fish sekarang ikut merah, padahal Fish tidak sedang diskon",
          "Harganya merah, tapi cuma karena !important. Nanti aturan lain untuk warna yang berbeda juga jadi butuh itu",
        ],
        hints: [
          "Warna abu-abunya datang dari aturan pertama. Berapa class di selector-nya?",
          "Selector itu punya dua class, dan .sale cuma satu. Kalau punyamu juga dua, aturanmu menang karena ditulis belakangan",
          "Tulis class kartunya sebelum .sale, dengan spasi di antaranya. Bisa juga .price.sale tanpa spasi, untuk satu elemen yang punya kedua class",
        ],
      },
      {
        title: "Bandingkan dua selector",
        question:
          "Setiap kartu menunjukkan selector dari dua aturan yang mewarnai harga yang sama, sesuai urutannya di file. Aturan mana yang menang?",
        groups: ["Yang atas", "Yang bawah"],
        items: [
          {
            text: "`p`, dan di bawahnya `.price`",
            why: "Yang satu punya class dan yang lain cuma tag. Class menang, di mana pun letaknya di file",
          },
          {
            text: "`.card .price`, dan di bawahnya `.price`",
            why: "Dua class lawan satu, jadi urutannya di file tidak berpengaruh",
          },
          {
            text: "`.price`, dan di bawahnya `.price` lagi",
            why: "Dua-duanya punya satu class, jadi sama spesifiknya. Kalau begitu yang ditulis belakangan menang",
          },
          {
            text: "`.card .sale`, dan di bawahnya `.card p`",
            why: "Dua class lawan satu class dan satu tag, jadi urutannya di file tidak berpengaruh",
          },
          {
            text: "`main div p`, dan di bawahnya `.sale`",
            why: "Tiga tag lawan satu class, dan satu class mengalahkan berapa pun tag",
          },
          {
            text: "`.card p`, dan di bawahnya `.card p`",
            why: "Selector-nya sama, jadi sama spesifiknya. Kalau begitu yang ditulis belakangan menang",
          },
        ],
        hint: "Bandingkan jumlah class-nya dulu. Kalau sama, bandingkan jumlah tag-nya. Kalau itu juga sama, urutannya di file yang menentukan",
      },
      {
        title: "Selalu memakai !important",
        question:
          "Kalau sebuah aturan tidak berefek, rekan setimmu menambahkan `!important`, lalu aturannya berhasil. Dia melakukan itu setiap kali. Apa yang terjadi lama-lama?",
        options: [
          "Halamannya makin lambat dengan setiap `!important`",
          "Tidak ada, karena aturannya tetap berhasil",
          "Aturan baru juga butuh `!important`, dan tidak ada yang tahu kenapa sebuah aturan menang",
        ],
        why: "Nilai dengan `!important` mengalahkan semua aturan biasa. Jadi orang yang nanti mau warna lain juga harus menulis `!important`, dan di antara aturan-aturan itu specificity yang menentukan lagi. Lebih baik cari tahu selector mana yang sekarang menang, lalu tulis yang sama spesifiknya",
      },
    ],
  },
  "one-place": {
    title: "Warna dan font di satu tempat",
    summary:
      "Pakai pewarisan dan variabel untuk mengubah seluruh situs sekaligus",
    blocks: [
      {
        title: "Elemen mewarisi nilai dari elemen di sekelilingnya",
        body: "Kalau kamu mengatur `color` di `body`, teks di semua elemen di dalamnya ikut berwarna begitu. Ini disebut pewarisan (inheritance). Properti untuk teks, seperti `color` dan `font-family`, diwariskan. Properti untuk kotaknya, seperti `padding` dan `border`, tidak.\n\nKamu juga bisa membuat properti sendiri, yaitu variabel CSS. Namanya dimulai dengan dua tanda hubung, dan juga diwariskan. Jadi kalau diatur di `:root`, yaitu elemen `html`, semua elemen di halaman bisa memakainya. Nilainya dibaca dengan `var()`.\n\nDi kode di bawah, `--leaf` diatur satu kali dan judul `h2` memakainya. Kalau `darkgreen` kamu ganti, semua yang memakai `var(--leaf)` ikut berganti warna.",
      },
      {
        title: "Beri tokonya warna",
        prompt:
          "Header, harga, dan tombolnya semua memakai `var(--brand)`, tapi `--brand` belum diatur di mana pun. Di kode yang sudah ada, koma di antara dua selector berarti aturannya berlaku untuk keduanya. Atur `--brand` satu kali untuk seluruh halaman, dengan warna yang kamu suka. Teks di header dan di tombolnya putih, jadi pilih warna yang cukup gelap untuk kontras minimal 4,5",
        checks: [
          "Header-nya belum punya warna latar",
          "Header-nya sudah memakai warnamu, tapi harga atau salah satu tombolnya belum. Atur di elemen yang mengelilingi semuanya",
          "Teks putih di atas warna ini susah dibaca. Kontrasnya di bawah 4,5",
        ],
        hints: [
          "Semua elemen yang memakai variabelnya harus ada di dalam elemen yang mengaturnya",
          "Di langkah bacaan, --leaf diatur di aturan pertama. Aturan itu untuk elemen mana?",
          "Tulis aturan untuk :root, dengan --brand, titik dua, dan warna gelap",
        ],
      },
      {
        title: "Warna dan border di body",
        question:
          "Sebuah halaman cuma berisi judul dan paragraf. Kamu memberi `body` dua baris: `color: teal` dan `border: 1px solid`. Apa yang kamu lihat?",
        options: [
          "Semua teks jadi teal, dan ada satu garis di sekeliling seluruh halaman",
          "Semua teks jadi teal, dan setiap elemen punya garisnya sendiri",
          "Cuma teks yang langsung ada di `body` yang jadi teal, dan ada satu garis di sekeliling seluruh halaman",
        ],
        why: "`color` itu properti untuk teks, jadi judul dan paragrafnya mewarisinya. `border` itu properti untuk kotak, jadi cuma `body` yang mendapatkannya. Kalau border juga diwariskan, setiap judul dan setiap paragraf akan punya garis di sekelilingnya",
      },
      {
        title: "Warna lain di dalam satu kartu",
        prompt:
          "Dragon sedang diskon. Kartunya punya class `sale`, dan di kartu itu harga dan tombolnya harus merah tua. Keduanya sudah memakai `--brand`, jadi cukup satu aturan dengan satu properti. Warna bagian lain tokonya tidak berubah",
        checks: [
          "Tombol dan harga di kartu diskon masih memakai warna tokonya",
          "Tombol dan harga di kartu diskon harus berwarna sama",
          "Warnanya sudah berubah, tapi bukan merah",
          "Harganya susah dibaca di atas latar ini",
          "Bagian lain tokonya ikut berubah warna",
          "Teks putih di atas merah ini susah dibaca. Kontrasnya di bawah 4,5",
        ],
        hints: [
          "Sebuah variabel bisa diatur lagi di elemen yang lebih dalam. Apa yang berubah untuk elemen di dalamnya?",
          "Semua isi kartu diskon mewarisi --brand dari elemen terdekat di sekelilingnya yang mengatur variabel itu",
          "Tulis aturan untuk .sale yang mengisi --brand dengan merah tua seperti #b00020",
        ],
      },
      {
        title: "Buat tombolnya memakai font halaman",
        prompt:
          "Teks di `main` punya font dan ukuran sendiri, tapi tombolnya tidak memakainya. Itu karena browser memberi tombol `font` sendiri. Nilai `inherit` menyuruh sebuah properti memakai nilai dari elemen di sekelilingnya. Buat tombolnya memakai font dan ukuran yang sama dengan teks di atasnya",
        checks: [
          "Teks di tombolnya masih lebih kecil dari teks di atasnya",
          "Ukurannya sudah pas, tapi font tombolnya masih beda",
          "Ukuran judulnya ikut berubah. Yang berubah harusnya cuma tombolnya",
          "Untuk orang yang mengatur teks di browsernya dua kali lebih besar, teks di tombolnya tetap kecil",
        ],
        hints: [
          "Tombol tidak mewarisi font-nya sendiri, karena browser sudah mengatur font untuknya",
          "Kamu tidak perlu mengulang Georgia dan 1.25rem. Nilai mana yang artinya: pakai yang dimiliki elemen di sekelilingnya?",
          "Tulis aturan untuk button yang mengisi font dengan inherit",
        ],
      },
    ],
  },
  "photos-that-fit": {
    title: "Foto yang pas di setiap layar",
    summary: "Buat foto mengecil tanpa mengubah bentuk isinya",
    blocks: [
      {
        title: "Foto bisa lebih lebar dari halaman",
        body: "Tanpa CSS, foto ditampilkan dalam ukuran aslinya. Lebar foto dari kamera sering ribuan piksel, jadi keluar dari layar HP, dan orang harus menggeser ke samping. Dengan `max-width: 100%`, foto tidak pernah lebih lebar dari kotak yang mengelilinginya.\n\n`width` dan `height` di HTML punya tugas lain. Keduanya memberi tahu browser bentuk fotonya sebelum file-nya sampai, jadi browser bisa menyisakan ruangnya. Tanpa itu, teksnya bergeser turun waktu fotonya muncul, padahal orang baru mulai membaca.\n\nDi kode di bawah, fotonya selebar 1200 piksel dan setinggi 900, jadi browser tahu bentuknya 4 banding 3.",
      },
      {
        title: "Buat foto yang besar jadi muat",
        prompt:
          "Lebar foto ini 1600 piksel, jadi keluar dari halaman. Tulis aturan untuk semua foto: tidak pernah lebih lebar dari kotaknya, dan bentuk layangannya tidak berubah. HTML-nya juga mengatur tinggi 1200, dan itu tetap sama kalau cuma lebarnya yang mengecil. Dengan `height: auto`, tingginya mengikuti lebarnya",
        checks: [
          "Fotonya masih keluar dari halaman",
          "Di laptop ada ruang untuk foto yang jauh lebih besar. Lebar yang tetap cuma pas untuk satu layar",
          "Fotonya sudah muat, tapi layangannya kelihatan gepeng, karena tingginya tidak ikut mengecil bersama lebarnya",
        ],
        hints: [
          "Ada dua hal yang harus berubah: selebar apa fotonya boleh jadi, dan bagaimana tingginya setelah itu",
          "Properti mana dari langkah bacaan yang menjaga foto tetap di dalam kotaknya? Lalu bagaimana supaya tingginya ikut?",
          "Tulis aturan untuk img dengan max-width 100% dan height auto",
        ],
      },
      {
        title: "Kotak yang terlalu lebar untuk halaman",
        question:
          "Kotak ini harusnya persis selebar halaman, tapi di HP keluar sedikit di sebelah kanan. Kenapa?",
        options: [
          "`100%` itu lebar layar, bukan lebar halaman",
          "`width` cuma untuk isinya, dan padding-nya ditambahkan ke situ",
          "Padding-nya mendorong seluruh halaman ke kanan",
        ],
        why: "Di halaman selebar 320 piksel, isinya selebar 320. Padding menambah 16 piksel di setiap sisi, jadi lebar kotaknya 320 + 32 = 352. Dengan `box-sizing: border-box`, lebarnya sudah termasuk padding dan border, jadi kotaknya tetap 320. Banyak situs mengatur itu untuk semua elemen, dengan `* { box-sizing: border-box; }`. Tanda `*` memilih semua elemen",
      },
      {
        title: "Beri semua foto bentuk yang sama",
        body: "Bentuk foto sering berbeda-beda, dan di sebuah daftar itu kelihatan berantakan. `aspect-ratio` mengatur bentuk kotaknya: `4 / 3` artinya lebar 4 dan tinggi 3, dan `1` artinya persegi. Ini cuma berefek dengan `height: auto`, karena kalau tidak, tinggi dari HTML yang dipakai.\n\nFoto yang bentuknya lain ditarik atau digencet supaya memenuhi kotak itu. Dengan `object-fit: cover`, bentuk isinya tetap. Fotonya jadi cukup besar untuk memenuhi kotak, dan yang berlebih dipotong browser.\n\nJadi kode di bawah membuat setiap `.portrait` selebar elemen di sekelilingnya, dan persegi. Wajahnya tidak gepeng, tapi pinggiran fotonya bisa terpotong.",
      },
      {
        title: "Dua foto dengan bentuk berbeda",
        prompt:
          "Satu foto ini melebar dan yang satunya memanjang ke atas. Buat keduanya selebar kartunya, dengan bentuk `4 / 3`. Layangannya tidak boleh kelihatan tertarik atau gepeng, tapi sebagian fotonya boleh terpotong",
        checks: [
          "Belum semua foto selebar kartunya",
          "Belum semua foto berbentuk 4 / 3, yaitu lebar 4 dan tinggi 3",
          "Layangan ungunya kelihatan gepeng, karena bentuk fotonya beda dari kotaknya",
        ],
        hints: [
          "Pikirkan empat hal: lebarnya, tingginya, bentuknya, dan apa yang terjadi pada foto yang bentuknya lain",
          "Aturan untuk .portrait di langkah bacaan terakhir punya empat properti yang sama. Nilai mana yang beda di sini?",
          "Tulis aturan untuk img dengan width 100%, height auto, aspect-ratio 4 / 3, dan object-fit cover",
        ],
      },
    ],
  },
  "rows-and-columns": {
    title: "Baris dan kolom dengan grid",
    summary: "Sejajarkan isi halaman ke samping dan ke bawah",
    blocks: [
      {
        title: "Grid membagi kotak jadi kolom",
        body: "Flex menaruh isi kotak di satu jajaran. Dengan `display: grid` kamu membuat baris dan kolom, jadi isinya juga sejajar dengan yang ada di bawahnya. Seperti flex, ini diatur di elemen yang mengelilinginya.\n\n`grid-template-columns` berisi lebar setiap kolom. Satuan `fr` adalah satu bagian dari ruang yang ada. `1fr 1fr` membuat dua kolom yang masing-masing dapat satu bagian, jadi sama lebar. Di `2fr 1fr`, kolom pertama dapat dua dari tiga bagian, jadi dua kali selebar kolom kedua.\n\nDi kode di bawah, dua elemen pertama di `.menu-card` jadi baris pertama, dua berikutnya jadi baris kedua, dan seterusnya. `gap` adalah jarak di antara kolom dan di antara baris.",
      },
      {
        title: "Tampilkan enam layangan di tiga kolom",
        prompt:
          "Enam layangannya tersusun ke bawah. Tampilkan dalam tiga kolom yang sama lebar, jadi ada dua baris berisi tiga. Beri jarak sekitar `1rem` di antara kolom dan di antara baris",
        checks: [
          "Tiga layangan pertama belum bersebelahan",
          "Layangan keempat harus memulai baris baru, tepat di bawah layangan pertama",
          "Lebar kolomnya belum sama",
          "Jarak di antara layangannya kurang. Lihat juga jarak di antara barisnya",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Kolomnya diatur di elemen yang mengelilingi semua layangan, bukan di layangannya",
          "Kode di langkah bacaan membuat dua kolom yang sama lebar. Apa yang kamu tambahkan untuk kolom ketiga?",
          "Tulis aturan untuk .kites dengan display grid, grid-template-columns 1fr 1fr 1fr, dan gap 1rem",
        ],
      },
      {
        title: "Hitung lebar sebuah kolom",
        question:
          "Sebuah kotak lebarnya 800px, tanpa gap. Kolomnya `grid-template-columns: 200px 1fr 2fr`. Berapa lebar kolom terakhir?",
        options: ["533px", "600px", "400px"],
        why: "Kolom 200px diambil dulu, jadi sisanya 800 - 200 = 600px. `1fr` dan `2fr` itu tiga bagian, dan setiap bagian 600 / 3 = 200px. Kolom terakhir dapat dua bagian, jadi 400px. Hasil 533px muncul kalau seluruh 800px dibagi tiga, padahal `fr` cuma membagi sisanya",
      },
      {
        title: "Foto yang dua kali selebar teksnya",
        prompt:
          "Taruh foto Dragon di sebelah judul dan teksnya, dengan foto di kiri. Kolom fotonya dua kali selebar kolom teksnya, dan ada jarak `1rem` di antaranya",
        checks: [
          "Foto dan teksnya belum bersebelahan",
          "Kolom fotonya belum dua kali selebar kolom teksnya",
          "Teksnya menempel di foto",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Kamu butuh dua kolom. Masing-masing dapat berapa bagian?",
          "Lihat HTML-nya. Elemen mana yang langsung menampung foto dan div berisi teksnya?",
          "Tulis aturan untuk .kite dengan display grid, grid-template-columns 2fr 1fr, dan gap 1rem",
        ],
      },
      {
        title: "Judul di atas kedua kolom",
        prompt:
          "Judulnya sekarang langsung ada di dalam grid, jadi cuma dapat kolom pertama, dan foto serta teksnya bergeser. Buat judulnya memenuhi kedua kolom, dengan foto dan teks di bawahnya. `grid-column` menyebut di garis mana sebuah elemen mulai dan berakhir. Garisnya dihitung dari kiri, mulai dari 1, dan `-1` adalah garis terakhir. Jadi `1 / -1` artinya dari garis pertama sampai garis terakhir",
        checks: [
          "Judulnya masih cuma ada di satu kolom",
          "Foto dan teksnya harus bersebelahan, di bawah judul",
        ],
        hints: [
          "Kali ini kamu mengatur satu elemen di dalam grid. Grid-nya sendiri tidak perlu diubah",
          "Dua kolom punya tiga garis: di kiri, di antara keduanya, dan di kanan. Judulnya mulai di mana, dan berakhir di mana?",
          "Tulis aturan untuk h1 yang mengisi grid-column dengan 1 / -1",
        ],
      },
    ],
  },
  "as-many-as-fit": {
    title: "Kolom sebanyak yang muat",
    summary: "Tulis satu aturan grid yang pas di HP dan di laptop",
    blocks: [
      {
        title: "Browser bisa menghitung jumlah kolomnya",
        body: "Tiga kolom kelihatan bagus di laptop, tapi di HP jadi terlalu sempit. Jadi yang kamu sebutkan ke browser bukan jumlah kolomnya, tapi lebar minimal satu kolom.\n\n`minmax(12rem, 1fr)` adalah kolom yang lebarnya minimal `12rem` dan dapat satu bagian dari sisa ruangnya. `repeat(auto-fit, ...)` membuat kolom seperti itu sebanyak yang muat bersebelahan.\n\nBiasanya `12rem` itu 12 × 16 = 192 piksel. Di kotak selebar 600 piksel tanpa gap, muat tiga kolom, karena 3 × 192 = 576. Sisa 24 piksel dibagi rata, jadi setiap kolom selebar 200. Di kotak selebar 320 piksel cuma muat satu.",
      },
      {
        title: "Galeri untuk setiap layar",
        prompt:
          "Biarkan browser menghitung berapa layangan yang muat bersebelahan. Lebar setiap kolom minimal `14rem`, kolom-kolomnya berbagi sisa ruang, dan gap-nya `1rem`. Geser pinggir layarnya untuk melihat jumlah kolomnya berubah",
        checks: [
          "Ada yang keluar dari halaman",
          "Di layar lebar, tiga layangan harus muat bersebelahan",
          "Di HP cuma ada tempat untuk satu, jadi layangannya harus tersusun ke bawah",
          "Di layar yang lebarnya di antara keduanya, dua layangan harus muat bersebelahan",
          "Layangannya saling menempel",
        ],
        hints: [
          "Kamu tidak menulis ada berapa kolomnya. Apa yang kamu sebutkan ke browser soal satu kolom?",
          "Aturan untuk kue di langkah bacaan juga begitu. Lebar minimalnya beda di sini, dan ada gap-nya",
          "Tulis aturan untuk .kites dengan display grid, grid-template-columns repeat(auto-fit, minmax(14rem, 1fr)), dan gap 1rem",
        ],
      },
      {
        title: "Galeri dengan teks yang lebih besar",
        question:
          "Di laptop, tiga kolom dengan lebar minimal `14rem` muat bersebelahan. Seseorang membuat teks di browsernya dua kali lebih besar. Apa yang terjadi dengan kolomnya?",
        options: [
          "Yang bersebelahan jadi lebih sedikit, karena `14rem` sekarang dua kali lebih lebar",
          "Tetap tiga, dan namanya terpotong",
          "Yang bersebelahan jadi lebih banyak, karena fotonya mengecil",
        ],
        why: "`rem` mengikuti ukuran teks. `14rem` biasanya 14 × 16 = 224 piksel, dan dengan teks yang dua kali lebih besar jadi 14 × 32 = 448. Jadi kolom yang muat lebih sedikit, tapi masing-masing cukup lebar untuk nama yang membesar. Kalau lebar minimalnya dalam `px`, kolomnya tetap tiga dan namanya hampir tidak muat",
      },
      {
        title: "Kolom yang lebih lebar dari HP",
        prompt:
          "Lebar minimal kolom ini `24rem`, yaitu 384 piksel, padahal banyak HP lebih sempit dari itu. Jadi di sana layangannya keluar dari layar. Dengan teks yang lebih besar, kolom yang lebih kecil pun begitu. Ubah kolomnya supaya lebar minimalnya `24rem`, tapi tidak pernah lebih dari lebar kotak yang mengelilinginya. `min(100%, 24rem)` memberi yang lebih kecil dari dua nilainya",
        checks: [
          "Layangannya keluar dari halaman",
          "Di layar lebar, dua layangan harus muat bersebelahan",
          "Di layar lebar, kolomnya sekarang lebih sempit dari 24rem",
          "Dengan teks yang lebih besar di HP, layangannya keluar lagi",
        ],
        hints: [
          "Lihat kolom di kode yang sudah ada. Nilai mana yang terlalu besar untuk HP?",
          "Nilai pertama di minmax adalah lebar minimalnya. Apa yang harus ditulis di situ supaya jadi lebih kecil kalau kotaknya sempit?",
          "Tulis aturan untuk .kites dengan kolom yang sama, tapi dengan minmax(min(100%, 24rem), 1fr)",
        ],
      },
      {
        title: "Satu jajaran atau baris dan kolom",
        question: "Apa yang akan kamu pakai untuk masing-masing ini?",
        groups: ["Flexbox", "Grid"],
        items: [
          {
            text: "Tag di bawah cerita, seperti angin, kertas, dan festival, masing-masing selebar katanya",
            why: "Tag cuma perlu saling menyusul. Kalau sejajar dengan yang di bawahnya, ada ruang kosong yang besar di antara kata yang pendek",
          },
          {
            text: "Empat puluh foto yang sejajar ke samping dan ke bawah",
            why: "Fotonya harus sejajar ke dua arah, jadi setiap baris butuh kolom yang sama",
          },
          {
            text: "Logo di satu ujung header dan menunya di ujung lain",
            why: "Ini satu jajaran berisi dua hal, dan sisa ruangnya ada di antara keduanya",
          },
          {
            text: "Kalender sebulan, dengan nama hari di atasnya",
            why: "Setiap Senin harus tepat di bawah Senin sebelumnya, jadi setiap baris butuh kolom yang sama",
          },
          {
            text: "Ikon dan sebuah kata yang bersebelahan di tombol",
            why: "Ini satu jajaran berisi dua hal, dan di bawahnya tidak ada yang harus sejajar dengannya",
          },
          {
            text: "Kartu harga yang semuanya sama lebar, juga kalau baris terakhirnya tidak penuh",
            why: "Kartu di baris terakhir harus tetap selebar kartu di atasnya, jadi butuh kolom yang sama",
          },
        ],
        hint: "Apakah isi baris kedua harus sejajar dengan isi baris pertama?",
      },
    ],
  },
  "more-room": {
    title: "Susunan lain di layar lebar",
    summary:
      "Pakai media query untuk mengubah halaman kalau ruangnya lebih luas",
    blocks: [
      {
        title: "Media query mengecek lebar layar",
        body: "Kadang sebuah halaman butuh susunan yang beda di layar lebar, misalnya dua bagian yang bersebelahan, bukan tersusun ke bawah. Untuk itu ada media query. Aturan di dalam `@media (width >= 45rem)` cuma berlaku kalau lebar layarnya minimal `45rem`, yang biasanya 45 × 16 = 720 piksel.\n\nTulis aturan untuk HP dulu. Kerjanya sedikit, karena elemen memang sudah tersusun ke bawah dengan sendirinya. Setelah itu, taruh cuma yang berubah di layar lebar di dalam media query.\n\nDi kode di bawah, `.recipe` dapat dua kolom mulai dari `45rem`. Di layar yang lebih sempit, browser mengabaikan aturan itu, jadi bagian-bagiannya tetap tersusun ke bawah.",
      },
      {
        title: "Pindahkan menunya ke kiri",
        prompt:
          "Di HP menunya ada di atas teks, dan itu tidak perlu diubah. Di layar selebar `45rem` atau lebih, taruh menunya di kiri dalam kolom selebar `12rem`, dan beri teksnya sisa lebarnya",
        checks: [
          "Di layar lebar, menunya belum bersebelahan dengan teksnya",
          "Di HP menunya ada di sebelah teks, jadi ruang untuk membaca terlalu sempit. Di sana menunya harus di atas teks",
          "Berubahnya terlalu awal. Di 640px, yaitu 40rem, menunya masih harus di atas teksnya",
          "Berubahnya terlambat. Layar selebar 740px sudah lebih lebar dari 45rem",
          "Kolom menunya terlalu lebar. Harusnya sekitar 12rem",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Di HP halamannya sudah benar, jadi kamu cuma menulis yang berubah di layar lebar",
          "Kamu butuh aturan di dalam media query. Elemen mana yang langsung menampung menu dan teksnya?",
          "Tulis @media (width >= 45rem), dan di dalamnya aturan untuk elemen yang mengelilingi keduanya, dengan display grid dan kolom 12rem 1fr",
        ],
      },
      {
        title: "Pilih di lebar berapa susunannya berubah",
        question:
          "Bagaimana cara mencari tahu di lebar berapa sebuah susunan harus berubah, seperti `45rem` di soal sebelumnya?",
        options: [
          "Cari ukuran layar HP dan tablet yang paling laku",
          "Lebarkan jendelanya pelan-pelan, dan lihat kapan ruangnya cukup untuk susunan yang baru",
          "Selalu pakai tiga lebar yang sama, untuk HP, tablet, dan laptop",
        ],
        why: "Ukuran HP dan tablet macam-macam, selalu ada yang baru, dan jendela di laptop bisa selebar apa saja. Jadi daftar perangkat tidak pernah lengkap. Tapi kamu tahu isi halamanmu sendiri: menunya butuh sekitar `12rem`, dan teks di sebelahnya butuh ruang yang cukup supaya enak dibaca. Lebar yang memuat keduanya itulah yang tepat",
      },
      {
        title: "Tombol yang lebar di HP",
        prompt:
          "Di HP, tombol pesannya harus selebar halaman, supaya gampang ditekan dengan jempol kiri maupun kanan. Di layar selebar `40rem` atau lebih, lebarnya cukup selebar tulisannya. Untuk itu, `width` punya nilai `auto`",
        checks: [
          "Di HP, tombolnya belum selebar halaman",
          "Berubahnya terlalu awal. Layar selebar 600px lebih sempit dari 40rem, jadi tombolnya masih harus selebar halaman",
          "Di layar yang lebih lebar dari 40rem, tombolnya masih selebar halaman. Aturanmu yang mana yang ditulis terakhir?",
          "Di layar lebar, tombolnya masih selebar halaman. Aturanmu yang mana yang ditulis terakhir?",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Kamu butuh dua aturan untuk tombolnya: satu untuk semua layar, dan satu cuma untuk layar lebar",
          "Media query tidak membuat selector jadi lebih spesifik. Jadi dari dua aturan itu, yang ditulis belakangan yang menang",
          "Tulis dulu aturan untuk button dengan width 100%. Di bawahnya tulis @media (width >= 40rem), dan di dalamnya aturan untuk button dengan width auto",
        ],
      },
      {
        title: "Menyembunyikan jam buka di HP",
        question:
          "Ruang di HP sempit, jadi rekan setimmu menyembunyikan jam bukanya di sana dengan `display: none`. Apa jawabanmu?",
        options: [
          "Tidak masalah, karena yang membutuhkannya bisa membuka halamannya di laptop",
          "Tidak masalah, karena screen reader tetap membacakannya",
          "Jangan. Pendekkan atau pindahkan saja, karena orang yang sedang di jalan juga membutuhkannya",
        ],
        why: "Orang di jalan mencari jam buka lewat HP, dan belum tentu punya laptop. Dengan `display: none`, teksnya hilang untuk semua orang di layar itu, juga untuk screen reader. Kalau sesuatu memang tidak dibutuhkan di HP, tanyakan juga apakah di laptop perlu ada",
      },
    ],
  },
  "ask-the-box": {
    title: "Mengubah kartu menurut lebar kotaknya",
    summary:
      "Pakai container query untuk kartu yang dipakai di beberapa tempat",
    blocks: [
      {
        title: "Container query mengecek lebar sebuah kotak",
        body: "Kartu yang sama bisa dipakai di tengah halaman dan di kolom sempit di sebelahnya. `@media` tidak bisa membedakan keduanya, karena yang dilihat cuma layarnya, dan layar itu sama untuk kedua kartu.\n\n`@container` melihat lebar sebuah kotak di sekeliling elemennya. Ini disebut container query. Kamu harus menyebut dulu kotak mana yang boleh diukur, dengan `container-type: inline-size`. `inline-size` adalah ukuran ke arah jalannya teks, jadi biasanya itu lebarnya.\n\nDi kode di bawah, `.place` adalah kotak di sekeliling kuenya. Kalau lebar kotak itu minimal `20rem`, bagian-bagian `.cake` jadi bersebelahan. Di kotak yang lebih sempit, tetap tersusun ke bawah.",
      },
      {
        title: "Dua kartu di kotak yang beda lebarnya",
        prompt:
          "Dragon ada di kolom yang lebar dan Fish di kolom yang sempit. Kotak di sekeliling kartunya adalah `main` dan `aside`, elemen untuk hal di samping isi utama. Keduanya punya class `place`. Kalau lebar kotak di sekeliling sebuah kartu minimal `22rem`, taruh foto dan teks kartu itu bersebelahan. Di kotak yang lebih sempit, keduanya tetap tersusun ke bawah",
        checks: [
          "Ada ruang untuk Dragon, tapi foto dan teksnya masih tersusun ke bawah. Apakah kotak di sekeliling kartunya boleh diukur?",
          "Kolom Fish terlalu sempit untuk foto di sebelah teks, jadi di sana keduanya harus tersusun ke bawah",
          "Di HP kedua kotaknya lebih sempit dari 22rem, jadi foto dan teksnya harus tersusun ke bawah",
          "Kedua kartunya saling bertumpuk",
          "Di layar selebar 600px, kedua kotaknya lebih lebar dari 22rem, jadi di kedua kartu foto dan teksnya harus bersebelahan",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Kamu butuh dua aturan. Yang pertama menyebut kotak mana yang boleh diukur, dan yang kedua menyebut apa yang berubah di kotak yang lebar",
          "Kotak yang diukur adalah .place. Elemen yang berubah adalah .card, yang ada di dalamnya",
          "Beri .place container-type inline-size. Lalu tulis @container (width >= 22rem), dan di dalamnya aturan untuk .card dengan display grid dan dua kolom",
        ],
      },
      {
        title: "Container query yang tidak pernah berefek",
        question:
          "Seseorang menulis ini, dan cuma `.card` yang punya `container-type`. Kartunya tidak pernah berubah, selebar apa pun kartunya. Kenapa?",
        options: [
          "Kartu tidak bisa mengikuti lebarnya sendiri, cuma lebar kotak di sekelilingnya",
          "Kotak cuma bisa diukur kalau juga punya `height`",
          "`display: flex` cuma jalan di dalam `@media`, karena bergantung pada layar",
        ],
        why: "`@container` mencari kotak di sekeliling kartu yang punya `container-type`, dan di sini tidak ada. Kalau sebuah elemen bisa mengikuti lebarnya sendiri, perubahannya bisa membuat elemen itu menyempit lagi, lalu aturannya tidak berlaku lagi. Jadi taruh `container-type` di elemen yang mengelilingi kartunya",
      },
      {
        title: "Ukur layarnya atau kotaknya",
        question:
          "Masing-masing ini berubah kalau ruangnya lebih luas. Lebar apa yang sebaiknya menentukan itu?",
        groups: ["Layarnya", "Kotaknya"],
        items: [
          {
            text: "Seluruh halaman dapat kolom kedua di laptop",
            why: "Ini susunan halaman itu sendiri, jadi bergantung pada lebar jendelanya",
          },
          {
            text: "Kolom pencarian yang dipakai di header dan di panel kecil di halaman yang sama",
            why: "Kedua kolom itu kelihatan bersamaan, dan cuma satu yang ruangnya sempit",
          },
          {
            text: "Kalender yang dipasang tim lain di halaman mereka sendiri, di mana saja",
            why: "Kamu tidak tahu seberapa luas ruangnya di halaman itu, jadi kalendernya harus mengikuti tempatnya dipasang",
          },
          {
            text: "Menu utama, yang jadi jajaran di atas kalau ruangnya cukup",
            why: "Menu utama cuma ada satu, dan selalu selebar jendelanya",
          },
          {
            text: "Berita yang besar di halaman depan dan kecil di daftar di sebelahnya",
            why: "Yang besar dan yang kecil ada di jendela yang sama, jadi lebar jendelanya sama untuk keduanya",
          },
        ],
        hint: "Apakah hal yang sama bisa lebar di satu tempat dan sempit di tempat lain, di saat yang sama?",
      },
    ],
  },
  "order-you-hear": {
    title: "Urutan di layar dan di HTML",
    summary:
      "Buat halaman tetap masuk akal untuk orang yang memakai keyboard atau screen reader",
    blocks: [
      {
        title: "CSS cuma mengubah urutan di layar",
        body: "CSS bisa menampilkan elemen dengan urutan yang beda dari HTML. `order` memajukan atau memundurkan sebuah elemen di kotak flex atau grid, dan `flex-direction: row-reverse` membalik sebuah jajaran.\n\nHTML-nya sendiri tidak berubah. Tombol Tab dan screen reader tetap mengikuti urutan di HTML. Jadi orang yang memakai tombol Tab melihat focus, yaitu garis di sekeliling elemen tempatnya berada, melompat dari satu sisi ke sisi lain. Karena itu, urutan yang benar harus ada di HTML.\n\nDi gambar ini, layangannya adalah tiga elemen. Benangnya adalah urutan di HTML, dan Budi mengikutinya dengan screen reader. Ana melihat letaknya di langit, yaitu urutan di layar.",
      },
      {
        title: "Tombol Tab di jajaran yang dibalik",
        question:
          "Di HTML, urutan tombolnya Save, Delete, Back. Dengan `flex-direction: row-reverse`, layarnya menampilkan Back, Delete, Save. Seseorang menekan tombol Tab satu kali. Dia sampai di tombol mana?",
        options: [
          "Back, yang pertama dari kiri",
          "Save, yang terakhir di kanan",
          "Delete, karena di kedua urutan letaknya di tengah",
        ],
        why: "Tombol Tab mengikuti HTML, dan di sana Save yang pertama. Di layar itu tombol yang paling kanan, jadi setiap kali Tab ditekan focus-nya pindah ke kiri. Orang yang sedang zoom di sisi kiri halaman bahkan tidak melihat focus-nya ada di mana",
      },
      {
        title: "Kembalikan nama ke urutan pertama",
        prompt:
          "Elemen dengan `order` yang lebih kecil tampil lebih dulu, dan tanpa itu nilainya `0`. Seseorang memakainya di sini, jadi layarnya menampilkan tombol, lalu harga, lalu nama. Di HTML urutannya sudah masuk akal. Tulis aturan yang membuat layarnya menampilkan urutan itu lagi: nama, harga, tombol",
        checks: [
          "Layarnya belum menampilkan nama, lalu harga, lalu tombol. Apakah aturanmu cukup spesifik untuk menang dari yang di atasnya?",
        ],
        hints: [
          "Tanpa order di CSS, elemennya tampil sesuai urutan HTML. Nilai mana yang sama dengan tidak menulisnya?",
          "Elemen dengan angka yang sama tetap mengikuti urutan HTML. Selector-mu harus sama spesifiknya dengan yang sudah ada",
          "Pakai lagi tiga selector dari kode yang sudah ada, dan beri semuanya order 0",
        ],
      },
      {
        title: "Tulis kartunya dengan urutan yang benar",
        prompt:
          "Kartu untuk layangan baru ini masih kosong. Tulis HTML-nya sesuai urutan orang membacanya: nama `Bird` sebagai judul tingkat 2, lalu paragraf berisi harga `$18`, lalu tombol bertuliskan `Order Bird`. CSS yang sudah ada menjajarkan ketiganya",
        checks: [
          'Belum ada judul tingkat 2 bernama "Bird"',
          'Belum ada tombol bertuliskan "Order Bird"',
          "Harganya belum ada di halaman",
          "Urutannya belum benar. Screen reader harus menyebut nama dulu, lalu harga, lalu tombol",
        ],
        hints: [
          "Kamu butuh tiga elemen. Screen reader membacakannya sesuai urutan kamu menulisnya",
          "Namanya itu judul, harganya teks biasa, dan yang terakhir sesuatu yang ditekan orang",
          "Tulis h2 berisi Bird, p berisi $18, dan button berisi Order Bird",
        ],
      },
      {
        title: "Jelaskan efek order pada tombol bayar",
        question:
          "Di halaman keranjang, HTML-nya berisi total belanja, lalu aturan pengembalian dengan sebuah link di dalamnya, lalu tombol Bayar sekarang. Rekan setimmu mau orang membayar lebih cepat, jadi tombolnya diberi `order: -1`. Sekarang tombolnya ada di paling atas layar. Jelaskan apa yang berubah untuk orang yang memakai keyboard dan untuk orang yang memakai screen reader. Apa yang akan kamu lakukan?",
        sample:
          "Properti order cuma mengubah letaknya di layar. Screen reader tetap membacakan totalnya, lalu semua aturannya, dan baru setelah itu tombolnya. Orang yang memakai keyboard melihat tombolnya di atas dan menekan Tab, tapi malah sampai di link di dalam aturan dulu. Setelah menekan sekali lagi, focus-nya melompat ke atas ke tombol itu, dan itu membingungkan. Kalau orang memang harus bisa membayar dulu, pindahkan tombolnya di HTML. Dengan begitu layar, keyboard, dan screen reader punya urutan yang sama, dan baris order itu tidak diperlukan.",
      },
    ],
  },
  "longer-words": {
    title: "Sisakan ruang untuk teks yang lebih panjang",
    summary:
      "Jaga halaman tetap utuh dengan nama panjang, terjemahan, dan teks yang lebih besar",
    blocks: [
      {
        title: "Tinggi yang tetap terlalu kecil untuk teks yang panjang",
        body: "Kamu mengetes sebuah kartu dengan nama yang pendek, misalnya Ikan. Lalu ada layangan dengan nama yang panjang, halamannya diterjemahkan, atau pengunjung memperbesar teksnya. Teksnya jadi butuh lebih banyak baris.\n\nKotak dengan `height` yang tetap tidak ikut bertambah tinggi, jadi baris tambahannya keluar di bawah atau terpotong. Tanpa `height`, tinggi kotak selalu mengikuti isinya. Kalau kotaknya juga harus punya tinggi tertentu waktu teksnya pendek, pakai `min-height`. Itu tinggi minimalnya, dan kotaknya tetap bertambah tinggi kalau teksnya butuh.\n\nDi gambar ini, papan yang pertama punya `height` yang tetap. Papan yang terakhir punya `min-height`.",
      },
      {
        title: "Kartu yang memotong nama panjang",
        prompt:
          'Kartu ini pas untuk nama yang pendek seperti Fish. Dengan nama "The Great Dragon of the Southern Sea", separuh namanya hilang, karena `overflow: hidden` menyembunyikan semua yang tidak muat di kotaknya. Buat kartunya bertambah tinggi mengikuti teksnya, apa pun namanya. Dengan nama yang pendek, tingginya tetap harus minimal `6rem`',
        checks: [
          "Nama yang panjang tidak muat di kartunya. Ada kata yang terpotong, atau keluar dari kartu",
          "Nama ini sudah muat, tapi yang lebih panjang lagi masih terpotong. Tidak ada tinggi tetap yang pas untuk semua nama",
          "Dengan nama yang pendek, tinggi kartunya sekarang kurang dari 6rem",
          "Teks kartunya menutupi teks di bawahnya",
          "Kartunya sekarang lebih lebar dari HP",
        ],
        hints: [
          "Satu properti di kode yang sudah ada membuat kartunya tidak bisa bertambah tinggi. Yang mana?",
          "Nilai auto membuat tingginya mengikuti isinya lagi. Properti mana yang mengatur tinggi minimalnya?",
          "Tulis aturan untuk .card dengan height auto dan min-height 6rem",
        ],
      },
      {
        title: "Alamat tanpa spasi",
        prompt:
          "Di HP, alamat email ini keluar dari halaman. Biasanya browser cuma pindah baris di spasi atau tanda hubung, dan alamat ini tidak punya keduanya. Properti `overflow-wrap` biasanya bernilai `normal`. Dengan `anywhere`, browser boleh memotong kata di mana saja kalau tidak ada cara lain supaya muat. Buat alamatnya muat, dan pastikan semuanya tetap bisa dibaca",
        checks: [
          "Alamatnya tidak ada lagi di halaman",
          "Alamatnya masih keluar dari halaman",
          "Sebagian alamatnya tersembunyi, atau orang harus menggeser ke samping untuk membacanya",
          "Alamatnya sudah muat, tapi hurufnya terlalu kecil untuk dibaca",
          "Dengan teks yang lebih besar, alamatnya keluar lagi",
        ],
        hints: [
          "Kamu cuma butuh satu properti, dan nama serta nilainya ada di soal",
          "Lihat HTML-nya. Elemen mana yang berisi alamat itu?",
          "Tulis aturan untuk p yang mengisi overflow-wrap dengan anywhere",
        ],
      },
      {
        title: "Halaman yang dibaca dari kanan ke kiri",
        body: "Bahasa Arab dan Ibrani dibaca dari kanan ke kiri, jadi barisnya mulai di kanan. Halaman berbahasa Arab dicerminkan: yang di halaman Indonesia ada di kiri, di sana ada di kanan. Kalau CSS-mu berisi `margin-left`, harus ada yang mengubahnya untuk halaman Arab.\n\nCSS juga punya nama yang mengikuti arah teks. `start` adalah sisi tempat baris mulai, dan `end` adalah sisi tempat baris berakhir. `inline` artinya di sepanjang baris, dan `block` artinya dari satu baris ke baris berikutnya.\n\nDi kode di bawah, `margin-inline-start: 2rem` adalah ruang di kiri untuk bahasa Indonesia dan di kanan untuk bahasa Arab. `text-align: start` merapatkan teks ke sisi tempat baris mulai.",
      },
      {
        title: "Garis di awal sebuah catatan",
        prompt:
          "Beri catatannya garis di sisi tempat teksnya mulai, dengan `border-inline-start` dan nilai `4px solid teal`. Beri ruang `1rem` di antara garis dan teksnya. Di bahasa Inggris garisnya ada di kiri, dan di versi bahasa Arab garisnya harus di kanan tanpa aturan lain",
        checks: [
          "Belum ada garis di awal catatannya",
          "Teksnya menempel di garisnya",
          "Garisnya harusnya cuma di sisi tempat teksnya mulai, bukan di sekeliling catatannya",
          "Di versi yang dibaca dari kanan ke kiri, garisnya ada di sisi tempat teksnya berakhir",
          "Di versi yang dibaca dari kanan ke kiri, ruangnya ada di sisi yang salah",
        ],
        hints: [
          "Kamu butuh dua properti: satu untuk garisnya, dan satu untuk ruang di antara garis dan teksnya",
          "Ruangnya ada di antara isi dan border. Itu padding atau margin? Dan di sisi mana?",
          "Tulis aturan untuk .note dengan border-inline-start 4px solid teal dan padding-inline-start 1rem",
        ],
      },
    ],
  },
  "stay-in-view": {
    title: "Header yang tetap di layar",
    summary: "Pakai sticky tanpa menutupi teksnya",
    blocks: [
      {
        title: "Beda sticky dan fixed",
        body: "Elemen dengan `position: sticky` ikut bergulir bersama halaman sampai menyentuh sebuah tepi layar. Setelah itu elemennya bertahan di sana, selama elemen yang mengelilinginya masih ada di layar. Kamu harus menyebut tepi yang mana, misalnya dengan `top: 0` atau `bottom: 0`.\n\nElemen dengan `position: fixed` selalu ada di tempat yang sama di layar. Bedanya ada di ruangnya di halaman. Elemen sticky tetap punya ruangnya sendiri. Elemen fixed tidak, jadi isi halaman yang lain naik dan sebagian tertutup.\n\nDi kode di bawah, `.day` misalnya tanggal di atas daftar pesan. Tanggalnya bertahan di atas selama kamu scroll pesan-pesan hari itu.",
      },
      {
        title: "Menu yang tetap kelihatan waktu scroll",
        prompt:
          "Kalau halaman ini di-scroll, header dengan menunya hilang. Buat header-nya tetap di bagian atas layar selama orang scroll. Di awal halaman, header itu tidak boleh menutupi judul di bawahnya",
        checks: [
          "Header-nya hilang waktu di-scroll",
          "Sebelum di-scroll, header-nya sudah menutupi judul halamannya",
          "Header-nya memakan sebagian besar layar",
          "Waktu di-scroll, teksnya lewat di atas header",
          "Waktu di-scroll, teksnya kelihatan tembus di balik header",
        ],
        hints: [
          "Header-nya harus tetap punya ruangnya sendiri di halaman. Dari dua jenis position, mana yang begitu?",
          "Kamu butuh dua properti: satu untuk jenis position-nya, dan satu untuk tepi tempatnya bertahan",
          "Tulis aturan untuk .top dengan position sticky dan top 0",
        ],
      },
      {
        title: "Header sticky yang tetap ikut hilang",
        question:
          "Seseorang cuma menulis `position: sticky` di aturan untuk header. Header-nya masih ikut hilang bersama isi halaman yang lain. Apa yang kurang?",
        options: [
          "`background`, supaya browser tahu bagian mana yang harus bertahan",
          "`height` yang tetap, supaya browser tahu berapa ruang yang disisakan",
          "Tepi tempatnya harus bertahan, misalnya `top: 0`",
        ],
        why: "Elemen sticky bertahan waktu menyentuh tepi yang kamu sebut. Tanpa `top` atau `bottom`, tidak ada tepi untuk halaman yang di-scroll ke atas dan ke bawah, jadi elemennya tidak pernah berhenti. Browser tidak menampilkan error untuk itu. `background` memang berguna, karena tanpa itu teksnya kelihatan tembus di balik header, tapi tidak membuatnya bertahan",
      },
      {
        title: "Judul yang tersembunyi di balik header",
        prompt:
          'Tekan Care di header. Link itu melompat ke judul "Taking care of it", tapi judulnya malah ada di balik header. `scroll-padding-top` di elemen `html` memberi tahu browser berapa ruang yang harus dikosongkan di atas waktu melompat ke suatu tempat. Tinggi header-nya sekitar `3.5rem`. Pastikan judulnya kelihatan di bawah header, juga dengan teks yang lebih besar',
        checks: [
          "Setelah melompat, judulnya masih tersembunyi di balik header",
          "Setelah melompat, judulnya terlalu jauh di bawah, karena ruang yang dikosongkan terlalu banyak",
          "Judulnya kelihatan, tapi header-nya tidak bertahan di layar lagi, jadi orang kehilangan menunya",
          "Dengan teks yang lebih besar, header-nya lebih tinggi, dan judulnya tersembunyi lagi di baliknya",
        ],
        hints: [
          "Berapa ruang yang dipakai header di bagian atas layar? Paling sedikit sebanyak itu yang harus dikosongkan",
          "Kosongkan sedikit lebih banyak dari yang dibutuhkan header. Satuan mana yang ikut membesar bersama teksnya?",
          "Tulis aturan untuk html yang mengisi scroll-padding-top dengan sekitar 4.5rem",
        ],
      },
      {
        title: "Header yang tinggi di layar kecil",
        question:
          "Sebuah header selalu ada di bagian atas layar. Isinya logo, kolom pencarian, dan dua baris link. Seseorang memegang HP-nya melintang dan mengatur teksnya lebih besar. Apa yang terjadi?",
        options: [
          "Tidak ada yang istimewa, karena tinggi header sama di setiap layar",
          "Header-nya memakai sebagian besar layar, jadi hampir tidak ada ruang untuk membaca",
          "Browser menyembunyikan header itu sendiri kalau ruangnya sempit",
        ],
        why: "Layar HP yang dipegang melintang itu pendek, dan teks yang lebih besar membuat header-nya lebih tinggi. Karena header-nya bertahan di sana, ruang itu terpakai terus. Buat header seperti itu cukup satu baris yang rendah, atau buat sticky cuma di layar yang cukup tinggi, dengan `@media (height >= 30rem)`",
      },
    ],
  },
  "where-am-i": {
    title: "Focus, hover, dan link yang gampang ditekan",
    summary: "Bantu orang yang memakai keyboard atau jempol",
    blocks: [
      {
        title: "Focus menunjukkan posisi keyboard",
        body: "Orang yang tidak memakai mouse berpindah dari link ke link dengan tombol Tab. Browser menggambar garis di sekeliling elemen tempatnya berada. Elemen itu sedang punya focus, dan garisnya disebut outline. Kalau garis itu dihapus, dia tidak bisa melihat posisinya.\n\nDi CSS kamu bisa mengatur dua keadaan. `:hover` berlaku waktu mouse ada di atas elemen. `:focus-visible` berlaku waktu elemen punya focus dan orang perlu melihatnya, misalnya dengan tombol Tab. Jari di HP tidak bisa hover, jadi hal penting tidak boleh bergantung pada `:hover` saja.\n\nKode di bawah menghapus garis bawah link waktu mouse ada di atasnya. Dengan tombol Tab, link itu dapat outline biru tua setebal 3 piksel.",
      },
      {
        title: "Kembalikan outline untuk focus",
        prompt:
          "Seseorang menghapus outline semua link dan tombol dengan `outline: none`. Klik halamannya lalu tekan Tab, dan kamu tidak bisa melihat posisimu. Beri link dan tombol outline lagi, tapi cuma waktu keyboard ada di sana. Tebalnya minimal `2px`, dengan warna yang menonjol di atas putih",
        checks: [
          "Waktu keyboard ada di sebuah link, tidak ada yang menunjukkannya",
          "Link-nya sudah punya outline, tapi waktu keyboard ada di tombolnya, tidak ada yang menunjukkannya",
          "Garisnya selalu ada, jadi tidak menunjukkan di mana posisi keyboard",
          "Outline-nya tipis sekali, jadi gampang tidak kelihatan",
          "Warna outline-nya terlalu mirip dengan putih di sekelilingnya",
        ],
        hints: [
          "Outline-nya cuma boleh muncul di keadaan tertentu. Bagian selector mana yang menyebut itu?",
          "Di langkah bacaan cuma link yang dapat outline. Untuk link dan tombol di satu aturan, beri koma di antara dua selector-nya",
          "Tulis aturan untuk a:focus-visible, button:focus-visible dengan outline 3px solid dan warna gelap",
        ],
      },
      {
        title: "Harga yang cuma muncul waktu hover",
        question:
          "Sebuah halaman foto menampilkan harga layangan cuma waktu mouse ada di atas fotonya. Siapa yang mungkin tidak pernah melihat harganya?",
        options: [
          "Tidak ada, karena di HP harganya muncul kalau fotonya ditekan lama",
          "Cuma orang dengan browser lama",
          "Orang yang memakai HP, dan orang yang memakai keyboard",
        ],
        why: "Di HP tidak ada mouse yang bisa berada di atas foto, dan keyboard berpindah dari link ke link tanpa hover. Jadi tampilkan harganya terus. `:hover` tetap boleh dipakai untuk tambahan, misalnya border yang lebih gelap",
      },
      {
        title: "Tampilkan link untuk melewatkan menu",
        prompt:
          "Link pertama di halaman ini membuat orang dengan keyboard bisa melewatkan menu dan langsung ke layangannya. Aturan yang sudah ada menaruhnya `10rem` di atas tepi layar, jadi tidak ada yang melihatnya. Munculkan link itu di layar waktu keyboard ada di sana, dan cuma di saat itu",
        checks: [
          "Waktu keyboard ada di link-nya, link itu masih di atas tepi layar",
          "Letak link-nya sudah benar, tapi tulisannya tidak bisa dibaca",
          "Link-nya sekarang selalu ada di layar. Harusnya cuma muncul waktu keyboard ada di sana",
          "Sekarang tidak ada yang bisa sampai ke link itu, dengan keyboard maupun dengan screen reader",
        ],
        hints: [
          "Kamu butuh aturan untuk link yang sama, yang cuma berlaku waktu link itu punya focus",
          "Di aturan yang sudah ada, top-nya -10rem, jadi letaknya di atas layar. Nilai berapa yang menaruhnya di tepi layar?",
          "Tulis aturan untuk .skip:focus-visible yang mengisi top dengan 0",
        ],
      },
      {
        title: "Buat link kecil lebih gampang ditekan",
        prompt:
          "Link ini menuju halaman 1, 2, dan 3 dari tokonya. Ukurannya kecil sekali, jadi orang di HP sering salah tekan. Buat lebar dan tinggi setiap link minimal `2.75rem`. Link adalah bagian dari baris teks, dan di situ `min-width` dan `min-height` tidak berefek. Dengan `display: inline-grid` keduanya berefek, dan link-nya tetap bersebelahan. `place-items: center` menaruh angkanya di tengah",
        checks: [
          "Link-nya masih terlalu kecil untuk ditekan dengan jempol",
          "Angkanya belum di tengah link-nya",
          "Dengan teks yang lebih besar, angkanya tidak muat di link-nya, atau link-nya keluar dari halaman",
        ],
        hints: [
          "Setiap link butuh lebar minimal dan tinggi minimal. Apa yang harus diubah dulu supaya keduanya berefek?",
          "Kamu butuh empat properti di satu aturan, dan keempatnya disebut di soal",
          "Tulis aturan untuk a dengan display inline-grid, place-items center, dan 2.75rem untuk min-width dan min-height",
        ],
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Perbaiki halaman toko tanaman",
    summary: "Benahi halaman yang cuma pernah dites di satu layar besar",
    blocks: [
      {
        title: "Keluhan pelanggan Dewi",
        body: "Dewi menjual tanaman. Sepupunya membuat situsnya di layar besar, dan di sana tampilannya bagus. Sekarang pelanggan pertama menulis bahwa ada yang tidak beres.\n\nDi HP, halaman sebuah tanaman lebih lebar dari layar, jadi mereka harus menggeser ke samping. Di daftar tanaman, nama yang panjang terpotong. Bilah dengan tombol pesannya menutupi baris terakhir halaman. Dan orang yang memakai keyboard tidak bisa melihat sedang ada di link atau tombol mana.\n\nSepupunya sedang liburan, jadi kamu yang memperbaiki. Pertama kamu buat halaman satu tanaman muat, lalu daftarnya, lalu bilah dan outline-nya. Di akhir, kamu menjawab tiga ide dari sepupunya.",
      },
      {
        title: "Buat halaman satu tanaman muat",
        prompt:
          "Lebar kedua kolomnya tetap, dan fotonya besar sekali. Di HP, foto dan teksnya harus tersusun ke bawah, dan tidak boleh ada yang keluar dari halaman. Di layar selebar `45rem` atau lebih, keduanya harus bersebelahan, di dua kolom yang sama lebar. Tanaman di fotonya tidak boleh kelihatan gepeng",
        checks: [
          "Masih ada yang keluar dari halaman. Lihat kolomnya dan fotonya",
          "Di HP, foto dan teksnya harus tersusun ke bawah",
          "Di layar lebar, foto dan teksnya harus bersebelahan",
          "Kolom foto dan kolom teksnya belum sama lebar",
          "Tanamannya kelihatan gepeng, karena tinggi fotonya tidak mengikuti lebarnya",
          "Berubahnya terlalu awal. Layar selebar 640px baru 40rem",
          "Dengan teks yang lebih besar di HP, ada yang keluar dari halaman",
        ],
        hints: [
          "Ada tiga hal yang harus diubah: fotonya, kolom di HP, dan kolom di layar lebar",
          "Mulai dengan aturan untuk HP, dengan satu kolom. Fotonya butuh lebar yang tidak bisa dilewati, dan tinggi yang mengikutinya",
          "Beri img max-width 100% dan height auto, dan .plant satu kolom. Di dalam @media (width >= 45rem), beri .plant dua kolom 1fr",
        ],
      },
      {
        title: "Buat daftar tanamannya muat",
        prompt:
          "Daftarnya selalu punya tiga kolom, dan tinggi setiap kartu `13rem`, apa pun namanya. Biarkan browser menghitung berapa kartu yang muat bersebelahan, dengan lebar kolom minimal `12rem`. Buat setiap kartu setinggi yang dibutuhkan teksnya, juga untuk tanaman bernama Philodendron xanadu variegata. Di HP dengan teks yang lebih besar juga tidak boleh ada yang keluar",
        checks: [
          "Di HP tanamannya masih bersebelahan, padahal ruangnya terlalu sempit",
          "Di layar lebar, ketiga tanamannya harus muat bersebelahan",
          "Di layar selebar 480px, dua tanaman harus muat bersebelahan",
          "Nama yang panjang terpotong di bagian bawah kartunya",
          "Nama yang lebih panjang lagi masih terpotong. Tinggi kartunya harus mengikuti teksnya",
          "Dengan teks yang lebih besar di HP, ada kolom yang jadi lebih lebar dari layarnya",
          "Ada yang keluar dari halaman",
        ],
        hints: [
          "Kamu butuh dua aturan: satu untuk kolom daftarnya, dan satu untuk tinggi kartunya",
          "Kolom punya lebar minimal, tapi tidak boleh lebih lebar dari kotak di sekelilingnya. Lalu properti mana yang membuat kartunya tidak bisa bertambah tinggi?",
          "Beri .plants kolom repeat(auto-fit, minmax(min(100%, 12rem), 1fr)), dan .card height auto",
        ],
      },
      {
        title: "Perbaiki bilah dan outline-nya",
        prompt:
          "Bilah dengan tombolnya harus tetap di bagian bawah layar selama orang membaca. Di akhir halaman, bilah itu tidak boleh menutupi baris terakhir, juga dengan teks yang lebih besar. Dan orang yang memakai keyboard harus bisa melihat dengan jelas kapan dia ada di link dan kapan di tombol",
        checks: [
          "Selama orang membaca, bilahnya tidak ada di bagian bawah layar",
          "Di akhir halaman, baris soal hari Jumat tersembunyi di balik bilah",
          "Waktu keyboard ada di link atau di tombolnya, itu susah dilihat",
          "Warna outline-nya terlalu mirip dengan warna di sekelilingnya",
          "Dengan teks yang lebih besar, bilahnya lebih tinggi dan menutupi lagi baris soal hari Jumat",
        ],
        hints: [
          "Bilahnya menutupi baris terakhir karena tidak punya ruang sendiri di halaman. Jenis position mana yang tetap punya ruang itu?",
          "bottom: 0 di kode yang sudah ada boleh tetap di sana. Untuk keyboard, lihat apa yang dihapus oleh aturan terakhir yang sudah ada",
          "Beri .bar position sticky. Beri a:focus-visible dan button:focus-visible outline 3px dengan warna gelap",
        ],
      },
      {
        title: "Jawab tiga ide dari sepupunya",
        question:
          "Sepupunya sudah pulang, melihat versimu, dan punya tiga ide. Memberi `!important` ke warnanya, karena ada yang tidak berefek. Memakai `order` supaya tombolnya tampil di atas foto. Dan mengatur semua teks dalam `px`, supaya kelihatan sama untuk semua orang. Untuk setiap ide, jelaskan apa masalahnya dan apa yang sebaiknya dilakukan.",
        sample:
          "Sebuah warna tidak berefek karena ada aturan lain dengan selector yang lebih spesifik, misalnya dua class lawan satu. Tulis selector yang sama spesifiknya dan taruh aturanmu di bawahnya. Dengan !important, aturan berikutnya untuk warna itu juga butuh !important. Properti order cuma memindahkan tombolnya di layar. Untuk orang yang memakai keyboard atau screen reader, tombolnya tetap paling akhir, jadi pindahkan di HTML kalau memang harus duluan. Lalu teks dalam px mengabaikan ukuran yang dipilih orang di browsernya. Ibunya Dewi mengatur teksnya lebih besar, dan dia akan dapat teks yang kecil lagi. Dengan rem, teksnya lebih besar untuk ibunya, dan tetap sama untuk orang yang tidak mengubah apa-apa.",
      },
    ],
  },
}
