import type { LessonTexts } from "@/lessons/all"

export const howLlmsWork: LessonTexts["paths"]["how-llms-work"] = {
  title: "Cara kerja LLM",
  summary: "Bikin model teks mungil dan lihat kenapa chatbot bisa keliru",
  levels: {
    basic: {
      goal: "menebak chatbot bakal bagus atau payah di soal apa",
      needs: "JavaScript Dasar",
    },
  },
  lessons: {
    tokens: {
      title: "Potongan, bukan huruf",
      summary: "Yang diterima chatbot waktu kamu mengetik sebuah kata",
      blocks: [
        {
          title: "Kata-katamu dipotong dulu",
          body: "Di balik chatbot ada large language model, singkatnya LLM. Sebelum pesanmu sampai ke sana, teksnya dipotong jadi token: kata utuh, potongan kata, atau koma. Tiap token punya nomor di daftar yang tetap, dan cuma nomornya yang masuk. Mirip percetakan yang punya balok siap pakai, dan tukang cetaknya membaca nomor di belakang balok, bukan hurufnya.",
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
            "Loop isi ids, lalu masukkan answer ditambah pieces[id] kembali ke answer",
          ],
        },
        {
          title: "Tokennya dua kali lipat",
          question:
            'Di daftar asli yang tadi kamu pakai memotong kata, "Good morning, how are you today?" jadi 8 token. Sapaan yang sama dalam bahasa Indonesia, "Selamat pagi, apa kabar hari ini?", jadi 16. Kenapa?',
          options: [
            "Daftarnya dibuat dari teks yang sebagian besar bahasa Inggris, jadi kata Inggris yang umum punya potongan sendiri",
            "Kata bahasa Indonesia lebih panjang, jadi butuh lebih banyak potongan",
            "Bahasa Indonesia diterjemahkan dulu ke bahasa Inggris, dan itu butuh potongan tambahan",
          ],
          why: "Yang sering muncul dapat potongan sendiri. Sisanya disusun dari potongan yang lebih kecil. Daftar yang lebih baru dibuat dari lebih banyak bahasa, jadi di sana bedanya sering lebih kecil",
        },
        {
          title: "Huruf r-nya dua",
          question:
            "Chatbot bilang ada dua huruf r di kata strawberry. Padahal ada tiga. Mana penjelasan yang paling masuk akal?",
          options: [
            "Dia membaca katanya terlalu cepat",
            "Kata itu terlalu jarang ada di teks yang dia pelajari",
            "Yang dia terima potongan, jadi dia harus ingat ejaannya, bukan melihatnya",
          ],
          why: "Sering juga dia ingat, dan jawabannya benar. Tapi dia tidak bisa melihat hurufnya seperti kamu, jadi menghitung huruf atau mengeja terbalik lebih sering salah daripada yang kamu kira",
        },
        {
          title: "Biar kode yang menghitung",
          prompt:
            "Kode bisa melihat hurufnya: loop bisa melewati sebuah kata huruf demi huruf, sama seperti array. Tulis isi `count`, supaya mengembalikan berapa kali huruf `wanted` ada di `word`",
          cases: ["yang dihitung huruf a di banana", "hurufnya tidak ada"],
          hints: [
            "Kamu butuh angka yang mulai dari nol dan sesekali naik",
            "Loop isi word. Huruf yang kamu pegang itu yang dicari, atau bukan",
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
          body: "Kerjaan model itu cuma satu. Dia melihat teks sejauh ini, lalu menebak token apa yang datang berikutnya. Token itu dipasang di ujung, lalu dia menebak lagi, sampai jawabannya selesai. Tebakannya datang dari training: sebelum bisa dipakai siapa pun, dia melewati teks yang banyak sekali dan menangkap apa yang biasanya muncul setelah apa.",
        },
        {
          title: "Apa yang muncul setelahnya",
          prompt:
            "Latih model mungil dengan satu kalimat, dan di sini satu kata dihitung satu token. `i` menghitung slotnya satu per satu, kecuali yang terakhir. Tiap kali slot `i` di `words` isinya `word`, tambahkan kata yang tepat setelahnya ke `next`",
          cases: ["katanya cat", "teksnya soal teh"],
          hints: [
            "Kebanyakan slot tidak penting. Yang penting yang mana?",
            "words[i] itu kata yang sedang kamu lihat. Kata setelahnya ada satu slot lebih jauh",
            "Kalau words[i] sama dengan word, push words[i + 1] ke next",
          ],
        },
        {
          title: "Yang paling mungkin",
          prompt:
            "Ini semua yang dipelajari modelmu: berapa kali (`times`) tiap `next` muncul tepat setelah sebuah `word`. Tulis isi loop-nya, supaya `guess` mengembalikan kata berikutnya yang paling sering muncul. `most` itu jumlah tertinggi sejauh ini",
          cases: [
            "katanya sat",
            'katanya "and"',
            "yang dipelajari teks soal teh panas",
          ],
          hints: [
            "Sebuah pasangan menang kalau dua hal benar: isinya memang soal kata ini, dan munculnya lebih sering dari yang terbaik sejauh ini",
            "Kalau sebuah pasangan menang, ada dua hal yang harus diingat. Kalau tidak, pasangan berikutnya dibandingkan dengan angka yang salah",
            "Pakai if dengan pair.word === word && pair.times > most. Di dalamnya, masukkan pair.next ke best dan pair.times ke most",
          ],
        },
        {
          title: "Lagi dan lagi",
          prompt:
            "Sekarang biarkan dia menulis. Tiap putaran, `word` jadi tebakan model untuk kata setelahnya, dan kata itu dipasang di ujung `story` setelah sebuah spasi",
          cases: ["mulainya dari mat dan ditambah 4 kata"],
          hints: [
            "Tiap putaran ada dua yang berubah: kata yang sedang dilihat dan ceritanya sejauh ini",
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
          why: "LLM sungguhan melihat semua teks di depannya, bukan satu kata. Dia juga tidak punya daftar pasangan. Training mengatur miliaran angka di dalamnya, dan angka itu juga sanggup menghadapi teks yang belum pernah ditulis siapa pun",
        },
        {
          title: "Puisi untuk kambing",
          question:
            "Kambingmu namanya Pempek. Kamu minta chatbot menulis puisi ulang tahun soal Pempek yang hobi makan jemuran, dan beberapa detik kemudian jadi. Dari mana datangnya?",
          options: [
            "Dia menemukan puisi kambing di ingatannya dan mengganti namanya",
            "Orang-orang di perusahaannya sudah menulis puisi yang tinggal dia isi",
            "Dia menebak token yang cocok dengan teks sejauh ini, berkali-kali",
          ],
          why: "Teks yang sering sekali dia lihat memang bisa dia ulang, tapi di dalamnya tidak ada rak berisi jawaban yang tinggal diambil. Jadi dia bisa menulis hal yang belum pernah ada. Ingat itu waktu kamu bertanya soal fakta",
        },
      ],
    },
    "spin-the-wheel": {
      title: "Putar rodanya",
      summary: "Kenapa pertanyaan yang sama jawabannya bisa beda",
      blocks: [
        {
          title: "Tidak selalu yang teratas",
          body: "Modelmu selalu mengambil kata yang paling mungkin, jadi tulisannya selalu sama. Chatbot biasanya memutar roda: tiap token dapat satu irisan, dan yang lebih mungkin irisannya lebih lebar. Temperature mengubah irisan itu. Rendah berarti yang lebar makin lebar, tinggi berarti semuanya makin mirip. Tidak ada ide yang ditambah, cuma peluangnya yang berubah.",
        },
        {
          title: "Berhenti di mana",
          prompt:
            "Roda ini punya takik dari 0 sampai 99: 60 pertama untuk coffee (kopi), lalu 30 untuk tea (teh), lalu 10 untuk soup (sup). Datangi irisannya satu per satu, dan geser `edge` ke tempat irisan itu berakhir. Kembalikan katanya kalau `spin` ada sebelum titik itu",
          cases: ["berhentinya di 59 dan di 60, tepat di kedua sisi batas"],
          hints: [
            "Kopi berakhir di 60. Teh berakhir di mana?",
            "Tiap irisan mulai di tempat irisan sebelumnya berhenti, jadi edge bertambah sebesar chance dari irisan ini. Setelah itu lihat apakah spin ada sebelumnya",
            "Tambahkan option.chance ke edge dulu. Lalu, kalau spin < edge, return option.word",
          ],
        },
        {
          title: "Turunkan",
          prompt:
            "Di temperature 0.5, tiap peluang dikali dirinya sendiri, lalu dibagi `total` dari semua hasil itu dan dikali 100. Isi `sharper` dengan peluang yang baru. Angkanya dibulatkan waktu dicetak",
          cases: ["dua kata sama-sama mungkin", "satu kata sudah hampir pasti"],
          hints: [
            "Tiap angka lama jadi satu angka baru, jadi datangi satu per satu",
            "Totalnya sudah dihitung. Untuk 60: 60 dikali 60, dibagi total itu, dikali 100",
            "Loop isi chances dan push chance * chance / total * 100 ke sharper",
          ],
        },
        {
          title: "Setel ke nol",
          question:
            "Chatbot sebuah toko terus salah menyebut jam buka. Rekan setimmu menyetel temperature ke 0, supaya dia berhenti mengarang. Apa yang bakal terjadi?",
          options: [
            "Dia memberi jam salah yang hampir selalu sama",
            "Dia bilang tidak tahu kalau tidak yakin",
            "Jamnya jadi benar, karena sekarang dia lebih ketat",
          ],
          why: "Di 0, yang diambil irisan paling lebar. Kalau jawaban salah yang irisannya paling lebar, sekarang itu yang keluar hampir tiap kali. Rendah berarti ajek, bukan benar",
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
          why: "Irisan yang lebih mirip memberi giliran ke nama yang jarang, tapi juga ke yang ngawur. Banyak chatbot tidak membolehkan kamu mengubah ini. Kalau begitu, minta dua puluh nama berbeda sekaligus, supaya dia melihat nama yang sudah dia tulis",
        },
      ],
    },
    "the-desk": {
      title: "Meja kerja",
      summary: "Apa yang bisa dia lihat, dan apa yang sudah hilang",
      blocks: [
        {
          title: "Cuma yang ada di depannya",
          body: "Mengobrol tidak mengubah modelnya. Pesanmu yang barusan pun tidak dia ingat. Makanya seluruh chat ikut dikirim bersama tiap pesan baru. Bayangkan meja: yang model tahu cuma hasil training dan kertas yang sekarang ada di depannya. Meja itu muat token dalam jumlah terbatas, namanya context window. Kalau penuh, harus ada yang disingkirkan.",
        },
        {
          title: "Kirim semuanya lagi",
          prompt:
            "Kamu jadi aplikasinya. Taruh tiap pesan dari `chat` di `desk`, mulai dari yang paling lama, lalu `question` yang baru setelahnya",
          cases: ["chat-nya baru, jadi masih kosong"],
          hints: [
            "Modelnya harus dapat semua yang dia butuhkan, sesuai urutan diucapkannya",
            "Pesan lama itu array, jadi masuk ke meja satu per satu. Pertanyaannya cuma satu teks",
            "Loop isi chat dan push tiap pesan ke desk. Setelah loop, push question",
          ],
        },
        {
          title: "Akan kuingat",
          question:
            "Kamu bilang ke chatbot kalau namamu Dwi, bukan Dewi. Dia menulis: Maaf, akan kuingat! Besok kamu buka chat baru. Apa dia tahu?",
          options: [
            "Ya, dia belajar namamu waktu kamu mengoreksinya",
            "Ya, dia selalu melihat semua chat yang pernah kamu buat",
            "Cuma kalau aplikasinya menyimpan catatan dan menaruhnya di meja",
          ],
          why: "Ada aplikasi yang memang menyimpan catatan, dan itulah yang mereka sebut memori. Perusahaannya juga bisa memakai chat untuk melatih model berikutnya. Tapi model yang kamu ajak bicara tidak berubah selama kamu bicara",
        },
        {
          title: "Kalau mejanya penuh",
          prompt:
            "Meja ini punya tempat (`room`) untuk 100 token, dan pesan terbaru masuk duluan. Taruh teks sebuah pesan di `desk` cuma kalau masih muat di samping token yang sudah terpakai (`used`)",
          cases: ["tempatnya 120, jadi semuanya pas muat", "tempatnya cuma 20"],
          hints: [
            "Sebelum menaruh pesan, hitung dulu mejanya bakal sepenuh apa",
            "Bandingkan used ditambah token pesan ini dengan room. Kalau pesannya masuk ke meja, used harus bertambah",
            "Loop isi newestFirst. Kalau used + message.tokens <= room, push message.says dan tambahkan tokennya ke used",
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
          why: "Di chat yang panjang, pesan paling lama ditinggalkan atau diperas jadi ringkasan pendek. Jadi bilang lagi kalau itu penting. Dan walaupun catatannya ada di meja, tetap cek sendiri resepnya kalau soal alergi",
        },
        {
          title: "Satu buku panduan",
          question:
            "Kamu punya satu pertanyaan soal halaman 12 dari buku panduan 300 halaman. Ke-300 halamannya muat di meja. Apa yang kamu tempel?",
          options: [
            "Halaman 12, dan halaman di sekitarnya yang dibutuhkan",
            "Semuanya, karena makin banyak teks jawabannya selalu makin bagus",
            "Halaman 12 tiga kali, supaya tidak terlewat",
          ],
          why: "Teks panjang bisa dia kerjakan, tapi detail di tengah tumpukan besar lebih gampang terlewat. Jawabannya juga lebih lama, dan kamu membayar tiap token",
        },
      ],
    },
    "sure-and-wrong": {
      title: "Yakin tapi salah",
      summary: "Yang dia tulis itu yang mungkin, belum tentu yang benar",
      blocks: [
        {
          title: "Huruf yang sama rapinya",
          body: "Yang mungkin dan yang benar sering sama, tapi tidak selalu. Kesalahan yang ditulis banyak orang juga jadi mungkin. Dan soal hal yang jarang dia lihat, model tetap bisa menulis kalimat yang kelihatan benar. Dua-duanya keluar dengan huruf yang sama rapinya, seperti poster dari percetakan yang tidak pernah mengecek isinya. Ini disebut halusinasi.",
        },
        {
          title: "Ibu kota Narnia",
          prompt:
            'Model ini belum pernah melihat Narnia, dan tidak ada yang mengajarinya bilang "tidak tahu". Kalau tidak ada yang ketemu, `best` masih berupa teks kosong. Kalau begitu, kembalikan `favorite`, kota yang paling sering dia lihat. Kalau ada, kembalikan `best`',
          cases: ["ada yang bertanya soal Atlantis"],
          hints: [
            "Lihat isi awal best, dan kapan isinya berubah",
            'Teks kosong itu "", dua tanda kutip tanpa isi. Bandingkan best dengan itu',
            'Kalau best === "", return favorite. Setelah if, return best',
          ],
        },
        {
          title: "Cari yang salah",
          question:
            "Dia mencetak tiga baris, dan dua di antaranya salah. Ibu kota Australia itu Canberra. Bagaimana orang yang tidak tahu bisa melihat mana yang bisa dipercaya?",
          options: [
            "Dari teksnya tidak kelihatan, jadi harus dicek di tempat lain",
            "Yang salah terdengar lebih ragu",
            "Dengan bertanya ke dia: kamu yakin?",
          ],
          why: "Ketiganya memakai kata dan nada yang sama. Bertanya apa dia yakin cuma memberi satu kalimat mungkin lagi, bukan pengecekan. Chatbot dilatih untuk bilang kalau tidak tahu, dan itu membantu, tapi tetap ada yang lolos",
        },
        {
          title: "Tiga buku",
          question:
            "Rafi minta chatbot mencarikan buku soal desanya. Dia dapat tiga, lengkap dengan penulis dan nomor halaman. Apa yang bisa Rafi simpulkan dari nomor halaman itu?",
          options: [
            "Bukunya asli, tidak ada yang mengarang nomor halaman",
            "Daftar buku memang biasanya ada nomor halamannya",
            "Dia pernah membaca buku-buku itu, walau mungkin tidak semuanya",
          ],
          why: "Daftar buku bentuknya memang begitu, jadi itu yang dia tulis. Detail bikin kelihatan sudah dicek, padahal sama gampangnya untuk dikarang. Rafi harus mencari sendiri tiap bukunya",
        },
        {
          title: "Pakai link",
          question:
            "Chatbot lain mencari di web dulu, lalu menaruh tiga link di bawah jawabannya. Apa bedanya?",
          options: [
            "Tidak ada, link-nya juga selalu dikarang",
            "Jawabannya sudah dicek, jadi bisa langsung dipakai",
            "Halamannya ada di mejanya, jadi lebih sering benar. Tetap buka link-nya",
          ],
          why: "Sekarang dia bisa menyalin dari sebuah halaman, bukan menebak. Tapi dia bisa memilih halaman yang jelek, atau menulis hal yang tidak ada di halaman itu. Link-nya ada supaya kamu bisa mengecek dalam beberapa detik",
        },
        {
          title: "Langsung dari chat",
          question: "Mana yang boleh langsung dipakai tanpa dicek?",
          options: [
            "Berapa banyak obat batuk yang boleh diminum anak kecil",
            "Sepuluh ide nama untuk perahu",
            "Hari terakhir menyerahkan formulir pajak",
          ],
          why: "Nama perahu tidak bisa salah. Dua yang lain bisa, lalu ada yang celaka atau kena denda. Tanya dirimu dua hal: bisa salah tidak, dan kalau salah apa akibatnya?",
        },
      ],
    },
    "ask-well": {
      title: "Minta dengan jelas",
      summary: "Sebutkan tugas, fakta, dan bentuknya",
      blocks: [
        {
          title: "Catatan untuk orang baru",
          body: "Yang kamu ketik ke chatbot disebut prompt. Kalau ada yang tidak kamu tulis, model mengisinya dengan yang paling mungkin untuk siapa saja. Jadi tulislah seperti catatan untuk asisten pintar di hari pertamanya kerja. Sebutkan tugasnya: bikin apa, dan untuk siapa. Beri fakta yang cuma kamu yang tahu. Lalu sebutkan bentuknya: sepanjang apa, berapa banyak, nadanya bagaimana.",
        },
        {
          title: "Apa yang kurang",
          question:
            "Ini sebuah prompt, dan jawaban yang kami tulis sebagai contoh hasil yang mungkin kamu dapat. Bagian mana yang seharusnya ada di prompt-nya?",
          code: "Kamu:\nTulis pesan untuk pelanggan kita.\nKita tutup sementara.\nRamah, paling banyak 30 kata.\n\nChatbot:\nHalo! Kami tutup dari [tanggal]\nsampai [tanggal] karena [alasan].\nSampai jumpa lagi!",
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
            "Chatbot sebuah toko punya aturan retur di mejanya. Kalau ada yang bertanya soal hal yang tidak ada di sana, dia mengarang aturan. Kalimat mana yang paling membantu?",
          options: [
            "Jawab cuma dari aturan ini. Kalau tidak ada di sana, bilang begitu dan beri nomor telepon kami",
            "Jangan pernah salah, dan jangan pernah mengarang",
            "Pikirkan semua aturan yang mungkin dimiliki sebuah toko sebelum menjawab",
          ],
          why: "Kalimat itu menyebut dari mana faktanya dan harus apa kalau faktanya tidak ada, jadi mengaku tidak tahu ikut jadi jawaban yang mungkin. Disuruh jangan salah tidak memberinya pegangan apa pun. Dia masih bisa meleset, cuma lebih jarang",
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
      title: "Empat jawaban aneh",
      summary: "Cari tahu apa yang salah dengan chatbot sebuah toko",
      blocks: [
        {
          title: "Toko lampu Nadia",
          body: "Nadia jualan lampu online, dan bulan lalu dia memasang chatbot di situsnya. Biasanya chatbot itu membantu. Tapi minggu ini ada empat jawaban aneh, dan satu pelanggan marah. Nadia mengirim semua yang dia punya ke kamu. Cari tahu apa yang terjadi di tiap kasus, dan beri tahu dia apa yang harus diubah sebelum Senin.",
        },
        {
          title: "Dikirim ke mana",
          prompt:
            "Yang pertama: pelanggan bertanya lampunya sudah sampai mana, dan bot menyebut alamat lama. `log` berisi pesan-pesannya, dari yang terbaru. Bot menerimanya dengan urutan itu, selama masih muat dalam `room` token. Cetak tiap pesan yang tidak pernah sampai ke bot",
          cases: [
            "tempatnya 290, jadi cuma yang paling lama yang tertinggal",
            "semuanya muat",
          ],
          hints: [
            "Isi meja bot seperti yang dilakukan aplikasinya, lalu lihat apa yang tersisa",
            "Hitung tokennya di used. Sebuah pesan bisa muat dan membuat used bertambah, atau dia yang kamu cari",
            "Loop isi log. Kalau used + message.tokens <= room, tambahkan tokennya ke used. Kalau tidak, cetak message.says",
          ],
        },
        {
          title: "Tiga puluh hari",
          prompt:
            'Yang kedua: dia menjanjikan jumlah hari yang salah untuk mengembalikan lampu. Nadia belum pernah memberi tahu bot aturannya. `options` berisi seberapa sering dia melihat tiap jumlah hari (`days`) di teks toko lain. Cetak kalimat yang paling mungkin dia tulis, misalnya "You have 7 days"',
          cases: [
            "kebanyakan toko menulis 14",
            "yang pertama justru yang paling umum",
          ],
          hints: [
            "Dia tidak tahu aturan Nadia. Jadi dia berpegang pada apa?",
            "Datangi pilihannya satu per satu, dan ingat yang times-nya paling tinggi sejauh ini",
            "Mulai dengan pilihan pertama di let, ganti kalau option.times lebih tinggi, lalu cetak days-nya setelah loop",
          ],
        },
        {
          title: "Dua bohlam",
          question:
            "Yang ketiga: dua pelanggan mengirim pesan pertama yang persis sama, bohlam apa yang cocok untuk lampu Moon? Yang satu dijawab E14, yang lain E27. Di antaranya tidak ada yang diubah. Apa artinya?",
          options: [
            "Dia belajar sesuatu dari pelanggan pertama",
            "Kedua jawaban punya irisan di rodanya, jadi mungkin dia tidak tahu",
            "Jawaban kedua yang benar, karena dia punya lebih banyak waktu berpikir",
          ],
          why: "Teks yang masuk sama, token yang terpilih beda. Nadia harus memberinya jenis bohlam untuk tiap lampu. Temperature yang lebih rendah cuma bikin dia mengulang salah satunya",
        },
        {
          title: "Sepuluh karakter",
          question:
            "Yang terakhir: kode kartu hadiah harus 10 karakter. Seorang pelanggan mengetik GLOW-77412, itu sudah benar, tapi bot bilang kurang satu. Apa yang kamu ubah?",
          options: [
            "Suruh bot menghitung pelan-pelan dan teliti",
            "Turunkan temperature, supaya hitungannya lebih tepat",
            "Biar kode toko sendiri yang mengecek panjangnya",
          ],
          why: "Bot menerima kodenya dalam potongan, bukan per karakter. Buat program, ini cuma satu baris, dan hasilnya selalu benar",
        },
        {
          title: "Jelaskan ke Nadia",
          question:
            'Nadia menulis: "30 hari? Kami cuma 14, dan aku tidak pernah bilang 30! Tidak bisa kamu ajari aturan kami sekali saja, supaya dia tidak pernah salah lagi?" Jelaskan dari mana 30 itu datang, apa yang kamu ubah supaya dia bilang 14, dan apa yang tidak bisa kamu janjikan',
          sample:
            "Tidak ada yang bilang 30 ke dia. Dia belajar dari banyak sekali teks, dan kebanyakan toko menulis 30 hari, jadi itu yang paling mungkin dia tulis. Aturanmu tidak pernah dia lihat. Memberi tahu sekali saja tidak cukup, karena dia tidak belajar dari chat. Aku bakal menaruh aturan returmu di teks yang ikut dikirim bersama tiap pertanyaan, jadi angka 14 ada tepat di depannya. Dengan begitu dia jauh lebih sering benar, tapi aku tidak bisa janji selalu. Jadi suruh dia menyertakan link ke halaman returmu, dan baca beberapa jawabannya tiap minggu.",
        },
      ],
    },
  },
}
