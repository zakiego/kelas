import type { LessonTexts } from "@/lessons/all"

export const dockerAndDeploys: LessonTexts["paths"]["docker-and-deploys"] = {
  title: "Docker dan deploy",
  summary:
    "Apa yang terjadi antara merge dan situs yang tayang, dan jalan kembalinya",
  levels: {
    basic: {
      goal: "menjelaskan apa yang terjadi antara merge dan situs yang tayang, dan menemukan di mana salahnya",
      needs: "Cara kerja web Dasar, Git Dasar",
    },
  },
  lessons: {
    "works-on-my-machine": {
      title: "Di laptopku jalan",
      summary: "Container membawa sendiri apa yang dibutuhkan aplikasinya",
      blocks: [
        {
          title: "Bawa dapurmu sendiri",
          body: "Di rumah kuemu sempurna. Di pasar ovennya lain dan kayu manisnya tidak ada, lalu kuenya gosong. Resepnya benar, dapurnya yang beda. Aplikasi juga butuh lebih dari kodemu: Node, library, dan lain-lain. Image mengemas semuanya jadi satu. Container itu program yang berjalan dari sebuah image, dengan cara yang sama di setiap server yang jenis prosesornya sama.",
        },
        {
          title: "Di sini jalan, di sana error",
          question:
            "Di laptopmu semuanya jalan. Di server aplikasinya berhenti dengan pesan: `sharp is not installed`. Kamu tidak pernah sadar kalau butuh itu. Apa yang terjadi?",
          options: [
            "Servernya terlalu lambat, dan berhenti menunggu",
            "Kamu pernah memasangnya di laptopmu, dan di server belum pernah dipasang",
            "Ada kesalahan di kodemu yang cuma muncul di server",
          ],
          why: "Laptop mengumpulkan banyak hal selama bertahun-tahun. Aplikasimu memakai sebagian, dan tidak ada yang mencatatnya. Di dalam image cuma ada yang kamu masukkan, jadi yang kurang ketahuan di laptopmu sendiri, bukan di depan pelanggan",
        },
        {
          title: "Apa yang masuk ke kotak",
          question:
            "Kamu membuat image dari aplikasimu. Apa yang harus ada di dalamnya, dan apa yang diberikan waktu container-nya dijalankan?",
          groups: ["Di dalam image", "Dari luar"],
          items: [
            {
              text: "Kode aplikasimu",
              why: "Tanpa itu tidak ada yang bisa dijalankan, dan isinya sama di setiap server",
            },
            {
              text: "Pesanan pelangganmu kemarin",
              why: "Itu berubah tiap menit. Image tidak pernah berubah setelah dibuat",
            },
            {
              text: "Node, dengan versi yang kamu pakai waktu mengetes",
              why: "Versi lain bisa berperilaku beda, jadi bawa punyamu sendiri",
            },
            {
              text: "Password database",
              why: "Siapa pun yang mendapat image-nya bisa membacanya. Dan server tes butuh password lain",
            },
            {
              text: "Library yang dipakai kodemu",
              why: "Kodemu tidak bisa jalan tanpa itu, dan harus yang sudah kamu tes",
            },
            {
              text: "Apakah ini server tes atau yang sungguhan",
              why: "Image yang sama harus bisa jalan di dua tempat. Cuma tempatnya yang tahu ini yang mana",
            },
          ],
          hint: "Apakah sama di setiap server, dan boleh dilihat semua orang?",
        },
        {
          title: "Bukan komputer kecil",
          question:
            "Virtual machine butuh semenit untuk menyala, dan container kurang dari sedetik. Kenapa?",
          options: [
            "Container itu virtual machine yang lebih kecil, dengan memori lebih sedikit dan disk lebih kecil",
            "Container cuma menjalankan satu program, berdampingan dengan program lain",
            "Container sebenarnya selalu menyala, dan cuma dibangunkan kalau dibutuhkan",
          ],
          why: "Virtual machine bersikap seperti komputer utuh, dengan sistem operasinya sendiri. Container itu program biasa yang dipisahkan dari yang lain. Semua container di satu server berbagi inti sistemnya. Makanya puluhan container muat di satu server, dan makanya dinding di antaranya lebih tipis",
        },
        {
          title: "Mana foto-fotonya",
          question:
            "Pelanggan bisa mengunggah foto, dan aplikasimu menyimpannya di sebuah folder di container-nya. Kamu merilis versi baru, dan semua fotonya hilang. Kenapa?",
          options: [
            "Tiap versi mendapat container baru, dan yang lama sudah hilang",
            "Versi barunya punya kesalahan yang menghapus foto",
            "Fotonya ada di image yang lama, jadi jalankan lagi yang itu",
          ],
          why: "Yang ditulis container tetap di container itu, dan ikut hilang waktu container-nya dihapus. Setiap deploy, yaitu menayangkan versi baru, membuat yang baru. Jadi yang harus bertahan ditaruh di luar: di database, di penyimpanan file, atau di folder server yang kamu sambungkan ke sana",
        },
      ],
    },
    "the-recipe": {
      title: "Resepnya",
      summary: "Dockerfile berisi cara membuat image, baris demi baris",
      blocks: [
        {
          title: "Dari atas ke bawah",
          body: "Dockerfile berisi resep untuk sebuah image. `FROM` itu titik awalnya, di sini sistem dengan Node, yang menjalankan kodemu. `WORKDIR` itu folder kerjanya. Di `COPY . .` titik pertama itu seluruh proyekmu, titik kedua itu folder tadi. `RUN` melakukan sesuatu waktu image dibuat. `CMD` itu yang jalan waktu container dijalankan, tiap kata dengan tanda petiknya sendiri.",
        },
        {
          title: "Library-nya belum ada",
          prompt:
            "Situsmu sekarang memakai library: kode buatan orang lain, yang tercatat di package.json. Di laptop kamu mengambilnya dengan `npm ci`. Image-nya belum punya, jadi aplikasinya berhenti. Tambahkan baris yang kurang",
          hints: [
            "Ini harus terjadi selama image-nya dibuat, supaya sudah ada waktu container dijalankan",
            "Kata mana dari langkah sebelumnya yang melakukan sesuatu selama image-nya dibuat?",
            "Katanya RUN, dan di belakangnya sama persis dengan yang kamu ketik di laptop",
          ],
        },
        {
          title: "Sekarang atau nanti",
          question:
            "Seseorang menulis `RUN node server.js` bukan baris `CMD` yang tadi. Apa yang terjadi?",
          options: [
            "Sama saja, itu dua kata untuk satu hal",
            "Aplikasinya jalan lebih cepat, karena sudah menyala di dalam image",
            "Pembuatan image-nya tidak pernah selesai",
          ],
          why: "`RUN` itu untuk dapur: terjadi sekali, selama image-nya dibuat, dan hasilnya disimpan. `CMD` itu catatan untuk nanti. Image cuma berisi file, jadi program yang sedang jalan tidak bisa ada di dalamnya",
        },
        {
          title: "Sisa resepnya",
          prompt:
            "Tulis sendiri sisa filenya. Proyeknya punya package.json, package-lock.json, server.js, dan menu.js, dan butuh library-nya. Container harus menjalankan server.js dengan Node",
          hints: [
            "Ada tiga hal yang harus terjadi: ambil filenya, pasang library-nya, dan tulis cara menjalankannya",
            "npm membaca package.json untuk tahu apa yang harus dipasang. Jadi apa yang harus sudah ada sebelumnya?",
            "COPY dengan dua titik, lalu RUN npm ci, lalu baris dengan CMD dari langkah pertama",
          ],
        },
      ],
    },
    layers: {
      title: "Lapisan",
      summary: "Yang sering berubah ditaruh di akhir",
      blocks: [
        {
          title: "Kue lapis",
          body: "Setiap baris Dockerfile membuat satu lapisan, di atas yang sebelumnya. Jadi baris terakhir itu puncak kuenya. Docker menyimpan semuanya. Kalau sebuah baris dan file yang disalinnya tidak berubah, lapisan yang lama dipakai lagi, dan itu tidak makan waktu. Tapi kalau satu berubah, semua yang di atasnya dibuat ulang. Urutannya menentukan berapa lama kamu menunggu.",
        },
        {
          title: "Cuma salah ketik",
          question:
            "Kamu membetulkan salah ketik di README.md. Itu catatan untuk teman satu tim, dan aplikasinya tidak pernah membukanya. Lalu kamu membuat image lagi. Memasang library butuh satu menit. Berapa lama kamu menunggu?",
          options: [
            "Sekitar sedetik, karena aplikasinya tidak memakai file itu",
            "Tidak sama sekali, Docker melihat itu cuma catatan",
            "Lebih dari semenit",
          ],
          why: "`COPY . .` mengambil semua file, juga yang tidak pernah dibuka aplikasinya. Filenya berubah, jadi lapisan itu dibuat lagi, dan semua yang ada di atasnya juga: `npm ci` ikut. Docker tidak tahu kalau npm cuma melihat dua dari file itu",
        },
        {
          title: "Jangan menunggu demi koma",
          prompt:
            "Tulis sisa filenya, supaya perubahan di server.js atau menu.js tidak memasang ulang library-nya. npm cuma butuh dua file yang diawali `package`, dan `COPY package*.json ./` mengambil persis dua itu",
          hints: [
            "Apa yang berubah sepuluh kali sehari, dan apa yang seminggu sekali? Yang kedua ditaruh lebih dulu",
            "COPY boleh dipakai dua kali: sekali untuk daftar library, dan nanti untuk semuanya",
            "COPY file package, RUN npm ci, COPY sisanya dengan dua titik, lalu CMD",
          ],
        },
        {
          title: "Apa yang dibuat ulang",
          question:
            "Dengan file yang bagus, perubahan mana yang membuat Docker memasang ulang library-nya?",
          groups: ["Pasang ulang", "Pakai yang lama"],
          items: [
            {
              text: "Kamu membetulkan harga sup di menu.js",
              why: "File itu baru masuk setelah library-nya",
            },
            {
              text: "Kamu menambah library untuk mengirim email",
              why: "Itu tertulis di package.json, dan file itu disalin tepat sebelum npm",
            },
            {
              text: "Kamu pindah ke Node yang lebih baru di baris pertama",
              why: "Semuanya ada di atas baris itu, jadi semuanya dibuat sekali lagi",
            },
            {
              text: "Kamu membuat image-nya lagi di komputer yang sama, tanpa mengubah apa pun",
              why: "Setiap baris dan setiap file masih sama",
            },
            {
              text: "Kamu menaruh foto baru di proyeknya",
              why: "Fotonya masuk lewat COPY yang kedua, setelah library-nya",
            },
          ],
          hint: "Cari baris tempat perubahannya masuk. Apakah `RUN npm ci` ada setelah baris itu?",
        },
      ],
    },
    "settings-and-secrets": {
      title: "Pengaturan dan rahasia",
      summary: "Image-nya sama di mana-mana, pengaturannya tidak",
      blocks: [
        {
          title: "Catatan di pintu",
          body: "Image yang sama jalan di server tes dan di server asli. Yang berbeda diserahkan waktu container dijalankan: database yang mana, kunci yang mana. Ini namanya environment variable. Kamu mengisinya di tempat situsmu di-host, dan kodemu membacanya. Rahasia tidak pernah masuk ke image, juga tidak lewat `ENV`, karena siapa pun yang punya image-nya bisa membaca semua isinya.",
          code: `// Di kodemu: baca apa yang diberikan server
const key = process.env.PAY_KEY`,
        },
        {
          title: "Yang tinggal di rumah",
          prompt:
            "`COPY . .` mengambil seluruh foldermu: juga `.env` berisi kuncimu, dan `node_modules`, berisi library yang mungkin cuma cocok untuk laptopmu. File bernama .dockerignore menahan sesuatu supaya tidak ikut, satu nama per baris. Tulis isinya, supaya keduanya tinggal di rumah dan yang lain tetap masuk",
          hints: [
            "Isinya daftar yang tidak boleh dilihat Docker. Dua nama mana yang disebut di tugasnya?",
            "Cuma nama, satu per baris. Tanpa COPY dan tanpa tanda petik",
            "Baris pertama .env dan baris kedua node_modules",
          ],
        },
        {
          title: "Satu folder lebih dalam",
          question:
            "Isi .dockerignore-mu `.env`. Bagian situs yang menerima pesanan ada di folder sendiri, dan di sana ada file kunci kedua: `api/.env`. Apakah yang itu juga tidak ikut?",
          options: [
            "Ya, sebuah nama berlaku di semua folder, seperti di .gitignore",
            "Tidak, di sini sebuah nama cuma berlaku di folder paling atas",
            "Ya, file yang diawali titik tidak pernah disalin",
          ],
          why: "Mirip .gitignore, tapi tidak sama. Tulis `**/.env` untuk semua folder. Masukkan juga `.git` ke daftarnya, karena isinya semua versi lama filemu. Dan `.env*` juga menangkap nama seperti .env.production",
        },
        {
          title: "Disalin lalu dihapus",
          question:
            "Seseorang butuh sebuah kunci selama image-nya dibuat, dan membersihkannya setelah itu. Apakah kuncinya ada di image?",
          options: [
            "Tidak, baris terakhir menghapusnya",
            "Ya, masih ada di lapisan dari baris pertama",
            "Cuma sampai container pertama dijalankan",
          ],
          why: "Ini seperti password di commit lama. Tiap baris menambah lapisan, dan yang di bawah tetap seperti semula, jadi siapa pun yang punya image-nya bisa membuka lapisan itu. Docker punya secret untuk ini: ada cuma selama satu baris dan tidak pernah disimpan. Dan kunci yang pernah ada di image harus diganti",
        },
        {
          title: "Ditaruh di mana",
          question: "Masing-masing ini tempatnya di mana?",
          groups: ["Di dalam image", "Pengaturan", "Rahasia"],
          items: [
            {
              text: "Kunci untuk menagih pelanggan lewat perusahaan pembayaran",
              why: "Siapa pun yang punya bisa memakainya, jadi sesedikit mungkin orang dan tempat yang boleh menyimpannya",
            },
            {
              text: "Foto di halaman depan",
              why: "Itu bagian dari versi situs yang ini, dan semua orang boleh melihatnya",
            },
            {
              text: "Alamat database, tanpa password di dalamnya: beda di tiap server",
              why: "Itu berbeda per tempat, dan tahu alamatnya belum membuka apa-apa",
            },
            {
              text: "Password untuk database itu",
              why: "Itu membuka pintu ke semua pesanan dan semua alamat",
            },
            {
              text: "Seberapa banyak log menulis: sedikit di situs asli, banyak waktu mengetes",
              why: "Sama sekali tidak berbahaya, tapi kamu mau mengubahnya tanpa membuat ulang situsnya",
            },
            {
              text: "Kode yang menghitung harga pesanan",
              why: "Harus persis yang sudah kamu tes",
            },
          ],
          hint: "Pertama: boleh dilihat semua orang? Lalu: apakah sama di setiap tempat?",
        },
      ],
    },
    "the-line-to-live": {
      title: "Jalur sampai tayang",
      summary: "Cek, buat, kirim, dan berhenti di masalah pertama",
      blocks: [
        {
          title: "Tiga gerbang",
          body: "Kamu merge ke `main`, lalu sebuah program mengambil alih, misalnya GitHub Actions. Pertama dicek dulu: test-nya lolos tidak? Lalu dibuat satu image dengan nomor, dan ditaruh di gudang image. Server tes mengambilnya dari sana, lalu server asli. Itu namanya deploy. Kalau satu gerbang gagal, yang di belakangnya tetap tutup dan situs yang tayang tetap jalan.",
          code: `merge -> cek -> buat image -> server tes -> tayang
        1 menit  2 menit       5 menit`,
        },
        {
          title: "Semuanya hijau",
          question:
            "Semua test lolos, image-nya jadi, dan sudah tayang. Seluruh jalurnya hijau. Apa yang pasti kamu tahu?",
          options: [
            "Bahwa situsnya berfungsi untuk pelangganmu",
            "Bahwa tidak ada kesalahan di versi barunya",
            "Bahwa tidak ada yang salah di antara hal-hal yang kamu cek",
          ],
          why: "Hijau artinya tidak ada gerbang yang menemukan masalah. Tidak ada gerbang yang melihat hal yang tidak terpikirkan: tombol yang tidak kelihatan di HP, perusahaan pembayaran yang menolak. Jadi lihat situs aslinya setelah deploy. Coba pesan sesuatu sendiri, dan perhatikan error-nya sebentar",
        },
        {
          title: "Siapa yang harusnya menangkapnya",
          question:
            "Ada yang salah. Di mana tempat paling awal yang bisa menangkapnya?",
          groups: ["Test", "Membuat image", "Setelah tayang"],
          items: [
            {
              text: "Dua belas gelas tidak dapat diskon, padahal sepuluh harusnya sudah cukup",
              why: "Ini hitungan yang jawabannya sudah diketahui. Tidak perlu ada yang dikemas atau dijalankan dulu",
            },
            {
              text: "Dockerfile menyalin file yang kemarin namanya diganti orang",
              why: "Tidak ada lagi file dengan nama itu, jadi berhenti di baris itu dan tidak ada image yang jadi",
            },
            {
              text: "Dengan empat ratus pelanggan di jam makan siang, databasenya kewalahan",
              why: "Tanpa orang sungguhan, keramaiannya tidak ada. Cuma ketahuan dengan memperhatikan angkanya",
            },
            {
              text: "Memesan dengan keranjang kosong memberi error, padahal harusnya bilang keranjangnya kosong",
              why: "Kamu bisa menulis apa yang harusnya terjadi, dan mengeceknya dalam sedetik",
            },
            {
              text: "Server yang sungguhan masih punya kunci tahun lalu untuk perusahaan pembayaran",
              why: "Kunci itu cuma ada di server itu, jadi tidak dipakai di tempat lain mana pun",
            },
          ],
          hint: "Apa yang dibutuhkan supaya kelihatan: cuma kodenya, pembuatan image-nya, atau tempat asli dengan orang sungguhan?",
        },
        {
          title: "Berhenti di mana",
          question:
            "Jalurnya merah, dan ini hal terakhir yang ditulisnya. Berhentinya di gerbang mana?",
          groups: ["Pengecekan", "Membuat image", "Menjalankan aplikasi"],
          items: [
            {
              text: "`FAIL discount for 12 cups: expected 36, received 40`",
              why: "Sebuah test membandingkan hasilnya dengan yang seharusnya",
            },
            {
              text: "`COPY failed: menu.js not found`",
              why: "COPY itu baris di Dockerfile, jadi masih tahap mengemas",
            },
            {
              text: "`Error: Cannot find module './menu.js'`",
              why: "Image-nya jadi tanpa keluhan. Baru aplikasi yang berjalan yang sadar ada file yang tidak ada",
            },
            {
              text: "`npm ci: package-lock.json doesn't match package.json`",
              why: "npm memasang library waktu image dibuat",
            },
            {
              text: "`/health gave no answer in 30 seconds`",
              why: "Sudah dijalankan, tapi tidak menjawab. Mungkin berhenti, atau memakai port lain dari yang ditanya server",
            },
            {
              text: "`PAY_KEY is not set`",
              why: "Pengaturan diserahkan waktu aplikasinya dijalankan, jadi sebelum itu tidak ada yang sadar kalau kurang",
            },
          ],
          hint: "Ini tentang angka yang salah, tentang baris di Dockerfile, atau tentang aplikasi yang sedang berjalan?",
        },
        {
          title: "Sudah dites, lalu dibuat lagi",
          question:
            "Di server tes semuanya baik-baik saja. Untuk situs asli, seorang teman satu tim membuat image sekali lagi dari commit yang sama. Boleh tidak?",
          options: [
            "Boleh, commit yang sama selalu menghasilkan image yang sama",
            "Boleh, malah lebih bagus, karena lebih segar",
            "Jangan, yang itu belum pernah dites",
          ],
          why: "Sistem di balik `FROM` bisa saja sudah lebih baru, begitu juga semua yang diunduh waktu membuatnya. Akibatnya pelanggan mendapat versi yang belum pernah dilihat siapa pun. Buat sekali saja, lalu pindahkan image yang sama dari satu tempat ke tempat lain. Yang berubah cuma pengaturannya",
        },
        {
          title: "Kan sudah hijau",
          question:
            "Pagi ini tidak ada yang bisa membayar. Kamu sudah mengembalikan versi sebelumnya, dan pembayaran jalan lagi. Teman satu tim bilang: tidak mungkin gara-gara deploy kita, semuanya hijau. Apa yang kamu bilang, dan apa yang mau kamu lihat dulu?",
          sample:
            "Hijau artinya tidak ada test yang gagal dan image-nya bisa dibuat. Kalau tidak ada yang menulis test untuk membayar lewat perusahaan pembayaran yang asli, tidak ada yang bisa jadi merah. Masalahnya mulai tepat setelah deploy, dan selesai waktu kita kembali, jadi deploy itu tersangka pertamaku. Aku akan melihat error di situs asli dari tadi pagi. Lalu aku lihat apa saja yang ikut keluar: commit yang mana, dan apakah ada pengaturan atau kunci di server asli yang beda dari server tes.",
        },
      ],
    },
    "swap-without-a-gap": {
      title: "Ganti tanpa jeda",
      summary: "Versi baru dijalankan sebelum yang lama berhenti",
      blocks: [
        {
          title: "Dua lapak selama semenit",
          body: "Kalau versi lama ditutup dulu, pelanggan berdiri di depan pintu tertutup. Jadi yang baru dijalankan di sebelahnya. Server bertanya: sudah siap? Itu namanya health check, sering berupa halaman seperti `/health`. Setelah dijawab ya, pengunjung baru diarahkan ke sana, dan yang lama diberi waktu untuk selesai. Banyak tempat hosting melakukannya untukmu. Docker sendirian tidak.",
        },
        {
          title: "Mengganti versi tanpa downtime",
          prompt:
            "Versi baru toko dipasang saat orang sedang memesan. Susun langkahnya, supaya tidak ada yang melihat error",
          pieces: [
            { text: "Jalankan versi baru di samping versi lama" },
            {
              text: "Tunggu sampai versi baru menjawab health check",
              early:
                "Versi baru belum berjalan, jadi belum ada yang bisa menjawab health check",
            },
            {
              text: "Arahkan pengunjung baru ke versi baru",
              early:
                "Belum ada yang memeriksa apakah versi baru sudah siap. Pengunjung yang diarahkan ke sana sekarang bisa mendapat error",
            },
            {
              text: "Biarkan versi lama menyelesaikan permintaan yang masih ada",
              early:
                "Pengunjung baru masih diarahkan ke versi lama, jadi permintaannya terus bertambah dan tidak pernah selesai",
            },
            {
              text: "Hentikan versi lama",
              early:
                "Versi lama masih melayani orang. Permintaan mereka terputus, dan mereka melihat error",
            },
          ],
          hint: "Tanyakan ini untuk setiap langkah: siapa yang melayani pengunjung saat ini, dan apakah versi itu sudah siap?",
          why: "Versi lama terus melayani sampai versi baru terbukti siap. Jadi kalau versi baru tidak pernah menjawab health check, deploy berhenti di langkah itu dan pengunjung tidak merasakan apa-apa: mereka masih mendapat versi lama",
        },
        {
          title: "Siap untuk apa",
          question:
            "`/health` selalu menjawab ya, begitu programnya jalan. Versi barunya tidak bisa mencapai database. Apa yang terjadi?",
          options: [
            "Pelanggan diarahkan ke versi yang tidak bisa menunjukkan apa-apa",
            "Servernya sadar bahwa databasenya tidak ada, dan menunggu sampai ada lagi",
            "Versi lamanya tetap jalan, jadi tidak terjadi apa-apa",
          ],
          why: "Server cuma tahu apa yang dikatakan jawabannya. Sebelum pindah, cek yang bagus melihat hal yang mutlak dibutuhkan aplikasinya, misalnya bertanya satu hal kecil ke database. Jangan kebanyakan juga: kalau ikut bertanya ke layanan cuaca, dan layanan itu mati, situsmu ikut mati",
        },
        {
          title: "Dua-duanya bersamaan",
          question:
            "Selama semenit versi lama dan versi baru memakai database yang sama. Perubahan mana yang aman?",
          groups: ["Aman", "Ada yang rusak"],
          items: [
            {
              text: "Versi baru menambah kolom untuk nomor telepon, yang boleh kosong",
              why: "Yang lama tidak kenal kolom itu dan tidak pernah melihatnya",
            },
            {
              text: "Kolom `name` mulai sekarang bernama `full_name`",
              why: "Yang lama masih meminta `name`, dan itu sudah tidak ada",
            },
            {
              text: "Versi baru membolehkan catatan untuk koki yang lebih panjang, di kolom yang masih cukup",
              why: "Versi lama menampilkan catatan panjang sama baiknya dengan yang pendek",
            },
            {
              text: "Kolom harganya dihapus, karena versi baru menghitungnya sendiri",
              why: "Selama semenit lagi masih ada yang dilayani versi yang membacanya",
            },
            {
              text: "Setiap pesanan sekarang wajib punya nomor telepon, kalau tidak database menolaknya",
              why: "Pesanan yang masuk lewat versi lama tidak punya nomor itu",
            },
          ],
          hint: "Bayangkan kamu versi yang lama, dan ada yang mengubah databasenya diam-diam. Apa yang masih kamu butuhkan?",
        },
      ],
    },
    "the-way-back": {
      title: "Jalan kembali",
      summary: "Hidupkan dulu situsnya, baru cari penyebabnya",
      blocks: [
        {
          title: "Lapak lamanya masih ada",
          body: "Situsnya mati setelah perubahanmu. Kamu bisa mencari kesalahannya sekarang, sementara semua orang menunggu. Atau kamu kembali dulu: jalankan image sebelumnya, yang tadi jalan. Itu butuh semenit, karena image-nya sudah jadi dan masih ada di gudang. Ini namanya rollback. Sekarang pelanggan bisa memesan lagi, dan kamu bisa mencari kesalahannya dengan tenang.",
          code: `10.02  versi 41 tayang
10.04  pelanggan tidak bisa memesan
10.06  kembali ke versi 40
10.07  pelanggan bisa memesan lagi
10.30  ketemu, dan perbaikannya ada di versi 42`,
        },
        {
          title: "Aku sudah lihat kesalahannya",
          question:
            "Dua menit setelah deploy-mu situsnya mati. Kamu rasa kamu tahu baris yang mana. Apa yang kamu lakukan?",
          options: [
            "Perbaiki baris kode itu, merge, dan tunggu deploy-nya",
            "Cari dulu penyebabnya, supaya tidak salah langkah",
            "Kembali ke versi sebelumnya",
          ],
          why: "Perbaikan harus lewat semua gerbang lagi, dan itu butuh beberapa menit, kalau tebakanmu langsung benar. Versi sebelumnya masih jalan sepuluh menit yang lalu, dan kode barumu tetap ada di Git. Cek satu hal dulu: apakah deploy ini mengubah database atau pengaturan? Kalau iya, versi lama mungkin tidak cocok lagi",
        },
        {
          title: "Yang tidak ikut kembali",
          question:
            "Versi baru menghapus alamat-alamat lama dari database, padahal tidak boleh. Kamu kembali ke versi sebelumnya. Apa yang beres?",
          options: [
            "Cuma programnya. Alamatnya tetap hilang",
            "Semuanya, karena versi lama punya alamat-alamat itu",
            "Tidak ada, rollback cuma untuk server tes",
          ],
          why: "Di dalam image ada programnya, bukan datanya. Dengan kembali kamu mendapat kode yang lama, dan databasenya tetap seperti sekarang. Untuk datanya kamu butuh backup. Jadi jangan pernah menghapus sesuatu di deploy yang sama dengan yang berhenti memakainya. Tunggu sampai kamu yakin tidak akan kembali",
        },
        {
          title: "Muncul lagi",
          question:
            "Kamu kembali ke versi 40, dan semuanya baik. Sorenya seorang teman satu tim men-deploy hal kecil, dan situsnya mati persis seperti tadi pagi. Kenapa?",
          options: [
            "Kebetulan perubahan mereka punya kesalahan yang sama",
            "Commit yang buruk masih ada di `main`",
            "Versi 40 juga rusak, dan tadi tidak ada yang sadar",
          ],
          why: "Rollback mengubah apa yang berjalan, bukan isi Git. Image berikutnya dibuat dari `main`, dengan kesalahan tadi pagi masih di dalamnya. Jadi setelah kembali ada pekerjaan kedua: `git revert` membuat commit yang membatalkan yang buruk itu. Push itu sebelum orang lain merge sesuatu",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Deploy yang gagal",
      summary: "Cari tahu apa yang salah dan rencanakan jalan kembalinya",
      blocks: [
        {
          title: "Sepuluh menit sebelum jam dua belas",
          body: "Rumah makan ini membuka pesanan jam dua belas siang. Jam dua belas kurang sepuluh kamu merge dua hal: halaman baru dengan foto, dan Dockerfile yang dirapikan. Jalurnya berhenti dengan tanda silang merah. Pemilik menelepon: situsnya mati? Kamu juga melihat ada yang meng-commit `.env` beberapa minggu lalu, berisi kunci pembayaran. Waktumu sepuluh menit.",
        },
        {
          title: "Situsnya mati atau tidak",
          question:
            "Di sini tidak ada server tes, jadi ini dari server yang asli. Apa yang kamu bilang ke pemilik?",
          code: `11:50:02  versi 58: dijalankan
11:50:03  versi 58: Error: Cannot find module './menu.js'
11:50:03  versi 58: berhenti
11:50:33  versi 58: /health tidak menjawab, menyerah
11:50:33  versi 57: masih melayani pengunjung`,
          options: [
            "Situsnya mati, dan perbaikannya bakal lama",
            "Situsnya jalan, cuma halaman barunya belum ada",
            "Halaman barunya sudah tayang, tapi menunya hilang",
          ],
          why: "Versi 58 berhenti sebelum ada yang diarahkan ke sana. Versi 57 tidak pernah pergi, jadi tidak ada yang sadar. Kamu bisa membaca error-nya tanpa terburu-buru",
        },
        {
          title: "Yang dirapikan",
          prompt:
            "Error-nya tentang menu.js, karena Dockerfile yang dirapikan cuma menyalin server.js. Tulis lagi bagian ini, supaya situsnya jalan dengan semua file-nya, foto juga, dan perubahan di kode tetap tidak memasang ulang library-nya",
          hints: [
            "Dua hal harus ada di image: library-nya, dan semua filemu sendiri",
            "Yang paling jarang berubah ditaruh dulu",
            "COPY file package, RUN npm ci, lalu COPY semuanya",
          ],
        },
        {
          title: "Kunci pembayaran",
          prompt:
            "`COPY . .` juga membawa `.env`, dan `node_modules` dari laptopmu. Tulis .dockerignore-nya, supaya keduanya tidak masuk ke image. Semua file lain harus ikut",
          hints: [
            "Isinya daftar nama",
            "Satu nama per baris, seperti di .gitignore",
            ".env di satu baris, node_modules di baris berikutnya",
          ],
        },
        {
          title: "Kuncinya sekarang aman",
          question:
            "Versi 59 tidak punya `.env` lagi. Versi 50 dan setelahnya punya, dan semuanya masih ada di gudang image. Bagaimana dengan kuncinya?",
          options: [
            "Tidak apa-apa, karena versi itu tidak ada yang menjalankan lagi",
            "Harus diganti, dan yang lama dimatikan",
            "Hapus juga `.env` dari proyeknya, dan setelah itu aman",
          ],
          why: "Siapa pun yang bisa mengambil salah satu image itu bisa membaca kuncinya, dan di riwayat Git juga ada. Jadi minta yang baru dulu, bersih-bersihnya belakangan. Kunci baru ditaruh di tempat situsnya di-host, sebagai environment variable, dan tidak pernah di proyek",
        },
        {
          title: "Jam satu lewat lima",
          question:
            "Versi 59 tayang jam satu. Lima menit kemudian tidak ada yang bisa membayar dengan kartu. Pemilik mau tahu apa yang kamu lakukan sekarang, dan bagaimana kamu memastikan besok tidak terulang. Tulis jawabanmu, dan sebutkan kamu kembali ke versi berapa.",
          sample:
            "Pertama aku kembali ke versi 57, versi terakhir di mana pembayaran masih jalan. Versi 58 tidak pernah berjalan. Image-nya masih ada, jadi itu cuma butuh sekitar semenit. Aku coba membayar sendiri dengan kartu supaya yakin, dan minta semua orang menunda merge. Lalu aku cari penyebabnya, tanpa antrean pelanggan yang lapar. Begitu tahu commit yang mana, aku me-revert-nya di main, karena kalau tidak, deploy berikutnya membawa kesalahan yang sama. Dan aku menambah test untuk pembayaran, supaya lain kali berhenti sebelum tayang.",
        },
      ],
    },
  },
}
