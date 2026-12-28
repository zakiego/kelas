import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/web-attacks-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

// The security claims here have to say exactly what the English ones say. Check both files
// together before changing one.
export const intermediate: Pick<
  LessonTexts["paths"]["web-attacks"]["lessons"],
  Slug
> = {
  "allowed-scripts": {
    title: "Daftar script yang boleh jalan",
    summary: "Beri tahu browser script mana yang memang milik halamanmu",
    blocks: [
      {
        title: "Daftar tamu",
        body: "Semuanya sudah kamu escape, lalu suatu hari ada tempat yang terlewat. Sekarang ada kode asing di halaman. Header `Content-Security-Policy` memberi tahu browser dari awal script mana yang memang boleh ada, seperti daftar tamu. Itu disebut policy. `script-src 'self'` mengizinkan file dari situsmu sendiri, dan tidak mengizinkan apa pun yang ditulis di dalam halamannya. Celahnya masih ada, tapi script yang masuk lewat situ tidak jalan.",
      },
      {
        title: "Milik kita saja",
        prompt:
          "Buku tamunya perlu `/app.js` miliknya sendiri. Tapi sebuah komentar membawa dua script: satu ditulis di halamannya, `steal()`, dan satu dari `https://evil.example`. Tulis baris yang membuat file milik halaman itu tetap jalan dan menghentikan yang lain",
        cases: ["kodenya bersembunyi di gambar yang gagal dimuat"],
        hints: [
          "Kamu tidak mendaftar apa yang dilarang. Kamu mendaftar apa yang boleh, dan itu cuma satu",
          "Baris ini ada di langkah bacaan. Tanda kutip di sekeliling 'self' memang harus ada: tanpa itu, dia jadi nama sebuah situs",
          "Tulis Content-Security-Policy, titik dua, lalu script-src 'self'",
        ],
      },
      {
        title: "Satu tamu dari luar",
        prompt:
          "Tempat adopsinya menghitung pengunjung dengan `https://stats.example/count.js`, dan sejak ada header itu, hitungannya berhenti. Tulis yang lebih baik: file milik halaman dan satu situs itu boleh jalan, dan yang lain tetap tidak bisa. Daftarnya boleh berisi lebih dari satu, dengan spasi di antaranya",
        cases: ["kodenya bersembunyi di gambar yang gagal dimuat"],
        hints: [
          "Ini sebuah daftar, jadi isinya boleh lebih dari satu",
          "Taruh situsnya di belakang 'self', dengan spasi di antaranya. Header kedua tidak menambah yang pertama: sebuah script jadi harus ada di kedua daftar",
          "script-src 'self' https://stats.example, semuanya di satu baris. Nama situs tidak memakai tanda kutip",
        ],
      },
      {
        title: "Console yang baik hati",
        question:
          "Sebuah halaman punya script kecil di HTML-nya, dan script itu berhenti jalan. Console bilang `'unsafe-inline'` akan mengizinkannya. Rekan setimmu menambahkan itu ke `script-src`, dan halamannya jalan lagi. Apa lagi yang ikut jalan?",
        options: [
          "Cuma script yang satu itu, karena dia yang lebih dulu ada",
          "Semua script yang ditulis di halamannya, juga yang ada di komentar",
          "Tidak ada, browser tetap tahu siapa yang menulis apa",
        ],
        why: "Browser tidak bisa melihat siapa yang menulis bagian mana dari halaman. Justru itu masalahnya dari awal. Dengan `'unsafe-inline'`, daftarnya ada tapi pintunya terbuka, juga untuk kode di atribut seperti `onclick`. Pindahkan script-nya ke sebuah file, atau tunggu pelajaran berikutnya",
      },
      {
        title: "Berarti tidak perlu escape lagi",
        question:
          "Header-nya sudah dipasang. Rekan setimmu ingin membuang `escapeHtml`: script asing toh tidak bisa jalan lagi, jadi buat apa? Apa yang masih bisa dilakukan Zed dengan sebuah komentar?",
        options: [
          "Memasang form yang meminta password dan mengirimnya ke situsnya sendiri",
          "Tidak ada, tanpa script HTML tidak bisa merugikan",
          "Mengubah header-nya dari dalam halaman",
        ],
        why: "Tanpa script pun HTML bisa banyak: form login palsu, link yang bohong, gambar yang menutupi seluruh halaman. Escape menutup celahnya, policy cuma mengecilkannya. Untuk form ada aturan sendiri, `form-action 'self'`, yang ditaruh di belakang aturan pertama dengan `;`. Pakai dua-duanya",
      },
    ],
  },
  "word-of-the-day": {
    title: "Kata baru setiap kali halaman dikirim",
    summary: "Script inline milikmu boleh jalan, dan cuma itu",
    blocks: [
      {
        title: "Kata sandi di pintu",
        body: "Ada halaman yang perlu script di HTML-nya sendiri. Untuk itu server membuat satu kata acak setiap kali mengirim halaman, namanya nonce. Kata itu ditaruh di header dan di script miliknya, dan browser cuma menjalankan script yang tahu kata itu. Zed menulis komentarnya kemarin, jadi dia tidak mungkin tahu. Syaratnya, kata itu tidak bisa ditebak, dan tidak pernah dipakai dua kali.",
        code: "Content-Security-Policy:\n  script-src 'nonce-k3v9QzT1mB8rXw2LpN5sYd'\n\n<script nonce=\"k3v9QzT1mB8rXw2LpN5sYd\">\n  start()\n</script>\n  jalan\n\n<script>steal()</script>\n  dihentikan, dia tidak tahu katanya",
      },
      {
        title: "Sebutkan katanya",
        prompt:
          "Server membuat satu halaman di sini. `newWord()` memberi kata acak, setiap kali berbeda. Yang sungguhan jauh lebih panjang: 16 byte acak. Tulis tiga baris yang belum ada: simpan sebuah kata di `word`, buat `policy` dengan kata itu, dan `script`, yaitu tag dengan kata itu yang menjalankan `start()`. `policy` cuma bagian di belakang titik dua",
        cases: [
          "ada yang menyalin katanya dari halaman yang lebih lama",
          "kodenya bersembunyi di gambar yang gagal dimuat",
        ],
        hints: [
          "Kata yang sama harus ada di dua tempat, dan untuk pengunjung berikutnya harus kata lain",
          "Minta katanya sekali dan simpan. Kalau newWord() dipanggil dua kali, header dan tag-nya tidak cocok",
          'word adalah newWord(). policy adalah "script-src \'nonce-" + word + "\'". script adalah tag <script> dengan nonce="..." di sekeliling katanya, dan start() di dalamnya',
        ],
      },
      {
        title: "Kata acaknya bagus kok",
        question:
          "Supaya cepat, rekan setimmu menaruh satu kata acak yang panjang di pengaturan, dan memakainya untuk semua halaman, setiap hari. Apa masalahnya?",
        options: [
          "Siapa saja bisa membuka halamannya, membaca katanya, dan menaruhnya di komentar",
          "Browser menolak kata yang pernah dilihatnya",
          "Tidak ada, asalkan panjang dan acak",
        ],
        why: "Kata itu tertulis di halamannya, bisa dilihat semua orang. Itu tidak apa-apa kalau di kunjungan berikutnya sudah tidak berharga. Kata yang tidak pernah berganti cuma sebuah atribut yang tinggal disalin Zed. Jadi jangan biarkan cache menyimpan halaman seperti itu juga",
      },
      {
        title: "Situs berumur sepuluh tahun",
        question:
          "Sebuah situs tua punya ratusan halaman, dan tidak ada yang tahu script apa saja yang dipakai. Bosnya takut sebuah policy merusak sesuatu di hari yang ramai. Ada header kedua untuk daftar yang sama, `Content-Security-Policy-Report-Only`. Apa langkah pertama yang baik?",
        options: [
          "Kirim yang pertama di malam hari, saat sepi, lalu tunggu keluhannya",
          "Kirim yang kedua dulu untuk sementara, dan baca laporannya",
          "Kirim dua-duanya, dengan daftar yang mengizinkan semua situs yang ada",
        ],
        why: "Dengan yang kedua, browser tidak menghentikan apa-apa. Dia cuma melaporkan apa yang akan dihentikannya, di console, dan ke server-mu kalau kamu memintanya. Setelah beberapa minggu kamu tahu apa yang belum ada di daftar, dan baru kamu nyalakan",
      },
      {
        title: "Apa yang dihentikannya",
        question:
          "Halamannya punya policy yang isinya cuma sebuah nonce. Mana dari ini yang tetap dihentikannya?",
        groups: ["Dihentikan", "Tetap lolos"],
        items: [
          {
            text: 'Nama panggilan berisi `onclick="steal()"`, di halaman yang lupa meng-escape',
            why: "Kode di dalam atribut tidak bisa membawa nonce, jadi tidak pernah jalan",
          },
          {
            text: "Kata pencarian yang mengubah sebuah query",
            why: "Itu terjadi antara server dan database-mu. Browser tidak pernah melihatnya",
          },
          {
            text: "`<script>` dari situs lain, yang ditempel ke halaman",
            why: "Dia tidak tahu kata untuk halaman yang ini",
          },
          {
            text: "Request yang menghapus kucing Ana, dikirim tanpa lewat halamannya",
            why: "Policy itu soal apa yang boleh dijalankan sebuah halaman. Bolehkah Zed menghapus kucing, cuma server yang bisa bilang",
          },
          {
            text: "Link ke `javascript:steal()` yang diklik seseorang",
            why: "Itu juga kode di dalam halaman, dan dia tidak punya kata",
          },
          {
            text: "Komentar berisi form yang meminta password lagi",
            why: "Tidak ada script di dalamnya. Untuk itu ada `form-action`, dan aturan itu tidak ada di policy ini",
          },
        ],
        hint: "Apakah ini script yang harus jalan di halamannya?",
      },
    ],
  },
  "send-the-server": {
    title: "Menyuruh server mengambilnya",
    summary: "Server-mu bisa ke tempat yang tidak bisa didatangi pengunjung",
    blocks: [
      {
        title: "Kurir yang punya kunci",
        body: "Saat ada yang menaruh link, server tempat adopsi mengambil isinya untuk menampilkan gambar kecil. Tapi yang pergi ke sana bukan pengunjungnya, melainkan server-mu, dari dalam jaringanmu sendiri. Seperti kurir yang tinggal di gedung itu: semua satpam membiarkannya lewat. Zed tidak bisa mencapai mesin dengan alamat `10.0.0.5`. Server-mu bisa, dan dia membawa pulang apa yang ditemukannya. Ini disebut SSRF.",
      },
      {
        title: "Mana yang perlu dicurigai",
        question:
          "Empat orang meminta gambar kecil. Angka yang diawali `10.`, `192.168.`, atau `169.254.` cuma mengarah ke dalam sebuah jaringan, dan `127.` adalah mesin itu sendiri. Masih ada beberapa lagi yang seperti itu. Request mana yang sedang mencari jalan masuk?",
        options: [
          "`https://photos.example/milo.jpg`",
          "`https://photos.example/admin`",
          "`http://169.254.169.254/`",
          "`https://photos.example:8443/a.jpg`",
        ],
        why: "Di banyak cloud, itu alamat tempat sebuah server meminta kuncinya sendiri. Tidak ada foto kucing di sana. Yang lain semuanya ada di sebuah situs di internet, dan path atau port yang aneh di sana tidak membawa siapa pun ke dalam jaringanmu",
      },
      {
        title: "Cuma ke tempat yang perlu",
        prompt:
          "Tempat adopsinya cuma menampilkan gambar dari dua situs. Tulis isi `mayFetch`: `true` untuk alamat dengan `https:` dan persis salah satu host di `allowed`, selain itu `false`. `new URL` memotong alamatnya dengan cara yang sama seperti browser. `allowed.includes(host)` bernilai `true` kalau ada di daftar",
        cases: ["host yang kamu kenal cuma ada di bagian lain alamatnya"],
        hints: [
          "Kamu tahu mau ke mana. Jadi jangan pikirkan apa yang buruk, cukup apa yang benar",
          "Dua hal harus benar sekaligus, dan keduanya sudah dipotongkan untukmu",
          'Return hasil dari protocol === "https:" && allowed.includes(host)',
        ],
      },
      {
        title: "Kelihatannya aman",
        question:
          "Situs lain membolehkan link ke mana saja. Dia menolak alamat kalau host-nya `localhost` atau diawali salah satu angka untuk di dalam tadi. Sekarang ada yang menaruh `https://cute.example/`. Zed pemilik nama itu, dan di DNS dia mengarahkannya ke `10.0.0.5`. Apa yang terjadi?",
        options: [
          "Pengecekannya menolak, karena arahnya ke dalam",
          "Browser milik pengunjung menghentikannya",
          "Pengecekannya bilang boleh, dan server-nya masuk ke dalam",
        ],
        why: "Yang dibaca pengecekan itu namanya, dan tidak ada yang salah dengan nama itu. Ke mana arahnya tertulis di DNS, dan pemilik nama yang menentukannya. Jadi lihat angka yang benar-benar kamu tuju, bukan tulisannya",
      },
      {
        title: "Cek sekali, lalu pakai hasilnya",
        prompt:
          "Tulis isi `preview`. `lookUp(host)` bertanya ke DNS dan memberi angkanya, `isInside(ip)` bilang apakah itu di dalam, dan `connect(ip)` pergi ke angka itu dan memberi apa yang ditemukannya. Kembalikan `refused` kalau arahnya ke dalam. Hati-hati: DNS milik Zed bisa menjawab lain kalau kamu bertanya untuk kedua kalinya",
        cases: [
          "jawaban kedua dari DNS mengarah ke dalam",
          "arahnya ke alamat tempat sebuah cloud menyimpan kuncinya",
        ],
        hints: [
          "Cek hal yang benar-benar akan kamu pakai. Kalau setelah itu kamu mencarinya lagi, yang kamu cek bukan yang kamu pakai",
          "Tanya sekali dan simpan angkanya. Pengecekan dan koneksinya memakai angka yang sama itu",
          'Simpan lookUp(host) di ip. Kalau isInside(ip), return "refused". Lalu return connect(ip)',
        ],
      },
      {
        title: "Beres dengan satu baris",
        question:
          "Rekan setimmu yang membuat fitur gambar kecilnya. Pengecekannya satu baris: tolak alamatnya kalau ada `localhost` atau `10.` di dalamnya. Katanya itu sudah cukup. Apa yang masih bisa salah, dan apa yang akan kamu lakukan?",
        sample:
          "Baris itu melihat tulisannya, dan tulisannya tidak bilang kita akan sampai di mana. Siapa saja bisa membeli sebuah nama dan mengarahkannya ke 10.0.0.5, dan di alamatnya sama sekali tidak ada 10. Situs yang baik-baik saja juga bisa meneruskan kita ke alamat di dalam dengan sebuah redirect. Kalau kita cuma perlu gambar dari beberapa situs, mari buat daftarnya dan tolak sisanya. Kalau orang memang harus bisa menaruh link apa saja, kita cari namanya sekali, cek angkanya, terhubung ke angka yang sama itu, dan tidak mengikuti redirect secara otomatis. Dan yang paling baik, mesin yang mengambilnya tidak bisa mencapai mesin kita yang lain, jadi kesalahan di pengecekannya tidak terlalu mahal.",
      },
    ],
  },
  "fewer-keys": {
    title: "Cuma kunci yang diperlukan",
    summary: "Kerusakannya cuma sebesar hak akses programnya",
    blocks: [
      {
        title: "Satu gantungan kunci besar",
        body: "Halaman pencarian kucing masuk ke database dengan akun yang sama seperti semua yang lain. Akun itu boleh membaca setiap tabel, juga mengosongkannya. Jadi celah di pencarian adalah celah di semuanya. Seperti petugas kebersihan yang memegang kunci seluruh gedung. Pembobolnya bisa melakukan apa yang boleh dilakukan program itu, tidak lebih. Jadi beri tiap program cuma kunci yang diperlukannya.",
        code: "-- Di Postgres: akun baru yang tidak punya\n-- apa-apa, dan cuma boleh membaca kolom ini\nGRANT SELECT (id, name, age)\nON cats TO search_page",
      },
      {
        title: "Celahnya masih ada",
        question:
          "Pencariannya sekarang masuk sebagai `search_page`, cuma dengan tiga kolom itu, tapi masih menempelkan teks ke query-nya. Zed mengubah query itu supaya meminta `people`, dengan semua nomor teleponnya. Apa yang didapatnya?",
        options: [
          "Semua nomor telepon, karena query-nya tidak salah",
          "Cuma kucing-kucingnya, karena database memperbaiki query-nya",
          "Sebuah error, karena akun ini tidak boleh membaca tabel itu",
        ],
        why: "Celahnya ada dan dia menemukannya, tapi di baliknya cuma ada nama dan umur kucing, yang memang boleh dilihat semua orang. Itulah artinya membatasi kerusakan. Celahnya tetap kamu tutup hari ini",
      },
      {
        title: "Kunci yang mana",
        question:
          "Tempat adopsinya punya tiga program. Apakah masing-masing memerlukan ini?",
        groups: ["Berikan", "Jangan berikan"],
        items: [
          {
            text: "Halaman kucing ingin membaca tabel kucing",
            why: "Tanpa itu, tidak ada apa-apa di halamannya",
          },
          {
            text: "Halaman kucing ingin bisa menghapus tabel",
            why: "Dia tidak pernah perlu. Yang senang cuma orang yang membobolnya",
          },
          {
            text: "Buletin ingin membaca siapa yang mendaftar untuk itu",
            why: "Tanpa alamat-alamat itu dia tidak bisa mengirim apa pun, dan dia cuma membacanya",
          },
          {
            text: "Buletin ingin membaca berapa yang dibayar orang tiap bulan",
            why: "Sebuah surat tidak memerlukannya. Itu cuma praktis karena semuanya ada di satu tempat",
          },
          {
            text: "Backup, di malam hari, ingin membaca semuanya",
            why: "Memang itu seluruh tugasnya. Jadi jaga yang satu ini baik-baik",
          },
          {
            text: "Backup juga ingin mengubah baris, siapa tahu perlu",
            why: "Menyalin itu membaca. Kalau suatu saat ada yang harus mengembalikan isinya, itu bisa jadi kunci terpisah",
          },
        ],
        hint: "Apakah programnya berhenti bekerja tanpa itu?",
      },
      {
        title: "Lebih dari yang ditampilkan",
        prompt:
          "Halaman seekor kucing cuma menampilkan nama dan umurnya. Tapi server mengirim seluruh barisnya, lengkap dengan nomor telepon yang membawanya, dan siapa saja bisa melihatnya di bagian Network. Tulis isi `forPage` supaya mengembalikan object dengan cuma `name` dan `age`",
        cases: ["nanti ada yang menambah dua kolom lagi"],
        hints: [
          "Sebutkan apa yang keluar, bukan apa yang tetap di dalam. Jadi kolom baru tidak pernah ikut lolos",
          "Buat object baru, dan ambil dua field dari kucingnya",
          "Return object dengan name: cat.name dan age: cat.age",
        ],
      },
      {
        title: "Siapa tahu nanti perlu",
        question:
          "Untuk mengadopsi kucing, orang mengirim foto KTP. Tempat adopsinya melihatnya sekali, dan menyimpan semuanya selama enam tahun, siapa tahu nanti perlu. Perubahan mana yang paling menolong kalau suatu hari ada yang masuk?",
        options: [
          "Hapus tiap foto begitu sudah ada yang melihatnya",
          "Pindahkan fotonya ke folder dengan nama yang susah ditebak",
          "Tulis di aturan bahwa tidak ada yang boleh melihatnya",
        ],
        why: "Yang tidak kamu punya tidak bisa dicuri. Folder yang susah ditebak akhirnya ditemukan, dan aturan tidak menghentikan pencuri. Simpan apa yang kamu perlukan, selama kamu memerlukannya",
      },
    ],
  },
  "somebody-elses-code": {
    title: "Kode buatan orang lain",
    summary:
      "Package yang tadinya aman bisa jadi berbahaya, jadi lihat dulu sebelum memperbarui",
    blocks: [
      {
        title: "Koki yang belum pernah kamu temui",
        body: "Package adalah kode dari orang yang belum pernah kamu temui, dan dia jalan dengan semua kunci milik programmu. Seperti koki yang kamu izinkan masuk ke dapurmu, dan dia membawa teman: satu package sering memerlukan puluhan yang lain. Kebanyakan aman bertahun-tahun. Lalu ada yang mencuri login salah satu pembuatnya dan merilis pembaruan yang mencari password. Pada 2025 itu terjadi pada ratusan package JavaScript sekaligus.",
      },
      {
        title: "Baru satu jam",
        question:
          "Aplikasinya meminta sebuah package dengan `^2.1.0`: 2.1.0 atau yang lebih baru, asalkan diawali 2. Di sebelahnya ada lockfile, daftar versi persis dari semua package yang minggu lalu berhasil. Di situ tertulis 2.1.0. Satu jam lalu keluar 2.1.1 yang sudah diracuni. Kapan aplikasinya mendapat versi itu?",
        options: [
          "Di build berikutnya, karena `^` meminta yang terbaru",
          "Saat ada yang memperbarui, atau memasang tanpa lockfile",
          "Tidak pernah, package yang sudah terpasang tetap begitu",
        ],
        why: "Lockfile juga berisi sidik jari dari isi tiap package. Build yang berpegang pada itu, misalnya dengan `npm ci`, mendapat kode yang sama dengan minggu lalu. Jadi simpan lockfile di Git, dan biarkan pembaruan jadi sesuatu yang dilihat orang dulu",
      },
      {
        title: "Ambil atau tunggu",
        question:
          "Ada lima pembaruan yang menunggu. Mana yang kamu ambil hari ini, dan mana yang kamu tunda sambil melihat lebih teliti?",
        groups: ["Ambil hari ini", "Tunda, lihat dulu"],
        items: [
          {
            text: "Pembaruan ini menutup celah yang sedang dieksploitasi, dan pembuatnya menulis apa yang berubah",
            why: "Menunggu juga ada harganya. Di sini kamu tahu bahayanya, dan apa yang dilakukan pembaruannya",
          },
          {
            text: "Keluar dua puluh menit lalu, dan tidak ada yang bilang apa yang baru",
            why: "Banyak versi beracun ditemukan dalam hitungan jam atau hari. Biarkan orang lain yang pertama",
          },
          {
            text: "Package yang mengubah teks jadi huruf besar sekarang menjalankan script saat dipasang",
            why: "Buat apa dia perlu itu? Script seperti itu bisa jalan di mesinmu sebelum kamu memakai apa pun",
          },
          {
            text: "Perbedaannya cuma satu salah ketik di buku panduannya",
            why: "Kamu sudah melihat apa yang berubah, dan itu bukan sesuatu yang dijalankan",
          },
          {
            text: "Minggu lalu package ini diambil alih orang yang tidak kamu kenal, dan ini versi pertamanya",
            why: "Yang kamu percaya itu pemilik sebelumnya. Lihat dulu apa yang diubah pemilik barunya",
          },
        ],
        hint: "Tahukah kamu apa yang berubah, dan kenapa? Dan apa ruginya menunggu seminggu lagi?",
      },
      {
        title: "Sidik jari di tag-nya",
        question:
          "Halaman tempat adopsi memuat script dari perusahaan lain. Di tag-nya ada sidik jari file itu, sebuah hash. Suatu malam ada yang membobol perusahaan itu dan menambah kode ke file-nya. Apa yang terjadi di halaman tempat adopsi?",
        options: [
          "Kode barunya jalan sampai ada yang menyadarinya",
          "Browser bertanya ke pengunjung apakah boleh",
          "Browser tidak menjalankan file-nya, karena sidik jarinya beda",
        ],
        why: "File lain punya hash lain, jadi browser menolaknya. Slideshow-nya berhenti, dan itu lebih baik daripada kode asing. Ini cuma cocok untuk file yang tidak pernah berubah, jadi pakai alamat yang menyebut versinya",
      },
      {
        title: "Perlukah ini",
        question:
          "Ada yang ingin menambah package yang mengecek apakah sebuah angka genap. Isinya satu baris kode, dan 40 package lain ikut masuk. Apa jawabanmu?",
        options: [
          "Bagus, kode yang dipakai banyak orang selalu lebih aman",
          "Mari kita tulis sendiri baris itu",
          "Boleh, asalkan bintangnya banyak",
        ],
        why: "Setiap package adalah orang yang harus kamu percaya, selama package itu ada. Untuk sesuatu yang susah, seperti login atau hash untuk password, itu sepadan. Untuk satu baris, tidak. Dan buang apa yang sudah tidak kamu pakai",
      },
    ],
  },
  "write-it-down": {
    title: "Catat",
    summary: "Log yang menolong, dan tidak pernah berisi rahasia",
    blocks: [
      {
        title: "Buku satpam malam",
        body: "Hari Senin ada yang hilang. Siapa yang ke sini, kapan, dan apa yang dilakukannya? Tanpa buku catatan, tidak ada yang tahu. Untuk itulah log. Tapi banyak yang membacanya: seluruh tim, alat dari perusahaan lain, salinannya di backup. Jadi yang kamu tulis di situ harus menolongmu, dan tidak berharga bagi pencuri. Jangan pernah password, jangan pernah session id.",
      },
      {
        title: "Di dalam buku",
        question: "Mana yang pantas ada di log?",
        groups: ["Catat", "Jangan dicatat"],
        items: [
          {
            text: "Seseorang gagal login: akun mana, kapan, dan dari alamat mana",
            why: "Sekali bukan apa-apa. Seribu kali dalam satu malam, dan kamu bisa melihatnya di sini",
          },
          {
            text: "Password salah yang mereka ketik",
            why: "Sering kali itu yang benar dengan satu salah ketik, atau yang benar untuk situs lain",
          },
          {
            text: "Zed mencoba menghapus kucing yang bukan miliknya, dan mendapat 403",
            why: "Pengecekannya berhasil. Orang yang terus mencoba perlu kamu ketahui",
          },
          {
            text: "Session id dari cookie, supaya kamu bisa mengikuti seorang pengunjung",
            why: "Yang membacanya jadi login sebagai orang itu. Nomor yang cuma berarti di log bisa melakukan tugas yang sama",
          },
          {
            text: "Pengelolanya memberi Siti hak sebagai staf",
            why: "Nanti kamu ingin tahu kapan itu terjadi, dan siapa yang melakukannya",
          },
          {
            text: "Semua yang dikirim seseorang saat membayar",
            why: "Di situ ada nomor kartu. Pilih saja field yang kamu perlukan",
          },
        ],
        hint: "Apakah ini menolongmu mencari tahu apa yang terjadi? Dan apa yang bisa dilakukan pencuri dengannya?",
      },
      {
        title: "Pilih yang masuk",
        prompt:
          "Tulis isi `forLog`. Function ini menerima semua tentang sebuah kejadian, dan mengembalikan object dengan cuma `time`, `user`, `action`, dan `ok`",
        cases: ["semuanya lancar, dan ada hal lain yang ikut"],
        hints: [
          "Seperti kucing untuk halaman tadi: sebutkan apa yang masuk, dan sisanya tertinggal sendiri",
          "Object baru, dengan empat field dari event",
          "Return object dengan time: event.time, user: event.user, action: event.action, dan ok: event.ok",
        ],
      },
      {
        title: "Baris yang tidak pernah ada",
        prompt:
          "Log-nya punya satu baris untuk tiap kejadian. Di dalam kode, `\\n` artinya pindah ke baris baru. Zed memilih nama yang berisi itu, dan di belakangnya dia menulis baris yang terlihat asli. Tulis baris yang membuat `text` dari `entry`, supaya satu kejadian selalu satu baris. `JSON.stringify(entry)` menulis sebuah object sebagai teks di satu baris, dan menampilkan baris baru sebagai dua tanda itu",
        cases: [
          "ada lebih dari satu baris baru di dalamnya, dari dua jenis",
          "namanya biasa saja",
        ],
        hints: [
          "Kalau namanya kamu tempel apa adanya, baris barunya ikut mendarat di log-mu",
          "Jangan menempel. Di soal ada sesuatu yang menulis seluruh object dan menjaganya di satu baris",
          "Buat satu variabel, lalu isi dengan JSON.stringify(entry)",
        ],
      },
      {
        title: "Semuanya ada di sana",
        question:
          "Jam tiga pagi ada yang mencoba 9.000 password, dan masuk ke akun pengelolanya. Semuanya ada di log. Tempat adopsinya baru tahu sebelas hari kemudian, dari sebuah telepon. Apa yang kurang?",
        options: [
          "Log yang lebih besar, dengan setiap password yang dicoba",
          "Sesuatu yang membunyikan alarm saat ini terjadi",
          "Log di mesin yang sama, supaya lebih cepat",
        ],
        why: "Tidak ada yang membaca log di malam hari. Biarkan mesin mengawasi apa yang tidak pernah normal, dan membangunkan seseorang. Dan simpan salinannya di tempat lain, karena yang masuk ke sebuah mesin juga bisa menghapus log-nya",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Senin pagi",
    summary:
      "Cari tahu apa yang terjadi, hentikan, dan kecilkan yang berikutnya",
    blocks: [
      {
        title: "Tiga telepon",
        body: "Tiga orang menelepon tempat adopsi itu. Mereka mendapat email dengan nama mereka sendiri di dalamnya: bayar lagi untuk kucingmu, ini link-nya. Tempat adopsinya tidak pernah mengirim itu. Pengelolanya sudah di kantor, dan login seperti biasa. Kamu punya log akhir pekan, kode situsnya, dan secangkir kopi. Cari tahu apa yang terjadi, hentikan, dan pastikan dampak celah berikutnya lebih kecil.",
      },
      {
        title: "Akhir pekannya",
        question:
          "Halaman Members masih baru, dan menampilkan nama panggilan tanpa meng-escape-nya. Kode di nama panggilan Zed menyuruh browser pengelolanya membuka export. Bagaimana urutan yang benar?",
        options: [
          "Pertama d, lalu b, c, a, e",
          "Pertama b, lalu d, a, c, e",
          "Pertama d, lalu c, b, a, e",
        ],
        why: "Hari Jumat halamannya online dengan celah di dalamnya. Hari Sabtu Zed menaruh kodenya di sebuah nama panggilan, dan tidak terjadi apa-apa. Baru saat pengelolanya membuka halaman itu di hari Senin, kodenya jalan, dengan login pengelolanya, dan daftarnya hilang di menit yang sama",
      },
      {
        title: "Yang pertama dulu",
        question: "Sekarang jam 08:35. Apa yang kamu lakukan pertama?",
        options: [
          "Escape nama panggilannya, uji baik-baik, dan online-kan besok",
          "Hapus akun Zed dan semua yang ditulisnya, supaya bersih",
          "Matikan halaman dan export-nya, logout semua orang, dan simpan log serta nama panggilannya",
        ],
        why: "Hentikan dulu: setiap menit halaman itu terbuka, ini bisa terjadi lagi, dan mungkin kodenya sudah punya login lain. Dan jangan membuang apa pun. Blokir akun Zed, jangan dihapus: kamu perlu nama panggilan dan log itu untuk tahu apa yang diambil, dan siapa yang harus kamu beri tahu",
      },
      {
        title: "Tempat berikutnya yang terlupa",
        prompt:
          "Nama panggilannya sekarang sudah di-escape. Tapi suatu hari akan ada yang lupa tempat lain. Tulis header untuk semua halaman. Halamannya perlu file miliknya sendiri dan `https://stats.example`, dan script lain tidak boleh jalan. Dan sebuah form cuma boleh mengirim ke situsnya sendiri",
        cases: [
          "kodenya ada di halamannya sendiri, atau di balik sebuah link",
          "ada form asli di halamannya, dan ada yang mengirim password ke situs lain",
        ],
        hints: [
          "Dua aturan di satu header: satu untuk script, dan satu untuk form",
          "script-src dengan situsmu sendiri sebagai kata di dalam tanda kutip, dan situs lainnya tanpa tanda kutip. Lalu ; dan form-action",
          "Tulis Content-Security-Policy: script-src 'self' https://stats.example; form-action 'self'",
        ],
      },
      {
        title: "Export yang lebih kecil",
        prompt:
          "Export-nya berisi semuanya: alamat email, nomor telepon, lengkap. Padahal itu cuma dipakai untuk mencetak kartu nama. Tulis isi `exportFor`. Cuma orang yang `role`-nya `boss` yang mendapatkannya, yang lain mendapat `null`. Untuk pengelolanya, hasilnya daftar dengan cuma `name` dan `cat` dari setiap anggota. `members.map((m) => ({ cat: m.cat }))` memberi daftar yang isinya cuma kucing, dan kurung di sekeliling object-nya memang harus ada",
        cases: ["anggotanya satu, dengan hal lain di barisnya"],
        hints: [
          "Pertama siapa yang boleh mendapatkannya, lalu apa isinya. Keduanya mengecilkan kerusakan",
          "Tolak di awal. Lalu buat object baru untuk tiap anggota, dengan cuma dua field untuk kartu nama",
          'Kalau user.role !== "boss", return null. Lalu return members.map((m) => ({ name: m.name, cat: m.cat }))',
        ],
      },
      {
        title: "Apa yang kita katakan ke mereka",
        question:
          "Pengelolanya lebih suka diam-diam saja: celahnya sudah ditutup, dan ini cuma membuat tempat adopsi itu terlihat buruk. Tulis apa yang akan kamu katakan: apa yang harus diketahui para anggota, dan kenapa menutup celahnya belum cukup?",
        sample:
          "Celahnya sudah ditutup, tapi daftarnya sudah hilang, dan menutup celah tidak mengembalikannya. Zed punya nama, alamat email, dan nomor telepon semua anggota kita, dan sudah memakainya. Jadi mereka harus mendengarnya dari kita hari ini juga: apa yang diambil, bahwa kita tidak pernah meminta uang lewat email, dan bahwa siapa pun yang sudah membayar harus segera menelepon banknya. Di banyak negara kita bahkan wajib melapor ke pihak berwenang, dalam beberapa hari. Dan jangan bersikap seolah ini celah terakhir. Kita pasti melewatkan satu lagi. Makanya sekarang ada daftar apa yang boleh jalan, export-nya cuma berisi nama dan kucing, dan ada yang mendapat pesan kalau export itu dipakai di waktu yang aneh.",
      },
    ],
  },
}
