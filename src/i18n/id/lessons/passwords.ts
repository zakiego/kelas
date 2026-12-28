import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const passwords: LessonTexts["paths"]["passwords"] = {
  title: "Password",
  summary:
    "Menyimpan password dengan aman, dan membatasi kerugiannya kalau database-nya dicuri",
  levels: {
    basic: {
      goal: "membuat login yang tetap menjaga password walau database-nya dicuri",
      needs: "JavaScript Dasar, dan apa itu hash",
    },
  },
  lessons: {
    "plain-hash": {
      title: "Hash biasa belum cukup",
      summary: "Lihat apa yang bisa diketahui pencuri dari daftar hash biasa",
      blocks: [
        {
          title: "Password yang sama menghasilkan hash yang sama",
          body: "Situs web seharusnya tidak menyimpan password-mu. Yang disimpan cuma hash-nya, dan hash tidak bisa dikembalikan jadi password. Waktu kamu login, situsnya meng-hash yang kamu ketik, lalu membandingkan kedua hash itu.\n\nHash biasa dibuat dari password saja, jadi password yang sama selalu menghasilkan hash yang sama. Ini memudahkan pencuri yang mendapat daftarnya. Dia bisa melihat siapa saja yang password-nya sama. Dia juga bisa meng-hash password populer lebih dulu, lalu mencari hash itu di daftar curiannya. Kalau ada yang cocok, dia tahu password-nya.\n\nDi gambar ini, setiap sidik jari adalah satu hash. Tiga kartu paling bawah adalah password populer yang sudah di-hash pencuri sebelumnya.",
        },
        {
          title: "Cari semua yang password-nya ikut bocor",
          prompt:
            "Password Ana bocor, dan hash-nya ada di `leaked`. Cetak nama semua orang yang sekarang harus mengganti password, satu nama per baris",
          cases: ["yang bocor adalah password Budi dan Dewi"],
          hints: [
            "Password yang sama selalu menghasilkan hash yang sama. Jadi hash siapa yang sama dengan hash Ana?",
            "Periksa users satu per satu, dan bandingkan hash masing-masing dengan leaked",
            "Di dalam loop for...of untuk users, cetak user.name kalau user.hash === leaked",
          ],
        },
        {
          title: "Bisakah situs mengirim password lamamu?",
          question:
            "Seorang pelanggan lupa password. Bosmu bilang: hash itu kan password yang dienkripsi, jadi dekripsi saja lalu kirim lewat email. Apa jawabanmu?",
          options: [
            "Admin bisa melakukannya, dengan kunci milik server",
            "Tidak ada yang bisa, situsnya sendiri pun tidak",
            "Cuma browser milik pelanggan itu yang bisa",
          ],
          why: "Enkripsi memang dibuat supaya bisa dibuka lagi: siapa pun yang punya kuncinya bisa mendapat teks aslinya. Hash tidak punya kunci dan tidak bisa dikembalikan. Situsnya cuma bisa meng-hash sebuah tebakan dan membandingkan hasilnya. Jadi pelanggan itu harus membuat password baru",
        },
        {
          title: "Berapa hash yang harus dibuat pencuri",
          question:
            "Pencuri punya 40.000 hash biasa hasil curian dan daftar 1.000 password terpopuler. Dia mau mencoba seluruh daftar itu ke semua orang. Berapa hash yang harus dia buat?",
          options: ["1.000", "40.000", "40 juta"],
          why: "Hash biasa cuma bergantung pada password-nya, siapa pun pemakainya. Jadi pencuri cukup meng-hash 1.000 password itu satu kali, lalu membandingkannya dengan semua 40.000 hash curian. Dia tidak perlu membuat hash baru untuk setiap orang, jadi bukan 1.000 × 40.000 = 40 juta",
        },
      ],
    },
    salt: {
      title: "Beri setiap orang salt sendiri",
      summary: "Membuat hash-nya berbeda, walau password-nya sama",
      blocks: [
        {
          title: "Salt membuat setiap hash berbeda",
          body: "Salt adalah teks acak yang dibuat situs untuk setiap orang. Salt itu ditaruh di depan password, lalu keduanya di-hash bersama. Ana dan Siti sama-sama memilih `sunflower`, tapi salt Ana `k3v9` dan salt Siti `p7qz`. Jadi yang di-hash adalah `k3v9sunflower` dan `p7qzsunflower`, dan hasilnya dua hash yang berbeda.\n\nDaftar hash yang sudah disiapkan pencuri sekarang tidak berguna, karena dibuat tanpa salt ini.\n\nSalt disimpan di sebelah hash, karena situsnya butuh salt yang sama lagi setiap kali orangnya login. Di gambar ini, setiap wadah garam adalah salt milik satu orang. Salt sungguhan jauh lebih panjang dari empat karakter.",
        },
        {
          title: "Simpan pengguna baru dengan salt",
          prompt:
            "Ada yang mendaftar. Tulis isi `save`: kembalikan object dengan `name`, `salt`, dan `hash`. Hash-nya dibuat dari salt yang langsung diikuti password, dan `slowHash` meng-hash sebuah teks. Password-nya sendiri jangan disimpan",
          cases: ["Siti mendaftar dengan moonlight"],
          hints: [
            "Object-nya punya tiga field. Dua nilainya sudah diterima function ini, dan yang ketiga harus kamu buat",
            "Gabungkan salt dan password dengan +, lalu berikan hasilnya ke slowHash",
            "Return object berisi name, salt, dan hash: slowHash(salt + password)",
          ],
        },
        {
          title: "Cek password saat login",
          prompt:
            "Ana datang lagi dan mengetik password. `user` adalah data Ana yang disimpan situsnya, dan `typed` adalah yang dia ketik. Tulis isi `login`: kembalikan `welcome` kalau password-nya benar, dan `try again` kalau salah",
          cases: [
            "yang login Siti, dengan salt lain",
            "Ana cuma mengetik akhir password-nya, atau tidak mengetik apa-apa",
          ],
          hints: [
            "Hash yang tersimpan tidak bisa dikembalikan jadi password. Tapi kamu bisa membuat hash baru dengan cara yang sama, lalu membandingkan keduanya",
            "Dua teks apa yang dulu dipakai untuk membuat hash itu? Yang satu masih tersimpan di user, dan yang satu lagi baru saja diketik",
            'Kalau slowHash(user.salt + typed) === user.hash, return "welcome". Setelah itu, return "try again"',
          ],
        },
        {
          title: "Apakah salt yang dicuri masih berguna?",
          question:
            "Seseorang menyalin seluruh tabel pengguna, termasuk salt-nya. Rekan setimmu bilang: berarti salt-nya percuma. Benarkah?",
          options: [
            "Benar, salt cuma berguna selama masih rahasia",
            "Tidak, tanpa password salt itu tidak bisa dibaca",
            "Tidak, sekarang tiap orang harus ditebak satu per satu",
          ],
          why: "Salt tidak harus rahasia. Daftar hash yang disiapkan sebelumnya tetap tidak cocok, karena dibuat tanpa salt ini. Lalu setiap hash yang sekarang dibuat pencuri berisi salt milik satu orang, jadi satu tebakan tidak bisa cocok dengan dua orang sekaligus",
        },
        {
          title: "Satu salt untuk seluruh situs",
          question:
            "Sebuah situs menaruh salt acak yang panjang di depan setiap password, tapi salt-nya sama untuk semua orang. Apa masalahnya?",
          options: [
            "Orang dengan password yang sama kembali punya hash yang sama",
            "Tidak ada, asalkan salt-nya panjang dan acak",
            "Tidak ada yang bisa login, karena salt-nya tertukar",
          ],
          why: "Kalau salt-nya sama untuk semua orang, password yang sama kembali menghasilkan hash yang sama. Pencuri menambahkan salt itu ke setiap password di daftarnya, meng-hash daftarnya satu kali, lalu membandingkannya dengan semua orang. Jadi setiap orang perlu salt sendiri, sepanjang apa pun salt-nya",
        },
      ],
    },
    slow: {
      title: "Kenapa hash untuk password dibuat lambat",
      summary:
        "Lihat berapa lama pencuri menebak dengan hash cepat dan hash lambat",
      blocks: [
        {
          title: "Hash yang lambat membuat menebak jadi mahal",
          body: "Pencuri yang punya hash dan salt-nya tetap bisa menebak. Dia meng-hash sebuah password dengan salt itu, membandingkan hasilnya dengan hash curian, lalu lanjut ke tebakan berikutnya. Berapa banyak yang bisa dia coba tergantung pada secepat apa hash-nya.\n\nSHA-256 dibuat supaya cepat. Itu bagus untuk mengecek file, tapi pencuri jadi bisa mencoba jutaan password per detik.\n\nArgon2id dibuat khusus untuk password. Hash ini sengaja lambat, dan setiap percobaan juga butuh banyak memori. Kamu cuma menunggu sebentar, karena waktu kamu login situsnya cukup membuat satu hash. Pencuri harus menunggu lagi untuk setiap tebakan.\n\nDi gambar ini, setiap gembok adalah satu jenis hash, dan setiap kunci adalah satu tebakan.",
        },
        {
          title: "Hitung berapa lama menebaknya",
          prompt:
            "Pencuri mau mencoba daftar berisi `guesses` tebakan ke satu hash curian, dan komputernya mencoba `perSecond` tebakan per detik. Tulis isi `days`: kembalikan berapa hari sampai seluruh daftarnya dicoba. Kedua kecepatan itu kira-kira kemampuan satu core di laptop, pertama dengan SHA-256, lalu dengan Argon2id. Pencuri sungguhan punya banyak mesin yang lebih cepat",
          cases: ["pencurinya punya 100 core seperti itu"],
          hints: [
            "Cari dulu berapa detik yang dibutuhkan daftarnya. Setelah itu ubah detiknya jadi hari",
            "Guesses dibagi perSecond hasilnya detik. Satu menit itu 60 detik, satu jam 60 menit, dan satu hari 24 jam",
            "Return guesses / perSecond, dibagi 60, dibagi 60 lagi, lalu dibagi 24",
          ],
        },
        {
          title: "Data mana yang perlu hash lambat",
          question:
            "Sebuah situs foto meng-hash semua ini. Mana yang perlu hash lambat seperti Argon2id?",
          groups: ["Hash lambat", "Hash cepat"],
          items: [
            {
              text: "Foto yang diunggah, untuk mencari yang terunggah dua kali",
              why: "Foto bukan rahasia yang harus ditebak orang. Situsnya cuma ingin tahu apakah dua file itu sama",
            },
            {
              text: "Password halaman newsletter, padahal di sana tidak ada hal lain yang bisa dicuri",
              why: "Banyak orang memakai password yang sama di tempat lain. Pencuri yang menemukannya di sini akan mencobanya ke email mereka",
            },
            {
              text: "Token login berisi 64 karakter acak, buatan server",
              why: "Tidak ada yang bisa menebak teks sepanjang dan seacak itu, sekencang apa pun komputernya. Jadi tebakannya tidak perlu dipersulit",
            },
            {
              text: "Password album keluarga, buatan kakek",
              why: "Password ini buatan orang, jadi mungkin ada di daftar password populer. Setiap tebakan harus menghabiskan waktu pencuri",
            },
            {
              text: "Backup 50 GB, untuk memastikan tidak ada bagian yang rusak di jalan",
              why: "Pengecekan ini mencari kerusakan, bukan menjaga rahasia. Datanya juga sebanyak itu, jadi kamu tidak mau menunggu lebih lama dari yang perlu",
            },
          ],
          hint: "Tanyakan ini untuk setiap kartu: apakah ini buatan orang, sehingga bisa ditebak?",
        },
        {
          title: "Library yang mengerjakan hash-nya untukmu",
          table: {
            caption: "Bagian-bagian dari baris yang disimpan",
            head: ["Bagian", "Artinya"],
            rows: [
              ["`$argon2id$v=19`", "Nama hash dan versinya"],
              ["`m=19456`", "Memori yang dipakai, dalam KiB"],
              ["`t=2`", "Berapa kali seluruh memori itu diproses"],
              ["`p=1`", "Berapa bagian kerjanya yang bisa jalan bersamaan"],
              ["`$CseD7M…`", "Salt"],
              ["`$LjsxOQ…`", "Hash"],
            ],
          },
          body: "Di situs sungguhan, kamu tidak menulis kode ini sendiri. Kamu memakai library untuk Argon2id. Waktu ada yang mendaftar, library itu membuat salt, menjalankan hash yang lambat, dan memberimu satu baris teks untuk disimpan. Waktu login, kamu memberikan baris itu dan yang diketik orangnya, lalu library-nya memberi tahu apakah keduanya cocok.\n\nDi bawah ini baris sungguhan untuk password `river candle orbit`. Aslinya satu baris, dan di sini dipotong jadi empat supaya muat di layar. Tabelnya menjelaskan setiap bagian. Pengaturan `m`, `t`, dan `p` menentukan selambat apa hash-nya.",
          code: "$argon2id$v=19\n$m=19456,t=2,p=1\n$CseD7M5Wt4+6ie+FNyPL/Q\n$LjsxOQAE6SxSjofer8ryfo/UdJkcEpwN9z6WvFYmK10",
        },
        {
          title: "Yang bisa dibaca pencuri di baris itu",
          question:
            "Rekan setimmu melihat baris yang disimpan itu dan khawatir: pencuri bisa membaca pengaturan dan salt-nya. Bagian mana yang harus dibuang?",
          options: [
            "Pengaturannya, karena menunjukkan hash apa yang dipakai",
            "Salt-nya, karena harusnya ada di database lain",
            "Tidak ada, karena semuanya diperlukan untuk mengecek",
          ],
          why: "Waktu login, situsnya harus membuat hash yang sama lagi, dan untuk itu perlu salt dan pengaturan yang sama. Keduanya tidak harus rahasia. Yang rahasia cuma password-nya, dan itu tidak ada di baris tersebut",
        },
        {
          title: "Perlukah login memakai hash yang lebih cepat?",
          question:
            "Rekan setimmu mau mengganti Argon2id dengan SHA-256 plus salt. Katanya SHA-256 belum pernah dibobol siapa pun, dan login jadi lebih cepat. Apa yang terjadi kalau database-nya dicuri? Lalu seberapa besar ruginya hash lambat untuk penggunamu?",
          sample:
            "Pencuri tidak perlu membobol SHA-256. Dengan tabel curian dia tinggal menebak, dan hash yang cepat untuk kita juga cepat untuk dia: jutaan percobaan per detik di satu laptop. Karena ada salt, dia harus menebak orang per orang, tapi setiap tebakannya tetap secepat itu. Argon2id membuat setiap tebakan jadi lambat. Orang yang login cuma perlu satu hash, jadi dia menunggu kurang dari sedetik dan hampir tidak terasa. Password yang sangat populer tetap akan ketemu, jadi aku akan menolaknya waktu orang mendaftar.",
        },
      ],
    },
    strong: {
      title: "Apa yang membuat password kuat",
      summary:
        "Aturan pendaftaran mana yang membantu, dan mana yang cuma merepotkan",
      blocks: [
        {
          title: "Panjangnya lebih membantu daripada simbol",
          body: "Banyak situs meminta huruf besar, angka, dan simbol. Akhirnya banyak orang melakukan hal yang sama dan mengetik sesuatu seperti `Password1!`. Pencuri tahu ini, jadi password seperti itu dicoba lebih dulu.\n\nAda dua hal lain yang memang membantu. Password yang panjang lebih sulit ditebak, karena kemungkinan yang harus dicoba jauh lebih banyak. Lalu password-nya jangan ada di daftar password yang sudah dikenal, karena pencuri mulai dari daftar itu.\n\nNIST membuat aturan untuk lembaga pemerintah AS. Aturannya: paling sedikit 15 karakter kalau password adalah satu-satunya pengaman akun. Kalau ada pengaman kedua, misalnya kode dari HP, 8 karakter cukup. Situs yang mengikuti NIST sama sekali tidak boleh mewajibkan simbol atau huruf besar.",
        },
        {
          title: "Cek password baru",
          prompt:
            "Di situs ini password adalah satu-satunya pengaman. Tulis isi `check` dengan aturan dari langkah bacaan: kembalikan `too short`, `too common`, atau `ok`. Kalau password-nya pendek dan juga umum, kembalikan `too short`. `common.includes(password)` bernilai true kalau password itu ada di daftar",
          cases: [
            "panjangnya pas 15 karakter, huruf kecil semua",
            "kurang satu karakter, dengan huruf besar, angka, dan simbol",
          ],
          hints: [
            "Ada dua alasan untuk menolak password, dan selain itu semuanya ok. Huruf besar dan simbol tidak berpengaruh di sini",
            "Panjang minimalnya ada di langkah bacaan. Jumlah karakter sebuah teks bisa kamu dapat dengan .length",
            'Kalau password.length < 15, return "too short". Kalau common.includes(password), return "too common". Setelah itu, return "ok"',
          ],
        },
        {
          title: "Pilih password yang paling sulit ditebak",
          question:
            "Pencuri menebak dengan daftar password bocor, nama, tanggal, dan semua trik umum seperti @ sebagai pengganti a. Mana yang paling lama ditemukan?",
          options: [
            "P@ssw0rd!2026",
            "jangkar biola padang selasa",
            "Ana&Budi12081994",
          ],
          why: "Keempat kata itu dipilih secara acak, jadi gabungannya password panjang yang kecil sekali kemungkinannya ada di daftar. Password itu juga gampang diingat. Dua yang lain punya huruf besar, angka, dan simbol, tapi isinya kata umum yang hurufnya diganti, dan nama dengan tanggal. Daftar milik pencuri memang dibuat untuk yang seperti itu",
        },
        {
          title: "Aturan pendaftaran mana yang dipertahankan",
          question:
            "Kamu mengambil alih halaman pendaftaran dengan semua aturan ini. Password adalah satu-satunya pengaman. Aturan mana yang kamu pertahankan?",
          groups: ["Pertahankan", "Buang"],
          items: [
            {
              text: "Semua orang harus mengganti password tiap 90 hari",
              why: "Kebanyakan orang cuma mengganti angka terakhirnya. Password baru diperlukan kalau yang lama mungkin bocor, bukan karena waktunya sudah lewat",
            },
            {
              text: "Halamannya menolak password dari kebocoran yang sudah diketahui, dan menyebutkan alasannya",
              why: "Pencuri mencoba yang itu lebih dulu. Lalu tanpa alasannya, orang cuma menambahkan angka 1 di belakangnya",
            },
            {
              text: "Paste dimatikan, jadi orang harus mengetik password-nya sendiri",
              why: "Password manager jadi tidak bisa mengisinya, padahal password buatannya sangat kuat",
            },
            {
              text: "Paling banyak 16 karakter, supaya muat di database",
              why: "Panjang hash selalu sama, baik password-nya pendek maupun panjang, jadi pasti muat. Izinkan paling sedikit sampai 64 karakter",
            },
            {
              text: "Tombol untuk menampilkan apa yang kamu ketik",
              why: "Password yang panjang gampang salah ketik. Kalau tidak ada orang lain yang melihat, tombol ini membantu mengeceknya",
            },
            {
              text: "Spasi boleh, huruf seperti é dan ñ juga boleh",
              why: "Orang bisa merangkai beberapa kata dari bahasanya sendiri. Hasilnya panjang, tapi tetap gampang diingat",
            },
          ],
          hint: "Tanyakan ini untuk setiap aturan: apakah orang jadi memilih password yang lebih panjang dan tidak umum, atau jadi memakai trik?",
        },
        {
          title: "Password yang sama di dua situs",
          question:
            "Password Ana 24 karakter acak. Dia memakainya di tokomu, dan juga di forum yang menyimpannya sebagai teks biasa. Forum itu dibobol. Apakah akunnya di tokomu masih aman?",
          options: [
            "Ya, 24 karakter acak tidak bisa ditebak",
            "Tidak, sampai tokomu memberinya salt baru",
            "Tidak, pencuri bisa login dengan password-nya",
          ],
          why: "Forum itu menyimpan password-nya sebagai teks biasa, jadi pencuri bisa membacanya dan tidak perlu menebak. Salt baru cuma mengubah hash-nya, dan password yang sama tetap berlaku. Jadi pakai password yang berbeda di setiap situs. Password manager bisa mengingat semuanya untukmu",
        },
      ],
    },
    reset: {
      title: "Reset password yang terlupa",
      summary: "Membuat link reset yang aman dikirim lewat email",
      blocks: [
        {
          title: "Link reset sama kuatnya dengan password",
          body: "Waktu kamu lupa password, situsnya mengirim link reset lewat email. Di dalam link itu ada token, yaitu teks acak yang berbeda untuk setiap link. Siapa pun yang membuka link itu bisa membuat password baru tanpa tahu yang lama. Jadi selama masih berlaku, nilainya sama dengan password itu sendiri.\n\nKarena itu link reset yang baik punya tiga sifat. Token-nya panjang dan acak, jadi tidak bisa ditebak. Link-nya cepat kedaluwarsa, jadi email lama tidak berguna untuk pencuri. Lalu link-nya cuma bisa dipakai sekali, jadi tidak ada yang bisa memakainya lagi setelah kamu.\n\nDi gambar ini, kunci di dalam amplop adalah link reset, dan kotak suratnya adalah email Ana.",
        },
        {
          title: "Terima link reset cuma satu kali",
          prompt:
            "`change` jalan waktu seseorang mengirim password baru lewat link reset. Tulis isinya: kembalikan `ask for a new link` kalau `now` sudah lewat dari `expires` atau link-nya pernah dipakai. Kalau tidak, kembalikan `saved`, dan pastikan link yang sama tidak bisa dipakai lagi",
          cases: [
            "belum dipakai siapa pun, tapi sudah terlambat",
            "percobaan pertama terlambat, dan link milik orang lain masih berlaku",
          ],
          hints: [
            "Ada dua alasan untuk menolak link-nya. Lalu kalau link-nya diterima, ada yang harus berubah di link itu",
            "Kedua pemanggilan di contoh memakai link yang sama. Bagaimana pemanggilan kedua bisa tahu kalau link-nya sudah dipakai yang pertama?",
            'Kalau link.used || now > link.expires, return "ask for a new link". Lalu ubah link.used jadi true dan return "saved"',
          ],
        },
        {
          title: "Jawaban untuk alamat yang tidak terdaftar",
          question:
            "Seseorang mengetik alamat email yang tidak punya akun di situsmu, lalu menekan Lupa password. Halamannya harus menulis apa?",
          options: [
            "Tidak ada akun dengan alamat ini",
            "Periksa alamatnya dan coba lagi",
            "Kalau akunnya ada, email sedang dikirim",
          ],
          why: "Dari dua jawaban lainnya, orang tak dikenal bisa mencari tahu siapa yang punya akun di sini, satu alamat demi satu alamat. Untuk klinik atau situs kencan, itu saja sudah kebocoran. Jadi tampilkan kalimat yang sama untuk semua alamat, ada akunnya atau tidak",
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
          title: "Kalau pencurinya sudah login",
          question:
            "Tadi malam pencuri login ke akun Ana. Pagi ini Ana membuat password baru lewat link reset. Apa lagi yang harus terjadi?",
          options: [
            "Situsnya harus me-logout semua yang sedang login di akun Ana",
            "Tidak ada, password yang dipakai pencuri sudah tidak berlaku",
            "Mulai sekarang Ana harus memakai alamat email lain",
          ],
          why: "Situsnya cuma mengecek password waktu login. Pencurinya sudah login, jadi password baru tidak menghentikannya sampai situsnya mengakhiri login itu. Kabari Ana juga lewat email kalau password-nya diganti, siapa tahu yang me-reset orang lain",
        },
      ],
    },
    tries: {
      title: "Batasi percobaan login yang salah",
      summary:
        "Memperlambat pencuri yang menebak, tanpa mengunci pemilik akunnya",
      blocks: [
        {
          title: "Hitung percobaan yang salah, lalu buat menunggu",
          body: "Pencuri yang tidak punya database-mu harus menebak di halaman login-mu. Di sana setiap tebakan lewat server-mu, jadi kamu bisa menghitung yang salah dan memperlambatnya. Membatasi seberapa sering orang boleh mencoba namanya rate limiting.\n\nMisalnya, hitung percobaan salah yang berturut-turut di setiap akun, lalu buat waktu tunggu sebelum percobaan berikutnya makin lama. Pemilik akun yang salah ketik dua kali hampir tidak merasakannya. Pencuri yang mau mencoba ribuan password harus menunggu ribuan kali.\n\nAda situs yang langsung mengunci akunnya setelah beberapa kali salah. Kedengarannya lebih aman, tapi muncul masalah baru, dan itu kamu lihat di pelajaran ini. Waktu tunggu yang berakhir sendiri lebih baik.",
        },
        {
          title: "Buat waktu tunggunya makin lama",
          prompt:
            "`fails` adalah jumlah percobaan salah berturut-turut di sebuah akun. Kembalikan berapa detik percobaan berikutnya harus menunggu. Sampai 3 percobaan salah, tidak perlu menunggu. Setiap percobaan salah setelah itu menambah 30 detik, dan waktu tunggunya tidak pernah lebih dari satu jam",
          cases: [
            "belum ada percobaan yang salah",
            "sudah ada 4, lalu 100",
            "waktu tunggunya baru saja mencapai satu jam",
          ],
          hints: [
            "Jawaban function ini ada tiga macam: tidak menunggu, waktu tunggu yang bertambah, dan waktu tunggu paling lama",
            "Dari 5 percobaan salah, cuma 2 yang menambah detik. Lalu satu jam itu berapa detik?",
            "Kalau fails <= 3, return 0. Hitung (fails - 3) * 30. Kalau hasilnya lebih dari 3600, return 3600",
          ],
        },
        {
          title: "Akun yang tetap terkunci",
          question:
            "Sebuah toko mengunci akun setelah 5 percobaan salah, sampai dibuka lagi oleh customer service. Apa yang bisa dilakukan orang yang cuma tahu alamat email Ana?",
          options: [
            "Menghalangi Ana masuk ke akunnya, selama yang dia mau",
            "Masuk, begitu akunnya dibuka customer service",
            "Tidak ada, tanpa password Ana",
          ],
          why: "Dia mengetik lima password salah, dan akunnya terkunci. Begitu dibuka customer service, dia mengulanginya. Waktu tunggu memang berakhir sendiri, tapi bisa terus dipicu lagi juga. Jadi Ana harus selalu bisa masuk dengan reset lewat email",
        },
        {
          title: "Satu percobaan salah di setiap akun",
          question:
            "Tadi malam 20.000 akun masing-masing mendapat tepat satu percobaan salah, semuanya dalam satu jam. Penghitung di setiap akun tidak memperlambat apa pun. Apa yang paling mungkin terjadi?",
          options: [
            "Banyak orang salah ketik dengan cara yang sama",
            "Seseorang mencoba satu password populer ke semua orang",
            "Bukan apa-apa, satu percobaan tidak berbahaya",
          ],
          why: "Ini namanya password spraying. Kalau 1 dari 1.000 orang memakai password itu, 20.000 / 1.000 = 20 akun terbuka. Penghitung per akun tidak menyadarinya, jadi hitung juga percobaan salah di seluruh situs dan dari setiap alamat jaringan. Lalu tolak password populer waktu orang mendaftar",
        },
        {
          title: "Serangan mana yang diperlambat waktu tunggu",
          question:
            "Di halaman login dan halaman reset-mu, orang harus menunggu makin lama setelah setiap percobaan salah. Serangan mana yang jadi lebih lambat karenanya?",
          groups: ["Melambat", "Tidak terpengaruh"],
          items: [
            {
              text: "Sebuah script mencoba 10.000 password populer di akun Ana",
              why: "Setelah beberapa kali salah, setiap percobaan baru harus menunggu. Mencoba semua 10.000 butuh lebih dari setahun",
            },
            {
              text: "Pencuri menebak di komputernya sendiri, dengan tabel hash hasil curian",
              why: "Tebakan ini tidak pernah sampai ke situsmu, jadi tidak bisa dihitung. Yang menolong di sini cuma hash yang lambat dan password yang kuat",
            },
            {
              text: "Password bocor dari situs lain, dan Ana memakainya di sini juga",
              why: "Percobaan pertamanya sudah benar, padahal penghitungnya cuma menghitung yang salah",
            },
            {
              text: "Teman lama mencoba nama hewan peliharaan Budi, satu per satu",
              why: "Penghitungnya tidak melihat siapa yang menebak. Setelah setiap nama yang salah, percobaan berikutnya harus menunggu lebih lama",
            },
            {
              text: "Ana mengetik password di halaman yang cuma mirip halamanmu",
              why: "Halaman itu tidak ada di situsmu, jadi kamu tidak melihat percobaan apa pun. Pencuri langsung mendapat password yang benar",
            },
            {
              text: "Seseorang mencoba semua kode di halaman reset, mulai dari 000000",
              why: "Kode enam angka ada sejuta, jadi ini butuh banyak percobaan salah. Setelah setiap percobaan, yang berikutnya harus menunggu lebih lama",
            },
          ],
          hint: "Tanyakan ini untuk setiap kartu: apakah ini butuh banyak percobaan salah di situsmu sendiri?",
        },
      ],
    },
    "second-lock": {
      title: "Tambahkan kode dari HP",
      summary: "Pengaman kedua, untuk saat password-nya sudah diketahui orang",
      blocks: [
        {
          title: "Kenapa HP dan situsnya punya kode yang sama",
          body: "Pencuri yang punya password bocor langsung benar di percobaan pertama. Jadi banyak situs memakai pengaman kedua: selain password, kamu mengetik kode dari aplikasi di HP. Ini namanya two-factor authentication, atau 2FA.\n\nWaktu kamu mengaktifkannya, situs dan aplikasinya menyimpan rahasia yang sama. Biasanya kamu memindai kode QR untuk itu. Waktu login, keduanya menghitung kode dari rahasia itu dan waktu saat itu. Rahasianya sama dan waktunya sama, jadi kodenya juga sama. Setiap 30 detik kodenya berganti.\n\nOrang yang cuma punya password-mu tidak punya rahasianya, jadi dia tidak bisa menghitung kodenya.",
        },
        {
          title: "Ubah waktu jadi nomor slot",
          prompt:
            "Aplikasi dan situsnya memotong waktu jadi slot 30 detik, dan selama satu slot kodenya tetap sama. `now` adalah waktu dalam detik. Kembalikan nomor slot untuk waktu itu, dan slot pertama nomornya 0. `Math.floor` membulatkan ke bawah",
          cases: ["slot-nya baru saja habis", "jamnya baru mulai"],
          hints: [
            "Sampai waktu itu, sudah berapa slot 30 detik yang utuh lewat?",
            "Bagi now dengan 30. Untuk situsnya hasilnya sekitar 2.63, padahal nomor slot harus bilangan bulat",
            "Return Math.floor dari now / 30",
          ],
        },
        {
          title: "HP yang tidak punya koneksi",
          question:
            "Ana sedang di pesawat. HP-nya tidak punya koneksi, tapi laptopnya tersambung ke wifi. Dia mau login di laptop dan membuka aplikasi di HP-nya. Apa yang muncul?",
          options: [
            "Tidak ada, aplikasinya harus minta kode ke situsnya",
            "Kode yang benar, aplikasinya cuma perlu rahasianya dan waktu saat itu",
            "Kode terakhir dari sebelumnya, dan sekarang sudah kedaluwarsa",
          ],
          why: "Aplikasinya punya rahasianya, dan HP-nya punya jam. Itu sudah cukup untuk menghitung kodenya, jadi aplikasinya tidak pernah bertanya ke situs. Artinya, siapa pun yang mendapat rahasianya juga bisa membuat kodenya. Simpan kode cadangan yang diberikan situsnya, untuk saat HP-mu hilang",
        },
        {
          title: "Halaman palsu yang meneruskan kodenya",
          question:
            "Ana membuka halaman yang persis seperti banknya, padahal itu milik pencuri. Dia mengetik password dan kodenya. Halaman itu langsung mengirim keduanya ke bank yang asli. Apakah pengaman kedua melindunginya?",
          options: [
            "Ya, kodenya cuma berlaku sekali",
            "Tidak, sekarang pencuri tahu rahasia di aplikasinya",
            "Tidak, pencuri memakai kodenya sebelum kedaluwarsa",
          ],
          why: "Kode itu cuma membuktikan bahwa kodenya diketik tepat waktu. Kodenya tidak memberi tahu di halaman mana, jadi bank juga menerimanya dari pencuri. Rahasia di aplikasinya tetap aman, karena Ana cuma mengetik kode. Pengaman kedua ini tetap menghentikan orang yang cuma punya password. Yang juga bisa menghentikan halaman palsu seperti ini namanya passkey",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Login paduan suara",
      summary: "Periksa login buatan sendiri sebelum dipakai 300 orang",
      blocks: [
        {
          title: "Login yang dibuka hari Minggu",
          body: "Paduan suara dengan 300 penyanyi menaruh lagu-lagunya di internet, di balik login. Salah satu penyanyi membuat login itu dalam semalam, dan hari Minggu sudah dibuka. Password adalah satu-satunya pengaman.\n\nPenyanyi itu memintamu memeriksanya dulu, karena ada bagian yang sudah baik dan ada yang bisa merugikan anggotanya. Masalah terbesarnya, sekarang password disimpan sebagai teks biasa.\n\nKamu menulis cara menyimpan password baru, memutuskan bagian lain mana yang harus diubah, dan menulis pengecekan untuk kode reset. Setelah itu muncul sesuatu dari situs lama paduan suara ini, dan kamu menjelaskan apa yang harus dilakukan.",
        },
        {
          title: "Simpan password anggota baru",
          prompt:
            "Tulis isi `signUp`. Kembalikan `too short` kalau jumlah karakter password-nya kurang dari yang diminta NIST tanpa pengaman kedua. Kalau tidak, kembalikan object dengan `name`, `salt`, dan `hash`. Hash-nya dibuat dari salt yang diikuti password, dan password-nya sendiri tidak disimpan. Daftar password yang sudah dikenal ditambahkan orang lain nanti",
          cases: [
            "panjang password Siti pas di batasnya",
            "password-nya kurang satu karakter",
          ],
          hints: [
            "Putuskan dulu apakah password-nya cukup panjang. Setelah itu buat object yang masuk ke database",
            "Berapa karakter yang diperlukan kalau tidak ada pengaman kedua? Dan apa yang ikut di-hash selain password?",
            'Kalau password.length < 15, return "too short". Lalu return object berisi name, salt, dan hash: slowHash(salt + password)',
          ],
        },
        {
          title: "Putuskan apa lagi yang harus diubah",
          question:
            "Kamu juga menemukan hal-hal ini di login-nya. Mana yang harus diubah sebelum hari Minggu?",
          groups: ["Ubah", "Biarkan"],
          items: [
            {
              text: "Salt-nya ada di tabel yang sama dengan hash-nya",
              why: "Situsnya butuh salt di sebelah hash untuk mengecek login. Salt bukan rahasia, gunanya cuma membuat setiap hash berbeda",
            },
            {
              text: "Setelah 5 percobaan salah, akun terkunci sampai ketua paduan suara membukanya",
              why: "Siapa pun yang tahu alamat email penyanyi bisa menguncinya. Waktu tunggu yang bertambah, dengan reset lewat email yang tetap jalan, sudah cukup",
            },
            {
              text: "Link reset cuma bisa dipakai sekali, tapi tidak pernah kedaluwarsa",
              why: "Setiap email lama dengan link yang belum dipakai masih bisa membuka akunnya. Orang yang masuk ke email itu tahun depan bisa memakainya",
            },
            {
              text: "Siapa saja bisa meminta reset password seorang penyanyi, paling banyak tiga kali sejam",
              why: "Link-nya dikirim ke email penyanyi itu sendiri, jadi yang meminta tidak pernah melihatnya. Lalu batasnya mencegah email itu kebanjiran",
            },
            {
              text: 'Untuk alamat yang tidak dikenal, halaman Lupa password menjawab "Maaf, kamu bukan anggota kami"',
              why: "Dengan cara ini orang tak dikenal bisa mencari tahu siapa yang jadi anggota. Jawabannya harus sama untuk semua alamat",
            },
            {
              text: "Password seorang penyanyi berisi 40 huruf kecil dan spasi, tanpa angka atau huruf besar",
              why: "Yang paling penting panjangnya, dan 40 karakter itu banyak. Aturan soal simbol cuma membuat orang memakai trik yang itu-itu saja",
            },
          ],
          hint: "Tanyakan ini untuk setiap kartu: apakah ada yang bisa merugikan anggota dengan ini, dan bagaimana caranya?",
        },
        {
          title: "Cek kode untuk reset",
          prompt:
            "Penyanyi juga bisa me-reset dengan kode enam angka dari email. Tulis isi `use`. Kalau `now` sudah lewat dari `expires`, atau sudah ada 5 percobaan salah, kembalikan `ask for a new code`. Untuk kode yang benar, kembalikan `saved`. Untuk kode yang salah, tambahkan ke `fails` dan kembalikan `wrong code`.\n\nBagian lain situsnya sudah beres: kode yang terpakai dibuang, dan kode baru tidak memberi jatah percobaan baru. Supaya langkah ini singkat, `reset.code` berisi kodenya langsung. Situs yang sebenarnya cuma menyimpan hash kode itu, lalu membandingkan hash-nya",
          cases: [
            "percobaan pertama salah dan yang kedua benar",
            "kodenya benar, tapi terlambat",
          ],
          hints: [
            "Ada dua alasan untuk berhenti sebelum kodenya dibandingkan",
            "Contohnya mulai dengan 4 percobaan salah, dan pemanggilan pertama jadi yang kelima. Jadi pemanggilan kedua harus menjawab apa, walau kodenya benar?",
            'Kalau now > reset.expires || reset.fails >= 5, berhenti. Kalau typed === reset.code, return "saved". Selain itu tambah reset.fails dengan 1 dan return "wrong code"',
          ],
        },
        {
          title: "Backup lama terbuka untuk semua orang",
          question:
            "Hari Sabtu kamu tahu bahwa backup situs lama paduan suara ini terbuka untuk semua orang selama berminggu-minggu. Isinya nama, salt, dan hash SHA-256 yang sudah diberi salt. Penyanyi yang membuatnya bilang: tenang, sudah di-hash dan diberi salt. Kenapa ini tetap jadi masalah? Lalu apa yang harus terjadi sekarang, di situs ini dan untuk 300 anggotanya?",
          sample:
            "Salt cuma memaksa pencuri menebak orang per orang. SHA-256 begitu cepat sehingga dia tetap bisa mencoba jutaan password per detik, jadi password yang pendek dan yang populer akan ketemu. Pertama, aku akan menutup akses ke backup itu. Lalu semua password lama aku nonaktifkan, supaya semua orang membuat yang baru, dan yang baru disimpan dengan Argon2id. Anggota yang memakai password lamanya di tempat lain, misalnya untuk email, harus menggantinya di sana juga, karena di situlah pencuri mencobanya berikutnya.",
        },
      ],
    },
  },
}
