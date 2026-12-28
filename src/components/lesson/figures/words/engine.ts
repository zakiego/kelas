// The words in the drawings of JavaScript Advanced.
const en = {
  oneCook: {
    captions: [
      "The cook is your code, and he's in the middle of a loop. Every plate is one round",
      "A timer goes off, and Ana clicks. Both are tasks now, and they wait in line",
      "The loop is still running, so nobody in line gets a turn. A click does nothing now: the page is frozen",
      "The loop is done. Now the browser takes the first task in the line, the timer",
      "Then comes the click. It didn't get lost, it only had to wait",
    ],
    actions: [
      "Add a timer and a click",
      "Keep looping",
      "Finish the loop",
      "Help the next one",
    ],
    alt: [
      "A cook stands in a food stall. On the counter is a pile of seven plates, with a paper that says loop",
      "Two people stand in line: one with an alarm clock, called timer, and Ana with a mouse arrow, called click. Six plates are left",
      "The clock on the wall is much further and two plates are left. Both people in line look sad",
      "The plates and the paper are gone. The one called timer walks away with a bowl of food, and Ana is first in line now",
      "Ana has a bowl of food too, and everyone looks happy",
    ],
  },
  notes: {
    captions: [
      "The code is running, that's the paper on the counter. setTimeout put a timer in the line, and that's a task",
      "The promise is ready, so the function in .then becomes a microtask. That's the note on the cook's board",
      "The running code finishes first, and prints now",
      "Then the microtask runs, before the timer, and prints promise. It also adds a new microtask, again",
      "All microtasks go before the next task. So again is printed too, though the timer was in line much earlier",
      "There are no microtasks left. Now the browser takes the next task, and timer is printed",
    ],
    actions: [
      "Run the .then",
      "Finish the code",
      "Run the microtask",
      "Run the next one",
      "Take the next task",
    ],
    alt: [
      "The cook works on a paper that says now. The one called timer stands in line with an alarm clock. The board for what's printed is empty",
      "On the cork board in the stall hangs a yellow note that says promise",
      "The printed board shows now. The note still hangs there, and timer still waits",
      "The note promise is on the counter, and the printed board shows now and promise. A new note that says again hangs on the cork board. Timer looks sad",
      "The note again is on the counter, and the printed board shows now, promise and again. The cork board is empty",
      "Timer walks away with a bowl of food, and the printed board shows now, promise, again and timer",
    ],
  },
  play: {
    captions: [
      "ana.hi(): the paper is the function, and Ana stands behind it. ana is before the dot, so this is ana",
      "budi.hi = ana.hi: the same function, but now you call budi.hi(). budi is before the dot, so this is budi",
      "const hi = ana.hi: now you call hi(), with nothing before a dot. Nobody stands behind the paper, so this is undefined",
      "ana.hi.bind(ana): a copy with Ana's picture glued on it. However you call that copy, this is ana",
    ],
    actions: ["Let Budi read it", "Take it off its object", "Use bind"],
    alt: [
      "On a stage stands one page that says I'm, and then a blank. Ana is behind it in the light and says: I'm Ana. Budi waits at the side",
      "Budi is behind the same page and says: I'm Budi. Ana waits at the side",
      "Nobody is behind the page, only a loudspeaker that says: I'm, and three question marks. Ana and Budi look surprised",
      "A picture of Ana covers the blank on the page, and the loudspeaker says: I'm Ana",
    ],
  },
  balloons: {
    captions: [
      "The balloon is an array, and Ana's hand is the variable rows. The variable leads to the array, so the array stays in memory",
      "A resize listener uses rows too. So the page now leads to the array in a second way",
      "rows = null: the variable doesn't lead to the array anymore. But the listener still does, so the array stays",
      "Every panel that's opened and closed leaves a listener behind, and each one keeps its array in memory. That's a memory leak",
      "removeEventListener removes the listeners. Nothing leads to the arrays now, so JavaScript cleans them up by itself",
    ],
    actions: [
      "Add a listener",
      "Set rows to null",
      "Open and close more panels",
      "Remove the listeners",
    ],
    alt: [
      "Ana holds a blue balloon that says rows by its string",
      "A second string runs from the balloon to a post with a sign that says resize",
      "Ana's hand is empty. The balloon still hangs in the air, tied to the post",
      "Four of the same balloons are tied to the post now, and Ana looks surprised",
      "Ana stands at the post with scissors. The balloons float up and away with loose strings, and only short ends are left on the post",
    ],
  },
  lateAnswer: {
    captions: [
      "Ana types te, and the page sends the first question to the server. This one is slow",
      "She types on, so the page also asks for tea. This question is much faster",
      "The answer for tea comes back first. The page shows tea, and that's right",
      "Then the answer for te comes in. It replaces the right result, though the box says tea",
      "The next evening, the page calls abort() when Ana types on. The question for te is stopped, so the page keeps showing the right result",
    ],
    actions: [
      "Type one more letter",
      "Wait for an answer",
      "Wait a bit longer",
      "Try it with abort()",
    ],
    alt: [
      "Ana stands next to a page with a search box that says te. A courier on foot walks to the shop with a card that says te",
      "The search box says tea. A courier on a scooter follows, with a card that says tea",
      "The scooter is back with a picture of a cup of tea, and the page shows it with a green check mark. The one on foot is only now at the shop, and gets a picture of a tent",
      "The one on foot is back too. The search box still says tea, but the page shows the tent, with a red cross. Ana looks surprised",
      "It's evening. A stop sign that says abort() stands in front of the courier with te. The page shows the cup of tea with a green check mark",
    ],
  },
}

