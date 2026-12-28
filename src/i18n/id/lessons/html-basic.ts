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
    title: "Halaman itu sebuah pohon",
    summary: "Beri tiap teks sebuah tag yang bilang dia itu apa",
    blocks: [
      {
        title: "Bilang tiap bagian itu apa",
        body: "Halaman web berawal dari teks polos. Kamu memberi tahu sebuah teks itu apa dengan menaruhnya di antara dua tag: satu di awal, dan satu lagi dengan garis miring di akhir. Bersama teks di dalamnya, itu namanya elemen. `h1` adalah judul yang menamai halaman. `p` adalah paragraf, teks biasa.",
      },
      {
        title: "Halaman kosong",
        prompt:
          "Pak Tarno membuat layangan, dan ini halamannya. Masih kosong. Beri judul yang menamai halaman ini: `Kites by Pak Tarno`. Perhatikan halamannya selagi kamu mengetik, dan apa kata screen reader-nya. Itu program yang membacakan halaman untuk orang yang tidak bisa melihatnya",
        checks: [
          'Halamannya belum menampilkan "Kites by Pak Tarno"',
          "Tulisannya sudah ada, tapi masih teks biasa. Screen reader belum menyebutnya judul",
          "Sudah jadi judul, tapi bukan judul yang menamai seluruh halaman. Dengarkan tingkatnya",
        ],
        hints: [
          "Teks saja belum punya arti. Harus ada sesuatu di depannya dan di belakangnya",
          "Di langkah bacaan, nama toko kuenya memakai tag yang kamu butuhkan",
          "Mulai dengan <h1>, lalu namanya, dan akhiri dengan tag yang sama tapi pakai garis miring",
        ],
      },
      {
        title: "Elemen di dalam elemen",
        body: "Elemen bisa menampung elemen lain. Sebuah daftar adalah `ul`, dan tiap isinya adalah `li` sendiri-sendiri. `strong` menandai kata yang paling penting di sebuah kalimat, dan menampilkannya tebal. Jadi halaman itu seperti pohon: tiap elemen tergantung di elemen yang menampungnya, dan ikut ke mana pun dia pindah. Yang terakhir dibuka, ditutup duluan.",
      },
      {
        title: "Apa yang dia buat",
        prompt:
          "Di bawah judulnya ada daftar layangan yang dia jual: `Red diamond`, `Fish`, dan `Dragon`. Orang yang mendengarkan harus tahu bahwa isinya tiga",
        checks: [
          "Belum semua layangan ada di halaman",
          "Namanya sudah ada, tapi screen reader tidak mendengar sebuah daftar",
          "Daftarnya harus berisi tiga, satu untuk tiap layangan. Dengarkan berapa yang dia sebut",
        ],
        hints: [
          "Di sini ada dua jenis elemen yang bekerja sama: satu mengelilingi semuanya, dan satu mengelilingi tiap layangan",
          "Lihat daftar kuenya. Berapa kali ada li, dan apa yang mengelilingi semuanya?",
          "Buka ul, tulis tiga elemen li yang masing-masing berisi satu nama, lalu tutup ul-nya",
        ],
      },
      {
        title: "Dua kata yang penting",
        prompt:
          "Sekarang tambah paragraf di bawah daftarnya: `Every kite is made by hand`. Kata `by hand` yang paling penting, jadi tandai sebagai kata penting",
        checks: [
          'Halamannya belum menampilkan "Every kite is made by hand"',
          "Kalimatnya belum jadi satu paragraf",
          'Belum ada yang bilang bahwa kata "by hand" yang paling penting',
        ],
        hints: [
          "Ini satu elemen di dalam elemen lain, di tengah kalimat",
          "Pai yang habis di langkah bacaan melakukan hal yang sama. Di sini elemen luarnya paragraf",
          "Buka p, ketik kata-kata awalnya, buka strong untuk dua kata terakhir, lalu tutup strong dan tutup p",
        ],
      },
      {
        title: "Urutannya terbalik",
        question:
          "Seseorang menulis ini. Halamannya kelihatan baik-baik saja dan tidak ada error di mana pun. Apa yang akan kamu lakukan?",
        options: [
          "Biarkan, karena kalau salah pasti browser memberi tahu",
          "Tutup strong dulu, baru p",
          "Taruh strong di sekeliling seluruh paragraf",
        ],
        why: "Strong dibuka di dalam p, jadi dia juga berakhir di dalam p. Browser tidak pernah mengeluh soal HTML. Dia menebak maksudmu, dan suatu hari tebakannya salah lalu setengah halaman jadi tebal",
      },
    ],
  },
  headings: {
    title: "Judul itu peta",
    summary:
      "Kenapa angkanya menunjukkan letak sebuah bagian, bukan besar hurufnya",
    blocks: [
      {
        title: "Papan nama di atas lapak",
        body: "Halaman yang panjang itu mirip pasar. Kamu mendongak, membaca papan nama, lalu berjalan ke lapak yang kamu cari. Orang yang mendengarkan juga begitu: satu tombol melompat dari judul ke judul, dan kebanyakan orang mulai dari situ. `h1` menamai halaman, `h2` sebuah bagian, `h3` bagian dari bagian itu. Tulisan besar tanpa tag judul itu lapak tanpa papan.",
      },
      {
        title: "Kapan dia buka",
        prompt:
          "Halamannya punya bagian tentang layangan. Tambahkan bagian kedua yang sama pentingnya, namanya `Opening hours`. Di bawah judulnya ada paragraf biasa: `Every Sunday from 9 to 4`",
        checks: [
          'Dua teks ini belum ada semua di halaman: "Opening hours" dan "Every Sunday from 9 to 4"',
          'Orang yang melompat dari judul ke judul tidak pernah sampai di "Opening hours"',
          'Ini harus jadi satu bagian halaman, sama seperti "Kites". Dengarkan tingkatnya',
          '"Every Sunday from 9 to 4" belum jadi paragraf sendiri',
        ],
        hints: [
          "Dua elemen, satu di bawah yang lain. Cuma yang pertama yang jadi judul",
          "Judul mana di kode yang sudah ada yang sama pentingnya dengan yang baru? Tiru tingkatnya",
          'Sebuah h2 berisi "Opening hours", dan di bawahnya sebuah p berisi jamnya',
        ],
      },
      {
        title: "Kebesaran",
        question:
          "Pak Tarno merasa huruf judul `h2`-nya kebesaran, jadi dia menggantinya dengan `h4`. Apa yang terjadi buat orang yang mendengarkan?",
        options: [
          "Tidak ada yang berubah, hurufnya cuma jadi lebih kecil",
          "Screen reader-nya membacakan bagian itu lebih pelan",
          "Rasanya ada bagian yang hilang: tingkat 1, lalu tiba-tiba tingkat 4",
        ],
        why: "Angkanya menunjukkan letak sebuah bagian. Mereka mendengar ada yang bolong, lalu mencari apa yang terlewat. Ukuran itu urusan CSS, dan itu datang beberapa pelajaran lagi",
      },
      {
        title: "Bagian dari sebuah bagian",
        prompt:
          "Di bawah jam bukanya masih ada yang perlu dijelaskan soal satu musim. Tambahkan judul `When it rains` yang termasuk bagian jam buka, dan paragraf di bawahnya: `Closed, because paper gets wet`",
        checks: [
          'Belum ada judul bernama "When it rains"',
          'Sekarang dia terdengar seperti bagian baru, atau seperti ada tingkat yang dilewati. Tempatnya di dalam "Opening hours"',
          'Di bawahnya harus ada paragraf: "Closed, because paper gets wet"',
        ],
        hints: [
          "Dia termasuk bagian yang mana, dan tingkat berapa bagian itu?",
          '"Opening hours" ada di tingkat 2. Isinya satu tingkat lebih dalam',
          'Sebuah h3 berisi "When it rains", lalu sebuah p berisi alasannya',
        ],
      },
      {
        title: "Papan nama, atau cuma besar",
        question: "Mana yang sebaiknya jadi judul?",
        groups: ["Judul", "Teks biasa"],
        items: [
          {
            text: "Tulisan kecil abu-abu, Cara ke sini, tepat di atas jadwal bus",
            why: "Kecil, tapi dia menamai isi di bawahnya. Orang yang mencari bus mau mendarat di situ",
          },
          {
            text: "Harga sebuah layangan, dengan huruf paling besar di halaman",
            why: "Besar, tapi di bawahnya tidak ada yang jadi isinya. Dia cuma fakta tentang layangan itu",
          },
          {
            text: "Kata pengunjung, di atas dua belas cerita pendek",
            why: "Dua belas cerita itu isinya, jadi layak dituju",
          },
          {
            text: "Kalimat tebal di tengah cerita: jangan main dekat kabel listrik",
            why: "Memang penting, tapi masih bagian dari cerita. Dia cukup dapat strong, dan ceritanya lanjut",
          },
          {
            text: "Terima kasih sudah mampir, dengan huruf keriting di paling akhir",
            why: "Setelah itu tidak ada apa-apa. Melompat ke sana sama saja dengan mendatangi lapak kosong",
          },
          {
            text: "Nama tiap layangan, di atas foto, ukuran, dan ceritanya",
            why: "Tiap nama memulai bagian kecil sendiri, dan orang melompat ke layangan yang mereka mau",
          },
        ],
        hint: "Apakah ada sesuatu di bawahnya yang jadi isinya, sampai orang mau melompat ke situ?",
      },
    ],
  },
  "link-or-button": {
    title: "Link atau tombol",
    summary: "Kenapa yang kelihatannya tombol belum tentu tombol",
    blocks: [
      {
        title: "Pergi ke suatu tempat, atau melakukan sesuatu",
        body: "Link membawa orang ke suatu tempat, dan alamatnya ada di `href`. `href` itu atribut: sebuah nama, lalu `=`, lalu nilai di dalam tanda kutip, di tag pertama. `button` melakukan sesuatu di sini juga. Dua-duanya bisa lebih dari yang kelihatan. Di kebanyakan browser, tombol Tab berhenti di situ, Enter menekannya, dan screen reader menyebut dia itu apa.",
      },
      {
        title: "Jalan ke sana",
        prompt:
          "Di halaman `/map` ada peta. Tambahkan sesuatu yang membawa orang ke sana. Screen reader bisa mengumpulkan semua link di sebuah halaman tanpa teks di sekitarnya, jadi pilih kata yang menjelaskan ke mana link ini pergi",
        checks: [
          "Belum ada apa pun di halaman yang membawa orang ke suatu tempat. Dengarkan: harusnya terdengar link",
          "Link-nya tidak menuju ke /map",
          "Link-nya tidak punya kata-kata, jadi tidak ada yang tahu dia ada",
          "Di daftar yang isinya cuma link, kata-kata ini tidak menjelaskan ke mana dia pergi",
          "Sekarang ada tombol di dalam link-nya. Pilih salah satu",
        ],
        hints: [
          "Dia membawa orang ke halaman lain. Itu link atau tombol?",
          "Link ke daftar kue punya dua bagian: tujuannya di dalam tag pertama, dan kata-katanya di antara dua tag",
          'Sebuah elemen a dengan href berisi /map, dan kata-kata seperti "Map to the workshop" di dalamnya',
        ],
      },
      {
        title: "Suara angin",
        prompt:
          "Di halaman ini orang harus bisa mendengar suara layangan ditiup angin. Tambahkan sesuatu untuk ditekan yang bertuliskan `Hear the wind`. Dia tidak membawa orang ke halaman lain",
        checks: [
          'Halamannya belum menampilkan "Hear the wind"',
          "Dia terdengar sebagai link, padahal link membawa orang pergi. Yang ini tetap di halaman",
          "Kata-katanya ada, tapi tidak ada yang tahu bahwa ini bisa ditekan, dan tombol Tab melewatinya",
        ],
        hints: [
          "Dia membawa orang ke suatu tempat, atau melakukan sesuatu di sini?",
          "Lilin di langkah bacaan dinyalakan dengan cara yang sama",
          "Sebuah elemen button yang isinya cuma kata-katanya",
        ],
      },
      {
        title: "Kalau aku klik, jalan kok",
        question:
          "`div` itu kotak polos tanpa arti. Seseorang mengecatnya mirip tombol dan memberinya kode yang jalan waktu diklik. Dengan mouse, semuanya lancar. Sebenarnya bagaimana?",
        options: [
          "Tombol Tab melewatinya, dan screen reader tidak menyebutnya tombol",
          "Tidak ada masalah, karena semua yang bisa diklik itu tombol",
          "Lama-lama browser memblokir klik di sebuah div",
        ],
        why: "Tanpa mouse, kamu tidak bisa sampai ke sana, dan orang yang mendengarkan tidak tahu bahwa kotak itu bisa ditekan. Elemen button sudah membawa semuanya sendiri: Tab, Enter, spasi, dan namanya bersama kata tombol",
      },
      {
        title: "Yang mana ini",
        question: "Masing-masing ini sebaiknya jadi apa?",
        groups: ["Link", "Tombol"],
        items: [
          {
            text: "Foto festival tahun lalu, di halaman tersendiri",
            why: "Dia punya alamat. Kamu bisa mengirimnya ke teman",
          },
          {
            text: "Tampilkan password yang sedang kuketik",
            why: "Kamu tetap di tempat, dan ada yang berubah",
          },
          {
            text: "Masukkan layangan ini ke keranjang",
            why: "Yang berubah isi keranjangnya. Membukanya lagi di tab baru tidak masuk akal",
          },
          {
            text: "Lompat ke daftar harga, lebih bawah di halaman ini",
            why: "Dia membawamu ke suatu tempat, walaupun tempatnya di halaman yang sama",
          },
          {
            text: "Kotak warna-warni bertuliskan Layangan yang membuka halaman layangan",
            why: "Kelihatannya seperti sesuatu untuk ditekan, tapi dia membawamu ke alamat lain. Bukan tampilan yang menentukan",
          },
          {
            text: "Tiga garis di pojok yang membuka lipatan menu",
            why: "Tidak ada halaman baru, tidak ada tempat baru. Menunya buka tutup di sini juga",
          },
        ],
        hint: "Bisa tidak dibuka di tab baru, atau dikirim ke teman?",
      },
      {
        title: "Yakinkan rekan setim",
        question:
          "Seorang rekan setim membuat seluruh halaman pesanan dengan div yang bisa diklik. Kamu tanya kenapa. Jawabannya: ini persis seperti desainnya, sudah aku tes, dan jalan. Jelaskan buat siapa ini tidak jalan, dan apa yang akan kamu ubah.",
        sample:
          "Ini jalan buat orang yang pakai mouse dan matanya sehat. Coba cuma pakai keyboard: Tab melompati semua div itu, jadi orang yang tidak bisa memegang mouse tidak bisa memesan. Dengan screen reader kamu mendengar Order, tapi tidak tahu bahwa itu tombol, jadi kamu tidak akan menekannya. Ganti jadi elemen button. Dia sudah membawa Tab, Enter, dan sebutan yang benar, dan dengan CSS tampilannya bisa persis seperti desainnya.",
      },
    ],
  },
  pictures: {
    title: "Gambar dalam kata-kata",
    summary: "Apa yang disampaikan foto ke orang yang tidak bisa melihatnya",
    blocks: [
      {
        title: "Ceritakan lewat telepon",
        body: "`img` menaruh gambar di halaman. Tidak ada isi di dalamnya, jadi dia tidak punya tag penutup. `src` adalah nama file-nya. `alt` mengatakan hal yang sama dengan gambarnya, tapi dalam kata-kata. Screen reader membacakannya, dan semua orang melihatnya kalau file-nya tidak sampai. Tulis seperti kamu menceritakan fotonya ke teman lewat telepon: yang penting saja, satu kalimat.",
      },
      {
        title: "Si naga",
        prompt:
          "Ada foto di file `dragon-kite.jpg`. Isinya layangan dengan kepala naga merah, dan ekor dari lingkaran hijau dan kuning. Taruh di bawah judulnya, dengan kata-kata untuk orang yang tidak bisa melihatnya. Tulis dalam bahasa Inggris, seperti halamannya",
        checks: [
          "Belum ada foto di halaman, atau nama file-nya belum benar",
          "Dengarkan fotonya. Orang yang tidak bisa melihat belum tahu isinya apa",
          "Itu nama file-nya, dan itu tidak menjelaskan apa-apa soal isi fotonya",
          'Judulnya sudah bilang "Dragon". Ceritakan sedikit lagi: yang ini kelihatannya seperti apa?',
        ],
        hints: [
          "Dia butuh dua atribut: satu menyebut file yang mana, satu lagi menyebut isinya",
          "Lihat kue lemonnya. Apa yang akan kamu ceritakan ke teman lewat telepon soal layangan ini?",
          "Sebuah img dengan src berisi dragon-kite.jpg, dan alt berisi kepalanya, ekornya, dan warnanya",
        ],
      },
      {
        title: "Tidak ada yang perlu dibilang",
        body: "Ada gambar yang cuma mempercantik halaman, seperti garis awan, atau mengatakan hal yang sama dengan tulisan di sebelahnya. Menceritakannya cuma bikin berisik. Beri `alt` kosong, dua tanda kutip tanpa isi, dan screen reader lewat begitu saja. Itu beda dengan tidak menulis `alt` sama sekali. Kalau begitu, dia sering malah membacakan nama file-nya.",
      },
      {
        title: "Segaris awan",
        prompt:
          "Taruh gambar `wave.svg` di antara dua bagian ini. Gunanya cuma supaya cantik, jadi orang yang mendengarkan tidak perlu tahu dia ada",
        checks: [
          "Awannya belum ada di halaman, atau nama file-nya belum benar",
          "Dengarkan: di antara dua bagian itu, screen reader berhenti di awannya",
        ],
        hints: [
          "Halamannya harus menampilkan gambarnya, dan screen reader tidak boleh menyebutnya",
          "Remah-remah di langkah bacaan dilewati dengan cara yang sama. Tidak menulis alt sama sekali hasilnya justru kebalikannya",
          'Sebuah img dengan src berisi wave.svg, dan alt="" tanpa isi',
        ],
      },
      {
        title: "Pakai kata atau tidak",
        question: "Apa isi `alt` untuk tiap gambar ini?",
        groups: ["Kata-kata", "Kosong"],
        items: [
          {
            text: "Foto satu-satunya layangan yang bisa dipesan di halaman ini",
            why: "Bentuknya menentukan orang jadi memesan atau tidak",
          },
          {
            text: "Hiasan melengkung di bawah tiap judul, sama di semua halaman",
            why: "Mendengar soal hiasan dua belas kali tidak membantu siapa pun",
          },
          {
            text: "Peta gambar tangan dengan jalan dari stasiun",
            why: "Isinya fakta: jalan yang mana, sisi yang mana. Orang yang tidak bisa melihatnya juga butuh itu",
          },
          {
            text: "Telepon kecil, tepat di depan teks Hubungi kami",
            why: "Teksnya sudah bilang begitu. Kalau dua-duanya bicara, screen reader menyebut hal yang sama dua kali",
          },
          {
            text: "Telepon yang berdiri sendiri, yang kamu tekan untuk menelepon",
            why: "Tidak ada teks di sekitarnya, jadi tanpa nama dia cuma tombol yang diam saja",
          },
        ],
        hint: "Singkirkan gambarnya. Apakah halamannya masih menyampaikan semuanya?",
      },
    ],
  },
  forms: {
    title: "Tiap kolom punya label",
    summary: "Buat formulir yang bisa diisi siapa saja",
    blocks: [
      {
        title: "Tanda nama untuk kolom",
        body: "`input` adalah kolom untuk mengetik. Sendirian, dia cuma kotak kosong, dan screen reader cuma bilang kolom isian. `label` memberinya nama. `for` di label berisi `id` milik kolomnya, satu kata karanganmu sendiri, seperti tanda nama yang diikat ke koper. Jari juga terbantu: ketuk kata-katanya, dan kamu langsung masuk ke kolomnya.",
      },
      {
        title: "Siapa yang datang",
        prompt:
          "Tiap Minggu, Pak Tarno mengajari orang membuat layangan. Untuk mendaftar, mereka mengisi nama. Tambahkan kolom yang namanya `Your name`",
        checks: [
          "Belum ada kolom untuk mengetik",
          'Halamannya tidak menampilkan "Your name" dengan jelas. Coba ketik sesuatu di kolomnya: namanya masih kelihatan?',
          "Kata-kata dan kolomnya bersebelahan, tapi tidak saling kenal. Klik kata-katanya: tidak terjadi apa-apa",
          "Sebuah id itu satu kata, tanpa spasi di dalamnya",
        ],
        hints: [
          "Ada dua elemen yang berpasangan: kata-katanya, dan kotak untuk mengetik",
          "Di langkah bacaan, kata yang sama muncul di dua tempat: town. Itu yang mengikat keduanya",
          'Sebuah label dengan for, sebuah input dengan id, dan kata yang sama di keduanya. Di antara tag label-nya tertulis "Your name"',
        ],
      },
      {
        title: "Kecil dan rapi",
        question:
          "Seseorang tidak menulis label, dan menaruh kata-katanya di dalam kolom sebagai placeholder. Hemat satu baris. Apa masalahnya?",
        options: [
          "Tidak ada, placeholder itu label yang duduk di dalam kolom",
          'Browser mengirim "Your name" sebagai nama orangnya',
          "Kata-katanya hilang begitu kamu mengetik, jadi kamu tidak bisa mengecek kolom itu untuk apa",
        ],
        why: "Bayangkan formulir panjang setelah kamu selesai menelepon: semua kolom terisi, dan tidak satu pun menyebut dia untuk apa. Warna abu-abunya juga susah dibaca, dan ada orang yang mengira kolomnya sudah terisi. Placeholder boleh berisi contoh, di sebelah label sungguhan",
      },
      {
        title: "Jenis kolom yang pas",
        body: 'Beri tahu browser apa isi sebuah kolom, dan dia akan membantu. Dengan `type="email"`, HP menampilkan keyboard yang ada @-nya. Dengan `autocomplete="email"`, browser menawarkan untuk mengisinya, dan itu sangat menolong orang yang mengetiknya pelan atau gampang lupa. `form` menampung kolom-kolom yang dikirim bersama. Di dalamnya, tiap kolom butuh `name`, kalau tidak isinya ketinggalan.',
      },
      {
        title: "Ke mana membalasnya",
        prompt:
          "Dia membalas lewat email. Tambahkan kolom bernama `Email`, yang di HP menampilkan keyboard dengan @ dan bisa diisi oleh browser. Isinya harus ikut terkirim bersama namanya",
        checks: [
          "Harusnya sekarang ada dua kolom, satu untuk nama dan satu untuk email",
          "Halamannya tidak menampilkan kata Email dengan jelas",
          "Kata Email dan kolom barunya tidak saling kenal. Klik katanya: tidak terjadi apa-apa",
          "Di sini HP menampilkan keyboard biasa, tanpa @",
          "Browser tidak tahu harus mengisi apa di sini, jadi orang harus mengetik semuanya",
          "Isinya ketinggalan waktu formulirnya dikirim, karena tidak ada yang tahu ini namanya apa",
          "Kolom nama kehilangan labelnya. Dua kolom tidak bisa berbagi satu id",
        ],
        hints: [
          "Ini label dan kolom lagi, dan kolomnya menyebut tiga hal lagi soal dirinya",
          "Kolom telepon di langkah bacaan melakukan hal yang sama untuk nomor telepon",
          "Input-nya punya id, name, type, dan autocomplete, dan keempatnya berisi email. Label-nya menunjuk ke id itu",
        ],
      },
      {
        title: "Sama anak kecil",
        prompt:
          'Anak-anak boleh ikut, tapi dia mau tahu dulu. Tambahkan kotak untuk dicentang, namanya `I\'m bringing a child`. Itu sebuah `input` dengan `type="checkbox"`. Label juga bisa mengelilingi kolom dan kata-katanya, dan kalau begitu dia tidak butuh `for`',
        checks: [
          "Belum ada kotak untuk dicentang",
          'Kotaknya belum terhubung dengan kata "I\'m bringing a child". Klik kata-katanya: tidak terjadi apa-apa',
        ],
        hints: [
          "Kotak untuk dicentang juga input, tapi jenisnya lain",
          "Satu label mengelilingi dua hal. Dua hal mana yang berpasangan?",
          "Sebuah label berisi dua hal: pertama input dengan type checkbox, lalu kata-katanya",
        ],
      },
    ],
  },
  areas: {
    title: "Namai area besarnya",
    summary: "Biar orang bisa melewati menu dan langsung ke yang mereka cari",
    blocks: [
      {
        title: "Empat area",
        body: "Kebanyakan halaman punya area yang sama. Di atas ada `header` dengan nama situsnya. `nav` berisi link ke halaman lain. Yang dicari orang ada di `main`, dan itu cuma satu. `footer` menutup halaman, dengan alamat atau tulisan kecil. Kamu tidak melihat bedanya. Orang yang mendengarkan bisa langsung melompat ke `main`, dan melewati menu di setiap halaman.",
      },
      {
        title: "Menunya",
        prompt:
          "Sekarang situsnya punya halaman lain. Tambahkan area untuk mencari jalan, berisi dua link: `Kites` menuju `/kites`, dan `Workshop` menuju `/workshop`",
        checks: [
          'Halamannya butuh dua link: "Kites" dan "Workshop"',
          'Ada link yang salah tujuan: "Kites" ke /kites, dan "Workshop" ke /workshop',
          "Kedua link-nya masih lepas, atau salah satunya. Screen reader belum menyebutnya navigasi",
        ],
        hints: [
          "Ada satu elemen yang mengelilingi kedua link. Dia menjelaskan link-link itu untuk apa",
          "Dari empat area tadi, mana yang berisi link ke halaman lain?",
          "Buka nav, tulis dua elemen a dengan href, lalu tutup nav",
        ],
      },
      {
        title: "Yang tidak kelihatan",
        question:
          "Di versi lama halamannya, keempat area itu cuma `div` polos. Kamu menggantinya jadi header, nav, main, dan footer, dan halamannya kelihatan persis sama. Apa ada gunanya?",
        options: [
          "Tidak, kalau tidak ada yang kelihatan beda, berarti tidak ada yang berubah",
          "Ya, orang yang mendengarkan sekarang bisa langsung melompat ke bagian yang dia mau",
          "Ya, browser menampilkan keempatnya lebih cepat daripada div",
        ],
        why: "Halaman itu lebih dari tampilannya. Dengan div, menunya dibacakan lagi di setiap halaman sebelum isinya mulai. Dengan area, cukup satu tombol",
      },
      {
        title: "Yang mereka cari",
        prompt:
          "Halaman ini tentang satu layangan. Taruh yang dicari orang di area yang tepat: judul yang menamai halaman, `Dragon`, dan paragraf bertuliskan `Two meters long, and it hums`",
        checks: [
          "Belum ada bagian utama yang bisa dituju orang",
          'Di bagian utama belum ada judul bernama "Dragon"',
          '"Dragon" itu nama seluruh halaman ini, tapi terdengar seperti satu bagiannya saja. Dengarkan tingkatnya',
          'Paragraf "Two meters long, and it hums" belum ada di bagian utama',
        ],
        hints: [
          "Satu area mengelilingi dua elemen yang sudah kamu kenal",
          "Areanya yang cuma ada satu di tiap halaman. Isinya judul tingkat pertama dan sebuah paragraf",
          "Buka main, tulis h1 dan p di dalamnya, lalu tutup main",
        ],
      },
      {
        title: "Taruh di mana",
        question: "Masing-masing ini masuk ke area yang mana?",
        groups: ["header", "main", "footer"],
        items: [
          {
            text: "Logo dan kolom pencarian, sama di setiap halaman",
            why: "Dia datang sebelum yang lain, dan di mana-mana sama",
          },
          {
            text: "Aturan mengembalikan layangan, di halaman tentang pengembalian",
            why: "Memang aturan, tapi di halaman ini justru itu yang dicari orang",
          },
          {
            text: "Tahun, dan link ke halaman privasi",
            why: "Tulisan kecil yang menutup setiap halaman",
          },
          {
            text: "Foto semua layangan yang bisa dibeli, lengkap dengan harganya",
            why: "Kalau ini diambil, halamannya tidak punya alasan untuk ada",
          },
          {
            text: "Alamat dan nomor telepon, di bawah segalanya di setiap halaman",
            why: "Berguna, tapi tidak ada yang membuka halaman ini demi itu, dan letaknya paling akhir",
          },
        ],
        hint: "Apakah dia sama di setiap halaman? Kalau tidak, itu yang dicari orang",
      },
    ],
  },
  "whole-page": {
    title: "Yang mengelilingi halaman",
    summary:
      "Baris di atas yang tidak dilihat siapa pun, tapi terasa semua orang",
    blocks: [
      {
        title: "Fakta tentang halamannya",
        body: "File yang utuh berisi lebih dari yang tampil di halaman. Baris pertama bilang ini halaman masa kini. Lalu ada `html`, batang pohonnya, dengan bahasanya di `lang`. Isinya dua bagian: `head` berisi fakta tentang halamannya, seperti namanya di `title`, dan `body` berisi yang kamu lihat. Baris dengan `charset` memastikan semua huruf tampil benar, juga é dan ñ.",
      },
      {
        title: "Nama di tab",
        prompt:
          "Lihat bagian atas halamannya: tab-nya bertuliskan index.html, karena halamannya belum punya nama. Itu juga yang pertama disebut screen reader. Beri nama `Kites by Pak Tarno`",
        checks: [
          "Tab-nya masih bertuliskan index.html",
          'Tab-nya belum bertuliskan "Kites by Pak Tarno"',
          "Sekarang namanya muncul dua kali di halaman. Tempatnya cuma di head, bukan di bagian yang kamu lihat",
        ],
        hints: [
          "Ini fakta tentang halamannya, jadi tempatnya di head, tepat di tempat kamu mengetik",
          "Elemen mana di head toko kue yang berisi namanya?",
          "Sebuah elemen title, dengan namanya di antara dua tag",
        ],
      },
      {
        title: "Kecil sekali di HP",
        prompt:
          "Lihat betapa kecilnya halaman ini di HP. HP menampilkan halaman seperti di layar besar lalu mengecilkannya, sampai halamannya bilang dia muat. Yang bisa bilang begitu elemen `meta`. `name`-nya `viewport`, dan `content`-nya `width=device-width`. Dia tidak punya tag penutup",
        checks: [
          "Halamannya masih versi kecil dari halaman besar",
          "Sudah muat, tapi dengan baris ini ada HP yang tidak bisa zoom lagi. Hapus bagian itu",
        ],
        hints: [
          "Semua yang kamu butuhkan ada di tugasnya. Tinggal tiap kata itu ditaruh di mana",
          "Sebuah elemen dengan dua atribut. Kamu sudah melakukannya di img: nama, =, lalu nilai di dalam tanda kutip",
          'Mulai dengan <meta name="viewport" lalu tulis content, dengan width=device-width sebagai nilainya',
        ],
      },
      {
        title: "Bahasanya salah",
        question:
          'Sebuah halaman ditulis dalam bahasa Indonesia, tapi di awal file-nya tertulis `lang="en"`. Siapa yang menyadarinya?',
        options: [
          "Tidak ada, karena kata-kata di halamannya tetap sama",
          "Browser, yang menolak menampilkan halamannya",
          "Orang yang mendengarkan: suara Inggris membacakan kata-kata Indonesia",
        ],
        why: "Coba baca bahasa Indonesia dengan aturan bahasa Inggris, dan hasilnya kacau. Browser juga memakainya, untuk menawarkan terjemahan dan untuk memotong kata di ujung baris",
      },
      {
        title: "Satu baris bahasa Indonesia",
        prompt:
          "Halamannya berbahasa Inggris, tapi dia menyapa semua orang dalam bahasa Indonesia. Tambahkan paragraf `Selamat datang` yang bilang bahwa bahasanya lain. Kode untuk bahasa Indonesia adalah `id`. Dengarkan sebelum dan sesudahnya",
        checks: [
          'Halamannya belum menampilkan "Selamat datang"',
          "Sapaannya dibacakan dengan suara Inggris",
          "Sekarang kalimat Inggrisnya juga dibacakan dengan suara Indonesia",
        ],
        hints: [
          "Bahasa seluruh halaman ada di elemen html. Elemen yang lebih kecil boleh punya bahasa sendiri",
          "Atributnya sama, tapi di paragrafnya",
          "Sebuah p dengan lang berisi id di tag pertamanya",
        ],
      },
    ],
  },
  "pick-and-paint": {
    title: "Pilih lalu cat",
    summary: "Selector mencari elemen, dan aturan memberinya tampilan",
    blocks: [
      {
        title: "Dia itu apa, dan tampilannya",
        body: "HTML menyebut sesuatu itu apa. Tampilannya ada di file kedua, dalam CSS. Halamannya memanggil file itu dengan `link` di head-nya. Isinya aturan. Aturan dimulai dengan selector, yang menyebut siapa yang diatur: `p` adalah semua paragraf di halaman. Di antara `{` dan `}` ada baris-baris: properti, titik dua, nilai, dan titik koma.",
        code: '/* di dalam head: <link rel="stylesheet" href="style.css"> */\np {\n  color: navy;\n  text-align: center;\n}',
      },
      {
        title: "Warna kertasnya",
        prompt:
          "Kertas kesukaan Pak Tarno berwarna merah tua. Beri nama-nama layangannya, yaitu judul `h2`, `color` `darkred`. Tulis sekali saja, untuk semuanya",
        checks: [
          "Nama layangannya belum merah tua",
          "Teks lain ikut jadi merah tua. Aturannya harus cuma soal nama layangan",
        ],
        hints: [
          "Sebut dulu siapa yang diatur, baru sebut apa yang berubah",
          "Aturan di langkah bacaan berlaku untuk semua p. Nama layangannya itu elemen apa?",
          "h2, lalu {, lalu color dengan titik dua, darkred dan titik koma, lalu }",
        ],
      },
      {
        title: "Sebagian, bukan semuanya",
        body: "Bagaimana kalau yang hijau cuma harganya, bukan semua paragraf? Beri elemen-elemen itu `class` di HTML, nama yang kamu karang sendiri. Di CSS, class dimulai dengan titik. Jadi `.price` menemukan semua elemen dengan class price, apa pun tag-nya. Namai menurut dia itu apa, bukan menurut tampilannya, karena tampilan bisa berubah.",
        code: '/* menemukan <p class="price">$12</p> */\n.price {\n  color: green;\n}',
      },
      {
        title: "Cuma catatannya",
        prompt:
          "Baris terakhir halaman ini catatan kecil. Class-nya `note`. Tampilkan dengan huruf miring, dengan `font-style` berisi `italic`, dan biarkan paragraf lain apa adanya",
        checks: [
          "Catatannya belum miring",
          "Teks lain ikut miring. Pilih cuma catatannya",
        ],
        hints: [
          "Catatan itu paragraf, tapi tidak semua paragraf itu catatan",
          "Di HTML, catatannya punya class. Bagaimana CSS menulis class?",
          "Selector-nya .note dengan titik, dan di dalam aturannya ada font-style berisi italic",
        ],
      },
      {
        title: "Abu-abu di bawah matahari",
        prompt:
          "Seberapa jauh warna teks dari warna di belakangnya disebut kontras. Nilainya dari 1 sampai 21, dan teks kecil butuh minimal 4,5. Catatannya cuma 1,9, jadi di bawah matahari dia lenyap. Warnanya, `#bbb`, adalah abu-abu di antara `#000` yang hitam dan `#fff` yang putih. Beri catatannya abu-abu yang bisa dibaca orang. Aturan yang ditulis belakangan menang dari yang di atasnya",
        checks: [
          "Warna catatannya masih sama seperti tadi",
          "Catatannya masih terlalu terang untuk dibaca dengan nyaman. Kontrasnya di bawah 4,5",
          "Teks yang lain malah jadi lebih susah dibaca",
        ],
        hints: [
          "Abu-abu yang lebih terang lebih dekat ke putih. Kamu harus ke arah mana?",
          "Tiap tandanya mulai dari 0 sampai 9, lalu a sampai f. Makin rendah makin gelap, dan kamu bisa melihatnya selagi mengetik",
          "Aturan untuk .note dengan color seperti #555",
        ],
      },
      {
        title: "Merah artinya habis",
        question:
          "Nama layangan yang habis ditulis merah. Yang lain tetap hitam. Di bawah daftarnya tertulis: merah artinya habis. Apa yang akan kamu ubah?",
        options: [
          "Tulis Habis di sebelah namanya. Boleh merah juga",
          "Pakai merah yang lebih terang, supaya tidak ada yang melewatkannya",
          "Tidak ada, baris di bawah daftarnya sudah menjelaskan",
        ],
        why: "Sekitar 1 dari 12 laki-laki melihat merah dan hijau dengan cara lain, screen reader biasanya tidak menyebut warna, dan ada orang yang mencetak halamannya. Warna boleh membantu, tapi jangan cuma dia yang tahu",
      },
    ],
  },
  sizes: {
    title: "Ukuran yang bisa diubah orang",
    summary: "Biarkan huruf membesar untuk orang yang membutuhkannya",
    blocks: [
      {
        title: "Tanya mereka mau sebesar apa",
        body: "Browser punya pengaturan untuk ukuran teks, dan orang yang matanya lelah memakainya. `rem` mengikuti itu: `1rem` adalah ukuran pilihan mereka, dan `1.5rem` satu setengah kalinya. Kalau mereka tidak pernah memilih, ukurannya 16px. Ukuran dalam `px` itu tetap. Dia tidak berubah, apa pun yang mereka minta.",
      },
      {
        title: "Dia tidak mendengarkan",
        prompt:
          "Tekan Perbesar teks di atas halamannya. Judulnya membesar, tapi paragrafnya tetap kecil: `font-size`-nya dipatok. Buat paragrafnya sedikit lebih besar dari ukuran pilihan orang, jadi dia ikut membesar",
        checks: [
          "Paragrafnya belum lebih besar dari huruf biasa, yang di sini 16px",
          "Sekarang dia jauh lebih besar dari huruf biasa. Sedikit saja cukup",
          "Ada orang yang mengatur hurufnya dua kali lebih besar, dan paragrafnya tidak peduli",
        ],
        hints: [
          "Jenis ukuran mana yang bertanya dulu ke orangnya?",
          "1rem persis ukuran pilihan mereka. Sedikit lebih besar berarti sedikit di atas 1",
          "Aturan untuk p dengan font-size sekitar 1.125rem",
        ],
      },
      {
        title: "Sama untuk semua orang",
        question:
          "Seorang desainer bilang: pakai px saja di mana-mana. Itu presisi, dan halamannya jadi sama untuk semua orang. Apa jawabanmu?",
        options: [
          "Betul, rem cuma perkiraan dan px itu pasti",
          "Justru itu masalahnya: sama juga untuk orang yang meminta huruf lebih besar",
          "Betul, karena orang masih bisa zoom",
        ],
        why: "Rem sama pastinya, dia cuma berangkat dari ukuran yang dipilih orang. Zoom memang tetap jalan dengan px, tapi yang membesar semuanya, juga gambar dan jaraknya",
      },
      {
        title: "Baris yang bisa diikuti",
        body: "Baris yang panjang susah dibaca, karena matamu susah menemukan awal baris berikutnya. `ch` selebar satu angka 0. Kebanyakan huruf lebih sempit, jadi di `max-width: 60ch` muat sekitar 75 huruf. Max artinya tidak pernah lebih lebar, jadi di HP dia tetap boleh lebih sempit. `line-height: 1.5` memberi tiap baris satu setengah kali ukuran hurufnya, dan ikut membesar.",
      },
      {
        title: "Dari ujung ke ujung",
        prompt:
          "Di laptop, ceritanya memanjang dari ujung ke ujung. Buat `main` tidak pernah lebih lebar dari sekitar `60ch`, dan beri tiap baris 1.5 kali ukuran hurufnya. Geser juga layarnya sampai selebar HP: tidak boleh ada yang keluar",
        checks: [
          "Halamannya lebih lebar dari layar, jadi orang harus menggesernya ke samping",
          "Barisnya masih terlalu panjang, atau jadi pendek sekali",
          "Jarak antarbarisnya masih rapat",
          "Dengan huruf yang lebih besar, baris-barisnya saling bertabrakan",
        ],
        hints: [
          "Dua baris di dalam satu aturan: selebar apa dia boleh jadi, dan setinggi apa satu baris",
          "Tidak boleh lebih lebar, tapi lebih sempit boleh. Properti mana di langkah bacaan yang artinya begitu?",
          "Aturan untuk main dengan max-width 60ch, dan line-height 1.5 tanpa satuan",
        ],
      },
    ],
  },
  boxes: {
    title: "Semua elemen itu kotak",
    summary: "Temukan mana dari dua jarak yang salah",
    blocks: [
      {
        title: "Seperti gambar di tembok",
        body: "Tiap elemen itu kotak, mirip gambar berbingkai. Ruang antara gambar dan bingkainya disebut `padding`. Bingkainya `border`. Tembok kosong di antara dua bingkai disebut `margin`. Warna sebuah kotak, `background`, ikut mengisi padding, dan berhenti di tempat margin mulai. Jadi padding ikut berwarna seperti kotaknya, dan margin tidak.",
      },
      {
        title: "Tidak bisa bernapas",
        prompt:
          "Tiap layangan punya kartu kuning, dan tulisannya menempel di pinggirnya. Beri tulisannya ruang sekitar `1rem` di semua sisi, dengan warna kartunya",
        checks: [
          "Tulisannya masih menempel di pinggir kartunya",
          "Sudah ada ruang di samping tulisannya, tapi belum di atas dan di bawahnya",
          "Kartunya kehilangan warnanya",
        ],
        hints: [
          "Ruangnya di dalam bingkai, atau di tembok sekelilingnya?",
          "Ruangnya berwarna seperti kartunya. Cuma satu dari dua jenis ruang yang begitu",
          "Aturan untuk .card dengan padding 1rem",
        ],
      },
      {
        title: "Jadi satu balok besar",
        prompt:
          "Sekarang tulisannya sudah lega, tapi kartu-kartunya menempel dan kelihatan seperti satu. Beri ruang putih di antaranya, dan jangan buat kartunya sendiri jadi lebih besar",
        checks: [
          "Kartunya masih saling menempel",
          "Sekarang ada jaraknya, tapi begitu sempit sampai mereka masih kelihatan seperti satu",
          "Kartunya malah membesar. Ruangnya harus di sekeliling kartu, bukan di dalamnya",
        ],
        hints: [
          "Ruang yang ini tidak berwarna seperti kartunya",
          "Ini tembok di antara dua bingkai",
          "Aturan untuk .card dengan margin. margin-bottom cuma ruang di bawahnya",
        ],
      },
      {
        title: "Jarak yang salah",
        question:
          "Sebuah tombol bertuliskan Pesan, dan katanya menempel di pinggirnya. Rekan setimmu menambahkan `margin: 1rem` ke tombol itu. Apa yang kamu lihat?",
        options: [
          "Katanya jadi punya ruang, karena margin itu ruang",
          "Tombolnya menjauh dari sekitarnya, dan katanya masih menempel di pinggirnya",
          "Tidak ada, karena tombol tidak bisa punya margin",
        ],
        why: "Margin ada di luar, jadi dia mendorong benda lain menjauh. Untuk ruang antara kata dan pinggirnya, yang dibutuhkan padding. Itu juga membuat tombolnya lebih besar, dan lebih gampang kena jempol",
      },
      {
        title: "Di tengah",
        prompt:
          "Di laptop, `main` menempel di kiri. Taruh di tengah. Margin bisa diisi `auto`: dia mengambil sisa ruangnya, dan kalau ada dua, mereka berbagi rata. `margin-inline` adalah ruang di kiri dan kanan",
        checks: [
          "Halamannya belum di tengah: satu sisi punya ruang lebih banyak dari sisi lain",
          "Halamannya sekarang lebih lebar dari layar",
          "Di HP, ruangnya jadi hilang",
        ],
        hints: [
          "Ruang di kiri dan kanan harus selalu sama, di layar mana pun",
          "Angka cuma pas di satu layar. Apa yang mengambil berapa pun sisanya?",
          "Aturan untuk main dengan margin-inline berisi auto",
        ],
      },
    ],
  },
  "in-a-row": {
    title: "Berjajar",
    summary: "Taruh nama di kiri, menu di kanan, dan tetap selamat di HP",
    blocks: [
      {
        title: "Kotak luarnya yang menentukan",
        body: "Kebanyakan elemen, seperti judul, paragraf, dan daftar, memakai satu baris penuh sendirian. Mau berjajar? Beri tahu kotak yang mengelilinginya: `display: flex`. Semua yang langsung ada di dalamnya jadi satu baris. `gap` adalah jarak di antaranya, dan `justify-content` mengatur sisa ruangnya.",
      },
      {
        title: "Menunya direbahkan",
        prompt:
          "Link di menunya tersusun ke bawah. Buat berjajar, dengan jarak sekitar `1rem` di antaranya",
        checks: [
          "Link-nya masih tersusun ke bawah",
          "Sudah berjajar, tapi begitu rapat sampai jempol menekan dua sekaligus",
          "Menu yang lebih lebar dari HP tidak menolong siapa pun",
        ],
        hints: [
          "Siapa yang menentukan cara link-nya berdiri: link-nya, atau kotak yang mengelilinginya?",
          "Tiap link ada di dalam li. Elemen mana yang langsung menampung semua li itu?",
          "Aturan untuk .menu dengan display flex, dan gap 1rem",
        ],
      },
      {
        title: "Tidak ada yang bergerak",
        question:
          "Tiga kartu ada di dalam sebuah `div` dengan class `cards`. Seseorang mau membuatnya berjajar dan menulis ini. Tidak ada yang bergerak. Kenapa?",
        options: [
          "Flex cuma jalan di dalam nav",
          "Dia juga butuh gap, kalau tidak mereka diam di tempat",
          "Itu mengatur isi tiap kartu. Yang harus bilang begitu kotak yang mengelilingi kartunya",
        ],
        why: "Flex bekerja satu tingkat ke bawah: dia menjajarkan anak-anak dari sebuah kotak. Sekarang tulisan di dalam tiap kartu yang berjajar, dan kartunya tetap di tempat",
      },
      {
        title: "Nama di kiri, menu di kanan",
        prompt:
          "Di atas ada nama tokonya di kiri, dan menunya di kanan. Dengan `space-between`, semua sisa ruangnya ada di antara keduanya. Namanya lebih besar, jadi sejajarkan tengahnya: `align-items` mengatur setinggi apa isi sebuah jajaran berdiri, dan `center` itu tengahnya",
        checks: [
          "Nama dan menunya belum bersebelahan",
          "Menunya belum sampai ke sisi kanan",
          "Tengah nama dan menunya belum sejajar. Yang satu lebih tinggi dari yang lain",
          "Halamannya sekarang lebih lebar dari layar",
        ],
        hints: [
          "Ini satu kotak berisi dua hal. Kotaknya yang menentukan semuanya",
          "Kamu butuh tiga baris: satu untuk jajarannya, satu untuk sisa ruangnya, satu untuk tinggi berdirinya",
          "Aturan untuk .top dengan display flex, justify-content space-between, dan align-items center",
        ],
      },
      {
        title: "Enam warna kertas",
        prompt:
          "Orang bisa memilih warna kertas. Enam tombolnya sudah berjajar, dan di HP ada yang keluar layar. Biarkan yang tidak muat pindah ke baris berikutnya. `flex-wrap` bisa diisi `wrap`, dan kalau tidak ditulis isinya `nowrap`. Beri juga jarak sekitar `0.75rem`, termasuk di antara dua baris. Coba dengan teks yang lebih besar",
        checks: [
          "Di laptop ada tempat untuk keenamnya di satu baris",
          "Ada warna yang keluar dari layar, jadi orang tidak melihatnya",
          "Tombolnya hampir bersentuhan. Beri jarak sekitar 0.75rem, juga di antara dua baris",
          "Dengan teks yang lebih besar, ada warna yang keluar layar lagi",
        ],
        hints: [
          "Jajarannya sudah ada. Bilang apa yang terjadi kalau sudah penuh",
          "Butuh dua baris: satu untuk pindah ke baris berikutnya, dan satu untuk jaraknya",
          "Aturan untuk .colors dengan flex-wrap wrap dan sebuah gap",
        ],
      },
    ],
  },
  "checkpoint-basic": {
    title: "Dokter sepeda",
    summary: "Buat halaman yang bisa dipakai semua tetangga Nisa",
    blocks: [
      {
        title: "Nisa butuh halaman",
        body: "Nisa memperbaiki sepeda di garasi belakang stasiun. Para tetangga selalu menanyakan hal yang sama: berapa biayanya, dan bisa tidak aku ditelepon kalau sudah selesai? Dia mau satu halaman kecil yang menjawabnya. Pelanggan setianya Budi. Dia tunanetra, dan HP-nya membacakan semuanya. Yang lain kebanyakan membukanya di jalan, di HP kecil yang kena matahari.",
      },
      {
        title: "Berapa biayanya",
        prompt:
          "Mulai dari halaman kosong. Judul yang menamainya `Bicycle doctor`. Di bawahnya ada bagian bernama `Prices`, dengan daftar berisi dua: `Flat tire, $5` dan `New brakes, $12`. Budi mau langsung melompat ke bagian yang dia cari, melewati apa pun yang nanti ada di atasnya",
        checks: [
          'Budi tidak mendengar judul yang menamai halaman ini "Bicycle doctor"',
          'Budi melompat dari judul ke judul, dan "Prices" tidak ada sebagai bagian halaman',
          "Budi tidak mendengar daftar yang isinya dua",
          "Budi tidak bisa langsung melompat ke harganya: belum ada di bagian utama",
          "Urutannya belum pas. Nama halamannya dulu, lalu Prices, lalu daftarnya",
        ],
        hints: [
          "Empat jenis elemen: satu area yang mengelilingi semuanya, dua judul yang beda tingkat, dan sebuah daftar",
          "Dengarkan halamanmu sendiri. Apakah dia menyebut semua yang mau diketahui tetangga?",
          "main mengelilingi semuanya, lalu h1, h2, dan ul dengan dua elemen li",
        ],
      },
      {
        title: "Telepon aku kalau sudah selesai",
        prompt:
          "Sekarang orang meninggalkan nomornya. Kolomnya bernama `Phone number`, HP menampilkan tombol angka untuknya, dan browser bisa mengisinya. Lalu ada sesuatu untuk ditekan yang bertuliskan `Call me`, dan nomornya harus ikut terkirim",
        checks: [
          "Belum ada kolom untuk mengetik",
          "Nomor telepon itu bukan jumlah: dengan jenis ini, angka 0 di depannya hilang",
          "Harusnya ada satu kolom untuk mengetik",
          'Kolomnya belum punya label "Phone number" yang tetap kelihatan selagi orang mengetik',
          "Di sini HP menampilkan huruf, padahal orang butuh angka",
          "Browser tahu nomor mereka, tapi kolom ini tidak memintanya",
          "Nomornya ketinggalan waktu formulirnya dikirim, karena tidak ada yang menyebut namanya",
          'Budi tidak mendengar apa pun yang bisa ditekan dan bertuliskan "Call me", atau dia tidak bisa sampai ke sana',
        ],
        hints: [
          "Tiga elemen: kata-katanya, kolomnya, dan sesuatu yang melakukan sesuatu",
          "Nomor telepon punya jenis kolom sendiri. Kata yang sama juga memberi tahu browser apa yang harus diisi",
          "Sebuah label dengan for, sebuah input dengan id, name, type tel dan autocomplete tel, lalu sebuah button",
        ],
      },
      {
        title: "Di jalan",
        prompt:
          "Sekarang tampilannya. Tulisan di kartunya terlalu pucat untuk matahari dan menempel di pinggir. Beri kontras yang lebih kuat, dan ruang di semua sisi. Dua tombolnya bersebelahan kalau muat, dan tersusun ke bawah kalau tidak, dengan jarak di antaranya. Semuanya mengikuti ukuran teks pilihan orang",
        checks: [
          "Tulisan di kartunya masih susah dibaca. Kontrasnya di bawah 4,5",
          "Tulisan di kartunya masih menempel di pinggir",
          "Di laptop, dua tombolnya muat bersebelahan",
          "Dua tombolnya terlalu rapat",
          "Ada yang keluar dari layar",
          "Ada orang yang mengatur hurufnya dua kali lebih besar, dan kartunya tetap kecil",
          "Dengan teks yang lebih besar di HP kecil, ada yang keluar layar",
          "Dengan teks yang lebih besar di HP kecil, dua tombolnya saling menghimpit. Kalau tidak muat, yang satu harus turun ke bawah yang lain",
        ],
        hints: [
          "Dua aturan: satu untuk kartunya, dan satu untuk kotak yang mengelilingi tombolnya",
          "Untuk kartunya, pikirkan warna, ukuran, dan ruang di dalamnya. Untuk tombolnya: berjajar, dan apa yang terjadi kalau sudah penuh",
          "Beri .card warna gelap, font-size dalam rem, dan padding. Beri .buttons display flex, flex-wrap wrap, dan sebuah gap",
        ],
      },
      {
        title: "Kelihatannya sudah benar",
        question:
          "Keponakan Nisa juga membuat satu versi. Katanya: punyaku kelihatan persis sama. Nama halamannya sebuah div dengan tulisan besar. Foto garasinya tidak punya alt. Kolom teleponnya tidak punya label, cuma placeholder. Jelaskan ke dia apa yang Budi dengar, dan apa yang harus dia ubah.",
        sample:
          "Budi tidak bisa melihat bahwa hurufnya besar. Dia mendengar Bicycle doctor sebagai teks biasa dan tidak pernah sampai ke situ waktu melompat dari judul ke judul, jadi ganti dengan h1. Di fotonya, HP-nya bilang sesuatu seperti garage.jpg. Beri alt yang menjelaskan cara mengenali garasinya. Tulisan di kolom telepon mungkin dia dengar, tapi hilang begitu orang mengetik, jadi tidak ada yang bisa mengecek itu untuk apa. Beri label yang terhubung ke kolomnya, dengan for dan id. Tampilannya tetap sama, dan bisa dipakai semua orang.",
      },
    ],
  },
}
