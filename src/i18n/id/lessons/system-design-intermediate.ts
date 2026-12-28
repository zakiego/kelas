import type { LessonTexts } from "@/lessons/all"
import type { intermediate as english } from "@/lessons/paths/system-design-intermediate"

type Slug = (typeof english)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["system-design"]["lessons"],
  Slug
> = {
  "servers-that-forget": {
    title: "Server yang pelupa",
    summary: "Kenapa server mana pun harus sama saja dengan yang lain",
    blocks: [
      {
        title: "Sudah login, keluar lagi",
        body: "Loket sekarang punya server kedua, dan orang mengeluh: mereka login, menekan satu tombol, lalu harus login lagi. Tiap ketukan bisa sampai di server lain, dan cuma yang pertama yang ingat mereka. Ini seperti petugas yang mencatat namamu di buku catatannya sendiri. Lain kali kamu dilayani rekannya. Yang dibutuhkan semua orang ditulis di buku bersama, jadi petugas mana pun bisa.",
      },
      {
        title: "Buku catatan siapa",
        question:
          "Ini cuma ada di memori satu server. Apakah orang kena masalah kalau request berikutnya sampai di server lain?",
        groups: ["Pindahkan keluar", "Boleh tinggal"],
        items: [
          {
            text: "Pengunjung mana yang sedang login",
            why: "Server lain tidak kenal dia, jadi dia dimintai password lagi",
          },
          {
            text: "Salinan daftar pertunjukan, disimpan 30 detik",
            why: "Tiap server membuatnya sendiri dari database. Kalau hilang, tinggal dibuat lagi",
          },
          {
            text: "Keranjang orang yang masih memilih kursi",
            why: "Di halaman berikutnya keranjangnya kosong, lalu penuh lagi",
          },
          {
            text: "Foto yang baru diunggah, di disk server itu sendiri",
            why: "Semua server lain bilang fotonya tidak ada, dan server baru mulai dengan disk kosong",
          },
          {
            text: "Sambungan ke database, disiapkan sekali waktu server menyala",
            why: "Tiap server menyiapkan miliknya sendiri, dan pengunjung tidak pernah tahu yang mana yang dipakai",
          },
          {
            text: "Berapa kali pengunjung ini mencoba password yang salah",
            why: "Dengan empat server yang masing-masing menghitung sampai lima, penyerang dapat dua puluh kesempatan",
          },
        ],
        hint: "Apa yang terjadi kalau server ini dimatikan sekarang juga?",
      },
      {
        title: "Bergiliran",
        prompt:
          "Balancer yang paling sederhana memberikan tiap request ke server berikutnya, dan setelah yang terakhir mulai lagi dari awal. Tulis isi `pick`. `turn % servers.length` itu sisa pembagian, jadi hasilnya 0, 1, 2, 0, 1, 2",
        cases: ["servernya dua", "servernya cuma satu"],
        hints: [
          "Harus ada yang berbeda waktu pick dipanggil berikutnya",
          "Ambil server di slot turn % servers.length, dan tambah turn dengan 1 sebelum selesai",
          "Simpan servers[turn % servers.length] di variabel, tambahkan 1 ke turn, lalu return variabelnya",
        ],
      },
      {
        title: "Selalu petugas yang sama",
        question:
          "Seorang rekan setim punya ide lain: biar balancer selalu mengirim tiap pengunjung ke server yang sama. Jadi session boleh tetap di memorinya. Itu jalan. Apa harganya?",
        options: [
          "Tidak ada, karena semua balancer bisa melakukannya untukmu",
          "Tiap request jadi lebih lambat, karena balancer harus mencari orangnya dulu",
          "Kalau server itu berhenti atau diperbarui, pengunjungnya harus login lagi",
        ],
        why: "Namanya sticky session. Itu jalan sampai sebuah server pergi, dan tiap ada versi baru semuanya pergi, satu per satu. Satu server juga bisa kebagian semua pengunjung yang sibuk. Tempat bersama, misalnya database, tidak punya masalah itu, tapi tiap request jadi punya satu perjalanan tambahan",
      },
      {
        title: "Dari dua ke sepuluh",
        question:
          "Server Loket sekarang tidak mengingat apa-apa sendiri. Sebelum penjualan besar, kamu menambah dari dua jadi sepuluh. Apa yang pertama kamu periksa?",
        options: [
          "Apakah semua server punya memori yang sama besar",
          "Apakah databasenya sanggup menerima kiriman dari sepuluh server",
          "Apakah balancer mengirim tiap pengunjung ke server yang sama",
        ],
        why: "Server yang pelupa gampang ditambah. Tapi kesepuluhnya mengirim pertanyaan ke database yang sama, dan masing-masing juga membuka koneksi ke sana. Jadi bottleneck-nya pindah ke satu tempat yang memang mengingat",
      },
    ],
  },
  "when-one-goes-quiet": {
    title: "Waktu satu server diam",
    summary:
      "Bagaimana balancer mengetahuinya, dan berapa ruang yang dibutuhkan",
    blocks: [
      {
        title: "Kamu masih di sana",
        body: "Server yang rusak tidak pamit. Jadi balancer bertanya tiap beberapa detik: kamu masih di sana? Itu namanya health check. Kalau beberapa kali berturut-turut tidak dijawab, balancer tidak mengirim siapa pun ke sana. Sampai saat itu, pengunjung yang kebagian server itu tidak dapat apa-apa. Dan semua yang tadinya dia kerjakan jatuh ke yang lain, jadi mereka butuh ruang untuk itu.",
      },
      {
        title: "Siapa yang masih ikut",
        prompt:
          "Tiap server punya `seen`, yaitu kapan terakhir terlihat, dalam detik. Tulis isi `healthy`: kembalikan cuma server yang terlihat 6 detik lalu atau kurang",
        cases: ["ada yang telat sedikit saja"],
        hints: [
          "Berapa lama yang lalu sebuah server terlihat? now itu waktu saat ini",
          "Itu now - server.seen. Dan filter menyimpan yang kamu jawab iya",
          "Return servers.filter dengan function yang bilang apakah now - server.seen itu 6 atau kurang",
        ],
      },
      {
        title: "Tadinya tiga cukup",
        prompt:
          "230 orang per detik, dan tiga server mengerjakannya dengan mudah. Di detik 20 salah satunya mati, dan tidak ada yang mengecek. Pilih secepat apa balancer harus menyadarinya, dan berapa server yang kamu butuhkan, supaya hampir tidak ada pengunjung yang merasakannya",
        hints: [
          "Biarkan balancer menyadarinya dulu, lalu lihat server yang tersisa",
          "Kalau tidak pernah disadari, satu dari tiga orang terus dikirim ke server yang sudah tidak ada. Kalau disadari, dua server harus mengerjakan 230 per detik",
          "Empat server, jadi masih ada tiga, dan balancer yang menyadarinya setelah 2 detik",
        ],
      },
      {
        title: "Terlalu cepat menghakimi",
        question:
          "Supaya cepat, seorang rekan setim mengatur pengecekannya begini: satu jawaban yang lebih lambat dari sedetik sudah cukup untuk mengeluarkan server. Di malam yang paling ramai semua server jadi lambat. Apa yang terjadi?",
        options: [
          "Yang paling lambat keluar, sisanya dapat kerjaannya, lalu ikut keluar",
          "Yang lambat istirahat, lalu kembali dan lebih cepat dari sebelumnya",
          "Balancer menyalakan server baru untuk menggantikan yang lambat",
        ],
        why: "Server yang sibuk bukan server yang mati. Kalau dikeluarkan, sisanya dapat kerjaan lebih banyak, jadi yang berikutnya juga terlalu lambat, sampai tidak ada yang tersisa. Jadi cek beberapa kali sebelum memutuskan, dan kalau hampir semuanya kelihatan mati, curigai dulu pengecekannya",
      },
      {
        title: "Versi baru",
        question:
          "Kamu punya empat server, dan malam hari butuh tiga. Bagaimana caramu merilis versi baru sementara orang sedang membeli?",
        options: [
          "Keempatnya sekaligus, supaya selesai dalam sepuluh detik",
          "Dua yang paling sibuk dulu, karena itu yang paling penting",
          "Satu per satu, dan masing-masing dicek sebelum dapat pengunjung lagi",
        ],
        why: "Keluarkan satu, biarkan request terakhirnya selesai, perbarui, cek, lalu masukkan lagi. Cadangan yang kamu punya untuk server yang rusak juga yang bisa kamu lepas untuk ini. Tapi artinya versi lama dan baru jalan bersebelahan untuk sementara, jadi dua-duanya harus cocok dengan database yang sama",
      },
    ],
  },
  "do-it-later": {
    title: "Kerjakan nanti",
    summary: "Queue menghilangkan tunggunya, bukan kerjanya",
    blocks: [
      {
        title: "Kertas di tali",
        body: "Setelah Bayar, Loket menggambar tiketnya jadi PDF, mengirim email, dan memberi tahu band-nya. Budi menunggu semuanya. Di lapak makanan caranya lain: petugas mencatat pesananmu, menggantung kertasnya di tali, lalu melayani orang berikutnya. Juru masak mengambil kertasnya kalau sempat. Tali itu namanya queue, dan juru masaknya worker.",
      },
      {
        title: "Apa yang bisa menunggu",
        question:
          'Budi menekan Bayar. Apa yang harus selesai sebelum dia membaca "Kursinya milikmu"?',
        groups: ["Sebelum menjawab", "Di queue"],
        items: [
          {
            text: "Menulis namanya di kursi 14",
            why: "Selama belum ditulis, orang lain bisa mengambil kursinya, dan kalimat itu jadi tidak benar",
          },
          {
            text: "Mengirim email berisi tiketnya",
            why: "Dia sudah tahu tiketnya ada. Kalau emailnya datang sepuluh detik kemudian, tidak ada yang keberatan",
          },
          {
            text: "Mendengar dari bank bahwa uangnya ada",
            why: "Kalau bank bilang tidak, kamu sudah menjanjikan sesuatu yang tidak bisa ditepati",
          },
          {
            text: "Membuat versi kecil dari foto profilnya",
            why: "Tampilkan saja yang besar sampai yang kecil siap",
          },
          {
            text: "Menambahkan penjualan ini ke laporan untuk panitia",
            why: "Mereka membacanya besok pagi",
          },
        ],
        hint: "Kalau ini gagal semenit kemudian, apakah kalimat yang dia baca jadi bohong?",
      },
      {
        title: "Singkirkan PDF-nya",
        prompt:
          "Separuh pengunjung membeli sesuatu, dan menggambar tiket itu sepuluh kali lebih berat dari satu halaman. Sekarang server menggambarnya sebelum menjawab. Berikan tugas itu ke worker di queue, dan lihat berapa lama sampai tiket terakhir selesai",
        hints: [
          "Dengan queue, server cuma menjawab. Berapa yang masih kamu butuhkan untuk 70 orang per detik?",
          "Satu worker mengerjakan 10 tugas per detik, dan waktu paling ramai masuk 35. Ketinggalan beberapa detik tidak apa-apa",
          "Satu server dengan dua worker. Kerjanya tetap ada, cuma selesainya sedikit belakangan. Untuk server yang rusak kamu perlu satu lagi, tapi itu pelajaran sebelumnya",
        ],
      },
      {
        title: "Kapan kosong",
        prompt:
          'Tulis isi `emptyAfter`: ada `waiting` tugas di queue, paling sedikit satu, tiap detik masuk `come` yang baru dan worker menyelesaikan `done`. Berapa detik sampai queue-nya kosong? Kalau tidak pernah kosong, kembalikan `"never"`',
        cases: ["yang masuk lebih banyak dari yang selesai"],
        hints: [
          "Ini antrean di loket lagi. Setelah satu detik berkurang berapa?",
          "Yang benar-benar hilang dari queue tiap detik itu done - come. Kalau hasilnya 0 atau kurang bagaimana?",
          'Kalau done tidak lebih dari come, return "never". Kalau lebih, return waiting dibagi selisih done dan come',
        ],
      },
      {
        title: "Grafik yang tenang",
        question:
          "Sepanjang malam masuk 50 tugas per detik, dan worker mengerjakan 40. Situsnya cepat dan tidak ada yang mengeluh. Apa yang terjadi setelah satu jam?",
        options: [
          "Tidak ada yang istimewa, queue mengurus sisanya sendiri",
          "36.000 tugas menunggu, dan tugas baru butuh 15 menit",
          "Situsnya makin lama makin lambat, jadi kamu pasti sudah menyadarinya",
        ],
        why: "Kelebihan sepuluh per detik itu 36.000 dalam sejam, dan dengan 40 per detik butuh 900 detik. Queue-nya menyembunyikan masalahnya, bukan menyelesaikannya. Jadi pantau umur tugas yang paling tua, dan tentukan apa yang terjadi kalau sudah terlalu tua",
      },
      {
        title: "Semuanya di queue",
        question:
          'Queue-nya sukses, jadi seorang rekan setim mau menaruh pembayaran dan kursinya di sana juga. "Jadi semua halaman cepat." Apa yang kamu bilang? Sebutkan apa yang akan dilihat pengunjung, dan apa yang akan dan tidak akan kamu taruh di queue.',
        sample:
          'Kalau kursinya di queue, kita bilang "kursinya milikmu" sebelum kita tahu itu benar. Semenit kemudian ternyata orang lain yang dapat, dan kita harus menariknya kembali. Bisa saja kita bilang "sedang diproses" dan memberi tahu nanti, tapi untuk satu kursi halaman itu lebih jelek. Queue juga tidak menghilangkan pekerjaan, di malam yang ramai malah makin panjang. Jadi kursi dan pembayaran tetap di depan, karena jawabannya tergantung itu. Email, PDF, dan laporan masuk queue.',
      },
    ],
  },
  "twice-is-normal": {
    title: "Dua kali itu biasa",
    summary: "Pesan bisa datang lagi, jadi buat tugasnya aman diulang",
    blocks: [
      {
        title: "Sudah selesai atau belum",
        body: "Seorang worker mengambil kertas, jadi satu tugas, menagih kartu Budi, lalu listrik mati. Apakah kertasnya sudah dicoret? Queue tidak bisa tahu apa yang sudah dia lakukan, jadi pesan yang sama diberikan ke worker lain. Itu cara yang aman, karena pilihan lainnya adalah tugas yang hilang. Tapi sekarang Budi membayar dua kali, kecuali worker kedua bisa melihat bahwa ini sudah dikerjakan.",
      },
      {
        title: "Kalau jalan dua kali",
        question:
          "Pesan yang sama datang dua kali berturut-turut, dan worker melakukan persis ini setiap kali. Apakah hasilnya masih benar?",
        groups: ["Masih benar", "Jadi salah"],
        items: [
          {
            text: "Ubah status pesanan 7 jadi lunas",
            why: "Setelah yang kedua, isinya sama dengan setelah yang pertama",
          },
          {
            text: "Kurangi jumlah kursi kosong dengan 1",
            why: "Tiap kali jalan berkurang lagi, jadi ada kursi yang hilang tanpa dibeli siapa pun",
          },
          {
            text: "Kirim email berisi tiket ke Budi",
            why: "Dia dapat dua. Bukan bencana, tapi dia akan bertanya apakah dia juga membayar dua kali",
          },
          {
            text: "Gambar PDF tiket 7 dan simpan sebagai ticket-7.pdf",
            why: "File yang sama ditimpa dengan gambar yang sama. Yang terbuang cuma sedikit kerja",
          },
          {
            text: "Kembalikan 50 ribu ke kartu pasar malam Ana",
            why: "Uang yang ditambahkan akan ditambahkan lagi, jadi dia dapat 100 ribu",
          },
          {
            text: "Tulis nama Siti di kursi 15",
            why: "Namanya sudah ada di sana, dan tetap di sana",
          },
        ],
        hint: "Bandingkan keadaannya setelah satu kali dan setelah dua kali. Ada bedanya?",
      },
      {
        title: "Lihat apakah sudah dikerjakan",
        prompt:
          "Aplikasinya membuat `id` sekali untuk tiap pesanan, jadi id-nya sama kalau pesannya datang lagi. Tulis isi `handle`: tagih `amount` cuma untuk yang pertama. `done` itu sebuah `Set`: `done.has(id)` bilang apakah ada di dalamnya, dan `done.add(id)` memasukkannya. Di dunia nyata daftar itu ada di database, tempat semua worker bisa melihatnya",
        cases: [
          "satu pesan datang empat kali",
          "orang memang sengaja membeli yang sama dua kali",
        ],
        hints: [
          "Bagian mana dari pesannya yang memberitahumu bahwa ini yang sama lagi? Dua orang bisa membayar jumlah yang sama",
          "Lihat dulu apakah message.id ada di done. Kalau ada, tidak ada lagi yang harus dikerjakan",
          "Kalau done.has(message.id), return. Kalau tidak, tambahkan message.amount ke charged dan message.id ke done",
        ],
      },
      {
        title: "Di antara dua baris",
        question:
          "Di dunia nyata `done` dan tagihannya ada di database, sebagai dua langkah terpisah: tagih dulu, lalu catat bahwa sudah selesai. Listrik mati tepat di antaranya. Apa yang terjadi?",
        options: [
          "Pesannya datang lagi, dan Budi membayar dua kali",
          "Tidak ada, karena daftarnya mencegah yang kedua kali",
          "Tagihannya hilang, jadi Budi tidak membayar sama sekali",
        ],
        why: "Celahnya cuma jadi lebih kecil. Kalau urutannya dibalik, yang hilang tagihannya. Di database sendiri, dua perubahan itu bisa jadi satu transaction, jadi dua-duanya terjadi atau tidak sama sekali, dan id-nya cuma boleh ada sekali di daftar, supaya dua worker di saat yang sama tidak bisa sama-sama melakukannya. Kalau tagihannya di bank, kirim id yang sama setiap kali, supaya bank bisa melihat bahwa ini ulangan",
      },
      {
        title: "Tepat satu kali",
        question:
          'Sebuah queue yang bisa dibeli bertuliskan "exactly once" di kotaknya. Worker-mu mengambil pesan, mengirim email lewat perusahaan lain, lalu mati. Boleh berhenti memikirkan pengulangan?',
        options: [
          "Boleh, karena persis untuk itulah kamu membayar",
          "Boleh, kalau pengaturan itu menyala di queue dan di worker",
          "Tidak, dia tidak tahu apakah emailnya sudah keluar",
        ],
        why: "Janji seperti itu berlaku untuk yang terjadi di dalam queue itu sendiri. Begitu sebuah tugas melakukan sesuatu di luar, misalnya email atau pembayaran, selalu ada saat di mana tidak ada yang tahu apakah itu sudah terjadi. Yang jalan itu mengirim paling sedikit sekali, dan memastikan dua kali hasilnya sama dengan sekali",
      },
    ],
  },
  "the-last-seat": {
    title: "Kursi terakhir",
    summary:
      "Dua server melihat di saat yang sama, dan dua-duanya melihat kosong",
    blocks: [
      {
        title: "Tadi masih kosong",
        body: "Ana dan Budi sama-sama mau kursi 14. Dua server melihat ke database di saat yang sama, dan dua-duanya melihat kursinya kosong. Dua-duanya menulis nama, dan yang terakhir yang menang.\n\nSekarang Ana sudah membayar kursi yang tertulis nama Budi. Melihat dulu lalu menulis itu menyisakan celah, dan di hari yang ramai selalu ada yang masuk ke situ. Satu server pun bisa begini, kalau mengerjakan dua request sekaligus.",
      },
      {
        title: "Urutannya bagaimana",
        question:
          "Ini yang dilakukan kedua server. Setelah baris mana dua-duanya mengira kursi itu boleh mereka berikan?",
        code: "1  red:  apakah kursi 14 kosong?   ya\n2  blue: apakah kursi 14 kosong?   ya\n3  red:  kursi 14 milik Ana\n4  blue: kursi 14 milik Budi",
        options: [
          "Setelah baris 1, karena red sudah melihat",
          "Setelah baris 2, karena dua-duanya dapat ya",
          "Setelah baris 3, karena red sudah menulis nama",
        ],
        why: "Blue tidak pernah melihat lagi setelah jawaban ya, jadi baris 3 tidak mengubah apa-apa untuknya. Jawaban tentang sesuatu yang bisa berubah sudah basi begitu kamu menerimanya. Pemeriksaannya harus jadi bagian dari penulisannya",
      },
      {
        title: "Periksa dan tulis sekaligus",
        prompt:
          "Tulis satu `UPDATE` yang memberikan kursi 14 ke Ana, tapi cuma kalau belum ada yang punya. Kursi yang kosong punya `NULL` di kolom `buyer`. Database mengerjakan satu perubahan pada satu waktu untuk sebuah baris, jadi tidak ada yang bisa menyela",
        cases: ["Budi lebih cepat sedikit"],
        hints: [
          "Baris yang kamu ubah harus memenuhi dua hal: itu kursi 14, dan masih kosong",
          "Dua-duanya masuk di WHERE. Dan NULL ditanyakan dengan IS",
          "UPDATE seats, SET buyer jadi 'Ana', WHERE id = 14 AND buyer IS NULL",
        ],
      },
      {
        title: "Apa yang kamu bilang ke Budi",
        question:
          "Dua server mengirim `UPDATE` seperti itu. Bagaimana server Budi tahu apa yang harus ditampilkan di layarnya?",
        options: [
          "Dari berapa baris yang berubah, dan 0 berarti sudah diambil",
          "Dari melihat dulu apakah masih kosong, baru mengirim UPDATE",
          "Dari error-nya, karena tanpa error kursinya pasti miliknya",
        ],
        why: "Database bilang berapa baris yang dia ubah. Kalau 1, kursinya miliknya. Kalau 0, sudah diambil, lalu kamu lihat nama siapa yang ada di sana, karena bisa saja namanya sendiri dari sesaat tadi. Itu bukan error, jadi tanpa angka itu kamu akan bilang ke dua-duanya bahwa mereka dapat",
      },
      {
        title: "Sepuluh menit untuk membayar",
        prompt:
          "Selama orang membayar, kursinya ditahan untuk dia sampai `heldUntil`. Kalau dia pergi, mulai saat itu kursinya kosong lagi. Tulis isi `isFree`, untuk warna di denah kursi: tidak ada `buyer` (isinya `null`), dan pada `now` sudah tidak ada yang menahannya. Mengambil kursinya sungguhan tetap satu `UPDATE`, dengan pemeriksaan yang sama di dalamnya",
        cases: ["belum pernah ada yang menahannya"],
        hints: [
          "Dua hal harus benar di saat yang sama",
          "Yang satu soal seat.buyer. Yang lain membandingkan seat.heldUntil dengan now",
          "Kembalikan seat.buyer === null && seat.heldUntil <= now",
        ],
      },
    ],
  },
  "slow-them-down": {
    title: "Perlambat mereka",
    summary: "Menolak beberapa orang membuatnya tetap jalan untuk yang lain",
    blocks: [
      {
        title: "Semangkuk koin",
        body: "Di bom-bom car ada semangkuk koin. Tanpa koin tidak bisa naik. Tiap beberapa detik jatuh satu koin baru, dan mangkuk yang penuh tetap penuh. Jadi serombongan teman bisa masuk bareng, tapi tidak ada yang naik semalaman. Itulah rate limiter, dan jenis yang ini namanya token bucket. Yang ditolak langsung tahu saat itu juga, dan bisa kembali lagi.",
      },
      {
        title: "Isi dulu",
        prompt:
          "Tidak perlu ada yang memasukkan koinnya satu per satu. Waktu ada yang datang, hitung berapa yang masuk sejak `last`: `RATE` untuk tiap detik, tapi isi mangkuknya tidak pernah lebih dari `SIZE`. Lalu ambil satu dan kembalikan `true`, atau kembalikan `false` kalau isinya kurang dari satu. `Math.min(a, b)` itu yang lebih kecil dari keduanya",
        cases: ["ada yang terus mencoba tiap detik"],
        hints: [
          "Tiga hal berurutan: isi mangkuknya untuk waktu yang sudah lewat, ingat now, lalu lihat apakah ada koin",
          "Koin barunya (now - last) * RATE. Isi mangkuknya yang lebih kecil antara SIZE dan jumlah barunya. Lakukan juga waktu menolak, kalau tidak waktunya terhitung dua kali",
          "tokens = Math.min(SIZE, tokens + (now - last) * RATE), lalu last = now. Kalau kurang dari 1, return false. Kalau tidak, kurangi 1 dan return true",
        ],
      },
      {
        title: "Semua atau sebagian besar",
        prompt:
          "Band-nya membagikan link dan datang 400 orang per detik. Database menjawab 180. Biarkan semua masuk dan lihat siapa yang dapat jawaban. Lalu cari berapa yang bisa kamu izinkan masuk, supaya semua yang masuk juga dapat jawaban. Di sini, yang diminta kembali nanti tidak datang lagi. Orang sungguhan mencoba lagi, jadi beri tahu kapan",
        hints: [
          "Tanpa batas, semua orang menunggu database yang sama, dan hampir semuanya pergi dengan tangan kosong",
          "Izinkan sedikit di bawah kemampuan bagian yang paling penuh. Menambah server tidak membuat databasenya lebih cepat",
          "Izinkan 170 per detik. Dua server cukup untuk itu",
        ],
      },
      {
        title: "Mangkuknya untuk siapa",
        question:
          "Script seseorang meminta seribu halaman per detik. Kamu mau satu mangkuk untuk tiap pengunjung, bukan satu untuk semua. Dihitung menurut apa?",
        options: [
          "Menurut alamat IP, karena tiap pengunjung punya miliknya sendiri",
          "Menurut akun, ditambah batas yang lebih longgar per alamat IP",
          "Menurut nama browser-nya, karena script tidak punya nama itu",
        ],
        why: "Satu sekolah atau satu jaringan seluler bisa berbagi satu alamat IP, jadi batas yang ketat di sana mengunci orang yang tidak salah apa-apa. Satu akun itu satu orang, dan batas yang longgar menahan script yang tidak login. Apa pun yang dikatakan browser tentang dirinya, script juga bisa mengatakannya. Dan kalau servernya sepuluh, mangkuknya harus di tempat bersama, kalau tidak semua orang dapat sepuluh",
      },
      {
        title: "Cara menolak",
        question:
          "Mangkuk seseorang kosong. Apa yang kamu kirim sebagai jawaban?",
        options: [
          "Tidak ada sama sekali, supaya mereka menyerah dan pergi sendiri",
          "200 dengan halaman kosong, supaya tidak kelihatan rusak",
          "429 Too Many Requests, dengan lama menunggunya",
        ],
        why: "Penolakan yang cepat hampir tidak ada biayanya, dan pihak lain tahu harus bagaimana. Header `Retry-After` bilang harus menunggu berapa detik. Kalau yang penuh bukan mangkuknya tapi seluruh situs, 503 yang bilang begitu. Tanpa jawaban, orang terus menunggu lalu menekan lagi, dan itu malah menambah kerjamu",
      },
    ],
  },
  "copies-of-the-data": {
    title: "Salinan datanya",
    summary: "Salinan untuk dibaca bisa ketinggalan sebentar",
    blocks: [
      {
        title: "Tadi kan sudah kuubah",
        body: "Kebanyakan orang cuma membaca. Jadi Loket punya beberapa salinan database untuk dibaca, namanya replica. Semua perubahan masuk ke yang utama, dan salinannya menyusul, biasanya dalam sedetik. Ana mengganti namanya, halamannya dimuat lagi, dan yang muncul nama lamanya. Dia membaca salinan yang belum dengar. Tidak ada yang rusak, tapi baginya kelihatan seperti tidak tersimpan.",
      },
      {
        title: "Tiketku mana",
        prompt:
          "Satu database tidak sanggup sendirian untuk 260 orang per detik. Tambah salinan untuk dibaca, dan perhatikan orang yang baru saja membeli: apakah tiketnya kelihatan di halaman berikutnya? Mereka melihatnya setengah detik kemudian, dan salinan ketinggalan sekitar sedetik",
        hints: [
          "Cukupkan dulu salinannya, supaya tidak ada yang mengantre. Lalu lihat siapa yang tidak melihat perubahannya sendiri",
          "Ada satu tempat yang tidak pernah ketinggalan. Siapa yang harus membaca di sana, dan siapa yang tidak?",
          "Tiga salinan, dan biarkan orang membaca perubahannya sendiri dari yang utama",
        ],
      },
      {
        title: "Siapa membaca di mana",
        prompt:
          'Yang mengubah sesuatu kurang dari `BEHIND` detik lalu membaca dari database utama, dan yang lain dari salinan. `changed` itu sebuah `Map` berisi perubahan terakhir tiap pengunjung. Tulis isi `readFrom`, supaya hasilnya `"main"` atau `"copy"`. Kalau servernya lebih dari satu, waktu itu disimpan di cookie atau tempat bersama lainnya, sama seperti login',
        cases: ["selisihnya pas di batas", "jamnya baru mulai"],
        hints: [
          "Siti belum pernah mengubah apa-apa. Jadi lihat dulu apakah dia ada di changed",
          "Itu berapa lama yang lalu? Hitung now dikurangi isi changed untuk orang itu",
          'Kalau changed.has(who) dan now - changed.get(who) kurang dari BEHIND, return "main". Selain itu return "copy"',
        ],
      },
      {
        title: "Tanya ke yang mana",
        question:
          "Salinannya bisa ketinggalan beberapa detik. Masing-masing ini membaca di mana?",
        groups: ["Salinan boleh", "Yang utama"],
        items: [
          {
            text: "Daftar semua pertunjukan minggu ini",
            why: "Pengunjung tidak bisa melihat bahwa ini sudah berumur dua detik",
          },
          {
            text: "Apakah tiket ini sudah dipakai di pintu masuk",
            why: "Dua teman dengan satu tiket masuk dengan selisih kurang dari sedetik. Dan di sana, memeriksa dan memakainya harus satu langkah",
          },
          {
            text: "Profilmu sendiri, tepat setelah disimpan",
            why: "Kalau yang muncul yang lama, kamu mengira gagal lalu menyimpan lagi",
          },
          {
            text: "Jumlah pengunjung di dashboard panitia",
            why: "Mereka melihat naik turunnya. Beberapa detik tidak mengubah itu",
          },
          {
            text: "Sisa saldo kartu pasar malam, tepat sebelum kamu menguranginya",
            why: "Kalau memutuskan dengan saldo lama, orang bisa memakainya dua kali. Di sana juga, memeriksa dan mengurangi itu satu langkah",
          },
          {
            text: "Foto kemarin yang dibuka seseorang dari sebuah link",
            why: "Sudah sehari tidak berubah, jadi isinya sama di mana-mana",
          },
        ],
        hint: "Apakah ada yang diputuskan dengan jawaban ini, atau ada yang akan mengira gagal?",
      },
      {
        title: "Tidak tersimpan",
        question:
          'Seorang pengunjung menulis: "Aku ganti nama tiga kali, dan baru yang ketiga berhasil." Di database kamu melihat tiga perubahan, dan semuanya berhasil. Ada dua salinan untuk dibaca. Apa yang terjadi, dan apa yang akan kamu ubah?',
        sample:
          "Sebenarnya setiap kali berhasil. Perubahannya masuk ke database utama, dan halaman setelahnya dibaca dari salinan yang ketinggalan sedetik. Jadi dia melihat nama lamanya dan mencoba lagi. Yang ketiga kebetulan salinannya sudah menyusul. Aku akan mengarahkan orang yang baru mengubah sesuatu ke database utama selama beberapa detik. Yang lain tetap membaca dari salinan, kalau tidak yang utama kewalahan lagi. Kalau orang lain melihat nama barunya sedetik kemudian, tidak ada yang keberatan.",
      },
    ],
  },
  "when-the-copy-is-gone": {
    title: "Waktu salinannya hilang",
    summary: "Kenapa cache bisa menumbangkan database",
    blocks: [
      {
        title: "Papannya dihapus",
        body: "Papan berisi pertunjukan dihapus tiap 10 menit, lalu ditulis lagi. Di malam yang sepi, satu petugas berjalan ke buku besar untuk itu. Di malam yang ramai, semua orang bertanya selagi papannya kosong, dan semua petugas berlari untuk halaman yang sama. Itulah cache stampede. Databasenya baik-baik saja selama cache yang bekerja, jadi tidak ada yang menduganya.",
      },
      {
        title: "Tiap sepuluh detik",
        prompt:
          "Tiga halaman, 280 orang per detik, dan database butuh 2 detik untuk menyiapkan satu halaman. Cache menyimpannya 10 detik. Lihat apa yang terjadi tiap kali cache-nya kosong. Kalau salinannya tidak ada, kamu juga bisa mengirim satu request saja ke database dan membiarkan yang lain menunggu jawaban itu",
        hints: [
          "Lihat antreannya. Kapan memanjang, dan itu bersamaan dengan apa?",
          "Dalam 2 detik tanpa salinan, ratusan orang menanyakan hal yang sama. Berapa yang benar-benar harus dijawab database?",
          "Biarkan satu orang mewakili semua. Lalu cache boleh menyimpan halaman 10 atau 30 detik",
        ],
      },
      {
        title: "Satu mewakili semua",
        prompt:
          "`database(page)` butuh 2 detik. Kalau ada yang meminta `page` yang sudah dalam perjalanan, biarkan dia menunggu jawaban yang sama. Tulis isi `load`. `coming` itu `Map` berisi promise. Kalau sudah selesai, keluarkan lagi halamannya dengan `coming.delete(page)`, juga kalau databasenya gagal, supaya error itu tidak tinggal selamanya. `promise.finally(go)` memanggil `go` di kedua keadaan",
        cases: [
          "mereka mau halaman yang berbeda",
          "databasenya gagal di kali pertama",
          "nanti ada yang meminta lagi",
        ],
        hints: [
          "Promise bisa disimpan di Map sebelum selesai, dan banyak yang bisa await promise yang sama",
          "Taruh database(page) di coming tanpa await. Kalau await dulu, pengunjung kedua menemukan Map yang kosong",
          "Kalau coming belum punya halamannya, isi dengan database(page).finally(() => coming.delete(page)). Lalu return coming.get(page)",
        ],
      },
      {
        title: "Semua di detik yang sama",
        question:
          "Jam 8 kamu mengisi cache dengan 5.000 halaman yang populer, dan masing-masing disimpan tepat 10 menit. Untuk tiap halaman cuma satu request yang boleh ke database. Apa yang terjadi jam 8:10?",
        options: [
          "Tidak ada yang istimewa, karena cuma satu request per halaman yang lolos",
          "Semuanya habis sekaligus, jadi bisa sampai 5.000 pertanyaan",
          "Cache melihat sedang ramai, dan menyimpannya sedikit lebih lama",
        ],
        why: "Satu per halaman tetap saja 5.000 halaman. Beri masing-masing waktu yang sedikit berbeda, misalnya 10 menit ditambah atau dikurangi sedikit secara acak, jadi habisnya tersebar selama beberapa menit. Banyak situs juga tetap menampilkan salinan lama selama satu request mengambil yang baru, jadi tidak ada yang harus menunggu",
      },
      {
        title: "Setelah mulai ulang",
        question:
          "Cache punya 500.000 halaman yang berbeda, dan menjawab 95 dari 100 pertanyaan. Database mengerjakan 5 sisanya, dan 50% sibuk karenanya. Lalu cache-nya mulai ulang, dan kosong. Apa yang didapat database?",
        options: [
          "Dua puluh kali lipat, sepuluh kali dari yang dia sanggup",
          "Sedikit lebih banyak selama sedetik, lalu cache-nya penuh lagi",
          "Sama seperti sebelumnya, karena cache cuma membuat lebih cepat",
        ],
        why: "Dari 5 ke 100 itu dua puluh kali lipat, untuk database yang sudah 50% sibuk. Dia tidak bisa menjawab, dan cache-nya juga tidak bisa terisi. Cache yang tidak bisa kamu tinggalkan bukan tambahan lagi. Itu bagian yang bisa menumbangkan semuanya, jadi setelah mulai ulang izinkan orang masuk pelan-pelan",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Penjualan tiketnya",
    summary: "50.000 orang jam sepuluh untuk 8.000 tiket",
    blocks: [
      {
        title: "Jam sepuluh tepat",
        body: "Band paling terkenal di negeri ini main di pasar malam. Ada 8.000 tiket, dan penjualannya mulai besok jam 10:00. Sekitar 50.000 orang akan datang tepat di detik itu. Tahun lalu situsnya mati selama satu jam, ada yang membayar dua kali, dan satu kursi terjual ke tiga keluarga. Kamu dapat satu hari untuk mengubah desainnya.",
      },
      {
        title: "Jual satu kursi",
        prompt:
          'Tulis isi `sell`. Request yang sama bisa datang dua kali, dengan `id` yang sama, dan jawabannya harus sama dengan yang pertama. Kursi untuk yang meminta duluan: kembalikan `"yours"`, atau `"taken"` untuk semua yang datang setelahnya. `sold` berisi pembeli tiap kursi, dan `answers` untuk apa yang sudah dijawab ke tiap `id`',
        cases: [
          "penolakan datang dua kali, dan kursinya kosong lagi di antaranya",
          "orang yang sama memang meminta untuk kedua kalinya",
        ],
        hints: [
          "Pertama: apakah request ini sudah pernah kamu jawab?",
          "Kalau belum, lihat apakah kursinya sudah terjual. Apa pun jawabanmu, catat di bawah id-nya",
          "Kalau answers.has(id), return itu. Kalau sold belum punya kursinya, masukkan pembelinya dan jawab yours, kalau sudah taken. Simpan jawabannya di answers, lalu return",
        ],
      },
      {
        title: "Gladi bersih",
        prompt:
          "Kamu berlatih dengan sebagian kecil dari keramaiannya: 500 orang per detik. Lima belas dari seratus membeli sesuatu, dan tiap tiket itu tugas yang lambat. Di detik 30 satu server mati, dan balancer menyadarinya setelah 5 detik. Pastikan yang masuk cepat dilayani, dan jangan menolak lebih banyak orang dari yang perlu. Untuk penjualan sungguhan juga ada ruang tunggu di depannya",
        hints: [
          "Ubah satu hal setiap kali, dan lihat apa yang penuh. Ada tiga masalah yang bertumpuk: keramaiannya, tugas yang lambat, dan databasenya",
          "Izinkan masuk sebanyak yang sanggup dikerjakan server setelah salah satunya mati. Dan halamannya sama untuk semua orang, jadi cache 2 detik saja sudah sangat meringankan database",
          "Izinkan 250 masuk, dengan empat server, cache 2 detik, dan dua worker",
        ],
      },
      {
        title: "Satu jam kemudian",
        question:
          "Sekarang jam 11:00, dan kamu melihat hal-hal ini. Mana yang memang bagian dari rencana?",
        groups: ["Bagian dari rencana", "Bangunkan orang"],
        items: [
          {
            text: "Satu dari tiga pengunjung membaca: sedang ramai, coba lagi dalam 20 detik",
            why: "Itu limiter-nya. Semua yang lolos dapat jawaban dengan cepat",
          },
          {
            text: "Email paling tua di queue berumur 40 menit, dan jam 10:45 tadi 25",
            why: "Worker-nya tidak sanggup mengejar. Nanti malam orang berdiri di pintu masuk tanpa tiket",
          },
          {
            text: "Jumlah kursi kosong di halaman depan ketinggalan 3 detik",
            why: "Itu dari cache. Yang menentukan diperiksa waktu orang benar-benar membeli",
          },
          {
            text: "Pesan pembayaran yang sama masuk dua kali, dan yang kedua tidak melakukan apa-apa",
            why: "Pesan memang kadang datang lagi, dan id-nya bekerja dengan baik",
          },
          {
            text: "Nama Siti dan Dodi sama-sama ada di tiket untuk kursi 212",
            why: "Di suatu tempat, memeriksa dan menulis bukan satu langkah. Ini akan terjadi lagi",
          },
        ],
        hint: "Apakah ini memang kamu pilih, atau kamu tidak bisa menjelaskannya ke pengunjung?",
      },
      {
        title: "Jelaskan ke band-nya",
        question:
          "Manajer band bertanya: \"Kenapa ada penggemar yang dapat pesan 'coba lagi nanti', padahal kami membayar untuk situs yang jalan?\" Jelaskan supaya orang tanpa latar belakang komputer mengerti. Dan sebutkan apa yang kamu lakukan supaya tidak ada yang membayar dua kali dan tidak ada kursi yang terjual dua kali.",
        sample:
          "Jam sepuluh datang jauh lebih banyak orang dari yang bisa dilayani situsnya dalam satu detik. Kalau semuanya kami izinkan masuk, semua menunggu, semua menyerah, dan tidak ada yang membeli, seperti tahun lalu. Jadi kami mengizinkan sebanyak yang benar-benar bisa kami layani, dan langsung bilang ke yang lain untuk mencoba lagi sebentar lagi. Semua tiket tetap terjual. Tiap pesanan dapat nomor sendiri, sebelum ada yang menekan Bayar. Kalau yang sama datang dua kali, kami melihat nomornya dan tidak menagih lagi. Dan kursi cuma diberi nama kalau tepat di saat itu masih kosong, dalam satu langkah, jadi yang kedua selalu diberi tahu bahwa kursinya sudah diambil.",
      },
    ],
  },
}
