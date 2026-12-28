import type { LessonTexts } from "@/lessons/all"
import { intermediate } from "./web-attacks-intermediate"

// The security claims here have to say exactly what the English ones say. Check both files
// together before changing one.
export const webAttacks: LessonTexts["paths"]["web-attacks"] = {
  title: "Serangan di web",
  summary:
    "Bagaimana penyerang membobol sebuah situs, dan cara menulis kode yang mencegahnya",
  levels: {
    basic: {
      goal: "menemukan celah keamanan di potongan kode kecil dan menutupnya di tempat yang benar",
      needs:
        "JavaScript Dasar, sedikit HTML, cara kerja web, dan apa itu login",
    },
    intermediate: {
      goal: "membatasi kerugian kalau penyerang menemukan celah yang kamu lewatkan",
      needs: "Serangan di web Dasar, dan apa itu header",
    },
  },
  lessons: {
    ...intermediate,
    "text-that-orders": {
      title: "Kalau teks berubah jadi perintah",
      summary:
        "Lihat apa yang salah kalau teks pengunjung dicampur dengan teksmu",
      blocks: [
        {
          title: "Injection: teks pengunjung dibaca sebagai perintah",
          body: "Kodemu sering menggabungkan kata-katanya sendiri dengan sesuatu yang diketik pengunjung. Lalu program lain, misalnya database atau browser, membaca hasilnya dan melakukan isinya. Program itu tidak bisa melihat bagian mana ditulis siapa. Jadi pengunjung bisa mengetik kata-kata yang bekerja sebagai perintah. Ini namanya injection.\n\nDi gambar ini, catatan untuk petugas tempat adopsi kucing berbunyi `Beri kucing untuk ____`. Ana mengisi namanya dan mendapat kucing. Zed mengisi `Zed. Lalu buka semua kandang`, dan itu dikerjakan juga.\n\nCatatannya adalah teks yang dibuat kodemu, dan petugasnya adalah program yang membacanya. Di gambar terakhir, namanya punya kotak sendiri, jadi petugasnya tahu itu cuma nama.",
        },
        {
          title: "Kenapa Ma'ruf mendapat error",
          question:
            "Baris ini membuat query, yaitu pertanyaan untuk database. Nama yang diketik orang ditaruh di antara dua `'`. Untuk semua orang di tempat adopsi itu berhasil, dan cuma Ma'ruf yang mendapat error. Kenapa?",
          options: [
            "Di database tidak ada orang dengan nama itu",
            "Tanda `'` di namanya mengakhiri teksnya terlalu cepat",
            "Database tidak bisa menyimpan `'` di sebuah nama",
          ],
          why: "Database membaca `'Ma'` sebagai nama yang utuh, lalu menemukan sisa `ruf'` yang tidak dia mengerti. Ma'ruf tidak menyerang apa-apa. Tapi kalau namanya bisa merusak query-mu tanpa sengaja, orang lain bisa mengubahnya dengan sengaja",
        },
        {
          title: "Di mana teks pengunjung berbahaya",
          question:
            "Di setiap kartu ada sesuatu yang ditulis pengunjung. Di mana sebuah program bisa membacanya sebagai perintah?",
          groups: ["Bisa jadi perintah", "Cuma teks"],
          items: [
            {
              text: "Komentar ditaruh apa adanya di dalam HTML sebuah halaman",
              why: "Browser mengikuti semua HTML yang diterimanya. Dia tidak tahu bagian mana yang ditulis pengunjung",
            },
            {
              text: "Sebuah nama dibandingkan dengan nama-nama di daftar",
              why: "Programnya cuma mengecek apakah dua teks itu sama. Isinya tidak pernah dijalankan",
            },
            {
              text: "Nama sebuah foto ditaruh di dalam perintah yang dijalankan server",
              why: "Server menjalankan seluruh barisnya. Nama dengan tanda khusus di dalamnya bisa menambah perintah kedua",
            },
            {
              text: "Nomor telepon dikirim ke database terpisah dari query",
              why: "Database menerima nomornya sendiri, jadi dia tahu itu nilai dan bukan bagian dari query",
            },
            {
              text: "Ulasan disalin ke instruksi untuk chatbot yang bisa membatalkan pesanan",
              why: "Chatbot membaca semuanya sebagai satu teks. Jadi ulasan itu bisa menyuruhnya membatalkan sesuatu",
            },
            {
              text: "Sebuah pesan dicetak di kertas dan digantung di dinding",
              why: "Tidak ada program yang membaca kertas itu. Orang yang membacanya menentukan sendiri mau berbuat apa",
            },
          ],
          hint: "Siapa yang membacanya setelah ini: program yang melakukan isi teksnya, atau sesuatu yang sekadar menyimpan atau menampilkannya?",
        },
        {
          title: "Melarang satu tanda berbahaya",
          question:
            "Rekan setimmu mau melarang `'` di semua kolom di semua form. Katanya, dengan begitu tidak ada yang bisa rusak. Apa yang salah dari ide itu?",
          options: [
            "Tidak ada, karena setiap serangan butuh `'`",
            "Pengunjung merasa terganggu, tapi situsnya memang jadi aman",
            "Ma'ruf tidak bisa mendaftar, dan HTML serta perintah punya tanda lain",
          ],
          why: "Tanda mana yang berbahaya tergantung program yang membaca teksnya: `'` di query, `<` di HTML, spasi di sebuah perintah. Jadi daftar tanda terlarang tidak pernah lengkap, dan nama sungguhan ikut ditolak. Lebih baik berhenti mencampur teks pengunjung dengan perintah",
        },
        {
          title: "Cari baris yang ada celahnya",
          question:
            "`form.name` adalah yang diketik pengunjung. Di baris mana teks itu bisa berubah jadi perintah?",
          options: ["Baris 1", "Baris 3", "Baris 4"],
          why: "Baris 1 cuma menyimpan teksnya di variabel, dan di situ tidak ada yang membacanya. Baris 3 menaruh teks di HTML, tapi teks itu kamu sendiri yang menulis. Baris 4 menaruh teks orang tak dikenal di HTML, dan browser akan mengikuti isinya",
        },
      ],
    },
    "into-the-database": {
      title: "Mencegah SQL injection",
      summary: "Kirim teks pengunjung ke database terpisah dari query",
      blocks: [
        {
          title: "Bagaimana halaman bertanya ke database",
          body: "Semua orang di tempat adopsi itu mendapat surat dengan kode rahasia. Kalau kamu mengetik kodemu di halamannya, kamu melihat nomor teleponmu sendiri.\n\nUntuk mencari nomor itu, halamannya mengirim query ke database. Query adalah pertanyaan dalam bahasa yang namanya SQL. `SELECT` menyebut kolom mana yang kamu mau, `FROM` menyebut tabelnya, dan `WHERE` menyebut baris yang mana. Query di bawah meminta nama dan nomor telepon orang yang kodenya `K7Q2XM`, jadi jawabannya cuma baris milik Ana.\n\nAplikasinya membuat query ini dari dua bagian. Query-nya ditulis oleh timnya, dan kode di antara dua `'` adalah yang diketik pengunjung.",
        },
        {
          title: "Kode yang mengubah query-nya",
          question:
            "Seseorang yang tidak punya surat mengetik `x' OR 'a' = 'a` di tempat kodenya, dan aplikasinya menaruh itu di query. `OR` artinya paling tidak salah satu dari dua syaratnya harus benar. Baris mana saja yang diberikan database?",
          options: [
            "Semua baris, lengkap dengan nomor teleponnya",
            "Tidak ada, karena tidak ada yang kodenya x",
            "Cuma baris pertama",
          ],
          why: "Tidak ada yang kodenya x, tapi `'a' = 'a'` benar untuk setiap baris, dan dengan `OR` itu sudah cukup. Tanda `'` yang diketik pengunjung mengakhiri kodenya terlalu cepat, jadi sisanya ikut jadi bagian dari query. Ini namanya SQL injection",
        },
        {
          title: "Tulis query dengan isian",
          prompt:
            "Tulis query-nya supaya apa pun yang diketik pengunjung tetap jadi kode. Hasilnya `name` dan `phone` dari orang yang `code`-nya persis itu. Taruh `?` di tempat kodenya, tanpa `'` di sekelilingnya. `?` adalah isian: database menerima query-nya dulu, dan nilai untuk isiannya dikirim terpisah",
          cases: [
            "ada yang mengetik x' OR 'a' = 'a",
            "ada yang mengetik kode milik Budi",
            "ada yang mengetik %",
            "kolomnya kosong",
          ],
          hints: [
            "Mulai dari query di langkah bacaan. Bagian mana yang diketik pengunjung?",
            "Ganti bagian itu saja. Buang juga kedua ', karena ? di antara keduanya cuma jadi tanda tanya",
            "Baris terakhirnya menjadi WHERE code = ?",
          ],
        },
        {
          title: "Amankah id di dalam alamat?",
          question:
            "Halaman `/cats?id=3` menampilkan satu kucing, dan `*` di query-nya berarti semua kolom. Rekan setimmu bilang: di query ini tidak ada `'`, jadi tidak ada yang bisa keluar dari situ. Benarkah?",
          options: [
            "Benar, karena id selalu angka",
            "Benar, asalkan kucing nomor 3 ada",
            "Tidak, `3 OR 1 = 1` juga bisa ditaruh di situ",
          ],
          why: "Semua yang ada di alamat itu teks, dan siapa pun bisa mengubahnya. Dengan `3 OR 1 = 1` sebagai id, query-nya memberikan semua kucing. Tanpa `'` di sekeliling nilainya malah lebih gampang, karena tidak ada yang perlu ditutup dulu. Jadi angka juga butuh `?`",
        },
        {
          title: "Kirim nilainya terpisah di dalam kode",
          question:
            "Di kode aplikasinya, `db.get` mengirim query ke database, dan nilai untuk isiannya ada di daftar di belakangnya. Baris mana yang mengirim namanya dengan aman?",
          options: [
            "`db.get(\"SELECT * FROM cats WHERE name = '?'\", [name])`",
            '`db.get("SELECT * FROM cats WHERE name = " + clean(name))`',
            '`db.get("SELECT * FROM cats WHERE name = ?", [name])`',
          ],
          why: "Di baris pertama, `?` ada di antara tanda kutip, jadi itu tanda tanya biasa dan tidak ada isiannya. Baris kedua tetap menaruh namanya di dalam query, dan berharap `clean` menangkap semua trik. `?` cuma bisa berisi nilai, bukan nama kolom. Jadi kalau orang boleh memilih urutannya, ambil nama kolomnya dari daftar buatanmu sendiri",
        },
        {
          title: "Hapus satu kucing saja",
          prompt:
            "Orang bisa menghapus kucingnya sendiri dari daftar. `DELETE FROM cats` menghapus semua baris yang cocok dengan `WHERE` setelahnya. Kode yang lama menaruh id-nya di dalam query, dan dengan `3 OR 1 = 1` seluruh daftarnya hilang. Tulis query-nya dengan dua isian: pertama `id` kucingnya, lalu `owner_id`-nya. `AND` artinya keduanya harus cocok. Aplikasinya mengambil pemiliknya dari login, tidak pernah dari form",
          cases: [
            "ada yang mengirim 3 OR 1 = 1 sebagai id",
            "Ana mencobanya dengan kucing milik Budi",
          ],
          hints: [
            "Baris mana yang boleh dihapus? Cuma yang memenuhi dua hal sekaligus",
            "Bandingkan id dengan isian pertama dan owner_id dengan yang kedua. Urutannya penting, karena nilainya datang dengan urutan itu",
            "DELETE FROM cats, lalu WHERE id = ? AND owner_id = ?",
          ],
        },
      ],
    },
    "into-the-page": {
      title: "Mencegah XSS di halamanmu",
      summary: "Escape teks pengunjung sesuai tempat kamu menampilkannya",
      blocks: [
        {
          title: "Sebuah tulisan bisa menjalankan kode di semua browser",
          body: "Zed menulis di buku tamu sebuah tempat adopsi kucing: `Hi`, dengan kode di belakangnya. Halamannya menaruh teks itu apa adanya di HTML, jadi semua browser yang membuka buku tamu menjalankan kodenya. Ini namanya XSS, cross-site scripting.\n\nKode itu jalan dengan login orang yang membaca halamannya. Pengelolanya boleh menghapus data kucing. Jadi kalau kode itu jalan di browser pengelola, kode itu juga bisa menghapusnya. Server cuma melihat request dari orang yang dikenalnya.\n\n`<b>` menebalkan teks dan `<img>` menampilkan gambar. File gambar bernama x tidak ada, jadi browser menjalankan isi `onerror`. `steal()` mewakili apa pun yang mau dilakukan Zed.\n\nDi gambar ini, pencurinya adalah kode itu dan setiap jendela adalah satu browser.",
          code: '<p>\n  <b>Zed</b>\n  Hi <img src="x" onerror="steal()">\n</p>',
        },
        {
          title: "Tampilkan tulisan dengan aman",
          prompt:
            "Tulis isi `entry`. Function ini mengembalikan satu baris HTML: `<p>`, namanya di dalam `<b>`, satu spasi, kata-katanya, `</p>`. `name` dan `words` sama-sama diketik pengunjung. Kamu bisa memakai `escapeHtml(text)`: function itu mengubah lima tanda yang punya arti di HTML jadi kode yang cuma menampilkan tandanya, jadi `<` berubah jadi `&lt;`. Itu namanya escape. Di proyek sungguhan, framework atau template-mu sudah punya function untuk itu, jadi jangan menulis sendiri",
          cases: ["sudah ada < di depan kodenya", "kodenya ada di namanya"],
          hints: [
            "Dua teks di baris ini ditulis orang tak dikenal. Tag-nya milikmu sendiri",
            "Escape kedua teks itu satu per satu, di tempat kamu menaruhnya di baris itu. Kalau seluruh barisnya di-escape, tag milikmu ikut tampil sebagai teks",
            'Gabungkan lima bagian: "<p><b>", nama yang sudah di-escape, "</b> ", kata-kata yang sudah di-escape, dan "</p>"',
          ],
        },
        {
          title: "Meng-escape nama sebelum disimpan",
          question:
            "Rekan setimmu meng-escape setiap nama sebelum disimpan, supaya halamannya tidak perlu melakukannya. Seminggu kemudian, Ma'ruf mendapat email teks polos yang dimulai dengan `Hi Ma&#39;ruf`. Apa kesalahannya?",
          options: [
            "Escape-nya terlalu awal: setiap tempat teks itu ditampilkan butuh cara sendiri",
            "Tidak ada, seharusnya aplikasi emailnya mengubahnya kembali jadi `'`",
            "Escape-nya cuma sekali: harus untuk halaman, lalu sekali lagi untuk email",
          ],
          why: "Di HTML, `&#39;` tampil sebagai `'`. Di email teks polos, di file, atau di query tidak begitu, dan di sana tanda lain yang berbahaya. Jadi simpan namanya persis seperti yang diketik. Escape waktu kamu menaruhnya di suatu tempat, dengan cara yang dibutuhkan tempat itu",
        },
        {
          title: "Izinkan cuma link yang aman",
          prompt:
            'Pengunjung boleh meninggalkan alamat situsnya. Link ke `javascript:steal()` menjalankan kode itu waktu diklik, dan escape tidak mengubahnya. Jadi cek awal alamatnya dengan `address.startsWith("https://")`. Tulis isi `siteLink`: untuk alamat yang diawali `https://`, kembalikan `<a href="..">website</a>` dengan alamatnya di `href`. Untuk yang lain, kembalikan teks kosong. Alamat itu tetap teks dari orang tak dikenal di dalam HTML-mu',
          cases: [
            "di belakang alamatnya ada \" atau ' dan kode lagi",
            "disamarkan: JavaScript:, spasi di depannya, atau tab di tengahnya",
            "https:// ada di dalamnya, tapi bukan di awal",
          ],
          hints: [
            "Cek alamat yang kamu izinkan, lalu tolak sisanya. Alamat yang berbahaya bisa ditulis dengan terlalu banyak cara",
            "Cek dulu, dan kembalikan teks kosong kalau alamatnya tidak diizinkan. Setelah itu, perlakukan alamatnya seperti teks lain dari orang tak dikenal",
            'Kalau !address.startsWith("https://"), return "". Lalu return link-nya, dengan escapeHtml(address) di antara dua tanda kutip di href',
          ],
        },
        {
          title: "Di mana escape sudah cukup",
          question:
            "Di sini teks dari orang tak dikenal masuk ke halaman. Teks itu sudah lewat `escapeHtml`, kecuali kalau kartunya bilang tidak. Amankah teksnya di tempat ini?",
          groups: ["Aman di sini", "Masih ada celah"],
          items: [
            {
              text: "`<p>COMMENT</p>`",
              why: "Di antara dua tag, cuma `<` yang bisa memulai sesuatu yang baru. Tanda itu sudah di-escape, jadi browser cuma menampilkannya",
            },
            {
              text: "`<img alt=NAME>`, tanpa tanda kutip di sekeliling namanya",
              why: "Tanpa tanda kutip, spasi saja sudah mengakhiri namanya, dan `escapeHtml` tidak mengubah spasi. Yang ada setelahnya jadi bagian dari tag",
            },
            {
              text: '`<p title="NAME">`, dengan tanda kutip di sekeliling namanya',
              why: 'Cuma `"` yang bisa mengakhiri teks ini, dan `escapeHtml` mengubah tanda itu',
            },
            {
              text: "`<script>let me = NAME</script>`",
              why: "Ini JavaScript, bukan HTML, jadi tanda lain yang berbahaya. Jangan pernah menaruh teks orang tak dikenal di situ",
            },
            {
              text: '`<a href="ADDRESS">`, dengan alamat apa pun yang mereka ketik',
              why: "Alamat yang diawali `javascript:` itu sendiri sudah kode. Tidak ada tanda di dalamnya yang di-escape",
            },
            {
              text: "`box.textContent = comment`, tanpa escape",
              why: "`textContent` menerima semuanya sebagai teks, jadi browser tidak pernah mencari tag di dalamnya",
            },
          ],
          hint: "Tanda apa yang bisa mengakhiri teksnya di tempat ini, atau memulai sesuatu yang baru? Apakah `escapeHtml` mengubah tanda itu?",
        },
        {
          title: "Yang tidak di-escape React",
          question:
            "React dan kebanyakan framework lain meng-escape teks yang kamu taruh di halaman. Di mana komentar pengunjung masih bisa menjalankan kode?",
          options: [
            "`<p>{comment}</p>`",
            "`<p dangerouslySetInnerHTML={{ __html: comment }} />`",
            "`<p title={comment}>`",
          ],
          why: "`dangerouslySetInnerHTML` menyuruh React memakai komentarnya sebagai HTML, jadi tidak ada yang di-escape. Namanya sengaja dibuat sebagai peringatan. Kalau orang butuh huruf tebal di komentarnya, lewatkan setiap komentar ke library yang cuma menyisakan tag yang aman",
        },
      ],
    },
    "follow-the-text": {
      title: "Mencari celah dengan mengikuti teks",
      summary:
        "Ikuti teks pengunjung dari tempat masuknya sampai tempat dipakainya",
      blocks: [
        {
          title: "Tiga pertanyaan untuk setiap teks",
          body: "Celah keamanan sering kelihatan seperti kode biasa. Jadi jangan mencari kode yang kelihatan jelek. Ambil satu teks dan ikuti di dalam programnya, dengan tiga pertanyaan: siapa yang menulisnya, ke mana perginya, dan di mana sebuah program membacanya?\n\nOrang tak dikenal bisa menulis semua isi request: alamat, body, header, dan cookie. Halamanmu sendiri tidak bisa mencegahnya, karena sebuah script bisa mengirim request apa pun.\n\nTeks itu tetap teks orang tak dikenal setelah kamu simpan. Setelah setahun di database-mu sendiri pun, isinya tetap yang diketik pengunjung. Jadi yang penting adalah tempat teks itu masuk ke query, halaman, atau perintah. Di situ kamu memakai `?` atau meng-escape-nya.",
        },
        {
          title: "Teks mana yang berasal dari orang lain",
          question: "Siapa yang bisa menentukan isinya?",
          groups: ["Orang tak dikenal", "Timmu"],
          items: [
            {
              text: "Nama foto yang diunggah seseorang",
              why: "Orang bisa memberi file nama apa saja, dengan tanda apa pun di dalamnya",
            },
            {
              text: "Kata Selamat datang, yang diketik di kode halaman",
              why: "Kata ini ada di kodemu sendiri, dan pengunjung tidak bisa mengubahnya",
            },
            {
              text: "Header `User-Agent`, yang menyebut browser apa yang dipakai seseorang",
              why: "Yang mengirim request juga menulis header-nya. Sebuah script bisa menaruh apa saja di sana",
            },
            {
              text: "Nama panggilan dari database-mu sendiri, disimpan tahun lalu",
              why: "Yang mengetiknya pengunjung, dan database-mu cuma menyimpannya. Setelah setahun isinya masih sama",
            },
            {
              text: "Cookie yang mengingat bahasa mana yang ditampilkan",
              why: "Kamu yang membuat cookie-nya, tapi disimpan di browser pengunjung, dan di sana bisa dia ubah",
            },
            {
              text: "Jam buka di sebuah file di samping kodenya",
              why: "Cuma orang yang bisa mengubah kodenya yang bisa mengubah file ini",
            },
          ],
          hint: "Mungkinkah seseorang dari luar menaruh kata-kata lain di situ, sekarang atau dulu?",
        },
        {
          title: "Halaman lama yang lupa meng-escape",
          question:
            "Buku tamunya meng-escape setiap nama panggilan. Tapi pengelolanya juga punya halaman lama berisi anggota baru, dan halaman itu menaruh nama panggilan apa adanya di HTML. Ada nama panggilan yang berisi kode. Siapa yang kena?",
          options: [
            "Tidak ada, karena buku tamunya meng-escape nama panggilannya",
            "Pengelolanya, waktu dia membuka halaman lama itu",
            "Cuma orang dengan nama panggilan itu",
          ],
          why: "Di database kode itu tidak melakukan apa-apa, tapi jalan di setiap halaman yang tidak meng-escape-nya. Di sini itu di browser pengelola, dengan login yang bisa melakukan paling banyak. Jadi halaman untuk staf butuh escape, paling tidak sama seperti halaman untuk umum",
        },
        {
          title: "Ikuti tiga teks di sebuah halaman",
          question:
            "Siapa pun yang membawa kucing ke tempat adopsi mengetik nama kucingnya. Kode ini membuat halaman untuk satu kucing: `db.get` menjalankan query dan mengembalikan kucingnya, `id` berasal dari alamat, dan `typed` adalah yang dicari pengunjung. Di mana celahnya?",
          options: [
            "Baris 1, karena id-nya berasal dari alamat",
            "Baris 3, karena nama kucingnya",
            "Baris 4, karena kata yang mereka cari",
          ],
          why: "Id-nya sampai ke database lewat `?`, dan `word` sudah di-escape di baris 2. Tapi nama kucingnya juga diketik orang tak dikenal. Nama itu datang dari database-mu sendiri, tapi baris 3 tetap harus meng-escape-nya",
        },
        {
          title: "Tutup celah di judulnya",
          prompt:
            "Ini halaman dengan nama kucing tadi. Orang yang membawa kucingnya mengetik `cat.name` dan juga `cat.age`. Tulis baris yang membuat `title`: sebuah `<h1>` dengan namanya, koma, spasi, dan umurnya, lalu `</h1>`. Browser tidak boleh menjalankan apa pun yang ada di kedua teks itu",
          cases: ["ada kode di namanya", "ada kode di umurnya"],
          hints: [
            "Mana dari keduanya yang diketik orang tak dikenal? Umur kedengarannya seperti angka, tapi lihat nilainya di kode",
            "Escape dua-duanya, masing-masing di tempat kamu menaruhnya di HTML. Biarkan tag milikmu sendiri",
            'Gabungkan "<h1>", nama yang sudah di-escape, ", ", umur yang sudah di-escape, dan "</h1>", lalu simpan di title',
          ],
        },
      ],
    },
    "a-button-is-no-lock": {
      title: "Cek izin di server",
      summary: "Lihat kenapa menyembunyikan tombol tidak mencegah siapa pun",
      blocks: [
        {
          title: "Tombol yang disembunyikan tidak melindungi apa-apa",
          body: "Di halaman tempat adopsi itu, cuma pemilik kucing yang melihat tombol Hapus di sebelahnya. Kelihatannya aman, tapi tombol itu cuma mengirim request ke server. Siapa pun bisa mengirim request yang sama tanpa tombolnya, misalnya dengan script.\n\nJadi server sendiri harus mengecek setiap request: bolehkah orang ini melakukan ini, pada kucing ini? Itu namanya access control. Kalau pengecekannya tidak ada atau salah, namanya broken access control, dan itu nomor satu di daftar OWASP tentang risiko terbesar untuk situs web.\n\nDi gambar ini, pintunya adalah request yang menghapus kucing. Tirainya menyembunyikan pintu dari Zed, tapi dia tetap bisa membukanya. Petugas di pintu adalah pengecekan di server.",
        },
        {
          title: "Halaman dengan alamat rahasia",
          question:
            "Halaman untuk pengelola ada di `/boss-7f3k9`, dan tidak ada halaman lain yang punya link ke sana. Halaman itu tidak meminta login, karena timnya mengira tidak ada yang bisa menemukannya. Apa yang cepat atau lambat terjadi?",
          options: [
            "Ada yang menemukan alamatnya di link yang dibagikan, di riwayat browser, atau di log",
            "Tidak ada, karena alamat seperti itu tidak bisa ditebak",
            "Cuma mesin pencari yang menemukannya, dan mereka tidak menampilkannya ke siapa pun",
          ],
          why: "Alamat itu tidak perlu ditebak, karena alamat tersimpan di banyak tempat: riwayat browser, log, screenshot, dan email yang diteruskan orang. Alamat acak yang panjang tidak apa-apa untuk foto yang sengaja kamu bagikan. Untuk halaman seperti ini, server harus mengecek siapa yang meminta",
        },
        {
          title: "Cek siapa yang boleh menghapus kucing",
          prompt:
            "Tulis pengecekan di awal `remove`. Kalau tidak ada yang login, `user` adalah `null`: kembalikan 401. Pemiliknya boleh menghapus kucing itu, yaitu user yang `id`-nya sama dengan `cat.ownerId`. Staf juga boleh, dan untuk mereka `user.staff` bernilai `true`. Untuk yang lain, kembalikan 403. Bandingkan id-nya, bukan namanya, karena dua orang bisa sama-sama bernama Ana",
          cases: [
            "yang datang pemiliknya, lalu orang yang sama dengan kucing orang lain",
            "tidak pernah ada yang mencatat apakah dia staf",
          ],
          hints: [
            "Ada dua pertanyaan, dengan urutan ini: apakah ada yang login, dan bolehkah orang ini melakukannya?",
            "Kamu menolak seseorang kalau dua hal benar bersamaan: itu bukan kucingnya, dan dia bukan staf",
            "Kalau user === null, return 401. Kalau cat.ownerId !== user.id && !user.staff, return 403",
          ],
        },
        {
          title: "Function mana yang mengubah data orang lain",
          question:
            "`user` berasal dari login, dan `body` adalah yang dikirim browser. Di SQL, `UPDATE` mengubah baris dan `INSERT` menambah satu baris. Ketiga function ini cuma jalan untuk orang yang sudah login. Dengan function mana Zed bisa mengubah data orang lain?",
          options: ["`myCats`", "`setPhone`", "`addCat`"],
          why: "`setPhone` mengubah baris dengan id dari body, dan Zed bisa mengirim id apa pun. `?` mencegah SQL injection, tapi tidak mengecek baris itu milik siapa. Jadi ambil id-nya dari login, dengan `user.id`, seperti di dua function lainnya",
        },
        {
          title: "Di mana tempat pengecekannya",
          question:
            "Aplikasi HP-nya menyembunyikan tombol yang tidak boleh kamu pakai, dan situsnya juga. Sekarang akan ada aplikasi ketiga. Di mana kamu menaruh pengecekannya, supaya tidak bisa diakali atau terlupa?",
          options: [
            "Di setiap aplikasi, di sebelah tombolnya",
            "Di database, sebagai kolom yang bilang siapa boleh melihat",
            "Di server, di setiap request, dengan satu aturan untuk semua aplikasi",
          ],
          why: "Siapa pun bisa mengirim request tanpa aplikasi, tapi setiap request pasti sampai di server. Tulis satu aturan seperti `mayRemove(user, cat)`, dan pakai di semua tempat kucing bisa dihapus. Kalau tidak ada aturan yang mengizinkan sebuah request, tolak. Dengan begitu halaman yang terlupa itu tertutup, bukan terbuka",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Periksa buku tamu sebelum dibuka",
      summary: "Tutup tiga celah, dan putuskan mana yang paling mendesak",
      blocks: [
        {
          title: "Buku tamu yang dibuat dalam satu akhir pekan",
          body: "Seorang sukarelawan membuat buku tamu baru untuk situs tempat adopsi itu dalam satu akhir pekan. Pengunjung bisa menulis di sana, meninggalkan alamat situsnya, mencari tulisan seseorang, dan menghapus tulisannya sendiri. Waktu dicoba, semuanya berhasil.\n\nTapi belum ada yang mengecek apakah ini aman. Nomor telepon semua pengunjung ada di database yang sama, dan pengelolanya membaca buku tamu setiap pagi dengan login yang boleh melakukan semuanya.\n\nKamu memeriksanya sebelum dibuka. Kamu menulis pencariannya, baris yang menampilkan sebuah tulisan, dan pengecekan untuk menghapusnya. Setelah itu, kamu memberi tahu pengelolanya celah mana yang harus ditutup dulu.",
        },
        {
          title: "Cari tulisan seseorang",
          prompt:
            "Sekarang pencariannya menaruh yang diketik orang di dalam query, setelah `WHERE writer = '`. Tulis query-nya supaya apa pun yang diketik tidak bisa mengubahnya. Dari `guestbook`, tampilkan `writer` dan `words` dari semua tulisan yang nama penulisnya persis itu, dengan `id` terkecil lebih dulu. `ORDER BY id` yang mengurutkannya",
          cases: [
            "ada yang mengetik x' OR 'a' = 'a",
            "ada yang mengetik %",
            "yang dicari Ana",
          ],
          hints: [
            "Yang diketik orang harus dikirim ke database terpisah dari query",
            "SELECT kedua kolomnya FROM guestbook, dan pakai isian untuk writer di WHERE",
            "WHERE writer = ? tanpa tanda kutip, dan ORDER BY id di belakangnya",
          ],
        },
        {
          title: "Tampilkan satu tulisan",
          prompt:
            'Tulis isi `entry`. Function ini mengembalikan `<li>` dengan penulisnya di dalam `<b>`, satu spasi, kata-katanya, satu spasi, dan link `<a href="..">website</a>`. Kalau alamatnya tidak diawali `https://`, link-nya tidak ada dan yang lain tetap sama. Ketiga teksnya diketik pengunjung, dan tidak satu pun boleh menjalankan kode. Kamu bisa memakai `escapeHtml`',
          cases: [
            "kodenya ada di namanya, atau di belakang tanda kutip di alamatnya",
            "alamatnya cuma mirip dengan yang benar",
          ],
          hints: [
            "Ketiga teksnya diketik orang tak dikenal. Salah satunya alamat, dan yang itu butuh pengecekan tambahan",
            "Mulai dengan link kosong, dan isi cuma kalau alamatnya diizinkan. Escape ketiga teksnya di tempat kamu menaruhnya di HTML",
            'let link = "", lalu if dengan startsWith yang membuat <a>. Return <li> dengan escapeHtml untuk writer dan words, dan link di belakangnya',
          ],
        },
        {
          title: "Cek siapa yang boleh menghapus tulisan",
          prompt:
            "Halamannya cuma menampilkan Hapus di sebelah tulisanmu sendiri, tapi kode di server tidak mengecek apa-apa. Tulis awal `remove`. Kalau tidak ada yang login, `user` adalah `null`: kembalikan 401. Penulisnya selalu boleh menghapus, yaitu user yang `id`-nya sama dengan `entry.writerId`. Staf, dengan `user.staff`, juga boleh, kecuali tulisan dari pengelola. Tulisan itu punya `entry.fromBoss` yang bernilai `true`. Untuk yang lain, kembalikan 403",
          cases: [
            "yang datang penulisnya, juga kalau itu pengelolanya",
            "tidak pernah ada yang mencatat apakah dia staf",
          ],
          hints: [
            "Cek dulu apakah ada yang login. Lalu pikirkan siapa yang boleh menghapus tulisannya, dan tolak yang lain",
            "Penulisnya selalu boleh. Orang lain cuma boleh kalau dia staf dan tulisannya bukan dari pengelola",
            "Return 401 untuk null. Kalau entry.writerId !== user.id, return 403 saat !user.staff || entry.fromBoss",
          ],
        },
        {
          title: "Putuskan celah mana yang ditutup dulu",
          question:
            "Sebelum kamu selesai, pengelolanya sudah membuka buku tamu itu. Masih ada tiga celah, dan masing-masing butuh satu hari untuk ditutup: pencariannya menaruh teks di dalam query, tulisannya tidak di-escape, dan Hapus tidak punya pengecekan. Pengelolanya bertanya mana yang dulu, dan kenapa bukan yang lain. Apa jawabanmu?",
          sample:
            "Pencariannya dulu, dan aku akan mematikannya hari ini juga, sebelum mulai bekerja. Orang yang menemukan celah itu bisa meminta apa saja dari database kita. Dalam satu menit dia bisa punya nomor telepon semua orang, dan itu tidak bisa ditarik lagi. Setelah itu aku memperbaiki tulisannya. Kode di dalam tulisan jalan di browser semua orang yang membuka buku tamu, dan Anda membacanya setiap pagi dengan login yang bisa melakukan banyak hal. Mari kita sembunyikan dulu tulisannya sampai itu beres. Hapus yang terakhir. Orang bisa menghapus tulisan yang bukan miliknya, dan itu menyebalkan, tapi bisa kita kembalikan dari backup.",
        },
      ],
    },
  },
}
