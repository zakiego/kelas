import type { LessonTexts } from "@/lessons/all"
import type { basic as english } from "@/lessons/paths/algorithms-basic"

type Slug = (typeof english)["lessons"][number]["slug"]

export const basic: Pick<LessonTexts["paths"]["algorithms"]["lessons"], Slug> =
  {
    "count-the-steps": {
      title: "Hitung langkahnya",
      summary: "Mengukur kerja tanpa jam",
      blocks: [
        {
          title: "Tahun lalu masih cepat",
          body: "Untuk tiap pesanan, sebuah toko menelusuri daftar pelanggannya sampai ketemu orang yang tepat. Waktu pelanggannya baru 10, tidak terasa. Setelah 100.000, halamannya merayap. Kerjanya bertambah berapa banyak? Jam tidak bisa menjawab, karena hasil di HP dan laptop beda. Jadi hitung langkahnya. Seekor semut mencari madu dengan membuka kendi satu per satu, dan tiap kendi itu satu langkah.",
        },
        {
          title: "Hitung tiap kali melihat",
          prompt:
            "`stepsTo` menghitung berapa nama yang kamu lihat sampai ketemu `wanted`. Tulis isi loop-nya: hitung namanya, dan berhenti kalau itu yang dicari. `return` langsung keluar dari loop dan dari function-nya",
          cases: ["nama pertama yang dicari", "namanya tidak ada"],
          hints: [
            "Untuk tiap nama ada dua hal: dihitung, dan dicek apakah itu yang dicari",
            "Nama yang kamu cari juga dihitung satu kali lihat. Jadi mana yang duluan, menghitung atau mengecek?",
            "Tambah steps dengan 1. Setelah itu, kalau name sama dengan wanted, return steps",
          ],
        },
        {
          title: "Nama yang tidak ada",
          question:
            "Toko ini punya 100.000 pelanggan, tidak diurutkan. Kamu mencari Zoe, yang belum pernah belanja. Loop-mu melihat berapa nama?",
          options: [
            "Cuma beberapa, karena cepat ketahuan kalau dia tidak ada",
            "Sekitar 50.000, karena rata-rata orang ketemu di tengah",
            "Semuanya, 100.000",
          ],
          why: "Bisa saja dia ada di urutan terakhir, jadi baru di ujung daftar kamu bisa bilang tidak ada. Ini namanya kasus terburuk. Biasanya kasus ini yang dihitung, karena di saat itulah halamanmu terasa rusak",
        },
        {
          title: "Dua jam",
          question:
            "Ana dan Budi menjalankan pencarian yang sama di daftar yang sama. Laptop Ana butuh 4 milidetik, HP lama Budi butuh 90. Apa yang pasti benar?",
          options: [
            "Jumlah langkah keduanya sama",
            "HP Budi butuh lebih banyak langkah",
            "Laptop Ana bisa melompati sebagian namanya",
          ],
          why: "Kodenya sama dan daftarnya sama, jadi langkahnya juga sama. Yang beda cuma waktu untuk satu langkah, dan itu soal perangkatnya, bukan soal kodemu",
        },
        {
          title: "Kalau daftarnya makin panjang",
          question:
            "Array-mu makin panjang tiap hari. Tugas mana yang langkahnya ikut bertambah?",
          groups: ["Tetap sama", "Ikut bertambah"],
          items: [
            {
              text: "Cetak nama terakhir, pakai `names[names.length - 1]`",
              why: "Kamu tahu nomor slotnya, jadi bisa langsung ke sana tanpa melewati yang lain",
            },
            {
              text: "Cari harga termurah di toko",
              why: "Yang termurah bisa ada di slot mana saja, jadi semua harga harus dilihat",
            },
            {
              text: "Sebutkan jumlah pesanan yang masuk, pakai `orders.length`",
              why: "Array menyimpan panjangnya sendiri. Isinya tidak dihitung ulang waktu kamu bertanya",
            },
            {
              text: "Taruh satu tamu di ujung pakai `push`",
              why: "Tamunya masuk ke slot kosong berikutnya, dan yang lain tidak pindah",
            },
            {
              text: "Pastikan tidak ada pesanan di atas 500",
              why: "Kamu baru bisa bilang tidak ada setelah melihat yang terakhir",
            },
          ],
          hint: "Bisa selesai tanpa melihat isi yang lain?",
        },
      ],
    },
    "loop-in-a-loop": {
      title: "Loop di dalam loop",
      summary:
        "Lihat kenapa membandingkan semua dengan semua cepat jadi kebanyakan",
      blocks: [
        {
          title: "Satu lantai untuk tiap foto",
          body: "Foto mana yang tersimpan dua kali? Ide pertama: ambil satu foto, bawa melewati semuanya, lalu ambil foto berikutnya. Bayangkan sarang semut di mana tiap semut punya lantai sendiri untuk itu. Tambah satu foto, tiap lantai jadi lebih panjang, dan lantainya juga nambah satu. (Kode sungguhan melompati foto yang sedang kamu pegang, tapi hematnya hampir tidak ada.)",
        },
        {
          title: "Teman yang sama",
          prompt:
            "Dua orang ingin tahu siapa teman mereka yang sama. Untuk tiap teman di `mine`, telusuri `yours`. Kalau namanya sama, masukkan ke `shared` dengan push",
          cases: ["tidak ada teman yang sama", "cuma teman terakhir yang sama"],
          hints: [
            "Ambil satu nama dari mine dan bandingkan dengan tiap nama di yours. Lalu nama berikutnya",
            "Itu loop dengan loop lain di dalamnya. Kedua namanya cuma ada di loop yang dalam",
            "Telusuri mine, dan di dalamnya telusuri yours. Kalau kedua namanya sama, push salah satunya ke shared",
          ],
        },
        {
          title: "Temannya makin banyak",
          question:
            "Sekarang temanmu 300 dan teman orang itu 200. Berapa kali bagian dalam kedua loop-mu jalan?",
          options: ["500 kali", "60.000 kali", "90.000 kali"],
          why: "Masing-masing dari 300 nama melewati 200 nama satunya, jadi 300 kali 200. Loop di dalam loop itu perkalian",
        },
        {
          title: "Satu demi satu",
          question: "`orders` berisi 1.000 pesanan. Totalnya berapa putaran?",
          options: ["1.000.000", "1.000", "2.000"],
          why: "Loop kedua baru mulai setelah yang pertama selesai, jadi tinggal dijumlah: 1.000 ditambah 1.000. Yang jadi perkalian cuma loop yang ada di dalam loop lain",
        },
        {
          title: "Berapa putaran",
          prompt:
            "Sebuah laporan menelusuri `n` pesanan satu kali untuk menghitung total. Lalu tiap pesanan dibandingkan dengan semua pesanan, untuk mencari yang dobel. Tulis isi `rounds`: totalnya berapa putaran? Hitung tanpa loop",
          cases: ["pesanannya cuma satu", "pesanannya 2.000"],
          hints: [
            "Ada dua bagian di sini, dan yang satu jalan setelah yang lain",
            "Bagian pertama satu loop. Bagian kedua loop di dalam loop. Mana yang dijumlah, mana yang dikali?",
            "Return n untuk totalnya, ditambah n kali n untuk yang dobel",
          ],
        },
      ],
    },
    "twice-the-data": {
      title: "Datanya dua kali lipat",
      summary: "Tanyakan apa yang terjadi kalau daftarnya jadi dua kali lipat",
      blocks: [
        {
          title: "Pertanyaan yang tepat",
          body: "Satu hitungan saja belum bilang banyak. Jadi tanyakan: langkahnya jadi berapa kalau daftarnya dua kali lebih panjang? Mengambil yang pertama tetap satu langkah. Melewati semuanya jadi dua kali lipat. Membandingkan semua dengan semua jadi empat kali lipat. Begitulah kerja kode bertumbuh, dan itu yang menentukan apakah halamanmu masih lancar tahun depan.",
          code: "isi daftar              100      200\n\nambil yang pertama        1        1\nlewati semuanya         100      200\nsemua dengan semua   10.000   40.000",
        },
        {
          title: "Tebak yang berikutnya",
          question:
            "Kamu tidak melihat kodenya, cuma hitungannya: 5.000 langkah untuk 100 pesanan dan 20.000 langkah untuk 200. Untuk 400 berapa?",
          options: ["40.000", "80.000", "320.000"],
          why: "Pesanannya dua kali lipat, langkahnya jadi empat kali. Kalau pesanannya dobel lagi, berarti empat kali 20.000",
        },
        {
          title: "Waktu daftarnya jadi dobel",
          question:
            "Semua daftar di sini jadi dua kali lebih panjang. Langkahnya jadi berapa?",
          groups: ["Sama saja", "Dua kali", "Sekitar 4 kali"],
          items: [
            {
              text: "Telusuri semua pesanan untuk totalnya, lalu telusuri semuanya lagi untuk yang termahal",
              why: "Satu putaran setelah yang lain. Keduanya makin panjang, tapi tetap cuma ada dua",
            },
            {
              text: "Bandingkan tiap foto dengan semua foto, untuk mencari yang dobel",
              why: "Fotonya lebih banyak, dan tiap foto harus melewati deretan yang lebih panjang",
            },
            {
              text: "Tampilkan sepuluh postingan pertama di feed",
              why: "Memang loop, tapi selalu berhenti setelah sepuluh, sepanjang apa pun feed-nya",
            },
            {
              text: "Kirim satu pengingat ke tiap pelanggan",
              why: "Tiap pelanggan baru menambah satu pengingat, dan yang lain tidak berubah",
            },
            {
              text: "Setiap pemain di klub bertanding melawan semua pemain lain",
              why: "Tiap pemain baru harus bertemu semua yang sudah ada",
            },
            {
              text: "Tampilkan pesan terbaru, yang selalu ada di ujung array",
              why: "Kamu tahu slotnya, jadi pesan yang lama tidak perlu dilewati",
            },
          ],
          hint: "Bayangkan daftar berisi 10 dan daftar berisi 20. Masing-masing berapa langkah?",
        },
        {
          title: "Komputer yang lebih cepat",
          question:
            "Halamanmu membandingkan tiap nama dengan semua nama. Untuk 10.000 nama butuh satu detik. Kamu beli komputer yang 100 kali lebih cepat. Dalam satu detik dia sanggup berapa nama?",
          options: ["100.000", "1.000.000", "Tetap 10.000"],
          why: "Dia sanggup 100 kali lebih banyak langkah, tapi 10 kali lebih banyak nama saja sudah butuh 100 kali langkahnya. Jadi komputer yang 100 kali lebih cepat cuma memberimu 10 kali lebih banyak nama",
        },
        {
          title: "Masih kuat atau tidak",
          prompt:
            "Seseorang menghitung langkah sebuah program dua kali: `first` untuk 100 data dan `second` untuk 200 data. Di program ini, tiap kali datanya dobel, langkahnya naik dengan kelipatan yang sama. Tulis isi `next`: berapa langkah untuk 400 data?",
          cases: ["hitungannya tetap 3", "naiknya dari 50 ke 400"],
          hints: [
            "Hitungan kedua itu berapa kali hitungan pertama? Hal yang sama terjadi sekali lagi",
            "Untuk tahu berapa kali lipatnya, bagi hitungan kedua dengan yang pertama",
            "Bagi second dengan first, lalu kalikan second dengan hasilnya",
          ],
        },
      ],
    },
    "hidden-loops": {
      title: "Loop yang tidak kelihatan",
      summary: "Satu kata di kodemu bisa jadi perjalanan panjang",
      blocks: [
        {
          title: "Satu kata, banyak langkah",
          body: "`includes` memberi tahu apakah sesuatu ada di array. Buatmu cuma satu kata, tapi bukan satu langkah. Cara kerjanya seperti semut dengan kendinya: isinya dilihat satu per satu sampai ketemu, atau sampai habis. Jadi `includes` di dalam loop itu sama dengan loop di dalam loop, cuma salah satunya tidak kelihatan.",
          code: 'const names = ["ana", "budi", "eka"]\n\nconsole.log(names.includes("budi")) // true, 2 langkah\nconsole.log(names.includes("zoe")) // false, 3 langkah',
        },
        {
          title: "Sudah dipakai belum",
          prompt:
            "Seseorang memilih nama untuk akunnya. Tulis isi `isFree`: hasilnya `true` kalau nama itu belum ada di `taken`",
          cases: ["belum ada yang punya akun", "ada yang mau pakai nama ana"],
          hints: [
            "includes menjawab pertanyaan kebalikannya. Pertanyaan apa itu?",
            "Hasilnya true kalau namanya sudah dipakai. Ada tanda yang membalik jawaban",
            "Return tanda seru, lalu taken.includes(name)",
          ],
        },
        {
          title: "Simpan satu kali saja",
          prompt:
            "Ada orang yang mendaftar dua kali. Isi `result` dengan tiap nama dari `signups` satu kali saja, urutannya sesuai waktu mereka datang",
          cases: ["ada satu orang yang mendaftar tiga kali"],
          hints: [
            "Telusuri pendaftarannya, dan tambahkan nama cuma kalau masih baru",
            "Masih baru artinya belum ada di result. Pertanyaannya mirip dengan langkah tadi",
            "Telusuri signups dengan loop. Kalau result belum punya namanya, push",
          ],
        },
        {
          title: "Hitung perjalanannya",
          question:
            "Tiap email dari 1.000 email dicek ke 5.000 alamat yang diblokir. Tidak ada yang diblokir. Berapa langkah yang habis di dalam `includes`?",
          options: ["5.000.000", "6.000", "25.000.000"],
          why: "Tidak ada yang ketemu, jadi tiap includes berjalan sampai ujung: 5.000 langkah, seribu kali",
        },
        {
          title: "Feed yang makin lambat",
          question:
            "Sebuah feed menambah 20 postingan tiap kali kamu scroll. Lalu dia menelusuri seluruh feed dan menyimpan tiap postingan satu kali, pakai `includes`, seperti yang barusan kamu buat. Awalnya lancar. Lama-lama tiap scroll terasa macet. Kenapa?",
          options: [
            "push butuh waktu lebih lama kalau array-nya makin panjang",
            "includes cuma sanggup untuk array yang pendek",
            "Postingannya dua kali lipat berarti empat kali lebih banyak yang dilihat",
          ],
          why: "Tiap postingan dicari di antara postingan sebelumnya. Dengan 100 postingan itu sekitar 5.000 kali lihat, dengan 10.000 jadi 50 juta, di tiap scroll. push cuma mengisi slot berikutnya",
        },
      ],
    },
    remember: {
      title: "Ingat yang sudah lewat",
      summary: "Tahu dalam satu langkah apakah sesuatu sudah pernah lewat",
      blocks: [
        {
          title: "Penjaga yang kenal semua orang",
          body: "Siapa yang sudah masuk? Bisa saja kamu melewati semua orang. Bisa juga ada penjaga dengan papan, dan tiap nama punya gantungan sendiri. Dia melihat gantungan itu dan langsung tahu. Di JavaScript namanya `Set`. `new Set()` membuat yang masih kosong, `add` memasukkan sesuatu, dan `has` menjawab ada atau tidak, kira-kira dalam satu langkah, sebanyak apa pun isinya.",
        },
        {
          title: "Yang pertama balik lagi",
          prompt:
            "`firstTwice` mengembalikan nama pertama yang lewat untuk kedua kalinya. Tulis isi loop-nya. Satu kali menelusuri `names` harus cukup, jadi tanya saja ke `seen`. Kodemu juga dijalankan dengan 1.000 nama, dan putarannya kami hitung",
          cases: ["nama terakhir yang balik lagi", "tidak ada yang balik lagi"],
          work: "1.000 nama",
          hints: [
            "Untuk tiap nama ada dua pertanyaan: apa aku sudah kenal kamu, dan bagaimana aku bisa kenal kamu nanti?",
            "Tanya seen dulu. Kalau namanya kamu tambahkan sebelum bertanya, semua nama kelihatan sudah pernah lewat",
            "Kalau seen punya namanya, return nama itu. Setelah itu, tambahkan namanya ke seen",
          ],
        },
        {
          title: "Satu kali saja, tapi cepat",
          prompt:
            "Tulis isi `once`: tiap nama satu kali saja, urutannya sesuai waktu datang. Pakai `includes` butuh 500.500 langkah untuk 1.000 nama. Sekarang harus sekitar 1.000",
          cases: ["ada nama yang datang tiga kali"],
          work: "1.000 nama",
          hints: [
            "Loop-nya sama seperti tadi. Yang lambat itu caramu bertanya apakah sebuah nama sudah kamu kenal",
            "Pakai array untuk jawabannya dan Set untuk yang sudah kamu lihat. Dua-duanya perlu",
            "Buat Set baru. Untuk tiap nama: kalau Set belum punya, push ke result. Lalu tambahkan ke Set",
          ],
        },
        {
          title: "Bayarannya",
          question:
            "Dengan `Set`, langkahnya jadi 500 kali lebih sedikit. Apa bayarannya?",
          options: [
            "Tidak ada, semuanya jadi lebih bagus",
            "Memori, karena tiap nama sekarang disimpan di dua tempat",
            "Urutannya, karena namanya jadi acak",
          ],
          why: "Kamu menukar memori dengan langkah. Kalau namanya jutaan, simpanan kedua itu bisa jadi masalah. Dan satu langkah di Set sedikit lebih berat daripada sekali lihat di array, jadi untuk daftar yang kecil sekali tidak ada untungnya",
        },
        {
          title: "Teman yang sama, akun besar",
          prompt:
            "Dua orang masing-masing punya 1.000 teman, dan loop di dalam loop butuh satu juta langkah. Tulis isi `sharedFriends` supaya cukup beberapa ribu, dengan urutan nama seperti di `mine`. `new Set(yours)` langsung membuat Set dari satu array",
          cases: ["tidak ada teman yang sama"],
          work: "masing-masing 1.000 teman",
          hints: [
            "Pertanyaannya sama sampai seribu kali: apa nama ini ada di daftar satunya? Buat pengecekannya cepat dulu",
            "Membuat Set menelusuri seluruh daftar satu kali. Jadi baris itu harus di mana, di dalam loop atau sebelumnya?",
            "Sebelum loop, buat Set dari yours. Lalu telusuri mine, dan push namanya kalau Set punya",
          ],
        },
      ],
    },
    "repeat-until": {
      title: "Ulangi sampai",
      summary: "Jalan terus sampai sesuatu terpenuhi, berapa pun putarannya",
      blocks: [
        {
          title: "Remah yang kebesaran",
          body: "Seekor semut menemukan remah 64 gram, padahal dia cuma kuat 10. Dia menggigitnya jadi dua, lalu jadi dua lagi, sampai cukup ringan. Dari awal dia tidak tahu harus berapa kali. `for...of` butuh daftar, tapi `while` cuma butuh pertanyaan: dia berputar selama jawabannya true. Di dalam loop harus ada yang berubah, supaya akhirnya berhenti.",
        },
        {
          title: "Ada yang kurang",
          question: "Kode ini melakukan apa?",
          options: [
            "Mencetak 3, 2, 1",
            "Mencetak 3 satu kali",
            "Mencetak 3 dan tidak pernah berhenti",
          ],
          why: "Tidak ada yang mengubah left di dalam loop, jadi pertanyaannya selalu dapat jawaban yang sama. Loop for...of selesai waktu daftarnya habis. Loop while cuma selesai kalau kamu yang membuatnya selesai",
        },
        {
          title: "Sampai tinggal satu",
          prompt:
            "Tulis isi `halvings`: berapa kali `n` bisa dibagi dua sampai jadi 1 atau kurang?",
          cases: ["n-nya 1", "n-nya 100"],
          hints: [
            "Kamu tidak tahu butuh berapa putaran, cuma tahu kapan harus berhenti",
            "Pertanyaan setelah while harus true selama kamu masih mau lanjut. Kapan masih ada yang bisa dibagi?",
            "Selama n lebih dari 1: bagi n dengan 2, dan tambah count dengan 1",
          ],
        },
        {
          title: "Dari seribu ke sejuta",
          question:
            "Untuk seribu, function-mu menjawab 10. Sejuta itu seribu kalinya. Berapa kali sejuta bisa dibagi dua?",
          options: ["20 kali", "10.000 kali", "500.000 kali"],
          why: "Sepuluh kali dibagi dua, sejuta jadi sekitar seribu, dan sisanya kamu sudah tahu: sepuluh lagi. Tiap kali angkanya jadi dobel, cuma nambah satu kali bagi",
        },
        {
          title: "Sampai penuh",
          prompt:
            "Sebuah aplikasi baru punya `users` orang, dan jumlahnya dobel tiap bulan. Servernya sanggup menampung `limit` orang. Tulis isi `monthsLeft`: setelah berapa bulan jumlahnya lebih dari itu? `<=` artinya paling banyak",
          cases: ["jumlahnya pas di batas", "dari awal sudah kebanyakan"],
          hints: [
            "Tiap putaran itu satu bulan. Apa yang berubah dalam sebulan, dan kapan kamu berhenti?",
            "Kalau jumlahnya pas sama dengan batas, itu masih muat. Jadi kapan kamu lanjut?",
            "Selama users paling banyak sama dengan limit: kalikan users dengan 2, dan tambah months dengan 1",
          ],
        },
      ],
    },
    "cut-in-half": {
      title: "Bagi dua terus",
      summary: "Temukan satu di antara sejuta dengan 20 kali lihat",
      blocks: [
        {
          title: "Buka yang di tengah",
          body: "Kalau kendinya berjajar dari yang ringan sampai yang berat, semut tidak mulai dari yang pertama. Dia membuka yang di tengah. Terlalu ringan? Berarti semua yang sebelumnya juga terlalu ringan, dan setengah deretan langsung gugur. Sisanya dia cari dengan cara yang sama. Ini namanya binary search, dan cuma bisa kalau daftarnya terurut.",
        },
        {
          title: "Bisa dipakai di mana",
          question: "Di daftar mana kamu bisa mencari dengan cara ini?",
          options: [
            "Pesan yang diurutkan menurut jam kirim, untuk mencari yang dikirim jam 3",
            "Pengguna yang diurutkan menurut waktu daftar, untuk mencari yang namanya Maya",
            "Foto yang diurutkan menurut tanggal, untuk mencari file terbesar",
          ],
          why: "Sekali lihat baru berguna kalau kamu jadi tahu harus ke sisi mana. Jadi daftarnya harus diurutkan menurut hal yang kamu cari",
        },
        {
          title: "Cari tengahnya",
          prompt:
            "`low` dan `high` itu slot pertama dan terakhir yang masih mungkin. Buat const `mid` yang isinya slot di tengah. Tengahnya 0 dan 5 itu dua setengah, dan slot seperti itu tidak ada. `Math.floor(2.5)` hasilnya 2",
          cases: ["dari slot 7 sampai slot 10", "tinggal satu slot"],
          hints: [
            "Tengah dari dua angka itu sama dengan rata-ratanya",
            "Jumlahkan, lalu bagi dua. Tanda kurung membuat penjumlahannya jalan duluan",
            "Buat const bernama mid: Math.floor dari (low + high) / 2",
          ],
        },
        {
          title: "Setengah mana yang gugur",
          prompt:
            'Nama di tengah bukan yang dicari. Geser `low` atau `high`, supaya yang tersisa cuma setengah yang masih mungkin berisi `wanted`. Semua namanya huruf kecil, jadi `<` mengikuti urutan abjad: `"ana" < "budi"` itu true. Kami menghitung berapa kali kamu melihat di 1.000 nama',
          cases: ["yang dicari paling depan", "yang dicari paling belakang"],
          work: "1.000 nama",
          hints: [
            "Nama di tengah itu sebelum atau sesudah yang kamu cari? Dari situ ketahuan sisi mana yang gugur",
            "Yang di tengah juga gugur, karena barusan kamu lihat. Jadi batas barunya tepat di sebelahnya",
            "Kalau names[mid] < wanted, low jadi mid + 1. Kalau tidak, high jadi mid - 1",
          ],
        },
        {
          title: "Belum diurutkan",
          question:
            "Kamu punya 50.000 pesanan yang acak, dan perlu mencari satu saja, sekali ini. Mana yang paling sedikit kerjanya?",
          options: [
            "Urutkan dulu, lalu cari dengan bagi dua",
            "Langsung cari dengan bagi dua, itu lebih cepat",
            "Telusuri dari awal",
          ],
          why: "Untuk mengurutkan, semuanya harus dilihat paling tidak satu kali, dan itu saja sudah sebanyak menelusuri. Mengurutkan baru untung kalau kamu mencari di daftar yang sama berkali-kali, dan Set juga begitu. Bedanya, daftar yang terurut juga memberi tahu posisinya dan apa yang ada di sebelahnya",
        },
        {
          title: "Rilis mana yang merusaknya",
          prompt:
            "Aplikasimu rusak, padahal di rilis 1 masih jalan. Mencoba satu rilis butuh sepuluh menit. Setelah rilis rusak yang pertama, semuanya rusak. Panggil `isBroken` dengan sebuah nomor, dan hasilnya `true` kalau rilis itu rusak. Lengkapi `firstBroken`: geser `low` atau `high`, supaya keduanya berakhir di rilis rusak yang pertama",
          cases: ["cuma rilis terakhir yang rusak", "yang merusak rilis 2"],
          work: "1.000 rilis",
          hints: [
            "Misalkan yang di tengah rusak. Rilis mana yang masih mungkin jadi yang pertama rusak?",
            "Yang di tengah dan rusak bisa jadi justru yang pertama, jadi jangan dibuang. Yang masih jalan tidak mungkin",
            "Kalau isBroken(mid), high jadi mid. Kalau tidak, low jadi mid + 1",
          ],
        },
      ],
    },
    "big-o": {
      title: "Big O",
      summary: "Nama pendek untuk cara kerja kode bertumbuh",
      blocks: [
        {
          title: "Nama untuk yang sudah kamu tahu",
          body: "Kamu sudah melihat empat cara bertumbuh, dan semuanya punya nama. `n` itu jumlah isi daftarnya. O(1) selalu sama. O(log n) itu berapa kali n bisa dibagi dua, jadi daftar yang dobel cuma nambah satu langkah. O(n) melewati semuanya. O(n²) membandingkan semua dengan semua. Nama-nama ini disebut Big O.",
        },
        {
          title: "Beri nama yang pas",
          question: "`n` itu jumlah isi daftarnya. Nama mana yang cocok?",
          groups: ["O(log n)", "O(n)", "O(n²)"],
          items: [
            {
              text: "Mencari kata di kamus cetak dengan membuka bagian tengahnya, berulang-ulang",
              why: "Tiap kali melihat, setengah halamannya gugur",
            },
            {
              text: "Memanggil `includes` di daftar alamat yang diblokir, satu kali",
              why: "Cuma satu kata, tapi alamatnya dilewati satu per satu",
            },
            {
              text: "Untuk tiap tamu, pakai `includes` di daftar yang sama panjangnya, untuk mengecek apakah dia sudah bayar",
              why: "Loop-nya melewati semua tamu, dan tiap kali daftar satunya ditelusuri lagi",
            },
            {
              text: "Memasukkan semua nama ke `Set`, lalu menelusurinya sekali lagi",
              why: "Dua putaran, satu setelah yang lain. Bertanya ke Set kira-kira satu langkah",
            },
            {
              text: "Membandingkan tiap lagu dengan semua lagu, untuk mencari yang mirip",
              why: "Lagunya dua kali lipat, pasangannya jadi empat kali lipat",
            },
          ],
          hint: "Langkahnya jadi berapa kalau daftarnya dua kali lebih panjang?",
        },
        {
          title: "Ambil yang paling cepat bertumbuh",
          body: "Laporanmu butuh n + n × n putaran. Dengan 10 pesanan, bagian pertama itu 10 dari 110. Dengan 1.000 pesanan, cuma 1.000 dari 1.001.000, dan tidak terasa lagi. Jadi yang masuk ke namanya cuma bagian yang paling cepat bertumbuh: O(n²). Angka di depannya juga dibuang. Dua putaran itu 2n langkah, tapi data dua kali lipat tetap jadi kerja dua kali lipat: O(n).",
        },
        {
          title: "Dua loop",
          question: "`orders` berisi `n` pesanan. Ini namanya apa?",
          options: [
            "O(n²), karena ada loop di dalam loop",
            "O(n), karena loop yang dalam selalu 7 putaran",
            "O(1), karena seminggu selalu 7 hari",
          ],
          why: "Jangan menghitung jumlah loop, tapi tanyakan apa yang terjadi kalau pesanannya dobel. Seminggu tidak jadi lebih panjang, jadi 7 putaran untuk tiap pesanan, dan angka 7-nya dibuang",
        },
        {
          title: "Mana yang lebih cepat",
          question:
            "Program A itu O(n) dan program B itu O(n²). Keduanya kamu jalankan dengan daftar 5 nama. Mana yang selesai duluan?",
          options: [
            "A, karena O(n) yang lebih cepat",
            "Sama saja, karena 5 terlalu sedikit",
            "Belum bisa dipastikan dari sini",
          ],
          why: "Big O bilang bagaimana kerjanya bertumbuh, bukan berapa lama. Bisa saja A melakukan hal yang lambat untuk tiap nama. Tapi kalau namanya cukup banyak, A pasti menang",
        },
        {
          title: "Tanya papannya",
          question:
            "Kamu bertanya ke sebuah `Set` berisi `n` nama apakah dia punya nama tertentu, pakai `has`. Ini namanya apa?",
          options: [
            "O(n), karena namanya harus dilihat satu per satu",
            "O(1), karena langsung ke tempat nama itu seharusnya ada",
            "O(log n), karena namanya dibagi dua terus",
          ],
          why: "Namanya dua kali lipat, tetap kira-kira satu langkah. Membuat Set-nya beda lagi: tiap nama harus dimasukkan satu kali, jadi itu O(n)",
        },
        {
          title: "Di laptopku cepat, kok",
          question:
            'Rekan setimmu membuat halaman yang membandingkan tiap pelanggan dengan semua pelanggan. Katanya: "Aman, di laptopku cuma sepersepuluh detik." Dia mencobanya dengan 3.000 pelanggan, padahal tokonya punya 300.000. Kamu bilang apa?',
          sample:
            "Percobaanmu cuma membuktikan kalau 3.000 pelanggan itu aman. Tiap pelanggan dibandingkan dengan semuanya, jadi ini O(n²): pelanggan 10 kali lipat berarti langkahnya 100 kali lipat. Pelanggan toko ini 100 kali lebih banyak dari percobaanmu, jadi kerjanya sekitar 10.000 kali lipat, dan sepersepuluh detik berubah jadi seperempat jam. Laptop yang lebih cepat cuma menunda masalahnya sedikit. Mending simpan yang sudah dilihat di sebuah Set, jadi pelanggannya cukup ditelusuri satu kali.",
        },
      ],
    },
    "fast-enough": {
      title: "Sudah cukup cepat",
      summary: "Tahu kapan cara yang sederhana justru yang paling pas",
      blocks: [
        {
          title: "Tiga kendi tidak butuh rencana",
          body: "Kalau kendinya cuma tiga, semut langsung membukanya. Cara yang pintar ada harganya: kodenya lebih panjang, lebih gampang salah, butuh memori tambahan atau daftar yang harus terus diurutkan. Jadi tanya tiga hal dulu. Daftarnya bisa sepanjang apa? Kodenya jalan seberapa sering? Ada yang menunggu? Sering kali loop sederhana jawaban yang lebih bagus.",
        },
        {
          title: "Perlu dikejar atau tidak",
          question:
            "Semuanya jalan, dan semuanya ditulis dengan cara sederhana.",
          groups: ["Biarkan saja", "Percepat"],
          items: [
            {
              text: "Tiap makanan di menu berisi 12 dibandingkan dengan semua makanan di menu, waktu kafenya buka",
              why: "144 langkah, sekali sehari. Menu tidak akan cukup panjang sampai terasa lambat",
            },
            {
              text: "Tiap kali orang mengetik satu huruf, masing-masing dari 20.000 produk dibandingkan dengan semua yang lain",
              why: "Itu 400 juta langkah sementara orangnya menunggu, dan diulang lagi di huruf berikutnya",
            },
            {
              text: "Skrip yang kamu jalankan sekali malam ini butuh empat menit, lalu kamu hapus",
              why: "Empat menit waktu komputer lebih murah daripada satu jam waktumu",
            },
            {
              text: "Waktu halaman dibuka, tiap pesanan dibandingkan dengan semua pesanan, dan tiap hari pesanannya nambah",
              why: "Minggu ini masih aman. Tapi daftarnya terus memanjang, dan orang menunggu halamannya",
            },
            {
              text: "Kalender punya loop 7 hari di dalam loop 24 jam",
              why: "Loop di dalam loop, tapi ujung keduanya tidak pernah bergeser: 168 putaran",
            },
          ],
          hint: "Daftarnya bisa sepanjang apa, jalannya seberapa sering, dan siapa yang menunggu?",
        },
        {
          title: "Mulai dari mana",
          question:
            "Sebuah halaman melakukan tiga hal ini dan terasa lambat. Mana yang kamu perbaiki duluan?",
          options: [
            "Loop di dalam loop untuk 40 menu",
            "Satu putaran melewati 200.000 pesanan",
            "Masing-masing dari 5.000 pelanggan dibandingkan dengan 5.000 pesanan",
          ],
          why: "Masukkan angkanya: 1.600 langkah, 200.000 langkah, dan 25.000.000 langkah. Namanya bilang cara kerjanya bertumbuh, tapi kamu tetap harus tahu daftarnya sepanjang apa",
        },
        {
          title: "Siapa yang belum pernah pesan",
          prompt:
            "Yang ini perlu dipercepat. `customers` itu semua nama, `ordered` itu nama-nama di pesanan. Tulis isi `quiet`: pelanggan yang belum pernah pesan. Harus tetap cepat walau kedua daftarnya berisi 1.000 nama",
          cases: ["belum ada yang pesan"],
          work: "1.000 nama di kedua daftar",
          hints: [
            "Untuk tiap pelanggan pertanyaannya sama. Bagaimana caranya supaya menjawabnya cepat?",
            "Mirip dengan teman yang sama, cuma sekarang yang kamu ambil justru yang tidak ada di daftar satunya",
            "Buat Set dari ordered sebelum loop. Lalu push tiap pelanggan yang tidak ada di Set itu",
          ],
        },
        {
          title: "Tulis ulang supaya canggih",
          question:
            'Sebuah aplikasi punya 20 pengaturan dan mencari salah satunya menurut nama, dengan menelusuri semuanya. Rekan setimmu mau menyimpan pengaturannya terurut dan mencarinya dengan bagi dua, "karena O(log n) lebih bagus daripada O(n)". Kamu bilang apa?',
          sample:
            "Betul, O(log n) bertumbuh lebih pelan, tapi di sini tidak ada yang bertumbuh. Pengaturannya 20, tahun depan mungkin 25. Jadi 20 kali lihat dibanding sekitar 5, dan tidak ada orang yang bisa merasakan bedanya. Sebagai gantinya kita harus menjaga daftarnya tetap terurut dan merawat kode yang gampang salah. Di sini aku tetap pakai loop sederhana, dan idemu kita pakai di tempat yang daftarnya panjang, misalnya mencari satu dari semua pesanan kita.",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Daftar tamu",
      summary: "Buat pintu masuk festival lancar lagi",
      blocks: [
        {
          title: "Antrean di gerbang",
          body: "Budi membuat aplikasi pintu masuk untuk sebuah festival. Tiap kali tiket dipindai, aplikasinya mencari kursi tamu itu dan menghitung ulang kursi mana yang masih kosong. Tahun lalu tamunya 500, dan semuanya lancar. Tahun ini 20.000, dan waktu gladi bersih antreannya tidak bergerak. Semuanya ditulis dengan cara sederhana. Kamu memperbaikinya satu per satu.",
        },
        {
          title: "Kerja satu kali pindai",
          question:
            "Ini jalan tiap kali satu tiket dipindai. Hari sudah malam, dan hampir semua dari 20.000 tamu sudah masuk. Satu kali pindai butuh sekitar berapa langkah?",
          options: [
            "20.000, satu untuk tiap tamu",
            "40.000, semua tamu ditambah yang sudah datang",
            "200.000.000, tiap tamu dicari di antara yang sudah datang",
          ],
          why: "includes juga berjalan, jadi ini loop di dalam loop. Tamu yang sudah masuk rata-rata ketemu di tengah: 20.000 kali 10.000. Tahun lalu cuma 500 kali 250, jadi tamu 40 kali lipat berarti kerja 1.600 kali lipat",
        },
        {
          title: "Kursi yang kosong",
          prompt:
            "Tulis isi `emptySeats`: `seat` dari tiap tamu yang namanya belum ada di `arrived`, dengan urutan seperti di `guests`. Harus tetap cepat walau daftarnya panjang",
          cases: ["semua sudah masuk", "gerbangnya baru dibuka"],
          work: "1.000 tamu dan 900 sudah masuk",
          hints: [
            "Untuk tiap tamu cuma ada satu pertanyaan: kamu sudah masuk?",
            "Buat pengecekannya cepat sebelum kamu mulai bertanya. Lalu apa yang masuk ke hasilnya, tamunya atau kursinya?",
            "Buat Set dari arrived. Telusuri guests, push guest.seat kalau Set tidak punya guest.name, dan kembalikan hasilnya",
          ],
        },
        {
          title: "Cari kursinya",
          prompt:
            "Di gerbang, tamunya diurutkan menurut nama. Lengkapi `seatOf`: kembalikan `seat` milik tamu itu, atau geser `low` atau `high` lalu lihat lagi. Kami menghitung berapa kali kamu melihat di 1.000 tamu",
          cases: ["yang datang tamu paling depan di daftar"],
          work: "1.000 tamu",
          hints: [
            "Ada tiga kemungkinan: ini tamunya, tamunya ada setelah ini, atau tamunya ada sebelum ini",
            "Daftarnya diurutkan menurut nama, jadi bandingkan guest.name dengan name. Sekali lihat, setengah daftar gugur",
            "Return guest.seat kalau namanya sama. Kalau guest.name < name, low jadi mid + 1. Kalau tidak, high jadi mid - 1",
          ],
        },
        {
          title: "Berapa kali lihat",
          prompt:
            "Panitia bertanya, gerbangmu yang baru paling banyak butuh berapa kali lihat? Tiap kali lihat menyisakan setengah tamunya, dibulatkan ke bawah, dan selesai kalau sudah tidak ada yang tersisa. Tulis isi `looksFor`, untuk `n` tamu",
          cases: ["tamunya cuma satu", "tamunya 40.000"],
          hints: [
            "Dari awal kamu tidak tahu butuh berapa putaran. Loop mana yang cocok untuk itu?",
            "Tiap putaran, n jadi setengahnya, dan Math.floor membulatkannya ke bawah. Kapan sudah tidak ada yang tersisa?",
            "Mulai penghitungnya dari 0. Selama n lebih dari 0: ubah n jadi Math.floor(n / 2), dan tambah satu hitungan. Kembalikan hitungannya",
          ],
        },
        {
          title: "Jelaskan ke panitia",
          question:
            "Tahun depan tamunya 40.000, dua kali lipat. Panitia mau tetap memakai aplikasi lama dan menyewa komputer yang dua kali lebih cepat. Untuk mencari kursi kosong, aplikasi lama mencari tiap tamu pakai `includes`, dan itu sudah kamu ubah. Apakah menyewa itu rencana yang bagus? Jelaskan bagaimana cara lama dan cara baru bertumbuh. Daftar 15 penjual makanan juga masih dicari dengan cara sederhana. Perlu kamu ubah?",
          sample:
            "Menurutku jangan menyewa. Aplikasi lama menelusuri lagi tamu yang sudah datang untuk tiap tamu, jadi itu O(n²). Tamu dua kali lipat berarti kerja empat kali lipat, dan komputer yang dua kali lebih cepat tetap butuh waktu dua kali lebih lama. Yang baru memasukkan semua yang sudah datang ke Set dan bertanya satu kali untuk tiap tamu. Itu O(n), jadi tamu dua kali lipat berarti kerja dua kali lipat, dan mulainya dari angka yang kecil sekali. Daftar penjual makanan biarkan saja. Lima belas kali lihat itu bukan apa-apa, dan kode yang sederhana lebih gampang diubah di hari acaranya.",
        },
      ],
    },
  }
