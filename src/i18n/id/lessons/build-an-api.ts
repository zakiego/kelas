import type { LessonTexts } from "@/lessons/all"

export const buildAnApi: LessonTexts["paths"]["build-an-api"] = {
  title: "Membuat API",
  summary:
    "Menulis kode di server yang menjawab request dari aplikasi dan halaman",
  levels: {
    basic: {
      goal: "menulis API yang memberi jawaban yang benar, dan error yang jelas kalau request-nya salah",
      needs: "JavaScript Menengah, dan cara kerja web",
    },
  },
  lessons: {
    "request-response": {
      title: "Menjawab request dengan response",
      summary:
        "Menulis function yang jalan di server dan menjawab setiap request",
      blocks: [
        {
          title: "Server menjalankan sebuah function untuk setiap request",
          body: 'API adalah cara sebuah program meminta sesuatu ke program lain. Misalnya, sebuah halaman mengirim request ke server untuk menanyakan jam buka toko, lalu mendapat response. Kode yang membuat response itu bisa berupa satu function, di sini namanya `handle`.\n\n`handle` menerima `Request`, yaitu object berisi semua yang diminta. Function ini mengembalikan `Response`, yaitu object berisi jawabannya. `new Response("Hi, we sell tea")` membuat response dengan teks itu di dalamnya. Cloudflare Workers, Deno, dan Bun menjalankan function seperti ini.\n\nDi gambar ini, guritanya adalah function-mu. Kapsul yang keluar dari tabung adalah request, dan yang dikirim naik lagi adalah response.',
        },
        {
          title: "Jawab dengan jam tutup toko",
          prompt:
            "Pelanggan bertanya toko teh ini buka sampai jam berapa. Tulis isi `handle`: kembalikan response dengan teks seperti di bawah, dengan jam yang diambil dari `shop`. Angka 200 di hasilnya adalah status, yaitu angka yang memberi tahu bagaimana hasilnya. 200 artinya berhasil, dan angka itu dipakai kalau kamu tidak menentukan yang lain",
          cases: ["hari ini Jumat, dan tokonya tutup jam 21:30"],
          hints: [
            "handle menerima request dan harus mengembalikan response. Apa isi response itu?",
            "new Response membuat response dari sebuah teks. Jamnya ada di field closes milik shop",
            'Return new Response, dengan "Open until " digabung dengan shop.closes sebagai teksnya',
          ],
        },
        {
          title: "Yang diketahui handle tentang pengunjung",
          question:
            "Ana dan Budi sama-sama mengirim request. Waktu `handle` mengerjakan request Budi, apa yang diketahui function itu tentang Budi?",
          options: [
            "Cuma yang ada di request-nya",
            "Apa yang sedang dilihat Budi di layar",
            "Semua yang pernah diklik Budi sebelumnya",
          ],
          why: "Sebuah request berisi method, alamat, header, dan kadang body, dan cuma itu yang diterima function-mu. Yang dilihat atau diklik Budi sebelumnya tidak ada di situ, jadi kodemu harus mencari sendiri hal lainnya. Kamu bisa menyimpan sesuatu di variabel, tapi isinya hilang waktu server dijalankan ulang. Untuk pelajaran ini tidak apa-apa, tapi pesanan sungguhan disimpan di database",
        },
        {
          title: "Kirim daftar sebagai JSON",
          prompt:
            "Sebuah halaman mau menampilkan daftar teh di tabel, jadi yang dibutuhkan datanya, bukan sebuah kalimat. Tulis isi `handle`: kembalikan `teas` sebagai JSON, dengan header `Content-Type` yang bilang isinya JSON. `Response.json(value)` membuat response dengan keduanya",
          cases: ["tehnya tinggal satu"],
          hints: [
            "Array cuma ada di dalam kodemu. Untuk mengirimnya, kamu butuh teks, dan header yang bilang itu teks jenis apa",
            "Di soal disebut function yang membuat teks sekaligus header-nya. Kamu cuma perlu memberikan nilainya",
            "Return hasil Response.json untuk teas",
          ],
        },
        {
          title: "Halaman yang tidak mendapat daftar teh",
          question:
            "Editormu tidak menemukan kesalahan di kode ini. Tapi halamannya menampilkan error, bukan daftar teh. Kenapa?",
          options: [
            "Halamannya harus mengirim request sekali lagi",
            "Response-nya dibuat, tapi tidak pernah keluar dari function",
            "Daftarnya harus diubah jadi teks dulu",
          ],
          why: "`Response.json(teas)` membuat response, dan sekaligus mengubah daftarnya jadi teks. Tapi tidak ada `return` di depannya, jadi `handle` mengembalikan `undefined` dan tidak ada yang bisa dikirim server. Kebanyakan hosting lalu menjawab 500, yang artinya ada yang rusak di server. Kalau kamu melihat 500, cari dulu `return` yang lupa ditulis",
        },
      ],
    },
    routes: {
      title: "Memilih jawaban dengan route",
      summary:
        "Lihat method dan path untuk tahu apa yang diminta sebuah request",
      blocks: [
        {
          title: "Route adalah method dan path",
          body: "Semua request untuk toko ini masuk ke function yang sama, jadi kodemu harus mencari tahu apa yang diminta. Method bilang mau apa: `GET` membaca sesuatu, dan `POST` mengirim sesuatu yang baru. Path bilang soal apa, misalnya `/teas`. Gabungan keduanya disebut route: `GET /teas`.\n\n`request.url` adalah seluruh alamatnya sebagai teks. `new URL(...)` membaginya jadi beberapa bagian, dan `pathname` adalah path-nya. `if` di sini mengecek kedua bagian route itu, lalu menjawab dengan daftarnya kalau cocok.\n\nBaris terakhir jalan kalau tidak ada route yang cocok. Status-nya diisi 404, artinya tidak ditemukan. Tanpa baris itu, orang yang salah ketik alamat mendapat 500, seolah server-mu rusak.",
          code: 'function handle(request) {\n  // Cuma path-nya, tanpa nama situsnya\n  const { pathname } = new URL(request.url)\n\n  if (request.method === "GET" && pathname === "/teas") {\n    return Response.json(teas)\n  }\n  return new Response("Not here", { status: 404 })\n}',
        },
        {
          title: "Jawab dua path dan tolak yang lain",
          prompt:
            "Tulis lanjutan `handle`. `GET /teas` mendapat daftar di `teas` sebagai JSON, dan `GET /hours` mendapat teks di `hours`. Path lainnya mendapat response dengan status 404",
          cases: [
            "alamatnya punya tanda tanya dengan sesuatu di belakangnya, atau cuma awal path-nya yang sama",
          ],
          hints: [
            "Ada tiga kemungkinan jawaban. Path-nya menentukan mana yang didapat, dan yang ketiga untuk semua path yang tidak kamu kenal",
            "pathname adalah path sebagai teks, tanpa tanda tanya dan apa pun di belakangnya. Bandingkan dengan ===",
            'Satu if untuk "/teas", satu if untuk "/hours", masing-masing dengan return sendiri. Setelah itu, return Response dengan { status: 404 }',
          ],
        },
        {
          title: "Link yang menyimpan pesanan",
          question:
            "Toko ini menyimpan pesanan di `GET /buy?tea=2`, supaya pelanggan bisa membeli lewat link biasa. Ana membuka link itu dan membeli teh. Besok paginya, browser Ana membuka lagi tab-tab kemarin. Sekarang ada berapa pesanan yang tersimpan?",
          options: [
            "Satu, karena browser tahu itu request yang sama",
            "Tidak ada, karena GET tidak bisa menyimpan apa-apa",
            "Dua, jadi dia membayar dua kali",
          ],
          why: "Membuka tab itu lagi berarti mengirim GET yang sama lagi, jadi kodemu jalan untuk kedua kalinya dan menyimpan pesanan kedua. Tidak ada yang mencegah GET menyimpan sesuatu. Tapi semua orang menganggap GET cuma membaca, jadi browser, aplikasi chat, dan program pemeriksa email bebas membuka link lagi kapan saja. Jadi jangan pernah mengubah apa pun lewat GET. Di sini pakai POST",
        },
        {
          title: "Baca dan tambah like di satu path",
          prompt:
            "Path `/likes` menjawab dua method. `GET` mendapat angka di `likes`. `POST` menambah `likes` dengan 1, lalu mendapat angka yang baru. Untuk method lain kodenya sudah ada: 405, artinya path ini ada tapi tidak menerima method itu. Header `Allow` menyebut method mana yang diterima",
          cases: [
            "belum ada yang memberi like, dan angkanya diminta dua kali berturut-turut",
          ],
          hints: [
            "Path di sini selalu sama, jadi lihat bagian lain dari route-nya",
            "request.method adalah method sebagai teks, dengan huruf besar. Cuma satu dari kedua method itu yang mengubah angkanya",
            'Kalau method-nya "GET", return Response.json(likes). Kalau "POST", tambah 1 ke likes dulu, lalu return yang sama',
          ],
        },
        {
          title: "Cari satu teh lewat id-nya",
          prompt:
            '`GET /teas/7` mendapat teh dengan `id` 7, sebagai JSON. Kalau tidak ada teh dengan `id` itu, jawabannya 404. `pathname.split("/")` memotong `/teas/7` jadi `["", "teas", "7"]`. Potongan-potongan ini teks, padahal `id` di daftarnya angka. `Number("5")` mengubah teks jadi angka 5',
          cases: [
            "yang diminta teh 3, atau yang diketik di tempat angkanya huruf",
          ],
          hints: [
            "Ambil dulu angkanya dari path, lalu cari tehnya. Apa jawabanmu kalau tehnya tidak ada?",
            "Potongan yang kamu butuhkan ada di index 2, dan Number(...) mengubahnya jadi angka. find memberi undefined kalau tidak ada teh yang cocok",
            "Simpan teas.find((t) => t.id === id) di variabel. Kalau isinya undefined, return 404. Kalau tidak, return tehnya dengan Response.json",
          ],
        },
        {
          title: "Jawaban yang membantu mencari kesalahan",
          question:
            "Rekan setimmu mengirim `PUT` ke `/likes` di server lain, yang di situ cuma menerima GET dan POST. Server itu menjawab 404, jadi rekanmu mencari salah ketik di alamatnya selama satu jam. Jawaban mana yang akan membantu?",
          options: [
            "405, dengan daftar method yang diterima",
            "500, supaya jelas itu bukan salah rekanmu",
            "200 tanpa body, karena alamatnya memang benar",
          ],
          why: "404 artinya tidak ada apa-apa di alamat itu, jadi rekanmu mencari di tempat yang salah. 405 artinya alamatnya benar tapi method-nya tidak, dan `Allow` menyebut method yang bisa dipakai. 500 juga salah, karena tidak ada yang rusak di server",
        },
      ],
    },
    "check-the-body": {
      title: "Mengecek body sebuah request",
      summary: "Pastikan datanya benar sebelum dipakai kodemu",
      blocks: [
        {
          title: "Server harus mengecek datanya sendiri",
          body: "Halaman toko ini punya form, dan di situ kamu cuma bisa memilih 1 sampai 10 bungkus. Itu membantu orang yang salah ketik. Tapi form itu cuma ada di halaman, dan siapa saja bisa mengirim request tanpa halaman itu: aplikasi versi lama, script, atau orang yang mau curang. Jadi server-mu harus mengecek semuanya lagi. Cuma pengecekan ini yang tidak bisa diakali.\n\nDi kode ini, `request.json()` membaca body dan mengubahnya jadi object. Isi body sampainya belakangan, jadi harus ditunggu dengan `await`. Setelah itu `order.count` berisi apa pun yang mereka kirim, bahkan -3 atau sebuah teks.\n\nDi gambar ini, pesanan sampai ke dapur lewat tabung, dan ujungnya yang terbuka adalah jalan masuk tanpa form.",
          code: "async function handle(request) {\n  // Body datang belakangan, jadi perlu await\n  const order = await request.json()\n  console.log(order.count) // apa pun yang mereka kirim\n}",
        },
        {
          title: "Siapa yang bisa mengakali form",
          question:
            "Form-nya cuma mengirim 1 sampai 10 bungkus. Jadi rekan setimmu bilang, mengecek angkanya lagi di server itu kerja dua kali. Siapa yang tetap bisa memesan 5000 bungkus kalau server tidak mengecek?",
          options: [
            "Orang yang mengetik 5000 di form",
            "Orang yang koneksinya lambat",
            "Orang yang mengirim request tanpa halamannya",
          ],
          why: "Orang yang mengetik 5000 ditolak oleh form, karena memang itu tugasnya. Tapi form jalan di browser pengunjung, dan di sana siapa saja bisa mengubahnya atau tidak memakainya. Satu baris `fetch` dengan count 5000 sudah cukup. Jadi form membantu orang mengisi angka yang benar, dan server memastikan angkanya memang benar",
        },
        {
          title: "Tolak count yang salah",
          prompt:
            'Ada yang memesan -3 bungkus, dan toko malah harus membayar ke dia. Tulis pengecekannya: `count` harus bilangan bulat dari 1 sampai 10. Selain itu, kembalikan 400, yang artinya ada yang salah di request-nya. Teksnya menjelaskan apa yang salah, dan memuat kata count.\n\n`Number.isInteger(count)` bernilai true untuk bilangan bulat, dan false untuk 2.5, untuk `"2"`, dan kalau count-nya tidak ada. Kode di bawahnya menyimpan pesanan yang benar, dan menjawab 201: ada sesuatu yang baru dibuat',
          cases: [
            "count-nya 0, 1, 10, atau 11, jadi tepat di batasnya",
            "yang dipesan setengah bungkus, atau count-nya tidak ada",
          ],
          hints: [
            "Sebuah count bisa salah dengan beberapa cara. Tulis dulu semuanya. Kapan pesanannya harus ditolak?",
            "Salah kalau bukan bilangan bulat, kalau di bawah 1, atau kalau di atas 10. Satu saja sudah cukup, dan || artinya atau",
            "Kalau !Number.isInteger(count) || count < 1 || count > 10, return new Response dengan teks tentang count dan { status: 400 }",
          ],
        },
        {
          title: "Tangani body yang bukan JSON",
          prompt:
            "Koneksi sebuah HP putus waktu mengirim, jadi JSON yang sampai cuma separuh. `request.json()` lalu melempar error, dan pengunjungnya mendapat 500, seolah server-mu rusak. Simpan body-nya di `order`. Kalau isinya bukan JSON, kembalikan 400. Lakukan hal yang sama kalau isinya cuma `null`: itu JSON yang sah, tapi tidak ada pesanan di dalamnya",
          cases: ["body pertama kosong dan body kedua benar"],
          hints: [
            "Error yang dilempar bisa ditangkap. Setelah itu kodemu sendiri yang menentukan apa yang didapat pengunjung",
            "await-nya harus ada di dalam try. Kalau tidak, error-nya datang waktu kodenya sudah keluar dari situ",
            "Di dalam try, tulis order = await request.json(). Di catch, return new Response dengan { status: 400 }. Di bawahnya, return 400 juga kalau order tidak ada isinya",
          ],
        },
        {
          title: "Yang boleh diambil dari sebuah pesanan",
          question:
            "Sebuah pesanan masuk sebagai JSON. Mana yang boleh diambil server dari body, setelah dicek? Dan mana yang harus dicari server sendiri?",
          groups: ["Dari body", "Cari sendiri"],
          items: [
            {
              text: "Teh mana yang dipilih pelanggan, dari yang kamu jual",
              why: "Cuma pelanggan yang bisa memilih itu. Kamu mengecek apakah tehnya memang ada di daftarmu",
            },
            {
              text: "Harga satu bungkus hari ini",
              why: "Harganya ada di daftarmu. Kalau kamu memakai harga kiriman mereka, nanti ada yang membayar satu rupiah",
            },
            {
              text: "Alamat tujuan paketnya",
              why: "Cuma pelanggan yang tahu paketnya mau dikirim ke mana",
            },
            {
              text: "Pesanannya sudah dibayar atau belum",
              why: "Siapa saja bisa mengirim `true` di sini. Perusahaan yang mengurus pembayaran yang memberi tahu apakah uangnya masuk",
            },
            {
              text: "Pesanan ini milik akun siapa",
              why: "Siapa saja bisa mengirim nama orang lain. Login yang memberi tahu server siapa yang sebenarnya meminta",
            },
            {
              text: "Catatan untuk kurir: belnya rusak",
              why: "Ini cuma pesan untuk kurir, dan tidak ada hal lain yang bergantung padanya. Cukup cek supaya tidak terlalu panjang",
            },
          ],
          hint: "Bayangkan pelanggan mengirim sesuatu yang tidak benar. Apakah dia bisa untung, atau bertindak sebagai orang lain?",
        },
        {
          title: "Simpan pesanan dengan harga yang benar",
          prompt:
            "Kode lama menyimpan seluruh `body`. Lalu ada yang mengirim pesanan dengan `price` buatannya sendiri, dan dengan `paid: true`. Tambahkan pesanan ke `orders` yang cuma punya empat field ini: `tea` dan `count` dari body, `price` dari daftarmu sendiri, dan `paid`, yang untuk sekarang `false`",
          cases: ["yang datang pesanan biasa untuk satu Sencha"],
          hints: [
            "Jangan menyimpan body lalu memperbaikinya. Buat object baru, dengan field yang kamu mau saja",
            "Variabel tea berasal dari daftarmu sendiri, jadi harganya yang benar. body cuma berisi yang dikirim pelanggan",
            "Push object dengan empat field: tea: tea.name, count: body.count, price: tea.price, dan paid: false",
          ],
        },
      ],
    },
    "say-what-went-wrong": {
      title: "Menjawab dengan error yang jelas",
      summary: "Setiap error punya status yang tepat dan field yang sama",
      blocks: [
        {
          title: "Error butuh status dan pesan",
          body: "Kalau ada yang salah, jawabannya harus memberi tahu pihak lain apa yang harus dilakukan. Status bilang siapa yang harus bertindak. 4xx, misalnya 400 atau 404, artinya yang meminta harus mengubah sesuatu. 5xx, misalnya 500, artinya ada yang salah di pihakmu.\n\nBody menjelaskan apa persisnya yang terjadi. Di kode ini, `error` adalah kode pendek yang bisa dicek halaman, dan `message` adalah kalimat untuk orang. Status 409 artinya permintaan itu tidak bisa dipenuhi untuk keadaan sekarang, karena Oolong-nya habis.\n\nPakai dua field yang sama untuk semua error. Jadi sebuah halaman cukup punya satu potong kode untuk menampilkan error apa pun.",
          code: '// error: kode pendek untuk dicek halaman\n// message: kalimat untuk orang yang membaca\n// 409: tidak bisa untuk keadaan sekarang\nreturn Response.json(\n  { error: "sold_out", message: "No Oolong left" },\n  { status: 409 }\n)',
        },
        {
          title: "Yang dibaca pelanggan waktu tehnya habis",
          question:
            "Oolong-nya habis, dan server menjawab seperti ini. Halamannya mengecek `response.ok`, yang bernilai true untuk semua status dari 200 sampai 299. Apa yang dibaca pelanggan?",
          code: '// Server\nreturn Response.json({ error: "sold_out" })\n\n// Halaman\nif (response.ok) show("Thanks for your order!")\nelse show("Something went wrong")',
          options: [
            "Ada yang salah",
            "Pesanannya berhasil",
            "Tidak ada, karena halamannya tidak bisa membaca jawaban ini",
          ],
          why: "Di sini server tidak menentukan status, jadi status-nya 200 dan `response.ok` bernilai true. Halaman menampilkan ucapan terima kasih, dan pelanggan menunggu teh yang tidak pernah datang. Cache dan alat yang memantau situsmu juga melihat status itu, dan mengira semuanya lancar. Jadi sebuah error selalu butuh status sendiri",
        },
        {
          title: "Pilih status untuk sebuah error",
          question: "Status mana yang cocok untuk masing-masing keadaan ini?",
          groups: ["400", "404", "500"],
          items: [
            {
              text: "Body-nya berhenti di tengah kata",
              why: "Body yang cuma separuh tidak bisa dibaca sebagai JSON. Yang mengirim harus mengirim ulang, kali ini lengkap",
            },
            {
              text: "Mereka meminta teh yang sudah tidak kamu jual, dengan id lamanya",
              why: "Request-nya sudah ditulis dengan benar. Tapi teh dengan id itu sudah tidak ada",
            },
            {
              text: "Kodemu membaca field dari sesuatu yang `undefined`",
              why: "Request-nya tidak salah. Ini kesalahan di kodemu, jadi percuma kalau mereka mengubah sesuatu",
            },
            {
              text: "Tanggal lahir di body-nya 31 Februari",
              why: "JSON-nya benar, tapi tanggal ini tidak ada, jadi mereka harus memperbaikinya. Sebagian API memakai 422 untuk ini",
            },
            {
              text: "Database bilang disk-nya penuh",
              why: "Pengunjung tidak bisa mengosongkan disk-mu. Timmu sendiri yang harus bertindak",
            },
            {
              text: "Seseorang meminta `/taes`, bukan `/teas`",
              why: "Tidak ada route yang cocok dengan path ini. Memang mereka yang salah ketik, tapi server-mu cuma bisa bilang di sini tidak ada apa-apa",
            },
          ],
          hint: "Siapa yang harus bertindak, kamu atau yang meminta? Kalau yang meminta: ada yang salah di request-nya, atau memang tidak ada yang bisa ditemukan?",
        },
        {
          title: "Tulis satu function untuk semua error",
          prompt:
            "`handle` memanggil `problem` di tiga tempat, setiap kali dengan status, kode pendek, dan pesan. Tulis isi `problem`: kembalikan response dengan status itu, yang berisi `error` dan `message` sebagai JSON. Di `const [, first, id]`, tanda koma mengabaikan potongan pertama dari path, yang selalu kosong. `Number.isNaN` bernilai true kalau id-nya bukan angka",
          cases: ["tehnya habis"],
          hints: [
            "Function-nya menerima tiga nilai. Dua di antaranya masuk ke body. Yang ketiga ditaruh di mana?",
            "Response.json menerima nilai untuk body dulu, lalu object berisi status",
            "Return Response.json dengan dua object: satu berisi error dan message, dan di belakangnya { status: status }",
          ],
        },
        {
          title: "Simpan detail 500 di dalam",
          body: "Kalau kodemu sendiri yang rusak, pesan error-nya sering menyebut nama tabel, file, dan server. Timmu butuh itu untuk mencari kesalahannya. Tapi orang yang mau membobol juga bisa memakainya.\n\nJadi pengunjung dan timmu mendapat hal yang berbeda. Pengunjung mendapat 500 dengan pesan umum dan sebuah nomor, misalnya 8c1f di kode ini. Detailnya masuk ke log, yaitu catatan yang cuma dibaca timmu, dengan nomor yang sama. Kalau pengunjung menyebut nomornya, kamu bisa menemukan baris yang tepat. Jangan pernah menulis password di log.\n\nDi gambar ini, temboknya memisahkan server-mu dari pengunjung. Pipa yang pecah adalah kesalahannya, dan jendela yang terbuka adalah jawaban yang memuat semua detail.",
        },
        {
          title: "Catat detailnya dan kirim nomornya",
          prompt:
            "`work` bisa melempar error, dan `error.message` lalu berisi detail yang tidak boleh dibaca pengunjung. Tulis isi `catch`-nya. `writeLog(id, text)` menambah satu baris di log: tulis nomor di `id` di situ, dan apa yang salah. Pengunjung mendapat 500 dari `problem`, dengan nomor yang sama di pesannya, supaya timmu bisa menemukan barisnya",
          cases: ["yang rusak koneksi ke database"],
          hints: [
            "Di sini ada dua teks untuk dua pembaca. Mana yang untuk timmu, dan mana yang untuk pengunjung?",
            "Pertama, panggil writeLog dengan id dan error.message. Lalu kembalikan problem dengan pesan umum, dan id-nya di dalam pesan itu",
            'Panggil writeLog(id, error.message). Lalu return problem(500, "server_error", ...), dan tambahkan id di akhir pesannya',
          ],
        },
      ],
    },
    "whose-is-it": {
      title: "Mengecek siapa pemiliknya",
      summary:
        "Lihat kenapa login saja tidak cukup untuk menampilkan sebuah tagihan",
      blocks: [
        {
          title: "Login tidak bilang apa yang boleh dilihat",
          body: "Budi login dan membuka tagihannya di `/invoices/42`. Lalu dia mengganti angka 42 di alamatnya jadi 41, dan mendapat tagihan Ana, lengkap dengan alamat rumahnya. Server sudah mengecek bahwa Budi login, tapi tidak mengecek apakah tagihan itu miliknya.\n\nJadi server harus mengecek dua hal. Yang pertama autentikasi: ini siapa? Tanpa login yang sah, jawabannya 401. Yang kedua otorisasi: apakah orang ini boleh mendapatkannya? Kalau server tahu ini siapa tapi jawabannya tidak boleh, itu 403.\n\nDi gambar ini, warna biru milik Ana dan hijau milik Budi. Tanda di dinding adalah hal-hal yang dicek server.",
        },
        {
          title: "Beri tagihan cuma ke pemiliknya",
          prompt:
            "Kode ini sudah mengecek login dan sudah menemukan tagihannya. Tulis lanjutan `handle`. Kalau user adalah `owner` dari tagihan itu, jawabannya tagihan itu sebagai JSON. User lain mendapat 403",
          cases: ["tagihan 41 milik Siti"],
          hints: [
            "Server tahu siapa yang meminta, dan tahu ini tagihan siapa. Apa yang harus kamu bandingkan?",
            "invoice.owner dan user sama-sama berisi nama. Kalau berbeda, function-nya harus berhenti sebelum mengembalikan tagihannya",
            'Kalau invoice.owner !== user, return problem(403, "not_yours", ...). Setelah itu, return Response.json(invoice)',
          ],
        },
        {
          title: "Tentukan siapa yang mendapat jawaban",
          question: "Apa yang dilakukan server dengan setiap request ini?",
          groups: ["401", "403", "Boleh masuk"],
          items: [
            {
              text: "Login Budi kedaluwarsa sejam lalu, dan dia membuka pesanannya",
              why: "Server sudah tidak tahu ini siapa, jadi Budi harus login lagi. Header `WWW-Authenticate` menyebut caranya",
            },
            {
              text: "Siti sudah login, dan mau membatalkan pesanan yang dibuat Ana",
              why: "Server tahu ini Siti, tapi pesanannya milik Ana. Login lagi tidak akan mengubah itu",
            },
            {
              text: "Seseorang tanpa akun membuka daftar teh",
              why: "Daftar teh itu untuk semua orang, jadi tidak perlu login",
            },
            {
              text: "Seorang kurir sudah login, dan membuka halaman gaji semua orang",
              why: "Login-nya menunjukkan bahwa ini memang kurir. Tapi kurir tidak berhak melihat gaji orang lain",
            },
            {
              text: "Sebuah script meminta pesanan 12, dan tidak mengirim login",
              why: "Ini bisa pemiliknya, bisa juga siapa saja. Server harus tahu dulu siapa yang meminta, baru bisa memutuskan yang lain",
            },
            {
              text: "Ana sudah login, dan membuka tagihan yang dibayarnya tiga tahun lalu",
              why: "Tagihan itu milik Ana, dan server tahu ini memang Ana. Umur tagihannya tidak berpengaruh",
            },
          ],
          hint: "Tanyakan berurutan: apakah ini perlu login, apakah server tahu ini siapa, dan apakah orang ini berhak mendapatkannya?",
        },
        {
          title: "Tampilkan cuma pesanan milik sendiri",
          prompt:
            "Aplikasinya meminta `/orders?user=budi`, dan kode lama memakai nama di alamat itu. Padahal siapa saja bisa mengetik nama lain di situ. Tulis lanjutan `handle`: jawab cuma dengan pesanan milik orang yang sedang login, sebagai JSON",
          cases: ["Siti juga punya pesanan"],
          hints: [
            "Ada nama di alamatnya, dan ada nama dari login. Mana yang tidak bisa dikarang?",
            "Nama dari login sudah ada di user. Sekarang ambil cuma pesanan yang owner-nya nama itu",
            "Return Response.json dengan orders.filter, dan ambil yang o.owner === user",
          ],
        },
        {
          title: "Cek siapa yang boleh membatalkan pesanan",
          prompt:
            "`GET` untuk sebuah pesanan sudah mengecek pemiliknya, tapi untuk `DELETE` pengecekannya terlupa. Sekarang siapa pun yang login bisa membatalkan pesanan mana saja. Di sini `user` adalah object dengan `name` dan `role`. Pemilik boleh membatalkan pesanannya, dan siapa pun dengan role `staff` juga boleh. Yang lain mendapat 403. Tulis apa yang harus terjadi sebelum `cancel`",
          cases: ["Siti adalah pelanggan, bukan staff"],
          hints: [
            "Kapan seseorang harus ditolak? Ada dua hal yang harus benar sekaligus tentang orang itu",
            "Dia bukan pemiliknya, dan dia bukan staff. && artinya dan. Kali ini namanya ada di user.name",
            'Kalau order.owner !== user.name && user.role !== "staff", return problem(403, "not_yours", ...)',
          ],
        },
        {
          title: "Menolak dengan 403 atau dengan 404",
          question:
            "Budi meminta `/invoices/41`, yang milik Ana. Seorang rekan setim mau menjawab dengan 403, yang lain dengan 404. Apa yang bisa Budi ketahui dari 403, tapi tidak dari 404?",
          options: [
            "Tidak ada, keduanya cuma bilang dia tidak bisa mendapatkannya",
            "Siapa pemilik tagihan itu",
            "Tagihan 41 memang ada",
          ],
          why: "Budi tetap tidak mendapat tagihannya. Tapi 403 bilang tagihannya ada dan dia tidak boleh melihatnya, sedangkan 404 bilang tidak ada yang ditemukan. Untuk nomor tagihan, itu hampir tidak penting. Untuk halaman bernama `/projects/buying-acme` itu penting, karena alamatnya saja sudah membocorkan rahasia. Jadi sebagian situs menjawab 404 untuk keduanya, dan standarnya mengizinkan itu. Pilih satu dan pakai di semua tempat",
        },
      ],
    },
    "a-page-at-a-time": {
      title: "Mengirim daftar panjang per halaman",
      summary:
        "Kirim sebagian daftar, dan beri tahu aplikasinya bagian berikutnya mulai dari mana",
      blocks: [
        {
          title: "Pagination mengirim daftar per bagian",
          body: "Waktu kamu mencoba dengan sepuluh pesanan, mengirim seluruh daftarnya cepat. Dua tahun kemudian isinya 40.000, dan setiap kunjungan mengirim semuanya. Jadi sebuah API cuma mengirim satu bagian setiap kali. Ini namanya pagination, dan setiap bagian disebut halaman.\n\nKode ini menunjukkan sebuah request dan response-nya. Yang ada di belakang tanda tanya adalah nilai untuk server-mu. `limit=2` meminta paling banyak dua pesanan, dan `after=8` meminta yang datang setelah pesanan dengan `id` 8.\n\nResponse-nya berisi pesanan 9 dan 15. `next` adalah `id` dari yang terakhir, supaya aplikasinya tahu harus lanjut dari mana. Untuk halaman berikutnya, yang dikirim `after=15`.",
        },
        {
          title: "Beri batas untuk jumlah pesanan",
          prompt:
            '`asked` adalah angka di belakang `limit=` di alamatnya. Buat variabel `limit`, berisi jumlah pesanan yang dikirim. Nilainya angka yang diminta, tapi tidak pernah lebih dari 100. Kalau angka itu di bawah 1, atau tidak ada angkanya, nilainya 20. Tanpa limit di alamatnya, `asked` berisi `Number(null)`, dan itu 0. Untuk sebuah teks isinya `Number("abc")`, dan itu `NaN`. Perbandingan dengan `NaN`, misalnya pakai > atau <, selalu false',
          cases: ["yang diminta -5, 1, 100, atau 101"],
          hints: [
            "Mulai dari angka untuk orang yang tidak meminta apa-apa. Lalu ubah cuma kalau asked berisi angka yang bisa dipakai",
            "Tulis let limit = 20 dulu. Setelah itu ada dua hal yang dicek: apakah asked 1 atau lebih, dan apakah lebih dari 100?",
            "Buat limit 20. Kalau asked >= 1, isinya jadi asked. Kalau asked > 100, isinya jadi 100",
          ],
        },
        {
          title: "Pesanan baru di antara halaman 1 dan 2",
          question:
            "Pesanan terbaru ada di atas, sepuluh per halaman. Siti membaca halaman 1. Lalu masuk pesanan baru, dan Siti meminta halaman 2. Server mengabaikan sepuluh pesanan pertama di daftar, lalu mengirim sepuluh berikutnya. Pesanan mana yang paling atas di halaman 2?",
          options: [
            "Pesanan yang baru",
            "Pesanan terakhir dari halaman 1, sekali lagi",
            "Pesanan tepat setelah yang terakhir di halaman 1",
          ],
          why: "Pesanan baru masuk di paling atas, jadi semua yang lain turun satu tempat. Nomor sepuluh jadi nomor sebelas, dan itulah yang pertama setelah sepuluh pesanan yang diabaikan. Ini tidak bisa terjadi kalau kamu meminta yang datang setelah pesanan tertentu, seperti dengan `after`. Kalau pesanannya ada di database, tulis juga batasnya di query, supaya yang dibaca tidak lebih dari yang dikirim",
        },
        {
          title: "Buat satu halaman dan tandai lanjutannya",
          prompt:
            "`rest` berisi semua pesanan yang datang setelah `id` di `after`. Buat dua variabel dari situ. `page` berisi pesanan pertama dari `rest`, paling banyak `limit`. `next` adalah `id` dari pesanan terakhir di halaman ini, atau `null` kalau tidak ada pesanan setelahnya. Hasil di bawah menunjukkan aplikasi yang terus meminta halaman berikutnya sampai `next` berisi `null`",
          cases: ["halaman terakhirnya pas penuh"],
          hints: [
            "Dari mana kamu tahu masih ada lanjutannya? Lihat ada berapa pesanan di rest, bukan seberapa penuh halamannya",
            "rest.slice(0, limit) memberi pesanan untuk halaman ini. Halaman berikutnya baru ada kalau isi rest lebih dari limit",
            "Pakai slice untuk halamannya. next mulai dari null, dan kalau rest.length > limit isinya jadi id dari yang terakhir di halaman itu",
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Server untuk aplikasi tugas rumah",
      summary: "Tulis API yang menampilkan, menambah, dan menghapus tugas",
      blocks: [
        {
          title: "Aplikasinya siap, tapi server-nya belum ada",
          body: "Ana, Budi, dan Siti tinggal serumah, dan punya aplikasi untuk tugas rumah mereka. Aplikasinya mengirim request ke `/chores`, tapi belum ada server yang menjawab.\n\nKamu menulis server itu dalam empat bagian. Yang pertama menampilkan tugas milik masing-masing orang, yang kedua menambah tugas, dan yang ketiga menghapusnya. Bagian terakhir mengirim setiap request ke tempat yang tepat. Siapa saja di internet bisa mengirim request ke sini, bukan cuma mereka bertiga.\n\nDua function sudah ada. `whoIs(request)` memberi nama orang yang sedang login, atau `undefined` tanpa login. `problem(status, error, message)` membuat response untuk sebuah error.",
        },
        {
          title: "Tampilkan tugas milik sendiri",
          prompt:
            "Tulis isi `list`. `user` adalah nama orang yang sedang login. Jawabannya JSON dengan `chores` dan `next`. `chores` cuma berisi tugas milik user ini yang `id`-nya lebih besar dari `after`, paling banyak dua. `next` adalah `id` dari tugas terakhir yang dikirim, atau `null` kalau user ini tidak punya tugas lagi setelahnya",
          cases: ["Ana cuma punya dua tugas"],
          hints: [
            "Pertama, pilih tugas yang milik user ini dan yang datang setelah halaman sebelumnya. Lalu ambil dua yang pertama, dan lihat apakah masih ada sisanya",
            "Filter berdasarkan owner dan id. Kalau hasilnya lebih dari dua, ada halaman berikutnya",
            "Simpan hasil filter di rest. next adalah rest[1].id kalau rest.length > 2, kalau tidak null. Jawab dengan rest.slice(0, 2)",
          ],
        },
        {
          title: "Tambah tugas baru",
          prompt:
            'Tulis isi `add`. Body-nya punya `text`, misalnya "Fix the lamp". Kembalikan 400 kalau body-nya bukan JSON atau cuma `null`, dan juga kalau `text` bukan teks sepanjang 1 sampai 100 karakter. `typeof text` bernilai `"string"` untuk teks. Simpan tugas yang benar dengan `save({ owner, text, done })`, dengan user sebagai `owner` dan `done` berisi `false`. `save` mengembalikan tugas barunya. Kirim itu sebagai JSON, dengan 201',
          cases: ["body-nya memuat owner, dan bilang tugasnya sudah selesai"],
          hints: [
            "Ada tiga bagian, dengan urutan ini: baca body-nya, cek isinya, baru simpan tugasnya",
            "Baca body di dalam try, bersama await-nya. Lalu tolak null, dan teks yang bukan string, kosong, atau lebih dari 100. Object yang disimpan kamu buat sendiri, jangan menyalin body",
            "Setelah semua pengecekan, beri save object dengan tiga field: owner berisi user, teksnya, dan done: false. Kirim hasilnya dengan Response.json dan { status: 201 }",
          ],
        },
        {
          title: "Hapus sebuah tugas",
          prompt:
            "Tulis isi `remove`, untuk request seperti `DELETE /chores/5`. Kalau tidak ada tugas dengan `id` itu, jawabannya 404. Kalau tugasnya milik orang lain, jawabannya 403. Untuk pemiliknya, `drop(chore)` menghapus tugas itu dari daftar, dan jawabannya 204 dengan `null` sebagai body",
          cases: [
            "Budi menghapus tugasnya sendiri, lalu mencoba salah satu milik Ana",
          ],
          hints: [
            "Cari dulu tugasnya. Lalu cek dua hal sebelum menghapusnya: apakah tugasnya ada, dan apakah itu milik user ini?",
            "Potong path-nya. id-nya ada di potongan dengan index 2, dan harus berupa angka. Cari tugasnya dengan find",
            "Tulis dua if yang return problem(...), satu untuk tugas yang tidak ada dan satu untuk pemilik lain. Di bawahnya, panggil drop(chore) dan return new Response(null, { status: 204 })",
          ],
        },
        {
          title: "Kirim setiap request ke bagian yang tepat",
          prompt:
            "Tulis lanjutan `handle`. Tanpa login, semua request mendapat 401. `GET /chores` ke `list`, `POST /chores` ke `add`, dan `DELETE` untuk satu tugas, misalnya `DELETE /chores/5`, ke `remove`. Ketiganya menerima request dan user, dan sekarang semuanya async. `startsWith` bernilai true kalau sebuah teks diawali teks lain. Path lainnya mendapat 404. Kalau cuma method-nya yang salah, 404 dan 405 sama-sama boleh.\n\nKalau salah satu dari ketiganya melempar error, pakai `writeLog` dan `newId()` seperti di pelajaran: pengunjung mendapat 500 dengan nomornya, dan apa yang salah masuk ke log",
          cases: [
            "bagian yang menampilkan dan yang menghapus melempar error",
            "tidak ada yang salah",
          ],
          hints: [
            "Cek login-nya dulu, lalu pilih bagiannya lewat route. Semua bagian itu bisa melempar error, jadi apa yang harus ada di sekelilingnya?",
            'route adalah teks seperti "GET /chores". startsWith("DELETE /chores/") bernilai true kalau ada id di belakangnya. Dan tanpa await di dalam try, catch tidak mendapat error yang datang belakangan',
            "Setelah 401, tulis satu try dengan satu if per route: return await list(...), begitu juga untuk add dan remove. Akhiri dengan 404. Di catch, buat nomor dengan newId, panggil writeLog, dan return problem dengan 500 dan nomornya",
          ],
        },
        {
          title: "Jawab dua permintaan pembuat aplikasi",
          question:
            "Orang yang membuat aplikasinya meminta dua hal. Pertama: selalu jawab dengan 200, dan taruh field `error` di body kalau ada yang salah, karena itu lebih gampang dibaca. Kedua: hapus pengecekan 100 karakter, karena aplikasinya sudah mengecek itu. Apa jawabanmu untuk masing-masing, dan kenapa?",
          sample:
            "Status-nya tetap saya pakai. 200 artinya berhasil, dan yang melihat angka itu bukan cuma aplikasimu. Kalau penyimpanannya gagal tapi kita mengirim 200, response.ok bernilai true, jadi aplikasinya bilang tugasnya tersimpan padahal tidak. Pemantauan kita juga tidak melihat ada yang salah. Kamu tetap mendapat error dan message di setiap body, cuma dengan status yang benar. Pengecekan 100 karakter juga tetap ada. Yang di aplikasi itu berguna, karena orang langsung tahu apa yang salah. Tapi itu jalan di HP mereka, dan siapa saja bisa mengirim request tanpa aplikasinya, atau dengan versi lama. Semua request pasti lewat server, jadi di situlah pengecekannya harus ada.",
        },
      ],
    },
  },
}
