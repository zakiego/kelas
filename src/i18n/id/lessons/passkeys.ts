import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const passkeys: LessonTexts["paths"]["passkeys"] = {
  title: "Passkey",
  summary:
    "Cara kerja login yang tidak bisa dicuri halaman palsu, dan cara memindahkan orang ke sana",
  levels: {
    intermediate: {
      goal: "menjelaskan kenapa halaman palsu tidak bisa mencuri passkey, dan merencanakan perpindahan ke passkey",
      needs: "Password, dan Auth Menengah",
    },
  },
  lessons: {
    "two-keys": {
      title: "Passkey adalah sepasang kunci",
      summary: "Lihat apa yang tetap di HP-mu dan apa yang didapat situsnya",
      blocks: [
        {
          title: "Satu kunci menandatangani, satu lagi mengecek",
          body: "Dengan password, kamu dan situsnya memakai rahasia yang sama. Rahasia itu bisa dicuri darimu, dan juga dari situsnya.\n\nPasskey memakai dua kunci yang berpasangan. Private key tetap di tangan Ana, di HP atau di password manager-nya. Kunci ini bisa membuat tanda tangan, dan tidak ada yang lain yang bisa membuatnya.\n\nSitusnya mendapat public key. Dengan itu situs bisa mengecek apakah sebuah tanda tangan dibuat dengan private key Ana, tapi tidak bisa membuatnya sendiri. Jadi situs tidak punya rahasia yang bisa dipakai pencuri untuk login.\n\nDi gambar ini, capnya adalah private key dan bekas capnya adalah tanda tangan. Gambar dari bekas cap itu adalah public key.",
        },
        {
          title: "Apa yang tetap di Ana dan apa yang dipunya toko",
          question:
            "Ana login ke sebuah toko dengan passkey, dan membukanya dengan jarinya. Mana yang tetap di tangan Ana, dan mana yang dipunya server toko?",
          groups: ["Tetap di Ana", "Ada di toko"],
          items: [
            {
              text: "Kunci yang membuat tanda tangan baru atas nama Ana",
              why: "Itu private key. Tanda tangannya dibuat di perangkat Ana sendiri, dan yang dikirim cuma tanda tangan itu",
            },
            {
              text: "Pindaian ujung jarinya",
              why: "HP-nya sendiri yang mengecek jarinya, untuk membuka kuncinya. Situsnya cuma diberi tahu bahwa itu berhasil",
            },
            {
              text: "Kunci yang mengecek apakah sebuah tanda tangan benar milik Ana",
              why: "Itu public key. Kunci ini dibutuhkan untuk mengecek setiap login, dan tidak bisa dipakai menandatangani",
            },
            {
              text: "PIN yang dia ketik kalau tangannya basah",
              why: "PIN membuka kunci di HP-nya, sama seperti jarinya. PIN itu tidak pernah keluar dari HP",
            },
            {
              text: "Daftar public key mana milik pelanggan yang mana",
              why: "Server butuh daftar ini untuk tahu login ini milik siapa. Tidak ada yang bisa menandatangani dengannya",
            },
          ],
          hint: "Tanyakan ini untuk setiap kartu: bisakah orang login sebagai Ana dengan ini? Kalau bisa, orang lain tidak boleh punya",
        },
        {
          title: "Di mana sidik jarinya disimpan",
          question:
            "Sebuah toko mau mulai memakai passkey. Pemiliknya bertanya: di mana kita menyimpan hasil scan semua jari itu dengan aman?",
          options: [
            "Tidak di mana-mana, karena toko tidak pernah menerima hasil scan",
            "Di tabel terpisah, di-hash dengan salt",
            "Tidak di mana-mana, karena sudah ada di dalam public key",
          ],
          why: "Jari, wajah, atau PIN cuma membuka private key di perangkat orangnya sendiri. Pengecekannya terjadi di perangkat itu, dan hasil scan-nya tidak dikirim. Toko cuma menerima tanda tangan. Public key itu kunci acak, dan tidak ada apa pun dari jari di dalamnya",
        },
        {
          title: "Tabel public key yang dicuri",
          question:
            "Pencuri menyalin tabel toko yang berisi semua public key. Kalau isinya hash password, sekarang dia mulai menebak. Apa yang bisa dia lakukan dengan tabel ini?",
          options: [
            "Menebak private key-nya, tapi butuh waktu lebih lama",
            "Langsung login, karena public key tidak dilindungi",
            "Melihat siapa yang punya akun, dan tidak banyak lagi",
          ],
          why: "Menebak berhasil untuk password, karena password buatan orang dan banyak yang memakai password populer yang sama. Private key sangat panjang dan acak, jadi percuma mencobanya. Lalu public key cuma mengecek tanda tangan, jadi tidak ada yang bisa login dengannya",
        },
      ],
    },
    "sign-this": {
      title: "Menandatangani angka baru di setiap login",
      summary: "Lihat kenapa salinan jawaban lama tidak berguna untuk pencuri",
      blocks: [
        {
          title: "Challenge membuat setiap jawaban baru",
          body: "Kalau HP Ana menandatangani teks yang sama di setiap login, pencuri yang menyalin satu jawaban bisa login dengan itu selamanya.\n\nJadi situsnya membuat angka acak yang panjang untuk setiap login, namanya challenge. HP menandatangani angka itu. Lalu situsnya mengecek dua hal: apakah ini tanda tangan Ana, dan apakah untuk angka yang barusan diberikan? Setelah itu, angkanya tidak bisa dipakai lagi.\n\nKode ini jalan di browser. `navigator.credentials.get` meminta tanda tangan dari HP, dan `publicKey` artinya tanda tangan itu harus dari passkey. `challenge` datang dari server, `rpId` menyebut untuk situs mana, dan `userVerification` meminta jari, wajah, atau PIN.\n\nDi gambar ini, angka di papan adalah challenge, dan kucing merah adalah tanda tangan Ana.",
          code: '// di browser\nnavigator.credentials.get({\n  publicKey: {\n    // dari server\n    challenge,\n    // untuk situs mana\n    rpId: "bank.example",\n    // minta jari, wajah, atau PIN\n    userVerification: "required",\n  },\n})',
        },
        {
          title: "Terima angka yang ditandatangani cuma sekali",
          prompt:
            "`session.challenge` adalah angka yang barusan diberikan bank ke browser ini. `answer.challenge` adalah angka yang ditandatangani, dan `answer.valid` memberi tahu apakah tanda tangannya milik Ana. Tulis isi `check`: kembalikan `welcome` kalau jawabannya benar, dan `no` kalau tidak. Setiap angka cuma berlaku sekali. Kalau bank tidak memberi angka, `session.challenge` isinya `undefined`, dan jawabannya selalu `no`",
          cases: [
            "tanda tangannya benar, tapi untuk angka kemarin",
            "angkanya benar, tapi tanda tangannya milik orang lain",
            "bank tidak memberi angka, dan di jawabannya juga tidak ada",
          ],
          hints: [
            "Untuk welcome, tiga hal harus benar. Lalu ada yang harus berubah, kalau tidak pemanggilan kedua juga mendapat welcome",
            "Apakah angkanya ada, apakah sama, dan apakah tanda tangannya benar? Keluarkan juga angka itu dari session, supaya tidak bisa dipakai lagi",
            'Kalau session.challenge && answer.challenge === session.challenge && answer.valid, ubah session.challenge jadi undefined dan return "welcome". Setelah itu, return "no"',
          ],
        },
        {
          title: "Login dengan passkey",
          prompt:
            "Ana login ke banknya dengan passkey. Susun langkahnya. Satu langkah tidak boleh pernah terjadi",
          actors: ["Bank", "HP Ana"],
          pieces: [
            { text: "Membuat challenge acak, mengingatnya, lalu mengirimnya" },
            {
              text: "Meminta sidik jari, wajah, atau PIN Ana",
              early:
                "Bank belum meminta apa-apa, jadi HP belum tahu passkey mana yang dibutuhkan",
            },
            {
              text: "Menandatangani challenge dengan private key",
              early:
                "HP menandatangani challenge dari bank, dan baru bisa setelah Ana membuka kuncinya. Di sini setidaknya salah satunya belum ada",
            },
            {
              text: "Mengirim tanda tangannya ke bank",
              early:
                "Belum ada yang ditandatangani, jadi belum ada tanda tangan untuk dikirim",
            },
            {
              text: "Memeriksa tanda tangan dengan public key, dan apakah itu untuk challenge ini",
              early: "Bank belum menerima tanda tangan",
            },
            {
              text: "Mengizinkan Ana masuk dan membuang challenge itu",
              early:
                "Bank belum memeriksa tanda tangannya, jadi belum bisa tahu bahwa ini Ana",
            },
          ],
          extra: [
            {
              text: "Mengirim private key ke bank",
              why: "Private key tidak pernah dikirim ke bank. Bank cuma butuh public key, yang bisa memeriksa tanda tangan tapi tidak bisa membuatnya",
            },
          ],
          hint: "Key mana yang dipakai di tiap langkah, dan challenge-nya sedang ada di mana?",
          why: "Bank membuat challenge baru untuk setiap login. Tanda tangannya cuma berlaku untuk challenge itu, jadi orang yang menyalinnya tidak bisa memakainya nanti. Karena itu passkey tidak bisa melewatkan challenge dan cuma menandatangani nama Ana",
        },
        {
          title: "Kode dari aplikasi setelah pencurian",
          question:
            "Sebuah aplikasi di HP Ana menampilkan enam angka yang berganti setiap 30 detik. Sekarang pencuri mengambil database bank. Kenapa itu lebih buruk untuk enam angka itu daripada untuk passkey-nya?",
          options: [
            "Karena enam angka lebih cepat kedaluwarsa daripada tanda tangan",
            "Karena aplikasinya butuh koneksi ke bank, dan passkey tidak",
            "Karena bank menyimpan rahasia yang menghasilkan angka itu",
          ],
          why: "HP dan bank menghitung angkanya dari rahasia yang sama. Pencuri yang menemukan rahasia itu di bank juga bisa menghitungnya. Untuk passkey, bank cuma punya public key, dan dengan itu tanda tangan bisa dicek tapi tidak bisa dibuat",
        },
      ],
    },
    "only-this-site": {
      title: "Passkey cuma berlaku di situsnya sendiri",
      summary:
        "Lihat kenapa tiruan halaman yang sempurna tidak bisa mendapat passkey-mu",
      blocks: [
        {
          title: "Browser mengecek alamatnya untukmu",
          body: "Halaman palsu bisa kelihatan persis seperti halaman bank. Itu namanya phishing: orang mengetik password di sana, karena tidak sadar alamatnya salah.\n\nSebuah passkey terikat ke satu nama, misalnya `bank.example`. Browser cuma melihat alamat halamannya, dan cuma menawarkan passkey untuk alamat itu. Di `bank-login.example`, passkey Ana untuk bank tidak ditawarkan, jadi dia tidak bisa memakainya di sana, walau dia mau.\n\nAlamatnya juga ikut ditandatangani, jadi bank bisa mengeceknya juga.\n\nDi gambar ini, laci-lacinya adalah passkey milik Ana, masing-masing dengan nama situsnya.",
        },
        {
          title: "Tulis aturan milik browser",
          prompt:
            "Passkey untuk `bank.example` berlaku di alamat itu, dan di alamat yang berakhir dengan nama itu setelah sebuah titik, misalnya `login.bank.example`. `host` adalah alamat tempat Ana sekarang, dan `name` adalah nama tempat passkey itu terikat. Tulis isi `works`: kembalikan `yes` kalau passkey-nya berlaku di sana, dan `no` kalau tidak. Sebuah situs juga bisa mendaftarkan beberapa alamat lain miliknya, tapi itu tidak dibahas di sini",
          cases: [
            "Ana ada di mybank.example",
            "dia ada di bank.example.help.example",
            "kuncinya untuk shop.example",
          ],
          hints: [
            "Ada dua cara untuk benar: namanya persis sama, atau ada sesuatu dan sebuah titik di depan namanya",
            "mybank.example juga berakhir dengan bank.example. Apa yang ada di depannya di login.bank.example, tapi tidak ada di mybank.example?",
            'Kalau host === name, return "yes". Kalau host.endsWith("." + name), return "yes". Setelah itu, return "no"',
          ],
        },
        {
          title: "Halaman palsu yang bertanya ke bank asli",
          question:
            "Halaman palsu meminta angka ke bank yang asli, lalu langsung meneruskannya ke browser Ana. Dengan kode dari aplikasi, trik seperti ini berhasil. Apa yang terjadi dengan passkey Ana?",
          options: [
            "Berhasil juga, karena angkanya memang dari bank",
            "Gagal, karena browser tidak menandatangani apa pun untuk alamat itu",
            "Gagal, karena angkanya kedaluwarsa setelah satu detik",
          ],
          why: "Angkanya asli, tapi alamat halamannya lain, jadi browser tidak punya passkey untuk dipakai di sana. Kode bisa diketik orang di halaman mana pun, dan dengan passkey itu tidak bisa. Alamatnya juga ikut ditandatangani, dan bank harus mengeceknya juga",
        },
        {
          title: "Serangan mana yang dicegah passkey",
          question:
            "Semua orang di bank ini sekarang punya passkey, tapi password juga masih berlaku. Serangan mana yang gagal?",
          groups: ["Gagal", "Masih berhasil"],
          items: [
            {
              text: "Tiruan sempurna dari halaman login meminta passkey",
              why: "Tiruannya punya alamat lain, jadi browser tidak punya passkey untuk ditawarkan di sana",
            },
            {
              text: "Tiruan halaman login meminta password saja",
              why: "Selama password masih membuka akunnya, orang masih bisa mengetiknya di halaman palsu. Jadi penyerang tinggal meminta itu",
            },
            {
              text: "Pencuri membaca tabel public key milik bank",
              why: "Public key cuma bisa mengecek tanda tangan. Tidak ada yang bisa menandatangani dengannya",
            },
            {
              text: "Script jahat di halaman bank sendiri mengirim uang selagi Ana login",
              why: "Alamatnya benar, dan Ana sudah login. Passkey melindungi login-nya, bukan yang terjadi setelah itu",
            },
            {
              text: "Seseorang mencoba passkey yang populer, satu per satu",
              why: "Tidak ada passkey yang populer. Setiap kunci acak, dan tidak dipilih siapa pun",
            },
            {
              text: "Seseorang menyalin cookie yang didapat Ana setelah login",
              why: "Siapa pun yang punya cookie itu sudah login, bagaimana pun caranya login. Jadi cookie-nya tetap butuh HttpOnly, Secure, dan batas waktu",
            },
          ],
          hint: "Tanyakan ini untuk setiap kartu: apakah penyerang butuh tanda tangan dari private key Ana?",
        },
        {
          title: "Kalau browser tidak punya passkey",
          question:
            "Ana selalu login ke bank dengan passkey. Hari ini halamannya kelihatan sama, tapi browser bilang tidak punya passkey untuk situs ini. Apa yang harus dia lakukan dulu?",
          options: [
            "Login dengan password, sekali ini saja",
            "Membuat passkey baru di halaman ini",
            "Menutup halamannya, lalu membuka bank dari bookmark-nya sendiri",
          ],
          why: "Bisa jadi ini halaman palsu, dan satu huruf yang salah di alamat gampang terlewat. Di halaman palsu, password-nya akan sampai ke penyerang. Bisa juga alasannya tidak berbahaya, misalnya laptopnya baru. Kalau begitu, dia bisa memindai kode QR di halaman yang asli, dengan HP di dekatnya",
        },
      ],
    },
    "add-one": {
      title: "Menambah passkey ke sebuah akun",
      summary: "Cek siapa yang menambah passkey, dan beri tahu pemilik akunnya",
      blocks: [
        {
          title: "Minta bukti lagi sebelum menambah passkey",
          body: "Passkey baru bisa membuka akunnya sejak saat itu. Jadi situs harus yakin bahwa yang menambahkannya pemilik akun, bukan orang lain.\n\nBahwa Ana sedang login belum cukup sebagai bukti. Mungkin dia meninggalkan laptopnya terbuka di perpustakaan, dan siapa pun di sana bisa menambahkan passkey miliknya sendiri. Jadi tepat sebelum itu, situsnya meminta Ana membuktikan lagi bahwa itu dia. Caranya dengan passkey yang sudah dia punya, atau dengan password dan pengaman kedua.\n\nSetelah itu, situsnya mengirim email bahwa ada passkey yang ditambahkan. Kalau bukan Ana yang melakukannya, dia langsung tahu dan bisa menghapusnya. Sama seperti menduplikat kunci rumah: tukang kunci yang baik mengecek dulu apakah kamu tinggal di sana.",
        },
        {
          title: "Tambah passkey setelah bukti yang baru",
          prompt:
            "`minutes` adalah berapa menit yang lalu Ana terakhir membuktikan bahwa itu dia, dan server yang mencatatnya. Tulis isi `add`. Kalau sudah lebih dari 5 menit, kembalikan `prove it first` dan jangan ubah apa pun. Kalau tidak, tambahkan `key` ke `account.keys`, tambahkan `a passkey was added` ke `account.mails`, lalu kembalikan `added`",
          cases: [
            "buktinya tepat 5 menit yang lalu, dan Budi belum punya passkey",
          ],
          hints: [
            "Putuskan dulu apakah kamu harus menolak. Kalau menolak, tidak boleh ada yang berubah di akunnya",
            "Akunnya punya dua daftar. push menaruh sesuatu di akhir sebuah daftar, dan kedua daftar itu mendapat isi baru",
            'Kalau minutes > 5, return "prove it first". Lalu push key ke account.keys, push "a passkey was added" ke account.mails, dan return "added"',
          ],
        },
        {
          title: "Passkey orang lain dan password baru",
          question:
            "Sebuah situs tidak meminta bukti lagi. Ana meninggalkan laptopnya terbuka selama dua menit, dan orang tak dikenal menambahkan passkey miliknya ke akun Ana. Malamnya Ana mengganti password. Apakah akunnya sekarang aman?",
          options: [
            "Ya, karena password baru mengeluarkan semua orang lain",
            "Tidak, karena passkey orang itu masih membuka akunnya",
            "Tidak, karena orang itu juga tahu password barunya",
          ],
          why: "Passkey adalah cara login yang terpisah, jadi mengganti password tidak berpengaruh padanya. Ana harus menghapus passkey orang itu dari daftarnya, dan me-logout semua perangkat. Dia baru akan melihat daftar itu kalau tahu ada yang ditambahkan. Karena itu situsnya harus mengirim email",
        },
        {
          title: "Daftar passkey yang berguna",
          question:
            "Daftar Ana di sebuah situs berisi: passkey 1, passkey 2, passkey 3. Salah satunya bukan miliknya. Apa yang harus ditampilkan situsnya, supaya dia tahu yang mana?",
          options: [
            "Nama setiap passkey, tanggal ditambahkan, dan kapan terakhir dipakai",
            "Seluruh public key dari setiap passkey, supaya bisa dia bandingkan",
            "Cukup satu passkey untuk setiap akun, jadi tidak ada daftarnya",
          ],
          why: "Ana mengenali baris seperti: HP, ditambahkan bulan Maret, dipakai hari ini. Public key itu deretan tanda yang panjang dan tidak berarti apa-apa untuknya. Lalu kalau cuma ada satu passkey, dia tidak bisa login lagi begitu perangkat itu hilang",
        },
      ],
    },
    "lost-phone": {
      title: "Masuk lagi setelah HP hilang",
      summary:
        "Beri orang jalan masuk cadangan yang tidak bisa dipakai penyerang",
      blocks: [
        {
          title: "Ada passkey yang punya salinan, ada yang tidak",
          body: "Kebanyakan passkey disinkronkan. Artinya, HP atau password manager Ana juga memasangnya di perangkatnya yang lain, jadi HP baru juga mendapatkannya. Passkey yang lain cuma ada di satu perangkat, misalnya security key, yaitu kunci kecil yang dicolokkan ke komputer. Kalau perangkat itu hilang, passkey-nya ikut hilang.\n\nJadi situs sebaiknya membolehkan orang menambah lebih dari satu passkey. Situs juga butuh jalan masuk cadangan, namanya recovery, untuk orang yang kehilangan semuanya.\n\nTapi penyerang juga bisa mencoba jalan itu. Kalau recovery-nya gampang ditipu, sekuat apa pun passkey-nya tidak ada gunanya. Jadi jalan masuk cadangan harus dilindungi kira-kira sebaik login-nya sendiri.",
        },
        {
          title: "Passkey yang disinkronkan di HP baru",
          question:
            "HP Ana jatuh ke laut. Pembuat HP itu menyinkronkan passkey-nya. Dia membeli HP baru. Apa yang harus dia lakukan supaya bisa memakai 30 akunnya lagi?",
          options: [
            "Meminta reset ke 30 situs itu satu per satu",
            "Login ke akunnya di pembuat HP itu, lalu membuka salinannya",
            "Menempelkan jarinya di HP baru, karena kuncinya dibuat dari situ",
          ],
          why: "Salinan passkey-nya ada di pembuat HP, jadi dia butuh akun itu dulu. Salinannya terenkripsi, dan sering kali dia butuh PIN HP lamanya untuk membukanya. Sekarang akun ini membuka semua akun lainnya, jadi perlindungannya harus sangat baik. Jari cuma membuka kunci, dan tidak ada kunci yang dibuat dari jari",
        },
        {
          title: "Jalan masuk cadangan mana yang aman",
          question:
            "Sebuah situs memakai passkey untuk login. Orang yang kehilangan passkey butuh jalan masuk cadangan. Jalan mana yang cukup aman, dan mana yang akan dipakai penyerang?",
          groups: ["Cukup aman", "Titik lemah"],
          items: [
            {
              text: "Sepuluh kode acak di kertas. Masing-masing berlaku sekali, dan Ana mendapat email kalau ada yang dipakai",
              why: "Kodenya tidak bisa ditebak, dan email itu memperingatkannya. Halaman palsu tetap bisa memintanya, jadi ini cuma untuk keadaan darurat",
            },
            {
              text: "Customer service membuka akunnya untuk siapa pun yang tahu tanggal lahir Ana",
              why: "Banyak temannya tahu tanggal lahirnya, dan orang lain bisa menemukannya di internet",
            },
            {
              text: "Passkey kedua, di security key yang dia simpan di rumah kakaknya",
              why: "Passkey ini juga tidak bisa dipakai di halaman palsu, dan tidak hilang bersama HP-nya",
            },
            {
              text: "Password lama tetap berlaku, tanpa pengaman kedua",
              why: "Halaman palsu jadi bisa meminta password itu, dan passkey-nya tidak melindungi Ana lagi",
            },
            {
              text: "Link lewat email yang berlaku tiga hari, tanpa pengecekan lain",
              why: "Siapa pun yang bisa membaca email-nya selama tiga hari itu bisa masuk, dan tidak ada yang memperingatkan Ana",
            },
            {
              text: "Datang ke kantornya sambil membawa paspor",
              why: "Memang makan waktu, tapi penyerang dari jauh tidak punya paspornya",
            },
          ],
          hint: "Tanyakan ini untuk setiap kartu: bisakah orang tak dikenal dari jauh masuk dengan ini, tanpa Ana sadari?",
        },
        {
          title: "Jangan hapus jalan masuk terakhir",
          prompt:
            "Ana mau menghapus salah satu passkey-nya, dan dia barusan membuktikan bahwa itu dia. `account.keys` adalah daftar passkey-nya, dan `account.codes` adalah sisa kode di kertasnya. Tulis isi `remove`. Kalau ini satu-satunya passkey dan dia tidak punya kode, kembalikan `add another way first`. Kalau tidak, keluarkan `key` dari daftar dan kembalikan `removed`",
          cases: [
            "Budi punya satu kunci dan sisa 8 kode",
            "Siti punya tiga kunci dan menghapus yang di tengah",
          ],
          hints: [
            "Kapan dia tidak bisa login lagi? Cuma kalau dua hal benar bersamaan",
            "Apakah ini satu-satunya passkey, dan apakah kodenya sudah habis? Kalau tidak, buat daftar baru tanpa kunci ini. Komentar di atas kodemu menunjukkan caranya",
            'Kalau account.keys.length === 1 && account.codes === 0, return "add another way first". Lalu isi account.keys dengan account.keys.filter((k) => k !== key) dan return "removed"',
          ],
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Klinik beralih ke passkey",
      summary:
        "Pindahkan 8.000 pasien ke login yang lebih aman tanpa membuat siapa pun terkunci",
      blocks: [
        {
          title: "Setelah serangan dengan halaman palsu",
          body: "Bulan lalu, 40 pasien sebuah klinik mengetik password mereka di halaman palsu, dan orang tak dikenal membaca berkas mereka. Sekarang pasien itu punya password baru, dan login lamanya sudah diputus. Tapi itu bisa terjadi lagi, karena password berlaku untuk siapa pun yang memilikinya.\n\nJadi klinik mau memakai passkey untuk 8.000 pasiennya. Ada yang umurnya di atas 80, dan ada yang cuma punya satu HP lama. Situs aslinya clinic.example.\n\nKamu menulis pengecekan untuk login yang baru, dan melihat rencana yang dibuat sebuah perusahaan IT. Lalu kamu menulis kapan password seorang pasien boleh dimatikan. Terakhir, kamu menjawab direkturnya, yang punya ide sendiri.",
        },
        {
          title: "Cek login dengan passkey",
          prompt:
            "`answer.valid` memberi tahu apakah tanda tangannya benar dan apakah perangkatnya sudah mengecek jari, wajah, atau PIN. `answer.origin` adalah alamat yang ditandatangani browser. Tulis isi `login`. Kembalikan `welcome` cuma kalau tanda tangannya benar, kalau itu untuk `site` sendiri, dan kalau itu untuk angka yang diberikan ke browser ini. Setiap angka berlaku sekali. Selain itu kembalikan `no`, juga kalau tidak ada angka yang diberikan dan `session.challenge` isinya `undefined`",
          cases: [
            "tanda tangannya milik orang lain",
            "jawabannya dari minggu lalu",
            "browser ini tidak diberi angka",
            "alamat palsunya cuma awalnya atau akhirnya yang mirip alamat klinik",
          ],
          hints: [
            "Empat hal harus benar, dan satu hal harus berubah",
            "Cek tanda tangannya, alamatnya, apakah angkanya ada, dan apakah angkanya sama. Lalu angka yang sudah dipakai harus dihapus",
            'Simpan session.challenge di sebuah variabel lalu kosongkan. Lalu return "no" kalau !answer.valid, kalau answer.origin !== site, kalau tadi tidak ada angka, atau kalau answer.challenge berbeda. Setelah itu, return "welcome"',
          ],
        },
        {
          title: "Nilai rencana perusahaan IT",
          question:
            "Perusahaan IT klinik itu mengirim rencana untuk perpindahannya. Bagian mana yang kamu pertahankan, dan mana yang kamu coret?",
          groups: ["Pertahankan", "Coret"],
          items: [
            {
              text: "Setelah login dengan password dan kode, situsnya menawarkan membuat passkey",
              why: "Mereka barusan membuktikan siapa mereka, jadi ini waktu yang bagus. Lalu belum ada yang diwajibkan",
            },
            {
              text: "Klinik mengumpulkan sidik jari di loket, supaya passkey-nya langsung jalan",
              why: "Jari cuma membuka passkey di perangkat orangnya sendiri. Klinik tidak butuh sidik jari itu, dan kalau bocor, orang tidak bisa mengganti jarinya",
            },
            {
              text: "Pasien bisa menambah passkey untuk perangkat kedua, dan melihat daftarnya dengan tanggal",
              why: "Orang yang kehilangan HP masih bisa login, dan passkey yang bukan miliknya gampang terlihat",
            },
            {
              text: "Kalau passkey hilang, customer service menambahkan yang baru lewat telepon",
              why: "Orang tak dikenal dengan cerita yang meyakinkan juga bisa menelepon. Lalu dia mendapat passkey untuk akun seorang pasien",
            },
            {
              text: "Pasien yang tidak punya HP mendapat security key dengan PIN, dan dibantu di loket",
              why: "Pasien ini juga butuh berkasnya, dan dengan cara ini mereka bisa login tanpa HP",
            },
            {
              text: "Kalau passkey gagal, halamannya meminta password saja",
              why: "Halaman palsu jadi bisa bilang passkey-nya gagal, lalu meminta password. Itu serangan bulan lalu yang terulang",
            },
          ],
          hint: "Tanyakan ini untuk setiap bagian: apakah ini membantu pasien, atau orang yang mengaku sebagai pasien?",
        },
        {
          title: "Kapan password boleh dimatikan",
          prompt:
            "Klinik mematikan password seorang pasien kalau itu sudah aman. `used` bernilai `true` kalau pasiennya sudah pernah login dengan passkey. `keys` adalah jumlah passkey di perangkat yang berbeda, dan masing-masing itu satu jalan masuk. `codes` adalah jumlah kode di kertas. Punya kode dihitung satu jalan masuk lagi, berapa pun jumlahnya.\n\nTulis isi `ready`: kembalikan `true` kalau pasiennya sudah pernah memakai passkey dan punya paling sedikit dua jalan masuk, dan `false` kalau tidak",
          cases: [
            "seseorang cuma punya kode, sepuluh buah",
            "seseorang punya tiga passkey dan tidak punya kode",
          ],
          hints: [
            "Hitung dulu jalan masuknya. Setelah itu masih ada satu hal yang harus dicek",
            "Mulai dari jumlah passkey-nya. Kalau ada kode, jalannya bertambah satu, juga kalau kodenya sepuluh",
            "Mulai ways dari patient.keys, tambah 1 kalau patient.codes > 0, lalu return patient.used && ways >= 2",
          ],
        },
        {
          title: "Dua ide dari direktur",
          question:
            "Sekarang hampir semua orang punya passkey. Direkturnya punya dua ide. Pertama, password tetap berlaku untuk semua orang, kalau-kalau ada yang salah. Kedua, mulai Senin orang yang tidak punya passkey tidak bisa login lagi. Jelaskan apa yang salah dari kedua ide itu, dan apa yang akan kamu lakukan.",
          sample:
            "Kalau password masih berlaku, halaman palsu bisa meminta password lagi, seperti bulan lalu, dan passkey tidak melindungi siapa pun. Jadi password memang harus hilang, tapi tidak di hari yang sama untuk semua orang. Ada pasien yang HP-nya lama atau tidak punya HP, dan hari Senin mereka tidak bisa lagi melihat berkasnya. Aku akan melakukannya satu per satu. Kalau seseorang sudah login dengan passkey, dan punya passkey kedua atau kode di kertas, password-nya kita matikan. Yang lain diberi security key, dan dibantu di loket sampai berhasil.",
        },
      ],
    },
  },
}
