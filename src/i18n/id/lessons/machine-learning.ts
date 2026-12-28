import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./machine-learning-advanced"
import { intermediate } from "./machine-learning-intermediate"

const ROOMS: [string, string] = ["kamar", "harga"]
const SIZE: [string, string] = ["meter persegi", "harga"]
const HILL: [string, string] = ["harga per kamar", "loss"]
const SHRUNK: [string, string] = ["luas, dari 0 sampai 1", "harga"]

export const machineLearning: LessonTexts["paths"]["machine-learning"] = {
  title: "Machine learning",
  summary: "Bikin model yang belajar harga rumah dari contoh",
  levels: {
    basic: {
      goal: "melatih model kecil dan bilang seberapa jauh dia meleset",
      needs: "Python Dasar atau JavaScript Dasar",
    },
    intermediate: {
      goal: "membedakan model yang bagus dari yang cuma kelihatan bagus",
      needs: "Machine learning Dasar, Python Menengah",
    },
    advanced: {
      goal: "membuat jaringan saraf kecil dan menjelaskan tugas tiap bagiannya",
      needs: "Machine learning Menengah",
    },
  },
  lessons: {
    "rules-or-examples": {
      title: "Aturan atau contoh",
      summary: "Kapan aturannya kamu tulis, kapan dicari dari contoh",
      blocks: [
        {
          title: "Aturan yang tidak ditulis siapa pun",
          body: "Ada pekerjaan yang aturannya bisa ditulis, misalnya diskon untuk belanja di atas 50. Ada juga yang tidak. Tanya agen properti kenapa sebuah rumah harganya 620 juta, dan dia bakal bilang sudah sering lihat rumah. Machine learning yang bakal kamu buat mirip itu: beri contoh lengkap dengan jawabannya, lalu dia mencari aturannya sendiri. Hasilnya disebut model.",
        },
        {
          title: "Kamu yang jadi mesinnya",
          prompt:
            "Rumah dengan 1 kamar laku 150 juta, yang 2 kamar 300 juta, dan yang 3 kamar 450 juta. Kali ini temukan sendiri aturannya, lalu tulis isi `guess` supaya berlaku untuk berapa pun jumlah kamarnya",
          cases: ["rumahnya punya 7 kamar", "rumahnya salah satu yang tadi"],
          hints: [
            "Lihat harganya berubah berapa kalau kamarnya tambah satu",
            "Tiap kamar menambah harga yang sama. Dari 1, 2, dan 3, kamu bisa sampai ke harganya dengan satu hitungan",
            "Kembalikan rooms dikali harga satu kamar",
          ],
        },
        {
          title: "Mana yang butuh contoh",
          question: "Gimana caranya supaya komputer bisa mengerjakan ini?",
          groups: ["Tulis aturannya", "Beri contoh"],
          items: [
            {
              text: "Kasir menambah pajak 11% ke semua barang, kecuali beras dan sayur",
              why: "Pengecualiannya bikin panjang, tapi semua langkahnya tertulis dan hasilnya selalu sama",
            },
            {
              text: "Kantor pos membaca nomor rumah yang ditulis tangan di amplop",
              why: "Kamu langsung tahu itu angka 7, tapi tidak ada yang bisa mendaftar semua cara orang menulisnya",
            },
            {
              text: "Aplikasi email mengenali pesan yang mau menipu orang",
              why: "Cara menipu terus berubah, jadi daftar kata terlarang selalu ketinggalan. Pesan yang dulu ditandai orang memperlihatkan polanya",
            },
            {
              text: "Kalender harus tahu apakah Februari 2100 punya 29 hari",
              why: "Kedengarannya seperti menebak masa depan, padahal langkahnya sama untuk tahun berapa pun",
            },
            {
              text: "Toko menghitung berapa payung yang bakal terjual minggu depan",
              why: "Hasilnya satu angka, mirip pajak, tapi tidak ada yang tahu langkah pastinya. Penjualan minggu-minggu lalu jadi petunjuknya",
            },
          ],
          hint: "Tanya ini untuk tiap kartu: bisa tidak semua langkahnya ditulis, sampai orang asing pun selalu benar?",
        },
        {
          title: "Ulasan palsu",
          question:
            "Sebuah toko mau komputernya belajar mengenali ulasan palsu. Ada 5.000 ulasan, tapi belum pernah ada yang mengecek mana yang palsu. Apa yang dibutuhkan duluan?",
          options: [
            "Orang yang menandai mana yang palsu",
            "Komputer yang lebih cepat",
            "Lebih banyak lagi ulasan seperti ini",
          ],
          why: "Tanpa jawaban, itu belum jadi contoh. Menambah ulasan tanpa jawaban masalahnya tetap sama",
        },
      ],
    },
    "features-and-labels": {
      title: "Fitur dan label",
      summary: "Ubah rumah jadi angka",
      blocks: [
        {
          title: "Satu rumah, satu baris",
          body: "Model tidak bisa melihat rumah. Dia cuma menerima angka. Yang sudah kamu tahu, misalnya jumlah kamar, disebut fitur. Yang mau kamu cari tahu, yaitu harganya, disebut label. Satu rumah jadi satu baris: {{list|array}} kecil dengan fitur di depan dan label di belakang. Harga di sini dalam juta rupiah, jadi 620 artinya Rp620 juta.",
          python:
            "house = [3, 620]\nprint(house[0]) # 3 kamar\nprint(house[1]) # harga 620\n\nhouses = [[1, 220], [2, 380]]\nprint(houses[1]) # [2, 380]",
          code: "const house = [3, 620]\nconsole.log(house[0]) // 3 kamar\nconsole.log(house[1]) // harga 620\n\nconst houses = [[1, 220], [2, 380]]\nconsole.log(houses[1]) // [2,380]",
        },
        {
          title: "Angka sama, tugas beda",
          question:
            "Tiap aplikasi di sini harus menebak sesuatu. Bagi aplikasinya, ini termasuk apa?",
          groups: ["Fitur", "Label"],
          items: [
            {
              text: "Harga rumah, untuk situs yang memberi saran harga ke penjual",
              why: "Situsnya belum tahu harganya. Justru itu yang harus dicari",
            },
            {
              text: "Harga rumah, untuk bank yang menebak pinjamannya bakal kamu lunasi atau tidak",
              why: "Bank sudah tahu harganya. Yang mau dicari tahu adalah uangnya bakal kembali atau tidak",
            },
            {
              text: "Suhu hari ini, untuk toko yang menebak penjualan es krim besok",
              why: "Toko bisa melihatnya di termometer sebelum menebak. Yang belum ada itu penjualannya",
            },
            {
              text: "Suhu besok, untuk aplikasi cuaca",
              why: "Belum ada yang bisa mengukur suhu besok, jadi itu yang harus dicari aplikasinya",
            },
            {
              text: "Jumlah kamar sebuah rumah, untuk aplikasi yang menebaknya dari luas rumah",
              why: "Biasanya jumlah kamar sudah diketahui, tapi aplikasi ini cuma dapat luasnya. Jumlah kamarnya yang harus dicari",
            },
            {
              text: "Jumlah kata di sebuah esai, untuk aplikasi yang menilai esai",
              why: "Aplikasi bisa menghitungnya begitu esainya masuk",
            },
          ],
          hint: "Tanya ini untuk tiap kartu: waktu harus menebak, aplikasinya sudah tahu ini belum?",
        },
        {
          title: "Labelnya saja",
          prompt:
            "Cetak label tiap rumah, masing-masing di barisnya sendiri, berapa pun jumlah rumahnya",
          cases: ["ada 3 rumah"],
          hints: [
            "Dari dua angka itu, mana yang mau kamu cari tahu?",
            "Datangi rumahnya satu per satu dengan loop. Yang sedang kamu pegang juga sebuah {{list|array}} kecil",
            "Di dalam loop, cetak slot 1 dari rumah itu",
          ],
        },
        {
          title: "Kata bukan angka",
          prompt:
            "Untuk taman, agennya menulis yes (ada) atau no (tidak), padahal model butuh angka. Cetak baris untuk rumah ini: jumlah kamar, lalu 1 kalau ada taman atau 0 kalau tidak, lalu harganya",
          cases: ["tamannya tidak ada"],
          hints: [
            "Angka di tengah bergantung pada katanya, jadi harus ada yang memutuskan",
            "Mulai dari 0, dan ubah jadi 1 cuma kalau katanya yes. Rumah tanpa taman tetap 0",
            '{{Mulai sebuah variabel dari 0, lalu pakai if dengan garden == "yes"|Pakai let untuk angkanya dan if dengan garden === "yes"}}. Setelah itu cetak {{list|array}} berisi ketiga nilainya',
          ],
        },
        {
          title: "Makanan telat",
          question:
            "Aplikasi pesan makanan mau memberi tahu berapa menit lagi pesanan sampai. Dia belajar dari pesanan lama. Mana yang jadi label?",
          options: [
            "Jarak dari dapurnya",
            "Jumlah pesanan yang masuk lebih dulu",
            "Berapa menit pengantaran tiap pesanan lama",
          ],
          why: "Label itu yang mau kamu cari tahu. Dua yang lain sudah kamu tahu begitu pesanan masuk, jadi itu fitur",
        },
      ],
    },
    "draw-a-line": {
      title: "Tarik garis",
      summary: "Model itu tebakan yang punya kenop",
      blocks: [
        {
          title: "Satu kenop",
          body: "Model paling sederhana punya satu kenop, seperti kenop kompor: harga satu kamar. Untuk menebak harga rumah, jumlah kamarnya dikali angka di kenop itu. Kalau semua tebakannya digambar di grafik, jadinya garis lurus, dan memutar kenop membuat garisnya makin miring atau makin landai. Belajar artinya mencari posisi yang garisnya paling pas dengan rumah-rumahnya.",
        },
        {
          title: "Buat tebakan",
          prompt:
            "Kenopnya `perRoom`. Tulis isi `guess`, supaya mengembalikan harga untuk jumlah kamar tertentu. Grafiknya menampilkan rumah-rumahnya, dan garismu muncul setelah kamu jalankan",
          cases: ["kenopnya di 200", "rumahnya punya 5 kamar"],
          axes: ROOMS,
          hints: [
            "Tebakannya bergantung pada dua hal: jumlah kamar dan posisi kenop",
            "Pakai nama kenopnya, bukan angka di dalamnya, supaya tebakannya ikut berubah saat kenopnya diputar",
            "Kembalikan rooms dikali perRoom",
          ],
        },
        {
          title: "Putar kenopnya",
          prompt:
            "Garismu tadi terlalu rendah. Buat sendiri `perRoom`{{| dengan const}}, lalu cari nilai yang bikin keempat tebakan meleset paling jauh 30 dari harga asli. Coba beberapa angka dan perhatikan garisnya",
          axes: ROOMS,
          hints: [
            "150 terlalu rendah. Coba yang lebih tinggi, lalu lihat apakah garis putus-putusnya memendek",
            "Bagi harga dengan jumlah kamarnya untuk tahu harga satu kamar di rumah itu. Hasil keempat rumah tidak sama, jadi cari yang di tengah-tengah",
            "Letaknya antara 197 dan 205",
          ],
        },
        {
          title: "Dua kali lipat",
          question:
            "Kenop ini kamu putar dari 150 ke 300. Apa yang terjadi pada garisnya?",
          options: [
            "Seluruh garisnya naik 150",
            "Cuma tebakan untuk 1 kamar yang berubah",
            "Jadi dua kali lebih curam, dan tetap mulai dari 0",
          ],
          why: "Semua tebakan jadi dua kali lipat, dan dua kali 0 tetap 0. Model ini cuma bisa memiringkan garisnya, bukan mengangkatnya",
        },
      ],
    },
    "how-wrong": {
      title: "Seberapa meleset",
      summary: "Satu angka untuk semua kesalahan",
      blocks: [
        {
          title: "Satu kotak untuk tiap selisih",
          body: "Untuk mencari kenop terbaik, komputer butuh satu angka yang bilang seberapa jauh garisnya meleset. Ambil selisih tiap rumah: tebakan dikurangi harga asli. Kuadratkan, alias kalikan dengan dirinya sendiri. Minus dikali minus jadi plus, jadi terlalu rendah dan terlalu tinggi dihitung sama, dan satu selisih 40 lebih berat dari empat selisih 10. Rata-rata semuanya itu loss kita. Makin kecil makin bagus.",
        },
        {
          title: "Satu selisih",
          prompt:
            "Hitung selisih rumah ini, tebakan dikurangi harga asli, lalu cetak selisih itu setelah dikuadratkan",
          cases: ["tebakannya kurang 50", "tebakannya tepat"],
          hints: [
            "Kamu butuh tebakannya dulu. Bagaimana cara model menebak?",
            "Tebakannya jumlah kamar dikali kenop, dan jumlah kamar ada di slot 0. Kurangi dengan slot 1",
            "Simpan selisihnya di {{variabel|const}} miss, lalu cetak miss dikali miss",
          ],
        },
        {
          title: "Semuanya",
          prompt:
            "Loss ini namanya mean squared error. Tulis isi loop, supaya `{{total|sum}}` bertambah dengan selisih tiap rumah yang dikuadratkan. Setelah itu grafiknya menggambar function buatanmu untuk tiap kenop dari 100 sampai 300",
          cases: ["kenopnya di 190", "kenopnya di 0"],
          axes: HILL,
          hints: [
            "Ini sama dengan langkah sebelumnya, tapi sekali untuk tiap rumah, dan dijumlahkan, bukan dicetak",
            "Hitung selisih rumah yang sedang kamu pegang, lalu masukkan {{total|sum}} ditambah sesuatu kembali ke {{total|sum}}",
            "Pertama {{variabel|const}} miss dari house[0], perRoom, dan house[1]. Lalu {{total jadi total|sum jadi sum}} ditambah miss dikali miss",
          ],
        },
        {
          title: "Pilih kenop yang lebih bagus",
          prompt:
            "Dua orang masing-masing punya kenop andalan. Cetak kenop yang loss-nya lebih kecil",
          cases: [
            "ana punya 190 dan budi punya 230",
            "ana punya 205 dan budi punya 180",
          ],
          hints: [
            "Kamu sudah punya function yang bilang seberapa meleset sebuah kenop",
            "Panggil loss untuk keduanya, lalu bandingkan hasilnya. Yang dicetak kenopnya, bukan loss-nya",
            "if yang mengecek loss(ana) < loss(budi) mencetak ana, dan else mencetak budi",
          ],
        },
        {
          title: "Totalnya sama",
          question:
            "Model A meleset 10 di masing-masing dari empat rumah. Model B tepat di tiga rumah dan meleset 40 di satu rumah. Mana yang loss-nya lebih kecil?",
          options: [
            "A, karena satu selisih besar lebih berat hitungannya",
            "B, karena tiga tebakannya tepat",
            "Sama saja, total melesetnya sama-sama 40",
          ],
          why: "A punya empat kali 100, jadi rata-ratanya 100. B punya satu 1.600 dan tiga nol, jadi rata-ratanya 400",
        },
      ],
    },
    "which-way-is-down": {
      title: "Mana arah turun",
      summary: "Cari kenop yang lebih bagus tanpa melihat yang terbaik",
      blocks: [
        {
          title: "Bukit berkabut",
          body: "Kalau kenopnya cuma satu, semua posisinya bisa dicoba. Kalau ada ribuan, tidak bisa. Jadi bayangkan loss sebagai bukit berkabut tebal. Posisimu itu angka di kenop, ketinggianmu itu loss, dan kamu mau ke lembah. Lembahnya tidak kelihatan, tapi kakimu bisa merasakan arah turun. Melangkah ke situ, lalu rasakan lagi.",
        },
        {
          title: "Rasakan tanahnya",
          prompt:
            "Kamu berdiri di `perRoom`. Cetak `turn up` (naikkan) kalau loss-nya lebih kecil saat kenopnya naik 1. Kalau tidak, cetak `turn down` (turunkan)",
          cases: ["kamu berdiri di 250", "kamu berdiri di 199"],
          axes: HILL,
          hints: [
            "Merasakan artinya: hitung loss di dua tempat, lalu bandingkan",
            "Satu tempat itu posisimu sekarang, satunya lagi kenop yang 1 lebih tinggi. Kamu tidak perlu tahu lembahnya di mana",
            "Bandingkan loss(perRoom + 1) dengan loss(perRoom) di if, dan cetak satu kata di tiap bagiannya",
          ],
        },
        {
          title: "Seberapa curam",
          body: "Sekarang ukur. Berdiri di 190, lalu lihat loss di 1 lebih tinggi dan 1 lebih rendah. Jarak dua titik itu 2, jadi setengah selisih kedua loss itu adalah kemiringan (slope): securam apa bukitnya tepat di tempatmu berdiri. Di bawah nol, loss turun saat kenop dinaikkan. Di atas nol, loss naik. Di dekat lembah, angkanya mendekati 0.",
        },
        {
          title: "Kemiringan di mana saja",
          prompt:
            "Tulis isi `slope`, supaya mengembalikan kemiringan di posisi kenop mana pun",
          cases: ["kamu berdiri di 220", "kamu berdiri di 200"],
          hints: [
            "Hitungannya sama dengan di langkah bacaan, tapi untuk kenop berapa pun yang masuk",
            "191 itu kenopnya ditambah 1, dan 189 itu kenopnya dikurangi 1",
            "Kurangi loss di perRoom + 1 dengan loss di perRoom - 1, bagi dua, lalu return. Tanda kurungnya penting",
          ],
        },
        {
          title: "Ambil satu langkah",
          prompt:
            "Geser `perRoom` ke arah loss yang lebih kecil, sebesar seperseratus kemiringannya. Di 100 kemiringannya -1500, dan kenopnya harus naik 15. Di 300 kemiringannya 1500, dan kenopnya harus turun 15",
          cases: ["kamu mulai di 300", "kamu sudah di lembah, di 200"],
          axes: HILL,
          hints: [
            "Di 100 kemiringannya -1500, padahal lembahnya di angka yang lebih tinggi. Jadi tanda kemiringan dan arah jalanmu berlawanan",
            "Melawan kemiringan artinya perRoom dikurangi kemiringan itu. Cukup seperseratusnya",
            "Masukkan perRoom dikurangi slope(perRoom) dikali 0.01 kembali ke perRoom",
          ],
        },
        {
          title: "Tanah datar",
          question:
            "Kamu berjalan menuruni bukit ini. Sekarang kemiringannya 0 dan loss-nya 325. Artinya apa?",
          options: [
            "Ada yang rusak, harusnya loss-nya juga 0",
            "Ini hasil terbaik yang bisa dicapai model ini",
            "Langkah berikutnya bakal besar",
          ],
          why: "Bukit ini cuma punya satu lembah, jadi datar artinya kamu sudah di dasarnya. Rumah-rumahnya tidak berada di satu garis lurus, jadi garis terbaik pun masih meleset 10 atau 20, dan kalau dikuadratkan jadi kelihatan besar",
        },
      ],
    },
    "step-size": {
      title: "Ukuran langkah",
      summary: "Terlalu besar kelewatan, terlalu kecil tidak sampai",
      blocks: [
        {
          title: "Seberapa jauh melompat",
          body: "Kemiringan memberi tahu arahnya. Seberapa besar langkahnya, kamu yang tentukan: kalikan dengan angka kecil yang disebut learning rate. Seperseratus tadi salah satu pilihan. Terlalu kecil, kamu maju sedikit-sedikit dan hampir tidak ke mana-mana. Terlalu besar, tiap lompatan melewati lembah, lalu mendarat lebih tinggi dari yang terakhir. Cara jalan ini disebut gradient descent. Gradient itu kemiringan semua kenop sekaligus.",
        },
        {
          title: "Jalan terus",
          prompt:
            "Loop ini menghitung `step` dari 0 sampai 9, jadi jalan 10 kali. Tulis apa yang terjadi di tiap putaran: `perRoom` geser satu langkah ke arah loss yang lebih kecil, sebesar yang ditentukan `rate`. `{{round|Math.round}}` membulatkan angkanya sebelum dicetak",
          cases: ["rate-nya 0.02", "kamu mulai di 300"],
          axes: HILL,
          hints: [
            "Ini langkah yang sudah pernah kamu ambil, cuma seperseratusnya diganti angka lain",
            "Di tiap putaran, kemiringannya harus diukur lagi, karena kamu berdiri di tempat yang berbeda",
            "Masukkan perRoom dikurangi rate dikali slope(perRoom) kembali ke perRoom",
          ],
        },
        {
          title: "Pilih rate-nya",
          prompt:
            "Rumah-rumah ini lebih besar, jadi bukitnya lebih curam. Di sini 0.04 yang tadi malah terlempar, dan dengan 0.001 dia masih jauh setelah 10 langkah. Buat `rate` sendiri, supaya hasil akhirnya berjarak kurang dari 1 dari lembah di 200",
          axes: HILL,
          hints: [
            "Coba angka di antara keduanya, lalu lihat titik-titiknya. Maju sedikit-sedikit, atau melompat dari sisi ke sisi?",
            "Kalau majunya sedikit-sedikit, besarkan. Kalau lompatannya makin jauh, kecilkan. Coba 0.005, lalu beberapa kali lipatnya",
            "Angka berapa pun dari 0.01 sampai 0.025 bakal sampai",
          ],
        },
        {
          title: "Angka yang aneh",
          question:
            "Seorang rekan setim mencetak kenopnya setelah tiap langkah: 100, 400, -200, 1000. Apa yang harus dia ubah?",
          options: [
            "Tidak ada, cuma kurang banyak langkah",
            "Kecilkan learning rate-nya",
            "Besarkan learning rate-nya",
          ],
          why: "Tiap lompatan mendarat di sisi lembah yang lain, dan lebih jauh dari sebelumnya. Menambah langkah cuma bikin makin parah",
        },
      ],
    },
    "same-scale": {
      title: "Skala yang sama",
      summary: "Kenapa angka besar mengacaukan langkahnya",
      blocks: [
        {
          title: "Keran yang terlalu sensitif",
          body: "Ganti jumlah kamar dengan meter persegi, dan langkah yang tadinya berhasil jadi kacau. Kenop naik 1 sekarang bisa menggeser tebakan sampai 200, bukan 4, mirip keran air panas yang disentuh sedikit langsung mendidih. Rate yang kecil sekali bisa menolong di sini, tapi tidak untuk dua kenop yang skalanya beda. Cara gampangnya scaling: bagi semua luas dengan yang terbesar.",
          python:
            "# meter persegi, terbesarnya 200\nprint(50 / 200) # 0.25\nprint(200 / 200) # 1.0",
          code: "// meter persegi, terbesarnya 200\nconsole.log(50 / 200) // 0.25\nconsole.log(200 / 200) // 1",
        },
        {
          title: "Cari yang terbesar",
          prompt:
            "Telusuri semua luasnya, supaya `biggest` berisi yang terbesar saat dicetak",
          cases: ["luasnya 90 dan 60", "yang terbesar ada di akhir"],
          hints: [
            "Lewati rumahnya satu per satu, dan ingat yang terbesar sejauh ini",
            "Ubah biggest cuma kalau luas yang kamu pegang mengalahkannya",
            "Loop sizes dengan if di dalamnya: kalau size > biggest, masukkan size ke biggest",
          ],
        },
        {
          title: "Kecilkan, lalu jalan",
          prompt:
            "Isi `rows` dengan semua rumah: luasnya dibagi `biggest`, harganya tetap. Sisa kodenya lalu mengambil 20 langkah. Dengan angka sekecil ini, rate-nya bisa jauh lebih besar, 0.5",
          cases: ["ada dua rumah, dan yang terbesar 100"],
          axes: SIZE,
          hints: [
            "Tiap rumah jadi baris baru dengan bentuk yang sama: luas dan harga",
            "Buat loop untuk houses, dan {{append satu list|push satu array}} kecil tiap putaran. Yang berubah cuma angka pertamanya",
            "Di dalam loop, {{append list|push array}} berisi house[0] / biggest dan house[1]",
          ],
        },
        {
          title: "Rumah baru",
          prompt:
            "Kenopnya berakhir di 800, yaitu tebakannya untuk rumah dengan luas terbesar. Dia belajar dari luas yang sudah dibagi 200. Tulis isi `guess`, supaya bisa dipakai untuk luas dalam meter persegi",
          cases: [
            "luas rumahnya 50 meter persegi",
            "rumah terbesarnya 160 meter persegi",
          ],
          axes: SIZE,
          hints: [
            "120 dikali 800 itu 96.000. Terlalu mahal untuk sebuah rumah, jadi ada yang kurang",
            "Kenopnya dipelajari dari luas yang dibagi 200. Rumah baru harus diubah dengan cara yang sama",
            "Bagi size dengan biggest dulu, baru kalikan dengan perSize",
          ],
        },
        {
          title: "Lebih besar dari semuanya",
          question:
            "Model ini belajar dengan luas yang dibagi 200. Sekarang ada yang bertanya soal rumah 250 meter persegi. Angka berapa yang kamu masukkan?",
          options: [
            "1, jadi kali ini dibagi 250",
            "1.25, tetap dibagi 200",
            "1, karena itu yang tertinggi yang dia kenal",
          ],
          why: "Kenopnya cocok dengan luas yang dibagi 200, jadi pembaginya tidak pernah berubah. Tapi di datanya tidak ada rumah sebesar ini, jadi jangan terlalu percaya tebakannya",
        },
      ],
    },
    "two-knobs": {
      title: "Dua kenop",
      summary: "Angkat garisnya, miringkan, dan biarkan dia mencari keduanya",
      blocks: [
        {
          title: "Tanahnya juga bayar",
          body: "Satu kenop cuma bisa memiringkan garis yang mulai dari 0. Di bagian lain kota, tanah kosongnya saja sudah ada harganya, jadi garisnya harus mulai lebih tinggi. Untuk itu ada kenop kedua: `start` mengangkat seluruh garis, dan `perSize` memiringkannya. Keduanya melangkah dengan satu learning rate, jadi besar kemiringannya tidak boleh terlalu beda. Itu juga alasan luasnya harus dikecilkan.",
          python:
            "start = 100\nper_size = 800\n\n# luas 0.5, sudah dikecilkan\nprint(start + 0.5 * per_size) # 500.0",
          code: "const start = 100\nconst perSize = 800\n\n// luas 0.5, sudah dikecilkan\nconsole.log(start + 0.5 * perSize) // 500",
        },
        {
          title: "Tebakan dengan dua kenop",
          prompt:
            "Tulis isi `guess` untuk luas dalam meter persegi. Kedua kenopnya dipelajari dengan luas yang dibagi 200",
          cases: [
            "cuma ada tanah, jadi luas rumahnya 0",
            "kenopnya di 50 dan 600",
          ],
          axes: SIZE,
          hints: [
            "Harga tanahnya sama untuk semua rumah. Cuma sisanya yang bergantung pada luas",
            "Kecilkan luasnya seperti di pelajaran sebelumnya, kalikan dengan satu kenop, lalu tambahkan kenop lainnya",
            "Kembalikan start ditambah size / 200 dikali perSize",
          ],
        },
        {
          title: "Satu kenop dulu",
          prompt:
            "Cetak kemiringan untuk `start`: seberapa cepat loss berubah kalau cuma `start` yang bergerak dan `perSize` tetap di tempatnya",
          cases: ["start di 150", "start sudah pas dan perSize di 700"],
          hints: [
            "Ini kemiringan yang sama seperti tadi. Lihat loss di 1 lebih tinggi dan 1 lebih rendah, tapi untuk kenop yang mana?",
            "loss sekarang menerima dua kenop. Ubah yang pertama, dan teruskan yang kedua apa adanya",
            "Setengah dari loss(start + 1, perSize) dikurangi loss(start - 1, perSize). Tanda kurungnya penting",
          ],
        },
        {
          title: "Dua-duanya sekaligus",
          prompt:
            "Di tiap putaran, `a` adalah kemiringan untuk `start` dan `b` untuk `perSize`. Keduanya diukur sebelum ada yang bergerak. Sekarang geser kedua kenop satu langkah ke arah loss yang lebih kecil, dengan `rate` yang sama",
          cases: ["langkahnya cuma 1", "harga rumahnya lebih murah"],
          axes: SHRUNK,
          hints: [
            "Ada dua kenop, jadi ada dua baris, dan masing-masing mirip langkah yang sudah kamu kenal",
            "Tiap kenop melawan kemiringannya sendiri. Kemiringannya sudah dihitung, jadi pakai a dan b",
            "start jadi start dikurangi rate dikali a. Lakukan yang sama untuk perSize dengan b",
          ],
        },
        {
          title: "{{Hal yang sama dengan library|Hal yang sama di Python}}",
          body: "{{Di pekerjaan, loop ini jarang ditulis sendiri. Dengan scikit-learn,|Kebanyakan orang mengerjakan ini di Python.}} `fit` mencari kedua kenop: `intercept_` itu start, dan `coef_` berisi perSize. Dia tidak berjalan, karena untuk garis lurus kenop terbaiknya bisa dihitung langsung.\n\nModel yang lebih besar, seperti di balik chatbot, tidak bisa begitu. Dia juga menuruni bukit, dengan kenop jauh lebih banyak yang disebut weight, dan cara lebih cepat menghitung kemiringannya.",
          code: "from sklearn.linear_model import LinearRegression\n\n# satu list kecil berisi fitur untuk tiap rumah\nsizes = [[0.25], [0.5], [0.75], [1]]\nprices = [310, 490, 690, 910]\n\nmodel = LinearRegression()\nmodel.fit(sizes, prices)\n\nprint(round(model.intercept_)) # 100\nprint(round(model.coef_[0])) # 800",
        },
        {
          title: "Rumah yang lebih luas",
          question:
            "Model ini punya start 100 dan perSize 800, dengan luas yang dibagi 200. Kalau rumahnya lebih luas 50 meter persegi, tebakannya naik berapa?",
          options: ["200", "300", "800"],
          why: "50 dibagi 200 itu 0,25, dan 0,25 dikali 800 itu 200. start sudah ada di harganya, jadi tidak ditambahkan lagi",
        },
      ],
    },
    "keep-some-back": {
      title: "Sisihkan sebagian",
      summary: "Uji dengan rumah yang belum pernah dia lihat",
      blocks: [
        {
          title: "Sembunyikan beberapa rumah",
          body: "Murid yang menghafal kunci jawaban latihan bakal benar semua di latihan, lalu gagal di ujian. Model juga bisa begitu. Jadi sembunyikan beberapa rumah sebelum dia belajar. Yang dipakai belajar disebut training set, yang disembunyikan disebut test set. Acak dulu, supaya yang disembunyikan tidak besar semua. Yang di sini sudah diacak.",
        },
        {
          title: "Bagi dua",
          prompt:
            "Masukkan 6 rumah pertama ke `train` dan semua sisanya ke `test`. Sambil jalan, `{{len(train)|train.length}}` memberi tahu sudah terisi berapa",
          cases: ["ada 7 rumah", "ada 9 rumah"],
          hints: [
            "Datangi rumahnya sekali jalan. Untuk tiap rumah, putuskan masuk ke mana",
            "Sudah ada berapa di train? Dari angka itu kamu tahu masih ada tempat atau tidak",
            "Di dalam loop: kalau {{len(train)|train.length}} di bawah 6, {{append|push}} rumahnya ke train, kalau tidak, ke test",
          ],
        },
        {
          title: "Tebakan asal",
          prompt:
            "Minimal, model harus lebih jago dari baseline: orang yang asal menyebut harga rata-rata untuk semua rumah. Tulis isi `averageOf`, supaya mengembalikan harga rata-rata dari kumpulan rumah mana pun",
          cases: [
            "ada dua rumah, seharga 300 dan 500",
            "ada satu rumah, seharga 450",
          ],
          hints: [
            "Rata-rata itu totalnya dibagi jumlahnya",
            "Jumlahkan harganya dengan loop, seperti {{langkah kaki harian di Python|keranjang belanja di JavaScript}} Dasar. Harganya ada di slot 1 tiap baris",
            "Mulai {{total|sum}} dari 0, tambahkan row[1] di dalam loop, dan setelahnya return {{total / len(rows)|sum / rows.length}}",
          ],
        },
        {
          title: "Ujian sebenarnya",
          prompt:
            "Sekarang bandingkan keduanya di rumah-rumah test. Untuk tiap rumah, tambahkan selisih dari `guess` yang dikuadratkan ke `modelSum`, dan selisih dari `average` yang dikuadratkan ke `lazySum`. Dua rumah itu sedikit sekali, ujian sungguhan pakai lebih banyak",
          cases: ["cuma ada satu rumah test, 100 meter persegi seharga 510"],
          hints: [
            "Ini loss lagi, dua kali. Bedanya cuma tebakannya dari mana",
            "Tebakan model itu guess(house[0]). Tebakan asal selalu average. Harga aslinya house[1]",
            "Buat satu selisih untuk masing-masing, kuadratkan, lalu tambahkan ke modelSum atau ke lazySum",
          ],
        },
        {
          title: "Terlalu bagus",
          question:
            "Model lain punya loss 12 di rumah training dan 40.000 di rumah test. Tebakan asal dapat 32.500 di test. Apa yang terjadi?",
          options: [
            "Modelnya bagus, 12 itu hampir sempurna",
            "Rumah test-nya aneh, jadi pilih yang lain",
            "Dia cuma jago untuk rumah yang sudah pernah dilihat",
          ],
          why: "Untuk rumah yang belum pernah dia lihat, hasilnya lebih buruk daripada selalu menyebut rata-rata. Memilih ujian yang lebih gampang cuma menutupi masalahnya",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Rumah ini harganya berapa",
      summary: "Latih model untuk agen properti, lalu uji",
      blocks: [
        {
          title: "Sari jualan rumah",
          body: "Sari ditanya hal yang sama setiap hari: rumah saya laku berapa? Tahun ini dia menjual delapan rumah, dan mencatat luas dan harga masing-masing. Sari mau alat kecil di website-nya yang menebak harga dari luas. Kamu akan menyiapkan rumah-rumahnya, melatih model dengan enam di antaranya, lalu mencari tahu apakah hasilnya bagus.",
        },
        {
          title: "Siapkan rumahnya",
          prompt:
            "Tiap rumah berisi luas dan harga, tanpa urutan tertentu. Masukkan 6 yang pertama ke `train`, dengan luas dibagi 200 (luas terbesar di antara keenamnya). Masukkan sisanya ke `test` persis seperti catatan Sari",
          cases: ["ada 7 rumah"],
          hints: [
            "Tiap rumah masuk ke salah satu dari dua daftar, dan cuma di salah satunya luasnya dikecilkan",
            "Lihat train sudah terisi berapa, supaya tahu rumahnya masuk ke mana. Yang butuh baris baru cuma yang masuk train",
            "Di dalam loop, selama {{len(train)|train.length}} di bawah 6, {{append list|push array}} berisi house[0] / 200 dan house[1] ke train. Kalau tidak, {{append|push}} rumahnya ke test",
          ],
        },
        {
          title: "Nilai sebuah garis",
          prompt:
            "Tulis isi `loss`, supaya mengembalikan seberapa jauh sebuah garis meleset di rumah-rumah training: rata-rata dari semua selisih yang dikuadratkan",
          cases: ["cuma ada satu rumah, dan garisnya kurang 10"],
          hints: [
            "Untuk satu rumah: garisnya menebak berapa, dan sejauh apa dari harga asli?",
            "Tebakannya start ditambah luas dikali perSize. Jumlahkan semua selisih yang dikuadratkan, lalu bagi dengan jumlah rumahnya",
            "Mulai {{total|sum}} dari 0, buat loop untuk train, tambahkan miss dikali miss, dan return {{total / len(train)|sum / train.length}} setelah loop",
          ],
        },
        {
          title: "Biarkan dia belajar",
          prompt:
            "Di tiap putaran, `b` adalah kemiringan untuk `perSize`. Hitung sendiri yang untuk `start`, lalu gerakkan kedua kenop. Learning rate-nya juga kamu yang pilih. Ada 500 putaran untuk sampai ke sana",
          cases: ["harga rumahnya lebih murah"],
          axes: SHRUNK,
          hints: [
            "Kemiringan untuk start itu setengah selisih dari dua loss: start 1 lebih tinggi dan start 1 lebih rendah, dengan perSize tetap. Lalu tiap kenop melawan kemiringannya sendiri",
            "Angka raksasa{{, atau error soal itu,| atau NaN}} artinya rate-mu terlalu besar. Garis yang masih meleset setelah 500 putaran artinya terlalu kecil",
            "Simpan (loss(start + 1, perSize) - loss(start - 1, perSize)) / 2 di {{variabel|const}}. Lalu start dan perSize masing-masing dikurangi kemiringannya dikali rate antara 0.2 dan 0.6",
          ],
        },
        {
          title: "Hasilnya bagus tidak",
          prompt:
            "Sari bisa saja bilang 580 untuk semua rumah, yaitu rata-rata enam rumah training. Luas di `test` masih dalam meter persegi. Bandingkan keduanya di situ, lalu cetak `model` atau `average`, mana yang loss-nya lebih kecil",
          cases: [
            "harga semua rumah test hampir sama",
            "satu selisih jauh lebih besar dari yang lain",
          ],
          hints: [
            "Keduanya menebak harga tiap rumah test. Melesetnya parah yang mana?",
            "Loop test. Tambahkan tiap selisih yang dikuadratkan ke jumlahnya masing-masing. Model belajar dari luas yang dibagi 200, jadi apa yang harus dilakukan dulu?",
            "Tebakan model itu start + (row[0] / 200) * perSize, dan yang satunya average. Kurangi masing-masing dengan row[1]. Setelah loop, if membandingkan kedua jumlahnya",
          ],
        },
        {
          title: "Jelaskan ke Sari",
          question:
            'Sari menulis: "Tebakannya hampir tepat untuk enam rumah yang dipakai belajar. Pasang di website-ku!" Jelaskan kenapa enam rumah itu belum cukup jadi bukti, apa yang harus dicek, dan dari mana kamu tahu hasilnya cukup bagus sampai modelnya layak dipakai',
          sample:
            "Model sudah melihat harga keenam rumah itu, jadi kalau tebakannya tepat di situ, itu seperti lulus ujian sambil pegang kunci jawaban. Aku menyisihkan dua rumah yang tidak dipakai belajar, dan aku lihat seberapa jauh modelnya meleset di situ. Lalu aku bandingkan dengan menyebut harga rata-rata untuk semua rumah. Kalau melesetnya tidak jelas lebih kecil dari itu, modelnya tidak perlu. Dua rumah masih sedikit, jadi aku mau mengujinya dengan lebih banyak rumah sebelum dipasang.",
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
