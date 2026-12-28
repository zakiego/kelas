import type { LessonTexts } from "@/lessons/all"

type Lessons = LessonTexts["paths"]["html"]["lessons"]

export const htmlBasic: Pick<
  Lessons,
  | "tree"
  | "headings"
  | "link-or-button"
  | "pictures"
  | "forms"
  | "areas"
  | "whole-page"
  | "pick-and-paint"
  | "sizes"
  | "boxes"
  | "in-a-row"
  | "checkpoint-basic"
> = {
  tree: {
    title: "Menyusun halaman dari elemen",
    summary: "Pakai tag untuk memberi tahu setiap teks itu apa",
    blocks: [
      {
        title: "Tag memberi tahu setiap teks itu apa",
        body: "Halaman web adalah file teks yang ditulis dalam HTML, bahasa untuk memberi tahu browser setiap teks itu apa. Caranya dengan tag, yaitu sebuah nama di antara `<` dan `>`. Satu tag ditaruh di awal teksnya, dan satu lagi di akhirnya. Tag penutupnya memakai `/` sebelum nama itu.\n\nKedua tag dan semua yang ada di antaranya disebut elemen. Namanya menunjukkan jenisnya. `h1` adalah judul utama halaman, dan `p` adalah paragraf, yaitu teks biasa.\n\nKode di bawah berisi dua elemen. Browser menampilkan `Sari's cakes` sebagai judul besar, lalu `Fresh every morning` sebagai teks biasa di bawahnya. Tag-nya sendiri tidak ikut tampil di halaman.",
      },
      {
        title: "Beri halamannya judul",
        prompt:
          "Pak Tarno membuat layangan, dan ini halamannya. Isinya masih kosong. Beri judul utama yang bertuliskan `Kites by Pak Tarno`. Selagi kamu mengetik, kamu melihat halamannya, dan di bawahnya ada kata-kata yang diucapkan screen reader. Screen reader adalah program yang membacakan halaman, misalnya untuk orang yang tidak bisa melihatnya",
        checks: [
          'Halamannya belum menampilkan "Kites by Pak Tarno"',
          "Tulisannya sudah ada, tapi masih teks biasa. Screen reader belum menyebutnya judul",
          "Sudah jadi judul, tapi bukan judul utama halaman. Lihat tingkat yang disebut screen reader: belum 1",
        ],
        hints: [
          "Tanpa tag, browser tidak tahu bahwa teks ini judul. Apa yang ditulis sebelum teksnya, dan apa yang sesudahnya?",
          "Lihat kode di langkah bacaan. Tag apa yang mengapit nama toko kuenya?",
          "Mulai dengan <h1>, lalu ketik namanya. Akhiri dengan tag yang sama, tapi dengan garis miring sebelum h1",
        ],
      },
      {
        title: "Elemen bisa berisi elemen lain",
        body: "Di dalam sebuah elemen bisa ada elemen lain. Daftar ditulis dengan `ul`, dan setiap isi daftarnya adalah satu `li` di dalam `ul` itu. Di kode di bawah, `li` yang kedua berisi `strong`, yang menandai kata penting. Browser menampilkannya dengan huruf tebal.\n\nElemen yang terakhir dibuka harus ditutup lebih dulu. `strong` dibuka di dalam `li`, jadi `</strong>` ditulis sebelum `</li>`.\n\nKarena elemen ada di dalam elemen lain, susunan halaman disebut pohon (tree). Awalnya satu elemen, `body`, dan yang lain bercabang dari situ. Di gambar ini, batang bambu yang besar adalah `body`. Semua yang tergantung di sebuah batang ada di dalam elemen itu, jadi ikut pindah kalau batangnya dipindah.",
      },
      {
        title: "Tambahkan daftar layangan",
        prompt:
          "Pak Tarno menjual tiga layangan: `Red diamond`, `Fish`, dan `Dragon`. Taruh ketiganya dalam sebuah daftar di bawah judul, dan setiap layangan jadi satu isi daftar. Screen reader harus menyebut bahwa daftarnya punya 3 isi",
        checks: [
          "Belum semua layangan ada di halaman",
          "Namanya sudah ada, tapi screen reader tidak mendengar sebuah daftar",
          "Daftarnya harus berisi tiga, satu untuk setiap layangan. Lihat berapa isi yang disebut screen reader",
        ],
        hints: [
          "Kamu butuh dua jenis elemen: satu untuk seluruh daftarnya, dan satu untuk setiap layangan di dalamnya",
          "Lihat daftar kue tadi. Elemen mana yang ada satu untuk setiap kue, dan mana yang mengelilingi semuanya?",
          "Buka ul, tulis tiga elemen li yang masing-masing berisi satu nama, lalu tutup ul-nya",
        ],
      },
      {
        title: "Tandai kata yang penting",
        prompt:
          "Tambahkan paragraf di bawah daftarnya yang bertuliskan `Every kite is made by hand`. Kata `by hand` yang paling penting, jadi tandai cuma dua kata itu sebagai kata penting",
        checks: [
          'Halamannya belum menampilkan "Every kite is made by hand"',
          "Kalimatnya belum jadi satu paragraf",
          'Kata "by hand" belum ditandai sebagai kata penting, atau ada kata lain yang ikut ditandai',
        ],
        hints: [
          "Kamu butuh dua elemen, dan yang satu ada di dalam yang lain, di tengah kalimat",
          "Di langkah bacaan, kata sold out ditandai penting di dalam sebuah isi daftar. Kali ini kata pentingnya ada di dalam paragraf",
          "Buka p dan ketik kata-kata awalnya. Buka strong sebelum dua kata terakhir, dan setelah kata itu tutup strong dulu, baru p",
        ],
      },
      {
        title: "Halaman tanpa pesan error",
        question:
          "Seseorang menulis baris ini. Halamannya kelihatan baik-baik saja, dan tidak ada pesan error di mana pun. Apa yang akan kamu lakukan?",
        options: [
          "Biarkan, karena browser menampilkan error kalau HTML-nya salah",
          "Pindahkan `</strong>` supaya ada sebelum `</p>`",
          "Pindahkan kedua tag `strong` ke luar paragraf",
        ],
        why: "`strong` dibuka di dalam `p`, jadi harus ditutup sebelum `p`-nya ditutup. Browser tidak menampilkan error kalau HTML-nya salah. Browser menebak maksudmu, dan kalau tebakannya keliru, teks setelah baris ini bisa ikut jadi tebal",
      },
    ],
  },
  headings: {
    title: "Judul dan tingkatnya",
    summary: "Bagi halaman jadi beberapa bagian yang bisa langsung dituju",
    blocks: [
      {
        title: "Judul membagi halaman jadi beberapa bagian",
        body: "Kalau sebuah halaman punya beberapa bagian, setiap bagian diberi judul. Angka di tag-nya adalah tingkatnya. `h1` adalah judul seluruh halaman, `h2` judul sebuah bagian, dan `h3` judul bagian yang lebih kecil di dalamnya. Tingkatnya ada sampai `h6`.\n\nJudul membantu orang mencari sesuatu. Kamu melihatnya waktu scroll. Orang yang memakai screen reader bisa melompat dari satu judul ke judul berikutnya dengan satu tombol. Itu cuma bisa kalau tag judulnya ada, karena tulisan besar tanpa tag itu dibacakan sebagai teks biasa.\n\nDi gambar ini, setiap lapak adalah satu bagian halaman, dan papan nama di atasnya adalah judulnya. Budi tunanetra, dan HP-nya membacakan papan-papan itu.",
      },
      {
        title: "Tambahkan bagian jam buka",
        prompt:
          "Halamannya punya satu bagian, tentang layangan. Tambahkan bagian kedua di bawahnya, di tingkat yang sama, dengan judul `Opening hours`. Di bawah judul itu ada paragraf: `Every Sunday from 9 to 4`",
        checks: [
          'Dua teks ini belum ada semua di halaman: "Opening hours" dan "Every Sunday from 9 to 4"',
          'Orang yang melompat dari judul ke judul tidak pernah sampai di "Opening hours"',
          '"Opening hours" harus jadi satu bagian halaman, sama seperti "Kites". Sekarang tingkatnya belum sama',
          '"Every Sunday from 9 to 4" belum jadi paragraf sendiri',
        ],
        hints: [
          "Kamu butuh dua elemen, satu di bawah yang lain. Cuma yang pertama yang jadi judul",
          "Bagian baru ini sama pentingnya dengan bagian tentang layangan. Judul bagian itu tingkat berapa?",
          'Tulis h2 berisi "Opening hours", dan di bawahnya p berisi jam bukanya',
        ],
      },
      {
        title: "Mengganti h2 dengan h4 supaya teksnya kecil",
        question:
          "Halamannya punya satu `h1`, dan bagian-bagian di bawahnya berjudul `h2`. Menurut Pak Tarno tulisan `h2` itu terlalu besar, jadi semuanya diganti dengan `h4`. Apa yang terjadi untuk orang yang memakai screen reader?",
        options: [
          "Tidak ada yang berubah, karena tulisannya cuma jadi lebih kecil",
          "Screen reader membacakan judul-judul itu dengan suara lebih pelan",
          "Kedengarannya ada bagian yang hilang, karena setelah tingkat 1 langsung tingkat 4",
        ],
        why: "Angkanya menunjukkan letak sebuah bagian, dan tidak ada hubungannya dengan besar tulisannya. Setelah tingkat 1 mereka mendengar tingkat 4, jadi bisa saja mereka mencari-cari tingkat 2 dan 3. Ukuran tulisan diatur dengan CSS, yang dibahas nanti di level ini",
      },
      {
        title: "Tambahkan bagian kecil di dalam sebuah bagian",
        prompt:
          "Pak Tarno mau menambahkan soal hujan di jam bukanya. Tambahkan judul `When it rains` yang termasuk di dalam bagian `Opening hours`. Di bawahnya ada paragraf: `Closed, because paper gets wet`",
        checks: [
          'Belum ada judul bernama "When it rains"',
          '"When it rains" harusnya ada di dalam "Opening hours". Sekarang kedengarannya seperti bagian baru, atau seperti ada tingkat yang hilang',
          'Di bawahnya harus ada paragraf: "Closed, because paper gets wet"',
        ],
        hints: [
          "Judul baru ini termasuk bagian yang mana, dan bagian itu tingkat berapa?",
          '"Opening hours" ada di tingkat 2. Bagian kecil di dalamnya satu tingkat lebih dalam',
          'Tulis h3 berisi "When it rains", dan di bawahnya p berisi alasannya',
        ],
      },
      {
        title: "Teks mana yang sebaiknya jadi judul",
        question: "Mana yang sebaiknya dijadikan judul?",
        groups: ["Judul", "Teks biasa"],
        items: [
          {
            text: "Tulisan kecil abu-abu, Cara ke sini, tepat di atas jadwal bus",
            why: "Hurufnya kecil, tapi tulisan itu menamai isi di bawahnya. Orang yang mencari bus mau langsung ke situ",
          },
          {
            text: "Harga sebuah layangan, dengan huruf paling besar di halaman",
            why: "Itu fakta tentang satu layangan. Hurufnya besar supaya menonjol, tapi tidak ada bagian halaman di bawahnya yang dinamai",
          },
          {
            text: "Tulisan Kata pengunjung, di atas dua belas cerita pendek",
            why: "Tulisan itu menamai dua belas cerita di bawahnya, jadi orang bisa langsung ke sana atau melompati semuanya",
          },
          {
            text: "Kalimat tebal di tengah cerita: jangan main dekat kabel listrik",
            why: "Memang penting, tapi itu satu kalimat di dalam cerita dan tidak memulai bagian baru. Tandai dengan strong",
          },
          {
            text: "Terima kasih sudah mampir, dengan huruf keriting di paling akhir",
            why: "Setelah itu tidak ada apa-apa, jadi orang yang melompat ke situ tidak menemukan apa pun untuk dibaca",
          },
          {
            text: "Nama tiap layangan, di atas foto, ukuran, dan ceritanya",
            why: "Setiap nama memulai bagian kecil tentang satu layangan, dan orang mau langsung ke layangan yang dicari",
          },
        ],
        hint: "Apakah di bawah teks itu ada isi yang termasuk bagiannya, sehingga orang mau melompat ke situ?",
      },
    ],
  },
  "link-or-button": {
    title: "Link dan tombol",
    summary: "Pilih elemen yang tepat untuk sesuatu yang bisa ditekan",
    blocks: [
      {
        title: "Link membawa ke tempat lain, tombol melakukan sesuatu",
        body: "Link membawa orang ke tempat lain, biasanya ke halaman lain. Elemennya `a`, dan alamatnya ada di `href`. `href` itu atribut, yaitu keterangan tambahan di tag pembuka: sebuah nama, `=`, lalu nilai di dalam tanda kutip. Elemen `button` melakukan sesuatu di halaman itu juga, misalnya membuka menu.\n\nDi kebanyakan browser, keduanya bisa dicapai dengan tombol Tab dan ditekan dengan Enter. Screen reader juga menyebut itu link atau tombol.\n\nGambar ini menunjukkan kenapa elemennya harus yang asli. Satu layangan adalah `button`. Yang satunya `div`, elemen tanpa arti yang dicat supaya mirip. Rangka bambu di belakangnya adalah semua yang ditambahkan browser ke tombol asli.",
      },
      {
        title: "Link ke halaman peta",
        prompt:
          "Di halaman `/map` ada peta. Tambahkan sesuatu yang membawa orang ke halaman itu. Screen reader bisa menampilkan daftar semua link di sebuah halaman, tanpa teks di sekitarnya. Jadi pilih kata yang menjelaskan ke mana link ini pergi, walaupun yang dibaca cuma kata-kata itu",
        checks: [
          "Belum ada apa pun di halaman yang membawa orang ke halaman lain. Screen reader harusnya menyebut link",
          "Link-nya tidak menuju ke /map",
          "Link-nya tidak punya kata-kata, jadi tidak ada yang tahu dia ada",
          "Orang yang cuma melihat daftar link tidak bisa tahu dari kata-kata ini ke mana link-nya pergi",
          "Sekarang ada tombol di dalam link-nya. Harus salah satu saja",
        ],
        hints: [
          "Ini membawa orang ke halaman lain. Itu tugas link atau tugas tombol?",
          "Link ke daftar kue punya dua bagian: alamatnya di tag pembuka, dan kata-katanya di antara kedua tag",
          'Tulis elemen a dengan href berisi /map, dan kata-kata seperti "Map to the workshop" di antara tag-nya',
        ],
      },
      {
        title: "Putar suara angin",
        prompt:
          "Di halaman tentang Dragon, orang harus bisa mendengar suara layangannya ditiup angin. Tambahkan sesuatu yang bisa ditekan dan bertuliskan `Hear the wind`. Suaranya diputar di halaman ini, jadi orang tidak dibawa ke tempat lain. Kamu cuma membuat elemennya, suaranya sendiri tidak termasuk soal ini",
        checks: [
          'Halamannya belum menampilkan "Hear the wind"',
          "Screen reader menyebutnya link, padahal link membawa orang ke tempat lain. Yang ini tetap di halaman",
          "Kata-katanya ada, tapi tidak ada yang memberi tahu bahwa ini bisa ditekan, dan tombol Tab mengabaikannya",
        ],
        hints: [
          "Apakah ini membawa orang ke tempat lain, atau melakukan sesuatu di halaman ini?",
          "Di langkah bacaan, salah satu dari dua elemen itu menyalakan lilin. Yang ini jenisnya sama",
          'Tulis elemen button yang isinya cuma kata "Hear the wind"',
        ],
      },
      {
        title: "Sebuah div yang bekerja seperti tombol",
        question:
          "`div` itu elemen tanpa arti. Seseorang membuatnya mirip tombol. `onclick` menjalankan kode waktu elemennya diklik, jadi dengan mouse ini bisa dipakai. Apa yang salah?",
        options: [
          "Tombol Tab mengabaikannya, dan screen reader tidak menyebutnya tombol",
          "Tidak ada, karena semua yang bisa diklik itu tombol",
          "Setelah beberapa lama, browser tidak lagi menerima klik di sebuah `div`",
        ],
        why: "Tanpa mouse kamu tidak bisa sampai ke situ, karena Tab cuma berhenti di elemen yang dibuat untuk dipakai, seperti link, tombol, dan kolom isian. Screen reader cuma bilang Order, jadi tidak ada yang tahu itu bisa ditekan. Elemen `button` sudah punya keduanya, dan bisa ditekan dengan Enter atau spasi",
      },
      {
        title: "Mana yang link dan mana yang tombol",
        question:
          "Semua ini bisa ditekan. Elemen mana yang cocok untuk masing-masing?",
        groups: ["Link", "Tombol"],
        items: [
          {
            text: "Foto festival tahun lalu, di halaman tersendiri",
            why: "Fotonya punya alamat sendiri, jadi alamat itu bisa kamu kirim ke teman",
          },
          {
            text: "Tampilkan password yang sedang kuketik",
            why: "Kamu tetap di halaman yang sama, dan yang berubah cuma kolomnya",
          },
          {
            text: "Masukkan layangan ini ke keranjang",
            why: "Kamu tetap di halaman itu dan isi keranjangnya berubah. Membukanya di tab baru tidak masuk akal",
          },
          {
            text: "Lompat ke daftar harga, lebih bawah di halaman ini",
            why: "Ini membawamu ke tempat lain. Tempatnya memang di halaman yang sama, tapi tetap punya alamat",
          },
          {
            text: "Kotak warna-warni bertuliskan Layangan yang membuka halaman layangan",
            why: "Ini membawamu ke alamat lain. Bentuknya yang seperti kotak warna-warni tidak berpengaruh",
          },
          {
            text: "Tiga garis di pojok yang membuka menu",
            why: "Kamu tetap di halaman itu, dan menunya buka tutup di situ juga",
          },
        ],
        hint: "Masuk akal tidak kalau ini dibuka di tab baru, atau dikirim ke teman?",
      },
      {
        title: "Jelaskan masalahnya ke rekan setim",
        question:
          "Seorang rekan setim membuat semua tombol di halaman pesanan dengan `div` yang bisa diklik. Katanya tampilannya persis seperti desainnya, sudah dites, dan jalan. Jelaskan siapa yang tidak bisa memakainya dan kenapa, dan apa yang akan kamu ubah.",
        sample:
          "Ini jalan untuk orang yang memakai mouse dan bisa melihat halamannya. Tapi coba pakai keyboard saja: Tab mengabaikan semua div itu, jadi orang yang tidak bisa memakai mouse tidak bisa memesan. Dengan screen reader kamu mendengar Order, tapi tidak mendengar bahwa itu tombol, jadi kamu tidak tahu itu bisa ditekan. Ganti div-nya dengan elemen button. Tab, Enter, dan sebutan tombolnya langsung jalan sendiri, dan dengan CSS tampilannya bisa persis seperti desainnya.",
      },
    ],
  },
  pictures: {
    title: "Menjelaskan gambar dengan kata-kata",
    summary: "Tulis teks untuk orang yang tidak bisa melihat gambarnya",
    blocks: [
      {
        title: "Teks alt menjelaskan isi gambar",
        body: "Elemen `img` menampilkan gambar di halaman. Tidak ada isi di dalamnya, jadi tidak punya tag penutup. `src` adalah nama file gambarnya, dan `alt` adalah teks yang menjelaskan isi gambar itu.\n\nScreen reader membacakan `alt` itu. Browser juga menampilkannya kalau file-nya gagal dimuat, misalnya karena koneksinya jelek. Jadi orang tetap tahu gambar itu isinya apa.\n\nTulis hal yang penting dari gambarnya dalam satu kalimat, seolah-olah kamu menceritakannya ke teman lewat telepon. Di kode di bawah, teksnya `Lemon cake with one slice missing`, kue lemon yang sudah diambil satu potong. Kamu tidak perlu menulis bahwa itu foto, karena screen reader sudah menyebutnya gambar.",
      },
      {
        title: "Tambahkan foto Dragon",
        prompt:
          "File `dragon-kite.jpg` berisi foto layangan dengan kepala naga merah, dan ekor dari lingkaran hijau dan kuning. Tampilkan fotonya di bawah judul, dan jelaskan isinya untuk orang yang tidak bisa melihatnya. Tulis penjelasannya dalam bahasa Inggris, seperti halamannya",
        checks: [
          "Belum ada foto di halaman, atau nama file-nya belum benar",
          "Screen reader belum menyebut isi fotonya, jadi orang yang tidak bisa melihatnya belum tahu",
          "Penjelasannya cuma nama file, dan itu tidak memberi tahu apa isi fotonya",
          'Judulnya sudah bilang "Dragon". Orang yang tidak bisa melihat fotonya belum tahu bentuk layangan ini seperti apa',
        ],
        hints: [
          "Elemennya butuh dua atribut: satu untuk nama file-nya, dan satu untuk penjelasannya",
          "Lihat foto kue lemon tadi. Apa yang akan kamu ceritakan ke teman lewat telepon soal layangan ini?",
          "Tulis img dengan src berisi dragon-kite.jpg. Di alt, jelaskan kepalanya, ekornya, dan warnanya",
        ],
      },
      {
        title: "Gambar yang tidak perlu dijelaskan",
        body: "Ada gambar yang tidak memberi tahu hal baru. Gunanya cuma menghias halaman, atau mengulang kata-kata yang sudah ada di sebelahnya. Kalau gambar seperti itu dijelaskan, orang yang mendengarkan kehilangan waktu dan tidak dapat apa-apa.\n\nUntuk gambar seperti itu, tulis `alt` kosong: dua tanda kutip tanpa isi. Screen reader lalu mengabaikan gambarnya. Di kode di bawah, `crumbs.svg` adalah gambar remah-remah yang cuma jadi hiasan.\n\n`alt` kosong tidak sama dengan tidak ada `alt`. Kalau atributnya tidak ditulis, screen reader tidak tahu apakah gambarnya penting. Banyak yang lalu membacakan nama file-nya, jadi orang mendengar sesuatu seperti crumbs titik svg.",
      },
      {
        title: "Tambahkan garis awan sebagai hiasan",
        prompt:
          "Taruh gambar `wave.svg`, sebuah garis awan, di antara paragraf dan judulnya. Gunanya cuma hiasan, jadi gambarnya harus kelihatan di halaman, tapi screen reader harus mengabaikannya",
        checks: [
          "Awannya belum ada di halaman, atau nama file-nya belum benar",
          "Di antara paragraf dan judulnya, screen reader masih menyebut sesuatu soal awannya",
        ],
        hints: [
          "Gambarnya harus ada di halaman, dan screen reader tidak boleh menyebutnya. Atribut mana yang menentukan apa yang dia sebut?",
          "Remah-remah di langkah bacaan terakhir juga diabaikan. Bagaimana alt-nya ditulis?",
          "Tulis img dengan src berisi wave.svg, dan alt tanpa isi di antara tanda kutipnya",
        ],
      },
      {
        title: "Gambar mana yang perlu dijelaskan",
        question: "Apa yang sebaiknya ditulis di `alt` setiap gambar ini?",
        groups: ["Penjelasan", "Kosong"],
        items: [
          {
            text: "Foto satu-satunya layangan yang bisa dipesan di halaman ini",
            why: "Orang memutuskan mau memesan atau tidak dari bentuknya, jadi yang tidak bisa melihatnya juga perlu tahu",
          },
          {
            text: "Garis melengkung di bawah setiap judul, sama di semua halaman",
            why: "Itu cuma hiasan. Orang yang mendengarkan akan mendengarnya di setiap judul tanpa dapat informasi apa pun",
          },
          {
            text: "Peta gambar tangan yang menunjukkan jalan dari stasiun",
            why: "Peta itu menunjukkan jalan mana yang diambil dan harus belok di mana. Orang yang tidak bisa melihatnya juga perlu tahu",
          },
          {
            text: "Ikon telepon kecil, tepat di depan teks Hubungi kami",
            why: "Teksnya sudah bilang begitu. Kalau ikonnya ikut bilang, orang mendengar hal yang sama dua kali",
          },
          {
            text: "Ikon telepon tanpa teks, yang ditekan untuk menelepon",
            why: "Tidak ada teks di sebelahnya, jadi tanpa kata-kata di alt tidak ada yang tahu tombol ini untuk apa",
          },
        ],
        hint: "Bayangkan gambarnya hilang. Apakah ada informasi yang ikut hilang?",
      },
    ],
  },
  forms: {
    title: "Formulir dengan label di setiap kolom",
    summary: "Buat kolom yang jelas dan cepat diisi",
    blocks: [
      {
        title: "Label memberi nama pada sebuah kolom",
        body: "`input` adalah kolom yang bisa diisi orang. Seperti `img`, elemen ini tidak punya tag penutup. Kalau sendirian, itu cuma kotak kosong, dan screen reader bilang kolom isian, jadi tidak ada yang tahu harus mengisi apa.\n\n`label` berisi kata-kata untuk sebuah kolom. Supaya keduanya terhubung, beri kolomnya `id`, yaitu nama yang kamu karang sendiri, tanpa spasi. Lalu tulis nama yang sama di `for` milik label. Di kode di bawah, namanya `town`.\n\nSekarang screen reader menyebut `Your town` waktu orang sampai di kolom itu. Orang yang bisa melihatnya juga terbantu: kalau kata-katanya diklik atau diketuk, kursornya langsung masuk ke kolom.",
      },
      {
        title: "Tanyakan nama",
        prompt:
          "Setiap Minggu, Pak Tarno mengajari orang membuat layangan. Untuk mendaftar, mereka mengetik namanya. Di bawah judul, tambahkan kolom untuk mengetik dengan label `Your name`. Label itu harus tetap kelihatan, dan kalau diklik, kursornya harus masuk ke kolom",
        checks: [
          "Belum ada kolom untuk mengetik",
          'Kata "Your name" belum ada di halaman, atau hilang waktu orang mengetik di kolomnya',
          "Kata-kata dan kolomnya belum terhubung, jadi tidak terjadi apa-apa waktu kata-katanya diklik",
          "Ada spasi di id-nya, padahal id harus satu kata",
        ],
        hints: [
          "Kamu butuh dua elemen yang berpasangan: satu untuk kata-katanya, dan satu untuk tempat mengetik",
          "Di langkah bacaan, kata town ada di dua tempat. Itu yang menghubungkan label dan kolomnya",
          'Tulis label dengan for dan input dengan id, lalu pakai kata yang sama di keduanya. "Your name" ditulis di antara tag label',
        ],
      },
      {
        title: "Placeholder tanpa label",
        question:
          "`placeholder` adalah teks abu-abu yang ditampilkan browser di dalam kolom yang kosong. Seseorang memakainya untuk nama kolom dan tidak menulis label, karena hemat satu baris. Apa masalahnya?",
        options: [
          "Tidak ada, karena placeholder itu label di dalam kolom",
          'Browser mengirim "Your name" kalau kolomnya dibiarkan kosong',
          "Kata-katanya hilang begitu orang mengetik, jadi mereka tidak bisa mengecek kolom itu untuk apa",
        ],
        why: "Kalau formulir yang panjang sudah terisi, setiap kolom ada jawabannya, tapi tidak ada yang menunjukkan pertanyaannya. Teks abu-abu itu juga sering susah dibaca, dan ada orang yang mengira kolomnya sudah terisi. Placeholder boleh dipakai untuk contoh, bersama label yang asli. Isinya tidak pernah dikirim sebagai jawaban",
      },
      {
        title: "Beri tahu browser apa isi sebuah kolom",
        body: 'Beberapa atribut `input` membuat kolom lebih gampang diisi. Dengan `type="tel"`, HP menampilkan tombol angka, dan dengan `type="email"`, keyboard yang ada @-nya. `autocomplete` menyebut informasi apa yang diminta, jadi browser bisa menawarkan data yang pernah disimpan.\n\nKolom yang dikirim bersama ditaruh di dalam `form`. Waktu tombolnya ditekan, browser mengirim setiap jawaban bersama `name` milik kolomnya. Jawaban tanpa `name` tidak ikut dikirim.\n\nKarena itu, `tel` muncul empat kali di kolom di bawah: `id` menghubungkan label, `name` ikut dikirim bersama jawabannya, `type` memilih keyboard, dan `autocomplete` memberi tahu browser apa yang bisa diisi.',
      },
      {
        title: "Tanyakan alamat email",
        prompt:
          "Pak Tarno membalas lewat email. Tambahkan kolom di bawah nama, dengan label `Email`. Di HP kolomnya harus menampilkan keyboard dengan @, browser harus bisa mengisinya, dan alamatnya harus ikut terkirim waktu orang menekan `Sign up`",
        checks: [
          "Harusnya sekarang ada dua kolom, satu untuk nama dan satu untuk email",
          "Kata Email belum ada di halaman, atau hilang waktu orang mengetik di kolomnya",
          "Kata Email dan kolom barunya belum terhubung, jadi tidak terjadi apa-apa waktu katanya diklik",
          "Di sini HP menampilkan keyboard biasa, tanpa @",
          "Browser tidak bisa mengisi alamatnya, karena kolom ini tidak menyebut apa yang diminta",
          "Alamatnya tidak ikut dikirim bersama formulirnya, karena kolom ini tidak punya nama untuk mengirimnya",
          'Label "Your name" sekarang terhubung ke kolom yang salah. Dua kolom tidak boleh punya id yang sama',
        ],
        hints: [
          "Kamu butuh label dan kolom lagi. Kolomnya juga punya atribut untuk keyboard, untuk pengisian otomatis, dan untuk pengiriman",
          "Kolom telepon di langkah bacaan terakhir punya empat atribut. Mana yang kamu butuhkan di sini, dengan nilai yang lain?",
          "Beri input-nya id, name, type, dan autocomplete, semuanya dengan nilai email. Isi for di label dengan id itu",
        ],
      },
      {
        title: "Tambahkan kotak centang",
        prompt:
          'Pak Tarno mau tahu apakah orang membawa anak. Tambahkan kotak yang bisa dicentang, dengan label `I\'m bringing a child`. Kotak seperti itu adalah `input` dengan `type="checkbox"`. Beri `name` `child`, supaya jawabannya ikut terkirim. Kolom dan kata-katanya bisa kamu taruh bersama di dalam satu label. Dengan begitu keduanya terhubung tanpa `for` dan `id`',
        checks: [
          "Belum ada kotak yang bisa dicentang di halaman",
          'Kotak dan kata "I\'m bringing a child" belum terhubung, jadi tidak terjadi apa-apa waktu kata-katanya diklik',
        ],
        hints: [
          "Kotaknya juga input, tapi type-nya beda dari kolom di atasnya",
          "Satu label mengelilingi semua yang berpasangan. Di sini, apa dua hal itu?",
          "Buka label. Taruh input dengan type checkbox di dalamnya, lalu kata-katanya, dan tutup label-nya",
        ],
      },
    ],
  },
  areas: {
    title: "Empat area utama di halaman",
    summary: "Biar orang bisa melewatkan menu dan langsung ke isinya",
    blocks: [
      {
        title: "HTML punya elemen untuk setiap area",
        body: "Kebanyakan halaman punya empat area yang sama, dan HTML punya elemen untuk masing-masing. `header` adalah bagian atas, dengan nama situsnya. `nav` berisi link ke halaman lain. `main` berisi hal yang dicari orang, jadi cuma ada satu di setiap halaman. `footer` adalah bagian bawah, misalnya dengan alamat.\n\nElemen-elemen ini tidak mengubah tampilan halaman. Gunanya memberi tahu screen reader di mana setiap area mulai, jadi orang bisa langsung melompat ke area yang mereka mau.\n\nHalaman di kode ini tentang kue lemon, jadi judulnya ada di dalam `main`. Nama toko, menu, dan alamatnya sama di setiap halaman, jadi ada di tiga area yang lain.",
      },
      {
        title: "Tambahkan menu",
        prompt:
          "Sekarang situsnya punya halaman lain. Di bawah header, tambahkan area untuk link ke halaman lain, berisi dua link: `Kites` menuju `/kites`, dan `Workshop` menuju `/workshop`",
        checks: [
          'Halamannya butuh dua link: "Kites" dan "Workshop"',
          'Ada link yang alamatnya salah. "Kites" harus menuju /kites, dan "Workshop" menuju /workshop',
          "Belum semua link ada di dalam area untuk link ke halaman lain, jadi screen reader tidak menyebutnya navigasi",
        ],
        hints: [
          "Kamu butuh satu elemen yang mengelilingi kedua link. Elemen itu memberi tahu screen reader link ini untuk apa",
          "Lihat empat area di langkah bacaan. Mana yang dibuat untuk link ke halaman lain?",
          "Buka nav, tulis dua elemen a yang masing-masing punya href, lalu tutup nav",
        ],
      },
      {
        title: "Empat div jadi empat area",
        question:
          "Di versi lama halaman ini, keempat areanya berupa `div`, elemen tanpa arti. Kamu menggantinya dengan `header`, `nav`, `main`, dan `footer`. Tampilan halamannya persis sama. Apa ada yang terbantu?",
        options: [
          "Tidak, karena di layar tidak ada yang berubah",
          "Ya, orang yang memakai screen reader sekarang bisa langsung melompat ke area yang mereka mau",
          "Ya, semua orang, karena browser menampilkan elemen ini lebih cepat daripada `div`",
        ],
        why: "`div` tidak memberi tahu apa-apa ke screen reader. Jadi di setiap halaman, orang harus mendengarkan menunya dulu, atau mencari cara untuk melewatinya. Sekarang screen reader tahu di mana `main` mulai dan bisa langsung ke sana. Halamannya tidak jadi lebih cepat, karena kerja browser untuk `div` sama saja",
      },
      {
        title: "Taruh isinya di area yang tepat",
        prompt:
          "Halaman ini tentang satu layangan, Dragon, tapi informasinya belum ada. Di antara menu dan footer, tambahkan area untuk hal yang dicari orang. Isinya judul utama halaman, `Dragon`, dan sebuah paragraf: `Two meters long, and it hums`",
        checks: [
          "Halamannya belum punya bagian utama yang bisa langsung dituju",
          'Di bagian utama belum ada judul bernama "Dragon"',
          '"Dragon" harusnya jadi judul utama halaman. Lihat tingkat yang disebut screen reader: belum 1',
          'Paragraf "Two meters long, and it hums" belum ada di bagian utama',
        ],
        hints: [
          "Kamu butuh satu area, dan di dalamnya dua elemen yang sudah pernah kamu pakai",
          "Areanya yang cuma ada satu di setiap halaman. Judul di dalamnya adalah judul seluruh halaman",
          "Buka main, tulis h1 dan p di dalamnya, lalu tutup main",
        ],
      },
      {
        title: "Masuk ke area yang mana",
        question: "Masing-masing ini sebaiknya masuk ke area mana?",
        groups: ["header", "main", "footer"],
        items: [
          {
            text: "Logo dan kolom pencarian, sama di setiap halaman",
            why: "Ini hal pertama di halaman, dan sama di setiap halaman",
          },
          {
            text: "Aturan mengembalikan layangan, di halaman tentang pengembalian",
            why: "Orang membuka halaman ini untuk membaca aturan itu. Di halaman lain, link ke sini sudah cukup",
          },
          {
            text: "Tahun, dan link ke halaman privasi, dengan tulisan kecil",
            why: "Tulisan kecil ini sama di setiap halaman dan jarang ada yang mencarinya, jadi letaknya di akhir",
          },
          {
            text: "Foto semua layangan yang bisa dibeli, lengkap dengan harganya",
            why: "Foto-foto ini alasan orang membuka halaman ini. Tanpa itu, tidak ada lagi yang bisa dilihat",
          },
          {
            text: "Alamat dan nomor telepon, di bawah semua yang lain di setiap halaman",
            why: "Berguna, tapi sama di setiap halaman dan letaknya setelah semua yang lain",
          },
        ],
        hint: "Apakah ini sama di setiap halaman? Kalau tidak, itu yang dicari orang di sini. Kalau ya, letaknya di awal atau di akhir?",
      },
    ],
  },
  "whole-page": {
    title: "File HTML yang lengkap",
    summary: "Beri halaman nama, bahasa, dan ukuran yang pas di HP",
    blocks: [
      {
        title: "Apa saja yang ada di sekeliling isi halaman",
        body: 'Sampai sekarang kamu cuma menulis isi halamannya. File HTML yang lengkap punya beberapa baris di sekelilingnya. `<!doctype html>` memberi tahu browser untuk memakai aturan HTML dan CSS yang sekarang. Setelah itu, satu elemen `html` menampung semuanya, dan `lang`-nya menyebut bahasa halaman itu. `en` artinya bahasa Inggris.\n\nDi dalam `html` ada dua bagian. `head` berisi informasi tentang halamannya, dan `body` berisi semua yang dilihat orang di halaman itu.\n\n`head` di bawah punya dua elemen. `title` adalah nama halamannya, yang tampil di tab browser. `<meta charset="utf-8">` memberi tahu browser bagaimana hurufnya disimpan di file, supaya é dan ñ juga tampil benar.',
      },
      {
        title: "Beri nama tab browsernya",
        prompt:
          "Tab di atas halamannya bertuliskan index.html, nama file-nya, karena halamannya belum punya nama. Waktu halaman dibuka, nama itu sering jadi hal pertama yang disebut screen reader. Beri halaman ini nama `Kites by Pak Tarno`",
        checks: [
          "Tab-nya masih bertuliskan index.html",
          'Tab-nya belum bertuliskan "Kites by Pak Tarno"',
          "Namanya sekarang muncul dua kali di halaman. Di halaman cukup satu kali, di judulnya, dan yang satu lagi tempatnya di tab",
        ],
        hints: [
          "Namanya adalah informasi tentang halaman. Karena itu kamu mengetik di dalam head",
          "Lihat head milik toko kue tadi. Elemen mana yang berisi nama halamannya?",
          "Tulis elemen title, dengan namanya di antara kedua tag",
        ],
      },
      {
        title: "Buat halamannya pas di HP",
        prompt:
          "Di HP ini tulisannya kecil sekali. Tanpa informasi tambahan, HP menyusun halaman untuk layar lebar lalu mengecilkannya. Tambahkan elemen `meta` yang menyuruh HP memakai lebar layarnya sendiri. `name`-nya `viewport`, dan `content`-nya `width=device-width`. Seperti `meta` dengan `charset`, elemen ini tidak punya tag penutup",
        checks: [
          "HP-nya masih menampilkan halaman untuk layar lebar yang dikecilkan",
          "Halamannya sudah pas, tapi baris ini juga membuat beberapa HP tidak bisa zoom. Orang yang butuh tulisan lebih besar jadi tidak bisa membacanya",
        ],
        hints: [
          "Semua kata yang kamu butuhkan ada di soalnya. Kamu cuma perlu menaruhnya di satu elemen, di tempat yang tepat",
          "Elemennya punya dua atribut. Cara menulisnya seperti src dan alt di img: nama, =, lalu nilai di dalam tanda kutip",
          'Mulai dengan <meta name="viewport", lalu tambahkan content dengan nilai width=device-width, dan tutup tag-nya dengan >',
        ],
      },
      {
        title: "Halaman dengan bahasa yang salah",
        question:
          'Sebuah halaman ditulis dalam bahasa Indonesia, tapi elemen `html`-nya berisi `lang="en"`. Siapa yang menyadarinya?',
        options: [
          "Tidak ada, karena kata-kata di halamannya tetap sama",
          "Semua orang, karena browser menolak menampilkan halamannya",
          "Orang yang memakai screen reader, karena suara Inggris membacakan kata-kata Indonesia",
        ],
        why: "Screen reader memilih suara berdasarkan `lang`. Suara Inggris membacakan kata Indonesia dengan bunyi bahasa Inggris, jadi susah dimengerti. Untuk orang lain halamannya kelihatan hampir biasa, tapi browser juga memakai `lang`, misalnya untuk menentukan apakah perlu menawarkan terjemahan",
      },
      {
        title: "Tambahkan kalimat dalam bahasa lain",
        prompt:
          "Halamannya berbahasa Inggris, tapi Pak Tarno menyapa orang dalam bahasa Indonesia. Tambahkan paragraf `Selamat datang` di bawah judul, dan pastikan cuma paragraf itu yang dibacakan screen reader dengan suara Indonesia. Kode untuk bahasa Indonesia adalah `id`",
        checks: [
          'Halamannya belum menampilkan "Selamat datang"',
          "Screen reader masih membacakan sapaannya dengan suara Inggris",
          "Kalimat bahasa Inggrisnya sekarang juga dibacakan dengan suara Indonesia",
        ],
        hints: [
          "Elemen html menentukan bahasa seluruh halaman. Elemen di dalamnya boleh punya bahasa sendiri",
          "Pakai atribut yang sama seperti di elemen html, tapi taruh di paragraf yang baru",
          "Tulis p dengan lang berisi id di tag pembukanya, dan sapaannya di antara kedua tag",
        ],
      },
    ],
  },
  "pick-and-paint": {
    title: "Mengatur tampilan dengan CSS",
    summary: "Pilih elemen dengan selector dan ubah tampilannya",
    blocks: [
      {
        title: "Aturan CSS mengubah tampilan elemen",
        body: "HTML menyebut setiap hal di halaman itu apa. Tampilannya ditulis dalam CSS, biasanya di file terpisah. Elemen `link` di dalam `head` memberi tahu browser file yang mana.\n\nFile CSS berisi aturan. Sebuah aturan dimulai dengan selector, yang menyebut elemen mana yang diatur. Di antara `{` dan `}` kamu menulis apa yang berubah: properti, titik dua, nilai, dan titik koma.\n\nDi kode di bawah selector-nya `p`, jadi aturannya berlaku untuk semua paragraf. `color: navy` membuat teksnya biru tua, dan `text-align: center` menaruhnya di tengah. Baris pertama adalah komentar, catatan untuk manusia. Browser mengabaikan semua yang ada di antara `/*` dan `*/`.",
        code: '/* di dalam head: <link rel="stylesheet" href="style.css"> */\np {\n  color: navy;\n  text-align: center;\n}',
      },
      {
        title: "Warnai nama layangannya",
        prompt:
          "Nama-nama layangannya adalah judul `h2`. Beri semuanya `color` `darkred` dengan satu aturan. Warna teks lain di halaman tidak berubah",
        checks: [
          "Nama layangannya belum merah tua",
          "Teks lain ikut jadi merah tua. Yang berubah harusnya cuma nama layangan",
        ],
        hints: [
          "Sebuah aturan punya dua bagian: pertama elemen mana yang diatur, lalu apa yang berubah",
          "Aturan di langkah bacaan berlaku untuk semua p. Nama layangannya memakai elemen apa?",
          "Tulis h2 dan {, lalu color, titik dua, darkred, dan titik koma, lalu tutup aturannya dengan }",
        ],
      },
      {
        title: "Class memilih sebagian elemen saja",
        body: "Selector `p` berlaku untuk semua paragraf. Kalau yang hijau cuma harganya, kamu butuh cara lain untuk memilihnya. Beri elemen-elemen itu `class` di HTML. Itu atribut dengan nama yang kamu karang sendiri, dan class yang sama boleh dipakai di banyak elemen.\n\nDi CSS, kamu menulis titik sebelum nama class. Jadi `.price` memilih semua elemen dengan class `price`, apa pun tag-nya. Di kode di bawah, komentarnya menunjukkan elemen seperti itu, dan aturannya membuat teksnya hijau.\n\nPilih nama yang menyebut elemen itu apa, misalnya `price`, dan bukan tampilannya, misalnya `green`. Kalau nanti harganya jadi biru, nama itu masih cocok.",
        code: '/* menemukan <p class="price">$12</p> */\n.price {\n  color: green;\n}',
      },
      {
        title: "Atur tampilan catatannya saja",
        prompt:
          "Paragraf terakhir di halaman ini sebuah catatan, dan class-nya `note`. Buat cuma teks paragraf itu yang miring, dengan properti `font-style` dan nilai `italic`",
        checks: [
          "Catatannya belum miring",
          "Teks lain ikut miring. Yang berubah harusnya cuma catatannya",
        ],
        hints: [
          "Catatannya memang p, tapi ada p lain di halaman. Apa yang cuma dimiliki catatan itu?",
          "Di HTML, catatannya punya class. Bagaimana cara menulis class di CSS?",
          "Pakai .note sebagai selector, dengan titiknya, dan isi font-style dengan italic di dalam aturannya",
        ],
      },
      {
        title: "Buat catatannya lebih gampang dibaca",
        prompt:
          "Catatannya abu-abu muda di atas putih, dan di bawah sinar matahari hampir tidak terbaca. Seberapa jauh beda sebuah teks dengan latar belakangnya disebut kontras. Nilainya dari 1 sampai 21, dan teks kecil butuh minimal 4,5. Catatan ini cuma 1,9. Warnanya, `#bbb`, adalah abu-abu di antara `#000` yang hitam dan `#fff` yang putih.\n\nTambahkan aturan kedua yang memberi catatannya abu-abu dengan kontras yang cukup. Kalau dua aturan dengan selector yang sama mengatur properti yang sama, yang terakhir yang berlaku",
        checks: [
          "Warna catatannya masih abu-abu muda yang sama",
          "Catatannya masih terlalu terang untuk dibaca dengan nyaman. Kontrasnya di bawah 4,5",
          "Teks lain di halaman jadi lebih susah dibaca",
        ],
        hints: [
          "Latar belakang catatannya putih. Jadi abu-abunya harus lebih dekat ke putih atau ke hitam?",
          "Setiap karakter setelah # mulai dari 0 sampai 9, lalu a sampai f. Makin rendah, abu-abunya makin gelap",
          "Tulis aturan untuk .note yang mengisi color dengan abu-abu yang lebih gelap, misalnya #555",
        ],
      },
      {
        title: "Informasi yang cuma ada di warna",
        question:
          "Nama layangan yang habis berwarna merah, dan nama yang lain hitam. Di bawah daftarnya tertulis bahwa merah artinya habis. Apa yang akan kamu ubah?",
        options: [
          "Tulis Habis di sebelah namanya, dan namanya boleh tetap merah",
          "Pakai merah yang lebih terang, supaya semua orang memperhatikannya",
          "Tidak ada, karena baris di bawah daftarnya sudah menjelaskan",
        ],
        why: "Sekitar 1 dari 12 laki-laki susah membedakan beberapa warna, sering kali merah dan hijau. Screen reader biasanya tidak menyebut warna, dan di cetakan hitam putih warnanya hilang. Baris di bawah daftar tidak membantu mereka, karena mereka tetap tidak tahu nama mana yang merah. Kata Habis bisa dimengerti semua orang",
      },
    ],
  },
  sizes: {
    title: "Teks yang bisa diperbesar orang",
    summary: "Pakai ukuran yang mengikuti pengaturan browser orang",
    blocks: [
      {
        title: "rem mengikuti ukuran teks pilihan orang",
        body: "Setiap browser punya pengaturan untuk ukuran teks. Orang yang susah membaca teks kecil memperbesarnya. Kalau tidak pernah diubah, teks biasa berukuran `16px`. `px`, atau piksel, adalah satuan kecil yang ukurannya tetap.\n\nCSS juga punya satuan `rem`. `1rem` adalah ukuran teks yang diatur di browser. Jadi `2.5rem` biasanya 2,5 × 16 = 40 piksel. Untuk orang yang mengatur teksnya jadi 24, hasilnya 2,5 × 24 = 60. Ukuran dalam `px` mengabaikan pengaturan itu dan sama untuk semua orang.\n\nDi kode di bawah, `font-size` adalah ukuran teksnya. Judulnya dua setengah kali ukuran biasa, dan catatannya sedikit lebih kecil dari biasa. Keduanya mengikuti pengaturan orang.",
      },
      {
        title: "Paragraf yang tetap kecil",
        prompt:
          "Tekan Perbesar teks di atas halamannya. Judulnya membesar, tapi paragrafnya tidak, karena `font-size`-nya memakai jumlah piksel yang tetap. Tambahkan aturan yang membuat semua paragraf sedikit lebih besar dari ukuran teks pilihan orang, jadi ikut membesar juga",
        checks: [
          "Paragrafnya belum lebih besar dari teks biasa, yang di sini 16px",
          "Paragrafnya sekarang jauh lebih besar dari teks biasa. Sedikit lebih besar saja cukup",
          "Untuk orang yang mengatur teks di browsernya dua kali lebih besar, paragrafnya masih terlalu kecil",
        ],
        hints: [
          "Ukuran paragrafnya sekarang memakai px. Satuan mana yang mengikuti pengaturan browser?",
          "1rem persis sama dengan ukuran pilihan orang. Angka berapa yang sedikit lebih besar dari itu?",
          "Tulis aturan untuk p yang mengisi font-size dengan sekitar 1.125rem",
        ],
      },
      {
        title: "Desainer yang mau px di mana-mana",
        question:
          "Seorang desainer bilang: pakai `px` untuk semua teks. Ukurannya pasti, dan halamannya sama untuk semua orang. Apa jawabanmu?",
        options: [
          "Betul, karena `rem` cuma perkiraan dan `px` itu pasti",
          "Itu masalahnya, karena untuk orang yang minta teks lebih besar juga sama",
          "Betul, karena orang yang mau teks lebih besar bisa zoom",
        ],
        why: "`rem` juga pasti. Ukurannya dihitung dari ukuran pilihan orang, misalnya 1,5 × 20 = 30 piksel. Zoom memang jalan dengan `px`, tapi semuanya ikut membesar, termasuk gambar dan jaraknya. Orang yang cuma mengatur teks lebih besar tidak dapat apa-apa",
      },
      {
        title: "Baris yang lebih pendek dan berjarak",
        body: "Baris teks yang panjang susah dibaca. Di ujungnya, matamu harus mencari awal baris berikutnya, dan kalau barisnya panjang, sering salah baris.\n\n`max-width` mengatur selebar apa sebuah elemen paling besar. Di layar kecil, elemennya tetap boleh lebih sempit. Satuan `ch` adalah lebar karakter 0. Kebanyakan huruf lebih sempit dari itu, jadi di `60ch` muat sekitar 75 huruf.\n\n`line-height` mengatur tinggi setiap baris. `1.5` artinya satu setengah kali ukuran teksnya. Karena angkanya tanpa satuan, barisnya ikut tinggi kalau teksnya membesar. Kode di bawah mengatur keduanya untuk `article`, elemen untuk sebuah cerita atau berita.",
      },
      {
        title: "Buat ceritanya lebih enak dibaca",
        prompt:
          "Di laptop, baris di halaman ini memanjang di seluruh layar. Tulis aturan untuk `main`: lebarnya tidak pernah lebih dari sekitar `60ch`, dan tinggi setiap baris 1,5 kali ukuran teksnya (di CSS `1.5`). Coba juga di HP, karena di situ tidak boleh ada yang keluar dari layar",
        checks: [
          "Halamannya lebih lebar dari layar, jadi orang harus menggesernya ke samping",
          "Di laptop barisnya masih terlalu panjang, atau malah jadi pendek sekali",
          "Barisnya masih terlalu rapat",
          "Dengan teks yang lebih besar, baris-barisnya saling bertumpuk",
        ],
        hints: [
          "Kamu butuh dua properti di satu aturan: satu untuk lebar maksimal main, dan satu untuk tinggi barisnya",
          "Di HP, main harus bisa jadi lebih sempit. Properti mana di langkah bacaan terakhir yang membolehkan itu?",
          "Tulis aturan untuk main dengan max-width berisi 60ch, dan line-height berisi 1.5 tanpa satuan",
        ],
      },
    ],
  },
  boxes: {
    title: "Padding, border, dan margin",
    summary: "Beri ruang di dalam elemen atau di sekelilingnya",
    blocks: [
      {
        title: "Setiap elemen adalah kotak dengan ruang di sekelilingnya",
        body: "Browser menggambar setiap elemen sebagai kotak. Ada tiga hal yang bisa kamu atur di sekeliling isinya. `padding` adalah ruang antara isi dan pinggir kotak. `border` adalah garis di pinggir itu. `margin` adalah ruang di luar kotak, antara kotak itu dan elemen lain.\n\nKalau kotaknya punya `background`, yaitu warna latar, padding ikut berwarna. Margin tidak, karena letaknya di luar kotak.\n\nDi gambar ini, satu lukisan dengan bingkainya adalah satu elemen. Pinggiran kuning di sekeliling lukisan adalah padding, bingkainya adalah border, dan tembok di antara dua bingkai adalah margin. Di kode, `2px solid gray` artinya garis abu-abu setebal 2 piksel yang tidak putus-putus.",
      },
      {
        title: "Teks yang menempel di pinggir kartu",
        prompt:
          "Setiap layangan punya kartu kuning, dan teksnya menempel di pinggir. Beri setiap kartu ruang sekitar `1rem` di antara teks dan pinggirnya, di keempat sisi. Ruang itu juga harus kuning",
        checks: [
          "Teksnya masih menempel di pinggir kartu",
          "Sudah ada ruang di kiri dan kanan teksnya, tapi belum di atas dan di bawahnya",
          "Kartunya kehilangan warnanya",
        ],
        hints: [
          "Ruangnya harus ada di dalam kartu, atau di luarnya?",
          "Ruangnya harus sewarna dengan kartunya. Dari dua jenis ruang itu, mana yang ikut warna latar?",
          "Tulis aturan untuk .card yang mengisi padding dengan 1rem",
        ],
      },
      {
        title: "Kartu yang saling menempel",
        prompt:
          "Teksnya sekarang punya ruang, tapi kartu-kartunya menempel, jadi kelihatan seperti satu kartu besar. Beri ruang putih di antaranya. Ukuran kartunya sendiri tidak boleh berubah",
        checks: [
          "Kartunya masih saling menempel",
          "Sekarang ada ruang di antara kartunya, tapi sempit sekali, jadi masih kelihatan seperti satu",
          "Kartunya jadi lebih besar. Ruangnya harus ada di luar kartu",
        ],
        hints: [
          "Ruangnya harus putih, dan kartunya kuning. Jadi ruang itu di dalam atau di luar kartu?",
          "Di gambar tadi, ini tembok di antara dua bingkai",
          "Tulis aturan untuk .card dengan margin. Dengan margin-bottom, kamu cuma mengatur ruang di bawah setiap kartu",
        ],
      },
      {
        title: "Margin di sebuah tombol",
        question:
          "Sebuah tombol bertuliskan Pesan, dan katanya menempel di pinggir tombol. Rekan setimmu menambahkan `margin: 1rem` ke tombol itu. Apa yang kamu lihat?",
        options: [
          "Ada ruang di antara kata itu dan pinggir tombol",
          "Tombolnya menjauh dari elemen di sekitarnya, dan katanya masih menempel di pinggir",
          "Tidak ada yang berubah, karena tombol tidak bisa punya margin",
        ],
        why: "Margin ada di luar kotak, jadi cuma memberi ruang di antara tombol dan elemen lain. Ruang di antara kata dan pinggirnya adalah padding. Dengan padding, tombolnya sendiri juga jadi lebih besar, jadi lebih gampang ditekan dengan jempol",
      },
      {
        title: "Taruh halamannya di tengah",
        prompt:
          "Di laptop, `main` ada di sebelah kiri layar. Taruh di tengah, dengan ruang yang sama di kedua sisi. `margin-inline` mengatur margin di kiri dan kanan. Kalau nilainya `auto`, browser membagi sisa ruangnya sama rata di kedua sisi",
        checks: [
          "Halamannya belum di tengah, karena satu sisi punya ruang lebih banyak dari sisi yang lain",
          "Halamannya sekarang lebih lebar dari layar",
          "Di HP, halamannya jadi terlalu sempit",
        ],
        hints: [
          "Ruang di kiri dan di kanan harus sama di setiap layar, yang lebar maupun yang sempit",
          "Margin yang tetap cuma pas untuk satu lebar layar. Nilai mana yang membuat browser menghitungnya sendiri?",
          "Tulis aturan untuk main yang mengisi margin-inline dengan auto",
        ],
      },
    ],
  },
  "in-a-row": {
    title: "Menjajarkan elemen dengan flex",
    summary: "Buat menu, header, dan tombol yang muat juga di HP",
    blocks: [
      {
        title: "Flex menjajarkan semua isi sebuah kotak",
        body: "Judul, paragraf, dan daftar biasanya tersusun ke bawah, karena masing-masing memakai satu baris penuh. Supaya elemen bersebelahan, tambahkan `display: flex` ke elemen yang mengelilinginya.\n\nFlex mengatur elemen yang langsung ada di dalam kotak itu. Kalau sebuah `div` berisi tiga tombol, flex-nya ditulis di `div`, dan tiga tombol itu jadi berjajar. Elemen di dalam tombolnya tidak ikut pindah.\n\nDua properti lagi mengatur ruangnya. `gap` adalah jarak di antara elemen. `justify-content` mengatur sisa ruang di jajaran itu. Di kode di bawah nilainya `center`, jadi tombolnya ada di tengah, dengan jarak `1rem` di antaranya.",
      },
      {
        title: "Jajarkan link di menu",
        prompt:
          "Tiga link di menunya tersusun ke bawah. Buat bersebelahan, dengan jarak sekitar `1rem` di antaranya. Aturan yang sudah ada cuma menghilangkan titik di depan link-nya",
        checks: [
          "Link-nya masih tersusun ke bawah",
          "Link-nya sudah berjajar, tapi rapat sekali, jadi jempol orang gampang salah tekan",
          "Menunya sekarang lebih lebar dari HP, jadi sebagian ada di luar layar",
        ],
        hints: [
          "Ini diatur di link-nya sendiri, atau di elemen yang mengelilinginya?",
          "Lihat HTML-nya. Setiap link ada di dalam li. Elemen mana yang langsung menampung ketiga li itu?",
          "Tulis aturan untuk .menu dengan display berisi flex, dan gap 1rem",
        ],
      },
      {
        title: "Tiga kartu yang tidak berpindah",
        question:
          "Tiga kartu, masing-masing dengan class `card`, ada di dalam `div` dengan class `cards`. Seseorang mau menjajarkan kartunya dan menulis aturan ini. Kartunya tidak berpindah. Kenapa?",
        options: [
          "Flex cuma bisa dipakai di dalam `nav`",
          "Tanpa `gap`, elemennya tidak akan berjajar",
          "Aturannya mengatur isi setiap kartu, bukan kotak yang mengelilingi kartunya",
        ],
        why: "Flex menjajarkan elemen yang langsung ada di dalam sebuah kotak. Di sini kotaknya adalah satu kartu, jadi isi kartu itu yang berjajar dan kartunya tetap di tempat. Aturannya harus untuk `.cards`, karena tiga kartu itu langsung ada di dalamnya. `gap` cuma menambah jarak, jadi tanpa itu pun tetap berjajar",
      },
      {
        title: "Header dengan nama dan menu",
        prompt:
          "Taruh nama tokonya di kiri header, dan menunya di kanan di jajaran yang sama. Untuk `justify-content`, nilai `space-between` menaruh semua sisa ruang di antara elemennya. Huruf namanya lebih besar dari menu, jadi sejajarkan bagian tengah keduanya. Untuk itu ada `align-items`, yang mengatur setinggi apa letak elemen di sebuah jajaran, dan nilainya juga bisa `center`",
        checks: [
          "Nama dan menunya belum bersebelahan",
          "Menunya belum sampai ke sisi kanan",
          "Bagian tengah nama dan bagian tengah menu belum sama tinggi",
          "Halamannya sekarang lebih lebar dari layar",
        ],
        hints: [
          "Nama dan menunya langsung ada di dalam satu elemen. Semuanya kamu atur di elemen itu",
          "Kamu butuh tiga properti: satu untuk jajarannya, satu untuk sisa ruangnya, dan satu untuk tingginya",
          "Tulis aturan untuk .top dengan display flex, justify-content space-between, dan align-items center",
        ],
      },
      {
        title: "Enam tombol yang tidak muat di HP",
        prompt:
          "Orang memilih warna kertas dengan salah satu dari enam tombol ini. Di kode yang sudah ada, `white-space: nowrap` membuat kata-kata di satu tombol tetap di satu baris. Di laptop semuanya muat di satu baris, tapi di HP ada yang keluar dari layar.\n\nBuat tombol yang tidak muat pindah ke baris berikutnya. Properti `flex-wrap` yang menentukan itu. Kalau tidak ditulis, nilainya `nowrap`, dan bisa diisi `wrap`. Beri juga jarak sekitar `0.75rem` di antara tombolnya, dan di antara barisnya. Coba juga dengan teks yang lebih besar",
        checks: [
          "Di laptop keenam tombolnya muat di satu baris, tapi sekarang jadi lebih dari satu baris",
          "Di HP ada tombol yang keluar dari layar, jadi orang tidak melihat warna itu",
          "Tombolnya terlalu rapat. Butuh jarak sekitar 0.75rem, juga di antara dua baris",
          "Dengan teks yang lebih besar, ada tombol yang keluar dari layar lagi",
        ],
        hints: [
          "Tombolnya sudah berjajar. Kamu cuma perlu mengatur apa yang terjadi kalau satu baris sudah penuh",
          "Kamu butuh dua properti: satu supaya tombolnya bisa pindah ke baris berikutnya, dan satu untuk jaraknya",
          "Tulis aturan untuk .colors dengan flex-wrap berisi wrap, dan gap 0.75rem",
        ],
      },
    ],
  },
  "checkpoint-basic": {
    title: "Halaman untuk bengkel sepeda",
    summary: "Buat halaman kecil yang bisa dipakai semua pelanggan Nisa",
    blocks: [
      {
        title: "Yang Nisa butuhkan",
        body: "Nisa memperbaiki sepeda di garasi belakang stasiun. Bengkelnya dinamai Bicycle doctor. Pelanggannya selalu menanyakan dua hal yang sama: berapa biaya perbaikannya, dan bisa tidak ditelepon kalau sudah selesai? Dia mau satu halaman kecil yang menjawab keduanya.\n\nPelanggan setianya Budi. Budi tunanetra, dan HP-nya membacakan halaman. Yang lain kebanyakan membuka halamannya di jalan, di HP kecil di bawah sinar matahari. Ada juga yang mengatur teksnya jadi lebih besar.\n\nDi checkpoint ini kamu membuat halaman dengan harganya, lalu formulir tempat orang meninggalkan nomor telepon, dan setelah itu mengatur tampilan sebuah kartu dan dua tombol.",
      },
      {
        title: "Buat halaman dengan harganya",
        prompt:
          "Halamannya masih kosong. Judul utamanya `Bicycle doctor`. Di bawahnya ada bagian dengan judul `Prices`, berisi daftar dengan dua isi: `Flat tire, $5` dan `New brakes, $12`. Nanti di atas semua ini ada menu, dan Budi mau melewatkannya. Jadi taruh semuanya di area yang bisa langsung dituju screen reader-nya",
        checks: [
          'Budi tidak mendengar judul utama bertuliskan "Bicycle doctor"',
          'Budi melompat dari judul ke judul, tapi tidak menemukan "Prices" sebagai bagian halaman',
          "Budi tidak mendengar daftar yang berisi dua harga itu",
          "Budi tidak bisa langsung melompat ke harganya, karena belum ada di bagian utama halaman",
          "Urutannya belum benar. Pertama nama halamannya, lalu Prices, lalu daftarnya",
        ],
        hints: [
          "Kamu butuh satu area yang mengelilingi semuanya, dua judul yang beda tingkat, dan sebuah daftar",
          "Baca apa kata screen reader. Apakah bagian utama, tingkat kedua judul, dan jumlah isi daftarnya disebut?",
          "Buka main. Tulis h1, h2, dan ul dengan dua elemen li di dalamnya, lalu tutup main",
        ],
      },
      {
        title: "Tanyakan nomor telepon",
        prompt:
          "Orang meninggalkan nomornya, supaya Nisa bisa menelepon kalau sepedanya sudah selesai. Di dalam formulirnya, tambahkan kolom dengan label `Phone number`. Di HP kolomnya menampilkan tombol angka, dan browser bisa mengisinya. Di bawahnya ada tombol bertuliskan `Call me`. Waktu tombol itu ditekan, nomornya harus ikut terkirim",
        checks: [
          "Belum ada kolom untuk mengetik",
          "Kolom ini dibuat untuk jumlah, jadi angka 0 di awal nomor telepon bisa hilang",
          "Harusnya ada tepat satu kolom untuk mengetik",
          'Kolomnya belum punya label "Phone number" yang tetap kelihatan waktu orang mengetik',
          "Di HP kolom ini menampilkan keyboard huruf, padahal orang cuma butuh angka",
          "Browser tidak bisa mengisi nomornya, karena kolom ini tidak menyebut apa yang diminta",
          "Nomornya tidak ikut dikirim bersama formulirnya, karena kolom ini tidak punya nama untuk mengirimnya",
          'Budi tidak menemukan tombol bertuliskan "Call me", atau tidak bisa sampai ke sana',
        ],
        hints: [
          "Kamu butuh tiga elemen: satu untuk kata-katanya, satu untuk tempat mengetik, dan satu untuk ditekan",
          "Kolomnya butuh atribut untuk keyboard, untuk pengisian otomatis, dan untuk pengiriman. Nomor telepon punya type sendiri",
          "Tulis label dengan for, input dengan id, name, type tel, dan autocomplete tel, lalu sebuah button",
        ],
      },
      {
        title: "Atur tampilan kartu dan tombolnya",
        prompt:
          "Teks di kartunya terlalu pucat untuk dibaca di bawah matahari, dan menempel di pinggir. Beri kontras minimal 4,5, dan ruang di keempat sisi. Ukurannya harus mengikuti ukuran teks pilihan orang. Dua tombolnya bersebelahan kalau muat, dan tersusun ke bawah kalau tidak, dengan jarak di antaranya. Di HP tidak boleh ada yang keluar dari layar, juga dengan teks yang lebih besar",
        checks: [
          "Teks di kartunya masih susah dibaca. Kontrasnya di bawah 4,5",
          "Teks di kartunya masih menempel di pinggir",
          "Di laptop dua tombolnya muat bersebelahan, tapi sekarang belum",
          "Dua tombolnya terlalu rapat",
          "Ada yang keluar dari layar",
          "Untuk orang yang mengatur teks di browsernya dua kali lebih besar, teks di kartunya tetap kecil",
          "Dengan teks yang lebih besar di HP kecil, ada yang keluar layar",
          "Di HP kecil dengan teks yang lebih besar, dua tombolnya terhimpit. Kalau tidak muat, yang satu harus pindah ke bawah yang lain",
        ],
        hints: [
          "Kamu butuh dua aturan: satu untuk kartunya, dan satu untuk elemen yang mengelilingi dua tombol itu",
          "Kartunya butuh warna lain, satuan lain untuk ukuran teksnya, dan ruang di dalamnya. Tombolnya butuh jajaran, dan cara untuk pindah ke baris berikutnya",
          "Beri .card warna gelap, font-size dalam rem, dan padding. Beri .buttons display flex, flex-wrap wrap, dan gap",
        ],
      },
      {
        title: "Jelaskan apa yang Budi dengar",
        question:
          "Keponakan Nisa juga membuat halaman ini, dan katanya tampilannya persis sama dengan punyamu. Ini tiga baris dari kodenya. Jelaskan ke dia apa yang Budi dengar di setiap baris, dan apa yang harus dia ubah.",
        sample:
          "Budi tidak bisa melihat bahwa huruf di baris pertama besar. HP-nya membacakan Bicycle doctor sebagai teks biasa, dan dia tidak pernah sampai ke situ waktu melompat dari judul ke judul. Ganti dengan h1. Fotonya tidak punya alt, jadi HP-nya mungkin membacakan nama file-nya, garage.jpg. Beri alt yang menjelaskan isi fotonya. Tulisan di kolom telepon mungkin dibacakan, tapi hilang begitu orang mengetik, jadi tidak ada yang bisa mengecek kolom itu untuk apa. Beri label yang dihubungkan dengan for dan id. Tampilan halamannya bisa tetap sama, dan Budi juga bisa memakainya.",
      },
    ],
  },
}
