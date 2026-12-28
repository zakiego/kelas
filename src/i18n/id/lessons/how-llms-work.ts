import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./how-llms-work-advanced"
import { intermediate } from "./how-llms-work-intermediate"

export const howLlmsWork: LessonTexts["paths"]["how-llms-work"] = {
  title: "Cara kerja LLM",
  summary: "Bikin model teks kecil dan cari tahu kenapa chatbot bisa salah",
  levels: {
    basic: {
      goal: "memperkirakan chatbot bagus dan buruk di soal apa",
      needs: "Python Dasar atau JavaScript Dasar",
    },
    intermediate: {
      goal: "menulis kode yang mencarikan informasi untuk LLM, memeriksa jawabannya, dan membatasi apa yang bisa dilakukannya",
      needs: "Cara kerja LLM Dasar, JavaScript Menengah",
    },
    advanced: {
      goal: "menjelaskan cara kerja bagian-bagian transformer, dan menulis bagian yang hilang",
      needs: "Cara kerja LLM Dasar, Machine learning Lanjutan",
    },
  },
  lessons: {
    tokens: {
      title: "Token",
      summary: "Yang diterima chatbot waktu kamu mengetik sebuah kata",
      blocks: [
        {
          title: "Model membaca teks sebagai token bernomor",
          body: "Di balik chatbot ada large language model, disingkat LLM: program yang belajar menulis dari teks yang banyak sekali. Program ini cuma bisa menghitung dengan angka, jadi pesanmu diubah jadi angka dulu.\n\nCaranya, teksnya dipotong-potong. Satu potongan disebut token, dan isinya bisa kata utuh, bagian dari kata, atau koma. Setiap token punya nomor tetap di daftar milik model, dan cuma nomor itu yang masuk ke model.\n\nDi gambar ini, tikus tanah adalah modelnya dan satu balok adalah satu token. Kata strawberry dipotong jadi st, raw, dan berry, dengan nomor 301, 1831, dan 8396. Yang dibaca tikus tanah cuma nomor di belakang balok, jadi hurufnya tidak pernah kelihatan.",
        },
        { title: "Potong kata dengan daftar token asli" },
        {
          title: "Ubah nomor token kembali jadi teks",
          prompt:
            "Jawaban model juga berupa deretan nomor token. `pieces` adalah daftar tokennya, dan setiap angka di `ids` adalah nomor slot salah satu token itu. Gabungkan token-token itu di `answer`, sesuai urutan di `ids`. Spasinya sudah ada di dalam token, jadi tidak perlu kamu tambahkan",
          cases: ["angkanya 1 dan 3"],
          hints: [
            "Telusuri angkanya satu per satu. Setiap angka mewakili satu potong teks",
            "Angkanya adalah nomor slot yang harus dilihat, jadi tempatnya di dalam kurung siku setelah pieces",
            "Telusuri ids dengan loop, dan di setiap putaran simpan answer ditambah pieces[id] kembali ke answer",
          ],
        },
        {
          title: "Sapaan yang sama, tokennya dua kali lipat",
          question:
            'Di daftar yang baru saja kamu pakai, "Good morning, how are you today?" jadi 8 token. Sapaan yang sama dalam bahasa Indonesia, "Selamat pagi, apa kabar hari ini?", jadi 16 token. Kenapa jauh lebih banyak?',
          options: [
            "Daftarnya dibuat dari teks yang kebanyakan berbahasa Inggris",
            "Huruf di sapaan bahasa Indonesianya jauh lebih banyak",
            "Bahasa Indonesianya diterjemahkan dulu ke bahasa Inggris",
          ],
          why: "Potongan teks yang sering muncul dapat token sendiri. Teks yang dipakai untuk membuat daftarnya kebanyakan berbahasa Inggris, jadi satu kata Inggris sering cukup satu token, sedangkan satu kata Indonesia disusun dari beberapa token yang lebih kecil. Jumlah hurufnya bukan penyebabnya: dengan spasi, panjang kedua sapaan itu 32 dan 33 karakter. Daftar yang lebih baru dibuat dari lebih banyak bahasa, jadi bedanya sering lebih kecil",
        },
        {
          title: "Kenapa chatbot salah menghitung huruf",
          question:
            "Chatbot bilang ada dua huruf r di kata strawberry, padahal ada tiga. Mana penjelasan yang paling tepat?",
          options: [
            "Modelnya membaca kata itu terlalu cepat",
            "Kata strawberry jarang sekali muncul di teks training-nya",
            "Yang masuk nomor token, dan di nomor itu hurufnya tidak kelihatan",
          ],
          why: "Spasi di depan sebuah kata bisa mengubah potongannya. Di daftar yang kamu coba, strawberry dengan spasi di depannya cuma satu token. Jadi model menerima satu nomor, dan nomor itu tidak menyebut huruf apa saja yang ada di katanya. Model bisa ingat ejaan sebuah kata dari training, dan dengan begitu jawabannya sering benar. Tapi hurufnya tidak benar-benar dilihat, jadi walaupun tulisannya bagus, salah hitungnya lebih sering daripada yang kamu kira",
        },
        {
          title: "Hitung huruf dengan kode",
          prompt:
            "Kode bisa melihat setiap huruf, karena loop menelusuri teks huruf demi huruf, sama seperti menelusuri {{list|array}}. `count` menerima sebuah teks dan sebuah huruf. Tulis isinya, supaya mengembalikan berapa kali huruf `wanted` ada di `word`, dan 0 kalau hurufnya tidak ada",
          cases: ["yang dihitung huruf a di banana", "hurufnya tidak ada"],
          hints: [
            "Kamu butuh angka yang mulai dari 0 dan bertambah setiap kali hurufnya ketemu",
            "Telusuri word dengan loop, dan bandingkan setiap huruf dengan huruf yang dicari",
            "Mulai sebuah variabel dari 0. Di dalam loop, tambah 1 kalau hurufnya sama dengan wanted. Setelah loop, return variabel itu",
          ],
        },
      ],
    },
    "what-comes-next": {
      title: "Menebak kata berikutnya",
      summary: "Bikin model kecil yang menulis satu kata setiap kali",
      blocks: [
        {
          title: "LLM menulis dengan menebak token berikutnya",
          body: 'LLM menulis satu token setiap kali. Modelnya melihat teks yang sudah ada, lalu memberi setiap token di daftarnya peluang untuk muncul berikutnya. Satu token ditambahkan di ujung teks. Setelah itu hal yang sama diulang dengan teks yang lebih panjang, sampai jawabannya selesai.\n\nKemampuan menebak ini didapat dari training. Pertama, model berlatih dengan teks yang banyak sekali, dan belajar kata apa yang biasanya muncul setelah kata apa. Lalu orang melatihnya lagi dengan contoh jawaban yang bagus.\n\nDi gambar ini, deretan baloknya adalah teks yang sudah ada, dan tiang yang lebih tinggi berarti peluangnya lebih besar. Setelah "kucing itu ada di atas", peluang sofa 60 dari 100, meja 30, dan atap 10. Di sini sofa yang ditambahkan, lalu tebakan berikutnya dimulai.',
        },
        {
          title: "Kumpulkan kata yang muncul setelah sebuah kata",
          prompt:
            "Kamu melatih model kecil dengan satu kalimat, dan di sini satu kata utuh adalah satu token. Loop-nya mengisi `i` dengan nomor setiap slot di `words`, kecuali yang terakhir, karena setelah itu tidak ada kata lagi.{{| Baris `for` itu loop penghitung, yang mungkin sudah kamu kenal dari JavaScript Dasar. Ada tiga bagian. Awalnya, `let i = 0`, jalan satu kali. Syaratnya, `i < words.length - 1`, dicek sebelum setiap putaran, dan loop-nya berhenti kalau hasilnya false. `words.length` adalah jumlah katanya. Langkahnya, `i = i + 1`, jalan setelah setiap putaran.}}\n\nTulis isi loop-nya: setiap kali isi slot `i` sama dengan `word`, tambahkan kata yang tepat setelahnya ke `{{next_words|next}}`",
          cases: ["katanya cat", "teksnya soal teh"],
          hints: [
            "Di kebanyakan putaran tidak ada yang perlu dilakukan. Di putaran mana kamu menambahkan kata?",
            "words[i] adalah kata di putaran ini. Kata setelahnya ada di satu slot berikutnya",
            "Kalau words[i] sama dengan word, {{append words[i + 1] ke next_words|push words[i + 1] ke next}}",
          ],
        },
        {
          title: "Cari kata yang paling sering muncul setelahnya",
          prompt:
            "Model kecil ini sekarang sudah menghitung seluruh kalimatnya. Setiap pasangan menyebut berapa kali (`times`) kata `next` muncul tepat setelah `word`. `guess` menerima sebuah kata dan mengembalikan `next` yang paling sering muncul setelah kata itu. Tulis isi loop-nya: `best` adalah kata terbaik sejauh ini, dan `most` adalah berapa kali kata itu muncul",
          cases: [
            "katanya sat",
            'katanya "and"',
            "yang dipelajari teks soal teh panas",
          ],
          hints: [
            "Sebuah pasangan lebih baik kalau dua hal benar: isinya soal kata ini, dan munculnya lebih sering daripada yang terbaik sejauh ini",
            "Kalau ketemu pasangan yang lebih baik, simpan dua hal: kata next-nya dan angkanya. Kalau tidak, pasangan berikutnya kamu bandingkan dengan angka yang lama",
            'Pakai if dengan {{pair["word"] == word and pair["times"] > most|pair.word === word && pair.times > most}}. Di dalamnya, masukkan {{pair["next"]|pair.next}} ke best dan {{pair["times"]|pair.times}} ke most',
          ],
        },
        {
          title: "Biarkan modelnya menulis kalimat",
          prompt:
            "Sekarang modelnya menulis. Loop-nya berputar satu kali untuk setiap kata baru, dan `step` cuma menghitung putarannya. Di setiap putaran, ganti `word` dengan tebakan model untuk kata setelahnya, lalu tambahkan tebakan itu di ujung `story`, dengan spasi di depannya",
          cases: ["mulainya dari mat dan ditambah 4 kata"],
          hints: [
            "Ada dua yang berubah di setiap putaran: kata yang dipakai untuk menebak, dan cerita sejauh ini",
            "guess(word) memberi kata berikutnya. Simpan dulu di word, supaya putaran berikutnya menebak dari kata itu",
            "Simpan guess(word) di word. Lalu isi story dengan cerita yang lama, spasi, dan word",
          ],
        },
        {
          title: "Kenapa modelnya mengulang-ulang",
          question:
            'Kalau dibiarkan terus, modelnya menulis "the cat sat on the cat sat on the cat". Kenapa kata yang sama diulang terus?',
          options: [
            "Kalimat yang dipelajarinya juga berulang-ulang",
            'Yang dilihat cuma kata terakhir, jadi setelah "the" tulisannya selalu sama',
            "Semua kata yang dikenalnya sudah habis",
          ],
          why: 'Setelah "the" tebakannya selalu cat, lalu sat, on, dan "the" lagi. LLM sungguhan melihat semua teks yang diterimanya. Jadi setelah "the cat sat on the", model seperti itu bisa tahu bahwa mat lebih cocok daripada cat. LLM juga masih bisa mengulang-ulang, cuma lebih jarang. LLM juga tidak punya daftar pasangan: training mengatur miliaran angka di dalamnya, dan dengan angka itu LLM bisa melanjutkan teks yang belum pernah ditulis siapa pun',
        },
        {
          title: "Dari mana puisi yang baru dibuat",
          question:
            "Kambingmu namanya Pempek. Kamu minta chatbot menulis puisi ulang tahun soal Pempek yang hobi makan jemuran, dan beberapa detik kemudian puisinya jadi. Dari mana puisi itu?",
          options: [
            "Modelnya tahu sebuah puisi soal kambing dan mengganti namanya",
            "Orang di perusahaannya sudah menulis puisi yang tinggal diisi",
            "Modelnya menyusun sendiri, token demi token",
          ],
          why: "Di dalam model tidak ada kumpulan jawaban jadi yang tinggal diambil. Puisinya ditulis token demi token, dan sambil menulis modelnya bisa sudah mengarah ke rima yang datang belakangan. Teks yang sering sekali muncul waktu training memang bisa keluar lagi persis sama, tapi belum pernah ada yang menulis puisi soal kambingmu. Karena bisa menulis hal yang belum pernah ada, model juga bisa menulis fakta yang tidak benar",
        },
      ],
    },
    "spin-the-wheel": {
      title: "Temperature",
      summary: "Cari tahu kenapa pertanyaan yang sama jawabannya bisa beda",
      blocks: [
        {
          title:
            "Temperature menentukan seberapa sering kata yang jarang ikut muncul",
          body: "Model kecil tadi selalu mengambil kata yang paling mungkin, jadi kalimatnya selalu sama. Chatbot biasanya mengundi token berikutnya, dan token yang peluangnya lebih besar lebih sering keluar. Itu sebabnya pertanyaan yang sama bisa dapat jawaban yang beda.\n\nTemperature adalah setelan yang mengubah peluang itu. Kalau rendah, peluang yang besar jadi makin besar, jadi jawabannya makin mirip satu sama lain. Kalau tinggi, peluangnya jadi saling mendekat, jadi token yang jarang lebih sering keluar. Modelnya sendiri tidak belajar hal baru dari setelan ini.\n\nDi gambar ini, satu irisan roda adalah peluang satu nama untuk anak kucing. Peluang Luna 60 dari 100. Di temperature rendah jadi 78, dan di temperature tinggi jadi 47.",
        },
        {
          title: "Pilih nama dengan angka acak",
          prompt:
            "Di sekeliling roda ini ada angka 0 sampai 99. 60 angka pertama milik Luna, 30 berikutnya milik Milo, dan 10 terakhir milik Kevin. `land` menerima angka `spin` dan mengembalikan nama pemilik angka itu. Tulis isi loop-nya: geser `edge` ke akhir irisan pilihan ini, lalu kembalikan namanya kalau `spin` lebih kecil dari `edge`",
          cases: [
            "spin-nya 59 lalu 60, tepat sebelum dan sesudah akhir irisan Luna",
          ],
          hints: [
            "Irisan Luna berakhir di 60. Irisan Milo berakhir di mana?",
            "Di setiap putaran, edge bertambah sebesar chance pilihan ini. Setelah itu, bandingkan spin dengan edge. Return juga menghentikan loop, jadi irisan pertama yang cocok adalah jawabannya",
            'Tambahkan {{option["chance"]|option.chance}} ke edge dulu. Lalu, kalau spin < edge, return {{option["name"]|option.name}}',
          ],
        },
        {
          title: "Hitung peluangnya di temperature rendah",
          prompt:
            "Di temperature 0,5, setiap peluang dikalikan dengan dirinya sendiri. `total` adalah jumlah dari semua hasilnya. Bagi tiap hasil dengan `total` lalu kalikan 100, supaya jumlah semuanya jadi 100 lagi. Isi `sharper` dengan peluang yang baru, urutannya sama seperti `chances`. Tidak perlu kamu bulatkan, karena itu dilakukan waktu dicetak",
          cases: [
            "peluang dua katanya sama besar",
            "satu kata sudah hampir pasti",
          ],
          hints: [
            "Satu peluang lama menghasilkan satu peluang baru, jadi telusuri satu per satu",
            "Totalnya sudah dihitung. Untuk 60: kalikan 60 dengan 60, bagi dengan totalnya, lalu kalikan 100",
            "Telusuri chances dengan loop dan {{append|push}} chance * chance / total * 100 ke sharper",
          ],
        },
        {
          title: "Temperature disetel ke 0",
          question:
            "Chatbot sebuah toko terus memberi jam buka yang salah. Rekan setimmu menyetel temperature modelnya ke 0, dengan harapan chatbot itu berhenti mengarang. Apa yang bakal terjadi?",
          options: [
            "Jam yang salah tetap keluar, dan hampir selalu sama",
            "Chatbot bilang tidak tahu kalau tidak yakin",
            "Jamnya jadi benar, karena temperature rendah bikin chatbot lebih teliti",
          ],
          why: "Di 0, model selalu mengambil token yang peluangnya paling besar. Kalau yang peluangnya paling besar itu jam yang salah, sekarang pelanggan hampir selalu dapat jam itu. Temperature rendah bikin jawabannya makin mirip satu sama lain, tapi tidak bikin jawabannya benar. Untuk itu, modelnya harus diberi jam buka yang asli",
        },
        {
          title: "Dapatkan nama yang lebih beragam",
          question:
            "Kamu minta nama untuk kafemu dua puluh kali, masing-masing di chat baru. Yang keluar tiga nama yang itu-itu saja. Temperature-nya harus diapakan, dan apa ruginya?",
          options: [
            "Diturunkan, tapi jawabannya jadi lebih lama",
            "Dinaikkan, tapi kalau terlalu tinggi teksnya jadi tidak nyambung",
            "Dinaikkan setinggi mungkin, karena itu paling kreatif dan tidak ada ruginya",
          ],
          why: "Temperature yang lebih tinggi bikin peluangnya saling mendekat, jadi nama yang jarang lebih sering keluar. Tapi token yang tidak cocok juga lebih sering keluar. Di banyak chatbot setelan ini tidak bisa kamu ubah, dan banyak model baru tidak punya setelannya. Kalau begitu, minta dua puluh nama yang berbeda dalam satu pesan: model melihat nama yang sudah ditulisnya, jadi lebih jarang mengulang",
        },
      ],
    },
    "the-desk": {
      title: "Context window",
      summary:
        "Cari tahu apa yang bisa dilihat model, dan kenapa ada yang terlupa",
      blocks: [
        {
          title: "Model cuma melihat yang muat di context window",
          body: "Model tidak berubah waktu kamu mengobrol, dan pesanmu yang terakhir pun tidak diingat. Karena itu, aplikasinya mengirim seluruh chat bersama setiap pesan baru. Selain teks itu, model cuma punya hasil belajar dari training.\n\nAda batas berapa banyak teks yang bisa dilihat model sekaligus. Batas itu namanya context window, dan dihitung dalam token. Jawaban yang sedang ditulis juga ikut memakan tempat. Kalau chat-nya terlalu panjang, harus ada yang ditinggalkan, dan sering kali itu pesan yang paling lama.\n\nDi gambar ini, mejanya adalah context window dan satu catatan adalah satu pesan. Kalau tempatnya habis, catatan paling lama jatuh. Isinya kamu tidak bisa makan kacang, jadi tikus tanah mengusulkan kue kacang.",
        },
        {
          title: "Kirim seluruh chat bersama pertanyaan baru",
          prompt:
            "Kamu menulis aplikasi yang mengirim chat ke model. `desk` adalah yang dilihat model, dan sekarang masih kosong. Masukkan semua pesan di `chat` ke sana dengan urutan yang sama, lalu `question` yang baru di akhir. Kalau chat-nya kosong, model cuma menerima pertanyaannya",
          cases: ["chat-nya baru, jadi masih kosong"],
          hints: [
            "Model butuh semua yang sudah diucapkan, sesuai urutan diucapkannya",
            "Pesan lama ada di {{list|array}}, jadi kamu menambahkannya satu per satu. Pertanyaannya cuma satu teks",
            "Telusuri chat dengan loop dan {{append|push}} tiap pesan ke desk. Setelah loop, {{append|push}} question",
          ],
        },
        {
          title: "Chatbot berjanji mengingat namamu",
          question:
            'Kamu bilang ke chatbot kalau namamu Dwi, bukan Dewi. Chatbot menulis: "Maaf, bakal aku ingat!" Besoknya kamu membuka chat baru. Apa yang harus terjadi supaya model tahu namamu di sana?',
          options: [
            "Tidak ada lagi, modelnya sudah belajar waktu kamu mengoreksi",
            "Kamu harus mengoreksi modelnya beberapa kali lagi",
            "Aplikasinya harus mengirim namamu lagi",
          ],
          why: "Model yang kamu ajak bicara tidak berubah selama kamu mengobrol, jadi lebih sering mengoreksi tidak membantu. Chat baru mulai dengan context window yang kosong. Ada aplikasi yang menyimpan catatan soal kamu dan menambahkannya ke setiap chat baru, dan itu yang disebut memori. Perusahaannya juga bisa memakai chat untuk melatih model berikutnya, tapi itu model lain, bukan yang sedang kamu ajak bicara",
        },
        {
          title: "Simpan cuma pesan yang masih muat",
          prompt:
            "Context window ini punya tempat (`room`) untuk 100 token. Aplikasinya mulai dari pesan terbaru dan mundur ke yang paling lama, dan `used` adalah jumlah token yang sudah dimasukkan. Telusuri `newestFirst` dengan urutan itu. Kalau pesannya masih muat, masukkan teksnya (`says`) ke `desk` dan tambahkan tokennya ke `used`. Pesan yang pas memenuhi tempatnya masih muat",
          cases: ["tempatnya 120, jadi semuanya pas muat", "tempatnya cuma 20"],
          hints: [
            "Sebelum menambahkan pesan, hitung dulu berapa jumlah tokennya kalau pesan ini ikut",
            "Bandingkan used ditambah token pesan ini dengan room. Kalau pesannya kamu tambahkan, used juga harus bertambah",
            'Telusuri newestFirst dengan loop. Kalau used + {{message["tokens"]|message.tokens}} <= room, {{append message["says"]|push message.says}} dan tambahkan tokennya ke used',
          ],
        },
        {
          title: "Alergi kacangmu terlupa",
          question:
            "Beberapa minggu lalu kamu bilang ke chatbot kalau kamu alergi kacang, dan sejak itu kamu terus memakai chat panjang yang sama. Hari ini chatbot mengusulkan kue kacang. Apa penyebab yang paling mungkin?",
          options: [
            "Kamu tidak bilang kalau itu penting",
            "Pesan itu sudah tidak ada di context window",
            "Model harus diberi tahu beberapa kali sebelum belajar sesuatu",
          ],
          why: "Di chat yang panjang, pesan paling lama ditinggalkan atau diringkas, jadi bisa saja model sama sekali tidak menerima soal alergimu. Mengulang sesuatu tidak membuat model belajar, tapi pesannya jadi masuk lagi ke context window. Jadi bilang lagi kalau itu penting. Setelah itu pun model masih bisa salah, jadi kalau soal alergi selalu cek sendiri resepnya",
        },
        {
          title: "Satu pertanyaan soal buku panduan yang tebal",
          question:
            "Kamu punya satu pertanyaan soal halaman 12 dari buku panduan 300 halaman. Ke-300 halamannya muat di context window. Bagian mana yang kamu tempel ke chat?",
          options: [
            "Halaman 12, dan halaman di sekitarnya yang dibutuhkan",
            "Ke-300 halamannya, supaya model bisa mencari yang dibutuhkan",
            "Pertanyaannya saja, karena model tahu buku panduan seperti ini",
          ],
          why: "Teks yang panjang bisa saja muat, tapi jawabannya bisa jadi lebih buruk, karena detail di tengah teks yang banyak lebih gampang terlewat oleh model. Jawabannya juga lebih lama, dan aplikasinya membayar untuk setiap token. Kalau cuma pertanyaannya, model harus menebak isi buku panduanmu",
        },
      ],
    },
    "sure-and-wrong": {
      title: "Halusinasi",
      summary:
        "Cari tahu kenapa jawaban yang salah bisa terdengar seyakin yang benar",
      blocks: [
        {
          title: "Jawaban yang paling mungkin belum tentu benar",
          body: "Model menulis apa yang paling mungkin muncul setelah pertanyaanmu. Sering kali itu memang benar, tapi model tidak mengeceknya. Jawaban salah yang terdengar benar disebut halusinasi.\n\nAda dua penyebabnya. Kesalahan yang ditulis banyak orang peluangnya juga besar: orang sering menyebut Sydney sebagai ibu kota Australia, padahal yang benar Canberra. Lalu, soal hal yang hampir tidak pernah muncul waktu training, model tetap bisa menulis kalimat yang kelihatan seperti jawaban biasa.\n\nDi gambar ini, tumpukan kertas adalah halaman yang dipelajari model, dan satu poster adalah satu jawaban. Zanovia itu negara karangan kami, jadi tumpukannya kosong, tapi posternya tetap ada. Tampilan ketiga poster sama, jadi dari teksnya tidak kelihatan mana yang salah.",
        },
        {
          title: "Jawab pertanyaan soal negara karangan",
          prompt:
            "`capital` mencari kota yang paling sering disebut bersama sebuah negara. Untuk Zanovia tidak ada yang ketemu, jadi `best` masih berupa teks kosong. Model kecil ini tidak pernah belajar bilang tidak tahu. Tulis akhir function-nya: kalau `best` kosong, kembalikan `favorite`, kota yang paling sering muncul. Kalau tidak kosong, kembalikan `best`",
          cases: ["ada yang bertanya soal Atlantis"],
          hints: [
            "Lihat isi best di awal, dan kapan isinya berubah",
            'Teks kosong ditulis "", dua tanda kutip tanpa isi. Bandingkan best dengan itu',
            'Kalau best {{==|===}} "", return favorite. Setelah if, return best',
          ],
        },
        {
          title: "Cari tahu jawaban mana yang salah",
          question:
            "Kodemu mencetak tiga baris, dan dua di antaranya salah: ibu kota Australia itu Canberra, dan Zanovia tidak ada. Bagaimana orang yang tidak tahu hal ini bisa mencari tahu baris mana yang bisa dipercaya?",
          options: [
            "Dengan mengecek di tempat lain, karena dari teksnya tidak kelihatan",
            "Dengan mencari baris yang terdengar kurang yakin",
            "Dengan bertanya ke modelnya, yakin atau tidak",
          ],
          why: 'Kata dan nada ketiga baris itu sama. Kalau modelnya kamu tanya yakin atau tidak, yang keluar cuma jawaban lain yang paling mungkin, dan itu bukan pengecekan. Kesalahan model sungguhan lebih susah ketahuan daripada "Paris" di sini, karena lebih cocok dengan pertanyaannya. Banyak model juga dilatih untuk bilang kalau tidak tahu. Itu membantu, tapi tidak semua kesalahan tertangkap',
        },
        {
          title: "Daftar buku lengkap dengan nomor halaman",
          question:
            "Rafi bertanya ke chatbot, ada buku apa saja soal desanya. Rafi dapat tiga judul, lengkap dengan penulis dan nomor halaman. Apa yang bisa disimpulkan soal bukunya dari nomor halaman itu?",
          options: [
            "Bukunya asli, karena tidak ada yang mengarang nomor halaman",
            "Tidak ada, karena buku karangan di sebuah daftar juga bisa punya nomor halaman",
            "Modelnya pernah membaca buku-buku itu, tapi mungkin tidak sampai habis",
          ],
          why: "Waktu training, model melihat banyak daftar buku, dan di situ sering ada penulis dan nomor halamannya. Jadi model menulis daftar yang bentuknya seperti itu, walaupun tidak tahu satu pun buku asli soal desanya. Detail seperti ini bikin jawabannya kelihatan sudah dicek, padahal model sama gampangnya mengarang detail. Rafi harus mencari sendiri setiap bukunya",
        },
        {
          title: "Chatbot yang mencari di web dulu",
          question:
            "Chatbot lain mencari di web dulu, lalu menaruh tiga link di bawah jawabannya. Apa bedanya?",
          options: [
            "Tidak ada, karena link-nya juga dikarang seperti yang lain",
            "Jawabannya selalu sama dengan isi halamannya, karena sudah dibaca dulu",
            "Halamannya ada di context window, tapi isinya masih bisa ditulis dengan salah",
          ],
          why: "Teks dari halaman-halaman itu sekarang ada di context window, jadi model sering benar soal hal yang tidak dipelajarinya waktu training. Tapi pencariannya bisa mendapat halaman yang jelek, dan model bisa menulis hal yang tidak ada di halaman itu. Dengan link, jawabannya gampang dicek: buka satu, lalu lihat apakah isinya sama",
        },
        {
          title: "Yang harus dicek sebelum dipakai",
          question:
            "Semua teks ini ditulis chatbot. Mana yang cukup kamu baca sendiri, dan mana yang harus kamu cek di tempat lain?",
          groups: ["Cukup dibaca", "Cari tahu dulu"],
          items: [
            {
              text: "Kutipan dari penulis terkenal, untuk dicetak di mug buat teman",
              why: "Kedengarannya sepele, tapi orang terkenal sering dianggap mengucapkan kalimat yang tidak pernah mereka ucapkan, dan dari teksnya tidak kelihatan",
            },
            {
              text: "Sepuluh ide nama untuk perahu nelayan",
              why: "Kamu bisa saja tidak suka namanya, tapi sebuah nama tidak bisa keliru",
            },
            {
              text: "Berapa banyak obat batuk yang boleh diminum anak enam tahun",
              why: "Angka yang keliru bisa mencelakai anak, dan kelihatannya sama saja dengan yang benar. Yang tahu itu brosur obatnya atau apoteker",
            },
            {
              text: "Versi lebih pendek dari email marah yang kamu tulis sendiri",
              why: "Kamu tahu apa yang mau kamu sampaikan, jadi langsung ketahuan kalau ada yang berubah",
            },
            {
              text: "Batas akhir lapor pajak tahun ini",
              why: "Tanggalnya bisa berubah, dan tiap negara beda. Kalau tanggalnya keliru, kamu kena denda",
            },
            {
              text: "Tiga cara sopan menolak undangan nikah",
              why: "Tidak ada fakta di dalamnya. Kamu bisa menilai sendiri apakah kalimatnya sopan",
            },
          ],
          hint: "Tanyakan ini untuk tiap teks: bisa tidak ada isi yang keliru tanpa kamu sadari waktu membacanya?",
        },
      ],
    },
    "ask-well": {
      title: "Menulis prompt yang jelas",
      summary: "Beri chatbot tugasnya, faktanya, dan bentuk jawabannya",
      blocks: [
        {
          title: "Prompt yang bagus berisi tugas, fakta, dan bentuk",
          body: 'Teks yang kamu ketik ke chatbot disebut prompt. Kalau ada yang kurang di situ, model sering mengisinya dengan yang paling umum, jadi jawabannya bisa cocok untuk siapa saja. Prompt yang jelas punya tiga bagian.\n\nTugas menyebut apa yang harus dibuat, untuk siapa, dan apa yang harus dicapai. Fakta adalah hal yang cuma kamu tahu, misalnya nama, tanggal, atau harga. Bentuk menyebut hasilnya harus seperti apa: sepanjang apa, berapa versi, dan nadanya bagaimana.\n\nDi gambar ini, seorang perempuan awalnya cuma minta poster kucing, dan hasilnya bertulisan "Aku suka kucing". Catatan keduanya menyebut bahwa kucingnya hilang, namanya Miko dari Jalan Mawar 8, dan tulisannya harus besar dengan sedikit kata.',
        },
        {
          title: "Cari bagian-bagian sebuah prompt",
          question:
            "Enam baris ini berasal dari satu prompt untuk undangan nikah. Tiap baris termasuk bagian prompt yang mana?",
          groups: ["Tugasnya", "Faktanya", "Bentuknya"],
          items: [
            {
              text: "Acaranya 12 Juni, di kebun belakang rumah orang tuaku",
              why: "Orang di luar keluargamu tidak mungkin tahu ini, jadi model harus dapat dari kamu",
            },
            {
              text: "Empat baris, dan jangan pakai rima",
              why: "Ini menyebut sepanjang apa teksnya dan bunyinya bagaimana. Untuk pernikahan siapa pun bisa sama",
            },
            {
              text: "Tulis undangan yang bisa kami kirim ke para tamu",
              why: "Ini menyebut apa yang harus dibuat, dan siapa yang membacanya",
            },
            {
              text: "Mulai dengan nama kami dan tutup dengan tanggalnya",
              why: "Ada kata nama dan tanggal di situ, tapi tidak disebut nama siapa dan tanggal berapa. Yang disebut cuma letaknya",
            },
            {
              text: "Setelah membacanya, orang harus memberi kabar datang atau tidak",
              why: "Tidak disebut harus menulis apa, tapi disebut apa yang harus dicapai undangannya",
            },
            {
              text: "Aku dan Sinta kenal gara-gara ketinggalan bus yang sama",
              why: "Tidak ada yang diminta di sini. Ini cerita soal kalian berdua, dan model tidak bisa menebaknya",
            },
          ],
          hint: "Tanyakan ini untuk tiap baris: isinya apa yang dibuat dan untuk apa, hal yang cuma kamu tahu, atau hasilnya harus kelihatan seperti apa?",
        },
        {
          title: "Cari yang kurang di sebuah prompt",
          question:
            "Ini sebuah prompt, dengan jawaban yang kami tulis sebagai contoh hasil yang bisa kamu dapat. Bagian mana yang kurang di prompt-nya?",
          code: "Kamu:\nTulis pesan untuk pelanggan kami.\nKami tutup sementara.\nRamah, paling banyak 30 kata.\n\nChatbot:\nHalo! Kami tutup dari [tanggal]\nsampai [tanggal] karena [alasan].\nSampai jumpa lagi!",
          options: ["Tugasnya", "Faktanya", "Bentuknya"],
          why: "Prompt-nya menyebut apa yang harus dibuat, untuk siapa, sepanjang apa, dan nadanya. Yang tidak disebut: kapan tokonya tutup dan kenapa, padahal cuma kamu yang tahu. Di jawaban ini model membiarkan tempatnya kosong. Lain kali bisa saja diisi tanggal yang kelihatan benar padahal salah",
        },
        {
          title: "Dapatkan bentuk yang selalu sama",
          question:
            "Kamu mau setiap ulasan pelanggan diubah jadi satu baris, seperti ini: telat, 2 bintang, minta uang kembali. Itu sudah kamu jelaskan di prompt, tapi bentuk barisnya tetap beda-beda. Apa yang kamu tambahkan?",
          options: [
            "Penjelasan yang sama, semuanya pakai huruf besar",
            "Satu kalimat yang bilang modelnya pembaca ulasan terbaik di dunia",
            "Dua ulasan, masing-masing dengan baris yang kamu mau",
          ],
          why: "Model melanjutkan teks yang diterimanya. Setelah dua ulasan yang masing-masing sudah punya barisnya, baris lain dengan bentuk yang sama jadi lanjutan yang paling mungkin. Contoh juga menunjukkan hal yang susah dijelaskan, misalnya urutan isinya. Huruf besar atau pujian tidak memberi tahu apa-apa soal bentuknya",
        },
        {
          title: "Cegah chatbot mengarang aturan",
          question:
            "Chatbot sebuah toko menerima aturan retur bersama setiap pertanyaan. Kalau ada yang bertanya soal hal yang tidak ada di aturan itu, chatbot mengarang aturan sendiri. Kalimat mana yang kamu tambahkan di bawah aturannya?",
          options: [
            "Kalau tidak ada di aturan, bilang tidak ada dan beri nomor ini: 555 0142",
            "Jangan pernah salah, jangan pernah mengarang, dan jujurlah",
            "Kamu penjaga toko terbaik di dunia, dan kamu tahu semuanya",
          ],
          why: 'Kalimat ini menyebut persis apa yang harus ditulis kalau jawabannya tidak ada di aturan, jadi peluang untuk menulis itu jadi besar. "Jangan pernah salah" cuma meminta hasil yang bagus, tapi tidak menyebut harus apa kalau faktanya tidak ada. Sesekali chatbot masih bisa mengarang aturan, cuma lebih jarang',
        },
        {
          title: "Perbaiki prompt untuk toko roti",
          question:
            'Tetanggamu punya toko roti kecil. Dia mengetik: "tulis sesuatu buat Instagram kita". Teks yang keluar cocok untuk toko roti mana pun di dunia. Tulis prompt yang bakal kamu kirim sebagai gantinya. Fakta soal toko rotinya boleh kamu karang.',
          sample:
            "Tulis postingan Instagram untuk orang yang tinggal dekat toko roti kami, supaya mereka mampir Sabtu ini. Kami Roti Ibu Sri di Jalan Melati, buka dari jam 6 pagi. Yang baru minggu ini: roti pandan seharga 12.000 rupiah, dan kami cuma bikin 40. Paling banyak 50 kata, ramah, tanpa hashtag. Beri aku tiga versi untuk dipilih.",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Chatbot toko lampu",
      summary:
        "Cari tahu apa yang salah di tiga chat dengan chatbot sebuah toko",
      blocks: [
        {
          title: "Chatbot Nadia memberi tiga jawaban yang aneh",
          body: "Nadia jualan lampu online. Bulan lalu dia memasang chatbot di situsnya, dan biasanya chatbot itu membantu pelanggan. Tapi minggu ini ada tiga jawaban yang aneh. Satu pelanggan dijawab seolah-olah masih tinggal di alamat lama, satu lagi dapat batas hari retur yang salah, dan dua orang dapat jawaban berbeda untuk pertanyaan yang sama.\n\nNadia mengirim pesan-pesannya dan minta bantuanmu. Kamu mencari tahu apa yang terjadi di tiap kasus, dan pekerjaan mana yang boleh tetap dikerjakan bot. Di akhir kamu menulis ke Nadia dari mana angka yang salah itu, dan apa yang harus diubah.",
        },
        {
          title: "Cari pesan yang tidak pernah sampai ke bot",
          prompt:
            "Seorang pelanggan menulis kalau dia sudah pindah rumah. Setelah itu dia bertanya lampunya sudah sampai mana, dan bot menjawab seolah-olah lampunya masih harus dikirim ke alamat lama. `log` berisi pesan pelanggan itu, dari yang terbaru. Context window bot punya tempat (`room`) untuk sekian token, dan aplikasinya memasukkan setiap pesan yang masih muat, mulai dari yang terbaru. Cetak teks (`says`) setiap pesan yang tidak muat",
          cases: [
            "tempatnya 290, jadi cuma yang paling lama yang tertinggal",
            "semuanya muat",
          ],
          hints: [
            "Isi context window seperti yang dilakukan aplikasinya, lalu lihat pesan mana yang tersisa",
            "Simpan jumlah tokennya di used. Kalau pesannya muat, used bertambah. Kalau tidak, itu salah satu pesan yang kamu cari",
            'Telusuri log dengan loop. Kalau used + {{message["tokens"]|message.tokens}} <= room, tambahkan tokennya ke used. Kalau tidak, cetak {{message["says"]|message.says}}',
          ],
        },
        {
          title: "Cari tahu dari mana angka yang salah itu",
          prompt:
            'Bot menyebut batas hari retur yang salah ke seorang pelanggan. Tidak ada yang pernah memberi bot angka milik Nadia. `options` menyebut berapa kali (`times`) tiap jumlah hari (`days`) muncul waktu training. Cetak kalimat yang paling mungkin ditulis bot, dengan bentuk seperti ini: "You have 7 days"',
          cases: [
            "kebanyakan toko menulis 14",
            "yang pertama justru yang paling umum",
          ],
          hints: [
            "Bot tidak tahu aturan Nadia. Jadi apa yang dipakai sebagai gantinya?",
            "Telusuri pilihannya, dan ingat yang times-nya paling tinggi sejauh ini",
            'Mulai dengan pilihan pertama di {{variabel|let}}, ganti kalau {{option["times"]|option.times}} lebih tinggi, lalu cetak days-nya setelah loop',
          ],
        },
        {
          title: "Dua jawaban untuk pertanyaan yang sama",
          question:
            'Dua pelanggan mengirim pesan pertama yang persis sama: "Bohlam apa yang cocok untuk lampu Moon?" Yang satu dijawab E14, yang lain E27. Selama itu tidak ada yang diubah di bot-nya. Kenapa jawabannya beda?',
          options: [
            "Bot belajar sesuatu dari pelanggan pertama",
            "Bagi model, peluang keduanya sama-sama besar, dan setiap kali satu diundi",
            "Jawaban yang paling mungkin selalu keluar duluan, jadi E14 yang benar",
          ],
          why: "Dua kali model menerima teks yang sama dan menghitung peluang yang sama. Setelah itu token berikutnya diundi, dan yang keluar sekali E14 dan sekali E27. Jadi dari jawabannya tidak kelihatan bohlam mana yang benar. Nadia harus memberi bot jenis bohlam yang benar untuk tiap lampu. Dengan temperature yang lebih rendah, bot kebanyakan cuma mengulang salah satunya, dan bisa saja itu yang salah",
        },
        {
          title: "Pekerjaan yang boleh tetap dikerjakan bot",
          question:
            "Nadia mau tetap memakai bot-nya. Isinya cuma model yang menerima teks chat, jadi tidak bisa mencari informasi atau menjalankan kode. Pekerjaan mana yang bisa dilakukan bot seperti itu?",
          groups: ["Aman untuk bot", "Tidak sendirian"],
          items: [
            {
              text: "Memadatkan keluhan panjang pelanggan jadi dua baris buat Nadia",
              why: "Keluhannya ada di chat, jadi semua yang dibutuhkan sudah ada, dan Nadia masih bisa membaca teks lengkapnya",
            },
            {
              text: "Bilang apakah lampu Moon masih ada stoknya hari ini",
              why: "Angkanya berubah setiap hari dan tidak ada di chat, jadi yang ditulis cuma sesuatu yang kelihatan masuk akal",
            },
            {
              text: "Menyapa nama orang yang minggu lalu mengobrol dan sekarang balik di chat baru",
              why: "Chat baru mulai dengan context window yang kosong, jadi namanya tidak ada kecuali tokonya menambahkan",
            },
            {
              text: "Menjawab dalam bahasa Spanyol kalau pelanggan menulis dalam bahasa Spanyol",
              why: "Setelah pertanyaan dalam bahasa Spanyol, jawaban dalam bahasa Spanyol adalah lanjutan yang paling mungkin",
            },
            {
              text: "Mengecek apakah kode voucher pas 10 karakter",
              why: "Kelihatannya paling gampang, tapi model menerima token dan tidak melihat karakternya satu per satu. Satu baris kode selalu benar",
            },
          ],
          hint: "Tanyakan ini untuk tiap pekerjaan: apakah semua yang dibutuhkan ada di chat, dan ini soal kata atau soal karakter satu per satu?",
        },
        {
          title: "Jelaskan angka yang salah ke Nadia",
          question:
            'Nadia menulis: "30 hari? Kami cuma 14, dan aku tidak pernah bilang 30! Tidak bisa kamu ajari aturan kami sekali saja, supaya tidak pernah salah lagi?" Jelaskan dari mana angka 30 itu, apa yang kamu ubah supaya bot bilang 14, dan apa yang tidak bisa kamu janjikan.',
          sample:
            "Tidak ada yang bilang 30 ke bot. Bot belajar dari banyak sekali teks, dan kebanyakan toko menulis 30 hari, jadi itu yang paling mungkin ditulis. Aturanmu tidak pernah dilihat. Memberi tahu sekali saja tidak cukup, karena bot tidak belajar dari chat. Aku bakal menaruh aturan returmu di teks yang ikut dikirim bersama setiap pertanyaan, jadi model selalu melihat angka 14 itu. Dengan begitu jawabannya jauh lebih sering benar, tapi aku tidak bisa janji selalu benar. Jadi suruh bot menyertakan link ke halaman returmu, dan baca beberapa jawabannya setiap minggu.",
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
