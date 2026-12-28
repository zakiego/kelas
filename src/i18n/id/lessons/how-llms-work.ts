import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./how-llms-work-advanced"
import { intermediate } from "./how-llms-work-intermediate"

export const howLlmsWork: LessonTexts["paths"]["how-llms-work"] = {
  title: "Cara kerja LLM",
  summary: "Bikin model teks mungil dan lihat kenapa chatbot bisa keliru",
  levels: {
    basic: {
      goal: "menebak chatbot jago di soal apa dan payah di soal apa",
      needs: "Python Dasar atau JavaScript Dasar",
    },
    intermediate: {
      goal: "menulis kode di sekitar LLM yang menjaganya tetap terkendali",
      needs: "Cara kerja LLM Dasar, JavaScript Menengah",
    },
    advanced: {
      goal: "menjelaskan isi sebuah transformer, dan melengkapi bagian-bagiannya",
      needs: "Cara kerja LLM Dasar, Machine learning Lanjutan",
    },
  },
  lessons: {
    tokens: {
      title: "Potongan, bukan huruf",
      summary: "Yang diterima chatbot waktu kamu mengetik sebuah kata",
      blocks: [
        {
          title: "Kata-katamu dipotong dulu",
          body: "Di balik chatbot ada large language model, disingkat LLM. Sebelum pesanmu sampai ke sana, teksnya dipotong jadi token: kata utuh, potongan kata, atau koma. Tiap token punya nomor di daftar yang tetap, dan cuma nomornya yang masuk. Mirip percetakan zaman dulu yang punya balok kayu bertulisan siap pakai. Tukang cetaknya membaca nomor di belakang balok, bukan hurufnya.",
        },
        { title: "Potong sebuah kata" },
        {
          title: "Kembali jadi teks",
          prompt:
            "Jawaban model juga berupa angka. `pieces` itu daftarnya, dan tiap angka di `ids` adalah slot di sana. Sambungkan isinya ke ujung `answer`, dengan urutan yang sama",
          cases: ["angkanya 1 dan 3"],
          hints: [
            "Datangi angkanya satu per satu. Tiap angka mewakili sepotong teks",
            "Angka yang sedang kamu pegang itu slot yang harus dilihat, jadi tempatnya di dalam kurung siku setelah pieces",
            "Telusuri ids dengan loop, lalu masukkan answer ditambah pieces[id] kembali ke answer",
          ],
        },
        {
          title: "Tokennya dua kali lipat",
          question:
            'Di daftar asli yang tadi kamu pakai memotong kata, "Good morning, how are you today?" jadi 8 token. Sapaan yang sama dalam bahasa Indonesia, "Selamat pagi, apa kabar hari ini?", jadi 16. Kenapa?',
          options: [
            "Daftarnya dibuat dari teks yang kebanyakan bahasa Inggris",
            "Kata bahasa Indonesia lebih panjang dari kata bahasa Inggris",
            "Bahasa Indonesianya diterjemahkan dulu ke bahasa Inggris",
          ],
          why: "Kata yang sering muncul dapat potongan sendiri. Sisanya disusun dari potongan yang lebih kecil. Daftar yang lebih baru dibuat dari lebih banyak bahasa, jadi di sana bedanya sering lebih kecil",
        },
        {
          title: "Huruf r-nya dua",
          question:
            "Chatbot bilang ada dua huruf r di kata strawberry. Padahal ada tiga. Mana penjelasan yang paling masuk akal?",
          options: [
            "Dia membaca katanya terlalu cepat",
            "Dia jarang melihat kata itu waktu belajar",
            "Yang dia terima potongan, jadi hurufnya tidak bisa dia lihat",
          ],
          why: "Setelah spasi, strawberry malah cuma jadi satu potong di daftar yang tadi kamu coba. Model bisa ingat ejaan sebuah kata, dan tetap salah hitung. Jadi menghitung huruf lebih sering meleset daripada yang kamu kira dari sesuatu yang tulisannya sebagus ini",
        },
        {
          title: "Biar kode yang menghitung",
          prompt:
            "Kode bisa melihat hurufnya: loop bisa menelusuri sebuah kata huruf demi huruf, sama seperti {{list|array}}. Tulis isi `count`, supaya mengembalikan berapa kali huruf `wanted` ada di `word`",
          cases: ["yang dihitung huruf a di banana", "hurufnya tidak ada"],
          hints: [
            "Kamu butuh angka yang mulai dari nol dan sesekali naik",
            "Telusuri word dengan loop. Huruf yang kamu pegang itu yang dicari, atau bukan",
            "Mulai dari 0, tambah 1 di dalam if yang membandingkan dengan wanted, lalu return angkanya setelah loop",
          ],
        },
      ],
    },
    "what-comes-next": {
      title: "Apa lanjutannya",
      summary: "Bikin model yang menulis kata demi kata",
      blocks: [
        {
          title: "Satu potong, lalu potongan berikutnya",
          body: "Model menulis dengan menebak token apa yang datang berikutnya. Token itu dipasang di ujung teks, lalu dia menebak lagi, sampai jawabannya selesai. Dia belajar menebak lewat training. Pertama dari teks yang banyak sekali, dan dari situ dia menangkap kata apa yang biasanya muncul setelah kata apa. Setelah itu orang melatihnya lagi dengan contoh jawaban yang bagus.",
        },
        {
          title: "Apa yang muncul setelahnya",
          prompt:
            "Latih model mungil dengan satu kalimat, dan di sini satu kata dihitung satu token. `i` menghitung slotnya satu per satu, kecuali yang terakhir.{{| Baris `for` punya satu bagian untuk masing-masing: `i` mulai dari mana, sampai kapan terus, dan apa yang terjadi dengan `i` setelah satu putaran.}} Tiap kali slot `i` di `words` isinya `word`, tambahkan kata yang tepat setelahnya ke `{{next_words|next}}`",
          cases: ["katanya cat", "teksnya soal teh"],
          hints: [
            "Kebanyakan slot tidak penting. Yang penting yang mana?",
            "words[i] itu kata yang sedang kamu lihat. Kata setelahnya ada satu slot lebih jauh",
            "Kalau words[i] sama dengan word, {{append words[i + 1] ke next_words|push words[i + 1] ke next}}",
          ],
        },
        {
          title: "Yang paling mungkin",
          prompt:
            "Ini semua yang dipelajari modelmu: berapa kali (`times`) tiap `next` muncul tepat setelah sebuah `word`. Yang penting cuma pasangan soal `word` yang kamu tanyakan. Tulis isi loop-nya, supaya `guess` mengembalikan yang paling sering muncul. `most` itu jumlah tertinggi sejauh ini",
          cases: [
            "katanya sat",
            'katanya "and"',
            "yang dipelajari teks soal teh panas",
          ],
          hints: [
            "Sebuah pasangan menang kalau dua hal benar: isinya memang soal kata ini, dan munculnya lebih sering dari yang terbaik sejauh ini",
            "Kalau sebuah pasangan menang, ada dua hal yang harus diingat. Kalau tidak, pasangan berikutnya dibandingkan dengan angka yang salah",
            'Pakai if dengan {{pair["word"] == word and pair["times"] > most|pair.word === word && pair.times > most}}. Di dalamnya, masukkan {{pair["next"]|pair.next}} ke best dan {{pair["times"]|pair.times}} ke most',
          ],
        },
        {
          title: "Lagi dan lagi",
          prompt:
            "Sekarang biarkan dia menulis. Tiap putaran, minta model menebak kata setelah `word`, lalu simpan tebakannya di `word`. Pasang juga di ujung `story`, dengan spasi di depannya",
          cases: ["mulainya dari mat dan ditambah 4 kata"],
          hints: [
            "Tiap putaran ada dua yang berubah: kata yang sedang dilihat dan cerita yang sudah ada",
            "guess(word) memberi kata berikutnya. Masukkan dulu ke word, supaya putaran berikutnya lanjut dari situ",
            "word = guess(word), lalu gabungkan cerita lama, spasi, dan katanya di story",
          ],
        },
        {
          title: "Muter-muter saja",
          question:
            'Kalau dibiarkan terus, dia menulis "the cat sat on the cat sat on the cat". Kenapa dia muter-muter?',
          options: [
            "Kalimat yang dia pelajari juga muter-muter",
            'Dia cuma melihat kata terakhir, jadi "the" selalu membawanya ke tempat yang sama',
            "Semua kata yang dia tahu sudah habis",
          ],
          why: "LLM sungguhan melihat semua teks di depannya, jadi dengan seluruh kalimat di depannya dia tahu mat lebih cocok di sana daripada cat. Dia tetap bisa muter-muter, cuma lebih jarang. Dia juga tidak punya daftar pasangan. Training mengatur miliaran angka di dalamnya, dan dengan angka itu dia juga bisa melanjutkan teks yang belum pernah ditulis siapa pun",
        },
        {
          title: "Puisi untuk kambing",
          question:
            "Kambingmu namanya Pempek. Kamu minta chatbot menulis puisi ulang tahun soal Pempek yang hobi makan jemuran, dan beberapa detik kemudian jadi. Dari mana datangnya?",
          options: [
            "Dia tahu sebuah puisi kambing dan mengganti namanya",
            "Orang-orang di perusahaannya sudah menulis puisi yang tinggal dia isi",
            "Dia menyusunnya sendiri, token demi token",
          ],
          why: "Dia menulis satu token tiap kali, dan sambil jalan bisa saja sudah mengincar rima di depan. Teks yang sering sekali dia lihat juga bisa dia ulang. Tapi di dalam modelnya tidak ada rak berisi jawaban yang tinggal diambil, jadi dia bisa menulis hal yang belum pernah ada. Ingat itu waktu kamu bertanya soal fakta",
        },
      ],
    },
    "spin-the-wheel": {
      title: "Putar rodanya",
      summary: "Kenapa pertanyaan yang sama jawabannya bisa beda",
      blocks: [
        {
          title: "Tidak selalu yang teratas",
          body: "Modelmu selalu mengambil kata yang paling mungkin, jadi tulisannya selalu sama. Chatbot biasanya memutar roda undian: tiap token dapat satu irisan, dan yang lebih mungkin irisannya lebih lebar. Temperature itu setelan yang mengubah irisannya. Kalau rendah, yang paling lebar makin lebar. Kalau tinggi, semuanya makin mirip. Idenya tidak bertambah, cuma peluangnya yang berubah.",
        },
        {
          title: "Berhenti di mana",
          prompt:
            "Roda ini memberi nama anak kucing. Di sekelilingnya ada angka 0 sampai 99: 60 angka pertama untuk Luna, lalu 30 untuk Milo, lalu 10 untuk Kevin. Tiap irisan mulai di tempat irisan sebelumnya berhenti, jadi geser `edge` ke ujung irisan yang sedang kamu lihat. Kalau `spin` ada sebelum titik itu, kembalikan namanya",
          cases: ["berhentinya di 59 dan di 60, tepat di kedua sisi batas"],
          hints: [
            "Luna berakhir di 60. Milo berakhir di mana?",
            "Edge bertambah sebesar chance dari irisan ini. Setelah itu lihat apakah spin ada sebelumnya. Return juga menghentikan loop, jadi irisan pertama yang cocok yang menang",
            'Tambahkan {{option["chance"]|option.chance}} ke edge dulu. Lalu, kalau spin < edge, return {{option["name"]|option.name}}',
          ],
        },
        {
          title: "Turunkan",
          prompt:
            "Temperature rendah bikin peluang besar makin unggul. Di 0.5, tiap peluang dikuadratkan. Setelah itu dibagi `total` dari semua hasil kuadratnya dan dikali 100, supaya jumlahnya 100 lagi. Isi `sharper` dengan peluang yang baru. Angkanya dibulatkan waktu dicetak",
          cases: [
            "peluang dua katanya sama besar",
            "satu kata sudah hampir pasti",
          ],
          hints: [
            "Tiap angka lama jadi satu angka baru, jadi datangi satu per satu",
            "Totalnya sudah dihitung. Untuk 60: 60 dikali 60, dibagi total itu, dikali 100",
            "Telusuri chances dengan loop dan {{append|push}} chance * chance / total * 100 ke sharper",
          ],
        },
        {
          title: "Setel ke nol",
          question:
            "Chatbot sebuah toko salah terus soal jam buka. Modelnya masih punya setelan temperature, dan rekan setimmu menyetelnya ke 0, supaya dia berhenti mengarang. Apa yang bakal terjadi?",
          options: [
            "Dia memberi jam salah yang hampir selalu sama",
            "Dia bilang tidak tahu kalau tidak yakin",
            "Jamnya jadi benar, karena sekarang dia lebih ketat",
          ],
          why: "Di 0, yang diambil irisan paling lebar. Kalau jawaban salah yang irisannya paling lebar, sekarang itu yang keluar hampir tiap kali. Rendah itu artinya konsisten, belum tentu benar",
        },
        {
          title: "Dua puluh nama",
          question:
            "Kamu minta nama untuk kafemu dua puluh kali, masing-masing di chat baru. Yang keluar tiga nama yang itu-itu lagi. Setelan mana yang membantu, dan apa risikonya?",
          options: [
            "Temperature lebih rendah, tapi jadi lebih lambat",
            "Lebih tinggi. Kalau kelewat tinggi, teksnya jadi tidak nyambung",
            "Lebih tinggi, setinggi mungkin, karena itu yang paling kreatif",
          ],
          why: "Kalau irisannya makin mirip, nama yang jarang muncul ikut kebagian, tapi yang ngawur juga. Di banyak chatbot ini tidak bisa kamu ubah, dan banyak model baru tidak punya setelannya sama sekali. Kalau begitu, minta dua puluh nama berbeda sekaligus, supaya dia melihat nama yang sudah dia tulis",
        },
      ],
    },
    "the-desk": {
      title: "Meja kerja",
      summary: "Apa yang bisa dia lihat, dan apa yang sudah hilang",
      blocks: [
        {
          title: "Cuma yang ada di depannya",
          body: "Mengobrol tidak mengubah modelnya. Pesanmu yang barusan pun tidak dia ingat. Makanya seluruh chat ikut dikirim bersama tiap pesan baru. Bayangkan meja: yang diketahui model cuma hasil training dan kertas yang sekarang ada di depannya. Meja itu cuma muat sekian token, dan batasnya disebut context window. Kalau penuh, harus ada yang disingkirkan.",
        },
        {
          title: "Kirim semuanya lagi",
          prompt:
            "Sekarang kamu yang jadi aplikasinya, dan modelnya tidak ingat apa-apa. Isi `desk` dengan semua yang sudah diucapkan, sesuai urutannya, supaya dia bisa menjawab `question` yang baru",
          cases: ["chat-nya baru, jadi masih kosong"],
          hints: [
            "Modelnya harus dapat semua yang dia butuhkan, sesuai urutan diucapkannya",
            "Pesan lama itu {{list|array}}, jadi masuk ke meja satu per satu. Pertanyaannya cuma satu teks",
            "Telusuri chat dengan loop dan {{append|push}} tiap pesan ke desk. Setelah loop, {{append|push}} question",
          ],
        },
        {
          title: "Bakal aku ingat",
          question:
            "Kamu bilang ke chatbot kalau namamu Dwi, bukan Dewi. Dia menulis: Maaf, bakal aku ingat! Besok kamu buka chat baru. Apa yang dibutuhkan supaya model tahu namamu di sana?",
          options: [
            "Tidak ada lagi, dia sudah belajar waktu kamu mengoreksinya",
            "Kamu harus mengoreksinya beberapa kali lagi",
            "Aplikasinya harus menaruh namamu di meja lagi",
          ],
          why: "Ada aplikasi yang menyimpan catatan soal kamu dan ikut mengirimnya. Itulah yang mereka sebut memori. Perusahaannya juga bisa memakai chat untuk melatih model berikutnya. Tapi model yang kamu ajak bicara tidak berubah selama kamu bicara",
        },
        {
          title: "Kalau mejanya penuh",
          prompt:
            "Meja ini punya tempat (`room`) untuk 100 token. Aplikasinya memilih mulai dari pesan terbaru, lalu mundur, dan `used` menghitung token yang sudah ditaruh. Taruh isi pesannya (`says`) di `desk` cuma kalau masih muat",
          cases: ["tempatnya 120, jadi semuanya pas muat", "tempatnya cuma 20"],
          hints: [
            "Sebelum menaruh pesan, hitung dulu mejanya bakal sepenuh apa",
            "Bandingkan used ditambah token pesan ini dengan room. Kalau pesannya masuk ke meja, used harus bertambah",
            'Telusuri newestFirst dengan loop. Kalau used + {{message["tokens"]|message.tokens}} <= room, {{append message["says"]|push message.says}} dan tambahkan tokennya ke used',
          ],
        },
        {
          title: "Kue kacang",
          question:
            "Beberapa minggu lalu kamu bilang ke chatbot kalau kamu alergi kacang. Sejak itu kamu terus menulis di chat panjang yang sama. Hari ini dia mengusulkan kue kacang. Apa penyebab yang paling mungkin?",
          options: [
            "Kamu tidak bilang kalau itu penting",
            "Pesan itu sudah tidak ada di meja",
            "Dia harus diingatkan beberapa kali dulu sebelum belajar sesuatu",
          ],
          why: "Di chat yang panjang, pesan paling lama ditinggalkan atau diringkas jadi pendek. Jadi bilang lagi kalau itu penting. Dan walaupun catatannya ada di meja, tetap cek sendiri resepnya kalau soal alergi",
        },
        {
          title: "Seluruh buku panduan",
          question:
            "Kamu punya satu pertanyaan soal halaman 12 dari buku panduan 300 halaman. Ke-300 halamannya muat di meja. Bagian mana yang kamu tempel ke chat?",
          options: [
            "Halaman 12, dan halaman di sekitarnya yang dibutuhkan",
            "Ke-300 halamannya, biar dia yang memilih",
            "Pertanyaannya saja, buku panduan begini dia pasti tahu",
          ],
          why: "Teks panjang bisa dia kerjakan, tapi detail di tengah tumpukan besar lebih gampang terlewat. Jawabannya juga lebih lama, dan aplikasinya membayar tiap token. Kalau cuma pertanyaannya, dia harus menebak isi buku panduanmu",
        },
      ],
    },
    "sure-and-wrong": {
      title: "Yakin tapi salah",
      summary: "Dia menulis yang paling mungkin, belum tentu yang benar",
      blocks: [
        {
          title: "Huruf yang sama rapinya",
          body: "Yang peluangnya besar sering memang benar, tapi tidak selalu. Kesalahan yang ditulis banyak orang peluangnya juga besar. Dan soal hal yang jarang dia lihat, model tetap bisa menulis kalimat yang kelihatan benar. Semuanya keluar dengan huruf yang sama rapinya, seperti poster dari percetakan yang tidak pernah mengecek isinya. Jawaban keliru yang kelihatan benar disebut halusinasi.",
        },
        {
          title: "Ibu kota Zanovia",
          prompt:
            'Kami mengarang sebuah negara, Zanovia, jadi model ini belum pernah melihatnya. Tidak ada juga yang mengajarinya bilang "tidak tahu". Kalau tidak ada yang ketemu, `best` masih berupa teks kosong. Biarkan dia tetap menulis sesuatu: `favorite`, kota yang paling sering dia lihat',
          cases: ["ada yang bertanya soal Atlantis"],
          hints: [
            "Lihat isi awal best, dan kapan isinya berubah",
            'Teks kosong itu "", dua tanda kutip tanpa isi. Bandingkan best dengan itu',
            'Kalau best {{==|===}} "", return favorite. Setelah if, return best',
          ],
        },
        {
          title: "Cari yang salah",
          question:
            "Dia mencetak tiga baris, dan dua di antaranya salah: ibu kota Australia itu Canberra, dan Zanovia tidak ada. Bagaimana orang yang tidak tahu bisa melihat mana yang bisa dipercaya?",
          options: [
            "Dari teksnya tidak kelihatan, jadi harus dicek di tempat lain",
            "Yang salah terdengar lebih ragu",
            "Dengan bertanya ke dia: kamu yakin?",
          ],
          why: "Ketiganya memakai kata dan nada yang sama. Bertanya apa dia yakin cuma memberimu satu tebakan lagi, bukan pengecekan. Model sungguhan jarang menyebut Paris begitu saja: kesalahannya jauh lebih masuk akal, jadi lebih susah ketahuan. Banyak juga yang dilatih untuk mengaku kalau tidak tahu, dan itu membantu, tapi tidak menangkap semuanya",
        },
        {
          title: "Tiga buku",
          question:
            "Rafi bertanya ke chatbot, ada buku apa saja soal desanya. Dia dapat tiga, lengkap dengan penulis dan nomor halaman. Apa yang bisa Rafi simpulkan dari nomor halaman itu?",
          options: [
            "Bukunya asli, tidak ada yang mengarang nomor halaman",
            "Daftar buku sering ada nomor halamannya, asli atau tidak",
            "Dia pernah membaca buku-buku itu, walau mungkin tidak sampai habis",
          ],
          why: "Daftar buku bentuknya begitu, jadi itu yang dia tulis. Detail bikin jawabannya kelihatan sudah dicek, padahal detail sama gampangnya dikarang. Rafi harus mencari sendiri tiap bukunya",
        },
        {
          title: "Pakai link",
          question:
            "Chatbot lain mencari di web dulu, lalu menaruh tiga link di bawah jawabannya. Apa bedanya?",
          options: [
            "Tidak ada, link-nya dikarang juga seperti yang lain",
            "Jawabannya cocok dengan link-nya, karena sudah dia baca dulu",
            "Halaman webnya ada di depannya, dan isinya masih bisa salah dia tulis",
          ],
          why: "Sekarang ada teks dari web di mejanya, jadi dia sering benar di soal yang bakal meleset kalau cuma mengandalkan training. Tapi dia bisa memilih halaman yang jelek, atau menulis hal yang tidak ada di halaman itu. Link-nya ada supaya kamu bisa mengecek dalam beberapa detik",
        },
        {
          title: "Langsung dari chat",
          question:
            "Semua ini ditulis chatbot. Apa yang perlu dilakukan sebelum kamu pakai?",
          groups: ["Cukup dibaca", "Cari tahu dulu"],
          items: [
            {
              text: "Kutipan dari penulis terkenal, untuk dicetak di mug buat teman",
              why: "Kedengarannya sepele, tapi nama terkenal sering ditempeli kalimat yang tidak pernah mereka ucapkan, dan kelihatannya sama saja",
            },
            {
              text: "Sepuluh ide nama untuk perahu nelayan",
              why: "Sebuah nama bisa jelek, tapi tidak bisa keliru",
            },
            {
              text: "Berapa banyak obat batuk yang boleh diminum anak enam tahun",
              why: "Angka yang cuma kelihatan benar bisa mencelakai orang. Yang tahu itu brosur obatnya atau apoteker",
            },
            {
              text: "Versi lebih pendek dari email marah yang kamu tulis sendiri",
              why: "Kamu tahu maksudmu, jadi langsung ketahuan kalau ada yang melenceng",
            },
            {
              text: "Batas akhir lapor pajak tahun ini",
              why: "Tanggalnya bisa berubah, dan tiap negara beda. Kalau keliru, kena denda",
            },
            {
              text: "Tiga cara sopan menolak undangan nikah",
              why: "Tidak ada fakta di dalamnya. Kamu bisa merasakan sendiri apakah kalimatnya enak",
            },
          ],
          hint: "Tanyakan ini untuk tiap kartu: bisa tidak isinya keliru tanpa kamu sadari waktu membacanya?",
        },
      ],
    },
    "ask-well": {
      title: "Minta dengan jelas",
      summary: "Sebutkan tugas, fakta, dan bentuknya",
      blocks: [
        {
          title: "Catatan untuk orang baru",
          body: "Yang kamu ketik ke chatbot disebut prompt. Kalau ada yang tidak kamu tulis, model sering mengisinya dengan yang paling umum untuk siapa saja. Jadi tulislah seperti catatan untuk karyawan baru yang pintar, di hari pertamanya kerja. Sebutkan tugasnya: bikin apa, untuk siapa, dan apa yang harus dicapai. Beri fakta yang cuma kamu tahu. Lalu sebutkan bentuknya: sepanjang apa, berapa banyak, nadanya bagaimana.",
        },
        {
          title: "Bongkar prompt yang bagus",
          question:
            "Enam baris ini dari satu prompt, untuk undangan nikah. Tiap baris memberi apa ke modelnya?",
          groups: ["Tugasnya", "Faktanya", "Bentuknya"],
          items: [
            {
              text: "Acaranya 12 Juni, di kebun belakang rumah orang tuaku",
              why: "Orang di luar keluargamu tidak mungkin tahu ini, dan tanpa ini ada yang kosong",
            },
            {
              text: "Empat baris, dan jangan pakai rima",
              why: "Ini soal panjang dan bunyinya, seperti apa pun acaranya",
            },
            {
              text: "Tulis undangan yang bisa kami kirim ke para tamu",
              why: "Ini yang harus dibuat, dan siapa yang membacanya",
            },
            {
              text: "Mulai dengan nama kami dan tutup dengan tanggalnya",
              why: "Ada nama dan tanggal di situ, tapi isinya cuma soal letaknya",
            },
            {
              text: "Setelah membacanya, orang harus memberi kabar datang atau tidak",
              why: "Di sini tidak disebut harus menulis apa, tapi ini yang harus dicapai tulisannya",
            },
            {
              text: "Aku dan Sinta kenal gara-gara ketinggalan bus yang sama",
              why: "Tidak ada yang diminta di sini. Ini soal kalian berdua, dan model tidak bisa menebaknya",
            },
          ],
          hint: "Tanyakan ini untuk tiap baris: isinya apa yang dibuat dan untuk apa, hal yang cuma kamu tahu, atau hasilnya harus kelihatan bagaimana?",
        },
        {
          title: "Apa yang kurang",
          question:
            "Ini contoh prompt. Jawabannya kami tulis sendiri, sebagai contoh hasil yang bisa kamu dapat. Bagian mana yang seharusnya ada di prompt-nya?",
          code: "Kamu:\nTulis pesan untuk pelanggan kami.\nKami tutup sementara.\nRamah, paling banyak 30 kata.\n\nChatbot:\nHalo! Kami tutup dari [tanggal]\nsampai [tanggal] karena [alasan].\nSampai jumpa lagi!",
          options: ["Tugasnya", "Faktanya", "Bentuknya"],
          why: "Dia tahu harus bikin apa, untuk siapa, dan sepanjang apa. Yang tidak dia tahu: kapan dan kenapa kamu tutup. Yang ini membiarkannya kosong. Lain kali bisa saja dia mengisi tanggal yang kelihatan benar",
        },
        {
          title: "Bentuk yang selalu sama",
          question:
            "Kamu mau tiap ulasan diubah jadi satu baris, misalnya: telat, 2 bintang, minta uang kembali. Sudah kamu jelaskan, tapi hasilnya tetap beda-beda. Apa yang kamu tambahkan?",
          options: [
            "Penjelasan yang sama dengan huruf besar semua",
            "Satu baris yang bilang dia pembaca ulasan terbaik di dunia",
            "Dua ulasan beserta baris yang kamu mau untuk masing-masing",
          ],
          why: "Dia melanjutkan apa yang ada di depannya, jadi dua contoh yang sudah jadi lebih jelas menunjukkan bentuknya daripada penjelasan yang lebih panjang",
        },
        {
          title: "Aturan retur",
          question:
            "Chatbot sebuah toko punya aturan retur di mejanya. Kalau ada yang bertanya soal hal yang tidak ada di sana, dia mengarang aturan. Kalimat mana yang kamu tambahkan di bawah aturannya?",
          options: [
            "Kalau tidak ada di aturan, bilang tidak ada dan beri nomor ini: 555 0142",
            "Jangan pernah salah, jangan pernah mengarang, dan jujurlah",
            "Kamu penjaga toko terbaik di dunia, dan kamu tahu semuanya",
          ],
          why: "Kalimat itu menyebut harus apa kalau faktanya tidak ada, jadi peluang dia mengaku tidak tahu ikut naik. Kalau cuma disuruh jangan salah, dia tidak punya pegangan apa-apa. Dia masih bisa meleset, cuma lebih jarang",
        },
        {
          title: "Perbaiki prompt ini",
          question:
            "Tetanggamu punya toko roti kecil. Dia mengetik: tulis sesuatu buat Instagram kita. Hasilnya cocok untuk toko roti mana pun di dunia. Tulis prompt yang bakal kamu kirim sebagai gantinya. Fakta soal toko rotinya boleh kamu karang",
          sample:
            "Tulis postingan Instagram untuk orang yang tinggal dekat toko roti kami, supaya mereka mampir Sabtu ini. Kami Roti Ibu Sri di Jalan Melati, buka dari jam 6 pagi. Yang baru minggu ini: roti pandan seharga 12.000 rupiah, dan kami cuma bikin 40. Paling banyak 50 kata, ramah, tanpa hashtag. Beri aku tiga versi untuk dipilih.",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Tiga jawaban aneh",
      summary: "Cari tahu apa yang salah dengan chatbot sebuah toko",
      blocks: [
        {
          title: "Toko lampu Nadia",
          body: "Nadia jualan lampu meja online, dan bulan lalu dia memasang chatbot di situsnya. Biasanya chatbot itu membantu. Tapi minggu ini ada tiga jawaban aneh, dan satu pelanggan marah. Nadia mengirim semua yang dia punya ke kamu. Cari tahu apa yang terjadi di tiap kasus, dan beri tahu dia apa yang harus diubah sebelum Senin.",
        },
        {
          title: "Dikirim ke mana",
          prompt:
            "Yang pertama: pelanggan bertanya lampunya sudah sampai mana, dan bot menjawab seolah-olah dia tidak pernah pindah rumah. `log` berisi pesan-pesannya, dari yang terbaru, dan context window bot punya tempat (`room`) untuk sekian token. Cetak tiap pesan yang tidak pernah sampai ke bot",
          cases: [
            "tempatnya 290, jadi cuma yang paling lama yang tertinggal",
            "semuanya muat",
          ],
          hints: [
            "Isi meja bot seperti yang dilakukan aplikasinya, lalu lihat apa yang tersisa",
            "Hitung tokennya di used. Kalau pesannya muat, used bertambah. Kalau tidak, itu pesan yang kamu cari",
            'Telusuri log dengan loop. Kalau used + {{message["tokens"]|message.tokens}} <= room, tambahkan tokennya ke used. Kalau tidak, cetak {{message["says"]|message.says}}',
          ],
        },
        {
          title: "Tiga puluh hari",
          prompt:
            'Yang kedua: dia menyebut batas hari retur yang salah ke seorang pelanggan. Tidak ada yang pernah memberi bot angkanya. `options` berisi seberapa sering tiap jumlah hari (`days`) muncul waktu training. Cetak kalimat yang paling mungkin dia tulis, misalnya "You have 7 days"',
          cases: [
            "kebanyakan toko menulis 14",
            "yang pertama justru yang paling umum",
          ],
          hints: [
            "Dia tidak tahu aturan Nadia. Jadi dia berpegang pada apa?",
            "Datangi pilihannya satu per satu, dan ingat yang times-nya paling tinggi sejauh ini",
            'Mulai dengan pilihan pertama di {{variabel|let}}, ganti kalau {{option["times"]|option.times}} lebih tinggi, lalu cetak days-nya setelah loop',
          ],
        },
        {
          title: "Dua bohlam",
          question:
            "Yang terakhir: dua pelanggan mengirim pesan pertama yang persis sama, bohlam apa yang cocok untuk lampu Moon? Yang satu dijawab E14, yang lain E27. Selama itu tidak ada yang diubah. Apa artinya?",
          options: [
            "Dia belajar sesuatu dari pelanggan pertama",
            "Peluang keduanya sama-sama besar, dan tiap putaran memilih satu",
            "Yang pertama yang benar, karena jawaban paling mungkin keluar duluan",
          ],
          why: "Teks yang masuk sama, token yang terpilih beda. Nadia harus memberinya jenis bohlam untuk tiap lampu. Temperature yang lebih rendah cuma bikin dia mengulang salah satunya",
        },
        {
          title: "Yang boleh dia pegang",
          question:
            "Nadia masih suka dengan bot-nya. Isinya cuma model yang menerima chat, tidak ada yang lain. Pekerjaan mana yang bisa dia lakukan dengan begitu saja?",
          groups: ["Aman untuk bot", "Tidak sendirian"],
          items: [
            {
              text: "Memadatkan keluhan panjang pelanggan jadi dua baris buat Nadia",
              why: "Semua yang dibutuhkan ada di depannya, dan Nadia bisa melihat teks lengkapnya",
            },
            {
              text: "Bilang apakah lampu Moon masih ada stoknya hari ini",
              why: "Training sudah lama lewat, dan angkanya tidak ada di chat. Dia bakal menulis sesuatu yang kelihatan masuk akal",
            },
            {
              text: "Menyapa nama orang yang minggu lalu mengobrol dan sekarang balik di chat baru",
              why: "Chat baru mulai dengan meja kosong, kecuali tokonya menaruh nama itu di sana",
            },
            {
              text: "Menjawab dalam bahasa Spanyol kalau pelanggan menulis dalam bahasa Spanyol",
              why: "Bahasanya ikut pertanyaannya, jadi jawaban dalam bahasa yang sama memang lanjutan yang paling mungkin",
            },
            {
              text: "Mengecek apakah kode voucher pas 10 karakter",
              why: "Kelihatannya paling gampang, tapi yang dia terima potongan. Program cuma butuh satu baris untuk ini, dan hasilnya selalu benar",
            },
          ],
          hint: "Tanyakan ini untuk tiap pekerjaan: semua yang dibutuhkan sudah ada di chat belum, dan ini soal kata atau soal karakter satu per satu?",
        },
        {
          title: "Jelaskan ke Nadia",
          question:
            'Nadia menulis: "30 hari? Kami cuma 14, dan aku tidak pernah bilang 30! Tidak bisa kamu ajari aturan kami sekali saja, supaya dia tidak pernah salah lagi?" Jelaskan dari mana angka 30 itu, apa yang kamu ubah supaya dia bilang 14, dan apa yang tidak bisa kamu janjikan',
          sample:
            "Tidak ada yang bilang 30 ke dia. Dia belajar dari banyak sekali teks, dan kebanyakan toko menulis 30 hari, jadi itu yang paling mungkin dia tulis. Aturanmu tidak pernah dia lihat. Memberi tahu sekali saja tidak cukup, karena dia tidak belajar dari chat. Aku bakal menaruh aturan returmu di teks yang ikut dikirim bersama tiap pertanyaan, jadi angka 14 ada tepat di depannya. Dengan begitu dia jauh lebih sering benar, tapi aku tidak bisa janji selalu. Jadi suruh dia menyertakan link ke halaman returmu, dan baca beberapa jawabannya tiap minggu.",
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
