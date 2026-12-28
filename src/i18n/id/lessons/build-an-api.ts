import type { LessonTexts } from "@/lessons/all"

export const buildAnApi: LessonTexts["paths"]["build-an-api"] = {
  title: "Membuat API",
  summary:
    "Kode yang menjawab saat sebuah aplikasi atau halaman meminta sesuatu",
  levels: {
    basic: {
      goal: "menulis API yang menjawab dengan benar, juga saat pertanyaannya salah",
      needs: "JavaScript Menengah, dan cara kerja web",
    },
  },
  lessons: {
    "request-response": {
      title: "Request masuk, response keluar",
      summary: "Server itu function yang menjawab",
      blocks: [
        {
          title: "Petugas di ujung tabung",
          body: "Kata server terkesan seperti mesin besar, tapi bagian yang kamu tulis cuma satu function. Bayangkan petugas di ujung tabung yang panjang. Sebuah kapsul jatuh berisi pertanyaan, yaitu `Request`. Kapsul itu naik lagi berisi jawaban, yaitu `Response`. Petugasnya tidak pernah melihat siapa pengirimnya, cuma isinya. Cloudflare Workers, Deno, dan Bun menjalankan function seperti ini.",
        },
        {
          title: "Buka sampai jam berapa",
          prompt:
            "Banyak yang bertanya toko teh ini buka sampai jam berapa. Tulis isi `handle` supaya semua orang mendapat teks seperti di bawah, dengan jam yang diambil dari `shop`",
          cases: ["hari ini Jumat, dan tokonya tutup jam 21:30"],
          hints: [
            "Function-nya menerima pertanyaan dan harus mengembalikan sesuatu",
            "Yang dikembalikan adalah Response baru dengan teksnya di dalam. Jamnya ada di salah satu field shop",
            'Return new Response, berisi "Open until " yang digabung dengan shop.closes',
          ],
        },
        {
          title: "Dua sekaligus",
          question:
            "Ana dan Budi sama-sama meminta sesuatu. Saat `handle` mengerjakan request Budi, apa yang diketahuinya tentang Budi?",
          options: [
            "Cuma yang tertulis di request-nya",
            "Apa yang sedang dilihatnya di layar",
            "Semua yang pernah dia klik sebelumnya",
          ],
          why: "Method, alamat, header, dan mungkin body: cuma itu yang dibawa sebuah request. Selebihnya harus dicari sendiri oleh kodemu. Dan yang disimpan di variabel hilang saat server dijalankan ulang. Untuk pelajaran ini tidak apa-apa, tapi pesanan sungguhan disimpan di database",
        },
        {
          title: "Data, bukan kalimat",
          prompt:
            "Sebuah halaman butuh daftar teh, untuk dibuat jadi tabel sendiri. Tulis isi `handle` supaya jawabannya `teas` dalam bentuk JSON, dan `Content-Type`-nya juga bilang begitu. `Response.json(value)` mengerjakan keduanya sekaligus",
          cases: ["tehnya tinggal satu"],
          hints: [
            "Halaman tidak bisa memakai daftar yang cuma berupa array di kodemu. Daftarnya harus dikirim sebagai teks, dengan catatan itu jenis apa",
            "Di soal disebut sesuatu yang membuat teks sekaligus catatannya. Kamu tinggal memberinya nilai",
            "Return hasil Response.json untuk teas",
          ],
        },
        {
          title: "Tabung yang kosong",
          question:
            "Kode ini jalan tanpa satu pun baris merah. Tapi halamannya menampilkan error, bukan teh. Kenapa?",
          options: [
            "Halamannya harus meminta sekali lagi",
            "Jawabannya dibuat, tapi tidak dikembalikan",
            "Daftar harus punya halaman sendiri",
          ],
          why: "Tanpa `return`, function-nya tidak mengembalikan apa-apa, jadi tidak ada yang bisa dimasukkan ke tabung. Kebanyakan hosting lalu mengirim 500 sendiri. Kalau kamu melihatnya, cari dulu `return` yang lupa ditulis",
        },
      ],
    },
    routes: {
      title: "Pintu yang mana",
      summary: "Method dan path menentukan kodenya",
      blocks: [
        {
          title: "Mau apa, dan yang mana",
          body: "Semua request untuk toko ini keluar dari tabung yang sama. Jadi petugasnya melihat dua hal dulu: method, mau apa, dan path, yang mana. Keduanya bersama disebut route, seperti `GET /teas`. Kalau tidak ada route yang cocok, jawabannya 404. Tanpa baris terakhir itu, orang yang salah ketik alamat mendapat 500, seolah server-mu yang rusak.",
          code: 'function handle(request) {\n  // Cuma path-nya, tanpa nama situsnya\n  const { pathname } = new URL(request.url)\n\n  if (request.method === "GET" && pathname === "/teas") {\n    return Response.json(teas)\n  }\n  return new Response("Not here", { status: 404 })\n}',
        },
        {
          title: "Dua pintu dan satu tembok",
          prompt:
            "`GET /teas` memberi daftarnya sebagai JSON, `GET /hours` memberi teks di `hours`. Path lain mendapat 404",
          cases: [
            "ada sesuatu di belakang tanda tanya di alamatnya, atau cuma awalnya yang sama",
          ],
          hints: [
            "Ada tiga kemungkinan jawaban. Lihat path-nya untuk memilih, dan jangan lupa semua yang lain",
            "pathname adalah path sebagai teks, tanpa yang ada di belakang tanda tanya. Bandingkan dengan ===",
            'Satu if untuk "/teas", satu if untuk "/hours", masing-masing dengan return sendiri. Setelah itu, return Response dengan { status: 404 }',
          ],
        },
        {
          title: "Tab-tab kemarin",
          question:
            "Toko ini menyimpan pesanan di `GET /buy?tea=2`, karena link itu gampang. Ana membeli teh. Besok paginya, browser-nya membuka lagi tab-tab kemarin. Apa isi daftar pesanannya?",
          options: [
            "Satu pesanan, karena browser tahu itu sama",
            "Satu pesanan, karena GET tidak bisa menyimpan apa-apa",
            "Dua pesanan, dan dia membayar dua kali",
          ],
          why: "Kodemu menyimpan apa pun yang kamu suruh, juga saat GET. Tapi browser, pemindai email, dan aplikasi chat membuka link lagi kapan saja mereka mau, karena GET mestinya cuma melihat. Apa pun yang mengubah sesuatu tidak boleh di balik GET. Di sini pakai POST",
        },
        {
          title: "Satu path, dua tugas",
          prompt:
            "Di `/likes`, `GET` memberi angka di `likes`. `POST` menambah satu, lalu memberi angka yang baru. Untuk method lain kodenya sudah ada: 405, dengan method yang bisa dipakai di `Allow`",
          cases: ["belum ada yang menyukai, dan angkanya diminta dua kali"],
          hints: [
            "Path-nya sama, jadi kali ini paruh lain dari route yang menentukan",
            "request.method adalah method sebagai teks, dengan huruf besar. Cuma satu dari keduanya yang boleh mengubah angkanya",
            'Kalau method-nya "GET", return Response.json(likes). Kalau "POST", tambah 1 ke likes dulu, lalu return yang sama',
          ],
        },
        {
          title: "Teh nomor 7",
          prompt:
            '`GET /teas/7` memberi teh dengan `id` itu, dan 404 kalau tehnya tidak ada. `pathname.split("/")` memotong `/teas/7` jadi `["", "teas", "7"]`. Semuanya teks, padahal `id` itu angka',
          cases: ["yang diminta teh 3, atau ada huruf di tempat angkanya"],
          hints: [
            "Ambil angkanya dari path, cari tehnya, dan pikirkan apa jawabannya kalau tidak ada",
            "Potongan yang kamu perlukan ada di posisi 2. Number(...) mengubahnya jadi angka. find memberi undefined kalau tidak ada yang cocok",
            "Simpan teas.find((t) => t.id === id) di variabel. Kalau tidak ada, return 404. Kalau ada, return dengan Response.json",
          ],
        },
        {
          title: "Satu jam mencari",
          question:
            "Rekan setimmu mengirim `PUT` ke `/likes` di server lain, dan mendapat 404. Dia menghabiskan satu jam mencari salah ketik di alamatnya. Jawaban mana yang akan menolongnya?",
          options: [
            "405, dengan method yang memang bisa",
            "500, supaya dia tahu itu bukan salahnya",
            "200 tanpa isi, karena alamatnya memang benar",
          ],
          why: "404 artinya: tidak ada apa-apa di alamat ini. 405 artinya: pintunya benar, tindakannya yang salah, dan `Allow` menyebut apa yang bisa. Angka itu pesan untuk siapa pun yang menulis sisi seberangnya",
        },
      ],
    },
    "check-the-body": {
      title: "Jangan percaya isi body",
      summary: "Cek yang masuk sebelum kamu memakainya",
      blocks: [
        {
          title: "Kapsul yang tidak pernah dicek",
          body: "Halaman toko ini punya form, dan kamu cuma bisa memilih 1 sampai 10 bungkus. Itu ramah, salah ketik langsung ketahuan. Tapi tabungnya terbuka untuk siapa saja: aplikasi versi lama, script, orang yang penasaran. Kapsul mereka tidak pernah lewat form-mu. Jadi server mengecek semuanya lagi. Cuma pengecekan ini yang tidak bisa diakali.",
          code: "async function handle(request) {\n  // Body datang belakangan, jadi perlu await\n  const order = await request.json()\n  console.log(order.count) // apa pun yang mereka kirim\n}",
        },
        {
          title: "Sudah dicek kok",
          question:
            "Rekan setimmu bilang: form-nya tidak bisa mengirim lebih dari 10, jadi mengecek lagi di server itu kerja dua kali. Siapa yang bisa mengakali form itu?",
          options: [
            "Orang yang mengetik 5000 di kolomnya",
            "Orang yang koneksinya lambat",
            "Orang yang mengirim request tanpa lewat halamannya",
          ],
          why: "Yang pertama dihentikan form, memang itu tugasnya. Tapi form jalan di sisi pengunjung, dan di sana siapa saja bisa mengubahnya atau tidak memakainya. Satu baris `fetch` dengan count 5000 sudah cukup. Jadi form ada supaya enak dipakai, server ada supaya pasti",
        },
        {
          title: "Satu sampai sepuluh",
          prompt:
            'Ada yang memesan -3 bungkus, dan malah toko yang berutang. Pesanan yang benar mendapat 201 di sini: ada sesuatu yang baru dibuat. `count` harus bilangan bulat dari 1 sampai 10. Selain itu mendapat 400, dengan teks yang menjelaskan apa yang salah dan menyebut `count`. `Number.isInteger(count)` bernilai false untuk 2.5, untuk `"2"`, dan kalau tidak ada isinya',
          cases: [
            "angkanya tepat di batas: 0, 1, 10, atau 11",
            "yang dipesan setengah bungkus, atau count-nya tidak ada",
          ],
          hints: [
            "Tolak seawal mungkin. Dengan cara apa saja sebuah count bisa salah?",
            "Bukan bilangan bulat, atau di bawah 1, atau di atas 10. Satu saja sudah cukup untuk menolak, dan || artinya atau",
            "Kalau !Number.isInteger(count) || count < 1 || count > 10, return new Response dengan teks tentang count dan { status: 400 }",
          ],
        },
        {
          title: "Terputus di tengah jalan",
          prompt:
            "Koneksi sebuah HP putus saat mengirim, jadi cuma separuh JSON yang sampai. `request.json()` lalu melempar error, dan pengunjungnya mendapat 500, seolah server-nya yang rusak. Taruh body-nya di `order`, dan jawab 400 kalau isinya bukan JSON. Begitu juga kalau isinya cuma `null`: itu JSON juga, tapi bukan pesanan",
          cases: ["body-nya kosong, dan yang setelahnya baik-baik saja"],
          hints: [
            "Error yang dilempar bisa ditangkap. Setelah itu kodemu yang menentukan apa yang didapat pengunjung",
            "Menunggunya harus terjadi di dalam try. Kalau tidak, error-nya datang saat kamu sudah keluar dari situ",
            "Di try, order = await request.json(). Di catch, return new Response dengan { status: 400 }. Setelah itu, return yang sama kalau order-nya tidak ada",
          ],
        },
        {
          title: "Siapa yang menentukan",
          question:
            "Sebuah pesanan masuk sebagai JSON. Mana yang boleh kamu ambil dari situ, setelah dicek?",
          groups: ["Ambil saja", "Cari sendiri"],
          items: [
            {
              text: "Teh mana yang mereka mau, dari yang kamu jual",
              why: "Itu pilihan mereka. Kamu tinggal memastikan tehnya memang ada di daftarmu",
            },
            {
              text: "Harga satu bungkus hari ini",
              why: "Itu ada di daftarmu. Kalau kamu percaya isi pesanan, nanti ada yang membayar satu rupiah",
            },
            {
              text: "Alamat tujuan paketnya",
              why: "Cuma mereka yang tahu tinggal di mana",
            },
            {
              text: "Sudah dibayar atau belum",
              why: "Siapa saja bisa menulis true di situ. Yang tahu uangnya masuk adalah perusahaan yang mengurus pembayaran",
            },
            {
              text: "Pesanan ini milik akun siapa",
              why: "Nama apa pun bisa ditulis di body. Login-nya yang bilang siapa yang sebenarnya meminta",
            },
            {
              text: "Catatan untuk kurir: belnya rusak",
              why: "Ini kata-kata mereka sendiri, dan tidak ada yang bergantung padanya. Perhatikan saja panjangnya",
            },
          ],
          hint: "Kalau mereka bohong soal ini, siapa yang untung?",
        },
        {
          title: "Harga satu sen",
          prompt:
            "Kode lama menyimpan seluruh `body`. Lalu masuk pesanan dengan `price` buatan sendiri, dan `paid: true`. Tambahkan pesanan ke `orders` dengan isi yang memang seharusnya saja: `tea` dan `count` dari body, `price` dari daftarmu sendiri, dan `paid`, yang untuk sekarang `false`",
          cases: ["yang datang pesanan jujur untuk satu Sencha"],
          hints: [
            "Jangan menyalin body lalu memperbaikinya. Mulai dari object kosong dan isi dengan yang kamu tahu benar",
            "tea berasal dari daftarmu sendiri, jadi harganya juga dari kamu. body cuma tahu apa yang mereka ketik",
            "Push object dengan empat field: tea: tea.name, count: body.count, price: tea.price, dan paid: false",
          ],
        },
      ],
    },
    "say-what-went-wrong": {
      title: "Bilang apa yang salah",
      summary: "Setiap error punya angka dan bentuk yang sama",
      blocks: [
        {
          title: "Error juga jawaban",
          body: "Saat ada yang salah, seseorang harus tahu apa yang dilakukan berikutnya. Angkanya menunjukkan siapa yang harus bertindak: 4xx untuk yang meminta, 5xx untuk pihakmu sendiri. Body-nya bilang persisnya apa. Pakai bentuk yang sama setiap kali, seperti formulir di satu kantor. Jadi sebuah halaman cukup punya satu potong kode untuk menampilkan error apa pun.",
          code: '// Kode pendek untuk dicek halaman,\n// kalimat untuk orang yang membaca.\n// 409: tidak bisa untuk keadaan sekarang\nreturn Response.json(\n  { error: "sold_out", message: "No Oolong left" },\n  { status: 409 }\n)',
        },
        {
          title: "Error dengan wajah ceria",
          question:
            "Server menjawab seperti ini, dan halamannya mengecek `response.ok`, yang bernilai true untuk semua angka dari 200 sampai 299. Oolong-nya habis. Apa yang dibaca pelanggan?",
          code: '// Server\nreturn Response.json({ error: "sold_out" })\n\n// Halaman\nif (response.ok) show("Thanks for your order!")\nelse show("Something went wrong")',
          options: [
            "Bahwa ada yang salah",
            "Bahwa pesanannya berhasil",
            "Tidak ada, halamannya tidak bisa membacanya",
          ],
          why: "Tanpa status, jawabannya 200, dan itu artinya: berhasil. Halaman, cache, dan alat yang mengawasi situsmu semuanya melihat angkanya. 200 dengan error di dalamnya menipu mereka semua, dan pelanggan menunggu teh yang tidak pernah datang",
        },
        {
          title: "Giliran siapa",
          question: "Angka berapa yang cocok untuk masing-masing?",
          groups: ["400", "404", "500"],
          items: [
            {
              text: "Body-nya berhenti di tengah kata",
              why: "Tidak ada yang bisa membacanya sebagai JSON. Mengirimnya sekali lagi secara utuh adalah tugas mereka",
            },
            {
              text: "Mereka meminta teh yang sudah tidak dijual, dengan id lamanya",
              why: "Pertanyaannya baik-baik saja dan gampang dibaca. Cuma barangnya sudah tidak ada",
            },
            {
              text: "Kodemu membaca field dari sesuatu yang undefined",
              why: "Request-nya tidak salah. Ini bug-mu, dan apa pun yang mereka ubah tidak akan menolong",
            },
            {
              text: "Tanggal lahirnya 31 Februari",
              why: "Kamu mengerti maksudnya, dan itu tidak mungkin benar. Mereka yang harus memperbaikinya. Sebagian API memakai 422 untuk ini",
            },
            {
              text: "Database bilang disk-nya penuh",
              why: "Pengunjung tidak bisa membersihkan disk-mu. Pihakmu yang harus bertindak",
            },
            {
              text: "Seseorang mengetik /taes, bukan /teas",
              why: "Tidak ada route yang cocok dengan path ini. Memang mereka yang salah ketik, tapi server-mu cuma bisa bilang tidak ada apa-apa di sini",
            },
          ],
          hint: "Siapa yang bisa memperbaikinya? Kalau mereka: apakah pertanyaannya salah, atau memang tidak ada apa-apa di sana?",
        },
        {
          title: "Satu bentuk untuk semuanya",
          prompt:
            "Tiga tempat di kode ini perlu error. Tulis isi `problem` supaya masing-masing keluar sebagai JSON dengan `error` dan `message`, dan dengan angkanya sendiri",
          cases: ["tehnya habis"],
          hints: [
            "Function-nya menerima tiga hal. Dua masuk ke body, satu lagi bukan bagian dari body",
            "Response.json menerima nilainya dulu, lalu object dengan status",
            "Return Response.json dengan object berisi error dan message, dan { status: status } di belakangnya",
          ],
        },
        {
          title: "Halaman yang terlalu banyak bicara",
          body: "Saat kodemu sendiri yang rusak, error-nya tahu banyak: nama tabel, file, server. Itu membantu kamu, dan juga orang tak dikenal yang mencari celah. Jadi pengunjung cukup mendapat 500 dan sebuah nomor, seperti struk di tempat servis. Apa yang terjadi masuk ke log, catatan yang cuma dibaca timmu, dengan nomor yang sama. Password tidak pernah ditulis di situ.",
        },
        {
          title: "Bagian pengunjung dan bagianmu",
          prompt:
            "`work` bisa rusak, dan `error.message` lalu berisi hal yang tidak boleh dibaca orang luar. Tulis apa yang terjadi setelah itu. `writeLog(id, text)` menaruh satu baris di log. Pengunjung mendapat 500 dari `problem`, dengan nomor di `id` dalam pesannya, supaya timmu bisa menemukan barisnya",
          cases: ["yang rusak koneksi ke database"],
          hints: [
            "Dua pembaca, dua teks. Mana yang untuk timmu, dan mana yang untuk orang luar?",
            "Pertama writeLog dengan id dan error.message. Lalu kembalikan problem yang tidak bilang apa-apa soal isi di dalam, cuma id-nya",
            'Panggil writeLog(id, error.message), lalu return problem(500, "server_error", ...) dengan kalimat yang digabung dengan id',
          ],
        },
      ],
    },
    "whose-is-it": {
      title: "Ini milik siapa",
      summary: "Sudah login saja tidak cukup, cek pemiliknya",
      blocks: [
        {
          title: "Tagihan orang lain",
          body: "Budi login dan membuka tagihannya di `/invoices/42`. Lalu dia mengganti 42 di alamatnya jadi 41, dan yang muncul malah tagihan Ana, lengkap dengan alamat rumahnya. Server bertanya: kamu siapa? Tapi server tidak pernah bertanya: ini milikmu? Tanpa login, jawabannya 401. Sudah login tapi meminta yang bukan miliknya, jawabannya 403.",
        },
        {
          title: "Pertanyaan kedua",
          prompt:
            "Kode ini sudah meminta login, dan sudah mencari tagihannya. Tulis sisanya. Cuma `owner` yang mendapatkannya, sebagai JSON, dan semua yang lain ditolak dengan 403",
          cases: ["tagihan 41 sekarang milik Siti"],
          hints: [
            "Server tahu siapa yang meminta dan tagihan ini milik siapa. Tinggal membandingkan keduanya",
            "invoice.owner dan user sama-sama nama. Kalau berbeda, berhenti sebelum tagihannya keluar",
            'Kalau invoice.owner !== user, return problem(403, "not_yours", ...). Setelah itu, return Response.json(invoice)',
          ],
        },
        {
          title: "Di depan pintu",
          question: "Apa yang didapat masing-masing?",
          groups: ["401", "403", "Boleh masuk"],
          items: [
            {
              text: "Login Budi habis masa berlakunya sejam lalu, dan dia membuka pesanannya",
              why: "Server sudah tidak tahu ini siapa. Cukup login lagi, dan header `WWW-Authenticate` menyebut caranya",
            },
            {
              text: "Siti sudah login dan mau membatalkan pesanan yang dibuat Ana",
              why: "Jelas dia siapa, dan itu bukan miliknya. Login lagi tidak akan mengubah itu",
            },
            {
              text: "Seseorang tanpa akun melihat daftar teh",
              why: "Daftar itu untuk semua orang. Tidak semua pintu perlu login",
            },
            {
              text: "Seorang kurir sudah login dan membuka halaman gaji semua orang",
              why: "Dia memang bekerja di sana, tapi bukan di bagian itu. Login bilang kamu siapa, bukan apa yang boleh kamu lihat",
            },
            {
              text: "Sebuah script meminta pesanan 12 dan tidak mengirim login sama sekali",
              why: "Mungkin pemiliknya, mungkin siapa saja. Dia harus bilang dulu dia siapa",
            },
            {
              text: "Ana sudah login dan membuka tagihan yang dia bayar tiga tahun lalu",
              why: "Lama atau tidak, itu miliknya, dan server tahu ini memang dia",
            },
          ],
          hint: "Dua pertanyaan, dengan urutan ini: kamu tahu ini siapa? Dan bolehkah orang ini mendapatkannya?",
        },
        {
          title: "Pesananku",
          prompt:
            "Aplikasinya meminta `/orders?user=budi`, dan kode lama percaya pada nama itu. Siapa saja bisa mengetik nama lain. Kembalikan cuma pesanan milik yang sedang login, sebagai JSON",
          cases: ["Siti juga punya pesanan"],
          hints: [
            "Alamatnya menyebut satu nama dan login-nya menyebut nama lain. Mana yang tidak bisa dikarang?",
            "Nama itu sudah kamu punya, di user. Sekarang ambil cuma pesanan yang owner-nya dia",
            "Return Response.json dengan orders.filter, dan ambil yang o.owner === user",
          ],
        },
        {
          title: "DELETE yang terlupakan",
          prompt:
            "Membaca pesanan sudah aman, tapi membatalkannya belum: pengecekannya cuma ada di `GET`. Di sini `user` punya `name` dan `role`. Pemilik boleh membatalkan pesanannya, dan siapa pun dengan role `staff` juga boleh. Semua yang lain ditolak. Tulis apa yang harus terjadi sebelum `cancel`",
          cases: ["seorang pelanggan mengaku sebagai staff"],
          hints: [
            "Kapan kamu menolak? Cuma saat dua hal sama-sama benar tentang orang ini",
            "Dia bukan pemiliknya, dan dia bukan staff. && artinya dan. Kali ini namanya ada di user.name",
            'Kalau order.owner !== user.name && user.role !== "staff", return problem(403, "not_yours", ...)',
          ],
        },
        {
          title: "Dua cara menolak",
          question:
            "Budi meminta `/invoices/41`, yang milik Ana. Satu rekan setim menjawab 403, yang lain menjawab 404. Apa yang jadi Budi ketahui kalau jawabannya 403, tapi tidak kalau 404?",
          options: [
            "Tidak ada, keduanya berarti dia tidak bisa mendapatkannya",
            "Tagihan itu milik siapa",
            "Bahwa tagihan 41 memang ada",
          ],
          why: "Keduanya menahan dia di luar. Untuk nomor tagihan itu hampir tidak penting. Untuk halaman bernama `/projects/buying-acme` itu penting, jadi sebagian situs menjawab 404 untuk keduanya. Standarnya mengizinkan itu. Pilih satu dan pakai di semua tempat",
        },
      ],
    },
    "a-page-at-a-time": {
      title: "Satu halaman dulu",
      summary: "Daftar perlu batas dan cara untuk melanjutkan",
      blocks: [
        {
          title: "Empat puluh ribu pesanan",
          body: "Dengan sepuluh pesanan saat kamu mencoba, daftarnya cepat. Dua tahun kemudian isinya empat puluh ribu, dan setiap kunjungan mengirim semuanya. Seperti minta satu berkas, yang datang malah satu truk arsip. Jadi sebuah daftar memberi satu halaman dulu, dengan catatan sampai di mana berhentinya. Yang mau lanjut tinggal menyerahkan catatan itu lagi.",
        },
        {
          title: "Minta sejuta",
          prompt:
            'Buat `limit` dari yang mereka minta di `asked`. Tanpa angka, atau dengan angka di bawah 1, nilainya 20. Dan tidak pernah lebih dari 100, berapa pun yang diminta. `Number(null)` itu 0, dan `Number("abc")` itu `NaN`, yang kalau dibandingkan dengan > atau < hasilnya selalu false',
          cases: ["yang diminta -5, 1, 100, atau 101"],
          hints: [
            "Mulai dari yang didapat kebanyakan orang. Ubah cuma kalau angkanya masuk akal",
            "let limit = 20 dulu. Setelah itu dua pertanyaan: apakah 1 atau lebih, dan apakah kebanyakan?",
            "Buat limit 20. Kalau asked >= 1, isinya jadi asked. Kalau asked > 100, isinya jadi 100",
          ],
        },
        {
          title: "Lanjut ke halaman 2",
          question:
            "Pesanan terbaru ada di atas, sepuluh per halaman. Siti membaca halaman 1. Lalu masuk pesanan baru, dan dia meminta halaman 2, jadi server melewati sepuluh dan memberi sepuluh berikutnya. Apa yang ada di paling atas halaman 2?",
          options: [
            "Pesanan yang baru",
            "Yang terakhir dari halaman 1, sekali lagi",
            "Yang tepat setelah yang terakhir di halaman 1",
          ],
          why: "Pesanan baru menggeser semuanya ke bawah, jadi nomor sepuluh menjadi nomor sebelas. Meminta yang datang setelah pesanan tertentu tidak bisa meleset seperti itu. Dan di database, batasnya ditulis di query, jadi yang dibaca tidak lebih dari yang dikirim",
        },
        {
          title: "Catatan di ujung",
          prompt:
            "`after` adalah catatan yang mereka serahkan, dan `rest` berisi semua pesanan yang datang setelahnya. Buat `page`, berisi paling banyak `limit` pesanan. Dan buat `next`: `id` dari yang terakhir di halaman ini, atau `null` kalau tidak ada lagi setelahnya",
          cases: ["halaman terakhirnya pas penuh"],
          hints: [
            "Bagaimana kamu tahu masih ada lagi? Lihat berapa yang tersisa, bukan seberapa penuh halaman ini",
            "rest.slice(0, limit) adalah halamannya. Kalau isi rest lebih dari limit, yang terakhir di halaman punya id yang kamu perlukan",
            "Pakai slice untuk halamannya. next mulai dari null, dan kalau rest.length > limit isinya jadi id dari yang terakhir di halaman itu",
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Daftar tugas rumah",
      summary: "Tulis server untuk aplikasi yang sudah menunggu",
      blocks: [
        {
          title: "Aplikasinya siap, server-nya belum",
          body: "Ana, Budi, dan Siti tinggal serumah, dan punya aplikasi untuk tugas rumah. Aplikasinya meminta `/chores`, dan belum ada yang menjawab. Kamu menulisnya dalam empat bagian. `whoIs(request)` memberi nama, atau `undefined` tanpa login. `problem(status, error, message)` membuat jawaban untuk error. Rumah ini ada di internet, jadi orang tak dikenal juga akan mengetuk.",
        },
        {
          title: "Tampilkan tugasku",
          prompt:
            "Tulis isi `list`. `user` adalah nama yang sedang login. Dia cuma mendapat tugasnya sendiri, paling banyak dua, dan cuma yang `id`-nya lebih besar dari `after`. Jawabannya JSON dengan `chores` dan `next`, dan `next` itu `null` kalau sudah tidak ada lagi",
          cases: ["Ana cuma punya dua"],
          hints: [
            "Pertama milik siapa, lalu lanjut dari mana, lalu berapa banyak",
            "Filter berdasarkan owner dan id. Kalau sisanya lebih dari dua, ada halaman berikutnya",
            "Simpan hasil filter di rest. next adalah rest[1].id kalau rest.length > 2, kalau tidak null. Jawab dengan rest.slice(0, 2)",
          ],
        },
        {
          title: "Tambah tugas",
          prompt:
            'Tulis isi `add`. Body yang bukan JSON atau cuma `null` mendapat 400, begitu juga `text` yang bukan teks sepanjang 1 sampai 100 karakter. `typeof text` bernilai `"string"` untuk teks. Selain itu semuanya disimpan dengan `save({ owner, text, done })`, dengan user sebagai `owner` dan `done` berisi `false`. `save` mengembalikan tugas barunya, dan itu dikirim sebagai JSON dengan 201',
          cases: [
            "ada yang mengirim owner sendiri, dan tugas yang sudah selesai",
          ],
          hints: [
            "Tiga bagian, dengan urutan ini: bisa dibaca atau tidak, benar atau tidak, baru disimpan",
            "Membacanya di dalam try, bersama await-nya. null juga bukan tugas. Lalu tolak teks yang bukan string, kosong, atau lebih dari 100. Yang kamu simpan, kamu susun sendiri",
            "Setelah dua pengecekan, beri save object dengan tiga field: owner berisi user, teksnya, dan done: false. Kirim hasilnya dengan Response.json dan { status: 201 }",
          ],
        },
        {
          title: "Coret dari daftar",
          prompt:
            "Tulis isi `remove`, untuk `DELETE /chores/5`. Tugas yang tidak ada mendapat 404. Milik orang lain ditolak. Untuk pemiliknya, `drop(chore)` menghapusnya dari daftar, dan jawabannya 204 dengan `null` sebagai body",
          cases: ["Budi menghapus miliknya, lalu salah satu milik Ana"],
          hints: [
            "Tugas yang mana, apakah ada, dan apakah miliknya? Baru setelah itu dihapus",
            "id-nya potongan di posisi 2 dari path, sebagai angka. Cari tugasnya dengan find",
            "Dua if dengan return problem(...), satu untuk tugas yang tidak ada dan satu untuk pemilik lain. Lalu drop(chore) dan new Response(null, { status: 204 })",
          ],
        },
        {
          title: "Lima request aneh",
          prompt:
            "Satukan semuanya di `handle`. Tanpa login, semuanya mendapat 401. `GET /chores` ke `list`, `POST /chores` ke `add`, dan `DELETE` untuk sesuatu di bawah `/chores/` ke `remove`. Ketiganya menerima request dan user, dan sekarang semuanya async. `startsWith` bilang apakah sebuah teks diawali teks lain. Path lain mendapat 404. Kalau cuma method-nya yang salah, 404 atau 405 sama-sama boleh. Kalau ada yang rusak, pakai `writeLog` dan `newId()` seperti tadi: pengunjung mendapat 500 dengan nomornya, dan apa yang terjadi masuk ke log",
          cases: [
            "yang rusak bagian daftar dan bagian menghapus",
            "tidak ada yang rusak",
          ],
          hints: [
            "Pertama siapa, lalu ke mana. Dan semuanya di dalam sesuatu yang menangkap apa pun yang rusak",
            'route adalah teks seperti "GET /chores". startsWith("DELETE /chores/") bernilai true untuk path yang masih ada lanjutannya. Dan tanpa await di dalam try, yang rusak belakangan lolos dari catch',
            "Setelah 401, satu try dengan satu if per route: return await list(...), begitu juga add dan remove, dan 404 di akhir. Di catch: newId, writeLog, dan problem dengan 500 beserta nomornya",
          ],
        },
        {
          title: "Dua jalan pintas",
          question:
            "Yang menulis aplikasinya punya dua permintaan. Selalu jawab 200, dengan field `error` kalau ada yang salah, karena itu lebih gampang dibaca. Dan hapus pengecekan 100 karakter, karena aplikasinya sudah mengecek. Apa jawabanmu untuk masing-masing?",
          sample:
            "200 artinya berhasil, dan yang melihatnya bukan cuma kodemu. Kalau gagal menyimpan tapi angkanya 200, response.ok bernilai true, jadi aplikasinya bilang tersimpan padahal tidak, dan pemantauan kita tidak melihat ada yang salah. Kamu tetap mendapat error dan message yang sama di setiap body, cuma dengan angka yang benar. Dan pengecekannya tetap ada. Yang di aplikasi itu bagus, karena orang langsung tahu apa yang salah. Tapi itu jalan di HP mereka, dan siapa saja bisa mengirim request tanpa aplikasinya, atau dengan versi lama. Cuma server yang pasti dilalui semua orang.",
        },
      ],
    },
  },
}
