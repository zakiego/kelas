import type { LessonTexts } from "@/lessons/all"
import type { intermediate as english } from "@/lessons/paths/system-design-intermediate"

type Slug = (typeof english)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["system-design"]["lessons"],
  Slug
> = {
  "servers-that-forget": {
    title: "Server yang stateless",
    summary:
      "Jangan simpan apa pun di satu server kalau yang lain juga membutuhkannya",
    blocks: [
      {
        title: "Server mana pun harus bisa menjawab",
        body: "Loket sekarang punya dua server, dan pengunjung mengeluh: sudah login, menekan satu tombol, lalu harus login lagi. Load balancer mengirim setiap request ke salah satu dari dua server itu, dan tidak selalu ke server yang sama. Server pertama menyimpan login-nya di memorinya sendiri, jadi server kedua tidak tahu siapa pengunjung itu.\n\nSolusinya: jangan simpan apa pun di satu server kalau server lain membutuhkannya. Login-nya disimpan di tempat yang dipakai bersama, misalnya database. Server seperti itu disebut stateless. Server mana pun bisa menjawab request apa pun, jadi kamu bisa menambah atau kehilangan satu server tanpa masalah.\n\nDi gambar ini, setiap petugas adalah server. Buku catatannya sendiri adalah memorinya, dan buku besar adalah database bersama.",
      },
      {
        title: "Tentukan apa yang boleh ada di satu server",
        question:
          "Semua ini cuma ada di memori atau disk satu server. Mana yang jadi masalah kalau request berikutnya masuk ke server lain?",
        groups: ["Pindahkan keluar", "Boleh tinggal"],
        items: [
          {
            text: "Pengunjung mana yang sedang login",
            why: "Server lain tidak kenal pengunjung ini, jadi password-nya diminta lagi",
          },
          {
            text: "Salinan daftar pertunjukan, yang dibuang setelah 30 detik",
            why: "Setiap server membuat salinannya sendiri dari database, dan kalau hilang tinggal dibuat yang baru",
          },
          {
            text: "Keranjang pengunjung yang masih memilih kursi",
            why: "Di server lain keranjangnya kosong, jadi kursinya seperti hilang lalu muncul lagi",
          },
          {
            text: "Foto yang baru diunggah, disimpan di disk server itu sendiri",
            why: "Server lain tidak punya file itu, dan server baru mulai dengan disk kosong",
          },
          {
            text: "Koneksi ke database, yang dibuka server waktu mulai jalan",
            why: "Setiap server membuka koneksinya sendiri, dan pengunjung tidak pernah tahu mana yang dipakai",
          },
          {
            text: "Berapa kali pengunjung ini salah mengetik password",
            why: "Kalau empat server masing-masing membolehkan lima percobaan, penyerang dapat dua puluh",
          },
        ],
        hint: "Bayangkan server ini dimatikan sekarang juga. Apakah ada yang hilang padahal dibutuhkan pengunjung?",
      },
      {
        title: "Beri setiap server giliran",
        prompt:
          "Load balancer yang paling sederhana memberikan setiap request ke server berikutnya, dan setelah yang terakhir mulai lagi dari yang pertama. Ini namanya round robin. Tulis isi `pick`: kembalikan server yang sedang dapat giliran, dan pastikan panggilan berikutnya mengembalikan server setelahnya. `turn` menghitung request sejauh ini. `%` memberikan sisa pembagian, jadi dengan 3 server `turn % servers.length` hasilnya 0, 1, 2, 0, 1, 2",
        cases: ["servernya dua", "servernya cuma satu"],
        hints: [
          "Waktu pick dipanggil lagi, yang dikembalikan harus server lain. Variabel mana yang membuatnya begitu?",
          "turn % servers.length adalah slot servernya di array. Setelah dipakai, turn harus bertambah 1",
          "Simpan servers[turn % servers.length] di variabel, tambah turn dengan 1, lalu return variabel itu",
        ],
      },
      {
        title: "Selalu kirim pengunjung ke server yang sama",
        question:
          "Seorang rekan setim punya ide lain: load balancer selalu mengirim pengunjung ke server yang sama. Jadi server itu bisa menyimpan login-nya di memori. Cara ini jalan. Apa ruginya?",
        options: [
          "Tidak ada, karena semua load balancer bisa melakukannya",
          "Setiap request jadi lebih lambat, karena balancer harus mencari pengunjungnya dulu",
          "Kalau server itu berhenti atau diperbarui, pengunjungnya harus login lagi",
        ],
        why: "Ini namanya sticky session. Login-nya tetap cuma ada di satu server, jadi hilang kalau server itu mati. Dan setiap ada versi baru aplikasinya, semua server mulai ulang satu per satu. Bisa juga satu server kebagian sebagian besar pengunjung yang sibuk. Tempat bersama tidak punya masalah ini, tapi setiap request jadi butuh satu pertanyaan tambahan",
      },
      {
        title: "Dari dua server ke sepuluh",
        question:
          "Server Loket sekarang stateless. Sebelum penjualan besar, kamu menambah dari dua server jadi sepuluh. Apa yang harus dicek duluan?",
        options: [
          "Apakah semua server punya memori yang sama besar",
          "Apakah databasenya sanggup menerima pertanyaan dari sepuluh server",
          "Apakah balancer mengirim setiap pengunjung ke server yang sama",
        ],
        why: "Server yang stateless gampang ditambah, tapi semuanya memakai database yang sama. Sepuluh server bisa mengirim pertanyaan lima kali lebih banyak dari dua, dan setiap server membuka koneksinya sendiri. Jadi databasenya yang jadi bottleneck, dan saat itu menambah server tidak membantu",
      },
    ],
  },
  "when-one-goes-quiet": {
    title: "Health check",
    summary:
      "Cari tahu bagaimana load balancer menyadari ada server yang rusak",
    blocks: [
      {
        title: "Health check menanyakan apakah server masih menjawab",
        body: "Server yang rusak tidak memberi tahu siapa-siapa. Server itu cuma berhenti menjawab. Jadi load balancer harus mencari tahu sendiri. Setiap beberapa detik, setiap server dikirimi request kecil, dan itu namanya health check. Kalau sebuah server beberapa kali berturut-turut tidak menjawab, balancer berhenti mengirim pengunjung ke sana.\n\nAda dua akibatnya. Sampai balancer menyadarinya, sebagian pengunjung masih dikirim ke server yang rusak, dan mereka tidak dapat jawaban. Kalau servernya tiga, itu satu dari tiga orang.\n\nDan setelah itu, server yang lain dapat semua kerjanya. Kalau tiga server 80% sibuk lalu satu rusak, dua yang tersisa harus mengerjakan 120%, dan itu tidak sanggup. Jadi kamu butuh ruang yang cukup untuk kehilangan satu server.",
      },
      {
        title: "Sisakan server yang masih menjawab",
        prompt:
          "Setiap server punya `name`, dan `seen`, yaitu detik terakhir server itu menjawab health check. `now` adalah detik sekarang. Tulis isi `healthy`: kembalikan array berisi server yang terakhir menjawab 6 detik lalu atau kurang",
        cases: ["satu server terlambat satu detik"],
        hints: [
          "Berapa detik yang lalu sebuah server terakhir menjawab? Untuk itu kamu butuh now dan seen",
          "Itu now - server.seen. Array punya method yang cuma menyimpan isi yang membuat function-mu mengembalikan true",
          "Return servers.filter dengan function yang menerima server dan mengembalikan apakah now - server.seen itu 6 atau kurang",
        ],
      },
      {
        title: "Kehilangan satu server waktu datang 230 orang per detik",
        prompt:
          "230 orang datang per detik, dan tiga server yang masing-masing sanggup 100 request per detik cukup untuk itu. Di detik 20 satu server rusak, dan awalnya balancer tidak pernah mengecek. Pilih secepat apa balancer menyadarinya, dan berapa servernya, sampai semua target tercapai",
        hints: [
          "Pastikan dulu balancer menyadari server yang rusak. Lalu lihat seberapa sibuk server yang lain",
          "Selama tidak ada yang menyadarinya, satu dari tiga orang dikirim ke server yang tidak menjawab. Setelah itu, dua server harus mengerjakan 230 request per detik",
          "Setelah satu rusak, server yang tersisa bersama-sama harus sanggup minimal 230 per detik. Dan makin cepat balancer menyadarinya, makin sedikit orang yang tidak dapat jawaban",
        ],
      },
      {
        title: "Health check yang terlalu ketat",
        question:
          "Seorang rekan setim mau server yang rusak cepat ketahuan. Jadi satu jawaban yang butuh lebih dari sedetik sudah cukup untuk berhenti memakai sebuah server. Di malam yang paling ramai, semua server jadi lambat. Apa yang terjadi?",
        options: [
          "Server paling lambat dikeluarkan, yang lain dapat kerjanya, lalu ikut dikeluarkan",
          "Server yang lambat istirahat, lalu kembali dan lebih cepat dari sebelumnya",
          "Balancer menyalakan server baru untuk menggantikan yang lambat",
        ],
        why: "Server yang lambat itu sibuk, bukan rusak. Kalau dikeluarkan, kerja server yang lain bertambah, jadi yang berikutnya juga jadi terlalu lambat. Itu berlanjut sampai tidak ada server yang tersisa. Jadi health check sebaiknya gagal beberapa kali berturut-turut dulu sebelum sebuah server dikeluarkan. Dan kalau hampir semua server kelihatan rusak, mungkin pengecekannya yang salah",
      },
      {
        title: "Perbarui server di tengah penjualan",
        question:
          "Kamu punya empat server, dan malam hari kamu butuh tiga. Kamu mau memasang versi baru aplikasinya sementara orang sedang membeli tiket. Bagaimana caranya?",
        options: [
          "Keempatnya sekaligus, supaya selesai dalam sepuluh detik",
          "Dua server yang paling sibuk dulu, karena itu yang paling penting",
          "Satu per satu, dan masing-masing dicek sebelum dapat pengunjung lagi",
        ],
        why: "Ini namanya rolling update. Kamu mengeluarkan satu server, menunggu request terakhirnya selesai, memperbaruinya, mengeceknya, lalu memasukkannya lagi. Sementara itu, tiga yang lain sanggup mengerjakan semuanya. Untuk sesaat, versi lama dan versi baru jalan bersamaan, jadi keduanya harus cocok dengan database yang sama",
      },
    ],
  },
  "do-it-later": {
    title: "Queue dan worker",
    summary: "Jawab pengunjungnya dulu, dan kerjakan yang lambat setelah itu",
    blocks: [
      {
        title: "Queue menyimpan tugas sampai dikerjakan worker",
        body: 'Waktu Budi menekan Bayar, Loket membuat PDF tiketnya dan mengirim email. Itu butuh beberapa detik, dan Budi harus menunggu semuanya, padahal dia cuma perlu tahu tiketnya sudah jadi miliknya.\n\nJadi server menaruh kerja yang lambat di queue, sebagai pesan kecil seperti "buat PDF tiket 7". Itu disebut tugas (job). Lalu server langsung menjawab Budi. Worker adalah program terpisah yang mengambil tugas dari queue dan mengerjakannya satu per satu. Kamu bisa menjalankan beberapa worker sekaligus.\n\nDi gambar ini, petugas adalah server, tali dengan kertas-kertas adalah queue, dan juru masak adalah worker. Kerjanya tidak hilang, cuma dikerjakan belakangan. Kalau tugas masuk lebih cepat dari yang selesai, queue-nya terus memanjang.',
      },
      {
        title: "Tentukan apa yang masuk queue",
        question:
          'Budi menekan Bayar. Apa yang harus selesai sebelum halamannya bilang "Kursi 14 milikmu", dan apa yang bisa masuk queue?',
        groups: ["Sebelum menjawab", "Di queue"],
        items: [
          {
            text: "Menyimpan namanya untuk kursi 14 di database",
            why: "Selama belum disimpan, orang lain masih bisa dapat kursinya, dan yang tertulis di halaman jadi tidak benar",
          },
          {
            text: "Mengirim email berisi tiketnya",
            why: "Dia sudah tahu tiketnya ada, jadi tidak masalah kalau emailnya datang sepuluh detik kemudian",
          },
          {
            text: "Menanyakan ke bank apakah pembayarannya berhasil",
            why: "Kalau bank bilang tidak, kursinya bukan miliknya, dan halamannya sudah menjanjikan hal yang salah",
          },
          {
            text: "Membuat versi kecil dari foto profilnya",
            why: "Aplikasinya bisa menampilkan foto yang besar sampai yang kecil siap",
          },
          {
            text: "Menambahkan penjualan ini ke laporan untuk panitia",
            why: "Panitia baru membaca laporan itu besok pagi",
          },
        ],
        hint: "Kalau ini gagal semenit kemudian, apakah kalimat di halamannya masih benar?",
      },
      {
        title: "Pindahkan PDF-nya ke worker",
        prompt:
          "Waktu paling ramai datang 70 orang per detik, dan separuhnya membeli tiket. Membuat PDF tiket itu kerjanya sepuluh kali lipat dari satu halaman. Sekarang server membuat PDF-nya sebelum menjawab. Berikan kerja itu ke worker lewat queue, dan ubah desainnya sampai semua target tercapai. Salah satu targetnya menunjukkan berapa lama PDF terakhir boleh selesai",
        hints: [
          "Dengan queue, server cuma membuat halaman. Berapa server yang dibutuhkan untuk 70 halaman per detik?",
          "Satu worker mengerjakan 10 tugas per detik, dan waktu paling ramai masuk 35. Worker tidak harus selalu sanggup mengejar, karena tugasnya boleh sedikit telat",
          "Buang server yang tidak dibutuhkan lagi. Lalu tambah worker satu per satu, sampai PDF terakhir selesai tepat waktu",
        ],
      },
      {
        title: "Hitung kapan queue-nya kosong",
        prompt:
          'Ada `waiting` tugas di queue, paling sedikit satu. Setiap detik masuk `come` tugas baru, dan worker menyelesaikan `done` tugas. Tulis isi `emptyAfter`: kembalikan berapa detik sampai queue-nya kosong. Kalau tidak pernah kosong, kembalikan `"never"`',
        cases: ["yang masuk lebih banyak dari yang selesai"],
        hints: [
          "Lihat satu detik. Setelah itu, tugas di queue berkurang berapa?",
          "Setiap detik, queue-nya berkurang done - come tugas. Apa artinya kalau angka itu 0 atau kurang?",
          'Kalau done kurang dari atau sama dengan come, return "never". Kalau tidak, return waiting dibagi (done - come)',
        ],
      },
      {
        title: "Queue yang terus memanjang",
        question:
          "Sepanjang malam masuk 50 tugas per detik, dan worker mengerjakan 40 per detik. Situsnya cepat, dan tidak ada yang mengeluh. Apa yang terjadi setelah satu jam?",
        options: [
          "Tidak ada yang istimewa, karena queue mengurus sisanya",
          "36.000 tugas menunggu, dan tugas baru selesai setelah 15 menit",
          "Situsnya makin lama makin lambat, jadi pasti sudah ketahuan",
        ],
        why: "Setiap detik tersisa 10 tugas. Dalam satu jam jadi 10 × 3.600 = 36.000. Worker mengerjakan 40 per detik, jadi tugas baru menunggu 36.000 / 40 = 900 detik, atau 15 menit. Situsnya tetap cepat karena tidak menunggu tugas-tugas itu. Itu sebabnya tidak ada yang sadar, jadi ukur seberapa tua tugas paling lama di queue",
      },
      {
        title: "Jelaskan apa yang tidak cocok masuk queue",
        question:
          'Queue-nya berhasil sekali, jadi seorang rekan setim mau memasukkan pembayaran dan kursinya ke sana juga. "Jadi semua halaman cepat." Apa yang kamu jelaskan ke dia? Sebutkan apa yang akan dilihat pengunjung, serta apa yang akan dan tidak akan kamu masukkan ke queue.',
        sample:
          'Kalau kursinya masuk queue, halamannya bilang "kursinya milikmu" sebelum kita tahu itu benar. Semenit kemudian bisa saja ternyata orang lain yang dapat, dan kita harus menariknya kembali. Kita bisa menulis "sedang diproses" dan memberi tahu nanti, tapi untuk satu kursi, halaman seperti itu lebih buruk. Queue juga tidak menghilangkan kerjanya. Di malam yang ramai, queue-nya cuma makin panjang. Jadi menyimpan kursi dan pembayaran harus selesai sebelum kita menjawab, karena jawabannya tergantung pada itu. Email, PDF, dan laporan boleh masuk queue, karena tidak masalah kalau sedikit telat.',
      },
    ],
  },
  "twice-is-normal": {
    title: "Tugas yang bisa jalan dua kali",
    summary: "Pastikan pesan yang datang lagi tidak merusak apa-apa",
    blocks: [
      {
        title: "Queue bisa mengirim pesan yang sama dua kali",
        body: 'Seorang worker mengambil tugas "tagih Budi 20 untuk pesanan 7", lalu menagih kartunya. Setelah itu listriknya mati, sebelum worker sempat memberi tahu queue kalau tugasnya selesai. Yang dilihat queue cuma tugas yang belum selesai, jadi tugas itu diberikan ke worker lain. Itu lebih baik daripada tugasnya hilang. Tapi sekarang Budi membayar dua kali.\n\nJadi sebuah tugas harus idempotent: dikerjakan dua kali hasilnya sama dengan dikerjakan satu kali. Salah satu caranya, beri setiap pesanan id sendiri. Worker menyimpan id yang sudah selesai, dan mengabaikan pesan yang id-nya sudah ada di situ.\n\nDi gambar ini, kertasnya adalah pesan, dan daftar di dinding berisi id yang sudah selesai.',
      },
      {
        title: "Tentukan tugas mana yang aman diulang",
        question:
          "Pesan yang sama datang dua kali, dan worker mengerjakan seluruh tugasnya dua kali. Apakah hasilnya masih benar?",
        groups: ["Masih benar", "Jadi salah"],
        items: [
          {
            text: "Ubah status pesanan 7 jadi lunas",
            why: "Setelah yang kedua kali, statusnya tetap lunas, sama seperti setelah yang pertama",
          },
          {
            text: "Kurangi jumlah kursi kosong dengan 1",
            why: "Setiap kali jalan berkurang satu kursi lagi, jadi ada satu kursi yang hilang padahal tidak ada yang membeli",
          },
          {
            text: "Kirim email berisi tiket ke Budi",
            why: "Dia dapat email yang sama dua kali, dan akan bertanya-tanya apakah dia juga membayar dua kali",
          },
          {
            text: "Buat PDF tiket 7 dan simpan sebagai ticket-7.pdf",
            why: "Yang kedua mengganti file itu dengan yang isinya sama, jadi yang terbuang cuma sedikit kerja",
          },
          {
            text: "Tambahkan 50 ribu ke saldo kartu pasar malam Ana",
            why: "Yang kedua menambahkan 50 ribu lagi, jadi dia dapat 100 ribu",
          },
          {
            text: "Simpan Siti sebagai pemilik kursi 15",
            why: "Setelah yang pertama namanya sudah ada, dan yang kedua menyimpan nama yang sama",
          },
        ],
        hint: "Bandingkan datanya setelah satu kali jalan dan setelah dua kali. Ada bedanya?",
      },
      {
        title: "Tagih setiap pesanan satu kali saja",
        prompt:
          "Aplikasinya memberi setiap pesanan `id` sendiri, jadi pesan yang datang lagi punya `id` yang sama dengan yang pertama. Tulis isi `handle`: tambahkan `amount` dari pesan itu ke `charged`, tapi cuma waktu `id`-nya pertama kali masuk. `done` adalah `Set` untuk id yang sudah dikerjakan. Di aplikasi sungguhan daftar itu ada di database, supaya semua worker bisa melihatnya",
        cases: [
          "satu pesan datang empat kali",
          "orangnya sengaja membeli barang yang sama dua kali",
        ],
        hints: [
          "Dua orang bisa membayar jumlah yang sama. Bagian mana dari pesannya yang memberi tahu kalau ini pesan yang datang lagi?",
          "Cek dulu apakah message.id ada di done. Kalau ada, sudah tidak ada yang harus dikerjakan",
          "Kalau done.has(message.id), return. Setelah itu tambahkan message.amount ke charged, dan message.id ke done",
        ],
      },
      {
        title: "Mati di antara tagihan dan daftar",
        question:
          "Sekarang `done` dan tagihannya ada di database, dan worker menyimpannya dalam dua langkah terpisah. Pertama Budi ditagih, lalu disimpan bahwa tugasnya selesai. Listriknya mati tepat di antara kedua langkah itu. Apa yang terjadi?",
        options: [
          "Pesannya datang lagi, dan Budi membayar dua kali",
          "Tidak ada, karena daftarnya menghentikan pesan yang kedua",
          "Tagihannya hilang, jadi Budi tidak membayar apa-apa",
        ],
        why: "Id-nya belum tersimpan, jadi worker kedua mengira tugasnya baru. Kalau urutannya dibalik, yang hilang malah tagihannya. Di database sendiri, masukkan kedua perubahan ke satu transaction, jadi keduanya terjadi bersama atau tidak sama sekali. Buat juga id-nya unik di daftar itu, supaya dua worker tidak bisa mengerjakannya di saat yang sama. Kalau tagihannya di bank, kirim id yang sama setiap kali, supaya bank tahu kalau itu pesan yang datang lagi",
      },
      {
        title: 'Queue yang menjanjikan "exactly once"',
        question:
          'Sebuah perusahaan menjual queue yang menjanjikan "exactly once", artinya tepat satu kali. Worker-mu mengambil pesan, mengirim email lewat perusahaan lain, lalu mati. Bolehkah kamu berhenti memikirkan pesan yang datang lagi?',
        options: [
          "Boleh, karena memang untuk itu kamu membayar",
          "Boleh, kalau pengaturannya menyala di queue dan di worker",
          "Tidak, karena queue tidak bisa tahu apakah emailnya sudah terkirim sebelum worker mati",
        ],
        why: "Janji seperti itu cuma berlaku untuk yang terjadi di dalam queue. Kalau sebuah tugas melakukan sesuatu di luar itu, misalnya mengirim email atau menagih kartu, selalu ada saat di mana tidak ada yang tahu apakah itu sudah terjadi. Jadi anggap setiap pesan datang paling sedikit satu kali, dan buat tugasnya idempotent",
      },
    ],
  },
  "the-last-seat": {
    title: "Race condition",
    summary: "Cegah dua orang membeli kursi yang sama di saat yang sama",
    blocks: [
      {
        title: "Dua server bisa menjual kursi yang sama",
        body: "Ana dan Budi sama-sama mau kursi 14, dan menekan Beli di saat yang sama. Request Ana masuk ke satu server, dan request Budi ke server lain. Kedua server bertanya ke database apakah kursinya kosong, dan keduanya dapat jawaban ya. Lalu keduanya menyimpan nama. Yang terakhir mengganti yang pertama, jadi kursinya sekarang milik Budi, padahal Ana juga sudah membayar.\n\nIni namanya race condition: hasilnya tergantung siapa yang kebetulan lebih dulu. Ini terjadi karena mengecek dan menyimpan itu dua langkah terpisah, dan di antaranya bisa terjadi hal lain. Servernya bahkan tidak harus banyak. Satu server yang mengerjakan dua request bersamaan juga bisa begini.",
      },
      {
        title: "Cari saat mulai salahnya",
        question:
          "Tabel ini menunjukkan apa yang dilakukan dua server, red dan blue, secara berurutan. Setelah baris mana keduanya mengira kursi itu boleh mereka berikan?",
        table: {
          caption: "Yang dilakukan kedua server, dengan urutan ini",
          head: ["Baris", "Server", "Yang dilakukan"],
          rows: [
            [
              "1",
              "red",
              "bertanya apakah kursi 14 kosong, dan dapat jawaban ya",
            ],
            [
              "2",
              "blue",
              "bertanya apakah kursi 14 kosong, dan dapat jawaban ya",
            ],
            ["3", "red", "menyimpan kursi 14 untuk Ana"],
            ["4", "blue", "menyimpan kursi 14 untuk Budi"],
          ],
        },
        options: [
          "Setelah baris 1, karena red sudah mengecek kursinya",
          "Setelah baris 2, karena keduanya dapat jawaban ya",
          "Setelah baris 3, karena red sudah menyimpan nama",
        ],
        why: "Setelah baris 2 kedua server sudah punya jawaban ya, dan tidak ada yang mengecek lagi. Blue tidak tahu kalau red sudah menyimpan nama di baris 3, jadi di baris 4 nama Budi disimpan begitu saja. Jawaban tentang sesuatu yang bisa berubah mungkin sudah basi tepat setelah kamu menerimanya. Jadi pengecekannya harus jadi bagian dari langkah yang menyimpan",
      },
      {
        title: "Cek dan simpan dalam satu langkah",
        prompt:
          "Tulis satu `UPDATE` yang menyimpan 'Ana' sebagai pembeli kursi 14, tapi cuma kalau kursinya belum ada yang punya. Kursi yang kosong punya `NULL` di kolom `buyer`. Kalau ada dua `UPDATE` seperti ini di saat yang sama, database mengubah barisnya untuk salah satu dulu, lalu mengecek baris itu lagi untuk yang lain",
        cases: ["Budi lebih dulu sedikit"],
        hints: [
          "Baris yang diubah harus memenuhi dua syarat: itu kursi 14, dan masih kosong",
          "Kedua syaratnya ditulis di WHERE. Untuk mencari NULL kamu pakai IS, bukan tanda sama dengan",
          "UPDATE seats, SET buyer jadi 'Ana', WHERE id = 14 AND buyer IS NULL",
        ],
      },
      {
        title: "Cari tahu siapa yang dapat kursinya",
        question:
          "Kedua server mengirim `UPDATE` seperti itu. Bagaimana server Budi tahu apa yang harus ditampilkan di layarnya?",
        options: [
          "Melihat berapa baris yang berubah, dan 0 berarti kursinya sudah diambil",
          "Bertanya dulu apakah kursinya kosong, baru mengirim UPDATE",
          "Menunggu error, karena tanpa error kursinya pasti miliknya",
        ],
        why: "Setelah `UPDATE`, database memberi tahu berapa baris yang diubah. 1 berarti kursinya jadi miliknya. 0 berarti sudah ada yang punya, dan itu bukan error. Jadi server yang cuma melihat error akan bilang ke kedua pembeli kalau mereka dapat kursinya. Kalau hasilnya 0, lihat nama siapa yang ada di situ, karena bisa saja namanya sendiri dari request sesaat sebelumnya",
      },
      {
        title: "Tahan kursi selama orang membayar",
        prompt:
          "Selama seseorang membayar, kursinya ditahan untuk dia sampai detik `heldUntil`. Mulai detik itu, orang lain bisa mengambilnya lagi. Tulis isi `isFree`, yang menentukan warna kursi di denah: kembalikan `true` kalau kursinya tidak punya `buyer` (isinya `null`), dan pada detik `now` tidak ada yang menahannya. Selain itu kembalikan `false`. Untuk benar-benar membeli kursinya, tetap pakai satu `UPDATE`, dengan dua pengecekan yang sama",
        cases: ["kursinya belum pernah ditahan"],
        hints: [
          'Dua hal harus benar di saat yang sama, jadi pikirkan operator untuk "dan"',
          "Satu pengecekan soal seat.buyer. Yang lain membandingkan seat.heldUntil dengan now",
          "Kembalikan seat.buyer === null && seat.heldUntil <= now",
        ],
      },
    ],
  },
  "slow-them-down": {
    title: "Rate limit",
    summary:
      "Tolak sebagian request, supaya aplikasinya tetap jalan untuk yang lain",
    blocks: [
      {
        title: "Rate limiter menolak request di atas batas",
        body: "Rate limiter menentukan berapa request yang boleh masuk. Kalau terlalu banyak, sisanya langsung ditolak, jadi server punya waktu untuk yang sudah masuk.\n\nSalah satu caranya token bucket. Bayangkan mangkuk berisi koin (token). Setiap request mengambil satu koin, dan tanpa koin request-nya ditolak. Koin baru masuk dengan kecepatan tetap, dan isi mangkuknya ada batasnya. Besar mangkuk menentukan berapa request yang boleh datang sekaligus. Kecepatannya menentukan berapa yang boleh datang dalam jangka panjang.\n\nDi gambar ini, mangkuknya muat 3 koin, dan setiap 5 detik jatuh satu koin baru. Jadi 3 kelinci boleh masuk bersamaan, dan setelah itu satu setiap 5 detik.",
      },
      {
        title: "Tulis token bucket",
        prompt:
          "`allow` menerima detik sekarang, `now`, dan menentukan apakah sebuah request boleh masuk. Kamu tidak butuh timer yang menambah koin. Hitung di setiap request berapa koin yang masuk sejak panggilan terakhir, yaitu di detik `last`: `RATE` koin untuk setiap detik. Isi mangkuknya tidak pernah lebih dari `SIZE`. Setelah itu ambil satu koin dan kembalikan `true`. Kalau koinnya kurang dari satu, jangan ambil apa-apa dan kembalikan `false`. `Math.min(a, b)` memberikan angka yang lebih kecil dari keduanya",
        cases: ["ada yang mencoba lagi setiap detik"],
        hints: [
          "Kerjakan tiga hal dengan urutan ini: tambahkan koin untuk waktu yang sudah lewat, simpan now sebagai panggilan terakhir, lalu cek apakah ada koin",
          "Koin barunya (now - last) * RATE. Simpan now juga waktu jawabannya tidak, supaya detik yang sama tidak dihitung dua kali",
          "Isi tokens dengan Math.min(SIZE, tokens + (now - last) * RATE), dan last dengan now. Kalau tokens kurang dari 1, return false. Kalau tidak, kurangi 1 dan return true",
        ],
      },
      {
        title: "Pilih berapa orang yang boleh masuk",
        prompt:
          "Sebuah band membagikan link, dan datang 400 orang per detik. Database sanggup menjawab 180 pertanyaan per detik, dan setiap halaman mengajukan satu. Coba dulu tanpa batas, dan lihat berapa orang yang dapat jawaban. Lalu pilih batas supaya semua yang masuk juga dapat jawaban. Di soal ini, orang yang ditolak tidak datang lagi. Orang sungguhan akan mencoba lagi, jadi beri tahu kapan",
        hints: [
          "Tanpa batas, semua request menunggu database yang sama. Waktu jawabannya datang, kebanyakan orang sudah pergi",
          "Izinkan masuk sedikit di bawah kemampuan bottleneck-nya. Menambah server tidak membuat databasenya lebih cepat",
          "Pilih batas tertinggi yang masih di bawah kemampuan database. Lalu buang server yang tidak dibutuhkan untuk itu",
        ],
      },
      {
        title: "Pilih siapa yang berbagi satu batas",
        question:
          "Script milik seseorang meminta seribu halaman per detik. Kamu mau memberi setiap pengunjung batasnya sendiri, bukan satu batas untuk semua. Bagaimana kamu mengenali seorang pengunjung?",
        options: [
          "Dari alamat IP, karena setiap pengunjung punya alamat sendiri",
          "Dari akunnya, ditambah batas yang lebih tinggi untuk setiap alamat IP",
          "Dari nama browser-nya, karena script tidak punya nama itu",
        ],
        why: "Satu sekolah atau satu jaringan seluler bisa berbagi satu alamat IP, jadi batas yang rendah di situ memblokir orang yang tidak salah apa-apa. Satu akun biasanya milik satu orang. Batas yang lebih tinggi untuk setiap alamat IP menghentikan script yang tidak login. Script bisa mengirim nama browser apa pun. Dan kalau servernya sepuluh, hitung di tempat bersama, atau semua orang dapat batas itu sepuluh kali",
      },
      {
        title: "Pilih jawaban untuk request yang ditolak",
        question:
          "Seorang pengunjung melebihi batasnya. Apa yang dikirim server sebagai jawaban?",
        options: [
          "Tidak ada sama sekali, supaya dia menyerah dan pergi",
          "200 dengan halaman kosong, supaya tidak kelihatan rusak",
          "429 Too Many Requests, dengan berapa lama dia harus menunggu",
        ],
        why: "Penolakan yang cepat hampir tidak membebani server, dan pengunjungnya tahu harus bagaimana. Header `Retry-After` memberi tahu harus menunggu berapa detik. Tanpa jawaban, orang terus menunggu lalu menekan tombolnya lagi, dan kerjanya malah bertambah. 200 berarti semuanya berhasil. Kalau yang penuh seluruh situsnya, bukan satu pengunjung yang melebihi batas, kirim 503",
      },
    ],
  },
  "copies-of-the-data": {
    title: "Read replica",
    summary: "Bagi pembacaan ke salinan database yang bisa sedikit ketinggalan",
    blocks: [
      {
        title: "Replica bisa ketinggalan sebentar",
        body: "Kebanyakan request cuma membaca. Jadi kalau satu database tidak sanggup menjawab semuanya, kamu bisa menambah salinan untuk dibaca. Namanya replica. Setiap perubahan masuk ke database utama dulu, lalu diteruskan ke replica. Biasanya itu kurang dari sedetik.\n\nSelama sedetik itu, replica masih berisi data lama. Ana mengganti namanya jadi Anita, lalu halamannya dimuat lagi. Kalau halaman itu membaca dari replica yang ketinggalan, yang muncul nama lamanya. Perubahannya tersimpan, tapi baginya kelihatan gagal. Jadi biarkan orang membaca perubahannya sendiri dari database utama selama beberapa detik.\n\nDi gambar ini, buku utama adalah database utama, dan salinannya adalah replica.",
      },
      {
        title: "Tambah salinan, tapi tiketnya tetap kelihatan",
        prompt:
          "Waktu paling ramai datang 260 orang per detik, dan satu database sanggup menjawab 120 pertanyaan per detik. Tambah salinan untuk dibaca. Lihat juga orang yang baru saja membeli tiket: apakah tiketnya kelihatan di halaman berikutnya? Mereka membuka halaman itu setengah detik kemudian, dan salinannya ketinggalan sekitar sedetik. Ubah desainnya sampai semua target tercapai",
        hints: [
          "Tambah dulu salinan yang cukup, supaya tidak ada yang mengantre. Setelah itu, lihat berapa orang yang tidak melihat perubahannya sendiri",
          "Database utama tidak pernah ketinggalan. Siapa yang harus membaca dari situ, dan siapa yang boleh membaca dari salinan?",
          "Bagi 260 dengan kemampuan satu database, dan sisakan sedikit ruang. Lalu ubah dari mana orang membaca perubahannya sendiri",
        ],
      },
      {
        title: "Pilih database utama atau salinan",
        prompt:
          '`changed` adalah `Map` berisi detik waktu setiap pengunjung terakhir mengubah sesuatu. Tulis isi `readFrom`. Untuk pengunjung `who`, di detik `now`, kembalikan `"main"` kalau perubahan terakhirnya kurang dari `BEHIND` detik lalu, dan `"copy"` untuk semua keadaan lain. Pengunjung yang belum pernah mengubah apa-apa tidak ada di `Map`. Kalau servernya lebih dari satu, simpan ini di tempat bersama atau di cookie, sama seperti login',
        cases: [
          "perubahannya tepat 5 detik lalu",
          "perubahannya di detik-detik pertama",
        ],
        hints: [
          "Siti belum pernah mengubah apa-apa, jadi cek dulu apakah pengunjungnya ada di changed",
          "Perubahannya berapa detik yang lalu? Kurangi now dengan detik yang ada di changed",
          'Kalau changed.has(who) dan now - changed.get(who) kurang dari BEHIND, return "main". Selain itu return "copy"',
        ],
      },
      {
        title: "Tentukan setiap halaman membaca dari mana",
        question:
          "Salinannya bisa ketinggalan beberapa detik. Untuk mana saja membaca dari situ sudah cukup?",
        groups: ["Salinan boleh", "Yang utama"],
        items: [
          {
            text: "Daftar semua pertunjukan minggu ini",
            why: "Buat pengunjung tidak masalah kalau daftarnya sudah berumur dua detik",
          },
          {
            text: "Apakah tiket ini sudah pernah dipakai di pintu masuk",
            why: "Dua teman bisa memakai satu tiket berturut-turut. Mengecek tiket dan menandainya sudah dipakai juga harus jadi satu langkah",
          },
          {
            text: "Profilmu sendiri, tepat setelah disimpan",
            why: "Kalau yang muncul profil lama, kamu mengira gagal tersimpan, lalu menyimpannya lagi",
          },
          {
            text: "Jumlah pengunjung di dashboard panitia",
            why: "Mereka mau melihat naik atau turunnya, dan beberapa detik tidak mengubah itu",
          },
          {
            text: "Berapa saldo kartu pasar malam, tepat sebelum kamu menguranginya",
            why: "Kalau saldonya sudah basi, uang yang sama bisa dipakai dua kali. Mengecek dan menguranginya juga harus jadi satu langkah",
          },
          {
            text: "Foto dari kemarin yang dibuka seseorang lewat link",
            why: "Sejak kemarin fotonya tidak berubah, jadi isi semua database sama",
          },
        ],
        hint: "Apakah ada yang diputuskan dengan jawaban ini? Atau akankah ada yang mengira gagal tersimpan?",
      },
      {
        title: "Jelaskan kenapa perubahannya kelihatan gagal",
        question:
          'Seorang pengunjung menulis: "Aku ganti nama tiga kali, dan baru yang ketiga berhasil." Di database utama kamu melihat tiga perubahan, dan semuanya tersimpan. Ada dua salinan untuk dibaca. Apa yang terjadi, dan apa yang akan kamu ubah?',
        sample:
          "Sebenarnya perubahannya berhasil setiap kali. Perubahan itu tersimpan di database utama, tapi halaman berikutnya membaca dari salinan yang ketinggalan sekitar sedetik. Jadi pengunjungnya melihat nama lama dan mencoba lagi. Yang ketiga kali, halamannya kebetulan membaca dari salinan yang sudah menyusul. Aku akan membuat orang yang baru mengubah sesuatu membaca dari database utama selama beberapa detik. Yang lain tetap membaca dari salinan, kalau tidak yang utama kebanyakan kerja lagi. Tidak masalah kalau orang lain baru melihat nama barunya sedetik kemudian.",
      },
    ],
  },
  "when-the-copy-is-gone": {
    title: "Cache stampede",
    summary: "Lindungi database waktu salinan di cache habis masanya",
    blocks: [
      {
        title: "Cache yang kosong mengirim semuanya ke database",
        body: "Cache membuang salinannya setelah beberapa waktu, supaya tidak ada yang dapat jawaban yang terlalu lama. Request berikutnya tidak menemukan apa-apa, bertanya ke database, lalu menyimpan jawaban yang baru.\n\nDi malam yang sepi, itu cuma satu pertanyaan. Tapi misalnya 280 orang per detik membuka halaman yang sama, dan database butuh 2 detik untuk membuatnya. Selama salinannya tidak ada, masuk sekitar 560 request, dan semuanya menanyakan hal yang sama ke database. Ini namanya cache stampede. Yang masuk ke database jauh di atas kemampuannya.\n\nYang membantu: satu request bertanya, dan yang lain menunggu jawabannya. Di gambar ini, papannya adalah cache, petugasnya adalah request, dan kura-kuranya adalah database.",
      },
      {
        title: "Atasi cache yang habis setiap 10 detik",
        prompt:
          "280 orang per detik membuka tiga halaman, dan database butuh 2 detik untuk membuat satu halaman. Cache menyimpan setiap halaman selama 10 detik. Jalankan, dan lihat apa yang terjadi setiap kali salinannya habis. Yang bisa kamu ubah: berapa lama cache menyimpan halaman, dan apa yang terjadi kalau salinannya tidak ada: semua request bertanya ke database, atau satu request bertanya dan yang lain menunggu. Ubah desainnya sampai semua target tercapai",
        hints: [
          "Lihat grafik request yang menunggu. Kapan naiknya, dan apa yang terjadi di cache pada saat itu?",
          "Dalam 2 detik tanpa salinan, ratusan orang meminta halaman yang sama. Sebenarnya database perlu membuatnya berapa kali?",
          "Menyimpan halaman lebih lama cuma membuatnya lebih jarang terjadi. Ubah apa yang terjadi kalau salinannya tidak ada, dan pastikan halamannya tidak terlalu lama",
        ],
      },
      {
        title: "Biarkan satu request mewakili semua",
        prompt:
          "`database(page)` mengembalikan promise, dan butuh 2 detik. Tulis isi `load`: kembalikan jawaban untuk `page`. Kalau orang lain sudah meminta halaman yang sama dan masih menunggu, pakai promise yang sama, dan jangan bertanya lagi ke database.\n\n`coming` adalah `Map` untuk promise yang belum selesai, dengan halamannya sebagai key. Hapus promise kalau sudah selesai, juga kalau databasenya gagal, karena request berikutnya harus bisa bertanya lagi. `coming.delete(page)` menghapus satu, dan `promise.finally(go)` memanggil function `go` di kedua keadaan",
        cases: [
          "pengunjungnya mau halaman yang berbeda",
          "databasenya gagal waktu pertama kali",
          "belakangan ada yang meminta lagi",
        ],
        hints: [
          "Promise bisa disimpan di Map sebelum selesai, dan banyak request bisa menunggu promise yang sama",
          "Simpan promise dari database(page) di coming tanpa await. Kalau kamu menunggu dulu, pengunjung kedua menemukan Map yang kosong",
          "Kalau coming belum punya halamannya, isi dengan database(page).finally(() => coming.delete(page)). Setelah itu return coming.get(page)",
        ],
      },
      {
        title: "5.000 salinan yang habis bersamaan",
        question:
          "Jam 8:00 kamu mengisi cache dengan 5.000 halaman populer, dan masing-masing disimpan tepat 10 menit. Untuk setiap halaman, cuma satu request yang boleh masuk ke database. Apa yang terjadi jam 8:10?",
        options: [
          "Tidak ada yang istimewa, karena cuma satu request per halaman yang diteruskan",
          "Semua salinan habis bersamaan, jadi database bisa dapat 5.000 pertanyaan",
          "Cache menyadari kalau sedang ramai, dan menyimpan halamannya sedikit lebih lama",
        ],
        why: "Satu pertanyaan per halaman tetap jadi 5.000 pertanyaan untuk 5.000 halaman, dan semuanya datang di saat yang hampir sama. Jadi beri setiap halaman waktu yang sedikit berbeda, misalnya 10 menit ditambah atau dikurangi bagian acak. Dengan begitu habisnya bergantian. Banyak situs juga tetap menampilkan salinan lama selama satu request mengambil yang baru, jadi tidak ada yang harus menunggu",
      },
      {
        title: "Cache mulai ulang dan kosong",
        question:
          "Sebuah cache punya 500.000 halaman yang berbeda, dan menjawab 95 dari setiap 100 pertanyaan. Database menjawab 5 sisanya, dan karena itu 50% sibuk. Lalu cache-nya mulai ulang, dan kosong. Seberapa banyak kerja yang didapat database?",
        options: [
          "20 kali lipat, dan itu 10 kali kemampuannya",
          "Sedikit lebih banyak selama sedetik, sampai cache-nya penuh lagi",
          "Sama seperti tadi, karena cache cuma membuat semuanya lebih cepat",
        ],
        why: "Tadinya database dapat 5 dari setiap 100 pertanyaan, dan sekarang dapat semua 100, jadi 20 kali lipat. 5 saja sudah 50% dari kemampuannya, jadi 100 itu 1.000%. Database tidak bisa menjawab, jadi cache-nya juga tidak terisi. Aplikasinya sudah tidak bisa jalan tanpa cache ini, jadi siapkan untuk waktu cache mulai ulang. Misalnya, izinkan orang masuk pelan-pelan sampai cache-nya terisi lagi",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Penjualan tiket besar",
    summary: "Ubah sebuah desain supaya kuat untuk 50.000 orang di jam sepuluh",
    blocks: [
      {
        title: "Tahun lalu penjualannya kacau",
        body: "Band paling terkenal di negeri ini akan main di pasar malam. Ada 8.000 tiket, dan penjualannya mulai besok jam 10:00. Sekitar 50.000 orang akan membuka situsnya di saat itu.\n\nTahun lalu situsnya mati selama satu jam. Ada yang membayar dua kali, dan satu kursi terjual ke tiga keluarga.\n\nKamu punya satu hari untuk mengubah desainnya. Di checkpoint ini kamu menulis kode yang menjual kursi, lalu menguji desainnya dengan keramaian dan server yang rusak. Setelah itu kamu melihat apa yang terjadi selama penjualan, dan menjelaskan ke manajer band kenapa ada penggemar yang harus mencoba lagi nanti.",
      },
      {
        title: "Jual setiap kursi satu kali saja",
        prompt:
          'Tulis isi `sell`. Setiap request punya `id`, `seat`, dan `buyer`. Yang pertama meminta sebuah kursi akan mendapatkannya: simpan pembelinya di `sold`, dengan kursinya sebagai key, lalu kembalikan `"yours"`. Untuk kursi yang sudah terjual, kembalikan `"taken"`.\n\nRequest yang sama juga bisa datang dua kali, dengan `id` yang sama. Kalau begitu, jangan ubah apa-apa, dan kembalikan jawaban yang sama seperti yang pertama. Simpan jawabannya di `answers`, dengan `id` sebagai key',
        cases: [
          "request yang ditolak datang dua kali, dan di antaranya kursinya kosong lagi",
          "orang yang sama membuat request kedua yang baru",
        ],
        hints: [
          "Apa yang harus dicek sebelum yang lain? Request yang sama bisa datang lagi",
          "Kalau id-nya baru, cek apakah kursinya sudah terjual. Apa pun jawabannya, simpan dengan id-nya sebelum dikembalikan",
          "Kalau answers.has(id), return answers.get(id). Kalau sold belum punya kursinya, simpan pembelinya, dan jawabannya yours. Kalau sudah ada, jawabannya taken. Simpan jawabannya di answers, lalu return",
        ],
      },
      {
        title: "Uji desainnya sebelum penjualan",
        prompt:
          "Kamu menguji dengan sebagian kecil dari keramaiannya: 500 orang per detik waktu paling ramai. 15 dari 100 orang membeli tiket, dan setiap tiket itu tugas yang lambat. Di detik 30 satu server rusak, dan balancer menyadarinya setelah 5 detik. Ubah desainnya sampai semua target tercapai. Semua yang masuk harus cepat dilayani, tapi jangan menolak lebih banyak orang dari yang perlu. Di penjualan sungguhan, di depan situsnya juga ada ruang tunggu",
        hints: [
          "Ada tiga masalah sekaligus: orangnya terlalu banyak, tugasnya lambat, dan databasenya penuh. Ubah satu hal setiap kali, dan lihat bagian mana yang penuh setelah dijalankan",
          "Jangan izinkan masuk lebih dari kemampuan server setelah salah satunya rusak. Halamannya sama untuk semua orang, jadi cache yang menyimpannya sebentar sekali pun sudah mengambil sebagian besar kerja database",
          "Pilih batasnya dulu. Lalu hitung butuh berapa server, dan tambah satu untuk yang mungkin rusak. Setelah itu pilih waktu cache yang paling pendek, dan tambah worker sampai tiket terakhir selesai tepat waktu",
        ],
      },
      {
        title: "Tentukan apa yang harus diurus",
        question:
          "Sekarang jam 11:00, satu jam setelah penjualan mulai, dan kamu melihat hal-hal ini. Mana yang memang bagian dari desainnya, dan mana yang benar-benar masalah?",
        groups: ["Sesuai desain", "Harus diperbaiki"],
        items: [
          {
            text: "Satu dari tiga pengunjung membaca: sedang ramai, coba lagi dalam 20 detik",
            why: "Itu rate limit-nya. Karena itu, orang yang masuk cepat dilayani",
          },
          {
            text: "Email paling lama di queue sudah 40 menit, padahal jam 10:45 tadi baru 25",
            why: "Dalam 15 menit umurnya bertambah 15 menit, jadi worker-nya tidak sanggup mengejar. Orang bisa datang tanpa tiket",
          },
          {
            text: "Jumlah kursi kosong di halaman pertama sudah berumur 3 detik",
            why: "Angka itu dari cache. Kursinya sendiri dicek waktu ada yang membelinya",
          },
          {
            text: "Sebuah pesan pembayaran masuk dua kali, dan yang kedua tidak mengubah apa-apa",
            why: "Queue bisa mengirim pesan dua kali, dan berkat id-nya tidak ada yang membayar dua kali",
          },
          {
            text: "Ada dua tiket untuk kursi 212, satu untuk Siti dan satu untuk Dodi",
            why: "Di suatu tempat, mengecek kursi dan menyimpannya masih dua langkah, jadi ini bisa terjadi lagi",
          },
        ],
        hint: "Apakah ini memang kamu pilih waktu merancangnya, atau kamu harus minta maaf ke pengunjung karena ini?",
      },
      {
        title: "Jelaskan penjualannya ke manajer band",
        question:
          "Manajer band bertanya: \"Kenapa ada penggemar yang dapat pesan 'coba lagi nanti', padahal kami membayar untuk situs yang jalan?\" Jelaskan dengan kata-kata yang dimengerti orang tanpa latar belakang komputer. Sebutkan juga apa yang kamu lakukan supaya tidak ada yang membayar dua kali, dan tidak ada kursi yang terjual dua kali.",
        sample:
          "Jam sepuluh, yang datang jauh lebih banyak dari yang bisa dilayani situsnya dalam satu detik. Kalau semuanya kami izinkan masuk, semua orang harus menunggu begitu lama sampai menyerah, dan akhirnya tidak ada yang membeli apa-apa. Itu yang terjadi tahun lalu. Jadi kami mengizinkan masuk sebanyak yang benar-benar bisa kami layani, dan yang lain langsung diberi tahu untuk mencoba lagi sebentar lagi. Semua tiketnya tetap terjual. Tidak ada yang membayar dua kali, karena setiap pesanan dapat nomor sendiri sebelum penggemarnya menekan Bayar. Kalau pesanan yang sama masuk lagi, kami mengenali nomornya dan tidak menagih lagi. Dan tidak ada kursi yang terjual dua kali, karena situsnya mengecek apakah kursinya kosong dan menyimpan namanya dalam satu langkah. Jadi penggemar kedua selalu diberi tahu kalau kursinya sudah diambil.",
      },
    ],
  },
}