const id: typeof en = {
  oneCook: {
    captions: [
      "Juru masaknya adalah kodemu, dan dia sedang mengerjakan loop. Satu piring itu satu putaran",
      "Timer berbunyi, dan Ana mengklik. Keduanya sekarang jadi task, dan menunggu di antrean",
      "Loop-nya masih jalan, jadi di antrean belum ada yang dapat giliran. Klik tidak ada efeknya sekarang: halamannya macet",
      "Loop-nya selesai. Sekarang browser mengambil task pertama di antrean, yaitu timer",
      "Setelah itu kliknya. Klik itu tidak hilang, cuma harus menunggu",
    ],
    actions: [
      "Tambah timer dan klik",
      "Lanjutkan loop",
      "Selesaikan loop",
      "Layani berikutnya",
    ],
    alt: [
      "Seorang juru masak di warungnya. Di atas meja ada tumpukan tujuh piring, dengan kertas bertuliskan loop",
      "Dua orang mengantre: satu membawa jam weker, namanya timer, dan Ana membawa panah mouse, namanya click. Piringnya tinggal enam",
      "Jam dinding sudah jauh berputar dan piringnya tinggal dua. Kedua orang di antrean terlihat sedih",
      "Piring dan kertasnya sudah tidak ada. Si timer pergi membawa semangkuk makanan, dan Ana sekarang paling depan",
      "Ana juga dapat semangkuk makanan, dan semuanya terlihat senang",
    ],
  },
  notes: {
    captions: [
      "Kodenya sedang jalan, itu kertas di meja. setTimeout sudah menaruh timer di antrean, dan itu sebuah task",
      "Promise-nya sudah siap, jadi function di .then jadi microtask. Itu catatan di papan juru masak",
      "Kode yang sedang jalan diselesaikan dulu, dan mencetak now",
      "Lalu microtask-nya jalan, sebelum timer, dan mencetak promise. Microtask ini juga menambah yang baru, again",
      "Semua microtask jalan sebelum task berikutnya. Jadi again juga dicetak, padahal timernya sudah jauh lebih lama mengantre",
      "Microtask-nya sudah habis. Sekarang browser mengambil task berikutnya, dan timer dicetak",
    ],
    actions: [
      "Jalankan .then",
      "Selesaikan kodenya",
      "Jalankan microtask-nya",
      "Jalankan yang berikutnya",
      "Ambil task berikutnya",
    ],
    alt: [
      "Juru masak mengerjakan kertas bertuliskan now. Si timer mengantre membawa jam weker. Papan hasil cetaknya masih kosong",
      "Di papan gabus warung tergantung catatan kuning bertuliskan promise",
      "Papan hasil cetak menunjukkan now. Catatannya masih tergantung, dan timer masih menunggu",
      "Catatan promise ada di meja, dan papan hasil cetak menunjukkan now dan promise. Catatan baru bertuliskan again tergantung di papan gabus. Timer terlihat sedih",
      "Catatan again ada di meja, dan papan hasil cetak menunjukkan now, promise, dan again. Papan gabusnya kosong",
      "Timer pergi membawa semangkuk makanan, dan papan hasil cetak menunjukkan now, promise, again, dan timer",
    ],
  },
  play: {
    captions: [
      "ana.hi(): kertasnya adalah function, dan Ana berdiri di belakangnya. ana ada di depan titik, jadi this adalah ana",
      "budi.hi = ana.hi: function-nya sama, tapi sekarang yang dipanggil budi.hi(). budi ada di depan titik, jadi this adalah budi",
      "const hi = ana.hi: sekarang yang dipanggil hi(), tanpa apa-apa di depan titik. Tidak ada orang di belakang kertasnya, jadi this itu undefined",
      "ana.hi.bind(ana): salinan dengan foto Ana yang ditempel di situ. Bagaimana pun salinan itu dipanggil, this selalu ana",
    ],
    actions: ["Biar Budi yang membaca", "Lepas dari object-nya", "Pakai bind"],
    alt: [
      "Di panggung ada satu kertas bertuliskan I'm, lalu bagian kosong. Ana di belakangnya, disorot lampu, dan bilang: I'm Ana. Budi menunggu di samping",
      "Budi ada di belakang kertas yang sama dan bilang: I'm Budi. Ana menunggu di samping",
      "Tidak ada orang di belakang kertasnya, cuma pengeras suara yang bilang: I'm, lalu tiga tanda tanya. Ana dan Budi terkejut",
      "Foto Ana menutupi bagian kosong di kertas, dan pengeras suaranya bilang: I'm Ana",
    ],
  },
  balloons: {
    captions: [
      "Balonnya adalah array, dan tangan Ana adalah variabel rows. Variabel itu menuju ke array-nya, jadi array-nya tetap di memori",
      "Listener resize juga memakai rows. Jadi sekarang halaman punya jalan kedua ke array itu",
      "rows = null: variabelnya tidak lagi menuju ke array itu. Tapi listener-nya masih, jadi array-nya tetap ada",
      "Setiap panel yang dibuka lalu ditutup meninggalkan satu listener, dan masing-masing menahan array-nya di memori. Itu kebocoran memori",
      "removeEventListener melepas listener-nya. Sekarang tidak ada yang menuju ke array-array itu, jadi JavaScript membersihkannya sendiri",
    ],
    actions: [
      "Tambah listener",
      "Isi rows dengan null",
      "Buka dan tutup panel lain",
      "Lepas listener-nya",
    ],
    alt: [
      "Ana memegang tali balon biru bertuliskan rows",
      "Tali kedua menghubungkan balon itu ke tiang dengan papan bertuliskan resize",
      "Tangan Ana kosong. Balonnya masih di udara, terikat ke tiang",
      "Sekarang ada empat balon yang sama terikat ke tiang, dan Ana terkejut",
      "Ana berdiri di dekat tiang membawa gunting. Balon-balonnya terbang ke atas dengan tali yang lepas, dan di tiang cuma tersisa ujung talinya",
    ],
  },
  lateAnswer: {
    captions: [
      "Ana mengetik te, dan halamannya mengirim pertanyaan pertama ke server. Yang ini lambat",
      "Dia lanjut mengetik, jadi halamannya juga bertanya soal tea. Pertanyaan ini jauh lebih cepat",
      "Jawaban untuk tea kembali duluan. Halamannya menampilkan tea, dan itu benar",
      "Lalu jawaban untuk te datang. Jawaban itu menimpa hasil yang benar, padahal di kotaknya tertulis tea",
      "Malam berikutnya, halamannya memanggil abort() waktu Ana lanjut mengetik. Pertanyaan untuk te dihentikan, jadi halamannya tetap menampilkan hasil yang benar",
    ],
    actions: [
      "Ketik satu huruf lagi",
      "Tunggu jawabannya",
      "Tunggu sebentar lagi",
      "Coba pakai abort()",
    ],
    alt: [
      "Ana berdiri di samping halaman dengan kotak pencarian bertuliskan te. Seorang kurir berjalan kaki ke toko membawa kartu bertuliskan te",
      "Kotak pencariannya bertuliskan tea. Kurir naik skuter menyusul, membawa kartu bertuliskan tea",
      "Skuternya sudah kembali membawa gambar secangkir teh, dan halamannya menampilkan itu dengan tanda centang hijau. Yang berjalan kaki baru sampai di toko, dan menerima gambar tenda",
      "Yang berjalan kaki juga sudah kembali. Kotak pencariannya masih bertuliskan tea, tapi halamannya menampilkan tenda, dengan tanda silang merah. Ana terkejut",
      "Hari sudah malam. Ada rambu stop bertuliskan abort() di depan kurir yang membawa te. Halamannya menampilkan secangkir teh dengan tanda centang hijau",
    ],
  },
}

export const words = { en, id }
