import type { LessonTexts } from "@/lessons/all"

export const hashing: LessonTexts["paths"]["hashing"] = {
  title: "Cara kerja hashing",
  summary:
    "Pelajari apa itu hash dan apa gunanya, lalu buat hash kecil sendiri",
  levels: {
    basic: {
      goal: "mengecek dengan hash apakah sebuah file diubah, dan menjelaskan kenapa situs menyimpan hash dari password-mu",
    },
    intermediate: {
      goal: "membuat hash function kecil dan menjelaskan kenapa itu terlalu lemah untuk password",
      needs: "Loop dan function di JavaScript",
    },
  },
  lessons: {
    what: {
      title: "Apa itu hash",
      summary: "Lihat bagaimana teks apa pun berubah jadi kode 64 karakter",
      blocks: [
        {
          title: "Hash itu kode pendek yang dibuat dari sebuah teks",
          body: "Hash function itu program kecil. Kamu memberinya teks atau file, lalu program itu menghitung sederet huruf dan angka dari isinya. Deretan itu namanya hash. Hash function ada banyak. Pelajaran ini memakai SHA-256, yang sangat umum dipakai, dan hash-nya selalu 64 karakter.\n\nJadi panjang teksnya tidak berpengaruh. `hi` cuma 2 karakter, dan hash-nya 64. Buku berisi 500.000 karakter juga dapat hash 64 karakter.\n\nDi gambar ini, setiap teks meninggalkan sidik jari di sebuah kartu. Sidik jari itu hash-nya. Setiap teks punya sidik jari sendiri, dan semua kartunya sama besar, karena panjang semua hash sama.",
        },
        { title: "Ketik sebuah teks dan lihat hash-nya" },
        {
          title: "Hash dari foto dan dari film",
          question:
            "Kamu membuat hash dari foto kecil dan dari film dua jam, keduanya dengan SHA-256. Hash mana yang lebih panjang?",
          options: ["Panjangnya sama", "Hash filmnya", "Hash fotonya"],
          why: "SHA-256 selalu menghasilkan 64 karakter, entah filenya kecil atau besar sekali. Filmnya memang jauh lebih besar dari fotonya, tapi hash bukan salinan yang diperkecil. Hash itu kode yang dihitung dari isinya, dan panjangnya tetap",
        },
      ],
    },
    same: {
      title: "Teks yang sama selalu memberi hash yang sama",
      summary: "Lihat cara komputer mengecek apakah dua file isinya sama",
      blocks: [
        {
          title: "Membandingkan dua file lewat hash-nya",
          body: "Di hash function tidak ada yang acak. Hash dari `cat` selalu diawali `77af778b`, hari ini atau tahun depan, di HP-mu atau di komputer lain.\n\nKarena itu hash berguna untuk membandingkan. Misalnya kamu mau tahu apakah dua file besar isinya sama. Buat hash dari keduanya, lalu bandingkan kedua hash yang pendek itu. Pembuat aplikasi juga bisa menampilkan hash aplikasinya di situs mereka. Kamu membuat hash dari file yang kamu download, dan kalau kedua hash itu sama, berarti filenya sama.\n\nDi gambar ini, teks `cat` itu resepnya, huruf-hurufnya itu bahannya, dan ovennya itu hash function. Pola di atas kue itu hash-nya. Resep yang sama selalu menghasilkan pola yang sama.",
        },
        { title: "Ketik teks yang sama lalu bandingkan hash-nya" },
        {
          title: "Dua file dengan satu hash",
          question:
            "Dua file di laptopmu namanya beda, tapi hash SHA-256-nya sama. Apa artinya?",
          options: [
            "Hash function-nya salah hitung",
            "File yang satu adalah zip dari yang lain",
            "Isi kedua file itu sama",
          ],
          why: "Hash dihitung dari isi file, jadi dua file yang isinya sama dapat hash yang sama, apa pun namanya. Bisakah dua file yang beda kebetulan dapat hash SHA-256 yang sama? Peluangnya begitu kecil sampai tidak terjadi di dunia nyata. File zip isinya sudah beda, jadi hash-nya juga beda",
        },
      ],
    },
    change: {
      title: "Satu huruf mengubah seluruh hash",
      summary:
        "Lihat kenapa hash tidak memberi tahu seberapa banyak yang diubah",
      blocks: [
        {
          title: "Teks yang mirip dapat hash yang jauh berbeda",
          body: "`hello` dan `hellp` cuma beda satu huruf. Mungkin kamu mengira hash-nya juga hampir sama, ternyata tidak. Yang pertama diawali `2cf24dba`, yang kedua `fdd7585e`, dan 63 dari 64 karakternya beda. SHA-256 memang dibuat supaya setiap bagian teks berpengaruh ke seluruh hash.\n\nJadi membandingkan dua hash cuma menjawab satu pertanyaan: teksnya sama atau tidak? Kalau hash-nya beda, kamu tidak bisa melihat apakah yang diubah cuma satu huruf atau seluruh teksnya.\n\nDi gambar ini, kedua kertas itu teksnya, dan sidik jari di bawah tiap kertas itu hash-nya. Begitu satu huruf diganti, sidik jarinya jadi beda sama sekali.",
        },
        { title: "Ganti satu huruf dan perhatikan hash-nya" },
        {
          title: "Satu koma tambahan di kontrak",
          question:
            "Kamu menyimpan hash dari kontrak 20 halaman. Lalu ada yang menambahkan satu koma di kontrak itu, dan kamu membuat hash-nya lagi. Seperti apa hash yang baru?",
          options: [
            "Seperti yang lama, cuma satu karakter yang berubah",
            "Hampir semua karakternya beda",
            "Persis sama, karena satu koma terlalu kecil untuk berpengaruh",
          ],
          why: "Koma juga karakter, jadi teksnya sudah tidak sama. Dan perubahan sekecil apa pun berpengaruh ke seluruh hash. Karena itu hash yang baru sama sekali tidak mirip dengan yang lama, padahal 20 halamannya hampir tidak berubah",
        },
      ],
    },
    "one-way": {
      title: "Hash tidak bisa dikembalikan jadi teks",
      summary: "Lihat kenapa situs menyimpan hash dari password-mu",
      blocks: [
        {
          title: "Kenapa situs menyimpan hash dari password",
          body: "Membuat hash dari teks itu gampang, tapi tidak ada yang tahu cara menghitung teksnya dari hash. Di gambar ini, buahnya itu teks dan jusnya itu hash. Tidak ada blender yang bisa mengubah jus jadi buah lagi.\n\nItu sebabnya situs seharusnya menyimpan hash dari password-mu, bukan password-nya. Waktu kamu login, situs membuat hash dari yang kamu ketik, lalu mengecek apakah cocok dengan hash yang tersimpan.\n\nPencuri yang mendapat hash-nya masih bisa menebak: buat hash dari banyak password, lalu lihat apakah ada yang cocok. Jadi untuk password, situs memakai hash function khusus yang lambat, supaya setiap tebakan butuh waktu lebih lama. Situs juga mencampurkan sesuatu yang acak ke tiap password, namanya salt. Akibatnya pencuri harus menebak dari awal lagi untuk setiap orang.",
        },
        {
          title: "Password disimpan sebagai teks biasa",
          question:
            "Situs toko milik temanmu menyimpan password semua pelanggan sebagai teks biasa. Apa yang seharusnya disimpan, kenapa itu lebih aman kalau database-nya dicuri, dan bagaimana pelanggan tetap bisa login?",
          sample:
            "Simpan hash dari tiap password, dibuat dengan hash function lambat yang khusus untuk password, dan jangan pernah menyimpan password-nya. Kalau database-nya dicuri, pencurinya cuma dapat hash, dan hash tidak bisa dikembalikan jadi password. Waktu pelanggan login, situs membuat hash dari yang diketik lalu membandingkannya dengan hash yang tersimpan. Kalau cocok, berarti password-nya benar.",
        },
        {
          title: "Yang bisa dilakukan pencuri dengan hash",
          question:
            "Seorang pencuri menemukan hash 2cf24dba… di database yang dicuri. Bisakah dia tahu hash itu dibuat dari teks apa?",
          options: [
            "Bisa, hash itu teks yang sama dalam tulisan lain",
            "Bisa, kalau secret key-nya juga dicuri",
            "Cuma dengan menebak teksnya dan membuat hash dari tiap tebakan",
          ],
          why: "Hash tidak berisi teksnya, dan tidak ada key yang bisa membukanya. Pencuri cuma bisa membuat hash dari tebakan sampai ada yang cocok. Yang ini hash dari `hello`, jadi cepat ketemu dengan daftar kata yang umum. Password yang panjang dan hash function yang lambat membuat menebak jadi terlalu lama",
        },
      ],
    },
    letters: {
      title: "Setiap huruf punya angka",
      summary:
        "Ambil angka dari sebuah huruf, supaya kamu bisa menghitung dengan teks",
      blocks: [
        {
          title: "charCodeAt memberi angka dari sebuah huruf",
          body: "Hash function menghitung dengan teks, jadi butuh angka. Untungnya, komputer memang menyimpan setiap huruf sebagai angka, dan di JavaScript namanya char code. `a` itu 97, `b` itu 98, `c` itu 99, dan seterusnya. Angka sebuah huruf sama di semua komputer.\n\nKamu bisa mengambil angka itu dengan `charCodeAt`. Angka di dalam kurungnya menentukan huruf keberapa yang kamu mau. JavaScript menghitung urutan dari 0, jadi `charCodeAt(0)` mengambil huruf pertama.\n\nDi gambar ini, setiap kursi bioskop punya nomor, dari 97 untuk `a` sampai 122 untuk `z`. Sebuah huruf selalu duduk di kursi yang nomornya sama dengan char code-nya.",
        },
        {
          title: "Char code dari d",
          question: "Char code dari a itu 97. Berapa char code dari d?",
          options: ["100", "98", "4"],
          why: "Angkanya mengikuti urutan alfabet, naik satu di tiap huruf: a itu 97, b itu 98, c itu 99, dan d itu 100. d memang huruf keempat, tapi kodenya bukan 4, karena hitungan untuk huruf kecil mulai dari 97",
        },
        {
          title: "Jumlahkan angka dari dua huruf",
          prompt:
            "`a` dan `b` masing-masing berisi satu huruf. Jumlahkan char code kedua huruf itu, lalu cetak hasilnya sebagai satu angka",
          cases: ["hurufnya o dan k"],
          hints: [
            "a + b menyambung kedua teksnya, jadi hasilnya hi. Yang mau kamu jumlahkan itu angkanya",
            "Langkah bacaan menunjukkan cara mengambil angka dari satu huruf. Lakukan itu untuk kedua huruf, lalu jumlahkan angkanya",
            "Di dalam console.log, ambil charCodeAt(0) dari a, lalu tambahkan charCodeAt(0) dari b",
          ],
        },
      ],
    },
    build: {
      title: "Buat hash function kecil",
      summary: "Ubah sebuah kata jadi nomor kotak",
      blocks: [
        {
          title: "Hash bisa memilih bucket untuk datamu",
          body: "Hash table menyimpan data di kotak-kotak bernomor, namanya bucket. Data dicari lewat namanya, yang disebut key. Hash function kecil mengubah key itu jadi nomor bucket, jadi kamu tahu kotak mana yang harus dibuka.\n\nPunyamu nanti menjumlahkan char code-nya dulu: `cat` itu 99 + 97 + 116 = 312. Kotak nomor 312 tidak ada, jadi angkanya dibagi jumlah bucket, lalu diambil sisanya. Di kode, tandanya `%`. Dengan 5 bucket, `312 % 5` hasilnya 2, karena 62 × 5 = 310 dan sisanya 2.\n\nDi gambar ini, sebuah surat melompat 312 kali. Setelah kotak 4 dia mulai lagi dari 0, dan berhenti di kotak 2. Hash ini cuma untuk mencari data, jangan untuk rahasia.",
        },
        {
          title: "Jumlahkan huruf-huruf di key",
          prompt:
            "`bucket` menerima sebuah kata di `key`. Loop-nya menelusuri kata itu huruf demi huruf, dan `ch` adalah huruf di putaran ini. Tulis baris di dalam loop yang menambahkan char code dari `ch` ke `sum`. `size` baru kamu pakai di soal berikutnya",
          cases: ["key-nya dog"],
          hints: [
            "sum mulai dari 0. Di setiap putaran, sum harus bertambah sebesar angka dari huruf di ch",
            "Kamu sudah mengambil angka sebuah huruf di pelajaran sebelumnya. sum yang baru itu sum yang lama ditambah angka itu",
            "Isi sum dengan sum ditambah ch.charCodeAt(0)",
          ],
        },
        {
          title: "Ubah jumlahnya jadi nomor bucket",
          prompt:
            "Selesaikan `bucket`: kembalikan nomor bucket untuk key ini. Bucket-nya ada `size`, dan yang pertama bernomor 0, jadi yang terakhir bernomor `size` dikurangi 1. Loop-nya sama dengan yang baru kamu tulis, cuma jadi satu baris: `sum += ch.charCodeAt(0)` menambahkan char code itu ke isi `sum`",
          cases: ["kotaknya ada 8", "key-nya dog"],
          hints: [
            "Ingat surat di gambar tadi: setelah kotak terakhir, dia mulai lagi dari kotak 0. Bagaimana menghitung dia berhenti di mana?",
            "Bagi sum dengan size dan lihat sisanya. Sisanya selalu lebih kecil dari size, jadi selalu ada kotak dengan nomor itu",
            "Return sisa dari sum dibagi size. Tanda untuk sisa bagi ada di langkah bacaan",
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Aplikasi bank",
      summary: "Cari tahu apakah aplikasi yang di-download itu asli",
      blocks: [
        {
          title: "Apakah aplikasi yang kamu download itu asli?",
          body: "Sebuah bank menaruh aplikasinya di tiga situs download, karena satu situs terlalu lambat untuk semua nasabahnya. Situs-situs itu bukan milik bank, jadi bisa saja ada yang menaruh aplikasi yang sudah diubah. Karena itu bank menampilkan hash dari aplikasi yang asli di halamannya sendiri.\n\nKamu men-download aplikasinya dari salah satu situs itu, dan ingin tahu apakah aman untuk dipasang. Di checkpoint ini kamu melihat apa yang terjadi dengan hash-nya kalau aplikasinya berubah, dan membantu teman yang hash file-nya tidak cocok. Di soal pertama, teks `bank-app` mewakili aplikasinya.\n\nTerakhir, kamu memeriksa cara forum milik bank menyimpan password.",
        },
        { title: "Ganti satu karakter di aplikasinya" },
        {
          title: "Situs download yang tidak kamu percaya",
          question:
            "Situs download-nya mencurigakan. Tapi hash SHA-256 dari file yang kamu dapat sama dengan yang ada di halaman milik bank. Apa yang kamu tahu tentang file-mu?",
          options: [
            "Tidak ada, karena situsnya mencurigakan",
            "Itu file buatan bank, dan tidak ada yang mengubahnya",
            "Ukurannya sama dengan file milik bank, cuma itu",
          ],
          why: "Hash yang sama berarti isinya sama, jadi tidak penting kamu mendapat file itu dari situs mana. Aplikasi yang sudah diubah pasti hash-nya beda. Dan hash tidak memberi tahu soal ukuran, karena panjangnya selalu 64 karakter",
        },
        {
          title: "Hash yang tidak cocok",
          question:
            'Temanmu juga men-download aplikasinya, tapi hash file-nya tidak cocok dengan milik bank. Katanya: "Lihat saja seberapa beda kedua hash itu. Nanti ketahuan seberapa banyak yang diubah, dan apakah masih aman." Kenapa cara itu tidak bisa, dan file-nya harus diapakan?',
          sample:
            "Mengganti satu karakter saja sudah menghasilkan hash yang beda sama sekali. Jadi kedua hash itu tidak menunjukkan apakah perubahannya kecil atau besar. Yang ketahuan cuma satu: ini bukan file buatan bank. Temanku sebaiknya tidak memasangnya. Hapus file itu, download lagi dari situs lain, lalu cek lagi hash-nya.",
        },
        {
          title: "Forum yang mengirim password lamamu",
          question:
            "Bank itu juga punya forum. Kamu klik Lupa password, lalu forumnya mengirim password yang kamu buat tahun lalu lewat email. Apa artinya itu soal cara forum menyimpan password, dan kenapa itu kabar buruk kalau database-nya dicuri?",
          sample:
            "Kalau forumnya bisa mengirim password lamaku, berarti password itu masih disimpan. Kalau yang disimpan cuma hash, itu tidak mungkin, karena hash tidak bisa dikembalikan jadi password. Jadi forum itu menyimpan password aslinya. Orang yang mencuri database-nya bisa membaca semuanya dan login sebagai siapa pun, di sini dan di situs lain yang password-nya sama.",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Loker paket",
      summary: "Perbaiki hash yang memberi act dan cat loker yang sama",
      blocks: [
        {
          title: "Dua paket, satu loker",
          body: "Di sebuah tempat ambil paket, setiap paket masuk ke loker bernomor. Nomornya tidak perlu dicatat, karena hash function kecil menghitungnya dari nama di paket. Waktu pelanggannya datang, nama yang sama memberi nomor yang sama.\n\nMinggu lalu, act dan cat sama-sama memesan sesuatu, dan kedua paketnya harus masuk ke loker yang sama. Pemiliknya minta kamu memperbaikinya. Pertama, kamu menulis hash function yang dipakai sekarang. Lalu kamu membuat yang lebih baik, yang memberi act dan cat loker yang berbeda. Terakhir, kamu menjawab pertanyaan pemiliknya soal apa yang bisa dan tidak bisa dilakukan hash baru itu.",
        },
        {
          title: "Hitung nomor lokernya",
          prompt:
            "Tulis isi `locker`. Jumlahkan char code dari huruf-huruf di `name`, lalu ubah jumlahnya jadi nomor loker. Lokernya ada `count`, bernomor 0 sampai `count` dikurangi 1",
          cases: ["namanya siti", "ada 100 loker"],
          hints: [
            "Ada dua bagian: buat satu angka dari seluruh nama, lalu ubah jadi angka yang benar-benar ada lokernya",
            "Telusuri huruf-hurufnya dengan loop dan tambahkan angkanya ke sebuah sum. Berapa sisanya kalau sum itu dibagi jumlah loker?",
            "Mulai sum dari 0, tambahkan ch.charCodeAt(0) untuk setiap huruf ch, lalu return sisa dari sum dibagi count",
          ],
        },
        {
          title: "Beri act dan cat loker yang berbeda",
          prompt:
            "Huruf di act dan cat sama, jadi jumlahnya juga sama. Buat urutan hurufnya ikut berpengaruh: huruf pertama dihitung satu kali, huruf kedua dua kali, huruf ketiga tiga kali, dan seterusnya. `place` mulai dari 1, untuk huruf pertama. Tulis isi loop-nya",
          cases: [
            "namanya ab dan ba",
            "ada huruf yang muncul lagi, seperti di anna",
          ],
          hints: [
            "Di setiap putaran ada dua variabel yang harus berubah: sum dan place",
            "Yang ditambahkan ke sum untuk satu huruf itu angkanya dikali urutannya. Dan place juga harus benar untuk huruf berikutnya",
            "Tambahkan ch.charCodeAt(0) kali place ke sum. Setelah itu, tambah place dengan 1",
          ],
        },
        {
          title: "Paketnya lebih banyak dari lokernya",
          question:
            "Hash yang baru memberi act dan cat loker yang berbeda. Hari ini ada 20 paket untuk 8 loker. Masih bisakah dua paket dapat loker yang sama?",
          options: [
            "Tidak, karena semua namanya beda",
            "Cuma kalau ada dua pelanggan yang namanya sama",
            "Bisa, dengan jumlah segini pasti terjadi",
          ],
          why: "Nomor loker yang berbeda cuma ada 8. Setelah 8 paket mengisi 8 loker, 12 paket lainnya harus berbagi, walaupun semua namanya beda. Hash yang lebih baik menyebar paketnya lebih merata, tapi tidak menambah jumlah loker",
        },
        {
          title: "Hash ini untuk password?",
          question:
            "Pemiliknya suka dengan hash baru itu dan mau memakainya juga untuk password di situsnya. Yang disimpan nomor lokernya, dari 0 sampai 7, bukan password-nya. Kenapa itu ide buruk, padahal hash tidak bisa dikembalikan jadi teks?",
          sample:
            "Dengan 8 loker, cuma ada 8 kemungkinan nomor. Jadi kira-kira satu dari delapan password yang salah memberi nomor yang sama dengan password yang benar, dan bisa masuk. Untuk mencari loker itu tidak masalah, karena dua nama boleh berbagi. Untuk password, kamu butuh hash yang begitu panjang sampai dua password yang beda tidak pernah cocok di dunia nyata.",
        },
      ],
    },
  },
}
