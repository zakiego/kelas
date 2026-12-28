import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/machine-learning-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

const MUSHROOMS: [string, string, string] = ["Kancing", "Payung", "Terompet"]

export const advanced: Pick<
  LessonTexts["paths"]["machine-learning"]["lessons"],
  Slug
> = {
  "a-neuron": {
    title: "Sebuah neuron",
    summary: "Jumlahkan yang penting, lalu tekuk hasilnya",
    blocks: [
      {
        title: "Pemungutan suara dengan weight",
        body: "Hari ini kamu berenang atau tidak? Cuaca cerah mendukung, dan pilek menentang lebih keras lagi. Neuron memutuskan seperti itu. Tiap input dikali weight-nya sendiri, semuanya dijumlahkan, lalu ditambah nilai awal. Setelah itu ditekuk, misalnya dengan sigmoid. Jadi filter spam di level Menengah itu sebuah neuron. Di NumPy, `@` mengalikan dan menjumlahkan sekaligus.",
        code: "import numpy as np\n\n# cerah, dan pilek\ntoday = np.array([1, 1])\nweights = np.array([4, -6])\n\nprint(1 * 4 + 1 * -6) # -2\nprint(today @ weights) # -2",
      },
      {
        title: "Satu neuron utuh",
        prompt:
          "Tulis isi `neuron`, supaya dia mengembalikan peluang bahwa kamu berenang: input dengan weight-nya, nilai awalnya, lalu sigmoid",
        cases: ["input-nya ada tiga"],
        hints: [
          "Ada tiga hal yang terjadi berurutan: pemungutan suara, nilai awal, tekukan",
          "Pemungutan suaranya satu @ antara inputs dan weights. Tambahkan start sebelum sigmoid, bukan sesudahnya",
          "Kembalikan sigmoid(inputs @ weights + start)",
        ],
      },
      {
        title: "Seperti di kepalamu",
        question:
          "Namanya diambil dari sel di otak. Apa yang benar-benar sama antara keduanya?",
        options: [
          "Cara kerjanya sama, cuma lebih kecil, jadi jaringan yang cukup besar itu otak",
          "Banyak sinyal masuk, dan bersama-sama mereka menentukan apa yang keluar",
          "Dia belajar seperti otak, dengan memutar weight tiap kali salah",
        ],
        why: "Ide itu dari tahun 1943, dan neuron pertama yang digambar waktu itu cuma bisa menyala atau tidak. Weight yang belajar baru datang belakangan. Sel sungguhan itu hidup, bekerja dengan zat kimia dan waktu, dan cara otak belajar belum sepenuhnya diketahui. Yang ini cuma satu baris hitungan",
      },
      {
        title: "Dua kunci untuk satu brankas",
        prompt:
          "Brankas cuma terbuka kalau kedua kuncinya diputar. Tiap baris dari empat baris itu menunjukkan kunci mana yang diputar, dan `rows @ weights` memberi satu skor untuk tiap baris. Pilih `weights` dan `start`, supaya peluangnya di atas setengah untuk baris terakhir saja",
        axes: ["kunci pertama", "kunci kedua"],
        kinds: ["Tetap tertutup", "Terbuka"],
        hints: [
          "Peluangnya di atas setengah kalau skornya di atas 0. Jadi satu kunci saja harus tetap di bawah 0",
          "Beri kedua kunci weight yang sama. Lalu nilai awalnya harus serendah itu sampai satu weight belum cukup, dan dua cukup",
          "Dengan weight 1 dan 1, satu kunci memberi 1 dan dua kunci memberi 2. Jadi start-nya di antara -1 dan -2",
        ],
      },
      {
        title: "Lampu di tangga",
        prompt:
          "Sebuah lampu punya sakelar di atas dan di bawah tangga. Dia menyala kalau tepat satu sakelar dinaikkan. Tiap baris dari 2.000 baris di `tries` adalah neuron dengan kenop acak: dua weight dan satu nilai awal. Dia bilang menyala kalau skornya di atas 0. Cetak berapa dari empat baris yang benar untuk neuron terbaik",
        cases: ["lampunya butuh kedua sakelar dinaikkan"],
        hints: [
          "Satu neuron setiap kali: buat keempat tebakannya, hitung yang benar, dan ingat jumlah tertinggi",
          "Buka satu baris tries jadi dua weight dan satu nilai awal. Tebakannya sebuah syarat untuk rows @ weights ditambah start",
          "Di dalam loop dengan a, b, start dari tries: guess itu rows @ np.array([a, b]) + start > 0. Simpan max dari best dan np.sum(guess == lamp)",
        ],
      },
      {
        title: "Tidak pernah keempatnya",
        question:
          "Dari 2.000 neuron itu, tidak ada yang benar soal keempatnya. Apa yang bakal menolong?",
        options: [
          "Mencoba sejuta neuron, karena pasti ada satu yang berhasil",
          "Weight yang lebih besar, supaya dia lebih yakin dengan jawabannya",
          "Tidak ada, batas satu neuron selalu satu garis lurus",
        ],
        why: "Dua baris yang lampunya menyala letaknya berseberangan, dan dua yang lain juga. Tidak ada garis lurus yang memisahkan kedua pasangan itu. Weight yang lebih besar cuma membuat peralihan di garisnya lebih tajam",
      },
      {
        title: "Terlalu dingin atau terlalu panas",
        question:
          "Rumah kaca butuh alarm di bawah 10 derajat dan di atas 30. Kamu melatih satu neuron, dan input-nya cuma suhu. Apa yang kamu dapat?",
        options: [
          "Alarm yang berfungsi, karena cuma ada satu input untuk dipelajari",
          "Alarm untuk salah satunya, atau tidak dua-duanya",
          "Alarm yang berfungsi setelah cukup banyak putaran",
        ],
        why: "Dengan satu weight, makin hangat selalu menaikkan peluangnya, atau selalu menurunkannya. Dia tidak bisa turun lalu naik lagi. Jadi dia bisa menangkap malam yang dingin atau siang yang panas. Ini lampu di tangga tadi, dengan satu input",
      },
    ],
  },
  layers: {
    title: "Layer",
    summary: "Lipat dulu soalnya, lalu satu potongan cukup",
    blocks: [
      {
        title: "Lipat dulu, baru potong",
        body: "Satu potongan lurus tidak bisa memisahkan keempat sudut lampu tadi. Tapi lipat dulu kertasnya, supaya kedua sudut yang gelap bertumpuk, dan satu potongan sudah cukup. Layer-lah yang melipat. Isinya beberapa neuron berjajar yang melihat input yang sama. Jawaban mereka masuk ke neuron berikutnya, dan dia tinggal memotong.",
      },
      {
        title: "Dua neuron berjajar",
        prompt:
          "Ada tekukan yang sering dipakai dan lebih sederhana dari sigmoid: yang di bawah 0 jadi 0, dan sisanya tetap. Namanya ReLU, dan `np.maximum(0, scores)` melakukannya. `W` punya satu kolom weight untuk tiap neuron, jadi `X @ W` memberi satu baris untuk tiap baris `X` dan satu kolom untuk tiap neuron. Tulis isi `layer`: skornya, nilai awalnya, lalu ReLU",
        cases: ["neuronnya ada tiga, dengan weight lain"],
        hints: [
          "Ini neuron dari pelajaran lalu dengan tekukan lain. Tanda @ juga bisa untuk satu tabel weight sekaligus",
          "Hitung semua skornya dulu. Tekukannya membungkus semuanya, termasuk starts",
          "Kembalikan np.maximum(0, X @ W + starts)",
        ],
      },
      {
        title: "Potongan terakhir",
        prompt:
          "Layer ini melipat dengan cara lain dari gambarnya: di sini kedua baris yang menyala jatuh di titik yang sama, dan yang gelap ada di kedua sisinya. Pilih `weights` dan `start` untuk neuron terakhir, supaya skornya di atas 0 cuma kalau lampunya menyala. Lalu lihat garis batasnya",
        axes: ["sakelar atas", "sakelar bawah"],
        kinds: ["Mati", "Menyala"],
        hints: [
          "Tinggal tiga titik yang berbeda: [0, 0], [1, 0], dan [2, 1]. Cuma yang tengah yang boleh di atas 0",
          "Weight pertama mengangkat [1, 0] ke atas 0. Yang kedua harus menekan [2, 1] turun lagi, dan dia harus menang dari dua kali weight pertama",
          "Ambil 2 untuk weight pertama dan -1 untuk start. Lalu [2, 1] ada di 3 ditambah weight kedua, jadi buat yang itu -4",
        ],
      },
      {
        title: "Buang tekukannya",
        prompt:
          "Ini dua layer tanpa tekukan di antaranya. Buat satu tabel `C`, supaya `X @ C` hasilnya sama dengan kedua layer itu bersama-sama. Hitung dari `A` dan `B`",
        cases: ["ukuran tabelnya lain"],
        hints: [
          "A dulu, baru B. Tanda apa yang menyambung dua tabel?",
          "Tidak masalah kamu mulai dari X @ A atau dari kedua tabel weight-nya",
          "C itu A @ B, bukan B @ A",
        ],
      },
      {
        title: "Sepuluh layer tanpa tekukan",
        question:
          "Kamu menumpuk sepuluh layer dan lupa tekukannya. Apa yang paling jauh bisa dilakukan jaringan ini?",
        options: [
          "Sama seperti satu potongan lurus",
          "Sepuluh potongan lurus, jadi dia bisa mengurung sesuatu",
          "Bentuk apa pun, cuma belajarnya lebih lambat",
        ],
        why: "Sepuluh tabel berurutan itu sama dengan satu tabel, seperti C yang kamu buat. Jadi ini satu layer dengan kerja sepuluh kali lipat. Tekukannyalah yang membuat layer kedua ada gunanya",
      },
      {
        title: "Mana yang dirilis",
        question:
          "Dua jaringan untuk pekerjaan yang sama. A punya 1 hidden layer: benar 91% di baris latihannya, 90% di baris baru. B punya 12: 100% dan 88%, dan tiap jawabannya makan waktu sepuluh kali lebih lama. Temanmu mau B, karena lebih dalam berarti lebih pintar. Apa jawabmu?",
        options: [
          "Ambil B, 100% itu bukti dia lebih paham",
          "Ambil A, dia lebih bagus di baris baru dan lebih murah",
          "Ambil B dan tambah layer lagi, 88% belum mentok",
        ],
        why: "B menghafal barisnya, dan kamu membayarnya di tiap jawaban. Jaringan yang dalam baru sepadan kalau datanya banyak, dan kalau sesuatu tersusun dari bagian-bagian, seperti wajah di foto. Ini pilihan yang kamu uji di baris baru, seperti kedalaman pohon",
      },
    ],
  },
  "slopes-multiply": {
    title: "Kemiringan saling dikalikan",
    summary: "Seberapa jauh putaran kecil di awal menggeser ujungnya",
    blocks: [
      {
        title: "Tiga roda gigi berjajar",
        body: "Putar roda pertama sekali, dan yang kedua berputar 3 kali. Untuk tiap putaran roda kedua, yang ketiga berputar 2 kali. Jadi satu putaran di awal memberi 3 kali 2, yaitu 6, di ujung. Langkah-langkah dalam kode memperlakukan perubahan kecil dengan cara yang sama: tiap langkah membesarkan atau mengecilkannya, dan kamu mengalikannya. Ini disebut aturan rantai (chain rule).",
      },
      {
        title: "Putar sedikit",
        prompt:
          "`f` melakukan tiga langkah berurutan. Di level Dasar kamu mencari kemiringan dengan memutar kenop naik dan turun. Lakukan hal yang sama dengan putaran kecil `h`: ambil selisih `f` sedikit di atas `x` dan sedikit di bawahnya, lalu bagi dengan jarak antara keduanya",
        cases: ["function-nya lain"],
        hints: [
          "Jalankan sekali sedikit ke kanan, sekali sedikit ke kiri, dan lihat bedanya",
          "f(x + h) dan f(x - h) jaraknya dua kali h",
          "Kembalikan (f(x + h) - f(x - h)) / (2 * h), dengan kedua pasang kurungnya",
        ],
      },
      {
        title: "Empat kemiringan sudah cukup",
        body: "Di 1 kemiringannya 24, dan di 2 jadi 42. Di sinilah roda gigi dan kode berbeda: roda selalu melakukan hal yang sama, sedangkan kemiringan sebuah langkah bisa tergantung kamu ada di mana. Jaringan cuma tersusun dari beberapa macam langkah, dan kemiringan masing-masing bisa kamu lihat di daftar. Kalau tidak percaya, senggol saja.",
        code: "# tambah 5         1, perubahannya lewat begitu saja\n# kali 3           3\n# dikuadratkan     2 kali angka yang masuk\n# max(0, x)        1 di atas 0, dan 0 di bawahnya\n\n# dikuadratkan, di 4: harusnya 8\nprint(round((4.001 ** 2 - 3.999 ** 2) / 0.002, 2)) # 8.0",
      },
      {
        title: "Kalikan ketiganya",
        prompt:
          "Tiga langkah `f`: kali 3, tambah 1, dikuadratkan. Kembalikan kemiringan ketiganya bersama-sama, untuk `x` berapa pun. Baris di bawah punyamu mengeceknya dengan senggolan",
        cases: ["kamu mulai di bawah nol"],
        hints: [
          "Tiga langkah, tiga kemiringan. Cari masing-masing di daftarnya",
          "Kali 3 kemiringannya 3, dan tambah 1 kemiringannya 1. Dikuadratkan itu 2 kali angka yang masuk, dan yang masuk ke sana adalah b",
          "Kembalikan 3 * 1 * 2 * b",
        ],
        needs:
          "Senggolan di sini cuma untuk mengecek. Kalikan kemiringan ketiga langkahnya",
      },
      {
        title: "Tertidur",
        question:
          "Sebuah neuron dapat skor -2, jadi ReLU menjadikannya 0. Kamu memutar salah satu weight-nya sedikit sekali. Apa yang terjadi dengan loss di ujung?",
        options: [
          "Naik sedikit, tiap putaran pasti ada pengaruhnya",
          "Bergeser dua kali lebih cepat, karena skornya -2",
          "Tidak ada, kemiringan langkahnya 0, dan 0 dikali apa pun tetap 0",
        ],
        why: "Skornya jadi -1.99 dan ReLU tetap bilang 0. Di baris lain dia bisa bangun, dan di sana dia belajar. Neuron yang tidur di semua baris tidak pernah belajar lagi, dan orang menyebutnya mati",
      },
      {
        title: "Sepuluh sigmoid berurutan",
        question:
          "Sigmoid paling curam di tengahnya, dan di sana kemiringannya 0.25. Sebuah jaringan punya sepuluh layer dengan sigmoid. Layer terakhir belajar dengan baik, dan yang pertama hampir tidak bergerak. Apa yang kamu coba?",
        options: [
          "Sepuluh layer lagi, supaya yang pertama lebih terbantu",
          "Tekukan lain, yang kemiringannya 1 di mana pun dia bangun",
          "Learning rate sejuta kali lebih besar, untuk semua layer",
        ],
        why: "0.25 dikali dirinya sendiri sepuluh kali itu sekitar satu per sejuta, jadi hampir tidak ada yang sampai ke depan. Learning rate sebesar itu bakal meledakkan layer terakhir, yang kemiringannya normal. Ini alasan besar kenapa ReLU menggantikan sigmoid di dalam jaringan",
      },
      {
        title: "Dua jalan ke ujung",
        prompt:
          "Di sini `x` masuk dua kali: `a = 2 * x`, `b = 3 * x + 1`, lalu `a * b`. Putar `a`, dan ujungnya bergeser `b` kali lipat. Putar `b`, dan ujungnya bergeser `a` kali lipat. Ikuti tiap jalan dari `x` sampai ujung, lalu jumlahkan yang sampai",
        cases: ["kamu mulai di -1"],
        hints: [
          "Di sepanjang satu jalan kamu mengalikan. Antar jalan kamu menjumlahkan",
          "Jalan pertama lewat a: kali 2, lalu kali b. Yang kedua lewat b",
          "Kembalikan 2 * b + 3 * a",
        ],
        needs:
          "Senggolan di sini cuma untuk mengecek. Ikuti sendiri kedua jalannya",
      },
    ],
  },
  "whose-fault": {
    title: "Salah siapa",
    summary: "Jalan mundur dari kesalahan ke tiap kenop",
    blocks: [
      {
        title: "Mundur di jalan yang sama",
        body: "Tebakannya terlalu rendah. Kenop mana yang harus diputar, dan seberapa jauh? Mulai dari ujung, karena di sana kamu tahu seberapa salahnya. Jalan mundur, dan kalikan dengan kemiringan tiap langkah yang kamu lewati. Yang sampai di sebuah kenop adalah kemiringannya sendiri, bagiannya dari kesalahan itu. Ini disebut backpropagation. Sekali jalan sudah cukup untuk semua kenop.",
      },
      {
        title: "Maju dulu",
        prompt:
          "Jaringan terkecil yang ada: `x` dikali `w1`, lalu ReLU, lalu dikali `w2`. Hitung `hidden` dan `guess`, lalu `loss`, selisihnya dikuadratkan",
        cases: ["weight pertamanya di bawah nol"],
        hints: [
          "Satu baris untuk tiap nama, dan masing-masing memakai yang sebelumnya",
          "ReLU untuk satu angka itu max(0, ...). Dia membungkus x kali w1",
          "hidden itu max(0, w1 * x), guess itu w2 * hidden, loss itu (guess - real) ** 2",
        ],
      },
      {
        title: "Kenop terakhir",
        prompt:
          "Sekarang jalan mundur. `back` adalah kemiringan langkah terakhir: seberapa jauh loss bergeser kalau tebakannya bergeser. Hitung `slope_w2`, seberapa jauh loss bergeser kalau kamu memutar `w2`. Baris berikutnya membandingkannya dengan senggolan",
        cases: ["tebakannya terlalu tinggi"],
        hints: [
          "Di antara kenop dan tebakannya ada satu langkah: sesuatu dikali w2",
          "Kalau w2 kamu putar, tebakannya bergeser sebesar angka yang dikalikan dengannya. Setelah itu baru back",
          "slope_w2 itu back * hidden",
        ],
      },
      {
        title: "Terus ke yang pertama",
        prompt:
          "`w1` letaknya lebih ke belakang. Dari `back` kamu melewati tiga langkah: kali `w2`, ReLU-nya, dan kali `x`. Hitung `slope_w1`. Syarat seperti `(hidden > 0)` dihitung 1 atau 0 kalau kamu mengalikannya",
        cases: ["neuron hidden-nya tertidur", "tebakannya terlalu tinggi"],
        hints: [
          "Tiga kemiringan lagi untuk dikalikan. Semuanya sudah kamu tahu",
          "Kali w2 kemiringannya w2. ReLU 1 kalau bangun dan 0 kalau tidur. Dan kenopnya sendiri dikali x",
          "slope_w1 itu back * w2 * (hidden > 0) * x",
        ],
      },
      {
        title: "Apa yang jalan waktu mundur",
        question:
          "Ada yang bilang: untuk melatih jaringan kamu butuh jaringan kedua, yang mencari kesalahan yang pertama. Apa yang sebenarnya terjadi waktu jalan mundur?",
        options: [
          "Weight yang sama dipakai sekali lagi, dari ujung ke awal",
          "Jaringan kedua melihat kesalahannya dan bilang kenop mana yang salah",
          "Tiap kenop diputar sedikit secara acak, dan putaran yang membantu disimpan",
        ],
        why: "Kamu tadi mengalikan dengan w2 milik jaringan itu sendiri. Tidak ada yang menebak dan tidak ada yang acak. Ini aturan rantai, dikerjakan dengan urutan yang praktis",
      },
      {
        title: "Harga sebuah senggolan",
        question:
          "Di checkpoint kamu bakal melatih jaringan dengan 1.210 kenop. Menyenggol butuh menjalankan jaringannya dua kali untuk tiap kenop. Berapa biaya satu langkah menuruni bukit?",
        options: [
          "2.420 kali jalan dengan senggolan, dan 1.210 dengan backpropagation",
          "Sama saja, backpropagation cuma lebih pendek ditulis",
          "2.420 kali jalan dengan senggolan, dan beberapa dengan backpropagation",
        ],
        why: "Sekali maju dan sekali mundur memberi semua 1.210 kemiringan, dan itu tetap berlaku untuk semiliar kenop. Senggolan masih berguna: coba di beberapa kenop, dan kamu tahu apakah jalan mundurmu benar",
      },
    ],
  },
  "a-whole-layer": {
    title: "Satu layer sekaligus",
    summary: "Jalan mundur yang sama, dengan tabel",
    blocks: [
      {
        title: "Rebahkan tabelnya",
        body: "Layer sungguhan punya tabel weight dan menerima banyak baris sekaligus. Jalan mundurnya tetap sama, cuma dengan `@` di antara tabel. Aturannya satu: dua angka di tengah harus sama. Jadi (3, 2) @ (2, 1) bisa, dan hasilnya (3, 1). Waktu mundur, tabelnya sering harus direbahkan dulu. `.T` melakukannya: baris jadi kolom.",
      },
      {
        title: "Tabel terakhir",
        prompt:
          "Dengan satu angka, kemiringannya `back * hidden`. Sekarang `hidden` punya satu baris untuk tiap baris data, ada 3, dan satu kolom untuk tiap neuron, ada 2. `back` punya 1 kolom. Hitung `slope_W2`. Masing-masing dari 2 angkanya menjumlahkan `back * hidden` dari semua baris, dan bentuk kemiringan sebuah tabel selalu sama dengan bentuk tabel itu. Di sini `W2` itu (2, 1)",
        cases: ["angkanya lain"],
        hints: [
          "Kalikan di tempat yang sama lalu jumlahkan: itulah yang dilakukan @. Sekarang lihat bentuknya",
          "hidden itu (3, 2) dan back itu (3, 1). Dua angka di tengah sebuah @ harus sama, jadi salah satu tabelnya harus direbahkan",
          "slope_W2 itu hidden.T @ back",
        ],
      },
      {
        title: "Satu tabel lebih ke belakang",
        prompt:
          "Kirim dulu kesalahannya lewat `W2` ke neuron hidden, dan cuma ke yang sedang bangun: `back_hidden`. Bentuknya sama dengan `hidden`. `@` dan `*` jalan dari kiri ke kanan, jadi taruh pengecekan bangunnya paling belakang. Lalu hitung `slope_W1` dari situ, seperti tabel yang terakhir tadi. Baris di bawah menyenggol keenam kenopnya dan membandingkan",
        cases: ["baris dan weight-nya lain"],
        hints: [
          "Ini back * w2 * (hidden > 0) * x lagi. Biarkan bentuknya memberi tahu mana yang harus direbahkan",
          "back itu (5, 1) dan W2 itu (3, 1), dan kamu mau (5, 3). Untuk bagian terakhir, yang masuk ke W1 adalah X",
          "back_hidden itu back @ W2.T * (hidden > 0), dan slope_W1 itu X.T @ back_hidden",
        ],
      },
      {
        title: "Kapan roti mengembang",
        prompt:
          "Kami mengarang 80 roti. Rotinya mengembang kalau adonannya tidak terlalu hangat, dingin, basah, atau kering, jadi satu garis tidak cukup. Jalan mundurnya sudah ada, dan untuk ya atau tidak dia mulai dari peluang dikurangi jawaban aslinya, seperti di soal spam. Selesaikan putarannya: geser `W1`, `start1`, `W2`, dan `start2` melawan kemiringannya, dikali `rate`. Kemiringan sebuah nilai awal adalah yang sampai di sana, dijumlahkan dari semua baris, seperti `back.sum(axis=0)`. Di akhir dia mencetak bagian yang benar, lalu loss-nya",
        cases: ["putarannya cuma 20", "weight awalnya lain"],
        axes: ["seberapa hangat", "seberapa basah"],
        kinds: ["Tetap bantat", "Mengembang"],
        hints: [
          "Empat kenop, empat kemiringan, dan tiap kenop melawan kemiringannya sendiri",
          "Kemiringan sebuah tabel itu yang masuk ke sana, direbahkan, @ yang datang dari belakang. Untuk W2 itu hidden dan back, untuk W1 itu X dan back_hidden",
          "W2 dikurangi rate * hidden.T @ back dan start2 dikurangi rate * back.sum(axis=0). Lakukan yang sama untuk W1 dan start1, dengan X dan back_hidden",
        ],
      },
      {
        title: "Berapa banyak neuron",
        question:
          "Kami melatih toko roti ini dengan ukuran lain, masing-masing 20 kali karena awalnya acak, dan mengambil hasil yang di tengah. Bilang bantat ke semua roti baru sudah benar 74%. Dengan 4 neuron, sekitar 1 dari 8 latihan mentok di dekat angka itu. Ukuran mana yang kamu ambil?",
        code: "neuron hidden      1    4   16   64\nroti latihan     78%  94%  96%  97%\nroti baru        74%  88%  89%  89%",
        options: [
          "64, karena dia yang terbaik di roti latihan",
          "16, karena lebih dari itu tidak membantu roti baru, dan 4 bisa mentok",
          "1, karena yang paling sederhana selalu paling aman",
        ],
        why: "Satu neuron tidak lebih baik dari selalu bilang bantat. Beberapa neuron tambahan membuat hasilnya tidak terlalu tergantung keberuntungan. Tapi 64 cuma menghafal lebih banyak roti latihannya, dan lebih besar berarti lebih banyak waktu dan memori di tiap jawaban",
      },
      {
        title: "Semuanya sama",
        question:
          "Seseorang mulai melatih dengan semua weight di 0.5, bukan acak. Setelah 400 putaran, keempat kolom W1 masih persis sama. Kenapa?",
        options: [
          "0.5 terlalu besar, dengan 0.1 mereka bakal menjauh satu sama lain",
          "400 putaran terlalu sedikit untuk empat neuron",
          "Awalnya sama, jadi di tiap putaran kemiringannya juga sama",
        ],
        why: "Empat salinan mengerjakan tugas satu neuron, dan tidak ada di hitungannya yang membedakan mereka. Kalau semuanya mulai dari 0 lebih parah lagi: ReLU tertidur, dan tabelnya tidak pernah bergerak sama sekali. Awal yang acak membuat mereka berbeda, dan itu sebabnya melatih dua kali memberi dua jaringan yang sedikit berbeda",
      },
      {
        title: "Dia belajar, tapi pengecekannya gagal",
        question:
          "Loss-mu turun dengan bagus. Lalu kamu menyenggol beberapa kenop W1, dan kemiringanmu meleset: 0.031 padahal senggolannya bilang 0.017. Apa yang kamu lakukan?",
        options: [
          "Mencari kesalahannya di jalan mundur",
          "Tidak apa-apa, karena loss yang turun berarti kemiringannya pasti benar",
          "Percaya rumusnya, senggolan cuma perkiraan",
        ],
        why: "Kemiringan yang salah masih bisa kira-kira mengarah ke bawah, jadi dia tetap belajar, cuma lebih buruk, dan tidak ada error yang memberitahumu. Senggolan memang tidak persis, tapi melesetnya tipis sekali, bukan separuhnya",
      },
    ],
  },
  "many-choices": {
    title: "Banyak pilihan",
    summary: "Ubah tiga skor jadi tiga peluang",
    blocks: [
      {
        title: "Membagi satu kue",
        body: "Kancing, payung, atau terompet: ini jamur yang mana? Sekarang jaringannya berakhir di tiga neuron, jadi ada tiga skor. Softmax mengubahnya jadi peluang. `np.exp` menjadikan tiap skor angka di atas 0, lalu masing-masing dapat bagiannya dari total, seperti irisan satu kue. Skor tertinggi dapat irisan terbesar, dan semua irisan bersama-sama selalu satu kue utuh.",
      },
      {
        title: "Potong kuenya",
        prompt:
          "Tulis isi `softmax`, supaya dia mengembalikan satu peluang untuk tiap skor",
        cases: ["skornya empat, dan semuanya di bawah nol"],
        hints: [
          "Dua gerakan: jadikan semuanya positif, lalu bagi sesuai besarnya",
          "Simpan np.exp dari skornya di variabel, karena kamu butuh dua kali",
          "parts itu np.exp(scores). Kembalikan parts / parts.sum()",
        ],
      },
      {
        title: "Semuanya tambah lima",
        question:
          "Skornya tadi 2, 1, dan 0. Sekarang 7, 6, dan 5. Apa yang terjadi dengan peluangnya?",
        options: [
          "Tidak berubah sama sekali, yang dihitung cuma selisih antar skor",
          "Ketiganya naik, karena ketiga skornya naik",
          "Yang pertama makin dekat ke 1, karena 7 itu besar",
        ],
        why: "Menambah 5 membuat tiap bagian 148 kali lebih besar, dan totalnya juga jadi 148 kali lebih besar. Bagian masing-masing tetap sama. Jadi di dalam softmax, satu skor sendirian tidak berarti apa-apa",
      },
      {
        title: "Tagihan untuk tiga pilihan",
        prompt:
          "`kind` memberi tahu tiap baris sebenarnya jamur yang mana: 0, 1, atau 2. Seperti di soal spam, tagihannya minus log dari peluang yang didapat jawaban aslinya. `chances[np.arange(3), kind]` mengambil dari tiap baris kolom jenisnya sendiri. Cetak rata-rata tagihannya, dibulatkan 2 desimal. Ini disebut cross-entropy",
        cases: ["dia yakin tapi salah soal yang terakhir"],
        hints: [
          "Di tiap baris cuma satu peluang yang penting: peluang untuk jenis yang sebenarnya",
          "Ambil dulu ketiga peluang itu. Setelah itu tagihannya sama seperti di filter spam",
          "Cetak round(np.mean(-np.log(chances[np.arange(3), kind])), 2)",
        ],
      },
      {
        title: "Belajar tiga jamur",
        prompt:
          "`X` berisi topi dan batang dari 36 jamur dalam sentimeter, dan `kind` jenisnya. Kemiringan di skornya sependek soal spam: peluangnya dikurangi yang seharusnya. `right` berisi 1 di kolom jenis aslinya dan 0 di kolom lain. Hitung `back`, dibagi jumlah barisnya, lalu geser `W` dan `starts` dengan learning rate 0.1",
        cases: ["putarannya cuma 10", "putarannya cuma 100"],
        axes: ["topi dalam cm", "batang dalam cm"],
        kinds: MUSHROOMS,
        hints: [
          "Ini jalan mundur dari pelajaran lalu, dan panjangnya cuma satu langkah",
          "back itu (chances - right) / len(X). Yang masuk ke W adalah X, jadi kemiringannya X.T @ back",
          "W dikurangi 0.1 * X.T @ back, dan starts dikurangi 0.1 * back.sum(axis=0)",
        ],
      },
      {
        title: "Sama di PyTorch",
        body: "Kebanyakan orang membuat jaringan dengan PyTorch. Kamu menuliskan layer-nya, dan `backward` mengerjakan seluruh jalan mundurnya, dengan aturan rantai yang sama. Ingat satu hal: cross-entropy-nya mau skor, karena dia melakukan softmax sendiri. Kalau softmax-nya dua kali, tidak ada error, cuma jaringan yang belajarnya lebih buruk.",
        code: "import torch\nfrom torch import nn\n\nmodel = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 3))\nscores = model(torch.tensor(X, dtype=torch.float32))\nloss = nn.CrossEntropyLoss()(scores, torch.tensor(kind))\nloss.backward()\n\nprint(scores.shape) # torch.Size([36, 3])\n# PyTorch menyimpan tabel ini rebah: satu baris untuk tiap neuron\nprint(model[0].weight.grad.shape) # torch.Size([8, 2])",
      },
      {
        title: "Itu sepatu",
        question:
          "Seorang anak menaruh sepatu di bawah kamera, lebar 28 dan tinggi 10. Model jamur yang baru kamu latih bilang payung, dengan peluang 1.00. Kenapa dia seyakin itu?",
        options: [
          "Dia menemukan ciri jamur payung, kalau tidak pasti dia bilang 0.33 untuk semuanya",
          "Softmax-nya salah hitung, untuk sepatu harusnya dia memberi tiga nol",
          "Dia harus membagi seluruh kuenya, dan sejauh ini satu skor unggul jauh",
        ],
        why: "Dia cuma bisa bilang mana dari ketiganya yang paling cocok, bukan bahwa tidak ada yang cocok. Skornya membesar bersama angka yang masuk, dan 28 itu jauh di luar semua yang dia pelajari, jadi satu skor meninggalkan yang lain. Peluang tinggi bukan janji, apalagi untuk sesuatu yang baru",
      },
    ],
  },
  "a-few-at-a-time": {
    title: "Sedikit demi sedikit",
    summary: "Banyak langkah kasar mengalahkan sedikit langkah sempurna",
    blocks: [
      {
        title: "Sesendok, bukan sepanci",
        body: "Untuk tahu kuahnya kurang garam atau tidak, kamu tidak perlu menghabiskan sepanci. Sesendok cukup. Latihan juga bisa begitu: hitung kemiringannya dari beberapa baris, melangkah, lalu ambil beberapa berikutnya. Segenggam baris seperti itu disebut batch, dan sekali melewati semua baris disebut epoch. Satu sendok bisa meleset. Tapi banyak langkah kasar membawamu sampai lebih cepat.",
      },
      {
        title: "Bagikan",
        prompt:
          "`order` berisi nomor 10 baris, sudah dikocok. Cetak dalam batch berisi `size`, satu batch per baris, untuk `order` sepanjang apa pun. Batch terakhir boleh lebih kecil. `range(0, 10, 4)` menghitung 0, 4, 8",
        cases: ["ada 12 baris, dengan batch berisi 5"],
        hints: [
          "Kamu butuh tempat-tempat di mana batch dimulai, dan dari tiap tempat sepotong",
          "range(0, len(order), size) memberi tempat-tempatnya. Potongan yang melewati ujung berhenti begitu saja di sana",
          "Di dalam for at in range(0, len(order), size), cetak order[at:at + size]",
        ],
      },
      {
        title: "Balapan dengan roti yang sama",
        prompt:
          "Ini toko roti tadi lagi. `model.step(picked)` menerima nomor beberapa baris, misalnya sepotong dari `order`, lalu melangkah sekali dengan kemiringan dari baris itu saja. `model.loss()` memberi loss untuk ke-80 rotinya. Selesaikan `train`: melangkah dengan tiap batch, dan di akhir tiap epoch tambahkan sepasang nilai ke `curve`: epoch-nya dan loss-nya. Kedua latihan melihat tiap roti sama seringnya",
        axes: ["epoch", "loss"],
        kinds: ["80 sekaligus", "8 setiap kali"],
        hints: [
          "Satu baris ada di dalam loop yang dalam, dan satu setelahnya, tapi masih di tiap epoch",
          "Batch-nya sepotong dari order, seperti di langkah tadi. Spasi di depannya menentukan seberapa sering sebuah baris jalan",
          "Di loop yang dalam: model.step(order[at:at + size]). Mundur satu tingkat: curve.append([epoch, model.loss()])",
        ],
      },
      {
        title: "Kenapa dia di depan",
        question:
          "Kedua latihan melihat tiap roti 12 kali. Tapi yang 8 setiap kali berakhir di 0.25 dan yang sekaligus di 0.42. Kenapa?",
        options: [
          "Kemiringannya lebih tepat, karena 8 roti lebih gampang dari 80",
          "Dia melangkah 120 kali, dan yang satunya cuma 12",
          "Dia menghafal rotinya, satu batch demi satu batch",
        ],
        why: "Tiap langkahnya lebih kasar, bukan lebih baik. Tapi dari kerja yang sama dia dapat sepuluh langkah. Bukitnya tidak minta arah yang sempurna, cukup kira-kira ke bawah",
      },
      {
        title: "Kadang naik",
        question:
          "Ini loss dari batch demi batch. Temanmu mau berhenti, karena angkanya sebentar-sebentar naik. Apa yang kamu lihat?",
        code: "0.69  0.55  0.61  0.48  0.52  0.41  0.47  0.36  0.40  0.31",
        options: [
          "Ada yang salah di kemiringannya, loss tidak boleh pernah naik",
          "Overfitting, dia sudah memburuk di baris baru",
          "Kurva yang normal, tiap batch sedikit berbeda dan dia memang turun",
        ],
        why: "Satu batch kebetulan lebih susah dari yang lain. Lihat seluruh garisnya, atau ambil rata-rata sepuluh terakhir. Dan overfitting cuma kelihatan di baris yang tidak dia pelajari",
      },
      {
        title: "Kurva ini butuh apa",
        question: "Seseorang menunjukkan sebuah kurva. Apa saranmu untuknya?",
        groups: ["Perkecil langkah", "Berhenti dini", "Teruskan saja"],
        items: [
          {
            text: "Loss-nya melompat ke 40, lalu 9.000, lalu Python mencetak nan",
            why: "Tiap langkah melompati lembah dan mendarat lebih tinggi di seberangnya, seperti jalan yang meledak di level Dasar",
          },
          {
            text: "Di baris baru loss-nya paling rendah di epoch 12, dan sekarang epoch 40",
            why: "Sejak itu dia cuma membaik di baris yang sudah dia kenal. Jaringan terbaiknya yang 28 epoch lalu",
          },
          {
            text: "Zigzag, tapi tiap epoch berakhir sedikit lebih rendah, di baris baru juga",
            why: "Zigzagnya datang dari batch-nya. Yang dihitung, baris baru masih membaik",
          },
          {
            text: "Selama 30 epoch dia memantul antara 0.8 dan 2.1, dan tidak pernah di bawah itu",
            why: "Tiap langkah terbawa melewati dasarnya, atau batch-nya terus mendorongnya ke sana kemari. Bergerak lebih hati-hati membantu untuk keduanya",
          },
          {
            text: "Loss latihannya hampir 0, dan di baris baru sudah lama naik",
            why: "Selisih itu tanda menghafal. Epoch tambahan cuma melebarkannya",
          },
          {
            text: "Setelah 3 epoch kedua kurvanya masih turun cepat, dan berdampingan",
            why: "Belum ada yang mendatar, dan belum ada selisih antara baris yang dia kenal dan yang baru",
          },
        ],
        hint: "Apakah masih turun di baris baru? Kalau tidak, dia melompat-lompat, atau pelan-pelan memburuk setelah awal yang bagus?",
      },
      {
        title: "Berapa isi satu batch",
        question:
          "Hari ini kamu mau mencoba 20 ide di satu komputer. Kamu sudah mengukur lamanya satu kali latihan, dan ketiganya berakhir sama bagusnya. Ukuran mana yang kamu pilih?",
        code: "batch         1 baris   64 baris   4.096 baris\nsekali jalan  50 menit   4 menit      22 menit",
        options: [
          "64 baris, karena dengan itu ke-20 idenya selesai dalam satu sore",
          "1 baris, karena langkahnya paling banyak",
          "4.096 baris, karena kemiringannya paling tepat",
        ],
        why: "Kalau satu baris setiap kali, sebagian besar komputernya menganggur. Batch yang besar sekali cuma dapat sedikit dari tiap kali melihat datanya. Yang terbaik tergantung mesin dan datanya, jadi orang mengukurnya, seperti kamu",
      },
    ],
  },
  "the-world-moves": {
    title: "Dunia bergerak",
    summary: "Sadari saat model sudah tua, dan tahu kapan bertindak",
    blocks: [
      {
        title: "Tidak ada yang rusak, tapi salah",
        body: "Robotnya belajar berapa es krim yang laku di sebuah gerobak: makin panas, makin banyak. Berbulan-bulan hasilnya bagus. Lalu datang gerobak kedua di lapangan itu, dan hari panas cuma menjual separuhnya. Tidak ada kode yang berubah, dan tidak ada error. Dunianya bergerak, dan modelnya diam di tempat. Itu disebut drift. Angka di pelajaran ini karangan.",
      },
      {
        title: "Bulan demi bulan",
        prompt:
          "Satu angka untuk setahun menyembunyikan kapan mulainya. Untuk tiap bulan, cetak bulannya dan bagian tebakan yang benar, dibulatkan 2 desimal. `np.unique(month)` memberi tiap bulan satu kali",
        cases: ["bulannya dua yang lain, dan tidak urut"],
        hints: [
          "Ini akurasi, tapi tiap kali cuma untuk sebagian barisnya",
          "Syarat seperti month == m menyisakan baris dari satu bulan. Pakai untuk tebakannya dan untuk jawaban aslinya",
          "Di dalam loop dengan m dari np.unique(month), cetak m dan np.mean(guess[month == m] == real[month == m]), dibulatkan",
        ],
      },
      {
        title: "Jawabannya datang setahun lagi",
        question:
          "Sebuah model menebak apakah pinjaman bakal dilunasi, dan kamu baru tahu setelah setahun. Apa yang bisa kamu lihat minggu ini untuk tahu ada yang bergerak?",
        options: [
          "Tidak ada, kamu harus menunggu jawaban aslinya",
          "Akurasi di test set yang lama, sekali lagi",
          "Apa yang masuk dan seberapa sering dia bilang ya, dibanding setahun lalu",
        ],
        why: "Test set yang lama tidak pernah berubah, jadi tiap minggu katanya sama. Kalau tiba-tiba jauh lebih banyak mahasiswa yang mendaftar, atau yang dijawab ya jadi dua kali lipat, ada yang bergerak. Itu belum bukti modelnya salah, tapi kamu jadi tahu harus melihat ke mana",
      },
      {
        title: "Seberapa jauh bergesernya",
        prompt:
          "Apakah hampir 7 derajat lebih panas itu banyak? Tergantung biasanya naik turunnya seberapa. `np.std` memberi angka itu: kira-kira seberapa jauh sebuah nilai biasanya dari rata-ratanya. Tulis isi `moved`: seberapa jauh rata-rata `new` di atas rata-rata `old`, dihitung dalam std dari `old`",
        cases: ["ini soal penghasilan, dan angkanya turun"],
        hints: [
          "Pertama seberapa jauh kedua rata-rata itu, lalu dalam ukuran yang normal",
          "Kurungnya membungkus selisihnya. Dan std-nya dari angka lama, karena itulah yang memberi tahu apa yang normal",
          "Kembalikan (np.mean(new) - np.mean(old)) / np.std(old)",
        ],
      },
      {
        title: "Apa yang bergeser",
        question:
          "Kadang yang masuk jadi lain. Kadang yang masuk sama saja, tapi artinya sudah lain. Yang ini termasuk mana?",
        groups: ["Input-nya lain", "Artinya lain"],
        items: [
          {
            text: "Aplikasi jamur dilatih di Jawa, dan sekarang dipakai orang di Norwegia",
            why: "Jamur dari Jawa tetap jamur yang itu juga. Aplikasinya cuma dapat foto yang hampir tidak pernah dia lihat",
          },
          {
            text: "Panasnya sama persis, tapi gerobak es krim kedua mengambil separuh pembeli",
            why: "Cuaca yang masuk ke modelnya sama seperti dulu. Jawaban yang cocok untuk itu sekarang lebih rendah",
          },
          {
            text: "Sebuah klinik membeli kamera baru, dan semua fotonya sedikit lebih gelap",
            why: "Kulit sehat tetap kulit sehat. Tapi angka di tiap foto lebih rendah dari waktu latihan",
          },
          {
            text: 'Email bilang "invoice terlampir". Dulu itu hampir selalu aman. Sekarang penipu juga mengirimnya',
            why: "Kata demi kata emailnya sama, dan sekarang orang yang mengirimnya kemungkinan besar lain",
          },
          {
            text: "Sejak pabriknya tutup, orang dengan pekerjaan dan penghasilan yang sama lebih jarang melunasi pinjaman",
            why: "Orang yang sama dengan data yang sama sekarang hasilnya lain. Hubungan di antara keduanya yang berubah",
          },
        ],
        hint: "Ambil satu dari dulu dan satu dari sekarang yang kelihatan sama untuk modelnya. Apakah jawaban yang benar masih sama?",
      },
      {
        title: "Satu minggu yang jelek",
        question:
          "Tiap minggu kamu mengecek 60 tebakan dengan tangan. Biasanya 90% benar. Ini sebulan terakhir, dan melatih ulang makan waktu kerja seminggu. Apa yang kamu lakukan?",
        code: "minggu 1   92%\nminggu 2   90%\nminggu 3   85%\nminggu 4   92%",
        options: [
          "Latih ulang sekarang, 85% jelas terlalu rendah",
          "Belum apa-apa, dengan 60 tebakan saja minggu seperti itu sering cuma kebetulan",
          "Berhenti mengecek, angkanya naik lagi sendiri",
        ],
        why: "Dengan 60 tebakan, naik turun 5 poin gampang terjadi karena keberuntungan, seperti koin di Tiga tumpukan. Sepakati batasnya sebelum melihat, misalnya dua minggu berturut-turut di bawah 84%, atau cek lebih dari 60. Kalau batasnya terlalu ketat, kamu kerja sia-sia. Kalau terlalu longgar, pelanggan yang duluan tahu",
      },
      {
        title: "Dua angka untuk toko roti",
        question:
          'Sebuah jaringan toko roti memakai model untuk menebak tiap malam berapa roti yang laku di tiap toko besok. Pemiliknya bilang: "Di tes dia benar, jadi sudah beres." Jelaskan kenapa itu belum cukup, dua angka apa yang kamu pasang di layar kantor, dan kapan seseorang harus bertindak',
        sample:
          "Tesnya melihat hari-hari yang sudah lewat. Kalau ada toko roti lain buka di sebelah, hari Selasa yang sama jadi lebih sepi, dan modelnya tidak tahu dan tidak protes. Jadi aku mau memasang dua hal. Pertama, berapa roti melesetnya di tiap toko, karena malamnya kita tahu berapa yang benar-benar laku. Kedua, seberapa beda input minggu ini dari minggu-minggu yang dia pelajari, misalnya jumlah pelanggan atau cuacanya. Satu hari yang jelek tidak berarti apa-apa. Tapi kalau sebuah toko meleset lebih dari 15% selama lima hari berturut-turut, seseorang menelepon tokonya untuk mencari tahu apa yang berubah, lalu kita latih ulang dengan minggu-minggu terbaru.",
      },
    ],
  },
  "who-it-fails": {
    title: "Siapa yang dirugikan",
    summary: "Lihat kesalahannya per kelompok, lalu pilih apa yang adil",
    blocks: [
      {
        title: "Salinan masa lalu yang bagus sekali",
        body: "Bertahun-tahun sebuah bank menolak hampir semua orang dari sisi sungai kota itu. Lalu sebuah robot belajar dari buku-bukunya. Dia belajar siapa yang ditolak, bukan siapa yang bakal melunasi. Jadi dia terus menolak, cuma lebih cepat, dan sekarang kelihatannya seperti matematika. Data lama menyimpan ketidakadilan lama. Kota ini dan semua angkanya karangan.",
      },
      {
        title: "Sama seringnya benar, salahnya beda",
        prompt:
          "Di `town.py` semua orang dapat pinjaman, jadi kita tahu siapa yang melunasi. Bank sungguhan tidak pernah melihat itu untuk orang yang dia tolak. Sebuah model bilang ya mulai peluang 0.6. Untuk tiap sisi, cetak akurasinya, lalu bagian dari orang yang melunasi yang bakal ditolak. Bulatkan keduanya 2 desimal",
        cases: ["bank bilang ya mulai 0.5"],
        hints: [
          "Dua pertanyaan soal tiap sisi. Yang kedua cuma soal orang yang melunasi",
          "Simpan side == s di variabel. Untuk pertanyaan kedua kamu juga butuh paid == 1, dengan & di antara kedua syarat",
          "Akurasinya np.mean(yes[here] == paid[here]). Dengan good sebagai here & (paid == 1), angka kedua itu 1 - yes[good].mean()",
        ],
      },
      {
        title: "Buang kolomnya",
        prompt:
          "Bank menghapus kolom sisi kota, lalu menyebut modelnya adil. Di tabelnya masih ada bus yang dinaiki tiap orang. Jalur 1 sampai 4 berhenti di sisi bukit, dan 5 sampai 8 di sisi sungai. Tebak sisinya dari `bus` saja, dan cetak seberapa sering itu benar, dibulatkan 2 desimal",
        cases: ["kamu cuma melihat 300 orang di tengah tabel"],
        hints: [
          "Sisi sungai itu angka 1. Untuk bus yang mana kamu menebak itu?",
          "Syarat untuk bus memberi True atau False untuk tiap orang, dan itu bisa dibandingkan dengan side",
          "Cetak np.mean((bus >= 5) == side), dibulatkan",
        ],
      },
      {
        title: "Apakah sekarang adil",
        question:
          "Jadi kolomnya sudah hilang, dan jalur busnya membocorkan sisinya 9 dari 10 kali. Apa hasil dari menghapus kolom itu?",
        options: [
          "Dia masih bisa membedakan kedua sisi, dan sekarang itu lebih susah dicek",
          "Modelnya jadi adil, karena dia tidak bisa lagi tahu pasti sisinya",
          "Modelnya jadi adil, tapi bayarannya akurasi yang lebih rendah",
        ],
        why: "Alamat, toko, dan nama juga membocorkan orang dengan cara itu, dan model menangkapnya tanpa disuruh. Untuk mengukur siapa yang dirugikan, kamu perlu tahu siapa masuk kelompok mana. Jadi jangan buang kolomnya: simpan terpisah, paling tidak untuk mengecek",
      },
      {
        title: "Betulkan satu, yang lain bergeser",
        prompt:
          "Di sisi sungai lebih sedikit orang yang sanggup melunasi, karena banjir mengambil pekerjaan mereka. Sekarang beri mereka batas sendiri: 0.6 untuk sisi bukit dan 0.45 untuk sisi sungai. Artinya sisinya ikut menentukan, dengan sengaja dan terang-terangan. Untuk tiap sisi cetak tiga angka, dibulatkan 2 desimal: bagian yang dijawab ya, bagian dari mereka yang melunasi, dan bagian dari orang yang melunasi yang ditolak",
        cases: ["kedua sisi punya batas yang sama, 0.6"],
        hints: [
          "Ketiganya sudah kamu kenal: sebuah bagian, precision, dan yang kurang dari recall",
          "yes.mean() itu bagiannya. Lalu real[yes] orang yang dijawab ya, dan yes[real == 1] jawaban untuk orang yang melunasi",
          "Cetak yes.mean(), real[yes].mean(), dan 1 - yes[real == 1].mean(), masing-masing dengan round",
        ],
      },
      {
        title: "Ketiganya sekaligus",
        question:
          "Adil bisa berarti tiga hal: yang dijawab ya sama banyaknya di kedua sisi, jawaban ya sama artinya di kedua sisi, atau orang yang bakal melunasi sama seringnya ditolak. Satu batas membuat yang kedua kira-kira sama. Dua batas mendekatkan dua yang lain, dan merusak yang itu. Bank mau ketiganya. Apa jawabmu?",
        code: "          ya   lunas  baik,\n                      ditolak\nsatu batas\n  bukit   62%  77%    28%\n  sungai  34%  74%    50%\ndua batas\n  bukit   62%  77%    28%\n  sungai  58%  65%    25%",
        options: [
          "Latih lebih lama, model yang cukup bagus bakal sampai ke sana",
          "Pasti ada batas yang bisa, kamu cuma perlu mencarinya",
          "Di sini itu tidak bisa, jadi kalian harus memilih apa arti adil",
        ],
        why: "Ketiganya saling terkait. Kalau di satu sisi lebih sedikit orang yang melunasi, paling tidak satu di antaranya harus berbeda, apa pun model dan batasnya. Di tahun 2016 dua kelompok peneliti membuktikan hal yang hampir sama soal kedua macam kesalahan. Jadi ini bukan bug untuk diperbaiki. Orang yang harus memilih, dan mempertanggungjawabkannya",
      },
      {
        title: "Pilih, dan bilang siapa yang menanggung",
        question:
          "Bank memintamu memutuskan: satu batas 0.6 untuk semua orang, atau 0.6 untuk sisi bukit dan 0.45 untuk sisi sungai. Pakai angka dari langkah-langkah terakhir. Bilang mana yang kamu pilih, apa yang jadi beres, dan siapa yang menanggungnya. Tidak ada satu jawaban yang benar, tapi ada alasan yang lemah",
        sample:
          "Aku pilih dua batas. Dengan satu batas, separuh orang dari sisi sungai yang sebenarnya bakal melunasi malah ditolak, dan di sisi bukit 28%. Mereka menanggung banjir, bukan sesuatu yang mereka perbuat. Dengan 0.45 jadinya hampir sama: 25% dibanding 28%. Ini tidak gratis. Dari orang sisi sungai yang dijawab ya, yang melunasi 65%, bukan 74%, jadi lebih banyak pinjaman bank yang tidak kembali, dan sebagian orang berakhir dengan utang yang tidak sanggup mereka bayar. Selain itu, orang dengan peluang 0.5 dijawab ya di satu sisi dan tidak di sisi lain, dan kita harus bisa menjelaskan itu. Dan di banyak tempat, aturan yang berbeda untuk tiap kelompok itu tidak boleh, jadi seorang ahli hukum harus melihatnya dulu. Setelah itu aku bakal memberi tahu orang soal aturannya, menyisihkan uang untuk itu, dan melihat ketiga angka ini lagi tiap beberapa bulan.",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Membaca angka",
    summary: "Perbaiki jaringan kecil yang tidak mau belajar",
    blocks: [
      {
        title: "Kartu perpustakaan lama milik Rina",
        body: "Rina punya ribuan kartu perpustakaan dengan nomor yang ditulis tangan, dan dia mau memasukkannya ke komputer. Tiap angka dipindai jadi 8 kali 8 kotak, dan tiap kotak itu sebuah angka: seberapa banyak tintanya. Seorang teman membuat jaringan dengan 64 input, 16 neuron hidden, dan 10 output. Jawabannya selalu angka yang sama untuk tiap gambar. Buat yang bisa membaca.",
      },
      {
        title: "64 angka masuk",
        prompt:
          "Tiap gambar itu 64 angka dari 0 sampai 16, seperti yang ini. Semuanya sudah dibagi 16, dan 200 yang terakhir disisihkan untuk diuji. Tulis isi `network`: neuron hidden dengan ReLU, lalu dari situ peluang kesepuluh angkanya dengan `softmax`. Kembalikan keduanya. Baris terakhir itu loss sebelum belajar apa pun, dan 2.3 itu harga dari asal menebak",
        cases: ["weight-nya lebih besar, dan nilai awalnya bukan 0"],
        hints: [
          "Dua layer berurutan. Yang pertama berakhir dengan tekukan, dan yang kedua dengan peluang",
          "Skor sebuah layer itu yang masuk @ tabelnya, ditambah nilai awalnya. np.maximum(0, ...) membungkus skor pertama, dan softmax yang kedua",
          "hidden itu np.maximum(0, X @ W1 + start1). Kembalikan hidden, softmax(hidden @ W2 + start2)",
        ],
      },
      {
        title: "Jalan mundurnya salah",
        prompt:
          "Begini cara si teman jalan mundur, dan menyenggol beberapa kenop menunjukkan kemiringannya meleset. Ada dua hal yang kurang. Tulis lagi keempat barisnya, seperti seharusnya: `back`, `back_hidden`, `slope_W1`, dan `slope_W2`. Loss-nya rata-rata dari semua baris",
        hints: [
          "Lewati langkahnya dari ujung ke awal, dan di masing-masing tanyakan berapa kemiringannya",
          "Satu langkah itu rata-rata dari 300 baris, dan satu lagi ReLU-nya. Dua-duanya tidak ada di baris si teman",
          "back harus dibagi len(X_train), dan back_hidden dikali (hidden > 0). Dua baris terakhir sudah benar",
        ],
      },
      {
        title: "Dia masih bilang 8 ke semuanya",
        prompt:
          "Kemiringannya sekarang benar, dan ada di `step(picked)`. Dia menerima nomor beberapa baris, lalu melangkah sekali dengan baris itu saja. Tapi si teman mulai dengan `np.zeros((64, 16))` dan `np.zeros((16, 10))`, dan di sana tidak ada yang bisa jadi berbeda. Buat `W1` dan `W2` yang lebih baik dengan `rng.normal(0, 0.1, shape)`. Lalu latih 20 epoch, dalam batch berisi 20, dengan urutan baru tiap kali",
        hints: [
          "Ada dua hal: awal yang tiap neuronnya berbeda, dan loop dengan batch",
          "Di tiap epoch, rng.permutation(300) memberi urutan baru. Lalu lewati dalam potongan berisi 20, dan berikan tiap potongan ke step",
          "Setelah W1 dan W2: for epoch in range(20), order = rng.permutation(300), dan di dalam for at in range(0, 300, 20), step(order[at:at + 20])",
        ],
      },
      {
        title: "Angka mana yang gagal dia baca",
        prompt:
          "Dia membaca 92% kartu di test set. Rina mau tahu angka mana yang hasilnya paling jelek di sini. Untuk tiap angka dari 0 sampai 9, hitung berapa bagian kartu dengan angka itu yang dia baca dengan benar. Cetak angka yang bagiannya paling rendah, lalu bagian itu, dibulatkan 2 desimal",
        cases: ["weight awalnya lain"],
        hints: [
          "Ini kesalahan per kelompok lagi, dan sekarang kelompoknya ada sepuluh",
          "guess[y_test == d] itu jawaban untuk semua kartu berisi d. Seberapa sering jawabannya d?",
          "Buat list berisi np.mean(guess[y_test == d] == d) for d in range(10). np.argmin memberi angkanya",
        ],
      },
      {
        title: "Alat pindai lain",
        prompt:
          "Perpustakaan kedua mengirim hasil pindaiannya. Alatnya menaruh tiap angka satu kotak lebih ke kanan, dan itu `X_moved`. Untuk `X_test` lalu untuk `X_moved`, cetak dua angka yang dibulatkan 2 desimal: bagian yang benar, dan rata-rata peluang tertinggi di tiap baris, jadi seberapa yakin dia",
        cases: ["alatnya menaruhnya satu kotak lebih ke kiri"],
        hints: [
          "Dua pertanyaan yang sama soal dua tabel",
          "network(rows)[1] punya sepuluh peluang untuk tiap baris. argmax memberi tahu angka mana yang menang, dan max setinggi apa peluangnya, keduanya dengan axis=1",
          "Di dalam loop untuk [X_test, X_moved], cetak np.mean(chances.argmax(axis=1) == y_test) dan chances.max(axis=1).mean(), keduanya dibulatkan",
        ],
      },
      {
        title: "Bisakah dia mengerjakan semua kartu",
        question:
          'Rina menulis: "92%! Dan untuk kebanyakan kartu dia lebih dari 90% yakin. Malam ini kusuruh dia membaca semua perpustakaan." Jawab dia dengan yang kamu lihat: cuma 9 dari 13 angka delapan yang benar, dan 44% untuk pindaian yang bergeser, padahal rata-rata dia masih 75% yakin. Beri tahu kapan dia bisa dipercaya, kapan tidak, dan apa yang harus dilakukan dengan kartu baru',
        sample:
          "Jangan malam ini. Angka 92% itu untuk kartu dari alat pindaimu sendiri. Waktu tiap angka bergeser satu kotak ke kanan, dia cuma benar 44%, dan dia masih 75% yakin. Dia selalu membagi 100% ke sepuluh angka, juga kalau gambarnya tidak mirip apa pun yang dia kenal, jadi satu jawaban yang yakin tidak membuktikan apa-apa. Untuk tiap perpustakaan baru, baca dulu 200 kartu sendiri lalu bandingkan. Kalau jauh di bawah 92%, kita latih lagi dengan kartu dari alat itu juga. Di perpustakaanmu sendiri kamu bisa mulai, tapi awasi angka delapannya: cuma 9 dari 13 yang benar. Itu terlalu sedikit untuk memastikan, jadi ayo kita cek 100 lagi. Lalu suruh orang melihat tiap kartu yang dia ragukan, ditambah beberapa yang dia yakini tiap minggu. Kalau rata-rata dia jadi kurang yakin, ada yang berubah.",
      },
    ],
  },
}
