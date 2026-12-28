import type { LessonTexts } from "@/lessons/all"
import type { basic as english } from "@/lessons/paths/system-design-basic"

type Slug = (typeof english)["lessons"][number]["slug"]

export const basic: Pick<
  LessonTexts["paths"]["system-design"]["lessons"],
  Slug
> = {
  "who-keeps-what": {
    title: "HP, server, dan database",
    summary: "Lihat tugas setiap bagian aplikasi, dan apa yang disimpannya",
    blocks: [
      {
        title: "Aplikasi bersama punya tiga bagian",
        body: "Loket adalah aplikasi sebuah pasar malam. Pengunjung memakainya untuk membeli tiket dan membagikan foto. Aplikasi yang dipakai bersama butuh tiga bagian. HP menampilkan aplikasinya untuk satu orang. Server adalah program di komputer milik pasar malam, yang menjawab request dari semua HP. Database menyimpan yang harus tetap ada, seperti tiket dan foto.\n\nFoto yang cuma ada di HP Ana tidak bisa dilihat Budi. HP Ana harus mengirimnya dulu ke server, lalu server menyimpannya di database. Waktu Budi membuka aplikasinya, HP-nya meminta foto itu ke server.\n\nDi gambar ini, kelinci adalah pengunjung, petugas di loket adalah server, dan buku besar adalah database.",
      },
      {
        title: "Tentukan apa yang masuk database",
        question:
          "Di mana Loket menyimpan masing-masing: cuma di HP, atau di database?",
        groups: ["Cuma di HP", "Di database"],
        items: [
          {
            text: "Tiket yang sudah dibayar Budi",
            why: "Besok bisa saja dia membukanya di HP lain, dan pintu masuk harus bisa mengeceknya",
          },
          {
            text: "Sejauh mana Ana sudah scroll ke bawah",
            why: "Tidak ada orang lain yang perlu tahu, dan tidak masalah kalau hilang",
          },
          {
            text: "Komentar yang masih diketik Ana",
            why: "Belum dikirim, jadi belum ada orang lain yang bisa membacanya",
          },
          {
            text: "Berapa kursi yang tersisa di pertunjukan sulap",
            why: "Semua orang harus melihat angka yang sama, jadi harus berasal dari satu tempat",
          },
          {
            text: "Foto yang baru diambil Ana, sebelum diunggah",
            why: "Sebelum diunggah salinannya cuma satu, yaitu yang baru saja dia buat",
          },
          {
            text: "Komentar yang dikirim Budi semenit lalu",
            why: "Sudah dikirim, dan orang lain mau membacanya",
          },
        ],
        hint: "Apakah jadi masalah kalau informasi ini hilang bersama HP-nya?",
      },
      {
        title: "Kenapa HP tidak langsung ke database",
        question:
          "Budi menekan Beli. HP-nya mengirim request ke server, dan server yang memakai database. Kenapa HP-nya tidak menulis langsung ke database?",
        options: [
          "Lebih cepat begini, karena server lebih dekat dengannya",
          "HP tidak bisa terhubung ke database",
          "Budi bisa mengubah apa yang dikirim HP-nya",
        ],
        why: "Pemilik HP bisa mengubah apa pun di dalamnya, termasuk yang dikirimkannya. Jadi HP yang menulis langsung ke database bisa menyimpan tiket dengan harga 0. Servernya kamu yang pegang, jadi di situlah harga dan kursinya dicek. HP sebenarnya bisa terhubung ke database, tapi jangan diizinkan",
      },
      {
        title: "Yang hilang waktu server mulai ulang",
        question:
          "Server mati mendadak, dan semenit kemudian jalan lagi. Databasenya jalan terus. Apa yang hilang?",
        options: [
          "Semua tiket yang terjual hari ini",
          "Semua yang cuma ada di memori server itu sendiri",
          "Tidak ada, karena database tetap jalan",
        ],
        why: "Program kehilangan variabelnya waktu berhenti. Tiketnya aman, karena ada di database. Itu sebabnya server harus menyimpan tiket di database dulu, baru memberi tahu pembeli kalau pembeliannya berhasil",
      },
      {
        title: "Simpan jumlah kursi di variabel",
        question:
          "Seorang rekan setim mau lebih jarang bertanya ke database, jadi jumlah kursi kosong disimpan di variabel di server. Di laptopnya berhasil. Apa yang salah waktu dipakai di pasar malam?",
        options: [
          "Angkanya salah setelah server mulai ulang, atau kalau ada server kedua",
          "Pengunjung bisa mengubah angkanya di HP mereka",
          "Angkanya makin lama makin banyak memakan memori",
        ],
        why: "Setelah mulai ulang, variabelnya kembali ke nilai awal. Dan kalau ada dua server, masing-masing punya variabel sendiri, jadi keduanya bisa menjual kursi terakhir. Angka yang harus sama untuk semua orang tempatnya di satu tempat, yaitu database. Mengecek kursi dan mengambilnya juga harus jadi satu langkah di situ, dan level Menengah menjelaskan caranya",
      },
    ],
  },
  "how-many-a-second": {
    title: "Request per detik",
    summary:
      "Ubah jumlah pengunjung jadi jumlah request yang harus dijawab server",
    blocks: [
      {
        title: "Hitung request per detik",
        table: {
          caption:
            "Rata-rata request per detik, kalau sehari dianggap 100.000 detik",
          head: ["Request sehari", "Request per detik"],
          rows: [
            ["100.000", "sekitar 1"],
            ["10.000.000", "sekitar 100"],
            ["1.000.000.000", "sekitar 10.000"],
          ],
        },
        body: "Loket punya 10.000 pengunjung sehari, dan masing-masing membuka 10 halaman. Setiap halaman itu satu request ke server. Untuk tahu apakah itu banyak, hitung berapa request yang datang dalam satu detik, karena kemampuan server juga diukur begitu.\n\n10.000 × 10 = 100.000 request sehari. Sehari ada 86.400 detik, dan itu boleh dibulatkan jadi 100.000. Jadi sekitar 1 request per detik. Satu server sering sanggup seratus atau lebih, jadi ini sepi sekali.\n\nAngka kasar sudah cukup. Kamu cuma mau tahu harus siap untuk 1, 100, atau 10.000 request per detik.",
      },
      {
        title: "Ubah pengunjung per hari jadi request per detik",
        prompt:
          "Tulis isi `perSecond`. Dalam sehari ada `people` pengunjung, dan masing-masing membuka `pages` halaman. Setiap halaman itu satu request. Kembalikan rata-rata jumlah request dalam satu detik. Pakai jumlah detik yang tepat dalam sehari, yaitu 86.400. `/` untuk membagi",
        cases: ["yang datang lebih banyak", "sedang sepi sekali"],
        hints: [
          "Hitung dulu berapa request yang datang dalam sehari penuh",
          "Kalikan jumlah orangnya dengan jumlah halaman yang dibuka masing-masing. Request itu tersebar di semua detik dalam sehari",
          "Return people dikali pages, dibagi 86400",
        ],
      },
      {
        title: "Siapkan untuk jam yang paling ramai",
        question:
          "Pasar malam yang lebih besar dapat 864.000 request sehari, jadi rata-rata 10 per detik. Tapi separuhnya datang antara jam 7 dan 8 malam. Aplikasinya harus siap untuk berapa request per detik?",
        options: [
          "10 per detik, karena itu rata-ratanya",
          "Sekitar 20 per detik, dua kali rata-rata supaya aman",
          "Paling sedikit 120 per detik",
        ],
        why: "Separuh dari 864.000 itu 432.000 request, dan semuanya datang dalam satu jam, yaitu 3.600 detik. 432.000 / 3.600 = 120 per detik, dua belas kali rata-ratanya. Di jam itu bahkan ada menit yang lebih ramai lagi. Kalau kamu menyiapkannya untuk rata-rata, aplikasinya gagal tepat waktu paling banyak dipakai",
      },
      {
        title: "Hitung saat yang paling ramai",
        prompt:
          "Tiket mulai dijual jam 10:00. Ada `buyers` pembeli, dan masing-masing mengirim `clicks` request. Sebagian request itu datang di `seconds` detik pertama. Bagian itu adalah `share`, jadi 0,5 berarti separuhnya. Tulis isi `busiest`: kembalikan rata-rata request per detik di detik-detik pertama itu",
        cases: [
          "request-nya datang lebih tersebar",
          "semua request datang dalam satu detik",
        ],
        hints: [
          "Di sini yang penting cuma detik-detik pertama. Berapa request yang datang di waktu itu?",
          "Buyers dikali clicks itu semua request-nya. Yang datang di detik-detik pertama cuma sebagian, sebesar share",
          "Return buyers dikali clicks dikali share, dibagi seconds",
        ],
      },
      {
        title: "Pilih jumlah server untuk malam ini",
        prompt:
          "Malam ini, waktu paling ramai datang 150 orang per detik. Masing-masing membuka satu halaman, dan satu server sanggup 100 request per detik. Tekan tombolnya untuk melihat yang terjadi dengan satu server. Lalu ubah desainnya sampai semua target tercapai. Kalau servernya lebih dari satu, kamu juga dapat load balancer, yaitu bagian yang mengarahkan setiap request ke salah satu server. Di sini namanya balancer saja",
        hints: [
          "Berapa request per detik yang sanggup dikerjakan semua servermu bersama, dan berapa yang datang waktu paling ramai?",
          "Setiap server tambahan sanggup 100 lagi per detik. Tapi masing-masing juga harus dibayar dan dirawat, jadi jangan tambah lebih dari yang dibutuhkan",
          "Cari jumlah server paling sedikit yang bersama-sama sanggup minimal 150 per detik. Balancer dan database juga dihitung sebagai bagian",
        ],
      },
    ],
  },
  "how-much-it-keeps": {
    title: "Memperkirakan penyimpanan",
    summary:
      "Hitung berapa tempat yang dibutuhkan datamu, dan di mana menyimpannya",
    blocks: [
      {
        title: "Foto butuh tempat jauh lebih banyak dari teks",
        table: {
          caption: "Ukuran kasar, dan berapa banyak yang muat di 1 GB",
          head: ["Yang disimpan", "Ukuran satunya", "Jumlah di 1 GB"],
          rows: [
            ["Tiket, sebaris teks", "200 byte", "5.000.000"],
            ["Foto dari HP", "3 MB", "sekitar 330"],
            ["Video pendek", "10 MB", "100"],
          ],
        },
        body: "Request selesai dalam sekejap, tapi data yang disimpan orang tetap ada, dan bertambah setiap hari. Jadi perkirakan juga tempat yang dibutuhkan: seberapa besar satu data, dan berapa yang masuk setiap hari?\n\nUkurannya naik per seribu. 1.000 byte itu 1 KB, 1.000 KB itu 1 MB, 1.000 MB itu 1 GB, dan 1.000 GB itu 1 TB. Satu huruf teks biasa kira-kira 1 byte.\n\nSatu tiket di database adalah sebaris teks, sekitar 200 byte. Satu foto dari HP sekitar 3 MB, jadi 3.000.000 byte. Itu sama dengan 15.000 tiket. Tabel ini menunjukkan berapa banyak yang muat di 1 GB.",
      },
      {
        title: "Hitung foto selama satu tahun",
        prompt:
          "Setiap hari pengunjung menambah `photos` foto, dan setiap foto besarnya `mb` MB. Tulis isi `gbAYear`: kembalikan berapa GB yang dibutuhkan untuk semua foto selama satu tahun. Setahun dihitung 365 hari",
        cases: ["fotonya lebih kecil", "fotonya sepuluh kali lebih banyak"],
        hints: [
          "Mulai dari satu hari. Berapa MB foto yang masuk?",
          "Setahun ada 365 hari seperti itu. Setelah itu ubah MB jadi GB: ada berapa MB dalam 1 GB?",
          "Return photos dikali mb dikali 365, dibagi 1000",
        ],
      },
      {
        title: "Cari tahu apa yang memenuhi disk 500 GB",
        question:
          "Sebuah server punya disk 500 GB. Perkirakan berapa tempat yang dibutuhkan masing-masing dalam setahun. Apakah disknya jadi penuh?",
        groups: ["Cepat penuh", "Tetap kecil"],
        items: [
          {
            text: "Semua tiket sepuluh tahun terakhir, 5.000 sehari, masing-masing 200 byte",
            why: "Itu sekitar 18 juta tiket berisi 200 byte, jadi kurang dari 4 GB, bahkan tidak sampai 1% dari disknya",
          },
          {
            text: "Video 10 MB dari setiap pengunjung, dengan 10.000 pengunjung sehari",
            why: "10.000 × 10 MB itu 100 GB setiap hari, jadi setelah 5 hari sudah tidak ada tempat",
          },
          {
            text: "Nama dan alamat email dari 500.000 pengunjung",
            why: "Kalau masing-masing sekitar 100 byte, itu 50 MB, sama dengan 17 foto",
          },
          {
            text: "Sebaris 200 byte untuk setiap request, 100 request per detik, dan tidak ada yang dihapus",
            why: "Baris-baris seperti ini namanya log. Sehari ada 8,6 juta, dan dalam setahun jadi lebih dari 600 GB",
          },
          {
            text: "Satu foto menu dari masing-masing 200 lapak makanan",
            why: "200 × 3 MB cuma 600 MB, dan tidak ada foto baru yang masuk setiap hari",
          },
        ],
        hint: "Kalikan ukuran satu data dengan jumlah yang masuk sehari, lalu dengan 365",
      },
      {
        title: "Di mana menyimpan fotonya",
        question:
          "Loket menyimpan fotonya di database, bersama tiketnya. Sekarang database itu 2 TB, dan membuat salinannya butuh semalaman. Tiketnya cuma 1 GB dari itu. Apa yang paling membantu?",
        options: [
          "Tambah server kedua, supaya tempat untuk fotonya lebih banyak",
          "Simpan fotonya di layanan khusus untuk file, dan di database cukup alamatnya",
          "Hapus tiket lama setiap malam, karena itu yang terus menumpuk",
        ],
        why: "Database dibuat untuk fakta kecil yang dicari dan diubah, sedangkan foto adalah file besar yang tidak pernah berubah. Layanan untuk file namanya penyimpanan file (file storage). Harganya jauh lebih murah per GB, dan semua server bisa mengaksesnya, beda dengan folder di satu server. Baris di database cukup menyimpan alamat fotonya, jadi databasenya kembali ke sekitar 1 GB",
      },
      {
        title: "Cari tahu kenapa halaman foto lambat",
        question:
          "Sebuah halaman menampilkan 20 foto, masing-masing 3 MB. Kerja servernya sedikit dan penyimpanannya cukup, tapi pengunjung yang pakai HP bilang halamannya lambat. Angka mana yang menjelaskannya, dan apa yang kamu lakukan?",
        options: [
          "Setiap pengunjung mengunduh 60 MB, jadi simpan juga salinan kecil dari setiap foto dan tampilkan itu",
          "Ada 2 TB di penyimpanan, jadi beli disk yang lebih besar",
          "Request per detiknya terlalu banyak, jadi tambah server",
        ],
        why: "20 × 3 MB = 60 MB, dan HP butuh waktu lama untuk mengunduhnya, secepat apa pun servernya. Dengan salinan kecil 100 KB, halaman yang sama jadi 20 × 100 KB = 2 MB, jadi 30 kali lebih kecil. Penyimpanan dan servernya bukan masalahnya, jadi menambah itu tidak mengubah apa-apa",
      },
    ],
  },
  "when-the-line-grows": {
    title: "Request lebih banyak dari kemampuan server",
    summary:
      "Lihat kenapa server yang kerjanya sedikit kebanyakan jadi makin lambat",
    blocks: [
      {
        title: "Server yang kebanyakan request jadi makin lambat",
        body: "Seorang petugas sanggup melayani 100 pengunjung per menit, dan yang datang 110. Kelihatannya semua orang cuma menunggu sedikit lebih lama. Tapi 10 orang yang belum dilayani tetap di antrean, dan menit berikutnya bertambah 10 lagi. Setelah 10 menit ada 100 orang yang menunggu, dan setelah 30 menit ada 300. Jadi waktu tunggunya tidak tetap, tapi makin lama setiap menit.\n\nServer juga begitu. Request yang belum bisa dikerjakan menunggu di antrean (queue). Selama yang masuk lebih banyak dari yang selesai, antreannya terus memanjang, sampai orang menyerah dan pergi.\n\nDi gambar ini, petugasnya adalah server dan kelincinya adalah request. Papannya menunjukkan berapa yang datang dan berapa yang dilayani.",
      },
      {
        title: "Hitung berapa request yang menunggu",
        prompt:
          "Setiap detik masuk `come` request, dan server sanggup menyelesaikan `done` request. Tulis isi `waiting`: kembalikan berapa request yang ada di antrean setelah `seconds` detik. Antreannya mulai dari kosong. Kalau server sanggup menyelesaikan sebanyak yang masuk, atau lebih, jawabannya 0",
        cases: ["yang datang dua kali lebih banyak"],
        hints: [
          "Lihat satu detik dulu. Berapa request yang masuk, dan berapa yang selesai?",
          "Setiap detik antreannya bertambah come - done. Itu cuma benar kalau come lebih besar",
          "Kalau come kurang dari atau sama dengan done, return 0. Setelah itu, return come dikurangi done, dikali seconds",
        ],
      },
      {
        title: "Berapa lama sampai antreannya habis",
        question:
          "Ada 600 request di antrean, dan ramainya sudah lewat. Mulai sekarang masuk 90 request per detik, dan server sanggup 100. Berapa lama sampai antreannya kosong?",
        options: [
          "Langsung kosong, karena 90 kurang dari 100",
          "Sekitar 6 detik, karena 600 / 100 = 6",
          "Sekitar semenit",
        ],
        why: "Request baru tetap masuk. Dari 100 yang sanggup dikerjakan setiap detik, 90 dipakai untuk yang baru, jadi cuma tersisa 10 untuk antreannya. 600 / 10 = 60 detik. Jadi kalau servernya hampir penuh, orang masih harus menunggu lama setelah ramainya lewat",
      },
      {
        title: "Jaga antreannya tetap pendek waktu kembang api",
        prompt:
          "Waktu kembang api, 260 orang datang per detik selama 25 detik, dan satu server sanggup 100 request per detik. Dengan dua server semua orang akhirnya dapat jawaban, tapi banyak yang menunggu lama. Ubah desainnya sampai semua target tercapai. Salah satu targetnya: tidak ada bagian yang lebih dari 80% sibuk, supaya masih ada ruang untuk malam yang lebih ramai",
        hints: [
          "Antreannya cuma bertambah selama request yang masuk lebih banyak dari kemampuan semua servermu",
          "Dua server sanggup 200 per detik dan yang masuk 260, jadi antreannya bertambah 60 setiap detik",
          "Tiga server sanggup 300 per detik, tapi jadinya sekitar 90% sibuk. Bandingkan dengan targetnya",
        ],
      },
      {
        title: "Apakah server yang 95% sibuk itu bagus",
        question:
          'Waktu paling ramai, servernya 95% sibuk, dan kebanyakan orang tetap dapat jawaban dengan cepat. "Sempurna," kata bos, "kita tidak membayar apa pun yang tidak terpakai." Apa jawabanmu?',
        options: [
          "Betul, server yang tidak penuh itu buang-buang uang",
          "Kalau orangnya bertambah 10%, antreannya mulai memanjang, jadi sisakan ruang",
          "Salah, karena server yang lebih dari 50% sibuk sebentar lagi mati",
        ],
        why: "Kerja yang bertambah 10% jadi 95 × 1,1 = 104,5%, lebih dari kemampuan servernya, dan antreannya mulai memanjang. Orang juga datang bergerombol, jadi waktu tunggunya biasanya sudah naik jauh sebelum 100%. Berapa ruang yang dibutuhkan tergantung pada secepat apa kamu bisa menambah server, dan seberapa rugi kalau orang pergi",
      },
    ],
  },
  "the-slowest-part": {
    title: "Bottleneck",
    summary: "Temukan bagian yang menahan semuanya, sebelum menambah server",
    blocks: [
      {
        title:
          "Bagian yang penuh duluan menentukan berapa orang yang bisa dilayani",
        body: "Sebuah request melewati beberapa bagian: server, dan biasanya database juga. Kalau satu bagian sudah penuh, artinya tidak sanggup menerima lebih banyak lagi, seluruh aplikasinya ikut tertahan di situ. Bagian itu namanya bottleneck. Menambah bagian yang lain tidak membantu.\n\nMisalnya, empat server bersama-sama sanggup 400 request per detik. Tapi semuanya memakai satu database, dan itu cuma sanggup 250 request per detik. Jadi seluruh aplikasinya cuma sanggup 250, walau servernya jadi delapan.\n\nDi gambar ini, jendela loketnya adalah server, dan kura-kura dengan buku besar adalah database. Pasar malam membuka tiga jendela lagi, tapi sekarang semua petugas menunggu kura-kura yang sama. Yang membantu adalah mengurangi pertanyaan ke database untuk setiap pengunjung.",
      },
      {
        title: "Cari bottleneck di daftar bagian",
        prompt:
          "Setiap request melewati semua `parts`. Setiap bagian punya `name`, dan `speed`, yaitu berapa request per detik yang sanggup dikerjakannya. `first` awalnya bagian pertama di daftar itu. Tulis isi loop-nya, supaya di akhir `first` adalah bagian yang penuh duluan kalau request yang masuk makin banyak",
        cases: [
          "bagian terakhir yang jadi bottleneck",
          "bagian pertama yang jadi bottleneck",
        ],
        hints: [
          "Mana yang penuh duluan: yang sanggup banyak request per detik, atau yang cuma sanggup sedikit?",
          "Bandingkan speed bagian ini dengan speed bagian yang kamu simpan sejauh ini",
          "Kalau part.speed kurang dari first.speed, isi first dengan part",
        ],
      },
      {
        title: "Percepat halaman berisi semua pertunjukan",
        prompt:
          "Halaman berisi semua pertunjukan lambat. Yang membukanya 220 orang per detik, dan servernya ada tiga. Seorang rekan setim bilang: tambah server. Coba itu dulu, dan lihat bagian mana yang penuh. Sekarang, untuk setiap halaman server mengajukan empat pertanyaan ke database. Dengan `JOIN`, baris yang sama bisa didapat dengan lebih sedikit pertanyaan. Di soal ini, semua pertanyaan sama beratnya. Ubah desainnya sampai semua target tercapai",
        hints: [
          "Setelah dijalankan, lihat seberapa sibuk setiap bagian. Mana yang 100%?",
          "220 halaman per detik dengan 4 pertanyaan masing-masing itu 880 pertanyaan per detik. Database cuma sanggup menjawab 400",
          "Hitung 220 dikali jumlah pertanyaan per halaman, dan pilih angka yang hasilnya jauh di bawah 400. Setelah itu, lihat berapa server yang dibutuhkan untuk 220 halaman",
        ],
      },
      {
        title: "Apa yang penuh duluan tahun depan",
        question:
          "Sekarang setiap halaman mengajukan satu pertanyaan ke database, dan aplikasinya cukup cepat. Waktu paling ramai servernya 77% sibuk, dan databasenya 58%. Tahun depan pengunjungnya dua kali lebih banyak. Apa yang penuh duluan?",
        options: [
          "Database, karena tadi itu yang jadi bottleneck",
          "Tidak ada, karena bottleneck-nya sudah hilang",
          "Server, lalu tidak lama kemudian database",
        ],
        why: "Dengan orang dua kali lebih banyak, server butuh 2 × 77 = 154%, dan database 2 × 58 = 116%. Server sampai ke 100% duluan, jadi pertama tambah server. Tapi database juga lewat dari 100%, jadi setelah itu giliran databasenya. Selalu ada bottleneck berikutnya, jadi ukur lagi setiap habis mengubah sesuatu",
      },
      {
        title: "Jelaskan kenapa menambah server tidak membantu",
        question:
          "Loket lambat setiap malam. Hasil pengukurannya: server 40% sibuk, dan database 100% sibuk. Seorang rekan setim mau menambah dari empat server jadi delapan malam ini. Apa yang kamu jelaskan ke dia, dan apa yang kamu lakukan sebagai gantinya?",
        sample:
          "Masalahnya bukan di server, karena servernya cuma 40% sibuk. Databasenya yang 100%, jadi itulah bottleneck-nya, dan keempat server menunggunya. Kalau servernya delapan, kedelapannya menunggu database yang sama, dan aplikasinya tetap sama lambatnya. Aku mau lihat dulu apa saja yang kita tanyakan ke database. Kalau satu halaman mengajukan sepuluh pertanyaan, data yang sama mungkin bisa didapat dengan satu atau dua. Atau kita cari pertanyaan yang paling lambat dan mempercepatnya. Setelah itu aku ukur lagi, untuk melihat bagian mana yang penuh berikutnya.",
      },
    ],
  },
  "start-small": {
    title: "Mulai dengan desain sederhana",
    summary: "Menentukan kapan satu server dan satu database sudah cukup",
    blocks: [
      {
        title: "Tambah bagian cuma kalau angkanya memintanya",
        body: "Situs besar menjalankan ribuan server, jadi kelihatannya aplikasi yang serius butuh banyak bagian. Tapi bagian yang kamu tambah tidak gratis. Setiap bagian harus dibayar, diperbarui, dan diawasi, dan itu satu hal lagi yang bisa rusak.\n\nJadi mulai dengan satu server dan satu database, lalu ukur seberapa sibuk keduanya. Di malam biasa Loket dapat 5 request per detik, dan servernya sanggup 100. Itu 5% sibuk, jadi server kedua hampir tidak punya kerjaan.\n\nTambah bagian kalau ada angka yang menunjukkan kamu membutuhkannya. Misalnya waktu paling ramai servernya hampir penuh, atau pertanyaan ke database butuh waktu terlalu lama.",
      },
      {
        title: "Hitung peluang semua bagian jalan",
        prompt:
          "Bagian yang jalan 9 dari 10 hari punya peluang 0,9. Kalau sebuah aplikasi butuh dua bagian seperti itu, keduanya harus jalan bersamaan, dan peluangnya 0,9 × 0,9 = 0,81. Di sini kita anggap rusaknya satu bagian tidak memengaruhi bagian lain. `parts` adalah daftar berisi peluang setiap bagian.\n\nTulis isi loop-nya, supaya `all` jadi peluang semuanya jalan. Baris terakhir mengubahnya jadi persen",
        cases: [
          "ada sepuluh bagian, dan masing-masing jalan 99 dari 100 hari",
          "bagiannya cuma satu",
        ],
        hints: [
          "Sebelum loop, all itu 1, artinya 100%. Setiap bagian yang dibutuhkan membuatnya sedikit lebih kecil",
          "Ini mirip menjumlahkan isi daftar, tapi di sini dikalikan",
          "Isi all dengan nilai all yang lama, dikali chance",
        ],
      },
      {
        title: "Buang bagian yang tidak dibutuhkan",
        prompt:
          "Ada yang membangun Loket untuk sejuta pengunjung, dengan lima server dan satu cache. Cache adalah bagian yang menyiapkan jawaban, supaya pertanyaan ke database lebih sedikit. Padahal malam yang ramai di Loket yang sebenarnya seperti ini. Buang bagian sebanyak mungkin, selama semua targetnya tetap tercapai",
        hints: [
          "Lihat seberapa sibuk servernya waktu paling ramai",
          "Paling banyak datang 60 orang per detik, dan satu server sanggup 100. Balancer cuma ada kalau servernya lebih dari satu",
          "Database selalu dihitung satu bagian, dan targetnya paling banyak dua bagian. Jadi berapa tempat yang tersisa untuk yang lain?",
        ],
      },
      {
        title: "Tentukan apakah aplikasinya butuh bagian lain",
        question:
          "Semua ini jalan di satu server dan satu database. Apakah itu cukup, atau ada alasan untuk menambah bagian?",
        groups: ["Biarkan", "Tambah sesuatu"],
        items: [
          {
            text: "Formulir pendaftaran sekolah, untuk 800 orang tua dalam seminggu, dan semua dapat tempat",
            why: "Walau separuh orang tuanya datang di malam terakhir, itu kurang dari satu request per detik",
          },
          {
            text: "Toko yang servernya penuh setiap malam, padahal halamannya sudah tidak bisa dibuat lebih ringan",
            why: "Servernya sudah di batas, itu hasil pengukuran, dan tidak ada lagi kerja yang bisa dikurangi",
          },
          {
            text: "Aplikasi baru dengan 200 pengguna yang berharap punya sejuta tahun depan",
            why: "Sejuta itu baru harapan. Kalau aplikasinya tumbuh kamu bisa mengukurnya, dan saat itu kamu tahu bagian mana yang penuh",
          },
          {
            text: "Situs video yang butuh tiga jam untuk menyiapkan video yang masuk selama satu jam",
            why: "Kerja yang masuk tiga kali lebih banyak dari yang selesai, jadi antreannya cuma makin panjang",
          },
          {
            text: "Blog yang jadi lambat karena satu halaman mengajukan 400 pertanyaan ke database",
            why: "Penyebabnya halaman itu. Kalau pertanyaannya cuma satu atau dua, satu server sudah lebih dari cukup lagi",
          },
        ],
        hint: "Adakah angka yang menunjukkan servernya tidak sanggup, padahal halamannya sudah seringan mungkin?",
      },
      {
        title: "Memecah aplikasi kecil jadi microservices",
        question:
          'Loket dibangun oleh tiga orang. Salah satunya mau memecahnya jadi delapan program kecil yang saling bicara lewat jaringan. Itu namanya microservices. "Perusahaan besar juga begitu," katanya. Bagaimana menurutmu?',
        options: [
          "Rencana bagus, karena program kecil lebih cepat, jadi semua halaman ikut lebih cepat",
          "Rencana bagus, karena kalau satu mati, tujuh yang lain tidak terpengaruh",
          "Belum sekarang, karena itu delapan program yang harus dijalankan, dengan jaringan di antaranya yang bisa gagal",
        ],
        why: "Panggilan di dalam satu program tidak bisa hilang, tapi panggilan lewat jaringan bisa lambat atau gagal. Kalau sebuah halaman butuh tiga dari delapan program itu dan satu mati, halamannya juga gagal. Perusahaan besar memecah aplikasinya karena ratusan orang mengerjakannya dan saling menghalangi. Tim yang isinya tiga orang tidak punya masalah itu",
      },
    ],
  },
  "remember-the-answer": {
    title: "Memakai cache",
    summary: "Simpan salinan jawaban, dan tentukan boleh setua apa",
    blocks: [
      {
        title: "Cache menyimpan salinan jawaban",
        body: "Banyak pengunjung menanyakan hal yang sama, misalnya jam berapa pertunjukan sulapnya. Tanpa cache, server bertanya ke database setiap kali. Cache adalah tempat server menyimpan salinan jawaban. Pertama kali, server bertanya ke database lalu menyimpan jawabannya. Setelah itu semua orang diberi salinannya, jadi kerja database berkurang.\n\nSalinannya bisa basi. Waktu pertunjukannya pindah dari 8:00 ke 9:00, database sudah tahu, tapi salinannya masih bilang 8:00. Jadi cache menyimpan salinan cuma selama waktu tertentu, lalu bertanya lagi. Berapa lama, itu kamu yang menentukan.\n\nDi gambar ini, buku besarnya adalah database, dan papannya adalah cache.",
      },
      {
        title: "Tentukan jawaban mana yang boleh basi semenit",
        question:
          "Sebuah cache menyimpan jawaban selama satu menit. Untuk mana saja itu tidak masalah?",
        groups: ["Boleh telat semenit", "Harus tepat"],
        items: [
          {
            text: "Daftar pertunjukan besok",
            why: "Daftarnya berubah beberapa kali seminggu, dan tidak ada yang rugi kalau melihat perubahannya 60 detik kemudian",
          },
          {
            text: "Apakah kursi 14 masih kosong, tepat waktu kamu membayarnya",
            why: "Dalam 60 detik itu orang lain bisa membeli kursinya, lalu ada dua orang yang membayar kursi yang sama",
          },
          {
            text: "Berapa like yang dimiliki sebuah foto",
            why: "Tidak ada yang sadar kalau tulisannya 1.204 atau 1.209, dan tidak ada yang bergantung pada angka itu",
          },
          {
            text: "Apakah tiket di pintu masuk sudah pernah dipakai",
            why: "Dua teman bisa masuk dengan tiket yang sama, yang satu tepat setelah yang lain",
          },
          {
            text: "Berapa kursi yang tersisa, di halaman berisi semua pertunjukan",
            why: "Di sini kamu baru melihat-lihat. Kursinya dicek lagi waktu kamu membayar",
          },
          {
            text: "Berapa saldo kartu pasar malammu, waktu kamu membeli minuman",
            why: "Kalau saldonya sudah basi, uang yang sama bisa dipakai dua kali",
          },
        ],
        hint: "Bayangkan itu berubah sepuluh detik lalu, dan yang kamu lihat jawaban lama. Apa hal terburuk yang bisa terjadi?",
      },
      {
        title: "Tulis cache dengan Map",
        prompt:
          "`book(question)` bertanya ke database, dan itu lambat. `board` adalah cache-nya, sebuah `Map` dengan pertanyaan sebagai key dan jawaban sebagai value. Method-nya `has`, `get`, dan `set`. Tulis isi `answer`: kembalikan jawaban untuk `question`. Panggil `book` cuma kalau jawabannya belum ada di cache, dan simpan hasilnya. Kami menghitung berapa kali `book` dipanggil",
        cases: ["semua orang menanyakan hal yang sama"],
        hints: [
          "Lihat di cache dulu. Dalam keadaan apa kamu tidak butuh database sama sekali?",
          "Kalau jawabannya belum ada, kamu membutuhkannya dua kali: untuk disimpan, dan untuk dikembalikan. Tapi panggil book satu kali saja, karena setiap panggilan dihitung",
          "Kalau board.has(question), return board.get(question). Kalau tidak, simpan hasil book(question) di sebuah const, set di board, lalu return",
        ],
      },
      {
        title: "Pilih berapa lama cache menyimpan halaman",
        prompt:
          "200 orang per detik membuka 3.000 halaman foto. Ada halaman yang jauh lebih sering dibuka dari yang lain. Databasenya kewalahan. Cache menyimpan salinan setiap halaman selama waktu yang kamu pilih, dan setelah itu request pengunjung berikutnya masuk ke database lagi. Ubah desainnya sampai semua target tercapai. Salah satu targetnya: tidak ada yang melihat halaman yang lebih tua dari semenit",
        hints: [
          "Bagian mana yang penuh? Kalau servernya ditambah, bagian itu dapat lebih banyak pertanyaan lagi",
          "Selama halamannya ada di cache, database tidak ditanya soal itu. Kalau cuma 5 detik, kebanyakan halaman sudah hilang dari cache sebelum ada yang membukanya lagi",
          "Makin lama cache menyimpan halaman, makin sedikit kerja database. Jadi pilih waktu terlama yang masih sesuai dengan target untuk halaman lama",
        ],
      },
      {
        title: "Cache untuk halaman yang beda bagi setiap orang",
        question:
          "Cache-nya berhasil sekali, jadi seorang rekan setim juga mau memakainya untuk halaman Tiketku, selama satu menit. Setiap pengunjung, dari 10.000 orang, membuka halamannya sendiri kira-kira sekali semalam. Apa yang dilakukan cache di sini?",
        options: [
          "Hampir tidak ada, karena tidak ada yang membuka halaman yang sama dua kali dalam semenit",
          "Database jadi hemat 10.000 pertanyaan semalam",
          "Setiap pengunjung melihat halamannya lebih cepat dari sebelumnya",
        ],
        why: "Cache cuma membantu kalau ada yang meminta jawaban yang sama lagi selama salinannya masih ada. Halaman Tiketku beda untuk setiap pengunjung, dan masing-masing membukanya kira-kira sekali. Jadi hampir semua request tetap masuk ke database. Ini juga berisiko: satu kesalahan di cache, dan Budi melihat tiket Ana",
      },
    ],
  },
  "what-breaks-first": {
    title: "Single point of failure",
    summary: "Temukan bagian yang membuat seluruh aplikasi mati kalau rusak",
    blocks: [
      {
        title: "Ada bagian yang membuat seluruh aplikasi mati",
        body: "Semua bagian suatu saat rusak. Disk berhenti bekerja, ada yang mencabut kabel, atau pembaruannya gagal. Jadi waktu merancang aplikasi, siapkan juga untuk saat itu.\n\nTelusuri desainmu, dan bayangkan satu bagian hilang setiap kali. Apa yang masih bisa dilakukan pengunjung? Kalau seluruh aplikasi berhenti tanpa bagian itu, namanya single point of failure. Dengan satu server dan satu database, keduanya termasuk. Kalau servernya dua dan satu berhenti, yang lain bisa lanjut, jadi satu server bukan single point of failure lagi.\n\nKamu tidak bisa menghindari semuanya, karena menyediakan cadangan untuk semua bagian butuh uang dan kerja. Tapi kamu harus tahu yang mana saja, dan memutuskan mana yang kamu terima.",
      },
      {
        title: "Tetap jalan waktu satu server berhenti",
        prompt:
          "150 orang datang per detik, sepanjang malam, dan satu server sanggup 100 request per detik. Di detik 20, satu server berhenti. Balancer butuh 5 detik untuk menyadarinya, dan sampai saat itu orang masih diarahkan ke sana dan tidak dapat jawaban. Ubah desainnya supaya hampir tidak ada orang lain yang tidak dapat jawaban. Target pertama menunjukkan berapa yang masih boleh",
        hints: [
          "Dua server cukup untuk 150 per detik. Tapi setelah detik 20, tinggal berapa?",
          "Server yang tersisa harus mengerjakan semuanya. Satu server sanggup 100 per detik, dan yang datang 150 orang",
          "Hitung berapa server yang dibutuhkan untuk 150 per detik, lalu siapkan satu lebih banyak, karena satu akan berhenti",
        ],
      },
      {
        title: "Cari bagian yang cuma ada satu",
        question:
          "Desainnya sekarang punya tiga server, satu balancer, dan satu database. Kalau satu server berhenti, hampir tidak ada yang merasakannya. Bagian mana yang masih bisa membuat seluruh aplikasi mati?",
        options: [
          "Tidak ada, karena sekarang bagiannya lima",
          "Database, dan balancer juga",
          "Server pertama, karena yang lain baru ditambahkan belakangan",
        ],
        why: "Database dan balancer masing-masing cuma ada satu, dan setiap request membutuhkannya. Jadi keduanya single point of failure. Punya lebih banyak bagian saja tidak membantu, yang membantu adalah punya cadangan yang sejenis. Langkah berikutnya biasanya database kedua yang bisa menggantikan. Banyak aplikasi kecil menerima risiko satu database, asal tahu berapa lama sampai bisa jalan lagi",
      },
      {
        title: "Cari tahu seberapa banyak yang berhenti",
        question:
          "Satu bagian Loket berhenti bekerja. Apakah seluruh aplikasinya berhenti, atau cuma satu hal di dalamnya?",
        groups: ["Seluruh aplikasi", "Satu hal"],
        items: [
          {
            text: "Perusahaan yang mengirimkan emailmu sedang bermasalah",
            why: "Pengunjung tetap bisa melihat-lihat, membeli, dan masuk, asal pembeliannya tidak menunggu emailnya",
          },
          {
            text: "Tidak ada yang membayar nama domainnya, jadi alamat situsnya tidak bisa dibuka lagi",
            why: "Semua server masih jalan, tapi tidak ada HP yang bisa menemukannya lagi",
          },
          {
            text: "Penyimpanan file yang berisi foto tidak bisa diakses",
            why: "Fotonya tidak muncul, tapi menjual dan mengecek tiket tidak membutuhkannya",
          },
          {
            text: "Disk dari satu-satunya database rusak",
            why: "Hampir semua halaman butuh data dari situ, dan tanpa itu tidak ada yang bisa membeli tiket atau masuk",
          },
          {
            text: "Perusahaan yang mengurus pembayaran kartu sedang mati",
            why: "Sekarang tidak ada yang bisa membeli tiket. Tapi yang sudah punya tiket tetap bisa masuk, dan daftar pertunjukannya masih bisa dibuka",
          },
        ],
        hint: "Apakah orang yang sudah punya tiket masih bisa melihat daftar pertunjukan dan masuk?",
      },
    ],
  },
  "a-copy-you-tried": {
    title: "Backup yang sudah dites",
    summary:
      "Simpan salinan dari sebelum kesalahannya terjadi, dan pastikan bisa dipakai",
    blocks: [
      {
        title: "Backup adalah salinan dari waktu sebelumnya",
        body: "Banyak aplikasi punya database kedua yang langsung menyalin setiap perubahan di database pertama. Kalau mesin pertama rusak, yang kedua bisa menggantikan. Tapi itu tidak menolong kalau ada kesalahan. Waktu ada yang tidak sengaja menghapus semua pesanan, sesaat kemudian database kedua ikut menghapusnya.\n\nUntuk itu kamu butuh backup: salinan dari waktu sebelumnya, disimpan di tempat lain, yang tidak berubah lagi. Mengembalikan datanya disebut restore. Yang masuk setelah backup itu dibuat akan hilang. Dan tes backup-nya, karena kamu baru tahu backup itu bisa dipakai kalau pernah me-restore-nya.\n\nDi gambar ini, buku kedua adalah database kedua, dan kotak di atas bukit adalah backup tadi malam.",
      },
      {
        title: "Pilih database kedua atau backup",
        question:
          "Loket punya database kedua yang langsung menyalin setiap perubahan, dan backup dari tadi malam. Mana yang kamu pakai untuk mengatasi setiap masalah?",
        groups: ["Database kedua", "Backup"],
        items: [
          {
            text: "Tengah hari, mesin tempat databasenya terbakar",
            why: "Datanya sendiri tidak salah, dan semua sampai tengah hari sudah tersalin",
          },
          {
            text: "Seorang rekan setim mau menghapus satu pesanan, tapi yang terhapus semuanya",
            why: "Kesalahan itu langsung ikut tersalin. Cari pesanan yang hilang di salinan tadi malam, lalu tambahkan ke yang baru",
          },
          {
            text: "Sejak tadi pagi, sebuah bug menulis 0 di semua harga",
            why: "Nolnya ikut tersalin. Ambil harga lamanya saja dari tadi malam, supaya pesanan hari ini tetap ada",
          },
          {
            text: "Sebuah disk rusak di tengah penjualan tiket",
            why: "Kamu mau lanjut dalam beberapa menit, tanpa kehilangan penjualan hari ini",
          },
          {
            text: "Ada penyerang yang masuk dan menghapus semua baris di setiap tabel",
            why: "Tabel kosong juga ikut tersalin. Kamu butuh salinan dari sebelum itu, di tempat yang tidak bisa dijangkau penyerangnya",
          },
        ],
        hint: "Ada mesin yang rusak, atau datanya sendiri yang diubah atau dihapus?",
      },
      {
        title: "Hitung berapa lama restore-nya",
        prompt:
          "Untuk me-restore backup, setiap MB-nya harus disalin. Tulis isi `minutes`: kembalikan berapa menit yang dibutuhkan untuk menyalin backup sebesar `gb` GB, kalau setiap detik tersalin `speed` MB. 1 GB itu 1.000 MB",
        cases: ["disknya lambat", "backup-nya kecil"],
        hints: [
          "Kecepatannya dalam MB, jadi hitung dulu backup itu berapa MB",
          "Jumlah MB dibagi MB per detik hasilnya detik. Ada berapa detik dalam semenit?",
          "Return gb dikali 1000, dibagi speed, dibagi 60",
        ],
      },
      {
        title: 'Arti "done" untuk sebuah backup',
        question:
          'Setiap malam selama setahun, program backup-nya mencetak "done". Apa yang pasti kamu tahu?',
        options: [
          "Ada program yang jalan, tapi belum tentu salinannya bisa dipakai",
          "Kamu punya 365 salinan bagus yang bisa dipilih",
          "Tidak ada yang hilang kalau databasenya rusak",
        ],
        why: "File-nya bisa kosong atau tidak lengkap, atau butuh password yang tidak dipegang siapa-siapa. Tahun 2017, di tengah gangguan, GitLab baru tahu kalau backup malamnya selama ini gagal, dan peringatannya tidak pernah sampai. Kamu baru tahu sebuah salinan bagus setelah me-restore-nya. Dan walau salinannya bagus, semua yang masuk sejak tadi malam tetap hilang",
      },
      {
        title: "Pastikan backup-nya aman",
        question:
          '"Kita aman," kata bos. "Setiap malam kita membuat backup, di mesin yang sama dengan database." Kamu mau memastikannya. Apa yang kamu lakukan, dan apa yang kamu sampaikan ke bos?',
        sample:
          "Aku ambil backup tadi malam dan me-restore-nya di mesin kosong. Lalu aku cek apakah pesanan kemarin benar-benar ada di situ. Aku juga mengukur berapa lama prosesnya, supaya kita tahu berapa lama kita akan tutup. Ke bos aku sampaikan dua hal. Backup-nya ada di mesin yang sama dengan database, jadi kalau mesin itu terbakar, dua-duanya hilang. Backup-nya harus disimpan di tempat lain. Dan walau restore-nya berhasil, semua yang terjual sejak tadi malam tetap hilang. Kalau itu terlalu banyak, kita harus lebih sering membuat backup.",
      },
    ],
  },
  "checkpoint-basic": {
    title: "Dinding foto",
    summary:
      "Rancang dinding foto untuk satu malam yang ramai, uji, lalu jelaskan",
    blocks: [
      {
        title: "Pasar malam mau punya dinding foto",
        body: "Malam ini, pasar malam membuka dinding foto di aplikasinya. Pengunjung menambahkan foto mereka sendiri, dan semua orang bisa melihat yang terbaru. Panitia memperkirakan 20.000 pengunjung. Masing-masing menambahkan 2 foto berukuran 3 MB, dan membuka dindingnya sekitar 15 kali. Sebagian besar terjadi dalam sejam setelah kembang api.\n\nFoto tidak harus muncul di detik yang sama. Tapi dindingnya tidak boleh mati waktu semua orang sedang melihatnya.\n\nDi checkpoint ini kamu merancangnya. Kamu menghitung seberapa banyak yang harus ditangani, menentukan di mana semuanya disimpan, dan menguji desainmu dengan keramaian. Di akhir, kamu menjelaskannya ke panitia.",
      },
      {
        title: "Perkirakan request dan penyimpanannya",
        prompt:
          "Hitung dua angka kasar, dan cetak dengan urutan ini pakai satu `console.log`. Yang pertama: berapa kali dindingnya dibuka per detik di jam yang ramai. `share` adalah bagian dari semua pembukaan yang terjadi dalam 3.600 detik itu. Yang kedua: berapa GB yang dibutuhkan untuk semua foto malam ini. Setiap pengunjung membuka dindingnya `opens` kali dan menambahkan `photos` foto sebesar `mb` MB",
        cases: ["pasar malamnya lebih besar"],
        hints: [
          "Angka pertama soal satu detik di jam yang ramai. Angka kedua soal semua foto malam itu",
          "Untuk yang pertama, hitung total berapa kali dindingnya dibuka, dan berapa bagian yang datang di jam ramai. Untuk yang kedua, hitung ada berapa foto, dan itu berapa MB",
          "Yang pertama visitors * opens * share / 3600. Yang kedua visitors * photos * mb / 1000",
        ],
      },
      {
        title: "Tentukan di mana semuanya disimpan",
        question:
          "Desainmu punya database, penyimpanan file, dan cache. Di mana kamu menyimpan masing-masing?",
        groups: ["Database", "Penyimpanan file", "Cache"],
        items: [
          {
            text: "Siapa yang mengambil foto, dan kapan",
            why: "Ini fakta kecil yang harus tetap ada, dan dipakai untuk mencari dan mengurutkan",
          },
          {
            text: "40.000 foto dari malam ini, masing-masing 3 MB",
            why: "Ukurannya besar dan tidak pernah berubah. Yang perlu dicari cuma alamatnya",
          },
          {
            text: "Halaman pertama dinding yang sudah jadi, yang dibuka semua orang dan cepat basi",
            why: "Semua orang meminta halaman yang sama, dan boleh telat beberapa detik. Kalau hilang, server tinggal membuatnya lagi",
          },
          {
            text: "Versi kecil dari setiap foto, 100 KB, untuk HP",
            why: "Ini tetap foto, cuma lebih kecil, dan harus ada setiap kali dindingnya dibuka",
          },
          {
            text: "Siapa yang boleh menghapus foto dari dinding",
            why: "Ini fakta kecil, dan harus selalu tepat, juga tepat setelah izin seseorang dicabut",
          },
        ],
        hint: "Itu fakta kecil atau sesuatu yang besar? Dan apakah jadi masalah kalau hilang atau telat beberapa detik?",
      },
      {
        title: "Uji desainmu setelah kembang api",
        prompt:
          "Tepat setelah kembang api, keadaannya lebih ramai dari perkiraanmu: 140 orang per detik membuka halaman di dinding foto. HP mengambil fotonya langsung dari penyimpanan file, jadi server cuma membuat halamannya. Di detik 50 satu server berhenti, dan balancer butuh 5 detik untuk menyadarinya. Ubah desainnya sampai semua target tercapai. Salah satu targetnya: tidak ada yang melihat halaman yang lebih tua dari setengah menit",
        hints: [
          "Jalankan dan lihat bagian mana yang penuh duluan. Ubah yang itu, lalu jalankan lagi",
          "Hitung berapa server yang tersisa setelah detik 50, dan berapa yang sanggup dikerjakan bersama. Database tidak sanggup menjawab 140 orang per detik sendirian, dan kerjanya bertambah lagi kalau setiap halaman mengajukan tiga pertanyaan",
          "Ada tiga hal yang harus diubah: server yang cukup walau satu berhenti, waktu cache yang tetap di bawah setengah menit, dan pertanyaan sesedikit mungkin untuk setiap halaman",
        ],
      },
      {
        title: "Jelaskan desainmu ke panitia",
        question:
          "Panitianya tidak tahu apa-apa soal server. Jelaskan dalam beberapa kalimat, dinding foto itu punya bagian apa saja, dan apa yang disimpan di mana. Lalu sebutkan bagian mana yang membuat seluruh dinding mati kalau rusak, dan apa yang sudah kamu lakukan soal itu, atau kenapa kamu menerimanya.",
        sample:
          "Setiap HP bicara dengan salah satu dari tiga server. Server adalah komputer yang menjawab pertanyaan, misalnya foto apa saja yang baru. Siapa yang mengambil foto apa disimpan di database. Fotonya sendiri ada di penyimpanan file, dan HP mengunduh versi kecilnya dari situ. Server menyimpan setiap halaman dinding selama dua puluh detik, jadi tidak perlu menanyakan hal yang sama terus ke database. Kalau satu server berhenti, dua yang lain sanggup mengerjakan semuanya. Kalau databasenya berhenti, seluruh dinding mati, karena databasenya cuma satu. Untuk satu malam ini aku terima, karena isinya cuma foto, bukan tiket. Tapi kita membuat backup, dan aku sudah pernah me-restore-nya untuk memastikan itu bisa dipakai.",
      },
    ],
  },
}
