import type { LessonTexts } from "@/lessons/all"
import type { basic as english } from "@/lessons/paths/system-design-basic"

type Slug = (typeof english)["lessons"][number]["slug"]

export const basic: Pick<
  LessonTexts["paths"]["system-design"]["lessons"],
  Slug
> = {
  "who-keeps-what": {
    title: "Siapa menyimpan apa",
    summary: "HP, server, dan database, dan apa yang diingat masing-masing",
    blocks: [
      {
        title: "Foto yang cuma Ana lihat",
        body: "Ana menambahkan foto bianglala di Loket, aplikasi pasar malam. Budi membukanya dan tidak melihat apa-apa: fotonya belum pernah keluar dari HP Ana. Aplikasi yang dipakai banyak orang butuh tiga bagian, seperti loket tiket di pasar malam. Pengunjung bertanya, petugas menjawab, dan satu buku besar di belakang mengingat semuanya. Itulah HP, server, dan database.",
      },
      {
        title: "Tinggalnya di mana",
        question: "Apakah cuma HP ini yang tahu, atau ada di buku besar?",
        groups: ["Cuma di HP", "Di database"],
        items: [
          {
            text: "Tiket yang sudah dibayar Budi",
            why: "Besok dia bisa menunjukkannya di HP lain, dan pintu masuk juga harus tahu",
          },
          {
            text: "Seberapa jauh Ana sudah menggulir layar",
            why: "Tidak ada orang lain yang butuh, dan kalau hilang juga tidak rugi",
          },
          {
            text: "Komentar yang masih diketik Ana",
            why: "Belum dia kirim, jadi belum ada orang lain yang bisa punya",
          },
          {
            text: "Berapa kursi yang tersisa di pertunjukan sulap",
            why: "Semua orang bertanya soal pertunjukan yang sama, jadi angkanya harus dari satu tempat",
          },
          {
            text: "Foto yang diambil Ana, sebelum selesai diunggah",
            why: "Sebelum selesai diunggah, di dunia ini cuma ada satu, dan itu miliknya",
          },
          {
            text: "Komentar yang dikirim Budi semenit lalu",
            why: "Sudah terkirim, dan orang lain mau membacanya",
          },
        ],
        hint: "Kalau HP yang satu ini jatuh ke air, ada yang kehilangan tidak?",
      },
      {
        title: "Ikuti satu ketukan",
        question:
          "Budi menekan Beli. Kenapa HP-nya bertanya ke server, dan bukan langsung ke database?",
        options: [
          "Lebih cepat, karena server lebih dekat dengannya",
          "HP-nya tidak punya jalan untuk sampai ke database",
          "Dia bisa mengubah apa yang dikirim HP-nya",
        ],
        why: "Sebenarnya bisa sampai, tapi apa pun yang ada di HP bisa diubah pemiliknya. HP yang menulis sendiri di bukunya bisa bilang bahwa tiketnya gratis. Servernya milikmu, jadi di sanalah harga dan kursinya diperiksa",
      },
      {
        title: "Servernya mati",
        question:
          "Server mati dan menyala lagi semenit kemudian. Database tetap jalan. Apa yang hilang?",
        options: [
          "Semua tiket yang terjual hari ini",
          "Yang ada di ingatan server sendiri",
          "Tidak ada, karena database tetap jalan",
        ],
        why: "Server melupakan variabelnya waktu berhenti, seperti petugas yang pulang. Yang ada di buku masih ada besok pagi. Jadi sebelum bilang Lunas, tiketnya ditulis dulu",
      },
      {
        title: "Hitungan kursi yang lebih cepat",
        question:
          "Seorang rekan setim mau menghemat perjalanan ke database, jadi jumlah kursi kosong disimpan di variabel di server. Di laptopnya jalan. Apa yang salah nanti di pasar malam?",
        options: [
          "Setelah mulai ulang atau dengan server kedua, angkanya salah",
          "Pengunjung bisa mengubah angkanya dari HP mereka",
          "Angkanya makin lama makin memakan memori",
        ],
        why: "Setelah mulai ulang, hitungannya kembali dari awal. Dan dua server punya angka masing-masing, jadi dua-duanya menjual kursi terakhir. Yang harus disepakati semua orang tinggal di satu tempat. Dan di sana, memeriksa dan mengambil kursi terakhir harus jadi satu langkah, itu nanti dibahas di level Menengah",
      },
    ],
  },
  "how-many-a-second": {
    title: "Berapa per detik",
    summary: "Ubah jumlah orang yang besar jadi angka yang bisa dipakai",
    blocks: [
      {
        title: "Banyak atau tidak",
        body: "Loket dikunjungi 10.000 orang sehari, dan masing-masing membuka 10 halaman. Banyak tidak? Belum ketahuan sebelum kamu tahu berapa yang datang dalam satu detik. Sehari ada 86.400 detik, anggap saja 100.000. Jadi 100.000 halaman sehari itu sekitar 1 per detik, sepi sekali. Kira-kira saja cukup: kamu cuma mau tahu angkanya 1, 100, atau 10.000.",
      },
      {
        title: "Dari sehari ke sedetik",
        prompt:
          "Tulis isi `perSecond`. Ada `people` orang yang datang dalam sehari, dan masing-masing membuka `pages` halaman, satu request per halaman. Kembalikan rata-rata jumlah request dalam satu detik. Sehari ada 86.400 detik, dan `/` untuk membagi",
        cases: ["yang datang lebih banyak", "sedang sepi sekali"],
        hints: [
          "Cari dulu berapa request yang ada dalam sehari penuh",
          "Semua orang dikali yang dikirim masing-masing. Lalu sebar ke semua detik dalam sehari",
          "Return people dikali pages, dibagi 86400",
        ],
      },
      {
        title: "Jam 4 pagi tidak ada yang datang",
        question:
          "Pasar malam yang lebih besar dapat 864.000 request sehari. Rata-ratanya 10 per detik. Tapi separuhnya datang antara jam 7 dan 8 malam. Aplikasinya harus siap untuk berapa?",
        options: [
          "10 per detik, karena itu rata-ratanya",
          "Sekitar 20 per detik, dua kali rata-rata supaya aman",
          "Paling sedikit 120 per detik",
        ],
        why: "Separuhnya 432.000 request, dalam satu jam yang isinya 3.600 detik. Itu 120 per detik, dua belas kali rata-ratanya, dan di jam itu masih ada menit yang lebih ramai lagi. Siapkan untuk saat yang paling ramai, bukan untuk rata-ratanya",
      },
      {
        title: "Menit yang paling ramai",
        prompt:
          "Jam 10:00 tiketnya mulai dijual. Dari semua `buyers`, sebagian (`share`, misalnya 0.5 untuk separuh) datang di `seconds` detik pertama, dan tiap pembeli mengirim `clicks` request. Tulis isi `busiest`: itu berapa request per detik?",
        cases: ["datangnya lebih tersebar", "semuanya datang dalam satu detik"],
        hints: [
          "Sisa harinya sekarang tidak penting. Berapa request yang datang di detik-detik pertama itu?",
          "Semua request itu buyers dikali clicks. Yang datang sekarang cuma share dari itu",
          "Return buyers dikali clicks dikali share, dibagi seconds",
        ],
      },
      {
        title: "Buka loketnya",
        prompt:
          "Sekarang coba dengan orang sungguhan. Malam ini paling ramai 150 orang datang per detik, masing-masing untuk satu halaman, dan satu server di pasar malam ini sanggup 100. Tekan tombolnya dan lihat, lalu ubah desainnya sampai tahan. Kalau servernya lebih dari satu, kamu juga butuh balancer, yang mengarahkan tiap pengunjung ke salah satu server",
        hints: [
          "Berapa yang sanggup dikerjakan semua servermu bersama, dan berapa yang datang waktu paling ramai?",
          "Cukup untuk 150 per detik ya sudah cukup. Selebihnya cuma menambah biaya dan yang harus dijaga",
          "Dua server sanggup 200 per detik. Dengan balancer dan database jadinya empat bagian. Ini cukup untuk keramaiannya, tapi belum untuk server yang rusak. Itu nanti dibahas",
        ],
      },
    ],
  },
  "how-much-it-keeps": {
    title: "Berapa yang disimpan",
    summary: "Hitung apa yang memenuhi disk, dan sebaiknya ditaruh di mana",
    blocks: [
      {
        title: "Satu tiket dan satu foto",
        body: "Request datang dan pergi, tapi yang disimpan orang tetap tinggal. Satu tiket cuma sebaris teks, sekitar 200 byte. Satu foto dari HP sekitar 3 MB, sama dengan 15.000 tiket. Jadi satu pengunjung dengan kamera bisa memakan tempat lebih dari penjualan semalam. Hitungannya naik per seribu: 1.000 KB itu 1 MB, 1.000 MB itu 1 GB, 1.000 GB itu 1 TB.",
      },
      {
        title: "Foto selama setahun",
        prompt:
          "Tulis isi `gbAYear`: berapa GB foto selama setahun, kalau pengunjung menambah `photos` foto sehari dan tiap foto besarnya `mb` MB? Setahun ada 365 hari",
        cases: ["fotonya lebih kecil", "jumlahnya sepuluh kali lipat"],
        hints: [
          "Mulai dari satu hari. Itu berapa MB?",
          "Setahun itu 365 kali lipatnya. Lalu berapa MB dalam satu GB?",
          "Return photos dikali mb dikali 365, dibagi 1000",
        ],
      },
      {
        title: "Apa yang memenuhi disk",
        question:
          "Satu server punya disk 500 GB. Hitung kira-kira: apakah ini memenuhinya dalam setahun?",
        groups: ["Cepat penuh", "Tetap kecil"],
        items: [
          {
            text: "Tiket sepuluh tahun terakhir, 5.000 sehari berisi 200 byte, langsung semuanya",
            why: "18 juta baris berisi 200 byte itu kurang dari 4 GB. Tidak sampai 1% dari disknya",
          },
          {
            text: "Video 10 MB dari tiap pengunjung, 10.000 sehari",
            why: "Itu 100 GB, setiap hari. Belum seminggu disknya sudah penuh",
          },
          {
            text: "Nama dan alamat email dari 500.000 pengunjung",
            why: "Setengah juta baris pendek itu sekitar 50 MB, sama dengan 17 foto",
          },
          {
            text: "Sebaris 200 byte untuk tiap request, 100 per detik, tidak pernah dibuang",
            why: "Itu namanya log. Barisnya pendek, tapi ada 8,6 juta sehari, dan lebih dari 600 GB dalam setahun",
          },
          {
            text: "Satu foto menu dari masing-masing 200 lapak",
            why: "Foto memang besar, tapi 200 kali 3 MB cuma 600 MB, dan itu sekali saja",
          },
        ],
        hint: "Satu besarnya berapa, dan sehari datang berapa?",
      },
      {
        title: "Semua di satu database",
        question:
          "Sejauh ini Loket juga menyimpan fotonya di buku besar, di sebelah tiketnya. Sekarang besarnya 2 TB, dan membuat salinannya butuh semalaman. Tiketnya cuma 1 GB dari itu. Apa yang paling membantu?",
        options: [
          "Tambah server kedua, supaya tempat untuk fotonya lebih luas",
          "Taruh fotonya di layanan khusus untuk file, dan di database cukup alamatnya",
          "Hapus tiket lama tiap malam, karena itu yang terus menumpuk",
        ],
        why: "Database jago untuk fakta kecil yang dicari dan diubah. Foto itu satu gumpalan besar yang tidak pernah berubah. Penyimpanan file adalah layanan yang menyimpannya jauh lebih murah, dan semua server bisa menjangkaunya, jadi itu bukan folder di salah satu server. Barisnya cukup bilang fotonya ada di mana",
      },
      {
        title: "Lambat di HP",
        question:
          "Dinding foto menampilkan 20 foto berukuran 3 MB. Servernya santai dan penyimpanannya masih lega, tapi pengunjung yang pakai HP bilang lambat. Angka mana yang kamu lihat?",
        options: [
          "60 MB yang harus diunduh tiap pengunjung, jadi simpan juga salinan kecil dari tiap foto",
          "2 TB di penyimpanan, jadi beli disk yang lebih besar",
          "Jumlah request per detik, jadi tambah server",
        ],
        why: "Angka memberitahu ke mana kamu harus melihat. Di HP, 60 MB itu lama, apa pun yang dilakukan servernya. Dengan salinan kecil 100 KB, dinding yang sama cuma 2 MB. Yang disimpan sedikit bertambah, dan yang diunduh 30 kali lebih sedikit",
      },
    ],
  },
  "when-the-line-grows": {
    title: "Waktu antreannya memanjang",
    summary:
      "Apa yang terjadi kalau yang datang sedikit lebih banyak dari yang bisa dilayani",
    blocks: [
      {
        title: "Sepuluh lebih dari kemampuannya",
        body: "Satu petugas melayani 100 pengunjung per menit, dan yang datang 110. Selisihnya tipis, jadi mestinya cuma sedikit lebih lambat, kan? Tapi tiap menit yang masuk antrean sepuluh lebih banyak dari yang keluar. Setengah jam kemudian ada 300 orang yang menunggu, padahal dia tidak berhenti sebentar pun untuk minum. Server yang dapat lebih dari kemampuannya bukan agak lambat. Antreannya terus memanjang sampai orang-orang pergi.",
      },
      {
        title: "Sepanjang apa antreannya",
        prompt:
          "Tiap detik datang `come` request, dan server menyelesaikan `done` di antaranya. Tulis isi `waiting`: berapa yang ada di antrean setelah `seconds` detik? Kalau server sanggup mengejar, tidak ada yang menunggu, jadi antreannya 0 dan tidak pernah kurang dari itu",
        cases: ["yang datang dua kali lipat"],
        hints: [
          "Lihat satu detik dulu. Berapa yang masuk, dan berapa yang selesai?",
          "Antreannya bertambah come - done tiap detik, tapi cuma kalau come yang lebih besar",
          "Kalau come tidak lebih dari done, return 0. Kalau lebih, return come dikurangi done, dikali seconds",
        ],
      },
      {
        title: "Setelah ramai",
        question:
          "Ada 600 request di antrean. Ramainya sudah lewat: mulai sekarang datang 90 per detik, dan server mengerjakan 100. Berapa lama sampai antreannya habis?",
        options: [
          "Langsung habis, karena 90 kurang dari 100",
          "Sekitar 6 detik, karena 600 dibagi 100 itu 6",
          "Sekitar semenit",
        ],
        why: "Yang baru tetap berdatangan, jadi cuma 10 per detik yang tersisa untuk antreannya, dan 600 dibagi 10 itu 60. Server yang hampir penuh menghabiskan antrean dengan pelan sekali, jadi orang masih menunggu lama setelah ramainya lewat",
      },
      {
        title: "Tidak ada yang pergi, semua menunggu",
        prompt:
          "Waktu kembang api, 260 orang datang per detik selama 25 detik. Dengan dua server semua orang akhirnya dapat jawaban, tapi lihat antreannya. Buat desain yang tahan untuk orang yang tidak suka menunggu, dan sisakan ruang untuk malam yang lebih ramai",
        hints: [
          "Antreannya cuma bertambah selama yang datang lebih banyak dari kemampuan semua servermu",
          "Dua server sanggup 200 per detik dan yang datang 260, jadi tiap detik ada 60 orang lagi yang menunggu",
          "Tiga server sanggup 300, tapi jadinya sekitar 90% sibuk. Dengan empat masih ada ruang kalau yang datang bertambah",
        ],
      },
      {
        title: "Terpakai semua",
        question:
          'Waktu paling ramai servernya 95% sibuk, dan kebanyakan orang tetap dapat jawaban dengan cepat. "Sempurna," kata bos, "kita tidak membayar yang tidak terpakai." Apa jawabanmu?',
        options: [
          "Betul, server yang tidak penuh itu uang yang terbuang",
          "Kalau orangnya bertambah 10%, antreannya mulai memanjang, jadi sisakan ruang",
          "Salah, server yang lebih dari 50% sibuk itu sebentar lagi rusak",
        ],
        why: "Sisa 5% itu habis begitu satu lapak jadi ramai. Orang juga datang bergerombol, jadi menunggunya biasanya sudah lebih lama sebelum sampai 100%. Berapa sisa yang pas tergantung secepat apa kamu bisa menambah server, dan seberapa rugi kamu kalau orang pergi",
      },
    ],
  },
  "the-slowest-part": {
    title: "Bagian yang paling lambat",
    summary: "Kenapa menambah server kadang tidak mengubah apa-apa",
    blocks: [
      {
        title: "Empat petugas dan satu buku",
        body: "Antrean di pasar malam panjang, jadi dibuka empat loket, bukan satu. Antreannya tetap sepanjang tadi. Keempat petugas berdiri di belakang, menunggu satu kura-kura. Cuma dia yang mencari di buku besar. Aplikasi cuma sanggup melayani sebanyak yang disanggupi bagiannya yang paling penuh. Bagian itu namanya bottleneck.",
      },
      {
        title: "Mana yang penuh duluan",
        prompt:
          "Tiap bagian punya `name` dan `speed`, yaitu berapa request per detik yang sanggup dia kerjakan. Setiap request melewati semuanya. Tulis isi loop-nya, supaya `first` akhirnya jadi bagian yang penuh duluan",
        cases: [
          "bagian terakhir yang paling penuh",
          "bagian pertama yang paling penuh",
        ],
        hints: [
          "Mana yang menyerah duluan: yang sanggup banyak, atau yang sanggup sedikit?",
          "Bandingkan bagian ini dengan yang kamu pegang sejauh ini. Dua-duanya punya speed",
          "Kalau part.speed kurang dari first.speed, jadikan first bagian ini",
        ],
      },
      {
        title: "Delapan server tidak menolong",
        prompt:
          "Halaman berisi semua pertunjukan lambat, dan servernya ada tiga. Seorang rekan setim bilang: tambah saja. Coba itu dulu, dan perhatikan bagian mana yang penuh. Sekarang tiap halaman mengajukan empat pertanyaan ke database, satu per satu, padahal dengan `JOIN` bisa lebih sedikit. Di pasar malam ini semua pertanyaan sama beratnya",
        hints: [
          "Lihat seberapa sibuk tiap bagian setelah dijalankan. Mana yang 100%?",
          "220 halaman per detik dengan empat pertanyaan masing-masing itu 880 pertanyaan. Database sanggup menjawab 400",
          "Satu pertanyaan per halaman jadi 220 per detik, dan itu muat. Lalu tiga server cukup untuk 220 orang",
        ],
      },
      {
        title: "Lalu sekarang",
        question:
          "Sekarang tiap halaman mengajukan satu pertanyaan, dan aplikasinya tahan. Servernya 77% sibuk, databasenya 58%. Tahun depan pengunjungnya dua kali lipat. Apa yang penuh duluan?",
        options: [
          "Database, karena tadi dia yang jadi bottleneck",
          "Tidak ada, karena bottleneck-nya sudah beres",
          "Server, lalu tidak lama kemudian database",
        ],
        why: "Satu bottleneck hilang, muncul yang berikutnya. Orang dua kali lipat berarti 154% untuk server dan 116% untuk database, jadi sekarang menambah server memang membantu, lalu giliran databasenya. Ukur lagi setiap habis mengubah sesuatu, juga karena satu pertanyaan besar bisa lebih berat dari perkiraanmu",
      },
      {
        title: "Gandakan servernya",
        question:
          "Loket lambat tiap malam. Grafiknya bilang: server 40% sibuk, database 100% sibuk. Seorang rekan setim mau menambah dari empat server jadi delapan malam ini. Apa yang kamu bilang, dan apa yang kamu lakukan sebagai gantinya?",
        sample:
          "Masalahnya bukan di server, setengah sibuk saja tidak. Semuanya menunggu database, dan yang itu penuh. Dengan delapan server, yang menunggu jadi delapan, bukan empat, dan tetap sama lambatnya. Aku mau lihat apa saja yang kita tanyakan ke database. Kalau satu halaman mengajukan sepuluh pertanyaan, bisa kita jadikan satu atau dua, atau cari yang lambat lalu dibuat lebih cepat. Setelah itu aku ukur lagi untuk melihat apa yang penuh berikutnya.",
      },
    ],
  },
  "start-small": {
    title: "Mulai dari kecil",
    summary: "Kapan satu server dan satu database itu jawaban yang tepat",
    blocks: [
      {
        title: "Yang dipunyai situs besar",
        body: "Situs besar menjalankan ribuan server, jadi aplikasi yang serius juga butuh banyak? Di malam biasa Loket dapat 5 request per detik, dan servernya sanggup seratus. Tiap bagian yang kamu tambah harus dibayar, diperbarui, dan diawasi, dan itu satu hal lagi yang bisa rusak tengah malam. Mulai dengan satu server dan satu database, lalu tambah bagian kalau ada angka yang memintanya.",
      },
      {
        title: "Semuanya sekaligus",
        prompt:
          "Bagian yang jalan 9 dari 10 hari punya peluang `0.9`. Kalau aplikasinya butuh dua bagian seperti itu, dua-duanya harus jalan: 0.9 dikali 0.9, jadi 0.81. Tulis isi loop-nya, supaya `all` jadi peluang semua bagian jalan",
        cases: [
          "ada sepuluh bagian yang jalan 99 dari 100 hari",
          "bagiannya cuma satu",
        ],
        hints: [
          "Sebelum loop, all itu 1, jadi 100%. Tiap bagian yang kamu butuhkan menguranginya sedikit",
          "Sama seperti menjumlah isi daftar, cuma dikali, bukan ditambah",
          "Jadikan all nilai all yang lama dikali chance",
        ],
      },
      {
        title: "Kurangi sesuatu",
        prompt:
          "Ada yang membangun Loket untuk sejuta pengunjung, dengan lima server dan satu cache, bagian yang menyiapkan jawaban. Ini malam yang ramai untuk Loket yang sebenarnya. Berapa banyak yang bisa kamu buang sebelum ada yang menyadarinya?",
        hints: [
          "Lihat seberapa sibuk servernya waktu paling ramai",
          "Paling banyak datang 60 orang per detik, dan satu server sanggup 100. Dengan satu server, balancer juga tidak perlu dijaga",
          "Satu server dan tanpa cache. Bagian keduanya database, dan kerjanya sedikit",
        ],
      },
      {
        title: "Sudah waktunya belum",
        question:
          "Semua ini jalan di satu server dan satu database. Biarkan, atau ada alasan untuk menambah sesuatu?",
        groups: ["Biarkan", "Tambah sesuatu"],
        items: [
          {
            text: "Formulir pendaftaran sekolah, untuk 800 orang tua dalam seminggu, dan semua dapat tempat",
            why: "Walau separuhnya datang di malam terakhir, itu kurang dari satu request per detik",
          },
          {
            text: "Toko yang servernya penuh tiap malam, padahal halamannya sudah seringan mungkin",
            why: "Ada angka yang bilang begitu: waktu paling ramai sudah tidak ada ruang, dan halamannya sudah ringan",
          },
          {
            text: "Aplikasi baru dengan 200 pengguna yang berharap punya sejuta tahun depan",
            why: "Itu rencana, bukan sesuatu yang bisa diukur. Kalau tumbuh, kamu akan melihatnya datang, dan waktu itu kamu lebih tahu apa yang lambat",
          },
          {
            text: "Situs video yang butuh tiga jam untuk menyiapkan video yang masuk dalam sejam",
            why: "Yang masuk tiga kali lipat dari yang selesai, jadi antreannya tidak pernah habis",
          },
          {
            text: "Blog yang jadi lambat karena satu halaman mengajukan 400 pertanyaan",
            why: "Halaman itu masalahnya. Perbaiki halamannya, dan satu mesin masih lega sekali",
          },
        ],
        hint: "Adakah angka yang bilang satu mesin tidak sanggup, sekarang?",
      },
      {
        title: "Delapan yang kecil",
        question:
          'Loket dibangun tiga orang. Salah satunya mau memecahnya jadi delapan layanan kecil, yang disebut microservices, "karena perusahaan yang sudah dewasa begitu caranya." Bagaimana menurutmu?',
        options: [
          "Rencana bagus, program kecil lebih cepat, jadi semua halaman ikut lebih cepat",
          "Rencana bagus, kalau satu mati tujuh yang lain tidak pernah merasakannya",
          "Belum sekarang, itu delapan hal yang harus dijalankan dengan jaringan yang bisa gagal",
        ],
        why: "Panggilan di dalam satu program tidak bisa hilang, panggilan lewat jaringan bisa. Perusahaan besar memecah aplikasinya karena ratusan orang mengerjakannya dan saling menghalangi. Tiga orang tidak punya masalah itu, tapi ikut membayar harganya",
      },
    ],
  },
  "remember-the-answer": {
    title: "Ingat jawabannya",
    summary: "Cache itu cepat, dan kadang isinya sudah basi",
    blocks: [
      {
        title: "Papan di loket",
        body: '"Pertunjukan sulapnya jam berapa?" Petugasnya berjalan ke buku besar untuk itu, 200 kali dalam semalam. Jadi dia tulis di papan, dan sekarang semua orang bisa langsung membacanya. Itulah cache: salinan jawaban, di tempat yang dekat. Tapi kalau pertunjukannya pindah ke jam 9, papannya tetap bilang jam 8, sampai dia menulis yang baru. Cepat, tapi bisa sudah basi.',
      },
      {
        title: "Boleh setua apa",
        question: "Tidak apa-apa kalau jawaban ini sudah berumur semenit?",
        groups: ["Semenit boleh", "Harus tepat"],
        items: [
          {
            text: "Daftar pertunjukan besok",
            why: "Berubahnya cuma beberapa kali seminggu. Tidak ada yang rugi kalau melihatnya 60 detik kemudian",
          },
          {
            text: "Apakah kursi 14 masih kosong, tepat waktu kamu membayarnya",
            why: "Dalam 60 detik itu orang lain sudah membelinya, dan sekarang dua orang punya satu kursi",
          },
          {
            text: "Berapa hati yang didapat sebuah foto",
            why: "Tidak ada yang bisa membedakan 1.204 dan 1.209, dan tidak ada yang bergantung padanya",
          },
          {
            text: "Apakah tiket di pintu masuk sudah pernah dipakai",
            why: "Dua teman dengan tiket yang sama masuk berurutan",
          },
          {
            text: "Berapa kursi yang tersisa, di halaman tempat kamu melihat-lihat",
            why: "Kamu cuma melihat-lihat. Waktu membayar diperiksa lagi, dan saat itulah yang menentukan",
          },
          {
            text: "Sisa saldo kartu pasar malammu, waktu membeli minum",
            why: "Dengan saldo yang lama, uang yang sama bisa dipakai dua kali",
          },
        ],
        hint: "Kalau sepuluh detik lalu berubah, apa hal terburuk yang terjadi?",
      },
      {
        title: "Lihat papannya dulu",
        prompt:
          "`board` itu sebuah `Map`, dengan `has`, `get`, dan `set`. Tulis isi `answer`. Kalau `question` ada di papan, kembalikan yang ada di sana. Kalau tidak, tanyakan ke `book(question)`, yang lambat, taruh jawabannya di papan, lalu kembalikan. Kami menghitung berapa kali bukunya dibuka",
        cases: ["semua orang bertanya hal yang sama"],
        hints: [
          "Bukunya lambat, jadi lihat papannya dulu. Kapan kamu boleh melewatkan bukunya?",
          "Papannya sebuah Map, jadi punya has, get, dan set. Dan panggil book sekali saja untuk tiap pertanyaan, karena setiap panggilan dihitung",
          "Kalau board.has(question), return board.get(question). Kalau tidak, simpan hasil book(question), taruh di papan dengan set, lalu return",
        ],
      },
      {
        title: "Disimpan berapa lama",
        prompt:
          "200 orang per detik membuka 3.000 halaman foto, beberapa jauh lebih sering dari yang lain, dan databasenya kewalahan. Cache menyimpan halaman selama beberapa waktu, lalu bertanya lagi. Pilih desain yang tidak membuat siapa pun membaca sesuatu yang lebih tua dari semenit",
        hints: [
          "Bagian mana yang penuh? Menambah server malah mengirim lebih banyak pertanyaan ke sana",
          "Selama cache menyimpan sebuah halaman, tidak ada yang menanyakannya ke database. Halaman yang jarang dibuka sudah habis waktunya sebelum orang berikutnya datang, jadi 5 detik itu pendek",
          "Tetap tiga server, dan biarkan cache menyimpan halaman selama 45 detik. Kalau 10 menit, orang membaca yang lama",
        ],
      },
      {
        title: "Cache untuk Tiketku",
        question:
          "Cache-nya berhasil sekali, jadi seorang rekan setim mau memasangnya juga untuk halaman Tiketku, selama semenit. 10.000 pengunjung masing-masing membuka halamannya sendiri kira-kira sekali dalam semalam. Apa hasilnya?",
        options: [
          "Hampir tidak ada. Tidak ada yang meminta halaman yang sama dua kali dalam semenit",
          "Database hemat 10.000 pertanyaan dalam semalam",
          "Tiap pengunjung melihat halamannya lebih cepat dari sebelumnya",
        ],
        why: "Cache cuma membantu kalau jawaban yang sama diminta lagi selagi salinannya masih ada. Di sini tiap pengunjung selalu yang pertama. Jadi database tetap mengerjakan semuanya. Dan ini berisiko: satu kesalahan di cache, dan tiket Ana muncul di layar Budi",
      },
    ],
  },
  "what-breaks-first": {
    title: "Apa yang rusak duluan",
    summary: "Ambil tiap bagian sekali, dan lihat siapa yang merasakannya",
    blocks: [
      {
        title: "Selalu ada yang rusak",
        body: "Disk mati, kabel tercabut, dan pembaruan gagal. Jadi jangan tanya apakah sebuah bagian akan rusak, tanya apa yang dilihat orang waktu itu terjadi. Telusuri gambarmu dan ambil satu bagian setiap kali. Kalau tanpa bagian itu seluruh aplikasi hilang, namanya single point of failure. Kamu tidak bisa membuang semuanya, tapi kamu harus tahu yang mana saja.",
      },
      {
        title: "Satu mati",
        prompt:
          "150 orang per detik, sepanjang malam. Di detik 20 satu server berhenti. Balancer butuh 5 detik untuk menyadarinya dan tidak mengirim orang ke sana lagi. Orang yang diarahkan ke sana di detik-detik itu tidak dapat jawaban. Pastikan cuma itu yang salah",
        hints: [
          "Dua server cukup untuk 150 per detik. Setelah detik 20 tinggal berapa?",
          "Yang tersisa harus mengerjakan semuanya sendiri. Satu server sanggup 100, dan yang datang 150",
          "Dengan tiga server masih ada dua yang tersisa, dan itu sanggup 200. Dengan balancer dan database jadinya lima bagian",
        ],
      },
      {
        title: "Masih sendirian",
        question:
          "Tiga server, satu balancer, dan satu database. Satu server boleh mati, dan hampir tidak ada yang merasakannya. Bagian tunggal mana yang masih bisa membuat seluruh aplikasi mati?",
        options: [
          "Tidak ada, karena sekarang bagiannya lima",
          "Database, dan balancer juga",
          "Server yang paling dulu ada",
        ],
        why: "Masing-masing cuma ada satu, dan tidak ada yang bisa melewatinya. Bagian yang wajib ada menambah risiko, dan cadangannya mengurangi risiko. Langkah berikutnya biasanya database kedua, yang siap menggantikan. Untuk banyak aplikasi, punya satu itu risiko yang boleh diambil, asal kamu tahu berapa lama sampai bisa jalan lagi",
      },
      {
        title: "Semuanya, atau cuma sebagian",
        question:
          "Bagian Loket yang ini berhenti. Seberapa banyak aplikasinya yang hilang?",
        groups: ["Seluruh aplikasi", "Satu hal"],
        items: [
          {
            text: "Perusahaan yang mengirimkan emailmu sedang bermasalah",
            why: "Orang tetap bisa melihat-lihat, membeli, dan masuk, asal pembeliannya tidak menunggu emailnya",
          },
          {
            text: "Tidak ada yang membayar nama domainnya, jadi alamatnya tidak jalan lagi",
            why: "Semua server baik-baik saja, tapi tidak ada yang bisa menemukannya",
          },
          {
            text: "Penyimpanan file yang berisi foto tidak bisa dihubungi",
            why: "Dinding fotonya kosong, tapi menjual tiket tidak butuh itu sama sekali",
          },
          {
            text: "Disk dari database satu-satunya rusak",
            why: "Hampir semua halaman membutuhkannya, dan tanpa itu tidak ada yang bisa membeli atau masuk",
          },
          {
            text: "Bank yang mengurus pembayaran kartu sedang mati",
            why: "Sekarang tidak ada yang bisa membeli. Yang sudah punya tiket tetap bisa masuk, dan daftar pertunjukannya masih jalan",
          },
        ],
        hint: "Orang yang sudah punya tiket masih bisa masuk malam ini tidak?",
      },
    ],
  },
  "a-copy-you-tried": {
    title: "Salinan yang sudah kamu coba",
    summary: "Backup baru dihitung setelah kamu pernah mengembalikannya",
    blocks: [
      {
        title: "Halaman yang disobek",
        body: "Misalnya ada yang menjalankan perintah yang salah, dan semua pesanan hilang. Database kedua tidak menolong di sini: dia menyalin semua yang dilakukan yang pertama, jadi sesaat kemudian di sana juga hilang. Kamu butuh salinan dari sebelum kejadian, yang disimpan di tempat lain. Itulah backup. Dan sebelum kamu pernah menghidupkannya kembali, kamu cuma berharap punya backup.",
      },
      {
        title: "Mana yang mengembalikannya",
        question:
          "Loket punya database kedua yang langsung menyalin tiap perubahan, dan backup dari tadi malam. Mana yang menyelamatkanmu di sini?",
        groups: ["Database kedua", "Backup"],
        items: [
          {
            text: "Tengah hari, mesin tempat database terbakar",
            why: "Datanya baik-baik saja, cuma mesinnya yang hilang. Yang satunya punya semuanya sampai tengah hari",
          },
          {
            text: "Seorang rekan setim menghapus semua pesanan, padahal maunya cuma satu",
            why: "Itu langsung ikut disalin. Cari pesanan yang hilang di salinan tadi malam, lalu kembalikan di sebelah yang baru",
          },
          {
            text: "Sejak tadi pagi sebuah bug menulis 0 di semua harga",
            why: "Nolnya ikut disalin. Kembalikan harga lamanya saja, supaya pesanan hari ini tetap ada",
          },
          {
            text: "Sebuah disk mati di tengah penjualan tiket",
            why: "Kamu mau lanjut dalam hitungan menit, tanpa kehilangan penjualan hari ini",
          },
          {
            text: "Ada yang membobol masuk dan mengosongkan semua tabel",
            why: "Tabel kosong juga ikut disalin. Cuma yang tidak bisa mereka jangkau yang masih utuh",
          },
        ],
        hint: "Ada mesin yang rusak, atau datanya sendiri yang diubah dengan salah?",
      },
      {
        title: "Tutup sampai kapan",
        prompt:
          "Mengembalikan backup butuh waktu, karena tiap MB harus disalin. Tulis isi `minutes`: paling cepat berapa menit yang dibutuhkan untuk `gb` GB, kalau tiap detik `speed` MB yang disalin? 1 GB itu 1.000 MB",
        cases: ["disknya lambat", "datanya tidak banyak"],
        hints: [
          "Pertama: itu berapa MB?",
          "MB dibagi MB per detik hasilnya detik. Lalu berapa detik dalam semenit?",
          "Return gb dikali 1000, dibagi speed, dibagi 60",
        ],
      },
      {
        title: "Katanya selesai",
        question:
          'Setiap malam selama setahun, backup-nya bilang "done". Apa yang kamu tahu sekarang?',
        options: [
          "Bahwa ada program yang jalan, bukan bahwa salinannya bagus",
          "Bahwa ada 365 salinan bagus yang bisa dipilih",
          "Bahwa tidak ada yang hilang kalau databasenya rusak",
        ],
        why: "File-nya bisa kosong, setengah jadi, atau cuma bisa dibaca dengan password yang tidak dipegang siapa-siapa. Tahun 2017 GitLab baru tahu di tengah gangguan bahwa backup malamnya selama ini gagal, dan peringatannya tidak pernah sampai. Dan yang masuk setelah tadi malam tetap hilang",
      },
      {
        title: "Kita punya backup",
        question:
          '"Kita aman," kata bos. "Tiap malam kita membuat backup, di mesin yang sama dengan database." Kamu mau memastikannya. Apa yang kamu lakukan, dan apa yang kamu bilang ke bos?',
        sample:
          "Aku ambil backup tadi malam dan mengembalikannya di mesin kosong, lalu melihat apakah pesanan kemarin benar-benar ada di sana. Waktunya aku catat juga, jadi kita tahu berapa lama kita akan tutup. Ke bos aku bilang dua hal. Kalau mesin ini terbakar, backup-nya ikut hilang, jadi harus disimpan di tempat lain. Dan walau semuanya lancar, semua yang terjual sejak tadi malam tetap hilang, jadi kalau itu terlalu banyak, kita harus lebih sering membuatnya.",
      },
    ],
  },
  "checkpoint-basic": {
    title: "Dinding foto",
    summary: "Rancang, uji dengan keramaian, dan pertahankan pilihanmu",
    blocks: [
      {
        title: "Yang diminta pasar malam",
        body: "Malam ini pasar malam membuka dinding foto di aplikasinya. Panitia memperkirakan 20.000 pengunjung. Masing-masing menambahkan 2 foto berukuran 3 MB, dan membuka dindingnya sekitar 15 kali. Sebagian besar terjadi dalam sejam setelah kembang api. Dinding itu menampilkan foto-foto terbaru, dan tidak harus tepat sampai ke detiknya. Kamu punya satu malam untuk merancangnya.",
      },
      {
        title: "Dua angkanya",
        prompt:
          "Hitung dua angka kasar dan cetak berurutan dengan satu `console.log`. Pertama, berapa kali dindingnya dibuka per detik di jam yang ramai, kalau sebagian (`share`) dari semuanya terjadi dalam 3.600 detik itu. Lalu berapa GB foto yang ada setelah malam ini",
        cases: ["pasar malamnya lebih besar"],
        hints: [
          "Yang satu soal satu detik, yang lain menjumlah semalam penuh",
          "Semua pembukaan itu visitors dikali opens, dan sebagian (share) datang di jam yang ramai. Fotonya visitors dikali photos, masing-masing sebesar mb",
          "Yang pertama visitors * opens * share / 3600. Yang kedua visitors * photos * mb / 1000",
        ],
      },
      {
        title: "Apa ditaruh di mana",
        question:
          "Desainmu punya database, penyimpanan file, dan cache. Masing-masing ini tempatnya di mana?",
        groups: ["Database", "Penyimpanan file", "Cache"],
        items: [
          {
            text: "Siapa yang mengambil foto, dan kapan",
            why: "Fakta kecil yang harus tetap ada, dan dipakai untuk mencari serta mengurutkan",
          },
          {
            text: "40.000 gambar dari malam ini, masing-masing 3 MB",
            why: "Gumpalan besar yang tidak pernah berubah. Cukup alamatnya yang harus bisa dicari",
          },
          {
            text: "Halaman depan dinding yang sudah jadi, yang dibuka semua orang dan cepat basi",
            why: "Semua orang meminta hal yang sama, dan telat beberapa detik tidak apa-apa. Kalau hilang, tinggal dibuat lagi",
          },
          {
            text: "Versi 100 KB dari tiap gambar, untuk HP",
            why: "Ini juga gambar, cuma lebih kecil, dan tidak pernah berubah",
          },
          {
            text: "Siapa yang boleh menurunkan foto dari dinding",
            why: "Fakta kecil yang harus langsung benar, juga setelah seseorang kehilangan izin itu",
          },
        ],
        hint: "Kecil atau besar, dan apa yang terjadi kalau hilang?",
      },
      {
        title: "Sejam setelah kembang api",
        prompt:
          "Tepat setelah kembang api, keadaannya lebih parah dari perkiraanmu: 140 orang per detik, di semua bagian dinding. HP mengambil gambarnya langsung dari penyimpanan file, jadi servermu cuma membuat halamannya. Di detik 50 satu server berhenti, dan balancer menyadarinya setelah 5 detik. Buat desain yang tahan, dan yang tidak membuat siapa pun melihat halaman yang lebih tua dari setengah menit",
        hints: [
          "Buka loketnya dan lihat bagian mana yang penuh duluan. Perbaiki yang itu, lalu lihat lagi",
          "Hitung server yang tersisa setelah detik 50. Database tidak sanggup menjawab 140 orang per detik sendirian, dan cache saja tidak cukup kalau tiap halaman mengajukan tiga pertanyaan",
          "Tiga server, jadi masih tersisa dua, cache yang menyimpan halaman selama 20 detik, dan satu pertanyaan per halaman",
        ],
      },
      {
        title: "Pertahankan",
        question:
          "Panitia tidak bisa membaca gambarmu. Jelaskan dalam beberapa kalimat dinding foto itu terdiri dari apa saja dan apa ditaruh di mana. Lalu sebutkan bagian mana yang membuat seluruh dinding mati kalau rusak, dan apa yang sudah kamu lakukan soal itu atau kenapa kamu menerimanya.",
        sample:
          "HP bicara dengan salah satu dari tiga server. Server menulis siapa mengambil foto apa di database, dan menaruh fotonya sendiri di penyimpanan file, tempat HP mengambil versi kecilnya. Halaman dindingnya disimpan di cache selama dua puluh detik, jadi database tidak ditanya hal yang sama terus. Kalau satu server berhenti, masih ada dua, dan itu cukup. Kalau databasenya berhenti, seluruh dinding hilang. Untuk satu malam aku terima, karena ini cuma foto, tapi kita membuat backup dan aku sudah pernah mengembalikannya untuk memastikan itu jalan.",
      },
    ],
  },
}
