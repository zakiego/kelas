import type { LessonTexts } from "@/lessons/all"
import type { intermediate as english } from "@/lessons/paths/algorithms-intermediate"

type Slug = (typeof english)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["algorithms"]["lessons"],
  Slug
> = {
  "last-in-first-out": {
    title: "Masuk terakhir, keluar pertama",
    summary: "Batalkan yang terakhir duluan, pakai stack",
    blocks: [
      {
        title: "Tumpukan piring",
        body: "Undo membatalkan hal terakhir yang kamu lakukan, bukan yang pertama. Jadi editor menyimpan perubahanmu seperti tumpukan piring: yang baru ditaruh di atas, dan yang diambil selalu yang paling atas. Itu namanya stack. Array sudah bisa jadi stack. `push` menaruh di atas, `pop` mengambilnya dan memberikannya ke kamu. Keduanya satu langkah, setinggi apa pun tumpukannya.",
      },
      {
        title: "Undo",
        prompt:
          "Sebelum tiap perubahan, editor menyimpan teks lama ke `history` pakai push. Tulis isi `undo`: ambil teks terakhir dan kembalikan. Kalau sudah tidak ada yang bisa dibatalkan, kembalikan `text` apa adanya",
        cases: ["tidak ada yang bisa dibatalkan", "teks lamanya kosong"],
        hints: [
          "Ada dua keadaan: masih ada isi di tumpukan, atau sudah kosong",
          "Lihat dulu sebelum mengambil: berapa panjang history? Dan pop memberimu yang dia ambil",
          "Kalau history.length sama dengan 0, kembalikan teks yang masuk. Setelah itu, return history.pop()",
        ],
      },
      {
        title: "Kembali, lalu lanjut",
        question:
          "Browser menyimpan halaman yang sudah kamu lewati di tumpukan. Kamu dari beranda ke sepatu lalu ke keranjang. Kamu tekan kembali satu kali, buka promo, lalu tekan kembali lagi. Kamu ada di mana?",
        options: ["Keranjang", "Sepatu", "Beranda"],
        why: "Tombol kembali membawamu dari keranjang ke sepatu, dan keranjang hilang dari tumpukan. Waktu promo dibuka, sepatu ditaruh di atas, jadi tombol kembali membawamu ke sepatu lagi",
      },
      {
        title: "Yang masih terbuka",
        body: "Editor menandai kurung yang lupa kamu tutup. Caranya juga pakai tumpukan. Tiap kurung buka ditaruh di atas. Kurung tutup harus cocok dengan yang paling atas, karena yang terakhir dibuka harus ditutup duluan. Di akhir tidak boleh ada yang tersisa.",
      },
      {
        title: "Tertutup atau tidak",
        prompt:
          "`closes` memberi tahu apakah semua kurung di sepotong kode ditutup dengan urutan yang benar. Loop bisa menelusuri teks huruf demi huruf. Tulis yang terjadi waktu ketemu kurung tutup: ambil yang paling atas dari tumpukan, dan kembalikan `false` kalau itu bukan `partner` dari kurung ini",
        cases: [
          "ada yang tidak pernah ditutup",
          "diawali kurung tutup",
          "kurung bulat ditutup waktu kurung siku masih terbuka",
          "ada dua pasang yang bersebelahan",
        ],
        hints: [
          "Waktu ketemu kurung tutup, cuma satu hal yang penting: mana yang terakhir dibuka?",
          "pop memberimu yang paling atas, atau undefined kalau tumpukannya kosong. Yang kamu butuhkan itu partner(sign)",
          "Simpan pile.pop() di sebuah const. Kalau tidak sama dengan partner(sign), return false",
        ],
      },
      {
        title: "Cuma dihitung",
        question:
          "Ada yang tidak memakai tumpukan dan cuma menghitung: jumlah ( sama dengan ), dan jumlah [ sama dengan ]. Teks mana yang lolos, padahal salah?",
        options: ["((a)", "([a)]", "[a]]"],
        why: "Masing-masing ada satu, jadi hitungannya pas. Tapi kurung bulatnya ditutup waktu kurung siku di dalamnya masih terbuka. Untuk tahu itu kamu harus tahu urutannya, dan tumpukan menyimpannya",
      },
    ],
  },
  "first-in-first-out": {
    title: "Masuk pertama, keluar pertama",
    summary: "Layani sesuai giliran pakai queue, tanpa geser-geseran",
    blocks: [
      {
        title: "Giliran siapa",
        body: "Dapur memasak pesanan sesuai urutan datangnya: masuk pertama, keluar pertama. Itu namanya queue, alias antrean. `push` menambah satu di belakang. `shift` mengambil yang paling depan, tapi semua yang di belakangnya jadi maju satu tempat. Dengan 5 pesanan itu bukan apa-apa. Dengan 100.000, geserannya panjang, untuk tiap pesanan. Jadi biarkan mereka berdiri, dan ingat saja sekarang giliran siapa.",
      },
      {
        title: "Tidak perlu ada yang geser",
        prompt:
          "`line` tetap apa adanya, dan `turn` itu slot pesanan berikutnya. Tulis isi `serve`: kembalikan pesanan itu dan maju ke slot berikutnya, atau kembalikan `nobody` kalau semua sudah dapat giliran. Kami menghitung langkahnya untuk 1.000 pesanan",
        cases: ["belum ada yang memesan"],
        work: "1.000 pesanan",
        hints: [
          "Tidak ada yang keluar dari array. Jadi apa yang berubah waktu satu pesanan selesai?",
          "Baca pesanan di slot turn sebelum maju, atau ada yang terlewat. Lalu kapan semuanya sudah habis?",
          "Kalau turn sama dengan line.length, return nobody. Simpan line[turn] di sebuah const, tambah turn dengan 1, lalu return const tadi",
        ],
      },
      {
        title: "Mana yang duluan",
        question: "Bentuk mana yang cocok untuk masing-masing?",
        groups: ["Stack", "Queue"],
        items: [
          {
            text: "Lima orang mengirim dokumen ke printer kantor, dan semuanya mau menunggu dengan adil",
            why: "Yang datang duluan dilayani duluan",
          },
          {
            text: "Kamu menekan tombol kembali untuk melihat halaman sebelum yang ini",
            why: "Halaman yang terakhir kamu tinggalkan justru yang pertama kamu mau",
          },
          {
            text: "Pesan menunggu HP yang sedang mati, dan harus sampai sesuai urutan dikirim",
            why: "Pesan paling lama harus keluar duluan, atau obrolannya jadi tidak nyambung",
          },
          {
            text: "Sebuah function memanggil function lain, yang memanggil lagi. Tiap function menunggu yang dia panggil selesai",
            why: "Yang terakhir dipanggil selesai duluan. Baru yang menunggunya bisa lanjut",
          },
          {
            text: "Jendela terbuka di atas jendela lain, dan Escape menutupnya satu per satu",
            why: "Jendela terbaru ada di atas, dan harus ditutup dulu sebelum kamu sampai ke yang lama",
          },
          {
            text: "Situs video membuat versi kecil dari tiap unggahan, satu video demi satu video",
            why: "Jangan sampai ada yang menunggu selamanya karena unggahan baru terus datang",
          },
        ],
        hint: "Mana yang keluar duluan: yang paling lama menunggu, atau yang paling baru?",
      },
      {
        title: "Yang terbaru duluan",
        question:
          "Layanan bantuan selalu membalas pesan terbaru duluan. Waktu sepi tidak ada masalah. Waktu ramai apa yang terjadi?",
        options: [
          "Semua menunggu sedikit lebih lama, tapi adil",
          "Yang terbaru menunggu paling lama",
          "Yang pertama mengirim pesan bisa tidak pernah dibalas",
        ],
        why: "Selama pesan baru terus datang, pesan lama tetap di dasar tumpukan. Queue bisa saja lambat, tapi semua orang dapat giliran",
      },
      {
        title: "Antre lagi",
        prompt:
          "Komputer menjalankan banyak program sekaligus dengan memberi giliran pendek ke masing-masing. Yang belum selesai antre lagi di belakang. Tulis yang terjadi dalam satu giliran: `left` berkurang 1. Kalau masih ada sisa, masukkan lagi ke antrean, dan kalau tidak, cetak `name`-nya",
        cases: ["ketiganya butuh giliran yang sama banyak"],
        hints: [
          "Pertama, kerjanya berkurang sedikit. Setelah itu ada dua kemungkinan",
          "Belakang antrean itu ujung array. Selama loop-nya jalan, array itu masih bisa bertambah",
          "Kurangi job.left dengan 1. Kalau masih lebih dari 0, push job ke line. Kalau tidak, cetak job.name",
        ],
      },
    ],
  },
  "by-name": {
    title: "Temukan lewat namanya",
    summary: "Hitung, kelompokkan, dan pasangkan data pakai Map",
    blocks: [
      {
        title: "Laci yang ada labelnya",
        body: "`Set` cuma tahu sesuatu pernah ada. Sering kali kamu butuh lebih: berapa banyak, berapa totalnya, yang mana saja. `Map` itu lemari dengan label di tiap laci. `set` menaruh sesuatu di laci, `get` melihat isinya, dan `has` memberi tahu apakah lacinya ada. Masing-masing kira-kira satu langkah, sama seperti `Set`. Kalau lacinya tidak ada, `get` menghasilkan `undefined`.",
      },
      {
        title: "Siapa belanja berapa",
        prompt:
          "Isi `totals`, supaya tiap nama mengarah ke total belanja orang itu. Satu orang bisa punya lebih dari satu pesanan",
        cases: ["eka memesan tiga kali"],
        hints: [
          "Untuk tiap pesanan, ada satu laci yang berubah. Laci siapa?",
          "Pertama kali, lacinya belum ada, dan undefined ditambah harga itu bukan angka. Jadi apa yang bisa kamu taruh dulu di situ?",
          "Telusuri orders. Kalau totals belum punya namanya, isi dengan 0. Lalu isi dengan nilai lamanya ditambah price",
        ],
      },
      {
        title: "Semua di lacinya masing-masing",
        prompt:
          "Dapur mau daftar makanan per meja. Isi `tables`, supaya tiap meja mengarah ke array makanannya, sesuai urutan masuknya",
        cases: ["meja C memesan makanan yang sama dua kali"],
        hints: [
          "Ini mirip langkah tadi, cuma sekarang isi lacinya daftar, bukan angka",
          "Apa yang harus ditaruh di laci baru, supaya setelah itu kamu bisa langsung push?",
          "Kalau tables belum punya item.table, isi dengan array kosong. Lalu ambil array itu dan push item.dish",
        ],
      },
      {
        title: "Beri nama di pesanannya",
        prompt:
          "Pesanan cuma tahu `userId`, padahal halamannya butuh nama. Untuk tiap pesanan, push nama penggunanya ke `names`. Dengan 1.000 pengguna dan 1.000 pesanan harus tetap cepat, jadi jangan mencari pengguna dari awal lagi untuk tiap pesanan",
        cases: ["tidak ada yang memesan"],
        work: "1.000 pengguna dan 1.000 pesanan",
        hints: [
          "Pertanyaannya sama sampai seribu kali: siapa yang punya id ini? Buat itu jadi satu langkah",
          "Telusuri dulu penggunanya satu kali dan beri tiap id satu laci. Setelah itu, telusuri pesanannya",
          "Buat Map, dan isi tiap user.id dengan user.name. Lalu untuk tiap pesanan, push hasil get untuk order.userId",
        ],
      },
      {
        title: "Dari Maa sampai Mez",
        question:
          "Tim bantuan sering butuh semua pelanggan yang namanya di antara Maa dan Mez. Bentuk apa yang paling pas untuk data pelanggannya?",
        options: [
          "Map dari nama ke pelanggannya",
          "Array yang diurutkan menurut nama",
          "Set berisi semua nama",
        ],
        why: "Map dan Set cuma bisa langsung ke satu nama yang persis. Di array yang terurut, Maa ketemu dengan bagi dua, dan sisanya berdiri tepat di belakangnya. Yang menentukan bentuknya itu pertanyaannya, bukan datanya",
      },
    ],
  },
  "calls-itself": {
    title: "Function yang memanggil dirinya",
    summary: "Susun satu jawaban dari jawaban-jawaban yang lebih kecil",
    blocks: [
      {
        title: "Tanya ruangan sebelah",
        body: "Ada berapa daun di sarang ini? Semut di pintu masuk menghitung daun di ruangannya, lalu bertanya hal yang sama ke semut di tiap ruangan di belakangnya. Mereka juga begitu. Semut yang di belakangnya tidak ada ruangan lagi langsung tahu jawabannya. Function bisa bekerja seperti itu dengan memanggil dirinya sendiri. Namanya rekursi, dan selalu harus ada keadaan di mana dia berhenti.",
      },
      {
        title: "Tidak ada ujungnya",
        question: "Apa yang terjadi di sini?",
        options: [
          "Mencetak 6",
          "Berhenti dengan error, karena terlalu banyak panggilan yang menunggu",
          "Mencetak 3",
        ],
        why: "add(3) menunggu add(2), itu menunggu add(1), lalu add(0), add(-1), dan seterusnya. Tiap panggilan yang menunggu ditaruh di tumpukan bernama call stack. Tumpukan itu ada batasnya, dan setelah itu kodenya rusak",
      },
      {
        title: "Hitung komentarnya",
        prompt:
          "Sebuah komentar punya `replies`, dan balasannya bisa punya balasan lagi, dan seterusnya. `count` memberi tahu totalnya, termasuk komentar itu sendiri. Tulis baris di dalam loop",
        cases: ["tidak ada yang membalas", "balasannya sampai empat tingkat"],
        hints: [
          "Balasan itu komentar juga. Siapa yang sudah bisa menghitung komentar beserta semua di bawahnya?",
          "Percaya saja pada function-nya: count memberi angka yang benar untuk komentar yang lebih kecil. Angka itu ditaruh di mana?",
          "Tambahkan count(reply) ke total",
        ],
      },
      {
        title: "Sedalam apa",
        prompt:
          "Di HP, balasan yang terlalu dalam tidak muat. Tulis isi `depth`: komentar tanpa balasan dalamnya 1, dan selain itu satu lebih dalam dari balasannya yang paling dalam",
        cases: ["balasan pertama yang paling dalam"],
        hints: [
          "Tanyakan ke tiap balasan sedalam apa dia. Dari semua jawaban itu, mana yang kamu butuhkan?",
          "Simpan yang terbesar, seperti mencari harga tertinggi di daftar. Lalu komentarnya sendiri dihitung di mana?",
          "Telusuri balasannya. Kalau depth(reply) lebih dari deepest, simpan. Di akhir, return deepest + 1",
        ],
      },
      {
        title: "Bukan tempatnya",
        question:
          "Ada yang menjumlahkan daftar biasa berisi 100.000 harga dengan function yang mengambil harga pertama lalu memanggil dirinya untuk sisanya. Apa masalahnya?",
        options: [
          "Tiap harga menunggu semua yang setelahnya, dan tumpukan panggilan yang menunggu jadi terlalu tinggi",
          "Function yang memanggil dirinya tidak bisa menjumlahkan angka",
          "Tidak ada, itu cuma cara lain untuk menulis loop",
        ],
        why: "Ada 100.000 panggilan yang menunggu bertumpuk, dan kebanyakan browser sudah menyerah jauh sebelum itu. Untuk daftar biasa, pakai loop. Rekursi cocok untuk data yang di dalamnya ada bentuk yang sama, seperti balasan di dalam balasan",
      },
    ],
  },
  merge: {
    title: "Gabungkan dua daftar terurut",
    summary: "Cukup lihat yang paling depan dari masing-masing",
    blocks: [
      {
        title: "Dua barisan, satu pintu",
        body: "HP-mu menampilkan pesan dari dua aplikasi jadi satu daftar, diurutkan menurut waktu. Kedua daftarnya sudah terurut, jadi manfaatkan itu. Dua barisan semut berdiri dari kecil ke besar di depan satu pintu. Yang terkecil pasti salah satu dari dua yang paling depan. Yang lebih kecil masuk, lalu lihat lagi yang di depan. Sekali lihat, satu semut dapat tempatnya, jadi ini O(n).",
      },
      {
        title: "Yang lebih kecil masuk",
        prompt:
          "`i` itu bagian depan `a` dan `j` bagian depan `b`. Tulis yang terjadi dalam satu putaran: yang lebih kecil masuk ke `out`, dan cuma barisan itu yang maju. Loop-nya selesai kalau salah satu barisan habis",
        cases: ["semua isi b lebih kecil", "ada angka yang sama di keduanya"],
        hints: [
          "Bandingkan dua yang paling depan. Itu a[i] dan b[j]",
          "Siapa pun yang masuk, barisannya maju satu. Barisan yang lain tetap",
          "Kalau a[i] <= b[j], push a[i] dan tambah i dengan 1. Kalau tidak, push b[j] dan tambah j dengan 1",
        ],
      },
      {
        title: "Yang masih tersisa",
        prompt:
          "4 dan 9 masih berdiri di luar. Satu barisan sudah habis, dan sisa barisan satunya sudah terurut. Biarkan sisanya masuk, barisan mana pun itu",
        cases: ["salah satu barisan kosong dari awal"],
        hints: [
          "Sudah tidak ada yang perlu dibandingkan. Mereka tinggal masuk satu per satu",
          "Kamu tidak tahu barisan mana yang masih ada isinya. Tapi loop untuk barisan kosong tidak melakukan apa-apa, jadi tulis satu untuk masing-masing",
          "Selama i < a.length, push a[i] lalu lanjut. Setelah itu sama untuk j dan b",
        ],
      },
      {
        title: "Urutkan saja",
        question:
          "Rekan setimmu menaruh kedua daftar di satu array lalu mengurutkannya. Cuma satu baris kode. Isi daftarnya masing-masing sekitar 20 pesan. Kamu bilang apa?",
        options: [
          "Itu tidak akan jalan, daftarnya harus digabung dengan cara tadi",
          "Ganti, mengurutkan lebih lambat daripada menggabungkan",
          "Di sini tidak masalah, satu baris lebih bagus dari dua belas kalau daftarnya pendek",
        ],
        why: "Menggabungkan butuh lebih sedikit langkah, tapi dengan 40 pesan tidak ada yang bisa merasakan bedanya. Itu baru berguna untuk daftar panjang, untuk daftar yang tidak muat di memori, dan di dalam pengurutan, seperti yang kamu lihat di pelajaran berikutnya",
      },
      {
        title: "Yang baru hari ini",
        prompt:
          "HP dan server membandingkan file mereka, dua-duanya terurut menurut nomor. `old` itu yang ada di HP, `now` yang ada di server. Telusuri keduanya satu kali dan push ke `added` yang cuma ada di `now`. Tulis yang terjadi dalam satu putaran",
        cases: [
          "HP-nya belum punya apa-apa",
          "ada file yang dihapus di server",
        ],
        hints: [
          "Bandingkan dua yang paling depan. Ada tiga kemungkinan: nomornya sama, ada yang baru, atau ada yang sudah hilang",
          "Kalau now[j] lebih kecil, di HP sudah tidak mungkin ada lagi setelah ini. Dan kalau old sudah habis, semua sisanya baru",
          "Kalau i sama dengan old.length atau now[j] < old[i]: push now[j] dan majukan j. Kalau sama, majukan keduanya. Kalau tidak, majukan i saja",
        ],
      },
    ],
  },
  "sort-cost": {
    title: "Harga mengurutkan",
    summary:
      "Urutkan dengan menggabungkan, dan tahu kapan tidak perlu mengurutkan",
    blocks: [
      {
        title: "Satu, dua, empat",
        body: "Mulai dari kendi yang berdiri sendiri-sendiri. Satu kendi selalu terurut. Gabungkan jadi pasangan, pasangannya jadi empat, dan seterusnya, sampai jadi satu deretan. Tiap putaran memindahkan semua n kendi satu kali. Dan jumlah putarannya itu berapa kali n bisa dibagi dua. Jadi mengurutkan butuh sekitar n × log n langkah: O(n log n). Untuk 1.000 data itu 1.000 × 10.",
      },
      {
        title: "Urutkan dengan menggabungkan",
        prompt:
          "`merge` itu buatanmu dari pelajaran tadi. `slice` menyalin sebagian array, jadi `left` dan `right` itu kedua belahannya. Lengkapi `mergeSort`: urutkan kedua belahan, lalu jadikan satu daftar yang terurut",
        cases: ["daftarnya sudah terurut", "ada angka yang sama"],
        hints: [
          "merge cuma bisa kalau kedua daftarnya sudah terurut. left dan right belum",
          "Siapa yang bisa mengurutkan daftar? Function itu sedang kamu tulis, dan dia berhenti kalau isinya tinggal satu",
          "Return merge dari mergeSort(left) dan mergeSort(right)",
        ],
      },
      {
        title: "Yang sudah tersedia",
        body: 'Di kode sungguhan kamu pakai `sort`, yang harganya kira-kira sama. Dia butuh function yang membandingkan dua data: di bawah 0 berarti `a` duluan. `(a, b) => a - b` itu cara singkat menulis function yang mengembalikan a dikurangi b. Tanpa itu, `sort` membandingkan semuanya sebagai teks, dan "10" ada sebelum "9". Dia juga mengubah array-nya sendiri.',
      },
      {
        title: "Yang termurah duluan",
        prompt: "Urutkan `products`, supaya yang termurah ada di paling atas",
        cases: ["ada harga di bawah 1"],
        hints: [
          "sort perlu tahu mana dari dua produk yang duluan",
          "Function-mu menerima dua produk utuh, bukan dua harga. Produk tidak bisa dikurangi produk",
          "Panggil products.sort dengan function yang menerima a dan b lalu mengembalikan a.price - b.price",
        ],
      },
      {
        title: "Cuma yang termurah",
        question:
          "Ada yang mau tahu harga termurah dari sejuta harga. Dia mengurutkan daftarnya lalu mengambil yang pertama. Apa yang lebih bagus?",
        options: [
          "Satu kali jalan sambil mengingat yang termurah sejauh ini: n langkah, bukan n log n",
          "Cari dengan bagi dua, cuma 20 langkah",
          "Tidak ada, kamu butuh urutannya untuk tahu yang termurah",
        ],
        why: "Mengurutkan menata semuanya, padahal kamu cuma minta satu. Sekali jalan butuh sejuta langkah, mengurutkan sekitar dua puluh juta. Bagi dua baru bisa kalau daftarnya sudah terurut",
      },
    ],
  },
  trees: {
    title: "Tree",
    summary: "Semuanya punya satu induk, terus sampai ke atas",
    blocks: [
      {
        title: "Folder di dalam folder",
        body: "Folder ada di dalam folder, balasan ada di bawah komentar, halaman web tersusun dari bagian di dalam bagian. Bentuk itu namanya tree, alias pohon. Ada satu yang paling atas, namanya root, dan yang lain punya tepat satu induk. Ruangan di sarang semut tadi juga tree. Kalau mau melakukan sesuatu ke semuanya, lakukan untuk satu, lalu biarkan function-nya memanggil dirinya untuk anak-anaknya.",
      },
      {
        title: "Tadi kusimpan di mana",
        prompt:
          "`find` mengembalikan jalan ke sebuah folder, seperti `disk/photos/beach`, atau `undefined` kalau tidak ada. Folder tempatmu sekarang sudah dicek. Tulis yang terjadi untuk tiap folder di dalamnya",
        cases: ["foldernya langsung di dalam folder paling atas"],
        hints: [
          "Minta anaknya mencari, di dirinya sendiri dan semua di bawahnya",
          "Anaknya mengembalikan sisa jalannya, atau undefined. Cuma salah satunya yang berarti kamu selesai. Apa yang harus ditaruh di depannya?",
          "Simpan find(child, name) di sebuah const. Kalau bukan undefined, return folder.name, garis miring, lalu const tadi",
        ],
      },
      {
        title: "Tumpukan milikmu sendiri",
        prompt:
          "Perjalanan yang sama bisa dibuat tanpa function yang memanggil dirinya: simpan folder yang belum dikerjakan di tumpukanmu sendiri. Tulis yang terjadi untuk satu `folder`: tambahkan `size`-nya ke `total`, dan taruh folder-folder di dalamnya ke tumpukan",
        cases: ["disknya tidak punya folder"],
        hints: [
          "Dua hal: hitung folder ini, dan jangan lupakan yang ada di dalamnya",
          "Loop-nya jalan terus selama masih ada isi di tumpukan. Jadi di sini push gunanya apa?",
          "Tambahkan folder.size ke total. Lalu telusuri folder.folders dan push masing-masing ke todo",
        ],
      },
      {
        title: "Tadi tumpukannya di mana",
        question:
          "Di langkah tadi tumpukannya milikmu. Waktu function-nya memanggil dirinya sendiri, tumpukannya ada di mana?",
        options: [
          "Tidak ada, function yang memanggil dirinya tidak butuh tumpukan",
          "Disimpan JavaScript: tiap panggilan yang menunggu ada di call stack",
          "Di dalam array berisi folder",
        ],
        why: "Perjalanannya sama saja. Dengan rekursi, JavaScript yang mengingat posisimu, dan kodenya lebih enak dibaca. Dengan tumpukanmu sendiri, kedalamannya tidak dibatasi",
      },
      {
        title: "Lebar, bukan dalam",
        question:
          "Di sebuah tree, tiap kotak berisi 10 kotak yang lebih kecil, dan kotak paling bawah masing-masing berisi satu barang. Berapa tingkat kamu turun untuk sampai ke satu dari sejuta barang?",
        options: ["6", "100.000", "20"],
        why: "Tiap tingkat jumlahnya jadi 10 kali lipat: 10, 100, 1.000, dan setelah 6 tingkat jadi sejuta. Kalau tiap kotak memberi tahu isinya, kamu cukup memilih 6 kali. Index di database menemukan satu baris dengan cara yang mirip",
      },
    ],
  },
  graphs: {
    title: "Graph",
    summary: "Hal-hal yang saling terhubung sesukanya",
    blocks: [
      {
        title: "Tidak ada yang paling atas",
        body: "Pertemanan, jalan, halaman yang saling menautkan. Di sini tidak ada yang paling atas, satu hal bisa punya banyak induk, dan kamu bisa berputar-putar. Bentuk itu namanya graph: sekumpulan hal, dan hubungan di antaranya. Simpan daftar tetangga untuk tiap hal, di sebuah `Map`. Dan waktu menelusurinya, ingat kamu sudah ke mana saja, atau kamu tidak akan pernah berhenti.",
      },
      {
        title: "Satu induk atau banyak",
        question: "Masing-masing ini bentuknya apa?",
        groups: ["Tree", "Graph"],
        items: [
          {
            text: "File di laptopmu, masing-masing ada di tepat satu folder",
            why: "Dari tiap file cuma ada satu jalan ke atas, dan di puncaknya ada satu folder",
          },
          {
            text: "Halaman di sebuah situs yang saling menautkan",
            why: "Satu halaman bisa ditautkan dari banyak halaman lain, dan tautannya bisa membawamu kembali ke awal",
          },
          {
            text: "Perusahaan di mana semua orang punya satu atasan, sampai ke direktur",
            why: "Atasannya satu, dan tidak ada yang jadi atasan dari atasannya sendiri",
          },
          {
            text: "Paket kode yang butuh paket lain, dan dua di antaranya butuh paket yang sama",
            why: "Ada dua yang menunjuk ke paket itu, jadi jalan ke sana lebih dari satu",
          },
          {
            text: "Penerbangan antarkota",
            why: "Satu kota bisa dicapai dari banyak kota lain, dan kamu bisa terbang balik",
          },
          {
            text: "Pertanyaan di menu telepon: tekan 1, lalu tekan 3, lalu tekan 2",
            why: "Mulainya dari satu tempat, dan cuma ada satu jalan ke tiap pertanyaan",
          },
        ],
        hint: "Bisa sampai ke tempat yang sama lewat dua jalan, atau berputar kembali ke awal?",
      },
      {
        title: "Berteman itu dua arah",
        prompt:
          "Aplikasinya menyimpan tiap pertemanan sebagai satu pasangan. `friends` punya array kosong untuk tiap orang. Isi dari `pairs`. Kalau ana kenal budi, budi juga kenal ana",
        cases: ["yang kamu tanya cici"],
        hints: [
          "Satu pasangan mengubah dua daftar",
          "friends.get(pair.a) itu daftar milik a. Siapa yang harus masuk ke situ? Dan daftar satunya milik siapa?",
          "Untuk tiap pasangan, push pair.b ke daftar milik pair.a, dan pair.a ke daftar milik pair.b",
        ],
      },
      {
        title: "Siapa saja yang dengar",
        prompt:
          "Seseorang membocorkan rahasia, dan semua orang menceritakannya ke semua temannya. Akhirnya berapa orang yang tahu? Tulis yang terjadi untuk tiap `friend`: cuma yang belum dengar yang masuk ke `heard` dan ke tumpukan",
        cases: ["orangnya tidak punya teman"],
        hints: [
          "Ana cerita ke budi, dan budi cerita ke semua temannya. Ana itu salah satunya",
          "Tanya heard dulu. Orang yang sudah tahu tidak punya cerita baru",
          "Kalau heard belum punya friend, tambahkan ke heard dan push ke todo",
        ],
      },
      {
        title: "Lupa mengingat",
        question:
          "Sebuah program mengikuti tautan dari halaman ke halaman, tapi tidak mencatat halaman yang sudah dilihat. Beranda menautkan ke toko, dan toko menautkan balik ke beranda. Apa yang terjadi?",
        options: [
          "Dia membuka keduanya satu kali lalu berhenti",
          "Tokonya terlewat",
          "Dia bolak-balik di antara keduanya dan tidak pernah berhenti",
        ],
        why: "Buat program itu, beranda selalu terlihat seperti halaman baru. Di tree kamu tidak bisa kembali ke tempat semula. Di graph bisa, jadi kamu butuh Set berisi yang sudah dilihat",
      },
    ],
  },
  "ring-by-ring": {
    title: "Lingkaran demi lingkaran",
    summary: "Temukan jalan dengan langkah paling sedikit",
    blocks: [
      {
        title: "Seperti tetesan di air",
        body: "Jalan keluar mana yang melewati paling sedikit ruangan? Maju lingkaran demi lingkaran. Pertama semua ruangan di sebelahmu, lalu semua ruangan di sebelah ruangan itu. Queue melakukannya dengan sendirinya: ruangan yang ketemu duluan dapat giliran duluan. Jadi waktu pertama kali sampai di sebuah ruangan, itu lewat jalan terpendek. Namanya breadth-first search, atau BFS.",
      },
      {
        title: "Berapa kali jabat tangan",
        prompt:
          "`steps` mengarah dari nama ke jarak orang itu dari titik awal. Tulis yang terjadi untuk tiap `friend`: yang belum punya angka diberi angka, satu lebih banyak dari orang sebelumnya, lalu ikut antre",
        cases: ["orangnya sama", "tidak ada jalan ke sana"],
        hints: [
          "Ini mirip rahasia tadi, cuma sekarang kamu mencatat sudah sejauh apa",
          "Sudah punya angka berarti sudah pernah dilihat. Dan angka barunya tergantung pada orang yang sedang dapat giliran",
          "Kalau steps belum punya friend, isi friend dengan steps.get(name) + 1, lalu push friend ke line",
        ],
      },
      {
        title: "Tumpukan, bukan antrean",
        question:
          "Ada yang mengganti queue dengan stack, jadi yang diambil selalu yang terbaru. Sisanya sama. Apa yang jadi salah?",
        options: [
          "Tidak ada, urutannya tidak penting",
          "Semua orang tetap tercapai, tapi jalan pertama yang ketemu bisa memutar jauh",
          "Dia tidak pernah berhenti",
        ],
        why: 'Stack mengikuti satu jalan sampai habis sebelum mencoba yang berikutnya. Jadi dia bisa sampai ke tetanggamu lewat separuh kota, dan angka itulah yang dicatat. Untuk "siapa saja yang bisa kucapai" stack boleh, untuk "mana yang terpendek" tidak',
      },
      {
        title: "Jalannya sendiri",
        prompt:
          "Sekarang kamu mau jalannya, bukan cuma panjangnya. Waktu mencari, `cameFrom` mencatat siapa yang pertama menemukan siapa. Mulai dari `goal` dan berjalan mundur sampai ke `start`, dan push tiap nama yang kamu lewati ke `way`. Baris terakhir membaliknya",
        cases: ["cuma satu langkah", "kamu sudah ada di sana"],
        hints: [
          "Kamu tidak tahu harus mundur berapa langkah, cuma tahu berhentinya di mana",
          "cameFrom.get(here) itu orang sebelum ini. Pindah ke sana, lalu catat",
          "Selama here bukan start: ubah here jadi cameFrom.get(here), dan push here ke way",
        ],
      },
      {
        title: "Paling sedikit belum tentu terpendek",
        question:
          "Cara ini kamu pakai untuk peta jalan. Satu jalan melewati 2 kota dan panjangnya 200 km. Jalan lain melewati 5 kota dan panjangnya 60 km. Mana yang ditemukan?",
        options: [
          "Yang 60 km, karena lebih pendek",
          "Yang lewat 2 kota, karena yang dihitung pemberhentian, bukan kilometer",
          "Dua-duanya, karena tujuannya sama",
        ],
        why: "Di sini tiap hubungan dihitung satu langkah, panjang atau pendek. Itu pas untuk jabat tangan dan ruangan, tapi tidak untuk jalan. Jalan yang punya panjang butuh cara lain untuk memilih giliran berikutnya, dan itu ada di level Lanjutan",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Peta museum",
    summary: "Tunjukkan jalan terpendek melewati istana tua",
    blocks: [
      {
        title: "Tersesat di antara lukisan",
        body: "Sebuah museum di istana tua punya 60 ruangan, dan pengunjungnya sering tersesat. Ana membuat peta untuk HP yang dipinjamkan di pintu masuk. Yang dia punya cuma daftar pintu, dan dua ruangan yang dihubungkan tiap pintu. Aplikasinya harus menunjukkan jalan yang melewati paling sedikit ruangan. Dia juga harus bilang ada berapa benda di satu sayap gedung. Kamu membuatnya satu per satu.",
      },
      {
        title: "Dari pintu ke ruangan",
        prompt:
          "Tulis isi `roomsNextTo`. Hasilnya `Map` di mana tiap ruangan mengarah ke array berisi ruangan di sebelahnya. Pintu bisa dilewati dari dua arah, dan belum ada ruangan yang punya daftar",
        cases: ["ada tiga ruangan yang melingkar"],
        hints: [
          "Satu pintu itu kabar untuk dua ruangan",
          "Sebelum bisa push ke daftar sebuah ruangan, daftarnya harus ada dulu. Itu berlaku untuk kedua sisi pintunya",
          "Untuk tiap pintu: kalau next belum punya a atau b, isi dengan array kosong. Lalu push b ke daftar milik a, dan a ke daftar milik b",
        ],
      },
      {
        title: "Cari di seluruh istana",
        prompt:
          "Sekarang pencariannya, lingkaran demi lingkaran. `cameFrom` memberi tahu untuk tiap ruangan yang kamu capai, dari ruangan mana kamu pertama kali sampai ke situ. Tulis yang terjadi setelah sebuah ruangan dapat giliran. `next` itu Map yang barusan kamu buat",
        cases: ["ada ruangan yang tidak punya pintu"],
        hints: [
          "Sebuah ruangan dapat giliran. Dari situ kamu bisa ke mana saja?",
          "Sebagian ruangan itu sudah pernah kamu lihat, dan catatannya jangan diubah. Bagaimana cameFrom bisa memberi tahu itu?",
          "Telusuri next.get(room). Kalau cameFrom belum punya ruangan itu, isi dengan room, lalu push ke line",
        ],
      },
      {
        title: "Tunjukkan jalannya",
        prompt:
          "Tulis isi `wayTo`: array berisi ruangan, dari awal sampai ke `goal`. Ruangan awal itu yang datangnya dari `null`. Kalau goal tidak pernah tercapai, kembalikan `no way`",
        cases: ["kamu sudah ada di sana"],
        hints: [
          "Kamu cuma bisa berjalan mundur dari goal, satu ruangan setiap kali. Cek dulu apakah kamu bisa mulai",
          "Jalan terus sampai here jadi null. Setelah itu urutannya terbalik, tapi array punya reverse",
          "Kalau cameFrom tidak punya goal, return no way. Selama here bukan null: push here, lalu pindah ke cameFrom.get(here). Return way.reverse()",
        ],
      },
      {
        title: "Isi satu sayap gedung",
        prompt:
          "Satu sayap berisi ruangan, ruangan berisi lemari, dan lemari bisa berisi kotak. Masing-masing punya jumlah `objects` sendiri dan daftar bernama `inside`. Tulis isi `countAll`: semua benda di dalamnya, sedalam apa pun",
        cases: [
          "lemarinya tidak berisi kotak",
          "dalamnya sampai empat tingkat",
        ],
        hints: [
          "Tiap bagian bentuknya sama dengan keseluruhannya: ada benda, dan ada bagian lagi",
          "Kamu tidak perlu tahu sedalam apa. Biarkan tiap bagian menghitung dirinya, beserta semua di dalamnya",
          "Mulai total dari place.objects. Untuk tiap bagian di place.inside, tambahkan countAll(part). Return total",
        ],
      },
      {
        title: "Jadwal tur di layar",
        question:
          "Dua lantai masing-masing mengirim 50.000 pesanan tur, terurut menurut waktu. Layar di pintu masuk menampilkannya jadi satu daftar terurut, dan membuatnya ulang sepanjang hari. Mana yang langkahnya paling sedikit?",
        options: [
          "Taruh semuanya di satu array lalu urutkan",
          "Lihat yang paling depan dari kedua daftar dan ambil yang lebih awal, sampai keduanya habis",
          "Masukkan semua pesanan ke Set, yang menjaganya tetap urut menurut waktu",
        ],
        why: "Kedua daftarnya sudah terurut, jadi menggabungkannya cukup satu kali jalan melewati 100.000 data. Mengurutkannya lagi sekitar 17 kali lebih banyak. Dan Set menyimpan urutan masuknya, bukan urutan waktunya",
      },
      {
        title: "Jalan yang memutar",
        question:
          "Rekan setimmu membaca kalau `shift` itu lambat, lalu mengubah pencarianmu: sekarang ruangan berikutnya diambil pakai `pop`, dari ujung antrean. Semua pengunjung tetap menemukan kafenya, tapi ada yang disuruh memutari separuh istana. Jelaskan apa yang terjadi, dan apa yang seharusnya dia lakukan.",
        sample:
          "Dengan pop, antreannya jadi tumpukan. Yang diambil ruangan yang terakhir ketemu, jadi dia menyusuri satu lorong sampai ujung sebelum melihat ruangan di sebelah. Semua ruangan tetap tercapai, tapi yang dicatat itu jalan pertama yang ketemu, dan jalan itu bisa memutari separuh istana. Yang kamu butuhkan ruangan yang paling lama menunggu, karena dengan begitu kamu maju lingkaran demi lingkaran, dan jalan pertama ke sebuah ruangan itu yang melewati paling sedikit ruangan. Kamu benar kalau shift membuat semuanya bergeser. Jadi jangan keluarkan apa pun: simpan angka untuk giliran siapa sekarang, dan tambah satu setiap kali.",
      },
    ],
  },
}
