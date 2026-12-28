// The words in the machine learning drawings. They load with the lessons that use
// them.
const en = {
  examples: {
    captions: [
      "The robot has three houses, but no prices yet. So it can't say what a house costs",
      "Now it gets the price of each house: 210, 380 and 610. Each house is one example, and one dot in its chart",
      "It looks for a rule that fits all three examples. About 200 per room comes close to each price, and that rule is the model",
      "A house with 4 rooms wasn't in the examples. With the model, the robot can still guess its price: 4 × 200 = 800",
    ],
    actions: ["Show the prices", "Train the model", "Bring a new house"],
    alt: [
      "Three houses with one, two and three lit windows. Their price tags say a question mark, and so does the robot's thought",
      "The tags say 210, 380 and 610. Each price is now a dot in the robot's thought",
      "A straight line runs close to the three dots",
      "A house with four windows arrives. The robot gives it a tag that says 800, right on its line",
    ],
  },
  oneKnob: {
    captions: [
      "A higher roof means a higher price. With the knob at 100 per room, the rope runs below the roofs, so every guess is too low",
      "At 280 per room, the rope hangs far above the roofs. Now every guess is too high",
      "At 200 per room, the rope comes close to all four roofs. So with this value, the guesses are close to the real prices",
    ],
    actions: ["Turn the knob up", "Turn it down a bit"],
    alt: [
      "A robot holds a knob next to four houses, each taller than the last. A rope that starts at the ground cuts through the houses",
      "The knob points further right and the rope is steep, high above every roof",
      "The knob points straight up and the rope runs along the tips of the roofs",
    ],
    unit: "per room",
  },
  squares: {
    captions: [
      "The line is 1, 2 and 4 away from the three real prices. The tiles under a house show its miss",
      "Each miss is squared: 1 × 1 = 1, 2 × 2 = 4 and 4 × 4 = 16 tiles. Now the biggest miss has most of the tiles",
      "There are 21 tiles together, and 21 / 3 houses = 7. That average is the loss",
    ],
    actions: ["Square the misses", "Take the average"],
    alt: [
      "A line runs over three houses. It's 1 above the first roof, 2 below the second and 4 above the third. Each miss lies below its house as a row of tiles",
      "Below each house lies a square of tiles, as wide as its miss. The third one is far bigger than the others",
      "The 21 tiles now lie in three equal rows of 7",
    ],
    tiles: (n: number) => (n === 1 ? "1 tile" : `${n} tiles`),
  },
  fog: {
    captions: [
      "The robot wants to get to the lowest loss, but in the fog it only sees the ground at its feet",
      "It checks both sides. The ground goes up on the left and down on the right, so the loss is lower on the right",
      "It takes a step to the right, and will check both sides again there",
      "Here the ground goes up on both sides. A step can't make the loss lower anymore, so the robot stops",
      "Without the fog you can see that this is the bottom of the valley. The robot got there by only checking the ground next to it",
    ],
    actions: ["Check both sides", "Step down", "Keep going", "Lift the fog"],
    alt: [
      "A robot stands on a slope. Thick fog hides everything but the ground around it",
      "A sign on its left points up and one on its right points down",
      "The robot is further down, with footprints behind it. The fog moved along",
      "Signs on both sides point up",
      "Without the fog you see two hills, and the robot at the lowest point between them",
    ],
    higher: "higher",
    lower: "lower",
  },
  strides: {
    captions: [
      "The robot starts at the flag. It makes three walks from here, each with another learning rate",
      "This learning rate is too small. After five steps, the robot is still high up",
      "This learning rate is too big. Every step goes past the lowest point and ends higher than the one before",
      "This learning rate fits. Near the lowest point the ground is less steep, so the steps get shorter by themselves",
    ],
    actions: ["Take small steps", "Take big steps", "Take steps that fit"],
    alt: [
      "A robot stands by a flag on the left side of a valley",
      "Five dots close together, and the robot is just past the flag",
      "Three long jumps from one side of the valley to the other. The robot lands higher than the flag",
      "Five jumps, each shorter than the one before, end at the bottom of the valley",
    ],
    start: "start",
  },
  covers: {
    captions: [
      "You know the price of five houses. All five could be examples for the model",
      "Two of them go under a sheet before training. They're the test set, and the robot doesn't get their prices",
      "The robot learns from the prices of the other three houses. They're the training set",
      "Now it guesses the prices of the two houses it didn't learn from: 400 and 800",
      "The real prices are 390 and 790, so both guesses are only 10 off. The model also works for houses it never saw",
    ],
    actions: [
      "Cover two houses",
      "Train the model",
      "Ask for a guess",
      "Show the real prices",
    ],
    alt: [
      "A row of five houses with price tags, and a robot in front of them",
      "The second and fourth house are under a sheet, and their prices are gone",
      "Dotted lines run from the three other prices to the robot",
      "Under the covered houses are the robot's guesses: 400 and 800",
      "The sheets are off. The real prices are 390 and 790, each 10 away from the guess",
    ],
    guess: "guesses",
  },
}

