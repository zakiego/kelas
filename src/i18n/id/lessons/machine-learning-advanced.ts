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
    summary:
      "Kalikan input dengan weight, jumlahkan, lalu ubah hasilnya jadi jawaban",
    blocks: [
      {
        title: "Neuron menjumlahkan input yang diberi weight",
        body: "Neuron adalah hitungan kecil yang membuat satu angka dari beberapa angka. Misalnya hasilnya peluang bahwa kamu pergi berenang. Input-nya dua, dengan 1 untuk ya dan 0 untuk tidak: apakah cuacanya cerah, dan apakah kamu pilek?\n\nSetiap input dikalikan dengan weight-nya sendiri. Weight cuaca cerah 4, jadi skornya naik. Weight pilek -6, jadi skornya turun, dan lebih banyak. Semuanya dijumlahkan, ditambah bias, yang di kode ini namanya `start`.\n\nLalu activation function mengubah skornya jadi jawaban. Di sini itu sigmoid, jadi filter spam di level Menengah adalah satu neuron. Di NumPy, `@` yang mengalikan dan menjumlahkan: 1 × 4 + 1 × -6 = -2.",
        code: "import numpy as np\n\n# cerah, dan pilek\ntoday = np.array([1, 1])\nweights = np.array([4, -6])\n\nprint(1 * 4 + 1 * -6) # -2\nprint(today @ weights) # -2",
      },
      {
        title: "Tulis satu neuron utuh",
        prompt:
          "Tulis isi `neuron`: function ini menerima input-nya, dan mengembalikan peluang bahwa kamu pergi berenang. Skornya dihitung dari input, `weights`, dan `start`, lalu sigmoid mengubahnya jadi peluang",
        cases: ["input-nya ada tiga"],
        hints: [
          "Ada tiga bagian yang berurutan: jumlah input yang diberi weight, bias, dan sigmoid",
          "Satu @ antara inputs dan weights memberi jumlahnya. Tambahkan start sebelum sigmoid, bukan setelahnya",
          "Skornya inputs @ weights + start. Berikan itu ke sigmoid, lalu return hasilnya",
        ],
      },
      {
        title: "Kesamaan neuron dengan sel otak",
        question:
          "Hitungan ini dinamai dari sel di otak. Apa yang benar-benar sama di antara keduanya?",
        options: [
          "Cara kerjanya sama, jadi jaringan yang cukup besar adalah otak",
          "Banyak sinyal yang masuk, dan bersama-sama menentukan apa yang keluar",
          "Cara belajarnya sama, dengan mengubah weight setiap kali salah",
        ],
        why: "Idenya dari tahun 1943. Neuron yang digambar waktu itu cuma bisa memberi ya atau tidak, dan weight yang belajar baru datang belakangan. Sel otak itu hidup, bekerja dengan zat kimia dan waktu, dan cara otak belajar belum sepenuhnya diketahui. Neuron di kodemu cuma satu baris hitungan",
      },
      {
        title: "Brankas yang butuh dua kunci",
        prompt:
          "Sebuah brankas cuma terbuka kalau kedua kuncinya diputar. Setiap baris dari empat baris di `rows` menunjukkan kunci mana yang diputar, dengan 1 untuk ya, dan `rows @ weights` memberi satu skor untuk setiap baris. Pilih `weights` dan `start`, supaya peluangnya di atas setengah untuk baris terakhir, dan tidak untuk baris lain",
        axes: ["kunci pertama", "kunci kedua"],
        kinds: ["Tetap tertutup", "Terbuka"],
        hints: [
          "Peluangnya di atas setengah kalau skornya di atas 0. Jadi kalau cuma satu kunci yang diputar, skornya harus tetap di bawah 0",
          "Beri kedua kunci weight yang sama. Nilai start-nya di bawah nol, serendah itu sampai satu weight belum bisa membawa skornya ke atas 0, tapi dua bisa",
          "Dengan weight 1 dan 1, satu kunci menambah 1 dan dua kunci menambah 2. Berapa yang harus dikurangkan, supaya 1 belum cukup dan 2 cukup?",
        ],
      },
      {
        title: "Coba 2.000 neuron untuk lampu dengan dua sakelar",
        prompt:
          "Lampu di tangga punya satu sakelar di atas dan satu di bawah. Lampunya menyala kalau tepat satu sakelar dinaikkan. Setiap baris dari 2.000 baris di `tries` adalah neuron dengan nilai acak: dua weight dan satu start. Sebuah neuron bilang lampunya menyala kalau skornya di atas 0. Cetak berapa dari empat baris di `rows` yang benar untuk neuron terbaik",
        cases: ["lampunya cuma menyala kalau kedua sakelar dinaikkan"],
        hints: [
          "Ambil satu neuron setiap kali. Buat keempat tebakannya, hitung yang benar, dan ingat jumlah tertinggi sejauh ini",
          "Setiap baris di tries berisi tiga nilai: dua weight dan satu start. Tebakannya adalah sebuah syarat: apakah skor barisnya di atas 0?",
          "Dengan for a, b, start in tries, tebakannya adalah rows @ np.array([a, b]) + start > 0. np.sum(guess == lamp) menghitung yang benar, dan max menyimpan yang lebih tinggi dari dua jumlah",
        ],
      },
      {
        title: "Kenapa tidak ada neuron yang benar di keempat baris",
        question:
          "Dari 2.000 neuron itu, tidak ada yang benar di keempat baris lampunya. Apa yang bisa membantu?",
        options: [
          "Mencoba sejuta neuron, karena pasti ada satu yang benar",
          "Weight yang lebih besar, supaya neuronnya lebih yakin dengan jawabannya",
          "Tidak ada, karena batas satu neuron selalu satu garis lurus",
        ],
        why: "Taruh keempat baris itu di grafik, dengan satu sakelar di setiap sumbu. Letaknya di sudut-sudut persegi. Dua baris yang lampunya menyala ada di sudut yang berseberangan, dan dua yang mati juga. Tidak ada garis lurus yang menaruh pasangan yang satu di satu sisi dan pasangan yang lain di sisi satunya. Weight yang lebih besar cuma membuat peluangnya berubah lebih cepat di dekat garis",
      },
      {
        title: "Satu neuron sebagai alarm terlalu dingin dan terlalu panas",
        question:
          "Sebuah rumah kaca butuh alarm kalau suhunya di bawah 10 derajat, dan juga kalau di atas 30. Kamu melatih satu neuron, dengan suhu sebagai satu-satunya input. Apa yang kamu dapat?",
        options: [
          "Alarm yang berfungsi, karena cuma ada satu input untuk dipelajari",
          "Alarm untuk salah satunya, atau tidak dua-duanya",
          "Alarm yang berfungsi, asal putaran training-nya cukup banyak",
        ],
        why: "Input-nya satu, jadi weight-nya juga satu. Kalau weight-nya di atas 0, suhu yang lebih tinggi selalu memberi peluang yang lebih tinggi. Kalau di bawah 0, suhu yang lebih tinggi selalu memberi peluang yang lebih rendah. Alarm ini butuh peluang tinggi di kedua ujung dan rendah di tengah, dan satu neuron tidak bisa begitu. Masalahnya sama dengan lampu tadi",
      },
    ],
  },
  layers: {
    title: "Hidden layer",
    summary:
      "Sambungkan beberapa neuron, supaya bersama-sama bisa lebih dari satu garis lurus",
    blocks: [
      {
        title: "Hidden layer memberi input baru ke neuron berikutnya",
        body: "Satu neuron cuma bisa membuat satu batas lurus, dan untuk lampu dengan dua sakelar itu tidak cukup. Solusinya hidden layer: beberapa neuron berjajar yang menerima input yang sama. Hasil dari neuron-neuron ini masuk ke neuron berikutnya.\n\nJadi neuron terakhir tidak melihat sakelarnya sendiri. Yang dilihatnya adalah angka-angka buatan hidden layer. Di angka-angka itu, letak keempat barisnya bisa berbeda, dan di sana satu batas lurus bisa cukup.\n\nDi gambar ini, sudut-sudut kainnya adalah keempat baris itu, dan talinya adalah batas dari neuron terakhir. Melipat kain adalah kerja hidden layer: kedua lampu yang mati jadi berdekatan.",
      },
      {
        title: "Tulis satu layer neuron",
        prompt:
          "Activation function yang banyak dipakai di hidden layer lebih sederhana dari sigmoid. Namanya ReLU: angka di bawah 0 jadi 0, dan angka lain tetap sama. `np.maximum(0, scores)` melakukan itu. `W` punya satu kolom weight untuk setiap neuron, jadi `X @ W` memberi satu baris untuk setiap baris `X`, dan satu kolom untuk setiap neuron. Tulis isi `layer`: function ini mengembalikan skor yang sudah ditambah `starts`, setelah ReLU",
        cases: ["neuronnya ada tiga, dengan weight lain"],
        hints: [
          "Ini neuron dari pelajaran sebelumnya, dengan ReLU sebagai pengganti sigmoid. @ juga bisa dipakai untuk satu tabel weight",
          "Hitung dulu semua skornya, termasuk starts. ReLU paling akhir, jadi membungkus semuanya",
          "Skornya X @ W + starts. Return np.maximum dengan 0 dan skor itu",
        ],
      },
      {
        title: "Pilih weight untuk neuron terakhir",
        prompt:
          "`hidden` berisi hasil dari hidden layer untuk keempat baris lampu. Layer ini memindahkan barisnya dengan cara lain dari gambarnya: dua baris yang lampunya menyala jatuh di tempat yang sama, dan dua yang mati ada di kedua sisinya.\n\nPilih `weights` dan `start` untuk neuron terakhir, supaya skornya di atas 0 cuma kalau lampunya menyala. Lalu lihat batasnya di grafik",
        axes: ["sakelar atas", "sakelar bawah"],
        kinds: ["Mati", "Menyala"],
        hints: [
          "Keempat baris itu sekarang cuma ada di tiga tempat: [0, 0], [1, 0], dan [2, 1]. Cuma [1, 0] yang boleh dapat skor di atas 0",
          "Weight pertama harus membawa [1, 0] ke atas 0. Untuk [2, 1], weight itu dihitung dua kali, jadi weight kedua harus cukup jauh di bawah 0 untuk menurunkannya lagi",
          "Ambil 2 untuk weight pertama dan -1 untuk start. Lalu skor [2, 1] adalah 3 ditambah weight kedua, dan hasilnya harus di bawah 0",
        ],
      },
      {
        title: "Jadikan dua layer tanpa ReLU satu layer",
        prompt:
          "Di sini `X` melewati dua layer, pertama dengan weight di `A`, lalu dengan weight di `B`. Di antaranya tidak ada activation function. Buat satu tabel `C` dari `A` dan `B`, supaya `X @ C` memberi hasil yang sama dengan kedua layer itu bersama-sama",
        cases: ["ukuran tabelnya lain"],
        hints: [
          "Kedua layer itu X @ A, lalu hasilnya @ B. Bagaimana cara menggabungkan A dan B lebih dulu?",
          "Dengan @, tidak masalah pasangan mana yang dihitung dulu, asal urutannya tetap: (X @ A) @ B sama dengan X @ (A @ B)",
          "C adalah hasil dari A dan B dengan satu @. A harus di depan, karena X melewati A lebih dulu",
        ],
      },
      {
        title: "Sepuluh layer tanpa activation function",
        question:
          "Kamu menyusun sepuluh layer dan lupa activation function di antaranya. Apa yang paling jauh bisa dilakukan jaringan ini?",
        options: [
          "Sama dengan satu layer, jadi satu batas lurus",
          "Sepuluh batas lurus, jadi bisa mengelilingi sebuah daerah",
          "Bentuk apa pun, tapi belajarnya lebih lambat",
        ],
        why: "Dua tabel berurutan sama dengan satu tabel, seperti `C` yang kamu buat. Dengan cara yang sama, sepuluh tabel juga sama dengan satu. Jadi jaringan ini butuh kerja sepuluh kali lipat, tapi tidak bisa lebih dari satu layer. Activation function di antara dua layer-lah yang membuat layer kedua berguna",
      },
      {
        title: "Jaringan kecil atau yang dalam",
        table: {
          caption: "Perbandingan kedua jaringan",
          head: ["Yang diukur", "Jaringan A", "Jaringan B"],
          rows: [
            ["Jumlah hidden layer", "1", "12"],
            ["Benar di training set", "91%", "100%"],
            ["Benar di baris baru", "90%", "88%"],
            ["Waktu untuk satu jawaban", "1 ms", "10 ms"],
          ],
        },
        question:
          "Dua jaringan dilatih untuk pekerjaan yang sama. Rekan kerjamu mau memakai B, karena jaringan yang lebih dalam lebih pintar. Apa jawabmu?",
        options: [
          "Pakai B, karena 100% menunjukkan bahwa B lebih paham",
          "Pakai A, karena lebih bagus di baris baru dan lebih cepat",
          "Pakai B dengan lebih banyak layer lagi, karena 88% masih bisa naik",
        ],
        why: "B benar di semua baris training tapi lebih buruk di baris baru, jadi B overfitting. Setiap jawabannya juga butuh waktu sepuluh kali lebih lama. Layer yang lebih banyak membantu kalau datanya banyak, dan kalau sesuatu tersusun dari bagian-bagian, seperti wajah di foto. Berapa yang dibutuhkan adalah pilihan yang kamu uji di baris baru, seperti kedalaman pohon",
      },
    ],
  },
  "slopes-multiply": {
    title: "Chain rule",
    summary: "Hitung bagaimana perubahan kecil di awal mengubah ujungnya",
    blocks: [
      {
        title: "Untuk langkah yang berurutan, kemiringannya dikalikan",
        body: "Sebuah jaringan melakukan banyak langkah berurutan. Untuk melatihnya, kamu perlu tahu seberapa jauh ujungnya berubah kalau sesuatu di awal berubah sedikit.\n\nRoda gigi di gambar ini menunjukkan caranya. Kalau roda besar berputar sekali, roda tengah berputar 3 kali. Untuk setiap putaran roda tengah, roda kecil berputar 2 kali. Jadi satu putaran roda besar menghasilkan 3 × 2 = 6 putaran roda kecil.\n\nLangkah-langkah di kode juga begitu. Kemiringan sebuah langkah menunjukkan sebuah perubahan kecil jadi berapa kali lipat di langkah itu. Untuk kemiringan semua langkah bersama-sama, kalikan kemiringan setiap langkahnya. Ini disebut chain rule, atau aturan rantai.",
      },
      {
        title: "Ukur kemiringan dengan perubahan kecil",
        prompt:
          "`f` melakukan tiga langkah berurutan. `nudge` mengembalikan kemiringan sebuah function di `x`, diukur seperti di level Dasar, tapi dengan perubahan kecil `h` sebagai ganti 1. Tulis sisanya: ambil selisih antara `f` sedikit di atas `x` dan `f` sedikit di bawahnya, lalu bagi dengan jarak kedua tempat itu",
        cases: ["function-nya lain"],
        hints: [
          "Panggil f dua kali: sekali sedikit di atas x, dan sekali sedikit di bawahnya",
          "Kedua tempat itu x + h dan x - h. Berapa jarak dari yang satu ke yang lain?",
          "Kurangi f(x + h) dengan f(x - h), lalu bagi dengan 2 * h. Selisihnya dan 2 * h sama-sama butuh tanda kurung",
        ],
      },
      {
        title: "Kemiringan langkah-langkah di sebuah jaringan",
        body: "Kamu mengukur kemiringan 24 di 1, dan 42 di 2. Jadi kemiringannya bisa bergantung pada angka yang masuk. Roda gigi berbeda, karena kelipatannya selalu sama.\n\nSebuah jaringan cuma tersusun dari beberapa jenis langkah, dan setiap jenis punya aturan untuk kemiringannya. Kode di bawah berisi empat di antaranya. Tambah 5 kemiringannya 1, karena perubahannya lewat begitu saja. Kali 3 kemiringannya 3. Kuadrat kemiringannya 2 kali angka yang masuk. `max(0, x)`, jadi ReLU, kemiringannya 1 di atas 0 dan 0 di bawahnya.\n\nBaris terakhir mengukur kemiringan kuadrat di 4. Menurut aturannya 2 × 4 = 8, dan hasilnya memang itu.",
        code: "# tambah 5         1, perubahannya lewat begitu saja\n# kali 3           3\n# dikuadratkan     2 kali angka yang masuk\n# max(0, x)        1 di atas 0, dan 0 di bawahnya\n\n# dikuadratkan, di 4: harusnya 8\nprint(round((4.001 ** 2 - 3.999 ** 2) / 0.002, 2)) # 8.0",
      },
      {
        title: "Kalikan kemiringan tiga langkah",
        prompt:
          "`f` melakukan tiga langkah ini: kali 3, tambah 1, dikuadratkan. Tulis sisa `slope`: kembalikan kemiringan ketiga langkah itu bersama-sama, untuk `x` berapa pun. Pakai chain rule, jangan diukur. Kode di bawah punyamu mencetak kemiringanmu di sebelah hasil pengukuran",
        cases: ["x di bawah nol"],
        hints: [
          "Ada tiga langkah, jadi ada tiga kemiringan yang dikalikan. Aturan untuk setiap jenis langkah ada di teks sebelum ini",
          "Kali 3 kemiringannya 3, dan tambah 1 kemiringannya 1. Untuk kuadrat, kamu butuh angka yang masuk ke langkah itu. Variabel yang mana itu?",
          "Yang masuk ke langkah kuadrat adalah b, jadi kemiringannya 2 * b. Kalikan dengan dua kemiringan lainnya",
        ],
        needs:
          "nudge di sini cuma untuk mengecek jawabanmu. Kalikan sendiri kemiringan ketiga langkahnya",
      },
      {
        title: "Neuron dengan skor di bawah 0",
        question:
          "Sebuah neuron dapat skor -2, jadi ReLU mengubahnya jadi 0. Sekarang salah satu weight-nya berubah sedikit sekali. Apa yang terjadi pada loss di ujung jaringan?",
        options: [
          "Naik sedikit, karena setiap perubahan pasti ada pengaruhnya",
          "Berubah dua kali lebih cepat, karena skornya -2",
          "Tidak ada, karena kemiringan ReLU di sana 0",
        ],
        why: "Skornya jadi kira-kira -1,99, dan ReLU tetap mengubahnya jadi 0. Dengan chain rule, satu kemiringan 0 membuat seluruh hasil kalinya 0. Jadi di baris ini weight-nya tidak belajar. Di baris lain skornya bisa di atas 0, dan di sana weight-nya belajar. Neuron yang skornya di bawah 0 di semua baris berhenti belajar, dan disebut neuron mati",
      },
      {
        title: "Sepuluh sigmoid berurutan",
        question:
          "Kemiringan sigmoid paling besar 0,25, di tengah kurvanya. Sebuah jaringan punya sepuluh layer, dan masing-masing berakhir dengan sigmoid. Layer terakhir belajar dengan baik, tapi yang pertama hampir tidak berubah. Apa yang kamu coba?",
        options: [
          "Sepuluh layer lagi, untuk membantu layer pertama",
          "Activation function yang kemiringannya 1 untuk setiap skor di atas 0",
          "Learning rate yang sejuta kali lebih besar, untuk semua layer",
        ],
        why: "Dalam perjalanan kembali ke layer pertama, kamu mengalikan dengan 0,25 atau kurang untuk masing-masing dari sepuluh sigmoid. Hasilnya sekitar satu per sejuta, jadi hampir tidak ada yang tersisa. Learning rate yang sejuta kali lebih besar jauh terlalu besar untuk layer terakhir, yang kemiringannya normal. Masalah ini disebut vanishing gradient, dan itu alasan besar kenapa ReLU menggantikan sigmoid di dalam jaringan",
      },
      {
        title: "Jumlahkan kemiringan kalau x dipakai dua kali",
        prompt:
          "Di `g`, `x` dipakai dua kali: di `a = 2 * x` dan di `b = 3 * x + 1`. Hasilnya `a * b`. Kalau `a` berubah sedikit, hasilnya berubah `b` kali lipatnya. Kalau `b` berubah sedikit, hasilnya berubah `a` kali lipatnya. Jadi perubahan `x` sampai ke hasilnya lewat dua jalan.\n\nTulis sisa `slope`: hitung kemiringan di setiap jalan, lalu kembalikan jumlah keduanya",
        cases: ["x adalah -1"],
        hints: [
          "Di sepanjang satu jalan, kemiringannya dikalikan. Lalu hasil dari kedua jalan dijumlahkan",
          "Jalan lewat a punya dua kemiringan: dari x ke a itu 2, dan dari a ke hasilnya itu b. Lakukan yang sama untuk jalan lewat b",
          "Jalan lewat a memberi 2 * b. Di b, x dikalikan 3, dan dari b ke hasilnya kemiringannya a",
        ],
        needs:
          "nudge di sini cuma untuk mengecek jawabanmu. Hitung sendiri kedua jalannya",
      },
    ],
  },
  "whose-fault": {
    title: "Backpropagation",
    summary: "Mundur melewati jaringan untuk mencari kemiringan setiap weight",
    blocks: [
      {
        title: "Backpropagation mencari kemiringan setiap weight",
        body: "Untuk melatih jaringan, kamu butuh kemiringan loss untuk setiap weight. Backpropagation mencari semuanya, dengan chain rule.\n\nPertama, jaringan membuat tebakan, dari awal sampai ujung. Itu namanya forward pass. Lalu kamu mundur dari ujung, dan itu namanya backward pass. Mulainya dari kemiringan loss, dan di setiap langkah kamu mengalikan dengan kemiringan langkah itu. Waktu sampai di sebuah weight, kamu dapat kemiringannya, lalu lanjut ke weight sebelumnya.\n\nDi gambar ini, setiap robot mengalikan dengan kenopnya, jadi dengan sebuah weight. Tebakannya 3 dan seharusnya 5, jadi catatannya mulai dari 2 × -2 = -4. Kemiringan sebuah weight adalah catatan itu dikali angka yang masuk ke robotnya.",
      },
      {
        title: "Hitung forward pass-nya",
        prompt:
          "Ini jaringan terkecil yang punya hidden neuron. `x` dikali `w1` lalu melewati ReLU: itu `hidden`. Lalu `hidden` dikali `w2`: itu `guess`. Hitung keduanya, dan juga `loss`, yaitu selisih yang dikuadratkan",
        cases: ["weight pertamanya di bawah nol"],
        hints: [
          "Tulis satu baris untuk setiap nama dari ketiganya, dan setiap baris memakai yang sebelumnya",
          "Untuk satu angka, ReLU itu max(0, ...). Di dalam kurungnya ada x dikali w1",
          "hidden itu max(0, w1 * x) dan guess itu w2 * hidden. Selisihnya guess - real, dan ** 2 mengkuadratkannya",
        ],
      },
      {
        title: "Cari kemiringan untuk weight terakhir",
        prompt:
          "Sekarang mundur dari ujung. `back` sudah ada: isinya seberapa jauh loss berubah kalau tebakannya berubah. Hitung `slope_w2`: seberapa jauh loss berubah kalau `w2` berubah. Kode di bawah punyamu juga mencetak kemiringan yang diukur, jadi kamu bisa membandingkan",
        cases: ["tebakannya terlalu tinggi"],
        hints: [
          "Di antara w2 dan tebakannya cuma ada satu langkah: guess itu w2 dikali hidden",
          "Kali 3 kemiringannya 3. Jadi kalau sesuatu dikali hidden, berapa kemiringan langkah itu?",
          "Kalikan kemiringan langkah itu, hidden, dengan kemiringan yang datang dari ujung",
        ],
      },
      {
        title: "Cari kemiringan untuk weight pertama",
        prompt:
          "`w1` lebih jauh dari ujung. Waktu mundur dari tebakannya, kamu melewati tiga langkah lagi: kali `w2`, ReLU, dan kali `x`. Hitung `slope_w1`, mulai dari `back`. Di dalam perkalian, syarat seperti `(hidden > 0)` dihitung 1 kalau benar, dan 0 kalau tidak",
        cases: [
          "skor hidden neuron-nya di bawah 0",
          "tebakannya terlalu tinggi",
        ],
        hints: [
          "Ada tiga kemiringan lagi yang harus dikalikan, dan kamu sudah tahu aturan untuk masing-masing",
          "Kemiringan dari kali w2 adalah w2. Kemiringan ReLU itu 1 kalau hidden di atas 0, dan 0 kalau tidak. Langkah terakhir mengalikan w1 dengan x",
          "Mulai dengan back * w2 * (hidden > 0). Yang kurang cuma kemiringan langkah terakhir",
        ],
      },
      {
        title: "Apa yang terjadi di backward pass",
        question:
          'Ada yang bilang: "Untuk melatih jaringan, kamu butuh jaringan kedua yang mencari kesalahan jaringan pertama." Apa yang sebenarnya terjadi di backward pass?',
        options: [
          "Weight jaringan itu sendiri dipakai lagi, dari ujung ke awal",
          "Jaringan kedua melihat kesalahannya dan bilang weight mana yang salah",
          "Setiap weight diubah sedikit secara acak, dan perubahan yang membantu disimpan",
        ],
        why: "Untuk kemiringan `w1`, kamu mengalikan dengan `w2`, dan itu weight dari jaringan yang sama. Tidak ada jaringan kedua, dan tidak ada yang acak. Ini chain rule, dihitung dari ujung ke awal, supaya setiap kemiringan bisa memakai yang sudah ada",
      },
      {
        title: "Seberapa banyak kerja untuk satu langkah training",
        question:
          "Di checkpoint, kamu akan melatih jaringan dengan 1.210 weight dan bias. Untuk mengukur satu kemiringan dengan perubahan kecil, jaringannya dijalankan dua kali. Seberapa banyak kerja untuk semua kemiringan di satu langkah training?",
        options: [
          "2.420 kali jalan kalau diukur, dan 1.210 dengan backpropagation",
          "Sama saja, karena backpropagation cuma lebih pendek ditulis",
          "2.420 kali jalan kalau diukur, dan cuma beberapa dengan backpropagation",
        ],
        why: "Mengukur butuh 2 × 1.210 = 2.420 kali jalan. Backpropagation mendapat semua kemiringannya dari satu forward pass dan satu backward pass, dan itu juga berlaku untuk jaringan dengan semiliar weight. Mengukur tetap berguna untuk mengecek: coba di beberapa weight, lalu bandingkan hasilnya dengan backward pass-mu",
      },
    ],
  },
  "a-whole-layer": {
    title: "Backpropagation dengan tabel",
    summary:
      "Kerjakan backward pass untuk satu layer dan banyak baris sekaligus",
    blocks: [
      {
        title: "Dua tabel harus cocok sebelum dikalikan",
        body: "Layer sungguhan punya tabel weight, dan menerima banyak baris sekaligus. Backward pass-nya tetap sama, tapi sekarang `@` mengalikan seluruh tabel.\n\nUntuk `@`, bentuk kedua tabelnya harus cocok. Bentuk (3, 2) artinya 3 baris dan 2 kolom. (3, 2) @ (2, 1) bisa dikalikan, karena dua angka di tengahnya sama. Hasilnya memakai dua angka di pinggir, jadi (3, 1).\n\nDi backward pass, baris dan kolom sebuah tabel sering terbalik. `.T` merebahkan tabelnya, jadi setiap baris berubah jadi kolom. Di kode di bawah, `W` itu (2, 3) dan `W.T` itu (3, 2). Baris pertama `W`, 1 2 3, jadi kolom pertama `W.T`.",
      },
      {
        title: "Cari kemiringan untuk tabel terakhir",
        prompt:
          "Dengan satu angka, kemiringannya `back * hidden`. Sekarang ada 3 baris data dan 2 hidden neuron, jadi `hidden` itu (3, 2) dan `back` itu (3, 1). Hitung `slope_W2`, dengan satu angka untuk setiap weight di `W2`. Angka itu adalah `back * hidden` untuk neuronnya, dijumlahkan dari ketiga baris. Bentuk kemiringan sebuah tabel selalu sama dengan bentuk tabelnya, dan `W2` itu (2, 1)",
        cases: ["angkanya lain"],
        hints: [
          "Mengalikan angka lalu menjumlahkan hasilnya adalah kerja @. Lihat bentuk tabelnya untuk tahu cara memakainya di sini",
          "hidden itu (3, 2) dan back itu (3, 1). Dua angka di tengah harus sama, jadi salah satu tabelnya harus direbahkan",
          "hidden.T itu (2, 3). Sekarang tabel itu cocok di depan back, dan hasilnya (2, 1)",
        ],
      },
      {
        title: "Cari kemiringan untuk tabel pertama",
        prompt:
          "Pertama, buat `back_hidden`: kemiringan yang sampai ke setiap hidden neuron, untuk setiap baris. Untuk itu, mundur lewat `W2`, lalu kalikan dengan kemiringan ReLU. Bentuknya sama dengan `hidden`. Python menghitung `@` dan `*` dari kiri ke kanan, jadi tulis syarat untuk ReLU paling akhir. Lalu buat `slope_W1` dari `back_hidden`, seperti kamu membuat kemiringan untuk tabel terakhir. Kode di bawah punyamu mengukur keenam kemiringannya dan membandingkan",
        cases: ["baris dan weight-nya lain"],
        hints: [
          "Dengan satu angka, hitungannya back * w2 * (hidden > 0) * x. Langkahnya di sini sama, dan bentuk tabelnya menunjukkan mana yang harus direbahkan",
          "back itu (5, 1) dan W2 itu (3, 1), dan back_hidden harus (5, 3). Untuk slope_W1, angka yang masuk ke W1 adalah X",
          "back_hidden itu back @ W2.T * (hidden > 0). Untuk slope_W1, rebahkan X dan kalikan dengan back_hidden",
        ],
      },
      {
        title: "Latih jaringan dengan 80 roti",
        prompt:
          "Kami mengarang 80 roti. Rotinya mengembang kalau adonannya tidak terlalu hangat, dingin, basah, atau kering, jadi satu batas lurus tidak cukup. Backward pass-nya sudah ada: `back` mulai dari peluang dikurangi jawaban asli, seperti di soal spam, dan `back_hidden` juga sudah ada.\n\nTulis sisa putarannya: geser `W1`, `start1`, `W2`, dan `start2` satu langkah ke loss yang lebih kecil, dengan `rate`. Kemiringan untuk sebuah bias adalah yang sampai ke sana, dijumlahkan dari semua baris, seperti `back.sum(axis=0)`. Di akhir, kodenya mencetak bagian roti yang benar, dan loss-nya",
        cases: [
          "loop-nya cuma jalan 20 putaran",
          "weight acak di awalnya lain",
        ],
        axes: ["seberapa hangat", "seberapa basah"],
        kinds: ["Tetap bantat", "Mengembang"],
        hints: [
          "Tulis empat baris. Di setiap baris, satu tabel atau satu bias bergerak berlawanan dengan kemiringannya sendiri",
          "Kemiringan untuk sebuah tabel adalah yang masuk ke tabel itu, direbahkan, @ yang datang dari belakang. Untuk W2 itu hidden dan back, dan untuk W1 itu X dan back_hidden",
          "W2 dikurangi rate * hidden.T @ back, dan start2 dikurangi rate * back.sum(axis=0). Untuk W1 dan start1 caranya sama, dengan X dan back_hidden",
        ],
      },
      {
        title: "Pilih jumlah hidden neuron",
        question:
          'Kami melatih jaringan untuk roti ini dengan empat ukuran. Weight-nya mulai dari angka acak, jadi setiap ukuran kami latih 20 kali dan kami ambil hasil yang di tengah. Yang 4 neuron kami latih 400 kali lagi, dan sekitar 1 dari 10 berakhir di dekat 74%. Angka itu juga kamu dapat kalau selalu bilang "tetap bantat" ke semua roti baru. Ukuran mana yang kamu pilih?',
        table: {
          caption: "Bagian roti yang ditebak benar oleh jaringan",
          head: ["Hidden neuron", "Training set", "Roti baru"],
          rows: [
            ["1", "78%", "74%"],
            ["4", "94%", "88%"],
            ["16", "96%", "89%"],
            ["64", "98%", "89%"],
          ],
        },
        options: [
          "64, karena hasilnya paling bagus di training set",
          "16, karena lebih dari itu tidak membantu untuk roti baru, dan 4 kadang gagal",
          "1, karena jaringan paling sederhana selalu paling aman",
        ],
        why: 'Dengan 1 neuron, hasilnya untuk roti baru tidak lebih bagus daripada selalu bilang "tetap bantat". 4 neuron hampir sebagus 16, tapi dengan 16 hasilnya tidak terlalu bergantung pada keberuntungan di awal. 64 neuron cuma lebih bagus di training set, tidak di roti baru, dan jaringan yang lebih besar butuh lebih banyak waktu dan memori untuk setiap jawaban',
      },
      {
        title: "Semua weight mulai dari nilai yang sama",
        question:
          "Seseorang memulai training dengan semua weight di 0,5, tidak acak. Jaringannya punya empat hidden neuron. Setelah 400 putaran, keempat kolom `W1` masih persis sama. Kenapa?",
        options: [
          "0,5 terlalu besar. Dengan 0,1 kolomnya bakal jadi berbeda",
          "400 putaran terlalu sedikit untuk empat neuron",
          "Awalnya sama, jadi kemiringannya juga sama di setiap putaran",
        ],
        why: "Keempat neuron itu menerima input yang sama, punya weight yang sama, dan dapat kemiringan yang sama. Jadi di setiap putaran perubahannya juga sama, dan bersama-sama kerjanya cuma seperti satu neuron. Kalau semua weight mulai dari 0, lebih parah lagi: `hidden` isinya 0 semua, dan tabelnya tidak pernah berubah sama sekali. Karena itu weight dimulai dari angka acak. Itu juga sebabnya dua kali training memberi dua jaringan yang sedikit berbeda",
      },
      {
        title: "Loss-nya turun, tapi kemiringannya tidak cocok",
        question:
          "Jaringanmu sedang dilatih, dan loss-nya turun dengan bagus. Untuk mengecek backward pass-mu, kamu mengukur kemiringan beberapa weight di `W1` dengan perubahan kecil. Untuk salah satunya, backward pass-mu bilang 0,031, dan hasil pengukurannya 0,017. Apa yang kamu lakukan?",
        options: [
          "Mencari kesalahan di backward pass",
          "Tidak apa-apa, karena loss-nya turun, jadi kemiringannya pasti benar",
          "Percaya backward pass-nya, karena mengukur cuma perkiraan",
        ],
        why: "Kemiringan yang salah masih bisa kurang lebih menunjuk ke arah yang benar. Jaringannya tetap belajar, cuma lebih buruk dari seharusnya, dan tidak ada error. Mengukur memang tidak persis, tapi dengan perubahan kecil melesetnya sedikit sekali. Beda antara 0,031 dan 0,017 jauh terlalu besar untuk itu",
      },
    ],
  },
  "many-choices": {
    title: "Memilih dari lebih dari dua jawaban",
    summary: "Ubah skor setiap jawaban jadi peluang dengan softmax",
    blocks: [
      {
        title: "Softmax mengubah skor jadi peluang",
        body: "Ini jamur kancing, payung, atau terompet? Kalau ada tiga kemungkinan jawaban, jaringannya berakhir dengan tiga neuron, jadi kamu dapat tiga skor. Softmax mengubahnya jadi tiga peluang yang jumlahnya 1.\n\nCaranya dua langkah. Pertama, `np.exp` membuat angka di atas 0 dari setiap skor, dan skor yang lebih tinggi memberi angka yang jauh lebih besar. Lalu setiap angka dibagi totalnya. Di kode di bawah, skor 2, 1, dan 0 jadi 7,39, 2,72, dan 1. Totalnya 11,11, jadi peluang pertama 7,39 / 11,11 = 0,67.\n\nDi gambar ini, seluruh kuenya adalah totalnya. Setiap irisan adalah peluang satu jenis jamur.",
      },
      {
        title: "Tulis function softmax",
        prompt:
          "Tulis isi `softmax`: function ini menerima array berisi satu skor untuk setiap jawaban, dan mengembalikan array berisi satu peluang untuk setiap jawaban, dengan urutan yang sama",
        cases: ["skornya empat, dan semuanya di bawah nol"],
        hints: [
          "Ada dua langkah: ubah setiap skor jadi angka di atas 0, lalu bagi dengan totalnya",
          "Simpan np.exp dari skornya di sebuah variabel. Kamu membutuhkannya dua kali: untuk angkanya sendiri, dan untuk totalnya",
          "Simpan np.exp(scores) di parts. Totalnya parts.sum(), dan kamu bisa membagi seluruh array dengannya sekaligus",
        ],
      },
      {
        title: "Tambah 5 ke setiap skor",
        question:
          "Ketiga skornya tadi 2, 1, dan 0. Sekarang 7, 6, dan 5. Apa yang terjadi pada peluang yang diberikan softmax?",
        options: [
          "Tidak berubah, karena yang dihitung cuma selisih antara skor-skornya",
          "Ketiganya naik, karena ketiga skornya naik",
          "Yang pertama makin dekat ke 1, karena 7 itu skor yang tinggi",
        ],
        why: "Kalau sebuah skor naik 5, hasil `np.exp`-nya jadi sekitar 148 kali lebih besar. Itu terjadi pada ketiga angka, jadi totalnya juga jadi 148 kali lebih besar. Setiap angka dibagi totalnya tetap sama: peluangnya masih 0,67, 0,24, dan 0,09. Jadi satu skor saja tidak berarti apa-apa, kamu harus selalu membandingkannya dengan yang lain",
      },
      {
        title: "Hitung loss untuk tiga jawaban",
        prompt:
          "Setiap baris di `chances` adalah satu jamur, dengan satu peluang untuk masing-masing dari tiga jenis. `kind` menunjukkan jenisnya yang sebenarnya: 0, 1, atau 2. Seperti di soal spam, loss satu baris adalah minus log dari peluang yang didapat jawaban aslinya. `chances[np.arange(3), kind]` mengambil peluang itu dari setiap baris. Cetak rata-rata loss-nya, dibulatkan 2 desimal. Loss ini disebut cross-entropy",
        cases: ["modelnya yakin tapi salah soal yang terakhir"],
        hints: [
          "Di setiap baris, cuma satu dari tiga peluang yang penting: peluang untuk jenis jamur yang sebenarnya",
          "Ambil dulu ketiga peluang itu. Sisanya adalah log loss dari filter spam",
          "Simpan chances[np.arange(3), kind] di sebuah variabel. Lalu ambil -np.log-nya, dan cetak rata-ratanya, dibulatkan",
        ],
      },
      {
        title: "Latih model untuk mengenali tiga jamur",
        prompt:
          "`X` berisi ukuran topi dan batang dari 36 jamur, dalam sentimeter. `kind` menunjukkan jenis setiap jamur. Kemiringan di skornya sependek di soal spam: peluangnya dikurangi yang seharusnya. `right` berisi yang seharusnya, dengan 1 di kolom jenis yang sebenarnya dan 0 di kolom lain.\n\nHitung `back` dari situ, dibagi jumlah barisnya. Lalu geser `W` dan `starts` satu langkah, dengan learning rate 0,1 (di kode `0.1`)",
        cases: [
          "loop-nya cuma jalan 10 putaran",
          "loop-nya cuma jalan 100 putaran",
        ],
        axes: ["topi dalam cm", "batang dalam cm"],
        kinds: MUSHROOMS,
        hints: [
          "Ini backward pass dari pelajaran sebelumnya, tapi tabel weight-nya cuma satu",
          "back itu (chances - right) / len(X). Yang masuk ke W adalah X, jadi bagaimana kamu mendapat kemiringan dengan bentuk yang sama seperti W?",
          "Kemiringan untuk W itu X.T @ back, dan untuk starts itu back.sum(axis=0). Kurangi masing-masing dengan 0.1 kali kemiringannya",
        ],
      },
      {
        title: "Membuat jaringan dengan PyTorch",
        body: "Kebanyakan orang membuat jaringan dengan library, misalnya PyTorch. Kamu menuliskan layer-nya, dan `loss.backward()` mengerjakan seluruh backward pass, dengan chain rule yang sama.\n\nDi kode di bawah, `nn.Linear(2, 8)` adalah layer dengan 2 input dan 8 neuron. Setelah itu ada ReLU dan layer dengan 3 skor. Ke-36 jamurnya memberi tabel skor berbentuk (36, 3). Kemiringannya ada di `grad`, dan PyTorch menyimpan satu baris untuk setiap neuron, jadi bentuknya (8, 2).\n\nAda satu hal yang perlu diperhatikan. `nn.CrossEntropyLoss` menerima skor, karena softmax-nya dikerjakan sendiri. Kalau kamu melakukan softmax sebelumnya, softmax-nya jadi dua kali. Tidak ada error, cuma jaringannya belajar lebih buruk.",
        code: "import torch\nfrom torch import nn\n\nmodel = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 3))\nscores = model(torch.tensor(X, dtype=torch.float32))\nloss = nn.CrossEntropyLoss()(scores, torch.tensor(kind))\nloss.backward()\n\nprint(scores.shape) # torch.Size([36, 3])\n# PyTorch menyimpan tabel ini rebah: satu baris untuk tiap neuron\nprint(model[0].weight.grad.shape) # torch.Size([8, 2])",
      },
      {
        title: "Sepatu di bawah kamera jamur",
        question:
          "Seorang anak menaruh sepatu di bawah kamera. Lebarnya 28 dan tingginya 10. Model jamur yang baru kamu latih bilang itu jamur payung, dengan peluang 1,00. Kenapa modelnya seyakin itu?",
        options: [
          "Modelnya menemukan ciri jamur payung, karena kalau tidak, jawabannya 0,33 tiga kali",
          "Softmax-nya salah hitung, karena untuk sepatu hasilnya harusnya 0 tiga kali",
          "Pilihannya cuma tiga jamur itu, dan di sini satu skor jauh di atas yang lain",
        ],
        why: "Ketiga peluangnya selalu berjumlah 1, jadi modelnya tidak bisa bilang bahwa tidak ada yang cocok. Skornya juga membesar bersama angka yang masuk. 28 jauh lebih besar dari semua yang dipelajarinya, jadi jarak antara skornya jadi besar sekali, dan satu peluang berakhir di hampir 1. Jadi peluang yang tinggi tidak berarti jawabannya benar, apalagi untuk sesuatu yang belum pernah dilihat modelnya",
      },
    ],
  },
  "a-few-at-a-time": {
    title: "Training dengan batch",
    summary:
      "Lihat kenapa banyak langkah kasar bisa lebih jauh daripada sedikit langkah yang tepat",
    blocks: [
      {
        title: "Batch adalah sebagian kecil dari training set",
        body: "Sampai sekarang, kamu memakai semua baris untuk menghitung kemiringan satu langkah. Kalau barisnya sejuta, itu kerja yang banyak untuk satu langkah saja. Padahal sebagian kecil barisnya sering memberi arah yang hampir sama. Mirip mencicipi sup: satu sendok sudah memberi tahu kurang garam atau tidak, asal supnya diaduk dulu.\n\nJadi kamu mengambil beberapa baris, menghitung kemiringannya dari situ, lalu melangkah. Setelah itu, hal yang sama dengan beberapa baris berikutnya. Kelompok seperti itu disebut batch. Kalau semua baris sudah dipakai satu kali, itu satu epoch. Dengan 1.000 baris dan batch berisi 50, satu epoch adalah 20 langkah.\n\nBarisnya diacak dulu, karena begitulah cara mengaduk data. Kemiringan dari satu batch tetap sedikit meleset.",
      },
      {
        title: "Bagi barisnya jadi batch",
        prompt:
          "`order` berisi nomor 10 baris, sudah diacak. Cetak dalam batch berisi `size` baris, masing-masing batch di barisnya sendiri. Kodenya harus bisa dipakai untuk `order` sepanjang apa pun, dan batch terakhir boleh lebih kecil. `range(0, 10, 4)` mulai dari 0, naik 4 setiap kali, dan berhenti sebelum 10, jadi hasilnya 0, 4, dan 8",
        cases: ["ada 12 baris, dengan batch berisi 5"],
        hints: [
          "Kamu butuh tempat-tempat di order di mana sebuah batch dimulai. Dari setiap tempat itu, ambil sepotong",
          "range(0, len(order), size) memberi tempat-tempat itu. Potongan yang seharusnya melewati ujung akan berhenti di ujung",
          "Kalau sebuah batch mulai di at, potongannya dari at sampai at + size",
        ],
      },
      {
        title: "Bandingkan batch berisi 80 dan 8",
        prompt:
          "Ini ke-80 roti tadi lagi. `model.step(picked)` menerima beberapa nomor baris, misalnya sepotong dari `order`, lalu mengambil satu langkah dengan kemiringan dari baris itu saja. `model.loss()` memberi loss dari ke-80 rotinya.\n\nSelesaikan `train`: ambil satu langkah dengan setiap batch, dan di akhir setiap epoch tambahkan sepasang nilai ke `curve`, yaitu epoch-nya dan loss-nya. Lalu kodenya berlatih satu kali dengan 80 sekaligus, dan satu kali dengan 8 setiap kali, sama-sama 12 epoch",
        axes: ["epoch", "loss"],
        kinds: ["80 sekaligus", "8 setiap kali"],
        hints: [
          "Satu baris jalan untuk setiap batch, jadi tempatnya di loop dalam. Baris yang lain jalan sekali per epoch, jadi tempatnya setelah loop dalam",
          "Batch adalah sepotong dari order, seperti di soal sebelumnya. Seberapa jauh sebuah baris menjorok ke dalam menentukan loop mana yang memilikinya",
          "Di loop dalam, berikan order[at:at + size] ke model.step. Mundur satu tingkat, append [epoch, model.loss()] ke curve",
        ],
      },
      {
        title: "Kenapa loss batch berisi 8 lebih kecil",
        question:
          "Kedua training memakai masing-masing dari 80 roti 12 kali. Dengan 8 setiap kali loss-nya berakhir di 0,25, dan dengan 80 sekaligus di 0,42. Kenapa?",
        options: [
          "Kemiringannya lebih tepat, karena 8 roti lebih gampang daripada 80",
          "Langkahnya 120, sedangkan training yang satunya cuma 12",
          "Rotinya dihafal, satu batch demi satu batch",
        ],
        why: "Dengan 80 roti dan batch berisi 8, satu epoch punya 80 / 8 = 10 langkah, jadi 12 epoch itu 120 langkah. Dengan 80 sekaligus, satu epoch cuma 1 langkah. Kemiringan dari 8 roti lebih kasar, tidak lebih tepat. Tapi sebuah langkah cukup kurang lebih ke arah yang benar, dan sepuluh langkah seperti itu lebih jauh daripada satu langkah yang tepat",
      },
      {
        title: "Loss-nya kadang naik",
        question:
          "Ini loss dari sepuluh batch, berurutan. Rekan kerjamu mau menghentikan training-nya, karena loss-nya berkali-kali naik. Menurutmu apa yang terjadi?",
        code: "0.69  0.55  0.61  0.48  0.52  0.41  0.47  0.36  0.40  0.31",
        options: [
          "Ada kesalahan di kemiringannya, karena loss tidak boleh pernah naik",
          "Ini overfitting, jadi jaringannya makin buruk di baris baru",
          "Ini normal, karena setiap batch berbeda dan secara keseluruhan loss-nya turun",
        ],
        why: "Setiap angka adalah loss dari batch yang berbeda, dan ada batch yang kebetulan lebih susah. Jadi lihat seluruh deretan angkanya, atau rata-rata dari beberapa yang terakhir. Di sini loss-nya turun dari 0,69 ke 0,31. Overfitting juga tidak bisa dilihat dari angka-angka ini, karena untuk itu kamu butuh loss di baris yang tidak dipelajari jaringannya",
      },
      {
        title: "Apa yang harus dilakukan dengan setiap training",
        question:
          "Setiap kartu menceritakan bagaimana loss sebuah training berjalan. Apa yang kamu lakukan?",
        groups: ["Perkecil langkah", "Berhenti dini", "Teruskan saja"],
        items: [
          {
            text: "Loss-nya melompat ke 40, lalu 9.000, lalu Python mencetak nan",
            why: "Setiap langkah melewati titik terendah dan berakhir lebih tinggi di sisi lain, seperti di level Dasar waktu learning rate-nya terlalu besar",
          },
          {
            text: "Di baris baru loss-nya paling rendah di epoch 12, dan sekarang epoch 40",
            why: "Sejak epoch 12, jaringannya cuma membaik di baris yang sudah dikenalnya. Yang terbaik adalah versi dari epoch 12",
          },
          {
            text: "Loss-nya naik turun, tapi setiap epoch berakhir sedikit lebih rendah, di baris baru juga",
            why: "Naik turunnya karena setiap batch berbeda. Yang penting, hasil di baris baru masih membaik",
          },
          {
            text: "Selama 30 epoch loss-nya melompat antara 0,8 dan 2,1, dan tidak pernah di bawah itu",
            why: "Jaringannya terus melewati titik terendah, atau terdorong ke sana kemari oleh batch-nya. Learning rate yang lebih kecil membantu untuk keduanya",
          },
          {
            text: "Loss di training set hampir 0, dan loss di baris baru sudah lama naik",
            why: "Jaringannya overfitting, karena bagus sekali di training set dan makin buruk di baris baru. Dengan lebih banyak epoch, selisihnya makin besar",
          },
          {
            text: "Setelah 3 epoch, loss-nya masih turun cepat, di training set dan di baris baru",
            why: "Jaringannya masih belajar, dan belum ada selisih antara training set dan baris baru",
          },
        ],
        hint: "Apakah loss di baris baru masih turun? Kalau tidak, apakah melompat-lompat, atau pelan-pelan memburuk setelah awal yang bagus?",
      },
      {
        title: "Pilih ukuran batch",
        question:
          "Hari ini kamu mau melatih jaringan yang sama 20 kali, setiap kali dengan ide yang berbeda, di satu komputer. Kamu sudah mengukur tiga ukuran batch, dan ketiganya berakhir dengan hasil yang sama bagusnya. Mana yang kamu pilih?",
        table: {
          caption: "Lama satu kali training",
          head: ["Ukuran batch", "Waktu"],
          rows: [
            ["1 baris", "50 menit"],
            ["64 baris", "4 menit"],
            ["4.096 baris", "22 menit"],
          ],
        },
        options: [
          "64 baris, karena dengan itu ke-20 training selesai dalam satu sore",
          "1 baris, karena langkahnya paling banyak",
          "4.096 baris, karena kemiringannya paling tepat",
        ],
        why: "20 kali training yang masing-masing 4 menit butuh 80 menit. Dengan 1 baris setiap kali, jadinya 20 × 50 = 1.000 menit, karena komputer yang bisa mengerjakan banyak baris sekaligus jadi lebih banyak menunggu. Dengan 4.096 baris, setiap langkah butuh banyak kerja, jadi dalam waktu yang sama langkahnya sedikit. Ukuran terbaik tergantung komputer dan datanya, jadi orang mengukurnya",
      },
    ],
  },
  "the-world-moves": {
    title: "Drift",
    summary:
      "Sadari kalau sebuah model memburuk, dan tentukan kapan harus bertindak",
    blocks: [
      {
        title: "Drift: dunianya berubah, modelnya tidak",
        body: "Model belajar dari data masa lalu. Kalau setelah itu dunianya berubah, modelnya tetap jalan seperti dulu, dan tebakannya memburuk. Itu disebut drift. Tidak ada error, karena kodenya tetap bekerja seperti biasa.\n\nDi gambar ini, robot menebak berapa es krim yang laku di sebuah gerobak. Dia belajar bahwa hari panas berarti 8, dan berbulan-bulan itu benar. Lalu datang gerobak kedua yang mengambil separuh pembelinya. Sekarang hari panas berarti 4, tapi robotnya masih bilang 8.\n\nJadi tebakannya harus terus dicek, juga kalau modelnya sudah lama dipakai. Melatih ulang dengan data baru membantu, sampai ada perubahan berikutnya. Angka-angka di pelajaran ini karangan.",
      },
      {
        title: "Hitung akurasi setiap bulan",
        prompt:
          "Satu akurasi untuk semua bulan sekaligus tidak menunjukkan kapan modelnya memburuk. `month`, `guess`, dan `real` berisi satu nilai untuk setiap tebakan yang pernah dibuat. Untuk setiap bulan, cetak bulannya dan bagian tebakannya yang benar, dibulatkan 2 desimal. `np.unique(month)` memberi setiap bulan satu kali, dari yang terendah",
        cases: ["ada dua bulan lain, dan tidak urut"],
        hints: [
          "Ini akurasi lagi, tapi setiap kali cuma untuk baris dari satu bulan",
          "Syarat seperti month == m menyisakan baris dari satu bulan. Kamu membutuhkannya untuk tebakannya dan untuk jawaban aslinya",
          "Buat loop untuk np.unique(month). Di setiap putaran, bandingkan guess[month == m] dengan real[month == m], lalu hitung rata-rata syarat itu",
        ],
      },
      {
        title: "Kalau jawabannya baru diketahui setahun lagi",
        question:
          "Sebuah model menebak apakah pinjaman bakal dibayar kembali, dan kamu baru tahu setelah setahun. Apa yang bisa kamu lihat minggu ini untuk menyadari drift?",
        options: [
          "Tidak ada, karena kamu harus menunggu jawaban aslinya",
          "Akurasi di test set yang lama, yang kamu hitung lagi",
          "Apa yang masuk ke modelnya dan seberapa sering jawabannya ya, dibanding setahun lalu",
        ],
        why: "Misalnya jauh lebih banyak mahasiswa yang meminta pinjaman daripada setahun lalu, atau yang dapat jawaban ya jadi dua kali lipat. Berarti ada yang berubah. Itu belum membuktikan modelnya salah, tapi kamu tahu harus melihat ke mana, tanpa menunggu setahun. Test set yang lama dan modelnya masih sama, jadi akurasinya juga sama setiap minggu",
      },
      {
        title: "Ukur seberapa jauh input-nya bergeser",
        prompt:
          "Rata-rata suhu yang baru hampir 7 derajat lebih tinggi dari yang lama. Itu banyak atau tidak, tergantung seberapa jauh suhu yang lama naik turun. `np.std` mengukur itu: kira-kira seberapa jauh sebuah nilai biasanya dari rata-ratanya, yang disebut standar deviasi. Tulis isi `moved`: function ini mengembalikan seberapa jauh rata-rata `new` di atas rata-rata `old`, dihitung dalam standar deviasi `old`",
        cases: ["angkanya penghasilan, dan yang baru lebih rendah"],
        hints: [
          "Cari dulu seberapa jauh kedua rata-rata itu. Lalu cari itu berapa kali standar deviasinya",
          "Standar deviasinya dari old, karena angka lama menunjukkan apa yang normal. Selisih kedua rata-ratanya butuh tanda kurung",
          "Selisihnya np.mean(new) - np.mean(old). Bagi itu dengan np.std dari old",
        ],
      },
      {
        title: "Apa yang berubah untuk modelnya",
        question:
          "Ada dua jenis drift. Input yang masuk ke model kelihatan lain dari dulu, atau input yang sama sekarang punya jawaban benar yang lain. Masing-masing ini jenis yang mana?",
        groups: ["Input-nya lain", "Jawabannya lain"],
        items: [
          {
            text: "Aplikasi jamur dilatih di Jawa, dan sekarang dipakai orang di Norwegia",
            why: "Jamur dari Jawa namanya tetap sama. Tapi sekarang aplikasinya menerima foto jamur yang hampir tidak pernah dilihatnya",
          },
          {
            text: "Panasnya sama persis, tapi gerobak es krim kedua mengambil separuh pembeli",
            why: "Suhu yang masuk sama seperti dulu. Jumlah es krim yang cocok dengan suhu itu sekarang lebih rendah",
          },
          {
            text: "Sebuah klinik membeli kamera baru, dan semua fotonya sedikit lebih gelap",
            why: "Kulit sehat tetap kulit sehat. Tapi angka di setiap foto lebih rendah daripada di training set",
          },
          {
            text: 'Email bilang "invoice terlampir". Dulu itu hampir selalu aman. Sekarang penipu juga mengirimnya',
            why: "Kata-kata di emailnya persis sama, tapi sekarang kemungkinan pengirimnya penipu jauh lebih besar",
          },
          {
            text: "Sejak pabriknya tutup, orang dengan pekerjaan dan penghasilan yang sama lebih jarang melunasi pinjaman",
            why: "Model melihat pekerjaan dan penghasilan yang sama seperti dulu, tapi sekarang pinjamannya lebih jarang dilunasi",
          },
        ],
        hint: "Ambil satu dari dulu dan satu dari sekarang yang kelihatan sama untuk modelnya. Apakah tebakannya untuk keduanya masih harus sama?",
      },
      {
        title: "Satu minggu dengan skor yang lebih rendah",
        question:
          "Setiap minggu kamu mengecek 60 tebakan sebuah model dengan tangan. Biasanya sekitar 90% benar. Tabelnya menunjukkan empat minggu terakhir. Melatih ulang modelnya butuh kerja seminggu. Apa yang kamu lakukan?",
        table: {
          caption: "Bagian yang benar dari 60 tebakan",
          head: ["Minggu", "Benar"],
          rows: [
            ["Minggu 1", "92%"],
            ["Minggu 2", "90%"],
            ["Minggu 3", "85%"],
            ["Minggu 4", "92%"],
          ],
        },
        options: [
          "Latih ulang sekarang, karena 85% jelas terlalu rendah",
          "Belum apa-apa, karena dengan 60 tebakan, satu minggu yang lebih rendah sering cuma kebetulan",
          "Berhenti mengecek, karena skornya naik lagi sendiri",
        ],
        why: "5% dari 60 tebakan itu cuma 3 tebakan. Beda sekecil itu gampang terjadi karena kebetulan, seperti 50 pelempar koin di level Menengah. Jadi sepakati dulu kapan kamu akan bertindak, misalnya setelah dua minggu berturut-turut di bawah 84%, atau cek lebih dari 60 tebakan. Kalau terlalu cepat bereaksi, kerjamu sia-sia. Kalau terlalu lama menunggu, pelanggan yang tahu lebih dulu",
      },
      {
        title: "Mengawasi model jaringan toko roti",
        question:
          'Sebuah jaringan toko roti memakai model yang menebak setiap malam berapa roti yang laku di setiap toko besoknya. Pemiliknya bilang: "Waktu diuji hasilnya benar, jadi sudah beres." Jelaskan kenapa itu belum cukup, dua angka apa yang kamu tampilkan di layar kantor, dan kapan seseorang harus bertindak.',
        sample:
          "Pengujiannya memakai hari-hari yang sudah lewat. Kalau ada toko roti lain yang buka di sebelah, hari Selasa yang sama jadi lebih sepi, dan modelnya tidak tahu itu dan tidak memberi error. Jadi aku mau menampilkan dua angka. Yang pertama, berapa roti melesetnya tebakan di setiap toko, karena malamnya kita sudah tahu berapa yang benar-benar laku. Yang kedua, seberapa beda input minggu ini dari minggu-minggu waktu training, misalnya jumlah pelanggan atau cuacanya. Satu hari yang jelek belum berarti banyak. Tapi kalau sebuah toko meleset lebih dari 15% selama lima hari berturut-turut, seseorang menelepon tokonya untuk mencari tahu apa yang berubah. Lalu kita latih ulang modelnya dengan minggu-minggu terbaru.",
      },
    ],
  },
  "who-it-fails": {
    title: "Bandingkan kesalahan untuk setiap kelompok",
    summary: "Cari tahu soal siapa modelnya salah, dan pilih apa arti adil",
    blocks: [
      {
        title: "Model meniru ketidakadilan di datanya",
        body: "Bertahun-tahun sebuah bank menolak hampir semua orang dari sisi sungai kota itu. Lalu bank itu melatih model dengan keputusan-keputusan lama tersebut. Modelnya belajar siapa yang ditolak, bukan siapa yang bakal melunasi. Jadi orang dari sisi sungai tetap ditolak, cuma lebih cepat.\n\nUntuk itu tidak perlu ada yang menulis aturan yang tidak adil. Model mencari pola di contohnya. Kalau keputusan lamanya tidak adil, itu salah satu polanya. Dan karena yang menjawab komputer, jawabannya kelihatan netral.\n\nDi gambar ini, dua orang punya uang yang sama banyak, tapi tinggal di sisi sungai yang berbeda. Bukunya berisi keputusan lama bank itu. Kota ini dan semua angkanya karangan.",
      },
      {
        title: "Bandingkan kesalahan di kedua sisi kota",
        prompt:
          "Di `town.py` semua orang dapat pinjaman, jadi kita tahu siapa yang melunasi. Bank sungguhan tidak pernah tahu itu soal orang yang ditolak. `side` berisi 0 untuk sisi bukit dan 1 untuk sisi sungai, dan `paid` berisi 1 untuk orang yang melunasi. Modelnya bilang ya kalau `chance` 0,6 atau lebih.\n\nUntuk setiap sisi, cetak dua angka, dibulatkan 2 desimal: akurasinya, dan bagian dari orang yang melunasi yang ditolak modelnya",
        cases: ["modelnya bilang ya mulai peluang 0,5"],
        hints: [
          "Angka pertama soal semua orang di satu sisi. Angka kedua cuma soal orang di sisi itu yang melunasi",
          "Simpan syarat side == s di sebuah variabel. Untuk angka kedua, kamu juga butuh paid == 1, dengan & di antara kedua syarat",
          "Akurasinya np.mean(yes[here] == paid[here]), dengan here sebagai syarat untuk sisinya. Rata-rata yes untuk orang yang melunasi adalah bagian yang dapat ya, dan sisanya ditolak",
        ],
      },
      {
        title: "Tebak sisi kotanya dari jalur bus",
        prompt:
          "Bank menghapus kolom sisi kota, dan bilang modelnya sekarang adil. Tapi di tabelnya masih ada jalur bus yang dinaiki setiap orang. Jalur 1 sampai 4 berhenti di sisi bukit, dan 5 sampai 8 di sisi sungai. Tebak sisi setiap orang dari `bus` saja, dan cetak seberapa sering itu benar, dibulatkan 2 desimal. Di `side`, angka 1 berarti sisi sungai",
        cases: ["orangnya cuma 300, dari tengah tabel"],
        hints: [
          "Untuk jalur bus yang mana kamu menebak sisi sungai?",
          "Satu syarat untuk bus memberi True atau False untuk setiap orang. Kamu bisa membandingkannya dengan side, karena True dihitung 1",
          "Tebakannya bus >= 5. Rata-rata dari guess == side menunjukkan seberapa sering itu benar",
        ],
      },
      {
        title: "Akibat menghapus kolom itu",
        question:
          "Kolom sisi kotanya sudah hilang, tapi dari jalur bus sisinya masih bisa ditebak benar 9 dari 10 kali. Apa akibat dari menghapus kolom itu?",
        options: [
          "Modelnya masih bisa membedakan kedua sisi, dan sekarang itu lebih susah dicek",
          "Modelnya sekarang adil, karena tidak bisa lagi tahu pasti sisinya",
          "Modelnya sekarang adil, tapi akurasinya lebih rendah",
        ],
        why: "Model bisa memakai jalur bus sebagai pengganti sisi kota, tanpa ada yang menyuruh. Alamat, toko, dan nama juga bisa membocorkan kelompok seseorang dengan cara itu. Untuk mengukur seberapa sering modelnya salah soal setiap sisi, kamu harus tahu siapa tinggal di mana. Jadi simpan kolomnya terpisah, paling tidak untuk mengecek modelnya",
      },
      {
        title: "Beri setiap sisi threshold sendiri",
        prompt:
          "Di sisi sungai, lebih sedikit orang yang sanggup melunasi, karena banjir mengambil pekerjaan mereka. Sekarang setiap sisi dapat threshold sendiri: 0,6 untuk sisi bukit dan 0,45 untuk sisi sungai. Jadi sisinya ikut menentukan keputusan, dengan sengaja dan terbuka.\n\nUntuk setiap sisi, cetak tiga angka, dibulatkan 2 desimal: bagian orang yang dapat ya, bagian dari mereka yang melunasi, dan bagian dari orang yang melunasi yang ditolak",
        cases: ["kedua sisi punya threshold yang sama, 0,6"],
        hints: [
          "Angka kedua adalah precision. Angka ketiga adalah sisanya kalau 1 dikurangi recall",
          "yes.mean() adalah angka pertama. real[yes] menyisakan orang yang dapat ya, dan yes[real == 1] menyisakan jawaban untuk orang yang melunasi",
          "Cetak yes.mean(), real[yes].mean(), dan 1 dikurangi rata-rata yes[real == 1], masing-masing dibulatkan",
        ],
      },
      {
        title: "Tiga arti adil",
        question:
          '"Adil" bisa berarti salah satu dari tiga kolom ini sama untuk kedua sisi. Dengan satu threshold, kolom kedua hampir sama. Dengan dua threshold, kolom pertama dan ketiga jadi lebih dekat, tapi kolom kedua tidak lagi sama. Bank mau ketiganya sama. Apa yang kamu bilang ke mereka?',
        table: {
          caption: "Hasil untuk kedua sisi kota",
          head: [
            "Threshold dan sisi",
            "Orang yang dapat ya",
            "Dari mereka, yang melunasi",
            "Yang melunasi tapi ditolak",
          ],
          rows: [
            ["Satu threshold, bukit", "62%", "77%", "28%"],
            ["Satu threshold, sungai", "34%", "74%", "50%"],
            ["Dua threshold, bukit", "62%", "77%", "28%"],
            ["Dua threshold, sungai", "58%", "65%", "25%"],
          ],
        },
        options: [
          "Latih modelnya lebih lama, karena model yang cukup bagus pasti bisa",
          "Coba lebih banyak threshold, karena pasti ada pasangan yang bisa",
          "Di sini itu tidak bisa, jadi mereka harus memilih apa arti adil",
        ],
        why: "Ketiga angka itu saling bergantung. Kalau di satu sisi lebih sedikit orang yang melunasi, paling tidak satu dari ketiganya harus berbeda, apa pun model atau threshold-nya. Di tahun 2016, dua makalah membuktikan hal yang hampir sama soal kedua jenis kesalahan. Jadi ini bukan bug yang bisa diperbaiki. Orang harus memilih mana dari ketiganya yang paling penting, dan menjelaskan alasannya",
      },
      {
        title: "Pilih aturan untuk bank",
        question:
          "Bank memintamu memilih: satu threshold 0,6 untuk semua orang, atau 0,6 untuk sisi bukit dan 0,45 untuk sisi sungai. Pakai angka dari soal-soal terakhir. Bilang mana yang kamu pilih, apa bagusnya, dan siapa yang dirugikan. Tidak ada satu jawaban yang benar, tapi alasanmu harus kuat.",
        sample:
          "Aku pilih dua threshold. Dengan satu threshold, separuh orang dari sisi sungai yang sebenarnya bakal melunasi malah ditolak, sedangkan di sisi bukit 28%. Mereka ditolak karena banjir, bukan karena sesuatu yang mereka lakukan. Dengan 0,45 untuk sisi sungai, hasilnya hampir sama: 25% dibanding 28%. Memang ada ruginya. Dari orang sisi sungai yang dapat ya, yang melunasi 65%, bukan 74%. Jadi bank kehilangan lebih banyak pinjaman, dan sebagian orang berakhir dengan utang yang tidak sanggup mereka bayar. Selain itu, orang dengan peluang 0,5 dapat ya di satu sisi dan ditolak di sisi lain, dan kita harus bisa menjelaskan itu. Di banyak tempat, aturan yang berbeda untuk setiap kelompok tidak boleh, jadi seorang ahli hukum harus melihatnya dulu. Setelah itu aku akan memberi tahu orang soal aturannya, menyisihkan uang untuk itu, dan melihat ketiga angka ini lagi setiap beberapa bulan.",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Pembaca angka",
    summary:
      "Perbaiki jaringan yang memberi jawaban yang sama untuk setiap gambar",
    blocks: [
      {
        title: "Rina mau komputer membaca kartu perpustakaannya",
        body: "Rina punya ribuan kartu perpustakaan dengan nomor yang ditulis tangan. Dia mau memasukkannya ke komputer, dan mengetik ulang semuanya butuh berbulan-bulan. Jadi kartunya dipindai. Setiap angka jadi gambar berisi 8 kali 8 kotak, dan untuk setiap kotak ada satu nilai yang menunjukkan seberapa banyak tintanya.\n\nSeorang teman membuatkan jaringan dengan 64 input, 16 hidden neuron, dan 10 output, satu untuk setiap angka. Tapi untuk setiap gambar, jawabannya selalu angka yang sama.\n\nKamu akan membuat jaringan yang benar-benar bisa membaca. Kamu menulis forward pass-nya, memperbaiki backward pass milik temannya, dan melatih jaringannya. Lalu kamu mencari tahu di mana jaringannya salah, dan memberi tahu Rina untuk kartu mana jaringan ini bisa dipakai.",
      },
      {
        title: "Tulis forward pass-nya",
        prompt:
          "Setiap gambar adalah 64 nilai dari 0 sampai 16, seperti yang ini. Di kodenya, semuanya sudah dibagi 16, dan 200 gambar terakhir disisihkan sebagai test set.\n\nTulis isi `network`: function ini menerima tabel dengan satu gambar per baris, dan mengembalikan dua tabel. Pertama hasil dari hidden neuron, dengan ReLU, lalu peluang kesepuluh angka, dengan `softmax`. Baris terakhir mencetak loss sebelum training. Dengan sepuluh peluang yang sama besar, loss-nya 2,3",
        cases: ["weight-nya lebih besar, dan bias-nya bukan 0"],
        hints: [
          "Ada dua layer yang berurutan. Yang pertama berakhir dengan ReLU, dan yang kedua dengan softmax",
          "Skor sebuah layer adalah input-nya @ weight-nya, ditambah bias-nya. Input layer kedua adalah hasil dari layer pertama",
          "hidden itu np.maximum(0, X @ W1 + start1). Hitung skor kedua dari hidden, W2, dan start2, lalu return hidden bersama softmax dari skor itu",
        ],
      },
      {
        title: "Perbaiki backward pass milik teman Rina",
        prompt:
          "Komentar di kodenya menunjukkan backward pass milik teman Rina. Kalau beberapa kemiringannya diukur dengan perubahan kecil, hasilnya tidak cocok. Ada dua hal yang kurang. Tulis lagi keempat barisnya, seperti seharusnya: `back`, `back_hidden`, `slope_W1`, dan `slope_W2`. Loss-nya adalah rata-rata dari semua baris",
        hints: [
          "Telusuri forward pass-nya dari ujung ke awal. Untuk setiap langkah, cek apakah kemiringannya ada di baris-baris milik temannya",
          "Salah satu langkahnya menghitung rata-rata dari 300 baris, dan langkah yang lain adalah ReLU. Keduanya tidak ada di baris milik temannya",
          "Bagi back dengan jumlah barisnya, dan kalikan back_hidden dengan kemiringan ReLU. Dua baris lainnya sudah benar",
        ],
      },
      {
        title: "Latih jaringannya dari awal yang lebih baik",
        prompt:
          "Kemiringannya sekarang benar, dan dipakai di `step(picked)`. Function itu menerima nomor beberapa baris, lalu mengambil satu langkah dengan baris itu saja. Tapi jaringannya masih bilang 8 untuk setiap gambar. Teman Rina memulai dengan `np.zeros((64, 16))` dan `np.zeros((16, 10))`, dan kalau isinya cuma nol, weight-nya tidak pernah berubah.\n\nBuat `W1` dan `W2` yang lebih baik dengan `rng.normal(0, 0.1, shape)`. Lalu latih 20 epoch dengan batch berisi 20, dan acak lagi ke-300 barisnya di setiap epoch. Setelah itu, jaringannya harus bisa membaca lebih dari 80% test set",
        hints: [
          "Kamu butuh dua hal: weight yang berbeda untuk setiap neuron, dan loop untuk epoch dengan loop untuk batch di dalamnya",
          "Di setiap epoch, rng.permutation(300) memberi urutan baru. Telusuri urutan itu dalam potongan berisi 20, dan berikan setiap potongan ke step",
          "Bentuknya tetap (64, 16) dan (16, 10). Loop dalamnya for at in range(0, 300, 20), dan satu batch adalah order[at:at + 20]",
        ],
      },
      {
        title: "Cari angka yang paling sering salah dibaca",
        prompt:
          "Jaringannya membaca 92% dari test set dengan benar. Rina mau tahu angka mana yang paling sering salah. Untuk setiap angka dari 0 sampai 9, hitung berapa bagian gambar angka itu yang dibaca dengan benar. Cetak angka yang bagiannya paling rendah, lalu bagian itu, dibulatkan 2 desimal",
        cases: ["training-nya mulai dari weight acak yang lain"],
        hints: [
          "Kamu membandingkan kesalahan untuk setiap kelompok lagi. Kali ini ada sepuluh kelompok, satu untuk setiap angka",
          "guess[y_test == d] berisi jawaban untuk semua gambar angka d. Berapa bagian dari jawaban itu yang isinya d?",
          "Buat list berisi np.mean(guess[y_test == d] == d) untuk kesepuluh angka. Nomor slot dari np.argmin sekaligus adalah angkanya",
        ],
      },
      {
        title: "Coba hasil pindaian dari perpustakaan lain",
        prompt:
          "Perpustakaan kedua mengirim hasil pindaiannya. Alat pindai mereka menaruh setiap angka satu kotak lebih ke kanan, dan gambar-gambar itu ada di `X_moved`. Pertama untuk `X_test` lalu untuk `X_moved`, cetak dua angka, dibulatkan 2 desimal: bagian gambar yang dibaca dengan benar, dan seberapa yakin jaringannya. Untuk itu, ambil peluang tertinggi di setiap baris, lalu hitung rata-ratanya",
        cases: ["alat pindainya menaruh setiap angka satu kotak ke kiri"],
        hints: [
          "Kamu mengajukan dua pertanyaan yang sama soal dua tabel, jadi dengan loop kamu tidak perlu menulisnya dua kali",
          "network(rows)[1] berisi sepuluh peluang untuk setiap baris. Dengan axis=1, argmax memberi angka dengan peluang tertinggi di setiap baris, dan max memberi peluang itu sendiri",
          "Buat loop untuk [X_test, X_moved]. Angka pertama adalah rata-rata dari chances.argmax(axis=1) == y_test, dan angka kedua adalah rata-rata dari chances.max(axis=1)",
        ],
      },
      {
        title: "Beri tahu Rina kartu mana yang bisa dibaca",
        question:
          'Rina menulis: "92%! Dan untuk kebanyakan kartu, jaringannya lebih dari 90% yakin. Malam ini akan kusuruh membaca kartu semua perpustakaan." Jawab Rina dengan yang kamu lihat. Dari 13 angka delapan, yang dibaca benar cuma 9. Dari pindaian yang bergeser, yang benar 44%, padahal di sana jaringannya rata-rata masih 75% yakin. Beri tahu kapan jaringannya bisa dipercaya, kapan tidak, dan apa yang harus dilakukan dengan kartu baru.',
        sample:
          "Jangan malam ini. Angka 92% itu cuma untuk kartu dari alat pindaimu sendiri. Waktu setiap angka bergeser satu kotak ke kanan, yang dibaca benar cuma 44%, dan jaringannya masih 75% yakin. Peluang untuk kesepuluh angka selalu berjumlah 100%, juga kalau gambarnya tidak mirip apa pun yang dipakai waktu training. Jadi satu jawaban yang yakin tidak membuktikan apa-apa. Untuk setiap perpustakaan baru, baca dulu 200 kartu sendiri, lalu bandingkan. Kalau hasilnya jauh di bawah 92%, kita latih lagi jaringannya dengan kartu dari alat pindai itu juga. Di perpustakaanmu sendiri kamu bisa mulai, tapi awasi angka delapannya: dari 13 cuma 9 yang benar. Itu terlalu sedikit untuk memastikan, jadi ayo kita cek 100 lagi. Suruh orang melihat setiap kartu yang jaringannya tidak yakin, dan juga beberapa yang yakin setiap minggu. Kalau rata-rata yakinnya turun, berarti ada yang berubah.",
      },
    ],
  },
}
