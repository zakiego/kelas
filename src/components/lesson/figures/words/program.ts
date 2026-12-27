// The words in the JavaScript drawings. They load with the lessons that use them.
const en = {
  links: {
    captions: [
      "Ana has a note. It isn't the house, it only leads there",
      "b = a: Budi copies her note. Two notes now, but still one house",
      "Budi paints the door. Ana follows her own note and finds it blue",
      "b = { ...a }: a second house that looks the same, and Budi's note leads there",
      "He paints his door red, and hers stays blue",
    ],
    actions: [
      "Copy the note",
      "Paint the door",
      "Copy the house",
      "Paint the door again",
    ],
    alt: [
      "Ana holds a note called a with the number 5. A dotted path runs from it to house number 5, which has a yellow door",
      "Budi stands next to Ana with a note called b, also with the number 5. Both paths end at the same house",
      "Budi stands at house 5 with a brush, and its door is blue now. Ana looks surprised",
      "Next to house 5 stands house 6, also with a blue door. Budi's note says 6 now, Ana's still says 5",
      "The door of house 6 is red. The door of house 5 is still blue",
    ],
  },
  backpack: {
    captions: [
      "Inside makeCounter, a function is made right next to count",
      "makeCounter is done and closes. The function leaves, with count in its backpack",
      "Ana calls front(). It looks in its own backpack and says 1",
      "She calls again. It still remembers, and says 2",
      "Call makeCounter again and another one leaves, with a count of its own",
    ],
    actions: [
      "Finish makeCounter",
      "Call front()",
      "Call it again",
      "Call makeCounter again",
    ],
    alt: [
      "Ana says makeCounter() to a workshop with that name on its sign. In it a courier reaches for a box called count, which says 0",
      "The shutter of the workshop is down. The courier, called front, stands outside with a backpack where count says 0",
      "Ana says front(). The count in the backpack is 1, and the courier answers 1",
      "Ana says front() again. The count is 2, and the courier answers 2",
      "Ana says makeCounter() again, and the shutter is up. A second courier, called back, has a backpack that says 0. The first one still says 2",
    ],
  },
  ticket: {
    captions: [
      "Ana orders. That's loadOrder(7)",
      "Right away she gets a ticket, not her food. That's the promise",
      "She doesn't stand there waiting. She goes on with something else",
      "Her number comes up and the food is here. That's when .then runs",
      "On another day, order 8 goes wrong: no food. Then .catch runs",
    ],
    actions: ["Order", "Go on", "Wait for the number", "See one go wrong"],
    alt: [
      "Ana stands at a food stall with a cook. The number board is empty",
      "Ana holds a ticket with the number 7. A pot is on the stove",
      "Ana is at a bench with her phone in one hand and the ticket in the other. The pot is still cooking",
      "The board shows 7 with a green check mark, and Ana has a bowl of food in her hands",
      "It rains, and Ana has a ticket with the number 8. The board shows 8 with a red cross, and she and the cook look sad",
    ],
  },
  oneCook: {
    captions: [
      "One cook, and a loop that fills plate after plate",
      "A timer goes off and someone clicks. Both get in line",
      "He doesn't look up until the loop is done. Meanwhile the page is frozen",
      "The loop is done. Now he helps the first in line, the timer",
      "And then the click. Nothing was lost, it was only late",
    ],
    actions: [
      "Let something happen",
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
      "The code runs. setTimeout already put a timer in the line",
      ".then sticks a note on the cook's own board",
      "First he finishes the code: now",
      "Then his board, before anyone in line. While he's at it, he adds a note",
      "That one goes first too, though the timer was here long before it",
      "The board is empty. Only now does the line move",
    ],
    actions: [
      "Run the .then",
      "Finish the code",
      "What's next",
      "What's next",
      "What's next",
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
      "ana.hi(): Ana stands behind the line, so she's the I",
      "budi.hi = ana.hi: the same page, but now Budi reads it",
      "const hi = ana.hi: the page alone. Nobody stands there, so this is undefined",
      "ana.hi.bind(ana): her picture is glued on. Whoever calls it, it's Ana",
    ],
    actions: ["Let Budi read it", "Take it off its object", "Glue Ana to it"],
    alt: [
      "On a stage stands one page that says I'm, and then a blank. Ana is behind it in the light and says: I'm Ana. Budi waits at the side",
      "Budi is behind the same page and says: I'm Budi. Ana waits at the side",
      "Nobody is behind the page, only a loudspeaker that says: I'm, and three question marks. Ana and Budi look surprised",
      "A picture of Ana covers the blank on the page, and the loudspeaker says: I'm Ana",
    ],
  },
  balloons: {
    captions: [
      "Ana holds rows. As long as she does, it stays",
      "A resize listener uses rows too. That's a second string",
      "rows = null: Ana lets go, but the listener doesn't",
      "Every panel that opens and closes leaves another one behind. That's a leak",
      "removeEventListener cuts the strings, and they float away by themselves",
    ],
    actions: [
      "Add a listener",
      "Set it to null",
      "Use the page all day",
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
      "Ana types te, and the first question leaves",
      "She types on: tea. The second question is a lot faster",
      "tea is back first. The page shows tea, as it should",
      "Then te comes back after all, and replaces the right result",
      "The next evening, with abort(): te is stopped as soon as Ana types on, and the page stays right",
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
  links: {
    captions: [
      "Ana punya catatan. Itu bukan rumahnya, cuma jalan ke sana",
      "b = a: Budi menyalin catatannya. Sekarang ada dua catatan, tapi rumahnya tetap satu",
      "Budi mengecat pintunya. Ana datang lewat catatannya sendiri, dan pintunya sudah biru",
      "b = { ...a }: ada rumah kedua yang mirip, dan catatan Budi menuju ke sana",
      "Dia mengecat pintunya jadi merah, dan pintu Ana tetap biru",
    ],
    actions: [
      "Salin catatannya",
      "Cat pintunya",
      "Salin rumahnya",
      "Cat lagi pintunya",
    ],
    alt: [
      "Ana memegang catatan bernama a dengan nomor 5. Jalur titik-titik dari situ menuju rumah nomor 5 yang pintunya kuning",
      "Budi berdiri di sebelah Ana dengan catatan bernama b, nomornya juga 5. Kedua jalur berakhir di rumah yang sama",
      "Budi berdiri di rumah 5 memegang kuas, dan pintunya sekarang biru. Ana terkejut",
      "Di sebelah rumah 5 ada rumah 6, pintunya juga biru. Catatan Budi sekarang tertulis 6, catatan Ana tetap 5",
      "Pintu rumah 6 merah. Pintu rumah 5 tetap biru",
    ],
  },
  backpack: {
    captions: [
      "Di dalam makeCounter, sebuah function dibuat persis di sebelah count",
      "makeCounter selesai dan tutup. Function-nya pergi, membawa count di ranselnya",
      "Ana memanggil front(). Dia melihat ranselnya sendiri, dan menjawab 1",
      "Ana memanggil lagi. Dia masih ingat, dan menjawab 2",
      "Panggil makeCounter lagi, dan ada function lain yang pergi dengan count miliknya sendiri",
    ],
    actions: [
      "Selesaikan makeCounter",
      "Panggil front()",
      "Panggil lagi",
      "Panggil makeCounter lagi",
    ],
    alt: [
      "Ana bilang makeCounter() ke bengkel yang papan namanya sama. Di dalamnya seorang kurir meraih kotak bernama count yang bertuliskan 0",
      "Pintu gulung bengkelnya tertutup. Kurir bernama front berdiri di luar dengan ransel, dan count di situ bertuliskan 0",
      "Ana bilang front(). Isi count di ransel jadi 1, dan kurirnya menjawab 1",
      "Ana bilang front() lagi. Isi count jadi 2, dan kurirnya menjawab 2",
      "Ana bilang makeCounter() lagi, dan pintu gulungnya terbuka. Kurir kedua, bernama back, punya ransel bertuliskan 0. Ransel yang pertama tetap 2",
    ],
  },
  ticket: {
    captions: [
      "Ana memesan. Itu loadOrder(7)",
      "Dia langsung dapat struk bernomor, bukan makanannya. Itu promise-nya",
      "Dia tidak diam menunggu di situ. Dia lanjut melakukan hal lain",
      "Nomornya muncul dan makanannya siap. Saat itulah .then jalan",
      "Di hari lain, pesanan 8 gagal: makanannya tidak ada. Kalau begitu .catch yang jalan",
    ],
    actions: ["Pesan", "Lanjut dulu", "Tunggu nomornya", "Lihat yang gagal"],
    alt: [
      "Ana berdiri di depan warung makan yang ada juru masaknya. Papan nomornya kosong",
      "Ana memegang struk bernomor 7. Ada panci di atas kompor",
      "Ana di dekat bangku, satu tangan memegang ponsel dan tangan lain memegang struknya. Pancinya masih mendidih",
      "Papan menunjukkan 7 dengan tanda centang hijau, dan Ana memegang semangkuk makanan",
      "Hujan turun, dan Ana memegang struk bernomor 8. Papan menunjukkan 8 dengan tanda silang merah, dan dia serta juru masaknya terlihat sedih",
    ],
  },
  oneCook: {
    captions: [
      "Satu juru masak, dan loop yang mengisi piring demi piring",
      "Timer berbunyi dan ada yang mengklik. Dua-duanya masuk antrean",
      "Dia tidak menoleh sampai loop-nya selesai. Selama itu halamannya macet",
      "Loop-nya selesai. Sekarang giliran yang paling depan, si timer",
      "Lalu kliknya. Tidak ada yang hilang, cuma telat",
    ],
    actions: [
      "Biarkan sesuatu terjadi",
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
      "Kodenya jalan. setTimeout sudah menaruh timer di antrean",
      ".then menempel catatan di papan milik juru masak",
      "Kodenya diselesaikan dulu: now",
      "Lalu papannya, sebelum siapa pun di antrean. Sambil mengerjakan, dia menambah catatan",
      "Yang itu juga duluan, walaupun timer sudah jauh lebih lama di sini",
      "Papannya kosong. Baru sekarang antreannya maju",
    ],
    actions: [
      "Jalankan .then",
      "Selesaikan kodenya",
      "Berikutnya apa",
      "Berikutnya apa",
      "Berikutnya apa",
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
      "ana.hi(): Ana berdiri di belakang dialognya, jadi dialah si aku",
      "budi.hi = ana.hi: kertasnya sama, tapi sekarang Budi yang membacanya",
      "const hi = ana.hi: kertasnya sendirian. Tidak ada orang di situ, jadi this itu undefined",
      "ana.hi.bind(ana): fotonya ditempel di situ. Siapa pun yang memanggil, itu tetap Ana",
    ],
    actions: ["Biar Budi yang baca", "Lepas dari object-nya", "Tempelkan Ana"],
    alt: [
      "Di panggung ada satu kertas bertuliskan I'm, lalu bagian kosong. Ana di belakangnya, disorot lampu, dan bilang: I'm Ana. Budi menunggu di samping",
      "Budi ada di belakang kertas yang sama dan bilang: I'm Budi. Ana menunggu di samping",
      "Tidak ada orang di belakang kertasnya, cuma pengeras suara yang bilang: I'm, lalu tiga tanda tanya. Ana dan Budi terkejut",
      "Foto Ana menutupi bagian kosong di kertas, dan pengeras suaranya bilang: I'm Ana",
    ],
  },
  balloons: {
    captions: [
      "Ana memegang rows. Selama dia memegangnya, balonnya tetap di situ",
      "Listener resize juga memakai rows. Itu tali kedua",
      "rows = null: Ana melepasnya, tapi listener-nya tidak",
      "Tiap panel yang dibuka lalu ditutup meninggalkan satu lagi. Itu kebocoran memori",
      "removeEventListener memotong talinya, dan balonnya terbang sendiri",
    ],
    actions: [
      "Tambah listener",
      "Isi dengan null",
      "Pakai halamannya seharian",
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
      "Ana mengetik te, dan pertanyaan pertama berangkat",
      "Dia lanjut mengetik: tea. Pertanyaan kedua jauh lebih cepat",
      "tea pulang duluan. Halamannya menampilkan tea, dan itu benar",
      "Lalu te ternyata pulang juga, dan menimpa hasil yang benar",
      "Malam berikutnya, dengan abort(): te dihentikan begitu Ana lanjut mengetik, dan halamannya tetap benar",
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
