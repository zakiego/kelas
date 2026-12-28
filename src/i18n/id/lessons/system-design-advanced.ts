import type { LessonTexts } from "@/lessons/all"
import type { advanced as english } from "@/lessons/paths/system-design-advanced"

type Slug = (typeof english)["lessons"][number]["slug"]

export const advanced: Pick<
  LessonTexts["paths"]["system-design"]["lessons"],
  Slug
> = {
  "split-the-data": {
    title: "Bagi datanya",
    summary:
      "Key untuk membagi menentukan apa yang jadi gampang dan apa yang jadi susah",
    blocks: [
      {
        title: "Empat buku, bukan satu",
        body: "Semua minuman di pasar malam sekarang dibayar lewat Loket, dan satu database tidak sanggup menulis secepat itu. Salinan tidak menolong: masing-masing juga harus menulis semuanya. Jadi bagi datanya ke beberapa database, namanya shard. Sebuah aturan menentukan apa masuk ke mana, misalnya huruf pertama sebuah nama. Kalau aturannya salah pilih, salah satunya tetap mengerjakan hampir semuanya.",
      },
      {
        title: "Aturan yang mana",
        prompt:
          "280 pembayaran per detik di delapan pertunjukan, dan lapak minum di salah satu pertunjukan menjual jauh lebih banyak dari yang lain. Pembayarannya bisa kamu bagi menurut pertunjukan atau menurut pembeli. Coba dua-duanya dengan jumlah database yang sama, dan lihat yang paling penuh. (Database di pasar malam ini menulis 100 per detik. Yang sungguhan sanggup jauh lebih banyak, jadi ukur dulu sebelum membagi)",
        hints: [
          "Tambah database selagi dibagi menurut pertunjukan. Apakah yang paling penuh jadi lebih santai?",
          "Semua pembayaran dari satu pertunjukan masuk ke database yang sama, berapa pun jumlah databasenya. Adakah yang lebih tersebar?",
          "Empat database, dibagi menurut pembeli. Tidak ada pembeli yang seramai pertunjukan terkenal",
        ],
      },
      {
        title: "Semua milik satu pembeli jadi satu",
        prompt:
          "Tulis isi `shardOf`: pesanan ini masuk ke database nomor berapa dari `count` database? Semua pesanan dari satu pembeli harus berakhir di tempat yang sama. `hash` mengubah teks jadi angka, dan teks yang sama selalu jadi angka yang sama",
        cases: [
          "seratus orang membeli pertunjukan yang sama",
          "satu orang membeli seratus barang",
        ],
        hints: [
          "Apa yang sama dari dua pesanan milik satu pembeli? Itu yang harus dilihat aturannya",
          "Hash dari pembelinya angka yang besar. Kamu butuh angka dari 0 sampai sebelum count, seperti bucket di hash table",
          "Kembalikan hash(order.buyer) % count",
        ],
      },
      {
        title: "Satu database atau semuanya",
        question:
          "Pembayaran dan tiketnya sekarang dibagi menurut pembeli. Tiap pertanyaan ini harus pergi ke berapa database?",
        groups: ["Satu saja", "Semuanya"],
        items: [
          {
            text: "Tampilkan tiket milik Ana",
            why: "Namanya bilang harus mencari di mana, dan semua miliknya ada di sana",
          },
          {
            text: "Berapa tiket pertunjukan sulap yang sudah terjual?",
            why: "Pembelinya tersebar, jadi masing-masing harus menghitung bagiannya, lalu dijumlah",
          },
          {
            text: "Siapa yang punya kursi 14 di pertunjukan sulap?",
            why: "Kamu tahu kursinya, bukan orangnya. Jadi kursi lebih baik dibagi menurut pertunjukan, kalau tidak dua database bisa sama-sama menjualnya",
          },
          {
            text: "Tambahkan satu minuman ke tagihan Budi",
            why: "Ini soal satu pembeli, dan tagihannya ada di satu tempat",
          },
          {
            text: "Sepuluh orang yang belanja paling banyak malam ini",
            why: "Tiap bagian punya sepuluh besarnya sendiri, dan baru kalau digabung jadi yang sebenarnya",
          },
        ],
        hint: "Apakah pertanyaannya menyebut pembeli yang mana?",
      },
      {
        title: "Bagi sekarang juga",
        question:
          'Loket punya satu database, paling ramai 40% sibuk, dan tumbuh sekitar 10% setahun. Seorang rekan setim mau membaginya jadi delapan shard sekarang, "karena nanti lebih susah". Apa saranmu? Dan kapan kamu akan melakukannya, dan dengan key yang mana?',
        sample:
          "Aku akan menunggu. Dengan 40% dan pertumbuhan 10% setahun, butuh bertahun-tahun sampai penuh, dan sebelum itu kita bisa pakai mesin yang lebih besar atau mengurangi pertanyaannya. Membagi itu tidak gratis. Laporan semua pertunjukan jadi harus bertanya ke delapan database, dan itu setiap hari. Aku akan melakukannya kalau tulisannya benar-benar tidak muat lagi di satu mesin, karena salinan tidak menolong untuk itu. Pembayarannya aku bagi menurut pembeli, karena tidak ada pembeli yang seramai pertunjukan terkenal. Kursinya tetap aku kumpulkan per pertunjukan, kalau tidak dua shard bisa menjual kursi yang sama.",
      },
    ],
  },
  "move-as-little-as-you-can": {
    title: "Pindahkan sesedikit mungkin",
    summary: "Tambah database tanpa mengangkut semuanya",
    blocks: [
      {
        title: "Komidi putar dengan nama",
        body: "Empat database sudah penuh, jadi kamu menambah yang kelima. Dengan `hash % 5`, bukan `hash % 4`, hampir semuanya jadi milik tempat lain, dan harus pindah. Jadi bayangkan komidi putar. Databasenya berdiri di sekelilingnya, dan tiap key berjalan sampai bertemu yang pertama. Taruh yang baru di antaranya, dan cuma key tepat sebelum dia yang pindah. Itulah consistent hashing.",
      },
      {
        title: "Berapa yang harus pindah",
        prompt:
          "Tulis isi loop-nya. Sebuah key tinggal di database `key % old`, dan setelah perubahan di `key % next`. Hitung key yang jadi tinggal di tempat lain",
        cases: [
          "jumlah databasenya jadi dua kali lipat",
          "tidak ada yang berubah",
        ],
        hints: [
          "Untuk tiap key: tadinya di mana, dan sekarang seharusnya di mana?",
          "Dia cuma harus pindah kalau keduanya tidak sama",
          "Kalau key % old tidak sama dengan key % next, tambah count dengan 1",
        ],
      },
      {
        title: "Jalan ke yang berikutnya",
        prompt:
          "Komidi putarnya punya tempat 0 sampai 99. `ring` berisi databasenya, terurut menurut tempatnya, `at`. Sebuah key milik yang pertama di `spot`-nya sendiri atau sesudahnya. Lewat dari yang terakhir, dia berputar kembali ke yang pertama. Tulis isi `ownerOf`, supaya hasilnya `name`",
        cases: ["ada yang baru di tempat 60", "tempatnya tepat di awal"],
        hints: [
          "Telusuri ring dari awal. Kapan kamu boleh berhenti?",
          "Yang dicari itu yang pertama dengan at tidak sebelum spot-mu. Lalu bagaimana kalau sampai ujung tidak ketemu?",
          "Loop ring dan return db.name begitu db.at >= spot. Setelah loop, return ring[0].name",
        ],
      },
      {
        title: "Satu pergi",
        question:
          "Lima database berdiri di ring, masing-masing di satu tempat. Satu rusak dan dikeluarkan. Siapa yang dapat key-nya?",
        options: [
          "Empat yang lain, masing-masing kira-kira seperempatnya",
          "Yang key-nya paling sedikit, supaya jadi rata",
          "Yang berikutnya di ring, yang sekarang punya dua kali lipat",
        ],
        why: "Key-nya berjalan terus, dan semuanya bertemu yang sama, yang bisa jadi rusak berikutnya. Jadi tiap database berdiri di ring berkali-kali, di banyak tempat kecil. Yang dia tinggalkan lalu tersebar ke semua yang lain, dan yang baru meringankan semuanya. Ring cuma bilang siapa berikutnya. Datanya sendiri cuma ada kalau kamu punya salinannya",
      },
      {
        title: "Perlu ring atau tidak",
        question:
          "Banyak database tidak memakai ring. Datanya dipotong jadi, misalnya, 1.000 potongan kecil, dan ada daftar potongan mana ada di mana. Apa yang kamu dapat dari daftar itu, dan apa harganya?",
        options: [
          "Satu potongan yang ramai bisa dipindah, tapi semua butuh daftar yang benar",
          "Kamu hemat perjalanan ke database, tapi daftarnya harus muat di memori",
          "Database bisa ditambah tanpa memindahkan data, tapi daftarnya makin panjang",
        ],
        why: "Dua-duanya cuma memindahkan sebagian kecil. Dengan daftar, kamu memilih apa yang pindah, misalnya potongan dengan pertunjukan terkenal. Dengan ring, aturannya yang menentukan dan tidak ada daftar. Tapi yang memegang daftar lama bertanya di tempat yang salah, jadi harus ada yang menjaga dan membagikannya",
      },
    ],
  },
  "when-the-network-splits": {
    title: "Waktu jaringannya terbelah",
    summary: "Terus jalan dengan risiko salah, atau berhenti dan tetap benar",
    blocks: [
      {
        title: "Dua pintu dan telepon mati",
        body: "Pasar malam punya dua pintu, dan mereka saling menelepon untuk tiap tiket. Lalu teleponnya mati. Seseorang menunjukkan tiket. Kalau diizinkan masuk, mungkin tiket itu sudah dipakai di pintu satunya. Kalau ditolak, mungkin kamu menolak pengunjung yang jujur. Itulah partition, dan ini juga terjadi pada database. Kamu terus jalan, atau kamu tetap benar.",
      },
      {
        title: "Pilih dua dari tiga",
        question:
          'Mungkin kamu pernah dengar: consistent (semua orang membaca yang terbaru), available (semua orang dapat jawaban), atau tahan jaringan putus, pilih dua. "Kita pilih dua yang pertama," kata seorang rekan setim. "Jaringan kita bagus." Apa jawabanmu?',
        options: [
          "Betul, selama kita membayar untuk jaringan yang bagus",
          "Putusnya bukan pilihanmu, cuma apa yang kamu lakukan waktu itu",
          "Lebih baik pilih dua yang terakhir, karena itu yang paling aman",
        ],
        why: "Kabel, switch, dan pengaturan bisa gagal di jaringan mana pun. Selama jalan, kamu bisa benar dan tetap menjawab. Pilihannya baru datang waktu dua bagian tidak bisa saling bicara, dan tiap pertanyaan dapat jawaban lama atau tidak dijawab. Tahun 2018, putus 43 detik membuat GitHub bermasalah selama 24 jam, karena dua sisinya sama-sama menerima perubahan yang tidak dimiliki yang lain",
      },
      {
        title: "Untuk masing-masing",
        question:
          "Loket jalan di dua tempat, dan keduanya tidak bisa saling bicara. Untuk tiap bagian, apa yang kamu mau di dua tempat itu, sampai sambungannya kembali?",
        groups: ["Terus jalan", "Lebih baik stop"],
        items: [
          {
            text: "Membaca acara malam ini",
            why: "Acara dari sejam lalu jauh lebih membantu daripada error",
          },
          {
            text: "Menjual kursi paling terakhir di pertunjukan sulap",
            why: "Tempat satunya punya kursi yang sama, dan kamu tidak bisa membuat kursi kedua",
          },
          {
            text: "Memasukkan barang ke keranjang",
            why: "Dua keranjang bisa digabung nanti, dan waktu membayar diperiksa lagi",
          },
          {
            text: "Hati untuk sebuah foto",
            why: "Dua-duanya menghitung sendiri, lalu nanti dijumlah",
          },
          {
            text: "Mengganti rekening bank tempat band-nya dibayar",
            why: "Uang ke rekening yang salah susah diambil kembali, dan menunggu sejam tidak masalah",
          },
        ],
        hint: "Bisa dibetulkan nanti tidak, dan berapa ruginya dibanding sejam tanpa apa-apa?",
      },
      {
        title: "Sesuatu di tengahnya",
        prompt:
          "Sering ada jalan ketiga: terus jalan, tapi dengan batas. Semua loket tahu bahwa ada `left` kursi di saat terakhir teleponnya masih jalan. Sampai tersambung lagi, tiap loket boleh menjual bagian yang sama besar dari itu, dan tidak lebih. Tulis isi `maySell`, untuk loket yang sejak itu sudah menjual `sold`. `Math.floor` membulatkan ke bawah",
        cases: [
          "tidak bisa dibagi rata",
          "kursinya lebih sedikit dari loketnya",
        ],
        hints: [
          "Berapa yang boleh dijual satu loket, kalau sisanya dibagi bersama?",
          "Itu left dibagi booths. Dengan 11 kursi dan 3 loket, membulatkan ke atas berarti menjual 12",
          "Return apakah sold kurang dari Math.floor(left / booths)",
        ],
      },
      {
        title: "Pintunya yang memutuskan",
        question:
          "Kamu menulis aturan untuk dua pintu itu. Teleponnya mati, ada 3.000 orang di depan, dan tiap pintu punya daftar dari lima menit lalu berisi semua tiket yang terjual, dan mana yang sudah dipakai. Kamu izinkan orang masuk atau tidak? Tulis aturanmu, apa yang bisa salah, dan apa yang kamu lakukan kalau teleponnya tersambung lagi.",
        sample:
          "Aku izinkan masuk kalau tiketnya ada di daftar dan belum dipakai di pintuku. Beberapa orang mungkin bisa masuk dua kali dengan satu tiket, satu di tiap pintu. Ruginya cuma beberapa tempat berdiri. Kalau berhenti, 3.000 orang tetap di luar, dan hampir semuanya jujur. Tiap pintu mencatat semua tiket yang diizinkan masuk, dengan jamnya. Kalau teleponnya tersambung lagi, kita gabungkan daftarnya, lihat tiket mana yang dipakai dua kali, dan menelepon pembelinya. Kalau ini lemari besi bank dan bukan pasar malam, aku akan berhenti.",
      },
    ],
  },
  "how-many-must-agree": {
    title: "Berapa yang harus setuju",
    summary:
      "Tiap salinan yang kamu tunggu membuatnya lebih aman dan lebih lambat",
    blocks: [
      {
        title: "Tanya lebih dari satu",
        body: "Database bisa mati, jadi Loket menyimpan tiap pesanan di tiga tempat. Kapan dianggap tersimpan: kalau satu sudah punya, atau ketiganya? Kalau dua mencatatnya, dan kamu bertanya ke dua waktu membaca, salah satunya pasti tahu yang terbaru: dua kelompok berisi dua tidak muat di tiga tanpa berbagi satu. Itulah quorum. Kalau jaringannya putus, sisi yang berisi dua boleh terus jalan.",
      },
      {
        title: "Apakah mereka bertemu",
        prompt:
          "Totalnya ada `copies` salinan. Sebuah perubahan tersimpan begitu `writes` di antaranya punya, dan untuk membaca kamu bertanya ke `reads` di antaranya. Tulis isi `meets`: apakah selalu ada paling sedikit satu yang masuk di dua kelompok itu?",
        cases: ["salinannya lima"],
        hints: [
          "Gambar tiga lingkaran, pilih dua, lalu pilih dua lagi. Bisa tidak tanpa memilih yang sama dua kali?",
          "Kalau dua kelompoknya muat bersebelahan, mereka tidak harus bertemu. Kapan tidak muat?",
          "Return apakah writes + reads lebih dari copies",
        ],
      },
      {
        title: "Siapa yang terbaru",
        prompt:
          "Kamu bertanya ke dua, dan jawabannya berbeda. Tiap perubahan dapat `version` yang lebih tinggi. Tulis isi loop-nya, supaya `best` akhirnya jadi jawaban dengan version tertinggi",
        cases: ["yang terbaru datang duluan", "yang terbaru ada di tengah"],
        hints: [
          "Bandingkan tiap jawaban dengan yang terbaik sejauh ini. Version yang lebih tinggi ditulis belakangan",
          "Apa yang memberitahumu bahwa satu lebih baru dari yang lain? Bukan urutan datangnya",
          "Kalau answer.version lebih dari best.version, jadikan best jawaban ini",
        ],
      },
      {
        title: "Ketiganya, biar yakin",
        question:
          "Seorang rekan setim mau sebuah perubahan baru dianggap tersimpan kalau ketiga salinan sudah punya. Membacanya lalu cukup bertanya ke satu. Apa harganya?",
        options: [
          "Membaca jadi lebih lambat, karena tidak tahu salinan mana yang terbaru",
          "Lebih banyak tempat, karena tiap perubahan disimpan tiga kali, bukan dua",
          "Satu salinan yang mati sudah cukup untuk menghentikan semua perubahan",
        ],
        why: "Tiap perubahan menunggu yang paling lambat dari ketiganya, dan satu yang mati menghentikan semuanya. Dengan dua dari tiga, satu boleh tidak ada. Ini seperti kenop: makin banyak yang ditunggu waktu menulis, makin sedikit waktu membaca, dan sebaliknya",
      },
      {
        title: "Jauh sekali",
        question:
          "Ketiga salinannya ada di Jakarta, Tokyo, dan London, jadi satu kebakaran tidak bisa menghabiskan semuanya. Perubahan yang dibuat di Jakarta dihitung kalau Jakarta dan satu lagi sudah punya. Tokyo menjawab setelah 70 milidetik. Apa yang kamu beli?",
        options: [
          "Keamanan, dan tiap perubahan paling sedikit 70 md lebih lama",
          "Keamanan, dan cuma lebih lama 70 md di hari kebakaran",
          "Kecepatan, karena perubahannya tersebar di tiga tempat",
        ],
        why: "Harganya dibayar di setiap perubahan, bukan cuma di hari yang buruk. Kalau kamu tidak menunggu Tokyo, perubahannya cepat, dan kalau Jakarta terbakar kamu kehilangan saat-saat terakhirnya. Orang berdebat soal partition, tapi pilihan antara cepat dan pasti ini ada sepanjang hari",
      },
      {
        title: "Putar kenopnya",
        question:
          "Tiga salinan. Kamu bisa menulis ke satu dan membaca dari satu, yang cepat. Atau menulis ke dua dan membaca dari dua, jadi satu boleh mati dan kamu tetap menemukan yang terbaru. Mana yang cocok?",
        groups: ["Satu cukup", "Dua dan dua"],
        items: [
          {
            text: "Seseorang menekan hati di bawah sebuah foto",
            why: "Kalau satu hilang waktu sebuah mesin mati, tidak ada yang akan tahu",
          },
          {
            text: "Seseorang membayar minuman",
            why: "Kalau ini terlupa, uangnya hilang. Untuk kursi terakhir ini pun belum cukup: di sana satu salinan harus memutuskan siapa yang duluan",
          },
          {
            text: "Posisi pengunjung di peta, dikirim tiap lima detik",
            why: "Yang berikutnya sudah dalam perjalanan, jadi kehilangan satu tidak mengubah apa-apa",
          },
          {
            text: "Password baru",
            why: "Kalau membaca dari satu yang ketinggalan, password lama masih jalan untuk pencuri yang jadi alasan menggantinya",
          },
        ],
        hint: "Apa yang terjadi kalau detik terakhir dari ini hilang?",
      },
    ],
  },
  "try-again-gently": {
    title: "Coba lagi pelan-pelan",
    summary:
      "Mencoba lagi bisa menyelamatkan request, atau menghabisi server yang sakit",
    blocks: [
      {
        title: "Semua mengetuk lebih keras",
        body: "Petugasnya pingsan beberapa detik. Semua orang di antrean mengetuk lagi, dan lagi. Waktu dia kembali, ketukannya lima kali lebih banyak dari orangnya, dan semuanya dia kerjakan, juga untuk yang sudah pergi. Jadi tidak ada yang dilayani tepat waktu, dan mereka terus mengetuk. Penyebab dia jatuh sudah lama lewat, tapi keadaannya rusak terus dengan sendirinya. Cuma lebih sedikit ketukan yang mengakhirinya.",
      },
      {
        title: "Gangguan sebentar",
        prompt:
          "Satu-satunya server hilang selama 4 detik, lalu kembali. Tidak ada uang untuk server kedua. Kalau aplikasinya tidak mencoba lagi, semua yang datang di detik-detik itu hilang. Cari tahu bagaimana aplikasinya harus mencoba lagi, supaya hampir tidak ada yang merasakannya. Orang-orang ini cuma melihat-lihat, jadi bertanya dua kali itu aman",
        hints: [
          "Coba dulu mencoba lagi beberapa kali. Tanpa jeda, semua percobaan itu berlangsung berapa lama?",
          "Lima percobaan dalam setengah detik sudah habis sebelum servernya kembali",
          "Tiga percobaan, dengan jeda yang makin lama tiap kali",
        ],
      },
      {
        title: "Jangan semua bersamaan",
        prompt:
          "Tulis isi `pause`: berapa detik menunggu sebelum percobaan berikutnya. Setelah 0 percobaan paling lama 1 detik, dan tiap kali jadi dua kali lipat: 2, 4, 8, tapi tidak pernah lebih dari `MOST`. Lalu ambil sebagian secara acak, supaya tidak semua orang kembali bersamaan: `dice` itu angka dari 0 sampai 1. `2 ** 3` itu 2 kali 2 kali 2",
        cases: ["sudah gagal berkali-kali"],
        hints: [
          "Tiga bagian: dilipatgandakan, dibatasi, lalu diambil sebagian secara acak",
          "Melipatgandakan itu 2 ** tries. Math.min(a, b) menjaganya di bawah batas. Batasnya dulu, baru dadunya",
          "Return Math.min(MOST, 2 ** tries) dikali dice",
        ],
      },
      {
        title: "Rusak terus",
        prompt:
          "Servernya sanggup 100 per detik, dan yang datang 75. Selama sepuluh detik jadi 260, lalu 75 lagi. Tapi keadaannya tidak pernah membaik, karena tiap aplikasi mencoba lima kali lagi. Cari tahu apa yang mengeluarkannya dari situ, dan apa yang tidak. Yang kamu bayar ada di targetnya: beberapa orang diminta kembali nanti",
        hints: [
          "Kurangi dulu percobaannya. Apakah servernya sempat menghabiskan antreannya?",
          "Aplikasinya sudah menunggu makin lama tiap kali, dan itu tidak menolong: jeda yang lebih panjang memindahkan kerjanya, bukan menguranginya. Servernya harus dapat lebih sedikit dari yang dia sanggup",
          "Izinkan cuma 90 per detik. Yang diminta kembali nanti tidak ikut mengantre",
        ],
      },
      {
        title: "Tiga lapis",
        question:
          "Aplikasinya mencoba 4 kali. Untuk tiap percobaan, server bertanya ke layanan tiket sampai 4 kali, dan yang itu bertanya ke database sampai 4 kali. Databasenya sedang sakit. Satu ketukan bisa menyebabkan berapa pertanyaan?",
        options: ["12", "64", "16"],
        why: "Tiap lapis mengalikan yang di atasnya: 4 kali 4 kali 4. Jadi database yang sakit dapat kerja paling banyak tepat waktu dia paling tidak sanggup. Biarkan satu lapis saja yang mencoba lagi, dan yang lain cukup bilang bahwa itu gagal",
      },
      {
        title: "Berhenti bertanya sebentar",
        question:
          "Circuit breaker memperhatikan kegagalan. Kalau, misalnya, 1 dari 5 gagal, dia berhenti bertanya selama 30 detik, lalu mencoba satu. Kamu memasang satu di depan database, yang punya empat shard. Satu shard mati. Apa yang dilakukan breaker-nya?",
        options: [
          "Dia menghentikan pertanyaan untuk shard itu saja, dan meloloskan sisanya",
          "Dia tetap tertutup, karena tiga dari empat shard masih jalan",
          "Dia menghentikan semuanya, jadi keempatnya mati bagi pengunjung",
        ],
        why: "Breaker cuma tahu apa yang kamu hitung. Seperempatnya gagal, jadi tiga perempat yang lain ikut dimatikan. Satu untuk tiap shard lebih baik. Ada juga pilihan yang lebih tenang, yaitu jatah: paling banyak satu percobaan ulang untuk tiap sepuluh request. Itu mencegah percobaan ulang menumpuk, tapi percobaan pertama tetap pergi ke yang sakit, dan cuma breaker yang menghentikannya",
      },
    ],
  },
  "the-slowest-of-many": {
    title: "Yang paling lambat dari banyak",
    summary: "Satu dari seratus itu jarang, sampai kamu bertanya ke seratus",
    blocks: [
      {
        title: "Rata-ratanya cepat",
        body: "Server Loket menjawab dalam 10 milidetik, dan 1 dari 100 butuh satu detik. Itu tidak seberapa, kan? Tapi halaman depan bertanya ke 100 bagian sistem sekaligus dan menunggu semuanya. Seperti foto bersama, baru diambil kalau yang terakhir sudah melihat kamera. Jadi untuk kebanyakan pengunjung, paling sedikit satu dari seratus itu lambat, dan halamannya ikut selambat itu.",
      },
      {
        title: "Semuanya cepat",
        prompt:
          "Tiap bagian punya peluang yang sama untuk cepat, misalnya `0.99`. Lambatnya kebetulan, masing-masing sendiri. Tulis isi `slowPage`: seberapa besar peluang sebuah halaman menunggu paling sedikit satu bagian yang lambat, kalau dia bertanya ke `parts` bagian? `chance ** parts` itu peluangnya dikali dirinya sendiri sebanyak itu. Yang dicetak itu berapa dari 100",
        cases: [
          "halamannya bertanya ke sepuluh bagian",
          "bagian-bagiannya jadi sepuluh kali lebih baik",
        ],
        hints: [
          "Lebih gampang menghitung seberapa sering semuanya cepat",
          "Semuanya cepat itu chance ** parts. Selain itu, paling sedikit ada satu yang lambat",
          "Kembalikan 1 - chance ** parts",
        ],
      },
      {
        title: "Bukan rata-ratanya",
        prompt:
          "Rata-rata menyembunyikan yang lambat. Jadi urutkan waktunya dan lihat di dekat ujungnya: 95 dari 100 sama cepat atau lebih cepat dari yang kamu temukan di sana. `[...times].sort((a, b) => a - b)` memberi salinan yang sudah urut. Tulis isi `slowest`: untuk itu `share` nilainya 0.95. `Math.ceil` membulatkan ke atas. Dengan 20 waktu dan 0.95, itu yang ke-19. Di dashboard yang ini namanya p95",
        cases: ["waktunya ada 20"],
        hints: [
          "Urutkan dulu, dari yang cepat ke yang lambat. Angka butuh function pembanding",
          "Yang ke-19 di sebuah daftar ada di slot 18. Yang kamu butuhkan itu Math.ceil(times.length * share)",
          "Urutkan salinannya dengan (a, b) => a - b, lalu return yang ada di slot Math.ceil(times.length * share) - 1",
        ],
      },
      {
        title: "Dashboard-nya hijau",
        question:
          "Rata-ratanya 20 md, seperti sepanjang minggu ini. Tim bantuan dapat keluhan soal halaman yang butuh beberapa detik. Dua-duanya benar. Apa yang kamu lihat?",
        options: [
          "1 dari 100 yang paling lambat, dan berapa jawaban yang ditunggu satu halaman",
          "Internet di rumah pengunjung, karena servernya baik-baik saja",
          "Rata-rata tiap jam, karena rata-rata sehari menyembunyikan jam yang ramai",
        ],
        why: "99 jawaban dalam 10 md dan satu dalam sedetik rata-ratanya 20 md, dan itu kelihatan sehat. Rata-rata tiap jam menyembunyikannya sama saja. Dan yang paling banyak membuka halaman paling sering bertemu yang lambat, jadi justru pengunjung terbaikmu yang mengeluh",
      },
      {
        title: "Tanya yang kedua",
        question:
          "Ada dua salinan. Kalau satu belum menjawab setelah waktu yang dicapai 95 dari 100, kamu juga bertanya ke yang satunya, dan memakai siapa yang duluan. Apa biayanya, dan kapan sebaiknya jangan?",
        options: [
          "Kerja dua kali lipat untuk tiap request, jadi cuma waktu sepi",
          "Sekitar 5% kerja tambahan, jadi jangan waktu semuanya lambat",
          "Tidak ada kerja tambahan, jadi selalu, asal cuma untuk membaca",
        ],
        why: "Kamu cuma bertanya dua kali untuk 5 dari 100 yang paling lambat, jadi kerjanya sedikit untuk hasil terburuk yang jauh lebih baik. Tapi kalau semua salinan lambat karena penuh, semua orang bertanya dua kali, dan keadaannya makin parah. Jadi pasang batas yang tegas, karena tidak ada yang sempat mematikannya. Dan lakukan cuma untuk membaca, karena membeli dua kali tidak sama dengan sekali",
      },
    ],
  },
  "one-app-or-many": {
    title: "Satu aplikasi atau banyak",
    summary:
      "Apa yang kamu dapat kalau aplikasi dipotong-potong, dan apa yang kamu bayar",
    blocks: [
      {
        title: "Siapa menunggu siapa",
        body: "Loket itu satu program, dan 60 orang mengerjakannya. Tim foto tidak bisa merilis karena tes tim pembayaran merah. Jadi mereka mau memotongnya jadi beberapa layanan, masing-masing dengan data dan rilis sendiri. Itu bisa membantu. Tapi panggilan function jadi pesan lewat jaringan: lambat, hilang, atau dua kali. Kamu menukar menunggu orang dengan masalah antar mesin.",
      },
      {
        title: "Alasan untuk memotong",
        question:
          "Seseorang memberi ini sebagai alasan untuk menjadikannya layanan sendiri. Apakah memotongnya menyelesaikan masalah itu?",
        groups: ["Memotong membantu", "Tidak membantu"],
        items: [
          {
            text: "Membuat film dari foto butuh mesin khusus, dan tim sendiri yang paham caranya",
            why: "Dia bisa punya mesin dan rilis sendiri, dan orang lain tidak perlu tahu cara kerjanya",
          },
          {
            text: "Kodenya berantakan, dan tidak ada yang tahu apa memanggil apa",
            why: "Hasilnya berantakan yang sama, ditambah jaringan di dalamnya. Tarik dulu batasnya di dalam program",
          },
          {
            text: "Dua tim mengerjakan hal yang berbeda, tapi cuma bisa merilis bersama",
            why: "Dengan kesepakatan soal pesan di antaranya, masing-masing bisa merilis kalau sudah siap",
          },
          {
            text: "Halaman berisi semua pertunjukan lambat",
            why: "Yang bertambah satu perjalanan lewat jaringan, dan pertanyaan yang lambat tetap lambat",
          },
          {
            text: "Pembayaran harus mengikuti aturan ketat, dan cuma tiga orang yang boleh menyentuhnya",
            why: "Bagian kecil dengan batas sendiri lebih gampang dijaga dan diperiksa daripada semuanya",
          },
        ],
        hint: "Apakah masalahnya di antara orang atau mesin yang kebutuhannya berbeda, atau di kodenya sendiri?",
      },
      {
        title: "Delapan layanan, satu rilis",
        question:
          "Setahun kemudian ada delapan layanan. Untuk hampir tiap fitur baru, lima di antaranya harus dirilis di malam yang sama, dengan urutan yang benar. Apa yang kamu punya?",
        options: [
          "Microservices yang seharusnya, karena masing-masing kecil",
          "Layanan yang masih terlalu besar, jadi masing-masing harus dipotong lagi",
          "Satu aplikasi dengan jaringan di tengahnya, jadi semua biayanya",
        ],
        why: "Tujuannya supaya masing-masing bisa dirilis sendiri. Kalau selalu berubah bersama, batasnya ada di tempat yang salah, dan memotong lebih kecil membuatnya makin parah. Satukan yang berubah bersama",
      },
      {
        title: "Berbagi database",
        question:
          "Layanan foto dan layanan tiket masing-masing punya kode sendiri, tapi membaca dan menulis tabel yang sama. Apa yang salah duluan?",
        options: [
          "Yang satu mengubah sebuah kolom, dan yang lain rusak",
          "Databasenya bingung karena dua program sekaligus",
          "Yang satu jadi lambat, karena yang lain memakai tempatnya",
        ],
        why: "Tabelnya jadi kesepakatan yang tidak pernah ditulis siapa pun. Jadi sebuah layanan menyimpan datanya sendiri, dan yang lain memintanya lewat pesan. Itu juga ada harganya: tidak ada JOIN lagi di antara keduanya, dan tidak ada transaction untuk dua-duanya",
      },
      {
        title: "Potong atau tidak",
        question:
          "Loket itu satu program dengan 12 developer di dua tim. Tim foto merilis sepuluh kali sehari, tim tiket seminggu sekali dan sangat hati-hati. Sekarang tiap rilis membawa semuanya, dan bulan lalu perubahan di foto merusak penjualan tiket. Apakah kamu akan menjadikan foto layanan sendiri? Sebutkan apa yang kamu dapat, apa yang kamu bayar, dan apa yang akan kamu coba dulu atau sebagai gantinya.",
        sample:
          "Mau, tapi cuma foto. Dua tim itu mau hal yang berbeda: yang satu merilis sepanjang hari, yang lain harus hati-hati, dan sekarang tiap rilis membahayakan penjualannya. Dengan layanan sendiri, dinding foto yang rusak cuma dinding foto yang rusak. Harganya jaringan di antaranya, jadi halaman tiket harus tetap jalan kalau foto tidak menjawab. Tabelnya juga tidak bisa di-JOIN lagi, dan ada satu hal lagi yang harus diawasi malam-malam. Pertama aku tarik batasnya di dalam program: foto di folder sendiri dengan tabel sendiri. Kalau itu ternyata susah, memotongnya pasti jadi bencana.",
      },
    ],
  },
  "half-done-in-two-places": {
    title: "Setengah selesai di dua tempat",
    summary: "Satu perubahan di dua sistem, tanpa transaction untuk dua-duanya",
    blocks: [
      {
        title: "Sudah bayar, tidak dapat kursi",
        body: "Membeli tiket menyentuh dua layanan: pembayaran mengambil uangnya, tiket memberikan kursinya. Kalau yang kedua gagal setelah yang pertama berhasil, Ana membayar untuk sesuatu yang tidak ada, dan tidak ada transaction untuk dua-duanya. Di satu database ada, jadi satukan kalau bisa. Kalau tidak bisa, beri tiap langkah kebalikannya: uangnya kembali. Daftar langkah seperti itu namanya saga.",
      },
      {
        title: "Jalan pulang",
        prompt:
          'Tiap langkah punya `run()`, yang menghasilkan `true` kalau berhasil, dan `undo()`. Tulis isi loop-nya. Kalau sebuah langkah berhasil, ingat di `done`. Kalau ada yang gagal, balikkan yang sudah selesai, dari yang terakhir, lalu kembalikan `"undone"`. `done.reverse()` membalik urutan daftarnya. (Yang sungguhan juga menyimpan tiap langkah dulu, karena dia sendiri bisa mati. Dan tidak ada jawaban artinya mungkin, jadi dia mencari tahu dulu sebelum lanjut)',
        cases: ["semuanya berhasil", "langkah paling pertama gagal"],
        hints: [
          "Ada dua jalan: berhasil atau tidak. Cuma di salah satunya kamu lanjut ke langkah berikutnya",
          "Kalau step.run() hasilnya true, push step ke done. Kalau tidak, telusuri done dari belakang ke depan",
          'Kalau step.run(), push step ke done. Kalau tidak, loop done.reverse(), panggil undo() di masing-masing, lalu return "undone"',
        ],
      },
      {
        title: "Bisa ditarik kembali tidak",
        question:
          "Untuk jalan pulang, tiap langkah butuh kebalikannya. Mana dari ini yang punya?",
        groups: ["Punya kebalikan", "Sudah terlanjur"],
        items: [
          {
            text: "Menahan kursi 14 untuk Ana selama sepuluh menit",
            why: "Tinggal dilepas lagi, dan tidak ada yang menyadarinya",
          },
          {
            text: "Mengirim email yang bilang: ini milikmu",
            why: "Dia sudah membacanya. Kamu cuma bisa mengirim satu lagi yang isinya minta maaf",
          },
          {
            text: "Mengambil 50 ribu dari kartunya",
            why: "Uangnya kamu kembalikan. Dia mungkin melihat dua-duanya di rekeningnya, tapi jumlahnya benar lagi",
          },
          {
            text: "Membuka pintu masuk untuk seseorang",
            why: "Dia sudah di dalam, dan lagu pertamanya sedang dimainkan",
          },
          {
            text: "Menambah satu ke jumlah tiket yang terjual",
            why: "Kurangi satu lagi. Di antaranya mungkin ada yang melihat kelebihan satu",
          },
        ],
        hint: "Bisakah kamu membetulkannya lagi untuk orang yang bersangkutan?",
      },
      {
        title: "Urutannya bagaimana",
        question:
          "Kamu bisa menahan kursi, mengambil uang, dan mengirim email. Urutan mana yang paling baik, dan kenapa?",
        options: [
          "Email, uang, kursi, supaya Ana langsung mendengar sesuatu",
          "Kursi, uang, email, jadi yang tidak bisa dibalik ada di akhir",
          "Uang, kursi, email, supaya tidak ada yang menahan kursi gratis",
        ],
        why: "Mulai dari yang gampang dibalik, dan akhiri dengan yang tidak bisa. Kalau uangnya gagal, kursinya kamu lepas dan tidak ada yang dirugikan. Kalau uangnya duluan, tiap kursi yang sudah habis berarti mengembalikan uang orang",
      },
      {
        title: "Tersimpan, tapi tidak ada yang tahu",
        question:
          "Layanan tiket menyimpan pesanan di databasenya, lalu mengirim pesan ke pembayaran. Dia mati di antaranya. Pesanannya ada, dan pembayaran tidak pernah mendengarnya. Apa yang membereskan ini untuk seterusnya?",
        options: [
          "Kirim pesannya dulu, dan simpan pesanannya kalau itu sudah berhasil",
          "Coba kirim tiga kali, dengan jeda yang makin lama tiap kali",
          "Simpan pesannya bersama pesanannya, dan kirim belakangan",
        ],
        why: "Kalau dibalik, matinya di tengah meninggalkan pesan soal pesanan yang tidak ada. Dan yang sudah mati tidak mencoba lagi. Tapi satu database bisa menyimpan dua hal dalam satu transaction. Jadi pesannya masuk ke tabel di sebelah pesanan, namanya outbox, dan seorang worker mengirim yang belum terkirim. Itu bisa terjadi dua kali, jadi pihak lain harus siap untuk itu, dan kamu sudah tahu caranya",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Gangguannya",
    summary:
      "Cari tahu apa yang terjadi di malam paling ramai, dan ubah desainnya",
    blocks: [
      {
        title: "Sabtu malam",
        body: "Hari Sabtu Loket mati selama 47 menit, di tengah penjualan terbesar tahun ini. Awalnya satu server yang mulai ulang, selama 12 detik. Setelah itu tidak ada yang rusak, tapi tetap tidak ada yang bisa membeli apa-apa. Tidak ada uang untuk menambah server. Hari Senin kamu menjelaskan ke tim apa yang terjadi, dan apa yang akan kamu ubah.",
      },
      {
        title: "Apa yang terjadi",
        question:
          "Ini yang dikatakan grafik dan log. Jelaskan kenapa matinya sampai 47 menit setelah masalah yang cuma 12 detik, dan kenapa kembali jalan waktu itu.",
        code: "21:04:10  170 orang per detik, 2 server, 85% sibuk\n21:04:12  server 2 mulai ulang\n21:04:24  server 2 kembali\n21:05:00  server 100% sibuk, 1.000 request per detik\n          aplikasi mencoba lagi 5 kali, tanpa jeda\n          jawaban butuh 9 dtk, aplikasi menyerah setelah 4 dtk\n21:51:00  seseorang menahan 9 dari 10 request di pintu\n21:52:00  server 40% sibuk, jawaban butuh 0,1 dtk\n21:55:00  semua orang boleh masuk lagi, semuanya baik",
        sample:
          "Selama 12 detik satu server harus mengerjakan bagian dua server, jadi antreannya menumpuk. Aplikasinya menyerah setelah 4 detik dan mencoba lagi, sampai lima kali dan langsung. Jadi 170 orang berubah jadi sekitar 1.000 request per detik. Servernya bekerja terus, tapi untuk request dari orang yang aplikasinya sudah menyerah, jadi mereka juga mencoba lagi. Server 2 sudah lama kembali, cuma itu tidak penting lagi, karena sekarang percobaan ulangnya sendiri yang jadi masalah. Berakhirnya waktu seseorang cuma mengizinkan 1 dari 10. Lalu servernya bisa menghabiskan antreannya, jawabannya cepat lagi, dan tidak ada yang punya alasan untuk mencoba lagi.",
      },
      {
        title: "Kapan mencoba lagi",
        prompt:
          "Tulis isi `mayRetry` untuk aplikasi yang baru. Dia cuma mencoba lagi kalau request-nya `safe` untuk dikirim dua kali, kalau sejauh ini `tries` kurang dari 2, dan kalau masalahnya di server: tidak ada jawaban (`status` 0), atau 500 ke atas. Kembalikan `true` atau `false`",
        cases: ["ini percobaan terakhir yang diizinkan"],
        hints: [
          "Tiga hal harus benar, dan yang ketiga punya dua cara untuk benar. (429 artinya kembali nanti, jadi bukan sekarang juga)",
          "Tolak dulu yang tidak safe atau yang percobaannya sudah habis. Sisanya tergantung status",
          "Kalau tidak safe, atau tries 2 atau lebih, return false. Kalau tidak, return status === 0 || status >= 500",
        ],
      },
      {
        title: "Malam yang sama sekali lagi",
        prompt:
          "Malam yang sama: 170 orang per detik, dan satu server yang hilang selama 12 detik. Ubah desainnya supaya hampir tidak ada yang merasakannya. Tidak ada uang untuk server ketiga",
        hints: [
          "Tekan tombolnya tanpa mengubah apa-apa, dan lihat antreannya setelah detik 42. Waktu itu servernya sudah kembali",
          "Dua server sanggup 200 per detik kalau dua-duanya ada. Pintunya tidak boleh mengizinkan lebih dari itu, apa pun yang dilakukan aplikasinya",
          "Izinkan 170 per detik, dan sisakan paling sedikit satu percobaan ulang untuk yang datang di saat yang salah. Ini cukup untuk 12 detik. Untuk gangguan beberapa menit, batasnya harus turun mengikuti server yang tersisa",
        ],
      },
      {
        title: "Yang tidak akan kamu ubah",
        question:
          "Setelah penjelasanmu, muncul tiga ide: bagi databasenya jadi beberapa shard, potong Loket jadi beberapa layanan, dan matikan percobaan ulang sama sekali. Ambil yang terakhir dan salah satu dari yang lain, lalu jelaskan ke tim untuk masing-masing apa biayanya dan apakah itu akan menolong hari Sabtu.",
        sample:
          "Shard dulu: masalahnya bukan di database, servernya yang penuh. Membaginya tidak akan mengubah apa-apa hari Sabtu. Dan setelah itu tiap laporan harus bertanya ke semua shard. Aku akan membahasnya lagi kalau tulisannya tidak muat di satu database. Mematikan percobaan ulang akan menolong, karena tanpa itu 1.000 request tadi cuma 170, dan antreannya hilang tidak lama setelah servernya kembali. Tapi lalu tiap gangguan kecil jadi error di layar seseorang, dan itu terjadi tiap minggu. Jadi aku pertahankan satu percobaan ulang, dengan jeda, dan cuma untuk yang aman diulang. Bersama batas di pintu, itu akan tahan hari Sabtu. Untuk gangguan yang lebih lama, batasnya harus turun mengikuti server yang tersisa.",
      },
    ],
  },
}
