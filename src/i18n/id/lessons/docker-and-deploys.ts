import type { LessonTexts } from "@/lessons/all"

export const dockerAndDeploys: LessonTexts["paths"]["docker-and-deploys"] = {
  title: "Docker dan deploy",
  summary:
    "Kemas situs jadi image, tayangkan, dan kembali ke versi sebelumnya kalau ada yang rusak",
  levels: {
    basic: {
      goal: "mengemas aplikasi jadi image, menemukan di mana sebuah deploy gagal, dan memulihkan situs yang rusak",
      needs: "Cara kerja web Dasar, Git Dasar",
    },
  },
  lessons: {
    "works-on-my-machine": {
      title: "Mengemas aplikasi dengan semua kebutuhannya",
      summary:
        "Kenapa aplikasi jalan di laptopmu tapi tidak di server, dan bagaimana container membantu",
      blocks: [
        {
          title: "Image berisi aplikasi dan semua yang dibutuhkannya",
          body: "Aplikasi butuh lebih dari kodemu. Aplikasi juga butuh Node, program yang menjalankan JavaScript di server, dan library yang kamu pakai. Di laptopmu semua itu sudah terpasang. Di server bisa saja ada yang kurang, atau versinya lain, lalu aplikasinya rusak.\n\nDengan Docker kamu mengemas aplikasi dan semua kebutuhannya jadi satu image, yaitu paket berisi file. Container adalah program yang berjalan dari sebuah image. Jalannya sama di setiap server yang jenis prosesornya sama.\n\nDi gambar ini, resepnya adalah kodemu, dan dapurnya adalah yang dibutuhkan kode itu. Kalau cuma membawa resep, kuenya gosong di pasar. Kotak berisi seluruh dapur adalah image, dan dengan itu kuenya jadi seperti di rumah.",
        },
        {
          title: "Kenapa aplikasinya cuma jalan di laptopmu",
          question:
            "Di laptopmu semuanya jalan. Di server aplikasinya berhenti dengan pesan `sharp is not installed`. Itu sebuah library, dan kamu tidak tahu kalau aplikasimu memakainya. Apa yang terjadi?",
          options: [
            "Servernya terlalu lambat, dan berhenti menunggu library-nya",
            "Kamu pernah memasangnya di laptopmu, dan di server belum pernah dipasang",
            "Ada kesalahan di kodemu yang cuma muncul di server",
          ],
          why: "Selama bertahun-tahun, makin banyak program dan library terpasang di sebuah laptop. Aplikasimu memakai salah satunya, dan tidak ada yang mencatatnya. Di dalam image cuma ada yang kamu masukkan. Jadi kalau ada yang kurang, container-nya sudah berhenti di laptopmu sendiri, dan kamu bisa memperbaikinya sebelum dilihat pelanggan",
        },
        {
          title: "Apa yang masuk ke image",
          question:
            "Kamu membuat image dari aplikasimu. Apa yang harus ada di dalamnya, dan apa yang harus didapat container dari luar?",
          groups: ["Di dalam image", "Dari luar"],
          items: [
            {
              text: "Kode aplikasimu",
              why: "Tanpa kodenya tidak ada yang bisa dijalankan, dan isinya sama di setiap server",
            },
            {
              text: "Pesanan pelangganmu kemarin",
              why: "Pesanan baru datang terus, padahal image tidak berubah lagi setelah dibuat",
            },
            {
              text: "Node, dengan versi yang kamu pakai waktu mengetes",
              why: "Versi lain bisa berperilaku beda, jadi bawa versi yang kamu tahu jalan",
            },
            {
              text: "Password database",
              why: "Siapa pun yang mendapat image-nya bisa membaca password itu, dan server tes butuh password lain",
            },
            {
              text: "Library yang dipakai kodemu",
              why: "Kodemu tidak jalan tanpa library itu, dan versinya harus yang sudah kamu tes",
            },
            {
              text: "Apakah ini server tes atau server asli",
              why: "Image yang sama harus bisa jalan di kedua server, jadi cuma servernya yang bisa memberi tahu",
            },
          ],
          hint: "Apakah ini sama di setiap server, dan apakah boleh dilihat semua orang?",
        },
        {
          title: "Kenapa container cepat sekali menyala",
          question:
            "Virtual machine adalah komputer utuh yang ditiru oleh sebuah program. Sering kali butuh semenit untuk menyala, sedangkan container kurang dari sedetik. Kenapa?",
          options: [
            "Container itu virtual machine yang lebih kecil, dengan memori lebih sedikit dan disk lebih kecil",
            "Container tidak menyalakan sistem operasi, cuma satu program di samping program lain",
            "Container sebenarnya selalu menyala, dan cuma perlu dibangunkan",
          ],
          why: "Virtual machine punya sistem operasi sendiri, dan itu harus menyala dulu. Container adalah program biasa yang dipisahkan dari program lain. Semua container di satu server berbagi inti dari sistem operasi server itu, yang memang sudah menyala. Karena itu puluhan container muat di satu server. Karena itu juga pemisahannya tidak seketat virtual machine",
        },
        {
          title: "Kenapa foto yang diunggah hilang",
          question:
            "Pelanggan bisa mengunggah foto, dan aplikasimu menyimpannya di sebuah folder di dalam container. Kamu menayangkan versi baru aplikasinya, dan semua fotonya hilang. Kenapa?",
          options: [
            "Versi baru berjalan di container baru, dan container yang lama sudah dihapus",
            "Ada kesalahan di versi baru yang menghapus foto",
            "Fotonya ada di image yang lama, jadi image itu harus dijalankan lagi",
          ],
          why: "Yang ditulis container disimpan di container itu, dan hilang waktu container-nya dihapus. Image-nya tidak berubah, jadi fotonya juga tidak ada di sana. Menayangkan versi baru disebut deploy, dan setiap deploy membuat container baru. Jadi simpan yang harus bertahan di luar: di database, di penyimpanan file, atau di folder server yang kamu sambungkan ke container",
        },
      ],
    },
    "the-recipe": {
      title: "Menulis Dockerfile",
      summary: "Tulis baris demi baris bagaimana Docker membuat image-mu",
      blocks: [
        {
          title: "Dockerfile berisi cara membuat image",
          body: "Dockerfile adalah file teks yang berisi cara membuat image. Docker membacanya dari atas ke bawah.\n\n`FROM` menyebut awalnya, di sini sebuah sistem yang sudah punya Node. `WORKDIR` adalah folder di dalam image tempat baris berikutnya bekerja. `COPY . .` menyalin file ke dalam image: titik pertama adalah seluruh proyekmu, dan titik kedua adalah folder dari `WORKDIR`.\n\n`CMD` menyebut program yang jalan waktu container dijalankan. Setiap kata punya tanda petik sendiri, jadi di sini `node` dengan file `server.js`. `RUN` tidak ada di contoh ini. Isinya perintah yang dijalankan waktu image-nya sedang dibuat, dan hasilnya ikut tersimpan di image. Jadi `RUN mkdir photos` menambah satu folder.",
        },
        {
          title: "Pasang library di dalam image",
          prompt:
            "Situsmu sekarang memakai library, yaitu kode buatan orang lain. Daftarnya ada di package.json. Di laptop kamu memasangnya dengan `npm ci`. Image-nya belum punya, jadi aplikasinya langsung berhenti waktu dijalankan. Tambahkan baris yang kurang",
          hints: [
            "Library-nya harus dipasang waktu image-nya sedang dibuat, supaya sudah ada waktu container dijalankan",
            "Kata mana dari langkah bacaan yang menjalankan perintah waktu image-nya sedang dibuat?",
            "Tulis RUN, dan setelahnya perintah yang sama seperti yang kamu ketik di laptop",
          ],
        },
        {
          title: "Menjalankan aplikasi dengan RUN",
          question:
            "Seseorang menulis `RUN node server.js` di Dockerfile, sebagai ganti baris `CMD`. Program server.js jalan terus dan menunggu pengunjung. Apa yang terjadi?",
          options: [
            "Sama seperti dengan `CMD`, karena kedua kata itu menjalankan program",
            "Aplikasinya lebih cepat menyala, karena sudah berjalan di dalam image",
            "Docker tidak pernah selesai membuat image-nya",
          ],
          why: "Dengan `RUN`, Docker menunggu perintahnya selesai sebelum lanjut. Tapi server.js tidak pernah berhenti sendiri, jadi Docker tetap di baris itu. Image cuma berisi file, jadi program yang sedang berjalan tidak bisa disimpan di dalamnya. `CMD` belum menjalankan apa pun: isinya cuma apa yang nanti harus jalan, di container",
        },
        {
          title: "Selesaikan Dockerfile sendiri",
          prompt:
            "Tulis sisa filenya. Proyeknya punya package.json, package-lock.json, server.js, dan menu.js, dan aplikasinya butuh library-nya. Waktu container dijalankan, server.js harus jalan dengan Node",
          hints: [
            "Ada tiga hal yang harus terjadi: salin filenya, pasang library-nya, dan sebutkan program yang dijalankan",
            "npm membaca di package.json apa yang harus dipasang. Jadi apa yang harus sudah ada di image sebelum itu?",
            "Tulis COPY dengan dua titik, lalu RUN npm ci, lalu baris CMD dari langkah bacaan",
          ],
        },
      ],
    },
    layers: {
      title: "Membuat image lebih cepat dengan lapisan",
      summary: "Urutkan barisnya supaya sedikit yang harus dibuat ulang",
      blocks: [
        {
          title: "Setiap baris Dockerfile membuat satu lapisan",
          body: "Image terdiri dari lapisan. Setiap baris Dockerfile menambah satu lapisan, di atas lapisan dari baris sebelumnya. Docker menyimpannya untuk lain kali. Kalau kamu membuat image lagi, dan sebuah baris serta file yang disalinnya masih sama, Docker memakai lapisan yang lama. Itu hampir tidak makan waktu.\n\nTapi kalau sebuah lapisan berubah, lapisan itu dan semua yang ada di atasnya dibuat ulang. Jadi urutan barisnya menentukan berapa lama kamu menunggu.\n\nDi gambar ini, kuenya adalah image. Awalnya kode ada di bawah library, jadi perubahan di kode berarti library-nya dipasang lagi. Setelah itu kodenya di atas, dan cuma lapisan itu yang dibuat ulang.",
        },
        {
          title: "Mengubah file yang tidak dipakai aplikasinya",
          question:
            "Kamu membetulkan salah ketik di README.md, file catatan untuk rekan setim yang tidak pernah dibuka aplikasinya. Lalu kamu membuat image-nya lagi. Memasang library butuh satu menit. Berapa lama kamu menunggu?",
          options: [
            "Sekitar sedetik, karena aplikasinya tidak memakai file itu",
            "Tidak sama sekali, karena Docker tahu itu cuma catatan",
            "Lebih dari semenit",
          ],
          why: "`COPY . .` menyalin semua file, jadi README.md juga. File itu berubah, jadi Docker membuat ulang lapisan ini, dan juga semua yang ada di atasnya. Baris berikutnya `RUN npm ci`, dan itu butuh satu menit. Docker cuma melihat apakah ada file yang disalin yang berubah. Docker tidak tahu mana yang benar-benar dibutuhkan npm atau aplikasinya",
        },
        {
          title: "Jangan pasang library untuk setiap perubahan",
          prompt:
            "Tulis sisa filenya, supaya aplikasinya jalan, dan perubahan di server.js atau menu.js tidak memasang ulang library-nya. Library baru tetap harus dipasang. npm cuma butuh dua file yang diawali `package`, dan `COPY package*.json ./` cuma menyalin keduanya, karena tanda bintang berarti teks apa pun",
          hints: [
            "Apa yang berubah berkali-kali sehari, dan apa yang mungkin seminggu sekali? Yang lebih jarang berubah ditaruh lebih dulu",
            "COPY boleh dipakai dua kali: pertama untuk daftar library, dan nanti untuk semua file",
            "Tulis COPY untuk file package, lalu RUN npm ci, lalu COPY dengan dua titik, lalu CMD",
          ],
        },
        {
          title: "Perubahan mana yang memasang ulang library",
          question:
            "Ini Dockerfile dari soal sebelumnya. Setelah perubahan mana Docker memasang ulang library-nya?",
          groups: ["Pasang ulang", "Pakai yang lama"],
          items: [
            {
              text: "Kamu membetulkan harga sup di menu.js",
              why: "menu.js baru disalin setelah library-nya dipasang, jadi lapisan library-nya tetap",
            },
            {
              text: "Kamu menambah library untuk mengirim email",
              why: "Library barunya tertulis di package.json, dan file itu disalin tepat sebelum npm jalan",
            },
            {
              text: "Kamu mengganti baris pertama ke versi Node yang lebih baru",
              why: "Semua lapisan lain ada di atas yang ini, jadi semuanya dibuat sekali lagi",
            },
            {
              text: "Kamu membuat image-nya lagi di komputer yang sama, tanpa mengubah apa pun",
              why: "Setiap baris dan setiap file yang disalin masih sama",
            },
            {
              text: "Kamu menaruh foto baru di proyeknya",
              why: "Fotonya baru disalin oleh COPY yang kedua, dan itu ada setelah library-nya",
            },
          ],
          hint: "Cari baris pertama yang terkena perubahannya. Apakah `RUN npm ci` ada setelah baris itu?",
        },
      ],
    },
    "settings-and-secrets": {
      title: "Pengaturan dan rahasia tidak masuk image",
      summary: "Berikan ke container waktu dijalankan",
      blocks: [
        {
          title: "Environment variable memberi container pengaturannya",
          body: "Image yang sama jalan di server tes dan di server asli, tapi ada nilai yang berbeda. Misalnya, server tes memakai database lain, dan kunci pembayaran lain. Container mendapat nilai-nilai itu waktu dijalankan, sebagai environment variable. Itu nilai yang punya nama, dan disimpan di luar kodemu. Kamu mengisinya di tempat situsmu di-host.\n\nRahasia, seperti kunci atau password, tidak pernah masuk ke image. Menulisnya di Dockerfile dengan `ENV` juga salah, karena nilainya jadi tersimpan di image, dan siapa pun yang punya image-nya bisa membaca semua isinya.\n\nDi kode, `process.env` berisi semua environment variable di Node, dan `PAY_KEY` adalah nama salah satunya.",
          code: `// Di kodemu: baca apa yang diberikan server
const key = process.env.PAY_KEY`,
        },
        {
          title: "Kecualikan file dari image",
          prompt:
            "`COPY . .` menyalin seluruh foldermu. Termasuk `.env`, file berisi kuncimu, dan `node_modules`, berisi library yang mungkin cuma jalan di laptopmu. Docker mengecualikan semua yang tertulis di file bernama .dockerignore, satu nama per baris. Tulis file itu, supaya keduanya tidak masuk ke image dan yang lain tetap masuk",
          hints: [
            "Isi filenya daftar yang harus dikecualikan Docker. Dua nama mana yang disebut di soalnya?",
            "Tulis namanya saja, satu per baris, tanpa COPY dan tanpa tanda petik",
            "Baris pertama .env dan baris kedua node_modules",
          ],
        },
        {
          title: "Yang dilakukan .dockerignore di folder lain",
          question:
            "Di .dockerignore-mu ada baris `.env`. Bagian situsmu yang menerima pesanan ada di folder `api`, dan di sana ada file kunci sendiri: `api/.env`. Apakah file itu juga tidak masuk ke image?",
          options: [
            "Ya, sebuah nama berlaku di semua folder, seperti di .gitignore",
            "Tidak, sebuah nama cuma berlaku di folder paling atas di proyeknya",
            "Ya, file yang diawali titik tidak pernah disalin",
          ],
          why: "Di .gitignore, nama seperti `.env` berlaku di semua folder, tapi di .dockerignore cuma di folder paling atas. Supaya filenya dikecualikan di mana pun, tulis `**/.env`, di mana dua bintang itu berarti folder apa pun. Ada lagi yang perlu masuk daftar: `.git`, karena isinya semua versi lama filemu, dan `.env*`, yang juga mencakup nama seperti .env.production",
        },
        {
          title: "Menyalin kunci lalu menghapusnya",
          question:
            "Seseorang butuh sebuah kunci waktu image-nya sedang dibuat, untuk mengunduh foto. Setelah itu `RUN rm` menghapus filenya lagi. Apakah kuncinya ada di image yang sudah jadi?",
          options: [
            "Tidak, karena sudah dihapus baris terakhir",
            "Ya, masih ada di lapisan dari baris pertama",
            "Ya, tapi cuma sampai container pertama dijalankan",
          ],
          why: "Setiap baris menambah lapisan, dan lapisan di bawahnya tidak berubah. Jadi baris terakhir cuma menyembunyikan filenya, dan siapa pun yang punya image-nya masih bisa membuka lapisan pertama. Ini seperti password di commit lama. Docker punya build secret untuk ini: kunci yang cuma ada selama satu baris, dan tidak pernah disimpan. Dan kalau sebuah kunci pernah ada di image yang bisa didapat orang lain, ganti kuncinya",
        },
        {
          title: "Image, pengaturan, atau rahasia",
          question: "Masing-masing ini harus ditaruh di mana?",
          groups: ["Di dalam image", "Pengaturan", "Rahasia"],
          items: [
            {
              text: "Kunci untuk menagih pelanggan lewat perusahaan pembayaran",
              why: "Siapa pun yang punya kunci ini bisa memakainya, jadi sesedikit mungkin orang dan tempat yang boleh menyimpannya",
            },
            {
              text: "Foto di halaman depan",
              why: "Itu bagian dari versi situs yang ini, dan semua orang boleh melihatnya",
            },
            {
              text: "Alamat database, tanpa password di dalamnya, dan berbeda di tiap server",
              why: "Nilainya berbeda di tiap server, dan dengan alamatnya saja tidak ada yang bisa masuk",
            },
            {
              text: "Password untuk database itu",
              why: "Dengan ini orang bisa membaca semua pesanan dan semua alamat pelanggan",
            },
            {
              text: "Seberapa banyak yang ditulis di log: sedikit di situs asli, banyak waktu mengetes",
              why: "Tidak berbahaya kalau dilihat orang lain, tapi kamu mau bisa mengubahnya tanpa membuat ulang semuanya",
            },
            {
              text: "Kode yang menghitung harga pesanan",
              why: "Kodenya harus persis yang sudah kamu tes, di setiap server",
            },
          ],
          hint: "Tanyakan dulu apakah ini boleh dilihat semua orang. Kalau boleh, tanyakan apakah sama di setiap server",
        },
      ],
    },
    "the-line-to-live": {
      title: "Dari merge sampai situsnya tayang",
      summary:
        "Ikuti jalannya deploy, dan lihat langkah mana yang menghentikannya",
      blocks: [
        {
          title: "Pipeline men-deploy situsmu selangkah demi selangkah",
          body: "Setelah kamu merge ke `main`, program seperti GitHub Actions bisa mengerjakan seluruh deploy untukmu. Program itu menjalankan langkah-langkah yang tetap, dan itu disebut pipeline.\n\nPertama, kodenya dicek, misalnya dengan menjalankan test. Lalu dibuat satu image, diberi nomor, dan disimpan di registry, yaitu gudang image. Server tes mengambil image itu dari sana. Kalau jalan di server itu, server asli mendapat image yang sama, dan versi barunya tayang.\n\nKalau satu langkah gagal, pipeline berhenti di situ. Langkah setelahnya tidak dijalankan, jadi situs yang tayang tetap memakai versi lama. Kode di bawah menunjukkan urutannya, dan berapa lama setiap langkah sebelum tayang.",
          code: `merge -> cek -> buat image -> server tes -> tayang
        1 menit  2 menit       5 menit`,
        },
        {
          title: "Apa artinya kalau pipeline-nya hijau",
          question:
            "Semua test lolos, image-nya sudah jadi, dan versi barunya tayang. Semua langkah di pipeline hijau. Apa yang pasti kamu tahu?",
          options: [
            "Situsnya berfungsi untuk pelangganmu",
            "Tidak ada kesalahan di versi barunya",
            "Semua yang dicek pipeline berjalan baik",
          ],
          why: "Sebuah langkah hijau cuma berarti tidak ada masalah di hal yang dicek. Itu tidak berlaku untuk hal yang belum dibuatkan pengecekan, misalnya tombol yang keluar dari layar HP, atau perusahaan pembayaran yang menolak kuncimu. Jadi lihat situs aslinya setelah deploy: coba pesan sesuatu sendiri, dan perhatikan error-nya sebentar",
        },
        {
          title: "Di mana kesalahan pertama kali ketahuan",
          question: "Semua ini salah. Kapan paling awal kamu bisa tahu?",
          groups: ["Test", "Membuat image", "Setelah tayang"],
          items: [
            {
              text: "Dua belas gelas tidak dapat diskon, padahal sepuluh sudah cukup untuk dapat",
              why: "Ini hitungan yang jawabannya sudah diketahui, jadi bisa dicek cuma dengan kodenya",
            },
            {
              text: "Dockerfile menyalin file yang kemarin namanya diganti orang",
              why: "Docker tidak menemukan file dengan nama lama itu, jadi berhenti di baris itu di Dockerfile",
            },
            {
              text: "Di jam makan siang ada empat ratus pelanggan, dan databasenya kewalahan",
              why: "Ini baru kelihatan dengan pengunjung sungguhan sebanyak itu sekaligus. Kamu melihatnya dari angka-angka situsnya",
            },
            {
              text: "Memesan dengan keranjang kosong memberi error, padahal harusnya ada pesan bahwa keranjangnya kosong",
              why: "Kamu tahu apa yang harusnya terjadi, jadi itu bisa ditulis dan dicek cuma dengan kodenya",
            },
            {
              text: "Server asli masih punya kunci tahun lalu untuk perusahaan pembayaran",
              why: "Cuma server itu yang memakai kunci ini, jadi langkah sebelumnya tidak bisa melihat bahwa kuncinya sudah lama",
            },
          ],
          hint: "Apa yang kamu butuhkan untuk melihat masalah ini: cuma kodenya, Dockerfile-nya, atau server asli dengan pengunjung sungguhan?",
        },
        {
          title: "Cari langkah yang gagal",
          question:
            "Sebuah pipeline gagal, dan ini baris terakhir yang dicetak. Pipeline-nya sedang di langkah mana?",
          groups: ["Pengecekan", "Membuat image", "Menjalankan aplikasi"],
          items: [
            {
              text: "`FAIL discount for 12 cups: expected 36, received 40`",
              why: "Sebuah test mengharapkan 36 dan mendapat 40, dan test dijalankan sebelum ada yang dikemas",
            },
            {
              text: "`COPY failed: menu.js not found`",
              why: "COPY adalah baris di Dockerfile, jadi Docker masih menyalin file",
            },
            {
              text: "`Error: Cannot find module './menu.js'`",
              why: "Ini pesan dari Node waktu kodenya jalan dan sebuah file tidak ada. Docker tidak sadar kalau file itu tidak disalin",
            },
            {
              text: "`npm ci: package-lock.json doesn't match package.json`",
              why: "npm ci ada di Dockerfile, jadi jalannya sebelum ada paket jadi yang bisa dijalankan",
            },
            {
              text: "`/health gave no answer in 30 seconds`",
              why: "Server meminta jawaban dari versi baru. Mungkin programnya berhenti, atau memakai port lain dari yang ditanya server",
            },
            {
              text: "`PAY_KEY is not set`",
              why: "Container baru mendapat environment variable waktu dijalankan, jadi sebelum itu tidak ada yang tahu kalau ada yang kurang",
            },
          ],
          hint: "Apakah pesannya tentang hasil yang salah, tentang baris di Dockerfile, atau dari program yang sedang berjalan?",
        },
        {
          title: "Membuat image kedua untuk situs asli",
          question:
            "Di server tes semuanya jalan. Untuk situs asli, seorang rekan setim membuat image-nya lagi, dari commit yang sama. Apakah itu ide bagus?",
          options: [
            "Ya, karena commit yang sama selalu menghasilkan image yang sama",
            "Ya, karena image yang lebih baru lebih aman",
            "Tidak, karena image kedua belum pernah dites",
          ],
          why: "Commit-nya sama, tapi yang lain bisa berubah di antara dua pembuatan itu. Sistem dari `FROM` bisa sudah punya versi baru, begitu juga hal lain yang diunduh. Akibatnya pelanggan mendapat versi yang belum pernah dicoba siapa pun. Jadi buat image-nya satu kali, dan pakai image yang sama di setiap server. Yang berbeda cuma environment variable-nya",
        },
        {
          title: "Jawab rekan setim yang percaya pada pipeline hijau",
          question:
            "Pagi ini tidak ada yang bisa membayar. Kamu sudah mengembalikan versi sebelumnya, dan pembayaran jalan lagi. Seorang rekan setim bilang: tidak mungkin gara-gara deploy kita, karena semua langkahnya hijau. Apa yang kamu bilang, dan apa yang mau kamu lihat dulu?",
          sample:
            "Hijau artinya tidak ada test yang gagal dan image-nya bisa dibuat. Kalau tidak ada yang menulis test untuk membayar lewat perusahaan pembayaran yang asli, tidak ada langkah yang bisa gagal karena itu. Masalahnya mulai tepat setelah deploy, dan selesai waktu kita kembali, jadi deploy itu penyebab yang paling mungkin. Pertama aku mau melihat error di situs asli dari tadi pagi. Lalu aku lihat apa saja yang berubah: commit mana yang tayang, dan apakah ada pengaturan atau kunci di server asli yang beda dari server tes.",
        },
      ],
    },
    "swap-without-a-gap": {
      title: "Mengganti versi tanpa mematikan situs",
      summary: "Jalankan versi baru dulu, baru hentikan yang lama",
      blocks: [
        {
          title: "Versi lama dan versi baru berjalan berdampingan",
          body: "Kalau versi lama dihentikan sebelum versi baru jalan, tidak ada yang bisa memakai situsnya selama jeda itu. Jadi versi baru dijalankan waktu versi lama masih jalan.\n\nLalu server bertanya ke versi baru apakah sudah siap. Itu namanya health check, sering kali berupa halaman seperti `/health` yang harus memberi jawaban baik. Setelah itu, pengunjung baru diarahkan ke versi baru. Versi lama menyelesaikan yang masih dikerjakan, lalu berhenti.\n\nDi gambar ini, lapak 1 adalah versi lama dan lapak 2 versi baru. Penutup lapak 2 baru naik setelah health check. Banyak perusahaan hosting melakukan semua ini untukmu. Docker saja tidak.",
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
          title: "Health check yang selalu menjawab ya",
          question:
            "Begitu programnya jalan, `/health` menjawab sudah siap, tanpa mengecek hal lain. Versi barunya tidak bisa mencapai database. Apa yang terjadi waktu deploy?",
          options: [
            "Pelanggan diarahkan ke versi yang tidak bisa menampilkan menunya",
            "Servernya sadar bahwa databasenya tidak ada, dan menunggunya",
            "Versi lama tetap jalan, jadi pelanggan tidak merasakan apa-apa",
          ],
          why: "Server cuma tahu apa yang dijawab `/health`, dan jawabannya ya. Cek yang lebih baik juga mencoba hal yang mutlak dibutuhkan aplikasinya, misalnya satu pertanyaan kecil ke database. Tapi jangan mengecek terlalu banyak. Kalau ikut bertanya ke layanan cuaca, dan layanan itu mati, situsmu sendiri ikut dianggap rusak",
        },
        {
          title: "Perubahan database mana yang aman",
          question:
            "Selama deploy, versi lama dan versi baru memakai database yang sama selama semenit. Setelah perubahan mana kedua versi masih jalan?",
          groups: ["Dua-duanya jalan", "Ada yang rusak"],
          items: [
            {
              text: "Versi baru menambah kolom untuk nomor telepon, dan kolomnya boleh kosong",
              why: "Versi lama tidak memakai kolom ini, dan pesanan darinya boleh mengosongkannya",
            },
            {
              text: "Versi baru mengganti nama kolom `name` jadi `full_name`",
              why: "Versi lama masih meminta `name`, padahal kolom itu sudah tidak ada",
            },
            {
              text: "Versi baru membolehkan catatan yang lebih panjang untuk koki, dan kolomnya sudah cukup",
              why: "Databasenya tidak berubah, dan versi lama bisa menampilkan catatan panjang seperti catatan pendek",
            },
            {
              text: "Kolom harganya dihapus, karena versi baru menghitung harganya sendiri",
              why: "Versi lama masih membaca kolom ini, dan masih melayani pengunjung selama semenit",
            },
            {
              text: "Mulai sekarang database menolak setiap pesanan tanpa nomor telepon",
              why: "Versi lama tidak meminta nomor telepon, jadi pesanan yang masuk lewat situ ditolak",
            },
          ],
          hint: "Pikirkan versi lama, yang tidak tahu soal perubahannya. Apakah semua yang dibaca dan ditulisnya masih bisa?",
        },
      ],
    },
    "the-way-back": {
      title: "Kembali ke versi yang masih jalan",
      summary: "Pulihkan situsnya dulu, baru cari penyebabnya",
      blocks: [
        {
          title: "Rollback menjalankan lagi image yang lama",
          body: "Setelah deploy-mu, situsnya tidak jalan lagi. Kamu bisa langsung mencari kesalahannya, tapi pelanggan harus menunggu sampai ketemu. Lebih cepat kalau kembali dulu: jalankan image sebelumnya, yang tadi masih jalan. Itu namanya rollback. Butuhnya kira-kira semenit, karena image itu masih ada di registry dan tidak perlu dibuat lagi.\n\nLog di bawah menunjukkan jalannya. Jam 10.04 pelanggan tidak bisa memesan, dan jam 10.07 sudah bisa lagi, jadi cuma 3 menit. Kesalahannya baru ketemu jam 10.30. Tanpa rollback, pelanggan harus menunggu paling tidak 26 menit.",
          code: `10.02  versi 41 tayang
10.04  pelanggan tidak bisa memesan
10.06  kembali ke versi 40
10.07  pelanggan bisa memesan lagi
10.30  ketemu, dan perbaikannya ada di versi 42`,
        },
        {
          title: "Yang dilakukan pertama kalau situsnya mati",
          question:
            "Dua menit setelah deploy-mu, situsnya mati. Kamu rasa kamu tahu baris kode mana yang salah. Apa yang kamu lakukan dulu?",
          options: [
            "Perbaiki baris itu, merge, dan tunggu deploy-nya",
            "Cari penyebab pastinya, supaya tidak tambah parah",
            "Kembali ke versi sebelumnya",
          ],
          why: "Perbaikan harus lewat seluruh pipeline lagi. Itu butuh beberapa menit, dan cuma membantu kalau dugaanmu tentang barisnya benar. Versi sebelumnya tadi masih jalan, dan kode barumu tetap ada di Git. Cek satu hal dulu: apakah deploy ini juga mengubah database atau pengaturan? Kalau iya, versi lama mungkin tidak bisa jalan lagi dengan itu",
        },
        {
          title: "Apa yang tidak dikembalikan rollback",
          question:
            "Versi barunya tidak sengaja menghapus alamat-alamat lama dari database. Kamu kembali ke versi sebelumnya. Apa yang sudah beres?",
          options: [
            "Cuma programnya, karena alamatnya tetap hilang",
            "Semuanya, karena versi lama masih punya alamat-alamat itu",
            "Tidak ada, karena rollback cuma bisa di server tes",
          ],
          why: "Di dalam image ada programnya, sedangkan datanya ada di database. Jadi rollback menjalankan kode yang lama, tapi databasenya tetap seperti sekarang. Untuk mengembalikan alamatnya, kamu butuh backup. Karena itu, jangan menghapus data di deploy yang sama dengan yang berhenti memakainya. Tunggu sampai kamu yakin tidak akan kembali ke versi lama",
        },
        {
          title: "Kenapa kesalahan yang sama muncul lagi",
          question:
            "Tadi pagi kamu kembali ke versi 40, dan situsnya jalan. Sorenya seorang rekan setim men-deploy perubahan kecil, dan situsnya mati persis seperti tadi pagi. Kenapa?",
          options: [
            "Kebetulan perubahan rekanmu punya kesalahan yang sama",
            "Commit dengan kesalahan itu masih ada di `main`",
            "Versi 40 juga rusak, tapi belum ada yang sadar",
          ],
          why: "Rollback mengubah image mana yang jalan, dan tidak mengubah apa pun di Git. Image rekanmu dibuat dari `main`, dan kesalahan tadi pagi masih ada di sana. Jadi setelah rollback kamu juga harus membatalkan commit-nya, misalnya dengan `git revert`, lalu push sebelum ada orang lain yang merge sesuatu",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Memperbaiki deploy yang gagal",
      summary:
        "Cari tahu apa yang salah, perbaiki image-nya, dan rencanakan rollback",
      blocks: [
        {
          title: "Deploy gagal sepuluh menit sebelum jam dua belas",
          body: "Sebuah rumah makan menerima pesanan di situsnya mulai jam dua belas siang. Jam dua belas kurang sepuluh kamu merge dua perubahan: halaman baru dengan foto, dan Dockerfile yang dipersingkat. Pipeline-nya gagal. Pemilik menelepon dan mau tahu apakah situsnya mati.\n\nKamu juga melihat bahwa beberapa minggu lalu ada yang meng-commit file `.env`, berisi kunci pembayaran.\n\nDi checkpoint ini kamu mencari tahu apa yang sekarang dilihat pelanggan, memperbaiki Dockerfile-nya, dan memastikan kuncinya tidak masuk ke image. Di akhir, ada deploy lain yang bermasalah, dan kamu menulis apa yang kamu lakukan.",
        },
        {
          title: "Beri tahu pemilik apakah situsnya mati",
          question:
            "Di sini tidak ada server tes, jadi log ini dari server asli. Apa yang kamu bilang ke pemilik?",
          code: `11:50:02  versi 58: dijalankan
11:50:03  versi 58: Error: Cannot find module './menu.js'
11:50:03  versi 58: berhenti
11:50:33  versi 58: /health tidak menjawab, menyerah
11:50:33  versi 57: masih melayani pengunjung`,
          options: [
            "Situsnya mati, dan perbaikannya bakal lama",
            "Situsnya jalan, tapi halaman barunya belum ada",
            "Halaman barunya sudah tayang, tapi menunya hilang",
          ],
          why: "Versi 58 berhenti dengan error, jadi tidak pernah menjawab health check, dan tidak ada pengunjung yang diarahkan ke sana. Baris terakhir bilang versi 57 masih melayani pengunjung. Jadi pelanggan bisa memesan jam dua belas, dan kamu bisa membaca error-nya tanpa terburu-buru",
        },
        {
          title: "Perbaiki Dockerfile-nya",
          prompt:
            "Aplikasinya tidak menemukan menu.js, karena Dockerfile yang dipersingkat cuma menyalin server.js. Tulis lagi bagian ini. Aplikasinya harus jalan dengan semua filenya di dalam image, foto juga, dan perubahan di kode tidak boleh memasang ulang library-nya",
          hints: [
            "Dua hal harus ada di image: library-nya, dan semua filemu sendiri",
            "Taruh yang paling jarang berubah lebih dulu, supaya lapisannya bisa dipakai lagi",
            "COPY file package, lalu RUN npm ci, lalu COPY semuanya",
          ],
        },
        {
          title: "Jangan masukkan kunci pembayaran ke image",
          prompt:
            "`COPY . .` juga menyalin `.env` berisi kuncinya, dan `node_modules` dari laptopmu. Tulis file .dockerignore, supaya keduanya tidak masuk ke image. Semua file lain harus masuk",
          hints: [
            "Isi filenya daftar nama yang dikecualikan Docker",
            "Tulis satu nama per baris, seperti di .gitignore",
            "Tulis .env di satu baris dan node_modules di baris berikutnya",
          ],
        },
        {
          title: "Apa yang harus dilakukan dengan kunci lama",
          question:
            "Versi 59 sudah tidak berisi `.env`. Versi 50 sampai 58 masih, dan semua image itu masih ada di registry. Bagaimana dengan kuncinya?",
          options: [
            "Boleh tetap dipakai, karena versi-versi itu tidak dijalankan lagi",
            "Kamu butuh kunci baru, dan yang lama harus dimatikan",
            "Sudah aman begitu `.env` juga kamu hapus dari proyeknya",
          ],
          why: "Siapa pun yang bisa mengambil salah satu image lama bisa membaca kunci di dalamnya, dan di riwayat Git juga masih ada. Menghapus filenya sekarang tidak mengubah itu. Jadi minta kunci baru dulu dan matikan yang lama, bersih-bersihnya belakangan. Kunci baru ditaruh di tempat situsnya di-host, sebagai environment variable, dan tidak pernah di proyeknya",
        },
        {
          title: "Jelaskan rencanamu ke pemilik",
          question:
            "Versi 59 tayang jam satu. Lima menit kemudian tidak ada yang bisa membayar dengan kartu. Pemilik mau tahu apa yang kamu lakukan sekarang, dan bagaimana kamu memastikan masalahnya tidak muncul lagi besok. Tulis jawabanmu, dan sebutkan kamu kembali ke versi berapa.",
          sample:
            "Pertama aku kembali ke versi 57, versi terakhir di mana pembayaran masih jalan. Versi 58 tidak pernah melayani siapa pun, karena berhenti dengan error. Image versi 57 masih ada, jadi itu cuma butuh sekitar semenit. Aku coba membayar sendiri dengan kartu supaya yakin, dan minta semua orang menunda merge. Lalu aku cari penyebabnya, sementara pelanggan sudah bisa memesan lagi. Begitu tahu commit yang mana, aku me-revert-nya di main, karena kalau tidak, deploy berikutnya membawa kesalahan yang sama. Dan aku menambah test untuk pembayaran, supaya lain kali pipeline-nya berhenti sebelum tayang.",
        },
      ],
    },
  },
}
