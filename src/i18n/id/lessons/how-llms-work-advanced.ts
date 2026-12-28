import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/how-llms-work-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

// The tiny model only reads English words, so "hat red" stays as it is.
export const advanced: Pick<
  LessonTexts["paths"]["how-llms-work"]["lessons"],
  Slug
> = {
  "who-to-look-at": {
    title: "Melihat ke mana",
    summary: "Sebuah kata membawa pulang campuran dari kata-kata lain",
    blocks: [
      {
        title: "Menoleh ke belakang",
        body: "Topi merah, cangkir biru, layang-layang hijau. Kalau cangkirnya? Model di level Dasar cuma melihat kata terakhir, jadi semua warna sama masuk akalnya. Harusnya dia menoleh ke tempat yang tepat. Itulah kerja attention. Tiap kata membagi perhatiannya, totalnya 1. Lalu dia membawa pulang campuran: banyak dari yang dia perhatikan, hampir tidak ada dari sisanya.",
        code: "import numpy as np\n\n# dua kata, masing-masing tiga angka\nwords = np.array([[4, 0, 2], [0, 8, 2]])\nshares = np.array([0.75, 0.25])\n\nprint(0.75 * words[0] + 0.25 * words[1]) # [3. 2. 2.]\nprint(shares @ words) # [3. 2. 2.]",
      },
      {
        title: "Skornya dulu",
        prompt:
          "Bagiannya datang dari mana? Dari skor kecocokan. `looker` itu kata yang sedang menoleh. Kalikan angkanya dengan angka tiap kata di `words` lalu jumlahkan, jadi ada satu skor untuk tiap kata. Softmax mengubahnya jadi bagian. Cetak bagiannya, lalu campurannya, keduanya dengan `.round(2)`",
        cases: ["kata-katanya lain, dan yang menoleh juga lain"],
        hints: [
          "Tiga gerakan: skor, bagian, campuran. Semuanya sudah pernah kamu lakukan",
          "Satu @ memberi skor untuk tiap baris words. Satu @ lagi membuat campurannya, dengan bagiannya di depan",
          "shares itu softmax(words @ looker). Campurannya shares @ words",
        ],
      },
      {
        title: "Kalau tidak ada yang menonjol",
        question:
          "Sebuah kata dapat skor yang sama untuk kelima kata yang dia lihat. Apa yang dia bawa pulang?",
        options: [
          "Tidak ada, karena tidak ada yang cocok",
          "Kata yang paling depan",
          "Rata-rata biasa dari kelimanya",
        ],
        why: "Softmax selalu membagi seluruh kuenya, jadi masing-masing dapat seperlima. Sebuah kata selalu harus melihat ke suatu tempat, juga kalau di sini tidak ada yang berguna untuknya",
      },
      {
        title: "Semuanya menoleh sekaligus",
        prompt:
          "Di transformer semua kata menoleh di saat yang sama. `X` punya satu baris untuk tiap kata, dan di sini kata-katanya saling diberi skor. Buat `shares`, tabel yang tiap barisnya memberi tahu bagaimana kata itu membagi perhatiannya ke semua kata. Lalu buat `out`, dengan campuran untuk tiap kata",
        cases: ["cuma ada dua kata"],
        rows: ["kata 0", "kata 1", "kata 2"],
        cols: ["0", "1", "2"],
        hints: [
          "Di langkah tadi yang menoleh cuma satu. Sekarang tiap baris X menoleh",
          "X @ X.T punya skor untuk tiap pasangan kata. Softmax ini bekerja di tiap baris sendiri-sendiri",
          "shares itu softmax(X @ X.T), dan out itu shares @ X",
        ],
      },
      {
        title: "Bukti bahwa dia mengerti",
        question:
          'Di kalimat "Kucing itu makan ikannya karena dia lapar", sebuah model memberi sebagian besar perhatian dari "dia" ke "kucing". Seseorang memamerkan gambarnya: "Lihat, dia mengerti siapa yang lapar!" Apa yang sebenarnya ditunjukkan gambar itu?',
        options: [
          "Angka mana yang masuk ke campuran satu kata, dan tidak ada soal kenapa",
          "Bahwa modelnya tahu kucing itu apa, dan bahwa kucing bisa lapar",
          "Alasan dari apa pun yang dia tulis berikutnya",
        ],
        why: "Itu tabel berisi bagian, hasil mengalikan dan menjumlahkan, dan model yang sama punya ratusan tabel lain yang kelihatan aneh buat kita. Di jenis model yang lebih lama, peneliti mengubah pembagiannya habis-habisan dan sering tetap dapat jawaban yang sama. Yang lain tidak sependapat soal apa yang dibuktikan itu. Apakah sesuatu itu mengerti, itu pertanyaan lain, dan tidak ada tabel yang menjawabnya",
      },
      {
        title: "Teksnya dua kali lipat",
        question:
          "Tiap kata melihat tiap kata, jadi 1.000 kata butuh 1.000.000 skor. Berapa yang dibutuhkan teks 2.000 kata?",
        options: ["2.000.000", "4.000.000", "1.002.000"],
        why: "2.000 kali 2.000. Teks dua kali lipat berarti skornya empat kali lipat. Dua pelajaran lagi kamu bakal menutup sekitar separuhnya, dan naiknya tetap seperti itu. Jadi teks yang panjang sekali lebih mahal dari dugaanmu, dan orang terus mencari cara untuk melewatkan sebagiannya",
      },
    ],
  },
  "ask-match-take": {
    title: "Tanya, cocokkan, ambil",
    summary: "Tiap kata punya tiga peran, dan semuanya dipelajari",
    blocks: [
      {
        title: "Lemari penuh laci",
        body: "Mencari kata yang mirip dengan dirimu tidak banyak gunanya. Topi mau menemukan warnanya, bukan topi lain. Jadi tiap kata dapat tiga versi dari dirinya. Query memberi tahu apa yang dia cari. Key itu label di lacinya. Value itu isi lacinya. Satu query dicocokkan dengan semua key, dan yang dibawa pulang adalah campuran dari value-nya.",
      },
      {
        title: "Tiga versi dari tiap kata",
        prompt:
          "Ini kata-kata dari “the red hat” (topi merah), dengan angka yang kami pilih sendiri. Tiap versi itu `X` dikali tabelnya sendiri: buat `Q` dengan `WQ`, `K` dengan `WK`, dan `V` dengan `WV`. Lalu buat `scores`: tiap query dengan tiap key",
        cases: ["teksnya “cup the blue”"],
        rows: ["the", "red", "hat"],
        cols: ["the", "red", "hat"],
        hints: [
          "Ada empat tabel yang harus dibuat, dan masing-masing cuma satu @",
          "Skornya butuh satu baris untuk tiap query dan satu kolom untuk tiap key, jadi salah satunya harus direbahkan",
          "Q itu X @ WQ, K itu X @ WK, V itu X @ WV, dan scores itu Q @ K.T",
        ],
      },
      {
        title: "Yang dibawa pulang si topi",
        question:
          "Angka untuk hat tadi [0, 1, 0, 0], jadi tidak merah sama sekali. Setelah attention, campurannya bilang 4.98 untuk merah. Apa yang terjadi?",
        options: [
          "Query-nya cocok dengan key milik red, jadi dia dapat value milik red",
          "Angka hat dan red mirip, jadi mereka berdekatan",
          "Dia dapat rata-rata dari ketiga kata",
        ],
        why: "Kami membuat query milik benda mencari warna, dan key milik warna mengaku sebagai warna. Hat dan red tidak punya kesamaan, dan justru itulah gunanya query dan key yang terpisah. Sekarang sebuah kata tahu sesuatu soal tetangganya",
      },
      {
        title: "Jaga skornya tetap tenang",
        prompt:
          "Dengan 64 angka di satu key, sebuah skor menjumlahkan 64 potongan, jadi skornya besar-besar. Lalu softmax memberi hampir semuanya ke satu kata, dan kemiringannya menyusut sampai hampir habis. Obatnya: bagi semua skor dengan akar dari ukuran satu key. Buat `shares` dengan cara itu, untuk key berukuran berapa pun. Baris pertama yang dicetak adalah hasil tanpa obatnya",
        cases: ["satu key punya 256 angka"],
        hints: [
          "Yang berubah cuma skornya. Softmax-nya setelah itu",
          "Ukuran satu key itu jumlah kolom K, jadi K.shape[1]",
          "shares itu softmax(Q @ K.T / np.sqrt(K.shape[1]))",
        ],
      },
      {
        title: "Semuanya dalam satu function",
        prompt:
          "Ini rumus yang dibahas sebuah makalah terkenal dari tahun 2017. Tulis sisa dari `attention`: skor yang dijaga tenang, bagiannya, dan campuran dari value-nya",
        cases: ["teksnya “cup the blue”"],
        hints: [
          "Kedua bagiannya sudah kamu tulis di pelajaran ini. Tinggal disambung",
          "Skor semua query dengan semua key, dibagi akarnya. Lalu softmax, dan bagiannya di depan V",
          "scores itu Q @ K.T / np.sqrt(K.shape[1]). Kembalikan softmax(scores) @ V",
        ],
      },
      {
        title: "Ini peran yang mana",
        question:
          "Masing-masing ini salah satu dari tiga peran, di model atau di kehidupan sehari-hari. Yang mana?",
        groups: ["Query", "Key", "Value"],
        items: [
          {
            text: "Yang kamu ketik di kotak pencarian sebuah toko",
            why: "Ini yang diinginkan seseorang, dan dibandingkan dengan semua yang ada di toko",
          },
          {
            text: "Di kata hat: angka yang artinya, ada warna di sekitar sini?",
            why: "Topinya yang sedang mencari. Angka ini menggambarkan apa yang bakal membantunya",
          },
          {
            text: "Judul di punggung buku yang berdiri di rak",
            why: "Kamu cuma memakainya untuk memutuskan mana yang ditarik. Bukan itu yang kamu bawa pulang",
          },
          {
            text: "Di kata red: angka yang artinya, aku ini warna",
            why: "Kata lain membandingkan dirinya dengan ini, untuk tahu apakah kata ini layak dilihat",
          },
          {
            text: "Halaman yang kamu baca setelah memilihnya dari hasil pencarian",
            why: "Untuk inilah kamu datang. Waktu membandingkan, ini tidak ikut",
          },
          {
            text: "Yang dibawa hat dari red, setelah dia melihat ke sana",
            why: "Ini yang masuk ke campurannya. Seberapa cocok tadi cuma menentukan seberapa banyak",
          },
        ],
        hint: "Apakah ada yang sedang mencari, apakah ini yang dibandingkan, atau ini yang dibawa pulang?",
      },
      {
        title: "Siapa yang mengisi tabelnya",
        question:
          "WQ, WK, dan WV tadi kami isi sendiri, supaya benda mencari warna. Siapa yang mengisinya di model sungguhan?",
        options: [
          "Orang yang paham tata bahasa, dengan satu tabel untuk tiap aturan bahasanya",
          "Tidak ada, isinya acak dari awal sampai akhir, dan yang belajar cuma softmax-nya",
          "Latihannya: awalnya acak, dan tiap kali menebak kata berikutnya, isinya digeser sedikit",
        ],
        why: "Itu tabel weight seperti di pembaca angkamu, dan backpropagation juga melewatinya. Jadi tidak ada yang tahu dari awal apa yang bakal dicari sebuah query. Jarang serapi punya kita, dan sering tidak ada yang bisa bilang itu apa",
      },
    ],
  },
  "no-peeking": {
    title: "Dilarang mengintip",
    summary: "Tutup kata-kata yang datang belakangan",
    blocks: [
      {
        title: "Jawabannya ada di situ",
        body: "Untuk belajar, model membaca teks sungguhan dan menebak kata berikutnya di tiap tempat. Semua tebakan itu terjadi sekaligus, jadi seluruh teksnya ada di meja. Padahal untuk kata “hat”, jawaban yang benar ya kata setelahnya. Attention tinggal melihat ke sana. Jadi tiap kata cuma boleh melihat dirinya dan ke belakang. Penutup itu disebut mask.",
      },
      {
        title: "Satu teks, banyak soal",
        prompt:
          "Tiap kata adalah soal, dan kata setelahnya adalah jawabannya. Cetak tiap pasangan seperti `the -> red`, berurutan. Kata terakhir tidak punya jawaban, jadi itu bukan soal",
        cases: ["teksnya lain"],
        hints: [
          "Dua deret kata: teks yang sama, dan teks yang sama digeser satu",
          "words[:-1] membuang kata terakhir, dan words[1:] kata pertama. zip melewati keduanya bersamaan",
          'Di dalam for word, right in zip(words[:-1], words[1:]), cetak word, "->", dan right',
        ],
      },
      {
        title: "Pasang penutupnya",
        prompt:
          "`np.triu` membuat tabel dengan angka 1 di tiap tempat yang kolomnya datang setelah barisnya. Ambil `scores`, tapi taruh `-np.inf` di tempat yang isi `later`-nya 1. Itu minus tak hingga, dan `np.exp` mengubahnya jadi 0. Lalu buat `shares` dengan softmax",
        cases: ["ada tiga kata"],
        rows: ["the", "red", "hat", "is"],
        cols: ["the", "red", "hat", "is"],
        hints: [
          "Ubah skornya sebelum softmax, bukan bagiannya sesudah softmax",
          "np.where(check, a, b) mengambil a di tempat yang syaratnya benar dan b di tempat lain. Mengalikan tidak bisa di sini, karena tak hingga kali 0 itu bukan angka",
          "shares itu softmax(np.where(later == 1, -np.inf, scores))",
        ],
      },
      {
        title: "Kenapa bukan 0",
        question:
          "Temanmu menaruh 0 di tempat kata-kata yang datang belakangan, bukan minus tak hingga. Apa yang salah?",
        options: [
          "Tidak ada, skor 0 artinya dia tidak melihat ke sana",
          "Angka 0 itu skor biasa, jadi kata-kata itu tetap dapat bagian",
          "Python berhenti dengan error, karena barisnya tidak berjumlah 1",
        ],
        why: "np.exp(0) itu 1, dan itu lebih besar dari yang didapat skor mana pun di bawah nol. Jadi dia mengintip, dan tidak ada error. Kamu baru sadar karena loss-nya terlalu bagus",
      },
      {
        title: "Yang loss-nya lebih bagus",
        question:
          "Kami melatih model kecil yang sama dua kali, dengan daftar seperti “hat red . cup blue . cup blue”. Lalu keduanya harus mengisi sebuah warna, untuk daftar yang belum pernah mereka lihat. Mana yang kamu mau?",
        code: "              loss waktu belajar   warna yang benar\ndengan mask         0.6                 100%\ntanpa mask          0.0                  51%",
        options: [
          "Yang pakai mask, karena yang satunya cuma belajar menyalin",
          "Yang tanpa mask, karena loss 0.00 tidak bisa dikalahkan",
          "Yang tanpa mask, lalu latih lebih lama sampai tulisannya menyusul",
        ],
        why: "Waktu belajar, kata berikutnya tinggal disalin, jadi dia tidak pernah harus belajar warna mana milik benda mana. Waktu menulis, kata berikutnya belum ada. Ini kebocoran, seperti antibiotik di Machine learning. Dan 0.6 itu tidak jelek: tidak ada yang bisa menebak warna benda yang baru muncul di daftarnya",
      },
      {
        title: "Saat dia sedang menulis",
        question:
          "Sebuah chatbot sudah membaca pertanyaanmu dan menulis jawabannya, kata demi kata. Satu kata baru masuk di ujung. Apa yang terjadi dengan angka milik kata-kata sebelumnya?",
        options: [
          "Berubah, karena sekarang mereka juga bisa melihat kata baru itu",
          "Sedikit mengecil, karena bagiannya dibagi ke lebih banyak kata",
          "Tetap persis sama, karena tidak ada kata yang boleh melihat ke depan",
        ],
        why: "Dengan mask, sebuah kata cuma tergantung pada yang datang sebelumnya. Jadi kata baru di ujung tidak mengubah apa pun untuk yang lain, dan angka mereka bisa disimpan. Itu menghemat kerja yang luar biasa banyak, dan nanti ada satu pelajaran soal itu",
      },
    ],
  },
  "many-looks": {
    title: "Melihat ke beberapa arah",
    summary: "Beberapa attention kecil yang mencari hal yang berbeda",
    blocks: [
      {
        title: "Satu campuran tidak cukup",
        body: "Dengan satu attention, sebuah kata dapat satu campuran. Tapi kata terakhir mungkin mau menemukan warnanya, dan juga tahu di mana daftarnya berakhir. Melihat keduanya sekaligus membuat keduanya kabur. Jadi ada beberapa attention kecil yang berjajar, namanya head. Masing-masing punya tabel dan campurannya sendiri. Semua campuran dijajarkan, dan satu tabel terakhir mengaduknya.",
      },
      {
        title: "Dua head berjajar",
        prompt:
          "`look` itu satu head, dan dia mengembalikan 8 angka untuk tiap kata. `one` dan `two` masing-masing berisi tiga tabel untuk satu head, dan `look(X, *one)` menyerahkan ketiganya. Buat `out`: jajarkan campuran kedua head dengan `np.concatenate([a, b], axis=1)`, lalu lewatkan ke `WO`",
        cases: ["semua angkanya lain"],
        hints: [
          "Kedua head melihat X yang sama. Setelah itu dua tabel dijadikan satu",
          "Dua tabel berukuran (5, 8) yang dijajarkan jadi (5, 16), dan itu pas dengan WO",
          "out itu np.concatenate([look(X, *one), look(X, *two)], axis=1) @ WO",
        ],
      },
      {
        title: "Mengintip dari balik bahunya",
        prompt:
          "Ini transformer kecil buatan kami sendiri, dilatih dengan daftar karangan berisi benda berwarna. Dia punya 2 blok dengan masing-masing 2 head. `seen[0][1]` berisi bagian dari head kedua di blok pertama, dengan satu baris untuk tiap kata. Kita melihat dua kata: “blue” di tempat 4 dan “cup” yang terakhir di tempat 9. Untuk tiap head, berurutan, cetak tiga hal: tempat yang paling dia perhatikan dari sana, kata di tempat itu, dan bagiannya, dibulatkan 2 desimal",
        cases: ["daftarnya lain, dan yang ditanya kite"],
        rows: ["blue, 1.1", "blue, 1.2", "cup, 2.1", "cup, 2.2"],
        cols: [
          "hat",
          "red",
          ".",
          "cup",
          "blue",
          ".",
          "kite",
          "green",
          ".",
          "cup",
        ],
        hints: [
          "Ada empat tabel untuk masing-masing dari dua kata itu, dan dari tiap tabel cuma satu baris yang penting",
          "Dua loop: untuk bloknya, dan untuk head di dalam satu blok. shares[at] itu baris milik kata di tempat itu, dan argmax memberi tahu dia melihat ke mana",
          "Di dalam kedua loop: best itu shares[at].argmax(). Cetak best, words[best], dan round(shares[at][best], 2)",
        ],
      },
      {
        title: "Dua tolehan yang bekerja sama",
        question:
          "Di blok 1, “blue” menoleh ke “cup”, kata sebelumnya. Di blok 2, satu head dari “cup” yang terakhir melihat ke “blue”, hampir sepenuhnya. Kenapa butuh dua blok?",
        options: [
          "“blue” harus mencatat dulu dia warna milik siapa, baru “cup” bisa menemukannya",
          "Blok pertama menebak warnanya secara kasar, dan blok kedua mengeceknya",
          "Melihat dua kali membuatnya lebih yakin, dan satu blok cuma sedikit kurang yakin",
        ],
        why: "Setelah blok 1, angka milik “blue” berisi sesuatu dari “cup”. Key-nya di blok 2 dibuat dari angka itu, jadi sekarang dia cocok dengan yang dicari “cup” terakhir. Kami mengujinya: kalau di blok 1 warna tidak boleh menoleh satu kata ke belakang, hasilnya turun dari 100% ke sekitar 25%, tidak lebih baik dari memilih satu dari empat warna secara acak. Jadi inilah jalan utamanya di model kecil kita",
      },
      {
        title: "Tiap head punya tugas",
        question:
          "Di model besar, seseorang menemukan head yang kelihatannya memasangkan tanda kurung. Sekarang bosnya mau daftar tugas dari semua head. Apa jawabmu?",
        options: [
          "Bisa, tiap head sudah diberi tugasnya sebelum latihan dimulai",
          "Daftarnya bakal pendek, tugas banyak head tidak bisa disebutkan siapa pun",
          "Tidak mungkin, dari luar tidak kelihatan sebuah head melihat ke mana",
        ],
        why: "Ke mana sebuah head melihat itu bisa dilihat, kamu baru saja melakukannya. Tapi tidak ada yang membagikan tugas. Di model kecil kita, satu head di blok 2 menatap sebuah titik, dan kami tidak tahu kenapa. Matikan dia, dan semua warnanya tetap benar. Di model besar pun sering ada beberapa yang bisa dibuang. Mencari tahu lebih jauh itu satu bidang penelitian, dan masih jauh dari selesai",
      },
      {
        title: "Berapa harga sebuah head",
        question:
          "Satu kata punya 512 angka. Kamu bisa memakai 1 head berisi 512, atau 8 head berisi 64. Apa yang kamu korbankan dengan 8?",
        options: [
          "Hitungan delapan kali lebih banyak untuk tiap kata",
          "Tidak ada, makin banyak head selalu melihat lebih banyak, jadi 64 head lebih bagus lagi",
          "Hitungannya hampir sama, tapi tiap head cuma punya 64 angka untuk bekerja",
        ],
        why: "Angkanya dibagi-bagi, jadi kerjanya kira-kira tetap sama. Dengan 512 head, masing-masing cuma punya satu angka untuk mencocokkan, dan itu tidak bisa bilang banyak. Jadi jumlah head itu pilihan di tengah-tengah, yang ditemukan dengan mencoba",
      },
    ],
  },
  "first-or-last": {
    title: "Pertama atau terakhir",
    summary: "Beri tahu model tiap kata berdiri di mana",
    blocks: [
      {
        title: "Sekarung kata",
        body: "Anjing menggigit orang. Orang menggigit anjing. Beritanya beda. Tapi attention cuma mengalikan dan menjumlahkan, dan penjumlahan tidak peduli urutan. Buat kata yang datang setelahnya, keduanya kelihatan seperti karung kata yang sama. Jadi tiap tempat di teks dapat angkanya sendiri, yang dipelajari seperti yang lain. Angka itu ditambahkan ke angka milik kata yang berdiri di sana.",
      },
      {
        title: "Karung yang sama",
        prompt:
          "`table[word]` berisi angka milik sebuah kata. Tulis isi `last`: buat tabel dengan satu baris untuk tiap kata di teksnya, lewatkan ke `attention`, dan kembalikan baris terakhirnya. Lalu lihat apakah kedua teks itu berbeda",
        cases: ["kata terakhirnya lain"],
        hints: [
          "Dari kata ke angka dulu, lalu attention, lalu ambil satu barisnya",
          "List dalam satu baris memberi angka semua katanya, dan np.array menjadikannya tabel. Baris terakhir itu [-1]",
          "X itu np.array([table[word] for word in text.split()]). Kembalikan attention(X)[-1]",
        ],
      },
      {
        title: "Nomor di tiap kursi",
        prompt:
          "Di model kecil kita, `WORD` punya satu baris untuk tiap kata yang dia kenal, dan `PLACE` satu baris untuk tiap tempat di teks: 0, 1, 2, dan seterusnya. `ids` itu nomor kata-katanya. Kembalikan angka milik kata-katanya, ditambah angka milik tempat mereka berdiri",
        cases: ["teksnya lebih pendek"],
        hints: [
          "Dua tabel yang ukurannya sama, dijumlahkan",
          "WORD[ids] mengambil satu baris untuk tiap kata. Dari PLACE kamu butuh baris-baris pertama, sebanyak katanya",
          "Kembalikan WORD[ids] + PLACE[:len(ids)]",
        ],
      },
      {
        title: "Kami kira bakal gagal",
        question:
          "Kami melatih model kecil kita sekali lagi, semuanya sama tapi tanpa tempat. Untuk daftar yang belum pernah dia lihat, semua warnanya tetap benar. Kok bisa, kalau attention itu cuma sekarung kata?",
        options: [
          "Di daftar seperti “hat red . cup blue”, urutan katanya memang tidak penting",
          "Mask-nya yang membocorkan: tiap kata menoleh ke karung yang isinya satu kata lebih banyak",
          "Dia sudah hafal daftarnya, jadi urutannya tidak dibutuhkan lagi",
        ],
        why: "Kemungkinan besar ini alasannya: kata 5 bisa melihat lima kata dan kata 6 bisa melihat enam, jadi campurannya berbeda, dan pos berikutnya bisa memakai itu. Peneliti melihat hal yang sama di model yang lebih besar. Tanpa mask, urutannya memang benar-benar hilang. Hampir semua model tetap diberi tempat, karena itu membantu. Tapi inilah alasannya orang membuang satu bagian lalu mengukur",
      },
      {
        title: "Teks yang kepanjangan",
        question:
          "Tabel PLACE kita punya 24 baris, untuk tempat 0 sampai 23, karena teks terpanjangnya 24 kata. Seseorang memberinya 30 kata. Apa yang terjadi?",
        options: [
          "Bisa, tapi 6 kata terakhir kurang dianggap dibanding yang lain",
          "Bisa, karena tempat setelah 23 mulai lagi dari 0",
          "Tidak ada angka untuk tempat 24 sampai 29, jadi dia tidak bisa membacanya",
        ],
        why: "Isi tabel ya cuma sebanyak barisnya. Karena itu banyak model yang lebih baru tidak punya tabel begitu. Mereka memutar tiap query dan key sedikit, makin jauh tempatnya makin banyak putarannya, sehingga jarak antara dua kata kelihatan di skornya. Itu jalan terus setelah 23, tapi di panjang yang tidak pernah dilatih mereka juga jadi lebih buruk",
      },
    ],
  },
  "one-block-many-times": {
    title: "Satu blok, berkali-kali",
    summary: "Menoleh, berpikir, tambahkan, lalu ulangi",
    blocks: [
      {
        title: "Catatan di lembar yang sama",
        body: "Satu blok punya dua pos. Di pos pertama, attention mengambil sesuatu dari kata lain. Di pos kedua, jaringan kecil, seperti yang untuk toko roti, mengolah tiap kata sendiri-sendiri. Keduanya tidak mengganti angka milik sebuah kata. Mereka menambahkan, seperti catatan di satu lembar. Lalu giliran blok berikutnya. Model besar punya puluhan, bentuknya sama tapi weight-nya masing-masing.",
      },
      {
        title: "Semuanya di skala yang sama",
        prompt:
          "Kalau tiap pos menambahkan sesuatu, angkanya bakal terus membesar. Jadi sebelum tiap pos, baris milik sebuah kata dibawa ke skala yang sama: dibagi akar dari rata-rata kuadratnya. Tulis isi `norm`. Dengan `keepdims=True` rata-ratanya tetap berupa kolom, jadi pas di sebelah barisnya",
        cases: ["satu kata punya empat angka"],
        hints: [
          "Baca tugasnya dari dalam ke luar: kuadrat, rata-ratanya, akarnya, lalu bagi",
          "Rata-ratanya untuk angka milik satu kata, jadi sepanjang axis=1, dengan keepdims=True",
          "Kembalikan x / np.sqrt(np.mean(x ** 2, axis=1, keepdims=True))",
        ],
      },
      {
        title: "Susun bloknya",
        prompt:
          "Tulis isi `block`. Pertama `attention`, lalu `network`. Masing-masing dapat `norm(x)`, dan yang dikembalikannya ditambahkan ke `x`. Pos kedua mulai dari hasil pos pertama. `attention` dan `network` di sini cuma pengganti, supaya angkanya bisa kamu ikuti",
        cases: ["cuma ada satu kata"],
        hints: [
          "Dua baris yang kelihatannya hampir sama",
          "norm membungkus yang diterima sebuah pos, dan tidak pernah membungkus x yang ditambahi",
          "Pertama x = x + attention(norm(x)), lalu kembalikan x + network(norm(x))",
        ],
      },
      {
        title: "Kenapa ditambahkan",
        question:
          "Seseorang mau menghapus `x +`, jadi tiap pos mengganti angkanya. Dengan 2 blok mungkin masih bisa, tapi dengan 40 kemungkinan besar bermasalah. Apa salah satu alasan pentingnya?",
        options: [
          "Tanpa tanda + itu, angka sebuah kata terus membesar sampai kebesaran",
          "Tanpa tanda + itu, attention cuma bisa melihat kata itu sendiri, bukan yang lain",
          "Waktu jalan mundur, tanda + itu jalan dengan kemiringan 1, jadi kemiringannya tidak memudar",
        ],
        why: "Ini sepuluh sigmoid berurutan lagi. Setelah dikalikan lewat 40 blok, yang sampai di blok pertama tinggal sedikit. Melalui tanda +, perubahan diteruskan apa adanya, jadi blok pertama juga mendengar soal kesalahannya. Dan blok yang tidak punya tambahan bisa membiarkan lembarnya begitu saja",
      },
      {
        title: "Jalankan semuanya",
        prompt:
          "Ini bagian-bagian asli dari model kecil kita. Lewatkan `x` ke kedua blok, berurutan: `BLOCKS` berisi tabel masing-masing. Lalu `x @ OUT` memberi skor untuk tiap kata yang dia kenal. Cetak kata yang datang setelah kata terakhir, dan peluangnya dengan `round` ke 2 desimal",
        cases: ["kite baru muncul untuk pertama kali", "yang ditanya ball"],
        hints: [
          "Loop untuk blok-bloknya, lalu bagian akhir dari pembaca angkamu: skor, peluang, yang tertinggi",
          "Di dalam loop, x jadi block(x, tables). Setelahnya cuma baris terakhir peluangnya yang penting, karena di sanalah kata berikutnya",
          "chances itu softmax(x @ OUT)[-1]. Cetak WORDS[chances.argmax()] dan round(chances.max(), 2)",
        ],
      },
      {
        title: "Pos mana yang mengerjakannya",
        question: "Ini soal pos yang mana dari dua pos di satu blok?",
        groups: ["Attention", "Jaringan kecil"],
        items: [
          {
            text: "Kata “dia” dapat sesuatu dari sebuah nama tiga baris di atasnya",
            why: "Ini berpindah dari satu kata ke kata lain, dan cuma satu pos yang bisa begitu",
          },
          {
            text: "Tiap kata melewatinya sendirian, seolah yang lain tidak ada",
            why: "Dia menerima satu baris setiap kali. Kocok teksnya, dan tiap kata tetap dapat hasil yang sama",
          },
          {
            text: "Di sinilah mask dibutuhkan",
            why: "Menutup kata yang datang belakangan cuma masuk akal di tempat kata-kata bisa saling melihat",
          },
          {
            text: "Isinya dua tabel weight dengan ReLU di antaranya",
            why: "Yang ini sudah kamu buat sendiri untuk roti dan untuk angka tulisan tangan",
          },
          {
            text: "Kata di teksnya dua kali lipat, kerjanya empat kali lipat",
            why: "Tiap kata dibandingkan dengan tiap kata. Mengolah kata satu per satu cuma jadi dua kali lipat",
          },
        ],
        hint: "Apakah dia butuh lebih dari satu kata sekaligus?",
      },
      {
        title: "Tambah satu blok lagi",
        question:
          "Untuk daftar baru, model kecil kita dengan 1 blok benar soal sekitar separuh warnanya. Dengan 2 blok semuanya benar. Temanmu bilang: pasang 6, makin banyak makin bagus. Apa jawabmu?",
        options: [
          "Betul, tiap blok tambahan membuat model sedikit lebih pintar",
          "Untuk tugas ini cuma buang waktu, tugas yang lebih susah mungkin butuh",
          "Jangan, dengan 6 blok dia pasti menghafal semua daftarnya",
        ],
        why: "Di sini dua tolehan berurutan sudah cukup, dan tidak ada yang lebih baik dari benar semua. Teks sungguhan butuh jauh lebih banyak langkah, jadi model sungguhan punya puluhan. Orang menguji berapa yang sepadan, karena tiap blok makan waktu di tiap kata yang pernah dia tulis",
      },
    ],
  },
  "from-guessing-to-helping": {
    title: "Dari menebak jadi membantu",
    summary: "Banyak teks, lalu contoh, lalu masukan",
    blocks: [
      {
        title: "Tiga sekolah",
        body: "Model yang sudah membaca banyak teks bisa melanjutkan teks apa pun. Itu belum sama dengan membantumu. Jadi ada tahap berikutnya. Pertama, banyak teks: tebak kata berikutnya, miliaran kali. Lalu contoh: jawaban yang bagus, ditulis atau dicek orang atau model lain. Lalu masukan: dari dua jawaban, mana yang lebih baik? Ketiganya memutar weight yang sama sedikit lagi.",
      },
      {
        title: "Baru lulus sekolah pertama",
        question:
          "Sebuah model baru melewati tahap pertama. Kamu mengetik: “Bagaimana cara merebus telur?” Kemungkinan besar kamu dapat apa?",
        options: [
          "Tidak ada, dia tidak bisa menjawab tanpa contoh",
          "Teks yang bisa jadi lanjutannya, misalnya: “Bagaimana cara menggorengnya?”",
          "Resep yang pendek dan jelas, karena dia sudah membaca ribuan",
        ],
        why: "Di halaman web, sebuah pertanyaan sering diikuti pertanyaan lain. Dia bisa dibilang tahu cara merebus telur, tapi tidak ada yang memberitahunya bahwa kamu mau jawaban. Itu yang diajarkan contoh, dan ternyata tidak perlu banyak untuk mengubah banyak hal",
      },
      {
        title: "Belajar itu dari mana",
        question: "Tahap mana yang paling mengajarkan ini ke modelnya?",
        groups: ["Banyak teks", "Contoh", "Masukan"],
        items: [
          {
            text: "Bahwa “pada hari” sering diikuti nama hari",
            why: "Tidak ada yang menuliskan itu khusus untuk model. Itu kelihatan di tumpukan kalimat mana pun",
          },
          {
            text: "Menjawab pertanyaan, padahal dulu dia melanjutkannya dengan pertanyaan lain",
            why: "Dia melihat sekumpulan pertanyaan dengan balasan yang bagus, lalu meniru polanya",
          },
          {
            text: "Dari dua balasan yang sama-sama benar, memilih yang buat kebanyakan orang lebih jelas",
            why: "Keduanya pantas ditiru. Cuma perbandingan yang memberi tahu mana yang lebih disukai",
          },
          {
            text: "Fakta soal sebuah kota kecil, yang disebut di beberapa halaman web",
            why: "Hampir semua yang dia tahu soal dunia datang dari tahap yang jumlah katanya paling banyak",
          },
          {
            text: "Agak terlalu cepat setuju denganmu, sebagian karena penilainya suka itu",
            why: "Orang cenderung memilih balasan yang membenarkan mereka. Jadi itulah yang dapat hadiah",
          },
        ],
        hint: "Bisakah ini datang dari teks apa saja, dari meniru jawaban yang bagus, atau cuma dari seseorang yang membandingkan dua?",
      },
      {
        title: "Mana yang lebih baik",
        prompt:
          "Ini salah satu cara yang umum. Jaringan kedua memberi skor ke tiap jawaban. Orang sudah bilang mana dari dua jawaban yang lebih mereka suka, dan latihannya memutar kenop sampai yang itu skornya lebih tinggi. Tagihan untuk satu pasang: ambil skor yang disukai dikurangi yang satunya, lewatkan ke `sigmoid`, lalu ambil minus log-nya. Cetak rata-rata tagihannya, dibulatkan 2 desimal. Setelah itu chatbot-nya sendiri dilatih, supaya menulis jawaban yang skornya tinggi",
        cases: ["skornya sudah sependapat dengan orangnya"],
        hints: [
          "Ini log loss lagi. Peluangnya soal yang disukai yang menang",
          "liked - other berlaku untuk semua pasangan sekaligus. Sisanya membungkus itu",
          "Cetak np.mean(-np.log(sigmoid(liked - other))), dibulatkan",
        ],
      },
      {
        title: "Apa yang dihargai tahap masukan",
        question:
          "Setelah tahap masukan, orang lebih suka jawabannya. Apakah itu berarti jawabannya lebih sering benar?",
        options: [
          "Belum tentu, karena nada yang yakin juga sering dipilih",
          "Ya, orang tidak bakal memilih jawaban yang salah",
          "Tidak, masukan cuma mengubah sesopan apa dia",
        ],
        why: "Kalau penilainya tidak menyadari sebuah kesalahan, jawaban salah yang lancar mengalahkan “aku tidak yakin” yang jujur. Masukan bisa membuat jawaban lebih baik dan lebih benar, kalau orang yang menilai bisa mengeceknya. Karena itu siapa yang menilai, dan bagaimana caranya, sama pentingnya dengan matematikanya",
      },
      {
        title: "Bot untuk toko sepeda",
        question:
          "Sebuah toko sepeda punya 60 halaman soal perbaikan, dan harga yang berubah tiap minggu. Pemiliknya mau melatih model dengan halaman itu, supaya modelnya hafal. Jelaskan apa yang bakal dan tidak bakal beres dengan melatih lagi, apa yang kamu lakukan sebagai gantinya, dan satu alasan kenapa melatih dengan contoh nanti tetap bisa berguna",
        sample:
          "Melatih memutar weight-nya sedikit. Itu bagus untuk cara dia menjawab, dan payah untuk mencari fakta. Dia bisa mencampur dua halaman perbaikan, dan Senin depan dia masih menyebut harga minggu lalu, dengan yakin sekali. Jadi aku biarkan modelnya seperti sekarang, mencari dua atau tiga halaman yang cocok dengan pertanyaannya, lalu menaruhnya di prompt bersama harga hari ini. Kalau ada harga berubah, kamu mengubah satu baris, dan kamu bisa melihat jawabannya datang dari halaman mana. Nanti, kalau dia terus menulis cerita panjang padahal montirnya mau tiga langkah, kita bisa melatihnya dengan beberapa ratus jawaban yang bagus. Itu mengajarkan bentuknya, dan faktanya tetap dari halaman itu.",
      },
    ],
  },
  "why-the-first-word-is-slow": {
    title: "Kenapa kata pertama lambat",
    summary: "Membaca itu sekaligus, menulis itu satu demi satu",
    blocks: [
      {
        title: "Cepat membaca, lambat menulis",
        body: "Chatbot diam sebentar, lalu kata-katanya keluar satu demi satu. Keduanya punya sebab yang sama. Semua yang kamu kirim sudah ada, jadi semua kata itu melewati blok-bloknya sekaligus. Jawabannya belum ada. Untuk menulis kata ke-5 dia butuh kata ke-4 dulu. Jadi membaca itu satu pekerjaan besar, dan menulis itu banyak pekerjaan kecil yang mengantre.",
      },
      {
        title: "Jangan baca semuanya lagi",
        prompt:
          "Untuk menulis satu kata, semua kata sejauh ini harus melewati blok-bloknya. Kalau tidak ada yang disimpan, artinya semuanya lagi untuk tiap kata baru. Tulis isi `again`: berapa kata yang lewat seluruhnya, untuk `answer` sebanyak itu. Untuk kata pertama seluruh `prompt`, untuk yang berikutnya satu kata lebih banyak, dan seterusnya",
        cases: ["jawabannya cuma satu kata"],
        hints: [
          "Tulis tiga yang pertama: 1000, 1001, 1002. Apa yang kamu jumlahkan?",
          "range(answer) menghitung kata-kata jawabannya, dari 0. Untuk masing-masing, yang lewat adalah prompt ditambah angka itu",
          "Kembalikan sum(prompt + i for i in range(answer))",
        ],
      },
      {
        title: "Simpan lacinya",
        prompt:
          "Berkat mask, key dan value milik kata lama tidak pernah berubah. Jadi simpan saja. `x` itu kata baru: tambahkan key dan value-nya sebagai baris terakhir di `K` dan `V`, dengan `np.concatenate([K, [new]])`. Lalu buat `mix`: yang menoleh cuma query milik `x`, dengan skor dibagi akar dari ukuran key, yaitu 4. Baris-baris terakhir membandingkannya dengan menghitung ke-7 katanya dari awal",
        cases: ["semua angkanya lain"],
        hints: [
          "Satu key baru, satu value baru, satu query. Sisanya sudah ada",
          "x @ WK itu key barunya, dan di dalam kurung siku dia jadi baris yang bisa ditambahkan. Campurannya rumus yang sama seperti biasa, dengan satu query",
          "Setelah kedua baris np.concatenate: mix itu softmax(x @ WQ @ K.T / np.sqrt(4)) @ V",
        ],
      },
      {
        title: "Berapa lama mereka menunggu",
        prompt:
          "Sebuah mesin karangan membaca 4.000 kata per detik dan menulis 50 kata per detik. Tulis isi `wait`: kembalikan berapa detik sampai dia mulai menulis, dan berapa detik sampai jawabannya selesai",
        cases: ["keduanya panjang"],
        hints: [
          "Membaca duluan, lalu menulis setelahnya",
          "Jumlah kata dibagi kata per detik jadi detik. Angka kedua berisi dua-duanya",
          "first itu prompt / 4000. Kembalikan first dan first + answer / 50",
        ],
      },
      {
        title: "Apa yang kamu potong",
        question:
          "Di mesin itu, orang mengirim 4.000 kata dan dapat jawaban 500 kata. Mereka mengeluh karena totalnya 11 detik. Kamu bisa memotong prompt-nya jadi separuh, atau jawabannya. Yang mana paling memperpendek totalnya?",
        options: [
          "Prompt-nya, karena jumlah katanya delapan kali lebih banyak",
          "Sama saja, karena separuh katanya berarti separuh waktunya",
          "Jawabannya, karena di sanalah 10 dari 11 detik itu",
        ],
        why: "Separuh prompt menghemat setengah detik, dan separuh jawaban menghemat 5. Tapi tanya dulu apa yang mengganggu orangnya. Kalau itu diamnya sebelum kata pertama, potong prompt-nya. Dan layanan sungguhan punya penantian lain juga, misalnya antrean orang di depanmu, atau model yang menulis pikirannya dulu",
      },
      {
        title: "Tidak ada yang gratis",
        question:
          "Menyimpan key dan value menghemat hampir semua kerja membaca ulang. Apa bayarannya?",
        options: [
          "Memori, untuk tiap kata di tiap obrolan yang sedang berjalan",
          "Kualitas, karena key dan value lama makin lama makin kurang tepat",
          "Tidak ada sama sekali, makanya semua orang melakukannya",
        ],
        why: "Selain soal pembulatan, jawabannya sama, kamu sudah mengeceknya. Tapi tiap kata butuh key dan value di tiap blok, dan semuanya harus siap terus. Dengan obrolan panjang dan banyak orang, memori itu yang sering penuh duluan. Ini salah satu bagian besar dari biaya teks panjang",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Transformer kecil",
    summary:
      "Lengkapi bagian yang hilang, dan cari tahu apa yang tidak dia bisa",
    blocks: [
      {
        title: "Kode Tomi yang hilang",
        body: "Tomi melatih transformer kecil untuk toko mainannya. Dia membaca sebuah daftar, seperti “hat red . cup blue . kite green .”, dan kalau sebuah benda muncul lagi, dia mengisi warnanya. Ke-4.864 angkanya selamat, tapi separuh kodenya hilang. Tulis bagian yang hilang, biarkan dia menyelesaikan sebuah daftar, lalu beri tahu Tomi sejauh mana dia bisa dipercaya.",
      },
      {
        title: "Head yang hilang",
        prompt:
          "Tulis isi `head`. Dia menerima query, key, dan value dari satu head, dan mengembalikan satu campuran untuk tiap kata. Jaga skornya tetap tenang dengan akar dari ukuran key, dan jangan biarkan ada kata yang melihat ke depan. `softmax` sudah ada",
        cases: ["ada 6 kata, dan satu key punya 2 angka"],
        hints: [
          "Skor, penutup, bagian, campuran. Urutannya begitu",
          "np.triu(np.ones((n, n)), 1) berisi 1 untuk tiap kata yang datang belakangan. Tempat itu dapat minus tak hingga sebelum softmax",
          "scores itu np.where(later == 1, -np.inf, Q @ K.T / np.sqrt(K.shape[1])). Kembalikan softmax(scores) @ V",
        ],
      },
      {
        title: "Rangkai semuanya",
        prompt:
          "`attention(x, block)` memakai head buatanmu dua kali, dan `network(x, block)` itu jaringan kecilnya. Tulis sisa dari `chances`: tambahkan tempat dari `PLACE` ke `x`, dan lewatkan ke tiap blok di `BLOCKS`. Masing-masing dari dua posnya dapat `norm(x)`, dan yang dikembalikannya ditambahkan. Lalu kembalikan peluang tiap kata yang dia kenal untuk datang setelah kata terakhir. Skornya dari `OUT`",
        cases: ["teksnya soal benda lain"],
        hints: [
          "Tempatnya dulu, lalu blok-bloknya, lalu dari angka jadi peluang",
          "Di dalam satu blok, tiap pos dapat norm(x), dan yang dikembalikannya ditambahkan ke x. Di akhir cuma baris terakhir yang dibutuhkan",
          "Di dalam loop untuk BLOCKS: x = x + attention(norm(x), block), dan hal yang sama dengan network. Kembalikan softmax(x[-1] @ OUT)",
        ],
      },
      {
        title: "Biarkan dia menulis",
        prompt:
          "Sekarang tulis isi `finish`: berulang kali, ambil kata dengan peluang tertinggi dan taruh di belakang teksnya dengan spasi, sebanyak `times` kali. Kembalikan seluruh teksnya",
        cases: ["dia lanjut sendiri sampai 6 kata, atau tidak sama sekali"],
        hints: [
          "Ini loop dari model kecil di level Dasar. Cuma yang memilih katanya sekarang lebih bagus",
          "chances(text).argmax() memberi nomor, dan WORDS menjadikannya kata. Teks yang lebih panjang itu masuk ke putaran berikutnya",
          'Di dalam loop: text = text + " " + WORDS[chances(text).argmax()]. Kembalikan hasilnya setelah loop, bukan di dalamnya',
        ],
      },
      {
        title: "Tiga pertanyaan untuknya",
        prompt:
          "Tomi mau mencobanya untuk lebih dari daftar buatannya sendiri. `questions` berisi tiga teks: satu seperti daftar yang dia pelajari, satu soal benda yang tidak ada di daftar, dan satu dari pemasok yang menulis warnanya duluan. Untuk masing-masing, cetak nama pertanyaannya, warna yang diisi modelnya, dan peluangnya dengan `round` ke 2 desimal",
        cases: ["daftarnya lain"],
        hints: [
          "Loop untuk sebuah dictionary, tiap kali dengan satu nama dan satu teks",
          "questions.items() memberi keduanya. Minta peluangnya sekali untuk tiap teks, dan pakai dua kali",
          "Di dalam loop dengan questions.items(), c itu chances(text). Cetak name, WORDS[c.argmax()], dan round(c.max(), 2)",
        ],
      },
      {
        title: "Sejauh mana Tomi bisa percaya",
        question:
          'Tomi menulis: "Dia menebak 900 dari 900 warna dengan benar, di daftar yang belum pernah dia lihat! Jadi dia mengerti daftar. Malam ini dia membaca daftar dari para pemasokku." Kamu sudah melihat apa katanya soal bola yang tidak ada (0.29), dan soal daftar yang warnanya duluan (red, 0.87, padahal blue). Untuk 4.000 daftar seperti yang terakhir itu dia benar 39%, dan rata-rata 77% yakin. Jelaskan ke dia apa yang terjadi di dalam model waktu dia mencari sebuah warna, apa arti kedua jawaban aneh itu, dan apa yang harus dia lakukan sebelum malam ini',
        sample:
          "Yang dia lakukan memang cerdik, tapi lebih kecil dari mengerti. Waktu dia membaca “cup blue”, kata “blue” menoleh satu kata ke belakang dan mencatat bahwa dia milik sebuah cup. Waktu “cup” muncul lagi, dia mencari warna yang punya catatan itu. Itu berhasil untuk daftar apa pun yang ditulis seperti yang dia pelajari. Tanya soal bola yang tidak ada, dan dia menyebut sebuah warna dengan 0.29. Itu tebakan di antara empat warna, dan dia tidak punya cara untuk bilang bolanya tidak ada. Pemasokmu menulis “blue cup”. Kata sebelum “blue” jadi bukan bendanya, dan seluruh triknya salah, tapi dia tetap bilang red dengan 0.87. Jadi jangan biarkan dia membacanya malam ini. Ambil 50 daftar dari tiap pemasok dan cek sendiri. Lalu balik urutannya supaya bendanya duluan, atau latih dia dengan kedua bentuk. Model bahasa sungguhan punya bagian yang sama, dengan jauh lebih banyak blok dan teks, jadi dia bisa menghadapi jauh lebih banyak bentuk. Tapi dia juga bisa yakin soal sesuatu yang tidak pernah benar-benar dia pelajari.",
      },
    ],
  },
}
