import type { LessonTexts } from "@/lessons/all"
import { intermediate } from "./how-the-web-works-intermediate"

export const howTheWebWorks: LessonTexts["paths"]["how-the-web-works"] = {
  title: "Cara kerja web",
  summary: "Lihat apa yang terjadi dari alamat dibuka sampai halamannya muncul",
  levels: {
    basic: {
      goal: "menelusuri apa yang terjadi waktu sebuah halaman dibuka, dan menunjukkan langkah mana yang salah kalau halamannya bermasalah",
    },
    intermediate: {
      goal: "membuat situs cepat dimuat untuk orang yang jauh, dan mengirim data ke API tanpa ada yang hilang atau terjadi dua kali",
      needs: "JavaScript Menengah",
    },
  },
  lessons: {
    "ask-and-answer": {
      title: "Request dan response",
      summary:
        "Lihat apa yang dilakukan browser dan server waktu kamu membuka halaman",
      blocks: [
        {
          title: "Browser-mu meminta setiap halaman ke server",
          body: "Halaman sebuah situs tidak ada di HP-mu. Halaman itu ada di server, yaitu komputer di tempat lain yang selalu menyala dan menunggu pertanyaan. Aplikasi yang kamu pakai untuk membuka halaman, seperti Chrome atau Safari, disebut browser.\n\nWaktu kamu membuka halaman, browser mengirim pesan pendek ke server, isinya halaman mana yang kamu mau. Pesan itu disebut request. Server membacanya, mencari atau membuat halamannya, lalu mengirimnya kembali. Jawaban itu disebut response. Baru setelah itu browser-mu punya sesuatu untuk ditampilkan.\n\nDi gambar ini, sebuah browser meminta menu ke toko roti. Toko rotinya adalah server, kereta gantungnya membawa pesan, dan kabelnya adalah internet.",
        },
        {
          title: "Halaman di layar tanpa internet",
          question:
            "Kamu membuka sebuah resep di HP, lalu menyalakan mode pesawat. Resepnya masih bisa dibaca. Kenapa?",
          options: [
            "Situsnya tetap mengirim lewat jalan lain",
            "Jawabannya sudah sampai, jadi sekarang ada di HP-mu",
            "Browser-mu menyimpan semua situs di HP",
          ],
          why: "Browser-mu meminta halaman itu satu kali, dan seluruh jawabannya sudah sampai. Untuk membacanya tidak perlu internet. Kalau kamu mengetuk link ke halaman yang belum pernah dibuka, browser harus mengirim request baru, dan di mode pesawat itu tidak bisa",
        },
        {
          title: "Yang dikerjakan browser dan yang dikerjakan server",
          question:
            "Untuk masing-masing hal ini, di mana pekerjaannya dilakukan?",
          groups: ["Browser", "Server"],
          items: [
            {
              text: "Hurufnya jadi lebih besar waktu kamu zoom",
              why: "Halamannya sudah ada di HP-mu. Untuk menampilkannya lebih besar, tidak perlu apa-apa lagi dari situsnya",
            },
            {
              text: "Kamu mengetik kode diskon, dan halamannya bilang kodenya sudah tidak berlaku",
              why: "Pesannya memang muncul di layarmu, tapi daftar kode yang berlaku tidak ada di HP-mu. Tokonya yang harus mengecek",
            },
            {
              text: "Di situs yang belum pernah kamu pakai, kamu mengetuk kolom alamat dan nama jalanmu muncul",
              why: "Situs ini belum mengenalmu, jadi tidak mungkin tahu alamatmu. Kamu pernah mengisinya di tempat lain, dan itu tersimpan di perangkatmu",
            },
            {
              text: "Sebuah toko mencari 40 sepatu merah di antara sejuta produk",
              why: "Sejuta produk terlalu banyak untuk dikirim ke HP-mu. Yang dikirim cuma 40 yang cocok",
            },
            {
              text: "Pesanan semua pelanggan dikumpulkan di satu daftar",
              why: "Pesanannya datang dari banyak HP, jadi harus dikumpulkan di satu tempat yang bisa dijangkau semuanya",
            },
            {
              text: "Tab yang kamu buka kemarin terbuka lagi pagi ini",
              why: "Situs tidak tahu tab apa saja yang kamu buka. Aplikasi di perangkatmu sendiri yang mengingatnya",
            },
          ],
          hint: "Apakah ini masih bisa jalan tanpa koneksi internet?",
        },
        {
          title: "Kapan harga baru muncul di layarmu",
          question:
            "Kamu sedang membuka halaman sebuah toko. Halamannya biasa, yang tidak memperbarui dirinya sendiri. Pemiliknya mengubah harga dari 20 ribu jadi 15 ribu. Kapan kamu melihat harga yang baru?",
          options: [
            "Saat itu juga, server mengubah layarmu",
            "Waktu browser-mu meminta halamannya lagi",
            "Begitu pemiliknya menyalakan ulang server",
          ],
          why: "Di halaman biasa, server cuma menjawab kalau browser-mu meminta. Harga baru tidak dikirim dengan sendirinya, jadi kamu melihat 20 ribu sampai halamannya dimuat lagi. Di chat, pesan baru langsung muncul, karena halaman itu punya kode yang terus bertanya, atau yang membiarkan sambungannya terbuka",
        },
        {
          title: "Satu alamat yang menampilkan dua nama",
          question:
            "Ana dan Budi sama-sama sudah login ke situs yang sama. Keduanya membuka alamat yang sama di saat yang sama. Ana melihat Hi Ana, dan Budi melihat Hi Budi. Kenapa bisa begitu?",
          options: [
            "Dua-duanya bertanya, dan tiap jawaban dibuat untuk request itu",
            "Situsnya ada dua, satu untuk masing-masing",
            "Halamannya sudah ada di HP mereka, lengkap dengan namanya",
          ],
          why: "Browser Ana dan browser Budi masing-masing mengirim request, jadi server memberi dua jawaban. Server bisa membuat halaman yang berbeda untuk setiap request, misalnya dengan nama orang yang sedang login. Situsnya cuma satu, dan halamannya tidak ada di HP mereka sebelumnya",
        },
      ],
    },
    "many-asks": {
      title: "Satu halaman, banyak request",
      summary:
        "Cari tahu kenapa halaman bisa muncul sedikit demi sedikit, atau ada bagian yang hilang",
      blocks: [
        {
          title: "Setiap bagian halaman butuh satu request",
          body: "Response pertama sebuah halaman cuma berisi teks, dalam bahasa yang disebut HTML. Isinya tulisan di halaman itu dan nama untuk tab-nya. Di situ juga tertulis file apa lagi yang dibutuhkan, misalnya foto, file untuk warna dan tata letak, dan kode yang membuat tombolnya berfungsi.\n\nBrowser membaca teks itu, lalu mengirim request baru untuk setiap file yang belum ada, banyak sekaligus. Halaman biasa saja butuh puluhan. Setiap file datang sendiri-sendiri, jadi halamannya terisi sedikit demi sedikit. Kalau ada satu yang tidak sampai, cuma bagian itu yang hilang.\n\nGambar ini menunjukkan halaman yang butuh tiga file lagi. Setiap kereta gantung adalah satu request.",
        },
        {
          title: "Halaman tanpa warna dan tata letak",
          question:
            "Kamu membuka halaman yang sering kamu lihat, dan tampilannya aneh. Semua tulisannya ada, tapi hitam di atas putih dan dalam satu kolom panjang. Apa yang terjadi?",
          options: [
            "Server-nya mati",
            "HP-mu terlalu tua untuk situs ini",
            "File yang mengatur warna dan tata letaknya tidak sampai",
          ],
          why: "Tulisannya bisa dibaca, jadi response pertama sudah sampai dan server-nya jalan. Warna dan tata letaknya ada di file sendiri, dan browser memintanya dengan request lain. Request itulah yang gagal",
        },
        {
          title: "Halaman dengan satu foto yang rusak",
          question:
            "Satu foto di sebuah halaman cuma menampilkan ikon rusak. Yang lain baik-baik saja, dan memuat ulang halamannya tidak membantu. Apa penyebab yang paling mungkin?",
          options: [
            "File-nya tidak ada di alamat yang ditulis halaman itu",
            "Koneksimu terlalu lambat untuk foto",
            "Fotonya terlalu besar untuk layarmu, jadi tidak ditampilkan browser",
          ],
          why: "Setiap foto punya request sendiri, dan di sini cuma satu yang gagal, setiap kali dicoba. Jadi yang perlu dicek file itu: misalnya sudah dihapus, atau alamatnya salah ditulis di halaman. Koneksi yang lambat akan membuat semua bagian jadi lambat, bukan cuma yang ini",
        },
        {
          title: "Kalau response pertamanya lambat",
          question:
            "Server butuh dua detik untuk response pertama sebuah halaman. Semua file lainnya sebenarnya cepat. Apa yang kamu lihat dari halaman baru itu selama dua detik tersebut?",
          options: [
            "Foto-fotonya, tapi teksnya belum",
            "Belum ada sama sekali",
            "Bagian-bagian halaman yang terisi pelan-pelan",
          ],
          why: "Response pertama berisi teksnya, dan juga daftar foto dan file lain yang dibutuhkan. Selama itu belum sampai, browser belum bisa meminta satu pun. Jadi kalau response pertamanya lambat, semua yang lain di halaman itu ikut terlambat",
        },
        {
          title: "Cari tahu apa yang ditunggu halaman yang lambat",
          question:
            "Kelima halaman ini lambat. Apa yang masih ditunggu browser-nya?",
          groups: ["Jawaban pertama", "Salah satu bagian"],
          items: [
            {
              text: "Kamu mengetuk link lima detik lalu, dan di tab masih ada nama halaman yang lama",
              why: "Nama untuk tab datang bersama teks halaman yang baru. Dua-duanya belum sampai",
            },
            {
              text: "Artikelnya sudah bisa dibaca, tapi video di bawahnya masih kotak abu-abu",
              why: "Kamu sudah bisa membaca, jadi teksnya sudah sampai. Videonya ada di file sendiri",
            },
            {
              text: "Tombolnya kelihatan normal, tapi tidak terjadi apa-apa waktu ditekan",
              why: "Halamannya sudah kelihatan, jadi teksnya sudah sampai. Kode yang membuat tombolnya berfungsi ada di file lain",
            },
            {
              text: "Layarnya putih, dan di tab cuma ada alamat dan lingkaran yang berputar",
              why: "Teksnya belum ada, dan tab-nya belum punya nama. Jadi belum ada apa-apa dari halaman itu yang sampai",
            },
            {
              text: "Waktu kamu membaca, teksnya terus bergeser ke bawah",
              why: "Kamu sudah membaca, jadi teksnya sudah sampai. Teks itu bergeser karena fotonya datang belakangan dan butuh tempat",
            },
          ],
          hint: "Cari teks halaman yang baru, atau namanya di tab. Apakah salah satunya sudah ada?",
        },
      ],
    },
    addresses: {
      title: "Bagian-bagian alamat web",
      summary: "Membaca alamat web, dan mencari tahu siapa pemilik situsnya",
      blocks: [
        {
          title: "Setiap bagian alamat punya arti sendiri",
          body: "Alamat web juga disebut URL. Alamat itu memberi tahu browser harus bertanya ke server mana, dan meminta apa. Tabel ini membagi satu alamat jadi beberapa bagian: `https://bakery.example/bread?page=2#prices`.\n\nNama situsnya berakhir di `/` tunggal yang pertama. Setelah itu ada path, yang menyebut halaman atau file mana yang kamu mau dari server itu. Setelah tanda `?` bisa ada informasi tambahan untuk server, misalnya nomor halaman atau kata yang kamu cari.\n\nBagian setelah `#` ditujukan untuk browser-mu. Isinya bagian mana di halaman itu yang harus dituju. Bagian ini tidak dikirim browser ke server.",
          table: {
            caption:
              "Bagian-bagian dari https://bakery.example/bread?page=2#prices",
            head: ["Bagian", "Artinya"],
            rows: [
              ["https:// (protokol)", "Cara browser dan server berkomunikasi"],
              ["bakery.example (nama domain)", "Situs mana yang kamu mau"],
              ["/bread (path)", "Halaman atau file mana"],
              ["?page=2 (query)", "Informasi tambahan untuk server"],
              ["#prices (fragment)", "Bagian mana di halaman itu"],
            ],
          },
        },
        {
          title: "Kirim link ke halaman 3",
          question:
            "Ana sedang melihat roti gandum hitam (rye) di sebuah toko, dan sudah di halaman 3. Ana menyalin alamat di bawah dan mengirimnya ke Budi, yang belum pernah membuka situs ini. Apa yang dilihat Budi waktu membukanya?",
          code: "bakery.example/rye?page=3",
          options: [
            "Halaman depan tokonya",
            "Halaman 1, karena baru pertama kali membukanya",
            "Roti gandum hitam, halaman 3",
          ],
          why: "Path `/rye` dan query `?page=3` adalah bagian dari alamatnya, jadi browser Budi meminta halaman yang persis sama. Server tidak perlu tahu apa yang dilakukan Ana sebelumnya. Itu sebabnya halaman pencarian sering menaruh pilihanmu di alamatnya: dengan begitu bisa dibagikan",
        },
        {
          title: "Pemiliknya ada di ujung nama",
          body: "Ada yang membayar untuk nama `bakery.example`. Cuma pemilik itu yang menentukan nama apa yang boleh ada di depannya, misalnya `shop.bakery.example`. Jadi untuk tahu situs itu milik siapa, cari dulu di mana namanya berhenti. Itu di `/` tunggal, `?`, atau `#` yang pertama. Lalu baca namanya dari belakang: yang paling ujung adalah akhiran, dan kata sebelumnya bersama akhiran itu adalah nama pemiliknya.\n\nPenipu memanfaatkan ini. Di `bakery.example.win.example`, nama toko rotinya ada di depan, tapi ujungnya `win.example`. Jadi situs ini milik pemilik `win.example`, bukan milik toko roti.\n\nAda akhiran yang terdiri dari dua bagian, seperti `.co.id`. Kalau begitu, nama pemiliknya adalah kata sebelum keduanya.",
        },
        {
          title: "Cari link yang benar-benar ke bankmu",
          question:
            "Situs bankmu mybank.example. Kamu mendapat lima pesan yang berisi link. Situs siapa yang dibuka setiap link?",
          groups: ["Bankmu", "Orang lain"],
          items: [
            {
              text: "Konfirmasi nomormu: https://mybank.example.login.example",
              why: "Depannya nama yang benar, tapi ujungnya login.example. Pemilik nama itu bisa menaruh kata apa pun di depannya",
            },
            {
              text: "Laporan rekeningmu siap: https://my.mybank.example/2026/december",
              why: "Ujung namanya mybank.example, dan cuma pemiliknya yang bisa menaruh my. di depannya",
            },
            {
              text: "Ada login mencurigakan: https://mybank-secure.example/check",
              why: "Tanda hubung termasuk bagian nama, jadi mybank-secure.example itu nama yang sama sekali berbeda. Siapa pun bisa membelinya",
            },
            {
              text: "Kamu dapat hadiah: https://mybank.example/win?gift=yes",
              why: "Pesannya memang mencurigakan, tapi namanya berhenti di garis miring tunggal, yaitu mybank.example. Yang ditulis setelah garis miring tidak mengubah pemiliknya",
            },
            {
              text: "Baca pendapat pengguna: https://news.example/mybank.example",
              why: "Namanya berhenti di garis miring tunggal yang pertama, jadi situsnya news.example. Yang setelahnya cuma path sebuah halaman di situ",
            },
          ],
          hint: "Cari di mana namanya berhenti, lalu baca dari belakang. Siapa pemilik bagian yang paling ujung?",
        },
        {
          title: "Kirim alamat keranjang belanjamu",
          question:
            "Ana mau menunjukkan isi keranjang belanjanya ke Budi. Ana menyalin alamat di bawah dan mengirimnya. Apa yang dilihat Budi waktu membukanya?",
          code: "bakery.example/cart",
          options: [
            "Keranjangnya sendiri, atau keranjang kosong",
            "Keranjang Ana, lengkap dengan kuenya",
            "Error, karena halamannya pribadi",
          ],
          why: "Alamatnya cuma berisi `/cart`. Tidak disebut keranjang siapa. Server mengetahuinya dari bagian lain di request, yang memberi tahu siapa yang meminta, dan bagian itu dibahas di pelajaran tentang header. Request dari HP Budi tidak bilang kalau itu Ana, jadi keranjang Ana tidak muncul",
        },
      ],
    },
    dns: {
      title: "DNS mencari server",
      summary:
        "Cari tahu kenapa sebuah situs bisa terbuka di satu HP, tapi tidak di HP lain",
      blocks: [
        {
          title: "DNS mengubah nama jadi alamat IP",
          body: "Manusia memakai nama, tapi komputer saling menghubungi dengan nomor. Nomor sebuah server disebut alamat IP, misalnya `203.0.113.7`. Jadi sebelum meminta halaman, browser harus tahu dulu nomor dari nama itu. Untuk itu browser bertanya ke DNS, sistem yang menyimpan nomor dari semua nama. DNS cuma memberi nomornya. Halamannya sendiri ada di server.\n\nBertanya itu makan waktu, jadi perangkatmu menyimpan nomornya untuk sementara. Jawaban dari DNS menyebut berapa lama nomor itu boleh disimpan. Waktu sebuah situs pindah ke server lain, sebagian orang masih memakai nomor lama sampai waktunya habis.\n\nDi gambar ini, burung hantu dengan bukunya adalah DNS, dan catatannya adalah nomor yang disimpan browser.",
        },
        {
          title: "Dari nama sampai jadi halaman",
          prompt:
            "Kamu membuka `bakery.example` untuk pertama kali. Susun langkahnya, dari klik sampai fotonya muncul. Satu langkah tidak pernah terjadi",
          actors: ["Browser", "DNS", "Server"],
          pieces: [
            { text: "Mengambil nama `bakery.example` dari alamatnya" },
            {
              text: "Mencari nama itu dan menjawab dengan alamat IP servernya",
              early:
                "DNS belum punya nama untuk dicari. Browser harus memberikannya dulu",
            },
            {
              text: "Mengirim request halaman ke alamat IP itu",
              early:
                "Browser tahu namanya tapi belum tahu alamat IP-nya, jadi request-nya tidak tahu harus dikirim ke mana. Ini juga yang terjadi kalau DNS mati",
            },
            {
              text: "Menjawab dengan halamannya",
              early:
                "Server belum menerima request, dan server tidak pernah mengirim halaman sendiri",
            },
            {
              text: "Membaca halaman itu dan menemukan nama foto-fotonya",
              early:
                "Belum ada halaman yang bisa dibaca, jadi browser belum tahu foto mana yang dibutuhkan",
            },
            {
              text: "Mengirim request untuk setiap foto",
              early:
                "Browser belum tahu harus meminta foto apa. Nama fotonya ada di halaman",
            },
          ],
          extra: [
            {
              text: "Mengirim halamannya ke browser",
              why: "DNS cuma tahu alamat IP mana milik sebuah nama. Halamannya ada di server",
            },
          ],
          hint: "Tanyakan ini untuk setiap langkah: apa yang harus diketahui dulu, dan langkah mana yang menemukannya?",
          why: "Setiap langkah butuh hasil langkah sebelumnya. Dari nama didapat alamat IP, alamat itu menuju server, dan halaman menyebut foto apa saja yang harus diminta. Jadi kalau DNS mati, situs yang belum pernah kamu buka tidak bisa dibuka, walaupun servernya baik-baik saja",
        },
        {
          title: "Desain baru di server yang sama",
          question:
            "Sebuah toko mengganti seluruh desain situsnya. Situsnya tetap di server yang sama. Apa yang harus diubah di DNS?",
          options: [
            "Tidak ada",
            "Nomornya, kalau tidak orang tetap melihat desain lama",
            "Halamannya, karena DNS butuh yang baru",
          ],
          why: "DNS cuma menyimpan nomor untuk setiap nama. Situsnya masih di server yang sama, jadi nomornya juga tetap sama. Desain barunya ada di halaman-halamannya, dan itu ada di server",
        },
        {
          title: "Kenapa Budi masih melihat toko yang lama",
          question:
            "Sebuah toko pindah ke server baru jam 12 siang. Nomornya di DNS boleh disimpan selama satu jam. Jam 5 sore, Budi bilang masih melihat toko yang lama. Tab-nya terbuka sejak pagi. Apa yang sebaiknya dicoba Budi dulu?",
          options: [
            "Menunggu sampai besok, karena DNS butuh berhari-hari",
            "Memuat ulang halamannya",
            "Menyalakan ulang router wifi-nya",
          ],
          why: "Nomor lama paling lama disimpan sampai jam 1, jadi jam 5 penyebabnya bukan DNS lagi. Tapi browser Budi belum mengirim request sejak pagi, dan halaman di layar tidak berubah sendiri. Kalau sudah dimuat ulang dan masih sama, mungkin browser-nya menampilkan salinan lama, karena halaman juga bisa disimpan browser",
        },
        {
          title: "Jelaskan kapan server lama boleh dimatikan",
          question:
            "Temanmu memindahkan tokonya ke server baru hari Senin jam 12 siang. Nomor di DNS sudah diganti dengan yang baru, dan sebuah nomor boleh disimpan selama sehari. Jam 1 siang, temanmu mau mematikan server lama supaya hemat. Apa yang jadi masalah, dan untuk siapa? Lalu sebaiknya bagaimana?",
          sample:
            "DNS sudah punya nomor baru, tapi belum semua perangkat memintanya. Orang yang membuka toko itu Senin pagi mungkin masih menyimpan nomor lama, dan itu boleh selama sehari. Browser mereka tetap menuju server lama. Kalau server itu mati, tokonya tidak terbuka untuk mereka, padahal di HP-mu normal. Jadi biarkan server lama menyala sampai Selasa sore. Saat itu nomor lamanya sudah kedaluwarsa di mana-mana, dan semua orang menuju server baru.",
        },
      ],
    },
    "get-and-post": {
      title: "GET dan POST",
      summary:
        "Membedakan request yang cuma membaca dan request yang mengubah sesuatu",
      blocks: [
        {
          title: "GET meminta sesuatu dan POST mengirim sesuatu",
          body: "Setiap request diawali satu kata yang menyebut jenisnya. Kata itu disebut method. `GET` meminta server menampilkan sesuatu, dan seharusnya tidak mengubah apa-apa di sana. Waktu kamu membuka halaman atau mengeklik link, browser mengirim `GET`. `POST` mengirim sesuatu ke server, supaya server melakukan sesuatu dengannya, misalnya menyimpan pesanan.\n\n`GET` boleh diulang sesering apa pun. Kalau `POST` diulang, kamu bisa mendapat pesanan kedua.\n\nDi kode ini, semua isi `GET /cakes?sort=price` ada di alamatnya. `POST` punya alamat `/orders`, dan yang kamu isi ditulis setelah satu baris kosong. Bagian itu disebut body. Gambar ini menunjukkan kedua method di sebuah toko roti.",
          code: "GET /cakes?sort=price\n\nPOST /orders\n\ncake=lemon&count=1",
        },
        {
          title: "Kenapa browser bertanya sebelum mengirim formulir lagi",
          question:
            "Kamu baru saja memesan sesuatu, lalu memuat ulang halamannya. Browser bertanya: mau mengirim formulirnya lagi? Di halaman lain tidak ada pertanyaan seperti itu. Kenapa di sini ada?",
          options: [
            "Kalau request ini dikirim lagi, bisa ada pesanan kedua",
            "Halaman ini lebih besar dari biasanya, jadi memuatnya lama",
            "Tokonya tidak menerima pesananmu, jadi harus dikirim sekali lagi",
          ],
          why: "Kebanyakan halaman berasal dari `GET`, dan itu seharusnya tidak mengubah apa-apa, jadi browser bisa mengulangnya tanpa bertanya. Halaman ini berasal dari `POST`. Kalau dikirim lagi, barang yang sama bisa terpesan dua kali, dan browser tidak tahu apakah kamu mau itu. Jadi kamu ditanya dulu",
        },
        {
          title: "Pilih GET atau POST",
          question: "Method mana yang cocok untuk masing-masing ini?",
          groups: ["GET", "POST"],
          items: [
            {
              text: "Kamu menekan tanda hati di bawah sebuah foto",
              why: "Setelah itu jumlah suka di foto itu bertambah satu, dan semua orang bisa melihatnya",
            },
            {
              text: "Kamu mencari kue lemon dan membuka halaman 3 dari hasilnya",
              why: "Kamu memang mengirim kata pencarian, tapi setelah itu tidak ada yang berbeda di situsnya",
            },
            {
              text: "Kamu logout di komputer perpustakaan",
              why: "Server tidak menerima login ini lagi, padahal sebelumnya diterima. Jadi ada yang berubah di sana",
            },
            {
              text: "Kamu membuka daftar pesanan lamamu sendiri",
              why: "Cuma kamu yang boleh melihat daftar ini, tapi bukan itu yang menentukan. Daftarnya sama saja, sebelum dan sesudahnya",
            },
            {
              text: "Kamu mengunduh lagi tagihan bulan lalu",
              why: "Ada file baru di laptopmu, tapi di tokonya tidak ada yang berbeda",
            },
            {
              text: "Kamu memasukkan kue ke keranjang belanja, tapi belum bayar",
              why: "Kamu belum bayar, tapi toko sekarang mengingat kue yang tadinya tidak ada di keranjangmu",
            },
          ],
          hint: "Apakah ada yang berbeda di situsnya sendiri setelah itu?",
        },
        {
          title: "Formulir login yang memakai GET",
          question:
            "Sebuah formulir login mengirim isinya dengan GET, jadi password-nya ada di alamat, setelah tanda ?. Situsnya memakai https, jadi tidak ada yang bisa membaca request itu di jalan. Kenapa ini tetap ide yang buruk?",
          options: [
            "https tidak berlaku untuk request GET, cuma untuk POST",
            "Password-nya tersimpan di riwayat browser-mu",
            "Semua orang yang membuka situs itu juga bisa melihat alamatnya",
          ],
          why: "Browser menyimpan alamat yang kamu buka, dan server juga sering mencatatnya. Password-nya juga ada di setiap link yang kamu salin dari address bar. `POST` mengirim isinya di body, jadi tidak masuk ke alamat. `https` melindungi `GET` sama baiknya dengan `POST`, tapi cuma selama request-nya di jalan",
        },
        {
          title: "Situs yang semua fotonya hilang",
          question:
            "Sebuah situs foto punya link Delete di bawah setiap foto, dan siapa pun bisa memakainya. Itu link biasa, jadi yang dikirim GET. Suatu pagi semua fotonya hilang, padahal tidak ada orang yang mengeklik Delete. Apa yang terjadi?",
          options: [
            "DNS membuang nomor lamanya, dan fotonya ikut terbuang",
            "Server menghapus foto yang tidak pernah dilihat orang",
            "Mesin pencari membuka semua link di situs itu",
          ],
          why: "Mesin pencari punya program yang mengikuti semua link yang ditemukannya, dengan `GET`. Biasanya itu aman, karena `GET` seharusnya tidak mengubah apa-apa. Di situs ini, setiap kali itu terjadi satu foto terhapus. Jadi yang salah situsnya: Delete harusnya mengirim `POST`, dan cuma dari orang yang boleh menghapus",
        },
      ],
    },
    "status-codes": {
      title: "Status code",
      summary:
        "Membaca angka di sebuah response, dan tahu siapa yang harus membereskan masalahnya",
      blocks: [
        {
          title: "Status code memberi tahu hasil sebuah request",
          body: "Setiap response punya angka yang memberi tahu hasil request-nya. Namanya status code, dan yang paling penting angka pertamanya. Angka 2 berarti berhasil. Angka 3 berarti kamu harus ke alamat lain. Angka 4 berarti ada yang salah dengan request-nya, misalnya halamannya tidak ada. Angka 5 berarti ada yang salah di server itu sendiri.\n\nJadi `404` itu tetap jawaban dari server. Server-nya jalan dan sudah mencari, tapi tidak punya halaman di alamat itu. Kalau tidak ada server yang menjawab sama sekali, status code-nya juga tidak ada. Browser lalu menampilkan pesannya sendiri.\n\nTabel ini berisi kode yang paling sering muncul. Gambarnya menunjukkan arti 200, 404, dan 500 di sebuah toko roti.",
          table: {
            caption: "Status code yang sering muncul",
            head: ["Status code", "Artinya"],
            rows: [
              ["200", "Berhasil, dan ini halamannya"],
              ["301", "Halamannya punya alamat baru"],
              ["401", "Kamu harus login dulu"],
              ["403", "Kamu tidak boleh melihat ini"],
              ["404", "Tidak ada apa-apa di alamat ini"],
              ["500", "Ada yang salah di server"],
              [
                "503",
                "Server sedang tidak bisa melayani, misalnya karena terlalu ramai",
              ],
            ],
          },
        },
        {
          title: "Pesan error tanpa status code",
          question:
            "Browser-mu bilang sebuah situs tidak bisa dijangkau. Tidak ada status code di halamannya. Apa yang kamu tahu sekarang?",
          options: [
            "Halamannya sudah dihapus",
            "Browser-mu tidak mendapat jawaban dari server",
            "Ada kesalahan di kode situsnya",
          ],
          why: "Kalau halamannya dihapus, server akan menjawab 404, dan kalau ada kesalahan di kodenya, 500. Dua-duanya jawaban yang punya status code. Di sini tidak ada kodenya, jadi tidak ada jawaban yang datang, dan pesan ini ditulis browser-mu sendiri. Mungkin server-nya mati, misalnya, atau koneksimu terputus",
        },
        {
          title: "Siapa yang bisa menyelesaikan masalahnya",
          question:
            "Semua orang ini melihat status code. Siapa yang bisa menyelesaikannya?",
          groups: ["Pengunjung", "Tim situsnya"],
          items: [
            {
              text: "404, setelah kamu mengetik sebuah alamat dari ingatan",
              why: "Mungkin ada salah ketik di alamatnya, jadi cek itu dulu. Situsnya tidak tahu halaman mana yang kamu maksud",
            },
            {
              text: "404, setelah mengeklik link di menu situs itu",
              why: "Link itu diberikan oleh situsnya sendiri, dan menuju halaman yang tidak ada. Jadi menunya yang harus diperbaiki",
            },
            {
              text: "500, tapi cuma untuk orang yang namanya pakai apostrof",
              why: "Nama seperti O'Neil itu wajar. Angka pertamanya 5, jadi kode di server yang tidak bisa mengolah nama itu",
            },
            {
              text: "401, di daftar pesananmu, sebulan setelah login terakhir",
              why: "Login-nya sudah kedaluwarsa dan tidak ada yang rusak. Setelah login lagi, pesanannya muncul",
            },
            {
              text: "503, satu menit setelah penjualan tiket konser dimulai",
              why: "Tidak ada yang salah dengan request-nya. Terlalu banyak orang datang sekaligus, jadi server-nya perlu diperbesar",
            },
          ],
          hint: "Lihat angka pertamanya. Dan kalau 404, alamat yang salah itu berasal dari mana?",
        },
        {
          title: "Produk yang tidak ada dengan status code 200",
          question:
            "Sebuah toko menampilkan halaman dengan tulisan: maaf, produk ini sudah tidak ada. Status code halaman itu 200. Siapa yang bakal salah paham gara-gara ini?",
          options: [
            "Kamu, waktu membaca halamannya",
            "Tidak ada, karena status code cuma dipakai server",
            "Mesin pencari, yang mungkin terus menampilkan halaman itu",
          ],
          why: "Kamu membaca tulisannya, jadi kamu tahu produknya sudah tidak ada. Program melihat status code dulu, dan 200 berarti semuanya beres. Jadi mesin pencari mungkin tetap menampilkan halaman itu di hasilnya. Dengan 404, mesin pencari tahu halamannya sudah tidak ada, dan pengunjung tetap bisa membaca tulisan yang sama",
        },
        {
          title: "Membuka halaman yang sudah pindah",
          question:
            "Kamu mengeklik link lama. Server menjawab dengan 301 dan alamat baru halaman itu. Apa yang kamu lihat?",
          options: [
            "Halaman error dengan tulisan 301",
            "Halaman yang benar, di alamat barunya",
            "Versi lama halaman itu, dengan catatan di atasnya",
          ],
          why: "301 memberi tahu browser kalau halamannya punya alamat baru. Browser mengirim request kedua ke alamat itu dengan sendirinya, jadi kamu cuma melihat halaman yang kamu mau. Itu sebabnya situs yang mengganti alamat sebuah halaman sebaiknya menjawab dengan 301: semua link lama tetap berfungsi",
        },
      ],
    },
    headers: {
      title: "Header",
      summary:
        "Membaca baris tambahan yang ikut dengan setiap request dan response",
      blocks: [
        {
          title: "Header berisi informasi tentang pesannya",
          body: "Isi request dan response bukan cuma halamannya. Di awalnya ada beberapa baris informasi tentang pesan itu, namanya header. Baris ini tidak kelihatan di layar. Setiap header punya nama, titik dua, dan nilai.\n\nDi request di bawah, `Host` menyebut situs mana yang kamu mau, dan `Accept-Language` menyebut bahasa yang ingin kamu baca, di sini bahasa Indonesia. Di response, `Content-Type` menyebut jenis isinya. `text/html` berarti halaman web, dan `text/plain` berarti teks biasa. Untuk sebuah halaman, browser percaya pada header ini, dan tidak mengecek apakah itu benar.\n\nSetelah header ada satu baris kosong, lalu isinya sendiri. Bandingkan dengan surat: header ditulis di amplop, dan isinya ada di dalam.",
          code: "REQUEST\nGET /menu HTTP/1.1\nHost: bakery.example\nAccept-Language: id\n\nRESPONSE\nHTTP/1.1 200 OK\nContent-Type: text/html\n\n<h1>Our menu</h1>",
        },
        {
          title: "Halaman yang menampilkan kodenya sendiri",
          question:
            "Kamu membuka sebuah halaman. Yang muncul di layar bukan judul besar, tapi <h1>Our menu</h1>, lengkap dengan tanda-tandanya. File halamannya tidak salah. Apa yang keliru?",
          options: [
            "Jawabannya bilang Content-Type: text/plain",
            "Foto-foto di halaman itu tidak sampai",
            "Request-nya tidak menyebut bahasa yang kamu baca",
          ],
          why: "`text/plain` memberi tahu browser kalau ini teks biasa. Jadi setiap karakter ditampilkan apa adanya, termasuk `<h1>` yang sebenarnya untuk membuat judul. Dengan `Content-Type: text/html`, browser membuat halaman dari file yang sama",
        },
        {
          title: "Sepuluh situs di satu server",
          question:
            "Sepuluh toko kecil berbagi satu server, jadi DNS memberi nomor yang sama untuk kesepuluh nama itu. Dari mana server tahu toko mana yang mau kamu lihat?",
          options: [
            "Server mengirim halaman semua toko, dan browser-mu memilih satu",
            "Browser-mu menulis namanya di header Host",
            "Server tidak bisa tahu, jadi sepuluh toko selalu butuh sepuluh server",
          ],
          why: "Nomor dari DNS cuma mengantar ke server-nya, dan nomor itu sama untuk semua toko. Tapi browser-mu tahu nama mana yang kamu buka, dan mengirimnya di header `Host`. Server membacanya, lalu menjawab dengan halaman toko yang benar",
        },
        {
          title: "Apa saja yang ada di header",
          question:
            "Hal-hal ini dikirim antara sebuah situs berita dan pengunjungnya. Masing-masing tempatnya di mana?",
          groups: ["Di header", "Di dalam isi"],
          items: [
            {
              text: "Response ini boleh disimpan selama sepuluh menit",
              why: "Ini memberi tahu browser apa yang boleh dilakukan dengan response-nya. Pembaca berita tidak perlu melihatnya",
            },
            {
              text: "Tulisan di bawah judul berita: terakhir diperbarui jam sembilan pagi",
              why: "Ini memang memberi tahu sesuatu tentang beritanya, tapi tulisannya ada di halaman itu sendiri, untuk pembaca",
            },
            {
              text: "Pengunjungnya memakai Firefox di Android",
              why: "Pengunjungnya tidak mengetik ini. Browser menambahkannya sendiri ke setiap request",
            },
            {
              text: "Komentar yang ditulis dan dikirim Budi",
              why: "Arahnya dari Budi ke server, tapi ini tetap hal yang sedang dikirim, bukan informasi tentangnya",
            },
            {
              text: "Login ini punya Ana",
              why: "Waktu login, situsnya memberi browser Ana sebuah catatan yang disebut cookie. Browser mengirimnya bersama setiap request ke situs itu",
            },
          ],
          hint: "Apakah ini hal yang sedang dikirim, atau informasi tentang pesannya?",
        },
        {
          title: "Bagaimana situs tahu kamu sudah login",
          prompt:
            "Ana login di sebuah toko, lalu membuka keranjangnya. Susun langkahnya. Satu langkah tidak pernah terjadi",
          actors: ["Browser", "Server"],
          pieces: [
            { text: "Mengirim email dan password Ana dengan POST" },
            {
              text: "Memeriksa password, lalu menjawab dengan header `Set-Cookie`",
              early:
                "Server belum menerima password, jadi belum ada yang bisa diperiksa",
            },
            {
              text: "Menyimpan cookie untuk situs ini",
              early:
                "Browser belum punya cookie. Server baru mengirimnya setelah password-nya benar",
            },
            {
              text: "Meminta isi keranjang, dengan cookie di header `Cookie`",
              early:
                "Browser belum menyimpan cookie untuk situs ini, jadi tidak ada yang bisa dikirim. Tanpa cookie, server melihat pengunjung yang tidak dikenal dan meminta login",
            },
            {
              text: "Menemukan login Ana lewat cookie itu, lalu mengirim keranjangnya",
              early:
                "Server belum menerima request dengan cookie, jadi belum tahu keranjang siapa yang harus dikirim",
            },
          ],
          extra: [
            {
              text: "Mengingat Ana dari wifi yang dia pakai",
              why: "Server tidak mengenali perangkat atau wifi-nya. Di wifi yang sama, tablet tanpa cookie juga harus login",
            },
          ],
          hint: "Ikuti cookie-nya: siapa yang membuatnya, siapa yang menyimpannya, dan kapan cookie itu kembali ke server?",
          why: "Server tidak ingat sendiri siapa yang mengirim request sebelumnya. Jadi browser menyertakan cookie di setiap request ke situs ini, dan dari situ server tahu bahwa itu Ana. Cookie itu cuma ada di browser yang satu ini, jadi di tablet dia harus login lagi",
        },
        {
          title: "Memakai header untuk menolak robot",
          question:
            "Browser mengirim header User-Agent, yang menyebut browser apa itu. Sebuah situs tidak mau didatangi robot, jadi semua request tanpa nama browser biasa di header itu ditolak. Apakah ini berhasil?",
          options: [
            "Ya, karena tidak ada yang bisa mengubah header selama di jalan",
            "Tidak, karena robot juga bisa menulis Chrome di header itu",
            "Ya, karena cuma browser asli yang bisa mengirim header",
          ],
          why: "Yang menulis header adalah pengirim request, dan isinya bisa apa saja. Jadi header sendiri tidak membuktikan apa-apa, sama seperti nama pengirim di amplop. Cookie yang membuatmu tetap login cuma bisa dipercaya karena berisi rahasia panjang yang tidak bisa ditebak orang",
        },
      ],
    },
    https: {
      title: "Yang dilindungi https",
      summary:
        "Lihat apa yang dirahasiakan https, dan apa yang tidak dijaminnya tentang sebuah situs",
      blocks: [
        {
          title: "https mengenkripsi yang kamu kirim dan terima",
          body: "Request-mu lewat di perangkat milik orang lain, misalnya wifi kafe. Dengan `http`, mereka bisa membacanya, dan bahkan mengubahnya. Dengan `https`, request dan response dienkripsi, header-nya juga. Cuma browser-mu dan server yang bisa membacanya.\n\nSebelum itu, server harus membuktikan kalau nama di alamat itu memang miliknya. Buktinya disebut sertifikat. Siapa pun yang punya sebuah nama bisa mendapat sertifikat untuk nama itu, jadi itu tidak berarti pemiliknya jujur. Sebagian browser menampilkan gembok untuk `https`, dan yang lain cuma memperingatkan kalau tidak ada.\n\nDi gambar ini, rubahnya adalah orang di tengah jalan. Kartu pos adalah `http`, kotak terkunci adalah `https`, dan kartu yang ditunjukkan toko adalah sertifikatnya.",
        },
        {
          title: "Yang bisa dilihat pemilik wifi",
          question:
            "Di sebuah kafe, kamu memakai wifi untuk membuka situs sebuah klinik. Situsnya memakai https. Apa yang bisa diketahui pemilik wifi-nya?",
          groups: ["Bisa dilihat", "Tersembunyi"],
          items: [
            {
              text: "Kamu membuka situs klinik ini",
              why: "Pesanmu harus sampai ke server yang benar, jadi nama situsnya biasanya kelihatan. DNS juga sering menunjukkannya",
            },
            {
              text: "Penyakit apa yang kamu cari di situs itu",
              why: "Itu ada di halamannya dan di path alamatnya, dan https mengenkripsi dua-duanya",
            },
            {
              text: "Bagian alamat setelah namanya, misalnya /results/ana",
              why: "Path adalah bagian dari request, jadi ikut dienkripsi. Untuk sampai ke server, yang dibutuhkan cuma namanya",
            },
            {
              text: "Kamu memakai situs itu selama dua puluh menit",
              why: "Pesannya dienkripsi, tapi tetap lewat di wifi itu. Jadi pemiliknya tahu kapan pesan dikirim dan ada berapa",
            },
            {
              text: "Password yang kamu pakai untuk login",
              why: "Password-nya ada di isi request-mu, dan itu sudah dienkripsi sebelum keluar dari HP-mu",
            },
          ],
          hint: "Untuk tahu ini, apakah pesannya harus dibuka, atau cukup tahu tujuan dan waktunya?",
        },
        {
          title: "Peringatan kalau koneksimu tidak privat",
          question:
            "Kamu memakai wifi hotel dan membuka email. Browser-mu berhenti, dan memperingatkan kalau koneksinya tidak privat. Apa yang ditemukan browser-mu?",
          options: [
            "Wifi hotelnya tidak punya password",
            "Ada orang lain yang sedang login ke email-mu",
            "Server yang menjawab tidak bisa membuktikan kalau nama itu miliknya",
          ],
          why: "Browser-mu meminta situs email-mu, tapi sertifikat yang datang tidak sesuai untuk nama itu. Mungkin yang menjawab halaman login hotelnya, atau mungkin ada yang berpura-pura jadi email-mu. Kamu tidak bisa tahu yang mana, jadi jangan mengetik password di situ",
        },
        {
          title: "https untuk situs tanpa password",
          question:
            "Situs sebuah kafe cuma menampilkan menu dan nomor telepon. Tidak ada yang login atau membayar di situ. Pemiliknya bilang https tidak ada gunanya untuk situs ini. Apa yang terlupa?",
          options: [
            "Orang di jalan bisa mengubah nomor teleponnya",
            "Tanpa https, mesin pencari tidak bisa menemukan situsnya",
            "Tidak ada, karena https cuma untuk password dan pembayaran",
          ],
          why: "Dengan `http`, orang di jalan juga bisa mengubah halamannya, bukan cuma membacanya. Misalnya, nomor teleponnya diganti dengan nomor mereka sendiri. Dengan `https`, browser tahu kalau ada yang diubah, jadi halaman yang kamu lihat sama dengan yang dikirim server",
        },
        {
          title: "Jelaskan kenapa gembok tidak berarti situsnya aman",
          question:
            "Pamanmu mendapat pesan soal paket. Link-nya menuju post-parcels.example, dan di situ pamanmu mengisi nomor kartunya. Kantor pos yang asli alamatnya post.example. Pamanmu bilang: ada https dan gemboknya, jadi pasti aman. Jelaskan apa yang dilakukan https untuknya, apa yang tidak, dan apa yang seharusnya dicek.",
          sample:
            "Gemboknya sudah bekerja sesuai fungsinya. Tidak ada orang di jalan yang bisa membaca nomor kartu Paman, dan nomor itu terkirim ke situs yang sedang Paman buka, post-parcels.example. Tapi situs itu milik penipu. Siapa pun yang membeli sebuah nama bisa mendapat https untuk nama itu, jadi gembok tidak berarti pemiliknya jujur. Yang harus dicek adalah nama di alamatnya. Kantor pos itu post.example, sedangkan post-parcels.example adalah nama lain yang dibeli orang lain. Sekarang telepon bank dan minta kartunya diblokir.",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Cari tahu kenapa situs toko kue bermasalah",
      summary:
        "Membaca pesan dari pelanggan, dan menjelaskan ke pemiliknya apa yang salah di situsnya",
      blocks: [
        {
          title: "Masalah di toko kue Sari",
          body: "Sari menjual kue di situsnya, `sari-cakes.example`. Semalam situsnya pindah ke server baru, dan tadi pagi Sari membagikan brosur yang berisi alamatnya. Sekarang pesan masuk terus. Untuk sebagian pelanggan situsnya jalan, untuk yang lain tidak, dan yang mereka ceritakan beda-beda.\n\nSari tidak tahu penyebabnya, dan juga tidak tahu siapa yang harus memperbaikinya. Kamu akan membantu. Pertama, dari setiap pesan kamu mencari tahu langkah mana yang salah waktu halamannya dibuka. Setelah itu kamu menjelaskan sebuah error, menyelesaikan masalah pesanan yang berulang, dan menjawab pertanyaan Sari soal situs yang memakai foto-fotonya.",
        },
        {
          title: "Cari langkah yang salah",
          question:
            "Sari meneruskan tujuh pesan dari pelanggan. Untuk setiap pesan, langkah mana yang salah waktu halamannya dibuka?",
          groups: ["Mencari server", "Jawaban pertama", "Satu bagian"],
          items: [
            {
              text: "HP saya bilang tidak kenal situs bernama sari-cakes.example",
              why: "HP itu tidak mendapat nomor untuk nama ini dari DNS, jadi tidak bisa mengirim request",
            },
            {
              text: "Halamannya bagus, tapi kue lemonnya cuma ikon rusak",
              why: "Halamannya sendiri sudah sampai. Setiap foto punya request sendiri, dan yang untuk kue lemon gagal",
            },
            {
              text: "Di layar saya cuma ada 503, tidak ada yang lain",
              why: "Ada status code berarti server-nya ketemu dan membalas. Tapi server itu terlalu sibuk untuk mengirim halamannya",
            },
            {
              text: "Ini kunjungan pertama saya, dan yang muncul halaman minggu lalu. Istri saya, di jaringan lain, melihat yang baru",
              why: "Situsnya pindah semalam. Jaringan orang ini masih memakai nomor lama, jadi request-nya sampai di mesin yang lama",
            },
            {
              text: "Yang muncul cuma tulisan hitam di halaman putih, seperti surat",
              why: "Teksnya sudah sampai. Yang hilang file untuk warna dan tata letak, dan file itu punya request sendiri",
            },
            {
              text: "Saya melihat <h1>Sari's cakes</h1> dan banyak kode lain",
              why: "Semua teks halamannya sampai, tapi header Content-Type-nya bilang ini teks biasa, jadi browser tidak membuatnya jadi halaman",
            },
            {
              text: "Panah di sebelah fotonya kelihatan normal, tapi tidak terjadi apa-apa waktu ditekan",
              why: "Halaman dan fotonya sudah ada. Kode yang membuat panahnya berfungsi ada di file lain, dan file itu tidak sampai",
            },
          ],
          hint: "Apakah request-nya sampai ke server yang benar? Kalau ya, apakah teks halamannya sampai, dan jadi halaman?",
        },
        {
          title: "Jelaskan 404 ke Sari",
          question:
            "Seorang pelanggan menulis: situsnya mati! Saya membuka alamat di brosur dan muncul 404. Di brosurnya tertulis sari-cakes.example/lemmon, padahal alamat halamannya sari-cakes.example/lemon. Sari mau menelepon perusahaan yang mengurus server-nya. Tulis ke Sari apa arti 404 itu, dan apa yang bisa dilakukan karena brosurnya sudah dibagikan.",
          sample:
            "Situsmu tidak mati. 404 adalah jawaban dari server-mu sendiri, jadi server-nya jalan. Server sudah mencari halaman di /lemmon dan tidak ada, karena nama halamannya /lemon. Yang salah ada di brosur, jadi perusahaan itu tidak bisa memperbaikinya untukmu. Brosurnya sudah tidak bisa diubah, tapi yang dilakukan server bisa. Buat server menjawab request ke /lemmon dengan 301 dan alamat /lemon. Setelah itu browser pergi ke halaman yang benar dengan sendirinya, dan brosurnya bisa dipakai.",
        },
        {
          title: "Cegah pesanan yang dibuat berulang",
          question:
            "Tombol pesan di situs Sari adalah link biasa ke /order?cake=lemon. Seorang pelanggan punya empat pesanan untuk kue yang sama. Katanya, dia cuma memesan sekali, lalu membuka halaman itu beberapa kali lagi dari riwayat browser. Apa yang harus diubah Sari?",
          options: [
            "Tombolnya harus mengirim POST, dan cuma POST yang boleh membuat pesanan",
            "Alamat halaman pesanannya harus diawali https",
            "Server harus menjawab kunjungan kedua dengan 404",
          ],
          why: "Link mengirim `GET`, dan membuka halaman dari riwayat juga mengirim `GET`. `GET` seharusnya tidak mengubah apa-apa, tapi di sini setiap kali terkirim, ada pesanan baru. Dengan `POST`, melihat halamannya lagi tidak membuat pesanan. `https` cuma melindungi request di jalan, dan pesanannya tetap akan dibuat setiap kali",
        },
        {
          title: "Jawab pertanyaan Sari soal situs palsu",
          question:
            "Seorang pelanggan membayar kue di https://sari-cakes.example.orders.example, dan kuenya tidak pernah datang. Katanya: di situs itu ada foto-fotomu, dan ada https-nya. Sari bertanya tiga hal. Apakah itu situsku? Kalau bukan, https-nya untuk apa? Dan situsku sendiri masih memakai http, dengan formulir untuk nama, alamat, dan nomor telepon. Apakah harus kuganti?",
          sample:
            "Itu bukan situsmu. Namanya harus dibaca dari belakang, dan ujungnya orders.example. Pemilik nama itu bisa menaruh apa pun di depannya, termasuk sari-cakes.example. https memastikan tidak ada orang di jalan yang bisa membaca pembayarannya, tapi pembayarannya sampai ke penipu. https tidak berarti pemilik situsnya jujur. Dan ya, pasang https di situsmu sendiri. Dengan http, orang yang memakai wifi kafe yang sama dengan pelangganmu bisa membaca nama, alamat, dan nomor telepon di formulirnya, atau mengubah pesanannya sebelum sampai ke kamu.",
        },
      ],
    },
    ...intermediate,
  },
}
