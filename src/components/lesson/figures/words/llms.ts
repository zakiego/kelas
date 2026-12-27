// The words in the LLM drawings. They load with the lessons that use them.
const en = {
  blocks: {
    captions: [
      "Someone brings a word to the printer",
      "On its own, this word is put together from three blocks",
      "The printer turns them around and only reads the numbers on the back",
      "Asked about letters, all it has is three numbers",
    ],
    actions: ["Cut the word", "Turn them around", "Ask about letters"],
    alt: [
      "A mole with glasses stands behind a workbench. A paper on it says strawberry",
      "Three wooden blocks say st, raw and berry",
      "The backs of the blocks say 301, 1831 and 8396. The mole thinks of the same three numbers",
      "The customer asks how many r's there are. The mole looks at its three numbers with a question mark above it",
    ],
    question: "How many r's?",
  },
  nextBlock: {
    captions: [
      "The line so far. What comes next?",
      "Every block it could be gets a chance. The higher, the likelier",
      "One goes to the end of the line",
      "Now it looks at the longer line and starts over",
      "And again, block after block, until the text is done",
    ],
    actions: ["Look at the options", "Place one", "Look again", "Place one"],
    alt: [
      "Blocks in a row say the cat sat on the. The next spot is empty",
      "Three blocks stand on columns of different heights: mat is the highest with 60 in 100, then sofa with 30 and roof with 10",
      "The block mat jumped to the empty spot, and there's a new empty spot after it",
      "Three new blocks on columns: and with 50 in 100, all with 30, again with 20",
      "The line now says the cat sat on the mat and, with room for the next block",
    ],
    line: ["the", "cat", "sat", "on", "the"],
    first: [
      { text: "mat", chance: 60 },
      { text: "sofa", chance: 30 },
      { text: "roof", chance: 10 },
    ],
    second: [
      { text: "and", chance: 50 },
      { text: "all", chance: 30 },
      { text: "again", chance: 20 },
    ],
    outOf: (n: number) => `${n} in 100`,
  },
  wheel: {
    captions: [
      "What should the kitten be called? Luna has the widest slice, Kevin the thinnest",
      "Ten spins: mostly Luna, sometimes Milo, Kevin once",
      "Turn the temperature down and Luna takes over three quarters of the wheel",
      "Turn it up and the slices get more alike. Kevin comes up far more often",
    ],
    actions: ["Spin it ten times", "Turn it down", "Turn it up"],
    alt: [
      "A wheel with three slices, with a wire to a temperature dial in the middle: Luna takes 60 of 100, Milo 30 and Kevin 10",
      "Ten small squares show the results: six times Luna, three times Milo, once Kevin",
      "The dial is at low. Luna has 78 of 100, Kevin is a thin line. Ten spins give Luna eight times and Milo twice",
      "The dial is at high. Luna has 47, Milo 33 and Kevin 19. Ten spins give Luna four times, Milo three times and Kevin three times",
    ],
    heat: ["low", "middle", "high"],
    start: "My kitten is called …",
    spins: "Ten spins",
  },
  desk: {
    captions: [
      "You tell the printer: no nuts for me. The note goes on the desk",
      "You keep talking, and the desk fills up",
      "You ask for a cake. That note needs a place, so the oldest one drops off",
      "The printer only sees what's on the desk, and suggests a cake with nuts",
      "Say it again, and it's back on the desk",
    ],
    actions: [
      "Keep talking",
      "Ask for a cake",
      "See the answer",
      "Say it again",
    ],
    alt: [
      "One note lies on a long desk: a nut with a red line through it",
      "Four notes fill the desk: no nuts, people, a bowl of soup and a clock",
      "A note with a cake came in on the right. The note with the nut lies on the floor",
      "The mole thinks of a cake with nuts on top, marked with a cross",
      "A new note with the crossed-out nut is on the desk. The cake has no nuts now, and a check mark",
    ],
  },
  print: {
    captions: [
      "The pages it learned from: many about France, a mix about Australia. Zanovia is made up, so there are none",
      "It prints all three in the same neat letters. For Zanovia it takes a city it knows well",
      "Someone looks it up. Only one is right, and the posters didn't show which",
    ],
    actions: ["Print them", "Look it up"],
    alt: [
      "Three piles of paper. For France, seven pages say Paris. For Australia, five say Sydney and two say Canberra. For Zanovia there's nothing",
      "Three posters that look the same: the capital of France is Paris, of Australia is Sydney, of Zanovia is Paris",
      "The France poster has a check mark. Australia has a cross and the word Canberra below it, Zanovia has a cross and the words no such country",
    ],
    capital: "Capital of",
    places: ["France", "Australia", "Zanovia"],
    cities: ["Paris", "Sydney", "Paris"],
    right: "Canberra",
    truth: ["Paris", "Canberra", "no such country"],
    nothing: "no pages",
  },
  order: {
    captions: [
      "A note with almost nothing on it",
      "It gets a poster for any cat, and hers is still lost",
      "Now the note says the job, the facts and the shape",
      "The same printer, and now it's the poster she needed",
    ],
    actions: ["Print it", "Write a better note", "Print it"],
    alt: [
      "A woman gives the mole a note that says: a cat poster",
      "The poster shows a cat and says: I love cats",
      "The new note says to find her lost cat, that it's Miko from Rose Street, and to use big letters and few words",
      "The poster says LOST, with a cat, Miko and Rose Street 8",
    ],
    bare: "A cat poster",
    lines: [
      { part: "Job", says: ["A poster to find", "my lost cat"] },
      { part: "Facts", says: ["He's Miko,", "from 8 Rose Street"] },
      { part: "Shape", says: ["Big letters,", "few words"] },
    ],
    anyCat: "I love cats",
    lost: "LOST",
    details: ["Miko", "8 Rose Street"],
  },
}

