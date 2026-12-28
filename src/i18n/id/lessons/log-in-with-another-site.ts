import type { LessonTexts } from "@/lessons/all"

// The security claims here have to say exactly what the English ones say. Check
// both files together before changing one.
export const logInWithAnotherSite: LessonTexts["paths"]["log-in-with-another-site"] =
  {
    title: "Login lewat situs lain",
    summary:
      'Cara kerja tombol "Lanjutkan dengan", dan apa saja yang bisa salah',
    levels: {
      intermediate: {
        goal: 'memasang tombol "Lanjutkan dengan" dan menjelaskan gunanya setiap redirect',
        needs: "Auth Menengah, dan isi sebuah JWT",
      },
    },
    lessons: {
      "own-key": {
        title: "Memberi akses ke aplikasi tanpa password",
        summary: "Lihat apa itu OAuth, dan apa yang didapat aplikasi darinya",
        blocks: [
          {
            title: "OAuth memberi aplikasi kuncinya sendiri",
            body: "Ana menyimpan fotonya di sebuah situs foto, dan sebuah toko cetak membutuhkannya. Dia bisa memberikan password-nya ke toko, tapi toko jadi bisa melakukan apa saja di akunnya, termasuk membaca email.\n\nOAuth adalah cara standar untuk menghindarinya. Ana login di situs foto itu sendiri, lalu menyetujui bahwa toko boleh melihat fotonya. Setelah itu situs foto memberi toko sebuah access token, yaitu kunci yang cuma berlaku untuk foto itu. Toko tidak pernah melihat password-nya, dan Ana bisa membatalkan token itu kapan saja.\n\nDi gambar ini, rumahnya adalah akun Ana dan setiap kamar adalah sesuatu di dalamnya. Kunci besar adalah password-nya, dan kunci emas kecil adalah access token.",
          },
          {
            title: "Apa yang didapat toko",
            question:
              'Di toko, Ana menekan tombol "Lanjutkan dengan Photos". Dia login di situs foto, lalu menyetujui dua hal: toko boleh melihat fotonya dan namanya. Mana yang didapat toko?',
            groups: ["Didapat toko", "Tidak didapat"],
            items: [
              {
                text: "Password yang Ana ketik untuk login di situs foto",
                why: "Dia mengetiknya di halaman milik situs foto. Saat itu dia sudah meninggalkan halaman toko",
              },
              {
                text: "Token yang bisa memuat foto liburannya",
                why: "Ana menyetujui ini. Token itu dibuat untuk toko ini, dan bukan kunci yang sama dengan password-nya",
              },
              {
                text: "Kode dari HP-nya yang diminta situs foto",
                why: "Situs foto yang mengecek siapa dia, dengan caranya sendiri. Toko cuma diberi tahu bahwa itu berhasil",
              },
              {
                text: "Namanya, yang ada di daftar yang dia setujui",
                why: "Semua yang ada di daftar itu dikirim ke toko. Jadi baca daftar seperti itu sebelum setuju",
              },
              {
                text: "Email di kotak masuknya, yang juga ada di situs foto itu",
                why: "Akunnya sama, tapi email tidak ada di daftar. Toko harus memintanya secara terpisah",
              },
            ],
            hint: "Tanyakan ini untuk setiap kartu: apakah ini ada di daftar yang disetujui Ana?",
          },
          {
            title: "Mencabut aksesnya lagi",
            question:
              "Ana sudah tidak memakai toko itu, dan tidak mau toko melihat foto barunya. Apa cara tercepat supaya itu pasti?",
            options: [
              "Logout dari toko itu di semua perangkatnya",
              "Batalkan akses toko itu di situs foto",
              "Hapus cookie milik toko itu di browser-nya",
            ],
            why: "Token-nya ada di server toko, jadi logout atau menghapus cookie di browser tidak mengubahnya. Situs foto yang membuat token itu, jadi Ana bisa membatalkannya di sana, dan password-nya tetap sama. Foto yang sudah disalin toko sebelumnya masih ada di toko",
          },
          {
            title: "Aplikasi yang meminta password-mu",
            question:
              "Aplikasi lain punya form: ketik password situs fotomu di sini, nanti kami ambilkan fotonya. Aplikasinya jujur. Kenapa ini tetap ide yang buruk?",
            options: [
              "Aplikasi itu bisa melakukan semua yang bisa dilakukan Ana di akunnya",
              "Aplikasi itu harus meminta password-nya lagi untuk tiap foto",
              "Aplikasi itu mendapat fotonya, tapi kualitasnya lebih rendah",
            ],
            why: "Aplikasi itu cuma butuh foto, tapi password membuka seluruh akunnya, setidaknya sampai Ana menggantinya. Aplikasi yang jujur juga bisa dibobol. Kalau itu terjadi, penyerang punya password Ana",
          },
        ],
      },
      "round-trip": {
        title: "Bagaimana toko mendapat token",
        summary: "Ikuti sebuah login dari toko ke situs foto dan kembali lagi",
        blocks: [
          {
            title: "Toko mendapat kode dulu, lalu token",
            table: {
              caption: "Bagian-bagian dari kedua alamat itu",
              head: ["Bagian", "Artinya"],
              rows: [
                ["`response_type=code`", "Kirim Ana kembali dengan kode"],
                ["`client_id=prints`", "Aplikasi mana yang meminta"],
                [
                  "`redirect_uri=`",
                  "Ke mana dia dikirim kembali, alamat yang sudah didaftarkan toko",
                ],
                ["`scope=photos.read`", "Apa yang mau dilakukan toko"],
                ["`code=c_71d0`", "Kode yang kembali"],
              ],
            },
            body: "Waktu Ana menekan tombolnya, toko mengirim browser-nya ke sebuah alamat di situs foto. Alamat itu memberi tahu aplikasi mana yang meminta, dan minta apa. Di sana Ana login dan setuju.\n\nLalu situs foto mengirim browser-nya kembali ke toko, dengan kode di alamatnya. Kode belum berarti token. Server toko sendiri yang mengirim kode itu ke situs foto, bersama secret yang cuma dimiliki toko. Sekarang situs foto tahu itu benar tokonya, dan menjawab dengan token.\n\nKotaknya menunjukkan kedua alamat itu, dipotong jadi beberapa baris. Tabelnya menjelaskan bagian-bagiannya. Di login sungguhan isinya lebih banyak, dan itu kamu tambahkan di dua pelajaran berikutnya.",
            code: "https://photos.example/authorize\n?response_type=code\n&client_id=prints\n&redirect_uri=\n https://prints.example/back\n&scope=photos.read\n\nhttps://prints.example/back\n?code=c_71d0",
          },
          {
            title: "Urutkan langkah-langkah sebuah login",
            prompt:
              "Ana menekan `Continue with Photos` di toko cetak foto. Urutkan langkahnya sampai toko mendapat fotonya. Dua langkah tidak boleh pernah terjadi, jadi jangan dipakai",
            actors: ["Toko", "Situs foto"],
            pieces: [
              {
                text: "Mengirim browser Ana ke situs foto, dan menyebutkan apa yang ingin dibaca",
              },
              {
                text: "Meminta Ana login, lalu bertanya apakah toko boleh membaca fotonya",
                early:
                  "Browser Ana belum sampai di situs foto, dan situs itu belum tahu aplikasi mana yang meminta",
              },
              {
                text: "Mengirim browser Ana kembali ke toko, dengan kode di alamatnya",
                early:
                  "Ana belum setuju. Situs foto baru membuat kode setelah itu",
              },
              {
                text: "Mengirim kode dan secret miliknya langsung ke server situs foto",
                early:
                  "Toko belum punya kode. Toko mendapatkannya waktu browser Ana kembali",
              },
              {
                text: "Mengecek kode dan secret, lalu menjawab dengan access token",
                early:
                  "Situs foto belum menerima kode dan secret, jadi belum bisa tahu siapa yang meminta",
              },
              {
                text: "Memuat fotonya dengan access token",
                early:
                  "Toko belum punya access token, jadi situs foto akan menolak request-nya",
              },
            ],
            extra: [
              {
                text: "Meminta password situs foto milik Ana",
                why: "Dengan password itu, toko bisa melakukan semua yang bisa dilakukan Ana. Ana cuma mengetiknya langsung di situs foto itu",
              },
              {
                text: "Menaruh access token di alamat browser Ana",
                why: "Riwayat browser dan log menyimpan alamat, dan siapa pun yang menemukan token di situ bisa memakainya. Jadi token cuma dikirim dari server ke server",
              },
            ],
            hint: "Lihat apa yang dibutuhkan setiap langkah: persetujuan Ana, kode, secret, atau token. Langkah mana yang harus lebih dulu supaya itu ada?",
            why: "Ini namanya authorization code flow di OAuth. Kodenya lewat browser Ana, dan di situ orang lain mungkin melihatnya, tapi kode saja tidak cukup untuk mendapat token. Server toko mengirimnya ke situs foto bersama secret miliknya, dan secret itu tidak pernah lewat browser",
          },
          {
            title: "Baca yang kembali",
            prompt:
              "Browser Ana kembali ke toko, dan `address` adalah alamat tempat dia tiba. `query` berisi semua yang ada di belakang tanda tanya di alamat itu. Tulis isi `back`: kembalikan kodenya. Kalau di alamatnya ada `error`, kembalikan `no access`. Itu terjadi kalau Ana menolak, atau kalau ada yang rusak",
            cases: [
              "yang kembali orang lain, dengan kode lain",
              "ada hal lain yang salah di situs foto",
            ],
            hints: [
              "Tidak semua orang setuju. Bandingkan dua alamat di bawah kodemu: apa bedanya kalau orang menolak?",
              "query.get membaca nilai dari satu nama di alamatnya. Kalau nama itu tidak ada, hasilnya null",
              'Kalau query.get("error") ada, return "no access". Setelah itu, return query.get("code")',
            ],
          },
          {
            title: "redirect_uri yang kelihatannya benar",
            question:
              "Situs foto menerima request yang memakai nama toko itu, dengan redirect_uri ini. Apa yang harus dilakukan situs foto?",
            code: "https://prints.example.q.example",
            options: [
              "Lanjut, karena awal alamatnya sama seperti alamat toko",
              "Berhenti, karena alamat tidak boleh punya titik sebanyak itu",
              "Berhenti, karena ini bukan alamat yang didaftarkan toko",
            ],
            why: "Alamat ini milik `q.example`, bukan milik toko. Situs foto cuma mengirim kode ke alamat yang sudah didaftarkan toko, dan membandingkannya huruf demi huruf. Kalau tidak, penyerang bisa membuat kode Ana dikirim ke situsnya sendiri",
          },
        ],
      },
      state: {
        title: "Cek siapa yang memulai login",
        summary: "Pakai state untuk menolak login yang dimulai orang lain",
        blocks: [
          {
            title: "state menghubungkan login ke satu browser",
            body: "Penyerang bisa memulai login dengan akunnya sendiri dan berhenti tepat sebelum selesai. Langkah terakhirnya cuma link kembali ke toko, dengan kode milik penyerang di dalamnya. Link itu dia kirim ke Ana. Waktu Ana membukanya, toko menyelesaikan login-nya, dan Ana masuk ke akun penyerang tanpa sadar.\n\nUntuk mencegahnya, toko membuat teks acak di awal setiap login. Satu salinan disimpan di cookie di browser itu, dan yang satu lagi ikut di alamat sebagai `state`. Waktu browser-nya kembali, keduanya harus sama.\n\nDi gambar ini, `state` adalah karcis yang dirobek jadi dua. Browser Ana tidak punya potongan yang cocok dengan link penyerang.",
          },
          {
            title: "Bandingkan kedua potongannya",
            prompt:
              "Ada yang kembali ke toko. `query.state` adalah potongan dari alamat, dan `cookie.state` adalah potongan dari browser. Tulis isi `check`: kembalikan `go on` kalau keduanya sama, dan `stop` kalau tidak. Kalau dua-duanya tidak ada, hasilnya juga `stop`",
            cases: ["ini login lain, lalu login tanpa potongan di alamatnya"],
            hints: [
              "Cuma ada satu keadaan di mana login-nya boleh lanjut. Yang lain berhenti",
              "Lihat pemanggilan terakhir. Di situ kedua potongannya undefined, dan undefined === undefined itu true",
              'Kalau query.state && query.state === cookie.state, return "go on". Setelah itu, return "stop"',
            ],
          },
          {
            title: "Tanpa state, ini akun siapa?",
            question:
              "Sebuah toko tidak memakai state. Ana membuka link dari penyerang, lalu menyimpan data kartu banknya untuk lain kali. Apa yang terjadi?",
            options: [
              "Datanya tersimpan di akun penyerang, dan penyerang bisa belanja dengannya",
              "Datanya tersimpan di akun Ana sendiri, dan sekarang penyerang tahu password-nya",
              "Tidak ada yang tersimpan, karena kodenya dibuat untuk browser lain",
            ],
            why: "Di link itu ada kode milik penyerang, jadi toko memasukkan Ana ke akun penyerang. Semua yang dia simpan di sana masuk ke akun itu, dan penyerang bisa memakainya. Akun Ana sendiri dan password-nya masih aman",
          },
          {
            title: "state yang sama untuk semua login",
            question:
              "Rekan setimmu tidak mau membuat teks acak setiap kali, jadi dia selalu mengirim state=prints. Pengecekannya tetap sama. Apakah orang masih terlindungi?",
            options: [
              "Ya, karena kedua potongannya tetap sama",
              "Tidak, karena sekarang link penyerang cocok dengan semua browser yang punya cookie itu",
              "Ya, karena penyerang tidak bisa membaca isi cookie Ana",
            ],
            why: "Semua browser yang memulai login mendapat potongan yang sama, dan penyerang tahu isinya. Jadi di browser Ana pun link itu dianggap cocok. Teksnya harus acak, baru untuk setiap login, dan cuma dipakai sekali",
          },
          {
            title: "Cookie state dengan SameSite=Strict",
            question:
              "Seseorang memasang SameSite=Strict di cookie yang berisi state, supaya lebih aman. Apa yang terjadi dengan login-nya?",
            options: [
              "Penyerang tidak bisa memulai login lagi",
              "Tidak ada bedanya, karena SameSite cuma berpengaruh kalau form dikirim",
              "Gagal, karena cookie-nya tidak dikirim waktu orang kembali",
            ],
            why: "Orang kembali ke toko dari situs lain, dan dengan Strict browser tidak mengirim cookie saat itu. Dengan Lax dikirim, karena ini cuma membuka halaman. Sebagian browser tetap mengirim cookie Strict kalau di situs foto tidak ada yang perlu diklik, jadi tes singkat belum tentu menunjukkan masalahnya",
          },
        ],
      },
      "stolen-code": {
        title: "Lindungi kode dengan PKCE",
        summary: "Membuat kode curian tidak berguna untuk pencuri",
        blocks: [
          {
            title: "PKCE meminta rahasia di balik sebuah hash",
            body: "Kodenya kembali lewat browser, jadi bisa bocor, misalnya ke log atau ke aplikasi jahat di HP. PKCE (dibaca piksi) membuat kode yang bocor tidak berguna.\n\nUntuk setiap login, toko membuat rahasia acak yang panjang. Di awal login, toko cuma mengirim hash dari rahasia itu, dan situs foto menyimpannya bersama kodenya. Nanti toko mengirim kode bersama rahasianya sendiri. Situs foto meng-hash rahasia itu dan membandingkannya.\n\nPencuri mungkin punya kodenya, bahkan hash-nya, tapi dari situ dia tidak bisa mendapat rahasianya.\n\nDi gambar ini, sosok kertas kecil adalah rahasianya, dan sidik jarinya adalah hash.",
          },
          {
            title: "Cek kode di situs foto",
            prompt:
              "Sekarang kamu situs fotonya, dan ada yang mengirim kode. `saved` adalah yang kamu simpan bersama kode itu, dengan hash-nya di `print`, dan `secret` adalah yang dikirim sekarang. Tulis isi `trade`: kembalikan `token` kalau hash dari rahasianya sama dengan yang disimpan, dan `no` kalau tidak. Kode yang sudah berhasil tidak boleh berlaku lagi. Aslinya rahasianya jauh lebih panjang, dan situsnya juga mengecek aplikasi dan waktunya",
            cases: ["pencuri menyalin hash-nya dan mengirim itu"],
            hints: [
              "Situs foto cuma punya hash dari rahasianya. Apa yang bisa kamu lakukan dengan rahasia yang datang sekarang, supaya keduanya bisa dibandingkan?",
              "Hash rahasianya, lalu bandingkan hasilnya dengan saved.print. Bagaimana pemanggilan ketiga bisa tahu kalau yang kedua sudah berhasil?",
              'Kalau saved.used || hash(secret) !== saved.print, return "no". Lalu ubah saved.used jadi true dan return "token"',
            ],
          },
          {
            title: "Mengirim rahasia tanpa di-hash",
            question:
              "Waktu login dimulai, rekan setimmu mengirim rahasianya sendiri lewat browser Ana, bukan hash-nya. Lalu situs foto membandingkan kedua rahasia itu. Apa yang salah?",
            options: [
              "Orang yang bisa membaca kedua alamatnya punya kode dan rahasianya",
              "Tidak ada, karena rahasianya acak dan cuma berlaku sekali",
              "Situs foto tidak tahu lagi aplikasi mana yang meminta",
            ],
            why: "Sekarang rahasianya lewat browser yang sama dengan kodenya, jadi bisa bocor di tempat yang sama. Karena itu PKCE cuma mengirim hash lewat jalan itu. Hash boleh dilihat siapa pun, karena rahasianya tidak bisa didapat kembali dari situ",
          },
          {
            title: "Serangan mana yang dihentikan PKCE",
            question: "Mana yang dihentikan PKCE?",
            groups: ["Dihentikan", "Masih berhasil"],
            items: [
              {
                text: "Aplikasi jahat di HP Ana menangkap kodenya waktu kembali",
                why: "Aplikasi itu punya kodenya, tapi cuma pernah melihat hash-nya. Rahasianya tidak pernah keluar dari aplikasi yang asli",
              },
              {
                text: "Toko minta izin membaca dan menghapus foto, dan Ana setuju dua-duanya",
                why: "Ana sendiri yang memberi akses ini, jadi tidak ada kode yang dicuri",
              },
              {
                text: "Pencuri memakai kode Ana di login yang dia mulai sendiri di toko itu",
                why: "Toko mengirim rahasia dari login si pencuri. Rahasia itu tidak cocok dengan hash dari login Ana",
              },
              {
                text: "Seseorang menyalin token dari database toko",
                why: "PKCE cuma melindungi kode sampai ditukar jadi token. Token ini sudah lama diberikan",
              },
              {
                text: "Ana membuka link terakhir dari login yang dimulai orang tak dikenal",
                why: "Browser-nya tidak punya rahasia dari login itu. Jadi PKCE juga membantu di tempat state bekerja, dan banyak aplikasi memakai dua-duanya",
              },
              {
                text: "Script di halaman toko memesan cetakan selagi Ana login",
                why: "Script itu memakai cookie login Ana di toko. Situs foto dan kodenya tidak ada hubungannya dengan ini",
              },
            ],
            hint: "Tanyakan ini untuk setiap kartu: apakah penyerang harus menukar kode jadi token untuk mendapat yang dia mau?",
          },
          {
            title: "PKCE untuk aplikasi yang punya server",
            question:
              "Server toko sudah mengirim secret-nya sendiri waktu menukar kode. Rekan setimmu bilang, kalau begitu PKCE cuma untuk aplikasi HP. Apa jawabanmu?",
            options: [
              "Betul, karena tanpa secret milik toko tidak ada yang bisa memakai kode curian",
              "Pakai dua-duanya, kalau tidak toko sendiri yang menukarkan kode curian untuk pencuri",
              "Pakai PKCE saja, karena kedua rahasianya bisa tertukar",
            ],
            why: "Pencuri bisa memulai login di toko lalu memasukkan kode Ana di situ. Server toko kemudian mengirim kode itu bersama secret miliknya, jadi situs foto menerimanya. Dengan PKCE tidak, karena kode Ana cuma berlaku dengan rahasia dari login tempat kode itu dibuat",
          },
        ],
      },
      "id-token": {
        title: "Mengetahui siapa yang login dengan ID token",
        summary:
          "Lihat kenapa access token tidak bisa memberi tahu siapa orangnya",
        blocks: [
          {
            title: "Access token membuka akses, ID token menyebut siapa",
            table: {
              caption: "Field di dalam ID token",
              head: ["Field", "Artinya"],
              rows: [
                ["`iss`", "Situs mana yang membuat token ini"],
                ["`aud`", "Untuk aplikasi mana"],
                ["`sub`", "Id pengguna yang login"],
                ["`exp`", "Mulai detik mana token ini tidak berlaku lagi"],
              ],
            },
            body: "Dengan access token, toko bisa memuat foto Ana. Tapi token itu tidak dibuat untuk memberi tahu toko siapa yang login. Ini seperti kunci hotel: bisa membuka kamar, tapi tidak memberi tahu siapa yang memegangnya, atau apakah kunci itu dibuat untuk orang itu.\n\nUntuk login, ada standar kedua di atas OAuth, namanya OpenID Connect. Standar ini menambahkan ID token. Itu JWT dari situs foto, dibuat untuk satu aplikasi, yang memberi tahu siapa yang barusan login.\n\nKotaknya menunjukkan payload dari ID token Ana. Tabelnya menjelaskan keempat field-nya. Toko harus mengecek `iss`, `aud`, dan `exp` sebelum percaya pada isi `sub`.",
            code: '{\n  "iss": "https://photos.example",\n  "aud": "prints",\n  "sub": "u_2482",\n  "exp": 1900\n}',
          },
          {
            title: "Cek sebuah ID token",
            prompt:
              "Kode lain sudah mengecek segel ID token ini. Segelnya jenis lain dari yang dulu: cuma situs foto yang bisa membuatnya, dan semua orang bisa mengeceknya dengan kunci yang tidak rahasia. Tulis isi `whoIs`: kembalikan `sub` dari penggunanya. Kembalikan `no` kalau token-nya bukan dari situs foto, bukan untuk aplikasi `prints`, atau sudah kedaluwarsa, yaitu mulai dari detik di `exp`",
            cases: [
              "situs lain yang bilang ini Ana",
              "ini Budi",
              "yang bilang ini Ana situs dengan alamat yang hampir sama",
              "token-nya kedaluwarsa tepat di detik ini",
            ],
            hints: [
              "Segel yang benar cuma berarti token-nya tidak diubah. Masih ada tiga hal lain yang harus benar",
              "Cek siapa yang membuat token-nya, untuk aplikasi mana, dan sampai kapan berlaku. Masing-masing punya satu field",
              'Return "no" kalau token.iss !== site, kalau token.aud !== "prints", dan kalau token.exp <= now. Setelah itu, return token.sub',
            ],
          },
          {
            title: "Seluruh login dengan semua isinya",
            table: {
              caption: "Bagian baru dari login ini",
              head: ["Bagian", "Gunanya"],
              rows: [
                ["`scope=openid`", "Meminta ID token juga"],
                ["`state=x81m`", "Harus sama dengan yang di cookie"],
                ["`code_challenge=E9Mel…`", "Hash dari rahasia untuk PKCE"],
                [
                  "`code_challenge_method=S256`",
                  "Jenis hash-nya, di sini SHA-256",
                ],
                [
                  "`access_token`",
                  "Didapat dari menukar kode, dan membuka fotonya",
                ],
                [
                  "`id_token`",
                  "Didapat dari menukar kode, dan memberi tahu siapa yang login",
                ],
              ],
            },
            body: "Untuk mendapat ID token, toko menambahkan scope `openid` ke yang dimintanya. Waktu nanti menukar kode, situs foto menjawab dengan dua token: access token untuk membuka fotonya, dan ID token yang menyebut siapa Ana.\n\nKotaknya menunjukkan lagi kedua alamat dari sebuah login, sekarang dengan semua isi dari pelajaran sebelumnya. Di alamat pertama, toko mengirim Ana ke situs foto, dengan scope, `state`, dan hash untuk PKCE. Di alamat kedua, dia kembali dengan kode dan `state` yang sama.\n\nKedua token itu tidak ada di alamat mana pun. Token cuma dikirim dari server ke server, seperti rahasia untuk PKCE waktu toko menukar kodenya. Tabelnya menjelaskan bagian yang baru.",
            code: "https://photos.example/authorize\n?response_type=code\n&client_id=prints\n&redirect_uri=\n https://prints.example/back\n&scope=openid photos.read\n&state=x81m\n&code_challenge=E9Mel…\n&code_challenge_method=S256\n\nhttps://prints.example/back\n?code=c_71d0\n&state=x81m",
          },
          {
            title: "Login dengan access token milik orang lain",
            question:
              'Ana juga memakai aplikasi kuis dengan tombol "Lanjutkan dengan Photos". Pemilik aplikasi itu mengambil access token Ana dan mengirimnya ke tokomu. Toko bertanya ke situs foto ini token siapa. Jawabannya Ana, jadi pemilik aplikasi itu dimasukkan sebagai Ana. Apa yang terlewat oleh toko?',
            options: [
              "Token itu tidak bilang bahwa Ana sedang login ke toko ini",
              "Token itu sudah kedaluwarsa waktu sampai di toko",
              "Ada yang mengubah token itu di jalan dari aplikasi kuis",
            ],
            why: "Token-nya asli dan memang milik Ana, tapi dibuat untuk aplikasi kuis. Access token bukan bukti login di tokomu. ID token punya nama aplikasinya di `aud`, jadi toko bisa melihat bahwa token itu dibuat untuk aplikasi lain, asalkan field itu dicek",
          },
          {
            title: "Cara mengenali seseorang lain kali",
            question:
              "Di ID token Ana juga ada alamat email-nya. Apa yang harus disimpan toko, supaya mengenalinya waktu dia login lagi?",
            options: [
              "Alamat email-nya, karena tidak ada orang lain yang punya",
              "Nama dan alamat email-nya sekaligus, supaya lebih yakin",
              "Isi iss dan sub dari token-nya",
            ],
            why: "Di satu situs, `sub` tidak pernah berubah dan tidak pernah diberikan ke orang lain. Situs lain bisa memakai `sub` yang sama untuk orang yang berbeda, jadi simpan juga `iss`-nya. Alamat email bisa berubah atau berganti pemilik, dan tidak semua situs mengecek bahwa itu benar milikmu",
          },
          {
            title: "Hubungkan dua akun dengan email yang sama",
            question:
              'Ana sudah bertahun-tahun punya akun di tokomu, dengan alamat email dan password. Sekarang ada yang login dengan tombol "Lanjutkan dengan", dari situs lain. Di ID token dari situs itu ada alamat email yang sama. Rekan setimmu mau langsung memasukkan orang ini ke akun Ana. Apa yang bisa salah? Lalu apa yang akan kamu lakukan?',
            sample:
              "Alamat email di token itu cuma berarti situs lain itu mencatatnya. Kalau situs itu tidak pernah mengeceknya, siapa pun bisa mendaftar di sana dengan alamat Ana dan masuk ke akunnya di sini. Jadi aku akan meminta orang ini login dulu ke akun lamanya, dengan password-nya. Kalau berhasil, aku simpan iss dan sub-nya di akun Ana. Sejak itu kami mengenalinya dari dua hal itu, bukan dari alamat email-nya.",
          },
        ],
      },
      "ask-for-less": {
        title: "Minta akses yang dibutuhkan saja",
        summary: "Pakai scope untuk membatasi apa yang bisa dilakukan token",
        blocks: [
          {
            title: "Scope menentukan apa yang boleh dilakukan token",
            body: "Sebelum Ana setuju, situs foto menampilkan daftar yang diminta aplikasinya, misalnya: melihat fotomu. Setiap baris di daftar itu adalah scope. Aplikasi meminta scope dengan namanya, misalnya `photos.read`, dan token-nya cuma bisa melakukan yang diizinkan scope itu.\n\nJadi mintalah scope sesedikit mungkin. Kalau sebuah token bocor, pencuri cuma bisa melakukan yang ada di scope-nya. Token yang cuma punya `photos.read` tidak bisa menghapus foto apa pun. Orang juga lebih gampang setuju dengan daftar yang pendek.\n\nIni seperti meminjam satu alat dari tetangga. Kamu meminta palunya, bukan kunci gudangnya.",
          },
          {
            title: "Cek scope sebuah token",
            prompt:
              "Sekarang kamu situs fotonya lagi. `token.scope` adalah satu teks berisi semua scope dari token itu, dengan spasi di antaranya. `needed` adalah scope yang dibutuhkan sebuah request. Tulis isi `answer`: kembalikan `200` kalau scope itu ada di dalamnya. Kalau tidak, kembalikan status code yang artinya: aku tahu siapa kamu, tapi kamu tidak boleh",
            cases: [
              "token-nya cuma punya photos.read.shared, padahal yang dibutuhkan photos.read",
              "yang dibutuhkan scope pertama dari tiga",
            ],
            hints: [
              "Yang harus sama itu satu scope utuh, bukan cuma sebagian teksnya",
              "Potong dulu teksnya di setiap spasi. Komentar di atas kodemu menunjukkan caranya, dan cara mencari sesuatu di dalam daftar",
              'Kalau token.scope.split(" ").includes(needed), return 200. Setelah itu, return 403',
            ],
          },
          {
            title: "Scope terkecil untuk setiap aplikasi",
            question:
              "Situs foto punya dua scope untuk foto. Dengan photos.read aplikasi bisa melihatnya, dan dengan photos.write juga bisa mengubahnya. Apa yang paling sedikit dibutuhkan setiap aplikasi?",
            groups: ["Baca", "Tulis", "Dua-duanya tidak"],
            items: [
              {
                text: "Toko yang mencetak album pilihan Ana",
                why: "Toko cuma memuat fotonya. Di situs foto tidak ada yang diubah",
              },
              {
                text: 'Forum dengan tombol "Lanjutkan dengan Photos", cuma untuk login',
                why: "Scope openid sudah cukup untuk tahu siapa dia. Forum ini tidak butuh foto-fotonya",
              },
              {
                text: "Editor yang menyimpan salinan foto yang lebih terang di album Ana",
                why: "Menyimpan foto berarti mengubah albumnya, jadi tidak cukup kalau editornya cuma bisa melihat",
              },
              {
                text: "Layar di lorong rumah yang menampilkan foto terbarunya",
                why: "Layar ini cuma menampilkan foto. Kalau token-nya dicuri, tidak ada foto yang bisa dihapus",
              },
              {
                text: "Game yang meminta semua albumnya, untuk menyapa dia dengan namanya",
                why: "Game ini cuma butuh namanya, dan itu tidak ada di album. Kalau ada aplikasi yang meminta ini, tekan Tolak",
              },
            ],
            hint: "Tanyakan ini untuk setiap aplikasi: apakah dia harus mengubah foto, cuma melihatnya, atau itu pun tidak perlu?",
          },
          {
            title: "Meminta scope yang mungkin dibutuhkan nanti",
            question:
              "Tokomu cuma mencetak foto. Rekan setimmu mau meminta photos.write dari sekarang, supaya orang tidak perlu ditanya lagi kalau suatu hari kalian menambah editor. Apa jawaban terbaik?",
            options: [
              "Boleh, kalau kode kita tidak pernah memakainya",
              "Jangan, minta itu waktu seseorang membuka editornya",
              "Jangan, minta itu lewat login kedua tepat setelah yang pertama",
            ],
            why: "Kalau token-nya bocor sebelum ada editor, pencuri sudah bisa mengubah foto orang, apa pun yang dilakukan kodemu sendiri. Lalu orang yang membuka editornya mengerti kenapa kamu meminta, jadi lebih gampang setuju",
          },
          {
            title: "Kalau orang cuma setuju sebagian",
            question:
              "Toko meminta photos.read dan mail.read. Ana menghapus centang mail.read, lalu menyetujui sisanya. Apa yang harus dilakukan toko waktu menerima token-nya?",
            options: [
              "Kirim dia balik ke situs foto sampai dia menyetujui semuanya",
              "Lanjut sesuai rencana, karena tadi sudah meminta dua-duanya",
              "Cek scope mana yang didapat, dan lakukan cuma yang diizinkan",
            ],
            why: "Aplikasi tidak selalu mendapat semua scope yang dimintanya. Kalau berbeda, situs foto menyebutkan scope apa saja yang ada di token itu, di jawaban yang sama. Toko bisa mencetak foto Ana, dan bagian yang butuh email-nya harus dilewatkan",
          },
        ],
      },
      "checkpoint-intermediate": {
        title: "Periksa tombol login baru di perpustakaan",
        summary: "Temukan yang kurang sebelum anggota mulai memakainya",
        blocks: [
          {
            title: "Login yang jalan belum tentu aman",
            body: "Sebuah perpustakaan punya tombol baru di situsnya: anggota bisa login lewat situs foto yang mereka semua pakai. Setiap kali dicoba perpustakaan, tombolnya berhasil. Tapi belum ada yang mengecek apakah orang yang salah juga ditolak, dan minggu depan semua anggota akan memakainya.\n\nPerpustakaan memintamu memeriksa cara kerjanya. Di situs foto, nama aplikasinya library.\n\nKamu menulis pengecekan untuk saat anggota kembali, dan memutuskan bagian lain mana yang harus diubah. Lalu kamu menulis function yang mencari anggota yang tepat untuk sebuah ID token. Terakhir, kamu menjelaskan ke perpustakaan apa gunanya salah satu pengecekanmu.",
          },
          {
            title: "Cek anggota yang kembali",
            prompt:
              "Sekarang perpustakaan menerima kode apa pun yang datang. Tulis isi `back`: kembalikan kodenya kalau login itu dimulai di browser yang sama ini. Untuk keadaan lain kembalikan `stop`, juga kalau anggotanya menolak. Kode lain yang menghapus cookie-nya setelah sekali dipakai",
            cases: [
              "yang kembali anggota lain, lalu link dari orang tak dikenal",
            ],
            hints: [
              "Dari mana kamu bisa tahu bahwa browser ini yang memulai login-nya?",
              "Di alamatnya harus ada state, dan isinya harus sama dengan yang di cookie. Kalau orang menolak, ada error dan tidak ada kode",
              'Return "stop" kalau !query.state || query.state !== cookie.state, dan kalau ada query.error. Setelah itu, return query.code',
            ],
          },
          {
            title: "Putuskan apa lagi yang harus diubah",
            question:
              "Kamu juga menemukan hal-hal ini di login perpustakaan. Mana yang harus diubah sebelum dipakai anggota?",
            groups: ["Ubah", "Biarkan"],
            items: [
              {
                text: "Rahasia untuk PKCE dibuat baru untuk setiap login, dan disimpan di cookie HttpOnly",
                why: "Rahasia itu milik satu login di satu browser, dan script tidak bisa membacanya. Kalau cookie-nya juga punya Secure, itu sudah baik",
              },
              {
                text: "Aplikasinya juga meminta photos.write, karena contoh yang mereka salin begitu",
                why: "Perpustakaan cuma perlu tahu siapa orangnya. Kalau token seperti itu bocor, pencuri bisa menghapus foto anggota itu",
              },
              {
                text: "Cookie berisi state memakai SameSite=Lax, bukan Strict",
                why: "Anggota kembali dari situs lain. Dengan Strict, browser tidak akan mengirim cookie-nya saat itu",
              },
              {
                text: "Secret milik perpustakaan ada di JavaScript halamannya, supaya halaman itu bisa menukar kode",
                why: "Siapa pun yang membuka halamannya bisa membacanya. Server yang seharusnya menukar kode, dengan secret baru karena yang ini sudah tidak rahasia",
              },
              {
                text: "Situs foto punya satu alamat persis untuk mengirim anggota kembali",
                why: "Jadi kode tidak pernah dikirim ke situs lain, walau alamatnya hampir sama",
              },
              {
                text: "Setelah login, access token ada di alamat halamannya",
                why: "Alamat tersimpan di riwayat browser dan di log, dan orang kadang tidak sengaja membagikannya",
              },
            ],
            hint: "Tanyakan ini untuk setiap kartu: apakah ini memberi akses lebih dari yang dibutuhkan, atau memperlihatkan sesuatu yang harusnya rahasia?",
          },
          {
            title: "Cari anggota untuk sebuah ID token",
            prompt:
              "Kode lain sudah mengecek segel ID token-nya. Tulis isi `member`: kembalikan nomor `card` anggota pemilik token itu, atau `new member` kalau tidak ada. Kembalikan `stop` kalau token-nya bukan dari `site`, bukan untuk aplikasi `library`, atau sudah kedaluwarsa, mulai dari detik di `exp`. Sebagian anggota login lewat situs chat. Login itu masuk di alamat lain, jadi `member` cuma menerima token yang harusnya dari `site`",
            cases: [
              "token itu dibuat untuk aplikasi kuis",
              "ini Budi, lalu sub yang sama dari situs lain",
              "token itu dari situs dengan alamat yang hampir sama",
              "token itu kedaluwarsa tepat di detik ini",
            ],
            hints: [
              "Putuskan dulu apakah token-nya bisa dipercaya. Setelah itu cari anggotanya",
              "Tiga field di token harus benar. Lalu periksa members satu per satu. Di situs lain, sub yang sama bisa jadi orang yang berbeda",
              'Return "stop" untuk iss yang salah, aud yang salah, atau exp <= now. Lalu telusuri members dan return m.card kalau m.iss dan m.sub sama dengan yang di token. Setelah loop-nya, return "new member"',
            ],
          },
          {
            title: "Gunanya pengecekan state",
            question:
              "Perpustakaan bertanya: tombolnya juga jalan sebelum kamu menambahkan pengecekan state, jadi untuk apa itu? Jelaskan langkah demi langkah apa yang bisa dilakukan penyerang ke seorang anggota, dan bagaimana pengecekan itu menghentikannya.",
            sample:
              "Penyerang bisa login di situs foto dengan akunnya sendiri, berhenti tepat sebelum kembali ke situs kita, lalu mengirim link terakhirnya ke seorang anggota. Waktu anggota itu membukanya, situs kita menyelesaikan login-nya, dan sekarang dia ada di akun penyerang. Halamannya kelihatan biasa, jadi dia meminjam buku dan menyimpan alamatnya, dan nanti penyerang bisa membaca semuanya. Dengan pengecekan itu, browser-nya harus punya cookie dari saat login itu dimulai. Cuma browser penyerang yang punya, jadi di browser anggota login-nya berhenti.",
          },
        ],
      },
    },
  }
