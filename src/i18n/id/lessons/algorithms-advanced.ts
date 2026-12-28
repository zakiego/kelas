import type { LessonTexts } from "@/lessons/all"
import type { advanced as english } from "@/lessons/paths/algorithms-advanced"

type Slug = (typeof english)["lessons"][number]["slug"]

export const advanced: Pick<
  LessonTexts["paths"]["algorithms"]["lessons"],
  Slug
> = {
  "move-the-window": {
    title: "Geser jendelanya",
    summary: "Perbarui totalnya, jangan dijumlah ulang dari awal",
    blocks: [
      {
        title: "Satu masuk, satu keluar",
        body: "30 hari berturut-turut mana yang paling laris? Untuk penjualan beberapa tahun, menjumlah 30 hari untuk tiap titik awal tidak masalah. Untuk sejuta data dan jendela yang lebar, itu loop di dalam loop yang lambat, padahal hampir semua kerjanya sama. Jadi pasang bingkai di data pertama, lalu geser: satu masuk di kanan, satu keluar di kiri. Namanya sliding window.",
      },
      {
        title: "Deretan terbaik",
        prompt:
          "`bestTotal` mencari total tertinggi dari `size` hari berturut-turut. Jendela pertama sudah dijumlah, dalam sen, karena total angka desimal bisa meleset sedikit. Tulis yang terjadi waktu bingkainya bergeser, jadi hari `i` masuk. Kami menghitung langkahnya untuk 1.000 hari dan jendela selebar 100",
        cases: [
          "hari-hari pertama yang terbaik",
          "hari-hari terakhir yang terbaik",
        ],
        work: "1.000 hari dan jendela selebar 100",
        hints: [
          "Kamu sudah punya total jendela sebelumnya. Apa yang beda di jendela yang baru?",
          "Ada satu hari yang masuk di kanan, days[i]. Yang keluar di kiri berdiri size tempat sebelumnya",
          "Tambahkan days[i] ke sum dan kurangi days[i - size]. Kalau sum lebih dari best, simpan",
        ],
      },
      {
        title: "Terlalu banyak permintaan",
        prompt:
          "Sebuah API membolehkan tiap klien masuk 3 kali per 60 detik. `times` berisi waktu tiap permintaan yang diizinkan, dan `first` itu slot dari yang paling lama yang masih dihitung. Tulis isi `allow`: lepaskan yang umurnya 60 detik atau lebih, lalu hasilkan `true` dan ingat `now`, atau hasilkan `false`",
        cases: ["selama satu jam tidak ada yang datang"],
        hints: [
          "Ini jendela lagi, cuma sekarang lebarnya 60 detik, bukan sejumlah data",
          "Geser dulu tepi kirinya: waktu mana yang sudah tidak dihitung? Sisanya times.length - first",
          "Selama times[first] <= now - 60, tambah first dengan 1. Kalau sisanya LIMIT atau lebih, return false. Kalau tidak, push now dan return true",
        ],
      },
      {
        title: "Hari tertinggi",
        question:
          "Sekarang yang dicari satu hari tertinggi di tiap jendela, bukan totalnya. Bisa tidak diperbarui dengan cara yang sama, pakai satu angka saja?",
        options: [
          "Bisa, bandingkan hari baru dengan yang tertinggi sejauh ini",
          "Bisa, kurangi hari yang lama dan tambah yang baru",
          "Tidak, begitu hari tertinggi keluar kamu tidak tahu siapa penggantinya",
        ],
        why: "Satu hari bisa dikurangkan dari total, tapi tidak dari yang tertinggi. Trik ini butuh sesuatu yang bisa dibatalkan. Untuk yang tertinggi, kamu harus mengingat lebih dari satu angka, misalnya hari mana saja yang masih bisa jadi tertinggi",
      },
      {
        title: "Sebanyak yang muat",
        prompt:
          "Kamu menyetir selama `room` menit. Paling banyak berapa lagu berurutan dari playlist-mu yang muat? Jendelanya bertambah di kanan, satu lagu setiap kali. Tulis yang terjadi setelah lagu `to` masuk: kalau totalnya melebihi `room`, lepaskan yang di kiri, lalu lihat apakah ini yang terpanjang sejauh ini",
        cases: [
          "ada lagu yang sendirian saja sudah kepanjangan",
          "semuanya muat",
        ],
        work: "1.000 lagu",
        hints: [
          "Sekarang lebar bingkainya tidak selalu sama. Dia memanjang di kanan dan memendek di kiri. Itu cuma bisa karena tidak ada lagu yang lebih pendek dari 0 menit",
          "Satu lagu bisa begitu panjang sampai beberapa lagu harus keluar. Dan dari slot 2 sampai slot 4, itu ada berapa?",
          "Selama sum > room: kurangi sum dengan panjang lagu paling kiri, lalu geser tepi kirinya satu. Yang muat itu to dikurangi tepi kiri, ditambah 1",
        ],
      },
    ],
  },
  "slow-once": {
    title: "Sekali lambat, seringnya cepat",
    summary: "Bagi satu biaya besar ke banyak biaya kecil",
    blocks: [
      {
        title: "Ruangan yang lebih besar",
        body: "Kenapa `push` bisa satu langkah, padahal tidak ada yang tahu array-nya bakal sepanjang apa? Dia punya sedikit tempat kosong. Kalau penuh, dia pindah ke tempat yang lebih besar dan membawa semuanya. `push` yang itu lambat. Tapi tempat barunya misalnya dua kali lebih besar, jadi pindah berikutnya masih lama. Dibagi rata, tiap push murah. Namanya amortized O(1).",
      },
      {
        title: "Hitung pindahannya",
        prompt:
          "`size` itu besar tempatnya, `used` itu berapa isinya, dan `moved` menghitung berapa yang sudah diangkut. Tulis isi `add`: kalau penuh, semuanya pindah ke tempat yang dua kali lebih besar. Setelah itu satu lagi masuk",
        cases: ["kamu menambah 5", "kamu menambah 4, dan pas penuh"],
        hints: [
          "Biasanya cuma satu hal yang terjadi. Kapan lebih dari itu?",
          "Penuh itu waktu used sama besar dengan size. Berapa yang harus diangkut saat itu?",
          "Kalau used === size, tambahkan used ke moved dan gandakan size. Setelah itu, selalu tambah used dengan 1",
        ],
      },
      {
        title: "Selalu tambah sepuluh",
        question:
          "Hitunganmu bilang 1.023 kali angkut untuk 1.000 data, kira-kira satu per data. Ada yang mau hemat tempat dan cuma menambah tempat untuk 10 data setiap kali. Kira-kira berapa kali angkut untuk 1.000 data?",
        options: ["10.000", "50.000", "1.100"],
        why: "Sekarang dia pindah 99 kali, dan tiap kali makin banyak: 10, 20, 30, sampai 990. Jumlahnya 49.500, dan untuk data dua kali lipat jadi empat kali lipatnya. Pindahan baru jadi jarang kalau tempatnya bertambah dengan kelipatan, misalnya dua kali lipat",
      },
      {
        title: "Pindahan yang tersembunyi",
        prompt:
          "Function ini memasukkan semua isi dari semua halaman ke satu daftar. Baris yang lama, di komentar, hasilnya benar, tapi untuk tiap halaman semua yang sudah ada disalin lagi. Dengan 10.000 halaman berisi 20 data, itu butuh beberapa detik. Tulis baris barunya, supaya tidak ada yang disalin dua kali. Kami menghitung langkahnya untuk 1.000 halaman",
        cases: ["tidak ada halaman"],
        work: "1.000 halaman berisi 2 data",
        hints: [
          "Yang sudah ada di all tempatnya sudah benar. Tidak perlu pindah",
          "push menambah ke array tanpa membuat yang baru",
          "Telusuri halamannya, dan push tiap isinya ke all",
        ],
      },
      {
        title: "Di mana tetap terasa",
        question:
          "`push` itu cepat kalau dirata-rata. Di mana dari ini itu belum cukup?",
        options: [
          "Laporan yang menambah sejuta baris dan jalan malam-malam",
          "Toko yang mengingat produk apa saja yang kamu lihat",
          "Software di mobil yang punya 5 milidetik untuk bereaksi waktu rem diinjak",
        ],
        why: "Amortized bilang totalnya aman, bukan tiap langkahnya. Kalau satu push yang lambat datang di saat yang salah, mobilnya terlambat. Di situ kamu siapkan tempat yang cukup dari awal. Untuk dua yang lain, yang penting cuma totalnya",
      },
      {
        title: "Satu push butuh 40 milidetik",
        question:
          'Rekan setimmu mengukur tiap `push` ke daftar yang tumbuh sampai sepuluh juta data. Hampir semuanya tidak terasa, tapi ada satu yang butuh 40 milidetik. Dia mau mengganti array-nya, karena "push-nya rusak". Kamu bilang apa?',
        sample:
          "Tidak ada yang rusak. Array punya sedikit tempat kosong, dan push yang itu kebetulan datang waktu tempatnya penuh. Jadi JavaScript membuat tempat yang lebih besar dan mengangkut jutaan data ke sana, dan itulah yang kamu ukur. Tempat barunya jauh lebih besar, jadi kejadian berikutnya masih lama. Kalau semua pindahannya dibagi rata ke semua push, hampir tidak ada apa-apanya. Aku baru akan mengurusnya kalau jeda 40 milidetik di sini benar-benar mengganggu, misalnya di game.",
      },
    ],
  },
  "next-smallest": {
    title: "Selalu yang berikutnya",
    summary: "Jaga yang terkecil tetap di atas pakai heap",
    blocks: [
      {
        title: "Yang penting cuma puncaknya",
        body: "IGD melayani yang paling gawat duluan, dan pasien baru terus datang. Mengurutkan semuanya lagi setiap kali itu berlebihan: kamu cuma butuh yang berikutnya. Heap menjaga satu janji kecil: di bawah tiap angka tidak ada yang lebih kecil. Jadi yang terkecil ada di puncak, dan sisanya cuma kira-kira urut. Masuk dan keluar butuh O(log n), satu langkah per tingkat.",
      },
      {
        title: "Apa yang pasti kamu tahu",
        question:
          "Di heap dengan yang terkecil di puncak, di bawah tiap angka ada paling banyak dua. Yang terkecil kedua bisa ada di mana?",
        options: [
          "Tepat di bawah puncak, di kiri atau di kanan",
          "Selalu di kiri, tepat di bawah puncak",
          "Di mana saja",
        ],
        why: "Yang ada di atas si terkecil kedua pasti lebih kecil, dan cuma puncaknya yang begitu. Jadi dia salah satu dari dua yang tepat di bawahnya, tapi heap tidak bilang yang mana. Ini bukan daftar yang terurut",
      },
      {
        title: "Naik",
        prompt:
          "Heap muat di array biasa, tingkat demi tingkat: di bawah slot 0 ada 1 dan 2, di bawah slot 1 ada 3 dan 4, di bawah slot 2 ada 5 dan 6. Jadi `above` itu slot yang ada di atas `i`. Angka baru mulai dari ujung. Tulis satu langkah memanjatnya: berhenti kalau yang di atasnya tidak lebih besar. Kalau lebih besar, tukar keduanya pakai `swap` dan lanjut dari situ",
        cases: ["yang baru justru yang terbesar", "heap-nya masih kosong"],
        hints: [
          "Bandingkan yang baru dengan yang di atasnya. Setelah itu ada dua kemungkinan",
          "Kalau mereka bertukar tempat, yang baru ada di slot lain. Putaran berikutnya kamu lihat di mana?",
          "Kalau heap[above] <= heap[i], return. Kalau tidak, swap(heap, i, above), lalu isi i dengan above",
        ],
      },
      {
        title: "Turun",
        prompt:
          "`take` mengembalikan puncaknya. Yang paling ujung menggantikannya, lalu turun sampai tidak ada yang lebih kecil di bawahnya. `left` dan `right` itu dua yang ada di bawah `i`, kalau memang ada: untuk slot 1 itu 3 dan 4. `while (true)` jalan terus sampai ada yang return. Tulis kedua pengecekannya, supaya `smallest` jadi slot dengan angka terkecil dari ketiganya",
        cases: ["yang kiri yang terkecil", "tinggal satu"],
        hints: [
          "Ada tiga yang bertanding: yang di i, dan dua di bawahnya",
          "Slot yang melewati ujung itu kosong. Dan setelah pengecekan pertama, smallest bisa jadi sudah berubah, jadi bandingkan dengan yang itu",
          "Kalau left < heap.length dan heap[left] < heap[smallest], smallest jadi left. Lalu sama untuk right",
        ],
      },
      {
        title: "Yang terbaik, terus diperbarui",
        prompt:
          "Skor masuk sepanjang hari, dan layarnya menampilkan `k` yang tertinggi. Simpan cuma itu di `heap`, jadi yang terendah di antaranya ada di puncak. Tulis yang terjadi untuk satu `score`. `add` dan `take` itu buatanmu. Kami menghitung langkahnya untuk 2.000 skor",
        cases: ["skornya lebih sedikit dari tempatnya"],
        work: "2.000 skor dan 100 tempat",
        hints: [
          "Awalnya semua masih dapat tempat. Setelah itu, skor baru harus mengalahkan seseorang. Siapa?",
          "Yang harus keluar itu yang terendah dari yang terbaik, dan dia ada di puncak heap",
          "Kalau heap.length < k, masukkan skornya. Selain itu, kalau skornya lebih dari heap[0], keluarkan satu lalu masukkan skornya",
        ],
      },
      {
        title: "Sepuluh dari 3.000",
        question:
          "JavaScript tidak punya heap bawaan. Kamu butuh sepuluh produk termahal dari 3.000 produk, satu kali, waktu halamannya dibuka. Apa yang kamu lakukan?",
        options: [
          "Tulis heap, langkahnya lebih sedikit daripada mengurutkan",
          "Urutkan lalu ambil sepuluh yang pertama",
          "Telusuri daftarnya sepuluh kali untuk yang tertinggi berikutnya",
        ],
        why: "Mengurutkan 3.000 produk butuh sekitar satu milidetik dan satu baris kode. Heap baru untung kalau data terus masuk dan kamu butuh yang berikutnya lagi dan lagi, atau kalau semuanya tidak muat di memori",
      },
    ],
  },
  "roads-with-lengths": {
    title: "Jalan yang ada panjangnya",
    summary: "Temukan jalan termurah dengan selalu lanjut dari yang terdekat",
    blocks: [
      {
        title: "Yang terdekat duluan",
        body: "Pencarian lingkaran demi lingkaran menemukan jalan dengan pemberhentian paling sedikit. Tapi ada jalan 2 km dan ada yang 20. Jadi ubah satu hal: jangan lanjut dari yang datang duluan, tapi dari tempat yang sejauh ini paling dekat dengan titik awal. Nanti tidak ada yang bisa mengalahkannya, karena jalan lain paling tidak sudah sama panjangnya. Ini algoritma Dijkstra, dan aplikasi pencari rute dibangun dari situ.",
      },
      {
        title: "Siapa berikutnya",
        prompt:
          "Tulis isi loop di `nearest`: dari semua tempat di `far` yang belum `done`, `best` harus berakhir di yang angkanya paling kecil. `far.keys()` menelusuri tempat-tempatnya, dan `continue` lompat ke yang berikutnya",
        cases: [
          "semuanya sudah selesai",
          "tempat yang sudah selesai ada di urutan terakhir",
        ],
        hints: [
          "Ini mencari harga termurah lagi, cuma ada satu aturan tambahan",
          "Lewati yang sudah selesai. `continue` langsung lompat ke putaran berikutnya. Dan yang pertama kamu lihat belum punya lawan",
          "Kalau done punya tempatnya, continue. Kalau best masih null, atau far.get(place) < far.get(best), best jadi place",
        ],
      },
      {
        title: "Lebih pendek lewat sini?",
        prompt:
          "`far` menyimpan jarak terpendek ke tiap tempat sejauh ini, dalam km. Kamu ada di `here`, dan yang itu sudah final. Tulis yang terjadi untuk tiap `road` dari sini: hitung sejauh apa `road.to` lewat sini, dan simpan kalau tempatnya baru atau jalan ini lebih pendek",
        cases: [
          "kamu mulai dari bridge",
          "jalan pendeknya ketemu duluan dan jalan memutarnya belakangan",
        ],
        hints: [
          "Jaraknya itu jarak sampai ke sini, ditambah panjang jalan yang ini",
          "Mungkin sudah ada angkanya, dari jalan lain. Kapan angka yang baru menang?",
          "Simpan far.get(here) + road.km di sebuah const. Kalau far belum punya road.to, atau angka barunya lebih kecil, isi",
        ],
      },
      {
        title: "Kapan boleh berhenti",
        question:
          "Ada yang mau hemat waktu dan berhenti begitu school punya angka di `far`. Di gambar tadi, school awalnya dapat 10. Apa salahnya berhenti di situ?",
        options: [
          "Tidak ada, karena jalan pertama ke sana itu yang terpendek",
          "Angkanya masih bisa turun",
          "Tempat lain di kota itu belum punya angka",
        ],
        why: "10 itu jalan lewat bridge. Lewat park jadinya 7. Kamu boleh berhenti lebih awal, tapi baru waktu giliran school, sebagai yang terdekat dari sisanya. Saat itu semua tempat yang tersisa paling tidak sama jauhnya",
      },
      {
        title: "Apa yang kamu jumlahkan",
        question:
          "Semua ini pencarian di sebuah graph. Cara memilih giliran berikutnya yang mana yang cocok?",
        groups: ["Per lingkaran", "Yang terdekat"],
        items: [
          {
            text: "Rantai teman terpendek antara kamu dan orang yang tidak kamu kenal",
            why: "Tiap teman di antaranya nilainya sama, jadi tidak ada yang perlu ditimbang",
          },
          {
            text: "Perjalanan termurah dari Jakarta ke Oslo, boleh transit sebanyak apa pun",
            why: "Yang dijumlah itu uang, dan tiap penerbangan harganya beda",
          },
          {
            text: "Jalan tercepat untuk data di jaringan yang sebagian kabelnya lambat",
            why: "Yang dijumlah itu waktu, dan satu kabel lambat bisa lebih lama dari tiga kabel cepat",
          },
          {
            text: "Gerakan paling sedikit untuk menyelesaikan puzzle geser kecil",
            why: "Tiap posisi itu satu tempat, tiap gerakan menuju tempat lain, dan semua gerakan dihitung satu",
          },
          {
            text: "Rute di kota yang tanjakannya paling sedikit untuk kursi roda",
            why: "Yang dijumlah itu tinggi tanjakan, dan ada jalan yang lebih curam dari yang lain",
          },
        ],
        hint: "Apakah tiap langkah nilainya sama, atau masing-masing punya biaya sendiri?",
      },
      {
        title: "Petanya makin besar",
        question:
          "`nearest` melewati semua tempat, satu kali untuk tiap tempat. Dengan 1.000 persimpangan langsung selesai. Sekarang petanya punya 40.000, dan butuh beberapa detik. Apa yang membantu?",
        options: [
          "Maju lingkaran demi lingkaran dulu, supaya tempat yang jauh terlewati",
          "Simpan tempat-tempatnya di heap, dengan yang terdekat di puncak",
          "Catat hasil nearest, supaya bisa dipakai lagi",
        ],
        why: "Kamu butuh yang terkecil berikutnya lagi dan lagi sementara angka baru terus masuk, dan itu tugas heap. Melewati semuanya jadi O(n²). Dengan heap kira-kira log n untuk tiap jalan. Untuk peta kecil, loop biasa sudah cukup",
      },
      {
        title: "Jalan yang malah membayarmu",
        question:
          "Di sebuah game, ada jalan yang memakan koin dan ada satu jalan yang memberimu 5 koin, jadi biayanya -5. Kenapa Dijkstra tidak bisa dipercaya di situ?",
        options: [
          "Tempat yang sudah final masih bisa jadi lebih murah lewat jalan itu",
          "Dia tidak bisa menjumlahkan angka di bawah nol",
          "Dia cuma akan memakai jalan itu satu kali",
        ],
        why: "Lanjut dari yang terdekat itu benar karena jalan cuma bisa bertambah panjang. Kalau ada jalan yang membuatnya lebih pendek, jalan yang kelihatan mahal bisa menang di akhir. Untuk itu ada algoritma lain, misalnya Bellman-Ford",
      },
    ],
  },
  "what-comes-first": {
    title: "Mana yang duluan",
    summary: "Urutkan pekerjaan yang saling menunggu",
    blocks: [
      {
        title: "Kaus kaki sebelum sepatu",
        body: "Sepatu tidak bisa dipakai sebelum kaus kaki, tapi topi boleh kapan saja. Gambar panah dari kaus kaki ke sepatu, dan jadilah graph. Build tool dan spreadsheet juga memakainya. Mulai dari yang tidak menunggu apa-apa. Kalau satu selesai, coret di mana-mana. Yang sekarang tidak menunggu apa-apa lagi dapat giliran. Namanya topological sort: satu langkah untuk tiap hal dan tiap panah.",
      },
      {
        title: "Siapa menunggu siapa",
        prompt:
          "Tiap pekerjaan dapat dua hal: `waits` bilang dia masih menunggu berapa pekerjaan, dan `frees` mengarah ke pekerjaan-pekerjaan yang menunggu dia. Array di `frees` sudah ada. Isi keduanya, untuk satu `task`",
        cases: ["yang kamu tanya install dan test"],
        hints: [
          "task.needs itu tentang pekerjaan ini. frees itu panah yang sama, dilihat dari ujung satunya",
          "Angkanya gampang: seberapa panjang daftar needs? Untuk panahnya, datangi tiap need dan tinggalkan catatan di sana",
          "Isi waits untuk task.name dengan task.needs.length. Lalu untuk tiap need, push task.name ke frees.get(need)",
        ],
      },
      {
        title: "Coret dari daftar",
        prompt:
          "`ready` itu antrean pekerjaan yang tidak menunggu apa-apa. Salah satunya, `name`, baru selesai. Tulis yang terjadi untuk tiap `next` yang menunggunya: yang ditunggu berkurang satu, dan kalau sudah habis, dia ikut antre",
        cases: ["bentuknya satu rantai panjang"],
        hints: [
          "shoes menunggu dua hal. Setelah kaus kaki, belum gilirannya",
          "Kurangi angkanya dengan satu, lalu lihat sisanya",
          "Isi waits untuk next dengan angka lamanya dikurangi 1. Kalau sekarang 0, push next ke ready",
        ],
      },
      {
        title: "Berputar-putar",
        question:
          "Karena salah ketik, a butuh b dan b butuh a. Ada 10 pekerjaan lain. Function-mu melakukan apa?",
        options: [
          "Tidak pernah berhenti, karena a dan b saling membebaskan terus",
          "Menaruh a sebelum b, karena a lebih dulu ada di daftar",
          "Mengembalikan 10 pekerjaan, dan a serta b tidak ada",
        ],
        why: "Keduanya tidak pernah sampai 0, jadi tidak ada yang ikut antre. Dari situ juga ketahuan: kalau yang keluar lebih sedikit dari yang masuk, sisanya menunggu dalam lingkaran, atau menunggu sesuatu yang ada di lingkaran itu",
      },
      {
        title: "Sel yang butuh dirinya sendiri",
        question:
          'Di sebuah spreadsheet, A1 itu B1 + 1, dan B1 itu A1 + 1. Programnya bilang "circular reference" dan tidak menampilkan angka. Rekan kerjamu mengira programnya terlalu bodoh untuk menghitungnya. Jelaskan kenapa tidak ada urutan yang bisa dipilih, dan bagaimana programnya tahu tanpa mencoba terus-terusan.',
        sample:
          "Untuk tahu A1 kamu butuh B1, dan untuk tahu B1 kamu butuh A1. Jadi tidak ada sel yang bisa jadi titik awal. Programnya juga tidak perlu lama mencoba. Dia menghitung semua sel yang tidak menunggu apa-apa, mencoretnya, lalu mengerjakan sel yang jadi bebas karena itu. Pada satu saat tidak ada lagi yang bebas, tapi A1 dan B1 masih tersisa. Itu cuma bisa terjadi kalau ada sel yang saling menunggu dalam lingkaran, jadi dia berhenti dan bilang begitu.",
      },
    ],
  },
  "save-the-answer": {
    title: "Jangan dihitung dua kali",
    summary: "Catat jawaban-jawaban kecil, lalu pakai lagi",
    blocks: [
      {
        title: "Sekrup yang itu lagi",
        body: "Berapa biaya sebuah sepeda? Jumlahkan bagian-bagiannya. Roda juga punya bagian, jadi function-nya memanggil dirinya sendiri. Tapi roda, rem, dan sadel butuh sekrup yang sama, dan sekrup itu dihitung lagi tiap kali ada yang bertanya. Kalau bagiannya bertingkat-tingkat, jumlahnya meledak. Jadi catat jawabannya waktu pertama kali, dan lihat catatan itu dulu. Namanya memoization, salah satu dari dua cara untuk dynamic programming.",
      },
      {
        title: "Separah apa",
        question:
          "Sebuah mesin punya 30 lapis di atas satu sekrup. Tiap lapis butuh dua kali yang tepat di bawahnya. Kalau tidak ada yang dicatat, berapa kali sekrupnya dihitung?",
        options: ["60 kali", "Sekitar satu miliar kali", "900 kali"],
        why: "Tiap lapis menggandakannya: 2, 4, 8, dan setelah 30 lapis jadi 1.073.741.824. Padahal jawaban yang berbeda cuma ada 31. Jadi catat saja, dan 31 sudah cukup",
      },
      {
        title: "Lihat catatannya dulu",
        prompt:
          "Tulis isi `cost`: `price` milik bagian itu sendiri, ditambah biaya semua yang ada di `needs`. Simpan tiap jawaban di `saved`, dan lihat di situ sebelum menghitung apa pun. Kami menghitung langkahnya untuk 20 lapis",
        cases: ["ada bagian yang gratis"],
        work: "20 lapis, masing-masing butuh dua kali lapis di bawahnya",
        hints: [
          "Tulis dulu seolah tidak ada yang disimpan: harga sendiri, ditambah biaya tiap kebutuhannya",
          "Lalu tambah dua baris di sekelilingnya. Apa yang kamu lakukan sebelum menghitung, dan apa sebelum mengembalikan jawabannya?",
          "Kalau saved punya name, return isinya. Jumlahkan part.price dan cost(need) untuk tiap kebutuhan, simpan di saved, lalu return",
        ],
      },
      {
        title: "Harga baru",
        question:
          "Harga sekrup naik, dan seseorang mengubahnya di `parts`. Halamannya masih menampilkan harga sepeda yang lama. Kenapa?",
        options: [
          "cost cuma menjumlahkan harga sepedanya sendiri",
          "Map tidak bisa diubah setelah diisi",
          "saved masih berisi jawaban yang lama",
        ],
        why: "Jawaban yang disimpan cuma benar selama tidak ada yang berubah di bawahnya. Setelah ada harga baru, buang yang tersimpan, paling tidak untuk semua yang memakai sekrup itu. Mengingat itu gampang, yang susah tahu kapan harus lupa",
      },
      {
        title: "Kapan selesainya",
        prompt:
          "Seorang tukang ingin tahu di hari keberapa sebuah pekerjaan selesai. Pekerjaan baru mulai kalau semua yang ada di `needs` sudah selesai, jadi dia menunggu yang paling lambat, lalu dikerjakan selama `days` hari. Tulis isi `done`. Beberapa pekerjaan butuh hal yang sama, jadi jangan dihitung dua kali",
        cases: ["yang pertama dibutuhkan justru yang paling lambat"],
        work: "20 lapis, masing-masing dua yang butuh keduanya di bawah",
        hints: [
          "Mirip dengan biaya sepeda, tapi hari yang berjalan bersamaan tidak dijumlah. Mana yang dihitung?",
          "Tembok dan pipa bisa dikerjakan bersamaan. Atapnya menunggu yang paling akhir",
          "Lihat saved dulu. Lalu cari done(need) yang tertinggi, tambah task.days, simpan, dan kembalikan",
        ],
      },
    ],
  },
  "fewest-coins": {
    title: "Mulai dari yang kecil",
    summary:
      "Temukan jawaban terbaik waktu pilihan yang kelihatan jelas itu salah",
    blocks: [
      {
        title: "Koin terbesar duluan",
        body: "Bayar 6 dengan koin sesedikit mungkin. Selalu mengambil yang terbesar namanya greedy, dan untuk uang sungguhan biasanya benar. Tapi dengan koin 1, 3, dan 4 jadinya 4 + 1 + 1, padahal 3 + 3 lebih sedikit.\n\nJadi buat tabel dari kecil ke besar: yang terbaik untuk 6 itu satu koin lebih dari yang terbaik untuk 5, 3, atau 2. Itu cara satunya untuk dynamic programming.",
      },
      {
        title: "Greedy di kasir",
        question:
          "Sebuah negara punya koin 1, 10, dan 25. Kamu memberi kembalian 30. Cara greedy memakai berapa koin, dan paling sedikit cukup berapa?",
        options: [
          "6, padahal 3 sudah cukup",
          "3, dan itu yang paling sedikit",
          "6, dan itu yang paling sedikit",
        ],
        why: "Greedy mengambil 25 lalu lima kali 1. Tiga kali 10 lebih sedikit. Greedy tidak pernah menengok ke belakang, jadi dia tidak bisa melihat kalau melewatkan yang besar justru untung",
      },
      {
        title: "Satu koin lagi",
        prompt:
          "`best[a]` itu jumlah koin paling sedikit untuk nilai `a`, dan semua yang di bawah `a` sudah diketahui. Awalnya `Infinity`, artinya belum ada cara yang ketemu. Tulis yang terjadi untuk satu `coin`: kalau muat, apa lebih bagus memakainya sebagai koin terakhir?",
        cases: ["tidak ada cara untuk membayarnya", "satu koin pas sekali"],
        hints: [
          "Misalkan koin ini yang terakhir kamu taruh. Sebelum itu sudah ada berapa?",
          "Itu a - coin, dan kamu sudah tahu koin paling sedikit untuk nilai itu. Koin ini menambah satu",
          "Kalau coin <= a, dan best[a - coin] + 1 lebih kecil dari best[a], itu jadi best[a] yang baru",
        ],
      },
      {
        title: "Koin yang mana saja",
        prompt:
          "Kasirnya mau koinnya, bukan jumlahnya. `last` punya satu slot untuk tiap nilai, berisi koin terakhir dari cara terbaik untuk membayarnya. Tulis isi `pay`: mundur dari `amount` sampai 0, dan kembalikan koin-koin yang kamu lewati",
        cases: ["tidak ada yang harus dibayar", "nilainya 5"],
        hints: [
          "Ini mirip berjalan mundur lewat cameFrom di museum. Tiap langkah membawamu ke mana?",
          "Koin terakhir untuk nilai ini membawamu ke nilai yang lebih kecil. Di situ kamu tanya lagi",
          "Selama amount lebih dari 0: push last[amount], lalu kurangi amount dengan itu. Kembalikan daftarnya",
        ],
      },
      {
        title: "Greedy bisa dipercaya?",
        question:
          "Semua ini mengambil yang kelihatan terbaik saat itu dan tidak pernah menengok ke belakang. Apa hasilnya selalu yang terbaik?",
        groups: ["Selalu terbaik", "Bisa salah"],
        items: [
          {
            text: "Sebanyak mungkin acara di satu ruangan: selalu ambil yang selesainya paling awal",
            why: "Apa pun yang kamu pilih selain itu selesainya lebih lambat, dan sisa waktunya jadi lebih sedikit",
          },
          {
            text: "Tas yang muat 10 kilo dengan isi semahal mungkin: selalu ambil barang termahal",
            why: "Satu barang berat bisa memenuhi tasnya, padahal dua yang lebih ringan kalau digabung lebih mahal",
          },
          {
            text: "Perjalanan termurah lewat beberapa kota: selalu ambil penerbangan berikutnya yang termurah",
            why: "Penerbangan pertama yang murah bisa membawamu ke tempat yang semua lanjutannya mahal",
          },
          {
            text: "Potong tali jadi potongan 1 meter sebanyak mungkin: selalu potong tali terpanjang dulu",
            why: "Tiap satu meter penuh jadi satu potong, apa pun urutan memotongnya",
          },
          {
            text: "Muat kotak ke truk sesedikit mungkin: taruh tiap kotak di truk pertama yang masih muat",
            why: "Truknya muat 10, kotaknya 4, 4, 6, dan 6. Kedua kotak 4 jadi satu truk, lalu tiap kotak 6 butuh truk sendiri",
          },
        ],
        hint: "Cari contoh kecil di mana pilihan pertama menghalangi sesuatu yang lebih bagus",
      },
      {
        title: "Biayanya",
        question:
          "Function-mu menghitung semua nilai sampai ke yang kamu mau. Untuk 6 itu bukan apa-apa. Untuk pekerjaan mana cara ini jangan dipakai begitu saja?",
        options: [
          "1.000.000 pelanggan yang masing-masing dapat kembalian kurang dari 500",
          "Satu pembayaran 90 juta, tepat sampai satu sen",
          "Harga sampai 10.000, di negara dengan 40 jenis koin",
        ],
        why: "Dia membuat satu slot untuk tiap nilai, dan 90 juta dalam sen itu 9 miliar slot. Itu tidak muat di memori. Untuk pelanggannya cukup satu tabel kecil, dan 10.000 kali 40 cuma 400.000 langkah. Cara ini cepat selama nilainya tetap kecil",
      },
    ],
  },
  "good-enough": {
    title: "Sudah cukup bagus",
    summary: "Tahu kapan berhenti mencari jawaban terbaik",
    blocks: [
      {
        title: "Semua urutan dari 20 tujuan",
        body: "Seorang kurir punya 20 tujuan. Urutan mana yang terpendek? Jumlahnya 2.432.902.008.176.640.000, jadi mustahil dicoba semua. Cara yang lebih pintar masih bisa membuktikan yang terbaik untuk 20, tapi belum ada yang tahu cara yang tetap cepat waktu tujuannya bertambah. Masalah seperti ini disebut NP-hard. Jadi sering kali orang memakai aturan sederhana, misalnya selalu ke tujuan terdekat, lalu memperbaikinya sampai perubahan kecil tidak membantu lagi.",
      },
      {
        title: "Tambah lima tujuan",
        question:
          "Sebuah program mencoba semua urutan. Untuk 10 tujuan butuh satu detik. Untuk 15 berapa lama?",
        options: ["Sekitar 4 hari", "Sekitar 5 detik", "Sekitar 3 menit"],
        why: "Tiap tujuan baru jadi pengali: kali 11, 12, 13, 14, dan 15. Itu 360.360 kali lebih lama. Komputer yang 10 kali lebih cepat bahkan tidak cukup untuk menambah satu tujuan",
      },
      {
        title: "Tujuan terdekat berikutnya",
        prompt:
          "`left` itu tujuan yang belum dikerjakan, dan `km` memberi jarak antara dua tempat. Tulis bagian yang memilih: `next` harus jadi tujuan di `left` yang paling dekat dengan `here`. Baris dengan `filter` di bawahnya membuat daftar baru tanpa yang kamu pilih. `Math.abs` membuang tanda minus",
        cases: ["kamu mulai dari 0", "tidak ada yang harus diantar"],
        hints: [
          "Ini mencari yang terkecil di daftar lagi. Apa yang kamu bandingkan?",
          "Bukan tujuannya sendiri, tapi seberapa jauh masing-masing dari sini. Mulai dengan yang pertama sebagai yang terbaik",
          "Isi let next dengan left[0]. Untuk tiap tujuan: kalau km(here, stop) < km(here, next), next jadi tujuan itu",
        ],
      },
      {
        title: "Tiap kali sedikit lebih bagus",
        prompt:
          "Rute dari langkah tadi 11, 8, 1, 16, dan panjangnya 26 km. Sekarang perbaiki: balik satu potongannya, dan simpan cuma kalau jadi lebih pendek. `turned` membuat rute seperti itu, dengan slot `i` sampai `j` dibalik. Orang menyebutnya 2-opt. Tulis yang terjadi untuk satu `other`, dan isi `better` kalau itu membantu, supaya pencariannya lanjut",
        cases: [
          "rutenya sudah yang terbaik",
          "satu putaran perubahan belum cukup",
          "dia mentok di 23 km, padahal 19 bisa",
        ],
        hints: [
          "Kamu punya dua rute. Kapan yang satunya layak dipakai?",
          "lengthOf(start, ...) mengukur sebuah rute. Kalau sudah tidak ada yang lebih pendek, better tetap false dan pencariannya selesai",
          "Kalau lengthOf(start, other) < lengthOf(start, route), route jadi other dan better jadi true",
        ],
      },
      {
        title: "Masih bisa hemat berapa",
        question:
          "Rutemu 52 km. Mencari yang terbaik terlalu lama, tapi sebuah solver bisa membuktikan kalau tidak ada rute di bawah 50 km. Apa artinya?",
        options: [
          "Ada rute 50 km, cari terus",
          "Rutemu yang terbaik",
          "Paling banyak kamu bisa hemat 2 km, jadi boleh berhenti di sini",
        ],
        why: 'Kamu tidak tahu rute terbaiknya, tapi kamu tahu paling jauh melesetnya berapa: 4 persen. Begitulah cara membela jawaban yang cukup bagus. Jangan bilang "ini sudah oke", tapi bilang masih bisa hemat berapa',
      },
      {
        title: "Yang terbaik, dong",
        question:
          'Programmu merencanakan 40 tujuan dengan "rute yang cukup bagus". Bosmu menulis: "Aku membayar untuk rute terbaik. Kalau begitu, coba semua urutannya malam ini." Jelaskan kenapa semalam tidak cukup untuk itu, dan apa yang kamu tawarkan sebagai gantinya.',
        sample:
          "Mencoba semua urutan tidak akan selesai malam ini, atau dalam sejuta tahun. Sepuluh tujuan punya sekitar 3,6 juta urutan, dan tiap tujuan tambahan mengalikannya lagi. Yang bisa kulakukan: mulai dengan selalu ke tujuan terdekat, lalu terus membalik potongan rutenya selama jadi lebih pendek. Itu butuh sedetik, dan aku bisa menunjukkan seberapa lebih pendek dari rute kita sekarang. Kalau memang mau yang terbaik, ada solver yang menemukannya tanpa mencoba semua urutan. Untuk 40 tujuan sering berhasil, untuk seribu jadi susah. Kita lihat dulu masih bisa hemat berapa.",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Rute pengiriman",
    summary: "Rencanakan satu hari untuk kurir sepeda, dan jelaskan pilihanmu",
    blocks: [
      {
        title: "Sepeda kargo Dodi",
        body: "Dodi mengantar paket pakai sepeda kargo. Peta kotanya berupa daftar jalan, masing-masing ada panjangnya. Pagi hari dia mau rute pendek yang melewati semua tujuannya. Ada tujuan yang harus menunggu tujuan lain: dia butuh kunci dari satu tempat sebelum bisa mengantar ke tempat berikutnya. Selama ini semuanya dia rencanakan di kertas. Kamu membuat perencananya, lalu menjelaskannya ke dia.",
      },
      {
        title: "Sejauh apa semuanya",
        prompt:
          "Tulis yang dilakukan `distances` untuk satu tempat `here`: dia `done`, dan tiap `road` dari sini mungkin jalan yang lebih pendek ke `road.to`. Di `far` kamu simpan jalan terpendek sejauh ini. `nearest` itu yang sudah kamu kenal",
        cases: ["ada jalan yang memutar"],
        hints: [
          "Tempat ini sekarang sudah final. Catat itu, atau loop-nya tidak pernah selesai",
          "Untuk tiap jalan: seberapa jauh lewat sini? Dan apa itu kabar baru untuk road.to?",
          "Tambahkan here ke done. Untuk tiap jalan, far.get(here) + road.km itu angka barunya. Isi kalau far belum punya road.to, atau angkanya lebih besar",
        ],
      },
      {
        title: "Pertanyaan yang sama lagi",
        prompt:
          "Perencananya terus menanyakan jarak yang sama, padahal menghitungnya lambat. Tulis isi `kmBetween`: panjang jalan terpendek dari `a` ke `b`. Panggil `distances` paling banyak satu kali untuk tiap titik awal, dan simpan hasilnya di `saved`",
        cases: ["sebelumnya belum ada yang bertanya"],
        hints: [
          "Sekali memanggil distances, kamu dapat jalan ke semua tempat, bukan cuma ke b",
          "Jadi apa yang kamu simpan: satu angka, atau seluruh Map-nya? Dan dengan nama apa?",
          "Kalau saved belum punya a, isi dengan distances(a). Lalu return saved.get(a).get(b)",
        ],
      },
      {
        title: "Kuncinya dulu",
        prompt:
          "Ada tujuan yang harus menunggu tujuan lain. `waits` bilang menunggu berapa, `frees` siapa yang menunggu sebuah tujuan, dan `ready` berisi yang sudah bisa jalan. Tulis sisa dari `inOrder`: urutan di mana tidak ada tujuan yang didatangi sebelum waktunya. Kalau ada beberapa yang bisa jalan, yang lebih dulu siap jalan duluan. Kalau ada yang saling menunggu dalam lingkaran, kembalikan `stuck`",
        cases: ["dua tujuan saling menunggu", "tidak ada yang menunggu"],
        hints: [
          "ready itu antrean, dan bisa bertambah selama kamu menelusurinya. Apa yang terjadi kalau satu selesai?",
          "Semua yang menunggunya sekarang menunggu satu lebih sedikit. Dan di akhir: dari mana ketahuan ada yang tidak pernah dapat giliran?",
          "Selama turn < ready.length: ambil ready[turn], majukan turn, dan kurangi waits untuk tiap nama di frees. Kalau jadi 0, push. Kalau ready lebih pendek dari stops, return stuck",
        ],
      },
      {
        title: "Kayaknya pernah lihat",
        question:
          "Dodi masih punya pertanyaan lain. Masing-masing butuh ide yang mana?",
        groups: ["Jendela", "Heap", "Tabel"],
        items: [
          {
            text: "Tiga jam berturut-turut mana yang paling ramai sepanjang tahun?",
            why: "Dua rentang yang bersebelahan isinya hampir sama, jadi geser satu jam setiap kali",
          },
          {
            text: "Paket mana yang paling mendesak dari yang menunggu, sementara yang baru terus masuk?",
            why: "Yang kamu butuhkan cuma yang berikutnya, dan sisanya terus berubah",
          },
          {
            text: "Dia harus mengemas 47 stoples, dalam kardus isi pas 1, 9, atau 20. Paling sedikit berapa kardus?",
            why: "Kalau yang terbesar duluan jadinya 9 kardus, padahal 4 cukup. Itu baru kelihatan kalau mulai dari jumlah kecil",
          },
          {
            text: "Pernah tidak dia bersepeda lebih dari 30 kilometer dalam 60 menit?",
            why: "Perjalanan baru masuk di satu ujung dan yang lama lewat di ujung lain, jadi satu total bisa terus diperbarui",
          },
          {
            text: "Sepedanya kuat 80 kilo. Paket mana saja yang kalau digabung bayarannya paling besar?",
            why: "Yang terbaik untuk 80 kilo itu satu paket lebih dari yang terbaik untuk kilo yang lebih sedikit, jadi mulai dari yang sedikit",
          },
          {
            text: "Sejuta paket lewat di ban berjalan. Mana 20 yang paling berat?",
            why: "Simpan 20 saja, dan yang paling ringan di antaranya harus gampang diambil, karena dia yang keluar berikutnya",
          },
        ],
        hint: "Apa yang berubah dari satu jawaban ke jawaban berikutnya: ujung-ujungnya, siapa yang berikutnya, atau besar pertanyaannya?",
      },
      {
        title: "Jalan ditutup",
        question:
          "Jam dua jembatannya ditutup, dan kamu menghapus jalan itu dari `roads`. Perencananya masih menyuruh Dodi lewat jembatan. Apa yang kamu lupakan?",
        options: [
          "Jarak yang ada di saved dihitung waktu jembatannya masih buka",
          "Aturan tujuan terdekat tidak bisa kalau ada jalan yang ditutup",
          "Dijkstra butuh semua jalannya terbuka",
        ],
        why: "Jawaban yang disimpan cuma benar selama tidak ada yang berubah di bawahnya. Kosongkan saved waktu ada jalan yang berubah, dan jaraknya dihitung ulang waktu ada yang bertanya",
      },
      {
        title: "Jelaskan ke Dodi",
        question:
          "Hari ini Dodi punya 25 tujuan. Perencanamu selalu pergi ke tujuan terdekat, lalu membalik potongan-potongan rutenya. Temannya bilang perencana yang benar itu mencoba semua urutan. Jelaskan kenapa punyamu tidak begitu, apa yang bisa salah dengan caramu, dan kapan kamu akan mencoba semuanya.",
        sample:
          "Temanmu benar, punyaku tidak menjanjikan rute terpendek. Tapi dengan 25 tujuan tidak ada yang mencoba semuanya. Untuk 8 tujuan ada sekitar 40.000 urutan, dan tiap tujuan tambahan mengalikannya, jadi dengan 25 komputernya akan sibuk lebih lama dari umurmu. Punyaku selalu pergi ke tujuan terdekat, lalu membalik potongan rutenya selama jadi lebih pendek. Itu selesai dalam sekejap dan biasanya sudah dekat, tapi bisa menyisakan satu tujuan jauh di akhir, atau mentok di titik di mana tiap perubahan kecil malah membuatnya lebih panjang. Kalau mau pasti, ada solver yang menemukan rute terbaik tanpa mencoba semua urutan. Dan di hari sepi dengan 7 atau 8 tujuan, aku akan mencoba semuanya saja.",
      },
    ],
  },
}
