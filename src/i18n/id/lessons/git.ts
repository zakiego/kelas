import type { LessonTexts } from "@/lessons/all"

export const git: LessonTexts["paths"]["git"] = {
  title: "Git",
  summary:
    "Simpan pekerjaanmu, batalkan kesalahan, dan kerja bareng tanpa takut",
  levels: {
    basic: {
      goal: "menyimpan pekerjaanmu dan membatalkan kesalahan tanpa takut",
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
          body: "Kamu membuat commit berisi file dengan password. Kamu sadar, menghapus filenya, dan membuat commit lagi. Aman? Tidak. Toples terbaru memang tidak punya, tapi yang sebelumnya masih. Dan siapa pun yang menerima proyekmu menerima semua toplesnya. Jadi password yang pernah dibagikan itu password yang diketahui orang. Ganti dulu. Bersih-bersihnya belakangan.",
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
            "`settings.txt` berisi password printer, dan Git sudah lama menyimpannya. Sekarang printernya sudah punya password baru. Mulai sekarang Git harus membiarkan file ini, dan filenya harus tetap ada di foldermu. Buat commit-nya",
          goal: [
            "settings.txt hilang dari foldermu, atau password barunya tidak ada di sana. Tekan Mulai dari awal",
            "Password barunya masuk ke sebuah commit, dan tetap ada di riwayat. Tekan Mulai dari awal",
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
          title: "Siapa dapat apa",
          question:
            "Kedua branch punya commit yang tidak dimiliki yang lain. Kamu di `cakes` dan mengetik `git merge main`. Apa yang terjadi?",
          options: [
            "Sekarang kedua branch punya semuanya",
            "`main` mendapat kuenya",
            "`cakes` mendapat jam yang baru, dan `main` tetap sama",
          ],
          why: "Yang berubah adalah branch tempatmu berada. Nama setelah merge itu asal pekerjaannya. Ini cara yang bagus supaya pekerjaan panjang tidak ketinggalan dari main, tapi kuenya belum jadi ada di situs",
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
          body: "Di `main` harga tea sekarang 6, dan di branch 7. Cuma manusia yang tahu mana yang benar, jadi Git berhenti di tengah jalan dan bertanya. Itulah konflik. Tidak ada yang rusak, dan tidak ada commit yang hilang. Filenya berisi kedua versi, di antara tiga baris penanda. Betulkan isinya, lalu `git add` bilang sudah beres dan `git commit` menyelesaikannya. Atau `git merge --abort` membawamu kembali ke sebelumnya.",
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
  },
}
