import type { LessonTexts } from "@/lessons/all"
import type { advanced as english } from "@/lessons/paths/algorithms-advanced"

type Slug = (typeof english)["lessons"][number]["slug"]

export const advanced: Pick<
  LessonTexts["paths"]["algorithms"]["lessons"],
  Slug
> = {
  "move-the-window": {
    title: "Mencari dengan sliding window",
    summary:
      "Mencari rentang terbaik di sebuah daftar tanpa menjumlah ulang semuanya",
    blocks: [
      {
        title: "Sliding window memperbarui total sebelumnya",
        body: "Sebuah toko mau tahu 100 hari berturut-turut mana yang paling laris, dari 1.000 hari. Cara sederhana menjumlah 100 hari untuk setiap titik awal. Titik awalnya ada 901, jadi 901 × 100 = 90.100 penjumlahan.\n\nPadahal dua rentang yang bersebelahan punya 99 hari yang sama. Jadi simpan total rentang sebelumnya, tambahkan hari yang masuk, lalu kurangi hari yang keluar. Itu 2 langkah untuk setiap geseran, selebar apa pun rentangnya. Cara ini namanya sliding window, dan Big O-nya O(n).\n\nDi gambar ini, setiap tumpukan adalah satu hari, dan bingkai merahnya adalah jendela selebar 3 hari. Papannya menunjukkan bagaimana totalnya berubah waktu bingkainya bergeser.",
      },
      {
        title: "Cari hari berturut-turut yang terbaik",
        prompt:
          "`bestTotal` mengembalikan total tertinggi dari `size` hari berturut-turut. Jendela pertama sudah dijumlah di `sum`. Setelah itu, `i` adalah slot hari yang masuk. Mulainya dari `size`, yaitu hari pertama setelah jendela itu, loop-nya jalan selama `i` masih slot di `days`, dan `i = i + 1` maju ke hari berikutnya. Tulis yang terjadi dengan `sum` dan `best` waktu hari `i` masuk. Kodemu juga dijalankan dengan 1.000 hari dan jendela selebar 100, dan langkahnya kami hitung",
        cases: [
          "hari-hari pertama yang terbaik",
          "hari-hari terakhir yang terbaik",
        ],
        work: "1.000 hari dan jendela selebar 100",
        hints: [
          "Kamu sudah punya total jendela sebelumnya. Dua hari mana yang beda di jendela yang baru?",
          "Hari yang masuk adalah days[i]. Lebar jendelanya size hari, jadi hari yang keluar ada size slot sebelumnya",
          "Tambahkan days[i] ke sum dan kurangi days[i - size]. Kalau sum lebih dari best, best jadi sum",
        ],
      },
      {
        title: "Batasi permintaan per menit",
        prompt:
          "Sebuah API membolehkan setiap klien mengirim 3 permintaan dalam 60 detik. Ini namanya rate limit. `times` berisi detik setiap permintaan yang diizinkan, berurutan, dan `first` adalah slot dari yang paling lama yang masih dihitung. Tulis isi `allow` untuk permintaan di detik `now`. Permintaan dari 60 detik yang lalu atau lebih sudah tidak dihitung. Kalau masih ada tempat, simpan `now` dan kembalikan `true`. Kalau tidak, kembalikan `false` tanpa menyimpan apa pun",
        cases: ["selama satu jam tidak ada permintaan"],
        hints: [
          "Ini juga sliding window, tapi lebarnya 60 detik, bukan sejumlah data yang tetap",
          "Majukan dulu first ke permintaan paling lama yang masih dihitung. Setelah itu, times.length - first memberi tahu jumlahnya",
          "Selama first < times.length dan times[first] <= now - 60, tambah first dengan 1. Kalau times.length - first sama dengan LIMIT atau lebih, return false. Kalau tidak, push now dan return true",
        ],
      },
      {
        title: "Perbarui hari tertinggi",
        question:
          "Sekarang yang dicari hari tertinggi di setiap jendela, bukan totalnya. Bisakah itu diperbarui dengan cara yang sama, sambil menyimpan satu angka saja?",
        options: [
          "Bisa, bandingkan hari yang baru dengan yang tertinggi sejauh ini",
          "Bisa, kurangi hari yang lama lalu tambah hari yang baru",
          "Tidak, waktu hari tertinggi keluar, kamu tidak tahu hari mana yang sekarang tertinggi",
        ],
        why: "Satu hari bisa dikurangkan dari total, tapi tidak bisa dikeluarkan dari angka tertinggi. Misalnya jendelanya berisi 9, 2, 5, lalu 9 keluar. Kalau yang kamu simpan cuma 9, tidak ada yang memberi tahu bahwa berikutnya 5. Jadi kamu harus mengingat lebih dari satu angka, misalnya semua hari yang masih bisa jadi tertinggi",
      },
      {
        title: "Cari deretan lagu terpanjang yang muat",
        prompt:
          "Kamu menyetir selama `room` menit, dan `sizes` berisi panjang setiap lagu di playlist-mu. `longest` mengembalikan jumlah terbanyak lagu berurutan yang muat. Jendelanya dari slot `from` sampai slot `to`, dan keduanya ikut masuk. Setiap putaran, lagu `to` masuk di kanan. Tulis yang terjadi setelah itu: selama totalnya lebih dari `room`, keluarkan lagu di kiri. Lalu perbarui `best` kalau jendela ini punya lebih banyak lagu dari yang sebelumnya",
        cases: [
          "ada lagu yang terlalu panjang walaupun sendirian",
          "semuanya muat",
        ],
        work: "1.000 lagu",
        hints: [
          "Lebar jendela ini tidak tetap. Jendelanya memanjang di kanan dan memendek di kiri. Itu bisa karena tidak ada lagu yang lebih pendek dari 0 menit",
          "Lagu baru bisa begitu panjang sampai lebih dari satu lagu harus keluar, jadi mengecek satu kali tidak cukup. Lalu dari slot 2 sampai slot 4, dengan keduanya ikut dihitung, ada berapa slot?",
          "Selama sum > room, kurangi sum dengan lagu paling kiri, lalu geser tepi kirinya satu slot. Setelah itu, jumlah lagunya adalah to dikurangi tepi kiri, ditambah 1. Kalau itu lebih dari best, simpan di best",
        ],
      },
    ],
  },
  "slow-once": {
    title: "Biaya amortized",
    summary:
      "Lihat kenapa push cepat kalau dirata-rata, walaupun ada satu yang lambat",
    blocks: [
      {
        title: "Array yang penuh pindah ke tempat yang lebih besar",
        body: "Array disimpan di satu blok memori, dengan beberapa slot kosong di ujungnya. `push` mengisi slot kosong berikutnya, dan itu 1 langkah. Kalau slot kosongnya habis, array itu dapat blok yang lebih besar, dan semua isinya harus disalin ke sana. Jadi `push` yang satu itu lambat.\n\nTapi kalau blok barunya dua kali lebih besar, butuh waktu lama sampai penuh lagi. Untuk 1.000 push, yang disalin totalnya 1.023 isi, jadi kira-kira 1 langkah tambahan per push. Kalau dibagi rata, `push` tetap O(1). Ini namanya amortized O(1). Yang dimaksud rata-ratanya, bukan setiap push satu per satu.\n\nDi gambar ini, ruangannya adalah blok memori, dan kendinya adalah isi array.",
      },
      {
        title: "Hitung berapa isi yang dipindahkan",
        prompt:
          "Ikuti yang terjadi di dalam array waktu isinya ditambah. `size` adalah jumlah slotnya, `used` adalah jumlah slot yang terisi, dan `moved` menghitung setiap isi yang disalin ke blok yang lebih besar. Tulis isi `add`. Kalau semua slot terisi, semua isinya pindah ke blok dengan slot dua kali lebih banyak. Setelah itu isi yang baru masuk. Isi yang baru itu sendiri tidak dihitung pindah",
        cases: ["kamu menambah 5 isi", "kamu menambah 4 isi, jadi pas penuh"],
        hints: [
          "Biasanya add cuma mengisi satu slot. Dalam keadaan apa harus lebih dari itu?",
          "Semua slot terisi kalau used sama dengan size. Berapa isi yang harus pindah saat itu?",
          "Kalau used === size, tambahkan used ke moved dan kalikan size dengan 2. Setelah if itu, selalu tambah used dengan 1",
        ],
      },
      {
        title: "Tambah 10 slot, bukan dua kali lipat",
        question:
          "Kamu menghitung 1.023 kali pindah untuk 1.000 isi, kalau bloknya selalu jadi dua kali lipat. Ada yang mau menghemat memori, jadi bloknya mulai dengan 10 slot dan cuma ditambah 10 setiap kali penuh. Untuk 1.000 isi, kira-kira berapa kali pindah?",
        options: ["10.000", "50.000", "1.100"],
        why: "Bloknya penuh waktu isinya 10, 20, 30, dan seterusnya sampai 990. Itu 99 kali, dan setiap kali semuanya pindah: 10 + 20 + 30 + ... + 990 = 49.500. Kalau isinya dua kali lipat, jadinya sekitar empat kali lipat, seperti nested loop. Pindahnya baru jadi jarang kalau besar bloknya selalu dikalikan, misalnya dengan 2, bukan ditambah jumlah slot yang tetap",
      },
      {
        title: "Kumpulkan halaman tanpa menyalin ulang",
        prompt:
          "`collect` memasukkan isi semua halaman ke satu array. Komentarnya menunjukkan kode yang lama. Tiga titik di `[...all, ...page]` memasukkan setiap isi array itu ke array baru, jadi untuk setiap halaman, semua yang sudah terkumpul disalin lagi. Dengan 10.000 halaman berisi 20 data, itu butuh beberapa detik. Tulis kode barunya di dalam loop, supaya tidak ada isi yang disalin dua kali. Kodemu juga dijalankan dengan 1.000 halaman, dan langkahnya kami hitung",
        cases: ["tidak ada halaman"],
        work: "1.000 halaman berisi 2 data",
        hints: [
          "Isi yang sudah ada di all tidak perlu pindah. Yang perlu ditambahkan cuma isi halaman yang baru",
          "Ada method yang menambah isi ke array tanpa membuat array baru",
          "Telusuri halamannya dengan loop, dan push setiap isinya ke all",
        ],
      },
      {
        title: "Waktu cepat rata-rata belum cukup",
        question:
          "`push` cepat kalau dirata-rata, tapi sesekali ada satu yang lambat. Untuk program mana itu jadi masalah?",
        options: [
          "Laporan yang menambah sejuta baris, dan jalan malam-malam",
          "Toko yang mengingat produk apa saja yang kamu lihat",
          "Software di mobil, yang punya 5 milidetik untuk bereaksi waktu rem diinjak",
        ],
        why: "Amortized O(1) bicara soal semua push secara keseluruhan, bukan setiap push. Kalau push yang lambat terjadi tepat waktu kamu mengerem, mobilnya terlambat bereaksi. Jadi di situ memorinya disiapkan cukup sebelum programnya mulai. Untuk laporan dan toko, yang penting cuma total waktunya",
      },
      {
        title: "Jelaskan satu push yang lambat",
        question:
          'Rekan setimmu mengukur setiap `push` ke array yang tumbuh sampai sepuluh juta isi. Hampir semuanya selesai seketika, tapi ada satu yang butuh 40 milidetik. Dia mau mengganti array-nya, karena menurutnya "push-nya rusak". Apa yang kamu jelaskan ke dia?',
        sample:
          "Tidak ada yang rusak. Array punya beberapa slot kosong di ujungnya, dan waktu push itu slot kosongnya sudah habis. Jadi JavaScript mengambil blok memori yang lebih besar dan menyalin jutaan isi ke sana. Itulah 40 milidetik yang kamu ukur. Blok barunya punya banyak slot kosong, jadi butuh waktu lama sampai itu terjadi lagi. Kalau semua penyalinannya dibagi rata ke semua push, hampir tidak ada artinya. Aku baru akan mengubah sesuatu kalau jeda 40 milidetik benar-benar jadi masalah di sini, misalnya di game.",
      },
    ],
  },
  "next-smallest": {
    title: "Heap",
    summary: "Mengambil yang terkecil berulang kali tanpa mengurutkan semuanya",
    blocks: [
      {
        title: "Heap menjaga isi terkecil tetap di atas",
        body: "IGD selalu melayani pasien yang paling gawat duluan, sementara pasien baru terus datang. Mengurutkan seluruh daftarnya setiap kali terlalu banyak kerja, karena yang kamu butuhkan cuma yang pertama.\n\nHeap adalah tree yang dibuat untuk ini. Aturannya satu: tidak ada isi yang lebih besar dari isi tepat di bawahnya. Jadi yang terkecil selalu di puncak, tapi sisanya tidak terurut penuh. Isi baru mulai dari bawah lalu naik sampai aturannya benar lagi. Kalau puncaknya diambil, isi yang paling akhir pindah ke situ lalu turun.\n\nNaik atau turun paling banyak satu langkah per tingkat, dan sejuta isi muat di 20 tingkat. Jadi keduanya O(log n). Di gambar ini, semutnya adalah isi heap, dan angka yang lebih kecil berarti lebih gawat.",
      },
      {
        title: "Cari yang terkecil kedua di heap",
        question:
          "Di heap seperti ini, setiap isi punya paling banyak dua isi tepat di bawahnya. Semua angkanya berbeda, dan yang terkecil ada di puncak. Yang terkecil kedua bisa ada di mana?",
        options: [
          "Tepat di bawah puncak, di kiri atau di kanan",
          "Tepat di bawah puncak, selalu di kiri",
          "Di mana saja",
        ],
        why: "Semua yang ada di atas angka terkecil kedua harus lebih kecil, dan angka yang lebih kecil cuma satu, yaitu puncaknya. Jadi tempatnya tepat di bawah puncak. Aturan heap tidak bilang apa-apa soal kiri atau kanan, jadi bisa di salah satunya. Di daftar yang terurut kamu tahu tempat persisnya, tapi heap tidak terurut penuh",
      },
      {
        title: "Naikkan isi yang baru",
        prompt:
          "Heap bisa disimpan di array, satu tingkat setelah yang lain. Di bawah slot 0 ada slot 1 dan 2, di bawah slot 1 ada 3 dan 4, dan di bawah slot 2 ada 5 dan 6. `add` menaruh angka baru di ujung, di slot `i`, dan `above` adalah slot tepat di atasnya. Tulis satu langkah naiknya. Kalau angka di atasnya tidak lebih besar, tempat angka barunya sudah benar, jadi berhenti. Kalau lebih besar, tukar keduanya dengan `swap` lalu lanjut dari slot yang baru",
        cases: [
          "angka yang baru adalah yang terbesar",
          "heap-nya masih kosong",
        ],
        hints: [
          "Bandingkan angka baru dengan angka tepat di atasnya. Ada dua kemungkinan",
          "Setelah ditukar, angka barunya ada di slot lain. Jadi variabel mana yang harus berubah untuk putaran berikutnya?",
          "Kalau heap[above] <= heap[i], return. Setelah itu panggil swap(heap, i, above), dan ubah i jadi above",
        ],
      },
      {
        title: "Ambil puncak sebuah heap",
        prompt:
          "`take` mengeluarkan angka terkecil dan mengembalikannya. Angka terakhir menggantikannya di slot 0, lalu turun sampai tidak ada yang lebih kecil tepat di bawahnya. `while (true)` terus berulang sampai ada `return` yang mengakhiri function-nya. `left` dan `right` adalah slot tepat di bawah `i`, tapi bisa saja array-nya terlalu pendek untuk punya slot itu. Tulis dua pengecekan yang belum ada, supaya `smallest` jadi slot dengan angka terkecil dari tiga angka: yang di `i`, di `left`, dan di `right`",
        cases: [
          "angka di sebelah kiri yang terkecil",
          "isi heap-nya cuma satu angka",
        ],
        hints: [
          "Bandingkan tiga angka: yang ada di slot i, dan dua yang tepat di bawahnya",
          "Sebuah slot cuma ada kalau nomornya kurang dari heap.length. Dan setelah pengecekan pertama smallest bisa sudah berubah, jadi pengecekan kedua harus membandingkan dengan heap[smallest]",
          "Kalau left < heap.length dan heap[left] < heap[smallest], smallest jadi left. Lalu lakukan hal yang sama untuk right",
        ],
      },
      {
        title: "Simpan skor tertinggi",
        prompt:
          "Skor masuk sepanjang hari, dan sebuah layar menampilkan `k` skor tertinggi. Simpan cuma itu di `heap`. Karena yang terkecil ada di puncak, `heap[0]` adalah yang terendah di antara skor terbaik. Tulis yang terjadi waktu satu `score` masuk. `add(heap, n)` dan `take(heap)` adalah function dari soal-soal sebelumnya. Kalau skornya sama dengan yang terendah, yang mana saja boleh disimpan. Kodemu juga dijalankan dengan 2.000 skor, dan langkahnya kami hitung",
        cases: ["jumlah skornya kurang dari k"],
        work: "2.000 skor dan 100 tempat",
        hints: [
          "Selama skornya masih kurang dari k, setiap skor baru masuk. Setelah itu, skor mana yang harus dikalahkan oleh skor baru?",
          "Kalau ada skor yang lebih bagus, yang harus keluar adalah yang terendah di antara skor terbaik, dan itu ada di puncak heap",
          "Kalau heap.length < k, tambahkan skornya. Selain itu, kalau skornya lebih dari heap[0], panggil take(heap) lalu tambahkan skornya",
        ],
      },
      {
        title: "Cari sepuluh produk termahal satu kali",
        question:
          "JavaScript tidak punya heap bawaan. Sebuah halaman butuh sepuluh produk termahal dari 3.000 produk, satu kali, waktu dibuka. Apa yang kamu lakukan?",
        options: [
          "Tulis heap, karena langkahnya lebih sedikit daripada mengurutkan",
          "Urutkan produknya lalu ambil sepuluh yang pertama",
          "Telusuri produknya sepuluh kali, setiap kali untuk yang tertinggi berikutnya",
        ],
        why: "Mengurutkan 3.000 produk butuh sekitar satu milidetik dan satu baris kode, jadi bedanya tidak terasa. Heap berarti menulis banyak kode untuk hemat yang hampir tidak ada. Heap baru berguna kalau isi baru terus masuk dan kamu butuh yang terkecil berulang kali, atau kalau semuanya tidak muat di memori",
      },
    ],
  },
  "roads-with-lengths": {
    title: "Algoritma Dijkstra",
    summary:
      "Menemukan jalan terpendek kalau setiap jalan punya panjang sendiri",
    blocks: [
      {
        title: "Dijkstra selalu lanjut dari tempat terdekat",
        body: "Breadth-first search menemukan rute dengan jalan paling sedikit. Tapi ada jalan yang 2 km dan ada yang 20 km. Kalau kamu mau kilometer paling sedikit, kamu butuh algoritma Dijkstra. Aplikasi pencari rute dibangun dari algoritma ini.\n\nUntuk setiap tempat, disimpan jarak terpendek yang ditemukan sejauh ini. Setiap putaran, diambil tempat terdekat yang belum selesai. Jarak itu sudah final, karena jalan lain ke sana harus melewati tempat yang paling tidak sama jauhnya. Lalu jalan-jalan dari tempat itu dicek. Kalau lewat situ tempat lain jadi lebih dekat, jarak barunya disimpan.\n\nDi gambar ini, semutnya ada di tempat yang sedang dapat giliran. Angka di sebuah tempat adalah jaraknya dari rumah sejauh ini, dalam km.",
      },
      {
        title: "Pilih tempat terdekat yang belum selesai",
        prompt:
          "`far` adalah Map berisi jarak ke setiap tempat, dan `done` adalah Set berisi tempat yang sudah selesai. `nearest` mengembalikan tempat dengan jarak terkecil yang belum ada di `done`, atau `null` kalau sudah tidak ada. Tulis isi loop-nya, supaya `best` jadi tempat itu. `far.keys()` memberikan semua tempatnya. `continue` mengakhiri putaran ini, lalu lanjut ke tempat berikutnya",
        cases: [
          "semua tempat sudah selesai",
          "tempat yang sudah selesai ada di urutan terakhir",
        ],
        hints: [
          "Ini mirip mencari harga termurah di daftar, tapi sebagian tempatnya tidak ikut dihitung",
          "Lompati dulu tempat yang sudah selesai. Dan waktu ketemu tempat pertama yang ikut dihitung, best masih null, jadi belum ada pembandingnya",
          "Kalau done punya tempatnya, continue. Kalau best masih null, atau far.get(place) < far.get(best), best jadi place",
        ],
      },
      {
        title: "Simpan jarak kalau lebih pendek",
        prompt:
          "`distances` mengembalikan jarak terpendek dari `start` ke setiap tempat. `here` adalah tempat yang sedang dapat giliran, jadi jaraknya di `far` sudah final. Tulis yang terjadi untuk setiap `road` dari `here`. Jalan itu menuju `road.to` dan panjangnya `road.km`. Hitung sejauh apa `road.to` kalau lewat `here`, dan simpan di `far` kalau tempat itu belum punya jarak, atau jaraknya lebih panjang",
        cases: [
          "kamu mulai dari bridge",
          "jalan pendeknya ketemu duluan, dan jalan memutarnya belakangan",
        ],
        hints: [
          "Untuk sampai ke road.to, kamu dari titik awal ke here dulu, lalu lewat jalan ini. Jadi totalnya berapa km?",
          "Tempat itu mungkin sudah punya jarak, lewat jalan lain. Dalam dua keadaan apa kamu menyimpan yang baru?",
          "Simpan far.get(here) + road.km di sebuah const. Kalau far belum punya road.to, atau angka barunya kurang dari far.get(road.to), simpan di far",
        ],
      },
      {
        title: "Menghentikan pencarian lebih awal",
        question:
          "Kamu cuma mau jarak ke sekolah (school). Supaya hemat waktu, ada yang menghentikan pencariannya begitu school punya angka di `far`. Di gambar tadi, angka pertama di sekolah 10. Apa salahnya berhenti di situ?",
        options: [
          "Tidak ada, karena jalan pertama yang ditemukan pasti yang terpendek",
          "Angkanya masih bisa jadi lebih kecil",
          "Tempat lain di petanya belum punya angka",
        ],
        why: "Angka 10 itu lewat jembatan. Setelah itu, ketemu jalan lewat taman yang 7 km. Kamu boleh berhenti lebih awal, tapi baru waktu sekolah dapat giliran, jadi waktu sekolah adalah tempat terdekat yang belum selesai. Saat itu semua tempat lain paling tidak sama jauhnya, jadi tidak mungkin muncul jalan ke sekolah yang lebih pendek",
      },
      {
        title: "Pilih pencarian untuk setiap masalah",
        question:
          "Semua ini adalah pencarian di sebuah graph. Algoritma mana yang kamu butuhkan untuk masing-masing?",
        groups: ["Breadth-first", "Dijkstra"],
        items: [
          {
            text: "Rantai teman terpendek antara kamu dan orang yang tidak kamu kenal",
            why: "Setiap teman yang dilewati dihitung satu, jadi kamu cukup menghitung jumlahnya",
          },
          {
            text: "Perjalanan termurah dari Jakarta ke Oslo, boleh transit sebanyak apa pun",
            why: "Yang dijumlahkan uang, dan setiap penerbangan punya harga sendiri",
          },
          {
            text: "Jalan tercepat untuk data di jaringan yang sebagian kabelnya lambat",
            why: "Yang dijumlahkan waktu, dan satu kabel lambat bisa lebih lama dari tiga kabel cepat",
          },
          {
            text: "Gerakan paling sedikit untuk menyelesaikan puzzle geser kecil",
            why: "Setiap posisi adalah node, dan setiap gerakan menuju posisi lain. Semua gerakan nilainya sama",
          },
          {
            text: "Rute di kota yang tanjakannya paling sedikit, untuk orang yang memakai kursi roda",
            why: "Yang dijumlahkan tinggi tanjakannya, dan ada jalan yang lebih curam dari yang lain",
          },
        ],
        hint: "Apakah setiap langkah nilainya sama, atau masing-masing punya panjang, harga, atau waktu sendiri?",
      },
      {
        title: "Mempercepat nearest di peta besar",
        question:
          "Setiap kali jalan, `nearest` melihat semua tempat, dan function itu jalan satu kali untuk setiap tempat. Dengan 1.000 persimpangan itu cepat. Dengan 40.000 persimpangan butuh beberapa detik. Apa yang membantu?",
        options: [
          "Pakai breadth-first search dulu, untuk mengabaikan tempat yang jauh",
          "Simpan tempat-tempatnya di heap, dengan yang terdekat di puncak",
          "Simpan hasil nearest, lalu pakai lagi",
        ],
        why: "Sekarang butuh 40.000 × 40.000 = 1,6 miliar kali lihat, jadi O(n²). Kamu butuh angka terkecil berulang kali, sementara angka baru terus masuk, dan heap memang dibuat untuk itu. Dengan heap jadi sekitar log n langkah untuk setiap jalan. Untuk peta kecil, loop sederhana sudah cukup",
      },
      {
        title: "Jalan dengan biaya di bawah nol",
        question:
          "Di sebuah game, lewat jalan ada biayanya, dibayar pakai koin. Tapi ada satu jalan yang memberimu 5 koin, jadi biayanya -5. Kenapa algoritma Dijkstra bisa memberi jawaban yang salah di sini?",
        options: [
          "Tempat yang sudah final masih bisa jadi lebih murah lewat jalan itu",
          "Dijkstra tidak bisa menjumlahkan angka di bawah nol",
          "Dijkstra cuma akan memakai jalan itu satu kali",
        ],
        why: "Dijkstra menganggap tempat terdekat sudah final, karena jalan yang lebih panjang tidak mungkin jadi lebih pendek lagi. Dengan biaya -5 itu bisa: jalan yang biayanya sudah 8 turun jadi 3, dan mengalahkan tempat yang sudah final di 4. Untuk biaya di bawah nol ada algoritma lain, misalnya Bellman-Ford",
      },
    ],
  },
  "what-comes-first": {
    title: "Mengurutkan dengan topological sort",
    summary: "Mengurutkan pekerjaan kalau ada yang harus menunggu yang lain",
    blocks: [
      {
        title: "Topological sort mengurutkan pekerjaan",
        body: "Ada pekerjaan yang harus menunggu yang lain. Sepatu baru bisa dipakai setelah kaus kaki dan celana, tapi topi boleh kapan saja. Di kode ini, `needs` berisi pekerjaan yang harus selesai duluan.\n\nIni sebuah graph: setiap pekerjaan adalah node, dan ada panah dari setiap pekerjaan ke yang menunggunya. Topological sort mencari urutan di mana tidak ada yang mulai terlalu cepat. Mulai dari yang tidak menunggu apa-apa, di sini socks, pants, dan hat. Kalau satu pekerjaan selesai, yang menunggunya tinggal menunggu satu lebih sedikit. shoes turun dari 2 ke 1 ke 0, dan di 0 sudah siap.\n\nSetiap pekerjaan dan setiap panah diurus satu kali. Build tool dan spreadsheet menentukan urutannya dengan cara ini.",
      },
      {
        title: "Hitung apa yang ditunggu setiap pekerjaan",
        prompt:
          "Isi dua Map, untuk satu `task` setiap putaran. Di `waits`, key-nya nama pekerjaan, dan value-nya jumlah pekerjaan yang harus ditunggu. Di `frees`, key-nya nama pekerjaan, dan value-nya array berisi pekerjaan yang menunggunya. Array kosong di `frees` sudah ada",
        cases: ["yang dicari install dan test"],
        hints: [
          "task.needs berisi nama yang ditunggu pekerjaan ini. Di frees kebalikannya: siapa yang menunggu nama ini?",
          "Untuk waits, kamu cuma perlu tahu panjang array needs. Untuk frees, buka array milik setiap need, lalu tambahkan pekerjaan ini di situ",
          "Isi waits untuk task.name dengan task.needs.length. Lalu untuk setiap need, push task.name ke frees.get(need)",
        ],
      },
      {
        title: "Tentukan urutan pekerjaannya",
        prompt:
          "`order` mengembalikan nama-namanya dalam urutan yang benar. `ready` adalah queue berisi pekerjaan yang sudah tidak menunggu apa-apa, dan `name` adalah pekerjaan yang baru selesai. Tulis yang terjadi untuk setiap pekerjaan `next` yang menunggu `name`: yang ditunggunya berkurang satu. Kalau sudah tidak ada yang ditunggu, pekerjaan itu masuk ke `ready`",
        cases: ["pekerjaannya membentuk satu rantai panjang"],
        hints: [
          "shoes menunggu dua pekerjaan. Waktu baru socks yang selesai, shoes belum siap",
          "Kurangi angka milik next di waits dengan 1, lalu cek berapa angkanya sekarang",
          "Isi waits untuk next dengan angka lamanya dikurangi 1. Kalau waits.get(next) sekarang 0, push next ke ready",
        ],
      },
      {
        title: "Dua pekerjaan yang saling menunggu",
        question:
          "Karena salah tulis, pekerjaan a butuh b, dan b butuh a. Ada 10 pekerjaan lain yang benar semua, dan tidak ada yang butuh a atau b. Apa yang dilakukan function-mu?",
        options: [
          "Tidak pernah berhenti, karena a dan b terus saling membebaskan",
          "Menaruh a sebelum b, karena a lebih dulu di daftarnya",
          "Mengembalikan 10 pekerjaan yang lain, tanpa a dan b",
        ],
        why: "a dan b sama-sama menunggu 1 pekerjaan, dan angka itu tidak pernah jadi 0. Jadi keduanya tidak pernah masuk ke `ready`, dan loop-nya selesai setelah 10 yang lain. Dari situ juga kesalahan ini ketahuan: kalau yang keluar lebih sedikit dari yang masuk, sisanya saling menunggu dalam lingkaran, atau menunggu pekerjaan yang ada di lingkaran itu",
      },
      {
        title: "Jelaskan circular reference",
        question:
          'Di sebuah spreadsheet, sel A1 berisi B1 + 1, dan sel B1 berisi A1 + 1. Programnya bilang "circular reference" dan tidak menampilkan angka. Rekan kerjamu mengira programnya kurang pintar untuk menghitungnya. Jelaskan kenapa tidak ada urutan untuk menghitung kedua sel ini, dan bagaimana programnya tahu tanpa mencoba selamanya.',
        sample:
          "Untuk menghitung A1 kamu butuh B1, dan untuk menghitung B1 kamu butuh A1. Jadi tidak ada sel yang bisa dikerjakan duluan. Programnya tidak perlu lama mencoba untuk tahu itu. Pertama, semua sel yang tidak menunggu apa-apa dihitung. Lalu sel yang jadi siap karena itu, dan seterusnya. Pada satu saat tidak ada lagi sel yang siap, padahal A1 dan B1 masih tersisa. Itu cuma terjadi kalau ada sel yang saling menunggu dalam lingkaran, jadi programnya berhenti dan memberi tahu itu.",
      },
    ],
  },
  "save-the-answer": {
    title: "Menyimpan jawaban dengan memoization",
    summary: "Menyimpan jawaban masalah kecil, supaya tidak dihitung lagi",
    blocks: [
      {
        title: "Memoization menyimpan setiap jawaban",
        body: "Berapa biaya membuat sebuah sepeda? Di kode ini, bike punya harga sendiri 50, dan butuh dua wheel dan satu screw. Satu wheel butuh dua screw. Dengan rekursi, kamu bisa menjumlahkan harga sebuah bagian dengan biaya semua yang dibutuhkannya.\n\nTapi bagian yang sama dihitung berulang kali. Untuk satu sepeda, screw dihitung 5 kali: dua kali untuk setiap wheel, dan satu kali untuk bike itu sendiri. Kalau lapisan bagiannya banyak, jumlah itu bisa jadi dua kali lipat di setiap lapis.\n\nJadi simpan setiap jawaban di `Map` waktu pertama kali dihitung, dan lihat di situ dulu sebelum menghitung. Ini namanya memoization. Itu salah satu dari dua cara dynamic programming, yaitu menyelesaikan masalah besar dengan jawaban masalah kecil yang sudah disimpan.",
      },
      {
        title: "Hitung kerjanya kalau tidak ada yang disimpan",
        question:
          "Sebuah mesin punya satu sekrup di paling bawah, dan 30 lapis di atasnya. Setiap lapis butuh lapis tepat di bawahnya dua kali. Kalau tidak ada yang disimpan, berapa kali biaya sekrupnya dihitung?",
        options: ["60 kali", "Sekitar satu miliar kali", "900 kali"],
        why: "Di setiap lapis jumlahnya jadi dua kali lipat: 2, 4, 8, dan setelah 30 lapis jadi 1.073.741.824. Padahal bagian yang berbeda cuma ada 31, yaitu sekrupnya dan 30 lapis. Jadi kalau setiap jawaban disimpan, yang dihitung cuma 31 biaya, bukan lebih dari satu miliar",
      },
      {
        title: "Hitung biaya sebuah bagian satu kali saja",
        prompt:
          "Tulis isi `cost`: kembalikan `price` milik bagian itu sendiri, ditambah biaya setiap bagian di `needs`. Simpan setiap jawaban di `saved`, dengan namanya sebagai key, dan jangan hitung lagi bagian yang sudah ada di situ. Kodemu juga dijalankan dengan 20 lapis bagian, dan langkahnya kami hitung",
        cases: ["ada bagian yang gratis"],
        work: "20 lapis, masing-masing butuh dua kali lapis di bawahnya",
        hints: [
          "Tulis dulu seolah tidak ada yang disimpan: harga bagian itu sendiri, ditambah biaya setiap bagian yang dibutuhkan",
          "Lalu tambahkan penyimpanannya. Apa yang kamu cek sebelum mulai, dan apa yang kamu lakukan tepat sebelum mengembalikan jawabannya?",
          "Kalau saved punya name, return isinya. Kalau tidak, mulai dari part.price, tambahkan cost(need) untuk setiap kebutuhan, simpan totalnya di saved, lalu return",
        ],
      },
      {
        title: "Kenapa yang muncul masih harga lama",
        question:
          "Harga sekrup naik, dan ada yang mengubahnya di `parts`. Tapi halamannya masih menampilkan biaya sepeda yang lama. Kenapa?",
        options: [
          "cost cuma melihat harga sepedanya sendiri",
          "Map tidak bisa diubah setelah diisi",
          "saved masih berisi jawaban dengan harga lama",
        ],
        why: "`cost` menemukan sepeda di `saved` dan langsung mengembalikan jawaban itu, tanpa melihat sekrupnya. Jawaban yang disimpan cuma benar selama bahan-bahannya tidak berubah. Jadi setelah ada harga baru, hapus jawaban yang tersimpan untuk semua bagian yang memakai sekrup, atau hapus saja semuanya",
      },
      {
        title: "Cari hari selesainya sebuah pekerjaan",
        prompt:
          "Seorang tukang mau tahu di hari ke berapa setiap pekerjaan selesai. Sebuah pekerjaan bisa mulai kalau semua pekerjaan di `needs` sudah selesai, dan semua itu bisa dikerjakan bersamaan. Pekerjaan yang tidak butuh apa-apa mulai di hari 0. Lalu lamanya sesuai `days` miliknya. Tulis isi `done`: kembalikan hari selesainya pekerjaan itu. Beberapa pekerjaan bisa butuh hal yang sama, jadi simpan setiap jawaban di `saved`, dan jangan hitung apa pun dua kali",
        cases: ["pekerjaan pertama yang dibutuhkan adalah yang paling lambat"],
        work: "20 lapis berisi dua pekerjaan, dan masing-masing butuh kedua pekerjaan di bawahnya",
        hints: [
          "Ini mirip biaya sepeda. Tapi yang dibutuhkan bisa dikerjakan bersamaan, jadi harinya tidak dijumlahkan. Mana yang menentukan kapan pekerjaan ini bisa mulai?",
          "Atap butuh tembok dan pipa, jadi harus menunggu yang selesai paling akhir",
          "Lihat saved dulu. Lalu cari done(need) yang tertinggi, tambahkan task.days, simpan hasilnya, lalu kembalikan",
        ],
      },
    ],
  },
  "fewest-coins": {
    title: "Dynamic programming dengan tabel",
    summary: "Menemukan jawaban terbaik dengan menyelesaikan nilai kecil dulu",
    blocks: [
      {
        title: "Mengambil koin terbesar bisa salah",
        body: "Kamu mau membayar 6 dengan koin sesedikit mungkin, dan koinnya ada 1, 3, dan 4. Cara sederhana: setiap kali ambil koin terbesar yang muat. Ini namanya algoritma greedy (serakah), karena selalu mengambil yang kelihatan terbaik saat itu. Hasilnya 4 + 1 + 1, padahal 3 + 3 cuma 2 koin.\n\nCara satunya adalah tabel yang diisi dari kecil ke besar. Untuk 6, koin terakhirnya 1, 3, atau 4, jadi sebelumnya kamu punya 5, 3, atau 2. Menurut tabel, itu butuh 2, 1, dan 2 koin. Yang paling sedikit 1, ditambah koin terakhir jadi 2.\n\nItu cara kedua untuk dynamic programming. Di gambar ini, ubin-ubin di bawah adalah tabelnya.",
      },
      {
        title: "Memberi kembalian dari koin terbesar",
        question:
          "Sebuah negara punya koin 1, 10, dan 25, dan kamu harus memberi kembalian 30. Cara greedy memakai berapa koin, dan paling sedikit sebenarnya bisa berapa?",
        options: [
          "Greedy memakai 6, padahal bisa 3",
          "Greedy memakai 3, dan itu yang paling sedikit",
          "Greedy memakai 6, dan itu yang paling sedikit",
        ],
        why: "Greedy mengambil 25 dulu. Sisanya 5, dan itu butuh lima koin 1, jadi totalnya 6 koin. Padahal 10 + 10 + 10 cuma 3 koin. Greedy tidak pernah membatalkan pilihannya, jadi tidak akan tahu kalau mulai dari 25 itu salah",
      },
      {
        title: "Isi tabel koin paling sedikit",
        prompt:
          "`fewest` mengembalikan jumlah koin paling sedikit untuk membayar `amount`. `best` adalah tabelnya: `best[a]` adalah jumlah koin paling sedikit untuk nilai `a`. Di loop luar, `a` mulai dari 1, loop-nya lanjut selama `a` paling besar `amount`, dan `a` bertambah 1 setiap putaran, jadi semua yang di bawah `a` sudah terisi. `best[a]` awalnya `Infinity`, angka yang lebih besar dari semua angka, artinya belum ada caranya. Tulis yang terjadi untuk setiap `coin`: kalau muat di `a`, cari tahu butuh berapa koin kalau ini koin terakhirnya, dan simpan angkanya kalau lebih kecil",
        cases: [
          "nilainya tidak bisa dibayar dengan koin-koin ini",
          "satu koin pas dengan nilainya",
        ],
        hints: [
          "Bayangkan koin ini yang terakhir kamu taruh. Sebelum itu, nilainya berapa?",
          "Nilai itu a - coin, dan tabelnya memberi tahu butuh berapa koin. Koin ini menambah satu",
          "Kalau coin <= a, dan best[a - coin] + 1 lebih kecil dari best[a], isi best[a] dengan angka itu",
        ],
      },
      {
        title: "Cari tahu koin mana yang diberikan",
        prompt:
          "Kasirnya butuh koinnya, bukan cuma jumlahnya. `last` adalah tabel kedua. Di slot untuk setiap nilai, isinya koin terakhir dari cara terbaik untuk membayar nilai itu. Tulis isi `pay`: kembalikan array berisi koin yang totalnya `amount`, mulai dari koin terakhir. Untuk nilai 0, array-nya kosong",
        cases: ["tidak ada yang harus dibayar", "nilainya 5"],
        hints: [
          "Ini mirip mundur lewat cameFrom untuk menemukan jalan. Di sini kamu mundur dari amount sampai 0",
          "Kalau koin terakhirnya sudah diketahui, kurangkan. Nilainya jadi lebih kecil, dan tabelnya juga tahu koin terakhir untuk nilai itu",
          "Mulai dengan array kosong. Selama amount lebih dari 0, push last[amount], lalu kurangi amount dengan last[amount]. Return array itu",
        ],
      },
      {
        title: "Tentukan kapan greedy aman",
        question:
          "Semua ini aturan greedy: ambil yang kelihatan terbaik sekarang, dan jangan pernah mengubahnya. Apa aturan ini selalu memberi hasil terbaik?",
        groups: ["Selalu terbaik", "Bisa salah"],
        items: [
          {
            text: "Sebanyak mungkin acara di satu ruangan: selalu ambil yang selesainya paling awal",
            why: "Acara lain selesainya lebih lambat, jadi waktu untuk acara setelahnya lebih sedikit",
          },
          {
            text: "Tas muat 10 kilo. Isinya harus semahal mungkin: selalu ambil barang termahal yang tersisa",
            why: "Satu barang berat bisa memenuhi seluruh tas, padahal dua barang yang lebih ringan kalau digabung lebih mahal",
          },
          {
            text: "Perjalanan termurah lewat beberapa kota: selalu ambil penerbangan berikutnya yang termurah",
            why: "Penerbangan pertama yang murah bisa membawamu ke kota yang semua penerbangan lanjutannya mahal",
          },
          {
            text: "Potong tali jadi potongan 1 meter sebanyak mungkin: selalu potong tali terpanjang dulu",
            why: "Setiap satu meter penuh menghasilkan satu potong, tali mana pun yang dipotong duluan",
          },
          {
            text: "Muat kotak ke truk sesedikit mungkin: taruh tiap kotak di truk pertama yang masih muat",
            why: "Truk muat 10, kotaknya 4, 4, 6, dan 6. Kedua kotak 4 masuk satu truk, jadi butuh tiga. Dengan 4 + 6 cukup dua",
          },
        ],
        hint: "Coba cari contoh kecil di mana pilihan pertama menghalangi hasil yang lebih baik",
      },
      {
        title: "Cek sebesar apa tabelnya",
        question:
          "Function-mu mengisi tabel untuk semua nilai sampai nilai yang kamu mau. Untuk 6 itu cuma beberapa langkah. Untuk pekerjaan mana cara ini kurang cocok?",
        options: [
          "1.000.000 pelanggan, yang masing-masing dapat kembalian kurang dari 500",
          "Satu pembayaran 90 juta, tepat sampai satu sen",
          "Harga sampai 10.000, di negara dengan 40 jenis koin",
        ],
        why: "Tabelnya butuh satu slot untuk setiap nilai. 90 juta dalam sen itu 9.000.000.000 slot, dan itu tidak muat di memori. Untuk semua pelanggan itu cukup satu tabel sampai 500. Dan 10.000 nilai dengan 40 koin cuma 400.000 langkah. Jadi cara ini cepat selama nilainya kecil",
      },
    ],
  },
  "good-enough": {
    title: "Kalau jawaban terbaik butuh waktu terlalu lama",
    summary:
      "Menemukan rute yang bagus waktu semua urutan tidak mungkin dicoba",
    blocks: [
      {
        title: "Ada masalah yang jawabannya terlalu banyak",
        body: "Seorang kurir punya 20 tujuan dan mau rute terpendek. Tujuan pertamanya bisa salah satu dari 20, berikutnya salah satu dari 19, dan seterusnya. Jumlah urutannya 2.432.902.008.176.640.000, jadi tidak ada komputer yang bisa mencoba semuanya.\n\nAda cara lebih pintar yang tetap menemukan rute terbaik untuk 20 tujuan. Tapi belum ada yang tahu cara yang tetap cepat kalau tujuannya terus bertambah. Masalah seperti ini disebut NP-hard.\n\nJadi sering kali orang memakai rute yang bagus, bukan yang terbaik. Aturan sederhana memberi rute pertama, misalnya selalu ke tujuan terdekat. Lalu rute itu diperbaiki dengan perubahan kecil, sampai tidak ada lagi yang membuatnya lebih pendek. Gambarnya menunjukkan keduanya untuk 7 tujuan, lalu yang terbaik dari semua 5.040 urutan.",
      },
      {
        title: "Mencoba semua urutan dengan lima tujuan lagi",
        question:
          "Sebuah program mencoba semua urutan tujuan. Untuk 10 tujuan butuh satu detik. Untuk 15 tujuan butuh berapa lama?",
        options: ["Sekitar 4 hari", "Sekitar 5 detik", "Sekitar 3 menit"],
        why: "Setiap tujuan baru mengalikan jumlah urutannya: 11 × 12 × 13 × 14 × 15 = 360.360 kali lebih banyak. Dan 360.360 detik itu sekitar 4 hari. Komputer yang 10 kali lebih cepat tidak banyak membantu, karena satu tujuan tambahan saja sudah butuh waktu lebih dari 10 kali lipat",
      },
      {
        title: "Selalu pergi ke tujuan terdekat",
        prompt:
          "`plan` membuat rute yang selalu pergi ke tujuan terdekat. Di pelajaran ini semua tujuan ada di satu jalan, dan setiap angka adalah kilometer tempat tujuan itu. `left` berisi tujuan yang belum didatangi, dan `km(a, b)` memberikan jarak antara dua tujuan. Tulis bagian yang memilih: buat variabel `next` berisi tujuan di `left` yang paling dekat dengan `here`. Baris dengan `filter` setelah itu membuat array baru tanpa tujuan tersebut. `Math.abs` mengubah angka di bawah nol jadi angka yang sama di atas nol",
        cases: ["kamu mulai dari 0", "tidak ada tujuan"],
        hints: [
          "Ini mirip mencari harga termurah di daftar. Di sini apa yang harus kamu bandingkan?",
          "Bandingkan jarak setiap tujuan dari here, bukan tujuannya sendiri. Mulai dengan tujuan pertama sebagai yang terdekat sejauh ini",
          "Isi let next dengan left[0]. Telusuri left, dan kalau km(here, stop) < km(here, next), next jadi stop",
        ],
      },
      {
        title: "Perbaiki rute dengan perubahan kecil",
        prompt:
          "Rute dari soal sebelumnya 11, 8, 1, 16, dan panjangnya 26 km. Sekarang perbaiki dengan membalik satu potongan rute setiap kali. Ini namanya 2-opt. Kedua loop menelusuri semua pasangan slot `i` dan `j`, dan `turned` mengembalikan rute baru dengan potongan dari `i` sampai `j` dibalik urutannya. Tulis yang terjadi dengan `other`: kalau lebih pendek dari `route`, pakai yang itu, dan isi `better` dengan true supaya loop luarnya berputar lagi. `lengthOf(start, route)` memberikan panjangnya dalam km",
        cases: [
          "rutenya sudah yang terbaik",
          "satu perubahan belum cukup",
          "berhenti di 23 km, padahal bisa 19 km",
        ],
        hints: [
          "Kamu punya dua rute, route dan other. Kapan kamu mau lanjut dengan other?",
          "lengthOf mengukur rute mulai dari start. Kalau tidak ada perubahan yang membuatnya lebih pendek, better tetap false, dan pencariannya selesai",
          "Kalau lengthOf(start, other) < lengthOf(start, route), route jadi other dan better jadi true",
        ],
      },
      {
        title: "Sejauh apa dari rute terbaik",
        question:
          "Rutemu 52 km. Mencari rute terbaik terlalu lama. Tapi sebuah solver, yaitu program yang dibuat untuk masalah seperti ini, sudah membuktikan tidak ada rute yang lebih pendek dari 50 km. Apa artinya?",
        options: [
          "Ada rute yang tepat 50 km, jadi cari terus",
          "Rutemu yang terbaik",
          "Kamu paling banyak bisa hemat 2 km, jadi boleh berhenti di sini",
        ],
        why: "Rute terbaik ada di antara 50 dan 52 km, jadi rutemu paling banyak kelebihan 2 km, yaitu 4 persen dari 50. Itu tidak berarti rute 50 km benar-benar ada. Dengan angka seperti ini kamu bisa menjelaskan kenapa rutemu sudah cukup bagus: kamu tahu masih bisa lebih baik seberapa banyak",
      },
      {
        title: "Jelaskan kenapa tidak bisa mencoba semua urutan",
        question:
          'Programmu merencanakan 40 tujuan, dan menyebut hasilnya "rute yang cukup bagus". Bosmu menulis: "Aku membayar untuk rute terbaik. Kalau begitu, coba semua urutannya malam ini." Jelaskan kenapa satu malam tidak cukup untuk itu, dan apa yang bisa kamu tawarkan sebagai gantinya.',
        sample:
          "Mencoba semua urutan dari 40 tujuan tidak akan selesai malam ini, bahkan tidak dalam sejuta tahun. Untuk 10 tujuan saja ada sekitar 3,6 juta urutan, dan setiap tujuan tambahan mengalikannya lagi. Yang bisa kulakukan: membuat rute pertama yang selalu pergi ke tujuan terdekat. Lalu programnya membalik potongan-potongan rute itu, selama hasilnya lebih pendek. Itu butuh sekitar satu detik, dan aku bisa menunjukkan seberapa lebih pendek dari rute yang kita pakai sekarang. Kalau memang mau rute terbaik, ada solver yang menemukannya tanpa mencoba semua urutan. Untuk 40 tujuan sering berhasil, tapi untuk seribu jadi susah. Kita lihat dulu masih bisa hemat berapa.",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Rute pengiriman",
    summary: "Rencanakan satu hari untuk kurir sepeda, dan jelaskan pilihanmu",
    blocks: [
      {
        title: "Dodi merencanakan pengirimannya sendiri",
        body: "Dodi mengantar paket di kota pakai sepeda kargo. Selama ini dia menyusun rutenya di kertas setiap pagi.\n\nDia punya peta berupa daftar jalan dengan panjangnya, dan daftar tujuan. Dia mau rute pendek yang melewati semuanya. Tapi ada tujuan yang harus menunggu tujuan lain. Misalnya, dia harus mengambil kunci di satu alamat sebelum bisa mengantar ke alamat berikutnya.\n\nDi checkpoint ini kamu menulis bagian-bagian program perencananya: jarak di peta, dan urutan di mana tidak ada tujuan yang didatangi terlalu cepat. Setelah itu kamu membantunya dengan beberapa pertanyaan lain, dan menjelaskan ke dia kenapa programnya tidak mencoba semua rute.",
      },
      {
        title: "Cari jarak ke setiap tempat",
        prompt:
          "`distances` mengembalikan Map berisi jarak terpendek dalam km dari `start` ke setiap tempat. `roads.get(here)` adalah array berisi jalan, dan masing-masing punya `to` dan `km`. `nearest` mengembalikan tempat terdekat yang belum ada di `done`, atau `null` kalau sudah tidak ada. Tulis yang terjadi dengan tempat `here` waktu dapat giliran",
        cases: ["salah satu jalannya memutar"],
        hints: [
          "Jarak ke here sekarang sudah final. Pastikan nearest tidak memilih tempat ini lagi, atau loop-nya tidak pernah selesai",
          "Untuk setiap jalan dari here, hitung sejauh apa road.to lewat jalan itu. Kapan angka itu lebih baik dari yang ada di far?",
          "Tambahkan here ke done. Untuk setiap jalan, angka barunya far.get(here) + road.km. Simpan untuk road.to kalau far belum punya angkanya, atau angkanya lebih besar",
        ],
      },
      {
        title: "Jangan menghitung jarak dua kali",
        prompt:
          "Program perencananya menanyakan jarak yang sama berkali-kali, padahal `distances` lambat. Di sini itu cuma pengganti yang menerima titik awal, dan menghitung di `asked` berapa kali dipanggil. Tulis isi `kmBetween`: kembalikan jarak terpendek dari `a` ke `b`. Panggil `distances` paling banyak satu kali untuk setiap titik awal, dan simpan hasilnya di `saved`",
        cases: ["itu pertanyaan pertama"],
        hints: [
          "Satu panggilan distances memberimu jarak ke semua tempat, bukan cuma ke b",
          "Jadi apa yang sebaiknya disimpan: satu angka, atau seluruh Map yang dikembalikan distances? Lalu key-nya apa?",
          "Kalau saved belum punya a, simpan distances(a) di situ. Lalu return saved.get(a).get(b)",
        ],
      },
      {
        title: "Susun urutan tujuan yang benar",
        prompt:
          "Setiap tujuan punya `name`, dan `after` berisi tujuan yang harus didatangi duluan. `inOrder` mengembalikan nama-namanya dalam urutan di mana tidak ada tujuan yang terlalu cepat. Bagian pertamanya sudah ada: `waits` berisi berapa tujuan yang masih ditunggu, `frees` berisi tujuan yang menunggunya, dan `ready` berisi yang sudah bisa didatangi. Tulis sisanya. Urutannya sesuai siapa yang siap duluan. Kalau ada tujuan yang saling menunggu dalam lingkaran, kembalikan `stuck`",
        cases: ["dua tujuan saling menunggu", "tidak ada tujuan yang menunggu"],
        hints: [
          "ready adalah queue, dan bisa bertambah selama kamu menelusurinya. Apa yang berubah untuk tujuan lain waktu satu tujuan selesai?",
          "Semua tujuan yang menunggunya sekarang menunggu satu lebih sedikit. Lalu di akhir, dari mana kamu tahu ada tujuan yang tidak pernah siap?",
          "Selama turn < ready.length: ambil ready[turn], tambah turn dengan 1, dan kurangi waits dengan 1 untuk setiap nama di frees. Kalau jadi 0, push nama itu. Kalau di akhir ready lebih pendek dari stops, return stuck",
        ],
      },
      {
        title: "Pilih algoritma untuk setiap pertanyaan",
        question:
          "Dodi masih punya pertanyaan lain soal kerjanya. Mana yang paling cocok untuk masing-masing? Tabel jawaban adalah tabel dari dynamic programming",
        groups: ["Sliding window", "Heap", "Tabel jawaban"],
        items: [
          {
            text: "Tiga jam berturut-turut mana yang paling ramai sepanjang tahun?",
            why: "Tiga jam dan tiga jam berikutnya punya dua jam yang sama, jadi cukup tambah satu jam dan kurangi satu jam",
          },
          {
            text: "Paket mana yang sekarang paling mendesak dari semua yang menunggu, sementara yang baru terus masuk?",
            why: "Setiap kali kamu cuma butuh yang paling mendesak, dan paketnya berubah terus, jadi mengurutkan semuanya berlebihan",
          },
          {
            text: "Dia mengemas 47 stoples dalam kardus penuh isi 1, 9, atau 20. Paling sedikit butuh berapa kardus?",
            why: "Kalau kardus terbesar selalu duluan jadinya 9 kardus, padahal bisa 4. Itu ketemu kalau jumlah stoples yang lebih kecil diselesaikan dulu",
          },
          {
            text: "Pernahkah dia bersepeda lebih dari 30 kilometer dalam 60 menit?",
            why: "Perjalanan baru masuk dan yang lebih lama dari 60 menit keluar, jadi satu total bisa terus diperbarui",
          },
          {
            text: "Sepedanya kuat membawa 80 kilo. Paket mana saja yang kalau digabung bayarannya paling besar?",
            why: "Muatan terbaik untuk 80 kilo adalah satu paket ditambah muatan terbaik untuk sisa kilonya, jadi selesaikan muatan kecil dulu",
          },
          {
            text: "Sejuta paket lewat satu per satu di ban berjalan. Mana 20 yang paling berat?",
            why: "Simpan 20 paket. Kalau ada yang lebih berat, yang paling ringan dari 20 itu harus keluar, jadi itulah yang harus cepat ketemu",
          },
        ],
        hint: "Apa ini soal data yang bersebelahan, soal yang terkecil atau terbesar berulang kali, atau soal kombinasi terbaik?",
      },
      {
        title: "Sebuah jembatan ditutup di tengah hari",
        question:
          "Jam dua sebuah jembatan ditutup, dan kamu menghapus jalan itu dari `roads`. Programnya masih menyuruh Dodi lewat jembatan. Apa yang kamu lupakan?",
        options: [
          "Jarak yang ada di saved dihitung waktu jembatannya masih buka",
          "Pergi ke tujuan terdekat tidak bisa dipakai kalau ada jalan yang ditutup",
          "Algoritma Dijkstra cuma bisa dipakai kalau semua jalan dibuka",
        ],
        why: "`kmBetween` melihat `saved` dulu, dan jarak lama lewat jembatan masih ada di situ. Jawaban yang disimpan cuma benar selama bahan-bahannya tidak berubah. Jadi kosongkan `saved` kalau ada jalan yang berubah. Setelah itu, pertanyaan berikutnya menghitung ulang jaraknya tanpa jembatan",
      },
      {
        title: "Jelaskan program perencanamu ke Dodi",
        question:
          "Hari ini Dodi punya 25 tujuan. Program perencanamu selalu pergi ke tujuan terdekat, lalu membalik potongan-potongan rutenya selama itu membuatnya lebih pendek. Temannya bilang program yang benar mencoba semua urutan. Jelaskan kenapa punyamu tidak begitu, apa yang bisa salah dengan caramu, dan kapan kamu akan mencoba semua urutan.",
        sample:
          "Temanmu benar, programku tidak menjanjikan rute terpendek. Tapi dengan 25 tujuan, tidak ada komputer yang bisa mencoba semua urutan. Untuk 8 tujuan ada sekitar 40.000 urutan, dan setiap tujuan tambahan mengalikan jumlah itu. Dengan 25 tujuan, komputernya akan sibuk lebih lama dari umurmu. Programku selalu pergi ke tujuan terdekat, lalu membalik potongan rutenya selama hasilnya lebih pendek. Itu selesai dalam sekejap, dan biasanya sudah dekat dengan yang terbaik. Tapi bisa saja satu tujuan yang jauh tersisa di akhir, atau programnya mentok di rute yang jadi lebih panjang dengan perubahan kecil apa pun. Kalau mau pasti, ada solver yang menemukan rute terbaik tanpa mencoba semua urutan. Dan di hari yang sepi dengan 7 atau 8 tujuan, aku akan mencoba semuanya saja.",
      },
    ],
  },
}
