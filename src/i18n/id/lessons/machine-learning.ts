import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./machine-learning-advanced"
import { intermediate } from "./machine-learning-intermediate"

const ROOMS: [string, string] = ["kamar", "harga"]
const SIZE: [string, string] = ["meter persegi", "harga"]
const HILL: [string, string] = ["harga per kamar", "loss"]
const SHRUNK: [string, string] = ["luas, dari 0 sampai 1", "harga"]

export const machineLearning: LessonTexts["paths"]["machine-learning"] = {
  title: "Machine learning",
  summary:
    "Latih model yang belajar harga rumah dari contoh, lalu cari tahu sebagus apa hasilnya",
  levels: {
    basic: {
      goal: "melatih model kecil dan mengukur seberapa meleset tebakannya untuk contoh baru",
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
      summary:
        "Kapan aturannya kamu tulis sendiri, dan kapan komputer mempelajarinya dari contoh",
      blocks: [
        {
          title: "Machine learning mencari aturan dari contoh",
          body: "Untuk sebagian pekerjaan, aturannya bisa kamu tulis. Diskon untuk setiap pesanan di atas 50 cukup satu `if`. Harga rumah lebih susah. Agen properti menebaknya dari semua rumah yang pernah dilihatnya, dan tidak bisa menyebutkan langkah pastinya.\n\nMachine learning dipakai untuk pekerjaan seperti itu. Di jenis yang paling umum, supervised learning, kamu memberi komputer contoh beserta jawaban yang benar, lalu komputer mencari aturan yang cocok. Proses ini disebut training, dan hasilnya disebut model. Model juga bisa menebak harga rumah yang tidak ada di contoh.\n\nDi gambar ini, robotnya adalah komputer dan ketiga rumahnya adalah contoh. Satu jendela yang menyala berarti satu kamar, dan label harganya adalah jawabannya.",
        },
        {
          title: "Cari aturan dari tiga contoh",
          prompt:
            "Ada tiga rumah yang terjual: yang 1 kamar 150 juta, yang 2 kamar 300 juta, dan yang 3 kamar 450 juta. Kali ini kamu sendiri yang mencari aturannya. Tulis isi `guess`: function ini menerima jumlah kamar dan mengembalikan harganya dalam juta, berapa pun jumlah kamarnya",
          cases: [
            "rumahnya punya 7 kamar",
            "rumahnya salah satu dari tiga contoh tadi",
          ],
          hints: [
            "Lihat berapa perubahan harganya kalau kamarnya bertambah satu",
            "Setiap kamar menambah harga yang sama besar. Dengan satu hitungan, kamu bisa mendapat ketiga harga itu dari 1, 2, dan 3",
            "Return rooms dikali harga satu kamar",
          ],
        },
        {
          title: "Pekerjaan mana yang butuh contoh",
          question:
            "Bagaimana caranya supaya komputer bisa mengerjakan masing-masing pekerjaan ini?",
          groups: ["Tulis aturannya", "Beri contoh"],
          items: [
            {
              text: "Kasir menambah pajak 11% ke semua barang, kecuali beras dan sayur",
              why: "Pengecualiannya bikin lebih panjang, tapi semua langkahnya bisa ditulis, dan belanjaan yang sama selalu memberi pajak yang sama",
            },
            {
              text: "Kantor pos membaca nomor rumah yang ditulis tangan di amplop",
              why: "Kamu langsung tahu itu angka 7, tapi tidak ada yang bisa mendaftar semua cara orang menulisnya",
            },
            {
              text: "Aplikasi email mengenali pesan yang mau menipu orang",
              why: "Cara menipu terus berubah, jadi daftar kata terlarang cepat ketinggalan. Pesan yang dulu ditandai orang menunjukkan seperti apa penipuan itu",
            },
            {
              text: "Kalender harus tahu apakah Februari 2100 punya 29 hari",
              why: "Kedengarannya seperti ramalan, padahal ada beberapa langkah tetap yang jawabannya benar untuk tahun berapa pun",
            },
            {
              text: "Toko menghitung berapa payung yang bakal terjual minggu depan",
              why: "Hasilnya satu angka, seperti pajak, tapi tidak ada yang tahu langkah pastinya. Yang bisa dipelajari adalah penjualan minggu-minggu lalu",
            },
          ],
          hint: "Untuk setiap pekerjaan, tanyakan ini: bisakah semua langkahnya ditulis, sampai orang yang belum pernah melakukannya pun selalu benar?",
        },
        {
          title: "Yang dibutuhkan untuk mengenali ulasan palsu",
          question:
            "Sebuah toko mau melatih model yang bisa mengenali ulasan palsu. Ada 5.000 ulasan, tapi belum pernah ada yang mengecek mana yang palsu. Apa yang dibutuhkan lebih dulu?",
          options: [
            "Orang yang menandai ulasan mana yang palsu",
            "Komputer yang lebih cepat",
            "Lebih banyak lagi ulasan seperti ini",
          ],
          why: "Setiap contoh butuh jawaban yang benar, dan di sini jawabannya palsu atau asli. Tanpa itu, komputer tidak bisa mencari tahu apa kesamaan ulasan yang palsu. Kalau ulasannya ditambah tapi tetap tanpa jawaban, masalahnya sama saja. Komputer yang lebih cepat juga tidak menambah jawaban",
        },
      ],
    },
    "features-and-labels": {
      title: "Fitur dan label",
      summary: "Ubah rumah jadi angka yang bisa dipelajari model",
      blocks: [
        {
          title: "Menulis rumah sebagai fitur dan label",
          body: "Model cuma bisa bekerja dengan angka, jadi rumahnya harus diubah dulu jadi sebaris angka. Hal yang sudah kamu tahu soal rumah itu disebut fitur (feature). Di sini fiturnya jumlah kamar. Hal yang harus ditebak model disebut label, dan di sini labelnya harga.\n\nSatu rumah adalah satu {{list|array}} kecil, dengan fitur di depan dan label di belakang. Harga di materi ini dalam juta rupiah, jadi 620 artinya Rp620 juta.\n\nDi kode di bawah, `house[0]` adalah fiturnya, 3 kamar, dan `house[1]` adalah labelnya, harga 620. `houses` berisi dua rumah, satu baris untuk masing-masing. `houses[1]` itu rumah kedua, karena hitungannya mulai dari 0.",
          python:
            "house = [3, 620]\nprint(house[0]) # 3 kamar\nprint(house[1]) # harga 620\n\nhouses = [[1, 220], [2, 380]]\nprint(houses[1]) # [2, 380]",
          code: "const house = [3, 620]\nconsole.log(house[0]) // 3 kamar\nconsole.log(house[1]) // harga 620\n\nconst houses = [[1, 220], [2, 380]]\nconsole.log(houses[1]) // [2,380]",
        },
        {
          title: "Angka yang sama bisa jadi fitur atau label",
          question:
            "Setiap aplikasi di sini harus menebak sesuatu. Angka ini perannya apa untuk aplikasi itu?",
          groups: ["Fitur", "Label"],
          items: [
            {
              text: "Harga rumah, untuk situs yang memberi saran harga ke penjual",
              why: "Situsnya belum tahu harganya. Angka itulah yang harus ditebak",
            },
            {
              text: "Harga rumah, untuk bank yang menebak pinjamannya bakal kamu lunasi atau tidak",
              why: "Bank sudah tahu harganya. Yang harus ditebak adalah pinjamannya bakal lunas atau tidak",
            },
            {
              text: "Suhu hari ini, untuk toko yang menebak penjualan es krim besok",
              why: "Toko bisa melihatnya di termometer sebelum menebak. Yang belum diketahui itu penjualan besok",
            },
            {
              text: "Suhu besok, untuk aplikasi cuaca",
              why: "Hari ini belum ada yang bisa mengukur suhu besok, jadi itulah yang harus ditebak aplikasinya",
            },
            {
              text: "Jumlah kamar sebuah rumah, untuk aplikasi yang menebaknya dari luas rumah",
              why: "Biasanya jumlah kamar sudah diketahui, tapi aplikasi ini cuma menerima luasnya. Jumlah kamarnya harus ditebak dari situ",
            },
            {
              text: "Jumlah kata di sebuah esai, untuk aplikasi yang menilai esai",
              why: "Aplikasinya bisa langsung menghitung jumlah kata begitu esainya masuk. Yang belum diketahui itu nilainya",
            },
          ],
          hint: "Untuk setiap angka, tanyakan ini: waktu harus menebak, apakah aplikasinya sudah tahu angka itu?",
        },
        {
          title: "Cetak labelnya saja",
          prompt:
            "Setiap baris di `houses` berisi jumlah kamar, lalu harganya. Cetak label setiap rumah, masing-masing di barisnya sendiri. Kodenya harus bisa dipakai untuk berapa pun jumlah rumahnya",
          cases: ["ada 3 rumah"],
          hints: [
            "Dari dua angka itu, mana yang harus ditebak model?",
            "Telusuri rumahnya satu per satu dengan loop. Di setiap putaran kamu dapat satu rumah, dan rumah itu juga sebuah {{list|array}} kecil",
            "Di dalam loop, cetak slot 1 dari rumah itu",
          ],
        },
        {
          title: "Ubah kata jadi angka",
          prompt:
            "Untuk taman, agennya menulis yes (ada) atau no (tidak ada), padahal model butuh angka. Cetak baris untuk rumah ini, dengan tiga nilai: jumlah kamarnya, lalu 1 kalau ada taman atau 0 kalau tidak ada, lalu harganya",
          cases: ["tamannya tidak ada"],
          hints: [
            "Angka di tengah bergantung pada kata di garden, jadi kodemu harus mengecek kata itu",
            "Mulai dari 0, dan ubah jadi 1 cuma kalau katanya yes. Untuk rumah tanpa taman, angkanya jadi tetap 0",
            '{{Mulai sebuah variabel dari 0, lalu pakai if dengan garden == "yes"|Pakai let untuk angkanya dan if dengan garden === "yes"}}. Setelah itu cetak {{list|array}} berisi ketiga nilainya',
          ],
        },
        {
          title: "Yang harus ditebak aplikasi pesan makanan",
          question:
            "Aplikasi pesan makanan mau memberi tahu berapa menit lagi sebuah pesanan sampai. Modelnya belajar dari pesanan lama. Mana yang jadi label?",
          options: [
            "Jarak dari dapurnya",
            "Berapa pesanan yang masuk tepat sebelumnya",
            "Berapa menit setiap pesanan lama sampai",
          ],
          why: "Yang harus ditebak aplikasinya adalah menitnya, jadi itu labelnya. Untuk pesanan lama, menitnya sudah diketahui, dan karena itu bisa jadi contoh. Jarak dan jumlah pesanan sebelumnya sudah diketahui begitu pesanan baru masuk, jadi keduanya fitur",
        },
      ],
    },
    "draw-a-line": {
      title: "Garis lurus sebagai model",
      summary: "Bikin model dengan satu angka yang bisa diubah",
      blocks: [
        {
          title: "Model paling sederhana cuma mengalikan dengan satu angka",
          body: "Model sederhana untuk harga rumah punya satu angka yang bisa diubah: harga satu kamar, `perRoom`. Untuk menebak harga, jumlah kamarnya dikalikan dengan angka itu. Kalau `perRoom` 200, rumah dengan 3 kamar ditebak 3 × 200 = 600.\n\nDi grafik jumlah kamar dan harga, semua tebakan ini ada di satu garis lurus. Makin besar `perRoom`, makin curam garisnya. Training mencari nilai yang garisnya paling dekat dengan harga asli.\n\nAngka yang bisa diubah oleh training disebut parameter. Di materi ini kita juga menyebutnya kenop, karena bisa diputar naik dan turun seperti kenop kompor. Di gambar ini, tinggi atap adalah harga rumahnya, dan talinya adalah garis itu.",
        },
        {
          title: "Tulis modelnya sebagai function",
          prompt:
            "Kenop `perRoom` adalah harga satu kamar. Tulis isi `guess`: function ini menerima jumlah kamar dan mengembalikan harga yang ditebak model. Grafiknya menampilkan empat rumah yang sudah terjual, dan garismu muncul setelah kodenya dijalankan",
          cases: ["kenopnya di 200", "rumahnya punya 5 kamar"],
          axes: ROOMS,
          hints: [
            "Tebakannya bergantung pada dua hal: jumlah kamar dan nilai kenopnya",
            "Pakai nama kenopnya, bukan angka di dalamnya, supaya tebakannya ikut berubah kalau kenopnya diputar",
            "Return rooms dikali perRoom",
          ],
        },
        {
          title: "Cari nilai yang bagus untuk kenopnya",
          prompt:
            "Dengan 150, garisnya terlalu rendah. Buat sendiri `perRoom`{{| dengan const}}, dengan nilai yang membuat keempat tebakan meleset paling banyak 30 dari harga asli. Coba beberapa nilai, dan lihat garisnya setiap kali",
          axes: ROOMS,
          hints: [
            "150 terlalu rendah, jadi coba yang lebih tinggi. Garis putus-putus menunjukkan seberapa meleset setiap tebakan, jadi garis itu harus memendek",
            "Bagi harga sebuah rumah dengan jumlah kamarnya untuk tahu harga satu kamar di sana. Hasil keempat rumahnya beda-beda, jadi cari nilai di antaranya",
            "Harga per kamar di keempat rumah itu 220, 190, sekitar 207, dan sekitar 198. Coba nilai di tengah-tengahnya",
          ],
        },
        {
          title: "Putar kenop dari 150 ke 300",
          question:
            "Kenop model ini kamu putar dari 150 ke 300. Apa yang terjadi pada garisnya?",
          options: [
            "Seluruh garisnya naik 150",
            "Cuma tebakan untuk 1 kamar yang berubah",
            "Jadi dua kali lebih curam, dan tetap mulai dari 0",
          ],
          why: "Tebakannya adalah jumlah kamar dikali kenop, jadi semua tebakan naik dua kali lipat. Untuk 2 kamar dari 300 jadi 600, dan untuk 4 kamar dari 600 jadi 1.200. Untuk 0 kamar tetap 0, karena 0 × 300 juga 0. Jadi kenop ini cuma bisa mengubah kemiringan garisnya, tidak bisa menaikkan seluruh garis",
        },
      ],
    },
    "how-wrong": {
      title: "Mengukur seberapa meleset sebuah model",
      summary: "Ubah semua selisih jadi satu angka, yaitu loss",
      blocks: [
        {
          title: "Loss adalah satu angka untuk semua selisih",
          body: "Untuk tahu nilai kenop mana yang lebih bagus, komputer butuh satu angka yang bilang seberapa meleset modelnya. Angka itu disebut loss. Makin kecil makin bagus.\n\nPertama, hitung selisih setiap rumah: tebakan dikurangi harga asli. Lalu kuadratkan, artinya kalikan dengan dirinya sendiri. Tebakan 400 untuk rumah seharga 380 punya selisih 20, dan 20 × 20 = 400. Rata-rata semua kuadrat itu adalah loss-nya. Jenis ini namanya mean squared error.\n\nSelisih -20 juga jadi 400, jadi terlalu rendah dihitung sama dengan terlalu tinggi. Selisih yang besar juga dihitung lebih berat: satu selisih 30 jadi 900, sedangkan tiga selisih 10 cuma jadi 300. Di gambar ini, setiap selisih jadi satu kotak ubin.",
        },
        {
          title: "Kuadratkan selisih satu rumah",
          prompt:
            "`house` berisi jumlah kamar dan harga asli, dan `perRoom` adalah kenopnya. Hitung selisih rumah ini, yaitu tebakan dikurangi harga asli, lalu cetak hasil selisih itu dikali dirinya sendiri",
          cases: ["tebakannya kurang 50", "tebakannya tepat"],
          hints: [
            "Kamu butuh tebakannya dulu. Bagaimana modelnya mendapat harga dari jumlah kamar?",
            "Tebakannya adalah jumlah kamar, di slot 0, dikali kenop. Setelah itu kurangi dengan harga asli, yang ada di slot 1",
            "Simpan selisihnya di {{variabel|const}} miss, lalu cetak miss dikali miss",
          ],
        },
        {
          title: "Hitung loss semua rumah",
          prompt:
            "`loss` menerima satu nilai kenop dan mengembalikan loss untuk semua rumah. Loop-nya menelusuri rumahnya, dan baris setelahnya menghitung rata-ratanya. Tulis isi loop-nya: tambahkan selisih rumah ini, yang sudah dikuadratkan, ke `{{total|sum}}`. Setelah dijalankan, grafiknya menampilkan loss buatanmu untuk setiap nilai kenop dari 100 sampai 300",
          cases: ["kenopnya di 190", "kenopnya di 0"],
          axes: HILL,
          hints: [
            "Hitungannya sama dengan soal sebelumnya, satu kali untuk setiap rumah. Kali ini hasilnya ditambahkan ke jumlah, tidak dicetak",
            "Hitung selisih rumah di putaran ini. Lalu isi {{total|sum}} dengan nilai lamanya ditambah selisih yang sudah dikuadratkan",
            "Pertama {{variabel|const}} miss dari house[0], perRoom, dan house[1]. Lalu {{total jadi total|sum jadi sum}} ditambah miss dikali miss",
          ],
        },
        {
          title: "Pilih kenop yang loss-nya lebih kecil",
          prompt:
            "Ana dan Budi masing-masing punya nilai sendiri untuk kenopnya, `ana` dan `budi`. Cetak nilai yang loss-nya lebih kecil",
          cases: [
            "ana punya 190 dan budi punya 230",
            "ana punya 205 dan budi punya 180",
          ],
          hints: [
            "Kamu sudah punya function yang bilang seberapa meleset modelnya dengan sebuah nilai kenop",
            "Panggil loss satu kali untuk masing-masing nilai, lalu bandingkan hasilnya. Yang dicetak nilai kenopnya, bukan loss-nya",
            "if yang mengecek loss(ana) < loss(budi) mencetak ana, dan else mencetak budi",
          ],
        },
        {
          title: "Empat selisih kecil atau satu yang besar",
          question:
            "Model A meleset 10 di empat rumah. Model B tepat di tiga rumah, dan meleset 40 di rumah keempat. Model mana yang loss-nya lebih kecil?",
          options: [
            "A, karena satu selisih besar dihitung lebih berat",
            "B, karena tiga tebakannya tepat",
            "Sama saja, karena total selisihnya sama-sama 40",
          ],
          why: "Untuk A, setiap rumah memberi 10 × 10 = 100, jadi rata-ratanya 100. Untuk B, satu rumah memberi 40 × 40 = 1.600 dan tiga rumah lainnya 0, jadi rata-ratanya 1.600 / 4 = 400. Total selisih keduanya memang 40, tapi loss mengkuadratkan setiap selisih dulu, jadi satu selisih yang besar dihitung jauh lebih berat",
        },
      ],
    },
    "which-way-is-down": {
      title: "Kemiringan loss",
      summary: "Cari tahu kenopnya harus diputar ke mana supaya loss-nya turun",
      blocks: [
        {
          title: "Menuju loss yang lebih kecil, selangkah demi selangkah",
          body: "Kalau kenopnya cuma satu, kamu bisa mencoba semua nilai dan memilih yang terbaik. Model sungguhan punya ribuan kenop atau lebih, jadi kombinasinya terlalu banyak untuk dicoba.\n\nJadi training mulai dari sebuah nilai, lalu mengecek apa yang terjadi pada loss kalau kenopnya diputar sedikit. Kalau loss-nya turun, kenopnya digeser ke arah itu, lalu dicek lagi dari sana. Berhentinya waktu loss naik di kedua sisi.\n\nDi gambar ini, posisi robot adalah nilai kenopnya, dan tinggi tanahnya adalah loss. Lembahnya adalah nilai dengan loss terkecil. Ada kabut, karena loss sebuah nilai belum diketahui sebelum dihitung. Jadi robotnya cuma mengecek tanah di sebelahnya, lalu melangkah ke sisi yang lebih rendah.",
        },
        {
          title: "Tentukan arah memutar kenop",
          prompt:
            "Sekarang kenopnya ada di `perRoom`. Cetak `turn up` (naikkan) kalau loss-nya lebih kecil saat kenopnya 1 lebih tinggi. Kalau di sana tidak lebih kecil, cetak `turn down` (turunkan)",
          cases: ["kenopnya di 250", "kenopnya di 199"],
          axes: HILL,
          hints: [
            "Hitung loss untuk dua nilai kenop, lalu bandingkan",
            "Yang satu nilai kenop sekarang, yang lain 1 lebih tinggi. Kamu tidak perlu tahu nilai mana yang terbaik",
            "Bandingkan loss(perRoom + 1) dengan loss(perRoom) di sebuah if. Cetak salah satu teksnya di situ, dan yang satunya di else",
          ],
        },
        {
          title: "Kemiringan menunjukkan secepat apa loss berubah",
          body: "Kemiringan (slope) adalah satu angka yang menunjukkan loss-nya naik atau turun, dan secepat apa. Kemiringan diukur tepat di sekitar nilai kenop sekarang.\n\nMisalnya kenopnya di 190. Di 191 loss-nya 932,5, dan di 189 loss-nya 1.232,5. Bedanya 932,5 - 1.232,5 = -300. Jarak kedua nilai itu 2, jadi loss berubah -300 / 2 = -150 setiap kali kenopnya naik 1. Itulah kemiringan di 190, dan kode di bawah menghitungnya.\n\nKalau di bawah nol, loss turun waktu kenopnya dinaikkan. Kalau di atas nol, loss naik. Makin dekat ke nilai terbaik, kemiringannya makin dekat ke 0.",
        },
        {
          title: "Tulis function untuk kemiringan",
          prompt:
            "Tulis isi `slope`: function ini menerima satu nilai kenop dan mengembalikan kemiringan loss di nilai itu. Ukur seperti di teks tadi, dari loss di 1 lebih tinggi dan di 1 lebih rendah. Di baris terakhir, `{{round|Math.round}}` membulatkan hasilmu sebelum dicetak",
          cases: ["kenopnya di 220", "kenopnya di 200"],
          hints: [
            "Hitungannya sama dengan yang di teks, tapi untuk nilai kenop berapa pun, tidak cuma 190",
            "Di teks tadi, 191 itu kenopnya ditambah 1, dan 189 itu kenopnya dikurangi 1",
            "Kurangi loss di perRoom + 1 dengan loss di perRoom - 1, bagi dua, lalu return. Taruh pengurangannya di dalam tanda kurung, karena tanpa itu pembagiannya dihitung duluan",
          ],
        },
        {
          title: "Geser kenop satu langkah",
          prompt:
            "Geser `perRoom` satu langkah, ke arah loss yang turun. Besar langkahnya seperseratus dari kemiringannya. Di kode, angka desimal ditulis dengan titik: `0.01`. Di 100 kemiringannya -1500, jadi kenopnya harus naik 15. Di 300 kemiringannya 1500, jadi kenopnya harus turun 15",
          cases: [
            "kenopnya mulai di 300",
            "kenopnya sudah di nilai terbaik, 200",
          ],
          axes: HILL,
          hints: [
            "Di 100 kemiringannya di bawah nol, dan kenopnya harus naik. Di 300 kemiringannya di atas nol, dan kenopnya harus turun. Jadi langkahnya harus ke arah mana?",
            "Kenopnya selalu bergerak berlawanan dengan kemiringan, jadi kamu mengurangi. Yang dikurangkan cuma seperseratus dari kemiringannya",
            "Isi perRoom dengan nilai lamanya dikurangi slope(perRoom) dikali 0.01",
          ],
        },
        {
          title: "Kemiringannya 0, tapi loss-nya tidak",
          question:
            "Kamu terus menggeser kenopnya ke loss yang lebih kecil. Sekarang kemiringannya 0 dan loss-nya 325. Artinya apa?",
          options: [
            "Ada yang salah, karena loss-nya harusnya juga 0",
            "Ini loss terkecil yang bisa dicapai model ini",
            "Langkah berikutnya bakal besar",
          ],
          why: "Loss model ini cuma punya satu titik terendah, jadi kalau kemiringannya 0, kamu sudah di sana. Loss-nya tidak 0, karena keempat rumah itu tidak ada di satu garis lurus. Garis terbaik pun masih meleset 20 di tiga rumah dan 10 di satu rumah, dan rata-rata kuadratnya 325. Langkah berikutnya adalah kemiringan dikali sebuah angka, jadi kenopnya tidak bergerak lagi",
        },
      ],
    },
    "step-size": {
      title: "Learning rate",
      summary:
        "Lihat apa yang terjadi kalau langkahnya terlalu besar atau terlalu kecil",
      blocks: [
        {
          title: "Learning rate menentukan sejauh apa setiap langkah",
          body: "Kemiringan menunjukkan kenopnya harus diputar ke mana. Seberapa jauh, kamu yang tentukan: kemiringannya dikalikan dengan angka kecil yang disebut learning rate. Di pelajaran sebelumnya angkanya 0,01, jadi kemiringan -1500 menggeser kenopnya 15.\n\nKalau learning rate terlalu kecil, langkah yang dibutuhkan banyak sekali. Kalau terlalu besar, langkahnya melewati nilai terbaik dan berakhir lebih jauh di sisi lain, lalu langkah berikutnya lebih jauh lagi. Kalau pas, langkahnya memendek sendiri, karena di dekat nilai terbaik kemiringannya makin kecil.\n\nCara menuju loss yang lebih kecil ini disebut gradient descent. Gradient adalah kemiringan semua kenop sekaligus. Di gambar ini, setiap perjalanan memakai learning rate yang berbeda.",
        },
        {
          title: "Ulangi langkahnya 10 kali",
          prompt:
            "Tulis baris pertama di dalam loop: di setiap putaran, `perRoom` bergeser satu langkah ke loss yang lebih kecil, dengan `rate` sebagai learning rate-nya.\n\n{{`range(10)` membuat loop-nya jalan 10 kali.|Baris `for` itu loop penghitung, yang mungkin sudah kamu kenal dari JavaScript Dasar. Ada tiga bagian. Awalnya, `let step = 0`, jalan satu kali. Syaratnya, `step < 10`, dicek sebelum setiap putaran, dan loop-nya berhenti kalau hasilnya false. Bagian terakhir, `step = step + 1`, jalan setelah setiap putaran. Jadi `step` berjalan dari 0 sampai 9, dan loop-nya jalan 10 kali.}} Baris setelah punyamu menambahkan nilai yang baru ke `path`, dibulatkan dengan `{{round|Math.round}}`",
          cases: ["learning rate-nya 0,02", "kenopnya mulai di 300"],
          axes: HILL,
          hints: [
            "Ini langkah yang kamu ambil di pelajaran sebelumnya, tapi 0,01 diganti rate",
            "Nilai kenopnya berubah di setiap putaran, jadi kemiringannya juga harus dihitung lagi di setiap putaran",
            "Isi perRoom dengan nilai lamanya dikurangi rate dikali slope(perRoom)",
          ],
        },
        {
          title: "Pilih learning rate yang berhasil",
          prompt:
            "Kamar di rumah-rumah ini lebih banyak, jadi loss-nya lebih curam. Dengan 0,04 seperti tadi, setiap langkah malah makin jauh. Dengan 0,001, kenopnya masih jauh setelah 10 langkah. Buat sendiri `rate` (di kode pakai titik, bukan koma), supaya setelah 10 langkah jarak kenopnya kurang dari 1 dari nilai terbaik, 200",
          axes: HILL,
          hints: [
            "Coba nilai di antara keduanya, lalu lihat titik-titiknya. Apakah mendekatnya pelan sekali, atau melompat dari satu sisi ke sisi lain?",
            "Kalau titiknya mendekat pelan-pelan, besarkan rate-nya. Kalau makin lama makin jauh, kecilkan. Coba 0.005 dulu",
            "Dengan 0,005, kenopnya berakhir sekitar 3 dari 200, jadi sudah hampir cukup. Coba dua atau tiga kalinya",
          ],
        },
        {
          title: "Perbaiki training rekan setimmu",
          question:
            "Seorang rekan setim melatih model dan mencetak kenopnya setelah setiap langkah: 100, 400, -200, 1000. Apa yang harus diubah?",
          options: [
            "Tidak ada, cuma perlu lebih banyak langkah",
            "Kecilkan learning rate-nya",
            "Besarkan learning rate-nya",
          ],
          why: "Kenopnya naik, lalu turun, lalu naik lagi, jadi setiap langkah melewati nilai terbaiknya. Langkahnya juga makin panjang: 300, lalu 600, lalu 1.200. Learning rate yang lebih kecil membuatnya lebih pendek. Kalau langkahnya ditambah, kenopnya cuma makin jauh",
        },
      ],
    },
    "same-scale": {
      title: "Scaling fitur",
      summary:
        "Kecilkan angka yang besar, supaya satu learning rate cocok untuk semuanya",
      blocks: [
        {
          title: "Fitur dengan angka besar membuat loss terlalu curam",
          body: "Sampai sekarang fiturnya jumlah kamar, angka kecil seperti 4. Sekarang ambil luas dalam meter persegi, misalnya 200. Kalau kenopnya naik 1, tebakan untuk rumah itu berubah 200, tidak cuma 4. Jadi kemiringan loss-nya jauh lebih besar, dan learning rate yang cocok untuk jumlah kamar jadi terlalu besar di sini.\n\nKalau kenopnya satu, learning rate yang jauh lebih kecil bisa membantu. Tapi model dengan beberapa fitur memakai satu learning rate untuk semuanya, dan yang cocok untuk kamar tidak cocok untuk luas.\n\nSolusinya scaling: semua fitur dibuat kira-kira sama besarnya. Cara gampangnya, bagi dengan nilai yang terbesar. Di kode di bawah, 50 meter persegi jadi 0,25, dan 200 jadi 1.",
          python:
            "# meter persegi, terbesarnya 200\nprint(50 / 200) # 0.25\nprint(200 / 200) # 1.0",
          code: "// meter persegi, terbesarnya 200\nconsole.log(50 / 200) // 0.25\nconsole.log(200 / 200) // 1",
        },
        {
          title: "Cari luas yang terbesar",
          prompt:
            "Telusuri semua luas dengan loop, supaya di akhir `biggest` berisi yang terbesar. Baris setelah kodemu mencetaknya",
          cases: ["luasnya 90 dan 60", "yang terbesar ada di akhir"],
          hints: [
            "Lihat luasnya satu per satu, dan ingat yang terbesar sejauh ini",
            "Ubah biggest cuma kalau luas di putaran ini lebih besar",
            "Buat loop untuk sizes dengan if di dalamnya: kalau size > biggest, masukkan size ke biggest",
          ],
        },
        {
          title: "Kecilkan luasnya sebelum training",
          prompt:
            "Isi `rows` dengan satu baris untuk setiap rumah: luasnya dibagi `biggest`, dan harganya tetap. Kode setelah punyamu melatih modelnya dalam 20 langkah. Angkanya sekarang kecil, jadi learning rate-nya bisa 0,5, jauh lebih besar dari sebelumnya",
          cases: ["ada dua rumah, dan yang terbesar 100"],
          axes: SIZE,
          hints: [
            "Setiap rumah jadi baris baru dengan bentuk yang sama: luas, lalu harga",
            "Buat loop untuk houses, dan {{append satu list|push satu array}} kecil di setiap putaran. Yang berubah cuma angka pertamanya",
            "Di dalam loop, {{append list|push array}} berisi house[0] / biggest dan house[1]",
          ],
        },
        {
          title: "Tebak harga rumah baru",
          prompt:
            "Kenop `perSize` berakhir di 800. Training-nya memakai luas yang dibagi `biggest`, jadi 800 adalah tebakan untuk rumah dengan luas terbesar. Tulis isi `guess`: function ini menerima luas dalam meter persegi dan mengembalikan harganya",
          cases: [
            "luas rumahnya 50 meter persegi",
            "rumah terbesarnya 160 meter persegi",
          ],
          axes: SIZE,
          hints: [
            "120 × 800 itu 96.000, dan itu terlalu mahal untuk rumah ini. Jadi ada yang harus dilakukan dulu pada luasnya",
            "Kenopnya dilatih dengan luas yang dibagi luas terbesar. Luas rumah baru harus diubah dengan cara yang sama",
            "Bagi dulu size dengan biggest, lalu kalikan hasilnya dengan perSize",
          ],
        },
        {
          title: "Rumah yang lebih besar dari semua contoh",
          question:
            "Model ini dilatih dengan luas yang dibagi 200, luas yang terbesar. Sekarang ada yang bertanya soal rumah 250 meter persegi. Angka berapa yang kamu masukkan ke model?",
          options: [
            "1, karena sekarang dibagi 250",
            "1,25, karena tetap dibagi 200",
            "1, karena itu angka tertinggi yang dipelajarinya",
          ],
          why: "Nilai kenopnya cuma cocok untuk luas yang dibagi 200, jadi setiap luas baru juga dibagi 200: 250 / 200 = 1,25. Kalau dibagi 250, tebakan untuk rumah ini jadi sama dengan rumah 200 meter persegi. Tapi tidak ada contoh yang sebesar ini, jadi tebakan ini kurang bisa dipercaya dibanding yang lain",
        },
      ],
    },
    "two-knobs": {
      title: "Model dengan dua kenop",
      summary: "Buat garisnya mulai di atas 0, dan latih kedua kenopnya",
      blocks: [
        {
          title: "Kenop kedua menaikkan seluruh garis",
          body: "Model dengan satu kenop selalu menebak 0 untuk luas 0. Di bagian lain kota ini itu salah, karena di sana tanahnya saja sudah seharga 100. Jadi model ini butuh dua kenop.\n\n`start` ditambahkan ke setiap tebakan, jadi kenop ini menaikkan atau menurunkan seluruh garis. Kenop seperti ini disebut bias, atau intercept. `perSize` dikalikan dengan luas, jadi kenop ini menentukan securam apa garisnya. Kenop seperti ini disebut weight.\n\nKode di bawah menebak harga untuk luas 0,5, yaitu 100 meter persegi dibagi 200: 100 + 0,5 × 800 = 500. Kedua kenop dilatih dengan learning rate yang sama, jadi di sini luasnya harus dikecilkan dulu.",
          python:
            "start = 100\nper_size = 800\n\n# 100 meter persegi / 200 = 0.5\nprint(start + 0.5 * per_size) # 500.0",
          code: "const start = 100\nconst perSize = 800\n\n// 100 meter persegi / 200 = 0.5\nconsole.log(start + 0.5 * perSize) // 500",
        },
        {
          title: "Tulis model dengan dua kenop",
          prompt:
            "Tulis isi `guess`: function ini menerima luas dalam meter persegi dan mengembalikan harga yang ditebak model. Kedua kenopnya dilatih dengan luas yang dibagi 200",
          cases: [
            "cuma ada tanah, jadi luas rumahnya 0",
            "kenopnya di 50 dan 600",
          ],
          axes: SIZE,
          hints: [
            "Harga tanahnya sama untuk setiap rumah. Cuma bagian harga yang lain yang bergantung pada luas",
            "Bagi luasnya dengan 200 seperti di pelajaran sebelumnya. Satu kenop dikalikan dengan hasilnya, dan kenop lainnya ditambahkan",
            "Return start ditambah size / 200 dikali perSize",
          ],
        },
        {
          title: "Hitung kemiringan satu kenop",
          prompt:
            "Kalau kenopnya dua, masing-masing punya kemiringan sendiri. `loss` sekarang menerima keduanya, `start` lebih dulu. Cetak kemiringan untuk `start`: berapa perubahan loss setiap kali `start` naik 1, sementara `perSize` tetap",
          cases: [
            "start di 150",
            "start sudah di nilai terbaiknya dan perSize di 700",
          ],
          hints: [
            "Cara mengukurnya sama seperti sebelumnya, dari loss di 1 lebih tinggi dan 1 lebih rendah. Kenop mana yang dinaikkan dan diturunkan?",
            "Beri loss nilai start yang diubah dan perSize yang sama, satu kali untuk 1 lebih tinggi dan satu kali untuk 1 lebih rendah",
            "Kurangi loss(start + 1, perSize) dengan loss(start - 1, perSize), lalu bagi hasilnya dengan 2. Pengurangannya butuh tanda kurung",
          ],
        },
        {
          title: "Geser kedua kenop di setiap putaran",
          prompt:
            "Di setiap putaran, `a` adalah kemiringan untuk `start` dan `b` adalah kemiringan untuk `perSize`. Keduanya dihitung sebelum ada kenop yang bergeser. Tulis sisa putarannya: geser kedua kenop satu langkah ke loss yang lebih kecil, dengan `rate` sebagai learning rate-nya",
          cases: [
            "loop-nya cuma jalan satu kali",
            "harga rumahnya lebih murah",
          ],
          axes: SHRUNK,
          hints: [
            "Kenopnya dua, jadi kamu menulis dua baris. Masing-masing mirip langkah yang sudah kamu kenal",
            "Setiap kenop bergerak berlawanan dengan kemiringannya sendiri. Kemiringannya sudah ada, yaitu a dan b",
            "Isi start dengan nilai lamanya dikurangi rate dikali a. Untuk perSize caranya sama, dengan b",
          ],
        },
        {
          title:
            "{{Melatih model yang sama dengan library|Melatih model yang sama di Python}}",
          body: "{{Di pekerjaan, loop ini jarang ditulis sendiri. Biasanya orang memakai library, misalnya scikit-learn.|Di pekerjaan, kebanyakan orang mengerjakan ini di Python dengan library, misalnya scikit-learn.}} Kode di bawah melatih model yang sama dengan empat rumah yang sama.\n\n`sizes` berisi satu daftar kecil fitur untuk setiap rumah, dan `prices` berisi labelnya. `model.fit` melatih modelnya. Setelah itu, `intercept_` adalah `start`, dan `coef_` berisi satu weight untuk setiap fitur, jadi di sini cuma `perSize`.\n\nDi sini `fit` tidak memakai gradient descent, karena untuk garis lurus kenop terbaiknya bisa dihitung langsung. Untuk model yang lebih besar, seperti yang ada di balik chatbot, itu tidak bisa. Model seperti itu dilatih dengan gradient descent, dengan kenop yang jauh lebih banyak dan cara yang lebih cepat untuk menghitung kemiringannya.",
          code: "from sklearn.linear_model import LinearRegression\n\n# satu list kecil berisi fitur untuk tiap rumah\nsizes = [[0.25], [0.5], [0.75], [1]]\nprices = [310, 490, 690, 910]\n\nmodel = LinearRegression()\nmodel.fit(sizes, prices)\n\nprint(round(model.intercept_)) # 100\nprint(round(model.coef_[0])) # 800",
        },
        {
          title: "Harga tambahan 50 meter persegi",
          question:
            "Di model ini `start` adalah 100 dan `perSize` adalah 800, dan luasnya dibagi 200 waktu training. Kalau sebuah rumah 50 meter persegi lebih luas, tebakannya naik berapa?",
          options: ["200", "300", "800"],
          why: "Luas tambahannya juga dibagi 200: 50 / 200 = 0,25. Lalu dikalikan `perSize`, dan 0,25 × 800 = 200. `start` sudah ada di harga rumah yang lebih kecil, jadi tidak ditambahkan lagi. Kalau ditambahkan, hasilnya 300, dan itu salah",
        },
      ],
    },
    "keep-some-back": {
      title: "Menguji model dengan rumah baru",
      summary: "Bagi contohnya, supaya sebagian cuma dipakai untuk menguji",
      blocks: [
        {
          title: "Sisihkan sebagian contoh sebagai test set",
          body: "Sebuah model bisa bagus sekali untuk contoh yang dipelajarinya, tapi buruk untuk contoh baru. Itu disebut overfitting. Mirip murid yang menghafal kunci jawaban soal latihan, lalu gagal waktu ujian karena soalnya beda.\n\nSupaya itu ketahuan, contohnya dibagi dua sebelum training. Model belajar dari satu bagian, training set. Bagian yang lain, test set, baru dipakai setelahnya, untuk mengukur seberapa meleset modelnya di rumah yang belum pernah dilihat.\n\nAcak dulu rumahnya sebelum dibagi. Kalau urut dari yang kecil, test set bisa berisi rumah besar saja. Di pelajaran ini rumahnya sudah diacak. Di gambar ini, rumah yang ditutup kain adalah test set.",
        },
        {
          title: "Bagi rumahnya jadi dua",
          prompt:
            "Masukkan 6 rumah pertama ke `train` dan semua sisanya ke `test`. `{{len(train)|train.length}}` memberi tahu sudah ada berapa rumah di `train`",
          cases: ["ada 7 rumah", "ada 9 rumah"],
          hints: [
            "Telusuri rumahnya satu kali dengan loop. Untuk setiap rumah, putuskan masuk ke mana",
            "Sudah ada berapa rumah di train? Dari angka itu kamu tahu apakah rumah ini masih masuk ke sana",
            "Di dalam loop: kalau {{len(train)|train.length}} di bawah 6, {{append|push}} rumahnya ke train, kalau tidak, ke test",
          ],
        },
        {
          title: "Hitung harga rata-rata sebagai baseline",
          prompt:
            "Sebuah loss baru berarti kalau ada pembandingnya. Karena itu orang memakai baseline: tebakan sederhana yang tidak butuh training. Di sini baseline-nya harga rata-rata, untuk semua rumah. Tulis isi `averageOf`: function ini menerima satu rumah atau lebih, masing-masing berisi luas dan harga, dan mengembalikan harga rata-ratanya",
          cases: [
            "ada dua rumah, seharga 300 dan 500",
            "ada satu rumah, seharga 450",
          ],
          hints: [
            "Rata-rata adalah total harganya, dibagi jumlah rumahnya",
            "Jumlahkan harganya dengan loop, seperti {{langkah kaki harian di Python|keranjang belanja di JavaScript}} Dasar. Harganya ada di slot 1 tiap baris",
            "Mulai {{total|sum}} dari 0, tambahkan row[1] di dalam loop, dan setelahnya return {{total / len(rows)|sum / rows.length}}",
          ],
        },
        {
          title: "Bandingkan model dengan baseline",
          prompt:
            "Bandingkan model dengan baseline di test set. Untuk setiap rumah, tambahkan selisih `guess` yang dikuadratkan ke `modelSum`, dan selisih `average` yang dikuadratkan ke `lazySum`. Kode setelah loop menghitung rata-rata keduanya. Rumahnya cuma dua, supaya singkat. Test set sungguhan isinya jauh lebih banyak",
          cases: ["cuma ada satu rumah test, 100 meter persegi seharga 510"],
          hints: [
            "Ini hitungan loss, dua kali. Bedanya cuma dari mana tebakannya",
            "Model menebak guess(house[0]). Baseline menebak average untuk setiap rumah. Harga aslinya house[1]",
            "Hitung satu selisih untuk model dan satu untuk baseline. Kuadratkan masing-masing, lalu tambahkan ke modelSum atau ke lazySum",
          ],
        },
        {
          title: "Loss 12 waktu training dan 40.000 waktu diuji",
          question:
            "Model lain punya loss 12 di training set dan 40.000 di test set. Kalau selalu menyebut harga rata-rata, loss di test set itu 32.500. Apa yang terjadi?",
          options: [
            "Modelnya bagus, karena 12 itu hampir sempurna",
            "Rumah di test set-nya aneh, jadi sebaiknya pilih rumah lain",
            "Modelnya cuma bagus untuk rumah yang dipelajarinya",
          ],
          why: "Loss 12 cuma bilang bahwa modelnya cocok dengan rumah yang dipelajarinya. Untuk rumah baru, hasilnya lebih buruk daripada selalu menyebut rata-rata, 40.000 dibanding 32.500. Itu overfitting. Kalau kamu mengganti rumah test sampai angkanya kelihatan bagus, modelnya tetap buruk untuk rumah baru, cuma jadi tidak kelihatan",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Alat tebak harga untuk Sari",
      summary:
        "Latih model untuk agen properti, dan cari tahu apakah sudah cukup bagus untuk dipakai",
      blocks: [
        {
          title: "Sari mau website-nya bisa menebak harga",
          body: "Sari menjual rumah. Setiap hari banyak orang bertanya rumah mereka laku berapa, dan semuanya dijawab sendiri oleh Sari. Dia mau ada alat kecil di website-nya: orang mengisi luas rumahnya, lalu alat itu menebak harganya.\n\nTahun ini Sari menjual delapan rumah, dan mencatat luas dan harga masing-masing. Kamu akan memakainya untuk melatih model.\n\nPertama, siapkan rumahnya, enam untuk training dan dua untuk menguji. Lalu tulis loss-nya dan latih modelnya. Setelah itu, cek apakah modelnya lebih bagus daripada sekadar menyebut harga rata-rata, dan jelaskan hasilnya ke Sari.",
        },
        {
          title: "Siapkan rumahnya untuk training",
          prompt:
            "Setiap baris di `houses` berisi luas dalam meter persegi dan harga, tanpa urutan tertentu. Masukkan 6 yang pertama ke `train`, dengan luas yang dibagi 200, luas terbesar di antara keenamnya. Masukkan sisanya ke `test`, persis seperti catatan Sari",
          cases: ["ada 7 rumah"],
          hints: [
            "Setiap rumah masuk ke salah satu dari dua tempat itu. Cuma rumah untuk train yang luasnya dikecilkan",
            "Jumlah rumah di train memberi tahu ke mana rumah berikutnya masuk. Rumah untuk train butuh baris baru, dan rumah untuk test tetap apa adanya",
            "Di dalam loop, selama {{len(train)|train.length}} di bawah 6, {{append list|push array}} berisi house[0] / 200 dan house[1] ke train. Kalau tidak, {{append|push}} rumahnya ke test",
          ],
        },
        {
          title: "Tulis loss sebuah garis",
          prompt:
            "Tulis isi `loss`: function ini menerima dua kenop sebuah garis, dan mengembalikan seberapa meleset garis itu untuk rumah-rumah di `train`. Itu rata-rata dari semua selisih yang dikuadratkan",
          cases: ["cuma ada satu rumah, dan garisnya kurang 10"],
          hints: [
            "Mulai dari satu rumah: garisnya menebak harga berapa, dan seberapa jauh itu dari harga asli?",
            "Tebakannya start ditambah luas dikali perSize. Jumlahkan semua selisih yang dikuadratkan, lalu bagi dengan jumlah rumahnya",
            "Mulai {{total|sum}} dari 0, buat loop untuk train, tambahkan miss dikali miss, dan return {{total / len(train)|sum / train.length}} setelah loop",
          ],
        },
        {
          title: "Latih kedua kenopnya",
          prompt:
            "Loop-nya jalan 500 putaran, dan di setiap putaran `b` sudah berisi kemiringan untuk `perSize`. Tulis sisa putarannya: hitung kemiringan untuk `start`, lalu geser kedua kenop satu langkah ke loss yang lebih kecil. Learning rate-nya juga kamu yang pilih (di kode pakai titik, bukan koma), dan setelah 500 putaran garisnya harus sepas mungkin dengan rumah-rumahnya",
          cases: ["harga rumahnya lebih murah"],
          axes: SHRUNK,
          hints: [
            "Kemiringan untuk start adalah setengah dari beda dua loss: dengan start 1 lebih tinggi dan dengan start 1 lebih rendah, dan perSize yang sama. Setelah itu, setiap kenop bergerak berlawanan dengan kemiringannya sendiri",
            "Kalau muncul angka yang besar sekali{{, atau error soal itu,| atau NaN}}, learning rate-mu terlalu besar. Kalau garisnya masih meleset setelah 500 putaran, learning rate-nya terlalu kecil",
            "Simpan (loss(start + 1, perSize) - loss(start - 1, perSize)) / 2 di sebuah {{variabel|const}}. Lalu kurangi setiap kenop dengan kemiringannya sendiri dikali learning rate. Rate antara 0.2 dan 0.6 berhasil",
          ],
        },
        {
          title: "Bandingkan model dengan harga rata-rata",
          prompt:
            "Sari bisa saja menyebut 580 untuk semua rumah, yaitu harga rata-rata enam rumah untuk training. Bandingkan itu dengan modelnya di rumah-rumah `test`, yang luasnya masih dalam meter persegi. Cetak `model` atau `average`, mana yang loss-nya lebih kecil",
          cases: [
            "harga semua rumah test hampir sama",
            "satu selisih jauh lebih besar dari yang lain",
          ],
          hints: [
            "Keduanya menebak harga setiap rumah di test. Mana yang lebih meleset, kalau selisihnya dikuadratkan?",
            "Telusuri test dengan loop, dan tambahkan setiap selisih yang dikuadratkan ke jumlahnya masing-masing. Model dilatih dengan luas yang dibagi 200, jadi luasnya harus diapakan dulu?",
            "Model menebak start + (row[0] / 200) * perSize, dan tebakan yang satunya average. Kurangi masing-masing dengan row[1]. Setelah loop, sebuah if membandingkan kedua jumlahnya",
          ],
        },
        {
          title: "Jelaskan ke Sari apakah modelnya cukup bagus",
          question:
            'Sari menulis: "Tebakannya hampir tepat untuk enam rumah yang dipakai training. Pasang saja di website-ku!" Jelaskan kenapa keenam rumah itu belum membuktikan banyak, apa yang kamu lihat sebagai gantinya, dan dari mana kamu tahu hasilnya cukup bagus untuk memakai modelnya.',
          sample:
            "Model belajar dari harga keenam rumah itu, jadi wajar kalau tebakannya tepat di sana. Itu seperti lulus ujian karena sudah pegang kunci jawabannya. Aku menyisihkan dua rumah yang tidak dipakai training, dan aku lihat seberapa meleset modelnya di situ. Lalu aku bandingkan dengan menyebut harga rata-rata untuk semua rumah. Kalau modelnya tidak jelas lebih tepat daripada rata-rata, kamu tidak membutuhkannya. Dua rumah masih sedikit sekali, jadi aku mau mengujinya dengan lebih banyak rumah sebelum dipasang di website-mu.",
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
