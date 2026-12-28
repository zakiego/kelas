import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const passkeys: LessonTexts["paths"]["passkeys"] = {
  title: "Passkey",
  summary:
    "Login yang tidak bisa dicuri halaman palsu, dan cara mengajak orang pindah",
  levels: {
    intermediate: {
      goal: "menjelaskan kenapa passkey tahan phishing dan merencanakan pindahnya",
      needs: "Password, dan Auth Menengah",
    },
  },
  lessons: {
    "two-keys": {
      title: "Dua kunci",
      summary: "Yang satu menandatangani, yang satu cuma bisa mengecek",
      blocks: [
        {
          title: "Cap dan gambarnya",
          body: "Dengan password, kamu dan situsnya berbagi satu rahasia, dan dua-duanya bisa kecolongan. Passkey adalah sepasang kunci. Private key itu seperti cap yang tetap dipegang Ana, di HP atau password manager-nya. Bekas capnya adalah tanda tangan. Situsnya cuma mendapat public key, yaitu gambar dari bekas cap itu: cukup untuk mengecek, tidak cukup untuk membuatnya.",
        },
        {
          title: "Siapa pegang apa",
          question:
            "Ana membuka passkey-nya untuk sebuah toko dengan jarinya. Apa yang tetap di tangan Ana, dan apa yang ada di server toko?",
          groups: ["Tetap di Ana", "Ada di toko"],
          items: [
            {
              text: "Yang diperlukan untuk membuat bekas cap baru atas nama Ana",
              why: "Itu private key. Dia menandatangani di tempatnya sendiri, dan yang keluar cuma tanda tangannya",
            },
            {
              text: "Pindaian ujung jarinya",
              why: "HP-nya sendiri yang membandingkan, untuk membuka kuncinya. Pihak lain cuma diberi tahu bahwa itu berhasil",
            },
            {
              text: "Yang diperlukan untuk melihat bahwa bekas cap itu benar miliknya",
              why: "Itu public key. Dia mengecek setiap login, dan tidak ada yang bisa login dengannya",
            },
            {
              text: "PIN yang dia ketik saat tangannya basah",
              why: "PIN itu membuka kunci di HP-nya, sama seperti jarinya. Tidak pernah keluar dari HP",
            },
            {
              text: "Daftar bekas cap mana milik pelanggan yang mana",
              why: "Tanpa daftar itu tidak ada yang tahu ini login siapa. Isinya siapa yang dicek, bukan cara menandatangani",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: bisakah orang login sebagai Ana dengan ini? Kalau bisa, orang lain tidak boleh punya",
        },
        {
          title: "Tempat yang aman",
          question:
            "Sebuah toko bersiap memakai passkey. Pemiliknya bertanya: hasil scan semua jari itu kita simpan di mana supaya aman?",
          options: [
            "Tidak di mana-mana, toko tidak pernah melihatnya",
            "Di tabel sendiri, di-hash dengan salt",
            "Tidak di mana-mana, sudah ada di dalam public key-nya",
          ],
          why: "Jari, wajah, atau PIN cuma membuka kunci di perangkat Ana sendiri. Yang sampai ke toko adalah sebuah tanda tangan",
        },
        {
          title: "Tabelnya dicuri lagi",
          question:
            "Pencuri menyalin tabel toko yang berisi semua public key. Kalau isinya hash password, dia sekarang mulai menebak. Bagaimana dengan yang ini?",
          options: [
            "Dia bisa menebak private key-nya, cuma lebih lama",
            "Dia bisa langsung login, public key tidak terkunci",
            "Dia bisa tahu siapa yang punya akun, dan cuma itu",
          ],
          why: "Password itu karangan orang, jadi banyak yang ketemu dengan sebuah daftar. Kunci ini bukan karangan siapa pun: panjang dan acak, sampai percuma dicoba",
        },
      ],
    },
    "sign-this": {
      title: "Tanda tangani ini",
      summary: "Angka yang selalu baru membuat jawaban lama tidak berharga",
      blocks: [
        {
          title: "Angka hari ini",
          body: "Kalau HP Ana selalu menandatangani hal yang sama, satu salinan jawabannya bisa membuka akunnya selamanya. Jadi di setiap login situsnya membuat angka acak yang panjang, namanya challenge. HP menandatangani angka itu, lalu situsnya mengecek dua hal: ini tanda tangan Ana atau bukan, dan apakah untuk angka yang barusan kuberikan? Setelah itu angkanya hangus.",
          code: '// di browser\nnavigator.credentials.get({\n  publicKey: {\n    // dari server\n    challenge,\n    // untuk situs mana\n    rpId: "bank.example",\n    // minta jari, wajah, atau PIN\n    userVerification: "required",\n  },\n})',
        },
        {
          title: "Ini angka hari ini atau bukan",
          prompt:
            "`session.challenge` adalah angka yang barusan diberikan bank ke browser ini. `answer.challenge` adalah angka yang ditandatangani, dan `answer.valid` bilang apakah tanda tangannya milik Ana. Tulis isi `check`: kembalikan `welcome` atau `no`. Tiap angka berlaku sekali. Kalau bank tidak memberi angka, `session.challenge` isinya `undefined`, dan jawabannya selalu `no`",
          cases: [
            "tanda tangannya benar, tapi untuk angka kemarin",
            "angkanya benar, tapi tanda tangannya milik orang lain",
            "bank tidak memberi angka, dan di jawabannya juga tidak ada",
          ],
          hints: [
            "Untuk bilang ya, tiga hal harus benar. Dan ada yang harus berubah, kalau tidak pemanggilan kedua juga dapat ya",
            "Apakah angkanya ada, apakah sama, dan apakah tanda tangannya benar? Lalu keluarkan angka itu dari session",
            'Kalau session.challenge && answer.challenge === session.challenge && answer.valid, ubah session.challenge jadi null dan return "welcome". Setelah itu, return "no"',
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
                "HP butuh dua hal dulu: challenge dari bank, dan persetujuan Ana. Tanpa challenge, salinan tanda tangannya bisa dipakai selamanya",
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
              why: "Private key tidak pernah keluar dari HP. Bank cuma butuh public key, yang bisa memeriksa tanda tangan tapi tidak bisa membuatnya",
            },
          ],
          hint: "Key mana yang dipakai di tiap langkah, dan challenge-nya sedang ada di mana?",
          why: "Bank membuat challenge baru untuk setiap login. Tanda tangannya cuma berlaku untuk challenge itu, jadi orang yang menyalinnya tidak bisa memakainya nanti. Karena itu passkey tidak bisa melewatkan challenge dan cuma menandatangani nama Ana",
        },
        {
          title: "Selalu baru",
          question:
            "Enam angka dari aplikasi di HP Ana juga berganti tiap 30 detik. Database bank dicuri. Kenapa pencurian ini lebih berbahaya untuk enam angka itu daripada untuk passkey?",
          options: [
            "Enam angka lebih cepat kedaluwarsa daripada tanda tangan",
            "Aplikasinya perlu koneksi ke bank, passkey tidak",
            "Bank menyimpan rahasia yang menghasilkan angka-angka itu",
          ],
          why: "HP dan bank menghitung angkanya dari rahasia yang sama, jadi pencuri yang menemukannya juga bisa. Untuk passkey, bank cuma punya alat pengeceknya",
        },
      ],
    },
    "only-this-site": {
      title: "Cuma untuk situs ini",
      summary: "Ana bisa tertipu tampilan, browser-nya tidak",
      blocks: [
        {
          title: "Tiruan bank",
          body: "Halaman palsu bisa persis sama dengan halaman bank. Tapi sebuah passkey terikat ke satu nama, misalnya `bank.example`. Browser melihat alamatnya, bukan halamannya, dan cuma menawarkan kunci untuk alamat itu. Di `bank-login.example` tidak ada satu pun. Jadi tidak ada passkey yang bisa Ana serahkan, bahkan kalau dia mau. Alamatnya juga ikut ditandatangani, jadi bank bisa mengeceknya juga.",
        },
        {
          title: "Aturan browser",
          prompt:
            "Passkey untuk `bank.example` berlaku di sana, dan di alamat yang berakhir dengan nama itu setelah sebuah titik, seperti `login.bank.example`. Tulis isi `works`: kembalikan `yes` atau `no`. `host` adalah tempat Ana sekarang, `name` adalah nama pemilik kuncinya. Sebuah situs juga bisa mendaftarkan beberapa alamat lain miliknya, tapi itu tidak dibahas di sini",
          cases: [
            "Ana ada di mybank.example",
            "dia ada di bank.example.help.example",
            "kuncinya untuk shop.example",
          ],
          hints: [
            "Ada dua cara untuk benar: persis sama dengan namanya, atau ada sesuatu dan sebuah titik di depannya",
            "mybank.example juga berakhir dengan bank.example. Apa yang dimiliki login.bank.example tapi tidak ada di sana?",
            'Kalau host === name, return "yes". Kalau host.endsWith("." + name), return "yes". Setelah itu, return "no"',
          ],
        },
        {
          title: "Halaman di tengah",
          question:
            "Halaman palsunya cepat: dia meminta angka ke bank yang asli lalu langsung menunjukkannya ke browser Ana. Dengan kode dari aplikasi, trik ini berhasil. Bagaimana dengan passkey-nya?",
          options: [
            "Berhasil juga, karena angkanya memang dari bank",
            "Gagal, karena browser tidak menandatangani apa pun untuk alamat itu",
            "Gagal, karena angkanya sudah kedaluwarsa setelah satu detik",
          ],
          why: "Angkanya asli, alamatnya tidak. Kode bisa diketik di mana saja, passkey tidak. Alamatnya juga ikut ditandatangani, dan bank harus mengeceknya juga",
        },
        {
          title: "Apa gunanya",
          question:
            "Semua orang di bank ini sekarang memakai passkey, tapi password juga masih berlaku. Serangan mana yang tidak menghasilkan apa-apa?",
          groups: ["Sia-sia", "Masih berhasil"],
          items: [
            {
              text: "Tiruan sempurna dari halaman login meminta passkey",
              why: "Alamatnya lain, jadi browser tidak punya kunci untuk ditawarkan di sana",
            },
            {
              text: "Tiruan halaman login meminta password saja",
              why: "Penyerang memilih pintu yang paling lemah. Selama password membuka akunnya, password itu bisa diketik di halaman mana pun",
            },
            {
              text: "Pencuri membaca tabel public key milik bank",
              why: "Public key cuma untuk mengecek. Tidak ada yang bisa menandatangani dengannya",
            },
            {
              text: "Script jahat di halaman bank sendiri mengirim uang saat Ana sudah login",
              why: "Alamatnya benar, dan Ana sudah di dalam. Passkey menjaga pintunya, bukan yang terjadi di baliknya",
            },
            {
              text: "Seseorang mencoba passkey yang populer, satu per satu",
              why: "Tidak ada yang seperti itu. Setiap kunci acak, dan tidak dipilih siapa pun",
            },
            {
              text: "Seseorang menyalin cookie yang Ana dapat setelah login",
              why: "Cookie itu sekarang yang jadi login-nya, dari mana pun asalnya. Dia tetap perlu HttpOnly, Secure, dan batas waktu",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: apakah penyerang perlu tanda tangan dari kunci Ana?",
        },
        {
          title: "Tidak ada passkey di sini",
          question:
            "Ana selalu login ke bank dengan passkey. Hari ini halamannya sama, tapi browser bilang tidak punya passkey untuk situs ini. Apa yang harus dia lakukan dulu?",
          options: [
            "Login dengan password, sekali ini saja",
            "Membuat passkey baru di halaman ini",
            "Menutupnya, lalu membuka bank dari bookmark-nya sendiri",
          ],
          why: "Bisa jadi halaman ini bukan milik bank, dan huruf yang mirip gampang terlewat. Kalau ini cuma laptop baru, dia bisa memindai kode QR di sana dengan HP di dekatnya",
        },
      ],
    },
    "add-one": {
      title: "Kunci baru untuk pintunya",
      summary: "Siapa yang boleh menambah passkey, dan siapa yang diberi tahu",
      blocks: [
        {
          title: "Buktikan dulu",
          body: "Menambah passkey itu seperti menduplikat kunci rumah: tukang kuncinya ingin tahu apakah kamu memang tinggal di sana. Sudah login saja belum cukup, karena laptop bisa tertinggal terbuka di perpustakaan. Jadi tepat sebelumnya Ana diminta membuktikan lagi: dengan passkey yang sudah dia punya, atau dengan password dan pengaman kedua. Lalu ada email yang memberi tahu bahwa sebuah kunci ditambahkan.",
        },
        {
          title: "Di tukang kunci",
          prompt:
            "`minutes` adalah berapa menit yang lalu Ana terakhir membuktikan dirinya. Server yang mencatatnya. Kalau lebih dari 5, kembalikan `prove it first` dan jangan ubah apa pun. Kalau tidak, masukkan `key` ke `account.keys`, masukkan `a passkey was added` ke `account.mails`, lalu kembalikan `added`",
          cases: ["tepat 5 menit yang lalu, dan Budi belum punya passkey"],
          hints: [
            "Putuskan dulu apakah kamu menolak. Penolakan tidak boleh meninggalkan apa pun",
            "Di akunnya ada dua daftar, dan dua-duanya mendapat tambahan di ujungnya dengan push",
            'Kalau minutes > 5, return "prove it first". Lalu push key ke account.keys, push "a passkey was added" ke account.mails, dan return "added"',
          ],
        },
        {
          title: "Dua menit di perpustakaan",
          question:
            "Sebuah situs tidak minta bukti lagi. Ana meninggalkan laptopnya terbuka dua menit, dan orang asing menambahkan passkey miliknya. Malamnya Ana mengganti password. Apakah dia aman?",
          options: [
            "Ya, password baru mengeluarkan semua orang",
            "Tidak, passkey orang asing itu masih membuka akunnya",
            "Tidak, orang asing itu sekarang tahu password barunya juga",
          ],
          why: "Passkey adalah jalan login tersendiri, di samping password. Ana harus menghapusnya dari daftar kuncinya dan mengeluarkan semua perangkat. Dan dia baru akan melihat ke sana kalau ada email yang memberi tahu",
        },
        {
          title: "Dua orang, satu halaman",
          question:
            "Daftar passkey Ana berisi: passkey 1, passkey 2, passkey 3. Salah satunya bukan miliknya. Apa yang seharusnya ditampilkan supaya dia tahu yang mana?",
          options: [
            "Nama, tanggal ditambahkan, dan kapan terakhir dipakai",
            "Seluruh public key dari tiap passkey, supaya bisa dia bandingkan",
            "Batas satu passkey untuk tiap akun, jadi tidak perlu ada daftar",
          ],
          why: "HP, Maret, dipakai hari ini: yang itu dia kenal. Public key tidak berarti apa-apa buatnya, dan dengan satu kunci saja dia tidak bisa masuk begitu kuncinya hilang",
        },
      ],
    },
    "lost-phone": {
      title: "HP hilang",
      summary: "Jalan masuk cadangan juga sebuah pintu",
      blocks: [
        {
          title: "Ada salinannya, atau tidak",
          body: "Kebanyakan passkey disinkronkan: HP atau password manager Ana juga memasangnya di HP berikutnya. Ada juga yang cuma tinggal di satu benda, misalnya security key kecil di gantungan kunci, dan hilang bersamanya. Jadi izinkan orang menambah lebih dari satu, dan beri jalan masuk cadangan. Tapi jalan itu juga sebuah pintu, dan kekuatannya tergantung penjaganya.",
        },
        {
          title: "Jatuh ke laut",
          question:
            "HP Ana jatuh ke laut. Passkey-nya disinkronkan oleh pembuat HP itu. Dia membeli HP baru. Apa yang harus dia lakukan untuk 30 akunnya?",
          options: [
            "Meminta reset ke 30 situs itu, satu per satu sampai selesai",
            "Masuk lagi ke akunnya di pembuat HP itu dan membuka salinannya",
            "Menempelkan jari di HP baru, karena kuncinya berasal dari situ",
          ],
          why: "Salinannya terkunci, sering kali dengan PIN HP lamanya, jadi PIN itu juga diperlukan. Sekarang itulah akunnya yang paling penting, dan perlu pengaman yang kuat",
        },
        {
          title: "Jalan masuk cadangan",
          question:
            "Sebuah situs memakai passkey untuk login. Jalan cadangan mana yang membuatnya tetap berguna, dan mana yang akan didatangi penyerang?",
          groups: ["Cadangan baik", "Titik lemah"],
          items: [
            {
              text: "Sepuluh kode acak di kertas. Masing-masing berlaku sekali, dan Ana dapat email kalau ada yang dipakai",
              why: "Tidak ada yang bisa menebaknya, dan Ana akan tahu. Halaman palsu tetap bisa memintanya, jadi ini cuma untuk keadaan darurat",
            },
            {
              text: "Customer service membuka akunnya untuk siapa pun yang tahu tanggal lahir Ana",
              why: "Separuh temannya tahu, dan begitu juga semua orang yang bisa menemukannya di internet",
            },
            {
              text: "Passkey kedua, di security key yang disimpan di rumah kakaknya",
              why: "Sama sulitnya di-phishing seperti yang pertama, dan tidak hilang bersama HP-nya",
            },
            {
              text: "Password lama tetap berlaku, tanpa pengaman kedua, buat jaga-jaga",
              why: "Halaman palsu tinggal meminta itu. Seolah passkey-nya tidak pernah ada",
            },
            {
              text: "Link lewat email yang berlaku tiga hari, tanpa pengecekan lain",
              why: "Siapa pun yang membaca email-nya selama itu bisa masuk, dan tidak ada yang memperingatkan Ana",
            },
            {
              text: "Datang ke kantornya sambil membawa paspor",
              why: "Memang makan waktu, tapi yang diminta itu sesuatu yang tidak dimiliki penyerang dari jauh",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: bisakah orang asing dari jauh masuk, tanpa Ana sadari?",
        },
        {
          title: "Jangan sampai dia terkunci",
          prompt:
            "Ana ingin menghapus salah satu passkey-nya. `account.keys` adalah daftarnya, dan `account.codes` adalah sisa kode di kertasnya. Dia barusan membuktikan dirinya. Tulis isi `remove`: kalau itu satu-satunya kunci dan dia tidak punya kode, kembalikan `add another way first`. Kalau tidak, keluarkan `key` dari daftar dan kembalikan `removed`",
          cases: [
            "Budi punya satu kunci dan sisa 8 kode",
            "Siti punya tiga kunci dan menghapus yang di tengah",
          ],
          hints: [
            "Kapan dia akan terkunci? Cuma kalau dua hal terjadi bersamaan",
            "Apakah ini satu-satunya kunci, dan apakah kodenya habis? Kalau tidak, buat daftar baru tanpa kunci ini",
            'Kalau account.keys.length === 1 && account.codes === 0, return "add another way first". Lalu isi account.keys dengan account.keys.filter((k) => k !== key) dan return "removed"',
          ],
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Klinik pindah ke passkey",
      summary: "Pindahkan 8.000 pasien tanpa ada yang terkunci",
      blocks: [
        {
          title: "Setelah halaman palsu itu",
          body: "Bulan lalu 40 pasien sebuah klinik mengetik password mereka di halaman palsu, dan orang asing membaca berkas mereka. Password 40 pasien itu sudah diganti, dan login lamanya sudah diputus. Klinik itu punya 8.000 pasien, ada yang umurnya di atas 80, ada yang cuma punya satu HP tua. Mereka ingin memakai passkey, dan memintamu mengecek login barunya dan merencanakan pindahnya. Situs aslinya clinic.example.",
        },
        {
          title: "Login yang baru",
          prompt:
            "`answer.valid` bilang apakah tanda tangannya benar dan perangkatnya sudah mengecek jari, wajah, atau PIN. `answer.origin` adalah alamat yang ditandatangani browser. Tulis isi `login`: kembalikan `welcome` cuma untuk tanda tangan yang benar, untuk `site` itu sendiri, dengan angka yang diberikan ke browser ini, dan cuma sekali per angka. Selain itu `no`, juga kalau tidak ada angka yang diberikan dan `session.challenge` isinya `undefined`",
          cases: [
            "tanda tangannya milik orang lain",
            "jawabannya dari minggu lalu",
            "tidak ada yang diberi angka",
            "alamat palsunya cuma awalnya atau akhirnya yang mirip alamat klinik",
          ],
          hints: [
            "Empat hal harus benar, dan satu hal harus berubah",
            "Tanda tangannya, alamatnya, angkanya memang ada, dan angkanya sama. Lalu angka yang sudah dipakai harus hilang",
            'Simpan session.challenge di sebuah variabel lalu kosongkan. Lalu return "no" kalau !answer.valid, kalau answer.origin !== site, kalau tadi tidak ada angka, atau kalau answer.challenge berbeda. Setelah itu, return "welcome"',
          ],
        },
        {
          title: "Rencana pertama",
          question:
            "Perusahaan IT klinik itu mengirim sebuah rencana. Mana yang kamu pertahankan, dan mana yang kamu coret?",
          groups: ["Pertahankan", "Coret"],
          items: [
            {
              text: "Setelah login dengan password dan kode, situsnya menawarkan membuat passkey",
              why: "Mereka baru saja membuktikan siapa mereka, dan punya alasan untuk peduli. Belum ada yang dipaksa",
            },
            {
              text: "Klinik mengumpulkan sidik jari di loket, supaya passkey-nya langsung jalan",
              why: "Jari cuma membuka perangkat milik orang itu sendiri. Klinik jadi menyimpan sesuatu yang tidak diperlukan dan tidak bisa diganti",
            },
            {
              text: "Pasien bisa menambah passkey untuk perangkat kedua, dan melihat daftarnya dengan tanggal",
              why: "Satu HP hilang tidak lagi membuat mereka terkunci, dan kunci yang tidak mereka kenal langsung terlihat",
            },
            {
              text: "Passkey hilang? Customer service menambahkan yang baru lewat telepon",
              why: "Orang asing dengan cerita meyakinkan juga bisa menelepon. Halaman palsu berikutnya tinggal menampilkan nomor telepon",
            },
            {
              text: "Yang tidak punya HP mendapat security key dengan PIN, dan dibantu di loket",
              why: "Tidak semua orang punya HP baru, dan mereka juga perlu melihat berkasnya",
            },
            {
              text: "Setiap kali passkey gagal, halamannya kembali meminta password saja",
              why: "Halaman palsu tinggal bilang passkey-nya gagal. Kejadian bulan lalu terulang lagi",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: ini menolong pasien, atau orang yang mengaku sebagai pasien?",
        },
        {
          title: "Kapan password boleh hilang",
          prompt:
            "Untuk tiap pasien, password dimatikan begitu itu aman: dia sudah pernah login dengan passkey, dan punya dua jalan masuk. `keys` menghitung passkey di perangkat yang berbeda, dan masing-masing adalah satu jalan. Punya kode di kertas menambah satu lagi, berapa pun jumlahnya. Tulis isi `ready` supaya mengembalikan `true` atau `false`",
          cases: [
            "seseorang cuma punya kode, sepuluh buah",
            "seseorang punya tiga passkey dan tidak punya kode",
          ],
          hints: [
            "Hitung dulu jalan masuknya. Setelah itu masih ada satu hal yang harus dicek",
            "Mulai dari jumlah kuncinya. Sepuluh kode menambah satu jalan, bukan sepuluh",
            "Mulai ways dari patient.keys, tambah 1 kalau patient.codes > 0, lalu return patient.used && ways >= 2",
          ],
        },
        {
          title: "Password jangan dihapus, buat jaga-jaga",
          question:
            "Semuanya jalan. Direkturnya bilang: bagus, hampir semua orang sudah punya passkey, tapi biarkan password tetap aktif untuk semuanya, buat jaga-jaga. Dan mulai Senin, yang belum punya passkey tidak bisa login lagi. Jelaskan apa yang salah dari kedua hal itu, dan apa yang akan kamu lakukan.",
          sample:
            "Kalau password masih berlaku, halaman palsu bulan lalu tinggal meminta password lagi, dan passkey-nya jadi tidak ada artinya. Jadi password memang harus hilang, tapi tidak serentak untuk semua orang. Ada pasien yang HP-nya tua atau tidak punya HP, dan hari Senin mereka tidak bisa melihat berkasnya. Aku akan melakukannya per orang: begitu seseorang sudah login dengan passkey dan punya passkey kedua atau kode di kertas, password-nya dimatikan. Yang lain diberi security key, dan dibantu di loket sampai bisa.",
        },
      ],
    },
  },
}
