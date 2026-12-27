// The words in the LLM drawings. They load with the lessons that use them.
const en = {
  blocks: {
    captions: [
      "Someone brings a word to the printer",
      "The shop has no block for the whole word, so it's put together from three",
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
      "And again, until the text is done",
    ],
    actions: ["Look at the options", "Place one", "Look again", "Place one"],
    alt: [
      "Blocks in a row say the cat sat on the. The next spot is empty",
      "Three blocks stand on columns of different heights: mat is the highest with 60 in 100, then sofa with 30 and roof with 10",
      "The block mat jumped to the empty spot, and there's a new empty spot after it",
      "Three new blocks on columns: and with 50 in 100, all with 30, again with 20",
      "The line now says the cat sat on the mat and",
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
      "I'd like a cup of … Coffee has the widest slice, soup the thinnest",
      "Ten spins: mostly coffee, sometimes tea, soup once",
      "Turn the temperature down and coffee takes nearly the whole wheel",
      "Turn it up and the slices get more alike. Soup comes up far more often",
    ],
    actions: ["Spin it", "Turn it down", "Turn it up"],
    alt: [
      "A wheel with three slices next to a thermometer in the middle: coffee takes 60 of 100, tea 30 and soup 10",
      "Ten small squares show the results: six times coffee, three times tea, once soup",
      "The thermometer is low. Coffee has 78 of 100, soup is a thin line. Ten spins give coffee eight times and tea twice",
      "The thermometer is high. Coffee has 47, tea 33 and soup 19. Ten spins give coffee four times, tea three times and soup three times",
    ],
    heat: ["middle", "low", "high"],
    names: ["coffee", "tea", "soup"],
    short: ["c", "t", "s"],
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
      "The pages it learned from: many about France, a mix about Australia, none about Narnia",
      "It prints all three in the same neat letters",
      "Someone looks it up. Only one is right, and the posters didn't show which",
    ],
    actions: ["Print them", "Look it up"],
    alt: [
      "Three piles of paper. For France, six pages say Paris. For Australia, four say Sydney and three say Canberra. For Narnia there's nothing",
      "Three posters that look the same: the capital of France is Paris, of Australia is Sydney, of Narnia is Paris",
      "The France poster has a check mark. Australia and Narnia have a cross",
    ],
    capital: "Capital of",
    places: ["France", "Australia", "Narnia"],
    cities: ["Paris", "Sydney", "Paris"],
    right: "Canberra",
    nothing: "no pages",
  },
  order: {
    captions: [
      "A note with almost nothing on it",
      "It gets a poster that fits any cat, and hers is still lost",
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
      "Tidak ada balok untuk kata sepanjang itu, jadi disusun dari tiga balok",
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
      "Ini kalimatnya sejauh ini. Lanjutannya apa?",
      "Tiap balok yang mungkin punya peluang. Makin tinggi, makin mungkin",
      "Satu balok dipasang di ujung kalimat",
      "Sekarang dia melihat kalimat yang lebih panjang, lalu mulai lagi",
      "Begitu terus, sampai teksnya selesai",
    ],
    actions: ["Lihat pilihannya", "Pasang satu", "Lihat lagi", "Pasang satu"],
    alt: [
      "Sebaris balok bertulisan kucing itu tidur di atas. Tempat berikutnya masih kosong",
      "Tiga balok berdiri di tiang yang tingginya beda: sofa paling tinggi dengan 60 dari 100, lalu meja 30 dan atap 10",
      "Balok sofa melompat ke tempat kosong, dan sesudahnya ada tempat kosong baru",
      "Tiga balok baru di atas tiang: dan dengan 50 dari 100, sambil 30, lagi 20",
      "Kalimatnya sekarang kucing itu tidur di atas sofa dan",
    ],
    line: ["kucing", "itu", "tidur", "di", "atas"],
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
      "Aku mau secangkir … Kopi dapat irisan paling lebar, sup paling tipis",
      "Sepuluh putaran: kebanyakan kopi, kadang teh, sup sekali",
      "Turunkan temperature, dan kopi mengambil hampir seluruh roda",
      "Naikkan, dan lebar irisannya makin mirip. Sup jadi jauh lebih sering keluar",
    ],
    actions: ["Putar rodanya", "Turunkan", "Naikkan"],
    alt: [
      "Roda dengan tiga irisan di sebelah termometer yang ada di tengah: kopi 60 dari 100, teh 30, dan sup 10",
      "Sepuluh kotak kecil menunjukkan hasilnya: enam kali kopi, tiga kali teh, sekali sup",
      "Termometernya rendah. Kopi dapat 78 dari 100, sup cuma segaris tipis. Sepuluh putaran memberi delapan kopi dan dua teh",
      "Termometernya tinggi. Kopi 47, teh 33, dan sup 19. Sepuluh putaran memberi empat kopi, tiga teh, dan tiga sup",
    ],
    heat: ["sedang", "rendah", "tinggi"],
    names: ["kopi", "teh", "sup"],
    short: ["k", "t", "s"],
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
      "Halaman yang pernah dia pelajari: banyak soal Prancis, campur aduk soal Australia, tidak ada soal Narnia",
      "Ketiganya dicetak dengan huruf yang sama rapinya",
      "Seseorang mengeceknya. Cuma satu yang benar, dan dari posternya tidak kelihatan yang mana",
    ],
    actions: ["Cetak semua", "Cek jawabannya"],
    alt: [
      "Tiga tumpukan kertas. Untuk Prancis, enam halaman menyebut Paris. Untuk Australia, empat menyebut Sydney dan tiga Canberra. Untuk Narnia tidak ada apa-apa",
      "Tiga poster yang tampilannya sama: ibu kota Prancis Paris, Australia Sydney, Narnia Paris",
      "Poster Prancis dapat tanda centang. Australia dan Narnia dapat tanda silang",
    ],
    capital: "Ibu kota",
    places: ["Prancis", "Australia", "Narnia"],
    cities: ["Paris", "Sydney", "Paris"],
    right: "Canberra",
    nothing: "tidak ada",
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
      "Catatan barunya meminta poster untuk mencari kucing hilang, menyebut Miko dari Jalan Mawar, dan minta huruf besar dengan sedikit kata",
      "Posternya bertulisan HILANG, dengan gambar kucing, Miko, dan Jalan Mawar 8",
    ],
    bare: "Poster kucing",
    lines: [
      { part: "Tugas", says: ["Poster untuk mencari", "kucingku"] },
      { part: "Fakta", says: ["Namanya Miko,", "dari Jalan Mawar 8"] },
      { part: "Bentuk", says: ["Huruf besar,", "sedikit kata"] },
    ],
    anyCat: "Aku suka kucing",
    lost: "HILANG",
    details: ["Miko", "Jalan Mawar 8"],
  },
}

export const words = { en, id }