const id: typeof en = {
  examples: {
    captions: [
      "Robot ini punya tiga rumah, tapi belum tahu harganya. Jadi dia belum bisa bilang berapa harga sebuah rumah",
      "Sekarang dia diberi harga setiap rumah: 210, 380, dan 610. Satu rumah adalah satu contoh, dan satu titik di grafiknya",
      "Dia mencari aturan yang cocok dengan ketiga contoh. Kira-kira 200 per kamar mendekati semua harga, dan aturan itulah modelnya",
      "Rumah dengan 4 kamar tidak ada di contoh. Dengan modelnya, robot tetap bisa menebak harganya: 4 × 200 = 800",
    ],
    actions: ["Tunjukkan harganya", "Latih modelnya", "Bawa rumah baru"],
    alt: [
      "Tiga rumah dengan satu, dua, dan tiga jendela menyala. Label harganya berisi tanda tanya, begitu juga isi pikiran si robot",
      "Labelnya berisi 210, 380, dan 610. Tiap harga sekarang jadi satu titik di pikiran si robot",
      "Sebuah garis lurus lewat dekat ketiga titik itu",
      "Datang rumah dengan empat jendela. Robot memberinya label 800, tepat di garisnya",
    ],
  },
  oneKnob: {
    captions: [
      "Atap yang lebih tinggi berarti harga yang lebih mahal. Kalau kenopnya di 100 per kamar, talinya ada di bawah ujung atap, jadi semua tebakan terlalu rendah",
      "Di 280 per kamar, talinya jauh di atas atap. Sekarang semua tebakan terlalu tinggi",
      "Di 200 per kamar, talinya dekat dengan keempat atap. Jadi dengan nilai ini, tebakannya dekat dengan harga asli",
    ],
    actions: ["Naikkan kenopnya", "Turunkan sedikit"],
    alt: [
      "Robot memegang kenop di dekat empat rumah yang makin lama makin tinggi. Tali yang mulai dari tanah memotong rumah-rumah itu",
      "Kenopnya menunjuk lebih ke kanan dan talinya curam, jauh di atas semua atap",
      "Kenopnya menunjuk lurus ke atas dan talinya melewati ujung semua atap",
    ],
    unit: "per kamar",
  },
  squares: {
    captions: [
      "Garisnya berjarak 1, 2, dan 4 dari ketiga harga asli. Ubin di bawah setiap rumah menunjukkan selisihnya",
      "Setiap selisih dikuadratkan: 1 × 1 = 1, 2 × 2 = 4, dan 4 × 4 = 16 ubin. Sekarang sebagian besar ubinnya dari selisih terbesar",
      "Semuanya ada 21 ubin, dan 21 / 3 rumah = 7. Rata-rata itulah loss-nya",
    ],
    actions: ["Kuadratkan selisihnya", "Hitung rata-ratanya"],
    alt: [
      "Sebuah garis melewati tiga rumah. Jaraknya 1 di atas atap pertama, 2 di bawah atap kedua, dan 4 di atas atap ketiga. Tiap selisih ada di bawah rumahnya sebagai deretan ubin",
      "Di bawah tiap rumah ada kotak dari ubin, selebar selisihnya. Yang ketiga jauh lebih besar dari yang lain",
      "Ke-21 ubinnya sekarang jadi tiga baris yang sama, masing-masing 7",
    ],
    tiles: (n) => `${n} ubin`,
  },
  fog: {
    captions: [
      "Robot mau ke loss terkecil, tapi di dalam kabut cuma tanah di kakinya yang kelihatan",
      "Dia mengecek kedua sisi. Tanahnya naik di kiri dan turun di kanan, jadi loss-nya lebih kecil di kanan",
      "Dia melangkah ke kanan, dan di sana dia akan mengecek kedua sisi lagi",
      "Di sini tanahnya naik di kedua sisi. Satu langkah lagi tidak bisa membuat loss lebih kecil, jadi robotnya berhenti",
      "Tanpa kabut, terlihat bahwa ini dasar lembahnya. Robot sampai di sini cuma dengan mengecek tanah di sebelahnya",
    ],
    actions: ["Cek kedua sisi", "Turun", "Jalan terus", "Hilangkan kabut"],
    alt: [
      "Robot berdiri di lereng. Kabut tebal menutupi semuanya kecuali tanah di sekitarnya",
      "Tanda di kirinya menunjuk ke atas, dan yang di kanannya menunjuk ke bawah",
      "Robot sudah lebih rendah, dengan jejak kaki di belakangnya. Kabutnya ikut bergerak",
      "Tanda di kedua sisinya menunjuk ke atas",
      "Tanpa kabut terlihat dua bukit, dan robot ada di titik paling rendah di antaranya",
    ],
    higher: "naik",
    lower: "turun",
  },
  strides: {
    captions: [
      "Robot mulai dari bendera. Dari sini dia berjalan tiga kali, masing-masing dengan learning rate yang berbeda",
      "Learning rate ini terlalu kecil. Setelah lima langkah, robotnya masih tinggi di atas",
      "Learning rate ini terlalu besar. Setiap langkah melewati titik terendah dan berakhir lebih tinggi dari sebelumnya",
      "Learning rate ini pas. Di dekat titik terendah tanahnya lebih landai, jadi langkahnya memendek sendiri",
    ],
    actions: ["Langkah kecil", "Langkah besar", "Langkah yang pas"],
    alt: [
      "Robot berdiri di dekat bendera di sisi kiri lembah",
      "Lima titik yang berdekatan, dan robot baru sedikit melewati bendera",
      "Tiga lompatan panjang dari satu sisi lembah ke sisi lainnya. Robot mendarat lebih tinggi dari bendera",
      "Lima lompatan yang makin pendek, berakhir di dasar lembah",
    ],
    start: "mulai",
  },
  covers: {
    captions: [
      "Kamu tahu harga lima rumah. Kelimanya bisa jadi contoh untuk modelnya",
      "Sebelum training, dua di antaranya ditutup kain. Itulah test set, dan robot tidak diberi tahu harganya",
      "Robot belajar dari harga tiga rumah lainnya. Itulah training set",
      "Sekarang dia menebak harga dua rumah yang tidak dipelajarinya: 400 dan 800",
      "Harga aslinya 390 dan 790, jadi kedua tebakan cuma meleset 10. Modelnya juga bisa dipakai untuk rumah yang belum pernah dilihatnya",
    ],
    actions: [
      "Tutup dua rumah",
      "Latih modelnya",
      "Minta tebakan",
      "Tunjukkan harga aslinya",
    ],
    alt: [
      "Sebaris lima rumah dengan label harga, dan robot di depannya",
      "Rumah kedua dan keempat tertutup kain, dan harganya tidak kelihatan",
      "Garis putus-putus menghubungkan tiga harga lainnya ke robot",
      "Di bawah rumah yang tertutup ada tebakan robot: 400 dan 800",
      "Kainnya sudah dibuka. Harga aslinya 390 dan 790, masing-masing beda 10 dari tebakan",
    ],
    guess: "tebakan",
  },
}

export const words = { en, id }
