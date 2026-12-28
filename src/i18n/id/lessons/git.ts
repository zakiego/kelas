import type { LessonTexts } from "@/lessons/all"

export const git: LessonTexts["paths"]["git"] = {
  title: "Git",
  summary:
    "Simpan versi proyekmu, batalkan kesalahan, dan kerjakan bareng orang lain",
  levels: {
    basic: {
      goal: "menyimpan pekerjaanmu, mengambil lagi versi lama, dan menggabungkan dua branch",
    },
    intermediate: {
      goal: "berbagi pekerjaan dengan tim di Git, membatalkan commit yang sudah dimiliki orang lain, dan mengembalikan commit yang hilang",
      needs: "Git Dasar",
    },
  },
  lessons: {
    "save-points": {
      title: "Menyimpan pekerjaan dengan commit",
      summary: "Simpan salinan seluruh proyekmu supaya bisa diambil lagi nanti",
      blocks: [
        {
          title: "Commit menyimpan satu versi proyekmu",
          body: "Git adalah program yang menyimpan versi-versi lama proyekmu, jadi kamu tidak butuh file seperti menu-final-2.txt. Setiap versi yang kamu simpan disebut commit. Isinya salinan semua filemu, persis seperti keadaannya saat itu.\n\nUntuk membuatnya, ada dua perintah. `git add .` memberi tahu file mana yang ikut, dan titiknya berarti semua yang ada di folder ini. `git commit -m` membuat commit-nya. Huruf `m` singkatan dari message (pesan), yaitu catatan pendek di antara tanda petik tentang apa yang baru.\n\nDi gambar ini, kota kecil di atas meja adalah proyekmu, dan setiap toples adalah satu commit. Kode di bawah menyimpan sebuah menu. Git menjawab dengan catatanmu, dan dengan jumlah file dan baris yang baru.",
        },
        {
          title: "Buat commit pertamamu",
          prompt:
            "Ini terminal, tempat mengetik perintah. Ketik perintahmu setelah `$`, lalu tekan Enter. Di foldermu ada satu file baru, hours.txt, yang berisi jam buka kafemu. Simpan file itu dalam sebuah commit, dengan catatanmu sendiri tentang apa yang baru",
          goal: ["Belum ada commit", "Di commit-mu tidak ada hours.txt"],
          hints: [
            "Kamu butuh dua perintah: satu untuk memberi tahu file mana yang ikut, dan satu untuk membuat commit-nya",
            "Kedua perintahnya ada di kode langkah bacaan. Yang harus beda cuma catatan di antara tanda petiknya",
            "Ketik git add dengan titik dulu, lalu git commit dengan -m dan catatanmu di antara tanda petik",
          ],
        },
        {
          title: "File apa saja yang ada di sebuah commit",
          question:
            "Commit pertamamu berisi menu.txt dan hours.txt. Kamu cuma mengubah menu.txt, lalu membuat commit lagi. Apa isi commit kedua?",
          options: [
            "Cuma baris yang berubah",
            "Cuma menu.txt",
            "Kedua file, dan hours.txt masih sama seperti sebelumnya",
          ],
          why: "Sebuah commit berisi semua file, termasuk yang tidak kamu ubah. Karena itu, dari satu commit saja kamu bisa mengambil lagi seluruh proyeknya. Waktu Git menunjukkan baris mana yang berubah, itu didapat dari membandingkan dua commit",
        },
        {
          title: "Ubah file, lalu commit lagi",
          prompt:
            "Mulai sekarang harga teh (`tea`) 6. Ubah harganya di menu, lalu simpan menu yang baru dalam commit kedua. Untuk mengubah file, buka di bagian File, lalu tekan Ubah",
          goal: [
            "Menu di foldermu belum berisi `tea 6`, dengan huruf t kecil",
            "Harga barunya sudah ada di foldermu, tapi belum ada di commit",
            "Coffee atau juice hilang dari menu, padahal cuma harga tea yang harus berubah",
          ],
          hints: [
            "Mengubah file tidak mengubah commit yang sudah ada. Jadi setelah mengubahnya kamu harus menyimpan lagi",
            "Buka menu.txt di bagian File, ganti angkanya, dan simpan filenya. Setelah itu kamu butuh dua perintah yang sama seperti untuk commit pertamamu",
            "Kalau isinya sudah tea 6, ketik git add dengan titik, lalu git commit dengan -m dan sebuah catatan",
          ],
        },
        {
          title: "Apa yang bisa dikembalikan Git",
          question:
            "Jam dua belas siang kamu membuat commit, lalu terus menulis di file yang sama sampai jam tiga. Setelah itu filenya tidak sengaja terhapus. Apa yang bisa dikembalikan Git?",
          options: [
            "File seperti keadaannya jam dua belas",
            "File seperti keadaannya jam tiga, karena Git menyimpan selama kamu mengetik",
            "Tidak ada, karena filenya sudah dihapus",
          ],
          why: "Git tidak menyimpan apa pun sendiri. Yang disimpan cuma yang kamu jadikan commit. Commit terakhirmu dari jam dua belas, jadi tulisan tiga jam setelahnya hilang. Karena itu, sebaiknya sering-sering membuat commit, misalnya setiap kali ada yang sudah jalan",
        },
        {
          title: "Menyiapkan Git di komputermu sendiri",
          body: "Di pelajaran ini Git sudah tahu siapa kamu. Di komputermu sendiri kamu harus memberi tahu satu kali, karena nama dan emailmu ditulis di setiap commit yang kamu buat. `git config --global` menyimpan pengaturan untuk semua proyekmu.\n\nDua baris pertama di kode ini mengatur nama dan emailmu. Baris ketiga memastikan branch pertama di proyek baru bernama `main`, seperti di pelajaran ini, karena ada versi Git yang masih menamainya master. Apa itu branch dijelaskan nanti di level ini.\n\n`cd` masuk ke folder proyekmu, dan `git init` memulai Git di sana. Itu cukup sekali untuk setiap proyek.",
        },
      ],
    },
    choose: {
      title: "Memilih apa yang masuk ke commit",
      summary:
        "Pakai staging area supaya yang di-commit cuma perubahan yang sudah siap",
      blocks: [
        {
          title: "Staging area menampung isi commit berikutnya",
          body: "Sering kali kamu sudah mengubah beberapa hal, padahal baru satu yang siap disimpan. Untuk itu Git punya staging area. Tempatnya di antara foldermu dan commit-mu, dan isinya adalah yang akan masuk ke commit berikutnya. `git add` dengan nama sebuah file menaruh versi baru file itu di sana. Setelah itu, commit cuma menyimpan yang ada di staging area.\n\nDi gambar ini, nampannya adalah staging area. Pohonnya sudah jadi, jadi ditaruh di nampan. Temboknya belum, jadi tetap di meja.\n\nDi kode, cuma hours.txt yang ditambahkan, jadi file itu sudah di-stage. `git status` menulisnya di bawah `Changes to be committed`. jobs.txt adalah file baru di bawah `Untracked files`: belum disimpan Git.",
        },
        {
          title: "Commit satu file tanpa file yang lain",
          prompt:
            "Harga kopi (`coffee`) sekarang 9, dan itu sudah kamu ubah di menu.txt. Kamu juga sudah memulai halaman baru, cakes.txt, tapi baru setengah jadi. Buat commit dengan harga barunya, dan jangan ikutkan cakes.txt",
          goal: [
            "Harga baru coffee belum ada di commit",
            "Halaman tentang kue ikut masuk ke commit-mu",
            "Halaman tentang kue hilang dari foldermu. Tekan Mulai dari awal dan coba lagi",
          ],
          hints: [
            "Commit menyimpan yang ada di staging area. File mana yang harus ada di sana, dan mana yang tidak?",
            "Titik setelah git add berarti semuanya. Di tempat yang sama kamu bisa menulis nama satu file",
            "Ketik git add menu.txt, lalu buat commit seperti sebelumnya",
          ],
        },
        {
          title: "Keluarkan file dari staging area",
          prompt:
            "Kamu terlalu cepat mengetik `git add .`, jadi cakes.txt yang baru setengah jadi ikut masuk ke staging area. Keluarkan lagi tanpa menghilangkan filenya, lalu commit harga barunya saja. Tanyakan status-nya ke Git, dan jawabannya menyebut perintah untuk mengeluarkan file",
          goal: [
            "Halaman tentang kue hilang dari foldermu. Tekan Mulai dari awal dan coba lagi",
            "Harga baru coffee belum ada di commit",
            "Halaman tentang kue ikut masuk ke commit-mu",
          ],
          hints: [
            "Perintah ini tidak perlu dihafal. Tanya Git apa saja yang ada di staging area, dan baca seluruh jawabannya",
            "Di jawaban git status ada baris yang berakhir dengan to unstage, artinya mengeluarkannya. Pakai perintah itu dengan nama filenya",
            "git restore --staged cakes.txt mengeluarkan filenya. Menunya masih di staging area, jadi setelah itu kamu bisa langsung commit",
          ],
        },
        {
          title: "Mengubah file setelah git add",
          question:
            "Kamu menambahkan menu dengan harga teh 6, lalu mengubah harganya jadi 7. Di gambar, huruf yang sama berarti isinya sama. Harga mana yang masuk ke commit berikutnya?",
          options: [
            "7, karena itu isi file di foldermu",
            "6, karena itu isinya waktu kamu mengetik `git add`",
            "Dua-duanya, karena Git menyimpan setiap perubahan",
          ],
          why: "`git add` menaruh salinan file di staging area, persis seperti keadaannya saat itu. Di salinan itu harganya 6. Angka 7 cuma ada di foldermu, sampai kamu memakai `git add` lagi. Selama itu, `git status` menulis menu.txt dua kali: sekali sebagai yang sudah di-stage, dan sekali sebagai yang berubah setelahnya",
        },
        {
          title: "Perubahan mana yang satu paket",
          question:
            "Kamu sedang membuat commit yang menambahkan halaman dengan jam buka yang baru. Perubahan mana yang juga masuk ke situ?",
          groups: ["Commit yang sama", "Commit lain"],
          items: [
            {
              text: "Di bagian bawah setiap halaman masih ada jam yang lama, dan kamu menggantinya",
              why: "Ini jam yang sama di tempat kedua. Tanpa perubahan ini, situsnya menunjukkan dua jam yang berbeda",
            },
            {
              text: "Kamu melihat kata juice sudah berbulan-bulan salah ketik, dan kamu membetulkannya",
              why: "Ejaan ini tidak ada hubungannya dengan jam buka. Kalau suatu saat jamnya dibatalkan, ejaannya harus tetap benar",
            },
            {
              text: "Kamu salah ketik satu angka di jam yang baru, lalu membetulkannya",
              why: "Angka yang salah itu belum kamu simpan, jadi membetulkannya adalah bagian dari menambahkan jamnya",
            },
            {
              text: "Kamu mengganti nama ketiga puluh foto supaya lebih mudah dibaca",
              why: "Fotonya tidak ada hubungannya dengan jam buka. Orang yang nanti mencari soal jam harus membaca tiga puluh nama baru dulu",
            },
            {
              text: "Kamu menambahkan halaman barunya ke daftar halaman, supaya pengunjung bisa menemukannya",
              why: "Tanpa baris itu halamannya tidak ditemukan siapa pun, jadi jamnya belum benar-benar ada di situs",
            },
          ],
          hint: "Kalau besok jam yang baru harus dibatalkan, apakah perubahan ini juga harus ikut hilang?",
        },
      ],
    },
    "what-changed": {
      title: "Melihat apa yang berubah",
      summary:
        "Tiga perintah yang menunjukkan perubahanmu tanpa mengubah apa pun",
      blocks: [
        {
          title: "Mengecek perubahan dengan status, diff, dan log",
          body: "Sebelum commit, lihat dulu apa yang akan masuk. Ada tiga perintah untuk itu, dan tidak ada yang mengubah apa pun.\n\n`git status` menunjukkan file mana yang berubah, dan mana yang sudah di-stage. `git diff` menunjukkan barisnya. Minus berarti sebuah baris dibuang, plus berarti baris itu baru masuk. Jadi baris yang kamu ubah muncul dua kali: yang lama dengan minus, yang baru dengan plus. `git log` menunjukkan daftar commit, yang terbaru di atas. Dengan `--oneline`, satu commit jadi satu baris.\n\nDi kode, kafenya sekarang buka jam 9, sebelumnya jam 8, jadi di diff ada satu minus dan satu plus. Baris-baris di atasnya memberi tahu nama filenya. Di log, setiap commit diawali nama pendeknya, seperti `104cf75`.",
        },
        {
          title: "Commit cuma yang kamu ubah sendiri",
          prompt:
            "Kamu mengubah satu harga di menu: harga `juice` sekarang 7. Waktu kamu mengambil kopi, kucingmu berjalan di atas keyboard, dan ada lagi yang berubah. Cari tahu apa saja yang berubah, lalu commit cuma perubahanmu sendiri",
          goal: [
            "Harga baru juice belum ada di commit",
            "Ketikan kucingnya ikut masuk ke commit. Tekan Mulai dari awal, dan jangan diikutkan",
          ],
          hints: [
            "Cari tahu dulu file mana yang berubah, lalu baris mana di dalamnya. Kamu sudah melihat perintah untuk masing-masing",
            "git diff menunjukkan setiap baris yang berubah. Di file mana ada perubahan yang bukan tulisanmu?",
            "Masukkan cuma menu.txt ke staging area, lalu commit",
          ],
        },
        {
          title: "Membaca tanda minus dan plus",
          question:
            "Ini yang dicetak `git diff`. Apa yang terjadi dengan menunya sejak commit terakhir?",
          options: [
            "Coffee jadi lebih mahal, dan juice hilang",
            "Coffee dan juice hilang, dan ada coffee kedua",
            "Coffee jadi lebih murah, dan juice baru ditambahkan",
          ],
          why: "Git tidak punya tanda untuk baris yang diubah. Baris lama, `coffee 8`, muncul dengan minus, dan baris baru, `coffee 9`, dengan plus. Jadi harga coffee naik dari 8 ke 9. Juice cuma punya minus, jadi hilang. Tea tidak punya tanda, jadi tidak berubah",
        },
        {
          title: "Kalau git diff tidak mencetak apa pun",
          question:
            "Kamu mengubah harga teh dan mengetik `git add .`. Lalu kamu mengetik `git diff`, dan tidak ada yang dicetak. Di mana perubahanmu?",
          options: [
            "Hilang, jadi harus diketik lagi",
            "Sudah ada di sebuah commit",
            "Di staging area",
          ],
          why: "`git diff` membandingkan foldermu dengan staging area. Setelah `git add .` keduanya sama, jadi tidak ada yang ditampilkan. `git diff --staged` membandingkan staging area dengan commit terakhir. Pakai yang itu tepat sebelum commit, untuk melihat apa yang akan masuk",
        },
        {
          title: "Pilih catatan yang paling berguna",
          question:
            "Di bulan Mei ada yang bertanya kenapa harga kopi naik di bulan Maret. Kamu mencari jawabannya di log. Catatan mana yang paling membantu?",
          options: [
            "Harga baru untuk bulan Maret",
            "Mengubah coffee 8 jadi coffee 9 di menu.txt",
            "Harga coffee jadi 9, biji kopi lebih mahal",
            "Perbaiki harga coffee",
          ],
          why: "Commit-nya sendiri sudah menunjukkan baris mana yang berubah, dan di file mana. Yang tidak kelihatan di situ adalah alasannya. Cuma catatan ini yang menyebutkannya: biji kopinya jadi lebih mahal. Yang lain cuma bilang bahwa ada yang berubah",
        },
      ],
    },
    "take-back": {
      title: "Membatalkan perubahan yang belum di-commit",
      summary:
        "Kembalikan sebuah file seperti semula, dan ketahui apa yang hilang",
      blocks: [
        {
          title: "git restore membatalkan perubahan di sebuah file",
          body: "Kamu mencoba sesuatu di menu.txt, dan sekarang mau versi lamanya kembali. Untuk itu ada `git restore menu.txt`. Perintah ini mengambil versi dari staging area dan menimpa file di foldermu dengan versi itu. Kalau filenya belum kamu stage lagi sejak commit terakhir, itu sama dengan versi di commit tersebut.\n\nSemua yang kamu ketik di file itu setelahnya hilang. Git tidak bisa mengembalikannya, karena tidak pernah punya salinannya. Jadi lihat `git diff` dulu, karena di situ ada baris-baris yang akan hilang.\n\nDi kode, `cat` mencetak isi sebuah file. Sebelum restore, isi menunya cuma `hmmm`. Setelahnya, ketiga harganya kembali.",
        },
        {
          title: "Batalkan satu file, biarkan yang lain",
          prompt:
            "Kamu mengubah dua file. Jam buka yang baru di hours.txt sudah bagus dan mau kamu lanjutkan. Harga di menu.txt berantakan. Kembalikan menunya seperti di commit terakhir, dan jangan ubah yang lain",
          goal: [
            "Jam buka barumu hilang. Tekan Mulai dari awal dan coba lagi",
            "Menu di foldermu belum yang dari commit terakhir",
            "Commit-mu berubah, padahal cuma file di foldermu yang harus berubah. Tekan Mulai dari awal",
            "Menu di staging area masih yang berantakan",
          ],
          hints: [
            "Menu yang lama tidak perlu diketik lagi, karena masih ada di commit terakhir",
            "Perintah di langkah bacaan memakai nama sebuah file. Titik berarti semua file, jadi apa yang akan terjadi dengan jam bukanya?",
            "Ketik git restore menu.txt",
          ],
        },
        {
          title: "Kembalikan file yang terhapus",
          prompt:
            "Kamu membersihkan folder dan tidak sengaja menghapus hours.txt. Kembalikan filenya seperti di commit terakhir",
          goal: [
            "hours.txt belum ada di foldermu, atau isinya tidak sama dengan yang di commit terakhir",
          ],
          hints: [
            "Apakah filenya juga hilang dari commit terakhir, atau cuma dari foldermu?",
            "Bagi Git, menghapus file itu perubahan biasa. Di soal sebelumnya kamu sudah membatalkan sebuah perubahan",
            "Ketik git restore hours.txt",
          ],
        },
        {
          title: "Pekerjaan mana yang bisa dikembalikan Git",
          question:
            "Di setiap kejadian ini ada yang hilang dari foldermu. Apakah Git masih bisa mengembalikannya?",
          groups: ["Git masih punya", "Hilang selamanya"],
          items: [
            {
              text: "Kemarin menunya kamu jadikan commit, dan hari ini filenya kamu hapus",
              why: "Commit kemarin masih punya seluruh isi filenya",
            },
            {
              text: "Kamu menulis dua baris baru di menu, tidak pernah kamu stage, lalu mengetik `git restore .`",
              why: "Kedua barismu ditimpa file yang lama, padahal belum pernah disalin ke tempat lain",
            },
            {
              text: "Kamu membuat file baru, tidak pernah menambahkannya ke Git, lalu menghapusnya dari foldermu",
              why: "Tanpa `git add` atau commit, file ini tidak pernah dibuatkan salinan",
            },
            {
              text: "Kamu menghapus hours.txt, dan penghapusan itu juga kamu commit",
              why: "Commit terbaru tidak punya filenya, tapi commit sebelumnya masih punya",
            },
            {
              text: "Sepuluh baris yang kamu tulis setelah commit jam dua belas, sebelum mengetik `git restore menu.txt`",
              why: "Di commit ada menu jam dua belas. Sepuluh baris itu ditulis setelahnya, dan belum pernah di-stage atau di-commit",
            },
          ],
          hint: "Apakah persis tulisan ini pernah di-stage atau di-commit?",
        },
        {
          title: "Batalkan perubahan yang sudah di-stage",
          prompt:
            "Kamu mengetik `git add .`, dan baru setelah itu sadar bahwa semua harga di menu salah. Kembalikan menunya seperti di commit terakhir, di staging area dan di foldermu",
          goal: [
            "Menu yang salah masih di staging area, jadi akan masuk ke commit berikutnya",
            "Staging area-nya sudah benar, tapi menu di foldermu belum",
            "Commit-mu berubah, padahal menu yang salah ini tidak perlu ada di commit mana pun. Tekan Mulai dari awal",
          ],
          hints: [
            "git restore menyalin versi dari staging area ke foldermu. Versi mana yang sekarang ada di staging area?",
            "Menunya salah di dua tempat, jadi betulkan staging area dulu, lalu foldermu. git status memberi tahu perintah untuk masing-masing",
            "Ketik git restore --staged menu.txt dulu. Setelah itu, ketik perintah yang sama tanpa --staged",
          ],
        },
      ],
    },
    "old-version": {
      title: "Mengambil lagi versi lama sebuah file",
      summary:
        "Ambil satu file dari commit yang lebih lama, dan biarkan yang lain",
      blocks: [
        {
          title: "Setiap commit masih punya semua filenya",
          body: "Kadang kesalahan baru ketahuan setelah kamu commit. Berarti kamu butuh file itu dari commit yang lebih lama. Setiap baris di `git log --oneline` diawali nama pendek sebuah commit, dan dengan nama itu kamu bisa mengambil file apa pun dari sana.\n\n`git show` mencetak file seperti isinya di commit itu. Tulis nama commit-nya, titik dua, lalu nama filenya. `git restore --source` menaruh versi itu di foldermu. Setelah itu kamu commit seperti perubahan biasa, jadi commit di antaranya tetap ada di riwayat, yaitu daftar semua commit.\n\nDi kode, commit terbaru membuat menunya terlalu pendek. `104cf75` adalah commit sebelumnya, jadi menu yang lama diambil dari situ.",
        },
        {
          title: "Kembalikan halaman yang dihapus",
          prompt:
            "Beberapa waktu lalu ada yang menghapus halaman tentang kue, cakes.txt, lalu membuat commit. Pelanggan mau halaman itu kembali, persis seperti dulu. Cari commit terakhir yang masih punya file itu, lalu buat commit baru yang berisi file itu lagi",
          goal: [
            "cakes.txt belum ada di foldermu, atau isinya tidak seperti dulu",
            "Halaman tentang kue sudah ada di foldermu, tapi belum ada di commit",
            "Jam bukanya ikut kembali ke versi lama, padahal harus tetap",
            "Ada commit lama yang hilang dari branch-mu. Tekan Mulai dari awal, dan biarkan commit itu tetap ada",
          ],
          hints: [
            "Baca catatan di log. Commit mana yang menghapus kuenya, dan commit mana saja yang ada sebelum itu?",
            "Kamu butuh nama pendek commit yang menambahkan kuenya, dan perintah dari langkah bacaan yang menaruh versi lama di foldermu",
            "Ketik git restore --source, lalu nama pendek itu, lalu cakes.txt. Setelah itu tambahkan filenya dan commit",
          ],
        },
        {
          title: "Apa yang terjadi dengan commit di antaranya",
          question:
            "Hari Kamis kamu mengambil menu dari commit hari Senin, lalu menyimpannya di commit baru. Apa yang terjadi dengan commit hari Selasa dan Rabu?",
          options: [
            "Masih ada, dan commit hari Kamis ada setelahnya",
            "Hilang, karena kamu kembali ke hari Senin",
            "Masih ada, tapi menunya sekarang menu hari Senin",
          ],
          why: "Tidak ada commit lama yang kamu ubah. Hari Kamis kamu menambah commit baru, dan menu di dalamnya kebetulan menu hari Senin. Jadi kalau ternyata menu hari Senin juga salah, menu hari Rabu masih bisa diambil",
        },
        {
          title: "Cari commit yang merusak menunya",
          prompt:
            "Salah satu commit terakhir mengganti menunya jadi satu harga untuk semuanya. Cari tahu commit mana itu. Kembalikan menu yang tepat sebelum commit itu, biarkan file lain seperti sekarang, lalu commit hasilnya",
          goal: [
            "Menunya masih punya satu harga untuk semuanya",
            "Itu bukan menu yang tepat sebelum commit itu. Di sana ada harga baru tahun ini untuk tea, coffee, dan juice",
            "Menunya sudah benar di foldermu, tapi belum ada di commit",
            "Alamat atau jam bukanya ikut berubah, padahal harus tetap",
            "Ada commit lama yang hilang dari branch-mu. Tekan Mulai dari awal, dan biarkan commit itu tetap ada",
          ],
          hints: [
            "git show dengan nama commit, titik dua, dan menu.txt mencetak menu waktu itu. Commit yang merusaknya sudah berisi menu yang salah, jadi kamu butuh yang mana?",
            "Di log, commit terbaru ada paling atas. Jadi commit yang tepat sebelumnya ada di baris di bawahnya",
            "Ketik git restore --source, nama pendek dari New prices for this year, dan menu.txt. Setelah itu commit",
          ],
        },
      ],
    },
    "keep-secrets-out": {
      title: "Jangan sampai rahasia masuk commit",
      summary:
        "Kenapa menghapus password saja tidak cukup, dan cara mengecualikan file",
      blocks: [
        {
          title: "Rahasia yang dihapus masih ada di commit lama",
          body: "Misalnya kamu membuat commit berisi file dengan kode brankas. Kamu sadar, menghapus filenya, lalu commit lagi. Commit terbaru tidak berisi kode itu, tapi commit sebelumnya masih. Siapa pun yang menerima proyekmu menerima semua commit-nya, jadi kodenya bisa dibaca di sana.\n\nJadi kalau sebuah rahasia pernah ada di commit yang kamu bagikan, anggap sudah diketahui orang. Ganti dulu rahasianya: kode, password, atau kunci baru. Setelah itu yang lama tidak bisa membuka apa pun lagi. Bersih-bersihnya belakangan.\n\nDi gambar ini, kunci di toples 2 adalah rahasianya, dan gembok biru adalah kode barunya. Perintah di bawah mencetak safe.txt dari commit yang lebih lama, dan kode brankasnya masih ada di sana.",
        },
        {
          title: "Kunci yang sepuluh menit terbuka untuk umum",
          question:
            "Kamu tidak sengaja menaruh kunci pembayaran di situs kode yang terbuka untuk umum. Sepuluh menit kemudian kamu sadar, lalu membuangnya dengan commit baru. Tidak ada yang menghubungimu. Bolehkah kunci itu tetap kamu pakai?",
          options: [
            "Boleh, dalam sepuluh menit tidak ada yang menemukan satu baris di antara kode sebanyak itu",
            "Boleh, asalkan log menunjukkan bahwa tidak ada yang menyalinnya",
            "Tidak, bisa saja sudah ada yang punya, dan commit lamanya masih menunjukkannya",
            "Boleh, kalau proyeknya sekarang dijadikan privat",
          ],
          why: "Ada program yang membaca semua kode publik baru, siang dan malam, dan bisa menemukan kunci dalam hitungan menit. Program itu tidak menghubungimu, dan tidak ada log yang memberi tahu siapa yang melihat. Menjadikan proyeknya privat cuma menghalangi orang yang datang setelahnya. Jadi minta kunci baru, dan matikan yang lama",
        },
        {
          title: ".gitignore berisi file yang harus diabaikan Git",
          body: "Lebih aman kalau rahasia tidak pernah masuk commit. Di file bernama `.gitignore` kamu menulis apa yang harus diabaikan Git, satu nama per baris. `photos/` dengan garis miring di akhir berarti seluruh folder, dan `*.log` berarti semua file yang berakhiran .log. Setelah itu, `git add .` mengabaikannya.\n\nIni cuma berlaku untuk file yang belum disimpan Git. Kalau filenya sudah ada di commit, `git rm --cached` dengan namanya mengeluarkannya dari commit berikutnya. Filenya tetap ada di foldermu.\n\nDi kode, `echo` dengan `>` menulis teks `secret.txt` ke file `.gitignore`. Jadi `git status` menyebut file baru jobs.txt, tapi tidak menyebut secret.txt.",
        },
        {
          title: "Commit semuanya kecuali kuncinya",
          prompt:
            "`key.txt` berisi kode untuk membuka laci kasir, dan programmu butuh file itu di folder ini. Commit semua hal baru lainnya. Pastikan juga `git add .` tidak pernah mengikutkan key.txt, sekarang atau minggu depan",
          goal: [
            "Kuncinya hilang dari foldermu, padahal programmu butuh. Tekan Mulai dari awal",
            "Kuncinya masuk ke sebuah commit, dan tetap ada di riwayat. Tekan Mulai dari awal",
            "Alamatnya belum ada di commit",
            "Kalau minggu depan ada yang mengetik `git add .`, kuncinya tetap masuk ke commit",
            "Daftar file yang harus diabaikan belum ada di commit, jadi orang lain tidak punya",
          ],
          hints: [
            "Kamu bisa saja mengecualikan kuncinya sendiri setiap kali. Tapi kalau sekali saja lupa, kuncinya ada di riwayat. Bagaimana supaya Git yang mengingatnya?",
            "Tulis dulu nama file kuncinya di .gitignore. echo dengan > membuat file, atau buat file kosong dengan touch lalu tekan Ubah",
            'Ketik echo "key.txt" > .gitignore. Setelah itu kamu bisa menambahkan semuanya dengan titik, lalu commit',
          ],
        },
        {
          title: "Keluarkan file dari Git, tapi tetap di foldermu",
          prompt:
            "`settings.txt` berisi kode printer, dan file itu sudah ada di sebuah commit. Sekarang printernya punya kode baru, dan sudah kamu ganti di filenya. Buat commit yang tidak berisi settings.txt lagi, dan pastikan `git add .` tidak mengikutkannya lagi. Filenya harus tetap ada di foldermu",
          goal: [
            "settings.txt hilang dari foldermu, atau kode barunya tidak ada di sana. Tekan Mulai dari awal",
            "Kode barunya masuk ke sebuah commit, dan tetap ada di riwayat. Tekan Mulai dari awal",
            "Commit terbaru masih punya settings.txt",
            "Kalau minggu depan ada yang mengetik `git add .`, filenya masuk ke commit lagi",
            "Daftar file yang harus diabaikan belum ada di commit, jadi orang lain tidak punya",
            "Ada file lain yang ikut hilang dari commit-mu, padahal cuma settings.txt yang harus keluar",
          ],
          hints: [
            "Ada dua hal yang harus terjadi: filenya keluar dari commit berikutnya, dan Git tidak mengambilnya lagi nanti",
            "Di langkah bacaan tentang .gitignore ada bentuk git rm yang membiarkan filenya di foldermu. Untuk bagian kedua, kamu sudah membuat sebuah daftar di soal sebelumnya",
            "Tulis settings.txt di .gitignore, ketik git rm --cached settings.txt, masukkan .gitignore ke staging area, lalu commit",
          ],
        },
        {
          title: "Jawab teman soal password",
          question:
            "Seorang teman menulis: password emailku tidak sengaja masuk ke proyek bersama kita. Tapi di commit berikutnya sudah kuhapus, jadi aman. Apa yang kamu bilang ke temanmu, dan apa yang harus dilakukan sekarang?",
          sample:
            "Belum aman. Waktu kamu menghapusnya, kamu membuat commit baru tanpa password, tapi commit sebelumnya masih berisi password itu. Semua yang punya salinan proyeknya bisa membacanya di sana. Ganti password emailmu sekarang juga, karena bisa saja sudah ada yang tahu. Kalau yang lama sudah tidak berlaku, tidak terlalu masalah kalau masih ada di riwayat. Setelah itu tulis filenya di .gitignore, supaya tidak terulang.",
        },
      ],
    },
    branch: {
      title: "Bekerja di sebuah branch",
      summary: "Coba sesuatu yang baru, sementara main tetap seperti sekarang",
      blocks: [
        {
          title: "Branch adalah nama yang menunjuk ke sebuah commit",
          body: "Pelanggan melihat yang ada di `main`, branch pertama proyek ini. Kamu mau mengerjakan halaman tentang kue, tapi halaman setengah jadi tidak boleh ada di situs. Jadi kamu membuat branch sendiri. Branch bukan salinan foldermu, cuma nama yang menunjuk ke sebuah commit.\n\n`git switch -c cakes` membuat branch `cakes` dan langsung pindah ke sana. Huruf `c` singkatan dari create (buat). Kalau kamu commit sekarang, `cakes` pindah ke commit yang baru, dan `main` tetap di tempatnya. `git branch` menampilkan daftar branch, dengan tanda bintang di depan branch yang sedang kamu pakai.\n\nDi gambar ini, setiap toples adalah commit, dan branch adalah label di toplesnya. Label yang gelap adalah branch yang sedang kamu pakai.",
        },
        {
          title: "Commit di branch baru",
          prompt:
            "Halaman tentang kue ada di foldermu, di cakes.txt. Commit halaman itu di branch baru bernama `cakes`. Branch `main` harus tetap persis seperti sekarang",
          goal: [
            "Belum ada branch bernama `cakes`",
            "Ada commit baru di `main`, padahal `main` harus tetap seperti tadi",
            "Halamannya belum ada di commit di `cakes`",
          ],
          hints: [
            "Commit masuk ke branch yang sedang kamu pakai. Jadi apa yang harus lebih dulu, branch atau commit?",
            "Di gambar, nama yang gelap adalah branch yang sedang kamu pakai. Pastikan itu sudah benar sebelum commit",
            "Ketik git switch -c cakes, lalu tambahkan filenya dan commit seperti biasa",
          ],
        },
        {
          title: "Kenapa filenya tidak ada di foldermu",
          question:
            "Kamu sudah commit cakes.txt di branch `cakes`. Sekarang kamu mengetik `git switch main`, dan filenya hilang dari foldermu. Apa yang terjadi?",
          options: [
            "Git menghapusnya, jadi harus ditulis lagi",
            "Filenya ada di commit di `cakes`, dan muncul lagi kalau kamu pindah ke branch itu",
            "Filenya pindah ke folder lain, karena setiap branch punya folder sendiri",
          ],
          why: "Foldernya cuma satu. Waktu kamu pindah branch, Git mengganti isinya dengan file dari commit terakhir branch itu. Commit terakhir di `main` tidak punya cakes.txt. Ketik `git switch cakes`, dan filenya muncul lagi. Itu bisa karena filenya sudah kamu commit dulu",
        },
        {
          title: "Ubah sesuatu di main dulu",
          prompt:
            "Kamu sedang bekerja di `cakes` waktu ada yang menelepon: harga `tea` sekarang 6, dan itu harus segera ada di situs. Commit harga barunya di `main`. Halaman tentang kue belum selesai, jadi jangan sampai masuk ke sana, dan branch `cakes` harus tetap seperti sekarang",
          goal: [
            "Di `main`, harga tea belum 6",
            "Coffee atau juice hilang dari menu di `main`, padahal cuma harga tea yang harus berubah",
            "Halaman tentang kue sekarang ada di `main`",
            "Branch `cakes` berubah, padahal harus tetap seperti tadi. Tekan Mulai dari awal",
          ],
          hints: [
            "Sekarang kamu di branch mana, dan branch mana yang harus mendapat harganya?",
            "Pindah dulu ke main. Lalu ubah menunya di bagian File, dan commit seperti biasa",
            "Ketik git switch main, lalu ubah tea jadi 6. Setelah itu ketik git add . dan git commit dengan -m dan sebuah catatan",
          ],
        },
        {
          title: "Kenapa Git tidak mau pindah branch",
          question:
            "Kamu di branch `prices`, dan sudah mengubah menunya tanpa commit. Sekarang kamu mau pindah ke `main`, tapi Git menolak. Apa yang dilindungi Git?",
          options: [
            "Perubahanmu, karena cuma ada di foldermu",
            "`main`, karena tidak ada yang boleh mengubah menu di sana",
            "`prices`, karena branch itu harus digabungkan dulu",
          ],
          why: "Di `main` ada versi menu yang lain. Kalau pindah, Git harus menimpa versimu dengan versi itu, padahal versimu tidak punya salinan di mana pun. Jadi commit dulu di `prices`, walaupun pekerjaannya baru setengah jadi. Setelah itu kamu bisa pindah, dan melanjutkannya nanti",
        },
      ],
    },
    merge: {
      title: "Menggabungkan branch dengan merge",
      summary:
        "Bawa pekerjaan yang sudah selesai dari satu branch ke branch lain",
      blocks: [
        {
          title: "Merge membawa pekerjaan dari satu branch ke branch lain",
          body: "Halaman tentang kue sudah selesai, dan sekarang harus ada di `main`. Untuk itu ada merge. Pertama, pindah ke branch yang harus menerima pekerjaannya. Lalu ketik `git merge` dengan nama branch asalnya.\n\nYang dilakukan Git tergantung pada `main`. Kalau `main` tidak dapat commit baru sejak branch-nya dibuat, Git cuma memajukan nama `main` ke commit terakhir di `cakes`. Kalau ada commit baru, Git membuat satu commit tambahan yang menggabungkan keduanya, namanya merge commit.\n\nGambarnya menunjukkan yang kedua, karena sementara itu `main` dapat jam buka yang baru. Commit paling atas adalah merge commit-nya. Dari situ ada garis ke commit terakhir di tiap branch. Branch `cakes` tidak berubah.",
        },
        {
          title: "Taruh halaman yang sudah jadi di main",
          prompt:
            "Halaman tentang kue sudah selesai, dan ada di sebuah commit di branch `cakes`. Gabungkan branch itu, supaya `main` juga punya halamannya",
          goal: [
            "`main` belum punya halaman tentang kue",
            "Halamannya ada di `main`, tapi branch `cakes` belum digabungkan ke sana",
          ],
          hints: [
            "Merge mengubah branch yang sedang kamu pakai. Sekarang itu branch yang mana?",
            "Pindah dulu ke branch yang harus menerima halamannya",
            "Ketik git switch main, lalu git merge cakes",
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
            "Halamannya belum ada di commit di `cakes`, jadi belum ada yang bisa dibawa ke `main`",
            "`git merge cakes` membawa commit dari `cakes` ke branch tempat kamu berada. Di sini `cakes` belum punya commit dengan halaman itu, atau kamu tidak sedang di `main`",
            "Git menolak. `-d` cuma menghapus branch yang ada, yang bukan tempatmu sekarang, dan yang commit-nya sudah masuk ke branch tempat kamu berada",
          ],
          hint: "Tanyakan ini untuk setiap perintah: kamu ada di branch mana saat perintah itu jalan, dan branch mana yang berubah?",
          why: "`git merge cakes` membawa commit dari `cakes` ke branch tempat kamu berada, jadi kamu pindah dulu ke `main`. `cakes` sendiri tidak berubah. Dua perintah pertama boleh dibalik, karena Git membawa file yang sudah di-stage ke branch baru",
        },
        {
          title: "Gabungkan sebuah branch, lalu hapus",
          prompt:
            "Selama kamu mengerjakan halaman tentang kue, ada yang mengubah jam buka di `main`. Pastikan `main` punya halamannya dan juga jam yang baru. Setelah itu branch `cakes` tidak dibutuhkan lagi, jadi hapus. Caranya `git branch -d` dengan namanya",
          goal: [
            "`main` belum punya halaman tentang kue",
            "Jam yang baru hilang dari `main`",
            "Branch `cakes` masih ada",
          ],
          hints: [
            "Gabungkan dulu, baru hapus. Kalau dibalik, Git menolak",
            "Kamu sudah di main, jadi bisa langsung merge",
            "Ketik git merge cakes, lalu git branch -d cakes",
          ],
        },
        {
          title: "Kenapa Git tidak mau menghapus branch-nya",
          question:
            "Kamu di `main` dan mau menghapus branch `cakes`, tapi Git menolak. Apa alasannya?",
          options: [
            "Branch-nya rusak dan harus diperbaiki",
            "`main` belum punya commit dari `cakes`, jadi nanti susah ditemukan lagi",
            "Kamu harus berada di sebuah branch untuk menghapusnya",
          ],
          why: "Menghapus branch cuma menghapus sebuah nama. Tapi kalau tidak ada nama lain yang menuju ke commit-nya, commit itu susah ditemukan lagi. Jadi `git branch -d` mengecek dulu apakah branch yang sedang kamu pakai juga punya commit itu. Setelah merge, `main` sudah punya, dan branch-nya bisa dihapus",
        },
      ],
    },
    conflict: {
      title: "Menyelesaikan konflik merge",
      summary:
        "Putuskan versi mana yang benar kalau dua branch mengubah baris yang sama",
      blocks: [
        {
          title: "Konflik terjadi di baris yang diubah kedua branch",
          body: "Di `main` harga tea sekarang 6, dan di `prices` 7. Git tidak bisa tahu harga mana yang benar, jadi merge-nya berhenti di tengah jalan dan kamu yang memutuskan. Itu namanya konflik. Tidak ada yang rusak, dan tidak ada commit yang hilang.\n\nDi filenya, Git menulis kedua versi di antara tiga baris penanda. Di kode, `tea 6` berasal dari `main`, branch yang sedang kamu pakai, dan `tea 7` dari `prices`. Hapus penandanya dan sisakan baris yang benar. Lalu `git add` memberi tahu Git bahwa filenya beres, dan `git commit` menyelesaikan merge-nya. `git merge --abort` kembali ke sebelum merge.\n\nDi gambar ini, kedua branch mengubah atapnya. Yang cuma diubah satu branch digabungkan sendiri oleh Git.",
        },
        {
          title: "Membaca baris penanda",
          question:
            "Kali ini kamu di `prices`, dan menggabungkan `main` ke dalamnya. Hasilnya konflik di menunya. Berapa harga coffee di `main`?",
          options: ["9", "11", "8, seperti di commit pertama"],
          why: "Di atas `=======` ada versi dari branch yang sedang kamu pakai. Git menyebutnya `HEAD`, dan di sini itu `prices` dengan harga 11. Di bawahnya ada versi dari branch yang kamu gabungkan, dan namanya ada di baris penanda terakhir: `main`, dengan harga 9. Tea dan juice ada di luar penanda, jadi tidak perlu diputuskan apa pun",
        },
        {
          title: "Selesaikan konflik di menunya",
          prompt:
            "Gabungkan `prices` ke `main`. Akan ada konflik, jadi kamu sudah bertanya ke pemilik: harga tea 7, sedangkan harga coffee dan juice tetap. Buat isi menunya seperti itu, lalu selesaikan merge-nya",
          goal: [
            "`prices` belum digabungkan ke `main`",
            "Ada commit yang hilang dari `main`. Tekan Mulai dari awal dan gabungkan kedua branch-nya",
            "Masih ada baris penanda di menu, dengan <<<<<<<, =======, atau >>>>>>>",
            "Menunya belum seperti kata pemilik: tea 7, coffee 8, dan juice 6, masing-masing satu kali",
            "Menunya sudah benar di foldermu, tapi belum ada di commit di `main`, jadi merge-nya belum selesai",
          ],
          hints: [
            "Waktu merge-nya berhenti, kamu harus membetulkan filenya sendiri. Apa yang harus dibaca pelanggan di menunya?",
            "Buka menu.txt di bagian File. Simpan baris tea yang benar, dan hapus yang satunya serta tiga baris penandanya",
            "Kalau filenya sudah seperti menu biasa, ketik git add menu.txt, lalu git commit dengan -m dan sebuah catatan",
          ],
        },
        {
          title: "Hentikan merge di tengah jalan",
          prompt:
            "Kamu di tengah merge yang konflik, tapi pelanggan sudah menunggu dan kamu tidak sempat mengerjakannya sekarang. Kembalikan semuanya seperti sebelum merge, supaya nanti malam kamu bisa mulai lagi",
          goal: [
            "Git masih di tengah merge",
            "Ada commit baru di `main`, padahal kamu mau kembali ke sebelum merge. Tekan Mulai dari awal",
            "Menunya bukan yang dari sebelum merge",
          ],
          hints: [
            "Filenya tidak perlu kamu perbaiki sendiri. Git masih tahu keadaan semuanya sebelum merge",
            "git status memberi tahu apa yang bisa kamu lakukan sekarang. Baca baris-baris di dalam kurung",
            "Ketik git merge --abort",
          ],
        },
        {
          title: "Commit konflik tanpa membuka filenya",
          question:
            "Seseorang mendapat konflik di menunya. Filenya tidak dibuka, langsung `git add .` lalu `git commit`. Git menerimanya. Apa yang dilihat pelanggan di situs?",
          options: [
            "Menu yang lama, karena konfliknya belum beres",
            "Menu dari branch yang digabungkan, karena lebih baru",
            "Menu dengan kedua harga, dan baris penanda di sekitarnya",
          ],
          why: "Dengan `git add` kamu memberi tahu Git bahwa konfliknya sudah beres, dan Git tidak mengecek isi filenya. Jadi filenya masuk commit apa adanya, lengkap dengan penandanya. Hapus penandanya sebelum menambahkan file, dan lihat `git diff --staged` sebelum commit",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Menayangkan menu minuman dingin",
      summary:
        "Satu perubahan harus tayang hari ini, dan yang lain harus menunggu",
      blocks: [
        {
          title: "Yang harus selesai hari ini",
          body: "Kamu mengurus situs sebuah kafe. Pelanggan melihat yang ada di `main`. Sekarang Jumat sore, dan pemiliknya mau minuman dingin yang baru ada di situs hari ini. Kamu sudah menulisnya di branch `summer`, tapi belum masuk commit.\n\nAda juga branch bernama `catering`. Halaman di sana berhenti di tengah kalimat, jadi belum boleh ada di situs.\n\nDi checkpoint ini kamu membuat commit untuk minumannya, menaruhnya di `main`, dan membetulkan sesuatu di situs yang dirusak orang lain. Di akhir, kamu menjelaskan ke pemilik di mana halaman kateringnya.",
        },
        {
          title: "Commit minuman dinginnya",
          prompt:
            "Kamu di branch `summer`. Menu dengan minuman dinginnya sudah selesai, tapi belum ada di commit. Di foldernya juga ada notes.txt, catatan untuk dirimu sendiri yang tidak perlu dilihat orang lain. Commit cuma yang harus ada di situs",
          goal: [
            "Iced tea belum ada di commit di `summer`",
            "Menu di commit-mu bukan yang tadi ada di folder. Tekan Mulai dari awal",
            "Catatan pribadimu ikut masuk commit. Tekan Mulai dari awal",
            "Ada yang berubah di `main` atau `catering`, padahal keduanya harus tetap seperti tadi. Tekan Mulai dari awal",
          ],
          hints: [
            "Tidak semua yang ada di folder harus masuk ke commit",
            "Masukkan satu file ke staging area, dan lihat isinya sebelum commit",
            "git add menu.txt, lalu commit",
          ],
        },
        {
          title: "Gabungkan minumannya ke main",
          prompt:
            "Masukkan minuman dinginnya ke `main`. Sementara itu ada yang mengubah harga juice di sana. Lewat telepon, pemilik bilang yang benar: harga juice 5, iced tea 6, dan harga lain tetap. Halaman katering masih harus menunggu",
          goal: [
            "`main` belum punya minuman dingin",
            "Ada commit yang hilang dari `main`. Tekan Mulai dari awal dan gabungkan kedua branch-nya",
            "Pelanggan akan melihat baris penanda di menu, dengan <<<<<<<, =======, atau >>>>>>>",
            "Menunya belum seperti kata pemilik: tea 5, coffee 8, juice 5, dan iced tea 6, masing-masing satu kali",
            "Menunya sudah benar, tapi belum ada di commit di `main`",
            "Halaman katering yang setengah jadi atau catatan pribadimu ada di situs. Tekan Mulai dari awal",
          ],
          hints: [
            "Branch mana yang harus berubah, dan apakah kamu ada di sana?",
            "Kedua branch mengubah baris tentang juice, jadi ada konflik. Buat isi filenya seperti menu yang disebutkan pemilik",
            "Ketik git merge summer, betulkan menu.txt di bagian File, lalu ketik git add menu.txt dan git commit",
          ],
        },
        {
          title: "Kembalikan jam buka yang benar",
          prompt:
            "Pemilik menelepon lagi: situsnya bilang kafenya tutup. Beberapa commit yang lalu ada yang mengubah hours.txt. Kembalikan jam buka dari sebelum perubahan itu, biarkan semua yang lain di `main` seperti sekarang, lalu commit di sana",
          goal: [
            "`main` masih bilang kafenya tutup",
            "Itu bukan jam buka dari sebelum perubahannya",
            "Ada hal lain yang ikut berubah di `main`. Teras, minuman, dan file lain harus tetap. Tekan Mulai dari awal",
            "Ada commit yang hilang dari `main`, padahal harus tetap ada. Tekan Mulai dari awal",
          ],
          hints: [
            "Jam yang benar ada di commit yang lebih lama. Commit mana yang terakhir masih punya jam itu?",
            "Catatan di log memberi tahu commit mana yang mengubah jamnya. Kamu butuh commit yang tepat sebelum itu",
            "Ketik git restore --source, nama pendek itu, dan hours.txt, lalu commit",
          ],
        },
        {
          title: "Jelaskan di mana halaman kateringnya",
          question:
            "Pemilik membuka folder di laptopmu dan bilang: halaman tentang katering hilang, padahal kamu mengerjakannya dua hari! Jelaskan di mana halamannya, kenapa tidak ada di situs, dan apa yang terjadi kalau sudah selesai.",
          sample:
            "Tidak ada yang hilang. Halamannya tersimpan di sebuah commit di branch sendiri, namanya catering. Sekarang aku sedang bekerja di main, jadi foldernya menampilkan file dari main. Kalau aku pindah ke branch catering, halamannya muncul lagi di folder. Pelanggan melihat yang ada di main, dan halaman itu sengaja belum kutaruh di sana karena berhenti di tengah kalimat. Kalau sudah selesai, branch itu kugabungkan ke main, dan halamannya juga ada di situs.",
        },
      ],
    },
    "another-copy": {
      title: "Bekerja dengan salinan di server",
      summary: "Kirim commit-mu ke server, dan ambil commit dari orang lain",
      blocks: [
        {
          title: "Semua orang di tim punya salinan sendiri",
          body: "Di sebuah tim, setiap orang punya salinan proyeknya sendiri, dengan semua commit-nya. Ada satu salinan lagi di server, dan Git menyebutnya `origin`. Salinan-salinan ini tidak otomatis saling memperbarui. `git push` mengirim commit-mu ke server, dan `git fetch` mengambil commit di sana yang belum kamu punya.\n\nSalinanmu juga mencatat posisi `main` di server waktu terakhir kali kamu lihat. Itulah `origin/main`. Fetch memindahkannya, tapi `main` milikmu sendiri tetap di tempatnya sampai kamu merge.\n\nDi gambar ini, setiap rak adalah satu salinan. Di kode, `git fetch` mengambil commit baru dari Budi, rekan setimmu. Setelah itu `git status` bilang branch-mu tertinggal satu commit, yaitu `behind` di jawabannya.",
        },
        {
          title: "Kirim commit-mu ke server",
          prompt:
            "Kamu mengubah jam buka dan sudah commit. Budi melihat di server, dan di sana jamnya masih yang lama. Pastikan commit-mu juga ada di server",
          goal: [
            "Server belum punya jam barumu",
            "Jam yang baru sudah ada di server, tapi di commit yang berbeda dari yang sudah kamu punya",
          ],
          hints: [
            "Commit cuma ada di laptopmu sampai kamu mengirimnya ke server",
            "Cuma satu perintah pendek. git status juga menyebutkannya, karena branch-mu lebih maju dari server",
            "Ketik git push",
          ],
        },
        {
          title: "Kalau git status belum tahu yang baru",
          question:
            "Sepuluh menit yang lalu Budi push sebuah commit. Kamu mengetik `git status`, dan jawabannya branch-mu sudah sama dengan `origin/main`. Kenapa bisa begitu?",
          options: [
            "Push Budi gagal, karena kalau berhasil Git pasti tahu",
            "Git membandingkan dengan posisi server waktu fetch terakhirmu",
            "Kamu memang sudah punya yang terbaru, karena kamu tidak mengubah file Budi",
          ],
          why: "`origin/main` disimpan di laptopmu sendiri, dan `git status` tidak pernah bertanya ke server. Jadi isinya bisa sudah basi sepuluh menit, atau tiga minggu. Posisinya baru pindah kalau kamu berhubungan dengan server, misalnya dengan `git fetch` atau `git pull`",
        },
        {
          title: "Membaca commit baru sebelum di-merge",
          body: "Setelah fetch, kamu bisa membaca commit barunya dulu sebelum di-merge. Commit itu ada di salinanmu dengan nama `origin/main`, dan nama itu bisa dipakai seperti branch.\n\n`git log main..origin/main` menampilkan commit yang ada di `origin/main` tapi belum ada di `main` milikmu. Dua titik itu artinya dari nama pertama ke nama kedua. `git diff main origin/main` menunjukkan baris yang berbeda. Di sini plus adalah baris yang akan kamu dapat. Kalau sudah cocok, `git merge origin/main` membawa commit-nya ke `main` milikmu.\n\nDi kode, Budi punya satu commit baru, `Add the address`. Isinya file address.txt dengan satu baris. Di gambar, `origin/main` satu commit lebih maju dari `main`.",
        },
        {
          title: "Baca commit Budi, lalu merge",
          prompt:
            "Budi push lagi, dan minta kamu membaca commit-nya dulu sebelum mengambilnya. Lihat apa yang baru di server, lalu bawa ke `main` milikmu sendiri",
          goal: [
            "Commit Budi sudah tidak ada di server. Tekan Mulai dari awal",
            "Commit Budi belum ada di salinanmu",
            "Commit Budi sudah ada di salinanmu, tapi belum ada di `main` milikmu",
          ],
          hints: [
            "Ambil dulu commit barunya tanpa mengubah main milikmu. Lalu lihat di gambar commit itu ada di mana",
            "Setelah git fetch, commit baru itu punya nama origin/main. Di langkah bacaan terakhir ada perintah untuk membacanya dan untuk menggabungkannya",
            "Ketik git fetch, lalu git diff main origin/main, lalu git merge origin/main",
          ],
        },
        {
          title: "Perintah mana yang mengubah filemu",
          question:
            "Kamu sedang menulis di tengah-tengah pekerjaan. Mana dari perintah ini yang bisa mengubah file di foldermu?",
          groups: ["Bisa mengubah", "Tidak mengubah"],
          items: [
            {
              text: "`git fetch`, untuk melihat apakah Budi push sesuatu",
              why: "Perintah ini cuma mengambil commit baru dan memindahkan origin/main. Branch dan foldermu sendiri tetap sama",
            },
            {
              text: "`git restore menu.txt`, karena kamu salah ketik",
              why: "File di foldermu ditimpa dengan versi dari staging area",
            },
            {
              text: "`git push`, dengan commit yang baru kamu buat",
              why: "Commit disalin dari laptopmu ke server, dan tidak ada yang masuk ke foldermu",
            },
            {
              text: "`git switch main`, untuk melihat sesuatu di sana",
              why: "Foldermu diisi file dari commit terakhir branch itu",
            },
            {
              text: "`git log origin/main`, untuk membaca catatan Budi",
              why: "Perintah ini cuma mencetak daftar commit",
            },
            {
              text: "`git merge origin/main`, setelah kamu membaca apa yang baru",
              why: "Branch-mu mendapat commit dari Budi, jadi versi file darinya masuk ke foldermu",
            },
          ],
          hint: "Apakah perintahnya menaruh versi lain dari sebuah file di foldermu, atau cuma membaca, mengambil, atau mengirim commit?",
        },
      ],
    },
    "look-then-join": {
      title: "Mengambil dan menggabungkan dengan git pull",
      summary:
        "Lihat apa yang dilakukan pull kalau kalian berdua punya commit baru",
      blocks: [
        {
          title: "git pull itu fetch lalu merge",
          body: "`git pull` melakukan dua hal: `git fetch`, lalu merge commit yang baru ke branch-mu. Sering kali memang itu yang kamu mau. Tapi merge-nya bisa berujung konflik. Dan kalau commit baru itu mengubah file yang juga sedang kamu ubah tapi belum di-commit, Git menolak. Jadi commit dulu sebelum pull.\n\nKalau kamu dan rekan setimmu sama-sama punya commit baru, Git berhenti dan bertanya cara menggabungkannya. `git pull --no-rebase` artinya pakai merge. Cara satunya adalah rebase, dan itu punya pelajaran sendiri.\n\nGambarnya menunjukkan keadaan itu: kamu dan Budi sama-sama membuat commit setelah commit yang sama. Kode di bawah menampilkan yang belum ada di `main` milikmu, yaitu alamat dari Budi.",
        },
        {
          title: "Push kalau orang lain sudah lebih dulu",
          prompt:
            "Kamu mau jam barumu ada di server, tapi sementara itu Budi sudah push sebuah commit. Kirim commit-mu ke sana juga, dan commit Budi harus tetap ada. Mulai dengan push biasa, dan baca jawaban Git",
          goal: [
            "Jam barumu belum ada di server",
            "Commit Budi hilang dari server. Tekan Mulai dari awal",
            "Budi tidak bisa pull lagi, karena server tidak lagi punya semua commit yang dia punya",
          ],
          hints: [
            "Git bilang di server ada pekerjaan yang belum kamu punya. Apa yang harus terjadi dulu sebelum kamu bisa push?",
            "Ambil commit-nya dan gabungkan dengan punyamu. Kalau Git bertanya cara menggabungkannya, jawabannya ada di langkah bacaan",
            "Ketik git pull --no-rebase, lalu git push lagi",
          ],
        },
        {
          title: "Dari mana commit tambahannya",
          question:
            "Setelah pull di soal sebelumnya, log-mu jadi seperti ini. Tidak ada yang mengetik `git commit` untuk commit paling atas. Dari mana asalnya?",
          options: [
            "Budi membuatnya waktu dia push alamatnya",
            "Dibuat oleh pull, karena harus menggabungkan dua commit",
            "Dibuat oleh server, karena ada dua orang yang push",
          ],
          why: "Kamu dan Budi sama-sama membuat commit setelah commit yang sama. Untuk menggabungkannya, merge di dalam pull butuh sebuah merge commit, dan posisinya setelah keduanya. Itu biasa, dan banyak tim membiarkannya begitu. Kalau kamu mengetik `git config pull.rebase false` satu kali, `git pull` biasa selalu menggabungkan dengan merge dan tidak bertanya lagi",
        },
        {
          title: "Pull waktu ada perubahan yang belum di-commit",
          prompt:
            "Kamu menambahkan `soup` ke menu dan belum commit. Budi mengubah harga tea di file yang sama, dan sudah push.\n\nBuat kedua perubahan itu ada di menu, dalam sebuah commit di `main` milikmu. Dengan `git commit -am` dan sebuah pesan, kamu men-stage dan commit sekaligus. Yang ikut adalah semua file berubah yang sudah dikenal Git, jadi file baru tidak ikut",
          goal: [
            "Commit Budi sudah tidak ada di server. Tekan Mulai dari awal",
            "Soup yang kamu tambahkan belum ada di commit di `main`",
            "`main` belum punya commit Budi",
            "Menu di `main` harus berisi tea 6, coffee 8, juice 6, water 2, dan soup 9, masing-masing satu kali",
          ],
          hints: [
            "Soup yang kamu tambahkan cuma ada di foldermu. Apa jadinya kalau Git menimpa menumu dengan menu dari Budi?",
            "Commit dulu perubahanmu sendiri. Setelah itu kamu dan Budi sama-sama punya commit baru, seperti di soal sebelumnya",
            "Ketik git commit -am dengan sebuah catatan, di mana huruf a juga men-stage file yang kamu ubah. Lalu ketik git pull --no-rebase",
          ],
        },
      ],
    },
    "ask-first": {
      title: "Minta orang lain membaca sebelum di-merge",
      summary: "Push sebuah branch, supaya rekan setimmu bisa mengeceknya dulu",
      blocks: [
        {
          title: "Pull request menunjukkan apa yang akan diubah sebuah branch",
          body: "Di kebanyakan tim kamu tidak push langsung ke `main`. Kamu push sebuah branch, dan rekan setimmu membacanya sebelum di-merge. Di GitHub itu terjadi di pull request: halaman yang menunjukkan apa yang akan diubah branch-mu, dan orang lain bisa berkomentar di sana. Itu bukan perintah Git. Kalau semua sudah setuju, seseorang menekan tombol merge di sana.\n\nServer belum kenal branch yang baru, jadi push pertama menyebutkan tujuannya: `git push -u origin` dan nama branch-nya. `-u` membuat Git mengingatnya. Setelah itu cukup `git push` biasa.\n\nDi kode, Git menjawab dengan `[new branch]`. Jadi `summer-hours` sekarang ada di server, dan `main` di sana tidak berubah.",
        },
        {
          title: "Push branch supaya Budi bisa membacanya",
          prompt:
            "Halamanmu tentang lowongan sudah jadi, di sebuah commit di branch `jobs`. Taruh branch itu di server, supaya Budi bisa membacanya. `main` di server harus tetap seperti sekarang",
          goal: [
            "Halamannya sudah ada di `main` di server, padahal belum ada yang sempat membacanya",
            "Belum ada branch `jobs` di server",
            "Branch `jobs` di server belum punya halamanmu",
          ],
          hints: [
            "Server belum kenal branch ini, jadi git push saja belum cukup jelas",
            "Ketik git push dan baca perintah yang disarankan Git. Di langkah bacaan ada perintah yang sama untuk branch lain",
            "Ketik git push -u origin jobs",
          ],
        },
        {
          title: "Ubah branch yang sedang dibaca",
          prompt:
            "Budi sudah membaca branch-mu `summer-hours`, dan bertanya jam buka hari Minggu. Tambahkan baris tentang `sunday` ke hours.txt, dan pastikan dia melihatnya di branch yang sama di server",
          goal: [
            "Belum ada baris tentang sunday di hours.txt",
            "Baris tentang sunday belum ada di commit di `summer-hours`",
            "Di server, branch-mu belum punya baris tentang sunday",
            "Jam musim panasmu hilang dari hours.txt, padahal cuma perlu tambah satu baris",
            "Barisnya sudah ada di `main` di server, padahal Budi belum setuju",
          ],
          hints: [
            "Pull request menunjukkan branch seperti yang ada di server. Jadi apa yang harus sampai ke server?",
            "Kamu tidak butuh branch baru. Satu commit lagi di branch yang sama sudah cukup, dan Git sudah tahu tujuan branch itu",
            "Tambahkan barisnya ke hours.txt, commit di summer-hours, lalu ketik git push",
          ],
        },
        {
          title: "Bereskan setelah di-merge",
          prompt:
            "Budi setuju. Server sudah menggabungkan `summer-hours` ke `main` dan menghapus branch itu di sana. Sekarang bereskan laptopmu: kamu ada di `main`, dengan commit yang sama seperti server, dan tanpa branch `summer-hours`",
          goal: [
            "Merge-nya sudah tidak ada di server. Tekan Mulai dari awal",
            "Kamu tidak ada di `main`",
            "Commit di `main` milikmu tidak sama dengan yang di `main` di server",
            "Kamu masih punya branch `summer-hours`",
          ],
          hints: [
            "Merge-nya terjadi di server. Apakah main milikmu sudah punya?",
            "Pindah dulu ke main dan ambil commit barunya. Setelah itu main sudah punya semua pekerjaanmu, dan branch-nya boleh dihapus Git",
            "Ketik git switch main, lalu git pull, lalu git branch -d summer-hours",
          ],
        },
        {
          title: "Kenapa Git tidak melihat merge-nya",
          question:
            "Branch-mu `jobs` punya dua commit. Budi menggabungkannya di situs dengan tombol `Squash and merge`. Kamu sudah pull, dan sekarang Git menolak menghapus branch-nya. Kenapa?",
          options: [
            "Sebagian pekerjaanmu belum ada di `main`, jadi harus digabungkan lagi",
            "`main` punya satu commit baru berisi pekerjaanmu, sedangkan Git mencari dua commit aslimu",
            "Branch-nya masih ada di server, jadi Git juga mempertahankan punyamu",
          ],
          why: "Squash memasukkan pekerjaan dari semua commit-mu ke satu commit baru. Jadi baris-barismu ada di `main`, tapi dua commit aslimu tidak, dan itu yang dicek `git branch -d`. Banyak tim menggabungkan dengan cara ini. Cek dulu apakah pekerjaanmu sudah ada di `main`. Setelah itu branch-nya bisa dihapus dengan `git branch -D jobs`, yang tidak mengecek apa pun",
        },
      ],
    },
    "undo-for-everybody": {
      title: "Membatalkan commit dengan revert atau reset",
      summary:
        "Pilih cara yang tepat, tergantung siapa saja yang sudah punya commit-nya",
      blocks: [
        {
          title: "Reset membuang commit, revert menambah commit",
          body: "Ada dua cara membatalkan commit. `git reset --hard HEAD~1` memundurkan branch-mu satu commit: `HEAD` adalah commit tempatmu berada, dan `~1` berarti satu sebelum itu. Filemu ikut mundur, jadi perubahan yang belum di-commit hilang. Cek `git status` dulu, dan lakukan ini cuma selama belum ada orang lain yang punya commit itu.\n\nKalau orang lain sudah punya, pakai `git revert` dengan nama pendeknya. Perintah ini menambah commit baru dengan perubahan kebalikannya. Kesalahannya tetap ada di log, dan semua orang mendapat pembatalannya lewat pull berikutnya.\n\nDi gambar ini, toples 2 adalah kesalahannya. Di kode, commit `064e889` membuat semua harga jadi setengahnya, dan Git menjawab dengan commit baru yang membatalkannya.",
        },
        {
          title: "Batalkan commit yang sudah dimiliki Budi",
          prompt:
            "Budi membuat semuanya setengah harga, dan ternyata itu ide buruk. Commit-nya sudah ada di server, dan setelah itu dia membuat satu commit lagi dengan alamatnya. Batalkan cuma setengah harganya, untuk semua orang. Alamatnya harus tetap",
          goal: [
            "Menu di commit terbarumu belum berisi harga yang lama: tea 5, coffee 8, juice 6, dan water 2",
            "Alamatnya hilang, padahal harus tetap",
            "Commit yang dimiliki Budi hilang dari `main` milikmu. Tekan Mulai dari awal",
            "Pembatalannya ada di laptopmu, tapi belum ada di server",
            "Budi tidak bisa pull lagi, karena server tidak lagi punya semua commit yang dia punya",
          ],
          hints: [
            "Budi juga punya commit ini. Cara mana yang pembatalannya sampai ke dia lewat pull?",
            "Ini bukan commit terbaru. Cari nama pendeknya di log, lalu tulis setelah perintahnya",
            "Ketik git revert dengan nama pendek dari Everything half price, lalu git push",
          ],
        },
        {
          title: "Revert atau reset",
          question: "Semua ini harus dibatalkan. Cara mana yang tepat?",
          groups: ["Revert", "Reset"],
          items: [
            {
              text: "Kemarin harga yang salah tayang, dan sejak itu tiga orang sudah pull",
              why: "Ketiga orang itu sudah punya commit-nya. Commit baru di atasnya sampai ke mereka lewat pull berikutnya",
            },
            {
              text: "Semenit yang lalu kamu commit sebuah percobaan yang gagal, cuma di laptopmu",
              why: "Belum ada orang lain yang punya commit ini, jadi boleh hilang tanpa merepotkan siapa pun",
            },
            {
              text: "Tiga commit-mu di `main` di server merusak menu, tapi belum ada yang mengeluh",
              why: "Bisa saja sudah ada yang pull tanpa bilang. Di branch bersama, anggap semua orang sudah punya commit-nya",
            },
            {
              text: "Commit bulan lalu merusak pencarian, dan setelahnya ada empat puluh commit yang bagus",
              why: "Kalau mundur ke sebelum itu, empat puluh yang bagus ikut hilang. Kebalikan dari satu commit membiarkan semuanya tetap ada",
            },
            {
              text: "Kamu tidak sengaja menggabungkan `main` ke branch-mu, dan merge commit-nya belum kamu push",
              why: "Merge commit itu cuma ada di salinanmu sendiri, dan belum ada apa-apa setelahnya",
            },
          ],
          hint: "Mungkinkah orang lain sudah punya commit ini? Dan apakah ada commit setelahnya yang harus tetap ada?",
        },
        {
          title: "Buang dua commit yang belum dimiliki orang lain",
          prompt:
            "Kamu mencoba sesuatu di dua commit terakhir, dan hasilnya tidak mau kamu pakai. Keduanya belum kamu push, jadi belum ada orang lain yang punya. Kembalikan `main` milikmu dan foldermu ke posisi server, tanpa dua commit itu di log",
          goal: [
            "Di log `main` masih ada dua commit-mu",
            "`main` tidak di commit yang sama dengan server",
            "`main` sudah benar, tapi foldermu masih berisi file dari dua commit itu",
            "Ada yang berubah di server, padahal harus tetap seperti tadi",
          ],
          hints: [
            "Cuma kamu yang punya commit ini, jadi kali ini boleh benar-benar hilang",
            "Harus mundur berapa commit sampai ke posisi server? Kamu bisa menghitungnya, atau memakai nama untuk posisi server",
            "Ketik git reset --hard HEAD~2, atau git reset --hard origin/main",
          ],
        },
        {
          title: "Apa yang dilakukan reset --hard pada perubahanmu",
          question:
            "Sudah dua jam kamu mengubah menu, tanpa commit. Lalu kamu sadar commit terakhirmu salah, dan mengetik `git reset --hard HEAD~1`. Apa yang terjadi dengan pekerjaan dua jam itu?",
          options: [
            "Tetap ada di foldermu, karena reset cuma mengubah commit",
            "Git bertanya dulu, karena pekerjaannya akan hilang",
            "Hilang, dan tidak ada salinan untuk mengembalikannya",
          ],
          why: "`--hard` menimpa filemu dengan yang lebih lama, dan tidak bertanya dulu. Pekerjaan dua jam itu belum pernah masuk commit, jadi Git tidak punya salinannya. Commit yang kamu buang masih bisa ditemukan, dan caranya ada di pelajaran nanti. Tanpa `--hard`, reset juga membuang commit dari branch-mu, tapi file di foldermu dibiarkan",
        },
      ],
    },
    "fix-the-last-one": {
      title: "Mengganti commit terakhir",
      summary:
        "Tambahkan yang terlupa, selama belum ada orang lain yang punya commit-nya",
      blocks: [
        {
          title:
            "git commit --amend mengganti commit terakhir dengan yang baru",
          body: "Kamu membuat commit, lalu sadar ada file yang ketinggalan. Commit itu masih bisa diganti. Stage filenya, lalu ketik `git commit --amend`. Git membuat commit baru berisi semua yang ada di commit terakhir, ditambah yang baru kamu stage. `--no-edit` mempertahankan catatannya.\n\nKelihatannya commit yang lama berubah, padahal commit tidak pernah berubah. Commit yang baru punya nama sendiri, dan branch-mu sekarang menunjuk ke sana. Yang lama tidak punya branch lagi. Jadi lakukan ini cuma selama belum ada orang lain yang punya commit lamanya.\n\nDi kode, yang ketinggalan adalah map.txt. Gambarnya menunjukkan hasilnya: commit baru ada di `main`, dan commit lama dengan catatan yang sama digambar putus-putus.",
        },
        {
          title: "Tambahkan file yang terlupa ke commit terakhir",
          prompt:
            "Kamu baru saja commit jobs.txt, halaman tentang lowongan. Kamu lupa pages.txt, daftar halamannya, dan tanpa itu tidak ada yang menemukan halaman barunya. Buat kedua file itu ada di satu commit, tepat setelah commit `Add the opening hours`. Kamu belum push apa pun",
          goal: [
            "pages.txt belum ada di commit",
            "jobs.txt hilang dari commit terbarumu",
            "Sekarang kedua file ada di dua commit yang berbeda, padahal harusnya di satu commit. Tekan Mulai dari awal",
            "Ada file lain yang hilang dari commit terbarumu",
            "Commit tanpa pages.txt sudah ada di server, jadi mungkin sudah ada orang lain yang punya. Tekan Mulai dari awal",
          ],
          hints: [
            "Belum ada orang lain yang punya commit terakhirmu. Jadi commit itu bisa diganti, dan kamu tidak butuh yang kedua",
            "File yang terlupa harus ada di staging area dulu, seperti untuk commit biasa",
            "Ketik git add pages.txt, lalu git commit --amend --no-edit",
          ],
        },
        {
          title: "Pindahkan commit ke branch sendiri",
          prompt:
            "Kamu commit halaman tentang teras, lalu sadar bahwa kamu sedang di `main`. Commit itu harusnya ada di branch baru bernama `terrace`, dan `main` harus kembali ke posisi server. Belum ada orang lain yang punya commit itu",
          goal: [
            "Belum ada branch bernama `terrace`",
            "Branch `terrace` tidak punya commit-mu tentang teras. Tekan Mulai dari awal",
            "`main` masih punya commit tentang teras",
            "`main` di server berubah, padahal harus tetap. Tekan Mulai dari awal",
            "`main` sudah benar, tapi terrace.txt masih ada di foldermu waktu kamu di `main`. File itu sudah aman di branch `terrace`",
          ],
          hints: [
            "Branch cuma nama yang menunjuk ke sebuah commit. Nama mana yang belum ada, dan nama mana yang menunjuk ke commit yang salah?",
            "Buat dulu branch barunya di posisimu sekarang, supaya tetap ada nama yang menuju ke commit itu. Setelah itu mundurkan main",
            "Ketik git branch terrace. Lalu, selama kamu di main, ketik git reset --hard HEAD~1",
          ],
        },
        {
          title: "Kenapa push ditolak setelah amend",
          question:
            "Kamu push sebuah commit di `summer-hours`. Setelah itu kamu amend commit-nya, dan sekarang kamu push lagi. Git menolak. Kenapa?",
          options: [
            "Server punya commit yang lama, dan punyamu sekarang commit yang berbeda",
            "Sementara itu ada orang lain yang push ke branch itu",
            "Commit tidak bisa di-push lagi setelah kamu amend",
          ],
          why: "Amend membuat commit baru, jadi branch-mu tidak lagi punya commit yang ada di server. Bagi server itu seperti dua orang yang sama-sama membuat commit setelah commit yang sama, dan yang lama tidak dibuang begitu saja. Git menyarankan pull, tapi itu malah menggabungkan versi lama dengan yang baru. Yang sebaiknya dilakukan ada di pelajaran tentang force push",
        },
      ],
    },
    "move-your-line": {
      title: "Memindahkan commit dengan rebase",
      summary:
        "Taruh branch-mu setelah commit terbaru di main, dalam satu garis lurus",
      blocks: [
        {
          title: "Rebase menyalin commit-mu ke tempat baru",
          body: "Selama kamu bekerja di sebuah branch, `main` mendapat commit baru. Merge menggabungkan keduanya dengan sebuah merge commit. Rebase caranya lain: setiap commit-mu disalin, dan salinannya ditaruh setelah commit terbaru di `main`. Jadi log-nya satu garis lurus, seolah kamu baru memulai branch itu hari ini.\n\nSalinannya adalah commit baru. Branch-mu menunjuk ke sana, dan yang lama tidak punya nama lagi. Jadi rebase cuma commit yang belum dimiliki orang lain. Kalau macet di tengah jalan, `git rebase --abort` mengembalikan semuanya.\n\nDi gambar dengan toples, A dan B adalah commit-mu, dan A' dan B' adalah salinannya. Daftar commit-nya menunjukkan hasilnya untuk `cakes`: commit yang lama digambar putus-putus.",
        },
        {
          title: "Rebase branch-mu ke atas main",
          prompt:
            "Kamu memulai branch `cakes` sebelum `main` punya jam buka yang baru. Taruh dua commit-mu setelah commit terbaru di `main`, dalam satu garis lurus tanpa merge commit. `main` sendiri harus tetap di tempatnya",
          goal: [
            "`main` pindah, padahal harus tetap. Tekan Mulai dari awal",
            "`cakes` belum punya jam buka yang baru",
            "Ada merge commit di `cakes`, padahal log-nya harus satu garis lurus",
            "Ada pekerjaanmu di halaman tentang kue yang hilang",
            "`main` di server berubah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Branch mana yang harus pindah, dan apakah kamu ada di sana? Nama setelah perintahnya adalah tujuannya",
            "Di gambar, dua commit milik cakes harus berakhir di atas commit terbaru di main",
            "Kamu sudah di cakes. Ketik git rebase main",
          ],
        },
        {
          title: "Selesaikan konflik waktu rebase",
          prompt:
            "Rebase branch-mu `prices` ke atas `main`. Keduanya mengubah harga tea, jadi Git berhenti dengan konflik. Harga tea harus 7, dan jam baru dari `main` tetap. Kali ini bagian di bawah HEAD berasal dari `main`, karena commit-mu ditaruh di atasnya. Log-nya harus satu garis lurus",
          goal: [
            "`prices` belum ada setelah commit terbaru di `main`",
            "Masih ada baris penanda di menu, dengan <<<<<<<, =======, atau >>>>>>>",
            "Menunya harus berisi tea 7, dan coffee, juice, dan water seperti tadi, masing-masing satu kali",
            "Menunya sudah benar, tapi rebase-nya belum selesai",
            "Menu di commit di `prices` tidak sama dengan yang ada di foldermu",
            "Sekarang `main` buka jam 9, dan hours.txt di `prices` harus begitu juga",
            "Log-nya harus satu garis lurus: satu commit milikmu, tepat setelah commit terbaru di `main`",
            "`main` pindah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Rebase membuat ulang commit-mu, dan di sini commit itu mengubah baris yang sama dengan main. Konflik di filenya diselesaikan dengan cara yang sama seperti waktu merge",
            "Betulkan menu.txt di bagian File, lalu stage. Setelah itu git status memberi tahu cara melanjutkannya, dan kali ini bukan git commit",
            "Ketik git rebase main, lalu betulkan menunya. Setelah itu ketik git add menu.txt dan git rebase --continue",
          ],
        },
        {
          title: "Kalau rekan setim punya commit yang lama",
          question:
            "Kamu dan Budi sama-sama bekerja di branch `cakes`, dan kalian berdua punya commit-nya. Kamu me-rebase branch itu, dan mengganti yang di server dengan punyamu. Lalu Budi mengetik `git pull --no-rebase`. Apa yang dia dapat?",
          options: [
            "Tidak ada yang baru, karena Git melihat itu pekerjaan yang sama",
            "Commit yang baru, menggantikan yang lama miliknya",
            "Commit yang baru di samping yang lama, jadi semua pekerjaan ada dua kali",
          ],
          why: "Bagi Git, salinannya adalah commit yang berbeda, walaupun isinya sama. Jadi pull menggabungkan salinanmu dengan commit lama milik Budi, dan di log semuanya ada dua kali. Itu juga bisa menimbulkan konflik yang aneh. Jadi jangan me-rebase commit yang sudah dimiliki orang lain. Kalau memang terpaksa, beri tahu mereka dulu",
        },
      ],
    },
    "push-over": {
      title: "Push tanpa membuang pekerjaan orang lain",
      summary: "Apa yang dilakukan force push, dan cara mengeceknya dulu",
      blocks: [
        {
          title: "Force push mengganti branch di server",
          body: "Setelah amend atau rebase, server menolak push biasa, karena server punya commit yang sudah tidak ada di branch-mu. `git push --force` tetap mengganti branch di server dengan punyamu. Kalau sementara itu ada orang lain yang push ke sana, commit mereka ikut hilang dari server.\n\n`git push --force-with-lease` mengecek itu dulu. Push-nya cuma jalan kalau posisi server masih sama seperti waktu fetch terakhirmu. Selalu pakai yang ini, dan cuma di branch yang tidak dikerjakan orang lain.\n\nDi kode, Budi push ke `summer-hours` setelah fetch terakhirmu. Jadi Git menjawab dengan `rejected` dan `stale info`, artinya yang kamu tahu tentang server sudah basi. Tidak ada yang berubah di server.",
        },
        {
          title: "Ganti commit di branch-mu sendiri",
          prompt:
            "Kamu meng-amend sebuah commit di `summer-hours` yang sudah ada di server. Tidak ada orang lain yang bekerja di branch ini, jadi di sana boleh kamu ganti. Bawa versi barunya ke server, dengan push yang mengecek dulu",
          goal: [
            "Server masih punya commit yang lama di `summer-hours`",
            "`main` di server berubah, padahal harus tetap",
          ],
          hints: [
            "Push biasa ditolak, karena server akan kehilangan commit yang lama. Di sini memang itu yang kamu mau",
            "Di langkah bacaan ada dua push yang mengganti branch. Pakai yang mengecek posisi server",
            "Ketik git push --force-with-lease",
          ],
        },
        {
          title: "Push kalau ada orang lain di branch-mu",
          prompt:
            "Kamu meng-amend commit-mu di `summer-hours`, jadi kafenya buka sampai jam 8, bukan jam 7. Kamu kira tidak ada orang lain di branch ini, ternyata ada. Ketik `git push --force-with-lease` dan baca jawabannya. Lalu bawa jam barumu ke server, dan semua pekerjaan orang itu di sana harus tetap ada",
          goal: [
            "Commit Budi hilang dari server. Tekan Mulai dari awal",
            "Di server, jam buka musim panasnya masih sampai jam 7",
            "hours.txt di server harus berisi jam barumu dan baris sunday dari Budi, masing-masing satu kali, dan tidak ada yang lain",
          ],
          hints: [
            "stale info artinya posisi server sudah pindah setelah fetch terakhirmu. Jadi fetch sekarang, dan lihat di gambar commit siapa yang ada di sana",
            "Cara paling gampang: pindahkan branch-mu ke posisi origin/summer-hours, lalu buat lagi perubahan kecilmu setelahnya. Setelah itu push biasa sudah cukup",
            "Ketik git fetch dan git reset --hard origin/summer-hours. Ubah hours.txt, lalu ketik git commit -am dengan sebuah catatan, dan git push",
          ],
        },
        {
          title: "Apa yang dibuang force push",
          question:
            "Budi push halaman tentang lowongan ke `main`. Semenit kemudian push-mu sendiri ditolak, jadi kamu mengetik `git push --force`. Di mana halaman Budi sekarang?",
          options: [
            "Di server bersama pekerjaanmu, karena push cuma menambah commit",
            "Sudah tidak ada di server, cuma ada di laptop Budi",
            "Tidak ada di mana-mana, karena di laptop Budi juga hilang",
          ],
          why: "Force push cuma mengubah server, jadi Budi masih punya commit-nya dan bisa mengembalikannya. Beri tahu dia secepatnya. Kalau dia mengetik `git pull --rebase`, Git mengira commit itu sengaja dibuang, dan membuangnya juga dari branch miliknya. Push-mu ditolak karena server punya commit yang belum kamu punya, jadi seharusnya waktu itu kamu pull dulu",
        },
        {
          title: "Kembalikan commit yang dibuang dari server",
          prompt:
            "Tadi pagi Sari push ke `main` dengan `--force`, dan sekarang commit Budi dengan alamatnya hilang dari server. Kemarin kamu sudah pull, jadi salinanmu masih punya. Buat server punya pekerjaan mereka berdua, dan jangan membuang apa pun",
          goal: [
            "Alamatnya masih belum ada di server. Kalau di `main` milikmu juga hilang, tekan Mulai dari awal",
            "Sekarang halaman Sari yang hilang dari server. Tekan Mulai dari awal",
            "Sari atau Budi tidak bisa pull lagi, karena server tidak lagi punya semua commit yang mereka punya. Tekan Mulai dari awal",
          ],
          hints: [
            "main milikmu punya alamatnya, dan server punya halaman Sari. Kedua commit itu sama-sama setelah commit yang sama, dan kamu sudah pernah menggabungkan yang seperti itu",
            "Gabungkan dulu keduanya di salinanmu sendiri, dan biarkan kedua commit-nya apa adanya. Setelah itu push biasa sudah cukup",
            "Ketik git pull --no-rebase, lalu git push",
          ],
        },
        {
          title: "Jawab rekan setim yang selalu memakai --force",
          question:
            "Seorang rekan setim bilang: kalau Git menolak push-ku, tinggal kutambah --force. Selalu berhasil. Apa yang kamu bilang, dan sebaiknya dia melakukan apa?",
          sample:
            "Berhasil dalam arti Git tidak menolak lagi. Tapi Git menolak karena ada alasannya: server punya commit yang belum kamu punya, kemungkinan besar dari orang lain. Dengan --force, versimu menggantikan yang ada di server, dan commit orang itu tidak ada lagi di sana. Ambil dulu pekerjaannya dengan git pull, lalu gabungkan dengan punyamu. Setelah itu push biasa akan diterima. Push seperti itu cuma boleh di branch yang tidak dikerjakan orang lain, setelah amend atau rebase. Itu pun pakai --force-with-lease, karena yang itu mengecek dulu apakah posisi server masih seperti yang terakhir kamu lihat.",
        },
      ],
    },
    "hard-to-lose": {
      title: "Menemukan commit yang hilang dengan reflog",
      summary:
        "Kembalikan branch yang terhapus, atau batalkan reset yang salah",
      blocks: [
        {
          title: "Reflog mencatat setiap commit yang pernah kamu datangi",
          body: "Kalau kamu menghapus sebuah branch, atau reset-mu mundur terlalu jauh, commit-nya tidak langsung dihapus. Git menyimpannya kira-kira sebulan. Cuma tidak ada branch yang menuju ke sana, jadi tidak muncul di `git log`.\n\n`git reflog` menampilkan setiap commit yang pernah kamu datangi di salinan ini, yang terbaru di atas. Setiap baris diawali nama pendek sebuah commit, dan diakhiri dengan apa yang kamu lakukan di sana. Dengan nama itu branch-nya bisa dibuat lagi: `git branch catering`, lalu nama itu di belakangnya.\n\nDi gambar pertama, buku yang terbuka adalah reflog. Di kode, baris dengan `commit: Add a page about catering` adalah yang hilang, yaitu `992e12f`. Perubahan yang belum pernah di-commit tidak ada di reflog.",
        },
        {
          title: "Kembalikan branch yang terhapus",
          prompt:
            "Kamu membereskan branch-mu dan tidak sengaja menghapus `catering`, padahal isinya kerja dua hari. Kembalikan branch-nya, dengan semua yang ada di dalamnya",
          goal: [
            "Belum ada branch `catering`",
            "Branch `catering` sudah ada, tapi menunjuk ke commit yang salah",
            "`main` ikut berubah, padahal harus tetap",
            "`main` di server berubah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Commit-nya masih ada, dan di gambar digambar putus-putus. Kamu butuh nama pendek yang terbaru",
            "Di reflog, cari baris waktu kamu menyelesaikan halaman kateringnya. Baris itu diawali nama commit-nya",
            "Ketik git reflog, lalu git branch catering dengan nama pendek commit yang menyelesaikan halamannya",
          ],
        },
        {
          title: "Kembali setelah reset yang terlalu jauh",
          prompt:
            "Commit terakhirmu membuat satu harga untuk semuanya di menu, dan kamu cuma mau membuang yang itu. Tapi reset-mu membuang tiga commit. Dua yang lain, dengan alamat dan halaman lowongan, sebenarnya bagus. Kembalikan `main` ke posisi yang punya dua commit itu, tapi tanpa yang buruk",
          goal: [
            "`main` belum punya alamat dan halaman lowongannya",
            "Commit dengan satu harga untuk semuanya ikut kembali",
            "`main` sudah benar, tapi file di foldermu berbeda",
            "`main` di server berubah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Di reflog ada setiap commit yang pernah kamu datangi, termasuk commit bagus terakhir sebelum yang buruk",
            "Baris mana yang bilang kamu commit halaman lowongan? Di situlah main harus berada, dan git reset juga menerima nama pendek",
            "Ketik git reset --hard dengan nama pendek commit tentang halaman lowongan",
          ],
        },
        {
          title: "Cari baris dari sebelum rebase",
          question:
            "Kamu me-rebase `cakes`, dan ada yang salah. Kamu mau branch-nya kembali seperti tepat sebelum rebase. Nama seperti `HEAD@{4}` di reflog juga bisa dipakai sebagai nama commit. Kamu kembali ke yang mana?",
          options: ["Ke HEAD@{0}", "Ke HEAD@{3}", "Ke HEAD@{4}"],
          why: "Baris terbaru ada paling atas. Di `HEAD@{3}` tertulis `rebase (start)`, dan di situ kamu sudah berada di commit milik `main`. Baris di bawahnya, `HEAD@{4}`, tepat sebelum itu: kamu baru saja pindah ke `cakes`, dan isinya masih commit lamamu. `git reset --hard HEAD@{4}` mengembalikan branch-nya ke sana. `HEAD@{0}` adalah posisimu sekarang, setelah rebase",
        },
        {
          title: "Kapan reflog bisa membantu",
          question:
            "Di setiap kejadian ini ada yang hilang. Bisakah reflog di laptopmu membantu mengembalikannya?",
          groups: ["Bisa membantu", "Tidak membantu"],
          items: [
            {
              text: "Kamu meng-amend sebuah commit dan mau versi lamanya kembali",
              why: "Commit yang lama masih ada, cuma tidak punya branch. Namanya ada di baris sebelum amend",
            },
            {
              text: "Kamu mengetik `git reset --hard`, dan kerja sejam yang belum pernah di-commit hilang",
              why: "Daftarnya cuma berisi commit, dan perubahan ini belum pernah masuk commit",
            },
            {
              text: "Laptopmu dicuri bersama commit yang belum di-push, dan kamu clone proyeknya di laptop baru",
              why: "Clone mengambil commit dari server, dan memulai daftarnya sendiri. Yang cuma ada di laptop lama tidak ada di keduanya",
            },
            {
              text: "Rebase-mu berantakan, karena di setiap konflik kamu menyimpan baris yang salah",
              why: "Rebase membuat salinan, jadi commit-mu dari sebelum rebase masih ada",
            },
            {
              text: "Kamu membuat commit waktu tidak ada di branch mana pun, lalu pindah ke `main`",
              why: "Kamu sempat berada di commit itu, jadi ada baris dengan namanya",
            },
          ],
          hint: "Apakah pernah masuk ke sebuah commit, dan apakah itu di salinan proyek yang ini?",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Membatalkan harga yang salah",
      summary:
        "Betulkan situsnya, sementara rekan setimmu punya commit yang sama",
      blocks: [
        {
          title: "Apa yang salah tadi malam",
          body: "Tadi malam Budi push tiga commit ke `main`: harga baru, teras, dan alamat. Harganya salah. Pagi ini harga tea di situs 50, dan pelanggan pergi. Pemilik mau harga lamanya kembali sekarang juga.\n\nBudi ada di kereta. Di laptopnya ada satu commit lagi yang belum dia push. Kamu punya semua yang ada di server.\n\nDi checkpoint ini kamu membatalkan harga yang salah tanpa merusak salinan Budi. Setelah itu kamu menyiapkan harga baru yang bisa dia baca dulu, dan mengembalikan branch yang tidak sengaja kamu hapus. Di akhir, kamu menjelaskan ke pemilik apa yang kamu lakukan.",
        },
        {
          title: "Kembalikan harga lama di server",
          prompt:
            "Batalkan cuma commit dengan harga barunya, di server juga. Teras dan alamatnya harus tetap. Budi akan pull di kereta, sementara dia masih punya commit sendiri, dan setelah itu dia juga harus punya harga lamanya",
          goal: [
            "Menu di `main` milik server belum yang lama: tea 5, coffee 8, juice 6, dan water 2",
            "Teras atau alamatnya ikut hilang dari server",
            "Commit yang dimiliki Budi hilang dari server. Kalau dia pull dan push, harga yang salah kembali lagi",
            "Pull Budi tidak jalan lagi, atau setelahnya dia belum punya harga lama",
          ],
          hints: [
            "Budi juga punya commit ini, dan ada dua yang bagus setelah yang salah",
            "Buat commit yang isinya kebalikan dari yang salah, lalu kirim ke server",
            "Ketik git revert dengan nama pendek commit tentang harga baru, lalu git push",
          ],
        },
        {
          title: "Siapkan harga baru supaya dibaca Budi",
          prompt:
            "Ternyata ada satu harga yang memang harus naik: tea jadi 6. Kali ini Budi membaca perubahannya sebelum pelanggan melihatnya. Buat commit di branch baru bernama `prices`, taruh branch itu di server, dan biarkan `main` seperti sekarang",
          goal: [
            "Harga barunya sudah ada di `main` di server, padahal Budi belum sempat membacanya. Tekan Mulai dari awal",
            "Belum ada branch `prices` di server",
            "Di server, harga tea di branch `prices` belum 6",
            "Ada hal lain yang ikut berubah, padahal cuma harga tea yang harus berubah",
            "`main` milikmu sendiri ikut punya harga barunya, padahal harus sama dengan posisi server",
          ],
          hints: [
            "Apa yang harus lebih dulu, branch atau commit?",
            "Push pertama sebuah branch baru harus menyebutkan tujuannya",
            "Ketik git switch -c prices, ubah menunya, lalu commit. Setelah itu ketik git push -u origin prices",
          ],
        },
        {
          title: "Kembalikan branch yang kamu hapus",
          prompt:
            "Karena terburu-buru, kamu menghapus branch `music`, padahal isinya acara untuk nanti malam. Kembalikan branch itu. Lalu taruh setelah commit terbaru di `main`, dalam satu garis lurus, supaya gampang dibaca Budi. `main` sendiri harus tetap di tempatnya",
          goal: [
            "Belum ada branch `music`",
            "Branch `music` tidak punya acara untuk nanti malam",
            "`music` belum punya commit terbaru dari `main`",
            "Ada merge commit di `music`, padahal log-nya harus satu garis lurus",
            "`main` berubah, padahal harus tetap",
            "`main` di server berubah, padahal harus tetap. Tekan Mulai dari awal",
          ],
          hints: [
            "Cari dulu commit yang hilang, lalu buat lagi branch-nya di sana, dan setelah itu pindahkan",
            "Di reflog ada nama pendek commit yang berisi acaranya. Untuk memindahkan branch-nya, kamu harus ada di sana",
            "Ketik git reflog, dan git branch music dengan nama itu. Lalu ketik git switch music dan git rebase main",
          ],
        },
        {
          title: "Jelaskan kenapa commit yang salah masih ada",
          question:
            "Pemilik melihat log dan bertanya: kenapa commit dengan harga yang salah masih ada? Tidak bisa langsung dihapus dari server? Jelaskan apa yang kamu lakukan dan kenapa.",
          sample:
            "Aku membuat commit baru yang melakukan persis kebalikan dari yang salah, jadi situsnya punya harga lama lagi. Commit yang salah masih ada di log, tapi sudah tidak berpengaruh apa-apa. Sebenarnya bisa saja kubuang dari server, tapi Budi sudah punya di laptopnya, dan dia sudah membuat commit lagi setelahnya. Salinannya jadi tidak cocok dengan server, dan dengan push berikutnya harga yang salah bisa kembali lagi. Dengan cara ini dia tinggal pull dan mendapat perbaikannya. Dan sebulan lagi kita masih bisa melihat apa yang terjadi.",
        },
      ],
    },
  },
}
