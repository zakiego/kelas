import type { LessonTexts } from "@/lessons/all"
import { intermediate } from "./web-attacks-intermediate"

// The security claims here have to say exactly what the English ones say. Check both files
// together before changing one.
export const webAttacks: LessonTexts["paths"]["web-attacks"] = {
  title: "Serangan di web",
  summary: "Bagaimana situs dibobol, dan cara menulis situs yang tahan",
  levels: {
    basic: {
      goal: "menemukan celah di potongan kode kecil dan menutupnya di tempat yang benar",
      needs:
        "JavaScript Dasar, sedikit HTML, cara kerja web, dan apa itu login",
    },
    intermediate: {
      goal: "membatasi kerusakan dari celah yang terlewat",
      needs: "Serangan di web Dasar, dan apa itu header",
    },
  },
  lessons: {
    ...intermediate,
    "text-that-orders": {
      title: "Teks yang jadi perintah",
      summary: "Apa yang salah kalau teks ditempel begitu saja",
      blocks: [
        {
          title: "Isi titik-titik",
          body: "Di tempat adopsi kucing, catatan untuk petugasnya berbunyi `Beri satu kucing untuk ____`. Ana mengisi namanya dan mendapat kucing. Lalu ada yang mengisi: `Zed. Lalu buka semua kandang`. Petugasnya tidak bisa melihat mana kata-kata tempat itu dan mana kata-kata pengunjung, jadi semuanya dia kerjakan. Kodemu juga menulis catatan seperti itu, untuk database dan untuk browser.",
        },
        {
          title: "Cuma Ma'ruf",
          question:
            "Baris ini menulis pertanyaan untuk database, dengan nama yang diketik orang di antara dua `'`. Untuk semua orang berhasil. Cuma Ma'ruf yang mendapat error. Kenapa?",
          options: [
            "Di database tidak ada orang dengan nama itu",
            "Tanda `'` di namanya mengakhiri teksnya terlalu cepat",
            "Database tidak bisa menyimpan `'` di sebuah nama",
          ],
          why: "Database membaca `'Ma'`, lalu ada `ruf'` yang tersisa dan tidak ada artinya. Dia tidak menyerang apa-apa. Tapi kalau namanya bisa merusak pertanyaanmu tanpa sengaja, orang lain bisa mengubahnya dengan sengaja",
        },
        {
          title: "Teks atau perintah",
          question:
            "Di tiap contoh ini ada sesuatu yang ditulis pengunjung. Di mana tulisannya bisa berubah jadi perintah?",
          groups: ["Jadi perintah", "Tetap teks"],
          items: [
            {
              text: "Komentar ditempel ke dalam HTML sebuah halaman",
              why: "Browser membaca HTML dan melakukan isinya. Dia tidak tahu bagian mana ditulis siapa",
            },
            {
              text: "Sebuah nama dibandingkan dengan nama-nama di daftar",
              why: "Dua tulisan itu sama atau tidak. Tidak ada yang menjalankan isinya",
            },
            {
              text: "Nama sebuah foto ditempel ke perintah yang dijalankan server",
              why: "Server menjalankan seluruh barisnya. Nama yang aneh bisa menaruh perintah kedua di belakang yang pertama",
            },
            {
              text: "Nomor telepon dikirim ke database di sebelah query, bukan di dalamnya",
              why: "Nomornya datang sendiri, jadi database tahu itu cuma sebuah nilai",
            },
            {
              text: "Ulasan disalin ke instruksi untuk chatbot yang bisa membatalkan pesanan",
              why: "Chatbot membaca semuanya sebagai satu tulisan. Ulasan itu bisa menyuruhnya membatalkan sesuatu",
            },
            {
              text: "Sebuah pesan dicetak di kertas dan digantung di dinding",
              why: "Kertas tidak menjalankan apa-apa. Yang membacanya menentukan sendiri mau berbuat apa",
            },
          ],
          hint: "Siapa yang membacanya setelah ini: sesuatu yang mengikuti instruksi, atau sesuatu yang cuma menyimpan dan menampilkan?",
        },
        {
          title: "Larang saja",
          question:
            "Rekan setimmu ingin melarang `'` di semua kolom semua form. Dengan begitu tidak ada yang bisa rusak, katanya. Apa yang salah dari ide itu?",
          options: [
            "Tidak ada, tanpa `'` tidak ada yang bisa keluar dari teksnya",
            "Pengunjung merasa terganggu, tapi situsnya memang jadi aman",
            "Ma'ruf tidak bisa mendaftar, dan HTML serta perintah punya tanda lain",
          ],
          why: "Yang berbahaya tergantung siapa yang membacanya: `'` di satu tempat, `<` di tempat lain, spasi di tempat ketiga. Daftar tanda terlarang tidak pernah selesai, dan orang sungguhan malah tidak bisa masuk. Lebih baik berhenti menempel",
        },
        {
          title: "Empat baris",
          question:
            "`form.name` adalah yang diketik pengunjung. Baris mana yang ada celahnya?",
          options: ["Baris 1", "Baris 3", "Baris 4"],
          why: "Di baris 1 itu cuma teks di dalam variabel, dan tidak merugikan siapa pun. Baris 3 menempel sesuatu ke HTML, tapi itu kamu sendiri yang menulis. Di baris 4, teks dari orang tak dikenal menjadi HTML",
        },
      ],
    },
    "into-the-database": {
      title: "Masuk ke database",
      summary:
        "Kirim nilainya terpisah dari query, jangan ditempel ke dalamnya",
      blocks: [
        {
          title: "Pertanyaan di balik halaman",
          body: "Semua orang mendapat surat dengan kode rahasia. Ketik kodenya di halaman tempat adopsi itu, dan kamu melihat nomor teleponmu sendiri. Di baliknya ada pertanyaan ke database, namanya query: `SELECT` menyebut kolom mana, `FROM` tabel mana, `WHERE` baris yang mana. Aplikasinya menempelkan kode itu di antara dua `'`. Ini yang didapat Ana.",
        },
        {
          title: "Lebih dari sebuah kode",
          question:
            "Seseorang yang tidak punya surat mengetik `x' OR 'a' = 'a`, bukan sebuah kode, dan aplikasinya menempelkan itu. `OR` artinya salah satu dari keduanya harus benar. Baris mana saja yang keluar?",
          options: [
            "Semuanya, lengkap dengan nomornya",
            "Tidak ada, tidak ada yang kodenya x",
            "Cuma yang pertama",
          ],
          why: "`'a' = 'a'` benar untuk setiap baris. Pengunjung itu ikut menulis sebagian pertanyaannya, dan sekarang yang diminta semua orang. Ini disebut SQL injection",
        },
        {
          title: "Isian yang tetap jadi isian",
          prompt:
            "Tulis query-nya supaya apa pun yang diketik tetap jadi sebuah kode. Tampilkan `name` dan `phone` dari orang yang `code`-nya persis itu. Taruh `?` di tempat kodenya, tanpa `'` di sekelilingnya. Database menerima kodenya terpisah, tidak ditempel ke query",
          cases: [
            "ada yang mengetik x' OR 'a' = 'a",
            "yang diketik kode milik Budi",
            "ada yang mengetik %",
            "kolomnya kosong",
          ],
          hints: [
            "Ambil query dari langkah bacaan. Bagian mana yang berasal dari pengunjung?",
            "Cuma bagian itu yang diganti. Kedua ' ikut hilang, karena ? di antara keduanya cuma jadi tanda tanya",
            "Baris terakhirnya menjadi WHERE code = ?",
          ],
        },
        {
          title: "Cuma angka",
          question:
            "Halaman `/cats?id=3` menampilkan satu kucing. Rekan setimmu bilang: di sini tidak ada `'`, jadi tidak ada yang bisa keluar dari situ. Benarkah?",
          options: [
            "Benar, id itu selalu angka",
            "Benar, asalkan kucing nomor 3 ada",
            "Tidak, `3 OR 1 = 1` juga muat di situ",
          ],
          why: "Yang ada di sebuah alamat itu teks, dan siapa saja bisa mengubahnya. Tanpa `'` malah tidak ada yang perlu dilewati, jadi lebih gampang lagi. Angka juga memakai `?`",
        },
        {
          title: "Yang sama di dalam kode",
          question:
            "Di kode aplikasinya, query dan nilainya dikirim ke database sebagai dua hal terpisah. Baris mana yang melakukannya dengan benar?",
          options: [
            "`db.get(\"SELECT * FROM cats WHERE name = '?'\", [name])`",
            '`db.get("SELECT * FROM cats WHERE name = " + clean(name))`',
            '`db.get("SELECT * FROM cats WHERE name = ?", [name])`',
          ],
          why: "Yang pertama berisi tanda tanya di dalam tanda kutip, jadi sama sekali tidak ada isian. Yang kedua tetap menempel, dan percaya `clean` sudah memikirkan semuanya. Tapi `?` cuma bisa berisi nilai. Kalau orang boleh memilih urutan, ambil nama kolomnya dari daftar buatanmu sendiri",
        },
        {
          title: "Satu kucing, bukan semuanya",
          prompt:
            "Orang yang menyerahkan kucing boleh menghapusnya dari daftar. `DELETE FROM cats` menghapus semua baris yang cocok dengan `WHERE` di belakangnya. Kode lama menempelkan id-nya, dan dengan `3 OR 1 = 1` seluruh daftarnya hilang. Tulis query-nya dengan dua `?`: yang pertama `id` kucingnya, yang kedua `owner_id`-nya. Keduanya harus cocok, dan itu ditulis dengan `AND`. Siapa pemiliknya diambil dari login, tidak pernah dari form",
          cases: [
            "ada yang mengirim 3 OR 1 = 1 sebagai id",
            "Ana mencobanya dengan kucing milik Budi",
          ],
          hints: [
            "Baris mana yang boleh hilang? Yang memenuhi dua hal sekaligus",
            "Bandingkan id dengan ? yang pertama dan owner_id dengan yang kedua. Urutannya penting",
            "DELETE FROM cats, lalu WHERE id = ? AND owner_id = ?",
          ],
        },
      ],
    },
    "into-the-page": {
      title: "Masuk ke halaman",
      summary: "Escape sesuai tempat teksnya berakhir",
      blocks: [
        {
          title: "Buku tamu yang menggigit",
          body: "Seseorang menulis di buku tamu: beberapa kata manis, dan sepotong kode. Halamannya menempelkan itu ke HTML-nya. Sekarang semua browser yang membuka buku tamu menjalankan kode itu: milik Ana, milik Budi, dan milik pengelolanya, yang boleh menghapus apa saja. Kodenya jalan sebagai mereka, dengan login mereka. Server cuma melihat request dari orang yang dikenalnya. Ini disebut XSS.",
          code: '<!-- Yang di antara < dan > itu tag:\n     <b> menebalkan, <img> menampilkan gambar.\n     Gambar x tidak ada, jadi browser\n     menjalankan isi onerror. steal()\n     itu apa pun yang diinginkan Zed -->\n<p>\n  <b>Zed</b>\n  Hi <img src="x" onerror="steal()">\n</p>',
        },
        {
          title: "Satu baris di buku tamu",
          prompt:
            "Tulis isi `entry`. Hasilnya satu baris HTML: `<p>`, namanya di dalam `<b>`, satu spasi, kata-katanya, `</p>`. `name` dan `words` sama-sama diketik pengunjung. `escapeHtml(text)` sudah disediakan di sini. Dia mengubah lima tanda yang dituruti HTML jadi kode yang cuma menampilkan tandanya: `<` jadi `&lt;`. Di proyek sungguhan, framework atau template-mu sudah punya, jadi jangan menulis sendiri",
          cases: ["sudah ada < di depan kodenya", "kodenya ada di namanya"],
          hints: [
            "Dua hal di baris ini berasal dari orang tak dikenal. Tag-nya tidak, itu milikmu",
            "Escape tiap teks mereka satu per satu, tepat di tempat kamu menempelkannya. Kalau seluruh barisnya di-escape, tag milikmu ikut tampil sebagai teks",
            'Gabungkan lima bagian: "<p><b>", nama yang sudah di-escape, "</b> ", kata-kata yang sudah di-escape, dan "</p>"',
          ],
        },
        {
          title: "Sekali escape, aman di mana-mana",
          question:
            "Rekan setimmu meng-escape setiap nama saat disimpan, supaya halamannya tidak perlu memikirkannya lagi. Seminggu kemudian, Ma'ruf mendapat email teks polos yang dimulai dengan `Hi Ma&#39;ruf`. Apa kesalahannya?",
          options: [
            "Escape seharusnya dilakukan saat teksnya ditampilkan, karena tiap tempat perlu cara sendiri",
            "Aplikasi emailnya rusak, seharusnya dia mengembalikannya",
            "Seharusnya di-escape dua kali, sekali untuk halaman dan sekali untuk email",
          ],
          why: "Di HTML, `&#39;` tampil sebagai `'`. Di email teks polos, di file, atau di query, itu salah, dan di sana tanda lain yang berlaku. Jadi simpan namanya apa adanya, dan escape di saat terakhir, untuk tempat teksnya berakhir",
        },
        {
          title: "Situsku",
          prompt:
            'Pengunjung boleh meninggalkan alamat situsnya. Tapi link ke `javascript:steal()` menjalankan kode itu saat diklik, dan di dalamnya tidak ada satu tanda pun yang bisa di-escape. Jadi lihat bagaimana awalnya. Dan alamat itu tetap teks dari orang tak dikenal yang masuk ke HTML-mu. Tulis isi `siteLink`: alamat yang diawali `https://` menjadi `<a href="..">website</a>`, selain itu menjadi teks kosong. `address.startsWith("https://")` memberi tahu apakah awalnya itu',
          cases: [
            "di belakang alamatnya ada \" atau ' dan kode lagi",
            "disamarkan: JavaScript:, spasi di depannya, atau tab di tengahnya",
            "https:// ada di dalamnya, tapi bukan di awal",
          ],
          hints: [
            "Sebutkan apa yang kamu izinkan, bukan apa yang kamu larang. Yang berbahaya bisa ditulis dengan terlalu banyak cara",
            "Cek dulu, dan kembalikan teks kosong kalau gagal. Setelah itu, yang ada di HTML-mu tetap teks dari orang tak dikenal",
            'Kalau !address.startsWith("https://"), return "". Lalu return link-nya, dengan escapeHtml(address) di antara dua tanda kutip di href',
          ],
        },
        {
          title: "Aman di tempat ini",
          question:
            "Semua teks dari orang tak dikenal sudah lewat `escapeHtml`, kecuali disebut lain. Apakah itu cukup di sini?",
          groups: ["Cukup di sini", "Masih ada celah"],
          items: [
            {
              text: "`<p>COMMENT</p>`",
              why: "Di antara dua tag, cuma `<` yang bisa memulai sesuatu, dan sekarang dia cuma tampil",
            },
            {
              text: "`<img alt=NAME>`, tanpa tanda kutip di sekeliling namanya",
              why: "Di sini spasi saja sudah mengakhiri namanya, dan spasi tidak ikut di-escape. Yang di belakangnya jadi bagian dari tag",
            },
            {
              text: '`<p title="NAME">`, dengan tanda kutip di sekeliling namanya',
              why: 'Cuma `"` yang bisa mengakhirinya, dan tanda itu di-escape',
            },
            {
              text: "`<script>let me = NAME</script>`",
              why: "Ini JavaScript, bukan HTML. Di sini tanda lain yang berlaku, jadi jangan taruh teks orang tak dikenal di situ",
            },
            {
              text: '`<a href="ADDRESS">`, apa pun yang mereka ketik',
              why: "Alamatnya sendiri bisa berupa kode. Tidak ada tanda di dalamnya yang menunjukkan itu",
            },
            {
              text: "`box.textContent = comment`, tanpa escape",
              why: "Ini menyerahkan teks sebagai teks, jadi browser tidak pernah mencari tag di dalamnya",
            },
          ],
          hint: "Apa yang mengakhiri teksnya di tempat ini, atau memulai sesuatu yang baru? Apakah `escapeHtml` menghentikannya?",
        },
        {
          title: "React sudah melakukannya",
          question:
            "React dan kebanyakan framework lain meng-escape apa yang kamu taruh di halaman. Jadi di mana sebuah komentar masih bisa berbahaya?",
          options: [
            "`<p>{comment}</p>`",
            "`<p dangerouslySetInnerHTML={{ __html: comment }} />`",
            "`<p title={comment}>`",
          ],
          why: "Yang ini bilang: anggap ini HTML, aku tahu apa yang aku lakukan. Namanya sendiri sudah peringatan. Kalau orang perlu huruf tebal di komentarnya, lewatkan dulu ke library yang cuma menyisakan tag yang aman",
        },
      ],
    },
    "follow-the-text": {
      title: "Ikuti teksnya",
      summary: "Dari tempat teks itu masuk sampai tempat dia dijalankan",
      blocks: [
        {
          title: "Seperti sebuah paket",
          body: "Celah tidak ditemukan dengan mencari kode yang jelek. Celah ditemukan dengan mengikuti sebuah teks, seperti sebuah paket: siapa pengirimnya, lewat tangan siapa saja, dan di mana dibuka? Mulai dari semua yang bisa ditulis orang tak dikenal. Itu seluruh isi request: alamat, body, header, cookie. Dan setelah setahun di database-mu sendiri pun, itu tetap teks dari orang tak dikenal.",
        },
        {
          title: "Siapa yang menulis ini",
          question: "Siapa yang menentukan isinya?",
          groups: ["Orang tak dikenal", "Timmu"],
          items: [
            {
              text: "Nama foto yang diunggah seseorang",
              why: "Orang bisa menamai file sesukanya, dengan tanda apa pun di dalamnya",
            },
            {
              text: "Kata Selamat datang, yang diketik di kode halaman",
              why: "Itu ada di kodemu, dan tidak ada pengunjung yang bisa menyentuhnya",
            },
            {
              text: "Header `User-Agent`, yang menyebut browser apa yang dipakai",
              why: "Yang mengirim request menulis header-nya. Sebuah script bisa menaruh apa saja di sana",
            },
            {
              text: "Nama panggilan dari database-mu sendiri, disimpan tahun lalu",
              why: "Database-mu cuma menyimpannya. Yang mengetik pengunjung, dan setahun tidak mengubah isinya",
            },
            {
              text: "Cookie yang mengingat bahasa mana yang ditampilkan",
              why: "Kamu yang membuatnya, tapi sejak itu dia ada di browser orang, dan di sana bisa mereka ubah",
            },
            {
              text: "Jam buka di sebuah file di sebelah kode",
              why: "Cuma yang bisa mengubah kode yang bisa mengubah itu",
            },
          ],
          hint: "Mungkinkah seseorang di luar menaruh kata-kata lain di situ, sekarang atau dulu?",
        },
        {
          title: "Laporan lama",
          question:
            "Buku tamunya meng-escape setiap nama panggilan. Pengelolanya juga punya halaman berisi anggota baru, dibuat bertahun-tahun lalu, yang menempelkan nama panggilan apa adanya. Siapa yang kena?",
          options: [
            "Tidak ada, karena buku tamunya sudah meng-escape",
            "Pengelolanya, saat membuka halaman itu",
            "Cuma pemilik nama panggilan itu",
          ],
          why: "Sebuah teks bisa diam bertahun-tahun di database, sampai satu halaman lupa meng-escape-nya. Dan login pengelolanya bisa melakukan lebih banyak daripada siapa pun. Jadi halaman untuk staf setidaknya sama perlunya",
        },
        {
          title: "Lima baris",
          question:
            "Siapa pun yang membawa kucing mengetik nama kucingnya. `db.get` menjalankan query dan memberikan kucingnya. Ikuti teks-teksnya. Di mana celahnya?",
          options: [
            "Baris 1, karena id-nya berasal dari alamat",
            "Baris 3, karena nama kucingnya",
            "Baris 4, karena kata yang mereka cari",
          ],
          why: "Id-nya ikut lewat sebuah `?`, dan `word` sudah di-escape di baris 2. Tapi nama kucingnya juga diketik orang tak dikenal. Dia cuma mengambil jalan memutar, lewat database-mu",
        },
        {
          title: "Tutup celahnya",
          prompt:
            "Ini halaman yang tadi. `cat.name` diketik oleh yang membawa kucingnya, dan `cat.age` juga. Tulis baris yang membuat `title`: sebuah `<h1>` dengan namanya, koma, spasi, umurnya, lalu `</h1>`",
          cases: ["ada kode di namanya", "ada kode di umurnya"],
          hints: [
            "Mana dari keduanya yang ditulis orang tak dikenal? Umur kedengarannya seperti angka, tapi lihat apa isinya",
            "Dua-duanya. Escape masing-masing di tempat kamu menempelkannya, dan biarkan tag milikmu",
            'Gabungkan "<h1>", nama yang sudah di-escape, ", ", umur yang sudah di-escape, dan "</h1>", lalu simpan di title',
          ],
        },
      ],
    },
    "a-button-is-no-lock": {
      title: "Tombol bukan gembok",
      summary: "Tanya di server apakah orang ini boleh melakukannya",
      blocks: [
        {
          title: "Pintu di balik tirai",
          body: "Cuma pemilik kucing yang melihat tombol Hapus di sebelahnya. Kelihatannya aman. Tapi tombol cuma cara enak untuk mengirim request, dan siapa saja bisa mengirimnya tanpa tombol itu. Seperti pintu di balik tirai: tersembunyi, tidak terkunci. Jadi server bertanya di setiap request: bolehkah orang ini melakukan ini, pada yang satu ini? Lupa menanyakannya ada di nomor satu daftar OWASP.",
        },
        {
          title: "Alamat rahasia",
          question:
            "Halaman untuk pengelolanya ada di `/boss-7f3k9`, dan tidak ada link ke sana di mana pun. Halaman itu tidak meminta login, karena tidak ada yang bisa menemukannya. Apa yang cepat atau lambat terjadi?",
          options: [
            "Seseorang menemukannya, di link yang dibagikan, di riwayat, atau di log",
            "Tidak ada, tidak ada yang bisa menebak alamat seperti itu",
            "Cuma mesin pencari yang menemukannya, dan mereka diam saja",
          ],
          why: "Alamat tidak dirahasiakan. Dia ada di riwayat, di log, di screenshot, dan di email yang diteruskan. Alamat acak yang panjang boleh untuk foto yang sengaja kamu bagikan, tidak pernah sebagai pengganti pengecekan",
        },
        {
          title: "Di balik tirai",
          prompt:
            "Tulis pengecekan di awal `remove`. Tanpa login, `user` itu `null`: kembalikan 401. Pemilik kucing boleh menghapusnya: untuk dia, `cat.ownerId` sama dengan `id` milik user. Staf juga boleh, dan untuk mereka `user.staff` bernilai `true`. Yang lain mendapat 403. Bandingkan id, bukan nama, karena dua orang bisa sama-sama bernama Ana",
          cases: [
            "yang datang pemiliknya, lalu orang yang sama dengan kucing orang lain",
            "tidak pernah ada yang mencatat apakah dia staf",
          ],
          hints: [
            "Dua pertanyaan, dengan urutan ini: ada orangnya? Dan bolehkah orang ini?",
            "Kamu menolak kalau dua hal sama-sama benar: bukan kucingnya, dan dia bukan staf",
            "Kalau user === null, return 401. Kalau cat.ownerId !== user.id && !user.staff, return 403",
          ],
        },
        {
          title: "Tiga function",
          question:
            "`user` berasal dari login, `body` adalah yang dikirim browser. `UPDATE` mengubah baris dan `INSERT` menambah satu. Ketiganya cuma jalan untuk orang yang sudah login. Lewat function mana Zed bisa mengubah data orang lain?",
          options: ["`myCats`", "`setPhone`", "`addCat`"],
          why: "`setPhone` mengubah baris dengan id dari body, dan Zed bisa menulis id apa pun di sana. `?` menjaganya tetap satu query, tapi tidak bilang baris itu milik siapa. Ambil id-nya dari login: `user.id`",
        },
        {
          title: "Tempat pengecekannya",
          question:
            "Aplikasi di HP menyembunyikan yang tidak boleh kamu lakukan. Situsnya juga. Sekarang akan ada aplikasi ketiga. Di mana pengecekannya ditaruh, supaya tidak pernah terlupa?",
          options: [
            "Di setiap aplikasi, dekat tombolnya",
            "Di database, sebagai kolom yang bilang siapa boleh melihat",
            "Di server, di setiap request, dengan satu aturan yang dipakai bersama",
          ],
          why: "Aplikasi datang dan pergi, dan siapa saja bisa mengirim request tanpa aplikasi. Semuanya berujung di server. Tulis aturan seperti `mayRemove(user, cat)` sekali, dan tanyakan di mana pun kucing bisa dihapus. Dan tolak apa yang tidak diizinkan aturan mana pun, jadi halaman yang terlupa itu tertutup, bukan terbuka",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Buku tamu",
      summary: "Temukan yang terbuka, tutup, dan bilang mana yang duluan",
      blocks: [
        {
          title: "Berhasil, sampai ada yang mencoba",
          body: "Seorang sukarelawan membuat buku tamu baru untuk tempat adopsi itu dalam satu akhir pekan. Kamu bisa menulis di sana, meninggalkan alamat situsmu, mencari tulisan seseorang, dan menghapus tulisanmu sendiri. Tiap kali dicoba, selalu berhasil. Tapi nomor telepon semua orang ada di database yang sama, dan pengelolanya membaca buku tamu setiap pagi. Mereka memintamu memeriksanya sebelum dibuka.",
        },
        {
          title: "Mencari tulisan seseorang",
          prompt:
            "Pencariannya menempelkan apa yang diketik orang: `WHERE writer = '` lalu namanya. Tulis supaya apa pun yang diketik tidak bisa mengubah query-nya. Dari `guestbook`, tampilkan `writer` dan `words` dari semua yang nama penulisnya persis itu, dengan `id` terkecil lebih dulu. Itu tugasnya `ORDER BY id`",
          cases: [
            "ada yang mengetik x' OR 'a' = 'a",
            "ada yang mengetik %",
            "yang dicari Ana",
          ],
          hints: [
            "Yang diketik orang tidak pernah boleh jadi bagian dari query-nya sendiri",
            "SELECT kedua kolomnya FROM guestbook, WHERE writer-nya berupa ?",
            "WHERE writer = ? tanpa tanda kutip, dan ORDER BY id di belakangnya",
          ],
        },
        {
          title: "Satu baris di buku itu",
          prompt:
            'Tulis isi `entry`. Setiap baris adalah sebuah `<li>`: penulisnya di dalam `<b>`, satu spasi, kata-katanya, satu spasi, lalu link-nya, `<a href="..">website</a>`. Kalau alamatnya tidak diawali `https://`, link-nya tidak ada, dan selebihnya tetap sama. `escapeHtml` sudah tersedia',
          cases: [
            "kodenya ada di namanya, atau di belakang tanda kutip di alamatnya",
            "alamatnya cuma mirip dengan yang benar",
          ],
          hints: [
            "Tiga teks dari orang tak dikenal, dan salah satunya sebuah alamat. Yang itu perlu sesuatu lagi",
            "Mulai dengan link kosong, dan isi cuma kalau alamatnya aman. Escape ketiganya di tempat kamu menempelkannya",
            'let link = "", lalu if dengan startsWith yang membuat <a>. Return <li> dengan escapeHtml untuk writer dan words, dan link di belakangnya',
          ],
        },
        {
          title: "Menghapus tulisan",
          prompt:
            "Halamannya cuma menampilkan Hapus di sebelah tulisanmu sendiri, dan kode di baliknya tidak mengecek apa-apa. Tulis awal `remove`. Tanpa login, `user` itu `null`, dan jawabannya 401. Penulisnya selalu boleh menghapus: untuk dia, `entry.writerId` sama dengan `id` milik user. Staf juga boleh, dengan `user.staff`, kecuali kalau yang menulis pengelolanya: saat itu `entry.fromBoss` bernilai `true`. Yang lain mendapat 403",
          cases: [
            "yang datang penulisnya, juga kalau itu pengelolanya",
            "tidak pernah ada yang mencatat apakah dia staf",
          ],
          hints: [
            "Pertama: ada orangnya? Lalu pikirkan siapa yang boleh lanjut, dan tolak sisanya",
            "Penulisnya selalu boleh. Orang lain cuma boleh kalau dia staf dan itu bukan dari pengelolanya",
            "Return 401 untuk null. Kalau entry.writerId !== user.id, return 403 saat !user.staff || entry.fromBoss",
          ],
        },
        {
          title: "Mana yang duluan",
          question:
            "Kamu belum selesai, dan pengelolanya sudah membuka buku tamunya. Menutup ketiga celah itu masing-masing butuh satu hari: pencarian yang menempelkan teks ke query, tulisan yang tidak di-escape, dan Hapus tanpa pengecekan. Pengelolanya bertanya mana yang duluan, dan kenapa bukan yang lain. Apa jawabanmu?",
          sample:
            "Pencariannya dulu, dan mari kita matikan hari ini juga, sebelum aku mulai. Siapa pun yang menemukan celah itu bisa meminta apa saja dari database kita, jadi dalam satu menit dia bisa punya nomor telepon semua orang, dan itu tidak bisa ditarik lagi. Setelah itu tulisan yang tidak di-escape. Kode di dalamnya jalan di browser semua orang yang membuka buku tamu, dan Anda membacanya setiap pagi dengan login yang bisa melakukan banyak hal. Sampai itu beres, mari kita sembunyikan dulu tulisan-tulisannya. Tombol Hapus yang terakhir. Orang bisa menghapus tulisan yang bukan miliknya, dan itu menyebalkan, tapi bisa kita kembalikan dari backup.",
        },
      ],
    },
  },
}
