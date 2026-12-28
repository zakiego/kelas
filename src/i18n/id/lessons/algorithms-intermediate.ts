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
        title: "Tombol Back adalah stack",
        prompt:
          "Browser menyimpan halaman di belakangmu di array `back`. Kamu membuka tiga halaman, menekan Back, membuka satu lagi, lalu menekan Back lagi. Isi nilainya",
        asks: [
          "Setiap `push` menaruh satu halaman di atas stack, dan ini `push` kedua",
          "`pop` mengambil halaman yang paling akhir di-`push`. Yang ada di bawahnya tetap di sana",
          "`pop` tadi mengambil satu halaman, dan `push` ini menaruh satu lagi",
          "Sebelum membuka halaman terakhir, halaman tempat kamu berada ditaruh di stack. `pop` mengembalikan yang paling akhir di-`push`",
        ],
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
          "`line` tetap apa adanya, dan `turn` itu slot pesanan berikutnya. Tulis isi `serve`: kembalikan pesanan itu dan maju ke slot berikutnya, atau kembalikan `nobody` kalau semua sudah dapat giliran. Dengan 1.000 pesanan `shift` sebenarnya masih cepat, tapi langkahnya kami hitung supaya kelihatan berapa jadinya kalau antreannya lebih panjang",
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
            text: "Lima orang mengirim dokumen ke printer kantor di waktu yang hampir sama",
            why: "Yang datang duluan dilayani duluan",
          },
          {
            text: "Kamu menekan tombol kembali untuk melihat halaman sebelum yang ini",
            why: "Halaman yang terakhir kamu tinggalkan justru yang pertama kamu mau",
          },
          {
            text: "Pesan menunggu HP yang sedang tidak ada sinyal, dan obrolannya harus tetap nyambung",
            why: "Pesan paling lama harus keluar duluan, atau jawabannya sampai sebelum pertanyaannya",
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
            text: "Situs video membuat versi kecil dari tiap unggahan, dan yang baru tidak pernah berhenti datang",
            why: "Kalau yang terbaru selalu duluan, yang lama bisa menunggu selamanya",
          },
        ],
        hint: "Mana yang keluar duluan: yang paling lama menunggu, atau yang paling baru?",
      },
      {
        title: "Buka sepanjang tahun",
        question:
          "Sebuah toko menjalankan `line` dan `turn` buatanmu selama setahun tanpa pernah dimulai ulang. Apa masalahnya?",
        options: [
          "turn jadi terlalu besar untuk dipakai sebagai slot",
          "Pesanan baru makin lama makin lama menunggu",
          "Semua pesanan tahun itu masih ada di array",
        ],
        why: "Tidak ada yang pernah keluar, jadi array-nya terus membesar. Itu bayaran supaya tidak ada yang bergeser. Queue sungguhan sesekali membuang bagian yang sudah selesai, sekaligus",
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
        body: "`Set` cuma tahu sesuatu pernah ada. Sering kali kamu butuh lebih: berapa banyak, berapa totalnya, yang mana saja. `Map` mungkin sudah kamu kenal dari hash table: lemari dengan label di tiap laci. `set` menaruh sesuatu di laci, `get` melihat isinya, dan `has` memberi tahu apakah lacinya ada. Masing-masing kira-kira satu langkah, sama seperti `Set`. Kalau lacinya tidak ada, `get` menghasilkan `undefined`.",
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
          "Customer service sering butuh semua pelanggan yang namanya di antara Maa dan Mez. Bentuk apa yang paling pas untuk data pelanggannya?",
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
        body: "Ada berapa daun di sarang ini? Semut di pintu masuk menghitung daun di ruangannya, lalu bertanya hal yang sama ke semut di tiap ruangan di belakangnya. Mereka juga begitu. Kalau di belakangnya tidak ada ruangan lagi, semut itu langsung tahu jawabannya. Function bisa bekerja seperti itu dengan memanggil dirinya sendiri. Namanya rekursi, dan selalu harus ada keadaan di mana dia berhenti.",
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
        hint: "Setiap pemanggilan jalan dari baris paling atas lagi. Baris mana yang harus pertama, supaya pemanggilannya berhenti?",
        why: "Pemeriksaan 0 harus ada sebelum baris yang memanggil `add` lagi. Setiap pemanggilan menunggu yang berikutnya: `add(3)` menunggu `add(2)`, lalu `add(1)`, lalu `add(0)` yang menghasilkan 0 dan berhenti. Tanpa itu, pemanggilan yang menunggu menumpuk di call stack sampai penuh",
      },
      {
        title: "Hitung komentarnya",
        prompt:
          "Sebuah komentar punya `replies`, dan balasannya bisa punya balasan lagi, dan seterusnya. `count` memberi tahu totalnya, termasuk komentar itu sendiri. Komentar tanpa balasan tidak punya apa-apa untuk ditelusuri, jadi di situ dia berhenti. Tulis baris di dalam loop",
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
          "Di HP, balasan yang terlalu dalam tidak muat. Tulis isi `depth`: komentar tanpa balasan dalamnya 1, dan selain itu satu lebih dalam dari balasannya yang paling dalam. Kami menghitung langkahnya untuk balasan yang panjang berantai",
        cases: ["balasan pertama yang paling dalam"],
        work: "rantai berisi 16 komentar",
        hints: [
          "Tanyakan ke tiap balasan sedalam apa dia. Dari semua jawaban itu, mana yang kamu butuhkan?",
          "Simpan yang terbesar, seperti mencari harga tertinggi di daftar. Dan tanya tiap balasan satu kali saja, karena dia harus bertanya lagi ke semua di bawahnya",
          "Telusuri balasannya dan simpan depth(reply) di sebuah const. Kalau lebih dari deepest, itu jadi deepest yang baru. Di akhir, return deepest + 1",
        ],
      },
      {
        title: "Bukan tempatnya",
        question:
          "Ada yang menjumlahkan daftar biasa berisi 100.000 harga dengan function yang mengambil harga pertama lalu memanggil dirinya untuk sisanya. Apa masalahnya?",
        options: [
          "Terlalu banyak panggilan yang menunggu panggilan berikutnya",
          "Function-nya lupa totalnya tiap kali memanggil dirinya",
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
          "`i` itu slot paling depan di `a` dan `j` slot paling depan di `b`. Tulis yang terjadi dalam satu putaran: yang lebih kecil masuk ke `out`, dan cuma barisan itu yang maju. Loop-nya selesai kalau salah satu barisan habis. 4 dan 9 dapat giliran di langkah berikutnya",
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
          "4 dan 9 masih berdiri di luar. Satu barisan sudah habis, dan sisa barisan satunya sudah terurut. Biarkan sisanya masuk, barisan mana pun itu, tanpa mengurutkan apa pun",
        cases: ["salah satu barisan kosong dari awal", "angkanya 9 dan 10"],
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
          "Itu tidak akan jalan, karena daftarnya harus digabung dulu",
          "Ganti, karena mengurutkan butuh lebih banyak langkah",
          "Tidak masalah, daftarnya sependek ini",
        ],
        why: "Menggabungkan butuh lebih sedikit langkah, tapi dengan 40 pesan tidak ada yang bisa merasakan bedanya, dan satu baris lebih enak dari dua puluh. Itu baru berguna untuk daftar panjang, untuk daftar yang tidak muat di memori, dan di dalam pengurutan, seperti yang kamu lihat di pelajaran berikutnya",
      },
      {
        title: "Yang baru hari ini",
        prompt:
          "HP dan server membandingkan file mereka, dua-duanya terurut menurut nomor. `old` itu yang ada di HP, `now` yang ada di server. Telusuri keduanya satu kali, tanpa membuat salinan kedua di memori, dan push ke `added` yang cuma ada di `now`. Tulis yang terjadi dalam satu putaran. Kami menghitung langkahnya untuk 1.000 file di tiap sisi",
        cases: [
          "HP-nya belum punya apa-apa",
          "ada file yang dihapus di server",
        ],
        work: "1.000 file di tiap sisi",
        hints: [
          "Bandingkan dua yang paling depan. Ada tiga kemungkinan: nomornya sama, ada yang baru, atau ada yang sudah hilang",
          "Kalau now[j] lebih kecil dari old[i], di HP file itu tidak ada, karena semua yang setelah old[i] lebih besar lagi. Dan kalau old sudah habis, semua sisanya baru",
          "Kalau i sama dengan old.length atau now[j] < old[i]: push now[j] dan majukan j. Kalau sama, majukan keduanya. Kalau tidak, majukan i saja",
        ],
      },
    ],
  },
  "sort-cost": {
    title: "Biaya mengurutkan",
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
          "`merge` itu buatanmu dari pelajaran tadi. `slice` menyalin sebagian array, jadi `left` dan `right` itu kedua belahannya. Kodenya memotong daftar sampai tiap isinya sendirian, lalu menggabungkannya lagi, seperti di gambar. Lengkapi `mergeSort`: urutkan kedua belahan, lalu jadikan satu daftar yang terurut",
        cases: [
          "daftarnya sudah terurut",
          "ada angka yang sama",
          "ada angka 10",
        ],
        needs:
          "Hasilnya terurut, tapi tidak dengan menggabungkan. Biarkan mergeSort mengurus kedua belahannya",
        hints: [
          "merge cuma bisa kalau kedua daftarnya sudah terurut. left dan right belum",
          "Siapa yang bisa mengurutkan daftar? Function itu sedang kamu tulis, dan dia berhenti kalau isinya tinggal satu",
          "Return merge dari mergeSort(left) dan mergeSort(right)",
        ],
      },
      {
        title: "Yang sudah tersedia",
        body: 'Di kode sungguhan kamu pakai `sort`, yang jumlah langkahnya kira-kira sama. Dia butuh function yang membandingkan dua data: di bawah 0 berarti `a` duluan. `(a, b) => a - b` itu cara singkat menulis function yang mengembalikan a dikurangi b. Tanpa itu, `sort` membandingkan semuanya sebagai teks, dan "10" ada sebelum "9". Dia juga mengubah array-nya sendiri.',
      },
      {
        title: "Yang termurah duluan",
        prompt: "Urutkan `products`, supaya yang termurah ada di paling atas",
        cases: ["ada harga di bawah 1"],
        hints: [
          "sort perlu tahu mana dari dua produk yang duluan",
          "Function-mu menerima dua produk utuh, bukan dua harga. Dan yang dikembalikan harus angka, bukan true atau false",
          "Panggil products.sort dengan function yang menerima a dan b lalu mengembalikan a.price - b.price",
        ],
      },
      {
        title: "Cuma yang termurah",
        question:
          "Ada yang mau tahu harga termurah dari sejuta harga. Dia mengurutkan daftarnya lalu mengambil yang pertama. Apa yang lebih bagus?",
        options: [
          "Satu kali jalan sambil mengingat yang termurah",
          "Cari dengan bagi dua, yang cuma butuh sekitar 20 langkah",
          "Tidak ada, karena kamu butuh urutannya untuk tahu yang termurah",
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
          "`find` mengembalikan jalan ke sebuah folder, seperti `disk/photos/beach`, atau `undefined` kalau tidak ada. Itu yang dihasilkan function kalau selesai tanpa `return`. Folder tempatmu sekarang sudah dicek. Tulis yang terjadi untuk tiap folder di dalamnya",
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
          "Penelusuran yang sama juga bisa tanpa function yang memanggil dirinya: simpan folder yang belum dikerjakan di tumpukanmu sendiri. Tulis yang terjadi untuk satu `folder`: tambahkan `size`-nya ke `total`, dan taruh folder-folder di dalamnya ke tumpukan",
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
          "Di dalam array berisi folder, yang isinya habis satu per satu",
          "Disimpan JavaScript, sebagai call stack",
        ],
        why: "Cara menelusurinya sama saja. Dengan rekursi, JavaScript yang mengingat posisimu, dan kodenya lebih enak dibaca. Tumpukanmu sendiri bisa jauh lebih tinggi, sampai memorinya penuh",
      },
      {
        title: "Satu dari sejuta",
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
        body: "Pertemanan, jalan, halaman yang saling menautkan. Di sini tidak ada yang paling atas, satu hal bisa punya banyak induk, dan kamu bisa berputar-putar. Bentuk itu namanya graph: sekumpulan hal, dan hubungan di antaranya. Simpan daftar tetangga untuk tiap hal, di sebuah `Map`. Dan waktu menelusurinya, ingat kamu sudah ke mana saja.",
      },
      {
        title: "Satu induk atau banyak",
        question: "Masing-masing ini bentuknya apa?",
        groups: ["Tree", "Graph"],
        items: [
          {
            text: "File dan folder di laptopmu",
            why: "Dari tiap file cuma ada satu jalan ke atas, dan di puncaknya ada satu folder",
          },
          {
            text: "Halaman di sebuah situs yang saling menautkan",
            why: "Satu halaman bisa ditautkan dari banyak halaman lain, dan tautannya bisa membawamu kembali ke awal",
          },
          {
            text: "Turnamen di mana pemenang dua pertandingan bertemu di pertandingan berikutnya, sampai final",
            why: "Tiap pertandingan mengarah ke tepat satu pertandingan berikutnya, dan semuanya berakhir di final",
          },
          {
            text: "Paket kode yang butuh paket lain, dan dua di antaranya butuh paket yang sama",
            why: "Ada dua yang menunjuk ke paket itu, jadi jalan ke sana lebih dari satu",
          },
          {
            text: "Sebuah keluarga, dengan ibu dan ayah dari semua orang di dalamnya",
            why: "Di atas tiap orang ada dua, dan sepupu yang menikah punya kakek yang sama",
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
          "Dia membuka keduanya satu kali, lalu tidak ada yang baru lagi",
          "Tokonya terlewat, karena dia masih sibuk dengan beranda",
          "Dia tidak pernah berhenti",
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
        title: "Seperti tetesan air di kolam",
        body: "Jalan keluar mana yang melewati paling sedikit ruangan? Maju lingkaran demi lingkaran. Pertama semua ruangan di sebelahmu, lalu semua ruangan di sebelah ruangan itu. Queue melakukannya dengan sendirinya: ruangan yang ketemu duluan dapat giliran duluan. Jadi waktu pertama kali sampai di sebuah ruangan, itu lewat jalan terpendek. Namanya breadth-first search, atau BFS.",
      },
      {
        title: "Berapa kali jabat tangan",
        prompt:
          "`steps` mengarah dari nama ke jarak orang itu dari titik awal. Tulis yang terjadi untuk tiap `friend`: yang belum punya angka diberi angka, satu lebih banyak dari angka orang yang sedang dapat giliran, lalu ikut antre",
        cases: [
          "orangnya sama",
          "tidak ada jalan ke sana",
          "ada jalan memutar dan ada jalan pendek",
        ],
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
          "Ada orang yang bisa dapat angka terlalu besar",
          "Tidak ada, karena semua teman dari semua teman tetap ditanya",
          "Dia tidak pernah berhenti, karena tumpukannya tidak pernah kosong",
        ],
        why: "Stack jalan terus dari yang terakhir ketemu, sementara yang lain menunggu. Temanmu sendiri tetap dapat angka 1. Tapi orang yang lebih jauh bisa tercapai lewat jalan memutar duluan, dan angka itulah yang dicatat. Kalau cuma mau tahu siapa saja yang bisa dicapai, stack boleh",
      },
      {
        title: "Jalannya sendiri",
        prompt:
          "Sekarang kamu mau jalannya, bukan cuma panjangnya. Waktu mencari, `cameFrom` mencatat siapa yang pertama menemukan siapa. Ana itu titik awalnya, jadi dia datang dari `null`, yang artinya memang sengaja kosong. Mulai dari `goal`, push tiap nama ke `way`, dan berjalan mundur sampai tidak ada siapa-siapa lagi sebelumnya. Baris terakhir membaliknya",
        cases: ["cuma satu langkah", "kamu sudah ada di sana"],
        hints: [
          "Kamu tidak tahu harus mundur berapa langkah, cuma tahu berhentinya di mana",
          "cameFrom.get(here) itu orang sebelum ini. Catat dulu posisimu sekarang, baru pindah ke sana",
          "Selama here bukan null: push here ke way, lalu ubah here jadi cameFrom.get(here)",
        ],
      },
      {
        title: "Di peta jalan",
        question:
          "Cara ini kamu pakai untuk peta jalan. Satu jalan melewati 2 kota dan panjangnya 200 km. Jalan lain melewati 5 kota dan panjangnya 60 km. Mana yang ditemukan?",
        options: [
          "Yang 60 km, karena itu yang terpendek",
          "Yang lewat 2 kota",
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
        body: "Sebuah museum di istana tua punya 60 ruangan, dan pengunjungnya sering tersesat. Ana membuat peta untuk HP mereka. Yang dia punya cuma daftar pintu, dan dua ruangan yang dihubungkan tiap pintu. Aplikasinya harus menunjukkan jalan yang melewati paling sedikit ruangan, dan sayap gedung mana yang paling banyak isinya. Kamu membuatnya bagian demi bagian.",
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
          "Sekarang pencariannya, lingkaran demi lingkaran. `cameFrom` memberi tahu untuk tiap ruangan yang kamu capai, dari ruangan mana kamu pertama kali sampai ke situ. Ruangan awal datangnya dari `null`. Tulis yang terjadi setelah sebuah ruangan dapat giliran. `next` itu Map yang barusan kamu buat",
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
        cases: ["kamu sudah ada di sana", "kamu mulai dari gerbang"],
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
        title: "Sayap paling penuh duluan",
        prompt:
          "Layar pertama menampilkan sayap-sayap gedungnya, yang isinya paling banyak di atas. `countAll` itu buatanmu. Urutkan `wings` seperti itu",
        cases: ["bendanya ada jauh di dalam"],
        hints: [
          "sort butuh function yang bilang mana dari dua sayap yang duluan",
          "Yang diterima dua sayap utuh. Angka apa yang kamu mau dari masing-masing? Dan kali ini yang terbesar harus duluan",
          "Panggil wings.sort dengan function yang menerima a dan b, dan mengembalikan countAll(b) - countAll(a)",
        ],
      },
      {
        title: "Jalan yang memutar",
        question:
          "Rekan setimmu membaca kalau `shift` itu lambat, lalu mengubah pencarianmu: sekarang ruangan berikutnya diambil pakai `pop`, dari ujung antrean. Semua pengunjung tetap menemukan kafenya, tapi ada yang disuruh memutari separuh istana. Jelaskan apa yang terjadi, dan apa yang seharusnya dia lakukan.",
        sample:
          "Dengan pop, antreannya jadi tumpukan. Yang diambil ruangan yang terakhir ketemu, jadi dia menyusuri satu lorong sementara ruangan lain masih menunggu. Semua ruangan tetap tercapai, tapi yang dicatat itu jalan pertama yang ketemu, dan jalan itu bisa memutari separuh istana. Yang kamu butuhkan ruangan yang paling lama menunggu, karena dengan begitu kamu maju lingkaran demi lingkaran, dan jalan pertama ke sebuah ruangan itu yang melewati paling sedikit ruangan. Jadi ambil dari depan lagi. Istana ini cuma punya 60 ruangan, dan di situ shift tidak terasa. Kalau nanti antreannya benar-benar panjang, biarkan semuanya di tempatnya dan simpan angka untuk giliran siapa sekarang.",
      },
    ],
  },
}