const id: typeof en = {
  blocks: {
    captions: [
      "Seseorang membawa sebuah kata ke tukang cetak",
      "Kalau berdiri sendiri, kata ini disusun dari tiga balok",
      "Tukang cetak membaliknya dan cuma membaca nomor di belakang",
      "Ditanya soal huruf, yang dia punya cuma tiga nomor",
    ],
    actions: ["Potong katanya", "Balik baloknya", "Tanya soal huruf"],
    alt: [
      "Seekor tikus tanah berkacamata berdiri di balik meja kerja. Di atasnya ada kertas bertulisan strawberry",
      "Tiga balok kayu bertulisan st, raw, dan berry",
      "Di belakang balok tertulis 301, 1831, dan 8396. Tikus tanah memikirkan tiga nomor yang sama",
      "Pelanggan bertanya ada berapa huruf r. Tikus tanah melihat ketiga nomornya, dengan tanda tanya di atas kepala",
    ],
    question: "Huruf r ada berapa?",
  },
  nextBlock: {
    captions: [
      "Ini kalimatnya sampai sekarang. Lanjutannya apa?",
      "Tiap balok yang bisa dipasang punya peluang. Makin tinggi tiangnya, makin besar peluangnya",
      "Satu balok dipasang di ujung kalimat",
      "Sekarang dia melihat kalimat yang lebih panjang, lalu mulai lagi",
      "Begitu terus, sampai teksnya selesai",
    ],
    actions: ["Lihat pilihannya", "Pasang satu", "Lihat lagi", "Pasang satu"],
    alt: [
      "Sebaris balok bertulisan kucing itu ada di atas. Tempat berikutnya masih kosong",
      "Tiga balok berdiri di tiang yang tingginya beda: sofa paling tinggi dengan 60 dari 100, lalu meja 30 dan atap 10",
      "Balok sofa melompat ke tempat kosong, dan sesudahnya ada tempat kosong baru",
      "Tiga balok baru di atas tiang: dan dengan 50 dari 100, sambil 30, lagi 20",
      "Kalimatnya sekarang kucing itu ada di atas sofa dan, dan masih ada tempat untuk balok berikutnya",
    ],
    line: ["kucing", "itu", "ada", "di", "atas"],
    first: [
      { text: "sofa", chance: 60 },
      { text: "meja", chance: 30 },
      { text: "atap", chance: 10 },
    ],
    second: [
      { text: "dan", chance: 50 },
      { text: "sambil", chance: 30 },
      { text: "lagi", chance: 20 },
    ],
    outOf: (n: number) => `${n} dari 100`,
  },
  wheel: {
    captions: [
      "Anak kucingnya mau dinamai siapa? Luna dapat irisan paling lebar, Kevin paling tipis",
      "Sepuluh putaran: kebanyakan Luna, kadang Milo, Kevin sekali",
      "Turunkan temperature, dan Luna mengambil lebih dari tiga perempat roda",
      "Naikkan, dan lebar irisannya makin mirip. Kevin jadi jauh lebih sering keluar",
    ],
    actions: ["Putar sepuluh kali", "Turunkan", "Naikkan"],
    alt: [
      "Roda dengan tiga irisan, tersambung kabel ke kenop temperature yang menunjuk sedang: Luna 60 dari 100, Milo 30, dan Kevin 10",
      "Sepuluh kotak kecil menunjukkan hasilnya: enam kali Luna, tiga kali Milo, sekali Kevin",
      "Kenopnya rendah. Luna dapat 78 dari 100, Kevin cuma segaris tipis. Sepuluh putaran memberi delapan Luna dan dua Milo",
      "Kenopnya tinggi. Luna 47, Milo 33, dan Kevin 19. Sepuluh putaran memberi empat Luna, tiga Milo, dan tiga Kevin",
    ],
    heat: ["rendah", "sedang", "tinggi"],
    start: "Nama anak kucingku …",
    spins: "Sepuluh putaran",
  },
  desk: {
    captions: [
      "Kamu bilang ke tukang cetak: aku tidak bisa makan kacang. Catatannya ditaruh di meja",
      "Kamu terus mengobrol, dan mejanya makin penuh",
      "Kamu minta kue. Catatan itu butuh tempat, jadi yang paling lama jatuh",
      "Tukang cetak cuma melihat yang ada di meja, lalu mengusulkan kue kacang",
      "Bilang sekali lagi, dan catatannya kembali ada di meja",
    ],
    actions: [
      "Terus mengobrol",
      "Minta kue",
      "Lihat jawabannya",
      "Bilang lagi",
    ],
    alt: [
      "Satu catatan di meja panjang: gambar kacang yang dicoret merah",
      "Empat catatan memenuhi meja: dilarang kacang, beberapa orang, semangkuk sup, dan jam",
      "Catatan bergambar kue masuk dari kanan. Catatan kacang tergeletak di lantai",
      "Tikus tanah membayangkan kue dengan kacang di atasnya, dengan tanda silang",
      "Ada catatan baru dengan kacang dicoret di meja. Kuenya sekarang tanpa kacang, dengan tanda centang",
    ],
  },
  print: {
    captions: [
      "Halaman yang pernah dia pelajari: banyak soal Prancis, campur aduk soal Australia. Zanovia itu karangan, jadi tidak ada",
      "Ketiganya dicetak dengan huruf yang sama rapinya. Untuk Zanovia dia pakai kota yang sering dia lihat",
      "Seseorang mengeceknya. Cuma satu yang benar, dan dari posternya tidak kelihatan yang mana",
    ],
    actions: ["Cetak semua", "Cek jawabannya"],
    alt: [
      "Tiga tumpukan kertas. Untuk Prancis, tujuh halaman menyebut Paris. Untuk Australia, lima menyebut Sydney dan dua Canberra. Untuk Zanovia tidak ada apa-apa",
      "Tiga poster yang tampilannya sama: ibu kota Prancis Paris, Australia Sydney, Zanovia Paris",
      "Poster Prancis dapat tanda centang. Australia dapat tanda silang dan kata Canberra di bawahnya, Zanovia dapat tanda silang dan tulisan negaranya tidak ada",
    ],
    capital: "Ibu kota",
    places: ["Prancis", "Australia", "Zanovia"],
    cities: ["Paris", "Sydney", "Paris"],
    right: "Canberra",
    truth: ["Paris", "Canberra", "tidak ada"],
    nothing: "kosong",
  },
  order: {
    captions: [
      "Catatan yang isinya hampir kosong",
      "Hasilnya poster yang cocok untuk kucing siapa saja, dan kucingnya tetap hilang",
      "Sekarang catatannya menyebut tugas, fakta, dan bentuknya",
      "Tukang cetaknya sama, tapi kali ini posternya pas",
    ],
    actions: ["Cetak", "Tulis catatan yang lebih jelas", "Cetak"],
    alt: [
      "Seorang perempuan memberi tikus tanah catatan bertulisan: poster kucing",
      "Posternya bergambar kucing dan bertulisan: aku suka kucing",
      "Catatan barunya meminta poster untuk mencari kucing hilang, menyebut Miko dari Jalan Mawar, dan minta tulisan besar dengan sedikit kata",
      "Posternya bertulisan HILANG, dengan gambar kucing, Miko, dan Jalan Mawar 8",
    ],
    bare: "Poster kucing",
    lines: [
      { part: "Tugas", says: ["Poster untuk mencari", "kucingku"] },
      { part: "Fakta", says: ["Namanya Miko,", "dari Jalan Mawar 8"] },
      { part: "Bentuk", says: ["Tulisan besar,", "sedikit kata"] },
    ],
    anyCat: "Aku suka kucing",
    lost: "HILANG",
    details: ["Miko", "Jalan Mawar 8"],
  },
}

export const words = { en, id }
