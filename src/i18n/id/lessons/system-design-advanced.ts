import type { LessonTexts } from "@/lessons/all"
import type { advanced as english } from "@/lessons/paths/system-design-advanced"

type Slug = (typeof english)["lessons"][number]["slug"]

export const advanced: Pick<
  LessonTexts["paths"]["system-design"]["lessons"],
  Slug
> = {
  "split-the-data": {
    title: "Sharding",
    summary: "Bagi data ke beberapa database, dan pilih key untuk membaginya",
    blocks: [
      {
        title: "Sharding membagi data ke beberapa database",
        body: "Semua minuman di pasar malam sekarang dibayar lewat Loket, dan satu database tidak sanggup menyimpan pembayarannya secepat itu. Replica tidak membantu, karena masing-masing juga harus menyimpan semua pembayaran. Cara lain: bagi datanya ke beberapa database, jadi masing-masing cuma punya sebagian. Ini namanya sharding, dan setiap bagian disebut shard.\n\nSebuah aturan menentukan sebuah baris masuk ke shard mana. Yang dilihat satu field, namanya shard key, misalnya pertunjukan atau pembeli. Kalau dibagi menurut pertunjukan dan ada satu yang jauh lebih populer, satu shard tetap dapat hampir semua kerjanya.\n\nDi gambar ini, setiap kura-kura dengan bukunya adalah satu shard, dan setiap kertas adalah satu penjualan. Warnanya menunjukkan pertunjukannya.",
      },
      {
        title: "Pilih shard key",
        prompt:
          "280 pembayaran per detik masuk untuk delapan pertunjukan, dan satu pertunjukan menjual minuman jauh lebih banyak dari yang lain. Kamu bisa membagi pembayarannya menurut pertunjukan atau menurut pembeli. Coba keduanya dengan jumlah database yang sama, dan lihat seberapa sibuk database yang paling sibuk. Lalu ubah desainnya sampai semua target tercapai. Database di soal ini sanggup menyimpan 100 pembayaran per detik. Yang sungguhan sanggup jauh lebih banyak, jadi selalu ukur dulu sebelum membagi",
        hints: [
          "Bagi menurut pertunjukan, dan tambah database satu per satu. Apakah kerja database yang paling sibuk berkurang?",
          "Semua pembayaran untuk satu pertunjukan masuk ke database yang sama, berapa pun jumlah databasenya. Key lain mana yang menyebar pembayarannya lebih rata?",
          "Tidak ada pembeli yang belanja sebanyak penjualan satu pertunjukan populer. Dengan key itu, hitung berapa database yang dibutuhkan untuk 280 pembayaran, dan sisakan sedikit ruang",
        ],
      },
      {
        title: "Tentukan shard untuk sebuah pesanan",
        prompt:
          "Tulis isi `shardOf`: kembalikan nomor database tujuan pesanan ini. Databasenya diberi nomor mulai dari 0 sampai sebelum `count`. Semua pesanan dari satu pembeli harus masuk ke database yang sama, dan pembeli yang berbeda sebaiknya tersebar ke semuanya. `hash` mengubah teks jadi angka besar, dan teks yang sama selalu menghasilkan angka yang sama",
        cases: [
          "seratus orang membeli tiket untuk pertunjukan yang sama",
          "satu orang membeli tiket untuk seratus pertunjukan",
        ],
        hints: [
          "Apa yang sama dari dua pesanan milik satu pembeli? Itulah field yang harus dilihat aturanmu",
          "Hash dari field itu angka besar, dan kamu butuh angka di bawah count. Hash table menemukan bucket-nya dengan cara yang sama",
          "Kembalikan hash(order.buyer) % count",
        ],
      },
      {
        title: "Hitung shard yang dibutuhkan sebuah pertanyaan",
        question:
          "Pembayaran dan tiketnya sekarang dibagi menurut pembeli. Setiap pertanyaan ini harus masuk ke berapa shard?",
        groups: ["Satu saja", "Semuanya"],
        items: [
          {
            text: "Tampilkan tiket milik Ana",
            why: "Namanya menunjukkan harus bertanya ke shard mana, dan semua tiketnya ada di situ",
          },
          {
            text: "Hitung berapa tiket pertunjukan sulap yang sudah terjual",
            why: "Pembeli pertunjukan itu tersebar, jadi setiap shard menghitung bagiannya sendiri, lalu dijumlahkan",
          },
          {
            text: "Cari tahu siapa yang punya kursi 14 di pertunjukan sulap",
            why: "Kamu tahu kursinya, tapi tidak tahu pembelinya. Itu sebabnya kursi lebih baik dibagi menurut pertunjukan, atau dua shard bisa menjual kursi yang sama",
          },
          {
            text: "Tambahkan satu minuman ke tagihan Budi",
            why: "Ini soal satu pembeli, dan seluruh tagihannya ada di tempat yang sama",
          },
          {
            text: "Cari sepuluh orang yang belanja paling banyak malam ini",
            why: "Setiap shard cuma tahu sepuluh besarnya sendiri, jadi hasilnya harus digabungkan",
          },
        ],
        hint: "Apakah pertanyaannya menyebut pembeli yang mana?",
      },
      {
        title: "Beri saran kapan mulai sharding",
        question:
          'Loket punya satu database. Waktu paling ramai itu 40% sibuk, dan kerjanya bertambah sekitar 10% setahun. Seorang rekan setim mau membaginya jadi delapan shard sekarang, "karena nanti lebih susah". Apa saranmu? Sebutkan juga kapan kamu akan melakukannya, dan dengan key yang mana.',
        sample:
          "Aku akan menunggu. Dengan 40% sibuk dan tambahan 10% setiap tahun, butuh bertahun-tahun sampai database ini penuh. Sebelum itu, kita bisa memakai mesin yang lebih besar, atau mengurangi pertanyaan ke database. Sharding juga ada ruginya setiap hari. Misalnya, laporan tentang semua pertunjukan harus bertanya ke delapan database lalu menjumlahkan jawabannya. Aku akan melakukannya kalau satu mesin sudah tidak sanggup menyimpan semua perubahan, karena replica tidak membantu untuk itu. Lalu pembayarannya kubagi menurut pembeli, karena tidak ada satu pembeli yang seramai pertunjukan populer. Kursinya kubagi menurut pertunjukan, jadi semua kursi satu pertunjukan tetap bersama. Kalau tidak, dua shard bisa menjual kursi yang sama.",
      },
    ],
  },
  "move-as-little-as-you-can": {
    title: "Membagi dengan consistent hashing",
    summary: "Tambah database tanpa memindahkan hampir semua datanya",
    blocks: [
      {
        title: "Shard baru jangan sampai memindahkan semuanya",
        body: "Dengan empat shard, `hash % 4` menentukan tempat sebuah key. Waktu shard kelima ditambah, aturannya jadi `hash % 5`, dan untuk kebanyakan key jawabannya jadi beda. Key dengan hash 10 pindah dari shard 2 ke shard 0. Jadi hampir semua data harus pindah.\n\nConsistent hashing memakai aturan lain. Bayangkan lingkaran, namanya ring, di mana setiap database punya tempat. Key juga dapat tempat di ring, dan jadi milik database pertama setelahnya, searah jarum jam. Waktu database baru ditaruh di ring, cuma key tepat sebelum database itu yang pindah pemilik.\n\nDi gambar ini, ring-nya adalah komidi putar dilihat dari atas. Databasenya berdiri di sekelilingnya, dan setiap key memakai warna databasenya.",
      },
      {
        title: "Hitung key yang harus pindah",
        prompt:
          "Di soal ini key-nya berupa angka. Dengan `old` database, sebuah key ada di database nomor `key % old`. Dengan `next` database, tempatnya di nomor `key % next`. `moved` mengembalikan berapa key yang tempatnya jadi beda setelah perubahan itu. Tulis isi loop-nya",
        cases: [
          "jumlah databasenya jadi dua kali lipat",
          "jumlah databasenya tetap sama",
        ],
        hints: [
          "Untuk setiap key, tadinya ada di mana, dan sekarang tempatnya di mana?",
          "Sebuah key cuma harus pindah kalau kedua angka itu berbeda",
          "Kalau key % old tidak sama dengan key % next, tambah count dengan 1",
        ],
      },
      {
        title: "Cari pemilik sebuah tempat di ring",
        prompt:
          "Ring ini punya tempat 0 sampai 99. `ring` adalah array berisi database, terurut menurut tempatnya, `at`. Sebuah key punya tempat `spot`. Key itu milik database pertama yang tempatnya `spot` atau lebih tinggi. Kalau tidak ada, lanjut berputar kembali ke database pertama. Tulis isi `ownerOf`: kembalikan `name` databasenya",
        cases: [
          "ada database baru di tempat 60",
          "key-nya ada di awal, atau di paling ujung",
        ],
        hints: [
          "Telusuri ring dari awal. Kapan pemiliknya sudah ketemu?",
          "Pemiliknya adalah database pertama yang at-nya tidak kurang dari spot. Lalu apa yang dikembalikan kalau loop-nya selesai tanpa menemukannya?",
          "Telusuri ring dengan loop, dan return db.name begitu db.at >= spot. Setelah loop, return ring[0].name",
        ],
      },
      {
        title: "Satu database keluar dari ring",
        question:
          "Ada lima database di ring, masing-masing di satu tempat. Satu rusak dan dikeluarkan. Database mana yang dapat key-nya?",
        options: [
          "Keempat yang lain, masing-masing kira-kira seperempatnya",
          "Yang key-nya paling sedikit, supaya kerjanya rata",
          "Cuma yang berikutnya di ring, jadi key-nya kira-kira dua kali lipat",
        ],
        why: "Setiap key itu lanjut ke database berikutnya di ring, dan itu sama untuk semuanya. Database itu bisa jadi begitu sibuk sampai ikut rusak. Jadi di praktiknya setiap database dapat banyak tempat di ring, namanya virtual node. Dengan begitu key-nya tersebar ke semua yang lain. Ring cuma menentukan siapa yang sekarang harus punya datanya. Salinan datanya tetap harus ada",
      },
      {
        title: "Bandingkan ring dengan daftar potongan",
        question:
          "Banyak database tidak memakai ring. Datanya dipotong jadi, misalnya, 1.000 potongan kecil, lalu ada daftar yang mencatat potongan mana ada di database mana. Apa untungnya daftar itu, dan apa ruginya?",
        options: [
          "Satu potongan yang ramai bisa dipindah, tapi semua butuh daftar yang terbaru",
          "Tidak perlu bertanya ke database lagi, tapi daftarnya harus muat di memori",
          "Database bisa ditambah tanpa memindahkan data, tapi daftarnya makin panjang",
        ],
        why: "Kedua cara cuma memindahkan sebagian kecil data. Dengan daftar, kamu memilih apa yang pindah, misalnya potongan dengan pertunjukan populer. Dengan ring, aturannya yang menentukan, tapi tidak ada daftar yang harus dijaga. Server yang memegang daftar lama bertanya ke database yang salah, jadi harus ada yang menjaga daftarnya dan mengirimkannya ke semua",
      },
    ],
  },
  "when-the-network-splits": {
    title: "Network partition",
    summary:
      "Pilih apa yang dilakukan aplikasi waktu bagian-bagiannya tidak bisa saling bicara",
    blocks: [
      {
        title: "Partition memaksamu memilih",
        body: "Pasar malam punya dua pintu. Untuk setiap tiket, satu pintu menelepon yang lain, supaya keduanya tahu tiket itu sudah dipakai. Lalu teleponnya putus. Seseorang menunjukkan tiket di pintu kanan, dan pintu itu tidak bisa mencari tahu apakah tiketnya sudah dipakai di pintu kiri.\n\nSekarang ada dua pilihan. Pintunya terus mengizinkan orang masuk, dan mungkin ada tiket yang dipakai dua kali. Atau pintunya berhenti sampai teleponnya tersambung lagi, dan pengunjung yang jujur menunggu di luar.\n\nDatabase juga punya masalah ini. Kalau dua bagian sistem sama-sama jalan tapi tidak bisa saling bicara, itu namanya network partition. Saat itu kamu memilih antara availability, artinya semua dapat jawaban, dan consistency, artinya tidak ada jawaban yang basi. Di gambar ini, setiap pintu adalah satu bagian seperti itu.",
      },
      {
        title: 'Arti sebenarnya dari "pilih dua dari tiga"',
        question:
          'Mungkin kamu pernah dengar CAP theorem: consistency (semua orang membaca data terbaru), availability (semua orang dapat jawaban), dan partition tolerance (tetap jalan waktu jaringannya putus), pilih dua. Seorang rekan setim bilang: "Kita pilih dua yang pertama, karena jaringan kita bagus." Apa jawabanmu?',
        options: [
          "Betul, selama kita membayar untuk jaringan yang bagus",
          "Kita tidak bisa memilih jaringannya putus atau tidak, cuma apa yang kita lakukan saat itu",
          "Lebih baik pilih dua yang terakhir, karena itu yang paling aman",
        ],
        why: "Kabel, mesin, dan pengaturan bisa gagal di jaringan mana pun, jadi suatu saat partition pasti terjadi. Selama jaringannya jalan, kamu bisa punya consistency dan availability sekaligus. Baru waktu ada partition kamu harus memilih, dan pilihannya boleh beda untuk setiap pertanyaan. Tahun 2018, jaringan yang putus 43 detik membuat GitHub bermasalah lebih dari 24 jam, karena kedua sisinya sudah menyimpan perubahan yang tidak dimiliki yang lain",
      },
      {
        title: "Pilih untuk setiap bagian aplikasi",
        question:
          "Loket jalan di dua tempat, dan sekarang keduanya tidak bisa saling bicara. Untuk setiap bagian aplikasinya, apakah kedua tempat itu sebaiknya terus jalan, atau lebih baik berhenti dulu sampai tersambung lagi?",
        groups: ["Terus jalan", "Berhenti dulu"],
        items: [
          {
            text: "Menampilkan acara malam ini",
            why: "Daftar acara dari sejam lalu jauh lebih membantu pengunjung daripada error",
          },
          {
            text: "Menjual kursi paling terakhir di pertunjukan sulap",
            why: "Kedua tempat punya kursi yang sama, jadi dua-duanya bisa menjualnya, padahal kursinya cuma satu",
          },
          {
            text: "Memasukkan tiket ke keranjang",
            why: "Dua keranjang bisa digabung nanti, dan kursinya dicek lagi waktu ada yang membayar",
          },
          {
            text: "Menghitung like sebuah foto",
            why: "Setiap tempat bisa menghitung like-nya sendiri, lalu nanti dijumlahkan",
          },
          {
            text: "Mengganti rekening bank tempat band-nya dibayar",
            why: "Uang yang masuk ke rekening yang salah susah diambil kembali, dan tidak masalah kalau ini menunggu sejam",
          },
        ],
        hint: "Kalau kedua tempat itu melakukan hal yang berbeda, bisakah dibetulkan nanti tanpa banyak rugi?",
      },
      {
        title: "Terus menjual dengan batas",
        prompt:
          "Sering kali kamu juga bisa terus jalan dengan batas. Beberapa loket menjual kursi yang sama. Waktu sambungannya putus, semuanya tahu masih ada `left` kursi. Sampai tersambung lagi, setiap loket boleh menjual bagian yang sama besar dari kursi itu, jadi bersama-sama tidak pernah kelebihan.\n\nTulis isi `maySell`: kembalikan `true` kalau loket yang sejak itu sudah menjual `sold` kursi masih boleh menjual satu lagi, dan `false` kalau tidak. `booths` adalah jumlah loketnya. `Math.floor` membulatkan ke bawah",
        cases: [
          "kursinya tidak bisa dibagi rata",
          "kursinya lebih sedikit dari loketnya",
        ],
        hints: [
          "Berapa kursi yang boleh dijual satu loket, kalau semua loket berbagi sisanya?",
          "Bagiannya left dibagi booths, dibulatkan ke bawah. Dengan 11 kursi dan 3 loket, masing-masing 3. Kalau dibulatkan ke atas, bersama-sama mereka bisa menjual 12 kursi",
          "Return apakah sold kurang dari Math.floor(left / booths)",
        ],
      },
      {
        title: "Tulis aturan untuk kedua pintu",
        question:
          "Kamu menulis aturan untuk kedua pintu waktu sambungannya putus. Ada 3.000 orang yang menunggu. Setiap pintu punya daftar dari lima menit lalu, berisi semua tiket yang terjual, dan mana yang sudah dipakai. Kamu izinkan orang masuk atau tidak? Tulis aturanmu beserta alasannya, apa yang bisa salah, dan apa yang kamu lakukan waktu sambungannya jalan lagi.",
        sample:
          "Aku izinkan orang masuk kalau tiketnya ada di daftar, dan belum pernah dipakai di pintuku sendiri. Yang bisa salah: seseorang memakai satu tiket dua kali, satu kali di setiap pintu. Artinya ada beberapa orang lebih di dalam, dan itu masih bisa diterima. Kalau berhenti, 3.000 orang harus menunggu di luar, padahal hampir semuanya jujur. Setiap pintu mencatat semua tiket yang diizinkan masuk, dengan jamnya. Waktu sambungannya jalan lagi, kedua daftar itu digabungkan, dan kelihatan tiket mana yang dipakai dua kali. Lalu pembelinya bisa kita telepon. Kalau ini lemari besi bank dan bukan pasar malam, aku akan berhenti, karena satu kesalahan ruginya jauh lebih besar daripada menunggu.",
      },
    ],
  },
  "how-many-must-agree": {
    title: "Quorum",
    summary:
      "Tentukan berapa salinan yang harus menyimpan perubahan sebelum dianggap jadi",
    blocks: [
      {
        title: "Quorum membuat baca dan tulis selalu bertemu",
        body: "Loket menyimpan setiap pesanan di tiga database, karena salah satunya bisa rusak. Kapan sebuah perubahan dianggap tersimpan? Kalau menunggu ketiganya, satu database yang rusak menghentikan semuanya. Kalau cuma menunggu satu, pembacaan dari database lain bisa tidak menemukan perubahan itu.\n\nSolusi di tengahnya adalah quorum. Perubahan dianggap tersimpan kalau dua dari tiga sudah punya, dan pembacaan juga bertanya ke dua. Misalnya A dan B menyimpan sebuah perubahan. Waktu membaca, kamu bisa bertanya ke A dan B, A dan C, atau B dan C. Paling sedikit satu di antaranya pasti punya data terbaru, karena dua kelompok berisi dua dari tiga selalu punya satu database yang sama.\n\nWaktu ada partition, sisi yang punya dua database bisa lanjut, dan sisi yang cuma punya satu tidak bisa.",
      },
      {
        title: "Cek apakah pembacaan selalu melihat yang terbaru",
        prompt:
          "Sebuah perubahan tersimpan kalau `writes` dari `copies` database sudah punya. Pembacaan bertanya ke `reads` di antaranya. Tulis isi `meets`: kembalikan `true` kalau setiap kelompok yang mungkin kamu baca pasti punya paling sedikit satu database yang sama dengan setiap kelompok yang mungkin menyimpan perubahannya, dan `false` kalau keduanya bisa tidak bertemu",
        cases: ["databasenya lima"],
        hints: [
          "Gambar tiga lingkaran. Pilih lingkaran untuk menulis, lalu lingkaran untuk membaca. Bisakah kamu memilihnya supaya tidak ada lingkaran yang masuk ke dua kelompok?",
          "Kalau kedua kelompok muat bersebelahan di deretan database itu, keduanya bisa tidak bertemu. Kapan tidak muat?",
          "Return apakah writes + reads lebih dari copies",
        ],
      },
      {
        title: "Pilih jawaban yang terbaru",
        prompt:
          "Kamu bertanya ke dua database atau lebih soal sebuah kursi, dan jawabannya berbeda. Setiap perubahan pada kursi itu dapat `version` yang lebih tinggi. Tulis isi loop-nya, supaya di akhir `best` adalah jawaban dengan `version` tertinggi. Urutan jawabannya bisa apa saja",
        cases: [
          "jawaban terbaru datang duluan",
          "jawaban terbaru ada di tengah",
        ],
        hints: [
          "Bandingkan setiap jawaban dengan yang terbaik sejauh ini",
          "Urutan datangnya jawaban tidak menunjukkan mana yang lebih baru. Field mana yang menunjukkannya?",
          "Kalau answer.version lebih dari best.version, isi best dengan answer",
        ],
      },
      {
        title: "Menunggu ketiga salinan",
        question:
          "Seorang rekan setim mau sebuah perubahan baru dianggap tersimpan kalau ketiga database sudah punya. Jadi pembacaan cukup bertanya ke satu. Apa ruginya?",
        options: [
          "Pembacaan jadi lebih lambat, karena tidak tahu salinan mana yang terbaru",
          "Butuh lebih banyak tempat, karena setiap perubahan disimpan tiga kali, bukan dua kali",
          "Kalau satu salinan mati, tidak ada perubahan yang bisa disimpan lagi",
        ],
        why: "Setiap perubahan harus menunggu ketiganya, jadi selambat yang paling lambat, dan sama sekali tidak bisa disimpan kalau satu mati. Dengan dua dari tiga, satu boleh tidak ada. Jadi kamu memilih: kalau penulisan menunggu lebih banyak salinan, pembacaan bisa bertanya ke lebih sedikit, dan sebaliknya",
      },
      {
        title: "Simpan salinannya berjauhan",
        question:
          "Ketiga salinannya ada di Jakarta, Tokyo, dan London, jadi satu kebakaran tidak bisa menghancurkan semuanya. Perubahan yang dibuat di Jakarta dianggap tersimpan kalau Jakarta dan satu kota lain sudah punya. Tokyo paling cepat menjawab, setelah 70 milidetik. Apa untungnya, dan apa ruginya?",
        options: [
          "Lebih aman, dan setiap perubahan paling sedikit 70 md lebih lama",
          "Lebih aman, dan perubahannya cuma 70 md lebih lama di hari kebakaran",
          "Lebih cepat, karena perubahannya tersebar di tiga kota",
        ],
        why: "Setiap perubahan menunggu jawaban dari Tokyo, juga di hari biasa. Kalau kamu tidak menunggu Tokyo, perubahannya cepat, tapi yang terakhir hilang kalau mesin di Jakarta terbakar. Jadi kamu selalu memilih antara cepat dan aman, bukan cuma waktu ada partition",
      },
      {
        title: "Pilih satu salinan atau dua",
        question:
          "Ada tiga salinan. Kamu bisa menulis ke satu dan membaca dari satu, dan itu cepat. Atau menulis ke dua dan membaca dari dua, jadi satu boleh rusak dan kamu tetap menemukan data terbaru. Mana yang kamu pilih untuk masing-masing?",
        groups: ["Satu cukup", "Dua dan dua"],
        items: [
          {
            text: "Seseorang memberi like ke sebuah foto",
            why: "Kalau satu like hilang karena sebuah mesin rusak, tidak ada yang sadar",
          },
          {
            text: "Seseorang membayar minuman",
            why: "Kalau ini hilang, uangnya hilang. Untuk kursi terakhir ini pun belum cukup, karena satu salinan harus memutuskan siapa yang duluan",
          },
          {
            text: "Posisi pengunjung di peta, dikirim setiap lima detik",
            why: "Posisi berikutnya datang lima detik kemudian, jadi tidak masalah kalau yang ini hilang",
          },
          {
            text: "Seseorang mengganti password-nya",
            why: "Salinan yang ketinggalan masih menerima password lama, juga dari pencuri yang jadi alasan password itu diganti",
          },
        ],
        hint: "Apakah jadi masalah kalau perubahan ini hilang, atau kalau ada yang masih membaca nilai lamanya?",
      },
    ],
  },
  "try-again-gently": {
    title: "Retry dan circuit breaker",
    summary: "Coba lagi request yang gagal tanpa memperparah gangguan",
    blocks: [
      {
        title: "Retry bisa membuat server tetap mati",
        body: "Kalau sebuah request gagal, aplikasi bisa mengirimnya lagi. Itu namanya retry, dan itu membantu kalau masalahnya sebentar. Tapi kalau servernya terlalu sibuk, setiap retry malah menambah kerjanya.\n\nMisalnya server hilang beberapa detik, dan setiap aplikasi mencoba 5 kali lagi. Jadi satu pengunjung bisa menghasilkan 6 request. Waktu servernya kembali, request lama juga harus dikerjakan, padahal aplikasinya sudah lama menyerah. Akibatnya yang baru menunggu terlalu lama, aplikasinya ikut retry, dan server tidak pernah bisa mengejar. Ini namanya metastable failure: masalah pertamanya sudah lewat, tapi retry-nya membuat sistemnya tetap mati.\n\nDi gambar ini, satu ketukan adalah satu request, dan petugasnya adalah server.",
      },
      {
        title: "Lewati gangguan selama 4 detik",
        prompt:
          "Servernya cuma satu, dan tidak ada uang untuk server kedua. Server itu hilang selama 4 detik lalu kembali. Tanpa retry, semua yang datang di detik-detik itu tidak dapat jawaban. Pilih berapa kali aplikasinya mencoba lagi, dan apakah ada jeda sebelum setiap percobaan, sampai semua target tercapai. Pengunjung ini cuma melihat halaman, jadi mengirim request dua kali tidak merugikan apa-apa",
        hints: [
          "Biarkan aplikasinya mencoba lagi beberapa kali, tanpa jeda. Berapa lama sampai semua percobaan itu habis?",
          "Tanpa jeda, lima percobaan pun sudah habis dalam setengah detik. Servernya hilang selama 4 detik",
          "Percobaan terakhir harus datang setelah servernya kembali. Jadi biarkan aplikasinya menunggu makin lama setiap kali, dan beri percobaan yang cukup untuk itu",
        ],
      },
      {
        title: "Hitung berapa lama menunggu",
        prompt:
          "Tulis isi `pause`: kembalikan berapa detik aplikasinya menunggu sebelum percobaan berikutnya. Setelah 0 percobaan, waktu tunggu terlama 1 detik, dan jadi dua kali lipat setiap percobaan: 2, 4, 8. Paling lama `MOST` detik. Ini namanya exponential backoff.\n\nKalau semua aplikasi menunggu sama lama, semuanya kembali di saat yang sama. Jadi kalikan waktu terlama itu dengan `dice`, angka acak dari 0 sampai 1. Itu namanya jitter. `2 ** 3` artinya 2 × 2 × 2",
        cases: ["aplikasinya sudah mencoba berkali-kali"],
        hints: [
          "Ada tiga bagian: waktunya dua kali lipat setiap percobaan, dijaga di bawah batas, lalu diambil sebagian secara acak",
          "2 ** tries menghasilkan 1, 2, 4, 8, dan seterusnya. Math.min(a, b) memberikan angka yang lebih kecil dari keduanya, jadi bisa dipakai untuk batasnya. Lakukan itu sebelum dikalikan dengan dice",
          "Return Math.min(MOST, 2 ** tries) dikali dice",
        ],
      },
      {
        title: "Selamatkan server dari retry",
        prompt:
          "Satu server sanggup 100 request per detik, dan biasanya datang 75 orang per detik. Selama sepuluh detik jadi 260, lalu kembali 75. Tapi servernya tidak pulih, karena setiap aplikasi mencoba lima kali lagi. Cari tahu apa yang membantu dan apa yang tidak, sampai semua target tercapai. Salah satu targetnya membolehkan kamu meminta sebagian orang kembali nanti",
        hints: [
          "Kurangi dulu retry-nya. Apakah servernya bisa menghabiskan antreannya sebelum selesai?",
          "Aplikasinya sudah menunggu makin lama setiap kali, tapi itu cuma memindahkan retry-nya ke waktu lain. Request yang diterima server harus lebih sedikit dari kemampuannya",
          "Batasi berapa request yang masuk setiap detik, sedikit di bawah kemampuan server. Orang yang ditolak tidak ikut menunggu di antrean",
        ],
      },
      {
        title: "Retry di tiga lapis",
        question:
          "Aplikasinya mencoba sebuah request 4 kali. Untuk setiap percobaan, server bertanya ke layanan tiket sampai 4 kali, dan untuk masing-masing itu layanan tiket bertanya ke database sampai 4 kali. Databasenya sedang mati. Satu kali menekan tombol bisa menghasilkan berapa pertanyaan ke database?",
        options: ["12", "64", "16"],
        why: "Setiap lapis dikalikan: 4 × 4 × 4 = 64. Bukan 4 + 4 + 4 = 12, karena setiap percobaan di satu lapis memulai 4 percobaan baru di lapis berikutnya. Jadi database dapat kerja paling banyak tepat waktu kemampuannya paling kecil. Biarkan satu lapis saja yang melakukan retry, dan yang lain cukup melaporkan error-nya",
      },
      {
        title: "Satu circuit breaker untuk empat shard",
        question:
          "Circuit breaker adalah kode yang menghitung berapa request ke bagian lain yang gagal. Kalau terlalu banyak yang gagal, misalnya 1 dari 5, pengirimannya dihentikan selama 30 detik, lalu dicoba satu. Kamu memasang satu circuit breaker di depan database dengan empat shard. Satu shard mati. Apa yang dilakukan breaker itu?",
        options: [
          "Cuma menghentikan request ke shard itu, dan meneruskan sisanya",
          "Tidak melakukan apa-apa, karena tiga dari empat shard masih jalan",
          "Menghentikan semua request, jadi pengunjung tidak bisa memakai shard mana pun",
        ],
        why: "Satu dari empat shard mati, jadi sekitar 1 dari 4 request gagal, dan itu lebih dari 1 dari 5. Breaker-nya menghitung semua shard jadi satu, jadi semuanya dihentikan. Pakai satu breaker untuk setiap shard. Cara lain adalah retry budget, misalnya paling banyak satu retry untuk setiap sepuluh request. Itu menjaga jumlah retry tetap kecil, tapi percobaan pertama tetap masuk ke shard yang rusak",
      },
    ],
  },
  "the-slowest-of-many": {
    title: "Jawaban paling lambat (tail latency)",
    summary:
      "Lihat kenapa beberapa jawaban lambat membuat banyak halaman lambat",
    blocks: [
      {
        title: "Halaman menunggu bagiannya yang paling lambat",
        table: {
          caption:
            "Seberapa sering halaman lambat, kalau 1 dari 100 jawaban lambat",
          head: ["Bagian yang ditunggu halaman", "Halaman yang lambat"],
          rows: [
            ["1", "1 dari 100"],
            ["10", "sekitar 10 dari 100"],
            ["100", "sekitar 63 dari 100"],
            ["300", "sekitar 95 dari 100"],
          ],
        },
        body: "Waktu sampai jawaban datang namanya latency. Server Loket biasanya menjawab dalam 10 milidetik, tapi 1 dari 100 jawaban butuh satu detik penuh. Kedengarannya jarang. Tapi halaman pertama bertanya ke 100 bagian sistem sekaligus, dan baru bisa tampil kalau semuanya sudah menjawab. Jadi satu bagian yang lambat membuat seluruh halaman lambat.\n\nMakin banyak bagian yang ditunggu sebuah halaman, makin besar peluang ada yang lambat. Tabel ini menunjukkan seberapa sering itu terjadi. Dengan 100 bagian, sekitar 63 dari 100 halaman butuh satu detik.\n\nBeberapa jawaban lambat ini disebut tail latency. Untuk halaman seperti ini, itu lebih penting daripada rata-ratanya.",
      },
      {
        title: "Hitung peluang halaman jadi lambat",
        prompt:
          "Tulis isi `slowPage`. Sebuah halaman bertanya ke `parts` bagian sistem. Setiap bagian punya `chance` yang sama untuk cepat, misalnya 0.99, dan lambatnya satu bagian tidak ada hubungannya dengan yang lain.\n\nKembalikan peluang paling sedikit satu di antaranya lambat, berupa angka dari 0 sampai 1. `**` mengalikan sebuah angka dengan dirinya sendiri: `chance ** parts` adalah peluang semuanya cepat. Baris-baris terakhir mengubah jawabanmu jadi angka dari 100",
        cases: [
          "halamannya bertanya ke sepuluh bagian",
          "cuma 1 dari 1.000 jawaban yang lambat",
        ],
        hints: [
          "Cuma ada dua kemungkinan: semua bagian cepat, atau paling sedikit satu lambat. Mana yang sudah kamu tahu?",
          "Kalau dijumlahkan, kedua peluang itu 1, jadi 100%. Peluang semua bagian cepat adalah chance ** parts",
          "Kembalikan 1 - chance ** parts",
        ],
      },
      {
        title: "Cari p95 dari daftar waktu",
        prompt:
          "Rata-rata menyembunyikan jawaban yang lambat. Jadi tim melihat p95: 95 dari 100 jawaban secepat waktu ini, atau lebih cepat. Untuk menemukannya, urutkan waktunya dari yang cepat ke yang lambat, lalu ambil yang ada di 95% dari depan. Dengan 20 waktu, itu yang ke-19.\n\nTulis isi `slowest`: `times` berisi waktunya, dan `share` adalah bagiannya, jadi 0.95 untuk p95. `[...times].sort((a, b) => a - b)` memberikan salinan yang terurut, dan `Math.ceil` membulatkan ke atas jadi angka bulat",
        cases: ["ada 20 waktu, dan yang dicari p95"],
        hints: [
          "Urutkan dulu salinan waktunya, dari yang cepat ke yang lambat",
          "Math.ceil(times.length * share) menunjukkan kamu butuh yang keberapa, misalnya yang ke-19. Slot mulai dari 0, jadi yang ke-19 ada di slot berapa?",
          "Urutkan salinannya dengan (a, b) => a - b, lalu return yang ada di slot Math.ceil(times.length * share) - 1",
        ],
      },
      {
        title: "Rata-ratanya bagus, tapi halamannya lambat",
        question:
          "Dashboard-nya bilang rata-rata jawaban butuh 20 md, sama seperti hari lain minggu ini. Tapi pengunjung mengeluh soal halaman yang butuh beberapa detik. Dua-duanya benar. Apa yang kamu lihat berikutnya?",
        options: [
          "1 dari 100 jawaban yang paling lambat, dan berapa jawaban yang ditunggu satu halaman",
          "Internet di rumah pengunjung, karena servernya baik-baik saja",
          "Rata-rata setiap jam, karena satu hari penuh menyembunyikan jam yang ramai",
        ],
        why: "Misalnya 99 jawaban butuh 10 md dan satu butuh 1.000 md. Rata-ratanya (990 + 1.000) / 100 = sekitar 20 md, dan itu kelihatan baik. Rata-rata per jam menyembunyikan yang lambat dengan cara yang sama. Halaman yang menunggu banyak jawaban tetap merasakannya. Dan orang yang paling banyak membuka halaman paling sering bertemu yang lambat, jadi pengunjung terbaikmu yang mengeluh duluan",
      },
      {
        title: "Kirim request kedua kalau yang pertama lambat",
        question:
          "Ada dua salinan data. Kalau salinan pertama belum menjawab dalam waktu p95, yaitu waktu yang dicapai 95 dari 100 jawaban, kamu juga bertanya ke yang kedua. Lalu kamu memakai jawaban yang datang duluan. Berapa kerja tambahannya, dan kapan ini ide yang buruk?",
        options: [
          "Kerjanya dua kali lipat, jadi lakukan cuma waktu pengunjungnya sedikit",
          "Sekitar 5% kerja tambahan, tapi ini ide buruk kalau semuanya lambat",
          "Tidak ada kerja tambahan, jadi selalu lakukan, asal cuma untuk membaca",
        ],
        why: "Ini namanya hedged request. Kamu cuma bertanya dua kali untuk 5 dari 100 yang paling lambat, jadi kerjanya bertambah sekitar 5%. Tapi kalau kedua salinan lambat karena terlalu sibuk, hampir semua request dikirim dua kali, dan keadaannya makin parah. Jadi pasang batas tetap untuk jumlah request kedua. Dan lakukan cuma untuk membaca, karena membeli dua kali tidak sama dengan membeli satu kali",
      },
    ],
  },
  "one-app-or-many": {
    title: "Microservices atau satu aplikasi",
    summary: "Pahami untung dan ruginya memecah sebuah aplikasi",
    blocks: [
      {
        title: "Memecah aplikasi ada untung dan ruginya",
        body: "Loket adalah satu program, dan 60 orang mengerjakannya. Itu namanya monolith. Semua perubahan dirilis bersama, jadi kalau ada tes dari tim pembayaran yang gagal, tim foto juga harus menunggu.\n\nMereka bisa memecah Loket jadi microservices. Setiap layanan adalah program sendiri dengan data sendiri, dan timnya bisa merilis kapan pun mereka mau. Jadi kesalahan di layanan foto tidak harus menghentikan penjualan tiket.\n\nTapi layanan-layanan itu saling bicara lewat jaringan. Yang tadinya panggilan function sekarang jadi pesan, dan pesan bisa lambat, hilang, atau datang dua kali. Jadi kamu lebih jarang menunggu tim lain, tapi dapat masalah teknis baru. Itu cuma sepadan kalau menunggu itu masalah yang lebih besar.",
      },
      {
        title: "Tentukan apakah memecah menyelesaikan masalahnya",
        question:
          "Masing-masing ini alasan yang dipakai orang untuk membuat layanan terpisah. Apakah itu menyelesaikan masalahnya?",
        groups: ["Memecah membantu", "Tidak membantu"],
        items: [
          {
            text: "Membuat film dari foto butuh mesin khusus, dan tim yang tahu caranya",
            why: "Layanan itu bisa jalan di mesinnya sendiri, dan cuma tim itu yang perlu tahu cara kerjanya",
          },
          {
            text: "Kodenya berantakan, dan tidak ada yang tahu bagian mana memanggil bagian mana",
            why: "Berantakannya tetap sama, cuma sekarang ada jaringan di antaranya. Buat dulu bagian-bagian yang jelas di dalam programnya",
          },
          {
            text: "Dua tim mengerjakan hal yang berbeda, tapi cuma bisa merilis bersama",
            why: "Kalau pesan di antara keduanya sudah disepakati, setiap tim bisa merilis waktu sudah siap",
          },
          {
            text: "Halaman berisi semua pertunjukan lambat",
            why: "Pertanyaan yang lambat ke database tetap sama lambatnya, dan ditambah satu panggilan lewat jaringan",
          },
          {
            text: "Pembayaran harus mengikuti aturan ketat, dan cuma tiga orang yang boleh mengerjakan kodenya",
            why: "Program kecil yang terpisah lebih gampang dilindungi dan dicek daripada seluruh aplikasi",
          },
        ],
        hint: "Apakah ada tim atau mesin yang kebutuhannya berbeda, atau masalahnya ada di kodenya sendiri?",
      },
      {
        title: "Layanan yang selalu berubah bersama",
        question:
          "Setahun kemudian ada delapan layanan. Untuk hampir setiap fitur baru, lima di antaranya harus dirilis di malam yang sama, dengan urutan yang benar. Apa yang dimiliki tim itu sekarang?",
        options: [
          "Microservices yang bagus, karena masing-masing kecil",
          "Layanan yang masih terlalu besar, jadi harus dipecah lagi",
          "Satu aplikasi dengan jaringan di dalamnya, jadi ruginya saja tanpa untungnya",
        ],
        why: "Untungnya layanan adalah masing-masing bisa dirilis sendiri, dan yang ini tidak bisa. Orang menyebutnya distributed monolith. Aplikasinya dipecah di tempat yang salah, dan layanan yang lebih kecil malah lebih sering harus dirilis bersama. Satukan lagi bagian-bagian yang selalu berubah bersama",
      },
      {
        title: "Dua layanan dengan tabel yang sama",
        question:
          "Layanan foto dan layanan tiket masing-masing punya kode sendiri, tapi membaca dan menulis tabel yang sama. Apa yang salah duluan?",
        options: [
          "Satu tim mengubah sebuah kolom, dan layanan yang lain rusak",
          "Databasenya bingung, karena dipakai dua program sekaligus",
          "Satu layanan jadi lambat, karena yang lain menghabiskan tempatnya",
        ],
        why: "Kedua layanan bergantung pada nama dan tipe kolomnya, jadi tidak ada tim yang bisa mengubah tabel tanpa bertanya ke tim lain. Itu sebabnya sebuah layanan menyimpan datanya sendiri, dan layanan lain memintanya lewat pesan. Ini juga ada ruginya: JOIN dan transaction tidak bisa lagi mencakup kedua database",
      },
      {
        title: "Beri saran soal layanan foto terpisah",
        question:
          "Loket adalah satu program, dengan 12 developer di dua tim. Tim foto merilis sepuluh kali sehari. Tim tiket merilis seminggu sekali, dan sangat hati-hati. Setiap rilis berisi kerja kedua tim, dan bulan lalu perubahan di foto merusak penjualan tiket. Apakah kamu akan menjadikan foto layanan terpisah? Sebutkan apa untungnya, apa ruginya, dan apa yang akan kamu coba dulu atau sebagai gantinya.",
        sample:
          "Ya, tapi cuma fotonya. Kedua tim itu butuh hal yang berbeda. Yang satu merilis sepanjang hari, dan yang lain harus hati-hati, padahal sekarang setiap rilis foto bisa merusak penjualan tiket. Kalau foto jadi layanan terpisah, kesalahan di situ cuma merusak dinding foto. Ada ruginya juga. Kedua layanan bicara lewat jaringan, jadi halaman tiket harus tetap jalan waktu layanan fotonya tidak menjawab. Tabelnya tidak bisa di-JOIN lagi, dan ada satu program lagi yang harus diawasi. Jadi pertama aku akan membuat bagian yang jelas di dalam programnya: foto di folder sendiri, dengan tabel sendiri. Kalau itu saja sudah susah, memecahnya jadi dua layanan pasti kacau.",
      },
    ],
  },
  "half-done-in-two-places": {
    title: "Saga",
    summary:
      "Batalkan langkah sebelumnya kalau langkah berikutnya gagal di sistem lain",
    blocks: [
      {
        title: "Saga membatalkan langkah yang sudah selesai",
        body: 'Membeli tiket memakai dua layanan. Layanan pembayaran mengambil uangnya, dan layanan tiket memberikan kursinya. Kalau yang pertama berhasil dan yang kedua gagal, Ana sudah membayar tapi tidak punya tiket. Di satu database, transaction akan membatalkan semuanya. Tapi transaction tidak bisa mencakup dua layanan yang terpisah.\n\nSolusinya adalah saga. Saga adalah daftar langkah, dan setiap langkah punya langkah lain yang membatalkannya. Untuk "ambil uangnya", pembatalnya "kembalikan uangnya". Kalau satu langkah gagal, kamu membatalkan yang sudah selesai, mulai dari yang terakhir.\n\nIni kerja tambahan, jadi simpan data yang saling terkait di satu database kalau bisa. Di gambar ini layanannya tiga: Ana dapat kursi, membayar, lalu mencetak tiketnya gagal.',
      },
      {
        title: "Batalkan langkahnya kalau ada yang gagal",
        prompt:
          '`buy` menjalankan daftar langkah. `run()` mengerjakan satu langkah, dan mengembalikan `true` kalau berhasil atau `false` kalau gagal. `undo()` membatalkan satu langkah.\n\nTulis isi loop-nya. Kalau sebuah langkah berhasil, simpan di `done`. Kalau sebuah langkah gagal, batalkan semua langkah di `done`, mulai dari yang terakhir, lalu kembalikan `"undone"`. Langkah yang gagal itu sendiri tidak perlu dibatalkan. `done.reverse()` membalik urutan daftarnya. Saga sungguhan juga menyimpan kemajuannya di database, karena programnya bisa mati di tengah jalan. Dan kalau sebuah langkah tidak memberi jawaban, harus dicari tahu dulu apakah langkah itu berhasil',
        cases: ["semuanya berhasil", "langkah pertama gagal"],
        hints: [
          "Ada dua kemungkinan: langkahnya berhasil, atau gagal. Di mana loop-nya lanjut?",
          "Panggil step.run() satu kali dan lihat hasilnya. Kalau false, kamu butuh loop kedua yang menelusuri done dari belakang ke depan",
          'Kalau step.run() hasilnya true, push step ke done. Kalau tidak, telusuri done.reverse(), panggil undo() di masing-masing, lalu return "undone"',
        ],
      },
      {
        title: "Tentukan langkah mana yang bisa dibatalkan",
        question:
          "Di saga, setiap langkah butuh cara untuk membatalkannya. Langkah mana dari ini yang bisa kamu batalkan?",
        groups: ["Bisa dibatalkan", "Terlambat"],
        items: [
          {
            text: "Menahan kursi 14 untuk Ana selama sepuluh menit",
            why: "Kursinya tinggal dilepas, dan orang lain bisa memilihnya lagi",
          },
          {
            text: "Mengirim email ke Ana yang bilang tiketnya sudah jadi miliknya",
            why: "Mungkin emailnya sudah dia baca. Kamu cuma bisa mengirim email lain untuk minta maaf",
          },
          {
            text: "Mengambil 50 ribu dari kartunya",
            why: "50 ribu itu kamu kembalikan. Dia bisa melihat kedua transaksinya, tapi jumlahnya benar lagi",
          },
          {
            text: "Mengizinkan seseorang masuk di pintu",
            why: "Dia sudah di dalam dan menonton pertunjukannya, dan itu tidak bisa ditarik kembali",
          },
          {
            text: "Menambah 1 ke jumlah tiket yang terjual",
            why: "Tinggal dikurangi 1 lagi. Mungkin sesaat ada yang melihat angka yang salah, tapi itu tidak merugikan",
          },
        ],
        hint: "Adakah tindakan yang membuat semuanya benar lagi untuk orang yang bersangkutan?",
      },
      {
        title: "Pilih urutan langkah yang terbaik",
        question:
          "Untuk menjual tiket, kamu menahan kursi, mengambil uang, dan mengirim email. Urutannya bagaimana, dan kenapa?",
        options: [
          "Email, uang, kursi, supaya Ana langsung dapat kabar",
          "Kursi, uang, email, supaya langkah yang tidak bisa dibatalkan ada di akhir",
          "Uang, kursi, email, supaya tidak ada yang menahan kursi tanpa membayar",
        ],
        why: "Menahan kursi paling gampang dibatalkan, dan email sama sekali tidak bisa dibatalkan. Kalau pembayarannya gagal, kamu cuma perlu melepas kursinya. Kalau uangnya duluan, uang itu harus dikembalikan setiap kali kursinya ternyata sudah habis. Dan kalau emailnya duluan, Ana bisa membaca tiketnya sudah ada, padahal pembayarannya belum tentu berhasil",
      },
      {
        title: "Mati sebelum pesannya terkirim",
        question:
          "Layanan tiket menyimpan pesanan di databasenya, lalu mengirim pesan ke layanan pembayaran. Layanan itu mati di antara kedua langkah tersebut. Pesanannya tersimpan, tapi layanan pembayaran tidak pernah tahu. Bagaimana mencegahnya?",
        options: [
          "Kirim pesannya dulu, dan simpan pesanannya kalau itu berhasil",
          "Coba kirim pesannya tiga kali, dengan jeda yang makin lama",
          "Simpan pesannya di database bersama pesanannya, dan kirim belakangan",
        ],
        why: "Pesanan dan pesannya masuk ke database yang sama, jadi satu transaction menyimpan keduanya atau tidak sama sekali. Tabel berisi pesan itu namanya outbox, dan sebuah worker mengirim yang belum terkirim. Pesannya bisa terkirim dua kali, jadi layanan pembayaran harus idempotent. Kalau pesannya duluan, matinya layanan itu meninggalkan pesan untuk pesanan yang tidak ada. Dan layanan yang sudah mati tidak bisa mencoba lagi",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Gangguan hari Sabtu",
    summary: "Cari tahu kenapa Loket mati 47 menit, dan ubah desainnya",
    blocks: [
      {
        title: "Loket mati selama 47 menit",
        body: "Hari Sabtu, di tengah penjualan terbesar tahun ini, selama 47 menit tidak ada yang bisa membeli tiket. Awalnya salah satu dari dua server mulai ulang. Itu cuma butuh 12 detik. Setelah itu semua bagian sudah jalan lagi, tapi aplikasinya tetap tidak bisa dipakai.\n\nHari Senin kamu harus menjelaskan ini ke tim, dan menyebutkan apa yang akan kamu ubah. Tidak ada uang untuk menambah server.\n\nDi checkpoint ini kamu membaca log-nya dulu, lalu menjelaskan apa yang terjadi. Setelah itu kamu menulis aturan yang lebih baik untuk kapan aplikasinya mencoba lagi, dan menguji desain baru dengan malam yang sama. Di akhir, kamu memberi saran soal tiga ide dari tim.",
      },
      {
        title: "Jelaskan 47 menit itu",
        question:
          "Ini fakta dari grafik dan log-nya. Jelaskan kenapa Loket mati selama 47 menit setelah masalah yang cuma 12 detik. Jelaskan juga kenapa aplikasinya jalan lagi tepat di saat itu.",
        code: "21:04:10  170 orang per detik, 2 server, 85% sibuk\n21:04:12  server 2 mulai ulang\n21:04:24  server 2 kembali\n21:05:00  server 100% sibuk, 1.000 request per detik\n          aplikasi mencoba lagi 5 kali, tanpa jeda\n          jawaban butuh 9 dtk, aplikasi menyerah setelah 4 dtk\n21:51:00  seseorang menahan 9 dari 10 request di pintu\n21:52:00  server 40% sibuk, jawaban butuh 0,1 dtk\n21:55:00  semua orang boleh masuk lagi, semuanya baik",
        sample:
          "Selama 12 detik, satu server harus mengerjakan bagian dua server, jadi antreannya menumpuk. Aplikasinya menyerah setelah 4 detik lalu langsung mencoba lagi, sampai 5 kali. Itu mengubah 170 orang per detik jadi sekitar 1.000 request per detik. Servernya sibuk terus, tapi satu jawaban butuh 9 detik, dan saat itu aplikasinya sudah menyerah. Jadi hampir semua kerjanya sia-sia, dan aplikasi-aplikasi itu juga mencoba lagi. Server 2 sudah kembali setelah 12 detik, tapi itu tidak membantu, karena saat itu retry-nya sendiri yang jadi masalah. Jam 21:51 ada yang menahan 9 dari 10 request. Lalu servernya bisa menghabiskan antreannya, jawabannya cepat lagi, dan aplikasinya tidak punya alasan untuk mencoba lagi. Itu sebabnya beberapa menit kemudian semua orang bisa diizinkan masuk lagi.",
      },
      {
        title: "Tentukan kapan aplikasinya mencoba lagi",
        prompt:
          "Tulis isi `mayRetry`: kembalikan `true` kalau aplikasinya boleh mengirim request itu lagi, dan `false` kalau tidak. Semua ini harus benar. Request-nya `safe` untuk dikirim dua kali. Sejauh ini `tries` kurang dari 2. Dan masalahnya ada di server: tidak ada jawaban, jadi `status` 0, atau `status` 500 ke atas",
        cases: ["masih boleh satu percobaan lagi, atau servernya menjawab 429"],
        hints: [
          "Tiga hal harus benar, dan untuk yang ketiga ada dua kemungkinan. 429 berarti request-nya terlalu banyak, jadi tidak dihitung sebagai masalah di server",
          "Pertama, return false untuk request yang tidak safe, atau yang percobaannya sudah habis. Setelah itu tinggal status yang menentukan",
          "Kalau tidak safe, atau tries 2 atau lebih, return false. Kalau tidak, return status === 0 || status >= 500",
        ],
      },
      {
        title: "Uji desain baru dengan malam yang sama",
        prompt:
          "Ini hari Sabtu malam lagi: 170 orang per detik, dua server, dan salah satunya hilang selama 12 detik. Tidak ada uang untuk server ketiga. Ubah desainnya sampai semua target tercapai, supaya hampir tidak ada pengunjung yang menyadari server itu mulai ulang",
        hints: [
          "Jalankan dulu tanpa mengubah apa-apa. Servernya kembali di detik 42, jadi lihat apa yang terjadi dengan antreannya setelah itu",
          "Bersama-sama, dua server sanggup 200 request per detik. Pastikan yang masuk tidak lebih dari itu, apa pun yang dilakukan aplikasinya",
          "Pasang batas yang mengizinkan semua 170 orang, tapi bukan retry yang menumpuk. Lalu beri aplikasinya paling sedikit satu retry, untuk orang yang datang di saat yang salah, dengan jeda sebelumnya",
        ],
      },
      {
        title: "Beri saran soal tiga ide",
        question:
          "Setelah penjelasanmu, tim punya tiga ide: membagi database jadi beberapa shard, memecah Loket jadi beberapa layanan, dan mematikan retry sama sekali. Pilih ide soal retry dan satu dari dua yang lain. Untuk keduanya, jelaskan ke tim apa ruginya, dan apakah itu akan membantu hari Sabtu.",
        sample:
          "Sharding tidak akan membantu hari Sabtu, karena masalahnya bukan di database. Yang penuh itu servernya. Sharding juga ada ruginya: setiap laporan tentang semua pembeli harus bertanya ke semua shard. Aku baru akan membahasnya lagi kalau satu database sudah tidak sanggup menyimpan semua perubahan. Mematikan retry akan membantu. Tanpa retry, yang masuk cuma 170 request per detik, bukan 1.000, dan antreannya habis tidak lama setelah servernya kembali. Tapi pengunjung jadi melihat error di setiap gangguan singkat, dan itu terjadi setiap minggu. Jadi saranku: pertahankan satu retry, dengan jeda sebelumnya, dan cuma untuk request yang aman dikirim dua kali. Bersama batas untuk jumlah request yang masuk, itu sudah cukup untuk hari Sabtu. Kalau suatu saat ada server yang hilang lebih lama, batasnya harus diturunkan sesuai kemampuan server yang tersisa.",
      },
    ],
  },
}
