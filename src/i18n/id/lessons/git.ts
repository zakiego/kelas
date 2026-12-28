import type { LessonTexts } from "@/lessons/all"

export const git: LessonTexts["paths"]["git"] = {
  title: "Git",
  summary:
    "Simpan pekerjaanmu, batalkan kesalahan, dan kerja bareng tanpa takut",
  levels: {
    basic: {
      goal: "menyimpan pekerjaanmu dan membatalkan kesalahan tanpa takut",
    },
    intermediate: {
      goal: "kerja bareng tim di Git, membatalkan rilis, dan menyelamatkan pekerjaan yang hilang",
      needs: "Git Dasar",
    },
  },
  lessons: {
    "save-points": {
      title: "Titik simpan",
      summary: "Commit menyimpan salinan seluruh proyekmu",
      blocks: [
        {
          title: "Satu toples untuk tiap versi",
          body: "Kamu pasti kenal folder berisi menu-baru.txt dan menu-final-2.txt. Git menyimpan versi lama tanpa berantakan. Bayangkan proyekmu sebagai kota kecil di atas meja. Commit menaruh salinan seluruh kota itu di dalam toples. Perintahnya dua: `git add .` membawa semuanya, titik artinya semua. `git commit -m` membuat toplesnya, dengan catatanmu di antara tanda petik.",
        },
        {
          title: "Commit pertamamu",
          prompt:
            "Ini terminal: ketik yang datang setelah `$`, lalu tekan Enter. Simpan jam buka kafemu dalam sebuah commit, dengan catatanmu sendiri tentang apa yang baru",
          goal: ["Belum ada commit", "Di commit-mu tidak ada hours.txt"],
          hints: [
            "Butuh dua baris: satu untuk bilang file mana yang ikut, dan satu untuk membuat commit-nya",
            "Dua-duanya ada di langkah sebelum ini. Catatannya ditulis di antara tanda petik",
            "Pertama git add dengan titik, lalu git commit dengan -m dan catatanmu",
          ],
        },
        {
          title: "Apa isi toplesnya",
          question:
            "Commit pertamamu berisi menu.txt dan hours.txt. Kamu cuma mengubah menu.txt, lalu membuat commit lagi. Apa isi commit kedua?",
          options: [
            "Cuma baris yang berubah",
            "Cuma menu.txt",
            "Kedua file, dan hours.txt masih seperti tadi",
          ],
          why: "Commit berisi semua file, juga yang tidak kamu sentuh. Git menunjukkan apa yang berubah dengan membandingkan dua commit. Makanya dari commit mana pun kamu bisa mengambil lagi seluruh proyeknya",
        },
        {
          title: "Harga teh sekarang 6",
          prompt:
            "Mulai sekarang harga teh (`tea`) 6. Ubah di menu, lalu simpan sebagai commit baru. Untuk mengubah file, buka di bagian File, lalu tekan Ubah",
          goal: [
            "Menu di foldermu belum berisi `tea 6`, dengan huruf t kecil",
            "Harga barunya sudah ada di foldermu, tapi belum ada di commit",
            "Coffee atau juice hilang dari menu, padahal cuma tea yang harus berubah",
          ],
          hints: [
            "Commit cuma tahu apa yang kamu berikan. Setelah mengubah file, dua baris yang sama dibutuhkan lagi",
            "Buka menu.txt di bagian File, ganti angkanya, dan simpan filenya. Lalu lihat lagi langkah pertama pelajaran ini",
            "Kalau isinya sudah tea 6: git add dengan titik, lalu git commit dengan -m dan sebuah catatan",
          ],
        },
        {
          title: "Kerja tiga jam",
          question:
            "Kamu membuat commit jam dua belas siang, lalu terus menulis sampai jam tiga. Setelah itu filenya tidak sengaja terhapus. Apa yang bisa dikembalikan Git?",
          options: [
            "File seperti keadaannya jam dua belas",
            "File seperti keadaannya jam tiga, karena Git menyimpan selama kamu mengetik",
            "Tidak ada, yang terhapus ya terhapus",
          ],
          why: "Git cuma menyimpan yang kamu jadikan commit, dan dia tidak pernah melakukannya sendiri. Jadi buatlah commit kecil-kecil, setiap kali ada yang sudah jalan. Tidak ada asuransi yang lebih murah dari itu",
        },
        {
          title: "Di komputermu sendiri",
          body: "Di sini Git sudah kenal kamu. Di komputermu sendiri dia bertanya dulu siapa kamu sebelum commit pertama, karena namamu tertulis di setiap commit. Jadi beri tahu sekali saja. Baris ketiga memastikan branch pertamamu bernama `main`, seperti di pelajaran ini, karena ada versi yang masih memakai master. Setelah itu `git init` memulai Git di sebuah folder, cukup sekali untuk tiap proyek.",
        },
      ],
    },
    choose: {
      title: "Pilih apa yang ikut",
      summary: "Staging area itu nampan untuk commit berikutnya",
      blocks: [
        {
          title: "Nampan",
          body: "Kamu sudah membetulkan sebuah harga, dan halaman tentang kue baru setengah jadi. Harganya mau disimpan sekarang, halamannya belum siap. Makanya ada nampan di antaranya, berisi salinan commit terakhirmu. `git add` dengan nama file menaruh versi baru file itu di sana. Commit menyimpan nampannya, bukan foldermu. Git menyebutnya staging area. `git status` bilang apa yang baru di nampan, dan cara menurunkannya lagi.",
        },
        {
          title: "Cuma harganya",
          prompt:
            "Harga kopi (`coffee`) sekarang 9, dan itu sudah ditulis di menu. Halaman di cakes.txt baru setengah jadi. Buat commit dengan harganya, dan jangan bawa kuenya",
          goal: [
            "Harga baru coffee belum ada di commit",
            "Kuenya ikut masuk ke commit-mu",
            "Halaman tentang kue hilang dari foldermu. Tekan Mulai dari awal dan coba lagi",
          ],
          hints: [
            "Commit mengambil yang ada di nampan. Apa yang harus ada di sana, dan apa yang tidak?",
            "Titik setelah git add artinya semuanya. Di tempat itu kamu bisa menulis nama satu file",
            "git add menu.txt, lalu commit seperti tadi",
          ],
        },
        {
          title: "Kelebihan satu",
          prompt:
            "Kamu terlalu cepat: dengan `git add .` halaman kue yang setengah jadi ikut naik ke nampan. Turunkan lagi tanpa menghilangkannya, lalu simpan harganya saja",
          goal: [
            "Halaman tentang kue hilang dari foldermu. Tekan Mulai dari awal dan coba lagi",
            "Harga baru coffee belum ada di commit",
            "Kuenya ikut masuk ke commit-mu",
          ],
          hints: [
            "Caranya tidak perlu dihafal. Tanya Git apa saja isi nampannya, dan baca seluruh jawabannya",
            "Di git status ada baris yang berakhir dengan to unstage. Isi dengan nama filenya",
            "git restore --staged cakes.txt menurunkannya. Menunya masih di nampan, jadi setelah itu langsung commit",
          ],
        },
        {
          title: "Berubah sekali lagi",
          question:
            "Kamu menaruh menunya di nampan, dan setelah itu mengubah harganya sekali lagi. File dengan huruf yang sama isinya sama. Harga mana yang masuk ke commit berikutnya?",
          options: [
            "Yang terakhir, karena itu yang ada di folder",
            "Yang dari saat kamu mengetik `git add`",
            "Dua-duanya, satu per satu",
          ],
          why: "`git add` menaruh salinan di nampan, persis seperti keadaan filenya saat itu. Yang kamu ubah setelahnya tidak ikut sampai kamu menambahkannya lagi. `git status` lalu menyebut file yang sama dua kali",
        },
        {
          title: "Satu commit atau dua",
          question:
            "Kamu sedang menambahkan jam buka ke situsnya. Perubahan mana yang masuk ke commit itu?",
          groups: ["Ikut di situ", "Commit sendiri"],
          items: [
            {
              text: "Jamnya juga ada di bagian bawah halaman, dan di sana masih yang lama",
              why: "Ini perubahan yang sama di dua tempat. Kalau salah satunya ketinggalan, situsnya bilang dua hal yang berbeda",
            },
            {
              text: "Kamu lihat kata juice sudah berbulan-bulan salah ketik, dan kamu betulkan",
              why: "Ini tidak ada hubungannya dengan jam. Kalau suatu saat jamnya dibatalkan, ejaannya harus tetap benar",
            },
            {
              text: "Kamu salah ketik angka di jam yang baru, lalu membetulkannya",
              why: "Belum ada yang melihat angka salah itu. Ini bagian dari menulis jamnya dengan benar",
            },
            {
              text: "Mumpung di sana, kamu merapikan nama semua foto",
              why: "Orang yang nanti mencari soal jam harus melewati tiga puluh foto dulu",
            },
            {
              text: "Jamnya butuh baris baru di daftar halaman, kalau tidak, tidak ada yang menemukannya",
              why: "Tanpa baris itu, jamnya belum benar-benar ada di situs",
            },
          ],
          hint: "Kalau besok jamnya harus dibatalkan, apakah perubahan ini juga harus hilang?",
        },
      ],
    },
    "what-changed": {
      title: "Apa yang berubah",
      summary: "Tiga perintah yang cuma melihat dan tidak pernah menyentuh",
      blocks: [
        {
          title: "Lihat dulu sebelum menyimpan",
          body: "Bingung sedang di mana? Tiga perintah ini memberi tahu, tanpa mengubah apa-apa. `git status`: file mana yang berubah, dan apa isi nampannya. `git diff`: baris mana. Minus berarti hilang, plus berarti baru, jadi baris yang diubah muncul sebagai keduanya. `git log`: commit yang membawamu sampai ke sini, yang terbaru di atas. Dengan `--oneline` masing-masing jadi satu baris.",
        },
        {
          title: "Kucing di atas keyboard",
          prompt:
            "Kamu mengubah satu harga. Waktu kamu ambil kopi, kucing lewat di atas keyboard. Cari tahu apa yang berubah, dan simpan cuma yang kamu lakukan sendiri: harga `juice` sekarang 7",
          goal: [
            "Harga baru juice belum ada di commit",
            "Hasil kerja kucing ikut masuk ke commit. Tekan Mulai dari awal dan jangan bawa",
          ],
          hints: [
            "Cari tahu dulu file mana yang berubah, lalu baris mana di dalamnya. Kamu sudah tahu perintah untuk keduanya",
            "git diff menunjukkan setiap baris yang berubah. Di file mana ada tulisan ngawur?",
            "Taruh cuma menu.txt di nampan, lalu commit",
          ],
        },
        {
          title: "Baca minusnya",
          question: "Apa yang terjadi dengan menunya sejak commit terakhir?",
          options: [
            "Coffee jadi lebih mahal, dan juice hilang",
            "Coffee dan juice hilang, dan ada coffee kedua",
            "Coffee jadi lebih murah, dan juice baru ditambahkan",
          ],
          why: "Git tidak punya tanda untuk baris yang diubah. Dia mengeluarkan yang lama dengan minus dan memasukkan yang baru dengan plus. Juice cuma punya minus, jadi hilang. Tea tidak punya tanda, jadi masih sama",
        },
        {
          title: "Tidak ada apa-apa",
          question:
            "Kamu mengubah harga tea dan mengetik `git add .`. Lalu `git diff` tidak mencetak apa pun. Di mana perubahanmu?",
          options: [
            "Hilang, jadi ketik lagi",
            "Sudah ada di commit",
            "Di nampan",
          ],
          why: "`git diff` membandingkan foldermu dengan nampan, dan sekarang keduanya sama. `git diff --staged` membandingkan nampan dengan commit terakhir. Itulah yang dibaca tepat sebelum commit",
        },
        {
          title: "Sepuluh minggu kemudian",
          question:
            "Bulan Mei ada yang bertanya kenapa harga kopi naik di bulan Maret. Kamu melihat log. Catatan mana yang paling membantu?",
          options: [
            "Harga baru untuk bulan Maret",
            "Mengubah coffee 8 jadi coffee 9 di menu.txt",
            "Harga coffee jadi 9, biji kopi lebih mahal",
            "Perbaiki harga coffee",
          ],
          why: "Git selalu bisa menunjukkan baris mana yang berubah, dan di file mana. Kenapa kamu melakukannya, cuma kamu yang tahu. Untuk itulah catatannya",
        },
      ],
    },
    "take-back": {
      title: "Batalkan perubahan",
      summary: "Batalkan yang belum disimpan, dan tahu risikonya",
      blocks: [
        {
          title: "Kembali ke simpanan terakhir",
          body: "Kamu mencoba sesuatu, dan sekarang menunya berantakan. `git restore menu.txt` mengembalikan file itu ke keadaan terakhir kali kamu taruh di nampan atau jadikan commit. Ini risikonya: yang kamu ketik sejak itu hilang, dan Git tidak bisa mengembalikannya, karena dia tidak pernah punya. Jadi baca dulu `git diff`. Itulah yang sebentar lagi hilang.",
        },
        {
          title: "Satu berantakan, satu bagus",
          prompt:
            "Kamu mengubah dua file. Jam buka yang baru sudah bagus dan mau kamu lanjutkan. Menunya berantakan. Ambil lagi menu dari commit terakhir, dan cuma itu",
          goal: [
            "Jam buka barumu hilang. Tekan Mulai dari awal dan coba lagi",
            "Menu di foldermu belum yang dari commit terakhir",
            "Commit-mu berubah, padahal di sini cuma filenya yang perlu berubah. Tekan Mulai dari awal",
            "Menu di nampan masih yang berantakan",
          ],
          hints: [
            "Menu yang lama tidak perlu diketik lagi. Commit terakhir masih punya",
            "Perintah dari langkah pertama butuh nama file. Apa jadinya kalau di sini kamu pakai titik?",
            "Ketik git restore menu.txt",
          ],
        },
        {
          title: "Mana jam bukanya",
          prompt:
            "Kamu membersihkan folder dan tidak sengaja membuang hours.txt. Kembalikan filenya",
          goal: [
            "hours.txt belum ada di foldermu, atau isinya tidak sama dengan yang di commit terakhir",
          ],
          hints: [
            "Apakah filenya juga hilang dari commit terakhir, atau cuma dari foldermu?",
            "Bagi Git, file yang dihapus itu perubahan seperti yang lain, dan kamu sudah tahu cara membatalkan perubahan",
            "Ketik git restore hours.txt",
          ],
        },
        {
          title: "Bisakah Git mengembalikannya",
          question: "Ada yang lenyap. Bisakah Git mengembalikannya?",
          groups: ["Git masih punya", "Hilang selamanya"],
          items: [
            {
              text: "Kemarin menunya kamu jadikan commit, dan hari ini filenya kamu hapus",
              why: "Commit kemarin punya seluruh filenya",
            },
            {
              text: "Kamu menambah dua halaman ke menu yang sudah di-commit, tidak menaruhnya di nampan, lalu mengetik `git restore .`",
              why: "Git menimpa tulisanmu dengan file lama, dan dia belum pernah punya salinan tulisanmu",
            },
            {
              text: "Kamu membuat file baru, belum pernah bilang ke Git, lalu menghapusnya di foldermu",
              why: "File yang belum pernah ditambahkan itu file yang tidak dikenal Git",
            },
            {
              text: "Kamu menghapus hours.txt dan itu juga kamu jadikan commit",
              why: "Commit terbaru tidak punya filenya, tapi commit sebelumnya masih punya",
            },
            {
              text: "Sepuluh baris yang kamu ubah setelah commit jam dua belas, sebelum file itu kamu kembalikan",
              why: "Versi jam dua belas masih ada, tapi sepuluh baris itu belum pernah ada di nampan atau commit",
            },
          ],
          hint: "Apakah Git pernah mendapat salinan persis yang ini?",
        },
        {
          title: "Sudah di atas nampan",
          prompt:
            "Kali ini kamu mengetik `git add .` sebelum sadar: semua harga di menu salah. Tidak boleh ada yang tersisa. Kembalikan menunya ke commit terakhir, di foldermu dan di nampan",
          goal: [
            "Menu yang salah masih di nampan, jadi akan ikut ke commit berikutnya",
            "Nampannya sudah benar, tapi menu di foldermu belum",
            "Commit-mu berubah, padahal di sini tidak ada yang perlu disimpan atau dibuang. Tekan Mulai dari awal",
          ],
          hints: [
            "git restore mengambil versi yang ada di nampan. Versi mana yang sekarang ada di sana?",
            "Ada dua tempat yang salah, jadi kerjakan dari kiri ke kanan di gambarnya: nampan dulu, lalu folder. git status memberi tahu cara keduanya",
            "git restore --staged menu.txt dulu. Setelah itu sama, tapi tanpa --staged",
          ],
        },
      ],
    },
    "old-version": {
      title: "Ambil lagi versi lama",
      summary: "Keluarkan satu file dari commit mana pun",
      blocks: [
        {
          title: "Semua toples masih ada",
          body: "Bisa jadi salahnya sudah ada sebelum commit terakhirmu. Setiap commit punya nama pendek di `git log --oneline`, dan setiap commit punya semua file. Jadi sebutkan commit dan filenya: `git show` mencetak versi itu, dan `git restore --source` menaruhnya di foldermu. Lalu jadikan commit, sebagai sesuatu yang baru. Semua yang di antaranya tetap ada di riwayat.",
        },
        {
          title: "Kuenya kembali ke menu",
          prompt:
            "Beberapa waktu lalu ada yang membuang halaman tentang kue dari situs. Pelanggan mau halaman itu kembali, persis seperti dulu. Cari commit terakhir yang masih punya cakes.txt, dan buat commit baru yang berisi file itu lagi",
          goal: [
            "cakes.txt belum ada di foldermu, atau isinya tidak seperti dulu",
            "Kuenya sudah ada di foldermu, tapi belum ada di commit",
            "Jam bukanya ikut kembali ke masa lalu, padahal harus tetap",
            "Commit yang lebih lama hilang dari branch-mu. Tekan Mulai dari awal dan jangan diutak-atik",
          ],
          hints: [
            "Baca catatan di log. Setelah commit mana kuenya hilang, dan commit mana yang ada sebelum itu?",
            "Pakai nama pendek commit yang menambahkan kue, bersama perintah dari langkah pertama",
            "git restore --source, lalu nama pendek itu, lalu cakes.txt. Setelah itu tambahkan dan commit",
          ],
        },
        {
          title: "Bagaimana dengan sisanya",
          question:
            "Hari Kamis kamu mengambil menu hari Senin dari riwayat dan menjadikannya commit. Apa yang terjadi dengan commit hari Selasa dan Rabu?",
          options: [
            "Masih ada, dengan yang hari Kamis di atasnya",
            "Hilang, karena kamu kembali ke hari Senin",
            "Masih ada, tapi menunya sekarang menu hari Senin",
          ],
          why: "Commit tidak pernah berubah. Kamu membuat yang baru, dan kebetulan isinya menu lama. Kalau ternyata menu hari Senin juga salah, menu hari Rabu masih ada untuk diambil",
        },
        {
          title: "Satu harga untuk semuanya",
          prompt:
            "Sejak salah satu commit terakhir, menunya cuma punya satu harga untuk semuanya. Cari tahu commit mana yang melakukannya. Menunya harus kembali ke yang tepat sebelum itu, dan bagian lain dari situs harus tetap seperti sekarang. Simpan kalau sudah benar",
          goal: [
            "Menunya masih punya satu harga untuk semuanya",
            "Itu bukan menu yang tepat sebelumnya. Di sana ada harga baru tahun ini, untuk tea, coffee, dan juice",
            "Menunya sudah benar di foldermu, tapi belum ada di commit",
            "Alamat atau jam bukanya ikut berubah, padahal harus tetap",
            "Commit yang lebih lama hilang dari branch-mu. Tekan Mulai dari awal dan jangan diutak-atik",
          ],
          hints: [
            "git show dengan nama sebuah commit dan menu.txt memberi tahu isi menunya waktu itu. Commit yang mengacaukannya sudah punya menu yang buruk, jadi kamu butuh yang mana?",
            "Di log, yang tepat di bawahnya adalah yang sebelumnya",
            "git restore --source dengan nama pendek dari New prices for this year, lalu menu.txt. Setelah itu commit",
          ],
        },
      ],
    },
    "keep-secrets-out": {
      title: "Jangan bawa rahasia",
      summary: "Yang pernah ada di commit tetap ada di riwayat",
      blocks: [
        {
          title: "Kunci di toples lama",
          body: "Kamu membuat commit berisi file dengan kode brankas. Kamu sadar, menghapus filenya, dan membuat commit lagi. Aman? Tidak. Toples terbaru memang tidak punya, tapi yang sebelumnya masih. Dan siapa pun yang menerima proyekmu menerima semua toplesnya. Jadi kode yang pernah dibagikan itu kode yang diketahui orang. Ganti dulu. Bersih-bersihnya belakangan.",
        },
        {
          title: "Cuma sepuluh menit",
          question:
            "Kamu tidak sengaja menaruh kunci pembayaran di situs kode yang terbuka untuk umum. Sepuluh menit kemudian kamu sadar, dan membuangnya dengan commit baru. Tidak ada yang menghubungimu. Bolehkah kunci itu tetap dipakai?",
          options: [
            "Boleh, dalam sepuluh menit tidak ada yang menemukan satu baris di antara kode sebanyak itu",
            "Boleh, asalkan log menunjukkan bahwa tidak ada yang menyalinnya",
            "Tidak, bisa saja sudah ada yang punya, dan commit lamanya masih menunjukkannya",
            "Boleh, kalau proyeknya sekarang dijadikan privat",
          ],
          why: "Ada program yang membaca semua kode publik baru siang dan malam, dan menemukan kunci dalam hitungan menit. Mereka tidak menghubungimu, dan tidak ada log yang memberi tahu siapa yang melihat. Menjadikannya privat cuma menghentikan yang berikutnya. Jadi minta kunci baru dan matikan yang lama",
        },
        {
          title: "Daftar yang tinggal di rumah",
          body: "Lebih baik lagi kalau dari awal tidak masuk commit. Di file bernama `.gitignore` kamu menulis apa yang tidak boleh dilihat Git, satu nama per baris. Folder diakhiri garis miring, dan `*.log` berarti semua file yang berakhiran .log. Ini cuma berlaku untuk file yang belum dikenal Git. Kalau sudah ada di commit, `git rm --cached` membuat Git melepasnya, dan filemu tetap ada.",
        },
        {
          title: "Semuanya kecuali kuncinya",
          prompt:
            "`key.txt` membuka laci kasir, dan programmu butuh file itu di folder ini. Jadikan commit semua hal baru lainnya. Dan pastikan `git add .` tidak pernah membawa kuncinya, termasuk minggu depan",
          goal: [
            "Kuncinya hilang dari foldermu, padahal programmu butuh. Tekan Mulai dari awal",
            "Kuncinya masuk ke sebuah commit, dan tetap ada di riwayat. Tekan Mulai dari awal",
            "Alamatnya belum ada di commit",
            "Minggu depan ada yang mengetik `git add .`, dan kuncinya akhirnya masuk commit juga",
            "Daftar yang harus ditinggal belum ada di commit, jadi orang lain tidak punya",
          ],
          hints: [
            "Kuncinya bisa kamu lewati sendiri setiap kali. Tapi bagaimana kalau sekali saja lupa?",
            "Tulis dulu nama file kuncinya di .gitignore. echo dengan > membuat file, atau pakai touch lalu Ubah",
            'echo "key.txt" > .gitignore, dan setelah itu semuanya boleh naik ke nampan dengan titik',
          ],
        },
        {
          title: "Sudah telanjur masuk",
          prompt:
            "`settings.txt` berisi kode printer, dan Git sudah lama menyimpannya. Sekarang printernya sudah punya kode baru. Mulai sekarang Git harus membiarkan file ini, dan filenya harus tetap ada di foldermu. Buat commit-nya",
          goal: [
            "settings.txt hilang dari foldermu, atau kode barunya tidak ada di sana. Tekan Mulai dari awal",
            "Kode barunya masuk ke sebuah commit, dan tetap ada di riwayat. Tekan Mulai dari awal",
            "Commit terbaru masih punya settings.txt",
            "Minggu depan ada yang mengetik `git add .`, dan filenya masuk commit lagi",
            "Daftar yang harus ditinggal belum ada di commit, jadi orang lain tidak punya",
            "Ada file lain yang ikut hilang dari commit-mu, padahal cuma settings.txt yang harus pergi",
          ],
          hints: [
            "Ada dua hal yang harus terjadi: Git harus melepas filenya, dan tidak boleh mengambilnya lagi",
            "Untuk yang pertama ada bentuk git rm yang membiarkan filemu. Untuk yang kedua kamu membuat daftar di langkah sebelumnya",
            "Tulis settings.txt di .gitignore, lalu git rm --cached settings.txt, lalu taruh daftarnya di nampan dan commit",
          ],
        },
        {
          title: "Kan sudah hilang",
          question:
            "Seorang teman menulis: password emailku tidak sengaja masuk ke proyek bersama kita. Tapi di commit berikutnya sudah kuhapus, jadi aman. Apa yang kamu bilang ke temanmu, dan apa yang harus dilakukan sekarang?",
          sample:
            "Belum aman. Dengan menghapusnya kamu membuat commit baru tanpa password, tapi commit sebelumnya masih punya, dan semua yang punya salinan proyeknya bisa melihat ke sana. Ganti password emailmu sekarang juga, karena bisa saja sudah ada yang tahu. Kalau yang lama sudah tidak berfungsi, tidak terlalu masalah kalau masih ada di riwayat. Setelah itu tulis filenya di .gitignore supaya tidak terulang.",
        },
      ],
    },
    branch: {
      title: "Jalurnya sendiri",
      summary: "Branch itu nama di sebuah commit",
      blocks: [
        {
          title: "Label di sebuah toples",
          body: "Pelanggan melihat yang ada di `main`. Kamu mau mencoba kue, dan sementara itu `main` harus tetap benar. Jadi buatlah branch. Itu bukan salinan foldermu, tapi nama di sebuah commit, seperti label di toples. `git switch -c` membuatnya dan langsung pindah ke sana. Mulai saat itu, label branch yang sedang kamu pakai ikut maju dengan commit-mu, dan yang lain tetap.",
        },
        {
          title: "Coba sesuatu yang baru",
          prompt:
            "Halaman tentang kue sudah ada di foldermu. Simpan di branch baru bernama `cakes`, supaya `main` tetap persis seperti sekarang",
          goal: [
            "Belum ada branch bernama `cakes`",
            "`main` ikut maju, padahal harus tetap di tempatnya",
            "Halamannya belum ada di commit di `cakes`",
          ],
          hints: [
            "Commit masuk ke branch tempatmu berada. Jadi apa yang lebih dulu, branch atau commit?",
            "Di gambar, nama yang gelap itu branch tempatmu berada. Pastikan sudah benar sebelum commit",
            "git switch -c cakes, lalu tambahkan dan commit seperti biasa",
          ],
        },
        {
          title: "Ke mana kueku",
          question:
            "Kamu mengetik `git switch main`, dan cakes.txt hilang dari foldermu. Apa yang terjadi?",
          options: [
            "Git menghapusnya, jadi harus ditulis lagi",
            "Ada di commit milik `cakes`, dan kembali kalau kamu ke sana",
            "Pindah ke folder lain, satu folder untuk tiap branch",
          ],
          why: "Foldernya cuma satu, dan Git mengisinya dengan file dari commit tempatmu berada. `main` memang tidak pernah punya halaman itu. Ketik `git switch cakes` dan dia kembali. Ini cuma aman karena sudah ada di commit",
        },
        {
          title: "Sebentar, ada yang lain",
          prompt:
            "Kamu sedang mengerjakan kue ketika ada yang menelepon: harga `tea` sekarang 6, dan itu tidak bisa menunggu. Simpan harga barunya di `main`, tanpa seremah kue pun di dalamnya",
          goal: [
            "Di `main`, harga tea belum 6",
            "Coffee atau juice hilang dari menu di `main`, padahal cuma tea yang harus berubah",
            "Sekarang ada kue di `main`",
            "Branch `cakes` berubah, padahal harus tetap seperti tadi. Tekan Mulai dari awal",
          ],
          hints: [
            "Sekarang kamu di branch mana, dan branch mana yang harus mendapat harganya?",
            "Pindah dulu ke main. Lalu ubah menunya di bagian File, dan simpan seperti biasa",
            "git switch main, ubah tea jadi 6, lalu git add . dan git commit",
          ],
        },
        {
          title: "Git bilang tidak",
          question:
            "Kamu mengubah menu di `prices` dan mau pindah ke `main`, tapi Git menolak. Apa yang sedang dia lindungi?",
          options: [
            "Perubahanmu, karena cuma ada di foldermu dan tidak di tempat lain",
            "`main`, karena tidak ada yang boleh mengubah menu di sana",
            "`prices`, karena branch itu harus digabungkan dulu",
          ],
          why: "Git harus menimpa menu yang sedang kamu kerjakan dengan menu dari `main`, dan tidak ada yang punya salinannya. Jadi jangan cari cara untuk memaksanya. Buat commit dulu di branch-mu sendiri, itu tempat aman untuk pekerjaan setengah jadi. Baru pindah, dan lanjutkan nanti",
        },
      ],
    },
    merge: {
      title: "Bawa kembali",
      summary: "Merge menggabungkan dua jalur kerja",
      blocks: [
        {
          title: "Dua jalur jadi satu",
          body: "Kuenya sudah jadi. Pindah ke branch yang harus menerimanya, lalu merge. Kalau `main` diam saja selama itu, namanya tinggal maju. Kalau di `main` juga ada commit baru, Git membuat satu lagi yang menggabungkannya: merge commit, dengan garis ke commit terakhir dari tiap branch. Branch yang kamu gabungkan tidak berubah.",
        },
        {
          title: "Kuenya sudah jadi",
          prompt:
            "Halaman tentang kue sudah selesai. Bawa ke `main`, supaya ada di situs",
          goal: [
            "`main` belum punya halaman tentang kue",
            "Halamannya ada di `main`, tapi branch `cakes` belum digabungkan ke sana",
          ],
          hints: [
            "Merge mengubah branch tempatmu berada. Sekarang itu yang mana?",
            "Pindah dulu ke branch yang harus menerima kuenya",
            "git switch main, lalu git merge cakes",
          ],
        },
        {
          title: "Dari branch baru ke main",
          prompt:
            "Kamu ada di `main`, dan `cakes.txt` baru di foldermu. Susun perintahnya: simpan halaman itu di branch sendiri, bawa ke `main`, lalu hapus branch-nya",
          early: [
            "",
            "",
            "Commit menyimpan yang sudah di-stage, di branch tempat kamu berada. Di sini file-nya belum di-stage, atau kamu masih di `main`",
            "Halamannya belum ada di commit di `cakes`, jadi belum ada yang bisa dibawa",
            "`git merge` mengubah branch tempat kamu berada. Untuk membawa halamannya ke `main`, kamu harus ada di `main` dulu, dan commit-nya harus sudah ada di `cakes`",
            "`main` belum punya commit dari `cakes`. Kalau branch-nya dihapus sekarang, commit itu susah ditemukan lagi",
          ],
          hint: "Tanyakan ini untuk setiap perintah: kamu ada di branch mana saat perintah itu jalan, dan branch mana yang berubah?",
          why: "`git merge cakes` membawa commit dari `cakes` ke branch tempat kamu berada, jadi kamu pindah dulu ke `main`. `cakes` sendiri tidak berubah. Dua perintah pertama boleh dibalik, karena Git membawa file yang sudah di-stage ke branch baru",
        },
        {
          title: "Di dua-duanya ada yang baru",
          prompt:
            "Selama kamu mengerjakan kue, ada yang mengubah jam buka di `main`. Buat keduanya ada di `main`. Setelah itu nama `cakes` tidak dibutuhkan lagi, jadi hapus branch-nya. `git branch -d` dengan namanya melakukan itu",
          goal: [
            "`main` belum punya halaman tentang kue",
            "Jam yang baru hilang dari `main`",
            "Branch `cakes` masih ada",
          ],
          hints: [
            "Gabungkan dulu, baru bersih-bersih. Kalau dibalik, Git memperingatkanmu",
            "Kamu sudah di main, jadi bisa langsung merge",
            "git merge cakes, lalu git branch -d cakes",
          ],
        },
        {
          title: "Belum digabung semua",
          question:
            "Kamu mau menghapus sebuah branch dan Git tidak mau. Maksudnya apa?",
          options: [
            "Branch-nya rusak dan harus diperbaiki",
            "`main` belum punya kuenya, jadi nanti susah ditemukan lagi",
            "Kamu harus berada di branch itu untuk menghapusnya",
          ],
          why: "Menghapus branch cuma menghapus sebuah nama. Tapi kalau tidak ada nama lain yang menuju ke commit-nya, commit itu susah ditemukan lagi. Git melihat apakah branch tempatmu berada punya commit itu, dan berhenti kalau tidak. Setelah merge `main` juga punya, dan `-d` langsung jalan",
        },
      ],
    },
    conflict: {
      title: "Dua-duanya mengubah",
      summary: "Dalam konflik, Git memintamu memutuskan",
      blocks: [
        {
          title: "Git bertanya padamu",
          body: "Di `main` harga tea sekarang 6, dan di branch 7. Cuma manusia yang tahu mana yang benar, jadi Git berhenti di tengah jalan dan bertanya. Itulah konflik. Tidak ada yang rusak, dan tidak ada commit yang hilang.\n\nFilenya berisi kedua versi, di antara tiga baris penanda. Betulkan isinya, lalu `git add` bilang sudah beres dan `git commit` menyelesaikannya. Atau `git merge --abort` membawamu kembali ke sebelumnya.",
        },
        {
          title: "Baris ini punya siapa",
          question:
            "Kali ini kamu di `prices`, dan menggabungkan `main` ke dalamnya. Harga coffee mana yang ada di `main`?",
          options: ["9", "11", "8, seperti di commit pertama"],
          why: "Di atas baris ======= itu branch tempatmu berada, dan Git menyebutnya HEAD. Di bawahnya yang sedang kamu bawa masuk, dengan namanya di akhir. Jadi yang di atas tidak selalu `main`. Baris di luar penanda, tea dan juice, sudah beres",
        },
        {
          title: "Kamu yang memutuskan",
          prompt:
            "Gabungkan `prices` ke `main`. Kamu sudah bertanya ke pemilik: harga tea 7, dan coffee dan juice tetap sama. Bersihkan menunya dan selesaikan merge-nya",
          goal: [
            "`prices` belum digabungkan ke `main`",
            "Ada commit yang hilang dari `main`. Tekan Mulai dari awal dan gabungkan keduanya",
            "Masih ada baris penanda di menu, dengan <<<<<<<, =======, atau >>>>>>>",
            "Menunya belum seperti kata pemilik: tea 7, coffee 8, dan juice 6, masing-masing satu kali",
            "Menunya sudah benar di foldermu, tapi belum di commit di `main`. Bilang ke Git bahwa filenya sudah beres, lalu commit",
          ],
          hints: [
            "Setelah merge berhenti, filenya jadi tugasmu. Apa yang harus ada di sana kalau dibaca pelanggan?",
            "Buka menu.txt di bagian File. Simpan baris tea yang benar, dan hapus yang satunya serta tiga baris penandanya",
            "Kalau filenya sudah seperti menu biasa: git add menu.txt bilang bahwa sudah beres, dan git commit dengan catatan menyelesaikan merge-nya",
          ],
        },
        {
          title: "Jangan sekarang",
          prompt:
            "Kamu di tengah merge yang konflik, dan pelanggan sudah antre di pintu. Kembalikan semuanya seperti sebelum merge. Nanti malam saja dikerjakan",
          goal: [
            "Git masih di tengah merge",
            "Ada commit baru di `main`, padahal kamu mau kembali ke sebelum merge. Tekan Mulai dari awal",
            "Menunya bukan yang dari sebelum merge",
          ],
          hints: [
            "Filenya tidak perlu kamu perbaiki sendiri. Git ingat keadaannya tadi",
            "git status memberi tahu apa yang bisa kamu lakukan dari sini. Baca semua baris yang ada di dalam kurung",
            "Ketik git merge --abort",
          ],
        },
        {
          title: "Selesai terburu-buru",
          question:
            "Seseorang mendapat konflik, tidak membuka filenya, lalu mengetik `git add .` dan `git commit`. Git menerimanya. Apa yang dilihat pelanggan?",
          options: [
            "Menu yang lama, karena konfliknya belum beres",
            "Menu dari branch yang digabungkan, karena lebih baru",
            "Menu dengan kedua harga dan baris-baris penanda di dalamnya",
          ],
          why: "`git add` bilang ke Git bahwa kamu sudah membereskannya, dan Git percaya. Dia tidak melihat isi filenya. Jadi cari dulu penandanya sebelum menambahkan, dan baca apa yang akan kamu simpan dengan `git diff --staged`",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Dua fitur",
      summary: "Satu harus tayang hari ini, yang lain belum jadi",
      blocks: [
        {
          title: "Hari Jumat di kafe",
          body: "Hari Jumat sore. Minuman dingin yang baru harus ada di situs hari ini. Semuanya di branch `summer`. Halaman tentang katering ada di branch `catering`, dan berhenti di tengah kalimat, jadi harus menunggu. Dan `main` itu yang dilihat pelanggan. Pemilik menelepon setiap sepuluh menit.",
        },
        {
          title: "Simpan minumannya",
          prompt:
            "Kamu di `summer`. Menu dengan minuman dinginnya sudah selesai, dan belum disimpan. Di foldernya juga ada catatan untuk dirimu sendiri, dan itu bukan urusan orang lain. Buat commit dengan yang dibutuhkan",
          goal: [
            "Iced tea belum ada di commit di `summer`",
            "Menu di commit-mu bukan yang tadi ada di folder. Tekan Mulai dari awal",
            "Catatan pribadimu ikut masuk commit. Tekan Mulai dari awal",
            "Ada yang berubah di `main` atau `catering`, dan itu bukan untuk sekarang. Tekan Mulai dari awal",
          ],
          hints: [
            "Tidak semua yang ada di folder harus ikut",
            "Taruh satu file di nampan, dan lihat isinya sebelum commit",
            "git add menu.txt, lalu commit",
          ],
        },
        {
          title: "Taruh di situs",
          prompt:
            "Masukkan minuman dinginnya ke `main`. Sementara itu ada yang mengubah harga juice di sana. Kata pemilik di telepon: juice 5, iced tea 6, dan yang lain tetap. Katering masih harus menunggu",
          goal: [
            "`main` belum punya minuman dingin",
            "Ada commit yang hilang dari `main`. Tekan Mulai dari awal dan gabungkan keduanya",
            "Pelanggan akan melihat baris penanda di menu, dengan <<<<<<<, =======, atau >>>>>>>",
            "Menunya belum seperti kata pemilik: tea 5, coffee 8, juice 5, dan iced tea 6, masing-masing satu kali",
            "Menunya sudah benar, tapi belum ada di commit di `main`",
            "Halaman katering yang setengah jadi atau catatan pribadimu ada di situs. Tekan Mulai dari awal",
          ],
          hints: [
            "Branch mana yang harus berubah, dan apakah kamu ada di sana?",
            "Kedua sisi mengubah baris tentang juice, jadi Git bertanya padamu. Buat filenya seperti menu dari pemilik",
            "git merge summer, bereskan menu.txt di bagian File, git add menu.txt, git commit",
          ],
        },
        {
          title: "Kita tidak tutup",
          prompt:
            "Telepon lagi: situsnya bilang kafenya tutup! Beberapa commit yang lalu ada yang mengubah jamnya. Kembalikan jam dari sebelum itu, dan biarkan yang lain seperti sekarang. Harus ada di `main`",
          goal: [
            "`main` masih bilang kafenya tutup",
            "Itu bukan jam yang tadinya. Ambil filenya dari commit terakhir yang masih benar",
            "Ada hal lain yang ikut berubah di `main`. Teras, minuman, dan yang lain harus tetap. Tekan Mulai dari awal",
            "Ada commit yang hilang dari `main`. Tekan Mulai dari awal dan jangan diutak-atik",
          ],
          hints: [
            "Jamnya ada di commit yang lebih lama. Mana yang terakhir masih benar?",
            "Catatannya bilang commit mana yang mengubahnya. Kamu butuh yang tepat di bawahnya di log",
            "git restore --source dengan nama pendek itu dan hours.txt, lalu commit",
          ],
        },
        {
          title: "Mana halaman kateringku",
          question:
            "Pemilik membuka laptopmu, melihat isi foldernya, dan bilang: halaman tentang katering hilang! Itu kan kamu kerjakan dua hari! Jelaskan di mana halamannya, kenapa tidak ada di situs, dan apa yang terjadi kalau sudah selesai.",
          sample:
            "Tidak ada yang hilang. Sekarang aku sedang di main, dan itu yang dilihat pelanggan. Halaman kateringnya tersimpan di commit di branch-nya sendiri, namanya catering. Kalau aku pindah ke branch itu, filenya muncul lagi di folder. Sengaja kupisahkan karena belum selesai, dan kalimat setengah jadi tidak boleh ada di situs. Kalau sudah selesai, branch itu kugabungkan ke main, dan halamannya juga ada di situs.",
        },
      ],
    },
    "another-copy": {
      title: "Salinan lain",
      summary:
        "Server cuma tahu yang kamu push, dan kamu cuma tahu yang kamu fetch",
      blocks: [
        {
          title: "Dua rak",
          body: "Dalam tim, semua orang punya salinan proyek dengan seluruh riwayatnya, dan ada satu di server. Git menyebutnya `origin`. Salinan-salinan itu tidak otomatis saling tahu. `git push` membawa commit-mu ke server. `git fetch` mengambil yang baru di sana. Dan `origin/main` itu catatanmu tentang posisi server waktu terakhir kali kamu lihat.",
        },
        {
          title: "Budi belum bisa melihatnya",
          prompt:
            "Kamu mengubah jam buka dan membuat commit. Budi mengecek server, tapi jamnya masih yang lama. Bawa commit-mu ke sana",
          goal: [
            "Server belum punya jam barumu",
            "Jamnya sudah ada di server, tapi bukan di commit yang sudah kamu punya",
          ],
          hints: [
            "Commit tetap di laptopmu sampai kamu membawanya ke server",
            "Cuma satu perintah pendek, dan git status bahkan menyebutkannya",
            "Ketik git push",
          ],
        },
        {
          title: "Sudah terbaru",
          question:
            "Sepuluh menit yang lalu Budi push sesuatu. Kamu mengetik `git status`, dan jawabannya ini. Kok bisa?",
          options: [
            "Push Budi gagal, kalau tidak, Git pasti tahu",
            "Git membandingkan dengan catatanmu dari terakhir kali kamu lihat",
            "Kamu memang sudah terbaru, karena kamu tidak mengubah file itu",
          ],
          why: "`origin/main` ada di laptopmu sendiri, dan `git status` tidak pernah bertanya ke server. Umurnya bisa sepuluh menit, bisa juga tiga minggu. Cuma `git fetch` atau `git pull` yang memperbaruinya",
        },
        {
          title: "Lihat dulu sebelum diambil",
          body: "Setelah fetch, commit Budi ada di salinanmu dengan nama `origin/main`, dan itu bekerja seperti branch lain. `git log main..origin/main` menampilkan yang ada di sana dan belum ada di `main`. Dua titik itu artinya dari sini ke sana. `git diff main origin/main` menunjukkan barisnya: tanda plus itu yang akan kamu dapat. Dan `git merge origin/main` memasukkannya ke `main` milikmu.",
        },
        {
          title: "Budi mengerjakan apa",
          prompt:
            "Budi push lagi dan bilang: lihat dulu sebelum kamu ambil. Lihat apa yang baru di server, lalu masukkan ke `main` milikmu sendiri",
          goal: [
            "Commit Budi hilang dari server, dan itu karena kamu. Tekan Mulai dari awal",
            "Commit Budi belum ada di salinanmu",
            "Sekarang sudah ada di salinanmu, tapi `main` masih di tempat lama",
          ],
          hints: [
            "Ambil dulu kabarnya, tanpa mengubah apa pun milikmu. Lalu lihat gambarnya",
            "Setelah git fetch, commit baru itu bernama origin/main. Langkah sebelum ini punya perintah untuk tiap bagiannya",
            "git fetch, lalu git diff main origin/main, lalu git merge origin/main",
          ],
        },
        {
          title: "Bisa mengubah fileku atau tidak",
          question:
            "Kamu sedang asyik menulis. Perintah mana yang bisa mengubah file di foldermu?",
          groups: ["Bisa mengubah", "Tidak mengubah"],
          items: [
            {
              text: "`git fetch`, untuk melihat apakah Budi melakukan sesuatu",
              why: "Perintah ini mengambil commit baru dan memindahkan origin/main, cuma itu",
            },
            {
              text: "`git restore menu.txt`, karena salah ketik",
              why: "Versi terakhir yang tersimpan menggantikan punyamu",
            },
            {
              text: "`git push`, dengan commit yang baru kamu buat",
              why: "Commit disalin dari kamu ke server, bukan sebaliknya",
            },
            {
              text: "`git switch main`, untuk melihat hal lain",
              why: "Foldermu diisi file dari branch yang lain",
            },
            {
              text: "`git log origin/main`, untuk membaca yang ditulis Budi",
              why: "Ini cuma menampilkan. Tidak ada yang bergerak di salinanmu",
            },
            {
              text: "`git merge origin/main`, setelah membaca",
              why: "Branch-mu mendapat commit baru, jadi file di foldermu juga",
            },
          ],
          hint: "Apakah branch-mu sendiri, atau branch tempatmu berada, jadi berubah?",
        },
      ],
    },
    "look-then-join": {
      title: "Lihat dulu, baru gabung",
      summary: "Pull itu fetch dan merge, dan merge-nya bisa mengejutkan",
      blocks: [
        {
          title: "Dua perintah dalam satu",
          body: "`git pull` itu `git fetch`, lalu merge dengan yang didapat. Biasanya itu tidak masalah. Tapi merge bisa bentrok dengan perubahan yang belum kamu simpan, atau berakhir dengan konflik, padahal kamu cuma mau yang terbaru. Jadi commit dulu. Kalau kalian berdua punya commit baru, Git berhenti sampai kamu memilih cara menggabungkannya. `git pull --no-rebase` artinya: pakai merge.",
        },
        {
          title: "Budi lebih dulu",
          prompt:
            "Kamu mau jam barumu ada di server, tapi sementara itu Budi sudah push. Bawa commit-mu ke sana juga, dan biarkan punya dia di tempatnya. Mulai dengan push dan baca jawaban Git",
          goal: [
            "Jam barumu belum ada di server",
            "Commit Budi hilang dari server. Tekan Mulai dari awal dan ambil dulu pekerjaannya ke salinanmu",
            "Budi tidak bisa pull lagi, karena riwayatnya dan riwayat server tidak cocok",
          ],
          hints: [
            "Git bilang ada pekerjaan di server yang belum kamu punya. Apa yang harus terjadi dulu sebelum kamu bisa push?",
            "Ambil commit-nya dan gabungkan dengan punyamu. Kalau Git bertanya caranya, jawabannya ada di langkah pertama pelajaran ini",
            "git pull --no-rebase, lalu git push lagi",
          ],
        },
        {
          title: "Tidak ada yang mengetiknya",
          question:
            "Kamu melakukan yang tadi, dan ini log-mu. Tidak ada yang mengetik `git commit` untuk commit paling atas. Dari mana asalnya?",
          options: [
            "Budi membuatnya waktu dia push alamatnya",
            "Pull menggabungkan dua jalur, dan itu butuh satu commit sendiri",
            "Server yang membuatnya, karena ada dua orang yang push",
          ],
          why: "Kamu dan Budi sama-sama lanjut dari commit yang sama, jadi Git membuat satu commit dengan keduanya di belakangnya. Banyak orang membiarkannya begitu. `git config pull.rebase false` membuat merge jadi jawabannya mulai sekarang, dan `git pull` biasa tidak berhenti lagi",
        },
        {
          title: "Di tengah pekerjaan",
          prompt:
            "Kamu menambahkan `soup` ke menu dan belum menyimpannya. Budi mengubah harga tea, dan itu sudah ada di server. Kamu mau dua-duanya ada di menu, dalam commit di `main` milikmu",
          goal: [
            "Commit Budi hilang dari server, dan itu karena kamu. Tekan Mulai dari awal",
            "Soup yang kamu tambahkan belum ada di commit di `main`",
            "`main` belum punya commit Budi. Ambil dari server",
            "Menu di `main` harus berisi tea 6, coffee 8, juice 6, water 2, dan soup 9, masing-masing satu kali",
          ],
          hints: [
            "Apa jadinya soup yang kamu tambahkan kalau Git langsung menimpa menumu dengan menu Budi? Makanya Git menolak",
            "Commit adalah tempat aman untuk yang kamu punya. Setelah itu ada dua jalur yang harus digabungkan",
            "git commit -am dengan sebuah catatan, lalu git pull --no-rebase",
          ],
        },
      ],
    },
    "ask-first": {
      title: "Tanya dulu sebelum gabung",
      summary: "Push sebuah branch, supaya orang lain bisa membacanya dulu",
      blocks: [
        {
          title: "Branch untuk dibaca orang lain",
          body: "Kamu dan Budi push hal kecil ke `main`. Di kebanyakan tim, kamu push sebuah branch, dan yang lain membacanya dulu. GitHub menyebutnya pull request. Itu bukan perintah Git, tapi halaman yang menunjukkan apa yang akan diubah branch-mu. Kalau sudah oke, seseorang menekan tombol Merge di sana. Waktu push pertama, sebutkan tujuannya: `git push -u origin` dan nama branch-nya.",
        },
        {
          title: "Siap dibaca",
          prompt:
            "Halamanmu tentang lowongan sudah jadi, di branch bernama `jobs`. Taruh branch itu di server supaya Budi bisa membacanya. `main` di server harus tetap seperti sekarang",
          goal: [
            "Halamannya sudah ada di `main` milik server, padahal belum ada yang membacanya",
            "Belum ada branch `jobs` di server",
            "Branch `jobs` di server belum punya halamanmu",
          ],
          hints: [
            "Push tanpa apa-apa di belakangnya belum tahu branch baru harus ke mana",
            "Coba git push, dan baca baris yang diberikan Git. Atau lihat langkah sebelum ini",
            "Ketik git push -u origin jobs",
          ],
        },
        {
          title: "Hari Minggunya mana",
          prompt:
            "Budi membaca branch-mu `summer-hours` dan menulis: hari Minggu bagaimana? Tambahkan baris tentang `sunday` ke hours.txt, dan pastikan dia menemukannya di tempat yang sama",
          goal: [
            "Belum ada baris tentang sunday di hours.txt",
            "Baris tentang sunday belum ada di commit di `summer-hours`",
            "Budi masih melihat branch-mu tanpa sunday",
            "Jam musim panasmu hilang dari hours.txt, padahal cuma perlu tambah satu baris",
            "Sekarang sudah ada di `main` milik server, padahal Budi belum setuju",
          ],
          hints: [
            "Pull request selalu menunjukkan branch seperti yang ada di server sekarang. Jadi apa yang harus sampai ke sana?",
            "Tidak perlu branch baru atau permintaan baru. Satu commit lagi di branch yang sama sudah cukup",
            "Ubah hours.txt, commit di summer-hours, lalu git push",
          ],
        },
        {
          title: "Sudah digabungkan",
          prompt:
            "Budi setuju, dan server sudah menggabungkan `summer-hours` ke `main` miliknya dan menghapus branch-nya di sana. Bereskan laptopmu: kamu ada di `main`, dengan semua yang dimiliki server, dan tanpa branch lama itu",
          goal: [
            "Merge-nya hilang dari server, dan itu karena kamu. Tekan Mulai dari awal",
            "Kamu tidak ada di `main`",
            "`main` milikmu tidak di tempat yang sama dengan milik server",
            "Kamu masih punya branch `summer-hours`",
          ],
          hints: [
            "Merge-nya terjadi di server. Apakah main milikmu sudah tahu?",
            "Pindah dulu ke main dan ambil kabarnya. Setelah itu semua pekerjaanmu ada di sana, dan nama branch-nya boleh hilang",
            "git switch main, lalu git pull, lalu git branch -d summer-hours",
          ],
        },
        {
          title: "Belum sepenuhnya digabungkan",
          question:
            "Budi menggabungkan branch-mu `jobs` dengan tombol `Squash and merge`. Kamu sudah pull, dan sekarang Git tidak mau menghapus branch-nya. Ada apa?",
          options: [
            "Ada pekerjaanmu yang hilang, jadi harus digabungkan lagi",
            "Dua commit-mu jadi satu commit baru di `main`, dan Git mencari yang dua itu",
            "Branch-nya masih ada di server, jadi Git menyimpan punyamu juga",
          ],
          why: "Squash menyatukan semua commit-mu jadi satu yang baru. Barisnya ada di `main`, tapi commit-mu sendiri tidak, dan cuma itu yang diperiksa Git. Banyak tim menggabungkan dengan cara ini. Jadi lihat dulu apakah pekerjaanmu ada di `main`, dan setelah itu `git branch -D jobs` boleh",
        },
      ],
    },
    "undo-for-everybody": {
      title: "Batalkan untuk semua orang",
      summary: "Revert menambah kebalikannya, reset mundur selangkah",
      blocks: [
        {
          title: "Dua cara kembali",
          body: "`git reset --hard HEAD~1` memundurkan branch-mu ke satu commit sebelum tempatmu sekarang. Yang belum ada di commit ikut hilang, jadi lihat `git status` dulu. Dan ini cuma aman selama belum ada orang lain yang punya commit itu. `git revert` menambah commit yang melakukan kebalikannya. Kesalahannya tetap di log, dan semua orang bisa pull pembatalannya.",
        },
        {
          title: "Tidak jadi setengah harga",
          prompt:
            "Setengah harga untuk semuanya itu ide buruk, dan sudah ada di server. Budi juga punya, dan sudah lanjut setelah itu. Batalkan cuma commit itu, untuk semua orang. Alamatnya harus tetap",
          goal: [
            "Menu di commit terbarumu bukan yang dulu: tea 5, coffee 8, juice 6, dan water 2",
            "Alamatnya hilang, padahal harus tetap",
            "Commit yang dimiliki Budi hilang dari `main` milikmu. Buat dia itu malah bikin bingung. Tekan Mulai dari awal",
            "Pembatalannya ada di laptopmu, dan belum di server",
            "Budi tidak bisa pull lagi, karena riwayatnya dan riwayat server tidak cocok",
          ],
          hints: [
            "Orang lain punya commit ini. Mana dari dua cara kembali itu yang bisa mereka ambil?",
            "Ini bukan commit terbaru. Cari nama pendeknya di log, lalu berikan ke perintahnya",
            "git revert dengan nama dari Everything half price, lalu git push",
          ],
        },
        {
          title: "Kembali lewat mana",
          question:
            "Mana yang cocok: commit baru yang membatalkannya, atau mundur selangkah?",
          groups: ["Revert", "Reset"],
          items: [
            {
              text: "Kemarin harga yang salah tayang, dan sejak itu tiga orang sudah pull",
              why: "Mereka semua punya commit-nya. Commit baru di atasnya sampai ke mereka lewat pull berikutnya",
            },
            {
              text: "Semenit yang lalu kamu membuat commit, cuma di laptopmu, dan itu percobaan konyol",
              why: "Tidak ada yang punya. Kamu boleh bersikap seolah itu tidak pernah ada",
            },
            {
              text: "Tiga commit-mu di `main` milik server merusak menu, dan tidak ada yang bilang apa-apa",
              why: "Tidak ada yang bilang apa-apa bukan berarti tidak ada yang punya. Yang ada di branch bersama itu milik semua orang",
            },
            {
              text: "Commit bulan lalu merusak pencarian, dan di atasnya sudah ada empat puluh commit",
              why: "Kalau mundur, empat puluh yang lain ikut hilang. Kebalikan dari satu commit membiarkan mereka",
            },
            {
              text: "Kamu tidak sengaja menggabungkan `main` ke branch-mu. Jadinya ada merge commit, dan kamu belum push",
              why: "Merge-nya cuma ada di salinanmu sendiri, dan itu hal terakhir yang kamu lakukan",
            },
          ],
          hint: "Mungkinkah orang lain punya commit ini? Dan apakah ada yang di atasnya yang harus tetap?",
        },
        {
          title: "Tidak pernah terjadi",
          prompt:
            "Kamu mencoba sesuatu di dua commit terakhir, dan hasilnya jelek. Tidak ada yang punya. Kembalikan `main` milikmu ke posisi server, seolah kamu tidak pernah melakukannya",
          goal: [
            "Log `main` masih punya dua percobaanmu",
            "`main` tidak di commit yang sama dengan server",
            "`main` sudah benar, tapi foldermu masih berisi file percobaanmu",
            "Ada yang berubah di server, padahal itu tidak perlu",
          ],
          hints: [
            "Cuma kamu yang punya commit ini, jadi kali ini kamu boleh mundur",
            "Server ada berapa commit di belakang? Atau berikan ke Git nama tempat yang kamu tuju",
            "git reset --hard HEAD~2, atau git reset --hard origin/main",
          ],
        },
        {
          title: "Apa ongkosnya",
          question:
            "Sudah dua jam kamu mengubah menu, tanpa commit. Commit sebelum itu salah, jadi kamu mengetik `git reset --hard HEAD~1`. Apa yang terjadi pada kerja dua jam itu?",
          options: [
            "Tetap ada di folder, karena reset itu urusan commit",
            "Git bertanya dulu, karena itu akan hilang",
            "Hilang, dan tidak ada salinan untuk mengembalikannya",
          ],
          why: "`--hard` menimpa filemu dengan yang lama dan tidak bertanya apa-apa. Commit yang kamu lewati waktu mundur masih bisa ditemukan, dan ada pelajarannya nanti. Yang belum pernah jadi commit tidak bisa. Tanpa `--hard`, reset membatalkan commit-nya dan membiarkan file di foldermu",
        },
      ],
    },
    "fix-the-last-one": {
      title: "Perbaiki yang terakhir",
      summary: "Commit yang di-amend itu commit baru di tempat yang sama",
      blocks: [
        {
          title: "Toples lain di tempat yang sama",
          body: "Kamu membuat commit, lalu sadar ada file yang ketinggalan. Taruh di nampan dan ketik `git commit --amend`. Kelihatannya commit-nya berubah, tapi commit tidak pernah berubah. Git membuat yang baru, dengan nama baru, dan branch-mu sekarang menuju ke sana. Yang lama tertinggal. Jadi lakukan ini cuma selama belum ada orang lain yang punya. `--no-edit` mempertahankan catatannya.",
        },
        {
          title: "Ada file yang ketinggalan",
          prompt:
            "Kamu baru saja menyimpan halaman lowongan, tapi lupa daftar halamannya, dan tanpa itu tidak ada yang menemukan jobs.txt. Keduanya satu paket. Buat keduanya ada di satu commit, tepat setelah commit tentang jam buka",
          goal: [
            "pages.txt belum ada di commit",
            "jobs.txt hilang dari commit terbarumu",
            "Sekarang ada dua commit, padahal harusnya satu. `git reset HEAD~1` membatalkan yang terakhir dan membiarkan filemu",
            "Ada file lain yang hilang dari commit terbarumu",
            "Commit tanpa daftar halamannya sudah ada di server, jadi mungkin sudah ada yang punya. Tekan Mulai dari awal",
          ],
          hints: [
            "Tidak perlu commit kedua. Yang terakhir boleh diganti, karena belum ada yang punya",
            "File yang ketinggalan ditaruh dulu di nampan, seperti untuk commit biasa",
            "git add pages.txt, lalu git commit --amend --no-edit",
          ],
        },
        {
          title: "Salah branch",
          prompt:
            "Kamu membuat commit tentang teras, lalu baru sadar: kamu ada di `main`. Harusnya ada di branch sendiri bernama `terrace`, dan `main` harus di posisi server. Belum ada yang punya commit itu",
          goal: [
            "Belum ada branch bernama `terrace`",
            "Branch `terrace` tidak punya pekerjaanmu. Tekan Mulai dari awal, dan beri commit-nya nama baru sebelum memindahkan `main`",
            "`main` masih punya commit tentang teras",
            "`main` milik server berubah, padahal harus tetap. Tekan Mulai dari awal",
            "`main` sudah benar, tapi terrace.txt masih ada di foldernya. Di branch-nya sudah aman, jadi di sini boleh dihapus",
          ],
          hints: [
            "Branch cuma nama di sebuah commit. Nama mana yang belum ada, dan nama mana yang salah tempat?",
            "Beri dulu commit itu nama barunya, supaya tidak hilang. Baru setelah itu mundurkan main",
            "git branch terrace, lalu git reset --hard HEAD~1 selama kamu di main",
          ],
        },
        {
          title: "Push-nya ditolak",
          question:
            "Kamu push sebuah commit, lalu kamu amend, dan push lagi. Git menolak. Kenapa?",
          options: [
            "Server punya commit yang lama, dan punyamu sekarang commit lain",
            "Sementara itu ada orang lain yang push ke branch itu",
            "Commit yang sudah di-amend tidak bisa di-push lagi",
          ],
          why: "Bagi server ini seperti dua orang yang sama-sama lanjut dari tempat yang sama. Commit yang lama tidak akan dibuang begitu saja. Petunjuk Git menyuruh pull, tapi di sini itu malah menggabungkan versi lama dengan yang baru. Yang harus dilakukan ada pelajarannya sendiri, karena orang lain bisa kehilangan pekerjaannya",
        },
      ],
    },
    "move-your-line": {
      title: "Pindahkan jalurmu",
      summary: "Rebase menyalin commit-mu ke awal yang baru",
      blocks: [
        {
          title: "Salinan di awal yang baru",
          body: "Selama kamu bekerja di sebuah branch, `main` terus berjalan. Merge mengikat kedua jalur itu. Rebase menyalin commit-mu, satu per satu, ke ujung `main`, seolah kamu baru mulai hari ini. Log-nya jadi satu garis lurus. Tapi salinannya itu commit baru, jadi pindahkan cuma yang tidak dimiliki orang lain. Kalau kacau di tengah jalan, `git rebase --abort` mengembalikan semuanya.",
        },
        {
          title: "Seolah baru mulai hari ini",
          prompt:
            "Branch-mu `cakes` dimulai sebelum jam buka yang baru. Taruh dua commit-mu setelahnya, dalam satu garis lurus, tanpa merge. `main` tetap di tempatnya",
          goal: [
            "`main` pindah, padahal harus tetap. Tekan Mulai dari awal",
            "`cakes` belum punya jam buka yang baru",
            "Ada merge di `cakes`, padahal harusnya garis lurus",
            "Ada pekerjaanmu tentang kue yang hilang",
            "`main` milik server berubah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Branch mana yang harus pindah, dan apakah kamu ada di sana? Nama yang satunya adalah tujuannya",
            "Di gambarnya: dua commit milik cakes harus jadi di atas commit terbaru milik main",
            "Kamu sudah di cakes. Ketik git rebase main",
          ],
        },
        {
          title: "Berhenti di tengah jalan",
          prompt:
            "Pindahkan branch-mu `prices` ke atas `main`. Dua-duanya mengubah harga tea, jadi Git berhenti dan bertanya. Harga tea 7, dan jam dari `main` tetap. Kali ini bagian di bawah HEAD itu milik `main`, karena commit-mu ditaruh di atasnya. Hasilnya harus satu garis lurus",
          goal: [
            "`prices` belum pindah ke atas `main`",
            "Masih ada baris dengan panah atau ======= di menu",
            "Menunya harus berisi tea 7, dan coffee, juice, dan water seperti tadi, masing-masing satu kali",
            "Menunya sudah benar, tapi rebase-nya belum selesai",
            "Commit di `prices` punya menu yang lain dari foldermu. Taruh menunya di nampan, lalu `git commit --amend` memasukkannya ke sana",
            "Sekarang `main` buka jam 9, dan hours.txt di `prices` harus begitu juga",
            "Harusnya satu garis lurus: satu commit milikmu, tepat di atas `main`",
            "`main` pindah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Rebase menaruh lagi commit-mu, dan di sini tidak pas. Cara membereskannya sama seperti di merge",
            "Bereskan menu.txt di bagian File dan taruh di nampan. git status bilang cara melanjutkan, dan itu bukan git commit",
            "git rebase main, bereskan menunya, git add menu.txt, git rebase --continue",
          ],
        },
        {
          title: "Budi juga di sana",
          question:
            "Kamu dan Budi sama-sama bekerja di branch `cakes`, dan dua-duanya punya commit-nya. Kamu me-rebase, lalu kamu force push. Setelah itu Budi mengetik `git pull --no-rebase`. Dia dapat apa?",
          options: [
            "Tidak ada yang baru, karena Git melihat itu pekerjaan yang sama",
            "Commit yang baru, menggantikan yang lama miliknya",
            "Salinannya di samping yang lama, jadi semua pekerjaan ada dua kali",
          ],
          why: "Bagi Git, salinan itu commit lain. Jadi pull menggabungkan dua jalur dengan pekerjaan yang sama. Semuanya ada dua kali di log, dan itu bisa berujung konflik yang aneh. Makanya biarkan yang sudah dimiliki orang lain. Kalau memang harus, beri tahu mereka dulu",
        },
      ],
    },
    "push-over": {
      title: "Jangan timpa punya orang",
      summary: "Force push membuang yang ada di server",
      blocks: [
        {
          title: "Push yang membuang",
          body: "Setelah amend atau rebase, push biasa ditolak. `git push --force` menaruh punyamu di sana dan membuang apa pun yang di-push orang lain. `--force-with-lease` memeriksa dulu apakah server masih di posisi yang dilihat fetch terakhirmu. Kalau tidak, jawabannya stale info dan push-nya berhenti, dan kamu tahu ada orang di sana. Pakai cuma yang itu, dan cuma di branch yang punyamu sendiri.",
        },
        {
          title: "Branch-mu sendiri",
          prompt:
            "Kamu meng-amend sebuah commit di `summer-hours` yang sudah ada di server. Tidak ada orang lain yang bekerja di branch ini, jadi di sini boleh kamu ganti. Bawa versi barunya ke sana, pakai push yang memeriksa dulu",
          goal: [
            "Server masih punya commit yang lama di `summer-hours`",
            "`main` di server berubah, padahal harus tetap",
          ],
          hints: [
            "Push biasa ditolak, karena server akan kehilangan commit yang lama. Di sini memang itu yang kamu mau",
            "Langkah sebelum ini punya dua cara. Ambil yang memeriksa dulu, dan jadikan kebiasaan",
            "Ketik git push --force-with-lease",
          ],
        },
        {
          title: "Ternyata ada orang",
          prompt:
            "Kamu amend commit-mu di `summer-hours`: buka sampai jam 8, bukan jam 7. Kamu kira kamu sendirian di branch itu, ternyata tidak. Coba `git push --force-with-lease` dan lihat jawabannya. Lalu bawa jam barumu ke server, dengan semua pekerjaan orang itu tetap di sana",
          goal: [
            "Commit Budi hilang dari server, dan itu karena kamu. Tekan Mulai dari awal",
            "Di server masih tertulis kamu tutup jam 7 di musim panas",
            "hours.txt di server harus berisi jam barumu dan baris sunday dari Budi, masing-masing satu kali, dan tidak ada yang lain",
          ],
          hints: [
            "stale info artinya server sudah pindah sejak kamu lihat. Jadi fetch dulu, dan lihat di gambar siapa yang ada di sana",
            "Cara paling mudah: samakan branch-mu dengan origin/summer-hours, lalu buat lagi perubahan kecilmu di atasnya. Setelah itu push biasa sudah cukup",
            "git fetch, git reset --hard origin/summer-hours, ubah hours.txt, git commit -am dengan sebuah catatan, git push",
          ],
        },
        {
          title: "Mana halamanku",
          question:
            "Budi push halaman lowongan ke `main`. Semenit kemudian kamu mengetik `git push --force`, karena push biasa ditolak. Mana yang benar sekarang?",
          options: [
            "Server punya keduanya, karena push cuma menambah commit",
            "Server tidak punya halaman itu lagi, dan Budi masih punya di laptopnya",
            "Halamannya hilang di mana-mana, juga di laptop Budi",
          ],
          why: "Force push cuma mengubah server. Salinan Budi masih punya commit-nya, jadi dia bisa membawanya kembali. Tapi beri tahu dia sekarang: dengan `git pull --rebase`, Git mengira itu memang sengaja dibuang, dan membuangnya juga dari branch miliknya. Push yang ditolak itu bukan masalahnya. Itu peringatannya",
        },
        {
          title: "Kembalikan ke sana",
          prompt:
            "Tadi pagi Sari push ke `main` dengan paksa, dan alamat dari Budi hilang dari server. Kemarin kamu sudah pull, jadi salinanmu masih punya. Buat server punya pekerjaan mereka berdua, dan jangan kamu sendiri yang membuang sesuatu",
          goal: [
            "Alamatnya masih belum ada di server. Kalau di `main` milikmu juga hilang, tekan Mulai dari awal dan gabungkan keduanya pakai merge",
            "Sekarang halaman Sari yang hilang dari server. Tekan Mulai dari awal",
            "Sari atau Budi tidak bisa pull, karena riwayat mereka dan riwayat server tidak cocok. Tekan Mulai dari awal dan gabungkan keduanya pakai merge, bukan rebase",
          ],
          hints: [
            "main milikmu punya alamatnya, server punya halaman Sari. Itu dua jalur yang sama-sama berjalan, dan kamu tahu harus diapakan",
            "Gabungkan dulu keduanya di salinanmu sendiri. Setelah itu push biasa sudah cukup",
            "git pull --no-rebase, lalu git push",
          ],
        },
        {
          title: "Selalu berhasil",
          question:
            "Seorang rekan setim bilang: kalau Git menolak push-ku, tinggal kutambah --force. Selalu berhasil. Apa yang kamu bilang, dan sebaiknya dia melakukan apa?",
          sample:
            "Berhasil dalam arti Git berhenti protes. Tapi Git menolak bukan tanpa alasan: server punya commit yang belum kamu punya, kemungkinan besar dari orang lain. Dengan --force, versimu menggantikannya, dan commit itu tidak ada lagi di server. Ambil dulu pekerjaannya dengan git pull, gabungkan dengan punyamu, lalu push biasa akan diterima. Cuma di branch yang punyamu sendiri, setelah amend atau rebase, itu boleh. Itu pun pakai --force-with-lease, karena yang itu memeriksa dulu apakah server masih di posisi terakhir yang kamu lihat.",
        },
      ],
    },
    "hard-to-lose": {
      title: "Commit susah hilang",
      summary: "Reflog ingat di mana saja kamu pernah berada",
      blocks: [
        {
          title: "Toples tanpa label",
          body: "Kamu menghapus sebuah branch, atau reset-mu kebablasan. Commit-nya masih ada, kira-kira sebulan. Cuma tidak ada nama yang menuju ke sana. `git reflog` itu buku harian semua tempat yang pernah kamu datangi, yang terbaru di atas.\n\nNama pendek di depan tiap baris itu commit-nya. Ketik `git branch catering` dengan nama itu di belakangnya, dan branch-nya kembali. Isinya cuma yang pernah jadi commit, dan cuma di salinanmu sendiri.",
        },
        {
          title: "Salah hapus branch",
          prompt:
            "Kamu membereskan branch-mu dan menghapus `catering`. Itu kerja dua hari! Kembalikan branch-nya, dengan semua yang ada di dalamnya",
          goal: [
            "Belum ada branch `catering`",
            "Branch-nya sudah ada, tapi di commit yang salah. Hapus, dan kali ini tulis nama pendek commit yang benar di belakangnya",
            "`main` ikut berubah, padahal harus tetap",
            "`main` milik server berubah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Commit-nya masih ada, yang putus-putus di gambar. Kamu cuma butuh nama yang terakhir",
            "Di buku hariannya, cari baris waktu kamu menyelesaikan halamannya. Nama pendek di depannya itu commit-nya",
            "git reflog, lalu git branch catering dengan nama pendek commit yang menyelesaikan halamannya",
          ],
        },
        {
          title: "Kelebihan langkah",
          prompt:
            "Kamu cuma mau membatalkan commit terakhir, yang isinya satu harga untuk semuanya. Tapi yang terbatalkan tiga. Dua yang lain, tentang alamat dan lowongan, itu bagus. Kembalikan `main` sampai cuma yang buruk itu yang hilang",
          goal: [
            "`main` belum punya halaman alamat dan lowongan",
            "Menu dengan satu harga untuk semuanya ikut kembali",
            "`main` sudah benar, tapi isi foldermu berbeda",
            "`main` milik server berubah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Semua tempat yang pernah kamu datangi ada di buku harian, juga yang di antara commit bagus dan yang buruk",
            "Baris mana yang bilang kamu baru saja menambahkan halaman lowongan? Di situlah main harus berada, dan git reset juga menerima nama pendek",
            "git reset --hard dengan nama pendek commit tentang halaman lowongan",
          ],
        },
        {
          title: "Sebelum rebase",
          question:
            "Kamu me-rebase `cakes`, dan hasilnya kacau. Kamu mau semuanya kembali seperti tepat sebelum itu. `HEAD@{4}` dan yang lain itu juga nama untuk sebuah commit. Kamu kembali ke baris mana?",
          options: ["Ke HEAD@{0}", "Ke HEAD@{3}", "Ke HEAD@{4}"],
          why: "Baca dari bawah ke atas, seperti buku harian. Rebase-nya mulai di HEAD@{3}, dan itu sudah ada di `main`. Baris di bawahnya adalah tempat terakhir sebelum itu: kamu baru saja kembali ke branch-mu. `git reset --hard HEAD@{4}` dan seolah tidak terjadi apa-apa",
        },
        {
          title: "Ada di buku harian atau tidak",
          question: "Ada yang hilang. Bisakah reflog di laptopmu membantu?",
          groups: ["Bisa membantu", "Tidak ada di situ"],
          items: [
            {
              text: "Kamu meng-amend sebuah commit dan mau versi lamanya kembali",
              why: "Commit yang lama cuma tidak punya nama. Baris sebelum amend menuju ke sana",
            },
            {
              text: "Kamu mengetik `git reset --hard` dengan perubahan sejam yang belum pernah jadi commit",
              why: "Buku harian itu tentang commit, dan yang sejam itu belum pernah masuk ke mana pun",
            },
            {
              text: "Laptopmu dicuri, dan kamu clone proyeknya di laptop baru",
              why: "Clone mengambil commit dari server, dan mulai dengan buku harian kosong miliknya sendiri",
            },
            {
              text: "Rebase-nya berantakan, dan semua konfliknya kamu bereskan terbalik",
              why: "Semua commit dari sebelum rebase masih ada",
            },
            {
              text: "Kamu membuat commit waktu tidak ada di branch mana pun, lalu kembali ke `main`",
              why: "Itu sudah jadi commit, jadi tempat kamu berada tercatat",
            },
          ],
          hint: "Apakah pernah masuk commit, dan di salinan proyek yang ini?",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Rilis yang bermasalah",
      summary: "Batalkan tanpa mengacaukan kerjaan teman setim",
      blocks: [
        {
          title: "Sabtu pagi",
          body: "Tadi malam Budi push tiga commit ke `main`: harga baru, teras, dan alamat. Pagi ini harga tea di situs 50, dan pelanggan pergi. Budi ada di kereta, dengan satu commit lagi di laptopnya yang belum dia push. Kamu punya semua yang ada di server. Pemilik mau harga lamanya kembali, sekarang juga.",
        },
        {
          title: "Harga lama, sekarang juga",
          prompt:
            "Batalkan cuma harga barunya, di server. Teras dan alamatnya tidak masalah. Budi akan pull di kereta, dengan commit miliknya itu, dan hasilnya harus harga lama juga",
          goal: [
            "Menu di `main` milik server belum yang lama: tea 5, coffee 8, juice 6, dan water 2",
            "Teras atau alamatnya ikut hilang dari server",
            "Commit yang dimiliki Budi hilang dari server. Kalau dia pull dan push, harga yang salah kembali lagi",
            "Pull Budi tidak jalan lagi, atau setelahnya dia belum punya harga lama",
          ],
          hints: [
            "Orang lain punya commit ini, dan di atasnya ada yang bagus",
            "Buat kebalikan dari satu commit, dan bawa ke server",
            "git revert dengan nama pendek commit tentang harga baru, lalu git push",
          ],
        },
        {
          title: "Kali ini dilihat dulu",
          prompt:
            "Ternyata harganya memang harus naik sedikit: tea jadi 6. Kali ini Budi membacanya sebelum pelanggan. Taruh di branch bernama `prices`, bawa branch itu ke server, dan biarkan `main`",
          goal: [
            "Harganya sudah ada di `main` milik server, padahal belum ada yang membacanya. Tekan Mulai dari awal",
            "Belum ada branch `prices` di server",
            "Di server, harga tea di branch `prices` belum 6",
            "Ada hal lain yang ikut berubah, padahal cuma harga tea yang harus berubah",
            "`main` milikmu sendiri ikut punya harga barunya. Commit-nya sudah ada di branch, jadi kembalikan `main` ke posisi server",
          ],
          hints: [
            "Apa yang lebih dulu, branch atau commit?",
            "Waktu push pertama, sebutkan tujuan branch barunya",
            "git switch -c prices, ubah menunya, commit, git push -u origin prices",
          ],
        },
        {
          title: "Karena terburu-buru",
          prompt:
            "Waktu kamu sibuk, kamu menghapus branch `music`, padahal di sana ada acara untuk nanti malam. Kembalikan, dan pindahkan ke atas `main` terbaru dalam garis lurus, supaya Budi bisa membacanya. `main` sendiri tetap di tempatnya",
          goal: [
            "Belum ada branch `music`",
            "Branch `music` tidak punya acara untuk nanti malam",
            "`music` belum punya yang baru di `main`",
            "Ada merge di dalamnya, padahal harusnya garis lurus",
            "`main` berubah, padahal harus tetap",
            "`main` milik server berubah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Cari dulu commit-nya, lalu kembalikan namanya, lalu pindahkan",
            "Buku harian punya nama pendek dari commit yang berisi acaranya",
            "git reflog, git branch music dengan nama itu, git switch music, git rebase main",
          ],
        },
        {
          title: "Kenapa masih ada di log",
          question:
            "Pemilik melihat log dan bertanya: kenapa commit dengan harga yang salah masih ada? Tidak bisa langsung dihapus dari server? Jelaskan apa yang kamu lakukan dan kenapa.",
          sample:
            "Aku membuat commit baru yang melakukan persis kebalikan dari yang salah, jadi situsnya punya harga lama lagi. Commit yang salah masih ada di log, tapi sudah tidak berpengaruh apa-apa. Sebenarnya bisa saja kubuang dari server, tapi Budi sudah punya di laptopnya, dan dia sudah lanjut bekerja setelah itu. Riwayatnya jadi tidak cocok dengan server, dan dengan push berikutnya harga yang salah bisa kembali lagi. Dengan cara ini dia tinggal pull dan mendapat perbaikannya. Dan sebulan lagi kita masih bisa membaca apa yang terjadi.",
        },
      ],
    },
  },
}
