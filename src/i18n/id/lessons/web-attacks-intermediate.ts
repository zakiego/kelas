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
    title: "Tentukan script mana yang boleh jalan",
    summary:
      "Pakai Content Security Policy untuk menghentikan script yang bukan milik halamanmu",
    blocks: [
      {
        title: "Policy memberi tahu browser script mana yang boleh jalan",
        body: "Kamu sudah meng-escape setiap teks dari pengunjung. Tapi suatu hari ada tempat yang terlupa, dan script orang lain masuk ke halaman.\n\nUntuk hari itu ada header `Content-Security-Policy`, atau CSP. Dengan header ini, server mengirim ke browser daftar script yang boleh jalan di halaman itu.\n\n`script-src 'self'` artinya: jalankan file script dari situs ini, dan tidak ada yang lain. Script yang ditulis di dalam halamannya juga tidak ada di daftar. Jadi celahnya masih ada, tapi script yang masuk lewat situ tidak jalan.\n\nDi gambar ini, halamannya adalah ruangan dan browser berdiri di pintunya. Kokinya adalah `app.js` milik situs, pencurinya adalah script Zed, dan daftarnya adalah policy.",
      },
      {
        title: "Izinkan cuma script milik situsnya",
        prompt:
          "Buku tamunya butuh file `/app.js` miliknya sendiri. Tapi sebuah komentar membawa dua script lain: `steal()`, yang ditulis di dalam halaman, dan sebuah file dari `https://evil.example`. Tulis baris header yang membuat file milik halaman itu tetap jalan dan menghentikan dua yang lain",
        cases: ["kodenya bersembunyi di gambar yang gagal dimuat"],
        hints: [
          "Kamu tidak mendaftar yang dilarang. Kamu mendaftar yang boleh jalan, dan di sini cuma ada satu",
          "Baris ini ada di langkah bacaan. Tanda kutip di sekeliling 'self' harus ada, karena tanpa itu artinya nama sebuah situs",
          "Tulis Content-Security-Policy, titik dua, lalu script-src 'self'",
        ],
      },
      {
        title: "Izinkan satu situs lain",
        prompt:
          "Tempat adopsinya menghitung pengunjung dengan `https://stats.example/count.js`, dan sejak ada header baru itu, hitungannya berhenti. Tulis header yang mengizinkan file milik halaman dan file dari satu situs itu. Yang lain tetap harus dihentikan. Daftarnya boleh berisi lebih dari satu sumber, dengan spasi di antaranya",
        cases: ["kodenya bersembunyi di gambar yang gagal dimuat"],
        hints: [
          "Policy itu sebuah daftar, jadi isinya boleh lebih dari satu",
          "Taruh situsnya di belakang 'self', dengan spasi di antaranya. Header kedua tidak membuat daftarnya lebih panjang, karena sebuah script jadi harus diizinkan oleh keduanya",
          "Tulis script-src 'self' https://stats.example di satu baris. Alamat situs tidak memakai tanda kutip",
        ],
      },
      {
        title: "Apa yang diizinkan 'unsafe-inline'",
        question:
          "Sebuah halaman punya script kecil di HTML-nya, dan policy-nya menghentikan script itu. Console bilang `'unsafe-inline'` akan mengizinkannya. Rekan setimmu menambahkan itu ke `script-src`, dan halamannya jalan lagi. Apa lagi yang sekarang bisa jalan?",
        options: [
          "Cuma script yang satu itu, karena sudah ada lebih dulu",
          "Semua script yang ditulis di halamannya, juga yang ada di komentar",
          "Tidak ada yang lain, karena browser tahu siapa yang menulis setiap script",
        ],
        why: "Browser tidak bisa melihat siapa yang menulis sebuah script di halaman. Jadi `'unsafe-inline'` mengizinkan semuanya, juga script dari komentar dan kode di atribut seperti `onclick`. Policy-nya jadi hampir tidak menolong lagi melawan XSS. Lebih baik pindahkan script-nya ke sebuah file, atau pakai nonce dari pelajaran berikutnya",
      },
      {
        title: "Apakah escape masih perlu?",
        question:
          "Policy `script-src 'self'` sudah dipasang. Rekan setimmu mau membuang `escapeHtml`, karena script orang lain tidak bisa jalan lagi. Kalau begitu, apa yang masih bisa dilakukan Zed dengan sebuah komentar?",
        options: [
          "Memasang form yang meminta password dan mengirimnya ke situsnya sendiri",
          "Tidak ada, karena HTML tanpa script tidak merugikan",
          "Mengubah header-nya dari dalam halaman",
        ],
        why: "Tanpa escape, Zed masih bisa menaruh HTML apa pun di halaman: form login palsu, link ke situs yang salah, atau gambar yang menutupi seluruh halaman. Escape menutup celahnya, dan policy cuma membatasi akibatnya kalau kamu lupa. Untuk form ada aturan sendiri, `form-action 'self'`, yang ditaruh di belakang aturan pertama dengan `;`. Jadi pakai dua-duanya",
      },
    ],
  },
  "word-of-the-day": {
    title: "Izinkan script-mu sendiri dengan nonce",
    summary:
      "Script di HTML-mu boleh jalan, tanpa mengizinkan milik orang lain",
    blocks: [
      {
        title: "Nonce adalah kata acak baru untuk setiap halaman",
        body: "Ada halaman yang butuh script yang ditulis di HTML-nya. Kamu bisa mengizinkannya dengan nonce. Itu kata acak yang dibuat baru oleh server setiap kali mengirim halamannya. Server menaruh kata itu di policy dan di script miliknya, dan browser cuma menjalankan script yang punya kata yang benar.\n\nDi contoh ini, script pertama punya kata itu, jadi jalan. Yang kedua berasal dari komentar Zed dan tidak punya kata, jadi browser menghentikannya. Zed menulis komentar itu kemarin, dan tidak mungkin tahu kata untuk hari ini.\n\nIni cuma berhasil kalau katanya tidak bisa ditebak, dan kalau server tidak pernah memakainya dua kali.",
        code: "Content-Security-Policy:\n  script-src 'nonce-k3v9QzT1mB8rXw2LpN5sYd'\n\n<script nonce=\"k3v9QzT1mB8rXw2LpN5sYd\">\n  start()\n</script>\n\n<script>steal()</script>",
      },
      {
        title: "Taruh nonce di policy dan di script",
        prompt:
          "Function `answer` membuat satu halaman. `newWord()` memberi kata acak, setiap kali berbeda. Tulis tiga baris yang belum ada. Simpan sebuah kata di `word`. Buat `policy`, yaitu bagian header di belakang titik dua, yang mengizinkan script dengan kata itu. Buat `script`, yaitu tag script dengan kata itu yang menjalankan `start()`. Nonce sungguhan jauh lebih panjang: 16 byte acak",
        cases: [
          "ada yang menyalin katanya dari halaman yang lebih lama",
          "kodenya bersembunyi di gambar yang gagal dimuat",
        ],
        hints: [
          "Kata yang sama harus ada di dua tempat, dan pengunjung berikutnya harus mendapat kata yang berbeda",
          "Minta kata satu kali saja dan simpan. Kalau newWord() dipanggil dua kali, kata di header dan di tag-nya berbeda",
          'word adalah newWord(). policy adalah "script-src \'nonce-" + word + "\'". script adalah tag <script> dengan nonce="..." di sekeliling katanya, dan start() di dalamnya',
        ],
      },
      {
        title: "Satu nonce untuk semua halaman",
        question:
          "Supaya hemat waktu, rekan setimmu menaruh satu kata acak yang panjang di pengaturan, dan memakainya sebagai nonce untuk semua halaman, setiap hari. Apa masalahnya?",
        options: [
          "Siapa saja bisa membuka halamannya, membaca katanya, dan menaruhnya di komentar",
          "Browser menolak kata yang sudah pernah dilihatnya",
          "Tidak ada, asalkan panjang dan acak",
        ],
        why: "Semua orang yang membuka halamannya bisa membaca kata itu di HTML. Itu tidak merugikan kalau halaman berikutnya punya kata baru. Tapi kalau katanya tidak pernah berganti, Zed menyalinnya ke script di komentarnya, dan browser menjalankan script itu. Karena alasan yang sama, cache tidak boleh menyimpan halaman yang punya nonce",
      },
      {
        title: "Coba policy di situs lama",
        question:
          "Sebuah situs lama punya ratusan halaman, dan tidak ada yang tahu script apa saja yang dipakai. Bosnya takut policy-nya merusak sesuatu di hari yang ramai. Ada header kedua yang menerima daftar yang sama, `Content-Security-Policy-Report-Only`. Apa langkah pertama yang baik?",
        options: [
          "Kirim header biasa di malam hari, lalu tunggu keluhannya",
          "Kirim header kedua dulu untuk sementara, dan baca laporannya",
          "Kirim kedua header, dengan daftar yang mengizinkan semua situs",
        ],
        why: "Dengan header kedua, browser tidak menghentikan script apa pun. Browser cuma melaporkan apa yang akan dihentikan oleh policy itu, di console, dan ke server-mu kalau kamu memintanya. Setelah beberapa minggu kamu tahu script mana yang belum ada di daftar. Baru setelah itu kamu mengirim header biasa",
      },
      {
        title: "Apa yang dihentikan policy dengan nonce",
        question:
          "Sebuah halaman punya policy yang isinya cuma nonce. Mana dari ini yang dihentikan policy itu?",
        groups: ["Dihentikan", "Tetap bisa"],
        items: [
          {
            text: 'Nama panggilan berisi `onclick="steal()"`, di halaman yang lupa meng-escape',
            why: "Kode di dalam atribut tidak bisa punya nonce, jadi browser tidak pernah menjalankannya",
          },
          {
            text: "Kata pencarian yang mengubah query ke database",
            why: "Itu terjadi di antara server dan database-mu, dan browser tidak pernah melihatnya",
          },
          {
            text: "`<script>` dari situs lain yang masuk ke halaman lewat komentar",
            why: "Script itu tidak punya kata yang dibuat server untuk halaman ini",
          },
          {
            text: "Request yang menghapus kucing Ana, dikirim tanpa membuka halamannya",
            why: "Policy cuma menentukan apa yang boleh dijalankan sebuah halaman. Server yang harus mengecek apakah Zed boleh menghapus kucing itu",
          },
          {
            text: "Link ke `javascript:steal()` yang diklik seseorang",
            why: "Browser menganggap ini script di dalam halaman, dan sebuah link tidak punya kata itu",
          },
          {
            text: "Komentar berisi form yang meminta password lagi",
            why: "Form bukan script. Untuk itu ada aturan `form-action`, dan aturan itu tidak ada di policy ini",
          },
        ],
        hint: "Tanyakan ini untuk setiap kartu: apakah ini script yang harus jalan di dalam halaman?",
      },
    ],
  },
  "send-the-server": {
    title: "Cegah penyerang memakai server-mu",
    summary: "Lihat apa itu SSRF, dan cek alamatnya sebelum server-mu ke sana",
    blocks: [
      {
        title: "SSRF mengirim server-mu ke tempat di dalam jaringan",
        body: "Waktu ada yang menaruh link, server tempat adopsi mengambil isi alamat itu untuk menampilkan gambar kecil dari halamannya. Jadi request-nya datang dari server-mu, dan server-mu ada di dalam jaringanmu sendiri. Dia bisa mencapai mesin yang tidak bisa dicapai pengunjung.\n\nZed memanfaatkannya. Dia menaruh link ke `10.0.0.5`, sebuah mesin di dalam jaringan. Dia sendiri tidak bisa membukanya, tapi server-mu bisa, dan server menunjukkan apa yang ditemukannya. Ini namanya SSRF, server-side request forgery.\n\nDi gambar ini, temboknya adalah batas jaringanmu. Satpam membiarkan server lewat, karena server memang milik tempat itu. Di gambar terakhir, server punya daftar situs yang boleh didatangi.",
      },
      {
        title: "Alamat mana yang mengarah ke dalam",
        question:
          "Empat orang meminta gambar kecil. Alamat yang diawali `10.`, `192.168.`, atau `169.254.` cuma mengarah ke mesin di dalam sebuah jaringan, dan `127.` adalah mesin itu sendiri. Masih ada beberapa lagi yang seperti itu. Request mana yang mungkin sebuah serangan?",
        options: [
          "`https://photos.example/milo.jpg`",
          "`https://photos.example/admin`",
          "`http://169.254.169.254/`",
          "`https://photos.example:8443/a.jpg`",
        ],
        why: "`169.254.169.254` adalah alamat di dalam jaringan. Di banyak cloud, server bisa meminta kuncinya sendiri di situ, jadi penyerang ingin sekali melihat jawabannya. Tiga yang lain menuju sebuah situs di internet. Path atau port yang aneh di sana tidak membawa siapa pun ke dalam jaringanmu",
      },
      {
        title: "Izinkan cuma dua host",
        prompt:
          "Tempat adopsinya cuma butuh gambar dari dua situs. Tulis isi `mayFetch`: kembalikan `true` kalau alamatnya memakai `https:` dan host-nya persis salah satu host di `allowed`, dan `false` untuk alamat lain. `new URL` memotong alamatnya jadi beberapa bagian, seperti yang dilakukan browser. `allowed.includes(host)` bernilai `true` kalau host itu ada di daftar",
        cases: ["host yang kamu kenal ada di bagian lain alamatnya"],
        hints: [
          "Kamu tahu situs mana yang kamu butuhkan. Jadi cek itu saja, dan jangan mencoba memikirkan semua alamat yang buruk",
          "Dua hal harus benar bersamaan. Kedua bagian alamatnya sudah kamu punya di sebuah const",
          'Return hasil dari protocol === "https:" && allowed.includes(host)',
        ],
      },
      {
        title: "Nama yang mengarah ke dalam",
        question:
          "Di situs lain, orang boleh menaruh link ke alamat mana pun. Server menolak alamat kalau host-nya `localhost` atau diawali salah satu angka untuk di dalam jaringan. Zed pemilik nama `cute.example`, dan di DNS dia mengarahkannya ke `10.0.0.5`. Lalu dia menaruh `https://cute.example/`. Apa yang terjadi?",
        options: [
          "Pengecekannya menolak, karena arahnya ke mesin di dalam",
          "Browser milik pengunjung menghentikannya",
          "Pengecekannya mengizinkan, dan server terhubung ke mesin di dalam",
        ],
        why: "Pengecekan itu cuma membaca namanya, dan `cute.example` kelihatan biasa. DNS yang menentukan angka mana milik nama itu, dan pemilik namanya yang mengaturnya. Jadi server harus mencari angkanya lalu mengeceknya, karena ke situlah server benar-benar terhubung",
      },
      {
        title: "Cek alamat yang benar-benar kamu tuju",
        prompt:
          "Tulis isi `preview`. `lookUp(host)` bertanya ke DNS angka mana milik sebuah host. `isInside(ip)` memberi tahu apakah sebuah angka ada di dalam jaringan. `connect(ip)` pergi ke sebuah angka dan mengembalikan yang ditemukannya di sana. Kembalikan `refused` kalau angkanya ada di dalam, dan kalau tidak, kembalikan yang ditemukan `connect`. Hati-hati: DNS milik Zed bisa memberi jawaban lain kalau kamu bertanya untuk kedua kalinya",
        cases: [
          "jawaban kedua dari DNS adalah angka di dalam jaringan",
          "arahnya ke alamat tempat sebuah cloud memberikan kunci",
        ],
        hints: [
          "Cek angka yang sama dengan yang kamu pakai untuk terhubung. Kalau kamu mencarinya lagi setelah pengecekan, angkanya bisa berbeda",
          "Tanya DNS satu kali dan simpan angkanya. Pakai angka itu untuk pengecekan dan untuk koneksinya",
          'Simpan lookUp(host) di ip. Kalau isInside(ip), return "refused". Lalu return connect(ip)',
        ],
      },
      {
        title: "Cukupkah satu pengecekan pada teksnya?",
        question:
          "Rekan setimmu membuat fitur gambar kecilnya. Pengecekannya satu baris: tolak alamatnya kalau ada `localhost` atau `10.` di dalamnya. Katanya itu sudah cukup. Apa yang masih bisa salah? Lalu apa yang akan kamu lakukan?",
        sample:
          "Baris itu cuma melihat teks alamatnya, dan teksnya tidak memberi tahu kita akan sampai di mana. Siapa pun bisa membeli sebuah nama dan mengarahkannya ke 10.0.0.5, dan di alamatnya sama sekali tidak ada 10. Situs biasa juga bisa meneruskan kita ke alamat di dalam jaringan dengan redirect. Kalau kita cuma butuh gambar dari beberapa situs, mari buat daftarnya dan tolak sisanya. Kalau orang harus bisa menaruh link ke mana saja, kita cari namanya satu kali, cek angkanya, terhubung ke angka yang sama, dan tidak mengikuti redirect secara otomatis. Bagus juga kalau mesin yang mengambilnya tidak bisa mencapai mesin kita yang lain, karena kesalahan di pengecekan jadi tidak terlalu merugikan.",
      },
    ],
  },
  "fewer-keys": {
    title: "Beri setiap program lebih sedikit hak",
    summary: "Batasi apa yang didapat penyerang kalau satu bagian dibobol",
    blocks: [
      {
        title: "Penyerang bisa melakukan apa yang boleh dilakukan programnya",
        body: "Sebuah program masuk ke database dengan sebuah akun, dan akun itu punya hak. Di banyak situs, semua program memakai akun yang sama, dan akun itu boleh membaca semua tabel, bahkan mengosongkannya. Akibatnya, satu celah di halaman pencarian sudah cukup untuk mendapat semuanya, karena penyerang bisa melakukan apa yang boleh dilakukan programnya.\n\nJadi beri setiap program cuma hak yang dibutuhkan untuk kerjanya. Ini namanya least privilege. Petugas kebersihan yang cuma membersihkan satu lantai tidak butuh kunci seluruh gedung.\n\n`GRANT` memberi hak ke sebuah akun. Di bawah ini, akun `search_page` cuma boleh membaca tiga kolom dari tabel `cats`. Akun itu tidak boleh mengubah apa pun, dan tidak bisa membaca tabel berisi orang.",
        code: "-- Di Postgres: akun baru yang tidak punya\n-- apa-apa, dan cuma boleh membaca kolom ini\nGRANT SELECT (id, name, age)\nON cats TO search_page",
      },
      {
        title: "Celah di program yang haknya sedikit",
        question:
          "Sekarang pencariannya memakai akun `search_page`, yang cuma boleh membaca tiga kolom itu. Tapi pencariannya masih menaruh teks pengunjung di dalam query. Zed mengubah query itu supaya meminta tabel `people`, dengan semua nomor teleponnya. Apa yang dia dapat?",
        options: [
          "Semua nomor telepon, karena query-nya benar",
          "Cuma kucing-kucingnya, karena database membetulkan query-nya",
          "Sebuah error, karena akun ini tidak boleh membaca tabel itu",
        ],
        why: "Zed bisa mengubah query-nya, tapi database mengecek hak akun yang mengirimnya. Akun ini cuma boleh membaca id, nama, dan umur kucing, yang memang boleh dilihat semua orang. Jadi kerugiannya kecil. Celahnya tetap harus kamu tutup hari ini",
      },
      {
        title: "Hak apa yang dibutuhkan setiap program",
        question:
          "Tempat adopsinya punya tiga program, dan masing-masing meminta hak. Hak mana yang kamu berikan?",
        groups: ["Berikan", "Tolak"],
        items: [
          {
            text: "Halaman kucing ingin membaca tabel kucing",
            why: "Halaman itu harus menampilkan kucing, dan tidak bisa kalau tidak membacanya",
          },
          {
            text: "Halaman kucing ingin bisa menghapus tabel",
            why: "Halaman itu tidak pernah menghapus tabel. Penyerang yang membobolnya bisa saja melakukannya",
          },
          {
            text: "Buletin ingin membaca alamat orang yang mendaftar untuk itu",
            why: "Buletin tidak bisa dikirim tanpa alamat itu, dan alamatnya cuma dibaca",
          },
          {
            text: "Buletin ingin membaca berapa yang dibayar orang setiap bulan",
            why: "Buletin bisa dikirim tanpa tahu itu. Jadi ini cuma menguntungkan orang yang membobolnya",
          },
          {
            text: "Backup, yang jalan di malam hari, ingin membaca semua tabel",
            why: "Backup harus menyalin semuanya, jadi harus membaca semuanya. Karena itu akun ini berharga, jadi lindungi baik-baik",
          },
          {
            text: "Backup juga ingin mengubah baris, siapa tahu perlu",
            why: "Untuk membuat salinan, membaca saja sudah cukup. Mengembalikan data bisa dilakukan dengan akun terpisah",
          },
        ],
        hint: "Tanyakan ini untuk setiap kartu: apakah programnya masih bisa bekerja tanpa ini?",
      },
      {
        title: "Kirim cuma yang dibutuhkan halamannya",
        prompt:
          "Halaman seekor kucing cuma menampilkan nama dan umurnya. Tapi server mengirim seluruh barisnya, dengan nomor telepon orang yang membawa kucing itu. Siapa pun bisa membacanya di browser, di bagian Network. Tulis isi `forPage`: kembalikan object dengan cuma `name` dan `age` dari kucingnya",
        cases: ["nanti barisnya bertambah dua kolom"],
        hints: [
          "Pilih apa yang dikirim keluar, dan jangan mendaftar apa yang harus tetap di dalam. Dengan begitu kolom baru tidak pernah terkirim tanpa sengaja",
          "Buat object baru, dan isi dengan dua field dari kucingnya",
          "Return object dengan name: cat.name dan age: cat.age",
        ],
      },
      {
        title: "Foto KTP selama enam tahun",
        question:
          "Untuk mengadopsi kucing, orang mengirim foto KTP. Petugas di tempat adopsi melihatnya sekali. Tapi semua fotonya disimpan selama enam tahun, siapa tahu nanti dibutuhkan lagi. Perubahan mana yang paling menolong kalau suatu hari ada penyerang yang masuk?",
        options: [
          "Hapus setiap foto setelah ada yang melihatnya",
          "Pindahkan fotonya ke folder dengan nama yang susah ditebak",
          "Buat aturan bahwa tidak ada yang boleh melihatnya",
        ],
        why: "Penyerang tidak bisa mencuri foto yang sudah dihapus. Folder dengan nama yang aneh tetap bisa ditemukan, dan aturan tidak menghentikan pencuri. Jadi simpan cuma data yang kamu butuhkan, dan cuma selama kamu membutuhkannya",
      },
    ],
  },
  "somebody-elses-code": {
    title: "Memakai package buatan orang lain dengan aman",
    summary: "Lihat kenapa pembaruan bisa berbahaya, dan apa yang dicek dulu",
    blocks: [
      {
        title: "Package punya semua hak milik programmu",
        body: "Package adalah kode yang ditulis orang lain dan kamu pakai di programmu. Package bisa melakukan semua yang bisa dilakukan programmu, misalnya membaca file dan password. Satu package sering butuh puluhan package lain, jadi kamu juga menjalankan kode dari orang yang belum pernah kamu dengar.\n\nKebanyakan package aman bertahun-tahun. Tapi kadang penyerang mencuri login pembuatnya, lalu merilis versi baru yang mencari password. Pada 2025 itu terjadi pada ratusan package JavaScript sekaligus. Ini namanya supply chain attack.\n\nDi gambar ini, kokinya adalah sebuah package di dapurmu, dan kuncinya adalah hak milik programmu. Kotak yang tertutup adalah versi baru yang belum dilihat siapa pun.",
      },
      {
        title: "Kapan versi jahat sampai ke aplikasimu",
        question:
          "Aplikasinya meminta sebuah package dengan `^2.1.0`. Artinya 2.1.0 atau versi lebih baru yang diawali 2. Ada juga lockfile, yaitu daftar versi persis dari setiap package, dan di situ tertulis 2.1.0. Sejam lalu penyerang merilis 2.1.1 yang berisi kode jahat. Kapan aplikasinya mendapat versi itu?",
        options: [
          "Di build berikutnya, karena `^` meminta versi terbaru",
          "Kalau ada yang memperbarui package-nya, atau memasang tanpa lockfile",
          "Tidak pernah, karena package yang sudah terpasang tidak berubah",
        ],
        why: "Build yang mengikuti lockfile, misalnya dengan `npm ci`, memasang persis 2.1.0 lagi. Lockfile juga berisi hash dari setiap package, jadi kode lain dengan nomor versi yang sama ditolak. Karena itu simpan lockfile di Git, dan biarkan orang melihat setiap pembaruan dulu",
      },
      {
        title: "Perbarui hari ini atau lihat dulu",
        question:
          "Ada pembaruan untuk lima package. Mana yang kamu pasang hari ini, dan mana yang kamu lihat lebih teliti dulu?",
        groups: ["Ambil hari ini", "Tunda, lihat dulu"],
        items: [
          {
            text: "Pembaruan ini menutup celah yang sedang dipakai penyerang, dan pembuatnya menulis apa yang berubah",
            why: "Di sini setiap hari tanpa pembaruan itu berisiko. Kamu juga bisa membaca persis apa yang diubah pembuatnya",
          },
          {
            text: "Keluar dua puluh menit lalu, dan tidak ada keterangan apa yang baru",
            why: "Banyak versi jahat ketahuan dalam hitungan jam atau hari. Dalam dua puluh menit, hampir belum ada yang mengeceknya",
          },
          {
            text: "Package yang mengubah teks jadi huruf besar sekarang menjalankan script waktu dipasang",
            why: "Mengubah teks tidak butuh script seperti itu. Script-nya juga bisa jalan di komputermu sebelum kamu memakai package-nya",
          },
          {
            text: "Kamu sudah membandingkan versinya, dan yang beda cuma satu salah ketik di buku panduan",
            why: "Kamu tahu apa yang berubah, dan buku panduan bukan kode yang dijalankan",
          },
          {
            text: "Minggu lalu package ini diambil alih orang yang tidak kamu kenal, dan ini versi pertamanya",
            why: "Yang kamu percaya itu pemilik sebelumnya. Jadi cari tahu apa yang diubah pemilik barunya",
          },
        ],
        hint: "Tanyakan ini untuk setiap kartu: tahukah kamu apa yang berubah dan kenapa? Lalu apa risikonya kalau menunggu seminggu lagi?",
      },
      {
        title: "File yang berubah di server lain",
        question:
          "Halaman tempat adopsi memuat script dari server perusahaan lain. Di `integrity`, tag itu punya hash dari file-nya. Suatu malam penyerang membobol perusahaan itu dan menambah kode ke file-nya. Apa yang terjadi di halaman tempat adopsi?",
        options: [
          "Kode barunya jalan sampai ada yang menyadarinya",
          "Browser bertanya ke pengunjung apakah script-nya boleh jalan",
          "Browser tidak menjalankan file-nya, karena hash-nya berbeda",
        ],
        why: "Browser meng-hash file yang diterimanya dan membandingkan hasilnya dengan `integrity`. File-nya berubah, jadi hash-nya berbeda dan browser menolaknya. Slideshow-nya tidak jalan lagi, tapi kode penyerang juga tidak jalan. Ini cuma bisa dipakai untuk file yang tidak pernah berubah, jadi pilih alamat yang menyebut versinya",
      },
      {
        title: "Package untuk satu baris kode",
        question:
          "Ada yang mau menambah package yang mengecek apakah sebuah angka genap. Kodenya satu baris, dan package itu membawa 40 package lain. Apa jawabanmu?",
        options: [
          "Bagus, karena kode yang dipakai banyak orang selalu lebih aman",
          "Mari kita tulis sendiri baris itu",
          "Boleh, kalau bintangnya banyak",
        ],
        why: "Kamu harus percaya pada pembuat ke-41 package itu, selama semuanya ada di proyekmu. Untuk sesuatu yang sulit, seperti login atau meng-hash password, package yang bagus sepadan dengan itu. Untuk satu baris, tidak. Buang juga package yang sudah tidak kamu pakai",
      },
    ],
  },
  "write-it-down": {
    title: "Menulis log yang berguna dan aman",
    summary: "Catat yang membantu menemukan serangan, dan jangan catat rahasia",
    blocks: [
      {
        title: "Log memberi tahu apa yang terjadi",
        body: "Log adalah daftar kejadian yang ditulis programmu selama jalan: siapa yang melakukan sesuatu, apa itu, dan kapan. Kalau hari Senin ada yang salah, kamu membaca log untuk tahu apa yang terjadi di akhir pekan. Tanpa log, kamu cuma bisa menebak.\n\nTapi banyak orang bisa membaca log. Seluruh timmu bisa, sering juga alat dari perusahaan lain, dan siapa pun yang mendapat backup-nya. Jadi jangan pernah menulis password atau session id di situ, karena pencuri yang membaca log bisa memakainya.\n\nUntuk setiap baris ada dua pertanyaan. Apakah ini membantumu mengerti apa yang terjadi? Lalu apakah ini tidak berguna untuk pencuri?",
      },
      {
        title: "Apa yang masuk ke log",
        question: "Mana yang kamu tulis di log?",
        groups: ["Catat", "Jangan dicatat"],
        items: [
          {
            text: "Login yang gagal: akun mana, kapan, dan dari alamat mana",
            why: "Satu login gagal itu biasa. Seribu dalam satu malam itu serangan, dan dari sini kamu bisa melihatnya",
          },
          {
            text: "Password salah yang diketik seseorang",
            why: "Sering kali itu password yang benar dengan satu salah ketik, atau password untuk situs lain",
          },
          {
            text: "Zed mencoba menghapus kucing yang bukan miliknya, dan mendapat 403",
            why: "Pengecekannya berhasil, tapi kamu perlu tahu kalau ada orang yang terus mencoba",
          },
          {
            text: "Session id dari cookie, supaya kamu bisa mengikuti satu pengunjung",
            why: "Orang yang membacanya bisa login sebagai pengunjung itu. Nomor acak yang cuma dipakai di log juga bisa",
          },
          {
            text: "Pengelolanya memberi Siti hak staf",
            why: "Kalau nanti hak itu disalahgunakan, kamu perlu tahu siapa yang memberikannya dan kapan",
          },
          {
            text: "Semua yang dikirim seseorang waktu membayar",
            why: "Nomor kartunya juga ada di situ. Pilih cuma field yang kamu butuhkan",
          },
        ],
        hint: "Tanyakan ini untuk setiap kartu: apakah ini membantumu mencari tahu apa yang terjadi? Lalu apa yang bisa dilakukan pencuri dengan ini?",
      },
      {
        title: "Pilih field untuk log",
        prompt:
          "Tulis isi `forLog`. Function ini menerima `event` dengan semua yang diketahui tentang kejadian itu. Kembalikan object dengan cuma `time`, `user`, `action`, dan `ok`",
        cases: ["kejadiannya lancar, dan ada field lain di dalamnya"],
        hints: [
          "Pilih apa yang masuk, seperti untuk halaman kucing tadi. Dengan begitu yang lain otomatis tidak ikut",
          "Buat object baru, dan isi dengan empat field dari event",
          "Return object dengan time: event.time, user: event.user, action: event.action, dan ok: event.ok",
        ],
      },
      {
        title: "Cegah baris palsu di log",
        prompt:
          "Log-nya punya satu baris untuk setiap kejadian. Di kode, `\\n` artinya baris baru. Zed memilih nama dengan baris baru di dalamnya, dan setelah itu dia menulis sesuatu yang mirip baris log sungguhan. Buat `text` dari `entry`, supaya satu kejadian selalu satu baris. `JSON.stringify(entry)` mengubah object jadi teks di satu baris, dan menulis baris baru sebagai dua tanda `\\n`",
        cases: [
          "namanya berisi lebih dari satu baris baru, dari jenis yang berbeda",
          "namanya biasa saja",
        ],
        hints: [
          "Kalau namanya kamu taruh apa adanya di teksnya, baris barunya ikut masuk ke log",
          "Soalnya menyebut sesuatu yang mengubah seluruh object jadi teks dan menjaganya di satu baris",
          "Buat const untuk teksnya, lalu isi dengan hasil JSON.stringify(entry)",
        ],
      },
      {
        title: "Log yang tidak dibaca siapa pun",
        question:
          "Jam tiga pagi, ada yang mencoba 9.000 password dan masuk ke akun pengelola. Semuanya tercatat di log. Tapi tempat adopsinya baru tahu sebelas hari kemudian, karena ada yang menelepon. Apa yang kurang?",
        options: [
          "Log yang lebih besar, dengan setiap password yang dicoba",
          "Alarm yang berbunyi kalau ini terjadi",
          "Log di mesin yang sama, karena itu lebih cepat",
        ],
        why: "Semuanya ada di log, tapi tidak ada yang membacanya di malam hari. Jadi biarkan sebuah program mengawasi log dan memperingatkan seseorang kalau ada yang tidak biasa, misalnya ribuan password salah. Simpan juga salinan log di mesin lain, karena penyerang yang masuk ke sebuah mesin bisa menghapus log di situ",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Setelah sebuah serangan",
    summary:
      "Cari tahu apa yang terjadi, hentikan, dan batasi kerugian dari serangan berikutnya",
    blocks: [
      {
        title: "Anggota mendapat email aneh",
        body: "Senin pagi, tiga orang menelepon tempat adopsi itu. Masing-masing mendapat email dengan nama mereka sendiri di dalamnya. Isinya meminta mereka membayar lagi untuk kucingnya, dan ada sebuah link. Tempat adopsinya tidak pernah mengirim email itu, jadi pasti ada yang punya daftar anggotanya.\n\nPengelolanya ada di kantor dan sedang login, seperti biasa. Kamu punya log dari akhir pekan dan kode situsnya.\n\nMula-mula kamu mencari tahu apa yang terjadi, dan memilih apa yang dilakukan saat itu juga. Lalu kamu menulis sebuah header dan daftar anggota yang lebih kecil untuk diunduh, supaya celah berikutnya tidak terlalu merugikan. Terakhir, pengelolanya punya pertanyaan tentang apa yang harus dikatakan ke anggota.",
      },
      {
        title: "Urutkan kejadiannya",
        question:
          "Halaman Members masih baru, dan menampilkan nama panggilan tanpa meng-escape-nya. Nama panggilan Zed berisi kode yang membuat browser pengelola membuka export, yaitu file berisi semua anggota. Baris log-nya teracak. Bagaimana urutan kejadiannya?",
        options: [
          "Pertama d, lalu b, c, a, e",
          "Pertama b, lalu d, a, c, e",
          "Pertama d, lalu c, b, a, e",
        ],
        why: "Hari Jumat Siti membuat halamannya online, dengan celah di dalamnya. Hari Sabtu Zed menaruh kode di nama panggilannya, dan belum terjadi apa-apa. Hari Senin pengelolanya membuka halaman itu. Kodenya jalan dengan login pengelola, jadi export-nya menyusul di menit yang sama, dan setelah itu teleponnya berdatangan. Baris a dan c jamnya sama, tapi kodenya baru bisa jalan setelah halamannya terbuka",
      },
      {
        title: "Apa yang dilakukan pertama",
        question:
          "Sekarang jam 08:35, dan halaman Members masih online. Apa yang kamu lakukan pertama?",
        options: [
          "Escape nama panggilannya, uji baik-baik, lalu online-kan besok",
          "Hapus akun Zed dan semua yang ditulisnya",
          "Matikan halaman dan export-nya, logout semua orang, dan simpan log serta nama panggilannya",
        ],
        why: "Hentikan dulu serangannya. Selama halamannya online, ini bisa terjadi lagi, dan mungkin kodenya sudah memakai login lain juga. Jangan menghapus apa pun, karena kamu butuh nama panggilan dan log itu untuk tahu apa yang diambil dan siapa yang harus diberi tahu. Jadi blokir akun Zed, tapi jangan dihapus",
      },
      {
        title: "Tulis policy untuk semua halaman",
        prompt:
          "Nama panggilannya sekarang sudah di-escape. Tapi suatu hari pasti ada yang lupa tempat lain. Tulis header untuk semua halaman. File script dari situsnya sendiri dan dari `https://stats.example` boleh jalan, dan script lain tidak boleh. Form cuma boleh mengirim ke situsnya sendiri",
        cases: [
          "kodenya ditulis di dalam halaman, atau di dalam link",
          "halamannya punya form asli, dan form yang mengirim password ke situs lain",
        ],
        hints: [
          "Kamu butuh dua aturan di satu header: satu untuk script dan satu untuk form",
          "Mulai dengan script-src. Situsmu sendiri ditulis sebagai kata di dalam tanda kutip, dan situs lainnya tanpa tanda kutip. Setelah itu ; dan aturan untuk form",
          "Tulis Content-Security-Policy: script-src 'self' https://stats.example; form-action 'self'",
        ],
      },
      {
        title: "Kecilkan export-nya",
        prompt:
          "Export-nya berisi semua data anggota, dengan alamat email dan nomor telepon. Padahal tempat adopsinya cuma memakainya untuk mencetak kartu nama. Tulis isi `exportFor`. Kalau `role` dari user-nya bukan `boss`, kembalikan `null`. Untuk pengelolanya, kembalikan daftar dengan cuma `name` dan `cat` dari setiap anggota. Misalnya, `members.map((m) => ({ cat: m.cat }))` menghasilkan daftar yang isinya cuma kucing, dan tanda kurung di sekeliling object-nya harus ada",
        cases: ["anggotanya satu, dan barisnya punya field lain"],
        hints: [
          "Putuskan dulu siapa yang boleh mendapat daftarnya, lalu apa isinya. Keduanya membatasi kerugian",
          "Tolak yang lain di awal. Lalu buat object baru untuk setiap anggota, dengan cuma dua field untuk kartu nama",
          'Kalau user.role !== "boss", return null. Lalu return members.map((m) => ({ name: m.name, cat: m.cat }))',
        ],
      },
      {
        title: "Apa yang harus dikatakan ke anggota",
        question:
          "Pengelolanya ingin merahasiakan serangan ini. Katanya, celahnya sudah ditutup, dan memberi tahu orang cuma membuat tempat adopsi itu kelihatan buruk. Tulis jawabanmu. Apa yang harus diketahui para anggota? Lalu kenapa menutup celahnya belum cukup?",
        sample:
          "Celahnya sudah ditutup, tapi Zed masih punya daftarnya. Dia punya nama, alamat email, dan nomor telepon semua anggota kita, dan sudah memakainya. Jadi anggota harus mendengarnya dari kita hari ini juga: apa yang diambil, bahwa kita tidak pernah meminta uang lewat email, dan bahwa siapa pun yang sudah membayar harus segera menelepon banknya. Di banyak negara kita juga wajib melapor ke pihak berwenang dalam beberapa hari. Ini juga bukan celah terakhir, karena suatu saat pasti ada lagi yang terlewat. Makanya sekarang ada daftar script yang boleh jalan, export-nya cuma berisi nama dan kucing, dan ada yang mendapat pesan kalau export itu dipakai di waktu yang aneh.",
      },
    ],
  },
}
