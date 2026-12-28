import type { LessonTexts } from "@/lessons/all"
import type { advanced as level } from "@/lessons/paths/how-llms-work-advanced"

type Slug = (typeof level)["lessons"][number]["slug"]

// The tiny model only reads English words, so "hat red" stays as it is.
export const advanced: Pick<
  LessonTexts["paths"]["how-llms-work"]["lessons"],
  Slug
> = {
  "who-to-look-at": {
    title: "Attention",
    summary: "Lihat bagaimana sebuah kata mengambil angka dari kata lain",
    blocks: [
      {
        title: "Attention mencampur angka milik kata-kata lain",
        body: "Sebuah daftar bilang: topi merah, cangkir biru, layang-layang hijau, cangkir. Warna apa yang datang berikutnya? Model kecil di level Dasar cuma melihat kata terakhir, jadi tidak bisa tahu. Model harus memakai “biru”, beberapa kata sebelumnya. Itu yang dilakukan attention.\n\nDi dalam model, setiap kata adalah satu baris angka. Dengan attention, sebuah kata memberi setiap kata di teks satu bagian, dan jumlah semua bagiannya 1. Lalu dibuat campurannya: tiap baris dikali bagiannya, kemudian dijumlahkan.\n\nKode di bawah punya dua kata, dengan bagian 0,75 dan 0,25. Angka pertama campurannya 0,75 × 4 + 0,25 × 0 = 3. `shares @ words` menghitung ketiga angkanya sekaligus. Di level ini, satu token selalu satu kata utuh.",
        code: "import numpy as np\n\n# dua kata, masing-masing tiga angka\nwords = np.array([[4, 0, 2], [0, 8, 2]])\nshares = np.array([0.75, 0.25])\n\nprint(0.75 * words[0] + 0.25 * words[1]) # [3. 2. 2.]\nprint(shares @ words) # [3. 2. 2.]",
      },
      {
        title: "Ubah skor kecocokan jadi bagian dan campuran",
        prompt:
          "Bagiannya berasal dari skor. `looker` berisi angka milik kata yang sedang melihat, dan `words` punya satu baris untuk tiap kata yang dilihat. Skor sebuah kata adalah dot product: kalikan angkanya dengan angka `looker` di tempat yang sama, lalu jumlahkan. `softmax` mengubah semua skor jadi bagian. Cetak bagiannya, lalu campuran baris-baris `words` dengan bagian itu, keduanya dengan `.round(2)`",
        cases: ["kata-katanya lain, dan yang melihat juga lain"],
        hints: [
          "Ada tiga hal yang harus dihitung, dengan urutan ini: skor, bagian, dan campuran",
          "Satu @ memberi skor untuk tiap baris words. Satu @ lagi membuat campurannya, dengan bagiannya di depan",
          "shares itu softmax(words @ looker). Campurannya shares @ words",
        ],
      },
      {
        title: "Lima kata dengan skor yang sama",
        question:
          "Sebuah kata melihat lima kata, dan skor kelimanya sama. Apa isi campurannya?",
        options: [
          "Tidak ada, karena tidak ada kata yang menonjol",
          "Cuma angka milik kata pertama",
          "Rata-rata dari kelima kata itu",
        ],
        why: "Softmax membuat bagian yang jumlahnya 1. Dengan lima skor yang sama, tiap kata dapat 1 / 5 = 0,2, dan campuran dengan bagian yang sama besar adalah rata-rata. Campurannya tidak pernah kosong, walaupun tidak ada kata yang berguna, karena semua bagiannya tetap harus dibagikan",
      },
      {
        title: "Hitung attention semua kata sekaligus",
        prompt:
          "Di transformer, semua kata melihat sekeliling di saat yang sama. `X` punya satu baris untuk tiap kata, dan di sini setiap kata dibandingkan dengan semua kata, termasuk dirinya sendiri. Buat `shares`: tabel dengan satu baris untuk tiap kata yang melihat, berisi bagian untuk semua kata. Jumlah tiap barisnya 1. Lalu buat `out`: tabel berisi campuran untuk tiap kata",
        cases: ["cuma ada dua kata"],
        rows: ["kata 0", "kata 1", "kata 2"],
        cols: ["0", "1", "2"],
        hints: [
          "Di soal sebelumnya cuma satu kata yang melihat. Sekarang tiap baris X melakukannya",
          "X @ X.T memberi skor untuk tiap pasangan kata. Softmax ini bekerja di tiap baris sendiri-sendiri",
          "shares itu softmax(X @ X.T), dan out itu shares @ X",
        ],
      },
      {
        title: "Yang ditunjukkan gambar attention",
        question:
          'Di kalimat "Kucing itu makan ikannya karena dia lapar", sebuah model memberi sebagian besar perhatian dari "dia" ke "kucing". Seseorang memamerkan gambarnya dan menulis: "Lihat, modelnya mengerti siapa yang lapar!" Apa yang sebenarnya ditunjukkan gambar itu?',
        options: [
          'Kata mana yang masuk ke campuran milik "dia", tapi bukan alasannya',
          "Bahwa modelnya tahu kucing itu apa, dan bahwa kucing bisa lapar",
          "Alasan dari kata berikutnya yang ditulis model",
        ],
        why: "Gambar itu tabel berisi bagian, dan angkanya berasal dari mengalikan dan menjumlahkan. Model yang sama punya ratusan tabel seperti itu, dan banyak yang kelihatan aneh buat kita. Di jenis model yang lebih lama, peneliti mengubah bagiannya habis-habisan dan sering tetap dapat jawaban yang sama, dan peneliti lain tidak sependapat soal apa yang dibuktikan itu. Jadi bagian itu tidak menunjukkan alasan. Apakah model mengerti sesuatu adalah pertanyaan lain, dan tabel seperti ini tidak menjawabnya",
      },
      {
        title: "Skor untuk teks yang dua kali lebih panjang",
        question:
          "Setiap kata dibandingkan dengan setiap kata, jadi teks 1.000 kata butuh 1.000.000 skor. Berapa yang dibutuhkan teks 2.000 kata?",
        options: ["2.000.000", "4.000.000", "1.002.000"],
        why: "Ada 2.000 kata, dan masing-masing dibandingkan dengan 2.000 kata: 2.000 × 2.000 = 4.000.000. Jadi teks yang dua kali lebih panjang butuh skor empat kali lipat. Di salah satu pelajaran setelah ini kamu menutup sekitar separuh tabelnya, tapi kenaikannya tetap empat kali lipat. Itu sebabnya teks yang sangat panjang butuh banyak kerja, dan orang mencari cara untuk tidak menghitung sebagian skornya",
      },
    ],
  },
  "ask-match-take": {
    title: "Query, key, dan value",
    summary:
      "Beri setiap kata tiga peran, supaya bisa menemukan yang dibutuhkan",
    blocks: [
      {
        title: "Setiap kata punya query, key, dan value",
        body: "Di pelajaran sebelumnya, kata yang angkanya mirip dapat bagian besar. Padahal topi butuh warnanya, dan “red” (merah) tidak mirip dengan “hat” (topi). Jadi setiap kata dapat tiga baris angka. Query menyebut apa yang dicari kata itu. Key menyebut kata itu jenis apa, supaya bisa dibandingkan. Value adalah yang diambil kata lain dari kata itu.\n\nQuery sebuah kata dibandingkan dengan key semua kata. Skornya jadi bagian, dan campurannya dibuat dari value.\n\nDi gambar ini, catatan kuning adalah query milik “hat”: ada warna tidak? Label di laci adalah key, dan isi lacinya adalah value. Cuma label milik “red” yang cocok. Di campuran sungguhan, kata lain juga dapat bagian kecil.",
      },
      {
        title: "Buat query, key, dan value-nya",
        prompt:
          "`X` berisi angka untuk kata-kata “the red hat” (topi merah), dan angkanya kami pilih sendiri. Tiap peran punya tabel weight sendiri. Buat `Q`, `K`, dan `V`: itu `X` dikalikan dengan `WQ`, dengan `WK`, dan dengan `WV`. Lalu buat `scores`, dengan satu baris untuk tiap query dan satu kolom untuk tiap key: dot product dari setiap query dengan setiap key",
        cases: ["teksnya “cup the blue”"],
        rows: ["the", "red", "hat"],
        cols: ["the", "red", "hat"],
        hints: [
          "Kamu membuat empat tabel, dan masing-masing cuma butuh satu @",
          "Skornya butuh satu baris untuk tiap query dan satu kolom untuk tiap key, jadi salah satunya harus direbahkan",
          "Q itu X @ WQ, K itu X @ WK, V itu X @ WV, dan scores itu Q @ K.T",
        ],
      },
      {
        title: "Dari mana topi dapat angka untuk merah",
        question:
          "Awalnya, angka “hat” itu [0, 1, 0, 0], jadi angkanya untuk merah 0. Setelah attention, campurannya punya 4,98 untuk merah. Bagaimana bisa?",
        options: [
          "Query-nya cocok dengan key milik “red”, jadi yang diambil value milik “red”",
          "Angka “hat” dan “red” mirip, jadi skornya tinggi",
          "Yang didapat adalah rata-rata dari ketiga kata",
        ],
        why: "Query milik “hat” itu [3, 0] dan key milik “red” itu [2, 0], jadi skornya 6. Dua skor yang lain 0. Softmax memberi “red” bagian 0,995, dan value-nya untuk merah 5: 0,995 × 5 kira-kira 4,98. Kalau rata-rata, hasilnya 5 / 3, sekitar 1,67. Angka “hat” dan “red” di `X` tidak punya kesamaan, dan itu sebabnya query dan key yang terpisah berguna",
      },
      {
        title: "Bagi skornya dengan akar ukuran key",
        prompt:
          "Sebuah skor menjumlahkan hasil kali sebanyak angka di satu key, jadi kalau key-nya panjang, skornya besar. Akibatnya softmax memberi hampir semuanya ke satu kata, kemiringannya mendekati 0, dan modelnya hampir tidak belajar. Karena itu semua skor dibagi akar dari banyaknya angka di satu key. Untuk 64 angka, itu 8.\n\nBuat `shares` dari `Q` dan `K` dengan cara itu, untuk key berukuran berapa pun. Kodenya mencetak rata-rata bagian terbesar: pertama tanpa dibagi, lalu dengan punyamu",
        cases: ["satu key punya 256 angka"],
        hints: [
          "Yang berubah cuma skornya. Softmax tetap dilakukan setelah itu",
          "Banyaknya angka di satu key adalah jumlah kolom K, jadi K.shape[1]",
          "shares itu softmax(Q @ K.T / np.sqrt(K.shape[1]))",
        ],
      },
      {
        title: "Tulis attention jadi satu function",
        prompt:
          "Sekarang gabungkan bagian-bagiannya. Ini rumus dari makalah tahun 2017 yang memperkenalkan transformer, dan nama lengkapnya scaled dot-product attention. `Q`, `K`, dan `V` sudah ada. Tulis sisa dari `attention`: kembalikan satu baris untuk tiap kata, berisi campuran dari value-nya. Bagi skornya dengan akar ukuran key sebelum softmax",
        cases: ["teksnya “cup the blue”"],
        hints: [
          "Kedua bagiannya sudah kamu tulis di pelajaran ini: bagian untuk tiap kata, dan apa yang dikalikan dengannya",
          "Hitung skor semua query dengan semua key, dibagi akarnya. Lalu softmax, dan hasilnya ditaruh di depan V",
          "scores itu Q @ K.T / np.sqrt(K.shape[1]). Kembalikan softmax(scores) @ V",
        ],
      },
      {
        title: "Ini peran yang mana dari ketiganya",
        question:
          "Masing-masing ini salah satu dari tiga peran itu, di dalam model atau di kehidupan sehari-hari. Yang mana?",
        groups: ["Query", "Key", "Value"],
        items: [
          {
            text: "Yang kamu ketik di kotak pencarian sebuah toko",
            why: "Ini yang dicari seseorang, dan toko membandingkannya dengan semua barang yang ada",
          },
          {
            text: "Di kata hat: angka yang artinya, ada warna di sekitar sini?",
            why: "Di sini “hat” yang sedang mencari. Angka ini menggambarkan apa yang dibutuhkannya",
          },
          {
            text: "Judul di punggung buku yang berdiri di rak",
            why: "Judulnya kamu pakai untuk memutuskan mau buku yang mana, tapi bukan judul itu yang mau kamu baca",
          },
          {
            text: "Di kata red: angka yang artinya, aku ini warna",
            why: "Kata lain dibandingkan dengan angka ini, untuk tahu apakah kata ini yang mereka butuhkan",
          },
          {
            text: "Halaman yang kamu baca setelah memilihnya dari hasil pencarian",
            why: "Ini yang kamu cari. Yang dibandingkan waktu mencari itu sesuatu yang lebih pendek, misalnya judulnya",
          },
          {
            text: "Yang dibawa hat dari red, setelah dia melihat ke sana",
            why: "Ini yang masuk ke campurannya. Kecocokan tadi cuma menentukan sebesar apa bagiannya",
          },
        ],
        hint: "Tanyakan ini untuk tiap kartu: ini yang dicari seseorang, ini yang dibandingkan dengan itu, atau ini yang akhirnya diambil?",
      },
      {
        title: "Dari mana isi tabel di model sungguhan",
        question:
          "Angka di WQ, WK, dan WV tadi kami pilih sendiri, supaya benda mencari warna. Di model sungguhan, dari mana angkanya?",
        options: [
          "Dari orang yang paham tata bahasa, dengan satu tabel untuk tiap aturan bahasanya",
          "Angkanya acak dan tetap begitu, dan yang belajar cuma softmax-nya",
          "Dari training: awalnya acak, dan setiap tebakan yang meleset mengubahnya sedikit",
        ],
        why: "Itu tabel weight, seperti yang ada di pembaca angkamu, dan backpropagation juga menghitung kemiringannya. Softmax tidak punya weight, jadi tidak ada yang bisa dipelajari di situ. Karena angkanya tidak dipilih siapa pun, tidak ada yang tahu dari awal apa yang bakal dicari sebuah query. Jarang sejelas contoh kami, dan sering tidak ada yang bisa bilang itu apa",
      },
    ],
  },
  "no-peeking": {
    title: "Mask",
    summary:
      "Tutup kata-kata yang datang belakangan, supaya modelnya harus menebak",
    blocks: [
      {
        title: "Mask menutup kata yang datang belakangan",
        body: "Model belajar dengan menebak kata berikutnya di setiap tempat di sebuah teks. Semua tebakan itu dibuat sekaligus, jadi seluruh teksnya sudah ada. Padahal di “the red hat is red”, tebakan yang benar setelah “hat” adalah “is”, yaitu kata berikutnya. Dengan attention, model bisa melihat kata itu lalu menyalinnya, dan tidak belajar apa-apa.\n\nKarena itu setiap kata cuma boleh melihat dirinya sendiri dan kata-kata sebelumnya. Kata setelahnya ditutup. Penutup itu namanya mask.\n\nDi gambar ini, kain ungunya adalah mask. Di “hat”, kain itu menutup dua kata terakhir. Untuk kata berikutnya, “is”, yang tertutup cuma kata terakhir.",
      },
      {
        title: "Buat soal latihan dari satu teks",
        prompt:
          "Satu teks memberi banyak soal: setiap kata di `words` adalah soal, dan kata tepat setelahnya adalah jawabannya. Cetak tiap pasangan di barisnya sendiri, seperti `the -> red`, sesuai urutan di teks. Setelah kata terakhir tidak ada apa-apa, jadi itu bukan soal",
        cases: ["teksnya lain"],
        hints: [
          "Kamu butuh dua daftar kata yang berdampingan: teksnya, dan teks yang sama digeser satu kata",
          "words[:-1] membuang kata terakhir, dan words[1:] membuang kata pertama. zip menelusuri kedua daftar itu bersamaan",
          'Di dalam for word, right in zip(words[:-1], words[1:]), cetak word, "->", dan right',
        ],
      },
      {
        title: "Beri kata yang datang belakangan bagian 0",
        prompt:
          "`later` adalah tabel dengan angka 1 di setiap tempat yang kolomnya mewakili kata setelah kata di barisnya, dan `np.triu` yang membuatnya. Ambil `scores`, tapi pakai `-np.inf`, minus tak hingga, di setiap tempat yang isi `later`-nya 1. `np.exp` mengubah minus tak hingga jadi 0, jadi kata-kata itu dapat bagian 0. Lalu buat `shares` dengan `softmax`",
        cases: ["ada tiga kata"],
        rows: ["the", "red", "hat", "is"],
        cols: ["the", "red", "hat", "is"],
        hints: [
          "Ubah skornya sebelum softmax. Kalau yang diubah bagiannya setelah softmax, jumlah satu baris tidak lagi 1",
          "np.where(check, a, b) mengambil a di tempat yang syaratnya benar dan b di tempat lain. Mengalikan tidak bisa di sini, karena tak hingga kali 0 itu bukan angka",
          "shares itu softmax(np.where(later == 1, -np.inf, scores))",
        ],
      },
      {
        title: "Memakai 0 sebagai ganti minus tak hingga",
        question:
          "Rekan setimmu memberi kata yang datang belakangan skor 0, bukan minus tak hingga. Apa yang salah?",
        options: [
          "Tidak ada, karena skor 0 juga menghasilkan bagian 0",
          "Kata-kata itu tetap dapat bagian, karena 0 itu skor biasa",
          "Python berhenti dengan error, karena jumlah tiap barisnya bukan 1",
        ],
        why: "Softmax memakai np.exp dulu, dan np.exp(0) itu 1. Itu lebih besar dari hasil skor mana pun di bawah 0, jadi kata yang datang belakangan malah bisa dapat bagian besar. Jumlah tiap barisnya tetap 1, jadi tidak ada error. Kamu baru sadar karena loss waktu training terlalu bagus",
      },
      {
        title: "Dua model, dengan mask dan tanpa mask",
        question:
          "Kami melatih model kecil yang sama dua kali, dengan daftar seperti “hat red . cup blue . cup blue”: sekali dengan mask dan sekali tanpa mask. Setelah itu, keduanya harus mengisi warna di daftar yang belum pernah dilihatnya. Model mana yang kamu pakai?",
        table: {
          caption: "Hasil kedua model, waktu training dan di daftar baru",
          head: [
            "Modelnya",
            "Loss waktu training",
            "Warna yang benar di daftar baru",
          ],
          rows: [
            ["Dilatih dengan mask", "0,6", "100%"],
            ["Dilatih tanpa mask", "0,0", "51%"],
          ],
        },
        options: [
          "Yang pakai mask, karena yang satunya cuma belajar menyalin",
          "Yang tanpa mask, karena tidak ada loss yang lebih rendah dari 0,0",
          "Yang tanpa mask, tapi dilatih lebih lama sampai juga 100%",
        ],
        why: "Tanpa mask, modelnya bisa menyalin kata berikutnya waktu training. Jadi loss-nya turun sampai 0,0, tapi tidak pernah harus belajar warna mana milik benda mana. Waktu menulis, tidak ada kata berikutnya yang bisa disalin, dan separuh jawabannya salah. Ini kebocoran, seperti antibiotik di Machine learning. Loss 0,6 di sini tidak masalah: kalau sebuah benda baru muncul di daftarnya, tidak ada yang bisa menebak warnanya",
      },
      {
        title: "Yang diubah kata baru untuk kata-kata sebelumnya",
        question:
          "Sebuah chatbot sedang menulis jawabannya, dan menambahkan kata baru di ujung teks. Apa yang terjadi dengan angka yang sudah dihitung untuk kata-kata sebelumnya?",
        options: [
          "Berubah, karena kata-kata itu sekarang juga bisa melihat kata baru",
          "Sedikit mengecil, karena bagiannya dibagi ke lebih banyak kata",
          "Tetap sama, karena tidak ada kata yang melihat kata setelahnya",
        ],
        why: "Dengan mask, bagian sebuah kata cuma dibagikan ke dirinya sendiri dan ke kata-kata sebelumnya. Kata baru di ujung tidak termasuk, jadi tidak mengubah apa pun untuk mereka. Itu berguna, karena modelnya bisa menyimpan angka-angka itu dan tidak perlu menghitungnya lagi untuk setiap kata baru. Nanti ada pelajaran soal itu",
      },
    ],
  },
  "many-looks": {
    title: "Beberapa head",
    summary: "Biarkan sebuah kata mencari beberapa hal di saat yang sama",
    blocks: [
      {
        title: "Setiap head membuat campurannya sendiri",
        body: "Satu attention memberi setiap kata satu campuran. Padahal sebuah kata bisa butuh beberapa hal sekaligus. Kata terakhir di sebuah daftar mungkin butuh warnanya, dan juga di mana barang sebelumnya berakhir. Di satu campuran, angka untuk keduanya dijumlahkan, jadi tidak bisa dibedakan lagi.\n\nJadi transformer punya beberapa attention kecil yang berdampingan, namanya head. Tiap head punya tabel sendiri untuk query, key, dan value, jadi bisa mencari hal yang lain. Masing-masing membuat campurannya sendiri.\n\nSemua campuran itu dijajarkan jadi satu baris panjang, lalu digabung oleh satu tabel weight terakhir. Dengan dua head yang masing-masing memberi 8 angka, baris itu berisi 16 angka. Ini namanya multi-head attention.",
      },
      {
        title: "Gabungkan campuran dua head",
        prompt:
          "`look` adalah satu head: hasilnya tabel dengan 8 angka untuk tiap kata. `one` dan `two` adalah daftar berisi tiga tabel milik masing-masing head, dan di `look(X, *one)` tanda bintangnya menyerahkan ketiganya satu per satu. Buat `out`: jajarkan campuran kedua head dengan `np.concatenate([a, b], axis=1)`, lalu kalikan hasilnya dengan `WO`, tabel yang terakhir",
        cases: ["semua angkanya lain"],
        hints: [
          "Kedua head menerima X yang sama. Setelah itu, dua tabel kamu jadikan satu",
          "Dua tabel berukuran (5, 8) yang dijajarkan jadi (5, 16), dan itu pas dengan WO",
          "out itu np.concatenate([look(X, *one), look(X, *two)], axis=1) @ WO",
        ],
      },
      {
        title: "Lihat ke mana setiap head melihat",
        prompt:
          "Ini transformer kecil yang kami latih sendiri, dengan daftar karangan berisi benda berwarna. Modelnya punya 2 blok dengan masing-masing 2 head. `seen[0][1]` adalah tabel bagian dari head kedua di blok pertama, dengan satu baris untuk tiap kata. Loop-nya mengambil dua kata: “blue” di tempat 4 dan “cup” yang terakhir di tempat 9.\n\nUntuk tiap blok, dan di dalamnya untuk tiap head, cetak tempat dengan bagian terbesar di baris kata itu, kata di tempat itu, dan bagiannya, dibulatkan 2 desimal. Di gambarnya, 1.2 berarti blok 1, head 2",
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
          "Tiap kata dari dua kata itu punya empat tabel, dan dari tiap tabel kamu cuma butuh baris milik kata itu",
          "Kamu butuh dua loop: satu untuk bloknya, dan di dalamnya satu untuk head di blok itu. shares[at] adalah baris milik katanya, dan argmax memberi tempat angka terbesar",
          "Di dalam kedua loop: best itu shares[at].argmax(). Cetak best, words[best], dan round(shares[at][best], 2)",
        ],
      },
      {
        title: "Kenapa modelnya butuh dua blok untuk ini",
        question:
          "Kamu sudah melihat bahwa di blok 1, “blue” melihat ke “cup”, kata sebelumnya. Di blok 2, satu head milik “cup” yang terakhir memberi “blue” bagian 0,98. Kenapa butuh dua blok untuk menemukan warnanya?",
        options: [
          "“blue” harus mengambil dulu dia warna milik siapa, baru “cup” bisa menemukannya",
          "Blok pertama menebak warnanya secara kasar, dan blok kedua mengeceknya",
          "Blok pertama menemukan warnanya sebagai angka, dan blok kedua mengubahnya jadi kata",
        ],
        why: "Setelah blok 1, angka milik “blue” juga berisi sesuatu dari “cup”. Key milik “blue” di blok 2 dibuat dari angka itu, jadi sekarang cocok dengan query milik “cup” yang terakhir. Ini sudah kami uji: kalau di blok 1 warna tidak bisa melihat satu kata ke belakang, hasilnya turun dari 100% ke sekitar 30% benar. Itu hampir tidak lebih baik dari memilih satu dari empat warna secara acak. Jadi di model kecil kita, inilah cara utama untuk menemukan warna",
      },
      {
        title: "Daftar tugas dari semua head",
        question:
          "Di sebuah model besar, seseorang menemukan head yang kelihatannya memasangkan kurung buka dan kurung tutup. Sekarang bosnya mau daftar tugas dari semua head. Apa jawabmu?",
        options: [
          "Itu gampang, karena tiap head diberi tugasnya sebelum training dimulai",
          "Daftarnya bakal pendek, karena untuk banyak head tidak ada yang bisa menyebutkan tugasnya",
          "Itu tidak mungkin, karena dari luar tidak kelihatan sebuah head melihat ke mana",
        ],
        why: "Ke mana sebuah head melihat itu kelihatan, karena baru saja kamu cetak. Tapi tidak ada yang memberi tugas ke head, jadi apa yang dilakukannya muncul dari training. Di model kecil kita, satu head di blok 2 kebanyakan melihat ke sebuah titik, dan kami tidak tahu kenapa. Kalau head itu dimatikan, semua warnanya tetap benar. Di model besar, beberapa head juga sering bisa dibuang. Ini masih diteliti, dan sebagian besar belum diketahui",
      },
      {
        title: "Satu head besar atau delapan yang kecil",
        question:
          "Satu kata punya 512 angka. Kamu bisa memakai 1 head dengan 512 angka, atau 8 head dengan masing-masing 64 angka. Apa yang kamu korbankan kalau memilih 8?",
        options: [
          "Kecepatan, karena 8 head butuh hitungan delapan kali lebih banyak",
          "Tidak ada, karena makin banyak head makin banyak yang dilihat, jadi 64 lebih bagus lagi",
          "Ruang di tiap head, karena masing-masing cuma punya 64 angka untuk bekerja",
        ],
        why: "Ke-512 angka itu dibagi ke semua head: 8 × 64 = 512. Jadi banyaknya hitungan kira-kira tetap sama. Tapi tiap head harus menggambarkan apa yang dicarinya dengan lebih sedikit angka. Dengan 512 head, masing-masing cuma punya satu angka untuk itu, dan itu terlalu sedikit. Jadi orang mencoba-coba berapa head yang hasilnya paling bagus",
      },
    ],
  },
  "first-or-last": {
    title: "Urutan kata",
    summary: "Beri tahu model setiap kata ada di tempat ke berapa",
    blocks: [
      {
        title: "Attention sendiri tidak tahu urutan kata",
        body: "“Dog bites man” (anjing menggigit orang) dan “man bites dog” (orang menggigit anjing) punya kata yang sama, tapi artinya beda. Attention sendiri tidak bisa membedakannya. Campuran itu penjumlahan, dan hasil penjumlahan sama dengan urutan apa pun, seperti 2 + 3 dan 3 + 2. Jadi kata yang datang setelahnya dapat campuran yang sama dari kedua teks.\n\nKarena itu setiap tempat di teks punya baris angka sendiri, yang dipelajari waktu training. Baris itu ditambahkan ke angka milik kata di tempat itu. Ini namanya position embedding. Sekarang “dog” di tempat 0 punya angka yang beda dari “dog” di tempat 2.\n\nDi gambar ini, satu karung adalah jumlah kata-katanya. Awalnya isi kedua karung sama. Dengan nomor di tiap kata, isinya jadi beda.",
      },
      {
        title: "Dapatkan campuran yang sama dari dua teks yang berbeda",
        prompt:
          "`table[word]` berisi angka milik sebuah kata, dan `attention` di sini bekerja tanpa tempat. Tulis isi `last`: buat tabel dengan satu baris untuk tiap kata di `text`, sesuai urutannya, lewatkan ke `attention`, lalu kembalikan baris terakhirnya. Baris pertama yang dicetak memberi tahu apakah hasilnya sama untuk kedua teks",
        cases: ["kata terakhirnya lain"],
        hints: [
          "Ubah dulu kata-katanya jadi baris angka, lalu pakai attention, lalu ambil satu baris dari hasilnya",
          "List comprehension memberi angka semua katanya, dan np.array menjadikannya tabel. Baris terakhir itu [-1]",
          "X itu np.array([table[word] for word in text.split()]). Kembalikan attention(X)[-1]",
        ],
      },
      {
        title: "Tambahkan angka milik tempatnya",
        prompt:
          "Di model kecil kita, `WORD` punya satu baris untuk tiap kata yang dikenalnya, dan `PLACE` punya satu baris untuk tiap tempat di teks: 0, 1, 2, dan seterusnya. `ids` berisi nomor baris di `WORD` untuk setiap kata di teks. Tulis akhir dari `start`: kembalikan tabel dengan satu baris untuk tiap kata di teks, berisi angka milik katanya ditambah angka milik tempatnya",
        cases: ["teksnya lebih pendek"],
        hints: [
          "Kamu menjumlahkan dua tabel yang ukurannya sama: satu untuk kata dan satu untuk tempat",
          "WORD[ids] memberi satu baris untuk tiap kata di teks. Dari PLACE kamu butuh baris-baris pertama, sebanyak jumlah katanya",
          "Kembalikan WORD[ids] + PLACE[:len(ids)]",
        ],
      },
      {
        title: "Model tanpa tempat pun jawabannya tetap benar",
        question:
          "Kami melatih model kecil kita sekali lagi, semuanya sama tapi tanpa angka untuk tempat. Di daftar baru, semua warnanya tetap benar. Kok bisa, padahal attention sendiri tidak tahu urutannya?",
        options: [
          "Di daftar seperti “hat red . cup blue”, urutan katanya memang tidak penting",
          "Mask ikut menunjukkan urutannya, karena setiap kata bisa melihat satu kata lebih banyak",
          "Modelnya sudah hafal daftarnya, jadi tidak butuh urutannya",
        ],
        why: "Ini alasan yang paling mungkin: kata di tempat 4 bisa melihat lima kata, dan kata di tempat 5 bisa melihat enam. Jadi campurannya beda, dan bagian model berikutnya bisa memakai itu. Daftarnya baru, jadi tidak mungkin sudah hafal. Peneliti melihat hal yang sama di model yang lebih besar. Tanpa mask, urutannya memang benar-benar hilang. Hampir semua model tetap diberi angka untuk tempat, karena itu membantu. Hal ini baru ketahuan karena kami membuang satu bagian lalu mengukur lagi",
      },
      {
        title: "Teks yang lebih panjang dari tabelnya",
        question:
          "Tabel `PLACE` kita punya 24 baris, untuk tempat 0 sampai 23, karena teks terpanjang waktu training 24 kata. Seseorang memberi modelnya teks 30 kata. Apa yang terjadi?",
        options: [
          "Bisa, tapi 6 kata terakhir kurang dihitung dibanding yang lain",
          "Bisa, karena tempat setelah 23 mulai lagi dari 0",
          "Tidak bisa dibaca, karena tidak ada angka untuk tempat 24 sampai 29",
        ],
        why: "Angkanya cuma ada untuk tempat yang punya baris di tabel. Karena itu banyak model yang lebih baru tidak punya tabel seperti itu. Tiap query dan key diputar sedikit, makin jauh tempatnya makin banyak putarannya, sehingga skor dua kata juga tergantung jarak di antara keduanya. Cara itu tetap jalan setelah tempat 23. Tapi untuk teks yang jauh lebih panjang dari yang dipakai waktu training, hasil model seperti itu juga jadi lebih buruk",
      },
    ],
  },
  "one-block-many-times": {
    title: "Blok transformer",
    summary: "Gabungkan attention dengan jaringan kecil, lalu ulangi",
    blocks: [
      {
        title: "Setiap blok menambahkan sesuatu ke angka sebuah kata",
        body: "Transformer adalah deretan blok, dan setiap blok punya dua bagian. Pertama attention, yang mengambil sesuatu dari kata lain. Lalu jaringan kecil, seperti yang kamu buat di Machine learning. Jaringan ini mengolah setiap kata sendiri-sendiri.\n\nKedua bagian itu tidak mengganti angka milik sebuah kata. Hasilnya ditambahkan, jadi angka yang lama tetap ikut dihitung. Ini namanya residual connection. Setelah itu blok berikutnya melakukan hal yang sama dengan weight-nya sendiri. Model besar punya puluhan blok.\n\nDi gambar ini, lembarnya adalah baris angka milik “cup”. Kaca pembesar adalah attention, dan roda gigi adalah jaringan kecilnya. Setiap catatan berwarna adalah sesuatu yang ditambahkan oleh satu bagian.",
      },
      {
        title: "Bawa setiap kata ke skala yang sama",
        prompt:
          "Setiap bagian menambahkan sesuatu, jadi angkanya bisa makin lama makin besar. Karena itu, sebelum setiap bagian, tiap baris dibawa ke skala yang sama. Ini namanya layer normalization, dan di sini kamu menulis bentuk sederhananya.\n\nTulis isi `norm`: bagi tiap baris `x` dengan akar dari rata-rata kuadratnya. Untuk [3, 4], kuadratnya 9 dan 16, rata-ratanya 12,5, dan akarnya sekitar 3,54. Dengan `keepdims=True` rata-ratanya tetap berupa kolom, jadi barisnya bisa dibagi dengan itu",
        cases: ["satu kata punya empat angka"],
        hints: [
          "Kerjakan dari dalam ke luar: kuadratnya, rata-ratanya, akarnya, lalu bagi",
          "Kamu butuh rata-rata dari angka tiap kata, jadi sepanjang axis=1, dengan keepdims=True",
          "Kembalikan x / np.sqrt(np.mean(x ** 2, axis=1, keepdims=True))",
        ],
      },
      {
        title: "Tulis satu blok transformer",
        prompt:
          "Tulis isi `block`. Pertama `attention`, lalu `network`. Keduanya menerima `norm(x)`, dan yang dikembalikannya ditambahkan ke `x` sendiri. Bagian kedua mulai dari `x` hasil bagian pertama. Kembalikan hasilnya. `attention` dan `network` di kode ini cuma pengganti yang sederhana, supaya angkanya bisa kamu cek sendiri",
        cases: ["cuma ada satu kata"],
        hints: [
          "Kamu butuh dua baris yang hampir sama, satu untuk tiap bagian",
          "Pakai norm untuk yang diterima sebuah bagian, dan jangan untuk x yang ditambah dengan hasilnya",
          "Pertama x = x + attention(norm(x)), lalu kembalikan x + network(norm(x))",
        ],
      },
      {
        title: "Kenapa blok menambahkan, bukan mengganti",
        question:
          "Seseorang mau menghapus `x +`, sehingga setiap bagian mengganti angkanya. Dengan 2 blok mungkin masih bisa, tapi dengan 40 kemungkinan besar tidak. Apa salah satu alasan pentingnya?",
        options: [
          "Tanpa tanda +, angka sebuah kata terus membesar sampai terlalu besar",
          "Tanpa tanda +, attention cuma bisa melihat kata itu sendiri, bukan yang lain",
          "Tanpa tanda +, kemiringannya mendekati 0 waktu jalan mundur ke blok-blok pertama",
        ],
        why: "Backpropagation mengalikan kemiringan semua bagian yang dilewatinya, dan setelah 40 blok bisa hampir tidak ada yang tersisa. Kamu sudah melihatnya di sepuluh sigmoid berurutan. Kemiringan `x + sesuatu` terhadap x sendiri adalah 1, ditambah kemiringan bagiannya. Jadi perubahan juga diteruskan langsung, dan blok-blok pertama tetap bisa belajar. Dengan tanda + itu, blok yang tidak punya tambahan berguna juga bisa membiarkan angkanya hampir apa adanya",
      },
      {
        title: "Jalankan seluruh modelnya",
        prompt:
          "Ini bagian-bagian asli dari model kecil kita. `BLOCKS` berisi tabel weight milik tiap blok. Lewatkan `x` ke semua blok secara berurutan, dengan `block(x, tables)`. Setelah itu, `x @ OUT` memberi setiap kata di teks satu skor untuk tiap kata yang dikenal model. Softmax mengubah skor itu jadi peluang. Cetak kata yang paling mungkin datang setelah kata terakhir di teks, dan peluangnya, dibulatkan dengan `round` ke 2 desimal",
        cases: ["kite baru muncul untuk pertama kali", "yang ditanya ball"],
        hints: [
          "Pertama loop untuk blok-bloknya. Setelah itu seperti pembaca angkamu: skor, peluang, dan yang tertinggi",
          "Di dalam loop, x jadi block(x, tables). Setelah loop kamu cuma butuh baris terakhir dari peluangnya, karena itulah tebakan untuk kata berikutnya",
          "chances itu softmax(x @ OUT)[-1]. Cetak WORDS[chances.argmax()] dan round(chances.max(), 2)",
        ],
      },
      {
        title: "Bagian mana dari blok yang melakukan ini",
        question:
          "Satu blok punya dua bagian. Tiap kartu ini soal bagian yang mana?",
        groups: ["Attention", "Jaringan kecil"],
        items: [
          {
            text: "Kata “dia” dapat sesuatu dari sebuah nama tiga baris di atasnya",
            why: "Di sini sesuatu berpindah dari satu kata ke kata lain, dan cuma satu dari dua bagian itu yang bisa melakukannya",
          },
          {
            text: "Tiap kata melewatinya sendirian, seolah yang lain tidak ada",
            why: "Yang diterima satu baris setiap kali. Kalau kata-katanya diacak, hasil untuk tiap kata tetap sama",
          },
          {
            text: "Di sinilah mask dibutuhkan",
            why: "Kata yang datang belakangan cuma perlu ditutup di tempat kata-kata bisa saling melihat",
          },
          {
            text: "Isinya dua tabel weight dengan ReLU di antaranya",
            why: "Yang ini sudah kamu buat sendiri di Machine learning, dengan satu hidden layer",
          },
          {
            text: "Kata di teksnya dua kali lipat, kerjanya empat kali lipat",
            why: "Setiap kata dibandingkan dengan setiap kata. Kerja untuk kata satu per satu cuma jadi dua kali lipat",
          },
        ],
        hint: "Tanyakan ini untuk tiap kartu: apakah butuh lebih dari satu kata sekaligus?",
      },
      {
        title: "Enam blok atau dua",
        question:
          "Di daftar baru, model kecil kita benar untuk sekitar separuh warnanya dengan 1 blok, dan untuk semuanya dengan 2 blok. Rekan setimmu bilang: pakai 6, karena makin banyak makin bagus. Apa jawabmu?",
        options: [
          "Ide bagus, karena setiap blok tambahan bikin model sedikit lebih baik",
          "Di sini itu cuma makan waktu, tapi tugas yang lebih susah mungkin butuh",
          "Jangan, karena dengan 6 blok modelnya pasti menghafal daftarnya",
        ],
        why: "Dengan 2 blok semua warnanya sudah benar, jadi blok tambahan tidak bisa memperbaikinya. Tapi setiap kata jadi lebih lambat, karena harus melewati semua blok. Teks sungguhan butuh jauh lebih banyak langkah daripada daftar kita, jadi model sungguhan punya puluhan blok. Berapa yang sepadan dengan waktunya, itu dicari dengan menguji",
      },
    ],
  },
  "from-guessing-to-helping": {
    title: "Dari menebak kata jadi menjawab",
    summary: "Ikuti tiga tahap training di balik sebuah chatbot",
    blocks: [
      {
        title: "Chatbot dilatih dalam tiga tahap",
        body: "Model yang cuma belajar dari teks bisa melanjutkan teks apa pun. Tapi model itu belum tahu kalau kamu mau pertanyaanmu dijawab. Jadi chatbot dilatih bertahap, dan setiap tahap mengubah weight yang sama sedikit lagi.\n\nTahap pertama namanya pretraining. Modelnya membaca teks yang banyak sekali dan menebak kata berikutnya, miliaran kali. Tahap kedua fine-tuning dengan contoh: pertanyaan dengan jawaban yang bagus, ditulis atau dicek oleh orang atau model lain. Modelnya belajar menjawab seperti itu.\n\nTahap ketiga adalah masukan. Modelnya menulis dua jawaban, lalu ada yang menilai mana yang lebih baik. Dari banyak pilihan seperti itu, modelnya belajar jawaban seperti apa yang disukai orang. Salah satu cara yang umum namanya RLHF.",
      },
      {
        title: "Bertanya ke model yang baru lewat tahap pertama",
        question:
          "Sebuah model baru melewati tahap pertama, pretraining. Kamu mengetik: “Bagaimana cara merebus telur?” Kemungkinan besar kamu dapat apa?",
        options: [
          "Tidak ada, karena tanpa contoh modelnya tidak bisa menulis apa-apa",
          "Teks yang bisa jadi lanjutannya, misalnya: “Bagaimana cara menggorengnya?”",
          "Resep yang pendek dan jelas, karena modelnya sudah membaca ribuan resep",
        ],
        why: "Model ini melanjutkan teks seperti lanjutan di teks training-nya, dan di halaman web sebuah pertanyaan sering diikuti pertanyaan lain. Cara merebus telur memang pernah dibacanya, tapi belum ada yang menunjukkan bahwa pertanyaan harus dijawab. Itu yang diajarkan contoh di tahap kedua, dan ternyata tidak butuh banyak",
      },
      {
        title: "Di tahap mana modelnya belajar ini",
        question:
          "Untuk tiap kartu, tahap mana yang paling mengajarkan ini ke modelnya?",
        groups: ["Banyak teks", "Contoh", "Masukan"],
        items: [
          {
            text: "Bahwa “pada hari” sering diikuti nama hari",
            why: "Tidak perlu ada yang menuliskan ini khusus untuk model. Ini kelihatan di tumpukan kalimat mana pun",
          },
          {
            text: "Menjawab pertanyaan, padahal dulu cuma dilanjutkan dengan pertanyaan lain",
            why: "Modelnya menerima sekumpulan pertanyaan dengan balasan yang bagus, lalu belajar melakukan hal yang sama",
          },
          {
            text: "Dari dua balasan yang sama-sama benar, memilih yang buat kebanyakan orang lebih jelas",
            why: "Kedua balasan itu sama-sama pantas ditiru. Cuma perbandingan yang menunjukkan mana yang lebih disukai orang",
          },
          {
            text: "Fakta soal sebuah kota kecil, yang disebut di beberapa halaman web",
            why: "Hampir semua yang diketahui model soal dunia berasal dari tahap yang jumlah katanya paling besar",
          },
          {
            text: "Agak terlalu cepat setuju denganmu, sebagian karena penilainya suka itu",
            why: "Orang sering memilih balasan yang membenarkan mereka, jadi modelnya belajar menulis balasan seperti itu",
          },
        ],
        hint: "Tanyakan ini untuk tiap kartu: bisa datang dari teks apa saja, dari meniru jawaban yang bagus, atau cuma dari seseorang yang membandingkan dua jawaban?",
      },
      {
        title: "Hitung loss untuk pilihan orang",
        prompt:
          "Salah satu cara umum memakai masukan dimulai dengan jaringan kedua yang memberi skor ke setiap jawaban. Jaringan itu harus belajar memberi jawaban yang disukai orang skor yang lebih tinggi daripada jawaban satunya. `liked` berisi skor jawaban yang dipilih orang, dan `other` skor jawaban pasangannya. Loss untuk satu pasang: ambil skor yang disukai dikurangi skor satunya, lewatkan ke `sigmoid`, lalu ambil minus log-nya.\n\nCetak rata-rata loss semua pasangan, dibulatkan 2 desimal. Setelah ini, chatbot-nya sendiri dilatih menulis jawaban yang skornya tinggi",
        cases: ["skornya sudah sesuai dengan pilihan orang"],
        hints: [
          "Ini log loss lagi. Sigmoid memberi peluang bahwa jawaban yang disukai yang menang",
          "liked - other menghitung semua pasangan sekaligus. Bungkus dengan sigmoid, lalu minus log, lalu rata-ratanya",
          "Cetak np.mean(-np.log(sigmoid(liked - other))), dibulatkan",
        ],
      },
      {
        title: "Apakah jawaban yang disukai lebih sering benar",
        question:
          "Setelah tahap masukan, orang lebih suka jawabannya. Apakah itu berarti jawabannya lebih sering benar?",
        options: [
          "Belum tentu, karena orang juga memilih jawaban yang terdengar yakin",
          "Ya, karena orang tidak bakal memilih jawaban yang salah",
          "Tidak, karena masukan cuma mengubah sesopan apa jawabannya",
        ],
        why: "Orang cuma bisa memilih jawaban yang benar kalau sadar ada kesalahan di jawaban satunya. Kalau tidak, jawaban salah yang lancar menang dari “aku tidak yakin” yang jujur, dan modelnya belajar lebih sering menulis seperti itu. Masukan bisa bikin jawaban lebih sering benar, kalau orang yang menilai bisa mengeceknya. Jadi penting siapa yang menilai, dan bagaimana caranya",
      },
      {
        title: "Perlukah toko sepeda melatih model",
        question:
          "Sebuah toko sepeda punya 60 halaman soal perbaikan, dan harga yang berubah setiap minggu. Pemiliknya mau melatih model dengan halaman itu, supaya modelnya hafal. Jelaskan apa yang bakal dan tidak bakal beres dengan melatih lagi, apa yang kamu lakukan sebagai gantinya, dan satu alasan kenapa melatih dengan contoh nanti tetap bisa berguna.",
        sample:
          "Melatih lagi mengubah weight-nya sedikit. Itu bagus untuk cara modelnya menjawab, tapi buruk untuk menyimpan fakta. Modelnya bisa mencampur dua halaman perbaikan, dan Senin depan masih menyebut harga minggu lalu dengan nada sangat yakin. Jadi modelnya aku biarkan seperti sekarang. Untuk setiap pertanyaan, kode kita mencari dua atau tiga halaman yang cocok dan memasukkannya ke prompt, bersama harga hari ini. Kalau ada harga berubah, kamu cuma mengubah satu baris, dan kelihatan jawabannya dari halaman mana. Nanti, kalau modelnya terus menulis teks panjang padahal montirnya mau tiga langkah, kita bisa melatihnya dengan beberapa ratus jawaban yang bagus. Itu mengajarkan bentuknya, dan faktanya tetap dari halaman itu.",
      },
    ],
  },
  "why-the-first-word-is-slow": {
    title: "Kecepatan membaca dan menulis",
    summary: "Cari tahu apa yang kamu tunggu waktu chatbot menjawab",
    blocks: [
      {
        title: "Model membaca sekaligus dan menulis kata demi kata",
        body: "Waktu kamu mengirim pertanyaan, chatbot diam sebentar. Lalu kata-kata jawabannya keluar satu per satu.\n\nSemua kata di pertanyaanmu sudah ada, jadi bisa melewati blok-blok model bersama-sama. Kata-kata jawabannya belum ada. Untuk menulis kata ke-5, model butuh kata ke-4 dulu, jadi harus ditulis satu demi satu.\n\nDi gambar ini, mesin cetaknya mewakili blok-blok model. Keenam potongan pertanyaannya masuk sekaligus. Setelah itu setiap kata baru masuk sendirian, dan kata berikutnya keluar. Rak di belakangnya menyimpan yang sudah dihitung untuk kata-kata sebelumnya, jadi model tidak perlu menghitungnya lagi.",
      },
      {
        title: "Hitung kerjanya kalau tidak ada yang disimpan",
        prompt:
          "Untuk menulis satu kata, semua kata sejauh ini harus melewati blok-bloknya. Kalau tidak ada yang disimpan, itu harus diulang untuk setiap kata baru. `prompt` dan `answer` adalah jumlah kata. Tulis isi `again`: kembalikan berapa kata yang melewati blok-bloknya kalau dijumlah. Untuk kata pertama jawabannya itu seluruh `prompt`, untuk kata kedua satu lebih banyak, dan seterusnya",
        cases: ["jawabannya cuma satu kata"],
        hints: [
          "Untuk prompt 1000 kata, tiga angka pertamanya 1000, 1001, dan 1002. Angka itu kamu apakan?",
          "range(answer) menghitung kata-kata jawabannya, mulai dari 0. Untuk masing-masing, yang lewat adalah prompt ditambah angka itu",
          "Kembalikan sum(prompt + i for i in range(answer))",
        ],
      },
      {
        title: "Simpan key dan value kata sebelumnya",
        prompt:
          "Karena ada mask, key dan value milik kata sebelumnya tidak pernah berubah. Jadi model menyimpannya, dan itu namanya KV cache. `x` adalah kata baru.\n\nTambahkan key-nya sebagai baris terakhir di `K` dan value-nya sebagai baris terakhir di `V`, dengan `np.concatenate([K, [new]])`. Lalu buat `mix`: attention untuk kata baru saja, jadi dengan query milik `x` dan semua key dan value. Ukuran key-nya 4, jadi bagi skornya dengan akar dari 4. Baris-baris terakhir membandingkan hasilmu dengan menghitung ke-7 katanya dari awal",
        cases: ["semua angkanya lain"],
        hints: [
          "Kata baru butuh satu key, satu value, dan satu query. Key dan value kata-kata lain sudah ada",
          "x @ WK adalah key barunya, dan dengan kurung siku di sekelilingnya itu jadi baris yang bisa ditambahkan. Campurannya rumus attention yang biasa, cuma dengan satu query",
          "Setelah kedua baris np.concatenate: mix itu softmax(x @ WQ @ K.T / np.sqrt(4)) @ V",
        ],
      },
      {
        title: "Hitung berapa lama orang menunggu",
        prompt:
          "Kami mengarang sebuah mesin yang membaca 4.000 kata per detik dan menulis 50 kata per detik. `prompt` dan `answer` adalah jumlah kata. Tulis isi `wait`: kembalikan dua angka, pertama berapa detik sampai mulai menulis, lalu berapa detik sampai seluruh jawabannya selesai",
        cases: ["keduanya panjang"],
        hints: [
          "Mesinnya membaca seluruh prompt dulu, dan baru setelah itu mulai menulis",
          "Jumlah kata dibagi kata per detik jadi detik. Angka kedua adalah waktu membaca ditambah waktu menulis",
          "first itu prompt / 4000. Kembalikan first dan first + answer / 50",
        ],
      },
      {
        title: "Memendekkan prompt atau jawabannya",
        question:
          "Di mesin dari soal sebelumnya, orang mengirim 4.000 kata dan dapat jawaban 500 kata. Mereka mengeluh karena totalnya 11 detik. Kamu bisa memotong prompt-nya jadi separuh, atau jawabannya jadi separuh. Mana yang bikin totalnya jauh lebih pendek?",
        options: [
          "Prompt-nya, karena jumlah katanya delapan kali lebih banyak",
          "Sama saja, karena separuh kata butuh separuh waktu",
          "Jawabannya, karena menulisnya makan 10 dari 11 detik itu",
        ],
        why: "Membaca butuh 4.000 / 4.000 = 1 detik, dan menulis butuh 500 / 50 = 10 detik. Jadi separuh prompt menghemat setengah detik, dan separuh jawaban menghemat 5 detik. Tapi tanya dulu apa yang mengganggu orangnya. Kalau yang mengganggu itu menunggu kata pertama, yang harus dipendekkan prompt-nya. Layanan sungguhan juga punya penantian lain, misalnya antrean permintaan di depanmu, atau model yang berpikir dulu",
      },
      {
        title: "Biaya memakai KV cache",
        question:
          "Menyimpan key dan value menghemat hampir semua kerja untuk mengolah lagi kata-kata sebelumnya. Apa biayanya?",
        options: [
          "Memori, untuk setiap kata di setiap obrolan yang sedang berjalan",
          "Kualitas, karena key dan value yang lama makin lama makin kurang tepat",
          "Tidak ada, dan itu sebabnya semua layanan melakukannya",
        ],
        why: "Kualitasnya tetap sama: selain soal pembulatan, hasilmu sama dengan menghitung semua katanya lagi. Tapi setiap blok butuh key dan value untuk setiap kata, dan semuanya harus tetap ada di memori yang cepat selama obrolannya berjalan. Dengan obrolan yang panjang dan banyak orang sekaligus, memori itu yang sering penuh duluan. Itu bagian besar dari biaya teks yang panjang",
      },
    ],
  },
  "checkpoint-advanced": {
    title: "Transformer kecil milik Tomi",
    summary:
      "Tulis bagian yang hilang, dan cari tahu kapan hasilnya bisa dipercaya",
    blocks: [
      {
        title: "Separuh kode Tomi hilang",
        body: "Tomi punya toko mainan, dan dia melatih transformer kecil untuk tokonya. Modelnya membaca sebuah daftar, seperti “hat red . cup blue . kite green .”. Kalau sebuah benda muncul lagi di daftar itu, modelnya mengisi warnanya.\n\nKe-4.864 angka yang dipelajari modelnya masih tersimpan, tapi separuh kode di sekitarnya hilang. Tomi minta kamu menulis bagian yang hilang dan membiarkan modelnya menyelesaikan sebuah daftar.\n\nMalam ini dia mau memakainya untuk daftar dari para pemasoknya. Jadi kamu juga mencobanya dengan daftar yang bentuknya beda dari yang dipelajari modelnya, lalu memberi tahu Tomi sejauh mana hasilnya bisa dipercaya.",
      },
      {
        title: "Tulis head yang hilang",
        prompt:
          "Tulis isi `head`, yaitu satu attention head. Yang diterima adalah query `Q`, key `K`, dan value `V`, dengan satu baris untuk tiap kata, dan yang dikembalikan adalah campuran untuk tiap kata. Bagi skornya dengan akar ukuran key, untuk key berukuran berapa pun, dan pastikan tidak ada kata yang bisa melihat kata setelahnya. `softmax` sudah ada",
        cases: ["ada 6 kata, dan satu key punya 2 angka"],
        hints: [
          "Urutannya: skor, mask, bagian, campuran",
          "np.triu(np.ones((n, n)), 1) berisi 1 untuk tiap kata yang datang belakangan. Skor di tempat itu harus minus tak hingga sebelum softmax",
          "scores itu np.where(later == 1, -np.inf, Q @ K.T / np.sqrt(K.shape[1])). Kembalikan softmax(scores) @ V",
        ],
      },
      {
        title: "Rangkai modelnya",
        prompt:
          "`attention(x, block)` memakai head buatanmu dua kali, dan `network(x, block)` adalah jaringan kecilnya. Tulis sisa dari `chances`.\n\nTambahkan baris `PLACE` untuk tempat-tempat di teks ini ke `x`. Lalu lewatkan `x` ke setiap blok di `BLOCKS`: pertama attention, lalu jaringannya. Masing-masing menerima `norm(x)`, dan yang dikembalikannya ditambahkan ke `x`. Kembalikan peluang untuk kata setelah kata terakhir, satu untuk tiap kata yang dikenal modelnya. Skornya berasal dari `OUT`",
        cases: ["teksnya soal benda lain"],
        hints: [
          "Mulai dengan tempatnya, lalu blok-bloknya, dan di akhir ubah angkanya jadi peluang",
          "Di dalam satu blok, tiap bagian menerima norm(x), dan hasilnya ditambahkan ke x. Di akhir kamu cuma butuh baris terakhir",
          "Di dalam loop untuk BLOCKS: x = x + attention(norm(x), block), dan hal yang sama dengan network. Kembalikan softmax(x[-1] @ OUT)",
        ],
      },
      {
        title: "Biarkan modelnya menyelesaikan daftar",
        prompt:
          "`chances(text)` memberi peluang tiap kata untuk datang berikutnya. Tulis isi `finish`: tambahkan kata dengan peluang tertinggi di ujung `text`, dengan spasi di depannya, dan lakukan itu sebanyak `times` kali. Setiap kata baru ikut dihitung untuk tebakan berikutnya. Kembalikan seluruh teksnya. Kalau `times` 0, hasilnya teks yang kamu terima",
        cases: ["modelnya lanjut sampai 6 kata, atau tidak sama sekali"],
        hints: [
          "Loop ini juga kamu tulis di level Dasar, untuk model kecil itu. Yang beda cuma cara memilih kata berikutnya",
          "chances(text).argmax() memberi nomor, dan WORDS punya kata untuk nomor itu. Di putaran berikutnya kamu mulai dari teks yang lebih panjang",
          'Di dalam loop: text = text + " " + WORDS[chances(text).argmax()]. Kembalikan hasilnya setelah loop, bukan di dalamnya',
        ],
      },
      {
        title: "Coba modelnya dengan daftar lain",
        prompt:
          "Tomi mau tahu apa yang dilakukan modelnya dengan daftar lain. `questions` berisi tiga teks dengan nama masing-masing: satu seperti daftar yang dipelajari modelnya, satu yang bertanya soal benda yang tidak ada di daftarnya, dan satu dari pemasok yang menulis warna sebelum bendanya. Untuk tiap teks, cetak namanya, kata dengan peluang tertinggi, dan peluang itu, dibulatkan dengan `round` ke 2 desimal",
        cases: ["daftarnya lain"],
        hints: [
          "Kamu butuh loop untuk sebuah dictionary, yang tiap kali memberi satu nama dan satu teks",
          "questions.items() memberi keduanya. Minta peluangnya sekali saja untuk tiap teks, lalu simpan, karena kamu memakainya dua kali",
          "Di dalam loop dengan questions.items(), c itu chances(text). Cetak name, WORDS[c.argmax()], dan round(c.max(), 2)",
        ],
      },
      {
        title: "Beri tahu Tomi sejauh mana modelnya bisa dipercaya",
        question:
          'Tomi menulis: "Modelnya menebak 900 dari 900 warna dengan benar, di daftar yang belum pernah dilihatnya! Jadi modelnya mengerti daftar. Malam ini modelnya membaca daftar dari para pemasokku." Kamu sudah melihat jawabannya soal bola yang tidak ada (0,29), dan soal daftar yang warnanya duluan (red, 0,87, padahal blue). Untuk 20.000 daftar seperti yang terakhir itu, 38% jawabannya benar, dan rata-rata modelnya 75% yakin. Jelaskan ke Tomi bagaimana modelnya menemukan sebuah warna, apa arti kedua jawaban aneh itu, dan apa yang harus dilakukan sebelum malam ini.',
        sample:
          "Yang dilakukan modelnya memang cerdik, tapi belum sampai mengerti. Waktu membaca “cup blue”, kata “blue” melihat satu kata ke belakang dan mengambil sesuatu dari “cup”. Waktu “cup” muncul lagi, yang dicari adalah warna yang punya itu. Ini berhasil untuk daftar apa pun yang ditulis seperti daftar yang dipelajarinya. Kalau kamu bertanya soal bola yang tidak ada di daftar, modelnya tetap menyebut sebuah warna, dengan peluang 0,29. Itu tebakan di antara empat warna, karena modelnya tidak punya cara untuk bilang bolanya tidak ada. Pemasokmu menulis “blue cup”. Kata sebelum “blue” jadi bukan bendanya, sehingga warna yang ketemu salah, tapi modelnya tetap bilang red dengan 0,87. Jadi jangan dipakai dulu untuk daftar itu malam ini. Ambil 50 daftar dari tiap pemasok dan cek sendiri. Lalu balik urutannya supaya bendanya duluan, atau latih modelnya dengan kedua bentuk. Model bahasa sungguhan punya bagian yang sama, tapi blok dan teksnya jauh lebih banyak, jadi bisa menghadapi jauh lebih banyak bentuk. Model seperti itu juga bisa yakin soal sesuatu yang tidak pernah benar-benar dipelajarinya.",
      },
    ],
  },
}
