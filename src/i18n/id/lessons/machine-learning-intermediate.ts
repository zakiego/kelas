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
    title: "Ya atau tidak",
    summary: "Ubah skor jadi peluang, dan bayar kalau yakin tapi salah",
    blocks: [
      {
        title: "Garis yang kebablasan",
        body: "Apakah email ini spam? Jawabannya ya atau tidak, jadi 1 atau 0. Garis lurus tidak berhenti di 1: kalau link-nya cukup banyak, dia bilang 1.4, dan tidak ada yang tahu artinya. Karena itu skornya dilewatkan ke sigmoid, kurva yang memampatkan angka apa pun jadi peluang antara 0 dan 1. Skor 0 jadi setengah. Ini disebut logistic regression.",
        code: "import numpy as np\n\ndef sigmoid(score):\n    return 1 / (1 + np.exp(-score))\n\n# np.exp(x) itu 2.718 pangkat x\nprint(sigmoid(0)) # 0.5\nprint(round(sigmoid(3), 2)) # 0.95\nprint(round(sigmoid(-3), 2)) # 0.05",
      },
      {
        title: "Dari link jadi peluang",
        prompt:
          "Skornya dihitung seperti harga rumah: mulai dari `start`, lalu naik sebesar `per_link` untuk tiap link. Tulis isi `chance`, supaya dia mengembalikan peluang bahwa email dengan link sebanyak ini adalah spam",
        cases: ["kenopnya di -1 dan 0.5"],
        axes: MAILS,
        kinds: MAIL_KINDS,
        hints: [
          "Ada dua langkah: garis memberi skor, lalu kurva mengubahnya jadi peluang",
          "Skornya nilai awal ditambah sesuatu dikali jumlah link. Setelah itu sigmoid tinggal dipakai",
          "Kembalikan sigmoid dari start + per_link * links",
        ],
      },
      {
        title: "Arti 70 persen",
        question:
          "Sepuluh email yang berbeda masing-masing dapat peluang 0.7. Model ini jujur soal peluangnya. Dari sepuluh itu, berapa yang spam?",
        options: [
          "Kesepuluhnya, karena 0.7 lebih dari setengah",
          "Sekitar tujuh",
          "Tidak bisa dibilang, masing-masing 70% spam",
        ],
        why: "Peluang memberi tahu seberapa sering sesuatu terjadi kalau kamu melihat banyak kasus yang mirip. Jadi sekitar tiga dari sepuluh ini aman, dan itu bukan kesalahan model",
      },
      {
        title: "Yakin tapi salah",
        body: "Untuk harga, loss-nya selisih yang dikuadratkan. Itu bukan satu-satunya loss. Di sini selisihnya tidak pernah lebih dari 1, jadi yakin sekali tapi salah hampir tidak terasa. Log loss melihat peluang yang kamu beri ke kejadian yang sebenarnya. Dekat 1 hampir gratis. Makin dekat ke 0, tagihannya makin tinggi, tanpa batas.",
        code: "import numpy as np\n\n# np.log membatalkan np.exp, dan di bawah 1 hasilnya di bawah 0\n# peluang untuk yang benar-benar terjadi\nprint(round(-np.log(0.9), 2)) # 0.11\nprint(round(-np.log(0.5), 2)) # 0.69\nprint(round(-np.log(0.01), 2)) # 4.61",
      },
      {
        title: "Tagihan untuk empat email",
        prompt:
          "Cetak log loss-nya, dibulatkan 2 desimal: rata-rata dari semua tagihan. `chances` itu peluang spam, jadi untuk email yang aman, pakai 1 dikurangi peluangnya. `np.where(check, a, b)` mengambil `a` di tempat yang syaratnya benar dan `b` di tempat lain",
        cases: [
          "modelnya ragu soal semuanya",
          "dia hampir yakin dan selalu benar",
        ],
        hints: [
          "Cari dulu peluang yang didapat jawaban asli tiap email. Tagihannya baru setelah itu",
          "Untuk spam itu peluangnya sendiri, dan untuk email aman 1 dikurangi peluangnya. Untuk itulah np.where",
          "Simpan np.where(spam == 1, chances, 1 - chances) di variabel, lalu cetak rata-rata dari -np.log-nya, dibulatkan",
        ],
      },
      {
        title: "Biarkan dia belajar",
        prompt:
          "Untuk log loss, rumus kedua kemiringannya pendek. Untuk `start`, itu rata-rata semua selisih, peluang dikurangi yang asli. Untuk `per_link`, itu rata-rata selisih dikali link. Selesaikan putarannya: hitung dulu kedua kemiringan, baru geser kedua kenop menuruni bukit dengan `rate` yang sama",
        cases: ["email-nya lain", "putarannya cuma 5"],
        axes: MAILS,
        kinds: MAIL_KINDS,
        hints: [
          "Jalannya sama seperti dengan dua kenop di level Dasar. Yang baru cuma cara mendapat kemiringannya",
          "Simpan chances - spam di variabel. Kamu butuh rata-ratanya, dan rata-rata setelah dikali links. Lalu tiap kenop melawan kemiringannya sendiri",
          "misses = chances - spam. Lalu start dikurangi rate kali np.mean(misses), dan per_link dikurangi rate kali np.mean(misses * links)",
        ],
      },
    ],
  },
  "when-99-is-bad": {
    title: "Saat 99% itu jelek",
    summary: "Kenapa hampir selalu benar pun bisa tidak berguna",
    blocks: [
      {
        title: "Model yang tidak pernah berusaha",
        body: "Dari 1.000 orang, 10 punya penyakit langka. Ini model yang bilang sehat ke semua orang. Dia benar 990 kali, jadi 99%, dan tidak menemukan siapa pun. Bagian yang benar itu disebut akurasi. Kalau satu jawaban jarang muncul, selalu memberi jawaban yang lain skornya tinggi. Jadi model malas itu baseline-mu, seperti harga rata-rata di level Dasar.",
      },
      {
        title: "Nilai si pemalas",
        prompt:
          "Di `sick`, angka 1 berarti orangnya sakit. Cetak akurasi model yang bilang 0 ke semua orang",
        cases: ["30 dari 100 orang sakit"],
        hints: [
          "Akurasi itu seberapa sering tebakannya sama dengan jawaban asli",
          "Tebakannya selalu 0. Sebuah syarat membandingkannya dengan semua orang sekaligus, dan kamu tahu arti rata-rata sebuah syarat",
          "Cetak np.mean(sick == 0)",
        ],
      },
      {
        title: "Mana yang kamu pakai",
        question:
          "Model lain akurasinya 97%. Dia menemukan 8 dari 10 orang sakit, dan memanggil 28 orang sehat tanpa perlu. Si pemalas 99%. Mana yang kamu mau di rumah sakit?",
        options: [
          "Si pemalas, karena lebih jarang salah",
          "Yang satunya, karena dia menemukan orang sakit",
          "Tidak dua-duanya, model di bawah 99% belum layak",
        ],
        why: "Dari 30 kesalahannya, 28 cuma kunjungan yang tidak perlu dan 2 orang terlewat. Si pemalas cuma salah 10 kali, tapi semuanya orang sakit yang disuruh pulang",
      },
      {
        title: "Lihat yang sakit saja",
        prompt:
          "Cetak dua hal, keduanya dibulatkan 2 desimal: akurasinya, lalu bagian dari orang yang benar-benar sakit yang diberi 1 oleh model",
        cases: ["dia menemukan semuanya tapi terlalu banyak memanggil"],
        hints: [
          "Angka kedua soal orang yang lebih sedikit dari angka pertama",
          "Syarat di dalam kurung siku menyisakan sebagian. Sisakan tebakan untuk orang yang sakit",
          "Baris kedua mencetak rata-rata guess[sick == 1], dibulatkan",
        ],
      },
      {
        title: "Apakah akurasi cukup",
        question:
          "Kamu cuma boleh melihat akurasinya. Di kasus mana itu sudah cukup?",
        groups: ["Memang cukup", "Menutupi banyak hal"],
        items: [
          {
            text: "Kucing atau anjing di foto, separuh-separuh, dan tertukar yang mana pun sama saja",
            why: "Selalu bilang kucing cuma benar separuhnya, dan kedua kesalahannya sama buruknya. Jadi angka tinggi harus diusahakan",
          },
          {
            text: "Pembayaran dengan kartu curian, sekitar 3 dari tiap 1.000",
            why: "Bilang aman ke semua pembayaran itu benar 99,7%, dan tidak pernah menghentikan pencuri",
          },
          {
            text: "Separuh email itu spam, tapi kehilangan tawaran kerja jauh lebih parah daripada membaca satu spam",
            why: "Tidak ada yang langka di sini. Tapi satu kesalahan jauh lebih mahal dari yang lain, dan kamu tidak melihat yang mana yang dia buat",
          },
          {
            text: "Siapa yang menang dari dua tim yang sama kuat, untuk permainan antar teman",
            why: "Tidak ada jawaban yang langka, dan salah tebak ruginya sama ke dua arah",
          },
          {
            text: "Sekrup dari mesin yang membuat 1 dari 500 rusak",
            why: "Meloloskan semua sekrup kelihatan hampir sempurna, dan yang rusak semuanya ikut dikirim",
          },
        ],
        hint: "Bisakah model yang selalu menjawab sama dapat skor tinggi? Dan apakah kedua kesalahannya sama mahalnya?",
      },
    ],
  },
  "precision-and-recall": {
    title: "Precision dan recall",
    summary: "Dua cara untuk salah, dan siapa yang menanggungnya",
    blocks: [
      {
        title: "Keranjang dan hutan",
        body: "Suruh robotnya mencari jamur yang bisa dimakan. Dia bisa membawa pulang yang beracun, dan bisa melewatkan yang enak. Precision melihat isi keranjang: berapa bagian yang bagus? Recall melihat seluruh hutan: berapa bagian dari jamur bagus yang sampai di rumah? Yang satu bisa sempurna sementara yang lain parah, jadi kamu butuh dua-duanya.",
      },
      {
        title: "Lihat isi keranjang",
        prompt:
          "`picked` mencatat apa yang diambil robot, dan `good` mana yang bisa dimakan. Cetak precision-nya",
        cases: [
          "dia mengambil semuanya",
          "dia cuma mengambil satu, dan yang itu bagus",
        ],
        hints: [
          "Yang dihitung di sini cuma isi keranjang. Yang tertinggal di hutan tidak",
          "Di pelajaran lalu kamu menyisakan tebakan untuk orang sakit. Sekarang kebalikannya: mana yang kamu sisakan, dan apa yang kamu tanyakan soal mereka?",
          "Cetak rata-rata good[picked == 1]. Tulisan == 1 menjadikannya syarat, karena angka 0 dan 1 saja dibaca sebagai nomor slot",
        ],
      },
      {
        title: "Dua-duanya sekaligus",
        prompt:
          "Tulis isi `scores`, supaya dia mengembalikan precision lalu recall dari tebakan apa pun",
        cases: [
          "dia bilang ya ke semua orang",
          "dia hati-hati dan melewatkan kebanyakan",
        ],
        hints: [
          "Dua-duanya sudah pernah kamu tulis. Satu di langkah sebelum ini, satu di pelajaran sebelumnya",
          "Precision menyisakan yang dijawab ya oleh model, lalu bertanya apakah itu benar. Recall menyisakan yang benar, lalu bertanya apakah model bilang ya",
          "Isinya real[guess == 1].mean() dan guess[real == 1].mean(). Kembalikan keduanya dalam satu return",
        ],
      },
      {
        title: "Panggil semua orang",
        question:
          "Sebuah model bilang sakit ke semua 1.000 orang, dan 10 di antaranya memang sakit. Berapa precision dan recall-nya?",
        options: [
          "Precision 0.01, recall 1.0",
          "Precision 1.0, recall 0.01",
          "Precision 0.99, recall 0",
        ],
        why: "Semua orang sakit ditemukan, jadi tidak ada yang terlewat. Tapi dari yang dipanggil, cuma 10 dari 1.000 yang sakit. Recall sempurna saja gampang didapat",
      },
      {
        title: "Salah yang mana lebih parah",
        question:
          "Untuk masing-masing ini, kesalahan mana yang paling merugikan?",
        groups: ["Alarm palsu", "Ada yang terlewat"],
        items: [
          {
            text: "Filter memindahkan email ke folder spam yang tidak pernah dibuka siapa pun",
            why: "Tawaran kerja yang masuk ke sana hilang selamanya. Satu spam yang lolos cukup dihapus dalam sedetik",
          },
          {
            text: "Cek darah pertama, dan semua yang positif dapat cek kedua yang lebih teliti",
            why: "Cek kedua menyaring orang yang sehat. Orang sakit yang disuruh pulang tidak pernah mendapatkannya",
          },
          {
            text: "Detektor asap di langit-langit kamar hotel",
            why: "Berdiri di luar pakai piyama tanpa alasan memang menyebalkan. Tetap tidur saat kebakaran jauh lebih parah",
          },
          {
            text: "Toko menutup akun selamanya tanpa peringatan kalau kelihatan seperti penipuan",
            why: "Pelanggan jujur kehilangan semuanya dan tidak bisa memintanya kembali. Seorang penipu merugikan toko satu pesanan",
          },
          {
            text: "Aplikasi memberi tahu apakah jamur di fotomu beracun",
            why: "Membuang jamur yang aman cuma rugi camilan. Memakan yang beracun bisa merenggut nyawa",
          },
        ],
        hint: "Ucapkan siapa yang rugi kalau model bilang ya padahal salah, dan siapa yang rugi kalau dia diam padahal salah",
      },
      {
        title: "Bagus di atas kertas",
        question:
          'Bosmu menulis: "Precision cek jantung kita 0.98! Bagus sekali, Senin kita rilis." Kamu sudah mengeceknya: dari 200 orang yang punya masalah jantung, yang ditemukan 48. Jelaskan apa yang dikatakan dan tidak dikatakan angka 0.98 itu, dan apa yang kamu lakukan sebelum Senin',
        sample:
          "Angka 0.98 artinya kalau dia bilang kamu punya masalah, itu hampir selalu benar. Angka itu tidak bilang berapa orang yang terlewat. Itu sudah kita tahu: dia menemukan 48 dari 200, jadi 152 orang dengan masalah jantung bakal pulang dan merasa aman. Recall-nya cuma 0.24. Orang sehat yang diperiksa ulang rugi satu sore, tapi orang sakit yang terlewat bisa meninggal. Jadi aku mau dia lebih cepat memberi peringatan, menerima lebih banyak alarm palsu, dan melihat kedua angka itu lagi sebelum rilis.",
      },
    ],
  },
  "where-to-cut": {
    title: "Batasnya di mana",
    summary: "Pilih mulai peluang berapa kamu bertindak, lalu hitung biayanya",
    blocks: [
      {
        title: "Bukan model yang memutuskan",
        body: "Model memberi peluang. Harus ada yang bilang mulai peluang berapa kamu bertindak, dan itu batasnya, atau threshold. Banyak alat memakai 0.5 kalau kamu minta jawaban ya atau tidak, tapi itu cuma tengahnya. Turunkan, dan lebih banyak orang sakit ditemukan tapi lebih banyak orang sehat ketakutan. Naikkan, dan terjadi sebaliknya. Yang memilih kamu, karena kamu tahu siapa yang menanggungnya.",
      },
      {
        title: "Tiga batas yang berbeda",
        prompt:
          "Bertindaklah kalau peluangnya `cut` atau lebih. Di tiap putaran, cetak batasnya, lalu precision dan recall-nya, keduanya dibulatkan 2 desimal",
        cases: ["ada peluang yang pas di batasnya"],
        hints: [
          "Peluang yang sama memberi tebakan lain untuk tiap batas. Jadi buat tebakannya di dalam loop",
          "Syarat untuk seluruh array memberi ya atau tidak per orang, dan scores menerima itu sebagai nilai pertamanya",
          "Buka scores(chances >= cut, sick) jadi dua nama, lalu cetak cut dan keduanya dengan round",
        ],
      },
      {
        title: "Turunkan batasnya",
        question:
          "Kamu menurunkan batasnya dari 0.5 ke 0.2. Mana yang tidak mungkin terjadi?",
        options: [
          "Lebih banyak orang sehat dipanggil",
          "Precision turun",
          "Recall turun",
        ],
        why: "Semua yang di atas 0.5 juga masih di atas 0.2, jadi tidak ada temuan yang hilang. Orang yang bertambah bisa sakit bisa sehat, jadi precision bisa bergerak ke dua arah. Di langkah tadi dia naik di tiap batas, tapi dari 0.5 ke 0.6 dia justru turun ke 0.75",
      },
      {
        title: "Kirim tagihannya",
        prompt:
          "Orang sakit yang terlewat biayanya 50. Orang sehat yang dipanggil biayanya 5. Orang dipanggil kalau peluangnya di batas itu atau lebih. Tulis isi `cost`, supaya dia mengembalikan seluruh tagihan untuk sebuah batas. Di antara dua syarat untuk array, `&` artinya dan, dan tiap syarat butuh kurungnya sendiri, misalnya `(a > 1) & (b == 0)`",
        cases: [
          "batasnya begitu tinggi sampai tidak ada yang dipanggil",
          "semua orang dipanggil",
          "ada peluang yang pas di batasnya",
        ],
        axes: ["batas", "biaya"],
        hints: [
          "Ada dua kelompok orang yang memakan biaya. Hitung masing-masing, sisanya tinggal dijumlahkan",
          "Terlewat artinya di bawah batas dan sakit. Alarm palsu artinya di batas atau di atasnya, dan sehat. np.sum dari sebuah syarat menghitung jumlahnya",
          "missed itu np.sum((chances < cut) & (sick == 1)), alarms itu np.sum((chances >= cut) & (sick == 0)). Kembalikan missed * 50 + alarms * 5",
        ],
      },
      {
        title: "Batas yang paling murah",
        prompt:
          "`cost` sudah siap dipakai. Coba tiap batas di `cuts` dan cetak yang tagihannya paling rendah. `np.argmin` memberi tahu angka terendah ada di slot berapa",
        cases: ["yang terlewat biayanya 5 dan alarm palsu 50"],
        hints: [
          "Kamu butuh tagihan untuk tiap batas dulu. Lalu cari yang terendah, dan batas mana yang punya itu",
          "List dalam satu baris memberimu semua tagihannya. np.argmin memberi nomor slot, dan slot itu juga cocok untuk cuts",
          "costs itu [cost(cut) for cut in cuts]. Lalu cetak cuts[np.argmin(costs)]",
        ],
      },
      {
        title: "Siapa yang memilih",
        question:
          "Langkah terakhir menjalankan model yang sama dengan biaya lain, dan batas terbaiknya pindah dari 0.2 ke 0.7. Sebuah bank punya model yang memberi peluang pinjaman tidak dibayar. Siapa yang harus menentukan mulai peluang berapa pinjaman ditolak?",
        options: [
          "Orang yang tahu ruginya pinjaman macet dan ruginya menolak pelanggan",
          "Modelnya, karena dia sudah melihat paling banyak pinjaman",
          "Tidak ada, 0.5 itu adil untuk dua pihak",
        ],
        why: "Model tidak pernah melihat biaya kedua kesalahan itu, jadi dia tidak bisa tahu. Dan 0.5 juga sebuah pilihan: artinya kedua kesalahan sama mahalnya",
      },
    ],
  },
  "three-piles": {
    title: "Tiga tumpukan",
    summary: "Memilih pakai tumpukan yang satu, menilai pakai yang lain",
    blocks: [
      {
        title: "Yang menang yang paling beruntung",
        body: "Kamu mencoba sembilan batas dan mengambil yang terbaik. Jangan pamerkan tagihannya dulu: pemenangnya juga yang paling beruntung di orang-orang ini. Jadi buat tiga tumpukan. Belajar dari training set. Memilih pakai validation set. Test set tetap di amplopnya, dan kamu buka sekali saja, saat tidak ada lagi yang harus dipilih.",
      },
      {
        title: "Bagi barisnya",
        prompt:
          "`order` berisi nomor baris 10 orang, sudah dikocok. 6 yang pertama masuk ke `train`, 2 berikutnya ke `validation`, dan sisanya ke `test`",
        cases: ["ada 13 orang, dengan urutan lain"],
        hints: [
          "Tiga potongan dari satu deret angka, langsung bersambung",
          "Tanda : mengambil sepotong. Dia berhenti tepat sebelum angka kedua, jadi potongan berikutnya mulai dari angka yang sama",
          "Isinya order[:6], order[6:8], dan order[8:]",
        ],
      },
      {
        title: "Lima puluh lemparan koin",
        prompt:
          "50 model ini tidak tahu apa-apa, mereka cuma melempar koin. `on_validation` berisi akurasi masing-masing untuk 20 orang, dan `on_test` akurasi 50 model yang sama untuk 200 orang lain. Pilih model yang terbaik di validation set. Cetak akurasinya di sana, lalu akurasinya di test set. `np.argmax` memberi nomor slot angka tertinggi",
        cases: ["koinnya jatuh dengan cara lain"],
        hints: [
          "Pilih pakai daftar yang satu, lalu nilai model yang sama pakai daftar yang lain",
          "np.argmax memberi nomor slot, bukan skor. Di kedua array, slot itu model yang sama",
          "Simpan np.argmax(on_validation) di best. Lalu cetak on_validation[best] dan on_test[best]",
        ],
      },
      {
        title: "Intip sekali lagi",
        question:
          "Di test set, modelmu dapat 0.71. Kamu mengubah sesuatu, menguji lagi, dan dapat 0.74. Lalu kamu ubah yang lain, dan sekarang 0.77. Seberapa berharga angka 0.77 itu?",
        options: [
          "Itu jujur, karena modelnya tidak pernah belajar dari baris itu",
          "Kurang dari kelihatannya, karena test set ikut membantu memilih",
          "Tidak ada bedanya, tumpukan data tidak bisa aus",
        ],
        why: "Kamu menyimpan perubahan yang kebetulan cocok di baris-baris ini, seperti memilih koin paling beruntung. Sekarang dia jadi validation set kedua. Untuk angka yang jujur, kamu butuh baris yang belum pernah dilihat siapa pun",
      },
      {
        title: "Untuk tumpukan yang mana",
        question: "Tumpukan mana yang kamu pakai untuk masing-masing ini?",
        groups: ["Training set", "Validation set", "Test set"],
        items: [
          {
            text: "Mencari dua kenop untuk garisnya",
            why: "Kenopnya diputar sampai cocok dengan baris-baris ini",
          },
          {
            text: "Memutuskan batasnya di 0.2 atau di 0.4",
            why: "Ini pilihan yang kamu buat sendiri, setelah kenopnya ketemu. Jadi butuh baris yang tidak ikut mencarinya",
          },
          {
            text: "Memberi tahu rumah sakit berapa orang sakit yang bakal terlewat",
            why: "Ini janji soal orang yang belum pernah dilihat siapa pun. Jadi tidak boleh ada pilihan yang dibuat dengan baris ini",
          },
          {
            text: "Mencari nilai terbesar tiap kolom, untuk scaling",
            why: "Model juga memakai angka itu, jadi itu bagian dari yang dia pelajari",
          },
          {
            text: "Memilih yang lebih baik dari dua model yang sudah jadi",
            why: "Dalam memilih selalu ada sedikit faktor keberuntungan, jadi baris ini tidak bisa dipakai untuk laporanmu",
          },
        ],
        hint: "Di sini modelnya belajar sesuatu, kamu memilih sesuatu, atau kamu cuma mau tahu sebagus apa dia?",
      },
    ],
  },
  "closest-neighbors": {
    title: "Tetangga terdekat",
    summary: "Menebak dari orang yang paling mirip",
    blocks: [
      {
        title: "Tanya yang tinggal di dekatnya",
        body: "Siapa yang bakal membeli sepeda listrik? Cari beberapa pelanggan yang paling mirip dengan orang ini, dan lihat apa yang mereka lakukan. Cuma itu modelnya, namanya k nearest neighbors. Dia tidak punya kenop. Dekat itu diukur seperti dengan penggaris: beda tiap kolom, dikuadratkan, dijumlahkan, lalu diambil akarnya. Berapa tetangga yang kamu tanya itu `k`, dan kamu yang memilihnya.",
      },
      {
        title: "Seberapa jauh semua orang",
        prompt:
          "Tulis isi `far`, supaya dia mengembalikan jarak tiap baris di `table` ke `new`. `np.sqrt` mengambil akar dari seluruh array",
        cases: ["ada tiga kolom"],
        hints: [
          "Kamu butuh satu angka per baris, jadi kolom-kolomnya diperas jadi satu",
          "table - new berlaku untuk semua baris sekaligus. Kuadratkan masing-masing, jumlahkan per baris, dan ambil akarnya di akhir",
          "Kembalikan np.sqrt(np.sum((table - new) ** 2, axis=1))",
        ],
      },
      {
        title: "Tanya tiga terdekat",
        prompt:
          "Tulis isi `chance`, supaya dia mengembalikan berapa bagian dari 3 orang terdekat yang membeli sepedanya. `np.argsort(a)` memberi nomor slot sebuah array dari nilai terendah sampai tertinggi",
        cases: [
          "orangnya umur 24 dengan penghasilan 2900",
          "orangnya umur 33 dengan penghasilan 5500",
        ],
        axes: SHOP,
        kinds: SHOP_KINDS,
        hints: [
          "Cari dulu siapa yang terdekat, baru apa yang mereka lakukan",
          "np.argsort untuk jarak-jaraknya menaruh slot orang terdekat di depan. Ambil tiga, dan pakai sebagai slot di bought",
          "nearest itu np.argsort(far(people, new))[:3]. Kembalikan bought[nearest].mean()",
        ],
      },
      {
        title: "Garis batas yang mendatar",
        question:
          "Di gambar langkah tadi, garis batasnya hampir mendatar. Untuk model ini, umur 25 atau 55 hampir tidak ada bedanya. Kenapa?",
        options: [
          "Umur tidak ada hubungannya dengan membeli sepeda",
          "Tiga tetangga terlalu sedikit untuk melihatnya",
          "Penghasilan itu ribuan, jadi dia yang menentukan siapa yang dekat",
        ],
        why: "Selisih umur tiga puluh tahun itu 30. Selisih penghasilan 500 itu 500. Jadi penggarisnya hampir cuma melihat penghasilan, seperti meter persegi dan kamar di level Dasar. Obatnya juga sama",
      },
      {
        title: "Penggaris yang sama untuk keduanya",
        prompt:
          "Untuk orang berumur 50, langkah tadi bertanya ke orang berumur 31, 39, dan 52. Lakukan sekali lagi, tapi bagi tiap kolom dengan nilai terbesarnya sebelum mengukur, untuk `people` dan juga untuk `new`. Lalu lihat garis batasnya",
        cases: [
          "orangnya umur 28 dengan penghasilan 4000",
          "orangnya umur 33 dengan penghasilan 5500",
        ],
        axes: SHOP,
        kinds: SHOP_KINDS,
        hints: [
          "Yang berubah cuma jaraknya. Sisanya sama dengan langkah sebelumnya",
          "biggest berisi satu angka per kolom, jadi membagi dengannya bisa untuk tabelnya dan untuk satu orang",
          "Pakai far(people / biggest, new / biggest), bukan far(people, new)",
        ],
      },
      {
        title: "Sama dengan library",
        body: "Setelah di-scaling, orang berumur 50 itu dibandingkan dengan orang berumur 46, 48, dan 52. Di scikit-learn tiap model punya `fit` dan `predict`. Untuk tetangga, `fit` cuma menyimpan tabelnya. `predict_proba` memberi peluang untuk tiap jenis, pertama untuk 0 lalu untuk 1. Dia tidak melakukan scaling untukmu, jadi kalau lupa, kamu dapat garis batas yang mendatar tadi, tanpa error.",
      },
      {
        title: "Tambah empat puluh kolom",
        question:
          "Kami memberi model tetangga 40 kolom tambahan berisi angka acak. Untuk orang yang belum pernah dia lihat, akurasinya turun dari 88% ke 74%. Kenapa kolom itu tidak dia abaikan saja?",
        options: [
          "Semua kolom ikut dihitung di jaraknya, jadi dekat tidak lagi berarti mirip",
          "Dia cuma bertanya ke 5 tetangga, padahal dengan 42 kolom butuh paling sedikit 42",
          "Sudah dia abaikan, orang baru memang selalu lebih susah",
        ],
        why: "Dua orang yang mirip di hal yang penting sekarang berjauhan di 40 hal yang tidak penting. Kolom tambahan cuma bagus kalau memberi tahu sesuatu soal jawabannya",
      },
    ],
  },
  "twenty-questions": {
    title: "Dua puluh pertanyaan",
    summary: "Biarkan pohon mencari pertanyaan yang memisahkan paling baik",
    blocks: [
      {
        title: "Satu pertanyaan bagus setiap kali",
        body: "Sebuah aplikasi musik mau tahu siapa yang sebentar lagi berhenti. Pohon keputusan (decision tree) bermain tebak-tebakan: kamu mendengarkan kurang dari 7 jam? Sudah lebih dari setahun? Tiap pertanyaan membagi orang jadi dua kelompok. Yang bagus menyisakan kelompok yang hampir semua isinya melakukan hal yang sama. Pohon mencoba semua pertanyaan yang mungkin, mengambil yang terbaik, lalu mengulanginya di tiap kelompok.",
      },
      {
        title: "Seberapa campur kelompoknya",
        prompt:
          "Di sebuah kelompok, angka 1 berarti orangnya berhenti. Pohon menebak apa yang dilakukan kebanyakan orang di sana. Tulis isi `mistakes`, supaya dia mengembalikan berapa orang yang salah ditebak",
        cases: [
          "semuanya melakukan hal yang sama",
          "cuma yang pertama berhenti",
          "pas separuh-separuh",
        ],
        hints: [
          "Kalau kebanyakan berhenti, dia salah soal yang bertahan. Dan sebaliknya",
          "Hitung angka 1 dan angka 0-nya. Yang lebih sedikit itulah yang salah ditebak",
          "ones itu group.sum(), dan angka 0-nya len(group) - ones. Kembalikan min dari keduanya",
        ],
      },
      {
        title: "Pertanyaan pertama",
        prompt:
          "Pertanyaannya selalu: kurang dari `cut` jam? Untuk tiap batas, hitung berapa kesalahan kedua kelompok kalau digabung. Cetak batas terbaiknya dan jumlah kesalahannya",
        cases: ["yang berhenti justru yang jamnya banyak"],
        hints: [
          "Satu batas membuat dua kelompok. Skornya kesalahan yang satu ditambah kesalahan yang lain",
          "stopped[hours < cut] itu kelompok pertama. Lakukan untuk tiap batas, seperti tagihan tadi, lalu cari yang terendah",
          "Buat list berisi mistakes(stopped[hours < cut]) + mistakes(stopped[hours >= cut]) for cut in cuts. np.argmin memberi slot untuk cuts dan untuk list itu",
        ],
      },
      {
        title: "Mana yang ditanyakan duluan",
        question:
          "Ada 20 orang, dan 10 di antaranya berhenti. Pertanyaan mana yang harus ditanyakan pohon lebih dulu?",
        code: "A  ya:    5 berhenti, 5 bertahan\n   tidak: 5 berhenti, 5 bertahan\n\nB  ya:    6 berhenti, 0 bertahan\n   tidak: 4 berhenti, 10 bertahan\n\nC  ya:    9 berhenti, 1 bertahan\n   tidak: 1 berhenti, 9 bertahan",
        options: [
          "A, karena kedua kelompoknya sama besar",
          "B, karena salah satu kelompoknya benar-benar murni",
          "C, karena total kesalahannya paling sedikit",
        ],
        why: "C salah soal 2 orang, B soal 4, dan A soal 10. Satu kelompok murni memang kelihatan bagus, tapi dua-duanya dihitung",
      },
      {
        title: "Tuliskan pohonnya",
        prompt:
          "Ini yang ditemukan pohonnya. Di bawah 7 jam, dia juga bertanya soal bulan: 12 atau kurang, dia bilang 1, selain itu 0. Mulai 7 jam, dia selalu bilang 0. Tulis isi `stops`, supaya dia mengembalikan 1 atau 0 itu",
        cases: ["pas 12 bulan, atau pas 7 jam"],
        axes: APP,
        kinds: APP_KINDS,
        hints: [
          "Cuma satu jalan di pohon ini yang berakhir di angka 1",
          "Untuk angka 1, dua hal harus benar. Selain itu semuanya 0",
          "Kalau hours < 7 and months <= 12, return 1. Di bawahnya, sejajar dengan if, return 0",
        ],
      },
      {
        title: "Yang ditemukan library",
        body: "scikit-learn menemukan pertanyaan yang sama di orang-orang yang sama, dan bisa mencetaknya. Dia tidak menghitung kesalahan. Dia mengukur seberapa campur sebuah kelompok dengan angka bernama Gini. Dia bertanya 7 jam atau kurang, jadi cuma di pas 7 jam jawabannya beda dengan punyamu. Perhatikan `max_depth`: itu jumlah pertanyaan berturut-turut yang boleh dia tanyakan, dan kamu yang memilihnya.",
      },
    ],
  },
  "learned-by-heart": {
    title: "Hafal di luar kepala",
    summary: "Temukan model yang cuma jago di data yang sudah dilihatnya",
    blocks: [
      {
        title: "Selalu benar soal yang dia kenal",
        body: "Pohon bisa terus bertanya sampai tiap orang punya kelompoknya sendiri. Lalu dia tidak pernah salah di training set, karena semua orang sudah dia hafal, juga yang aneh-aneh. Ini disebut overfitting. Orang baru anehnya lain lagi, jadi di sana dia kalah dari pohon yang sederhana. Training set tidak bisa menunjukkan itu. Validation set bisa.",
      },
      {
        title: "Sepuluh pertanyaan berturut-turut",
        prompt:
          "`grow` membuat sebuah pohon dan `predict` memberi tebakannya untuk sebuah tabel, dan kamu tidak perlu membaca caranya. Buat satu pohon dari training set yang boleh bertanya 10 kali berturut-turut. Cetak bagian training set yang salah dia tebak, lalu bagian validation set yang salah, keduanya dibulatkan 2 desimal",
        axes: APP,
        kinds: APP_KINDS,
        hints: [
          "Satu pohon, dua tumpukan untuk dilihat",
          "Salah itu kalau tebakannya bukan jawaban aslinya. Rata-rata dari syarat itu adalah bagian yang salah",
          "tree itu grow(X_train, y_train, 10). Cetak np.mean(predict(tree, X_train) != y_train), dibulatkan, lalu hal yang sama untuk X_check",
        ],
      },
      {
        title: "Dua kurva",
        prompt:
          "Buat pohon untuk tiap kedalaman dari 1 sampai 10. Tambahkan sepasang nilai ke `seen`, isinya kedalamannya dan bagian training set yang salah, dan sepasang ke `fresh`, isinya kedalamannya dan bagian validation set yang salah",
        axes: ["pertanyaan berturut-turut", "bagian yang salah"],
        kinds: ["Training set", "Validation set"],
        hints: [
          "Ini langkah sebelumnya, sepuluh kali, dan angkanya disimpan, bukan dicetak",
          "range(1, 11) memberi kedalamannya. Di tiap putaran, buat satu pohon dan append sepasang nilai ke masing-masing list",
          "Di dalam loop: tree = grow(X_train, y_train, depth). Lalu append [depth, np.mean(predict(tree, X_train) != y_train)] ke seen, dan hal yang sama dengan X_check ke fresh",
        ],
      },
      {
        title: "Baca kedua kurvanya",
        question:
          "Ini kedua kurva yang baru kamu gambar, dalam angka. Sedalam apa pohonnya kamu buat?",
        code: "pertanyaan   1    2    3    4    5   10\ntraining   .19  .19  .14  .11  .06    0\nvalidation .30  .30  .26  .29  .35  .35",
        options: [
          "10, karena di sana dia tidak pernah salah di training set",
          "3, karena dia paling bagus untuk orang yang belum pernah dia lihat",
          "1, karena pohon paling sederhana selalu paling aman",
        ],
        why: "Setelah 3, training set masih membaik tapi orang baru memburuk. Jadi mulai dari sana dia cuma menghafal 100 orang ini. Satu pertanyaan terlalu sederhana: di keduanya hasilnya lebih buruk dari tiga",
      },
      {
        title: "Kebanyakan atau kekurangan",
        question: "Apa yang terjadi dengan masing-masing model ini?",
        groups: ["Menghafal", "Terlalu sederhana"],
        items: [
          {
            text: "Salah 0% di training set dan 35% untuk orang baru",
            why: "Selisih sebesar itulah tandanya. Yang dia tahu cuma berlaku untuk orang yang sudah dia lihat",
          },
          {
            text: "Salah 31% di kedua tumpukan, padahal model lain cuma 15%",
            why: "Soal orang yang sudah dia lihat pun dia payah. Jadi dia bahkan tidak bisa menggambarkan apa yang ada di depannya",
          },
          {
            text: "Dia bertanya ke satu tetangga saja, dan kedua jenisnya bercampur di datanya",
            why: "Di training set, tetangga terdekat tiap orang adalah dirinya sendiri, jadi di sana dia selalu benar. Satu orang aneh juga menentukan untuk semua di sekitarnya",
          },
          {
            text: "Garis lurus untuk harga yang naik, lalu turun lagi",
            why: "Diputar bagaimana pun kenopnya, garis lurus tidak bisa menekuk. Latihan lebih lama tidak mengubah itu",
          },
          {
            text: "Pohon yang kebanyakan kelompok akhirnya berisi satu orang",
            why: "Aturan untuk satu orang itu bukan aturan. Dia cuma mencatat nama, dengan cara berputar-putar",
          },
        ],
        hint: "Bandingkan training set dengan orang baru. Selisihnya besar, atau dia payah di dua-duanya?",
      },
      {
        title: "Seratus persen",
        question:
          "Model temanmu benar soal semua 5.000 baris yang dipakai melatihnya. Dia bangga. Apa yang kamu tanyakan duluan?",
        options: [
          "Apa bisa lebih dalam lagi, supaya makin pintar",
          "Bagaimana hasilnya di baris yang belum pernah dia lihat",
          "Apakah 5.000 baris cukup untuk sebuah model",
        ],
        why: "Benar soal semua yang dia pelajari belum berarti apa-apa, daftar berisi 5.000 jawaban juga bisa begitu. Pohon yang dalam bukan pohon yang pintar",
      },
    ],
  },
  "the-answer-leaked-in": {
    title: "Jawabannya bocor",
    summary: "Temukan kolom yang tahu terlalu banyak",
    blocks: [
      {
        title: "Surat dari masa depan",
        body: "Sebuah rumah sakit punya model yang hampir selalu benar menemukan pneumonia. Dia menemukan satu kolom yang bagus sekali: siapa yang diberi antibiotik. Padahal dokter baru mencatat itu setelah pneumonianya ketahuan. Ini bocoran (leak): kolom yang diisi saat jawabannya sudah diketahui. Tidak ada error dan tidak ada peringatan, cuma skor yang terlalu bagus. Saat pasien baru datang, kolom itu masih kosong.",
      },
      {
        title: "Tanya tiap kolom",
        prompt:
          "Bocoran sering ketahuan kalau kamu melihat kolomnya satu per satu. Untuk tiap kolom, cetak namanya dan di berapa bagian baris isinya sama dengan `sick`, dibulatkan 2 desimal",
        cases: ["pasiennya cuma 6"],
        hints: [
          "Ini satu pertanyaan kecil yang diulang tiga kali. Kamu butuh nomor kolomnya dan namanya",
          "range(len(names)) memberi nomornya. rows[:, i] itu satu kolom utuh, dan kamu tahu cara membandingkannya dengan sick",
          "Di dalam loop, cetak names[i] dan np.mean(rows[:, i] == sick), dibulatkan",
        ],
      },
      {
        title: "Pasien sungguhan pertama",
        prompt:
          "Model ini percaya begitu saja pada antibiotiknya. Buat `live`, tabel seperti `rows` tapi dengan 0 di kolom 2 untuk semua orang, karena di pintu masuk belum ada yang minum obat. Lalu cetak recall untuk `rows`, dan recall untuk `live`. Jangan ubah `rows`",
        cases: ["pasiennya cuma 4"],
        hints: [
          "Dua tabel, satu model. Dan ingat apa yang terjadi kalau satu tabel punya dua label",
          "Salin dulu, lalu beri satu nilai ke seluruh kolom di salinannya. Recall itu rata-rata tebakan untuk orang yang sakit",
          "live = rows.copy(), lalu live[:, 2] = 0. Cetak model(rows)[sick == 1].mean(), dan hal yang sama dengan live",
        ],
      },
      {
        title: "Sudah tahu saat itu",
        question:
          "Tiap Senin, sebuah aplikasi menebak siapa yang bakal berhenti minggu itu. Dia belajar dari tabel tahun lalu. Kolom mana yang boleh dipakai?",
        groups: ["Tahu di hari Senin", "Baru ada belakangan"],
        items: [
          {
            text: "Berapa lagu yang mereka putar di minggu sebelumnya",
            why: "Minggu itu sudah lewat waktu tebakannya dibuat",
          },
          {
            text: 'Jawaban mereka untuk "kenapa kamu pergi?"',
            why: "Cuma orang yang sudah pergi yang ditanya begitu. Jadi jawaban apa pun di sana langsung membocorkannya",
          },
          {
            text: "Jumlah telepon ke layanan bantuan, dihitung sepanjang tahun",
            why: "Hitungannya jalan terus setelah tebakan dibuat, dan orang yang berhenti menelepon soal itu. Kalau dihitung cuma sampai Senin itu, boleh",
          },
          {
            text: "Bulan mereka mendaftar",
            why: "Ini berita lama dan tidak pernah berubah",
          },
          {
            text: "Apakah akunnya sudah ditutup, dari tabel pelanggan yang sekarang",
            why: "Itu jawabannya sendiri dengan nama lain. Tabel itu menunjukkan hari ini, bukan keadaan waktu itu",
          },
        ],
        hint: "Berdirilah di saat tebakannya dibuat. Apakah angka ini sudah ada, dan apakah angkanya sama?",
      },
      {
        title: "Lima foto tiap pasien",
        question:
          "Ada 5.000 foto kulit dari 1.000 pasien, masing-masing lima. Seseorang mengocok fotonya dan menyisihkan 1.000 untuk diuji. Skornya bagus. Di rumah sakit lain hasilnya jauh lebih buruk. Bocorannya paling mungkin di mana?",
        options: [
          "Test set-nya terlalu kecil untuk bilang apa pun",
          "Mengocok merusak urutan fotonya",
          "Pasien yang sama ada di kedua tumpukan, jadi dia bisa mengenali mereka",
        ],
        why: "Hampir semua pasien di test set juga punya foto di training set. Jadi dia bisa belajar ini kulit siapa, bukan apa penyakitnya. Bagi menurut pasien, bukan menurut foto",
      },
      {
        title: "Cara menyadarinya",
        question:
          "Biasanya bocoran kelihatan seperti apa waktu kodemu dijalankan?",
        options: [
          "Skor yang jauh lebih bagus dari dugaanmu",
          "Error soal kolom yang tidak cocok",
          "Loss yang naik, bukannya turun",
        ],
        why: "Tidak ada yang rusak, dan semua orang senang. Jadi kalau sebuah angka tiba-tiba bagus sekali, jangan dirayakan dulu. Tanya kolom mana yang membuatnya begitu, dan kapan kolom itu diisi. Kolom yang jujur juga bisa sebagus itu, jadi yang menentukan waktunya, bukan skornya",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Siapa yang bakal pergi",
    summary: "Perbaiki model yang terlalu bagus untuk dipercaya",
    blocks: [
      {
        title: "Gym milik Bima",
        body: "Tiap bulan ada member yang keluar dari gym Bima. Telepon di saat yang tepat bisa menahan mereka, jadi dia mau tahu siapa yang harus ditelepon. Menelepon orang yang memang bertahan biayanya 5. Kehilangan satu member biayanya 60. Keponakannya membuat model yang benar sekitar 99%. Sudah sebulan dipakai, dan tidak pernah memperingatkan soal siapa pun. Kamu bakal mencari tahu kenapa, lalu membuat yang bisa dipakai.",
      },
      {
        title: "Dia melihat apa",
        prompt:
          "`members.csv` berisi satu baris per member. Kunjungan dan lamanya jadi member dalam bulan dicatat di tanggal satu. Uang yang dikembalikan dan apakah dia pergi ditambahkan di akhir. `np.loadtxt` menjadikannya tabel. `alone` memberi tahu seberapa sering kamu benar dengan satu pertanyaan terbaik soal satu kolom. Untuk tiap kolom selain yang terakhir, cetak namanya dan hasil `alone`, dibulatkan 2 desimal",
        cases: ["file-nya cuma berisi 40 member pertama"],
        hints: [
          "Pertanyaannya sama untuk ketiga kolom",
          "Buat loop untuk nomor kolomnya. Tiap nomor memberimu sebuah nama dan satu kolom dari members",
          "Di dalam for i in range(len(names)), cetak names[i] dan alone(members[:, i]), dibulatkan",
        ],
      },
      {
        title: "Mulai lagi dengan tiga tumpukan",
        prompt:
          "Uang baru dikembalikan setelah seseorang pergi. Jadi isi `X` dengan dua kolom pertama saja. Barisnya sudah dikocok. 120 yang pertama untuk belajar, 60 berikutnya untuk memilih, dan sisanya untuk diuji. Buat `X_train`, `X_check`, dan `X_test`, lalu potong `left` jadi `y_train`, `y_check`, dan `y_test` dengan cara yang sama",
        cases: ["urutan member-nya lain"],
        hints: [
          "Kolomnya dulu, baru barisnya. Dan kedua tabel dipotong di tempat yang sama",
          "members[:, :2] berisi dua kolom yang sudah diketahui tepat waktu. Sepotong baris itu X[dari:sampai]",
          "Potongannya [:120], [120:180], dan [180:], sekali untuk X dan sekali untuk left",
        ],
      },
      {
        title: "Memilih pakai tumpukan kedua",
        prompt:
          "`chances(rows, k)` bertanya ke `k` member terdekat di training set, dan scaling-nya sudah diurus. `cost(guess, real)` memberi tagihan Bima. Coba tiap `k` dari 1, 5, dan 15 dengan tiap batas dari 0.1, 0.3, 0.5, dan 0.7, dan member ditelepon kalau peluangnya di batas itu atau lebih. Cetak tagihan terendah di tumpukan untuk memilih, lalu `k` dan batas yang menghasilkannya",
        cases: ["urutan member-nya lain", "100 member terakhir ada di depan"],
        hints: [
          "Ada dua pilihan sekaligus, jadi ini loop di dalam loop. Simpan yang terbaik sejauh ini",
          "Untuk satu pasangan, tebakannya chances(X_check, k) >= cut, dan cost membandingkannya dengan y_check. Kalau tagihannya di bawah yang terendah sejauh ini, ingat ketiganya",
          "Mulai best dari None. Di dalam kedua loop, hitung tagihannya. Kalau best masih None atau tagihannya di bawah best[0], isi best dengan [bill, k, cut]. Cetak ketiga isinya setelah loop",
        ],
      },
      {
        title: "Buka amplopnya",
        prompt:
          "`k` dan `cut` sudah kamu pilih, jadi sekarang tumpukan terakhir boleh dibuka, sekali. Jangan kaget kalau tagihannya di atas 40 yang tadi, karena yang itu sebagian soal keberuntungan. Cetak empat hal, masing-masing di barisnya sendiri: precision dan recall, keduanya dibulatkan 2 desimal, tagihannya, dan berapa tagihannya kalau Bima menelepon semua orang saja, jadi tebakan yang isinya 1 semua, `np.ones(60)`",
        cases: ["kamu memilih 15 tetangga dan batas di 0.3"],
        hints: [
          "Buat dulu tebakan untuk test set. Sisanya cuma pertanyaan soal tebakan itu",
          "Precision melihat siapa yang ditelepon, recall melihat siapa yang benar-benar pergi. Menelepon semua orang cuma tebakan lain untuk 60 orang yang sama, dan cost juga menerima itu",
          "guess itu chances(X_test, k) >= cut. Precision itu y_test[guess].mean(), recall itu guess[y_test == 1].mean(). Baris terakhir cost(np.ones(60), y_test)",
        ],
      },
      {
        title: "Punyaku benar 99%",
        question:
          'Keponakan Bima menulis: "Punyaku benar 99%, dan punyamu salah soal sekitar 5 dari 60 orang. Kenapa pamanku harus pakai punyamu?" Jelaskan ke dia kenapa skornya runtuh saat dipakai sungguhan, dan kenapa modelmu lebih baik untuk Bima, dengan angka dari langkah terakhir',
        sample:
          "Modelmu melihat uang yang dikembalikan. Itu baru dibayar setelah orangnya keluar, jadi di tabel lama kolom itu membocorkan jawabannya. Untuk member yang masih ada, isinya selalu 0, jadi modelmu bilang semua orang bertahan. Aku membuangnya dan menguji dengan 60 member yang tidak kupakai untuk hal lain. Dari orang yang pergi, 95% ditemukan, dan 82% teleponnya sampai ke orang yang memang mau pergi. Memang ada beberapa telepon yang tidak perlu, tapi itu cuma 5 per telepon, sedangkan kehilangan member 60. Total tagihannya 80, dibanding 205 kalau pamanmu menelepon semua orang. Ini baru 60 orang, jadi bulan depan angkanya bakal sedikit beda, tapi tidak sejauh itu.",
      },
    ],
  },
}
