import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/machine-learning-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

const MAILS: [string, string] = ["link di email", "peluang spam"]
const MAIL_KINDS: [string, string] = ["Aman", "Spam"]
const SHOP: [string, string] = ["umur", "penghasilan"]
const SHOP_KINDS: [string, string] = ["Tidak beli", "Beli"]
const APP: [string, string] = ["jam minggu lalu", "bulan memakai aplikasi"]
const APP_KINDS: [string, string] = ["Bertahan", "Berhenti"]

export const intermediate: Pick<
  LessonTexts["paths"]["machine-learning"]["lessons"],
  Slug
> = {
  "yes-or-no": {
    title: "Menebak ya atau tidak",
    summary: "Ubah skor jadi peluang, dan latih modelnya dengan loss yang lain",
    blocks: [
      {
        title: "Sigmoid mengubah skor jadi peluang",
        body: "Apakah email ini spam? Labelnya 1 untuk spam dan 0 untuk email biasa. Kalau ditebak dengan garis lurus, tebakannya bisa lebih dari 1. Untuk email dengan 10 link, hasilnya bisa 1,4, dan sebagai peluang itu tidak ada artinya.\n\nLogistic regression mengatasinya dengan dua langkah. Pertama, sebuah garis memberi skor, seperti di level Dasar. Lalu sigmoid mengubah skor itu jadi peluang antara 0 dan 1. Skor 0 jadi 0,5. Skor yang tinggi mendekati 1, dan skor yang rendah mendekati 0.\n\nDi kode di bawah, `np.exp(-score)` adalah kira-kira 2,718 pangkat minus skornya. Skor 3 jadi 0,95, dan skor -3 jadi 0,05.",
        code: "import numpy as np\n\ndef sigmoid(score):\n    return 1 / (1 + np.exp(-score))\n\n# np.exp(x) itu 2.718 pangkat x\nprint(sigmoid(0)) # 0.5\nprint(round(sigmoid(3), 2)) # 0.95\nprint(round(sigmoid(-3), 2)) # 0.05",
      },
      {
        title: "Hitung peluang spam dari jumlah link",
        prompt:
          "Model ini punya dua kenop. Skornya mulai dari `start`, lalu naik sebesar `per_link` untuk setiap link di email. Tulis isi `chance`: function ini menerima jumlah link dan mengembalikan peluang bahwa email itu spam",
        cases: ["kenopnya di -1 dan 0,5"],
        axes: MAILS,
        kinds: MAIL_KINDS,
        hints: [
          "Ada dua langkah: garis memberi skor, lalu sigmoid mengubahnya jadi peluang",
          "Skornya dihitung seperti harga rumah: satu kenop ditambahkan, dan kenop lainnya dikalikan dengan jumlah link",
          "Hitung start + per_link * links, berikan hasilnya ke sigmoid, lalu return hasil sigmoid itu",
        ],
      },
      {
        title: "Arti peluang 0,7",
        question:
          "Sepuluh email yang berbeda masing-masing dapat peluang spam 0,7. Kalau dilihat dari banyak email, peluang dari model ini memang tepat. Dari sepuluh itu, kira-kira berapa yang spam?",
        options: [
          "Kesepuluhnya, karena 0,7 lebih dari setengah",
          "Sekitar tujuh",
          "Tidak bisa dibilang, karena masing-masing 70% spam",
        ],
        why: "Peluang 0,7 artinya sekitar 70 dari 100 email seperti ini spam. Untuk sepuluh email, itu 10 × 0,7 = 7. Sekitar tiga lainnya email biasa, dan itu tidak berarti modelnya salah. Satu email tidak pernah 70% spam: email itu spam atau bukan, cuma modelnya tidak bisa memastikan",
      },
      {
        title: "Log loss menghukum berat kesalahan yang yakin",
        body: "Di level Dasar, loss-nya selisih yang dikuadratkan. Di sini selisihnya tidak pernah lebih dari 1, jadi model yang yakin sekali tapi salah cuma dapat loss paling banyak 1. Itu terlalu kecil untuk kesalahan separah itu.\n\nLog loss melihat peluang yang diberikan model ke hal yang benar-benar terjadi. Misalnya sebuah email diberi peluang spam 0,9. Kalau memang spam, angkanya 0,9. Kalau ternyata bukan, angkanya cuma 0,1.\n\nLoss-nya adalah minus logaritma dari angka itu. Di kode di bawah, 0,9 memberi loss 0,11, dan 0,01 memberi 4,61. Makin dekat angkanya ke 0, makin besar loss-nya, dan tidak ada batas atasnya.",
        code: "import numpy as np\n\n# np.log membatalkan np.exp, dan di bawah 1 hasilnya di bawah 0\n# peluang untuk yang benar-benar terjadi\nprint(round(-np.log(0.9), 2)) # 0.11\nprint(round(-np.log(0.5), 2)) # 0.69\nprint(round(-np.log(0.01), 2)) # 4.61",
      },
      {
        title: "Hitung log loss empat email",
        prompt:
          "`chances` berisi peluang spam untuk setiap email, dan `spam` berisi 1 untuk email yang benar-benar spam. Cetak log loss-nya, dibulatkan 2 desimal. Itu rata-rata loss semua email. Kalau sebuah email bukan spam, peluang dari yang benar-benar terjadi adalah 1 dikurangi angkanya di `chances`. `np.where(check, a, b)` mengambil `a` di tempat yang syaratnya benar dan `b` di tempat lain",
        cases: [
          "modelnya memberi peluang 0,5 ke semua email",
          "modelnya hampir yakin dan selalu benar",
        ],
        hints: [
          "Cari dulu, untuk setiap email, peluang yang diberikan model ke hal yang benar-benar terjadi. Setelah itu baru loss-nya",
          "Untuk email spam, itu peluangnya sendiri. Untuk email biasa, itu 1 dikurangi peluangnya. np.where bisa memilih di antara keduanya",
          "Simpan np.where(spam == 1, chances, 1 - chances) di sebuah variabel. Lalu ambil -np.log-nya, dan cetak rata-ratanya, dibulatkan",
        ],
      },
      {
        title: "Latih model spam-nya",
        prompt:
          "Dengan log loss, setiap kemiringan punya rumus yang pendek. Selisihnya adalah peluang dikurangi label yang asli. Kemiringan untuk `start` adalah rata-rata semua selisih, dan kemiringan untuk `per_link` adalah rata-rata dari selisih dikali `links`. Tulis sisa putarannya: hitung dulu kedua kemiringannya, lalu geser kedua kenop satu langkah ke loss yang lebih kecil, dengan `rate` sebagai learning rate-nya",
        cases: ["email-nya lain", "loop-nya cuma jalan 5 putaran"],
        axes: MAILS,
        kinds: MAIL_KINDS,
        hints: [
          "Ini gradient descent dengan dua kenop, seperti di level Dasar. Yang baru cuma cara menghitung kemiringannya",
          "Simpan chances - spam di sebuah variabel, karena kamu membutuhkannya untuk kedua kemiringan. Lalu setiap kenop bergerak berlawanan dengan kemiringannya sendiri",
          "Kalau selisihnya ada di misses, kemiringannya np.mean(misses) dan np.mean(misses * links). Kurangi setiap kenop dengan rate dikali kemiringannya",
        ],
      },
    ],
  },
  "when-99-is-bad": {
    title: "Saat akurasi 99% itu buruk",
    summary: "Lihat kenapa model yang hampir selalu benar bisa tidak berguna",
    blocks: [
      {
        title: "Akurasi menutupi kesalahan soal kasus yang langka",
        body: 'Akurasi adalah bagian tebakan yang benar. Kedengarannya adil, tapi angka ini bisa menipu kalau salah satu dari dua jawabannya langka.\n\nMisalnya 10 dari 1.000 orang punya sebuah penyakit. Model yang bilang "sehat" ke semua orang benar soal 990 orang lainnya, jadi akurasinya 990 / 1.000 = 99%. Tapi dari 10 orang yang sakit, tidak ada yang ditemukan.\n\nJadi bandingkan dulu akurasinya dengan baseline, seperti harga rata-rata di level Dasar. Baseline di sini adalah selalu memberi jawaban yang paling umum. Di gambar ini ada 100 orang, satu di setiap jendela, dan jendela merah adalah orang yang sakit.',
      },
      {
        title: "Akurasi kalau selalu bilang sehat",
        prompt:
          "Di `sick`, angka 1 berarti orangnya sakit dan 0 berarti sehat. Cetak akurasi model yang bilang 0 ke semua orang",
        cases: ["30 dari 100 orang sakit"],
        hints: [
          "Akurasi adalah bagian tebakan yang sama dengan jawaban asli",
          "Tebakannya selalu 0, jadi modelnya benar soal semua orang yang punya 0 di sick. Satu syarat bisa membandingkan seluruh array",
          "Rata-rata sebuah syarat adalah bagian yang benar. Jadi hitung rata-rata dari sick == 0",
        ],
      },
      {
        title: "Pilih model untuk rumah sakit",
        question:
          "Model lain akurasinya 97%. Model ini menemukan 8 dari 10 orang sakit, dan juga memanggil 28 orang sehat. Model yang selalu bilang sehat akurasinya 99%. Mana yang kamu pakai di rumah sakit?",
        options: [
          "Yang 99%, karena lebih jarang salah",
          "Yang 97%, karena bisa menemukan orang sakit",
          "Tidak dua-duanya, karena model di bawah 99% belum cukup bagus",
        ],
        why: "Model yang 97% salah 30 kali: 28 orang sehat dipanggil padahal tidak perlu, dan 2 orang sakit terlewat. Yang 99% cuma salah 10 kali, tapi semuanya orang sakit yang disuruh pulang. Akurasi menghitung semua kesalahan sama saja, padahal di rumah sakit tidak sama",
      },
      {
        title: "Cek berapa orang sakit yang ditemukan",
        prompt:
          "`guess` berisi jawaban modelnya, dan `sick` berisi keadaan yang sebenarnya. Cetak dua angka, keduanya dibulatkan 2 desimal. Pertama, akurasinya. Lalu lihat orang yang benar-benar sakit saja, dan cetak bagian dari mereka yang diberi 1 oleh model",
        cases: ["semua orang sakit ditemukan, tapi orang sehat juga dipanggil"],
        hints: [
          "Angka pertama soal semua orang. Angka kedua cuma soal orang yang sakit",
          "Syarat di dalam kurung siku cuma menyisakan sebagian array. Pakai itu untuk menyisakan tebakan untuk orang yang sakit",
          "guess[sick == 1] cuma berisi tebakan untuk orang yang sakit. Rata-ratanya adalah bagian yang diberi 1",
        ],
      },
      {
        title: "Kapan akurasi sudah cukup untuk menilai model",
        question:
          "Kamu cuma boleh melihat akurasi modelnya. Di kasus mana kamu sudah bisa tahu apakah modelnya bagus?",
        groups: ["Akurasi cukup", "Butuh angka lain"],
        items: [
          {
            text: "Kucing atau anjing di foto, separuh-separuh, dan tertukar yang mana pun sama saja",
            why: "Selalu bilang kucing cuma benar separuhnya, dan kedua kesalahannya sama buruknya. Jadi angka yang tinggi berarti modelnya memang bisa membedakan",
          },
          {
            text: "Pembayaran dengan kartu curian, sekitar 3 dari tiap 1.000",
            why: "Model yang bilang aman ke semua pembayaran benar 99,7%, tapi tidak pernah menemukan kartu curian",
          },
          {
            text: "Separuh email itu spam, tapi kehilangan tawaran kerja jauh lebih parah daripada membaca satu spam",
            why: "Di sini tidak ada jawaban yang langka. Tapi satu kesalahan jauh lebih parah, dan kamu tidak bisa melihat kesalahan mana yang dibuat modelnya",
          },
          {
            text: "Siapa yang menang dari dua tim yang sama kuat, untuk permainan antar teman",
            why: "Tidak ada jawaban yang langka, dan kedua salah tebaknya sama ruginya",
          },
          {
            text: "Sekrup dari sebuah mesin, dan 1 dari 500 rusak",
            why: "Model yang bilang semua sekrup bagus benar 99,8%, dan semua yang rusak ikut dikirim ke pelanggan",
          },
        ],
        hint: "Tanyakan dua hal. Bisakah model yang selalu menjawab sama dapat skor tinggi? Dan apakah kedua kesalahannya sama buruknya?",
      },
    ],
  },
  "precision-and-recall": {
    title: "Precision dan recall",
    summary:
      "Ukur alarm palsu dan kasus yang terlewat, masing-masing dengan angkanya sendiri",
    blocks: [
      {
        title: "Dua angka untuk dua jenis kesalahan",
        body: "Model yang menjawab ya atau tidak bisa salah dengan dua cara. Jawabannya ya padahal tidak benar: alarm palsu. Atau jawabannya tidak padahal benar: kasus yang terlewat. Jadi kamu butuh dua angka.\n\nPrecision bertanya: dari semua yang dijawab ya, berapa bagian yang benar? Recall bertanya: dari semua yang seharusnya dijawab ya, berapa bagian yang dapat ya?\n\nDi gambar ini, mengambil jamur berarti menjawab ya. Robot mengambil 4 jamur dan 3 di antaranya bagus, jadi precision-nya 3 / 4. Di hutan ada 6 jamur bagus, jadi recall-nya 3 / 6. Kalau semuanya diambil, recall-nya sempurna, tapi precision-nya turun jadi 6 / 10.",
      },
      {
        title: "Hitung precision-nya",
        prompt:
          "`picked` berisi 1 untuk setiap jamur yang diambil robot, dan `good` berisi 1 untuk setiap jamur yang bisa dimakan. Cetak precision-nya",
        cases: [
          "robotnya mengambil semuanya",
          "robotnya cuma mengambil satu, dan itu bagus",
        ],
        hints: [
          "Precision cuma soal jamur yang diambil. Jamur yang masih di hutan tidak dihitung",
          "Di pelajaran sebelumnya kamu menyisakan tebakan untuk orang yang sakit. Di sini kamu menyisakan jamur yang diambil. Apa yang mau kamu tahu soal jamur itu?",
          "Ambil sebagian dari good dengan syarat picked == 1, lalu hitung rata-ratanya. Tanpa == 1, angka 0 dan 1 dibaca sebagai nomor slot",
        ],
      },
      {
        title: "Tulis function untuk kedua angka itu",
        prompt:
          "Tulis isi `scores`: function ini menerima tebakan dan jawaban aslinya, keduanya dengan 1 untuk ya, dan mengembalikan dua nilai. Pertama precision, lalu recall",
        cases: [
          "modelnya bilang ya untuk semuanya",
          "modelnya cuma sekali bilang ya, dan kebanyakan terlewat",
        ],
        hints: [
          "Kedua angka ini sudah pernah kamu hitung: precision di soal sebelumnya, dan recall untuk orang sakit di pelajaran sebelumnya",
          "Untuk precision, sisakan yang dijawab ya, lalu lihat apakah itu benar. Untuk recall, sisakan yang memang benar, lalu lihat apakah itu dijawab ya",
          "Precision itu real[guess == 1].mean(). Untuk recall, real dan guess bertukar tempat. Return keduanya, dengan koma di antaranya",
        ],
      },
      {
        title: "Precision dan recall model yang selalu bilang sakit",
        question:
          "Sebuah model bilang sakit ke semua 1.000 orang, dan 10 di antaranya memang sakit. Berapa precision dan recall-nya?",
        options: [
          "Precision 0,01, recall 1,0",
          "Precision 1,0, recall 0,01",
          "Precision 0,99, recall 0",
        ],
        why: "Model ini bilang sakit ke 1.000 orang, dan 10 di antaranya memang sakit, jadi precision-nya 10 / 1.000 = 0,01. Kesepuluh orang sakit itu dapat jawaban ya, jadi recall-nya 10 / 10 = 1,0. Karena itu recall yang sempurna saja belum berarti apa-apa: cukup selalu bilang ya untuk mendapatkannya",
      },
      {
        title: "Kesalahan mana yang lebih parah",
        question:
          "Masing-masing ini bisa salah dengan dua cara. Di sini, kesalahan mana yang lebih parah?",
        groups: ["Alarm palsu", "Kasus terlewat"],
        items: [
          {
            text: "Filter memindahkan email ke folder spam yang tidak pernah dibuka siapa pun",
            why: "Tawaran kerja yang masuk ke folder itu hilang, karena tidak ada yang melihatnya. Spam di kotak masuk cukup dihapus dalam sedetik",
          },
          {
            text: "Cek darah pertama, dan semua yang positif dapat cek kedua yang lebih teliti",
            why: "Cek kedua menyaring orang yang sehat. Orang sakit yang disuruh pulang tidak pernah mendapatkannya",
          },
          {
            text: "Detektor asap di langit-langit kamar hotel",
            why: "Kalau bunyi tanpa alasan, orang cuma berdiri di luar sebentar. Kalau diam waktu kebakaran, orang bisa meninggal",
          },
          {
            text: "Toko menutup akun selamanya tanpa peringatan kalau kelihatan seperti penipuan",
            why: "Pelanggan yang jujur kehilangan akunnya dan tidak bisa memintanya kembali. Penipuan yang tidak ketahuan merugikan toko satu pesanan",
          },
          {
            text: "Aplikasi memberi tahu apakah jamur di fotomu beracun",
            why: "Kalau jamur yang aman dibilang beracun, kamu cuma membuang camilan. Kalau jamur beracun tidak diperingatkan, kamu bisa meninggal",
          },
        ],
        hint: "Siapa yang rugi kalau model bilang ya dan itu salah? Dan siapa yang rugi kalau model bilang tidak dan itu salah?",
      },
      {
        title: "Cek jantung dengan precision 0,98",
        question:
          'Bosmu menulis: "Precision cek jantung kita 0,98! Bagus sekali, Senin kita rilis." Kamu sudah mengeceknya: dari 200 orang yang punya masalah jantung, yang ditemukan cuma 48. Jelaskan apa yang dikatakan dan yang tidak dikatakan angka 0,98 itu, dan apa yang kamu lakukan sebelum Senin.',
        sample:
          "Angka 0,98 artinya kalau alat ini bilang kamu punya masalah jantung, itu hampir selalu benar. Angka itu tidak bilang berapa orang yang terlewat. Kita sudah tahu jumlahnya: yang ditemukan 48 dari 200, jadi 152 orang dengan masalah jantung akan pulang dan merasa baik-baik saja. Recall-nya cuma 0,24. Orang sehat yang diperiksa ulang rugi satu sore, tapi orang sakit yang terlewat bisa meninggal. Jadi sebelum rilis, aku mau alat ini memberi peringatan di peluang yang jauh lebih rendah, menerima lebih banyak alarm palsu, dan melihat kedua angka itu lagi.",
      },
    ],
  },
  "where-to-cut": {
    title: "Memilih threshold",
    summary:
      "Tentukan mulai peluang berapa kamu bertindak, dengan menghitung biaya kesalahannya",
    blocks: [
      {
        title: "Threshold mengubah peluang jadi keputusan",
        body: "Model memberi peluang, misalnya 0,3 bahwa seseorang sakit. Apakah orang ini dipanggil, itu keputusan tersendiri. Batas peluang untuk mulai menjawab ya disebut threshold. Di kode pelajaran ini namanya `cut`.\n\nBanyak alat memakai 0,5 kalau kamu meminta jawaban ya atau tidak. Itu cuma tengahnya, dan tidak selalu pilihan yang bagus. Dengan threshold yang lebih rendah, misalnya 0,2, lebih banyak orang dapat jawaban ya. Orang sakit yang terlewat jadi lebih sedikit, tapi orang sehat yang dipanggil jadi lebih banyak. Dengan threshold yang lebih tinggi, terjadi sebaliknya.\n\nJadi threshold terbaik bergantung pada seberapa parah masing-masing kesalahan itu.",
      },
      {
        title: "Bandingkan tiga threshold",
        prompt:
          "Loop ini mencoba tiga threshold. Seseorang dapat jawaban ya kalau peluangnya `cut` atau lebih. Di setiap putaran, cetak threshold-nya, precision-nya, dan recall-nya, dua yang terakhir dibulatkan 2 desimal. `scores` dari pelajaran sebelumnya sudah bisa dipakai",
        cases: ["ada orang yang peluangnya pas dengan threshold"],
        hints: [
          "Peluangnya tetap sama, tapi setiap threshold memberi tebakan yang lain. Jadi tebakannya dibuat di dalam loop",
          "Satu syarat untuk seluruh array memberi ya atau tidak untuk setiap orang. Itu nilai pertama yang dibutuhkan scores",
          "Simpan hasil scores(chances >= cut, sick) di dua variabel. Lalu cetak cut dan keduanya, dengan round",
        ],
      },
      {
        title: "Turunkan threshold dari 0,5 ke 0,2",
        question:
          "Kamu menurunkan threshold dari 0,5 ke 0,2. Mana yang tidak mungkin terjadi?",
        options: [
          "Lebih banyak orang sehat dapat jawaban ya",
          "Precision turun",
          "Recall turun",
        ],
        why: "Semua orang dengan peluang 0,5 atau lebih juga ada di atas 0,2. Jadi orang sakit yang tadinya ditemukan tetap ditemukan, dan recall cuma bisa tetap atau naik. Orang yang bertambah bisa sakit atau sehat, jadi precision bisa naik atau turun. Di tiga threshold tadi, precision selalu naik kalau threshold-nya naik. Tapi dengan 0,6 hasilnya 0,75, lebih rendah daripada 0,8 di threshold 0,5",
      },
      {
        title: "Hitung biaya sebuah threshold",
        prompt:
          "Orang sakit yang terlewat biayanya 50, dan orang sehat yang dipanggil biayanya 5. Orang dipanggil kalau peluangnya `cut` atau lebih. Tulis isi `cost`: function ini menerima sebuah threshold dan mengembalikan total biayanya. Di antara dua syarat untuk array, `&` artinya dan. Setiap syarat butuh tanda kurungnya sendiri, misalnya `(a > 1) & (b == 0)`",
        cases: [
          "threshold-nya begitu tinggi sampai tidak ada yang dipanggil",
          "semua orang dipanggil",
          "ada orang yang peluangnya pas dengan threshold",
        ],
        axes: ["threshold", "biaya"],
        hints: [
          "Ada dua kelompok orang yang memakan biaya. Hitung jumlah masing-masing, kalikan dengan biayanya, lalu jumlahkan",
          "Seseorang terlewat kalau peluangnya di bawah threshold dan dia sakit. Untuk alarm palsu, keduanya kebalikannya. np.sum dari sebuah syarat menghitung berapa kali syarat itu benar",
          "Jumlah orang yang terlewat adalah np.sum((chances < cut) & (sick == 1)). Hitung alarm palsunya dengan cara yang sama, dengan >= dan 0",
        ],
      },
      {
        title: "Cari threshold yang paling murah",
        prompt:
          "`cost` dari soal sebelumnya sudah bisa dipakai. Hitung biaya setiap threshold di `cuts`, lalu cetak threshold dengan biaya terendah. `np.argmin` memberi nomor slot dari angka yang terendah",
        cases: ["orang yang terlewat biayanya 5 dan alarm palsu 50"],
        hints: [
          "Hitung dulu biaya setiap threshold. Lalu cari yang terendah, dan lihat itu biaya threshold yang mana",
          "Daftar biayanya bisa dibuat dalam satu baris, dengan for di dalam kurung siku. np.argmin memberi nomor slot di daftar itu, dan slot yang sama di cuts berisi threshold-nya",
          "Simpan [cost(cut) for cut in cuts] di costs. Lalu pakai np.argmin(costs) sebagai nomor slot di cuts",
        ],
      },
      {
        title: "Siapa yang sebaiknya memilih threshold",
        question:
          "Di soal sebelumnya, threshold terbaiknya 0,2. Kalau orang yang terlewat biayanya 5 dan alarm palsu 50, model yang sama dapat 0,7. Sebuah bank punya model yang memberi peluang bahwa pinjaman tidak dibayar kembali. Siapa yang sebaiknya menentukan mulai peluang berapa bank menolak pinjaman?",
        options: [
          "Orang yang tahu kerugian bank dari pinjaman macet dan dari pelanggan yang ditolak",
          "Modelnya, karena sudah melihat paling banyak pinjaman",
          "Tidak perlu ada, karena 0,5 adil untuk kedua pihak",
        ],
        why: "Model belajar dari pinjaman yang dibayar kembali atau tidak. Model tidak pernah melihat biaya pinjaman macet atau pelanggan yang ditolak, jadi tidak bisa membandingkan keduanya. Threshold 0,5 juga tidak netral: kalau kamu memakainya, kedua kesalahan kamu anggap sama mahalnya",
      },
    ],
  },
  "three-piles": {
    title: "Tiga bagian data",
    summary:
      "Memilih dengan validation set, dan menyimpan test set untuk akhir",
    blocks: [
      {
        title:
          "Pemenang dari banyak percobaan kelihatan lebih bagus dari aslinya",
        body: "Di pelajaran sebelumnya kamu mencoba sembilan threshold dan memakai yang paling murah. Biayanya kelihatan lebih rendah daripada nanti untuk orang baru. Kalau percobaannya banyak, pemenangnya sering memang bagus, tapi juga sedikit beruntung dengan orang-orang ini.\n\nJadi bagi datanya jadi tiga. Model mempelajari kenopnya dari training set. Dengan validation set, kamu memilih threshold atau model. Test set disimpan sampai tidak ada lagi yang harus dipilih. Pakai satu kali saja, dan hasilnya jadi perkiraan yang jujur untuk orang baru.\n\nDi gambar ini, sepuluh orang dibagi ke tiga bagian itu. Test set ada di dalam amplop yang tersegel.",
      },
      {
        title: "Bagi datanya jadi tiga",
        prompt:
          "`order` berisi nomor baris 10 orang, sudah diacak. Masukkan 6 yang pertama ke `train`, 2 berikutnya ke `validation`, dan semua sisanya ke `test`",
        cases: ["ada 13 orang, dengan urutan lain"],
        hints: [
          "Kamu mengambil tiga potongan dari order, dan setiap potongan mulai di tempat potongan sebelumnya berakhir",
          "Dengan : di dalam kurung siku, kamu mengambil sepotong. Potongannya berhenti tepat sebelum angka kedua, jadi potongan berikutnya mulai dari angka yang sama",
          "Potongan pertama order[:6]. Yang kedua dari 6 sampai 8, dan yang ketiga tidak punya angka setelah :",
        ],
      },
      {
        title: "Pilih yang terbaik dari 50 pelempar koin",
        prompt:
          "50 model ini tidak tahu apa-apa: masing-masing melempar koin untuk setiap orang. `on_validation` berisi akurasi setiap model untuk 20 orang, dan `on_test` berisi akurasi 50 model yang sama untuk 200 orang lain. Pilih model dengan akurasi tertinggi di validation set. Cetak akurasinya di sana, lalu akurasinya di test set. `np.argmax` memberi nomor slot dari angka yang tertinggi",
        cases: ["koinnya jatuh dengan cara lain"],
        hints: [
          "Kamu memilih model dengan array yang satu, lalu mencari model yang sama di array yang lain",
          "np.argmax memberi nomor slot, bukan akurasi. Di kedua array, slot itu adalah model yang sama",
          "Simpan np.argmax(on_validation) di sebuah variabel, lalu pakai sebagai nomor slot di kedua array",
        ],
      },
      {
        title: "Tiga kali memakai test set",
        question:
          "Di test set, akurasi modelmu 0,71. Kamu mengubah sesuatu, menguji lagi, dan dapat 0,74. Lalu kamu mengubah hal lain, dan sekarang 0,77. Bolehkah kamu bilang ke bosmu bahwa modelnya benar 77%?",
        options: [
          "Boleh, karena modelnya tidak pernah belajar dari baris-baris itu",
          "Tidak, karena test set-nya kamu pakai untuk memilih, jadi aslinya mungkin lebih rendah",
          "Boleh, karena menguji lagi tidak mengubah datanya",
        ],
        why: "Setiap perubahan kamu simpan karena hasilnya lebih bagus tepat di baris-baris ini. Sebagian dari itu keberuntungan, seperti yang terbaik dari 50 pelempar koin tadi. Jadi test set-mu sudah berubah jadi validation set kedua. Untuk angka yang jujur, kamu butuh baris yang belum pernah dipakai untuk belajar atau memilih",
      },
      {
        title: "Bagian data mana yang kamu pakai",
        question: "Untuk setiap pekerjaan ini, kamu memakai yang mana?",
        groups: ["Training set", "Validation set", "Test set"],
        items: [
          {
            text: "Mencari dua kenop untuk garisnya",
            why: "Kenopnya diputar sampai garisnya cocok dengan baris-baris ini. Begitulah modelnya belajar",
          },
          {
            text: "Memutuskan antara threshold 0,2 dan 0,4",
            why: "Pilihan ini kamu buat setelah kenopnya ketemu. Jadi butuh baris yang tidak dipakai model untuk belajar",
          },
          {
            text: "Memberi tahu rumah sakit berapa orang sakit yang bakal terlewat",
            why: "Ini janji soal orang baru. Janjinya cuma jujur kalau barisnya belum pernah dipakai untuk belajar atau memilih",
          },
          {
            text: "Mencari nilai terbesar tiap kolom, untuk scaling",
            why: "Model butuh angka ini untuk setiap tebakan, jadi angka ini bagian dari yang dipelajarinya",
          },
          {
            text: "Memilih yang lebih baik dari dua model yang sudah jadi",
            why: "Pemenangnya mungkin sedikit beruntung di baris-baris ini. Jadi hasil yang kamu laporkan harus dari baris lain",
          },
        ],
        hint: "Di sini modelnya belajar sesuatu, kamu memilih sesuatu, atau kamu cuma mau tahu sebagus apa hasilnya?",
      },
    ],
  },
  "closest-neighbors": {
    title: "Tetangga terdekat",
    summary: "Menebak dari orang yang paling mirip",
    blocks: [
      {
        title: "Nearest neighbors menebak dari contoh yang mirip",
        body: "Apakah pelanggan ini bakal membeli sepeda listrik? Kamu bisa mencari beberapa pelanggan yang paling mirip, dan melihat apa yang mereka lakukan. Model ini namanya k nearest neighbors. `k` adalah berapa orang yang kamu tanya, dan kamu sendiri yang memilihnya. Kalau 2 dari 3 yang terdekat membeli, peluangnya 2 / 3.\n\nTidak ada kenop yang dilatih. Model menyimpan semua contohnya, dan untuk setiap tebakan mengukur jarak ke masing-masing contoh. Jarak itu seperti diukur dengan penggaris: ambil selisih di setiap kolom, kuadratkan, jumlahkan, lalu ambil akarnya.\n\nDi gambar ini, dua orang yang berdiri berdekatan berarti mirip. Lingkarannya membesar sampai ada tiga orang di dalamnya.",
      },
      {
        title: "Hitung jarak ke setiap baris",
        prompt:
          "Tulis isi `far`: function ini menerima sebuah tabel dan satu baris baru, dan mengembalikan jarak dari `new` ke setiap baris di `table`, jadi satu angka per baris. `np.sqrt` mengambil akar dari setiap angka di sebuah array",
        cases: ["ada tiga kolom"],
        hints: [
          "Kamu butuh satu angka untuk setiap baris. Jadi kuadrat dari semua kolom di satu baris harus dijumlahkan",
          "table - new mengurangi semua baris dengan baris baru sekaligus. Kuadratkan, jumlahkan per baris, dan ambil akarnya di akhir",
          "np.sum((table - new) ** 2, axis=1) memberi jumlah untuk setiap baris. Yang kurang cuma akarnya",
        ],
      },
      {
        title: "Tanya tiga orang terdekat",
        prompt:
          "Tulis isi `chance`: function ini menerima umur dan penghasilan orang baru, dan mengembalikan berapa bagian dari 3 orang terdekat yang membeli sepedanya. `people` berisi umur dan penghasilan di setiap baris, dan `bought` berisi 1 untuk setiap orang yang membeli. `far` dari soal sebelumnya sudah bisa dipakai. `np.argsort(a)` memberi nomor-nomor slot sebuah array, dari nilai terendah sampai tertinggi",
        cases: [
          "orangnya umur 24 dengan penghasilan 2900",
          "orangnya umur 33 dengan penghasilan 5500",
        ],
        axes: SHOP,
        kinds: SHOP_KINDS,
        hints: [
          "Cari dulu siapa tiga orang terdekat itu. Lalu lihat apa yang mereka lakukan",
          "np.argsort dari jarak-jaraknya menaruh slot orang terdekat di depan. Tiga yang pertama juga slot yang kamu butuhkan di bought",
          "Simpan np.argsort(far(people, new))[:3] di nearest. Lalu return rata-rata bought untuk slot-slot itu",
        ],
      },
      {
        title: "Kenapa batas warnanya hampir mendatar",
        question:
          "Di grafik soal sebelumnya, batas antara kedua warnanya hampir mendatar. Jadi untuk model ini, umur 25 atau 55 hampir tidak ada bedanya. Kenapa?",
        options: [
          "Umur tidak ada hubungannya dengan membeli sepeda",
          "Tiga tetangga terlalu sedikit untuk melihat perbedaan umur",
          "Penghasilan itu ribuan, jadi hampir sendirian menentukan siapa yang dekat",
        ],
        why: "Misalnya seseorang 30 tahun lebih tua dan penghasilannya 500 lebih besar. Di bawah akar, umur menambah 30 × 30 = 900, dan penghasilan menambah 500 × 500 = 250.000. Jadi umur hampir tidak terasa di jaraknya. Masalahnya sama dengan jumlah kamar dan meter persegi di level Dasar, dan di sini scaling juga mengatasinya",
      },
      {
        title: "Lakukan scaling sebelum mengukur",
        prompt:
          "Untuk orang berumur 50, soal sebelumnya bertanya ke orang berumur 31, 39, dan 52. Tulis lagi `chance`, tapi bagi setiap kolom dengan nilai terbesarnya sebelum mengukur, di `people` dan di `new`. Setelah dijalankan, lihat lagi batas warna di grafiknya",
        cases: [
          "orangnya umur 28 dengan penghasilan 4000",
          "orangnya umur 33 dengan penghasilan 5500",
        ],
        axes: SHOP,
        kinds: SHOP_KINDS,
        hints: [
          "Yang berubah cuma jaraknya. Sisanya sama dengan soal sebelumnya",
          "biggest berisi satu angka untuk setiap kolom. Kamu bisa membagi seluruh tabel dengannya, dan juga baris satu orang",
          "Beri far nilai people / biggest dan new / biggest, dan biarkan sisanya seperti tadi",
        ],
      },
      {
        title: "Nearest neighbors dengan scikit-learn",
        body: "Dengan scaling, orang berumur 50 itu dibandingkan dengan orang berumur 46, 48, dan 52. Jadi sekarang umurnya ikut dihitung.\n\nDi scikit-learn, model seperti ini punya `fit` untuk training dan `predict` untuk menebak. Untuk nearest neighbors, `fit` pada dasarnya cuma menyimpan contohnya. `predict_proba` memberi dua peluang untuk setiap orang baru: pertama untuk 0, tidak beli, lalu untuk 1, beli. Kode di bawah bertanya soal dua orang, jadi hasilnya dua baris. Untuk orang kedua, peluang membelinya 0,33.\n\nModel ini tidak melakukan scaling untukmu, jadi kodenya membagi sendiri dengan `biggest`. Kalau lupa, tidak ada error, dan kamu dapat lagi batas yang hampir mendatar itu.",
      },
      {
        title: "Tambah 40 kolom berisi angka acak",
        question:
          "Kami mengarang data orang dengan 2 kolom yang memang berkaitan dengan jawabannya. Sebuah model nearest neighbors belajar dari 200 orang, dan 87% tebakannya benar untuk orang baru. Lalu kami menambahkan 40 kolom berisi angka acak, dan yang benar tinggal 67%. Kenapa jadi lebih buruk?",
        options: [
          "Semua kolom ikut dihitung di jaraknya, jadi orang terdekat tidak lagi benar-benar mirip",
          "Yang ditanya cuma 5 tetangga, padahal dengan 42 kolom butuh paling sedikit 42",
          "Kolomnya tidak berpengaruh, orang baru memang selalu lebih susah ditebak",
        ],
        why: "Jaraknya menjumlahkan selisih dari semua 42 kolom, padahal 40 di antaranya tidak memberi tahu apa pun soal jawabannya. Dua orang yang mirip di 2 kolom yang berguna sekarang bisa berjauhan. Model ini tidak punya kenop, jadi tidak bisa belajar mengabaikan sebuah kolom. Kolom tambahan cuma membantu kalau memberi tahu sesuatu soal jawabannya",
      },
    ],
  },
  "twenty-questions": {
    title: "Decision tree",
    summary: "Cari pertanyaan yang paling bagus memisahkan orang",
    blocks: [
      {
        title: "Decision tree menebak dengan bertanya",
        body: 'Sebuah aplikasi musik mau tahu siapa yang sebentar lagi berhenti. Decision tree (pohon keputusan) menebaknya dengan pertanyaan, misalnya: apakah minggu lalu orang ini mendengarkan kurang dari 7 jam? Setiap pertanyaan membagi orangnya jadi dua kelompok. Lalu setiap kelompok bisa dapat pertanyaan berikutnya sendiri. Setelah pertanyaannya habis, semua orang di satu kelompok ditebak sama dengan kebanyakan isinya.\n\nSebuah pertanyaan bagus kalau hampir semua orang di satu kelompok melakukan hal yang sama. Kalau 9 orang berhenti dan 1 bertahan, kesepuluhnya ditebak "berhenti", dan yang salah cuma satu.\n\nUntuk membuat pohonnya, komputer mencoba semua pertanyaan dan memakai yang kelompoknya paling bagus. Hal yang sama lalu diulang di dalam setiap kelompok.',
      },
      {
        title: "Hitung tebakan yang salah di satu kelompok",
        prompt:
          "`group` berisi 1 untuk setiap orang yang berhenti, dan 0 untuk setiap orang yang bertahan. Pohonnya memberi satu tebakan untuk seluruh kelompok: apa yang dilakukan kebanyakan dari mereka. Tulis isi `mistakes`: function ini mengembalikan berapa orang di kelompok itu yang salah ditebak",
        cases: [
          "semuanya melakukan hal yang sama",
          "cuma yang pertama berhenti",
          "separuhnya berhenti dan separuhnya bertahan",
        ],
        hints: [
          "Kalau kebanyakan berhenti, tebakannya salah soal yang bertahan. Kalau kebanyakan bertahan, tebakannya salah soal yang berhenti",
          "Hitung angka 1-nya dan angka 0-nya. Jumlah kesalahannya adalah yang lebih kecil dari keduanya",
          "Jumlah isi group adalah banyaknya angka 1, dan sisanya dari len(group) adalah angka 0. min memberi yang lebih kecil dari dua angka",
        ],
      },
      {
        title: "Cari pertanyaan pertama yang terbaik",
        prompt:
          "Pertanyaannya selalu: apakah orang ini mendengarkan kurang dari `cut` jam? Itu membuat dua kelompok. Untuk setiap angka di `cuts`, hitung berapa kesalahan kedua kelompok itu kalau dijumlahkan. Cetak angka dengan kesalahan paling sedikit, dan berapa kesalahannya. Kalau ada dua yang sama bagusnya, pakai angka yang lebih rendah",
        cases: ["yang berhenti justru yang jamnya banyak"],
        hints: [
          "Untuk satu angka di cuts ada dua kelompok. Jumlahkan kesalahan kelompok pertama dan kesalahan kelompok kedua",
          "stopped[hours < cut] adalah kelompok pertama. Buat daftar berisi total untuk setiap cut, seperti biaya di pelajaran threshold, lalu cari yang terendah",
          "Satu total itu mistakes(stopped[hours < cut]) + mistakes(stopped[hours >= cut]). np.argmin memberi nomor slot di daftar itu, dan slot yang sama di cuts",
        ],
      },
      {
        title: "Pilih pertanyaan pertama sebuah pohon",
        question:
          "Ada 20 orang, dan 10 di antaranya berhenti. Tabelnya menunjukkan dua kelompok yang kamu dapat dari tiga pertanyaan. Mana yang harus ditanyakan pohonnya lebih dulu?",
        table: {
          caption: "Jumlah orang di setiap kelompok",
          head: ["Kelompok", "Berhenti", "Bertahan"],
          rows: [
            ["Pertanyaan A, jawaban ya", "5", "5"],
            ["Pertanyaan A, jawaban tidak", "5", "5"],
            ["Pertanyaan B, jawaban ya", "6", "0"],
            ["Pertanyaan B, jawaban tidak", "4", "10"],
            ["Pertanyaan C, jawaban ya", "9", "1"],
            ["Pertanyaan C, jawaban tidak", "1", "9"],
          ],
        },
        options: [
          "A, karena kedua kelompoknya sama besar",
          "B, karena semua orang di salah satu kelompoknya melakukan hal yang sama",
          "C, karena kesalahan kedua kelompoknya paling sedikit kalau dijumlahkan",
        ],
        why: "Di setiap kelompok, angka yang lebih kecil adalah jumlah kesalahannya. A punya 5 + 5 = 10 kesalahan, B punya 0 + 4 = 4, dan C punya 1 + 1 = 2. Salah satu kelompok B tidak punya kesalahan, dan itu kelihatan bagus. Tapi kedua kelompok dijumlahkan, dan kelompok yang satunya punya 4",
      },
      {
        title: "Tulis pohonnya sebagai kode",
        prompt:
          "Pohon ini punya dua pertanyaan. Untuk orang dengan 7 jam atau lebih, jawabannya 0. Untuk orang dengan kurang dari 7 jam, bulannya juga dilihat: kalau 12 atau kurang jawabannya 1, dan kalau lebih jawabannya 0. Tulis isi `stops`: function ini menerima jam dan bulan, lalu mengembalikan 1 atau 0 itu",
        cases: ["pas 12 bulan, atau pas 7 jam"],
        axes: APP,
        kinds: APP_KINDS,
        hints: [
          "Cuma ada satu cara untuk dapat 1. Di semua kasus lain, jawabannya 0",
          "Untuk dapat 1, dua hal harus benar bersamaan, jadi keduanya bisa ditulis di satu if",
          "Return 1 kalau hours < 7 and months <= 12. Setelah if itu, return 0",
        ],
      },
      {
        title: "Latih decision tree dengan scikit-learn",
        body: "scikit-learn menemukan pertanyaan yang sama, dan `export_text` mencetaknya. Baris yang lebih ke kanan adalah pertanyaan yang lebih belakangan. `class: 1` artinya pohonnya menebak orang ini berhenti.\n\nAda dua perbedaan. Library ini tidak menghitung kesalahan. Yang dipakai adalah angka bernama Gini, yang menunjukkan seberapa campur sebuah kelompok, dan nilainya 0 kalau semuanya melakukan hal yang sama. Pertanyaannya juga 7 jam atau kurang, sedangkan punyamu kurang dari 7. Jadi jawabannya cuma bisa beda untuk yang pas 7 jam.\n\n`max_depth` kamu pilih sendiri. Itu jumlah pertanyaan berturut-turut yang boleh ditanyakan, dan di sini 2. Di pelajaran berikutnya kamu melihat apa yang terjadi kalau angkanya terlalu besar.",
      },
    ],
  },
  "learned-by-heart": {
    title: "Overfitting",
    summary: "Kenali model yang cuma bagus untuk contoh yang sudah dilihatnya",
    blocks: [
      {
        title: "Pohon yang terlalu dalam menghafal setiap contoh",
        body: "Pohon bisa terus bertanya sampai setiap orang punya kelompoknya sendiri. Di training set, pohon itu tidak pernah salah. Tapi setiap orang sudah dihafal, termasuk yang melakukan hal yang tidak biasa. Itu overfitting. Orang baru tidak biasanya di hal lain, jadi untuk mereka pohon ini lebih sering salah daripada pohon yang lebih sederhana.\n\nTraining set tidak bisa menunjukkan ini, karena di sana pohon yang lebih dalam selalu kelihatan lebih bagus. Kamu melihatnya di validation set.\n\nDi gambar ini, pagarnya adalah modelnya. Domba putih tempatnya di kiri dan yang gelap di kanan, tapi ada dua yang berdiri di sisi yang salah. Pagar pertama melingkari masing-masing dari dua domba itu, dan pagar kedua sederhana.",
      },
      {
        title: "Buat pohon dengan 10 pertanyaan berturut-turut",
        prompt:
          "`grow` membuat pohon dari sebuah tabel, labelnya, dan jumlah pertanyaan berturut-turut yang boleh ditanyakan. `predict` menerima pohon dan tabel, lalu mengembalikan tebakannya. Kamu tidak perlu membaca cara kerjanya. Buat pohon dari training set dengan 10 pertanyaan berturut-turut. Cetak bagian training set yang salah ditebak, lalu bagian validation set, `X_check`, yang salah ditebak, keduanya dibulatkan 2 desimal",
        axes: APP,
        kinds: APP_KINDS,
        hints: [
          "Kamu membuat satu pohon, dan memakainya untuk dua tabel",
          "Sebuah tebakan salah kalau tidak sama dengan labelnya. Rata-rata dari syarat itu adalah bagian yang salah",
          "Pohonnya grow(X_train, y_train, 10). Untuk training set, hitung rata-rata dari predict(tree, X_train) != y_train. Untuk validation set caranya sama",
        ],
      },
      {
        title: "Bandingkan pohon dengan 1 sampai 10 pertanyaan",
        prompt:
          "Kedalaman pohon adalah jumlah pertanyaan berturut-turut yang boleh ditanyakan. Buat pohon dari training set untuk setiap kedalaman dari 1 sampai 10. Untuk setiap pohon, tambahkan sepasang nilai ke `seen`: kedalamannya, dan bagian training set yang salah ditebak. Tambahkan juga sepasang ke `fresh`: kedalamannya, dan bagian validation set yang salah ditebak. Grafiknya menampilkan keduanya sebagai garis",
        axes: ["pertanyaan berturut-turut", "bagian yang salah"],
        kinds: ["Training set", "Validation set"],
        hints: [
          "Ini soal sebelumnya, sepuluh kali. Kali ini angkanya kamu simpan di kedua list, tanpa dibulatkan",
          "range(1, 11) memberi kedalaman dari 1 sampai 10. Di setiap putaran, buat satu pohon dan append sepasang nilai ke masing-masing list",
          "Di dalam loop, tree adalah grow(X_train, y_train, depth). Pasangan untuk seen itu [depth, np.mean(predict(tree, X_train) != y_train)], dan pasangan untuk fresh sama, tapi dengan validation set",
        ],
      },
      {
        title: "Pilih kedalaman pohonnya",
        question:
          "Ini angka-angka dari kedua garis yang baru kamu buat. Sebaiknya pohonnya boleh bertanya berapa kali berturut-turut?",
        table: {
          caption: "Bagian orang yang salah ditebak pohonnya",
          head: ["Pertanyaan berturut-turut", "Training set", "Validation set"],
          rows: [
            ["1", "0,19", "0,30"],
            ["2", "0,19", "0,30"],
            ["3", "0,14", "0,26"],
            ["4", "0,11", "0,29"],
            ["5", "0,06", "0,35"],
            ["10", "0,00", "0,35"],
          ],
        },
        options: [
          "10, karena di sana tidak ada yang salah di training set",
          "3, karena paling sedikit salah untuk orang yang belum pernah dilihatnya",
          "1, karena pohon paling sederhana selalu paling aman",
        ],
        why: "Validation set menunjukkan hasil untuk orang yang belum pernah dilihat pohonnya, dan di sana 3 pertanyaan punya angka terendah, 0,26. Dengan lebih banyak pertanyaan, training set masih membaik, tapi validation set memburuk. Mulai dari situ pohonnya overfitting. Dengan 1 pertanyaan pohonnya terlalu sederhana, karena hasilnya lebih buruk daripada 3 di kedua bagian",
      },
      {
        title: "Overfitting atau terlalu sederhana",
        question: "Apa masalah masing-masing model ini?",
        groups: ["Overfitting", "Terlalu sederhana"],
        items: [
          {
            text: "Salah 0% di training set dan 35% untuk orang baru",
            why: "Tandanya adalah selisih yang besar itu. Yang dipelajari model ini cuma berlaku untuk orang yang sudah dilihatnya",
          },
          {
            text: "Salah 31% di training set dan juga di validation set, padahal model lain cuma 15%",
            why: "Untuk orang yang dipelajarinya pun hasilnya sama buruknya. Jadi kesamaan di contoh-contoh itu saja belum ditemukan",
          },
          {
            text: "Model nearest neighbors dengan k = 1, dan kedua jenisnya bercampur di datanya",
            why: "Di training set, tetangga terdekat setiap orang adalah dirinya sendiri, jadi selalu benar. Satu orang yang tidak biasa juga menentukan untuk semua di dekatnya",
          },
          {
            text: "Garis lurus untuk harga yang naik, lalu turun lagi",
            why: "Garis lurus tidak bisa membelok, berapa pun nilai kenopnya. Training yang lebih lama tidak mengubah itu",
          },
          {
            text: "Pohon yang kebanyakan kelompok terakhirnya cuma berisi satu orang",
            why: "Kelompok berisi satu orang tidak banyak memberi tahu soal orang lain. Pohon ini pada dasarnya cuma menyimpan mereka satu per satu",
          },
        ],
        hint: "Apakah hasilnya bagus untuk orang yang dipelajarinya? Dan apakah hasilnya kira-kira sama bagusnya untuk orang baru?",
      },
      {
        title: "Model yang benar 100%",
        question:
          "Rekan kerjamu melatih model dengan 5.000 baris, dan modelnya benar soal kelima ribu baris itu. Dia bangga sekali. Apa yang kamu tanyakan lebih dulu?",
        options: [
          "Apakah modelnya bisa dibuat lebih besar, supaya makin bagus",
          "Bagaimana hasilnya di baris yang belum pernah dilihatnya",
          "Apakah 5.000 baris cukup untuk sebuah model",
        ],
        why: "Daftar berisi 5.000 jawaban juga bisa benar semua, padahal tidak bisa bilang apa pun soal baris baru. Jadi 100% di baris yang dipelajari belum menunjukkan apakah modelnya bagus. Itu baru kelihatan di baris yang belum pernah dilihatnya. Model yang lebih besar malah bisa makin overfitting",
      },
    ],
  },
  "the-answer-leaked-in": {
    title: "Data yang membocorkan jawabannya",
    summary: "Temukan kolom yang sudah tahu jawabannya",
    blocks: [
      {
        title: "Leak adalah hal yang baru diketahui setelah jawabannya",
        body: "Sebuah model harus bilang apakah pasien punya pneumonia, dan di data lama hampir selalu benar. Yang paling dilihatnya satu kolom: apakah pasien diberi antibiotik. Padahal dokter baru mengisi itu setelah pneumonianya ditemukan. Waktu pasien baru datang, kolom itu masih kosong.\n\nIni disebut leak, atau kebocoran data. Ada kolom yang diisi waktu jawabannya sudah diketahui. Tidak ada error dan tidak ada peringatan. Test set juga tidak membantu, karena asalnya dari data lama yang sama dan punya kolom yang sama. Modelnya baru gagal waktu benar-benar dipakai.\n\nDi gambar ini, centang di sebelah pil berasal dari hari berikutnya, tapi robotnya belajar dari situ.",
      },
      {
        title: "Bandingkan setiap kolom dengan jawabannya",
        prompt:
          "Leak sering ketahuan kalau kolomnya kamu lihat satu per satu. `rows` punya satu kolom untuk setiap nama di `names`, dengan urutan yang sama. Untuk setiap kolom, cetak namanya, dan di berapa bagian baris nilainya sama dengan `sick`, dibulatkan 2 desimal",
        cases: ["pasiennya cuma 6"],
        hints: [
          "Kamu melakukan hal yang sama untuk ketiga kolom. Untuk itu kamu butuh nomor kolomnya, dan namanya",
          "range(len(names)) memberi nomornya. rows[:, i] adalah seluruh kolom nomor i, dan kamu bisa membandingkannya dengan sick dalam satu syarat",
          "Di dalam loop, cetak names[i] dan rata-rata dari rows[:, i] == sick, dibulatkan",
        ],
      },
      {
        title: "Pakai modelnya untuk pasien baru",
        prompt:
          "Model ini bilang sakit kalau pasiennya diberi antibiotik, yaitu kolom 2. Buat `live`: tabel seperti `rows`, tapi dengan 0 di kolom 2 untuk semua orang, karena pasien yang baru datang belum diberi antibiotik. Cetak recall untuk `rows`, lalu recall untuk `live`. `rows` sendiri tidak boleh berubah",
        cases: ["pasiennya cuma 4"],
        hints: [
          "Kamu butuh tabel kedua yang boleh diubah. Apa yang terjadi pada rows kalau kedua nama itu menunjuk tabel yang sama?",
          "Salin dulu tabelnya, lalu beri nilai 0 ke satu kolom penuh di salinannya. Recall adalah rata-rata tebakan untuk orang yang sakit",
          "rows.copy() membuat salinannya, dan live[:, 2] adalah kolom terakhirnya. Recall yang pertama itu model(rows)[sick == 1].mean()",
        ],
      },
      {
        title: "Kolom yang boleh dipakai di hari Senin",
        question:
          "Setiap Senin, sebuah aplikasi menebak siapa yang bakal berhenti minggu itu. Modelnya belajar dari tabel tahun lalu. Kolom mana yang sudah diketahui waktu tebakannya dibuat?",
        groups: ["Tahu di hari Senin", "Baru ada belakangan"],
        items: [
          {
            text: "Berapa lagu yang mereka putar di minggu sebelumnya",
            why: "Minggu itu sudah selesai waktu aplikasinya menebak",
          },
          {
            text: 'Jawaban mereka untuk "kenapa kamu pergi?"',
            why: "Cuma orang yang mau pergi yang ditanya begini. Jadi kalau ada jawabannya, sudah pasti orang itu berhenti",
          },
          {
            text: "Jumlah telepon ke layanan bantuan, dihitung sepanjang tahun",
            why: "Hitungannya jalan terus setelah tebakan dibuat, dan orang yang berhenti sering menelepon soal itu. Kalau dihitung cuma sampai hari itu, boleh dipakai",
          },
          {
            text: "Bulan mereka mendaftar",
            why: "Ini dicatat jauh sebelum tebakannya dibuat, dan tidak pernah berubah",
          },
          {
            text: "Apakah akunnya sudah ditutup, dari tabel pelanggan yang sekarang",
            why: "Akun yang ditutup berarti orangnya berhenti, jadi ini jawabannya sendiri. Tabelnya menunjukkan keadaan hari ini, bukan keadaan waktu tebakannya dibuat",
          },
        ],
        hint: "Bayangkan kamu yang membuat tebakannya. Apakah angka ini sudah ada, dan apakah angkanya sama dengan yang di tabel tahun lalu?",
      },
      {
        title: "Skor bagus yang tidak bertahan di rumah sakit lain",
        question:
          "Ada 5.000 foto kulit dari 1.000 pasien, lima foto per pasien. Seseorang mengacak semua fotonya dan menyisihkan 1.000 foto sebagai test set. Skor modelnya bagus sekali di test set itu. Di rumah sakit lain, hasilnya jauh lebih buruk. Leak apa yang paling mungkin terjadi?",
        options: [
          "Test set-nya terlalu kecil untuk bilang apa pun",
          "Urutan fotonya rusak karena diacak",
          "Foto pasien yang sama ada di kedua bagian, jadi modelnya bisa mengenali mereka",
        ],
        why: "Karena fotonya diacak satu per satu, hampir semua pasien di test set juga punya foto di training set. Jadi modelnya bisa mengenali itu kulit siapa, tanpa belajar seperti apa penyakitnya. Di rumah sakit lain, tidak ada pasien yang dikenalnya. Supaya itu tidak terjadi, kelima foto seorang pasien harus masuk ke bagian yang sama",
      },
      {
        title: "Cara menyadari ada leak",
        question:
          "Kamu menjalankan kodemu, dan ada leak di datanya. Biasanya apa yang kamu lihat?",
        options: [
          "Skor yang jauh lebih bagus dari perkiraanmu",
          "Error soal kolom yang tidak cocok",
          "Loss yang naik selama training",
        ],
        why: "Kodenya jalan seperti biasa, jadi tidak ada error, dan loss-nya turun seperti seharusnya. Satu-satunya tanda adalah skor yang bagusnya mengejutkan. Kalau itu terjadi, cari tahu kolom mana penyebabnya, dan kapan kolom itu diisi. Bisa juga kolomnya memang berguna. Jadi lihat kapan isinya diketahui, karena dari skornya saja tidak kelihatan",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Cari member gym yang bakal pergi",
    summary:
      "Ganti model yang cuma kelihatan bagus dengan yang benar-benar bisa dipakai",
    blocks: [
      {
        title: "Bima mau menelepon member sebelum mereka pergi",
        body: "Setiap bulan ada member yang keluar dari gym Bima. Kalau ditelepon tepat waktu, mereka bertahan. Menelepon member yang memang tidak mau pergi biayanya 5, dan kehilangan satu member biayanya 60. Jadi Bima mau tahu siapa yang harus ditelepon.\n\nKeponakannya membuat model untuk itu. Di data lama, modelnya benar sekitar 99%. Bima sudah memakainya sebulan, dan belum pernah diperingatkan soal siapa pun.\n\nKamu akan mencari tahu apa yang salah dengan model itu, lalu membuat yang baru. Kamu membagi member-nya jadi tiga bagian, memilih pengaturan yang paling murah, dan menguji hasilnya satu kali. Di akhir, kamu menjelaskannya ke keponakan Bima.",
      },
      {
        title: "Cek apa yang diketahui setiap kolom",
        prompt:
          "`members.csv` berisi satu baris untuk setiap member. Jumlah kunjungan dan sudah berapa bulan jadi member dicatat di tanggal satu. Refund (uang yang dikembalikan) dan apakah member itu pergi ditambahkan di akhir bulan. `np.loadtxt` membaca file-nya sebagai tabel. `alone` menerima satu kolom, dan memberi tahu seberapa sering kamu benar dengan satu pertanyaan terbaik soal kolom itu.\n\nUntuk setiap kolom selain yang terakhir, cetak namanya dan hasil `alone`, dibulatkan 2 desimal",
        cases: ["file-nya cuma berisi 40 member pertama"],
        hints: [
          "Kamu melakukan hal yang sama untuk ketiga kolom",
          "Buat loop untuk nomor kolomnya. Dengan satu nomor, kamu bisa mengambil nama dari names dan kolom dari members",
          "Di dalam for i in range(len(names)), cetak names[i] dan alone(members[:, i]), dibulatkan",
        ],
      },
      {
        title: "Bagi member-nya jadi tiga",
        prompt:
          "Refund baru dibayar setelah seseorang pergi, jadi model tidak boleh memakai kolom itu. Buat `X` dengan dua kolom pertama saja. Barisnya sudah diacak: 120 yang pertama untuk training, 60 berikutnya untuk validation, dan sisanya untuk test. Buat `X_train`, `X_check`, dan `X_test`, lalu bagi `left` dengan cara yang sama jadi `y_train`, `y_check`, dan `y_test`",
        cases: ["urutan member-nya lain"],
        hints: [
          "Ambil dulu kolomnya, lalu bagi barisnya. X dan left dibagi di tempat yang sama, supaya setiap member tetap punya label yang benar",
          'members[:, :2] berisi dua kolom pertama dari setiap baris. Sepotong baris itu X[dari:sampai], dan baris "sampai" sendiri tidak ikut',
          "Training set itu [:120], dan validation set berakhir di 180. Pakai tiga potongan yang sama untuk X dan untuk left",
        ],
      },
      {
        title: "Pilih k dan threshold-nya",
        prompt:
          "`chances(rows, k)` memberi peluang pergi untuk setiap baris, dari `k` member terdekat di training set. Scaling kolomnya sudah diurus. `cost(guess, real)` memberi total biaya untuk Bima.\n\nCoba setiap `k` dari 1, 5, dan 15 dengan setiap threshold dari `0.1`, `0.3`, `0.5`, dan `0.7`. Seorang member ditelepon kalau peluangnya sama dengan threshold atau lebih. Cetak biaya terendah di validation set, lalu `k` dan threshold yang menghasilkannya",
        cases: ["urutan member-nya lain", "100 member terakhir ada di depan"],
        hints: [
          "Setiap k dicoba dengan setiap threshold, jadi ini loop di dalam loop. Simpan hasil terbaik sejauh ini",
          "Untuk satu pasangan, tebakannya chances(X_check, k) >= cut, dan cost membandingkannya dengan y_check. Kalau biayanya lebih rendah dari yang terendah sejauh ini, ingat biayanya, k-nya, dan threshold-nya",
          "Mulai dengan None di best. Kalau best masih None, atau biaya yang baru di bawah best[0], isi best dengan list berisi biaya, k, dan cut. Setelah loop, cetak ketiga nilainya",
        ],
      },
      {
        title: "Pakai test set satu kali",
        prompt:
          "`k` dan `cut` sudah kamu pilih, jadi sekarang test set boleh dipakai, satu kali. Biayanya akan lebih tinggi dari 40 yang tadi, karena itu yang terbaik dari dua belas percobaan dan sebagian soal keberuntungan. Cetak empat baris: precision dan recall, keduanya dibulatkan 2 desimal, lalu biayanya, lalu biaya kalau Bima menelepon semua orang. Untuk yang terakhir, tebakannya 1 untuk masing-masing dari 60 member, `np.ones(60)`",
        cases: ["kamu memilih 15 tetangga dan threshold 0,3"],
        hints: [
          "Buat dulu tebakan untuk test set. Keempat barisnya juga memakai label test set",
          "Precision melihat member yang ditelepon, dan recall melihat member yang benar-benar pergi. Untuk baris terakhir, beri cost tebakan lain untuk 60 member yang sama",
          "guess itu chances(X_test, k) >= cut, dan bisa langsung dipakai sebagai syarat. Precision itu y_test[guess].mean(). Untuk recall, sisakan tebakan di tempat y_test bernilai 1",
        ],
      },
      {
        title: "Jelaskan modelmu ke keponakan Bima",
        question:
          'Keponakan Bima menulis: "Punyaku benar 99%, dan punyamu salah soal 5 dari 60 orang. Kenapa pamanku harus pakai punyamu?" Jelaskan kenapa modelnya tidak bisa dipakai di dunia nyata, dan kenapa punyamu lebih baik untuk Bima, dengan angka dari soal sebelumnya.',
        sample:
          "Modelmu melihat refund. Refund baru dibayar setelah seseorang pergi, jadi di data lama kolom itu membocorkan jawabannya. Untuk member yang masih ada, isinya selalu 0, jadi modelmu bilang semua orang bertahan. Aku membuang kolom itu, dan menguji modelku dengan 60 member yang tidak kupakai untuk hal lain. Dari orang yang pergi, 95% ditemukan, dan 82% teleponnya sampai ke orang yang memang mau pergi. Ada beberapa telepon yang tidak perlu, tapi itu cuma 5 per telepon, sedangkan kehilangan satu member 60. Totalnya 80, padahal kalau pamanmu menelepon semua orang jadinya 205. Ini baru 60 orang, jadi bulan depan angkanya bakal sedikit beda.",
      },
    ],
  },
}
