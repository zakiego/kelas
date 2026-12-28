import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const passwords: LessonTexts["paths"]["passwords"] = {
  title: "Password",
  summary: "Cara menyimpannya, dan apa yang menolong saat database dicuri",
  levels: {
    basic: {
      goal: "membuat login yang menjaga password walau database-nya dicuri",
      needs: "JavaScript Dasar, dan apa itu hash",
    },
  },
  lessons: {
    "plain-hash": {
      title: "Hash biasa belum cukup",
      summary: "Password yang sama selalu meninggalkan sidik jari yang sama",
      blocks: [
        {
          title: "Dua orang, satu sidik jari",
          body: "Situs yang teliti tidak pernah menyimpan password-mu, cuma hash-nya, seperti sidik jari. Tapi password yang sama selalu meninggalkan sidik jari yang sama. Jadi saat daftarnya dicuri, pencuri tahu siapa saja yang password-nya sama. Dia juga bisa menyiapkan sidik jari dari password yang populer, lalu tinggal mencocokkan.",
        },
        {
          title: "Siapa yang sama",
          prompt:
            "Password Ana bocor, dan hash-nya ada di `leaked`. Cetak nama semua orang yang sekarang harus mengganti password",
          cases: ["yang bocor password milik Budi dan Dewi"],
          hints: [
            "Password yang sama selalu memberi hash yang sama. Jadi siapa yang hash-nya sama dengan Ana?",
            "Periksa users satu per satu, dan bandingkan hash masing-masing dengan leaked",
            "Di dalam loop for...of untuk users, cetak user.name kalau user.hash === leaked",
          ],
        },
        {
          title: "Tinggal didekripsi",
          question:
            "Seorang pelanggan lupa password. Bosmu bilang: hash itu kan password yang dienkripsi, jadi dekripsi saja lalu kirim lewat email. Apa jawabanmu?",
          options: [
            "Admin bisa melakukannya, dengan kunci milik server",
            "Tidak ada yang bisa, situsnya sendiri pun tidak",
            "Cuma browser milik pelanggan itu yang bisa",
          ],
          why: "Enkripsi memang dibuat supaya bisa dibuka lagi oleh pemegang kuncinya. Hash tidak, jadi situs cuma bisa mengecek tebakan, bukan membaca password-nya",
        },
        {
          title: "Satu daftar untuk semua",
          question:
            "Pencuri punya 40.000 hash biasa hasil curian dan daftar 1.000 password terpopuler. Berapa hash yang harus dia buat untuk mencoba seluruh daftar itu ke semua orang?",
          options: ["1.000", "40.000", "40 juta"],
          why: "Tiap password di daftar punya satu hash, siapa pun pemakainya. Jadi dia cukup meng-hash daftarnya sekali, lalu mencari yang cocok di 40.000 hash itu",
        },
      ],
    },
    salt: {
      title: "Salt untuk setiap orang",
      summary: "Password sama, hash berbeda",
      blocks: [
        {
          title: "Sejumput bumbu acak",
          body: "Dua orang memasak dari resep yang sama, tapi tiap panci diberi sejumput bumbu acak yang berbeda. Rasanya jadi tidak ada yang sama. Untuk password, bumbu itu namanya salt: teks acak yang dibuat situs untuk tiap orang, lalu di-hash bersama password-nya. Salt disimpan di sebelah hash, karena situs memerlukannya lagi setiap kali kamu login.",
        },
        {
          title: "Simpan dengan salt",
          prompt:
            "Ada yang mendaftar. Tulis isi `save` supaya mengembalikan object dengan `name`, `salt`, dan `hash`. Hash-nya dibuat dari salt yang langsung diikuti password. Password-nya sendiri tidak pernah disimpan. Salt sungguhan jauh lebih panjang dari ini",
          cases: ["Siti mendaftar dengan moonlight"],
          hints: [
            "Ada tiga hal di object itu. Dua sudah kamu terima, yang ketiga harus kamu buat",
            "Gabungkan salt dan password dengan +, lalu berikan ke slowHash",
            "Return object berisi name, salt, dan hash: slowHash(salt + password)",
          ],
        },
        {
          title: "Pengecekan saat login",
          prompt:
            "Ana datang lagi dan mengetik password. Tulis isi `login` supaya mengembalikan `welcome` kalau password-nya benar dan `try again` kalau salah",
          cases: [
            "yang login Siti, dengan salt lain",
            "Ana cuma mengetik akhir password-nya, atau tidak mengetik apa-apa",
          ],
          hints: [
            "Hash yang tersimpan tidak bisa dikembalikan. Tapi kamu bisa membuat yang baru dengan cara yang sama, lalu membandingkannya",
            "Apa saja yang dulu masuk ke hash itu? Salt-nya ada di user, sisanya baru saja diketik",
            'Kalau slowHash(user.salt + typed) === user.hash, return "welcome". Setelah itu, return "try again"',
          ],
        },
        {
          title: "Salt-nya ikut dicuri",
          question:
            "Seseorang menyalin seluruh tabel, termasuk salt-nya. Rekan setimmu bilang: berarti salt-nya percuma. Benarkah?",
          options: [
            "Benar, salt cuma berguna selama masih rahasia",
            "Tidak, tanpa password salt itu tidak bisa dibaca",
            "Tidak, sekarang tiap orang harus ditebak satu per satu",
          ],
          why: "Salt bukan rahasia. Gunanya membuat daftar hash yang sudah disiapkan jadi tidak berharga, dan satu tebakan tidak bisa lagi kena dua orang sekaligus",
        },
        {
          title: "Satu salt lebih praktis",
          question:
            "Sebuah situs menempelkan salt acak yang panjang ke semua password, tapi salt-nya itu-itu saja. Apa masalahnya?",
          options: [
            "Orang dengan password yang sama kembali punya hash yang sama",
            "Tidak ada, asalkan salt-nya panjang dan acak",
            "Tidak ada yang bisa login, karena salt-nya tertukar",
          ],
          why: "Satu salt untuk semua berarti tiap password kembali punya satu sidik jari. Pencuri cukup meng-hash daftarnya sekali dengan salt itu, lalu mencobanya ke semua orang",
        },
      ],
    },
    slow: {
      title: "Sengaja dibuat lambat",
      summary: "Tiap tebakan harus ada harganya",
      blocks: [
        {
          title: "Gembok yang tidak buru-buru",
          body: "Bayangkan gembok yang butuh waktu untuk terbuka. Kamu membukanya sekali sehari, jadi hampir tidak terasa. Pencuri dengan semiliar kunci perlu berbulan-bulan. SHA-256, hash yang sudah kamu kenal, dibuat supaya cepat. Bagus untuk file, buruk untuk password. Argon2id adalah hash khusus untuk password: sengaja lambat, dan tiap percobaan juga makan banyak memori.",
        },
        {
          title: "Berapa lama sampai pencuri selesai",
          prompt:
            "Pencuri ingin mencoba daftar berisi `guesses` tebakan ke satu hash curian, dan komputernya sanggup `perSecond` tebakan per detik. Tulis isi `days` supaya mengembalikan berapa hari sampai daftarnya habis. Kedua kecepatannya kira-kira kemampuan satu laptop dengan satu core prosesornya: pertama SHA-256, lalu Argon2id. Pencuri sungguhan punya banyak mesin yang lebih cepat",
          cases: ["pencurinya punya 100 core seperti itu"],
          hints: [
            "Cari dulu berapa detik yang diperlukan. Baru ubah detik jadi hari",
            "Guesses dibagi perSecond hasilnya detik. Sehari ada 24 jam, sejam 60 menit, semenit 60 detik",
            "Return guesses / perSecond, dibagi 60, dibagi 60 lagi, lalu dibagi 24",
          ],
        },
        {
          title: "Yang cepat atau yang lambat",
          question:
            "Sebuah situs foto meng-hash semua ini. Mana yang perlu hash lambat seperti Argon2id?",
          groups: ["Pakai lambat", "Pakai cepat"],
          items: [
            {
              text: "Foto yang diunggah, untuk mencari yang terunggah dua kali",
              why: "Foto tidak perlu ditebak dan bukan rahasia. Situsnya cuma ingin tahu apakah dua file itu sama",
            },
            {
              text: "Password halaman newsletter, padahal di sana tidak ada yang bisa dicuri",
              why: "Orang memakai password yang sama di tempat lain. Yang menemukannya di sini akan mencobanya ke email mereka",
            },
            {
              text: "Token login berisi 64 karakter acak, buatan server",
              why: "Tidak ada komputer yang bisa menebak teks sepanjang dan seacak itu, secepat apa pun. Jadi tidak ada tebakan yang perlu ditahan",
            },
            {
              text: "Password bersama untuk album keluarga, buatan kakek",
              why: "Itu karangan orang, jadi mungkin sudah ada di suatu daftar. Tiap tebakan harus menghabiskan waktu pencuri",
            },
            {
              text: "Backup 50 GB, untuk memastikan semuanya sampai dengan utuh",
              why: "Ini untuk mengecek kerusakan, bukan rahasia. Dan dengan data sebanyak itu, kamu ingin segera selesai",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: apakah ini karangan orang, sehingga bisa ditebak?",
        },
        {
          title: "Library yang mengerjakannya",
          body: "Jangan menulis semua ini sendiri. Library untuk Argon2id membuat salt-nya, menjalankan hash yang lambat, dan memberimu satu baris untuk disimpan. Saat login, kamu berikan baris itu dan yang diketik orangnya, lalu dia menjawab cocok atau tidak. Ini contoh sungguhan, untuk `river candle orbit`.",
          code: "$argon2id$v=19\n$m=19456,t=2,p=1\n$CseD7M5Wt4+6ie+FNyPL/Q\n$LjsxOQAE6SxSjofer8ryfo/UdJkcEpwN9z6WvFYmK10\n\nm=19456 itu memori yang dipakai, dalam KiB\nt=2     itu jumlah putarannya\nSetelah itu salt, lalu hash.\nAslinya semua ini satu baris",
        },
        {
          title: "Kebanyakan isi dalam satu baris",
          question:
            "Rekan setimmu melihat baris itu dan khawatir: pengaturan dan salt-nya ada di sana, bisa dibaca pencuri mana pun. Bagian mana yang harus dibuang?",
          options: [
            "Pengaturannya, karena menunjukkan hash apa yang dipakai",
            "Salt-nya, harusnya ada di database lain",
            "Tidak ada, semuanya diperlukan untuk mengecek",
          ],
          why: "Untuk mengecek login, situs harus menjalankan hash yang sama lagi: salt sama, pengaturan sama. Rahasianya cuma password, dan itu tidak ada di sana",
        },
        {
          title: "Login yang lebih cepat",
          question:
            "Rekan setimmu ingin mengganti Argon2id dengan SHA-256 plus salt: SHA-256 belum pernah dibobol siapa pun, dan login jadi lebih cepat. Apa akibatnya di hari database-nya dicuri, dan apa ruginya hash lambat untuk penggunamu?",
          sample:
            "SHA-256 tidak perlu dibobol. Dengan tabel curian, pencuri tinggal menebak, dan hash yang cepat untuk kita juga cepat untuk dia: jutaan tebakan per detik di satu laptop. Salt memaksanya menebak orang per orang, tapi tidak memperlambat satu tebakan pun. Argon2id yang memperlambatnya. Orang yang login cuma perlu satu hash, jadi buat mereka itu cuma sekejap dan tidak terasa. Password yang sangat populer tetap akan ketemu, jadi aku akan menolaknya saat orang mendaftar.",
        },
      ],
    },
    strong: {
      title: "Apa yang membuatnya kuat",
      summary: "Yang penting panjang, bukan aturan aneh",
      blocks: [
        {
          title: "Trik semua orang",
          body: "Minta huruf besar, angka, dan simbol, dan separuh dunia mengetik `Password1!`. Pencuri juga tahu trik itu. Yang benar-benar menolong: panjang, dan tidak ada di daftar password yang sudah dikenal. NIST, yang aturannya dipakai lembaga pemerintah AS, meminta 15 karakter kalau password satu-satunya pengaman, atau 8 kalau ada pengaman kedua. Aturan soal simbol malah dilarang.",
        },
        {
          title: "Aturan yang menolong",
          prompt:
            "Di sini password adalah satu-satunya pengaman. Tulis isi `check` supaya mengembalikan `too short`, `too common`, atau `ok`. `common.includes(password)` bernilai true kalau password itu ada di daftar",
          cases: [
            "panjangnya pas 15 karakter, huruf kecil semua",
            "kurang satu karakter, dengan huruf besar, angka, dan simbol",
          ],
          hints: [
            "Ada dua alasan untuk menolak, sisanya boleh. Huruf besar dan simbol tidak berpengaruh di sini",
            "Angkanya ada di langkah bacaan. Panjang sebuah teks bisa dilihat dengan .length",
            'Kalau password.length < 15, return "too short". Kalau common.includes(password), return "too common". Setelah itu, return "ok"',
          ],
        },
        {
          title: "Mana yang paling tahan",
          question:
            "Pencuri menebak dengan daftar password bocor, nama, tanggal, dan semua trik umum seperti @ sebagai pengganti a. Mana yang paling lama bertahan?",
          options: [
            "P@ssw0rd!2026",
            "jangkar biola padang selasa",
            "Ana&Budi12081994",
          ],
          why: "Empat kata yang dipilih acak jadi password panjang yang kecil sekali kemungkinannya ada di daftar, dan bisa diingat. Dua lainnya justru isi dari daftar seperti itu",
        },
        {
          title: "Halaman pendaftaran",
          question:
            "Kamu mengambil alih halaman pendaftaran dengan semua aturan ini. Password satu-satunya pengaman. Mana yang tetap dipakai?",
          groups: ["Pertahankan", "Buang"],
          items: [
            {
              text: "Semua orang harus mengganti password tiap 90 hari",
              why: "Orang cuma mengganti angka terakhirnya. Password baru diperlukan saat yang lama mungkin bocor, bukan karena bulannya berganti",
            },
            {
              text: "Halamannya menolak password dari kebocoran yang sudah diketahui, dan menyebutkan alasannya",
              why: "Itu yang pertama dicoba pencuri. Dan tanpa alasannya, orang cuma menambahkan angka 1",
            },
            {
              text: "Tidak bisa paste, supaya orang benar-benar mengetik sendiri",
              why: "Itu menghalangi password manager, padahal password buatannya yang paling kuat",
            },
            {
              text: "Paling banyak 16 karakter, supaya muat di database",
              why: "Panjang hash-nya sama saja, baik password-nya pendek maupun panjang. Batas maksimalnya jangan di bawah 64 karakter",
            },
            {
              text: "Tombol untuk menampilkan apa yang kamu ketik",
              why: "Password panjang gampang salah ketik. Kalau tidak ada yang mengintip, melihatnya itu menolong",
            },
            {
              text: "Spasi boleh, huruf seperti é dan ñ juga boleh",
              why: "Orang jadi bisa merangkai kata dalam bahasanya sendiri. Hasilnya panjang tapi tidak sulit diingat",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: apakah ini mendorong orang ke password yang lebih panjang dan tidak umum, atau ke trik?",
        },
        {
          title: "Bocor di tempat lain",
          question:
            "Password Ana 24 karakter acak. Dia memakainya di tokomu, dan di forum yang menyimpannya sebagai teks biasa. Forum itu dibobol. Bagaimana dengan akunnya di tokomu?",
          options: [
            "Aman, 24 karakter acak tidak bisa ditebak",
            "Terbuka, sampai tokomu memberinya salt baru",
            "Terbuka, pencuri tinggal mengetiknya",
          ],
          why: "Sudah tidak ada yang perlu ditebak. Karena itu tiap situs perlu password sendiri, dan password manager layak dipakai: dia yang mengingat semuanya",
        },
      ],
    },
    reset: {
      title: "Lupa password",
      summary: "Link reset itu password untuk sebentar saja",
      blocks: [
        {
          title: "Kunci cadangan lewat email",
          body: "Link reset adalah kunci cadangan yang datang lewat email. Siapa pun yang memakainya bisa menentukan password baru, jadi selama masih berlaku, nilainya sama dengan password itu sendiri. Karena itu link yang baik panjang dan acak, cepat kedaluwarsa, dan cuma bisa dipakai sekali.",
        },
        {
          title: "Cuma kunci yang masih baru",
          prompt:
            "`change` jalan saat seseorang mengirim password baru lewat link reset. Tulis isinya: kembalikan `ask for a new link` kalau `now` sudah lewat dari `expires` atau link-nya pernah dipakai, dan `saved` kalau semuanya beres. Link yang sudah berhasil tidak boleh berlaku lagi",
          cases: [
            "belum dipakai siapa pun, tapi sudah terlambat",
            "percobaan pertama terlambat, dan link milik orang lain masih berlaku",
          ],
          hints: [
            "Ada dua alasan untuk menolak. Dan kalau diterima, ada yang harus berubah di link-nya",
            "Lihat kedua pemanggilannya: link-nya sama. Dari mana yang kedua tahu soal yang pertama?",
            'Kalau link.used || now > link.expires, return "ask for a new link". Lalu ubah link.used jadi true dan return "saved"',
          ],
        },
        {
          title: "Akunnya tidak ada",
          question:
            "Seseorang mengisi alamat email yang tidak punya akun di sini, lalu menekan Lupa password. Halamannya harus bilang apa?",
          options: [
            "Tidak ada akun dengan alamat ini",
            "Periksa ejaannya dan coba lagi",
            "Kalau akunnya ada, email sedang dikirim",
          ],
          why: "Dua jawaban lain memberi tahu orang asing siapa yang punya akun di sini dan siapa yang tidak. Untuk klinik atau situs kencan, itu saja sudah kebocoran",
        },
        {
          title: "Reset password yang lupa",
          prompt:
            "Ana lupa password dan meminta link reset. Bagian acak di link itu disebut token. Susun langkahnya, dari permintaan sampai password baru. Satu di antaranya adalah kesalahan",
          actors: ["Situs", "Ana"],
          pieces: [
            { text: "Membuat token acak yang panjang" },
            {
              text: "Menyimpan hash dari token itu, beserta waktu kedaluwarsanya",
              early: "Belum ada token yang bisa di-hash",
            },
            {
              text: "Mengirim email ke Ana berisi link dengan token itu",
              early: "Belum ada token yang bisa dimasukkan ke link",
            },
            {
              text: "Membuka link dan mengetik password baru",
              early: "Ana belum punya link. Link itu baru datang lewat email",
            },
            {
              text: "Meng-hash token dari link, lalu mencari hash itu dan waktunya",
              early:
                "Situs butuh dua hal untuk dibandingkan: token dari link Ana, dan hash yang disimpan sebelumnya. Setidaknya salah satunya belum ada",
            },
            {
              text: "Menyimpan hash password baru, dan membuat link tidak bisa dipakai lagi",
              early:
                "Situs belum memeriksa token, jadi siapa pun bisa membuat password baru untuk Ana",
            },
          ],
          extra: [
            {
              text: "Menyimpan token aslinya di database",
              why: "Siapa pun yang bisa membaca database bisa meminta reset password Ana, membaca token di sana, lalu memakainya. Kalau di database cuma ada hash, cara ini tidak berhasil",
            },
          ],
          hint: "Ikuti token-nya: siapa yang membuatnya, siapa yang memegangnya sekarang, dan kapan situs perlu mengenalinya?",
          why: "Link itu sama kuatnya dengan password, jadi situs memperlakukan token seperti password: yang disimpan cuma hash-nya. Hash yang cepat sudah cukup, karena token acak yang panjang tidak bisa ditebak. Pemeriksaannya terjadi sebelum password diganti, dan setelah itu link-nya tidak bisa dipakai lagi",
        },
        {
          title: "Sudah di dalam",
          question:
            "Tadi malam pencuri login ke akun Ana. Pagi ini Ana membuat password baru lewat link reset. Apa lagi yang harus terjadi?",
          options: [
            "Situsnya harus mengeluarkan semua yang sedang login di akun Ana",
            "Tidak ada, password yang dipakai pencuri sudah tidak berlaku",
            "Mulai sekarang Ana harus memakai alamat email lain",
          ],
          why: "Password cuma dicek di pintu, dan pencurinya sudah di dalam. Kabari Ana lewat email juga, siapa tahu bukan dia yang me-reset",
        },
      ],
    },
    tries: {
      title: "Terlalu banyak percobaan",
      summary: "Perlambat tebakan tanpa mengunci pemiliknya",
      blocks: [
        {
          title: "Mengetuk pintu",
          body: "Tanpa database-mu, pencuri cuma bisa menebak di form login, dan di sana kamu bisa menghitung. Jadi hitung percobaan yang salah di tiap akun, dan buat yang berikutnya menunggu sedikit lebih lama. Tapi jangan kunci pintunya selamanya setelah beberapa kali salah. Kedengarannya lebih aman, tapi sebentar lagi kamu lihat siapa yang sebenarnya dirugikan.",
        },
        {
          title: "Makin sering salah, makin lama menunggu",
          prompt:
            "`fails` adalah jumlah percobaan salah berturut-turut di sebuah akun. Kembalikan berapa detik percobaan berikutnya harus menunggu. Tiga yang pertama gratis, tiap percobaan setelahnya menambah 30 detik, dan tidak pernah lebih dari satu jam",
          cases: [
            "belum ada percobaan yang salah",
            "sudah ada 4, lalu 100",
            "waktu tunggunya baru saja mencapai satu jam",
          ],
          hints: [
            "Ada tiga bagian: gratis, bertambah, dan paling lama",
            "Dari 5 percobaan salah, 2 yang dihitung. Dan satu jam itu berapa detik?",
            "Kalau fails <= 3, return 0. Hitung (fails - 3) * 30. Kalau hasilnya lebih dari 3600, return 3600",
          ],
        },
        {
          title: "Terkunci selamanya",
          question:
            "Sebuah toko mengunci akun setelah 5 percobaan salah, sampai dibuka lagi oleh customer service. Apa yang bisa dilakukan orang yang cuma tahu alamat email Ana?",
          options: [
            "Menghalangi Ana masuk ke akunnya, selama yang dia mau",
            "Masuk, begitu akunnya dibuka customer service",
            "Tidak ada, tanpa password Ana",
          ],
          why: "Dia mengetik lima password salah, dan mengulanginya setelah Ana dibantu. Waktu tunggu memang berakhir sendiri, tapi bisa terus dipicu lagi. Jadi reset lewat email harus selalu bisa membukakan akun Ana",
        },
        {
          title: "Masing-masing sekali",
          question:
            "Tadi malam 20.000 akun masing-masing mendapat tepat satu percobaan salah, semuanya dalam satu jam. Penghitung di tiap akun diam saja. Apa yang paling mungkin terjadi?",
          options: [
            "Banyak orang salah ketik dengan cara yang sama",
            "Seseorang mencoba satu password populer ke semua orang",
            "Bukan apa-apa, satu percobaan tidak berbahaya",
          ],
          why: "Kalau satu dari seribu orang memakai password itu, 20 akun terbuka. Jadi hitung juga untuk seluruh situs dan untuk tiap alamat jaringan, dan tolak password populer saat orang mendaftar",
        },
        {
          title: "Apa gunanya batas",
          question:
            "Login dan halaman reset-mu membuat orang menunggu lebih lama setelah tiap percobaan salah. Mana yang jadi lebih lambat karenanya?",
          groups: ["Melambat", "Tidak terpengaruh"],
          items: [
            {
              text: "Sebuah script mencoba 10.000 password populer di akun Ana",
              why: "Setelah beberapa kali salah, tiap percobaan makan waktu. 10.000 percobaan perlu lebih dari setahun",
            },
            {
              text: "Pencuri menebak di rumahnya, dari tabel hash hasil curian",
              why: "Dia tidak pernah datang ke login-mu, jadi tidak ada yang bisa dihitung. Di sana cuma hash dan password kuat yang menolong",
            },
            {
              text: "Password bocor dari situs lain, dan Ana memakainya di sini juga",
              why: "Percobaan pertamanya langsung benar. Penghitung cuma melihat percobaan yang salah",
            },
            {
              text: "Teman lama mencoba nama hewan peliharaan Budi, satu per satu",
              why: "Tidak penting siapa yang menebak atau caranya. Tiap kali meleset, percobaan berikutnya makin lama",
            },
            {
              text: "Ana mengetik password di halaman yang cuma mirip halamanmu",
              why: "Halaman itu bukan milikmu, jadi situsmu tidak melihat apa-apa. Pencuri langsung mendapat password yang benar",
            },
            {
              text: "Seseorang mencoba semua kode mulai dari 000000 di halaman reset",
              why: "Kode pendek bisa ditebak seperti password. Tapi itu bisa sampai sejuta percobaan, dan tiap kali meleset, yang berikutnya makin lama",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: apakah ini butuh banyak percobaan salah di situsmu sendiri?",
        },
      ],
    },
    "second-lock": {
      title: "Pengaman kedua",
      summary: "Kode dari HP-mu, untuk saat password-nya sudah diketahui orang",
      blocks: [
        {
          title: "Dua jam tangan",
          body: "Password yang sudah bocor langsung benar di percobaan pertama. Jadi tambahkan pengaman kedua: kode dari aplikasi di HP-mu. Bayangkan dua mata-mata dengan buku sandi dan jam tangan yang sama. Sejak dipasang, HP dan situs menyimpan rahasia yang sama, lalu masing-masing menggabungkannya dengan waktu saat itu. Jadi kodenya sama, dan berganti tiap 30 detik.",
        },
        {
          title: "Angka yang sama di dua sisi",
          prompt:
            "Waktu dipotong jadi slot 30 detik, dan selama satu slot kodenya tetap sama. `now` dalam detik. Kembalikan nomor slot-nya, mulai dari 0. `Math.floor` membulatkan ke bawah",
          cases: ["slot-nya baru saja habis", "jamnya baru mulai"],
          hints: [
            "Berapa slot 30 detik yang utuh di dalam now?",
            "Bagi now dengan 30. Untuk situsnya hasilnya 2.63, padahal nomor slot itu bilangan bulat",
            "Return Math.floor dari now / 30",
          ],
        },
        {
          title: "Di pesawat",
          question:
            "HP Ana tidak punya koneksi sama sekali. Dia membuka aplikasinya, karena mau login di laptop. Apa yang muncul?",
          options: [
            "Tidak ada, aplikasinya harus minta kode ke situsnya",
            "Kode yang benar, aplikasinya cuma perlu rahasianya dan waktu",
            "Kode terakhir dari sebelumnya, dan itu sudah terlalu lama",
          ],
          why: "HP dan situs menghitungnya sendiri-sendiri. Jadi siapa pun yang mendapat rahasianya juga punya kodenya. Dan simpan kode cadangan dari situsnya, untuk saat HP-mu hilang",
        },
        {
          title: "Tiruan yang sangat mirip",
          question:
            "Ana sampai di halaman yang persis seperti banknya. Dia mengetik password dan kodenya. Halaman itu langsung meneruskan keduanya ke bank yang asli. Apakah pengaman kedua menyelamatkannya?",
          options: [
            "Ya, kodenya cuma berlaku sekali",
            "Tidak, sekarang pencuri tahu rahasia di aplikasinya",
            "Tidak, pencuri memakai kodenya sebelum kedaluwarsa",
          ],
          why: "Kode menunjukkan bahwa dia diketik tepat waktu, bukan di halaman mana. Pengaman ini tetap menghentikan orang yang cuma punya password. Yang juga bisa menghentikan halaman palsu namanya passkey",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Login paduan suara",
      summary: "Periksa login buatan sendiri sebelum dibuka",
      blocks: [
        {
          title: "Hasil kerja semalam",
          body: "Paduan suara dengan 300 penyanyi menaruh lagu-lagunya di internet, di balik login. Salah satu penyanyi membuatnya dalam semalam, dan memintamu memeriksanya sebelum hari Minggu. Password satu-satunya pengaman di sana. Ada bagian yang sudah baik, ada yang bisa merugikan orang. Kamu yang mencari tahu mana yang mana.",
        },
        {
          title: "Apa yang disimpan",
          prompt:
            "Sekarang password disimpan apa adanya. Tulis isi `signUp`: kembalikan `too short` kalau jumlah karakternya kurang dari yang diminta NIST tanpa pengaman kedua, dan kalau tidak, kembalikan object dengan `name`, `salt`, dan `hash`. Di dalam hash, salt-nya di depan. Daftar password yang sudah dikenal ditambahkan orang lain nanti",
          cases: [
            "panjang password Siti pas di batasnya",
            "password-nya kurang satu karakter",
          ],
          hints: [
            "Putuskan dulu apakah password-nya cukup baik. Baru buat yang akan masuk ke database",
            "Berapa karakter yang diperlukan kalau tidak ada pengaman kedua? Dan apa yang ikut di-hash selain password?",
            'Kalau password.length < 15, return "too short". Lalu return object berisi name, salt, dan hash: slowHash(salt + password)',
          ],
        },
        {
          title: "Sisanya",
          question:
            "Ini hal lain yang kamu temukan. Mana yang harus diubah sebelum hari Minggu?",
          groups: ["Ubah", "Biarkan"],
          items: [
            {
              text: "Salt-nya ada di tabel yang sama dengan hash-nya",
              why: "Di sanalah salt diperlukan saat mengecek login. Salt bukan rahasia, gunanya cuma membuat tiap hash berbeda",
            },
            {
              text: "Setelah 5 percobaan salah, akun terkunci sampai ketua paduan suara membukanya",
              why: "Siapa pun yang tahu alamat email penyanyi bisa menghalanginya masuk. Waktu tunggu yang bertambah, ditambah reset lewat email yang tetap jalan, sudah cukup",
            },
            {
              text: "Link reset cuma bisa dipakai sekali, tapi tidak pernah kedaluwarsa",
              why: "Tiap email lama dengan link yang belum dipakai tetap jadi kunci cadangan, juga untuk orang yang masuk ke email itu tahun depan",
            },
            {
              text: "Siapa saja bisa meminta reset password seorang penyanyi, paling banyak tiga kali sejam",
              why: "Link-nya cuma dikirim ke email penyanyi itu sendiri, jadi yang meminta tidak melihat apa-apa. Dan batasnya mencegah email-nya kebanjiran",
            },
            {
              text: 'Untuk alamat yang tidak dikenal, halaman Lupa password menjawab "Maaf, kamu bukan anggota kami"',
              why: "Orang asing jadi tahu siapa yang anggota dan siapa yang bukan. Jawabannya harus sama untuk semua alamat",
            },
            {
              text: "Password seorang penyanyi berisi 40 huruf kecil dan spasi, tanpa angka atau huruf besar",
              why: "Yang penting panjangnya, dan ini lebih dari cukup. Aturan soal simbol cuma mendorong orang ke trik yang itu-itu saja",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: siapa yang bisa berbuat jahat dengannya, dan kepada siapa?",
        },
        {
          title: "Kode reset",
          prompt:
            "Penyanyi juga bisa mendapat kode enam angka lewat email. Tulis isi `use`. Kalau `now` sudah lewat dari `expires`, atau sudah ada 5 percobaan salah, kembalikan `ask for a new code`. Kode yang benar menghasilkan `saved`. Yang salah dihitung di `fails` dan menghasilkan `wrong code`. Sisanya sudah beres: kode yang terpakai dibuang, yang disimpan cuma hash-nya, dan kode baru tidak memberi jatah percobaan baru",
          cases: [
            "percobaan pertama salah dan yang kedua benar",
            "kodenya benar, tapi terlambat",
          ],
          hints: [
            "Bahkan sebelum melihat kodenya, ada dua alasan untuk berhenti",
            "Contohnya mulai dengan 4 percobaan salah. Yang kelima juga salah, jadi setelah itu kode yang benar pun sudah terlambat",
            'Kalau now > reset.expires || reset.fails >= 5, berhenti. Kalau typed === reset.code, return "saved". Selain itu tambah reset.fails dengan 1 dan return "wrong code"',
          ],
        },
        {
          title: "Backup yang terbuka",
          question:
            "Hari Sabtu kamu tahu bahwa backup situs lama paduan suara ini terbuka untuk semua orang selama berminggu-minggu: nama, salt, dan hash SHA-256 yang sudah diberi salt. Penyanyi yang membuatnya bilang: tenang, sudah di-hash dan diberi salt. Apa yang keliru, dan apa yang harus terjadi sekarang, di situs ini dan untuk 300 anggotanya?",
          sample:
            "Salt cuma memaksa pencuri menebak orang per orang. SHA-256 begitu cepat sehingga dia tetap bisa mencoba jutaan password per detik, jadi semua password yang pendek atau populer akan ketemu. Aku akan menutup akses ke backup itu, menonaktifkan semua password lama supaya semua orang membuat yang baru, dan menyimpan yang baru dengan Argon2id. Dan kalau password lamanya dipakai di tempat lain, misalnya email, itu yang harus diganti lebih dulu, karena di sanalah pencuri mencobanya berikutnya.",
        },
      ],
    },
  },
}
