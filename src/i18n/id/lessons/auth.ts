import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const auth: LessonTexts["paths"]["auth"] = {
  title: "Cara kerja auth",
  summary:
    "Di mana menyimpan token login, bagaimana token dicuri, dan bagaimana logout yang benar",
  levels: {
    basic: {
      goal: "mengecek siapa yang mengirim request, dan memilih tempat menyimpan login",
      needs: "JavaScript Dasar, apa itu JWT, dan cara memakai Map",
    },
    intermediate: {
      goal: "melindungi login dari script jahat dan situs lain",
      needs: "Auth Dasar",
    },
    advanced: {
      goal: "merancang login dan menjelaskan setiap pilihanmu",
      needs: "Auth Menengah",
    },
  },
  lessons: {
    who: {
      title: "Autentikasi dan otorisasi",
      summary: "Bedakan siapa orangnya dan apa yang boleh dia lakukan",
      blocks: [
        {
          title: "Pertama siapa kamu, lalu kamu boleh apa",
          body: "Sebelum menjawab sebuah request, server punya dua pertanyaan.\n\nPertanyaan pertama: siapa yang mengirimnya? Mengecek itu namanya autentikasi. Kalau server tidak tahu, misalnya karena tidak ada yang login, jawabannya status code 401.\n\nPertanyaan kedua: apakah orang ini boleh melakukannya? Memutuskan itu namanya otorisasi. Kalau server tahu siapa kamu, tapi kamu tidak boleh, jawabannya 403.\n\nDi kantor juga begitu. Resepsionis mengecek KTP-mu, dan itu autentikasi. Setelah itu kartu aksesmu menentukan pintu mana yang terbuka, dan itu otorisasi. Status code di tabel ini mungkin sudah kamu kenal dari materi lain.",
          table: {
            caption: "Arti setiap status code",
            head: ["Status code", "Artinya"],
            rows: [
              ["`200`", "Kamu boleh melakukannya, dan ini jawabannya"],
              ["`401`", "Server tidak tahu siapa kamu, jadi login dulu"],
              ["`403`", "Server tahu siapa kamu, tapi kamu tidak boleh"],
            ],
          },
        },
        {
          title: "Tolak request tanpa login",
          prompt:
            "`answer` memberi 200 ke semua request, bahkan kalau tidak ada yang login. Dalam kasus itu, nilai `user` adalah `null`. Tulis pengecekan yang mengembalikan status code yang tepat untuk request seperti itu",
          cases: ["request pertama tanpa user dan yang kedua dari Ana"],
          hints: [
            "Bandingkan kedua request di bawah kodemu. Di salah satunya, user-nya kosong",
            "Server tidak tahu siapa yang mengirim request ini. Status code untuk itu ada di tabel di langkah bacaan",
            "Kalau request.user itu null, return 401",
          ],
        },
        {
          title: "Halaman admin cuma untuk admin",
          prompt:
            "Cuma admin yang boleh membuka halaman ini. Budi sudah login tapi bukan admin, jadi dia harus ditolak. Tulis pengecekan yang belum ada, dengan status code yang tepat",
          cases: ["Siti bukan admin dan Budi admin"],
          hints: [
            "Server sudah tahu siapa Budi, jadi login lagi tidak akan membantunya",
            "Setiap user punya field yang memberi tahu apakah dia admin. Status code-nya ada di tabel di langkah bacaan",
            "Kalau user.admin itu false, return 403. Tanda ! di depan membalik false jadi true: !user.admin",
          ],
        },
        {
          title: "Meminta pesanan orang lain",
          question:
            "Ana sudah login. Dia mengganti nomor pesanan di address bar, jadi sekarang dia meminta pesanan Budi. Server harus menjawab apa?",
          options: [
            "401, dia harus login lagi",
            "200, dia sudah login",
            "403, pesanan itu bukan miliknya",
          ],
          why: "Server tahu bahwa ini Ana, jadi bukan 401. Tapi sudah login cuma menjawab pertanyaan pertama. Server juga harus mengecek itu pesanan siapa, dan yang ini milik Budi",
        },
        {
          title: "Kembali dengan token yang kedaluwarsa",
          question:
            "Ana kembali setelah seminggu dan membuka pesanannya sendiri. Token-nya kedaluwarsa kemarin. Server harus menjawab apa?",
          options: ["401", "403", "200"],
          why: "Pesanannya memang milik Ana, tapi server tidak bisa tahu bahwa Ana yang meminta. Token yang kedaluwarsa tidak membuktikan apa-apa, jadi dia harus login dulu. Jawaban 403 berarti server tahu siapa dia",
        },
      ],
    },
    session: {
      title: "Session id atau JWT",
      summary: "Bandingkan dua cara server mengingat login",
      blocks: [
        {
          title: "Session id dicari di daftar, JWT dicek segelnya",
          body: "Setelah kamu login, server harus mengenalimu di setiap request. Ada dua cara yang banyak dipakai.\n\nSession id adalah teks acak seperti `s_81f3`, yang tidak berisi apa pun tentang kamu. Server punya daftar semua id dan mencari itu milik siapa. Ini seperti tiket penitipan barang yang cuma berisi nomor: petugasnya mencari barang mana yang milikmu.\n\nJWT berisi namamu dan keterangan lain. Server tidak butuh daftar, dan cukup mengecek segel dan waktunya. Ini seperti gelang konser yang bertuliskan namamu.\n\nDi kode ini, `sessions` adalah Map yang berisi daftar itu. `get` memberi nama untuk sebuah id, dan `has` memberi tahu apakah id itu ada di daftar.",
          code: '// session id: server mencari pemiliknya\nsessions.get("s_81f3") // "Ana"\nsessions.has("s_0000") // false\n\n// JWT: datanya ada di dalam token\n{ "name": "Ana", "exp": 1767225600 }',
        },
        {
          title: "Cari siapa pengirim request-nya",
          prompt:
            "Sebuah request cuma membawa session id. Tulis isi `whoSent`: kembalikan nama pemiliknya. Kalau server tidak kenal id itu, kembalikan status code yang artinya login dulu",
          cases: [
            "Siti login dan mendapat id s_2d60",
            "satu karakter di id Ana salah",
          ],
          hints: [
            "Di dalam id itu tidak ada nama. Namanya ada di daftar milik server",
            "Kamu sudah pernah mencari key di Map di materi hash table. id yang tidak dimiliki siapa pun tidak ada di Map, jadi cek itu dulu",
            "Kalau sessions.has(id), return sessions.get(id). Setelah itu, return 401",
          ],
        },
        {
          title: "Kalau daftar di server hilang",
          question:
            "Sebuah situs menyimpan daftar session cuma di memori, lalu servernya restart. Separuh pengguna memakai session id, separuh lagi memakai JWT. Siapa yang masih login?",
          options: ["Yang memakai JWT", "Yang memakai session id", "Semuanya"],
          why: "Restart mengosongkan memorinya, jadi server tidak bisa lagi mencari session id apa pun. JWT tidak butuh daftar itu: datanya ada di dalam token, dan server masih punya secret untuk mengecek segelnya. Situs sungguhan biasanya menyimpan daftarnya di database, jadi restart tidak membuat orang logout",
        },
        {
          title: "JWT setelah ganti nama",
          question:
            "Ana mengganti namanya jadi Anna di pengaturan. JWT-nya dari tadi pagi masih berlaku. Nama apa yang dibaca server di JWT itu?",
          options: ["Anna", "Ana", "Tidak ada, karena segelnya rusak"],
          why: "Token itu dibuat tadi pagi, dengan nama Ana di dalamnya. Mengubah pengaturan tidak mengubah token yang sudah diberikan, dan segelnya masih cocok. Nama barunya ada di token berikutnya yang dia dapat",
        },
        {
          title: "Token salinan di laptop lain",
          question:
            "Budi menyalin JWT milik Ana ke laptopnya sendiri dan mengirimnya tanpa mengubah apa pun. Menurut server, itu siapa?",
          options: [
            "Budi, karena itu laptopnya",
            "Tidak ada, karena segelnya rusak",
            "Ana",
          ],
          why: "Segel cuma membuktikan bahwa token itu asli dan tidak diubah. Segel tidak memberi tahu siapa yang mengirimnya, jadi server membaca nama Ana. Session id yang disalin juga begitu. Karena itu tempat menyimpannya penting",
        },
      ],
    },
    storage: {
      title: "Di mana menyimpan token",
      summary: "Bandingkan localStorage, variabel, dan cookie",
      blocks: [
        {
          title: "Tiga tempat untuk menyimpan token",
          body: "Halaman biasanya menyimpan token di salah satu dari tiga tempat.\n\n`localStorage` tetap ada setelah halaman ditutup, tapi script mana pun di halaman bisa membacanya dengan `getItem`. Variabel lebih sulit dijangkau script lain, tapi kosong lagi setelah reload.\n\nCookie adalah teks kecil yang disimpan browser, dan browser sendiri yang mengirimnya ke situsnya. Kalau cookie itu punya `HttpOnly`, script tidak bisa membacanya. Untuk kebanyakan aplikasi web, JWT sebaiknya disimpan di cookie seperti itu.\n\nDi gambar ini, kunci emasnya adalah token dan pencurinya adalah script. Gantungannya localStorage, tangan Ana itu variabel, dan kotak terkuncinya cookie HttpOnly.",
        },
        {
          title: "Baca token dari script lain",
          prompt:
            "Halaman ini juga menampilkan iklan, dan script iklannya jalan berdampingan dengan kode milik situs. Tulis baris di script iklan (`the ad`) yang mencetak token login",
          cases: ["yang login orang lain"],
          hints: [
            "Semua script di halaman memakai localStorage yang sama. Iklan bisa menjangkaunya dengan cara yang sama seperti situsnya",
            "Situsnya menyimpan dengan setItem. Method untuk membacanya ada di langkah bacaan, dan cuma butuh namanya",
            "Panggil getItem di localStorage dengan nama token, lalu cetak hasilnya",
          ],
        },
        {
          title: "Token yang hilang setelah satu jam",
          question:
            "Ana login, menutup tab, lalu membuka situsnya lagi sejam kemudian. Dia harus login lagi, padahal token-nya belum kedaluwarsa. Tadinya token itu disimpan di mana?",
          options: [
            "Di localStorage",
            "Di variabel",
            "Di cookie HttpOnly yang berlaku sehari",
          ],
          why: "Variabel cuma ada selama halamannya terbuka. localStorage dan cookie yang berlaku sehari disimpan oleh browser, jadi di dua tempat itu token-nya masih ada",
        },
        {
          title: "Token yang tidak terlihat oleh script-mu",
          question:
            "Kamu mencetak semua cookie yang bisa dibaca script-mu, dan tidak ada token. Kodemu juga tidak mengirim token. Tapi di setiap request, server tetap tahu itu Ana. Token-nya ada di mana?",
          options: ["Di cookie HttpOnly", "Di localStorage", "Di variabel"],
          why: "Browser sendiri yang mengirim cookie-nya, dan HttpOnly menyembunyikannya dari script. Token di localStorage atau variabel cuma sampai ke server kalau kodemu sendiri yang membaca dan mengirimnya",
        },
        {
          title: "Cookie tanpa HttpOnly",
          question:
            "Rekan setimmu memindahkan token dari localStorage ke cookie tanpa HttpOnly. Sekarang script jahat di halaman itu bisa apa?",
          options: [
            "Tidak bisa apa-apa, karena script tidak bisa membaca cookie",
            "Membacanya, tapi cuma setelah reload",
            "Membacanya, sama seperti sebelumnya",
          ],
          why: "Tanpa HttpOnly, semua script di halaman bisa membaca cookie itu, sama seperti localStorage. Memindahkan token ke cookie baru berguna kalau HttpOnly juga dipasang",
        },
      ],
    },
    steal: {
      title: "Bagaimana script mencuri token",
      summary: "Lihat apa itu XSS, dan cara menampilkan komentar dengan aman",
      blocks: [
        {
          title: "XSS menjalankan script penyerang di halamanmu",
          body: "XSS (cross-site scripting) artinya script milik penyerang jalan di halamanmu. Misalnya, ada yang menulis komentar berisi kode tersembunyi, dan situsmu menampilkan komentar itu sebagai HTML. Lalu browser setiap pengunjung menjalankan kodenya.\n\nScript itu bisa melakukan apa yang bisa dilakukan script-mu sendiri. Kalau token-nya ada di localStorage, dia bisa membacanya dan mengirim salinannya ke penyerang. Dengan salinan itu, penyerang bisa memakai situsnya sebagai orang tersebut.\n\nKode di bawah menunjukkan dua cara menaruh teks di halaman. `innerHTML` membaca teksnya sebagai HTML, jadi kode tersembunyi bisa jalan. `textContent` cuma menampilkan teksnya.\n\nDi gambar ini, pencurinya adalah script dan kunci emasnya adalah token.",
          code: "title.innerHTML = name // bisa menjalankan kode\ntitle.textContent = name // cuma teks",
        },
        {
          title: "Tampilkan komentar tanpa menjalankannya",
          prompt:
            "Seorang pengunjung menulis komentar ini, dan `box` adalah elemen tempatnya. Gambar yang gagal dimuat menjalankan kode di `onerror`, dan kode itu akan memanggil `steal()`. Tampilkan komentarnya di `box`, supaya orang melihat persis apa yang diketik dan kode tersembunyinya tidak jalan",
          cases: ["komentarnya I <3 your cats"],
          hints: [
            "Browser cuma menjalankan kode tersembunyi itu kalau komentarnya dibaca sebagai HTML. Jadi berikan sebagai teks biasa",
            "Kode di langkah bacaan mengisi title dengan dua cara. Cuma satu yang bisa menjalankan kode",
            "Isi textContent milik box dengan komentarnya",
          ],
        },
        {
          title: "Teks mana yang bisa menyembunyikan script",
          question:
            "Halamanmu menampilkan tiga hal ini dengan innerHTML. Mana yang bisa dipakai penyerang untuk XSS?",
          options: [
            "Judul yang kamu tulis sendiri di kode",
            "Jumlah komentar",
            "Nama panggilan yang dipilih orang saat mendaftar",
          ],
          why: "Siapa pun bisa mendaftar, jadi penyerang bisa mengetik script sebagai nama panggilannya. Judulnya kamu tulis sendiri, dan jumlah komentar cuma angka. Jadi hati-hati dengan semua teks yang datang dari pengunjung, jangan cuma dengan komentar",
        },
        {
          title: "Setelah komentar jahatnya dihapus",
          question:
            "Sejam setelah dikirim, komentar jahat itu kamu temukan dan kamu hapus. Tapi Ana sudah membacanya sebelum itu, dan token-nya ada di localStorage. Apakah akunnya aman sekarang?",
          options: [
            "Ya, karena script-nya sudah hilang",
            "Tidak, salinannya berlaku sampai token-nya kedaluwarsa",
            "Ya, setelah dia me-reload halamannya",
          ],
          why: "Script itu sudah mengirim salinan token ke penyerang, dan salinannya bisa dipakai di komputernya. Menghapus komentar atau me-reload halaman tidak mengubah itu. Yang terlindungi cuma orang yang membuka halamannya mulai sekarang",
        },
      ],
    },
    "http-only": {
      title: "Apa yang dicegah HttpOnly",
      summary:
        "Lihat apa yang masih bisa dilakukan script jahat kalau cookie-nya tidak bisa dibaca",
      blocks: [
        {
          title: "HttpOnly menyembunyikan cookie, tapi cookie tetap dikirim",
          body: "Cookie dengan `HttpOnly` disembunyikan dari semua script di halaman. Jadi script jahat tidak bisa membaca token-nya, dan penyerang tidak mendapat salinan untuk dipakai di komputernya sendiri.\n\nTapi browser tetap menyertakan cookie itu di request ke situsmu, termasuk request yang dikirim script. Jadi selama Ana membuka halamannya, script jahat bisa mengirim request, misalnya untuk menghapus foto. Server melihat cookie Ana dan mengira dia yang memintanya.\n\nJadi HttpOnly membuat XSS tidak separah itu, tapi tidak mencegahnya. Kamu tetap harus menjaga supaya script jahat tidak masuk ke halamanmu.\n\nDi gambar ini, kotak terkuncinya adalah cookie HttpOnly dan pencurinya adalah script jahat.",
        },
        {
          title: "Apa yang bisa disalin script jahat",
          question:
            "Script jahat masuk ke halaman Ana. Apa yang bisa disalin lalu dikirim ke penyerang?",
          groups: ["Bisa disalin", "Tetap terkunci"],
          items: [
            {
              text: "Token login di cookie HttpOnly, selagi Ana membuka halamannya",
              why: "Browser tidak pernah memperlihatkan cookie HttpOnly ke script, dan halaman yang terbuka tidak mengubah itu",
            },
            {
              text: "Isi keranjang, di cookie yang dibuat rekan setim tanpa HttpOnly",
              why: "Yang menyembunyikan cookie cuma HttpOnly. Tanpa itu, semua script di halaman bisa membacanya",
            },
            {
              text: "Nomor kartu yang sedang diketik Ana di form milik situs itu sendiri",
              why: "HttpOnly cuma melindungi cookie. Semua script di halaman bisa membaca apa yang diketik orang di form",
            },
            {
              text: "Token baru yang datang di cookie HttpOnly selagi script-nya jalan",
              why: "Browser mengambil cookie itu dari jawaban server dan menyembunyikannya. Script tidak bisa melihatnya datang",
            },
            {
              text: "Pilihan mode gelap di localStorage",
              why: "Semua script di halaman bisa membaca localStorage. Untuk warna tema, itu tidak merugikan",
            },
            {
              text: "Alamat Ana, yang tampil di halaman setelah server mengenali cookie HttpOnly miliknya",
              why: "Flag itu menyembunyikan cookie, bukan jawaban server. Semua script bisa membaca isi halamannya",
            },
          ],
          hint: "Tanyakan ini untuk setiap kartu: apakah script milik situsnya sendiri bisa membacanya?",
        },
        {
          title: "Yang masih bisa dilakukan penyerang",
          question:
            "Ana membaca email, dan ada script jahat di halaman itu. Token-nya ada di cookie HttpOnly. Mana yang bisa dilakukan penyerang?",
          options: [
            "Menyuruh script mengirim email sebagai Ana",
            "Menyuruh script mencetak token-nya",
            "Menyuruh script mengirim token-nya ke server lain",
          ],
          why: "Script itu bisa mengirim request, dan browser menyertakan cookie-nya. Jadi server mengira Ana yang mengirim email. Untuk mencetak token atau mengirimnya ke tempat lain, script harus membacanya dulu, dan itu dicegah HttpOnly",
        },
        {
          title: "Setelah Ana menutup halamannya",
          question:
            "Ini hari berikutnya, dan Ana sudah menutup halamannya. Sekarang penyerang mau membaca email Ana dari laptopnya sendiri, dengan token Ana. Bisa?",
          options: [
            "Bisa, script-nya menyimpan cookie itu",
            "Bisa, sampai token-nya kedaluwarsa",
            "Tidak, dia tidak pernah punya token itu",
          ],
          why: "Script itu cuma bisa memakai cookie-nya di dalam browser Ana, dan berhenti waktu halamannya ditutup. Token-nya tidak pernah terbaca, jadi tidak ada yang bisa disimpan. Kalau di localStorage, penyerang punya salinan yang berlaku sampai kedaluwarsa",
        },
      ],
    },
    flags: {
      title: "Tiga flag yang melindungi cookie",
      summary: "Gunanya HttpOnly, Secure, dan SameSite masing-masing",
      blocks: [
        {
          title: "Server yang menentukan aturan untuk cookie",
          table: {
            caption: "Bagian-bagian dari header itu",
            head: ["Bagian", "Gunanya"],
            rows: [
              ["`token=eyJhbGci…`", "Nama dan nilai cookie-nya"],
              ["`HttpOnly`", "Menyembunyikan cookie dari script"],
              ["`Secure`", "Cuma mengirimnya lewat HTTPS"],
              [
                "`SameSite=Lax`",
                "Menentukan apakah cookie ikut kalau situs lain yang memulai request",
              ],
              ["`Path=/`", "Mengirimnya ke semua halaman di situs itu"],
            ],
          },
          body: "Cookie berasal dari server. Waktu menjawab login, server mengirim header `Set-Cookie`, dengan nama dan nilai cookie-nya. Setelah itu ada flag, yang memberi tahu browser bagaimana cookie ini harus diperlakukan.\n\nAda tiga flag untuk keamanan, dan masing-masing mencegah masalah yang berbeda. `HttpOnly` soal script di halaman, `Secure` soal jaringan, dan `SameSite` soal situs lain. Jadi cookie untuk login butuh ketiganya.\n\nTabelnya menjelaskan setiap bagian. Di bawahnya kamu lihat cara server menulisnya, dengan `;` di antara bagiannya. Header aslinya satu baris.",
          code: "Set-Cookie: token=eyJhbGci…;\n  HttpOnly;\n  Secure;\n  SameSite=Lax;\n  Path=/",
        },
        {
          title: "Tulis cookie session yang aman",
          prompt:
            "Ana login. Server menaruh id-nya, `s_81f3`, di cookie bernama `session`. Tulis header-nya. Script tidak boleh membaca cookie itu, browser tidak boleh mengirimnya lewat HTTP biasa, dan cookie-nya tidak ikut kalau form di situs lain mengirim request",
          hints: [
            "Soalnya menyebut tiga hal yang tidak boleh terjadi pada cookie ini. Masing-masing ada flag-nya",
            "Mulai dengan Set-Cookie: lalu tulis name=value. Setelah itu flag-nya, dengan ; di depan masing-masing",
            "Setelah session=s_81f3 kamu butuh HttpOnly, Secure, dan SameSite. SameSite butuh nilai, dan di sini Lax atau Strict sama-sama bisa",
          ],
        },
        {
          title: "Cookie di wifi kafe",
          question:
            "Ana memakai wifi sebuah kafe, dan tidak sengaja mengetik http://. Apa yang bisa salah dengan cookie ini?",
          options: [
            "Situs lain bisa mengirim form dengan cookie itu",
            "Orang di wifi yang sama bisa membaca token-nya",
            "Script di halaman bisa membaca token-nya",
          ],
          why: "Flag Secure tidak ada, jadi browser boleh mengirim cookie-nya lewat HTTP biasa. Di situ tidak ada yang dienkripsi, jadi orang lain di jaringan yang sama bisa membacanya. SameSite=Lax dan HttpOnly ada, jadi dua masalah lainnya tidak terjadi",
        },
        {
          title: "Script yang mencari cookie",
          question:
            "Cookie ini punya flag yang lain. Komentar seorang pengunjung menjalankan script di halaman. Apa yang bisa didapat script itu?",
          options: [
            "Token-nya",
            "Cuma nama cookie-nya",
            "Tidak ada, karena cookie-nya Secure",
          ],
          why: "Flag HttpOnly tidak ada, jadi semua script di halaman bisa membaca cookie itu. Secure cuma melindungi cookie selama dikirim lewat jaringan, dan tidak menyembunyikannya dari script",
        },
      ],
    },
    csrf: {
      title: "Bagaimana situs lain bisa memakai cookie-mu",
      summary: "Lihat cara kerja CSRF, dan bagaimana server mencegahnya",
      blocks: [
        {
          title: "CSRF mengirim request atas namamu",
          body: "Browser sendiri yang menyertakan cookie sebuah situs di request ke situs itu. Itu praktis, tapi situs lain bisa menyalahgunakannya. Halaman berisi kucing bisa punya form tersembunyi yang mengirim request ke bankmu. Kalau kamu sedang login di sana, cookie-mu bisa ikut, dan bank mengira kamu yang memintanya. Ini namanya CSRF, cross-site request forgery.\n\nDengan `SameSite=Lax`, browser tidak menyertakan cookie kalau form di situs lain mengirim POST. Request-nya tetap sampai, tapi bank tidak tahu itu dari siapa.\n\nDi gambar ini, asistennya adalah browser-mu dan kotak terkuncinya adalah cookie-mu. Penyerang tidak pernah melihat cookie itu, cuma ikut memakainya.",
        },
        {
          title: "CSRF kalau token-nya di variabel",
          question:
            "Sebuah aplikasi menyimpan token di variabel, dan kodenya sendiri yang memasang token itu di setiap request. Situs lain mengirim form tersembunyi ke aplikasi itu. Apa yang sampai di server aplikasinya?",
          options: [
            "Request dengan token",
            "Request tanpa token",
            "Tidak ada, karena browser memblokir form ke situs lain",
          ],
          why: "Yang disertakan browser sendiri cuma cookie. Token-nya ada di variabel, dan situs lain tidak bisa menjalankan kode aplikasi yang memasangnya. Jadi setiap tempat menyimpan login punya risikonya sendiri: token yang bisa dibaca kodemu bisa diambil script di halaman, dan cookie harus dilindungi dari CSRF",
        },
        {
          title: "Server mengecek dari mana request-nya",
          body: "`SameSite=Lax` saja tidak cukup. Browser tetap mengirim cookie kalau orang mengklik link ke situsmu. Semua subdomain situsmu juga dianggap situs yang sama, jadi subdomain yang diretas masih bisa mengirim form dengan cookie itu.\n\nKarena itu server ikut mengecek. Salah satu caranya membaca header `Origin`, yang dipasang browser di form yang dikirim dengan POST. Isinya situs asal request itu, misalnya `https://bank.example`.\n\nCara lain adalah token CSRF. Itu teks rahasia yang ditaruh server di halamannya sendiri, dan server cuma menerima request yang membawanya. Situs lain tidak bisa membaca halamanmu, jadi dia tidak tahu token itu.",
        },
        {
          title: "Terima cuma request dari situs bank sendiri",
          prompt:
            "Bank cuma menerima transfer yang dikirim dari situsnya sendiri, dan alamatnya ada di `site`. `origin` menunjukkan asal sebuah request. Tulis isi `check`: kembalikan `ok` kalau asalnya situs bank sendiri, dan `blocked` untuk origin lain",
          cases: [
            "form-nya datang dari https://notbank.example",
            "alamatnya mulai dengan http, bukan https",
            "situsnya https://shop.example",
          ],
          hints: [
            "Alamat ketiga awalnya seperti alamat bank, padahal itu milik evil.example. Siapa pun bisa menaruh bank.example di awal alamatnya sendiri",
            "Tidak cukup kalau cuma sebagian origin yang benar. Seluruh origin harus sama dengan site",
            'Kalau origin === site, return "ok". Setelah itu, return "blocked"',
          ],
        },
        {
          title: "Link yang mengubah sesuatu",
          question:
            "Ana sedang login di banknya, dan cookie-nya punya SameSite=Lax. Bank itu langsung menghapus akun begitu halaman di link ini dibuka. Ana mengklik link itu di situs lain. Apa yang terjadi?",
          options: [
            "Tidak terjadi apa-apa, karena cookie-nya tidak dikirim",
            "Browser memblokir link-nya",
            "Akunnya terhapus",
          ],
          why: "Dengan Lax, browser tetap mengirim cookie kalau orang mengklik link. Jadi bank tahu itu Ana, lalu menghapus akunnya. Karena itu membuka halaman seharusnya cuma menampilkan sesuatu. Untuk mengubah sesuatu, situsnya harus mewajibkan POST, karena dengan Lax cookie tidak ikut kalau situs lain yang mengirimnya",
        },
      ],
    },
    refresh: {
      title: "Access token dan refresh token",
      summary:
        "Membuat token curian cepat kedaluwarsa, tanpa sering membuat orang login lagi",
      blocks: [
        {
          title: "Satu token pendek dan satu token panjang",
          body: "Token yang dicuri berlaku sampai kedaluwarsa. Kalau umurnya cuma 15 menit, pencuri tidak bisa berbuat banyak. Tapi tidak ada yang mau login setiap 15 menit.\n\nJadi waktu login kamu mendapat dua token. Access token ikut di setiap request dan cepat kedaluwarsa. Refresh token berlaku lebih lama, dan browser cuma memakainya untuk mendapat access token baru.\n\nSetiap kali itu terjadi, server juga mengganti refresh token-nya, jadi satu refresh token cuma berlaku sekali. Kalau yang lama muncul lagi, server tahu ada salinannya, lalu membatalkan login itu.\n\nDi gambar ini, tiket harian adalah access token, kartu member adalah refresh token, dan resepsionis adalah server.",
        },
        {
          title: "Hitung kapan access token kedaluwarsa",
          prompt:
            "`login` adalah saat Ana login, dalam milidetik, seperti hasil `Date.now()`. JWT menghitung `exp` dalam detik. Cetak `exp` untuk access token yang berlaku 15 menit sejak saat itu",
          cases: ["login-nya 1767225600000"],
          hints: [
            "Di sini ada tiga satuan: milidetik, detik, dan menit. Ubah semuanya jadi detik dulu",
            "Satu detik itu 1000 milidetik, dan satu menit itu 60 detik",
            "Bagi login dengan 1000, lalu tambah 15 kali 60",
          ],
        },
        {
          title: "Tentukan apa yang dilakukan browser berikutnya",
          prompt:
            "`pass` adalah access token dan `card` adalah refresh token. Tulis isi `next`: kembalikan `ok` selama pass masih berlaku, `refresh` kalau cuma card yang masih berlaku, dan `log in` kalau keduanya sudah kedaluwarsa. Token berlaku sebelum detik di `exp`-nya, dan mulai detik itu tidak lagi",
          cases: [
            "pass habis di 300 dan card di 600",
            "card habis lebih dulu daripada pass",
            "pass lalu card habis tepat di detik ini",
          ],
          hints: [
            "Selama pass masih berlaku, browser tidak butuh card. Jadi mana yang kamu cek dulu?",
            "Token masih berlaku selama exp-nya lebih besar dari now. Cek pass dulu, setelah itu card",
            'Kalau pass.exp > now, return "ok". Kalau card.exp > now, return "refresh". Setelah keduanya, return "log in"',
          ],
        },
        {
          title: "Kalau refresh token dipakai dua kali",
          question:
            "Pencuri menyalin refresh token Ana dan memakainya lebih dulu. Sejam kemudian, browser Ana mengirim refresh token yang sama. Apa yang harus dilakukan server?",
          options: [
            "Beri Ana dua token baru, karena dia yang asli",
            "Batalkan login-nya, jadi keduanya harus login lagi",
            "Beri keduanya dua token baru",
          ],
          why: "Server cuma melihat token yang sama datang dua kali, dan tidak bisa tahu yang mana Ana. Jadi login untuk keduanya dibatalkan. Ana bisa login lagi dengan password-nya, dan pencuri tidak punya password itu",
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
      title: "Cara logout yang benar",
      summary:
        "Lihat kenapa JWT susah dibatalkan, dan apa yang bisa dilakukan server",
      blocks: [
        {
          title: "Menghapus cookie saja tidak cukup",
          body: "Waktu kamu logout, server menyuruh browser-mu menghapus cookie-nya. Untuk browser-mu sendiri itu cukup. Tapi kalau ada yang mencuri salinan token-nya, salinan itu masih ada di komputernya.\n\nAccess token itu JWT. Server cuma mengecek segel dan waktunya, dan tidak mencarinya di daftar. Jadi salinan itu berlaku sampai kedaluwarsa, juga setelah kamu logout.\n\nKarena itu server juga membatalkan refresh token-mu, yang memang dicatat di sebuah daftar. Access token yang dicuri kedaluwarsa dalam beberapa menit, dan dengan refresh token yang sudah dibatalkan tidak ada yang bisa mendapat yang baru. Jadi makin pendek umur access token, makin cepat pencuri tidak bisa masuk lagi.",
        },
        {
          title: "Hapus cookie waktu logout",
          prompt:
            "Bagian pertama menunjukkan cara server memasang cookie waktu Ana login. Sekarang dia menekan tombol logout. Tulis header jawaban server, supaya browser-nya langsung menghapus token itu",
          hints: [
            "Server bisa mengirim cookie dengan nama yang sama sekali lagi. Yang baru menggantikan yang lama",
            "Max-Age menentukan berapa detik browser menyimpan cookie-nya. Sekarang harusnya berapa detik?",
            "Kosongkan nilai token, biarkan Path=/ tetap sama, dan isi Max-Age dengan 0",
          ],
        },
        {
          title: "Logout di semua perangkat lain",
          prompt:
            "`tokens` berisi refresh token dari setiap login dan pemiliknya. Seseorang mau logout di semua perangkatnya yang lain. `name` adalah orangnya, dan `here` adalah token perangkat yang sedang dia pakai, jadi itu tetap ada. Token milik orang lain juga tetap ada. Loop-nya menelusuri setiap `id` dengan `owner`-nya, dan `tokens.delete(id)` membatalkan satu token",
          cases: [
            "Ana melakukannya dari perangkat dengan r_52c9",
            "Budi cuma login di satu perangkat",
          ],
          hints: [
            "Ada dua hal yang harus benar sebelum sebuah token boleh dihapus",
            "Apakah token itu milik orang ini? Lalu apakah berbeda dari here? !== artinya tidak sama, dan && di antara dua pengecekan artinya keduanya harus benar",
            "Kalau owner === name && id !== here, hapus id itu dari tokens",
          ],
        },
        {
          title: "Token curian setelah logout",
          question:
            "Pencuri punya salinan access token Ana, dan token itu kedaluwarsa pukul 10:10. Ana logout pukul 10:00, dan server membatalkan refresh token-nya. Kapan pencuri itu masih bisa masuk?",
          options: [
            "Pukul 10:05, tapi tidak pukul 10:15",
            "Pukul 10:05 dan pukul 10:15",
            "Tidak bisa lagi setelah pukul 10:00",
          ],
          why: "Logout tidak mengubah access token yang disalin pencuri. Segel dan waktunya masih sah sampai pukul 10:10, jadi pukul 10:05 token itu berlaku. Pukul 10:15 sudah kedaluwarsa, dan pencuri tidak bisa mendapat yang baru karena refresh token-nya dibatalkan",
        },
        {
          title: "Hentikan sebuah login saat itu juga",
          question:
            "Sebuah bank harus bisa membuat seseorang logout saat itu juga. Mereka memakai JWT yang berlaku 24 jam. Apa solusinya?",
          options: [
            "Tambahkan HttpOnly di cookie",
            "Pakai secret yang lebih panjang",
            "Cek daftar di server di setiap request",
          ],
          why: "Segel JWT itu tetap cocok selama 24 jam, jadi server butuh alasan lain untuk menolaknya. Itu bisa daftar token yang dibatalkan. Atau bank memakai session id, yang memang dicari server di setiap request. HttpOnly dan secret yang lebih panjang tidak menghentikan token yang sudah diberikan",
        },
      ],
    },
    pick: {
      title: "Pilih tempat menyimpan login",
      summary: "Pakai yang sudah kamu tahu di lima kasus nyata",
      blocks: [
        {
          title: "Apa yang dicegah setiap perlindungan",
          body: "Untuk kebanyakan aplikasi web, token login sebaiknya disimpan di cookie dengan `HttpOnly`, `Secure`, dan `SameSite`, bukan di `localStorage`.\n\nCookie itu saja tidak mencegah semua serangan. Script jahat di halamanmu masih bisa mengirim request, dan salinan yang bocor lewat cara lain masih berlaku sampai kedaluwarsa. Jadi login yang aman punya beberapa perlindungan, dan masing-masing mencegah masalah yang berbeda. Kalau salah satunya gagal, yang lain masih ada.\n\nTabel ini berisi semuanya. Pakai tabelnya di soal-soal berikutnya: lihat apa yang dilakukan sebuah situs, lalu cari perlindungan yang belum ada.",
          table: {
            caption: "Perlindungan untuk sebuah login",
            head: ["Yang kamu lakukan", "Yang dicegah"],
            rows: [
              ["Pasang `HttpOnly`", "Script membaca token-nya"],
              ["Pasang `Secure`", "Token dikirim lewat HTTP biasa"],
              [
                "Tampilkan teks dari pengunjung sebagai teks saja",
                "Script jahat di halamanmu",
              ],
              [
                "Pasang `SameSite` dan cek `Origin`",
                "Situs lain mengirim request atas namamu",
              ],
              [
                "Buat access token cepat kedaluwarsa",
                "Token curian berlaku lama",
              ],
              [
                "Batalkan refresh token waktu logout",
                "Token baru setelah logout",
              ],
            ],
          },
        },
        {
          title: "Kasus 1: cookie sebuah toko online",
          question:
            "Sebuah toko online menyimpan JWT di cookie di bawah ini, selama 30 hari. Tidak ada refresh token. Apa titik terlemah dari login ini?",
          options: [
            "Script bisa membaca token-nya",
            "Orang di wifi yang sama bisa membaca token-nya",
            "Salinan curian berlaku berminggu-minggu",
          ],
          why: "Ketiga flag-nya ada, jadi script tidak bisa membaca token dan token tidak pernah dikirim lewat HTTP biasa. Tapi `Max-Age=2592000` itu 30 hari dalam detik, dan JWT-nya berlaku selama itu juga. Kalau ada salinan yang bocor lewat cara lain, pencuri bisa memakainya berminggu-minggu",
        },
        {
          title: "Kasus 2: yang boleh ada di localStorage",
          question:
            "Situsmu menyimpan tiga hal: token login, pilihan mode gelap, dan kata terakhir yang dicari orang. Mana yang boleh ada di localStorage?",
          options: [
            "Ketiganya, asal token-nya punya signature",
            "Mode gelap dan kata pencarian",
            "Tidak ada",
          ],
          why: "Semua script di halaman bisa membaca localStorage. Tidak ada yang bisa login dengan warna tema atau kata pencarian, tapi dengan token bisa. Signature cuma mencegah orang mengubah token-nya, dan salinannya tetap berlaku",
        },
        {
          title: "Kasus 3: halaman tanpa server sendiri",
          question:
            "Halamanmu tidak punya server sendiri. Halaman itu memakai API perusahaan lain, yang meminta token di header. Jadi kodemu harus bisa membaca token-nya. Tempat mana yang risikonya paling kecil?",
          options: [
            "Variabel",
            "localStorage",
            "Cookie yang bisa dibaca script-mu",
          ],
          why: "Script jahat bisa membaca localStorage dan cookie seperti itu dengan satu baris. Variabel lebih sulit dijangkau, dan kosong setelah reload, tapi script masih mungkin mendapatkannya. Lebih aman kalau kamu menambah server kecil yang menyimpan token-nya, dan memberi halamanmu cookie HttpOnly",
        },
        {
          title: "Kasus 4: bisakah celah XSS menunggu?",
          question:
            "Ada yang melaporkan celah XSS di situsmu. Rekan setimmu bilang itu bisa nanti saja, karena token login ada di cookie HttpOnly. Apa yang benar dari pendapatnya? Lalu kenapa kamu tetap harus memperbaikinya hari ini?",
          sample:
            "Dia benar bahwa script itu tidak bisa membaca token-nya, jadi tidak ada yang bisa menyalinnya lalu memakainya nanti di komputer lain. Tapi script itu jalan di halaman kita, dan browser menyertakan cookie di setiap request yang dikirimnya. Selama seseorang membuka halaman itu, penyerang bisa melakukan apa pun yang bisa dilakukan orang itu. Jadi celahnya harus kita perbaiki sekarang.",
        },
        {
          title: "Kasus 5: apa yang diperbaiki dulu",
          question:
            "Kamu mengecek cara sebuah situs mengurus login, dan apa saja yang disimpannya di browser. Mana yang tidak bisa menunggu sampai besok?",
          groups: ["Perbaiki hari ini", "Biarkan saja"],
          items: [
            {
              text: "Cookie login punya HttpOnly dan SameSite, tapi tanpa Secure. Situsnya masih bisa dibuka lewat HTTP biasa",
              why: "Tanpa Secure, browser boleh mengirim cookie-nya lewat HTTP biasa, dan di situ siapa pun di wifi yang sama bisa membacanya",
            },
            {
              text: "Pilihan bahasa disimpan di localStorage, jadi semua script bisa membacanya",
              why: "Tidak ada yang bisa login dengan pilihan bahasa, jadi salinannya tidak berguna untuk pencuri",
            },
            {
              text: "Cookie login tanpa HttpOnly, karena halamannya membaca nama dari token",
              why: "Sekarang semua script bisa membaca token-nya, apa pun alasannya. Server bisa mengirim namanya secara terpisah, jadi cookie-nya bisa memakai HttpOnly",
            },
            {
              text: "Logout menghapus cookie-nya, tapi refresh token masih berlaku di server",
              why: "Pencuri yang punya salinan refresh token masih bisa mendapat access token baru. Server juga harus membatalkannya",
            },
            {
              text: "Access token 15 menit dan refresh token yang bisa dibatalkan server, di cookie dengan semua flag",
              why: "Script tidak bisa membaca cookie ini dan HTTP biasa tidak pernah membawanya. Token pertama cepat kedaluwarsa, dan yang kedua bisa dibatalkan server",
            },
            {
              text: "Cookie yang mengingat banner sudah ditutup, tanpa flag sama sekali",
              why: "Isinya cuma tanda bahwa seseorang menutup banner. Tidak ada yang bisa login dengan itu, jadi kalau bocor pun tidak merugikan",
            },
          ],
          hint: "Tanyakan ini untuk setiap kartu: apakah pencuri bisa mendapat sesuatu di sini untuk masuk sebagai orang lain?",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Login untuk perpustakaan",
      summary:
        "Putuskan siapa yang boleh membuka halaman, dan di mana login-nya disimpan",
      blocks: [
        {
          title: "Anggota dan petugas butuh login",
          body: "Sebuah perpustakaan menaruh katalognya di internet. Anggota ingin melihat buku apa saja yang mereka pinjam, dan petugas ingin mengubah pinjaman semua orang di sana. Tapi situsnya belum punya login, jadi siapa pun bisa membuka halaman petugas.\n\nKamu yang membuat login itu. Perpustakaannya memilih session id, dan daftar session-nya disimpan di server.\n\nMula-mula kamu menulis pengecekan untuk halaman petugas. Lalu ada laptop yang dicuri, dan kamu menjelaskan apa artinya untuk session id itu. Terakhir, perpustakaan memasang tombol chat dari perusahaan lain, dan kamu memberi tahu apa yang bisa salah.",
        },
        {
          title: "Jaga halaman petugas",
          prompt:
            "Cuma petugas yang boleh membuka halaman ini. Tulis isi `openStaffPage`. Kembalikan status code yang tepat untuk id yang tidak dikenal server, untuk anggota, dan untuk petugas",
          cases: ["Siti petugas dan Ana sudah bukan"],
          hints: [
            "Server punya dua pertanyaan, dengan urutan ini: siapa orangnya, dan bolehkah dia membuka halaman ini?",
            "Jawaban pertanyaan pertama ada di Map. Apa yang kamu kembalikan kalau id-nya tidak ada di situ? Lalu field mana yang memberi tahu bahwa seseorang petugas?",
            "Kalau !sessions.has(id), return 401. Kalau !sessions.get(id).staff, return 403. Setelah itu, return 200",
          ],
        },
        {
          title: "Hentikan login di laptop yang dicuri",
          question:
            "Laptop seorang petugas dicuri. Perpustakaan mau login itu berhenti berlaku sekarang juga. Kenapa bagus mereka memilih session id?",
          options: [
            "Server bisa menghapus id itu dari daftarnya, dan setelah itu id-nya tidak berlaku lagi",
            "Session id lebih cepat kedaluwarsa daripada JWT",
            "Pencuri tidak bisa membaca session id",
          ],
          why: "Server mencari id itu di setiap request, jadi id yang sudah tidak ada di daftar mendapat 401. JWT membawa datanya sendiri, dan server tidak mencari apa-apa. Jadi JWT yang dicuri tetap berlaku sampai kedaluwarsa",
        },
        {
          title: "Tombol chat dari perusahaan lain",
          question:
            "Perpustakaan memasang tombol chat dari perusahaan lain. Tombol itu sebuah script yang jalan di setiap halaman. Session id-nya ada di localStorage. Apa yang bisa dilakukan script itu kalau perusahaannya diretas? Lalu di mana kamu akan menyimpan id-nya?",
          sample:
            "Semua script di halaman bisa membaca localStorage, termasuk yang dari perusahaan lain. Tombol chat yang diretas bisa mengirim session id setiap pengunjung ke penyerang, dan dengan salinan itu penyerang login sebagai anggota tersebut. Aku akan menyimpan id-nya di cookie HttpOnly. Browser tetap mengirimnya di setiap request, tapi tidak ada script yang bisa membacanya.",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Amankan toko sebelum dibuka",
      summary: "Tutup tiga celah keamanan di sebuah toko kecil",
      blocks: [
        {
          title: "Tiga celah, dan besok tokonya buka",
          body: "Sebuah toko online kecil buka besok, dan pemiliknya memintamu mengecek apakah situsnya aman. Kalau dipakai biasa, semuanya kelihatan baik-baik saja. Tapi kamu menemukan tiga celah keamanan yang bisa dipakai penyerang untuk merugikan pelanggannya.\n\nYang pertama ada di halaman pencarian, yang kedua di cookie untuk login, dan yang ketiga di cara server menerima pesanan.\n\nKamu menutupnya satu per satu: kamu menulis baris yang menampilkan pencarian, header untuk cookie-nya, dan pengecekan untuk request yang masuk. Terakhir, pemiliknya mau menghemat waktu dan bertanya sesuatu kepadamu.",
        },
        {
          title: "Tampilkan kata pencarian dengan aman",
          prompt:
            "Halaman ini mengulang kata yang dicari orang. Siapa pun bisa membuat link yang sudah berisi pencarian dan mengirimnya ke pelanggan, jadi kata itu bisa berisi kode. Isi `title` dengan `Results for:` dan katanya, dengan spasi di antaranya. Orang harus melihat kata itu persis seperti yang diketik, dan tidak boleh ada yang jalan di dalamnya",
          cases: ["ada yang mencari tea"],
          hints: [
            "Kata itu bisa datang dari orang tak dikenal, jadi browser tidak boleh membacanya sebagai HTML",
            "Kamu sudah tahu dua cara menaruh teks di elemen. Salah satunya cuma menampilkannya sebagai teks",
            "Isi textContent dari title dengan template string yang memuat katanya",
          ],
        },
        {
          title: "Lindungi cookie login",
          prompt:
            "Setelah login, sekarang server mengirim `Set-Cookie: shop=a91c; Path=/`. Tulis header yang lebih aman dengan nama dan nilai yang sama. Script tidak boleh membaca cookie itu, browser tidak boleh mengirimnya lewat HTTP biasa, dan cookie-nya tidak ikut kalau form di situs lain mengirim request",
          hints: [
            "Ada tiga hal yang tidak boleh terjadi pada cookie ini. Masing-masing ada flag-nya",
            "Biarkan header yang sudah ada dan tambahkan flag-nya, dengan ; di depan masing-masing. Satu dari ketiganya butuh nilai",
            "Tambahkan HttpOnly, Secure, dan SameSite=Lax setelah Path=/",
          ],
        },
        {
          title: "Terima pesanan cuma dari toko sendiri",
          prompt:
            "Di toko ini, GET cuma menampilkan halaman, jadi boleh datang dari situs mana pun. Method yang lain mengubah sesuatu, jadi harus datang dari `site` milik toko. Tulis isi `allow`: kembalikan `ok` kalau request-nya boleh lanjut, dan `blocked` kalau tidak",
          cases: [
            "situs lain mengirim DELETE",
            "alamatnya cuma mirip di awalnya dengan alamat toko",
          ],
          hints: [
            "Ada dua alasan untuk menjawab ok. Request yang lain diblokir",
            "Lihat method-nya dulu. Origin baru penting kalau bukan GET, dan harus persis sama dengan alamat toko",
            'Kalau method === "GET", return "ok". Kalau origin === site, return "ok". Setelah itu, return "blocked"',
          ],
        },
        {
          title: "Cukupkah HttpOnly untuk sekarang?",
          question:
            "Pemiliknya buru-buru dan bertanya: bisakah sekarang kita cuma menambah HttpOnly di cookie yang lama, dan memperbaiki sisanya bulan depan? Ceritakan satu serangan yang tetap berhasil, dan jelaskan kenapa server menerimanya.",
          sample:
            "HttpOnly cuma mencegah script membaca cookie. Script jahat yang masuk lewat halaman pencarian tetap bisa mengirim pesanan selama halamannya terbuka, dan browser sendiri yang menyertakan cookie-nya. Server melihat request biasa dari pelanggan yang sudah login, jadi pesanannya diterima. Makanya ketiga celah itu harus ditutup sebelum tokonya buka.",
        },
      ],
    },
    "checkpoint-advanced": {
      title: "Login untuk sebuah bank",
      summary:
        "Ketahui kalau ada token yang dicuri, dan hentikan login saat itu juga",
      blocks: [
        {
          title: "Yang terjadi setelah token dicuri",
          body: "Kamu mengambil alih login sebuah bank kecil. Login itu memakai access token yang cepat kedaluwarsa dan refresh token yang berlaku lebih lama. Keduanya ada di cookie dengan semua flag yang tepat.\n\nTetap saja, bank harus siap kalau suatu hari ada yang mendapat salinan token. Sekarang server tidak akan menyadarinya, dan customer service tidak bisa menghentikan pencurinya.\n\nKamu menulis function yang menukar refresh token dan menyadari kalau ada yang disalin. Lalu kamu menulis pengecekan yang jalan di setiap request, supaya login yang dicuri bisa dihentikan. Setelah itu pemiliknya mau membuang satu bagian, dan kamu menjelaskan apa akibatnya.",
        },
        {
          title: "Tukar refresh token dan sadari salinannya",
          prompt:
            "Setiap refresh token cuma berlaku sekali, dan `cards` berisi token yang dikenal server. Tulis isi `refresh`. Untuk id yang tidak ada di `cards`, kembalikan `log in`. Untuk token yang belum dipakai, tandai sudah dipakai lalu kembalikan `new pass`. Token yang sudah pernah dipakai berarti ada salinannya: isi `cancelled` dengan true dan kembalikan `log in`",
          cases: ["token itu tidak dikenal"],
          hints: [
            "Ada tiga jenis token: tidak dikenal, belum dipakai, dan sudah dipakai. Jenis mana yang bisa kamu tangani dulu?",
            "Setelah tahu id-nya ada di Map, ambil card-nya. Field used membedakan dua jenis lainnya, dan card yang belum dipakai harus diubah",
            'Kalau !cards.has(id), return "log in". Kalau card-nya sudah dipakai, isi cancelled dengan true dan return "log in". Kalau tidak, isi used dengan true dan return "new pass"',
          ],
        },
        {
          title: "Tolak login yang sudah dihentikan",
          prompt:
            "Customer service harus bisa menghentikan login yang dicuri dalam sedetik, dan `blocked` berisi login yang sudah mereka hentikan. Tulis isi `check`, yang jalan di setiap request. Kembalikan 401 mulai dari detik di `exp`, dan juga kalau login dari `pass` ini diblokir. Untuk yang lain, kembalikan 200",
          cases: ["pass-nya habis tepat di detik ini"],
          hints: [
            "Ada dua alasan yang berbeda untuk menjawab 401",
            "Alasan yang satu soal waktu, dan yang lain soal Map berisi login yang diblokir. Pass-nya memberi tahu dia milik login yang mana",
            "Kalau pass.exp <= now, return 401. Kalau blocked.has(pass.login), return 401. Setelah itu, return 200",
          ],
        },
        {
          title: "Bisakah bank membuang daftarnya?",
          question:
            "Kata pemiliknya: mengecek daftar login yang diblokir di setiap request membuat situsnya lebih lambat. Buang saja, dan buat access token kedaluwarsa setelah 5 menit. Apa untungnya untuk bank? Apa yang masih bisa salah? Lalu apa pilihanmu untuk sebuah bank?",
          sample:
            "Tanpa daftar itu, server menghemat satu pencarian di setiap request, dan itu keuntungan utama JWT. Tapi tidak ada yang bisa menghentikan access token yang dicuri, jadi pencuri punya waktu sampai 5 menit untuk memindahkan uang. Untuk bank aku tetap memakai daftarnya, paling tidak untuk kirim uang, karena satu pencarian kecil lebih murah daripada satu transfer yang dicuri. Untuk halaman yang cuma menampilkan berita, 5 menit tidak apa-apa.",
        },
      ],
    },
  },
}
