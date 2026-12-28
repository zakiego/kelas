import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const logInWithAnotherSite: LessonTexts["paths"]["log-in-with-another-site"] =
  {
    title: "Login lewat situs lain",
    summary:
      'Apa yang terjadi di balik tombol "Lanjutkan dengan", dan apa saja yang bisa salah',
    levels: {
      intermediate: {
        goal: 'memasang tombol "Lanjutkan dengan" dan menjelaskan tiap redirect',
        needs: "Auth Menengah, dan isi sebuah JWT",
      },
    },
    lessons: {
      "own-key": {
        title: "Jangan bagikan password",
        summary: "Beri izin ke sebuah aplikasi tanpa menyerahkan akunmu",
        blocks: [
          {
            title: "Kunci untuk satu kamar",
            body: "Sebuah toko cetak perlu foto yang Ana simpan di situs foto. Memberi password ke toko itu seperti menyerahkan kunci seisi rumah. OAuth adalah cara standar untuk menghindarinya: situs foto membuat kunci terpisah yang cuma membuka kamar foto, dan Ana bisa membatalkannya. Kunci itu namanya access token. Password Ana tidak pernah keluar dari situs foto.",
          },
          {
            title: "Apa yang didapat tokonya",
            question:
              'Di toko itu Ana menekan tombol "Lanjutkan dengan Photos", login di situs foto, lalu menyetujui: baca foto saya, lihat nama saya. Apa yang akhirnya dipegang tokonya?',
            groups: ["Toko punya", "Tidak pernah"],
            items: [
              {
                text: "Password yang Ana ketik untuk login di situs foto",
                why: "Dia mengetiknya di halaman milik situs foto. Saat itu dia sudah meninggalkan halaman toko",
              },
              {
                text: "Token yang bisa memuat foto liburannya",
                why: "Itu yang dia setujui. Kunci ini terpisah, dibuat khusus untuk toko ini",
              },
              {
                text: "Kode dari HP-nya yang diminta situs foto",
                why: "Cara dia membuktikan dirinya cuma urusan dia dan situs foto. Toko cuma diberi tahu bahwa itu berhasil",
              },
              {
                text: "Namanya, yang ada di daftar yang dia setujui",
                why: "Semua yang ada di daftar itu sampai ke toko. Jadi baca dulu sebelum setuju",
              },
              {
                text: "Isi kotak email-nya, yang juga ada di situs foto itu",
                why: "Akunnya sama, tapi ini tidak ada di daftar. Untuk itu toko harus minta izin lagi",
              },
            ],
            hint: "Tanyakan ini untuk tiap kartu: apakah ini ada di daftar yang Ana setujui?",
          },
          {
            title: "Tidak mencetak lagi",
            question:
              "Ana sudah tidak memakai toko itu, dan tidak mau foto barunya bisa dilihat. Apa cara tercepat supaya pasti?",
            options: [
              "Logout dari toko itu di semua perangkatnya",
              "Batalkan akses toko itu di situs foto",
              "Hapus cookie milik toko itu di browser-nya",
            ],
            why: "Kuncinya ada di server toko, jadi apa pun yang dia lakukan di browser tidak mengambilnya. Situs foto yang membuatnya, dan di sana dia bisa membatalkan yang satu ini saja. Cuma foto yang sudah disalin toko tetap ada di toko",
          },
          {
            title: "Kami ambilkan untukmu",
            question:
              "Aplikasi lain punya form: ketik password situs fotomu di sini, nanti kami ambilkan fotonya. Aplikasinya jujur. Kenapa ini tetap ide buruk?",
            options: [
              "Aplikasi itu bisa melakukan semua yang Ana bisa",
              "Aplikasi itu harus meminta password-nya lagi untuk tiap foto",
              "Aplikasi itu dapat fotonya, tapi kualitasnya jauh lebih rendah",
            ],
            why: "Yang diperlukan cuma foto, tapi yang didapat seluruh akunnya, setidaknya sampai Ana mengganti password. Dan aplikasi jujur pun bisa dibobol",
          },
        ],
      },
      "round-trip": {
        title: "Perjalanan bolak-balik",
        summary: "Sebuah kode kembali lewat browser, lalu ditukar jadi token",
        blocks: [
          {
            title: "Pergi, lalu kembali",
            body: "Toko mengirim browser Ana ke situs foto dengan sebuah catatan: siapa yang minta, dan minta apa. Di sana dia login dan setuju. Browser-nya kembali membawa kode, seperti tiket penitipan barang. Lalu server toko sendiri yang menyerahkan tiket itu, bersama secret yang cuma dimiliki toko, dan mendapat token-nya.",
            code: "https://photos.example/authorize\n?response_type=code\n  Kirim dia kembali dengan kode\n&client_id=prints\n  Siapa yang meminta\n&redirect_uri=\n https://prints.example/back\n  Alamat kembalinya, yang sudah\n  didaftarkan toko sebelumnya\n&scope=photos.read\n  Untuk apa\n\nLalu kembali:\nhttps://prints.example/back\n?code=c_71d0\n\nBelum selesai: dua pelajaran\nlagi untuk state dan PKCE",
          },
          {
            title: "Langkah-langkah login",
            prompt:
              "Ana menekan `Continue with Photos` di toko cetak foto. Susun langkahnya sampai toko mendapat fotonya. Dua langkah tidak boleh pernah terjadi",
            actors: ["Toko", "Situs foto"],
            pieces: [
              {
                text: "Mengirim browser Ana ke situs foto, beserta apa yang ingin dibaca",
              },
              {
                text: "Meminta Ana login, lalu bertanya apakah toko boleh membaca fotonya",
                early:
                  "Browser Ana belum sampai di situs foto, dan situs itu belum tahu aplikasi mana yang meminta",
              },
              {
                text: "Mengirim browser Ana kembali ke toko, dengan authorization code di alamatnya",
                early:
                  "Ana belum setuju. Situs foto baru membuat code setelah itu",
              },
              {
                text: "Mengirim code dan secret miliknya langsung ke server situs foto",
                early:
                  "Toko belum punya code. Toko mendapatkannya saat browser Ana kembali",
              },
              {
                text: "Memeriksa code dan secret, lalu menjawab dengan access token",
                early:
                  "Situs foto belum menerima code dan secret, jadi belum bisa tahu siapa yang meminta",
              },
              {
                text: "Mengambil foto dengan access token",
                early:
                  "Toko belum punya access token, jadi situs foto menolak permintaannya",
              },
            ],
            extra: [
              {
                text: "Meminta password situs foto milik Ana",
                why: "Dengan password itu, toko bisa melakukan semua yang bisa dilakukan Ana. Ana cuma mengetiknya langsung di situs foto itu",
              },
              {
                text: "Menaruh access token di alamat browser Ana",
                why: "Alamat tersimpan di riwayat browser dan di log, dan siapa pun yang menemukan token di situ bisa memakainya. Jadi token cuma dikirim dari server ke server",
              },
            ],
            hint: "Lihat apa yang dipakai tiap langkah: persetujuan Ana, code, secret, atau token. Langkah mana yang memberikannya ke toko?",
            why: "Ini authorization code flow di OAuth. Code-nya lewat browser Ana, tempat orang lain mungkin melihatnya, tapi code saja tidak bisa dipakai. Toko menukarnya dengan token dari server ke server, bersama secret yang tidak pernah dilihat browser Ana",
          },
          {
            title: "Dia kembali",
            prompt:
              "Browser-nya kembali ke toko. `query` berisi semua yang ada di belakang tanda tanya di alamatnya. Tulis isi `back`: kembalikan kodenya, atau `no access` kalau yang ada malah `error`. Itu yang datang kalau Ana menolak, atau kalau ada yang rusak",
            cases: [
              "yang kembali orang lain, dengan kode lain",
              "ada hal lain yang salah di situs foto",
            ],
            hints: [
              "Ada juga orang yang menekan Tolak. Lihat dua alamat di bawah kodemu: apa bedanya?",
              "query.get membaca satu nama dari alamatnya. Kalau tidak ada, hasilnya null",
              'Kalau query.get("error") ada, return "no access". Setelah itu, return query.get("code")',
            ],
          },
          {
            title: "Alamat yang hampir benar",
            question:
              "Situs foto menerima permintaan atas nama toko itu, dengan redirect_uri ini. Apa yang harus dilakukannya?",
            code: "https://prints.example.q.example",
            options: [
              "Lanjut, karena awal alamatnya sama dengan alamat toko",
              "Berhenti, karena alamat tidak boleh punya titik sebanyak itu",
              "Berhenti, karena ini bukan alamat yang didaftarkan toko",
            ],
            why: "Kode cuma dikirim ke alamat yang sudah didaftarkan toko, dan dibandingkan huruf demi huruf. Kalau tidak, siapa pun bisa membuat kode Ana dikirim ke situsnya sendiri",
          },
        ],
      },
      state: {
        title: "Ini login milik siapa",
        summary: "Tolak login yang dimulai orang lain",
        blocks: [
          {
            title: "Dua potongan karcis",
            body: "Penyerang memulai login, berhenti tepat sebelum selesai, lalu mengirim link terakhirnya ke Ana, dengan kode miliknya di dalamnya. Kalau Ana mengkliknya, dia masuk ke toko, tapi di akun penyerang. Jadi toko merobek karcis jadi dua saat login dimulai. Satu potong tinggal di browser sebagai cookie, satu lagi ikut pergi sebagai `state`. Saat kembali ke toko, keduanya harus cocok.",
          },
          {
            title: "Cocokkah potongannya",
            prompt:
              "Ada yang kembali ke toko. `query.state` adalah potongan dari alamat, `cookie.state` potongan dari browser. Tulis isi `check` supaya mengembalikan `go on` kalau cocok dan `stop` kalau tidak. Kalau dua-duanya tidak ada, itu juga bukan cocok",
            cases: [
              "ini login lain, lalu login yang potongan di alamatnya hilang",
            ],
            hints: [
              "Cuma ada satu keadaan yang boleh lanjut, sisanya berhenti",
              "Lihat pemanggilan terakhir. Kedua potongannya undefined, dan undefined === undefined itu true",
              'Kalau query.state && query.state === cookie.state, return "go on". Setelah itu, return "stop"',
            ],
          },
          {
            title: "Sudah login, tapi sebagai siapa",
            question:
              "Sebuah toko tidak memakai state. Ana mengklik link penyerang dan menyimpan data kartunya untuk lain kali. Apa yang terjadi?",
            options: [
              "Datanya ada di akun penyerang, dan penyerang bisa belanja dengannya",
              "Datanya ada di akun Ana, dan penyerang sekarang tahu password-nya",
              "Tidak ada yang tersimpan, karena kodenya dibuat untuk browser lain",
            ],
            why: "Tidak ada yang membobol akun Ana. Dia yang dimasukkan ke akun mereka tanpa sadar, dan semua yang dia simpan di sana bisa mereka pakai",
          },
          {
            title: "Selalu sama",
            question:
              "Rekan setimmu merasa nilai acak itu repot, jadi dia selalu mengirim state=prints. Pengecekan yang tadi tetap sama. Masih berguna?",
            options: [
              "Ya, selama kedua potongannya sama",
              "Tidak, link penyerang cocok untuk semua browser yang punya cookie itu",
              "Ya, karena penyerang sama sekali tidak bisa membaca isi cookie milik Ana",
            ],
            why: "Semua browser yang memulai login mendapat potongan yang sama, dan penyerang tahu isinya. Nilainya harus acak, baru untuk tiap login, dan cuma dipakai sekali",
          },
          {
            title: "Terlalu ketat",
            question:
              "Seseorang mengatur cookie berisi potongan itu jadi SameSite=Strict, supaya lebih aman. Lalu bagaimana?",
            options: [
              "Penyerang tidak bisa memulai login lagi",
              "Tidak ada bedanya, karena Lax dan Strict cuma berpengaruh saat form dikirim",
              "Login jadi gagal, cookie-nya tidak ada saat orang kembali",
            ],
            why: "Orang kembali dari situs lain, dan Strict juga menahan cookie saat itu. Lax mengirimnya, karena ini cuma membuka halaman. Sebagian browser tetap mengirimnya kalau di situs foto tidak perlu klik apa-apa, jadi tes singkat bisa tidak menemukannya",
          },
        ],
      },
      "stolen-code": {
        title: "Kode yang dicuri",
        summary: "PKCE membuat kode tidak berguna untuk orang lain",
        blocks: [
          {
            title: "Tinggalkan sidik jari, bawa jarinya",
            body: "Kode bisa bocor: ke log, atau ke aplikasi jahat di HP. Jadi toko membuat rahasia acak yang panjang untuk tiap login. Yang ikut Ana cuma hash-nya, seperti sidik jari yang ditinggal di penitipan barang. Yang menyerahkan kode harus membawa rahasianya juga, jarinya sendiri. Situs foto meng-hash rahasia itu dan membandingkannya. Ini namanya PKCE, dibaca piksi.",
          },
          {
            title: "Di meja situs foto",
            prompt:
              "Seseorang menyerahkan kode. `saved` adalah catatan situs foto saat membuat kode itu, dan `secret` adalah yang dibawa orang itu sekarang. Tulis isi `trade`: kembalikan `token` kalau rahasianya cocok dengan sidik jarinya, dan `no` kalau tidak. Kode yang sudah berhasil tidak pernah berlaku lagi. Ini dipersingkat: rahasia asli jauh lebih panjang, dan situs sungguhan juga mengecek aplikasi dan waktunya",
            cases: ["pencuri menyalin sidik jarinya dan membawa itu"],
            hints: [
              "Situs foto punya sidik jarinya, bukan rahasianya. Bagaimana cara pergi dari yang satu ke yang lain?",
              "Hash yang mereka bawa, lalu bandingkan dengan saved.print. Dan dari mana pemanggilan ketiga tahu soal yang kedua?",
              'Kalau saved.used || hash(secret) !== saved.print, return "no". Lalu ubah saved.used jadi true dan return "token"',
            ],
          },
          {
            title: "Lewati saja hash-nya",
            question:
              "Rekan setimmu mengirim rahasianya sendiri lewat browser Ana saat berangkat, bukan hash-nya. Situs foto lalu tinggal membandingkan keduanya. Apa yang hilang?",
            options: [
              "Yang membaca kedua alamatnya punya dua hal yang dipisahkan PKCE",
              "Tidak ada yang hilang, karena rahasianya acak dan cuma berlaku sekali",
              "Situs foto tidak tahu lagi aplikasi mana yang meminta",
            ],
            why: "Sekarang rahasianya lewat jalan yang sama dengan kodenya. Hash boleh dilihat siapa saja, karena tidak bisa dikembalikan jadi rahasianya",
          },
          {
            title: "Apa gunanya",
            question: "Mana yang dihentikan PKCE?",
            groups: ["Dihentikan", "Tetap jalan"],
            items: [
              {
                text: "Aplikasi jahat di HP Ana menangkap kodenya saat kembali",
                why: "Kodenya dia punya, tapi yang pernah dia lihat cuma sidik jarinya. Rahasianya tidak pernah keluar dari aplikasi yang asli",
              },
              {
                text: "Toko minta izin membaca dan menghapus foto, dan Ana setuju dua-duanya",
                why: "Semuanya berjalan seperti seharusnya. Ana sendiri yang memberi akses itu",
              },
              {
                text: "Pencuri memasukkan kode Ana ke login yang dia mulai sendiri di toko itu",
                why: "Toko menyerahkan rahasia dari login si pencuri. Itu tidak cocok dengan sidik jari dari login Ana",
              },
              {
                text: "Seseorang menyalin token dari database toko",
                why: "Saat itu penukarannya sudah lewat. Ini cuma soal kodenya, dan cuma sampai kode itu dipakai",
              },
              {
                text: "Ana membuka link terakhir dari login yang dimulai orang asing",
                why: "Browser-nya tidak punya rahasia dari login itu. Jadi ini memperkuat pengecekan state, dan banyak aplikasi memakai dua-duanya",
              },
              {
                text: "Script di halaman toko memesan cetakan saat Ana sedang login",
                why: "Itu cookie login milik toko sendiri yang bekerja. Situs foto bahkan tidak ikut campur",
              },
            ],
            hint: "Tanyakan ini untuk tiap kartu: apakah penyerang perlu menukar kode untuk mendapat yang dia mau?",
          },
          {
            title: "Kita kan punya server",
            question:
              "Server toko sudah mengirim secret-nya sendiri saat menukar kode. Rekan setimmu bilang: berarti PKCE cuma untuk aplikasi HP. Apa jawabanmu?",
            options: [
              "Betul, kode curian tidak berguna untuk siapa pun tanpa secret milik toko",
              "Pakai dua-duanya, kalau tidak toko bisa menukarkan kode untuk pencuri",
              "Kalau begitu pakai PKCE saja, karena dua rahasia malah akan saling mengganggu",
            ],
            why: "Pencuri memasukkan kode Ana ke login-nya sendiri di toko, dan tokonya sendiri yang menambahkan secret-nya. PKCE mengikat kode ke login tempat kode itu dibuat",
          },
        ],
      },
      "id-token": {
        title: "Login itu bukan akses",
        summary: "ID token bilang siapa, access token membuka pintu",
        blocks: [
          {
            title: "Di kunci tidak ada namanya",
            body: "Orang yang memegang kunci hotel bisa membuka kamar. Tapi kamu tidak tahu dia siapa, atau apakah kunci itu dibuat untuk dia. Access token adalah kunci itu. Cara standar untuk login adalah ID token, dari OpenID Connect: sebuah JWT, seperti surat yang ditujukan ke toko itu, yang bilang siapa yang barusan login di situs foto.",
            code: '{\n  // siapa yang bilang\n  "iss": "https://photos.example",\n  // untuk aplikasi mana\n  "aud": "prints",\n  // siapa yang login\n  "sub": "u_2482",\n  // kapan habisnya\n  "exp": 1900\n}',
          },
          {
            title: "Baca suratnya",
            prompt:
              "Segelnya sudah dicek oleh kode siap pakai. Segel ini jenis lain dari yang dulu: cuma situs foto yang bisa membuatnya, dan semua orang bisa mengeceknya dengan kunci yang tidak rahasia. Tulis isi `whoIs`: kembalikan `sub` milik penggunanya, atau `no` kalau suratnya bukan dari situs foto, bukan untuk aplikasi `prints`, atau sudah kedaluwarsa, yaitu mulai dari detik di `exp`",
            cases: [
              "situs lain yang bilang ini Ana",
              "ini Budi",
              "yang bilang ini Ana situs dengan alamat yang hampir sama",
              "suratnya habis tepat di detik ini",
            ],
            hints: [
              "Segel yang baik cuma berarti isinya tidak diubah. Masih ada tiga hal lain yang harus benar",
              "Siapa yang bilang, untuk siapa, dan sampai kapan. Masing-masing punya baris sendiri di token-nya",
              'Return "no" kalau token.iss !== site, kalau token.aud !== "prints", dan kalau token.exp <= now. Setelah itu, return token.sub',
            ],
          },
          {
            title: "Dari mana datangnya",
            body: "Toko mendapat ID token dengan menambahkan scope `openid` ke daftarnya. Token itu ikut datang saat toko menukar kode, bersama access token. Ini kedua alamatnya dan jawabannya sekali lagi, sekarang dengan semua isi dari pelajaran sebelumnya.",
            code: "https://photos.example/authorize\n?response_type=code\n&client_id=prints\n&redirect_uri=\n https://prints.example/back\n&scope=openid photos.read\n&state=x81m\n  Setengah karcisnya\n&code_challenge=E9Mel…\n&code_challenge_method=S256\n  Sidik jari rahasianya\n\nKembali lewat browser:\nhttps://prints.example/back\n?code=c_71d0\n&state=x81m\n\nAntar server, ganti kodenya:\naccess_token  membuka fotonya\nid_token      bilang ini siapa",
          },
          {
            title: "Token pinjaman",
            question:
              'Ana juga memakai aplikasi kuis lewat tombol "Lanjutkan dengan Photos". Pemiliknya mengambil access token Ana dan mengirimnya ke tokomu. Toko bertanya ke situs foto ini token siapa, dijawab Ana, lalu orang itu dimasukkan. Apa yang terlewat?',
            options: [
              "Token itu tidak bilang apa-apa soal login di sini",
              "Token itu sudah lama kedaluwarsa sebelum sampai ke toko",
              "Token itu diubah di jalan dari aplikasi kuis ke toko",
            ],
            why: "Token-nya asli, dan jawabannya juga benar: Ana. Cuma, token itu tidak pernah bilang bahwa Ana sedang login ke tokomu. Di ID token ada nama aplikasinya di aud, jadi ini bisa ketahuan, asalkan kamu mengeceknya",
          },
          {
            title: "Sampai jumpa lagi",
            question:
              "Di ID token juga ada alamat email Ana. Apa yang harus disimpan toko, supaya mengenalinya saat dia datang lagi?",
            options: [
              "Alamat email-nya, karena tidak ada orang lain yang punya",
              "Nama dan alamat email-nya sekaligus, supaya lebih yakin",
              "Isi iss dan sub dari token-nya",
            ],
            why: "Di situs yang sama, sub tidak pernah berubah dan tidak pernah pindah ke orang lain. Alamat email bisa berubah dan bisa pindah ke orang lain, dan tidak semua situs mengecek bahwa itu benar milikmu",
          },
          {
            title: "Alamat yang sama",
            question:
              'Ana sudah bertahun-tahun punya akun di tokomu, dengan alamat email dan password. Sekarang ada yang masuk lewat tombol "Lanjutkan dengan", dari situs lain, dan di ID token dari situs itu tertulis alamat email yang sama. Rekan setimmu ingin langsung memasukkannya ke akun Ana. Apa yang bisa salah, dan apa yang akan kamu lakukan?',
            sample:
              "Alamat email di token cuma berarti situs lain itu mencatatnya. Kalau situs itu tidak pernah mengeceknya, siapa pun bisa mendaftar di sana dengan alamat Ana dan masuk begitu saja ke akunnya di sini. Jadi aku akan minta orang itu login dulu ke akun lamanya, dengan password-nya. Setelah berhasil, aku simpan situs dan sub-nya di akun Ana, dan sejak itu berpegang pada dua hal itu, bukan pada alamatnya.",
          },
        ],
      },
      "ask-for-less": {
        title: "Minta secukupnya",
        summary: "Scope membuat token yang hilang tidak bisa berbuat banyak",
        blocks: [
          {
            title: "Isi daftarnya",
            body: "Sebelum Ana setuju, dia melihat daftar: aplikasi ini ingin membaca fotomu. Tiap barisnya adalah scope, dan token-nya cuma bisa melakukan itu. Seperti meminjam satu alat dari tetangga, bukan meminta seisi gudangnya. Dengan daftar yang pendek, lebih banyak orang mau setuju, dan kalau token-nya bocor, tidak banyak yang bisa dilakukan.",
          },
          {
            title: "Ada di daftar atau tidak",
            prompt:
              "Ini sisi situs foto. `token.scope` adalah satu teks dengan spasi di antara tiap scope. Kembalikan `200` kalau scope yang diperlukan, `needed`, ada di dalamnya, dan kalau tidak ada, angka yang artinya: aku kenal kamu, tapi tidak boleh",
            cases: [
              "token-nya cuma punya photos.read.shared, padahal yang diperlukan photos.read",
              "yang diperlukan scope pertama dari tiga",
            ],
            hints: [
              "Yang harus cocok satu scope utuh, bukan cuma sebagian teksnya",
              "Potong dulu teksnya di tiap spasi. Komentar di atas kodemu menunjukkan caranya, dan cara mencari di dalam daftar",
              'Kalau token.scope.split(" ").includes(needed), return 200. Setelah itu, return 403',
            ],
          },
          {
            title: "Yang paling kecil",
            question:
              "Untuk foto, situs ini punya dua scope: photos.read untuk melihat, dan photos.write untuk melihat dan mengubah. Izin terkecil apa yang cukup untuk tiap aplikasi ini?",
            groups: ["Baca", "Tulis", "Dua-duanya tidak"],
            items: [
              {
                text: "Toko yang mencetak album pilihan Ana",
                why: "Dia cuma perlu memuat gambarnya. Di situs foto tidak ada yang perlu berubah",
              },
              {
                text: 'Forum dengan tombol "Lanjutkan dengan Photos", cuma untuk login',
                why: "Untuk tahu siapa dia, scope openid sudah cukup. Forum ini tidak ada urusan dengan gambar-gambarnya",
              },
              {
                text: "Editor yang menyimpan versi lebih terang kembali ke album Ana",
                why: "Menyimpan kembali berarti mengubah albumnya, jadi memuat saja tidak cukup di sini",
              },
              {
                text: "Layar di lorong rumah yang menampilkan gambar terbarunya",
                why: "Layar ini cuma menampilkan yang sudah ada. Kalau token-nya dicuri, tidak ada gambar yang hilang",
              },
              {
                text: "Game yang minta semua albumnya, untuk menyapa dia dengan namanya",
                why: "Namanya tidak ada di album. Kalau tetap diminta, itu alasan bagus untuk menekan Tolak",
              },
            ],
            hint: "Tanyakan ini untuk tiap aplikasi: apa yang rusak kalau dia tidak diberi apa-apa, dan bagaimana kalau dia cuma boleh melihat?",
          },
          {
            title: "Siapa tahu nanti perlu",
            question:
              "Tokomu cuma mencetak. Rekan setimmu ingin minta photos.write dari sekarang, supaya nanti orang tidak perlu ditanya lagi saat kalian menambah editor. Apa jawaban terbaik?",
            options: [
              "Boleh, asalkan kode kita tidak pernah memakainya",
              "Jangan, minta itu saat seseorang membuka editornya",
              "Jangan, minta itu lewat login kedua tepat setelah yang pertama",
            ],
            why: "Token curian tidak peduli kode kalian memakainya untuk apa. Dan orang lebih paham pertanyaannya tepat saat mereka memerlukannya",
          },
          {
            title: "Setuju sebagian",
            question:
              "Toko minta photos.read dan mail.read. Ana menghapus centang mail.read, lalu setuju. Apa yang harus dilakukan toko saat menerima token-nya?",
            options: [
              "Kirim dia balik ke situs foto terus sampai dia menyetujui semuanya",
              "Lanjut sesuai rencana, toh tadi minta dua-duanya",
              "Lihat scope mana yang didapat, dan sesuaikan dengan itu",
            ],
            why: "Yang kamu minta belum tentu yang kamu dapat. Kalau berbeda, situs foto menyebutkannya di jawaban yang berisi token-nya",
          },
        ],
      },
      "checkpoint-intermediate": {
        title: "Tombol baru di perpustakaan",
        summary: "Temukan yang kurang sebelum dipakai semua orang",
        blocks: [
          {
            title: "Di laptopku jalan kok",
            body: "Sebuah perpustakaan membolehkan anggotanya login lewat situs foto yang mereka semua pakai. Tombol barunya selalu berhasil tiap dicoba. Tapi login yang berhasil untuk orang yang benar bisa juga berhasil untuk orang yang salah. Perpustakaan memintamu memeriksa cara kerjanya sebelum dipakai. Nama aplikasinya library.",
          },
          {
            title: "Saat seseorang kembali",
            prompt:
              "Sekarang perpustakaan menerima kode apa pun yang datang. Tulis isi `back`. Kembalikan kodenya kalau browser ini yang memulai login ini, dan `stop` untuk semua keadaan lain, juga kalau anggotanya menolak. Cookie-nya dihapus di tempat lain setelah sekali pakai",
            cases: ["yang kembali anggota lain, lalu link dari orang asing"],
            hints: [
              "Apa yang menunjukkan bahwa browser ini yang memulai login-nya?",
              "Potongan di alamat harus ada dan cocok dengan potongan di cookie. Dan kalau ditolak, ada error dan tidak ada kode",
              'Return "stop" kalau !query.state || query.state !== cookie.state, dan kalau ada query.error. Setelah itu, return query.code',
            ],
          },
          {
            title: "Sisanya",
            question:
              "Ini hal lain yang kamu temukan. Mana yang harus diubah dulu?",
            groups: ["Ubah", "Biarkan"],
            items: [
              {
                text: "Rahasia PKCE dibuat baru tiap login, dan disimpan di cookie HttpOnly",
                why: "Itu terikat ke satu login di satu browser, dan tidak ada script yang bisa membacanya. Ditambah Secure, itu sudah cukup",
              },
              {
                text: "Aplikasinya juga minta photos.write, karena contoh yang mereka salin begitu",
                why: "Perpustakaan cuma perlu tahu kamu siapa. Kalau token itu bocor, foto seseorang bisa hilang",
              },
              {
                text: "Cookie berisi state memakai SameSite=Lax, bukan Strict",
                why: "Anggota kembali dari situs lain, dan dengan Strict cookie-nya akan tertinggal",
              },
              {
                text: "Secret milik perpustakaan ada di JavaScript halamannya, supaya halaman itu bisa menukar kode",
                why: "Siapa pun yang membuka halamannya bisa membacanya. Penukaran itu tugas server, dengan secret baru, karena yang ini sudah terlihat",
              },
              {
                text: "Situs foto tahu satu alamat persis untuk mengirim anggota kembali",
                why: "Jadi kode tidak bisa dikirim ke tempat lain, semirip apa pun alamatnya",
              },
              {
                text: "Setelah login, alamat halamannya berisi access token",
                why: "Alamat tersimpan di riwayat browser dan di log, dan kadang tidak sengaja dibagikan",
              },
            ],
            hint: "Tanyakan ini untuk tiap kartu: apakah ini memberi lebih dari yang diperlukan, atau memperlihatkan yang tidak seharusnya terlihat?",
          },
          {
            title: "Ini anggota yang mana",
            prompt:
              "Segel ID token-nya sudah dicek. Tulis isi `member`: kembalikan nomor kartu anggota pemilik token itu, atau `new member` kalau tidak ada. Kalau token-nya bukan dari `site`, bukan untuk aplikasi `library`, atau sudah sampai di detik `exp`, kembalikan `stop`. Sebagian anggota masuk lewat situs chat, yang punya callback sendiri",
            cases: [
              "token itu dibuat untuk aplikasi kuis",
              "ini Budi, lalu nomor yang sama dari situs lain",
              "token itu dari situs dengan alamat yang hampir sama",
              "token itu habis tepat di detik ini",
            ],
            hints: [
              "Putuskan dulu apakah token-nya bisa dipercaya. Baru cari anggotanya",
              "Tiga baris di token harus benar. Lalu periksa members satu per satu. Nomor yang sama bisa jadi orang lain di situs lain",
              'Return "stop" untuk iss yang salah, aud yang salah, atau exp <= now. Lalu loop members, return m.card kalau m.iss dan m.sub dua-duanya sama dengan milik token, dan setelah loop "new member"',
            ],
          },
          {
            title: "Dulu juga jalan tanpa itu",
            question:
              "Perpustakaan bertanya: sebelum kamu menambahkan pengecekan state, tombolnya sudah jalan. Jadi untuk apa? Jelaskan langkah demi langkah apa yang bisa dilakukan seseorang ke seorang anggota, dan bagaimana pengecekan itu menghentikannya.",
            sample:
              "Seseorang bisa login di situs foto dengan akunnya sendiri, berhenti tepat sebelum kembali, lalu mengirim link terakhirnya ke seorang anggota. Saat anggota itu membukanya, situs kita menyelesaikan login-nya, dan sekarang dia ada di akun penyerang. Halamannya tampak biasa, jadi dia meminjam buku dan menyimpan alamatnya, dan penyerang membaca semuanya nanti. Dengan pengecekan itu, browser-nya harus punya cookie dari saat login itu dimulai. Cuma browser penyerang yang punya, jadi login anggota itu berhenti.",
          },
        ],
      },
    },
  }
