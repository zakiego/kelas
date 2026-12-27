import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const passkeys: LessonTexts["paths"]["passkeys"] = {
  title: "Passkey",
  summary:
    "Login yang tidak bisa dicuri halaman palsu, dan cara mengajak orang pindah",
  levels: {
    intermediate: {
      goal: "menjelaskan kenapa passkey tahan phishing, dan merencanakan pindahnya",
      needs: "Auth Menengah",
    },
  },
  lessons: {
    "two-keys": {
      title: "Dua kunci",
      summary: "Yang satu menandatangani, yang satu cuma bisa mengecek",
      blocks: [
        {
          title: "Cap dan gambarnya",
          body: "Dengan password, kamu dan situsnya berbagi satu rahasia, dan dua-duanya bisa kecolongan. Passkey adalah sepasang kunci. Private key itu seperti cap yang tetap dipegang Ana, di HP atau password manager-nya. Public key itu gambar dari bekas cap tadi, dan cuma itu yang didapat situsnya. Dengan gambar itu kamu bisa mengecek bekas cap, tapi tidak bisa membuatnya.",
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
              text: "Public key mana milik pelanggan yang mana",
              why: "Tanpa daftar itu tidak ada yang tahu ini login siapa. Isinya siapa yang dicek, bukan cara menandatangani",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: bisakah orang login sebagai Ana dengan ini? Kalau bisa, orang lain tidak boleh punya",
        },
        {
          title: "Tempat yang aman",
          question:
            "Sebuah toko bersiap memakai passkey. Pemiliknya bertanya: semua sidik jari itu kita simpan di mana supaya aman?",
          options: [
            "Tidak di mana-mana, toko tidak pernah melihatnya",
            "Di tabel sendiri, di-hash dengan salt",
            "Di sebelah public key, tapi dienkripsi",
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
            "Dia tidak punya apa-apa untuk login, dan tidak ada yang layak ditebak",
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
          code: '// di browser\nnavigator.credentials.get({\n  publicKey: {\n    challenge, // dari server\n    rpId: "bank.example",\n  },\n})',
        },
        {
          title: "Ini angka hari ini atau bukan",
          prompt:
            "`session.challenge` adalah angka yang barusan diberikan bank ke browser ini. `answer.challenge` adalah angka yang ditandatangani, dan `answer.valid` bilang apakah tanda tangannya milik Ana. Tulis isi `check`: kembalikan `welcome` atau `no`. Tiap angka berlaku sekali, dan tanpa angka tidak pernah berlaku",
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
          title: "Hemat satu langkah",
          question:
            "Rekan setimmu ingin melewati angkanya: HP cukup menandatangani nama Ana dan bank mengeceknya. Apa masalahnya?",
          options: [
            "Yang menyalin satu jawaban bisa memakainya sejak itu",
            "Bank tidak bisa mengecek tanda tangan tanpa angka",
            "Private key-nya ikut terkirim bersama namanya",
          ],
          why: "Tanda tangannya tetap benar, hari ini dan tahun depan. Angka acak itulah yang mengikatnya ke satu login ini",
        },
        {
          title: "Selalu baru",
          question:
            "Enam angka dari aplikasi di HP Ana juga berganti tiap 30 detik. Database bank dicuri. Kenapa enam angka itu lebih rugi daripada passkey?",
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
      summary: "Ana bisa tertipu, browser-nya tidak",
      blocks: [
        {
          title: "Tiruan bank",
          body: "Halaman palsu bisa persis sama dengan halaman bank, dan memang ada yang tertipu. Tapi sebuah passkey terikat ke satu nama, misalnya `bank.example`. Browser melihat alamatnya, bukan halamannya, dan cuma menawarkan kunci untuk alamat itu. Di `bank-login.example` tidak ada satu pun. Jadi tidak ada yang bisa Ana serahkan, bahkan kalau dia mau.",
        },
        {
          title: "Aturan browser",
          prompt:
            "Passkey untuk `bank.example` berlaku di sana, dan di alamat yang berakhir dengan nama itu setelah sebuah titik, seperti `login.bank.example`. Tulis isi `works`: kembalikan `yes` atau `no`. `host` adalah tempat Ana sekarang, `name` adalah nama pemilik kuncinya",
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
            "Halaman palsunya gesit: dia meminta angka ke bank yang asli lalu langsung menunjukkannya ke browser Ana. Dengan kode dari aplikasi, trik ini berhasil. Bagaimana dengan passkey-nya?",
          options: [
            "Berhasil juga, karena angkanya memang dari bank",
            "Gagal, karena browser tidak menandatangani apa pun untuk alamat itu",
            "Gagal, karena angkanya sudah kedaluwarsa setelah satu detik",
          ],
          why: "Angkanya asli, alamatnya tidak. Kode bisa diketik di mana saja, passkey tidak. Alamatnya juga ikut ditandatangani, jadi bank bisa mengeceknya sekali lagi",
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
              text: "Halaman tiruan itu meminta password saja",
              why: "Penyerang memilih pintu yang paling lemah. Selama password membuka akunnya, password itu bisa diketik di halaman mana pun",
            },
            {
              text: "Pencuri membaca tabel public key milik bank",
              why: "Public key cuma untuk mengecek. Tidak ada yang bisa menandatangani dengannya",
            },
            {
              text: "Script jahat di halaman bank sendiri mengirim uang saat Ana sedang login",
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
            "Melihat alamatnya, huruf demi huruf",
          ],
          why: "Bisa jadi ini laptop baru, tapi bisa juga halaman ini bukan milik bank. Browser yang tidak bisa ditipu, jadi dengarkan dia",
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
            "`minutes` adalah berapa menit yang lalu Ana terakhir membuktikan dirinya. Kalau lebih dari 5, kembalikan `prove it first` dan jangan ubah apa pun. Kalau tidak, masukkan `key` ke `account.keys`, masukkan `a passkey was added` ke `account.mails`, lalu kembalikan `added`",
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
            "Ya, passkey itu cuma berlaku di laptop Ana",
          ],
          why: "Passkey adalah jalan login tersendiri, di samping password. Ana harus menghapusnya dari daftar kunci di akunnya, dan dia baru akan melihat ke sana kalau ada email yang memberi tahu",
        },
        {
          title: "Dua orang, satu halaman",
          question:
            "Daftar passkey Ana berisi: passkey 1, passkey 2, passkey 3. Salah satunya bukan miliknya. Apa yang paling menolong dia?",
          options: [
            "Nama, tanggal ditambahkan, dan kapan terakhir dipakai",
            "Public key-nya, supaya bisa dia bandingkan",
            "Batas satu passkey untuk tiap akun",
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
            "Meminta reset ke 30 situs itu satu per satu",
            "Login lagi ke akunnya di pembuat HP itu",
            "Menempelkan jari di HP baru, kuncinya berasal dari situ",
          ],
          why: "Kuncinya kembali bersama akun itu. Jadi sekarang itulah akunnya yang paling penting, dan perlu pengaman yang kuat juga",
        },
        {
          title: "Jalan masuk cadangan",
          question:
            "Sebuah situs memakai passkey untuk login. Jalan cadangan mana yang membuatnya tetap berguna, dan mana yang akan didatangi penyerang?",
          groups: ["Cadangan baik", "Titik lemah"],
          items: [
            {
              text: "Sepuluh kode acak di kertas, diberikan saat mendaftar, masing-masing berlaku sekali",
              why: "Tidak ada yang bisa menebaknya, dan kertasnya ada di laci rumah. Dia cuma perlu ingat tempatnya",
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
              text: "Email berisi link yang berlaku tiga hari, dan cuma itu",
              why: "Siapa pun yang membaca email-nya selama itu bisa masuk, dan tidak ada yang memperingatkan Ana",
            },
            {
              text: "Datang ke kantornya sambil membawa paspor",
              why: "Memang makan waktu, tapi yang diminta itu sesuatu yang tidak dimiliki penyerang dari jauh",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: bisakah orang asing dari jauh melakukannya, dengan yang bisa dia temukan atau dia tipu dari Ana?",
        },
        {
          title: "Jangan sampai dia terkunci",
          prompt:
            "Ana ingin menghapus salah satu passkey-nya. `account.keys` adalah daftarnya, dan `account.codes` adalah sisa kode pemulihannya. Tulis isi `remove`: kalau itu kunci terakhirnya dan dia tidak punya kode, kembalikan `add another way first`. Kalau tidak, keluarkan `key` dari daftar dan kembalikan `removed`",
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
          body: "Bulan lalu 40 pasien sebuah klinik mengetik password mereka di halaman palsu, dan orang asing membaca berkas mereka. Klinik itu punya 8.000 pasien, ada yang umurnya di atas 80, ada yang cuma punya satu HP tua. Mereka ingin memakai passkey, dan memintamu mengecek login barunya dan merencanakan pindahnya. Situs aslinya clinic.example.",
        },
        {
          title: "Login yang baru",
          prompt:
            "`answer.valid` bilang apakah tanda tangannya benar, dan `answer.origin` adalah alamat yang ditandatangani browser. Tulis isi `login`: kembalikan `welcome` cuma untuk tanda tangan yang benar, untuk `site` itu sendiri, dengan angka yang diberikan ke browser ini, dan cuma sekali per angka. Selain itu `no`",
          cases: [
            "tanda tangannya milik orang lain",
            "jawabannya dari minggu lalu",
            "tidak ada yang diberi angka",
          ],
          hints: [
            "Empat hal harus benar, dan satu hal harus berubah",
            "Tanda tangannya, alamatnya, angkanya memang ada, dan angkanya sama. Lalu angka yang sudah dipakai harus hilang",
            'Return "no" kalau !answer.valid, kalau answer.origin !== site, kalau tidak ada session.challenge, atau kalau answer.challenge berbeda. Lalu kosongkan session.challenge dan return "welcome"',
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
              text: "Lupa passkey? Customer service langsung membuatkannya lewat telepon",
              why: "Orang asing dengan cerita meyakinkan juga bisa menelepon. Halaman palsu berikutnya tinggal menampilkan nomor telepon",
            },
            {
              text: "Yang tidak punya HP mendapat sepuluh kode di kertas, atau security key",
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
            "Untuk tiap pasien, password dimatikan begitu itu aman: dia sudah pernah login dengan passkey, dan punya dua jalan masuk. Tiap passkey adalah satu jalan, dan punya kode pemulihan menambah satu lagi, berapa pun jumlah kodenya. Tulis isi `ready` supaya mengembalikan `true` atau `false`",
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
            "Semuanya jalan. Direkturnya bilang: bagus, semua orang sudah punya passkey, tapi biarkan password tetap menyala untuk semuanya, buat jaga-jaga. Dan mulai Senin, yang belum punya passkey tidak bisa login lagi. Jelaskan apa yang salah dari kedua hal itu, dan apa yang akan kamu lakukan.",
          sample:
            "Kalau password masih berlaku, halaman palsu bulan lalu tinggal meminta password lagi, dan passkey-nya jadi tidak ada artinya. Jadi password memang harus hilang, tapi tidak serentak untuk semua orang. Ada pasien yang HP-nya tua atau tidak punya HP, dan hari Senin mereka tidak bisa melihat berkasnya. Aku akan melakukannya per orang: begitu seseorang sudah login dengan passkey dan punya passkey kedua atau kode di kertas, password-nya dimatikan. Yang lain dibantu di loket, dan diberi security key atau kode.",
        },
      ],
    },
  },
}
