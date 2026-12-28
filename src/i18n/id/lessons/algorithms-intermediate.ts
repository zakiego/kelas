import type { LessonTexts } from "@/lessons/all"
import type { intermediate as english } from "@/lessons/paths/algorithms-intermediate"

type Slug = (typeof english)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["algorithms"]["lessons"],
  Slug
> = {
  "last-in-first-out": {
    title: "Stack",
    summary: "Menyimpan data di tumpukan yang mengeluarkan isi terbaru duluan",
    blocks: [
      {
        title: "Stack mengeluarkan isi terbaru duluan",
        body: "Stack adalah daftar yang cuma ditambah dan diambil dari satu ujung, yaitu bagian atasnya. Jadi yang terakhir masuk adalah yang pertama keluar. Istilahnya last in, first out. Bayangkan tumpukan piring: piring baru ditaruh di atas, dan yang diambil juga piring paling atas.\n\nDi JavaScript, array bisa dipakai sebagai stack, dan ujung belakangnya jadi bagian atas. `push` menambah isi di situ. `pop` mengambil isi terakhir dan memberikannya ke kamu. Masing-masing cuma satu langkah, sepanjang apa pun array-nya.\n\nKode di bawah adalah undo di editor teks. Setiap perubahan disimpan di stack. Perubahan terakhirnya foto, jadi itu yang diberikan `pop`, dan dua perubahan yang lebih lama tetap ada.",
      },
      {
        title: "Batalkan perubahan terakhir",
        prompt:
          "`history` adalah stack berisi versi-versi lama dari sebuah teks. Sebelum setiap perubahan, editor memasukkan teks yang sekarang ke situ dengan push. Tulis isi `undo`: ambil versi terbaru dari stack dan kembalikan. Kalau sudah tidak ada yang bisa dibatalkan, kembalikan `text` apa adanya",
        cases: ["tidak ada yang bisa dibatalkan", "teks lamanya kosong"],
        hints: [
          "Ada dua keadaan: stack-nya masih berisi, atau sudah kosong",
          "Cek dulu apakah stack-nya kosong, dengan melihat panjang history. Kalau masih berisi, pakai method yang mengambil isi terakhir dan memberikannya ke kamu",
          "Kalau history.length sama dengan 0, kembalikan teks yang masuk. Setelah itu, return history.pop()",
        ],
      },
      {
        title: "Tombol Back adalah stack",
        prompt:
          "Browser menyimpan halaman di belakangmu di array `back`. Kamu membuka tiga halaman, menekan Back, membuka satu lagi, lalu menekan Back dua kali. Isi nilainya",
        asks: [
          "Setiap `push` menaruh satu halaman di atas stack, dan ini `push` kedua",
          "`pop` mengambil halaman yang paling akhir di-`push`. Yang ada di bawahnya tetap di sana",
          "Sebelum kamu membuka halaman terakhir, halaman tempat kamu berada di-`push` lagi. `pop` mengembalikan yang paling akhir di-`push`",
          "Baris sebelumnya sudah mengambil halaman paling atas. Jadi sekarang `pop` mengambil halaman di bawahnya, yang pertama kali di-`push`",
        ],
      },
      {
        title: "Mencocokkan kurung dengan stack",
        body: "Editor kode memberi peringatan kalau ada kurung yang tidak ditutup, atau ditutup dengan urutan yang salah. Itu bisa dicek dengan stack. Aturannya: kurung yang terakhir dibuka harus ditutup duluan, dan bagian atas stack selalu berisi yang terbaru.\n\nJadi kodenya dibaca dari kiri ke kanan. Kurung buka masuk ke stack. Waktu ketemu kurung tutup, ambil yang paling atas lalu bandingkan: `)` butuh `(`, dan `]` butuh `[`. Kalau tidak cocok, kodenya salah. Di akhir, stack-nya harus kosong, karena yang tersisa berarti tidak pernah ditutup.\n\nDi gambar ini, satu piring adalah satu kurung buka, dan tumpukannya adalah stack. Gambar terakhir menunjukkan kode yang salah.",
      },
      {
        title: "Cek apakah kurungnya cocok",
        prompt:
          "`closes` mengembalikan `true` kalau semua kurung di `code` ditutup dengan urutan yang benar. Loop `for` dengan `of` juga bisa dipakai untuk teks, dan `sign` jadi satu karakter setiap putaran. Loop-nya sudah memasukkan kurung buka ke `pile`. Tulis yang terjadi waktu ketemu kurung tutup: ambil yang paling atas, dan kembalikan `false` kalau itu bukan kurung buka pasangannya. `partner` memberi tahu kurung buka mana yang dibutuhkan",
        cases: [
          "ada kurung yang tidak pernah ditutup",
          "teksnya diawali kurung tutup",
          "kurung bulat ditutup waktu kurung siku masih terbuka",
          "ada dua pasang yang bersebelahan",
        ],
        hints: [
          "Waktu ketemu kurung tutup, kamu cuma perlu tahu satu hal: kurung mana yang terakhir dibuka?",
          "pop memberimu isi paling atas, atau undefined kalau tumpukannya kosong. Bandingkan itu dengan hasil partner untuk sign ini",
          "Simpan pile.pop() di sebuah const. Kalau tidak sama dengan partner(sign), return false",
        ],
      },
      {
        title: "Menghitung kurung tanpa stack",
        question:
          "Ada yang mengecek kurung tanpa stack. Yang dihitung cuma jumlahnya: ( harus sama banyak dengan ), dan [ sama banyak dengan ]. Teks salah mana yang dianggap benar oleh pengecekan itu?",
        options: ["((a)", "([a)]", "[a]]"],
        why: "Di `([a)]` setiap kurung ada satu, jadi jumlahnya sama. Tapi kurung bulatnya ditutup waktu kurung siku di dalamnya masih terbuka. Itu tidak ketahuan kalau cuma dihitung, karena urutannya tidak dilihat. Stack menyimpan urutannya. Dua teks yang lain kelebihan satu kurung, jadi ketahuan",
      },
    ],
  },
  "first-in-first-out": {
    title: "Queue",
    summary: "Melayani sesuai urutan datang, tanpa menggeser seluruh antrean",
    blocks: [
      {
        title: "Queue mengeluarkan yang paling lama menunggu",
        body: "Queue, atau antrean, adalah daftar di mana yang baru masuk dari belakang dan yang keluar dari depan. Jadi yang datang pertama dilayani pertama. Istilahnya first in, first out. Dapur mengerjakan pesanan dengan cara ini.\n\nArray bisa melakukannya: `push` menambah di belakang, dan `shift` mengambil isi pertama lalu memberikannya ke kamu. Tapi setelah itu semua isi yang lain maju satu slot. Kalau ada 100.000 pesanan, satu `shift` bisa butuh 99.999 geseran. JavaScript punya trik supaya array pendek tetap cepat, tapi untuk yang panjang itu tidak bisa diandalkan.\n\nAda cara tanpa geser: biarkan semuanya di array, dan simpan slot pesanan berikutnya di variabel. Di gambar ini, semutnya adalah pesanan, dan benderanya adalah variabel itu.",
      },
      {
        title: "Layani pesanan tanpa menggesernya",
        prompt:
          "`line` berisi pesanan dan tidak pernah jadi lebih pendek. `turn` adalah slot pesanan berikutnya. Tulis isi `serve`: kembalikan pesanan yang sedang dapat giliran, dan ubah `turn` supaya menunjuk ke slot berikutnya. Kalau semua pesanan sudah dapat giliran, kembalikan `nobody`. Setelah itu masih bisa ada pesanan baru. Kodemu juga dijalankan dengan 1.000 pesanan dan langkahnya kami hitung, jadi jangan pakai `shift`",
        cases: ["belum ada yang memesan"],
        work: "1.000 pesanan",
        hints: [
          "Array-nya tetap sama. Jadi variabel mana yang harus berubah waktu satu pesanan selesai?",
          "Baca dulu pesanan di slot turn sebelum mengubah turn, supaya tidak ada yang terlewat. Lalu berapa nilai turn kalau pesanannya sudah habis?",
          "Kalau turn sama dengan line.length, return nobody. Simpan line[turn] di sebuah const, tambah turn dengan 1, lalu return const itu",
        ],
      },
      {
        title: "Pilih stack atau queue",
        question:
          "Dengan urutan apa ini semua harus keluar? Pilih yang cocok untuk setiap situasi",
        groups: ["Stack", "Queue"],
        items: [
          {
            text: "Lima orang mengirim dokumen ke printer kantor di waktu yang hampir sama",
            why: "Semua orang berharap dokumennya dicetak sesuai urutan kirim, jadi yang paling lama menunggu dicetak duluan",
          },
          {
            text: "Kamu menekan tombol kembali untuk melihat halaman sebelum yang ini",
            why: "Kamu mau halaman yang paling baru kamu tinggalkan, baru setelah itu yang sebelumnya",
          },
          {
            text: "Pesan chat menunggu di HP yang sedang tidak ada sinyal, dan dikirim begitu sinyalnya kembali",
            why: "Pesan paling lama harus dikirim duluan, atau jawabannya sampai sebelum pertanyaannya",
          },
          {
            text: "Sebuah function memanggil function lain, yang memanggil function lain lagi. Setiap function menunggu yang dipanggilnya selesai",
            why: "Function yang terakhir dipanggil selesai duluan, baru yang memanggilnya bisa lanjut",
          },
          {
            text: "Jendela terbuka di atas jendela lain, dan Escape menutupnya satu per satu",
            why: "Jendela terbaru ada paling atas, jadi harus ditutup dulu sebelum kamu sampai ke yang lebih lama",
          },
          {
            text: "Situs video membuat versi kecil dari setiap unggahan, dan unggahan baru terus masuk sepanjang hari",
            why: "Kalau unggahan terbaru selalu duluan, yang lama bisa menunggu selamanya",
          },
        ],
        hint: "Mana yang harus keluar duluan: yang paling lama menunggu, atau yang paling baru?",
      },
      {
        title: "Antrean yang jalan setahun penuh",
        question:
          "Sebuah toko memakai `line` dan `turn` buatanmu selama setahun, dan programnya tidak pernah dimulai ulang. Apa masalahnya?",
        options: [
          "turn jadi terlalu besar untuk dipakai sebagai nomor slot",
          "Pesanan baru harus menunggu makin lama",
          "Semua pesanan selama setahun itu masih ada di array",
        ],
        why: "`serve` tidak pernah menghapus pesanan, jadi array-nya makin panjang setiap ada pesanan dan makin banyak memakan memori. Itu harga yang dibayar supaya tidak ada yang perlu digeser. Melayani satu pesanan tetap satu langkah, jadi tidak ada yang menunggu lebih lama. Queue di program sungguhan sesekali membuang bagian yang sudah selesai sekaligus",
      },
      {
        title: "Beri setiap program giliran",
        prompt:
          "Komputer menjalankan banyak program dengan memberi giliran pendek ke masing-masing. Program yang belum selesai antre lagi di belakang. `left` adalah berapa giliran lagi yang dibutuhkan sebuah job. Tulis yang terjadi dalam satu giliran: `left` berkurang 1. Kalau job itu masih butuh giliran, taruh di belakang `line`. Kalau tidak, cetak `name`-nya",
        cases: ["ketiganya butuh jumlah giliran yang sama"],
        hints: [
          "Pertama, job itu memakai gilirannya, jadi left berubah. Setelah itu ada dua kemungkinan",
          "Belakang antrean itu ujung array. Loop-nya mengecek line.length sebelum setiap putaran, jadi job yang kamu tambahkan sekarang juga akan dapat giliran",
          "Kurangi job.left dengan 1. Kalau masih lebih dari 0, push job ke line. Kalau tidak, cetak job.name",
        ],
      },
    ],
  },
  "by-name": {
    title: "Mencari data dengan Map",
    summary:
      "Menghitung, mengelompokkan, dan menggabungkan data menurut nama atau id",
    blocks: [
      {
        title: "Map menyimpan nilai untuk setiap key",
        body: '`Set` cuma tahu apakah sebuah nilai ada di dalamnya. Sering kali kamu mau menyimpan sesuatu bersama nilai itu, misalnya jumlah stoknya. Untuk itu ada `Map`. Mungkin kamu sudah kenal dari hash table. Setiap datanya punya key, seperti label di laci, dan value, yaitu isi lacinya.\n\n`set("tea", 5)` menaruh 5 di laci berlabel tea. Kalau laci itu sudah ada isinya, isinya diganti. `get("tea")` memberikan isinya, dan `has("tea")` memberi tahu apakah lacinya ada. Masing-masing kira-kira satu langkah, seperti `has` di `Set`.\n\nDi kode ini, satu tea terjual: ambil nilai lamanya, kurangi 1, lalu simpan hasilnya dengan `set`. Kalau key-nya tidak ada, `get` menghasilkan `undefined`.',
      },
      {
        title: "Hitung total belanja setiap orang",
        prompt:
          "Isi `totals`: key-nya nama orang, dan value-nya jumlah harga semua pesanan orang itu. Satu orang bisa punya lebih dari satu pesanan",
        cases: ["eka memesan tiga kali"],
        hints: [
          "Setiap pesanan mengubah value dari satu key. Key yang mana?",
          "Waktu pesanan pertama seseorang, namanya belum ada di Map, dan undefined ditambah harga hasilnya bukan angka. Jadi value apa yang bisa kamu simpan dulu?",
          "Telusuri orders. Kalau totals belum punya namanya, simpan 0 untuk nama itu. Lalu simpan nilai lamanya ditambah harganya",
        ],
      },
      {
        title: "Kelompokkan makanan per meja",
        prompt:
          "Dapur mau melihat makanan untuk setiap meja. Isi `tables`: key-nya meja, dan value-nya array berisi makanan meja itu, sesuai urutan masuknya",
        cases: ["meja C memesan makanan yang sama dua kali"],
        hints: [
          "Ini mirip soal sebelumnya, cuma sekarang value setiap key itu daftar, bukan angka",
          "Waktu makanan pertama untuk sebuah meja masuk, daftarnya belum ada. Value apa yang kamu simpan dulu, supaya setelah itu bisa langsung di-push?",
          "Kalau tables belum punya item.table, simpan array kosong untuk itu. Lalu ambil array itu dan push item.dish ke dalamnya",
        ],
      },
      {
        title: "Cari pengguna untuk setiap pesanan",
        prompt:
          "Pesanan cuma punya `userId`, padahal halamannya harus menampilkan nama. Untuk setiap pesanan, push nama penggunanya ke `names`, sesuai urutan `orders`. Kodemu juga dijalankan dengan 1.000 pengguna dan 1.000 pesanan dan langkahnya kami hitung, jadi jangan mencari di semua pengguna lagi untuk setiap pesanan",
        cases: ["tidak ada yang memesan"],
        work: "1.000 pengguna dan 1.000 pesanan",
        hints: [
          "Untuk setiap pesanan, pertanyaannya sama: siapa yang punya id ini? Bagaimana supaya itu terjawab dalam kira-kira satu langkah?",
          "Telusuri penggunanya satu kali dan simpan setiap nama dengan id-nya sebagai key. Setelah itu, telusuri pesanannya",
          "Buat Map, dan simpan user.name dengan key user.id. Lalu untuk setiap pesanan, push hasil get untuk order.userId",
        ],
      },
      {
        title: "Cari semua nama dalam satu rentang",
        question:
          "Customer service sering butuh semua pelanggan yang namanya di antara Maa dan Mez. Cara menyimpan mana yang paling pas untuk itu?",
        options: [
          "Map dari nama ke pelanggannya",
          "Array yang diurutkan menurut nama",
          "Set berisi semua nama",
        ],
        why: "Di array yang terurut, binary search menemukan nama pertama mulai dari Maa, dan sisanya sampai Mez ada tepat setelahnya. Map dan Set cepat kalau kamu tahu nama persisnya, tapi tidak bisa memberi tahu nama apa saja yang ada di antara dua nama lain. Untuk itu semua key harus dilihat. Jadi pilih menurut pertanyaan yang paling sering kamu ajukan",
      },
    ],
  },
  "calls-itself": {
    title: "Rekursi",
    summary:
      "Menulis function yang memanggil dirinya untuk bagian masalah yang lebih kecil",
    blocks: [
      {
        title: "Rekursi: function yang memanggil dirinya",
        body: "Function bisa memanggil dirinya sendiri, dan itu namanya rekursi. Setiap panggilan mengerjakan sebagian kecil, lalu menyerahkan masalah yang lebih kecil ke panggilan berikutnya. Harus ada keadaan di mana function-nya berhenti tanpa memanggil dirinya lagi. Itu namanya base case.\n\nDi kode ini, `countdown(3)` mencetak 3 lalu memanggil `countdown(2)`. Itu mencetak 2 lalu memanggil `countdown(1)`, dan seterusnya. `countdown(0)` adalah base case: langsung return, jadi panggilannya selesai.\n\nDi gambar ini, seekor semut mau tahu ada berapa daun di sarangnya. Setiap ruangan adalah satu panggilan function yang sama: hitung daunmu sendiri, lalu tanya ruangan di belakangmu. Ruangan yang di belakangnya kosong adalah base case. Setelah itu jawabannya kembali, dan setiap semut menambahkannya ke jumlahnya sendiri.",
      },
      {
        title: "Tempat function berhenti",
        prompt:
          "`add(3)` seharusnya menghasilkan 3 + 2 + 1. Susun baris-baris function-nya. Satu baris tidak dipakai",
        extra: [
          {
            why: "`add(n)` memanggil function dengan `n` yang sama lagi, jadi `n` tidak pernah sampai 0",
          },
        ],
        hint: "Ikuti `add(3)` dari atas. Apakah tiap baris cuma memakai nilai yang sudah ada? Dan apakah `n` makin dekat ke 0 di setiap pemanggilan?",
        why: "Pemeriksaan 0 harus ada sebelum baris yang memanggil `add` lagi. Setiap pemanggilan menunggu yang berikutnya: `add(3)` menunggu `add(2)`, lalu `add(1)`, lalu `add(0)` yang menghasilkan 0 dan berhenti. Tanpa itu, pemanggilan yang menunggu menumpuk di call stack sampai penuh",
      },
      {
        title: "Hitung komentar dan semua balasannya",
        prompt:
          "Setiap komentar punya daftar `replies`. Balasan juga komentar, jadi bisa punya balasan lagi. `count` mengembalikan jumlah semuanya: komentar itu sendiri, dan semua yang ada di bawahnya. `total` mulai dari 1 untuk komentar itu sendiri. Tulis baris di dalam loop. Kalau tidak ada balasan, loop-nya tidak berputar sama sekali, jadi itu base case-nya",
        cases: ["tidak ada yang membalas", "balasannya sampai empat tingkat"],
        hints: [
          "Balasan juga komentar. Function mana yang bisa menghitung sebuah komentar beserta semua di bawahnya?",
          "Anggap saja count sudah jadi: untuk sebuah balasan, count mengembalikan angka yang benar. Angka itu kamu apakan?",
          "Tambahkan count(reply) ke total",
        ],
      },
      {
        title: "Ukur sedalam apa balasannya",
        prompt:
          "Balasan yang terlalu dalam tidak muat di HP, jadi aplikasinya perlu tahu kedalamannya. Tulis isi `depth`. Komentar tanpa balasan kedalamannya 1. Selain itu, kedalamannya 1 lebih banyak dari balasannya yang paling dalam. Kodemu juga dijalankan dengan rantai berisi 16 komentar, dan langkahnya kami hitung",
        cases: ["balasan pertama yang paling dalam"],
        work: "rantai berisi 16 komentar",
        hints: [
          "Cari tahu kedalaman setiap balasan. Dari angka-angka itu, mana yang kamu butuhkan?",
          "Simpan angka terbesar, seperti waktu mencari harga tertinggi. Dan panggil depth cuma satu kali untuk setiap balasan, karena setiap panggilan menelusuri lagi semua yang ada di bawah balasan itu",
          "Telusuri balasannya dan simpan depth(reply) di sebuah const. Kalau lebih dari deepest, itu jadi deepest yang baru. Setelah loop, return deepest + 1",
        ],
      },
      {
        title: "Rekursi untuk daftar biasa yang panjang",
        question:
          "Ada yang menjumlahkan daftar berisi 100.000 harga dengan rekursi. Function-nya mengambil harga pertama, lalu memanggil dirinya untuk sisa daftarnya. Apa masalahnya?",
        options: [
          "Terlalu banyak panggilan yang menunggu bersamaan",
          "Function-nya lupa totalnya setiap kali memanggil dirinya",
          "Tidak ada masalah, itu cuma cara lain untuk menulis loop",
        ],
        why: "Setiap panggilan menunggu sampai panggilan berikutnya selesai, jadi bisa ada 100.000 panggilan yang menunggu di call stack. Di kebanyakan browser itu tidak muat, dan programnya berhenti dengan error. Untuk daftar biasa, pakai loop. Rekursi cocok untuk data yang berisi versi kecil dari dirinya sendiri, seperti balasan yang punya balasan",
      },
    ],
  },
  merge: {
    title: "Menggabungkan dua daftar terurut",
    summary:
      "Mengubah dua daftar terurut jadi satu dengan menelusuri masing-masing satu kali",
    blocks: [
      {
        title: "Menggabungkan cukup membandingkan dua isi terdepan",
        body: "HP-mu menampilkan pesan dari dua aplikasi dalam satu daftar, diurutkan menurut waktu. Daftar dari setiap aplikasi sudah terurut. Itu bisa dimanfaatkan untuk menggabungkannya, dan cara ini namanya merge.\n\nIsi yang terkecil pasti ada di depan salah satu daftar, karena semua yang di belakangnya lebih besar. Jadi cukup bandingkan dua isi terdepan, pindahkan yang lebih kecil ke hasilnya, lalu bandingkan lagi. Kalau satu daftar sudah habis, sisa daftar satunya tinggal menyusul apa adanya.\n\nSetiap perbandingan menempatkan satu isi di posisinya. Jadi kalau isi kedua daftar totalnya n, butuh sekitar n langkah: O(n). Di gambar ini, dua barisan semut adalah daftarnya, dan ruangan di balik pintu adalah hasilnya.",
      },
      {
        title: "Pindahkan yang lebih kecil ke hasil",
        prompt:
          "`i` adalah slot isi pertama di `a` yang belum masuk ke hasil, dan `j` sama untuk `b`. Tulis yang terjadi dalam satu putaran: push yang lebih kecil dari dua isi itu ke `out`, dan cuma daftar itu yang maju ke slot berikutnya. Kalau keduanya sama, ambil yang mana saja. Loop-nya selesai begitu salah satu daftar habis, jadi 4 dan 9 belum masuk. Itu untuk soal berikutnya",
        cases: [
          "semua angka di b lebih kecil",
          "ada angka yang sama di keduanya",
        ],
        hints: [
          "Yang dibandingkan adalah a[i] dan b[j]",
          "Setelah sebuah isi di-push, slot daftarnya bertambah 1. Slot daftar satunya tetap, karena isinya masih menunggu",
          "Kalau a[i] <= b[j], push a[i] dan tambah i dengan 1. Kalau tidak, push b[j] dan tambah j dengan 1",
        ],
      },
      {
        title: "Tambahkan sisa daftar yang satunya",
        prompt:
          "Setelah loop itu, satu daftar sudah habis dan yang lain masih ada isinya, seperti 4 dan 9. Sisanya sudah terurut, dan tidak ada isi di hasil yang lebih besar dari itu. Push semuanya ke `out`. Yang masih bersisa bisa daftar yang mana saja. Jangan mengurutkan apa pun",
        cases: ["salah satu daftar kosong dari awal", "angkanya 9 dan 10"],
        hints: [
          "Sudah tidak ada yang perlu dibandingkan. Isinya tinggal di-push satu per satu",
          "Kamu tidak tahu daftar mana yang masih bersisa. Tapi loop untuk daftar yang sudah habis tidak berputar sama sekali, jadi kamu bisa menulis satu loop untuk masing-masing",
          "Selama i < a.length, push a[i] dan tambah i dengan 1. Lalu lakukan hal yang sama dengan j dan b",
        ],
      },
      {
        title: "Menggabungkan atau mengurutkan 40 pesan",
        question:
          "Rekan setimmu memasukkan kedua daftar ke satu array lalu mengurutkannya. Itu cuma satu baris kode. Setiap daftar berisi sekitar 20 pesan. Apa pendapatmu?",
        options: [
          "Itu tidak akan jalan, karena daftarnya harus digabungkan dulu",
          "Ganti, karena mengurutkan butuh lebih banyak langkah daripada menggabungkan",
          "Tidak masalah, karena daftarnya pendek",
        ],
        why: "Memang benar menggabungkan butuh lebih sedikit langkah. Tapi untuk 40 pesan keduanya selesai begitu cepat sampai tidak terasa bedanya, dan satu baris lebih gampang dibaca daripada dua puluh. Menggabungkan baru berguna untuk daftar yang panjang sekali, untuk daftar yang tidak muat di memori, dan sebagai bagian dari mengurutkan, yaitu pelajaran berikutnya",
      },
      {
        title: "Cari file yang baru di server",
        prompt:
          "Sebuah HP mau tahu file mana yang baru di server. `old` berisi nomor file di HP, `now` nomor file di server, dan keduanya terurut.\n\nPush setiap nomor yang cuma ada di `now` ke `added`. Di HP juga bisa ada file yang sudah tidak ada di server, dan itu tidak perlu dimasukkan. Tulis yang terjadi dalam satu putaran, tanpa Set atau salinan lain dari daftarnya. Kodemu juga dijalankan dengan 1.000 file di setiap sisi, dan langkahnya kami hitung",
        cases: ["HP-nya belum punya file", "ada file yang dihapus di server"],
        work: "1.000 file di setiap sisi",
        hints: [
          "Bandingkan old[i] dengan now[j]. Ada tiga kemungkinan: nomornya sama, server punya file baru, atau server sudah menghapus satu file",
          "Kalau now[j] lebih kecil dari old[i], file itu tidak ada di HP, karena semua yang setelah old[i] lebih besar lagi. Dan kalau old sudah habis, semua sisa di now itu baru",
          "Kalau i sama dengan old.length atau now[j] < old[i], push now[j] dan tambah j dengan 1. Kalau keduanya sama, tambah i dan j dengan 1. Selain itu, tambah i saja dengan 1",
        ],
      },
    ],
  },
  "sort-cost": {
    title: "Biaya mengurutkan",
    summary:
      "Mengurutkan daftar dengan merge sort, dan menentukan kapan tidak perlu mengurutkan",
    blocks: [
      {
        title: "Merge sort butuh n × log n langkah",
        body: "Merge sort adalah cara mengurutkan daftar yang isinya cuma menggabungkan. Daftar yang isinya satu pasti sudah terurut. Jadi mulai dengan setiap isi sebagai daftar sendiri. Gabungkan dua-dua, lalu gabungkan pasangannya jadi empat, dan terus begitu sampai jadi satu daftar.\n\nSetiap putaran memindahkan semua n isi satu kali. Lalu putarannya ada berapa? Sebanyak n bisa dibagi dua, yaitu log n. Jadi totalnya sekitar n × log n langkah, dan Big O-nya O(n log n). Untuk 1.000 data, itu sekitar 1.000 × 10 = 10.000 langkah.\n\nDi gambar ini, setiap kendi adalah satu isi, setiap ruangan adalah satu daftar yang terurut, dan setiap turun satu lantai adalah satu putaran penggabungan.",
      },
      {
        title: "Tulis merge sort dengan rekursi",
        prompt:
          "`merge` adalah function dari pelajaran sebelumnya: dua daftar terurut dijadikan satu daftar terurut. `mergeSort` mengembalikan versi terurut dari `list`. Base case-nya sudah ada, untuk daftar yang isinya 0 atau 1. `slice` menyalin sebagian array, jadi `left` adalah paruh pertama daftarnya dan `right` paruh keduanya. Keduanya belum terurut. Lengkapi function-nya: urutkan kedua paruh itu, lalu kembalikan sebagai satu daftar yang terurut",
        cases: [
          "daftarnya sudah terurut",
          "ada angka yang sama",
          "ada angka 10",
        ],
        needs:
          "Hasilnya terurut, tapi kamu tidak memakai rekursi. Biarkan mergeSort mengurutkan kedua paruhnya",
        hints: [
          "merge cuma bisa dipakai kalau kedua daftarnya sudah terurut, sedangkan left dan right belum",
          "Kamu butuh function yang bisa mengurutkan daftar. Function itu sedang kamu tulis sekarang, dan berhenti di daftar yang isinya satu",
          "Return merge dari mergeSort(left) dan mergeSort(right)",
        ],
      },
      {
        title: "JavaScript punya method sort",
        body: 'Di kode sungguhan kamu pakai `sort`, yang dimiliki setiap array. Langkahnya juga sekitar n × log n. `sort` mengubah array itu sendiri, bukan membuat yang baru.\n\nKamu harus memberi tahu `sort` cara membandingkan dua isi, karena tanpa itu semuanya dibandingkan sebagai teks. Teks dibandingkan karakter demi karakter, dan 1 ada sebelum 9, jadi "10" ada sebelum "9". Itu hasil pertama di kode di bawah.\n\nCaranya dengan function yang menerima dua isi, `a` dan `b`. Kalau hasilnya di bawah 0, `a` duluan. Kalau di atas 0, `b` duluan. `(a, b) => a - b` adalah cara singkat menulis function yang mengembalikan `a - b`. Untuk 1 dan 9 hasilnya -8, jadi 1 duluan.',
      },
      {
        title: "Urutkan produk menurut harga",
        prompt:
          "Urutkan `products` menurut `price`, supaya produk termurah ada di depan dan yang termahal di belakang",
        cases: ["ada harga di bawah 1"],
        hints: [
          "sort perlu tahu mana yang duluan dari dua produk, jadi beri function yang membandingkannya",
          "Function-mu menerima dua produk utuh, bukan dua harga. Dan yang dikembalikan harus angka, bukan true atau false",
          "Panggil products.sort dengan function yang menerima a dan b lalu mengembalikan a.price - b.price",
        ],
      },
      {
        title: "Cari harga termurah saja",
        question:
          "Ada yang mau tahu harga termurah dari sejuta harga. Daftarnya diurutkan dulu, lalu diambil yang pertama. Cara apa yang lebih baik?",
        options: [
          "Telusuri harganya satu kali, dan ingat yang termurah sejauh ini",
          "Pakai binary search, yang cuma butuh sekitar 20 langkah",
          "Tidak ada, karena urutannya dibutuhkan untuk tahu yang termurah",
        ],
        why: "Menelusuri daftarnya satu kali butuh sejuta langkah. Mengurutkan butuh sekitar 1.000.000 × 20 = 20 juta, karena semua harga ditempatkan sesuai urutan, padahal kamu cuma butuh satu. Binary search cuma bisa dipakai di daftar yang terurut, jadi ujung-ujungnya harus diurutkan dulu",
      },
    ],
  },
  trees: {
    title: "Tree",
    summary: "Mengolah data yang semua isinya punya satu induk, seperti folder",
    blocks: [
      {
        title: "Di tree, semuanya punya satu induk",
        body: "Folder bisa berisi folder lain, dan komentar bisa punya balasan yang juga punya balasan. Data seperti itu namanya tree, atau pohon. Yang paling atas namanya root. Yang lain masing-masing punya tepat satu induk (parent), yaitu tempatnya berada. Isi di dalamnya adalah anak-anaknya (children).\n\nDi kode ini, `disk` adalah root, dan anak-anaknya ada di array `folders`. `disk.folders[0]` adalah anak pertamanya, music. Bentuk anak itu sama dengan induknya: ada nama, ukuran, dan array berisi folder. Array itu kosong kalau di dalamnya tidak ada folder.\n\nKarena bentuk setiap bagian sama dengan keseluruhannya, rekursi cocok di sini. Tulis function yang mengurus satu folder, lalu biarkan function itu memanggil dirinya untuk setiap anak. Folder yang kosong adalah base case-nya.",
      },
      {
        title: "Cari jalur ke sebuah folder",
        prompt:
          "`find` mengembalikan jalur dari `folder` ke folder yang bernama `name`, seperti `disk/photos/beach`. Kalau tidak ada, function-nya selesai tanpa `return`, dan hasilnya `undefined`. Baris pertama sudah mengecek folder itu sendiri. Tulis yang terjadi untuk setiap `child`: cari `name` di dalamnya, dan kalau ada, kembalikan seluruh jalurnya",
        cases: ["foldernya langsung ada di dalam root"],
        hints: [
          "Function mana yang bisa mencari nama di child dan di semua yang ada di bawahnya?",
          "Untuk child, function itu mengembalikan sisa jalurnya, atau undefined kalau namanya tidak ada. Kalau kamu dapat jalurnya, apa yang masih harus ditaruh di depannya?",
          "Simpan find(child, name) di sebuah const. Kalau bukan undefined, return folder.name, lalu garis miring, lalu const itu",
        ],
      },
      {
        title: "Telusuri tree dengan stack sendiri",
        prompt:
          "Tree juga bisa ditelusuri tanpa rekursi, kalau kamu menyimpan stack berisi folder yang belum dikerjakan. Di sini itu `todo`, yang awalnya cuma berisi `disk`. Setiap putaran mengambil satu `folder`. Tulis yang terjadi untuk folder itu: tambahkan `size`-nya ke `total`, dan masukkan folder-folder di dalamnya ke stack",
        cases: ["disk-nya tidak punya folder"],
        hints: [
          "Ada dua hal yang harus dilakukan: hitung folder ini, dan pastikan folder di dalamnya juga dapat giliran",
          "Loop-nya jalan terus selama todo masih ada isinya. Bagaimana folder-folder di dalam folder ini bisa masuk ke todo?",
          "Tambahkan folder.size ke total. Lalu telusuri folder.folders dan push setiap folder ke todo",
        ],
      },
      {
        title: "Di mana rekursi menyimpan stack-nya",
        question:
          "Di soal sebelumnya, kamu menyimpan folder yang belum dikerjakan di `todo`. Kalau kamu memakai rekursi, itu disimpan di mana?",
        options: [
          "Tidak disimpan, karena rekursi tidak butuh stack",
          "Di array berisi folder, yang makin lama makin pendek",
          "Di call stack, yang diurus JavaScript untukmu",
        ],
        why: "Setiap panggilan yang belum selesai menunggu di call stack, dan masih tahu anak mana yang belum dikerjakan. Jadi kedua cara itu butuh stack. Rekursi sering lebih gampang dibaca. Stack buatanmu sendiri itu array, yang bisa menampung jauh lebih banyak daripada call stack, jadi lebih aman untuk tree yang sangat dalam",
      },
      {
        title: "Hitung tingkat sampai ke satu barang",
        question:
          "Di sebuah tree, setiap kotak berisi 10 kotak yang lebih kecil, dan setiap kotak paling bawah berisi satu barang. Barangnya ada sejuta. Dari root, berapa tingkat kamu turun untuk sampai ke salah satunya?",
        options: ["6", "100.000", "20"],
        why: "Setiap tingkat punya kotak 10 kali lebih banyak dari tingkat di atasnya: 10, 100, 1.000, 10.000, 100.000, dan 1.000.000 di tingkat 6. Kalau setiap kotak memberi tahu isinya, kamu cukup memilih satu dari 10 kotak sebanyak 6 kali, tanpa memeriksa sejuta barang. Index di database menemukan satu baris dengan cara yang mirip",
      },
    ],
  },
  graphs: {
    title: "Graph",
    summary:
      "Menyimpan hal-hal yang saling terhubung, dan menelusurinya tanpa berputar-putar",
    blocks: [
      {
        title: "Graph itu kumpulan hal yang terhubung",
        body: 'Contohnya pertemanan di sebuah aplikasi, atau halaman web yang saling menautkan. Tidak ada yang paling atas, dan satu halaman bisa ditautkan dari banyak halaman lain. Data seperti itu namanya graph. Isinya disebut node, dan hubungannya disebut edge. Tree juga graph, tapi lebih ketat, karena semuanya cuma punya satu induk.\n\nGraph bisa disimpan di `Map`, dengan daftar tetangga untuk setiap node. Di kode ini, setiap orang adalah node dan setiap pertemanan adalah edge. `friends.get("ana")` memberikan array berisi teman-teman ana, jadi panjangnya 2.\n\nDi graph kamu bisa kembali ke tempat semula: dari ana ke budi, dan dari budi ke ana lagi. Jadi waktu menelusuri graph, ingat node mana yang sudah kamu datangi.',
      },
      {
        title: "Tentukan datanya tree atau graph",
        question:
          "Tree juga termasuk graph, jadi pilih nama yang paling tepat. Mana yang tree, dan mana yang cuma graph?",
        groups: ["Tree", "Graph"],
        items: [
          {
            text: "File dan folder di laptopmu",
            why: "Setiap file ada di tepat satu folder, dan ada satu folder yang paling atas",
          },
          {
            text: "Halaman di sebuah situs yang saling menautkan",
            why: "Banyak halaman bisa menautkan ke halaman yang sama, dan tautannya bisa membawamu kembali ke awal",
          },
          {
            text: "Turnamen di mana pemenang dua pertandingan bertemu di pertandingan berikutnya, sampai final",
            why: "Setiap pertandingan mengarah ke tepat satu pertandingan berikutnya, dan semuanya berakhir di final",
          },
          {
            text: "Paket kode yang butuh paket lain, dan dua di antaranya butuh paket yang sama",
            why: "Dua paket menunjuk ke paket yang sama, jadi jalan ke sana lebih dari satu",
          },
          {
            text: "Sebuah keluarga, di mana setiap orang terhubung ke ibu dan ayahnya",
            why: "Setiap orang punya dua orang tua, jadi jalan ke atasnya tidak cuma satu",
          },
          {
            text: "Menu waktu kamu menelepon bank: tekan 1, lalu 3, lalu 2",
            why: "Semua orang mulai dari tempat yang sama, dan cuma ada satu jalan ke setiap pertanyaan",
          },
        ],
        hint: "Apa semuanya punya tepat satu induk, atau ada yang bisa dicapai lewat lebih dari satu jalan?",
      },
      {
        title: "Buat graph dari pasangan nama",
        prompt:
          "Sebuah aplikasi menyimpan setiap pertemanan sebagai satu pasangan nama, `a` dan `b`. Isi `friends`, yang sudah punya array kosong untuk setiap orang: array setiap orang harus berisi nama teman-temannya. Pertemanan berlaku dua arah, jadi kalau ana teman budi, budi juga teman ana",
        cases: ["yang dicari cici"],
        hints: [
          "Satu pasangan berarti teman baru untuk dua orang, jadi ada dua array yang berubah",
          "friends.get(pair.a) adalah array milik orang a. Nama siapa yang harus masuk ke situ? Lalu array mana lagi yang harus berubah?",
          "Untuk setiap pasangan, push pair.b ke array milik pair.a, dan pair.a ke array milik pair.b",
        ],
      },
      {
        title: "Hitung semua yang mendengar rahasianya",
        prompt:
          "Seseorang menceritakan rahasia ke semua temannya, dan setiap orang yang mendengarnya bercerita ke semua temannya juga. `spread` mengembalikan berapa orang yang akhirnya tahu, termasuk orang pertama. `heard` adalah Set berisi semua yang sudah tahu, dan `todo` adalah stack berisi orang yang belum bercerita. Tulis yang terjadi untuk setiap `friend`. Setiap orang mendengar dan bercerita cuma satu kali",
        cases: ["orangnya tidak punya teman"],
        hints: [
          "Ana bercerita ke budi, dan budi bercerita ke semua temannya. Ana salah satunya, tapi ana sudah tahu. Jadi apa yang harus terjadi?",
          "Cek heard dulu. Orang yang sudah ada di situ sudah bercerita, atau sedang menunggu di todo",
          "Kalau heard belum punya friend, tambahkan friend ke heard dan push ke todo",
        ],
      },
      {
        title: "Mengikuti link tanpa mengingat halaman",
        question:
          "Sebuah program mengikuti link dari halaman ke halaman, tapi tidak mengingat halaman mana yang sudah dibuka. Beranda punya link ke toko, dan toko punya link kembali ke beranda. Apa yang terjadi?",
        options: [
          "Keduanya dibuka satu kali, lalu berhenti karena tidak ada yang baru",
          "Tokonya tidak pernah dibuka, karena berandanya belum selesai",
          "Program itu bolak-balik di antara keduanya dan tidak pernah berhenti",
        ],
        why: "Program itu tidak tahu kalau beranda sudah pernah dibuka, jadi beranda dibuka lagi, lalu toko, lalu beranda, tanpa akhir. Di tree itu tidak bisa terjadi, karena turun ke bawah tidak pernah membawamu kembali. Di graph bisa, jadi simpan Set berisi node yang sudah didatangi",
      },
    ],
  },
  "ring-by-ring": {
    title: "Mencari dengan breadth-first search",
    summary: "Menemukan jalan dengan langkah paling sedikit di sebuah graph",
    blocks: [
      {
        title: "Breadth-first search mendatangi yang terdekat dulu",
        body: "Kamu mau mencari jalan keluar dari sarang semut yang melewati paling sedikit ruangan. Sarang itu sebuah graph: ruangannya node, dan terowongannya edge.\n\nBreadth-first search, atau BFS, mendatangi semua ruangan yang jaraknya 1 langkah dulu, lalu semua yang jaraknya 2 langkah, dan seterusnya. Urutan itu diatur oleh queue. Waktu sebuah ruangan dapat giliran, tetangganya masuk ke belakang antrean. Jadi semua ruangan dengan jarak 1 dapat giliran sebelum yang jaraknya 2.\n\nSetiap ruangan diberi angka waktu pertama kali dicapai, dan yang lebih dekat selalu duluan. Jadi angka itu adalah jarak terpendeknya. Di gambar ini, angkanya adalah jarak itu, dan garis merah di akhir adalah jalan keluar terpendek.",
      },
      {
        title: "Hitung langkah di antara dua orang",
        prompt:
          "`distance` mengembalikan berapa pertemanan yang harus dilewati dari `start` sampai `goal`. `steps` adalah Map: key-nya nama, dan value-nya jarak orang itu dari `start`. `line` adalah queue-nya, dan `name` adalah orang yang sedang dapat giliran. Tulis yang terjadi untuk setiap `friend`: yang belum ada di `steps` diberi jarak lalu masuk ke antrean. Jaraknya 1 lebih banyak dari jarak `name`",
        cases: [
          "start dan goal-nya orang yang sama",
          "kedua orangnya tidak terhubung",
          "ada jalan yang panjang dan ada yang pendek",
        ],
        hints: [
          "Ini mirip menghitung siapa yang mendengar rahasia, cuma sekarang kamu juga menyimpan sejauh apa rahasianya berjalan",
          "Orang yang sudah punya jarak berarti sudah dicapai lebih dulu, jadi biarkan saja. Untuk yang baru, cari tahu dulu jarak milik name",
          "Kalau steps belum punya friend, simpan steps.get(name) + 1 untuk friend, lalu push friend ke line",
        ],
      },
      {
        title: "Mencari dengan stack, bukan queue",
        question:
          "Ada yang mengganti queue dengan stack, jadi giliran berikutnya selalu untuk orang yang paling baru masuk. Kode yang lain tetap sama. Apa yang jadi salah?",
        options: [
          "Ada orang yang bisa dapat jarak terlalu besar",
          "Tidak ada, karena semua teman dari semua teman tetap dapat giliran",
          "Pencariannya tidak pernah berhenti, karena stack-nya tidak pernah kosong",
        ],
        why: "Dengan stack, pencariannya lanjut dari orang yang terakhir ditemukan, sementara yang lain menunggu. Jadi seseorang bisa dicapai lewat jalan memutar duluan, dan jarak yang lebih panjang itulah yang disimpan. Cuma teman langsung dari start yang selalu dapat 1. Semua orang tetap tercapai, jadi stack boleh dipakai kalau kamu cuma mau tahu siapa saja yang terhubung",
      },
      {
        title: "Cari jalan mundur dari tujuan",
        prompt:
          "Sekarang kamu mau jalannya, bukan cuma panjangnya. Selama pencarian, `cameFrom` menyimpan untuk setiap orang siapa yang pertama menemukannya. Ana adalah titik awalnya, jadi nilainya `null`, yang artinya tidak ada siapa-siapa sebelum dia. Tulis loop-nya: mulai dari `goal`, push setiap nama ke `way`, dan mundur sampai titik awalnya juga sudah masuk. Hasilnya nama dari tujuan ke titik awal, dan `way.reverse()` membalik urutannya",
        cases: [
          "jalannya cuma satu langkah",
          "tujuannya sama dengan titik awal",
        ],
        hints: [
          "Kamu tidak tahu harus mundur berapa langkah, cuma tahu kapan harus berhenti. Loop mana yang cocok untuk itu?",
          "cameFrom.get(here) adalah orang sebelum here. Simpan dulu posisimu sekarang, baru pindah ke orang itu",
          "Selama here bukan null: push here ke way, lalu ubah here jadi cameFrom.get(here)",
        ],
      },
      {
        title: "Breadth-first search di peta jalan",
        question:
          "Kamu memakai breadth-first search di peta jalan, dengan kota sebagai node dan jalan sebagai edge. Satu rute melewati 2 kota dan panjangnya 200 km. Rute lain melewati 5 kota dan panjangnya 60 km. Mana yang ditemukan?",
        options: [
          "Yang 60 km, karena itu yang terpendek",
          "Yang melewati 2 kota",
          "Dua-duanya, karena tujuannya sama",
        ],
        why: "BFS menghitung setiap edge sebagai satu langkah, entah jalannya 5 km atau 100 km. Jadi yang ditemukan adalah rute dengan jalan paling sedikit, yaitu yang melewati 2 kota. Itu pas untuk pertemanan dan ruangan, tapi tidak untuk jalan. Di level Lanjutan ada pencarian yang menjumlahkan panjangnya",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Peta museum",
    summary:
      "Tunjukkan ke pengunjung museum jalan yang melewati paling sedikit ruangan",
    blocks: [
      {
        title: "Pengunjung tersesat di museum",
        body: "Sebuah museum di istana tua punya 60 ruangan, dan pengunjungnya sering tersesat. Ana membuat peta untuk HP mereka, tapi yang dia punya cuma daftar pintu. Untuk setiap pintu, tertulis dua ruangan yang dihubungkannya.\n\nAplikasinya butuh dua hal. Pertama, menunjukkan jalan ke ruangan mana pun lewat sesedikit mungkin ruangan. Kedua, menampilkan daftar sayap istana, mulai dari yang koleksinya paling banyak. Di checkpoint ini kamu menulis keduanya, satu function setiap kali. Di akhir, kamu menjelaskan ke rekan setim kenapa perubahan yang dia buat membuat orang jalan memutar.",
      },
      {
        title: "Ubah daftar pintu jadi peta ruangan",
        prompt:
          "Tulis isi `roomsNextTo`. Function ini menerima daftar pintu, dan setiap pintu menghubungkan ruangan `a` dan ruangan `b`. Isi `next`: key-nya ruangan, dan value-nya array berisi ruangan di sebelahnya, sesuai urutan pintunya. Pintu bisa dilewati dari dua arah. `next` awalnya kosong, jadi belum ada ruangan yang punya array",
        cases: ["tiga ruangan terhubung melingkar"],
        hints: [
          "Satu pintu mengubah array milik dua ruangan",
          "Sebelum bisa push ke array sebuah ruangan, array itu harus ada dulu. Itu berlaku untuk ruangan di kedua sisi pintunya",
          "Untuk setiap pintu: kalau next belum punya a atau b, simpan array kosong untuk itu. Lalu push b ke array milik a, dan a ke array milik b",
        ],
      },
      {
        title: "Cari semua ruangan dari titik awal",
        prompt:
          "Lengkapi `search`, supaya menemukan jalan dengan ruangan paling sedikit dari `start` ke setiap ruangan. `next` adalah Map dari soal sebelumnya. Di `cameFrom`, key-nya ruangan, dan value-nya ruangan asal waktu kamu pertama kali mencapainya. Untuk titik awal, value-nya `null`. `line` adalah queue-nya. Tulis yang terjadi waktu `room` dapat giliran",
        cases: ["ada satu ruangan tanpa pintu"],
        hints: [
          "Waktu sebuah ruangan dapat giliran, lihat semua ruangan yang bisa kamu datangi dari situ",
          "Sebagian ruangan itu sudah pernah kamu capai, dan value-nya di cameFrom harus tetap. Bagaimana cameFrom bisa memberi tahu yang mana?",
          "Telusuri next.get(room). Kalau cameFrom belum punya ruangan itu, simpan room sebagai value-nya, lalu push ruangan itu ke line",
        ],
      },
      {
        title: "Tunjukkan jalan ke sebuah ruangan",
        prompt:
          "Tulis isi `wayTo`. Function ini menerima `cameFrom` hasil pencarianmu, dan mengembalikan array berisi ruangan yang dilewati, dari titik awal sampai `goal`, termasuk keduanya. Titik awal adalah ruangan yang value-nya `null`. Kalau pencariannya tidak pernah mencapai `goal`, kembalikan `no way`",
        cases: ["tujuannya sama dengan titik awal", "titik awalnya gerbang"],
        hints: [
          "Kamu cuma bisa mundur dari goal, satu ruangan setiap kali. Cek dulu apakah goal memang ada di cameFrom",
          "Terus mundur sampai here jadi null. Setelah itu urutan ruangannya terbalik, dan array punya method untuk itu",
          "Kalau cameFrom tidak punya goal, return no way. Selama here bukan null: push here, lalu ubah here jadi cameFrom.get(here). Return way.reverse()",
        ],
      },
      {
        title: "Hitung semua koleksi di satu sayap",
        prompt:
          "Satu sayap berisi ruangan, ruangan berisi lemari, dan lemari bisa berisi kotak. Masing-masing punya jumlah `objects` sendiri, dan array bernama `inside` berisi yang ada di dalamnya. Tulis isi `countAll`: kembalikan jumlah koleksi di `place` beserta semua yang ada di dalamnya, sedalam apa pun",
        cases: [
          "di dalamnya tidak ada apa-apa",
          "dalamnya sampai empat tingkat",
        ],
        hints: [
          "Bentuk setiap bagian sama dengan keseluruhannya: jumlah koleksi, dan array berisi bagian-bagian lagi",
          "Kamu tidak perlu tahu sedalam apa. Function mana yang bisa menghitung satu bagian beserta semua isinya?",
          "Mulai total dari place.objects. Untuk setiap bagian di place.inside, tambahkan countAll(part). Return totalnya",
        ],
      },
      {
        title: "Taruh sayap yang paling penuh di depan",
        prompt:
          "Layar pertama aplikasi ini menampilkan daftar sayap. Urutkan `wings`, supaya sayap dengan koleksi paling banyak ada di depan dan yang paling sedikit di belakang. Semua yang ada di dalam sayapnya ikut dihitung. `countAll` dari soal sebelumnya sudah tersedia",
        cases: ["sebagian besar koleksinya ada jauh di dalam"],
        hints: [
          "sort butuh function yang membandingkan dua sayap dan memberi tahu mana yang duluan",
          "Function-mu menerima dua sayap utuh. Angka apa yang kamu butuhkan dari masing-masing? Dan kali ini angka terbesar harus duluan",
          "Panggil wings.sort dengan function yang menerima a dan b lalu mengembalikan countAll(b) - countAll(a)",
        ],
      },
      {
        title: "Jelaskan kenapa pengunjung jalan memutar",
        question:
          "Pencarianmu mengambil ruangan berikutnya dari depan queue pakai `shift`. Rekan setimmu membaca kalau `shift` itu lambat, lalu menggantinya dengan `pop`, yang mengambil ruangan dari belakang. Semua pengunjung tetap sampai ke kafe, tapi ada yang harus mengelilingi setengah istana. Jelaskan apa yang terjadi sekarang, dan apa yang seharusnya dilakukan rekan setimmu.",
        sample:
          "Dengan pop, queue-nya berubah jadi stack. Pencariannya selalu lanjut dari ruangan yang terakhir ditemukan, jadi satu jalan diikuti sampai ujung sementara ruangan lain masih menunggu. Semua ruangan memang tercapai, tapi yang disimpan adalah jalan pertama yang ditemukan, dan itu bisa memutar lewat setengah istana. Di sini kamu butuh queue, di mana ruangan yang paling lama menunggu dapat giliran duluan. Dengan begitu kamu mendatangi semua ruangan yang jaraknya 1 langkah, lalu semua yang jaraknya 2 langkah, dan seterusnya. Jadi jalan pertama yang ditemukan ke sebuah ruangan adalah yang melewati paling sedikit ruangan. Ambil lagi ruangan berikutnya dari depan. Istana ini cuma punya 60 ruangan, jadi geseran karena shift tidak akan terasa. Kalau nanti antreannya benar-benar panjang, biarkan ruangannya di array dan simpan slot ruangan berikutnya di variabel.",
      },
    ],
  },
}
