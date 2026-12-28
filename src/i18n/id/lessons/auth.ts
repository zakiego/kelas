import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const auth: LessonTexts["paths"]["auth"] = {
  title: "Cara kerja auth",
  summary:
    "Di mana menyimpan JWT, bagaimana token dicuri, dan cara logout yang benar",
  levels: {
    basic: {
      goal: "mengenali siapa yang meminta dan memilih tempat menyimpan login",
      needs: "JavaScript Dasar, apa itu JWT, dan cara memakai Map",
    },
    intermediate: {
      goal: "melindungi login dari script jahat dan situs lain",
      needs: "Auth Dasar",
    },
    advanced: {
      goal: "merancang login dan menjelaskan alasan tiap pilihan",
      needs: "Auth Menengah",
    },
  },
  lessons: {
    who: {
      title: "Siapa kamu, dan kamu boleh apa",
      summary: "Dua pertanyaan yang dijawab di setiap request",
      blocks: [
        {
          title: "Resepsionis dulu, baru pintunya",
          body: "Di kantor, resepsionis mengecek KTP-mu, lalu kartu aksesmu menentukan pintu mana yang terbuka. Mengecek siapa kamu disebut autentikasi. Menentukan kamu boleh apa disebut otorisasi. Masing-masing punya cara sendiri untuk menolak. Dua angkanya mungkin sudah kamu kenal dari kode status.",
          code: "401 // Kamu siapa? Login dulu\n403 // Aku kenal kamu, tapi tidak boleh",
        },
        {
          title: "Tidak ada orangnya",
          prompt:
            "`answer` memberi 200 ke semua request, bahkan saat tidak ada yang login. Tulis pengecekan yang menolak request seperti itu dengan angka yang tepat",
          cases: ["request pertama tanpa user dan yang kedua dari Ana"],
          hints: [
            "Bandingkan kedua request di bawah kodemu. Ada yang kurang di salah satunya",
            "Server ingin bertanya, kamu siapa? Angkanya ada di langkah bacaan",
            "Kalau request.user itu null, return 401",
          ],
        },
        {
          title: "Bukan pintumu",
          prompt:
            "Halaman ini untuk admin. Budi punya akun di sini, tapi tetap tidak boleh masuk. Tulis pengecekan yang belum ada",
          cases: ["Siti bukan admin dan Budi admin"],
          hints: [
            "Server tahu persis siapa Budi, jadi login ulang tidak akan membantu",
            "Lihat apa lagi yang tertulis di tiap user. Dan di langkah bacaan ada angka kedua",
            "Kalau user.admin itu false, return 403. Tanda ! di depan membalik false jadi true: !user.admin",
          ],
        },
        {
          title: "Pesanan orang lain",
          question:
            "Ana sudah login. Dia mengganti angka di address bar dan meminta pesanan milik Budi. Server harus menjawab apa?",
          options: [
            "401, dia harus login lagi",
            "200, dia sudah login",
            "403, pesanan itu bukan miliknya",
          ],
          why: "Server tahu persis siapa dia. Sudah login bukan berarti semua pesanan jadi miliknya",
        },
        {
          title: "Seminggu kemudian",
          question:
            "Ana kembali setelah seminggu dan membuka pesanannya sendiri. Token-nya kedaluwarsa kemarin. Server harus menjawab apa?",
          options: ["401", "403", "200"],
          why: "Pesanannya memang miliknya, tapi token kedaluwarsa tidak membuktikan apa-apa. Server tidak bisa tahu siapa yang meminta sampai dia login",
        },
      ],
    },
    session: {
      title: "Session id atau JWT",
      summary: "Dua cara mengingat login",
      blocks: [
        {
          title: "Tiket penitipan atau gelang",
          body: "Session id itu tiket penitipan barang: isinya cuma nomor, dan server mencari sendiri siapa pemiliknya. JWT itu gelang konser dari materi sebelumnya: namamu tertulis di situ, jadi server cukup memeriksa segelnya.",
          code: '// session id: server mencari pemiliknya\nsessions.get("s_81f3") // "Ana"\nsessions.has("s_0000") // false\n\n// JWT: datanya ada di dalam token\n{ "name": "Ana", "exp": 1767225600 }',
        },
        {
          title: "Cari pemilik tiketnya",
          prompt:
            "Sebuah request cuma membawa session id. Kembalikan nama pengirimnya. Kalau server tidak kenal id itu, kembalikan angka dari pelajaran sebelumnya yang artinya login dulu",
          cases: [
            "Siti login dan mendapat id s_2d60",
            "satu karakter di id Ana salah",
          ],
          hints: [
            "id itu sendiri tidak berarti apa-apa. Namanya ada di daftar milik server",
            "Kamu sudah pernah mencari key di Map di materi hash table. id karangan tidak ada di situ, jadi butuh jawaban sendiri",
            "Kalau sessions.has(id), return sessions.get(id). Setelah itu, return 401",
          ],
        },
        {
          title: "Server restart",
          question:
            "Sebuah situs menyimpan session cuma di memori, lalu servernya restart. Separuh user memakai session id, separuh lagi memakai JWT. Siapa yang masih login?",
          options: ["Yang memakai JWT", "Yang memakai session id", "Semuanya"],
          why: "Daftar pencariannya hilang, jadi id-nya tidak berarti apa-apa. JWT membawa datanya sendiri, dan server masih bisa memeriksa segelnya",
        },
        {
          title: "Nama baru",
          question:
            "Ana mengganti namanya jadi Anna di pengaturan. JWT-nya dari tadi pagi masih berlaku. Nama apa yang dibaca server dari situ?",
          options: ["Anna", "Ana", "Tidak ada, segelnya rusak"],
          why: "Token itu disegel tadi pagi dan tidak ada yang menulis ulang. Nama barunya muncul saat dia dapat token baru",
        },
        {
          title: "Di laptop lain",
          question:
            "Budi menyalin JWT milik Ana ke laptopnya sendiri dan mengirimnya tanpa mengubah apa pun. Siapa yang dilihat server?",
          options: ["Budi, itu laptopnya", "Tidak ada, segelnya rusak", "Ana"],
          why: "Segel membuktikan token itu asli, bukan siapa yang memegangnya. Session id yang disalin juga begitu, jadi tempat menyimpannya penting",
        },
      ],
    },
    storage: {
      title: "Di mana menyimpan token",
      summary: "localStorage, variabel, atau cookie",
      blocks: [
        {
          title: "Tiga tempat untuk kunci",
          body: "Token itu kunci rumah. `localStorage` itu gantungan di dekat pintu, script mana pun di halaman bisa mengambilnya dengan `getItem`. Variabel itu tanganmu, kosong lagi setelah reload. Cookie itu catatan yang disimpan browser dan ikut dikirim ke situsnya. Yang `HttpOnly` seperti kotak terkunci yang tidak bisa dibuka script. Untuk kebanyakan aplikasi web, di situlah JWT seharusnya disimpan.",
        },
        {
          title: "Script mana pun bisa",
          prompt:
            "Halaman ini juga menampilkan iklan, dan script iklannya jalan berdampingan dengan kode milik situs. Tulis baris milik iklan (`the ad`) yang mencetak token login",
          cases: ["yang login orang lain"],
          hints: [
            "localStorage itu gantungan di dekat pintu. Iklan menjangkaunya dengan cara yang sama seperti situsnya",
            "Situsnya memakai setItem untuk menyimpan. Ada pasangannya untuk membaca, dan dia cuma butuh namanya",
            "Panggil getItem di localStorage dengan nama token, lalu cetak hasilnya",
          ],
        },
        {
          title: "Sejam kemudian",
          question:
            "Ana login, menutup tab, lalu membuka situsnya lagi sejam kemudian. Dia harus login lagi, padahal token-nya belum kedaluwarsa. Tadinya disimpan di mana?",
          options: [
            "Di localStorage",
            "Di variabel",
            "Di cookie HttpOnly yang berlaku sehari",
          ],
          why: "Variabel ikut hilang bersama halamannya. Dua yang lain disimpan browser",
        },
        {
          title: "Token yang tidak kelihatan",
          question:
            "Kamu mencetak semua cookie yang bisa dilihat script-mu, dan tidak ada token. Tapi server tetap tahu itu Ana di setiap request. Token-nya ada di mana?",
          options: ["Di cookie HttpOnly", "Di localStorage", "Di variabel"],
          why: "Browser membawanya dan menyembunyikannya dari script. Kalau disimpan di dua tempat lain, kodemu sendiri yang harus membaca dan mengirimnya",
        },
        {
          title: "Perbaikan setengah jalan",
          question:
            "Rekan setimmu memindahkan token dari localStorage ke cookie tanpa HttpOnly. Sekarang script jahat di halaman itu bisa apa?",
          options: [
            "Tidak bisa apa-apa, cookie itu terkunci",
            "Membacanya, tapi cuma setelah reload",
            "Membacanya, sama seperti sebelumnya",
          ],
          why: "Gemboknya itu HttpOnly, bukan cookie-nya. Tanpa itu, cookie cuma jadi satu lagi gantungan di dekat pintu",
        },
      ],
    },
    steal: {
      title: "Bagaimana token dicuri",
      summary: "XSS, script orang asing di halamanmu",
      blocks: [
        {
          title: "Pencuri di dalam rumah",
          body: "XSS terjadi saat script milik penyerang jalan di halamanmu, misalnya dari komentar yang ditampilkan situsmu tanpa dibersihkan dulu. Dia pencuri yang sudah ada di dalam rumah: semua kunci di gantungan bisa diambil, dan salinannya bisa dibawa pulang.",
          code: "title.innerHTML = name // bisa jalan\ntitle.textContent = name // teks biasa",
        },
        {
          title: "Tutup pintunya",
          prompt:
            "Tampilkan komentar pengunjung ini di `box`. Orang harus melihatnya persis seperti yang diketik, dan kode yang tersembunyi di dalamnya tidak boleh jalan",
          cases: ["komentarnya I <3 your cats"],
          hints: [
            "Browser cuma menjalankan bagian tersembunyi itu kalau kamu memberikannya sebagai HTML. Berikan sebagai teks biasa",
            "Langkah bacaan mengisi title dengan dua cara. Cuma satu yang bisa menjalankan kode",
            "Isi textContent milik box dengan komentarnya",
          ],
        },
        {
          title: "Mana yang berbahaya",
          question:
            "Halamanmu menampilkan ketiganya dengan innerHTML. Mana yang memberi jalan masuk untuk penyerang?",
          options: [
            "Judul yang kamu tulis sendiri di kode",
            "Jumlah komentar",
            "Nama panggilan yang dipilih orang saat mendaftar",
          ],
          why: "Siapa pun bisa mendaftar dengan script sebagai nama panggilan. Waspadai semua teks yang datang dari pengunjung, bukan cuma komentar",
        },
        {
          title: "Setelah dibersihkan",
          question:
            "Kamu menemukan komentar jahat itu dan menghapusnya sejam kemudian. Token Ana ada di localStorage saat dia membacanya. Apakah akunnya aman sekarang?",
          options: [
            "Ya, script-nya sudah hilang",
            "Tidak, salinannya berlaku sampai token kedaluwarsa",
            "Ya, begitu dia reload halamannya",
          ],
          why: "Salinannya ada di komputer penyerang. Menghapus komentar melindungi pengunjung berikutnya, bukan Ana",
        },
      ],
    },
    "http-only": {
      title: "Apa yang dicegah HttpOnly",
      summary: "Dan bagian yang tidak bisa dicegahnya",
      blocks: [
        {
          title: "Terkunci, tapi masih di dalam rumah",
          body: "Dengan `HttpOnly`, tidak ada script yang bisa membuka kotaknya, jadi token tidak bisa disalin dan dibawa pulang. Tapi pencuri yang ada di dalam rumah tetap bisa memakai kotak itu selama dia di sana. Browser menyertakan cookie di setiap request ke situsmu, termasuk request yang dikirim script jahat.",
        },
        {
          title: "Yang dilihat script",
          question:
            "Script jahat berhasil masuk ke halaman Ana. Apa yang bisa disalin dan dibawanya pulang?",
          groups: ["Bisa disalin", "Tetap terkunci"],
          items: [
            {
              text: "Token login di cookie HttpOnly, selagi Ana membuka halamannya",
              why: "Halaman yang terbuka tidak membuka gemboknya. Cookie itu dipegang browser dan tidak pernah diperlihatkan ke script",
            },
            {
              text: "Isi keranjang, di cookie yang dibuat rekan setim tanpa HttpOnly",
              why: "Cookie saja bukan gembok. Tanpa HttpOnly, semua script di halaman bisa membacanya",
            },
            {
              text: "Nomor kartu yang sedang diketik Ana di form milik situs itu sendiri",
              why: "HttpOnly cuma untuk cookie. Isi halaman terbuka untuk semua script yang jalan di situ",
            },
            {
              text: "Token baru yang datang di cookie HttpOnly setelah script-nya masuk",
              why: "Browser langsung menaruhnya di dalam kotak. Script tidak pernah melihat cookie seperti itu datang",
            },
            {
              text: "Pilihan mode gelap di localStorage",
              why: "Di sana tidak ada gemboknya sama sekali. Untuk warna tema, itu tidak masalah",
            },
            {
              text: "Alamat Ana, yang tampil di halaman setelah server mengenali cookie HttpOnly miliknya",
              why: "Gemboknya ada di cookie, bukan di jawaban server. Begitu tampil di halaman, semua script bisa membacanya",
            },
          ],
          hint: "Tanya ini untuk tiap kartu: script milik situsnya sendiri bisa membacanya tidak?",
        },
        {
          title: "Selama halamannya terbuka",
          question:
            "Ana membaca email di halaman yang kemasukan script jahat. Token-nya ada di cookie HttpOnly. Mana yang bisa dilakukan penyerang?",
          options: [
            "Menyuruh script mengirim email sebagai Ana",
            "Menyuruh script mencetak token-nya",
            "Menyuruh script mengirim token ke server lain",
          ],
          why: "Script tidak pernah melihat token-nya, tapi browser menyertakan cookie di request yang dia kirim. Bagi server, itu kelihatan seperti Ana",
        },
        {
          title: "Keesokan harinya",
          question:
            "Ana sudah menutup halamannya. Penyerang mau membaca email Ana dari laptopnya sendiri, dengan token Ana. Bisa?",
          options: [
            "Bisa, script-nya menyimpan cookie itu",
            "Bisa, sampai token kedaluwarsa",
            "Tidak, dia tidak pernah punya token-nya",
          ],
          why: "Inilah untungnya HttpOnly: begitu halaman ditutup, dia tidak punya token untuk melanjutkan. Dengan localStorage, dia sudah punya salinannya",
        },
      ],
    },
    flags: {
      title: "Tiga flag cookie",
      summary: "HttpOnly, Secure, dan SameSite",
      blocks: [
        {
          title: "Aturan yang tertulis di kotak",
          body: "Server yang memberikan cookie, dan flag itu aturan pengiriman yang tertulis di kotaknya. `HttpOnly` artinya script tidak boleh membukanya. `Secure` artinya cuma boleh dikirim lewat HTTPS. `SameSite` menentukan apakah dia boleh ikut saat situs lain yang memulai request.",
          code: "Set-Cookie: token=eyJhbGci…;\n  HttpOnly;\n  Secure;\n  SameSite=Lax;\n  Path=/\n\nPath=/ artinya semua halaman di situs.\nHeader aslinya ditulis satu baris",
        },
        {
          title: "Kunci sebuah session",
          prompt:
            "Ana login, dan server menaruh id `s_81f3` di cookie bernama `session`. Tulis header-nya, supaya script tidak bisa membacanya, HTTP biasa tidak pernah membawanya, dan form di situs lain terkirim tanpa cookie itu",
          hints: [
            "Soalnya menyebut tiga cara cookie ini bisa bocor. Masing-masing punya flag sendiri",
            "Mulai dengan Set-Cookie: lalu name=value. Flag ditulis setelahnya, dengan ; di depan masing-masing",
            "Setelah session=s_81f3 kamu butuh HttpOnly, Secure, dan SameSite. SameSite butuh nilai, dan di sini Lax atau Strict sama-sama bisa",
          ],
        },
        {
          title: "Wifi kafe",
          question:
            "Ana tidak sengaja mengetik http:// di wifi sebuah kafe. Apa yang bisa salah dengan cookie ini?",
          options: [
            "Situs lain bisa mengirim form dengan cookie itu",
            "Orang di wifi yang sama bisa membaca token-nya",
            "Script di halaman bisa membaca token-nya",
          ],
          why: "Secure tidak ada, jadi browser bisa mengirimnya lewat HTTP biasa, dan siapa pun di jaringan itu bisa membacanya",
        },
        {
          title: "Celah yang berbeda",
          question:
            "Sekarang yang ini. Komentar seorang pengunjung menjalankan script di halaman. Apa yang didapat script itu?",
          options: [
            "Token-nya",
            "Cuma nama cookie-nya",
            "Tidak ada, cookie-nya Secure",
          ],
          why: "HttpOnly tidak ada. Secure melindungi perjalanannya di jaringan, bukan halaman tempat cookie itu berada",
        },
      ],
    },
    csrf: {
      title: "Harga sebuah cookie",
      summary: "CSRF, request yang tidak sengaja kamu kirim",
      blocks: [
        {
          title: "Asisten yang menandatangani apa saja",
          body: "Browser menyertakan cookie-mu secara otomatis, seperti asisten yang menandatangani surat apa pun yang disodorkan. Jadi situs lain bisa mengirim form tersembunyi ke bankmu, dan cookie-mu bisa ikut terkirim. Trik ini disebut CSRF, dan `SameSite=Lax` menyuruh asisten itu untuk tidak menandatanganinya.",
        },
        {
          title: "Rancangan yang lain",
          question:
            "Sebuah aplikasi menyimpan token di variabel, dan kodenya sendiri yang memasangnya di tiap request. Situs lain mengirim form tersembunyi ke aplikasi itu. Apa yang sampai?",
          options: [
            "Request dengan token",
            "Request tanpa token",
            "Tidak ada, browser memblokir form ke situs lain",
          ],
          why: "Yang disertakan browser secara otomatis cuma cookie. Itulah untung ruginya: penyimpanan yang bisa dibaca kodemu terbuka untuk XSS, sedangkan cookie perlu dijaga dari CSRF",
        },
        {
          title: "Gembok kedua",
          body: "Satu gembok tidak cukup. `SameSite=Lax` tetap mengirim cookie saat orang mengklik link, dan dia percaya pada semua subdomain situsmu. Jadi server juga ikut memeriksa, seperti satpam yang menanyakan asal sebuah surat: dia membaca header `Origin` yang dipasang browser, atau meminta token CSRF rahasia yang cuma dimiliki halamanmu sendiri.",
        },
        {
          title: "Cek asalnya",
          prompt:
            "Bank cuma mau menerima transfer yang dikirim dari `site` miliknya sendiri. Tulis isi `check`, supaya dia mengembalikan `ok` untuk yang itu dan `blocked` untuk origin lain",
          cases: [
            "form-nya datang dari https://notbank.example",
            "alamatnya mulai dengan http, bukan https",
            "situsnya https://shop.example",
          ],
          hints: [
            "Alamat ketiga cuma mirip bank. Siapa pun bisa menaruh bank.example di awal alamat miliknya",
            "Seluruh origin harus sama dengan site, bukan sebagian saja",
            'Kalau origin === site, return "ok". Setelah itu, return "blocked"',
          ],
        },
        {
          title: "Kucing gratis",
          question:
            "Ana mengklik link ini di situs lain. Cookie banknya punya SameSite=Lax, dan bank menghapus akun begitu halaman itu dibuka. Apa yang terjadi?",
          options: [
            "Cookie-nya tidak ikut, jadi tidak terjadi apa-apa",
            "Browser memblokir link-nya",
            "Akunnya terhapus",
          ],
          why: "Lax membolehkan cookie ikut saat link diklik. Jadi membuka halaman seharusnya cuma menampilkan sesuatu, dan perubahan harus lewat POST",
        },
      ],
    },
    refresh: {
      title: "Token pendek dan token panjang",
      summary: "Access token dan refresh token",
      blocks: [
        {
          title: "Tiket harian dan kartu member",
          body: "Token curian berlaku sampai kedaluwarsa, jadi buat seperti tiket harian yang cepat habis. Itulah access token. Begitu habis, browser menunjukkan refresh token, seperti kartu member yang cuma dipakai di resepsionis, dan mendapat tiket baru. Resepsionis juga menukar kartunya setiap kali, jadi salinan lama akan membongkar pencurinya.",
        },
        {
          title: "Atur waktunya",
          prompt:
            "`login` itu saat Ana login, dalam milidetik, seperti hasil `Date.now()`. JWT menghitung `exp` dalam detik. Cetak `exp` untuk tiket yang berlaku 15 menit",
          cases: ["login-nya 1767225600000"],
          hints: [
            "Ada tiga satuan yang tercampur di sini: milidetik, detik, dan menit. Ubah semuanya ke detik dulu",
            "Satu detik itu 1000 milidetik, dan satu menit itu 60 detik",
            "Bagi login dengan 1000, lalu tambah 15 kali 60",
          ],
        },
        {
          title: "Tiket, kartu, atau password",
          prompt:
            "`pass` itu token yang pendek dan `card` itu refresh token. Kembalikan `ok` selama pass masih berlaku, `refresh` kalau tinggal card yang berlaku, dan `log in` kalau keduanya sudah habis. Token berlaku sebelum detik di `exp`-nya, dan mulai detik itu tidak lagi",
          cases: [
            "pass habis di 300 dan card di 600",
            "card habis lebih dulu daripada pass",
            "pass lalu card habis tepat di detik ini",
          ],
          hints: [
            "Browser mencoba yang gampang dulu. Dari keduanya, mana yang lebih dia pilih?",
            "Sesuatu masih berlaku selama exp-nya lebih besar dari now. Cek pass dulu, baru card",
            'Kalau pass.exp > now, return "ok". Kalau card.exp > now, return "refresh". Setelah keduanya, return "log in"',
          ],
        },
        {
          title: "Dua orang, satu kartu",
          question:
            "Pencuri menyalin refresh token Ana dan memakainya duluan. Sejam kemudian browser Ana memakai token yang sama. Apa yang harus dilakukan server?",
          options: [
            "Beri Ana pasangan baru, dia yang asli",
            "Batalkan login-nya, jadi keduanya harus login",
            "Beri keduanya pasangan baru",
          ],
          why: "Server tidak bisa tahu mana yang Ana. Yang dia tahu, kartunya dipakai dua kali, jadi keduanya dihentikan, dan cuma Ana yang punya password-nya",
        },
        {
          title: "Saat access token kedaluwarsa",
          prompt:
            "Ana membuka daftar pesanannya, tapi access token-nya kedaluwarsa semenit yang lalu. Dia tidak merasakan apa-apa. Browser ini tidak melihat `exp` sendiri, tapi menunggu jawaban server. Susun langkahnya. Satu di antaranya adalah kesalahan",
          actors: ["Browser", "Server"],
          pieces: [
            { text: "Meminta daftar pesanan dengan access token yang lama" },
            {
              text: "Melihat `exp` token itu sudah lewat, lalu menjawab 401",
              early:
                "Server belum menerima token, jadi belum ada `exp` yang bisa dilihat",
            },
            {
              text: "Meminta access token baru, dengan refresh token dari cookie HttpOnly",
              early:
                "Browser ini baru tahu access token-nya kedaluwarsa dari server, dan server belum mengatakannya",
            },
            {
              text: "Mengirim access token baru, dan refresh token baru untuk nanti",
              early:
                "Belum ada yang menunjukkan refresh token ke server, jadi server belum tahu siapa yang boleh mendapat token baru",
            },
            {
              text: "Meminta daftar pesanan lagi dengan access token yang baru",
              early:
                "Browser belum punya access token baru, jadi server akan menjawab 401",
            },
            {
              text: "Mengirim daftar pesanan",
              early:
                "Server belum melihat access token yang masih berlaku untuk permintaan ini, jadi pesanan Ana belum boleh dikirim",
            },
          ],
          extra: [
            {
              text: "Menyimpan refresh token yang baru di `localStorage`, supaya mudah dicari",
              why: "Semua script di halaman bisa membaca `localStorage`. Script jahat bisa mengambil refresh token itu dan terus membuat access token baru. Di cookie HttpOnly, tidak ada script yang bisa membacanya",
            },
          ],
          hint: "Token mana yang dibutuhkan tiap langkah, dan langkah mana yang membawa token itu?",
          why: "Access token ikut di setiap permintaan, jadi umurnya dibuat pendek: kalau dicuri, sebentar lagi tidak berlaku. Refresh token umurnya lebih panjang dan bisa membuat access token baru. Karena itu refresh token lebih berharga untuk pencuri, disimpan di cookie HttpOnly, dan diganti setiap kali dipakai",
        },
      ],
    },
    logout: {
      title: "Logout",
      summary: "Kenapa JWT susah dibatalkan",
      blocks: [
        {
          title: "Menggunting gelangnya",
          body: "Logout menghapus cookie, seperti menggunting gelang konsermu. Tapi salinan yang dicuri masih punya segel yang sah, jadi penjaga tetap menerimanya sampai kedaluwarsa. Karena itu server juga membatalkan refresh token: begitu access token yang pendek itu habis, tidak ada cara untuk mendapat yang baru.",
        },
        {
          title: "Hapus cookie-nya",
          prompt:
            "Ana menekan tombol logout. Tulis header jawaban server, supaya browser langsung membuang token-nya",
          hints: [
            "Server bisa memasang cookie yang sama sekali lagi. Yang baru menggantikan yang lama",
            "Ada bagian di header login yang menentukan sisa umur cookie dalam detik. Sekarang harusnya tinggal berapa?",
            "Kosongkan isi token, biarkan Path=/ tetap sama, dan beri Max-Age 0",
          ],
        },
        {
          title: "Logout perangkat lain",
          prompt:
            "Seseorang mau logout dari semua perangkatnya yang lain. `here` itu token perangkat yang sedang dipakai, jadi jangan dihapus, dan token milik orang lain juga jangan. `tokens.delete(id)` membatalkan satu token",
          cases: [
            "Ana melakukannya dari perangkat dengan r_52c9",
            "Budi cuma login di satu perangkat",
          ],
          hints: [
            "Sebuah token dihapus cuma kalau dua hal ini benar",
            "Apakah token ini milik orang itu? Dan apakah berbeda dari here? !== artinya tidak sama, dan && di antara dua pengecekan artinya dua-duanya harus benar",
            "Kalau owner === name && id !== here, hapus id itu dari tokens",
          ],
        },
        {
          title: "Sisa sepuluh menit",
          question:
            "Pencuri punya salinan access token Ana, yang kedaluwarsa pukul 10:10. Ana logout pukul 10:00 dan server membatalkan refresh token-nya. Kapan pencuri itu masih bisa masuk?",
          options: [
            "Pukul 10:05, tapi tidak pukul 10:15",
            "Pukul 10:05 dan pukul 10:15",
            "Tidak bisa lagi setelah pukul 10:00",
          ],
          why: "Segelnya masih sah sampai pukul 10:10. Setelah itu dia butuh tiket baru, dan refresh token-nya sudah dibatalkan",
        },
        {
          title: "Detik ini juga",
          question:
            "Sebuah bank harus bisa mengeluarkan orang saat itu juga. Mereka memakai JWT yang berlaku 24 jam. Apa solusinya?",
          options: [
            "Tambahkan HttpOnly di cookie",
            "Tanda tangani dengan secret yang lebih panjang",
            "Cek daftar di server pada setiap request",
          ],
          why: "Harus ada yang menolak sebelum token-nya habis. Itu bisa daftar token yang dibatalkan, atau session id, yang memang selalu dicari server",
        },
      ],
    },
    pick: {
      title: "Pilih tempat menyimpannya",
      summary: "Lima kasus nyata, kamu yang memutuskan",
      blocks: [
        {
          title: "Versi singkatnya",
          body: "Simpan token login di cookie `HttpOnly`, `Secure`, dan `SameSite`, bukan di `localStorage`. Ini seperti mengunci rumah di malam hari: kotak, pintu, dan satpam masing-masing mencegah hal yang berbeda, jadi pakai semuanya.",
          code: "HttpOnly         script tidak bisa baca\nTeks biasa saja  cegah script jahat\nSameSite+Origin  tolak situs lain\nUmur pendek      token curian mati\nLogout di server tanpa token baru",
        },
        {
          title: "Kasus 1: toko online",
          question:
            "Sebuah toko menyimpan JWT di cookie di bawah ini, selama 30 hari. Tidak ada refresh token. Apa titik terlemahnya?",
          options: [
            "Script bisa membaca token-nya",
            "Orang di wifi yang sama bisa membaca token-nya",
            "Salinan curian berlaku berminggu-minggu",
          ],
          why: "Semua flag sudah ada. Waktunya yang tidak pendek, jadi salinan yang bocor lewat cara lain tetap berguna sampai 30 hari",
        },
        {
          title: "Kasus 2: tiga hal yang disimpan",
          question:
            "Situsmu menyimpan token login, pilihan mode gelap, dan kata pencarian terakhir. Mana yang boleh ada di localStorage?",
          options: [
            "Ketiganya, asal token-nya punya signature",
            "Mode gelap dan kata pencarian",
            "Tidak ada",
          ],
          why: "Tidak ada yang bisa login dengan warna tema. Signature mencegah orang mengubah token, bukan memakai salinannya",
        },
        {
          title: "Kasus 3: API milik orang lain",
          question:
            "Halamanmu tidak punya server sendiri. API milik perusahaan lain minta token di header, jadi kodemu yang harus memegangnya. Tempat mana yang risikonya paling kecil?",
          options: [
            "Variabel",
            "localStorage",
            "Cookie yang bisa dibaca script-mu",
          ],
          why: "Isinya hilang setelah reload dan lebih susah diambil, tapi script jahat tetap bisa mendapatkannya. Yang lebih aman: tambahkan server kecil yang memegang token dan memberi halamanmu cookie HttpOnly",
        },
        {
          title: "Kasus 4: bisa nanti saja",
          question:
            "Ada yang melaporkan celah XSS di situsmu. Rekan setimmu bilang itu bisa nanti saja, karena token login ada di cookie HttpOnly. Apa yang benar dari pendapatnya, dan kenapa kamu tetap harus memperbaikinya hari ini?",
          sample:
            "Dia benar bahwa script tidak bisa membaca token-nya, jadi tidak ada yang bisa menyalinnya lalu memakainya nanti dari komputer lain. Tapi script itu jalan di halaman kita, dan browser menyertakan cookie di setiap request yang dia kirim. Selama seseorang membuka halaman itu, penyerang bisa melakukan apa pun yang bisa dilakukan orang itu, jadi celahnya harus diperbaiki sekarang.",
        },
        {
          title: "Kasus 5: pemeriksaan",
          question:
            "Kamu memeriksa cara sebuah situs mengurus login, dan apa saja yang disimpannya di browser. Mana yang tidak bisa ditunda?",
          groups: ["Perbaiki hari ini", "Biarkan saja"],
          items: [
            {
              text: "Cookie login punya HttpOnly dan SameSite, tapi tanpa Secure. Situsnya masih bisa dibuka lewat HTTP biasa",
              why: "Satu flag hilang saja sudah cukup. Lewat HTTP biasa, siapa pun di wifi yang sama bisa membaca cookie-nya",
            },
            {
              text: "Pilihan bahasa disimpan di localStorage, jadi semua script bisa membacanya",
              why: "Tidak ada yang bisa login dengan pilihan bahasa, jadi salinannya tidak ada gunanya",
            },
            {
              text: "Cookie login tanpa HttpOnly, karena halamannya membaca nama dari token",
              why: "Alasan yang bagus tidak membuatnya terkunci. Server bisa mengirim nama secara terpisah, dan script tetap tidak bisa mengambil token-nya",
            },
            {
              text: "Logout menghapus cookie-nya, tapi refresh token masih berlaku di server",
              why: "Yang punya salinan tidak peduli browser menghapus apa. Server juga harus membatalkannya",
            },
            {
              text: "Access token 15 menit dan refresh token yang bisa dibatalkan server, di cookie dengan semua flag",
              why: "Script tidak bisa membacanya dan HTTP biasa tidak membawanya. Yang pendek habis sendiri, yang panjang bisa dibatalkan",
            },
            {
              text: "Cookie yang mengingat banner sudah ditutup, tanpa flag sama sekali",
              why: "Isinya cuma tanda bahwa banner sudah ditutup. Tidak ada yang bisa menyamar jadi kamu dengan itu, jadi kalau bocor pun tidak rugi",
            },
          ],
          hint: "Tanya ini untuk tiap kartu: salinannya gampang didapat atau susah dihentikan, dan bisa dipakai login tidak?",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Situs perpustakaan",
      summary: "Putuskan siapa yang masuk, dan di mana login disimpan",
      blocks: [
        {
          title: "Anggota dan petugas",
          body: "Sebuah perpustakaan menaruh katalognya di internet. Anggota bisa melihat pinjamannya sendiri, dan petugas bisa mengubah pinjaman semua orang. Kamu yang membuat login-nya. Perpustakaan memilih session id, dan daftarnya disimpan di server.",
        },
        {
          title: "Halaman petugas",
          prompt:
            "Cuma petugas yang boleh membuka halaman ini. Tulis isi `openStaffPage`, supaya mengembalikan angka yang tepat untuk id yang tidak dikenal, untuk anggota, dan untuk petugas",
          cases: ["Siti petugas dan Ana sudah bukan"],
          hints: [
            "Dua pertanyaan, berurutan: siapa ini, dan bolehkah dia?",
            "Jawaban pertama ada di daftar server. Bagaimana kalau id-nya tidak ada di sana? Dan apa kata daftar itu soal staff?",
            "Kalau !sessions.has(id), return 401. Kalau !sessions.get(id).staff, return 403. Setelah itu, return 200",
          ],
        },
        {
          title: "Laptop yang dicuri",
          question:
            "Laptop seorang petugas dicuri, dan perpustakaan mau login itu berhenti berlaku menit ini juga. Kenapa di sini session id jadi pilihan yang pas?",
          options: [
            "Server menghapusnya dari daftar, dan id itu tidak berarti apa-apa lagi",
            "Session id lebih cepat kedaluwarsa daripada JWT",
            "Pencuri tidak bisa membaca session id",
          ],
          why: "Server mencari id itu di tiap request. JWT membawa datanya sendiri, jadi tetap berlaku sampai kedaluwarsa",
        },
        {
          title: "Tombol chat",
          question:
            "Perpustakaan menambah tombol chat dari perusahaan lain, yaitu sebuah script di tiap halaman. Session id-nya ada di localStorage. Apa yang bisa dilakukan script itu kalau perusahaannya diretas, dan di mana kamu akan menyimpan id-nya?",
          sample:
            "Semua script di halaman bisa membaca localStorage, termasuk yang dari perusahaan lain. Tombol chat yang diretas bisa mengirim semua session id ke seseorang, dan dengan salinannya orang itu login sebagai anggota tersebut. Aku akan menaruh id-nya di cookie HttpOnly. Browser tetap mengirimnya di tiap request, tapi tidak ada script yang bisa membacanya.",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Pemeriksaan keamanan",
      summary: "Tutup tiga lubang sebelum tokonya buka",
      blocks: [
        {
          title: "Besok hari pertama buka",
          body: "Sebuah toko kecil memintamu memeriksa situsnya sebelum buka. Kamu menemukan tiga lubang: halaman pencarian, cookie login, dan form yang mengirim pesanan. Kalau situsnya dipakai biasa, tidak ada yang kelihatan. Tutup satu per satu.",
        },
        {
          title: "Lubang 1: halaman pencarian",
          prompt:
            "Halaman ini mengulang apa yang dicari orang, dan siapa pun bisa mengirim link yang sudah berisi pencarian. Tampilkan `Results for:` dan kata pencariannya di `title`, supaya terlihat persis seperti yang diketik dan tidak ada yang jalan di dalamnya",
          cases: ["ada yang mencari tea"],
          hints: [
            "Kata itu datang dari orang asing, jadi browser tidak boleh membacanya sebagai HTML",
            "Ada dua cara mengisi elemen. Salah satunya cuma pernah menampilkan teks",
            "Isi textContent dari title dengan template string yang memuat katanya",
          ],
        },
        {
          title: "Lubang 2: cookie login",
          prompt:
            "Sekarang jawaban login-nya `Set-Cookie: shop=a91c; Path=/`. Tulis yang lebih baik dengan nama dan nilai yang sama: tidak ada script yang bisa membacanya, HTTP biasa tidak pernah membawanya, dan form di situs lain tidak menyertakannya",
          hints: [
            "Ada tiga hal yang tidak boleh terjadi, dan masing-masing punya flag sendiri",
            "Biarkan yang sudah ada lalu tambahkan, dengan ; sebelum tiap flag. Satu dari tiga flag itu butuh nilai",
            "Tambahkan HttpOnly, Secure, dan SameSite=Lax setelah Path=/",
          ],
        },
        {
          title: "Lubang 3: form pesanan",
          prompt:
            "GET cuma menampilkan halaman, jadi boleh dari mana saja. Yang lain mengubah sesuatu, jadi harus datang dari `site` milik toko. Tulis isi `allow`, supaya mengembalikan ok atau blocked",
          cases: [
            "situs lain mengirim DELETE",
            "alamatnya cuma awalnya yang mirip toko",
          ],
          hints: [
            "Ada dua cara untuk lolos, dan sisanya diblokir",
            "Lihat method dulu. Origin baru penting kalau bukan GET, dan harus persis sama dengan milik toko",
            'Kalau method === "GET", return "ok". Kalau origin === site, return "ok". Setelah itu, return "blocked"',
          ],
        },
        {
          title: "Boleh dilewati satu?",
          question:
            "Pemiliknya buru-buru dan bertanya: bisakah sekarang cukup menambah HttpOnly di cookie yang lama, dan sisanya bulan depan? Ceritakan satu serangan yang tetap jalan, dan kenapa server tertipu.",
          sample:
            "HttpOnly cuma mencegah script membaca cookie. Script yang masuk lewat halaman pencarian tetap bisa mengirim pesanan selama halamannya terbuka, dan browser menambahkan cookie-nya sendiri. Server melihat request biasa dari pelanggan yang sudah login, jadi dia menurut. Makanya ketiganya harus beres sebelum buka.",
        },
      ],
    },
    "checkpoint-advanced": {
      title: "Login milik bank",
      summary: "Tangkap kartu salinan, dan hentikan seseorang saat itu juga",
      blocks: [
        {
          title: "Rancang supaya tahan dicuri",
          body: "Sebuah bank kecil menyerahkan login-nya kepadamu. Login itu memakai access token yang cepat kedaluwarsa dan refresh token yang berlaku lebih lama, dan keduanya ada di cookie yang aman. Suatu hari, tetap saja ada yang berhasil menyalin salah satunya. Tugasmu yang terjadi setelah itu: menyadarinya, menghentikannya, dan menjelaskan untung ruginya ke pemiliknya.",
        },
        {
          title: "Tukar kartu",
          prompt:
            "Tiap refresh token cuma berlaku sekali. Tulis isi `refresh`. Token yang tidak dikenal mengembalikan `log in`. Yang masih baru ditandai sudah dipakai lalu mengembalikan `new pass`. Yang pernah dipakai berarti ada salinannya, jadi isi `cancelled` dengan true untuk login itu dan kembalikan `log in`",
          cases: ["token itu tidak dikenal"],
          hints: [
            "Ada tiga jenis token: tidak dikenal, baru, dan sudah dipakai. Mana yang bisa kamu singkirkan duluan?",
            "Ambil kartunya dari map setelah kamu tahu dia ada di sana. Field used membedakan dua sisanya, dan salah satunya harus mengubahnya",
            'Kalau !cards.has(id), return "log in". Kalau kartunya sudah used, isi cancelled dengan true dan return "log in". Kalau tidak, isi used dengan true dan return "new pass"',
          ],
        },
        {
          title: "Keluar, sekarang juga",
          prompt:
            "Customer service harus bisa menghentikan login curian dalam sedetik. `blocked` berisi login yang sudah mereka hentikan. Tulis isi `check`, yang jalan di tiap request: kembalikan 401 mulai dari detik di `exp`, atau kalau login-nya diblokir, selain itu 200",
          cases: ["pass-nya habis tepat di detik ini"],
          hints: [
            "Dua alasan yang beda berujung di angka yang sama",
            "Satu alasan soal waktu, yang lain soal daftar. Pass itu menyebutkan dia milik login yang mana",
            "Kalau pass.exp <= now, return 401. Kalau blocked.has(pass.login), return 401. Setelah itu, return 200",
          ],
        },
        {
          title: "Apa untung ruginya",
          question:
            "Kata pemiliknya: mengecek daftar blokir di tiap request bikin situsnya lebih lambat. Buang saja, dan buat pass-nya berlaku 5 menit. Apa untungnya buat bank, apa yang masih bisa salah, dan apa pilihanmu untuk sebuah bank?",
          sample:
            "Tanpa daftar itu, tiap request hemat satu pencarian, dan memang itu gunanya token yang membawa datanya sendiri. Tapi tidak ada yang bisa menghentikan pass curian, jadi pencuri punya waktu sampai 5 menit untuk memindahkan uang. Untuk bank aku tetap memakai daftarnya, paling tidak untuk kirim uang, karena satu pencarian kecil lebih murah daripada satu transfer yang dicuri. Untuk halaman yang cuma menampilkan berita, 5 menit tidak apa-apa.",
        },
      ],
    },
  },
}
