import type { LessonTexts } from "@/lessons/all"
import { intermediate } from "./how-the-web-works-intermediate"

export const howTheWebWorks: LessonTexts["paths"]["how-the-web-works"] = {
  title: "Cara kerja web",
  summary: "Ikuti sebuah halaman dari alamatnya sampai ke layarmu",
  levels: {
    basic: {
      goal: "mengikuti sebuah halaman dari alamatnya sampai ke layar, dan bilang langkah mana yang bermasalah",
    },
    intermediate: {
      goal: "membuat situs cepat untuk orang yang jauh, dan memanggil API-nya tanpa ada yang hilang atau terjadi dua kali",
      needs: "JavaScript Menengah",
    },
  },
  lessons: {
    "ask-and-answer": {
      title: "Bertanya dan dijawab",
      summary: "Di mana sebuah halaman berada sebelum kamu membukanya",
      blocks: [
        {
          title: "Tadinya tidak ada di HP-mu",
          body: "Waktu kamu membuka halaman, rasanya seperti dia sudah ada di HP-mu dari tadi. Padahal tidak. Browser-mu (Chrome, Safari, atau aplikasi apa pun yang membuka halaman web) mengirim pesan pendek: request. Di tempat lain, komputer yang selalu menyala membacanya dan mengirim jawaban: response. Komputer itu disebut server. Mirip memesan roti dari toko di gunung seberang.",
        },
        {
          title: "Mode pesawat",
          question:
            "Kamu membuka sebuah resep, lalu menyalakan mode pesawat. Resepnya masih ada di layar. Kenapa?",
          options: [
            "Situsnya tetap mengirim lewat jalan lain",
            "Jawabannya sudah sampai, jadi sekarang ada di HP-mu",
            "Browser-mu menyimpan semua situs di HP",
          ],
          why: "Satu request, satu jawaban, lalu selesai. Coba ketuk link ke halaman yang belum pernah kamu buka: itu request baru, dan dia tidak bisa keluar dari HP-mu",
        },
        {
          title: "Siapa yang mengerjakan",
          question: "Di mana masing-masing hal ini terjadi?",
          groups: ["Browser", "Server"],
          items: [
            {
              text: "Hurufnya jadi lebih besar waktu halamannya kamu zoom",
              why: "Halamannya sudah ada di sini. Membesarkannya cuma soal menggambar ulang",
            },
            {
              text: "Kamu mengetik kode diskon, dan sedetik kemudian muncul tulisan kodenya sudah habis",
              why: "Munculnya memang di layarmu, tapi daftar kode yang masih berlaku tidak ada di HP-mu",
            },
            {
              text: "Kolom alamat di situs yang baru buatmu kamu ketuk, dan nama jalanmu langsung muncul",
              why: "Situs itu tidak mungkin tahu rumahmu, kamu belum pernah ke sana. Alamatnya tersimpan di laptop ini",
            },
            {
              text: "Toko memilih 40 sepatu merah dari sejuta produk",
              why: "Sejuta produk itu tidak pernah dikirim ke HP-mu. Yang dikirim cuma 40 yang cocok",
            },
            {
              text: "Pesanan semua pelanggan masuk ke satu daftar",
              why: "Pesanan semua orang harus berkumpul di satu tempat yang bisa dijangkau semuanya",
            },
            {
              text: "Tab kemarin terbuka lagi pagi ini",
              why: "Tidak ada situs yang mencatat tab-mu. Yang mencatat itu aplikasi tempat kamu membukanya",
            },
          ],
          hint: "Tanya ini untuk tiap kartu: masih bisa jalan tidak kalau internetnya putus?",
        },
        {
          title: "Harga baru",
          question:
            "Kamu sedang membuka halaman toko biasa, yang tidak memperbarui dirinya sendiri. Pemiliknya mengubah harga dari 20 ribu jadi 15 ribu. Kapan kamu melihat harga 15 ribu itu?",
          options: [
            "Saat itu juga, server mengubah layarmu",
            "Waktu browser-mu meminta halamannya lagi",
            "Begitu pemiliknya menyalakan ulang server",
          ],
          why: "Server itu menjawab, bukan menelepon. Chat atau skor langsung cuma kelihatannya beda: di halamannya ada kode yang terus bertanya, atau yang membiarkan sambungannya terbuka",
        },
        {
          title: "Dua orang, satu alamat",
          question:
            "Ana dan Budi membuka alamat yang sama pada saat yang sama. Ana membaca Hi Ana, Budi membaca Hi Budi. Kok bisa?",
          options: [
            "Dua-duanya bertanya, dan tiap jawaban dibuat untuk request itu",
            "Situsnya ada dua, satu untuk masing-masing",
            "Halamannya sudah ada di HP mereka, lengkap dengan namanya",
          ],
          why: "Halaman web bukan poster yang dilihat semua orang. Dia jawaban, dan server bisa menulis jawaban yang beda tiap kali",
        },
      ],
    },
    "many-asks": {
      title: "Satu halaman, banyak request",
      summary: "Kenapa halaman bisa datang sepotong-sepotong, atau kurang satu",
      blocks: [
        {
          title: "Daftarnya dulu, baru bagiannya",
          body: "Jawaban pertama cuma berisi teks, namanya HTML: kata-kata di halaman, nama untuk tab-nya, dan daftar apa lagi yang dibutuhkan. File untuk warna, semua foto, kode di balik tombol. Browser menelusuri daftar itu dan meminta tiap bagian yang belum dia punya, banyak sekaligus. Halaman biasa saja butuh puluhan.",
        },
        {
          title: "Halaman polos",
          question:
            "Halaman yang sering kamu buka tiba-tiba begini: semua tulisannya ada, tapi hitam di atas putih, dalam satu kolom panjang. Apa yang terjadi?",
          options: [
            "Server-nya mati",
            "HP-mu terlalu tua untuk situs ini",
            "File yang mengatur warna dan tata letaknya tidak sampai",
          ],
          why: "Tulisannya datang bersama jawaban pertama, jadi server-nya hidup. Tampilannya diminta lewat request sendiri, dan yang itu gagal",
        },
        {
          title: "Satu kotak abu-abu",
          question:
            "Satu foto di halaman cuma jadi ikon rusak. Yang lain baik-baik saja, dan dimuat ulang pun sama. Tebakan terbaiknya apa?",
          options: [
            "File itu tidak ada di tempat yang ditulis halamannya",
            "Koneksimu terlalu lambat untuk foto",
            "Fotonya terlalu besar untuk layarmu, jadi browser melewatinya",
          ],
          why: "Koneksi lambat akan terasa sedikit di semua bagian. Kalau yang hilang selalu bagian yang sama, masalahnya di request yang satu itu. Bisa jadi tujuannya server perusahaan lain",
        },
        {
          title: "Dua detik yang lama",
          question:
            "Server butuh dua detik untuk jawaban pertama. Jawaban lainnya cepat semua. Apa yang kamu lihat dari halaman baru itu selama dua detik tadi?",
          options: [
            "Foto-fotonya, tapi belum ada tulisannya",
            "Belum ada sama sekali",
            "Potongan-potongan yang pelan-pelan terisi",
          ],
          why: "Daftar bagiannya ada di jawaban pertama. Selama itu belum sampai, browser bahkan tidak tahu ada foto. Jadi kalau jawaban pertama lambat, semua sesudahnya ikut telat",
        },
        {
          title: "Sedang menunggu apa",
          question: "Lima halaman yang lambat. Browser-nya masih menunggu apa?",
          groups: ["Jawaban pertama", "Salah satu bagian"],
          items: [
            {
              text: "Kamu mengetuk link lima detik lalu, dan nama di tab masih nama halaman yang lama",
              why: "Nama barunya datang bersama tulisannya. Kalau itu saja belum ada, berarti belum ada apa-apa dari halaman barunya",
            },
            {
              text: "Kamu sudah membaca artikelnya, sementara video di bawahnya masih abu-abu",
              why: "Kamu sudah bisa membaca, jadi tulisannya sudah sampai. Videonya jalan sendiri",
            },
            {
              text: "Tombolnya kelihatan normal, tapi waktu ditekan tidak terjadi apa-apa",
              why: "Semua yang kelihatan sudah ada. Kode yang membuat tombol berfungsi datang di file sendiri",
            },
            {
              text: "Layarnya putih, dan di tab cuma ada alamat dengan lingkaran yang berputar",
              why: "Tulisan belum ada, nama tab juga belum, jadi teks halamannya belum masuk",
            },
            {
              text: "Waktu kamu membaca, tulisannya terus melompat ke bawah",
              why: "Kamu sudah membaca. Yang bikin melompat itu foto yang datang lebih lambat dari tulisan di sekitarnya",
            },
          ],
          hint: "Sudah ada yang sampai belum dari halaman barunya? Cari tulisannya, atau namanya di tab",
        },
      ],
    },
    addresses: {
      title: "Isi sebuah alamat",
      summary: "Baca alamat, dan lihat situs itu sebenarnya milik siapa",
      blocks: [
        {
          title: "Tiap bagian ada tugasnya",
          body: "Alamat web, atau URL, mirip alamat di paket: tiap bagiannya untuk orang yang beda. Ambil `https://bakery.example/bread?page=2#prices`: lewat mana, ke server siapa, minta apa di sana. Setelah `?` ada permintaan tambahan, misalnya kata pencarian atau nomor halaman. Setelah `#` ada titik tertentu di halaman itu, dan bagian ini disimpan browser-mu sendiri.",
          code: "https://         lewat mana\nbakery.example   server siapa\n/bread           minta apa\n?page=2          tambahannya\n#prices          titik di situ",
        },
        {
          title: "Kirim link-nya",
          question:
            "Ana melihat-lihat roti gandum hitam (rye) di sebuah toko dan sudah sampai halaman 3. Dia menyalin alamat di bawah dan mengirimnya ke Budi, yang belum pernah ke situs itu. Apa yang Budi lihat?",
          code: "bakery.example/rye?page=3",
          options: [
            "Halaman depan tokonya",
            "Halaman 1, karena dia baru pertama kali",
            "Roti gandum hitam, halaman 3",
          ],
          why: "Semua yang perlu diketahui server ada di alamatnya, jadi siapa pun yang membukanya meminta hal yang sama. Karena itu halaman pencarian yang bagus menaruh pilihanmu di situ",
        },
        {
          title: "Baca namanya dari belakang",
          body: "Ada orang yang membayar untuk `bakery.example`, dan cuma dia yang menentukan apa yang ditulis di sebelah kirinya, misalnya `shop.bakery.example`. Jadi pemiliknya ada di ujung nama, dan nama itu berhenti di `/` tunggal, `?`, atau `#` yang pertama. Di `bakery.example.win.example` pemiliknya `win.example`, dan toko rotinya tidak ada hubungannya. Akhiran bisa dua kata, seperti `.co.id`. Pemiliknya kata tepat sebelum akhiran itu.",
        },
        {
          title: "Benar dari bankmu?",
          question:
            "Situs bankmu mybank.example. Ada lima pesan, masing-masing dengan link. Server siapa yang terbuka?",
          groups: ["Bankmu", "Orang lain"],
          items: [
            {
              text: "Konfirmasi nomormu: https://mybank.example.login.example",
              why: "Depannya benar, tapi baca ujungnya: pemiliknya login.example, dan dia bebas menaruh kata apa pun di depan",
            },
            {
              text: "Laporan rekeningmu siap: https://my.mybank.example/2026/december",
              why: "Ujungnya mybank.example. Cuma pemiliknya yang bisa menaruh my. di depan itu",
            },
            {
              text: "Ada login mencurigakan: https://mybank-secure.example/check",
              why: "Tanda hubung tidak memotong nama. mybank-secure.example itu nama lain, dan siapa pun bisa membelinya",
            },
            {
              text: "Kamu dapat hadiah: https://mybank.example/win?gift=yes",
              why: "Bunyinya mencurigakan, tapi namanya berhenti di garis miring tunggal. Yang sesudahnya tidak bisa mengubah pemilik",
            },
            {
              text: "Baca kata orang: https://news.example/mybank.example",
              why: "Nama yang kamu percaya ada setelah garis miring, jadi itu cuma sebuah halaman di news.example",
            },
          ],
          hint: "Cari di mana namanya berhenti, lalu baca dari belakang: akhirannya dulu, baru pemiliknya",
        },
        {
          title: "Lihat keranjangku",
          question:
            "Ana mau Budi melihat isi keranjang belanjanya. Dia mengirim alamat di address bar-nya, yang di bawah ini. Apa yang Budi lihat?",
          code: "bakery.example/cart",
          options: [
            "Keranjangnya sendiri, atau keranjang kosong",
            "Keranjang Ana, lengkap dengan kuenya",
            "Error, karena halamannya pribadi",
          ],
          why: "Alamatnya bilang keranjang, bukan keranjang siapa. Siapa yang meminta dikirim terpisah dari alamat, di bagian request yang akan kamu temui nanti. Jadi link yang sama bisa menampilkan dua hal untuk dua orang",
        },
      ],
    },
    dns: {
      title: "Menemukan komputernya",
      summary: "Kenapa situs bisa terbuka di satu HP tapi tidak di HP lain",
      blocks: [
        {
          title: "Nama dan nomor",
          body: "Nama itu untuk manusia. Komputer saling mencari lewat nomor, yaitu alamat IP, misalnya `203.0.113.7`. Jadi browser-mu butuh dulu nomor dari nama itu, dan dia bertanya ke DNS, buku teleponnya internet. Buku telepon berisi nomor toko roti, bukan rotinya. Dan karena bertanya makan waktu, nomornya dicatat untuk sementara.",
        },
        {
          title: "Dari nama sampai jadi halaman",
          prompt:
            "Kamu membuka `bakery.example` untuk pertama kali. Susun langkahnya, dari klik sampai fotonya muncul. Satu langkah tidak pernah terjadi",
          actors: ["Browser", "DNS", "Server"],
          pieces: [
            { text: "Mengambil nama `bakery.example` dari alamatnya" },
            {
              text: "Mencari nama itu dan menjawab dengan nomor servernya",
              early:
                "DNS belum punya nama untuk dicari. Browser harus memberikannya dulu",
            },
            {
              text: "Mengirim permintaan halaman ke nomor itu",
              early:
                "Browser tahu namanya tapi belum tahu nomornya, jadi permintaannya tidak tahu harus dikirim ke mana. Ini juga yang terjadi kalau DNS mati",
            },
            {
              text: "Menjawab dengan halamannya",
              early:
                "Server belum menerima permintaan, dan server tidak pernah mengirim halaman sendiri",
            },
            {
              text: "Membaca halaman itu dan menemukan nama foto-fotonya",
              early:
                "Belum ada halaman yang bisa dibaca, jadi browser belum tahu foto mana yang dibutuhkan",
            },
            {
              text: "Mengirim permintaan untuk setiap foto",
              early:
                "Browser belum tahu harus meminta foto apa. Nama fotonya ada di halaman",
            },
          ],
          extra: [
            {
              text: "Mengirim halamannya ke browser",
              why: "DNS cuma tahu nomor mana milik sebuah nama. Halamannya ada di server",
            },
          ],
          hint: "Tanyakan ini untuk setiap langkah: apa yang harus diketahui dulu, dan langkah mana yang menemukannya?",
          why: "Setiap langkah butuh hasil langkah sebelumnya. Dari nama didapat nomor, nomor itu menuju server, dan halaman menyebut foto apa saja yang harus diminta. Jadi kalau DNS mati, situs yang belum pernah kamu buka tidak bisa dibuka, walaupun servernya baik-baik saja",
        },
        {
          title: "Cat baru",
          question:
            "Sebuah toko mengganti seluruh desain situsnya. Server-nya tetap yang sama. Apa yang harus diubah di DNS?",
          options: [
            "Tidak ada",
            "Nomornya, kalau tidak orang tetap melihat desain lama",
            "Halamannya, DNS butuh yang baru",
          ],
          why: "DNS cuma tahu nama ini nomornya berapa, dan itu tidak berubah. Halamannya ada di server, dan cuma di situ",
        },
        {
          title: "Masih yang lama",
          question:
            "Sebuah toko pindah ke server baru jam dua belas siang, dan nomornya boleh dicatat selama satu jam. Jam lima sore, Budi bilang dia masih melihat toko yang lama. Tab-nya terbuka dari pagi. Apa yang sebaiknya dia coba dulu?",
          options: [
            "Tunggu sampai besok, DNS butuh berhari-hari",
            "Muat ulang halamannya",
            "Nyalakan ulang router wifi-nya",
          ],
          why: "Catatan dari sebelum jam dua belas sudah lama kedaluwarsa. Tapi browser-nya belum meminta apa-apa lagi sejak pagi, dan halaman di layar tidak berubah sendiri. Kalau dimuat ulang pun tetap sama, mungkin browser-nya menampilkan salinan yang dia simpan",
        },
        {
          title: "Hari pindahan",
          question:
            "Temanmu memindahkan tokonya ke server baru hari Senin jam dua belas siang. Nomor di DNS sudah diganti, dan nomor itu boleh dicatat selama sehari. Jam satu siang dia mau mematikan server lama supaya hemat. Apa yang akan bermasalah, untuk siapa, dan sebaiknya dia bagaimana?",
          sample:
            "Nomornya sudah ganti di DNS, tapi belum di semua HP. Orang yang membuka toko tadi pagi mungkin masih punya nomor lama, dan itu berlaku sehari. Mereka bakal sampai di server yang sudah mati dan tidak melihat apa-apa, padahal di HP temanmu tokonya normal. Jadi biarkan server lama menyala sampai Selasa sore. Setelah itu tidak ada lagi yang memegang nomor lama.",
        },
      ],
    },
    "get-and-post": {
      title: "Jenis request",
      summary: "Ada request yang cuma melihat, ada yang mengubah sesuatu",
      blocks: [
        {
          title: "Melihat, atau menyerahkan sesuatu",
          body: "Tiap request diawali satu kata yang bilang kamu mau apa. `GET` artinya: coba lihat, jangan ubah apa-apa. `POST` artinya: terima ini dan lakukan sesuatu. Bedanya seperti melihat-lihat etalase toko roti dan menyerahkan pesanan. Melihat sepuluh kali tidak masalah. Pesan sepuluh kali, dan kamu dapat sepuluh kue.",
          code: "GET /cakes?sort=price\n\nPOST /orders\n\ncake=lemon&count=1",
        },
        {
          title: "Kirim lagi?",
          question:
            "Kamu baru saja memesan, lalu memuat ulang halamannya. Browser berhenti dan bertanya: mau mengirim formulirnya lagi? Kenapa di halaman lain dia tidak bertanya begitu?",
          options: [
            "Request ini bisa memesan untuk kedua kalinya",
            "Halaman ini lebih besar dari biasanya, jadi memuatnya lama sekali",
            "Pesananmu tidak sampai ke tokonya, jadi harus dikirim sekali lagi",
          ],
          why: "Kebanyakan halaman datang dari GET, dan melihat lagi tidak merugikan siapa pun. Yang ini datang dari POST, dan browser tidak tahu apa kamu memang mau dua kali",
        },
        {
          title: "GET atau POST",
          question: "Request jenis apa yang cocok untuk masing-masing?",
          groups: ["GET", "POST"],
          items: [
            {
              text: "Kamu menekan tanda hati di bawah sebuah foto",
              why: "Cuma satu ketukan, tapi sesudahnya jumlah suka di foto itu bertambah, untuk semua orang",
            },
            {
              text: "Kamu mencari kue lemon dan membuka halaman 3",
              why: "Memang ada yang kamu tulis dan kirim, tapi sesudahnya tidak ada yang beda. Kamu cuma melihat",
            },
            {
              text: "Kamu logout di komputer perpustakaan",
              why: "Hampir tidak ada yang kelihatan, tapi sekarang server menolak login yang tadi masih dia terima",
            },
            {
              text: "Kamu membuka daftar pesanan lamamu sendiri",
              why: "Cuma kamu yang boleh melihatnya, tapi bukan soal pribadi atau tidak. Sebelum dan sesudahnya daftar itu sama",
            },
            {
              text: "Kamu mengunduh lagi tagihan bulan lalu",
              why: "Ada file masuk ke laptopmu, tapi di tokonya tidak ada yang berubah",
            },
            {
              text: "Kamu memasukkan kue ke keranjang, belum bayar",
              why: "Belum ada uang yang pindah, tapi sekarang ada satu hal lagi yang diingat tokonya",
            },
          ],
          hint: "Tanya ini untuk tiap kartu: sesudahnya, apakah ada yang beda di situsnya sendiri?",
        },
        {
          title: "Password di address bar",
          question:
            "Sebuah formulir login mengirim isinya dengan GET, jadi semuanya muncul setelah ? di alamat. Situsnya memakai https, jadi tidak ada yang bisa ikut membaca di jalan. Kenapa ini tetap ide buruk?",
          options: [
            "https tidak berlaku untuk request GET, cuma untuk POST",
            "Password-nya masuk ke riwayat browser-mu",
            "Semua orang yang membuka situs itu bisa melihat alamat tadi",
          ],
          why: "Alamat disimpan di riwayat, di catatan server, dan ikut di tiap link yang kamu salin. POST membawa isinya di dalam, bukan di alamat",
        },
        {
          title: "Album yang kosong",
          question:
            "Sebuah situs foto punya link Delete di bawah tiap foto, terbuka untuk siapa saja. Itu link biasa, jadi yang dikirim GET. Suatu pagi semua fotonya hilang, dan tidak ada yang mengekliknya. Siapa pelakunya?",
          options: [
            "DNS, waktu membuang catatan lamanya",
            "Server, yang membersihkan hal yang tidak pernah dilihat orang",
            "Mesin pencari yang membuka semua link yang dia temukan",
          ],
          why: "Sepanjang hari ada program yang mengikuti link, karena GET seharusnya tidak mengubah apa-apa. Bukan robotnya yang melanggar aturan, tapi situsnya",
        },
      ],
    },
    "status-codes": {
      title: "Arti angkanya",
      summary: "Bedakan 404 dan 500, dan tahu siapa yang harus bertindak",
      blocks: [
        {
          title: "Tiap jawaban punya angka",
          body: "Tiap jawaban diawali sebuah angka, namanya status code. Angka depannya bilang hasilnya bagaimana. 2 berarti beres, 3 berarti cari di tempat lain. 4 berarti ada yang tidak pas dengan permintaannya, 5 berarti masalahnya di server sendiri. Jadi 404 itu jawaban sungguhan: server sudah mencari, tapi halaman itu memang tidak ada. Tidak ada jawaban, tidak ada angka.",
          code: "200  ini dia\n301  sudah pindah, cari di sana\n401  login dulu\n403  bukan untukmu\n404  saya tidak punya itu\n500  ada yang rusak di sini\n503  sedang terlalu ramai",
        },
        {
          title: "Tidak bisa dijangkau",
          question:
            "Browser-mu bilang: situs ini tidak bisa dijangkau. Tidak ada angka di mana pun. Apa yang bisa kamu simpulkan?",
          options: [
            "Halamannya sudah dihapus",
            "Tidak ada jawaban yang datang",
            "Ada kesalahan di kode situsnya",
          ],
          why: "Halaman yang dihapus jawabannya 404, dan kesalahan di kode jawabannya 500. Dua-duanya tetap jawaban. Pesan ini dari browser-mu, karena tidak ada yang lain yang bicara",
        },
        {
          title: "Siapa yang harus bertindak",
          question: "Siapa yang bisa membereskan masing-masing?",
          groups: ["Pengunjung", "Tim situsnya"],
          items: [
            {
              text: "404, setelah kamu mengetik sebuah alamat dari ingatan",
              why: "Cek dulu alamatnya. Satu huruf salah berarti meminta halaman yang memang tidak pernah ada",
            },
            {
              text: "404, dari link di menu situs itu sendiri",
              why: "Kamu tidak melakukan apa-apa yang aneh. Menunya meminta halaman yang tidak ada, jadi menunya yang salah",
            },
            {
              text: "500, tapi cuma untuk orang yang namanya pakai apostrof",
              why: "O'Neil itu nama yang sah. Angka 5 di depan berarti kodenya yang gagal mengolah nama itu, orangnya tidak salah",
            },
            {
              text: "401, di daftar pesananmu, sebulan setelah terakhir kali login",
              why: "Tidak ada yang rusak. Cukup login lagi",
            },
            {
              text: "503, semenit setelah tiket konser mulai dijual",
              why: "Permintaannya tidak salah, cuma terlalu banyak orang. Menambah tempat itu pekerjaan di ujung sana",
            },
          ],
          hint: "Lihat angka depannya, lalu tanya: alamat ini datangnya dari mana?",
        },
        {
          title: "Halamannya bilang begini, angkanya begitu",
          question:
            "Sebuah halaman bilang: maaf, produk ini sudah tidak ada. Tapi angkanya 200. Siapa yang jadi salah paham?",
          options: [
            "Kamu, waktu membacanya",
            "Tidak ada, karena angkanya cuma untuk server sendiri",
            "Mesin pencari, yang bisa terus menampilkannya",
          ],
          why: "Orang membaca tulisannya, program membaca angkanya. Dengan 200, mesin pencari harus menebak sendiri kalau produknya sudah tidak ada. 404 memberi tahu orang dan program hal yang sama",
        },
        {
          title: "Sudah pindah",
          question:
            "Sebuah link lama menuju halaman yang sekarang menjawab 301 dengan alamat baru. Apa yang kamu lihat?",
          options: [
            "Halaman error dengan tulisan 301",
            "Halaman yang benar, di alamat lain",
            "Halaman lama yang agak ketinggalan, dengan catatan di atasnya",
          ],
          why: "301 itu pesan untuk browser: tanya di sana. Dia mengirim request kedua sendiri, jadi yang kamu lihat cuma halaman yang benar. Karena itu toko yang mengganti nama halaman meninggalkan 301 di tempat lama",
        },
      ],
    },
    headers: {
      title: "Catatan di amplop",
      summary: "Baris-baris yang ikut dengan setiap pesan",
      blocks: [
        {
          title: "Bagian luar dan isinya",
          body: "Di luar tiap request dan tiap jawaban ada beberapa baris yang tidak pernah kamu lihat: header. Itu seperti catatan di amplop. Situs mana yang kamu mau, bahasa apa yang kamu baca. Dan di jawabannya: isinya apa. Untuk halaman, browser percaya pada catatan itu, tidak mengintip isinya: `text/html` berarti halaman, `text/plain` cuma huruf. Setelah baris kosong, baru isinya.",
          code: "REQUEST\nGET /menu HTTP/1.1\nHost: bakery.example\nAccept-Language: id\n\nRESPONSE\nHTTP/1.1 200 OK\nContent-Type: text/html\n\n<h1>Our menu</h1>",
        },
        {
          title: "Teks mentah",
          question:
            "Kamu membuka halaman dan di layar tertulis <h1>Our menu</h1>, persis begitu, bukan judul besar. File-nya sendiri tidak salah. Apa yang keliru?",
          options: [
            "Jawabannya bilang Content-Type: text/plain",
            "Foto-foto di halaman itu tidak sampai",
            "Request-nya tidak menyebut bahasa yang kamu baca",
          ],
          why: "Catatannya bilang teks biasa, jadi browser menampilkan teks biasa, huruf demi huruf. File yang sama dengan text/html jadi halaman",
        },
        {
          title: "Sepuluh toko, satu server",
          question:
            "Sepuluh toko kecil berbagi satu server, jadi DNS memberi nomor yang sama untuk kesepuluh nama. Dari mana server tahu toko mana yang kamu mau?",
          options: [
            "Dia mengirim semuanya, dan browser-mu memilih satu",
            "Browser-mu menulis namanya di header Host",
            "Tidak bisa, sepuluh toko selalu butuh sepuluh server",
          ],
          why: "Nomornya cuma mengantarmu sampai ke gedungnya. Nama di amplop yang bilang untuk siapa",
        },
        {
          title: "Header atau isi",
          question: "Sebuah koran online. Masing-masing ini tempatnya di mana?",
          groups: ["Di header", "Di dalam isi"],
          items: [
            {
              text: "Jawaban ini boleh disimpan sepuluh menit",
              why: "Ini soal pesannya, untuk siapa pun yang membawa atau menyimpannya. Pembaca tidak perlu melihatnya",
            },
            {
              text: "Berita ini terakhir diperbarui jam sembilan pagi, begitu tulisan di bawah judulnya",
              why: "Bunyinya seperti catatan soal halaman, tapi dicetak di halamannya, untuk kamu baca",
            },
            {
              text: "Pengunjungnya memakai Firefox di Android",
              why: "Tidak ada yang mengetiknya. Browser menambahkannya sendiri di tiap request",
            },
            {
              text: "Komentar yang baru saja ditulis dan dikirim Budi",
              why: "Arahnya ke server, bukan dari server, tapi inilah barang yang dikirim, bukan catatan soal barang itu",
            },
            {
              text: "Login ini punya Ana",
              why: "Situsnya memberi catatan ini ke browser Ana, dan dia ikut kembali di tiap request ke situs itu. Namanya cookie",
            },
          ],
          hint: "Ini barang yang dikirim, atau catatan soal kiriman itu?",
        },
        {
          title: "Masih login",
          question:
            "Kemarin kamu login ke sebuah toko. Hari ini dia masih mengenalmu di HP ini, tapi di tablet kamu harus login lagi. Wifi-nya sama, alamatnya sama. Kenapa?",
          options: [
            "Tokonya mengenali HP-mu dari nomornya di wifi",
            "Browser di tablet terlalu lama untuk bisa diingat",
            "Browser di HP ini dapat catatan waktu login, dan selalu mengirimnya",
          ],
          why: "Tiap request berdiri sendiri, jadi server langsung lupa kamu setelah menjawab. Waktu login dia memberi browser-mu cookie, dan browser menempelkannya di tiap request berikutnya. Tablet-mu belum pernah dapat",
        },
        {
          title: "Robot dilarang masuk",
          question:
            "Sebuah situs tidak mau ada robot, jadi dia menolak semua request yang header User-Agent-nya tidak menyebut browser biasa. Berhasil tidak?",
          options: [
            "Berhasil, karena tidak ada yang bisa mengubah header di jalan",
            "Tidak, robot juga bisa menulis Chrome di situ",
            "Berhasil, cuma browser asli yang bisa mengirim header",
          ],
          why: "Yang menulis header adalah si pengirim request, sama seperti nama pengirim di amplop. Header tidak membuktikan apa-apa. Karena itu catatan yang membuatmu tetap login berisi rahasia panjang yang tidak bisa ditebak",
        },
      ],
    },
    https: {
      title: "Terkunci di jalan",
      summary: "Apa yang dilindungi gembok itu, dan apa yang tidak",
      blocks: [
        {
          title: "Kartu pos atau kotak terkunci",
          body: "Request-mu lewat di tangan orang lain: wifi kafe, penyedia internetmu, kabel di dasar laut. Dengan `http` dia seperti kartu pos: siapa pun di jalan bisa membaca atau mengubahnya.\n\nDengan `https` semuanya, header juga, masuk kotak yang cuma bisa dibuka server yang benar. Sebelum itu server membuktikan namanya, dan pemilik nama apa pun bisa dapat bukti itu. Sebagian browser menandainya dengan gembok, yang lain cuma memperingatkan kalau tidak ada.",
        },
        {
          title: "Yang dilihat kafenya",
          question:
            "Kamu pakai wifi kafe dan membuka situs sebuah klinik yang sudah https. Apa yang bisa diketahui pemilik wifi-nya?",
          groups: ["Bisa dilihat", "Tersembunyi"],
          items: [
            {
              text: "Kamu sedang membuka situs klinik yang ini",
              why: "Kotaknya harus dikirim ke suatu tempat, jadi tujuannya biasanya kelihatan. DNS juga sering membocorkan namanya",
            },
            {
              text: "Penyakit apa yang kamu cari di situ",
              why: "Itu ada di halamannya dan di sisa alamatnya, dan dua-duanya ada di dalam kotak",
            },
            {
              text: "Bagian alamat setelah namanya, misalnya /results/ana",
              why: "Di address bar kamu memang melihatnya, tapi dia dikirim di dalam request. Yang dibutuhkan di luar cuma namanya",
            },
            {
              text: "Kamu membuka situs itu selama dua puluh menit",
              why: "Tidak ada yang bisa membuka kotaknya, tapi yang membawanya bisa menghitung ada berapa",
            },
            {
              text: "Password yang kamu pakai untuk login",
              why: "Itu termasuk isi, sama seperti halamannya, dan sudah dikunci sebelum keluar dari HP-mu",
            },
          ],
          hint: "Ini bisa diketahui dari luar kotaknya tidak, tanpa membukanya?",
        },
        {
          title: "Tidak privat",
          question:
            "Di wifi hotel, browser-mu berhenti dan memperingatkan bahwa koneksi ke email-mu tidak privat. Apa yang dia temukan?",
          options: [
            "Wifi hotelnya tidak pakai password",
            "Ada orang lain yang sedang login ke email-mu di saat yang sama",
            "Yang menjawab tidak bisa membuktikan namanya",
          ],
          why: "Namanya benar, buktinya tidak. Mungkin halaman login hotelnya menyela, mungkin ada yang berpura-pura. Yang mana pun, jangan ketik password-mu di situ",
        },
        {
          title: "Cuma menu",
          question:
            "Situs sebuah kafe cuma berisi menu dan nomor teleponnya. Tidak ada yang login, tidak ada yang bayar. Pemiliknya bilang: https tidak ada gunanya di sini. Apa yang terlewat?",
          options: [
            "Orang di jalan bisa mengubah nomor teleponnya",
            "Tanpa https situsnya tidak bisa ditemukan mesin pencari",
            "Tidak ada, gembok cuma untuk password dan uang",
          ],
          why: "Kartu pos bisa dibaca, dan bisa ditulis ulang. Dengan https, yang sampai persis seperti yang dikirim server",
        },
        {
          title: "Tapi ada gemboknya",
          question:
            "Pamanmu dapat pesan soal paket. Link-nya ke post-parcels.example, dan di situ dia mengetik nomor kartunya. Kantor pos yang asli alamatnya post.example. Dia bilang: ada https dan gemboknya, jadi pasti aman. Jelaskan apa yang sudah dilakukan gembok itu untuknya, apa yang tidak, dan apa yang seharusnya dia lihat.",
          sample:
            "Gemboknya sudah bekerja: tidak ada orang di jalan yang bisa membaca nomor kartu Paman, dan nomor itu langsung sampai ke post-parcels.example. Masalahnya, itu situs milik penipu. Siapa pun yang membeli sebuah nama bisa dapat gembok untuk nama itu, jadi gembok tidak pernah berarti pemiliknya jujur. Lihat namanya dulu. Kantor pos itu post.example, sedangkan post-parcels.example punya orang lain. Telepon bank dan blokir kartunya.",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Hari pertama buka",
      summary: "Cari tahu apa yang salah dengan sebuah toko, pesan demi pesan",
      blocks: [
        {
          title: "Toko kue Sari",
          body: "Sari jago bikin kue, dan dia punya situs: `sari-cakes.example`. Semalam situsnya pindah ke server baru. Tadi pagi dia membagikan brosur, dan sekarang HP-nya bunyi terus. Untuk sebagian pelanggan situsnya jalan, untuk yang lain tidak. Dia bingung harus mulai dari mana. Kamu tahu.",
        },
        {
          title: "Tujuh pesan",
          question:
            "Sari meneruskan pesan dari pelanggannya. Untuk tiap pesan: langkah mana yang bermasalah waktu halamannya dibuka?",
          groups: ["Mencarinya", "Jawaban pertama", "Satu bagian"],
          items: [
            {
              text: "HP saya bilang tidak kenal situs yang namanya sari-cakes.example",
              why: "Belum ada yang dimintai halaman. Namanya tidak menuju ke sebuah nomor",
            },
            {
              text: "Bagus semua, tapi kue lemonnya cuma ikon rusak",
              why: "Halamannya ada, satu fotonya tidak. Tiap foto diminta lewat request sendiri",
            },
            {
              text: "Saya dapat 503, tidak ada yang lain",
              why: "Ada angkanya berarti server-nya ketemu dan sudah bicara. Dia cuma tidak punya halaman untuk diberikan",
            },
            {
              text: "Baru pertama kali buka, yang muncul halaman minggu lalu. Istri saya, di jaringan lain, tidak begitu",
              why: "Situsnya pindah semalam. Di jaringannya nomor lama masih tercatat, jadi dia bertanya di tempat yang salah",
            },
            {
              text: "Isinya tulisan hitam di atas putih, seperti surat",
              why: "Tulisannya sudah masuk. Yang kurang file untuk warna dan tata letaknya",
            },
            {
              text: "Saya melihat <h1>Sari's cakes</h1> dan banyak kode lain",
              why: "Semua teksnya sampai, tapi catatan di amplopnya bilang ini teks biasa, bukan halaman",
            },
            {
              text: "Panah di sebelah fotonya kelihatan normal, tapi ditekan tidak terjadi apa-apa",
              why: "Yang kelihatan sudah ada. Kode di balik panah itu datang di file sendiri",
            },
          ],
          hint: "Server yang benar sudah ketemu belum? Kalau sudah, teks halamannya masuk sebagai halaman tidak?",
        },
        {
          title: "Situsnya mati?",
          question:
            "Seorang pelanggan menulis: situsnya mati! Saya membuka alamat di brosur dan muncul 404. Kamu cek brosurnya. Di situ tercetak sari-cakes.example/lemmon, padahal nama halamannya /lemon. Sari mau menelepon perusahaan yang mengurus server-nya. Tulis ke dia apa yang bisa kamu simpulkan dari 404 itu, dan apa yang bisa dia lakukan karena brosurnya sudah telanjur dibagikan.",
          sample:
            "Situsmu hidup. Angka 404 itu datang dari server-mu sendiri: dia mencari halaman bernama lemmon dan tidak punya. Yang salah brosurnya, jadi perusahaan server tidak bisa bantu. Brosur yang sudah dibagikan tidak bisa ditarik, jadi buat /lemmon menjawab 301 yang mengarahkan orang ke /lemon. Setelah itu brosurnya langsung bisa dipakai.",
        },
        {
          title: "Empat kue lemon",
          question:
            "Tombol pesannya cuma link biasa ke /order?cake=lemon. Seorang pelanggan tercatat punya empat pesanan. Dia bilang cuma pesan sekali, lalu beberapa kali membuka halaman itu lagi dari riwayat browser-nya. Apa yang harus Sari ubah?",
          options: [
            "Tombolnya harus mengirim POST, dan pesanan cuma dibuat dari situ",
            "Alamat halaman pesanannya harus pakai https",
            "Kunjungan kedua harus dijawab 404",
          ],
          why: "Link mengirim GET, dan membuka alamat lagi seharusnya tidak mengubah apa-apa. Pesanan mengubah sesuatu, jadi butuh request yang tidak terjadi cuma karena melihat",
        },
        {
          title: "Ada foto-foto kuemu",
          question:
            "Seorang pelanggan membayar kue di https://sari-cakes.example.orders.example dan kuenya tidak pernah datang. Dia bilang: di situ ada foto-foto kuemu, dan sudah https. Sari bertanya tiga hal. Itu situsku bukan? Kalau begitu, https-nya gunanya apa? Dan situsku sendiri masih http, dengan formulir untuk nama, alamat, dan nomor telepon: perlu kuganti tidak?",
          sample:
            "Itu bukan situsmu. Baca namanya dari belakang: pemiliknya orders.example, dan mereka bebas menulis sari-cakes.example di depannya. https-nya cuma menyegel perjalanannya, jadi orang lain tidak bisa membaca pembayarannya, dan uangnya langsung sampai ke penipunya. Dan ya, ganti situsmu ke https. Sekarang pelanggan yang memesan lewat wifi kafe seperti mengirimmu kartu pos: orang lain bisa membaca rumahnya di mana, atau mengubah pesanannya di jalan.",
        },
      ],
    },
    ...intermediate,
  },
}
