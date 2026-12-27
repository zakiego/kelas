// The words in the machine learning drawings. They load with the lessons that use
// them.
const en = {
  examples: {
    captions: [
      "The robot has never heard what a house costs",
      "It sees three houses with the price each one sold for",
      "It looks for what they have in common: about 200 for each room",
      "Nobody told it about this house, and it still has a guess",
    ],
    actions: ["Show the prices", "Let it learn", "Bring a new house"],
    alt: [
      "Three houses with one, two and three lit windows. Their price tags say a question mark, and so does the robot's thought",
      "The tags say 210, 380 and 610. Each price is now a dot in the robot's thought",
      "A straight line runs close to the three dots",
      "A house with four windows arrives. The robot gives it a tag that says 800, right on its line",
    ],
  },
  oneKnob: {
    captions: [
      "The higher the roof, the higher the price. At 100 a room, the rope is too low",
      "At 280 it hangs far above the roofs",
      "At 200 it touches all four roofs, almost",
    ],
    actions: ["Turn it up", "Turn it back a bit"],
    alt: [
      "A robot holds a knob next to four houses, each taller than the last. A rope that starts at the ground cuts through the houses",
      "The knob points further right and the rope is steep, high above every roof",
      "The knob points straight up and the rope runs along the tips of the roofs",
    ],
    unit: "per room",
  },
  squares: {
    captions: [
      "The line misses these houses by 1, 2 and 4",
      "Each miss becomes a square: 1, 4 and 16 tiles. The big miss takes over",
      "Share all 21 tiles evenly and every house gets 7. That's the loss",
    ],
    actions: ["Make squares", "Share them"],
    alt: [
      "A line runs over three houses. It's 1 above the first roof, 2 below the second and 4 above the third. Each miss lies below its house as a row of tiles",
      "Below each house lies a square of tiles, as wide as its miss. The third one is far bigger than the others",
      "The 21 tiles now lie in three equal rows of 7",
    ],
    tiles: (n: number) => (n === 1 ? "1 tile" : `${n} tiles`),
  },
  fog: {
    captions: [
      "The robot wants the lowest spot, but it only sees its own feet",
      "It feels around: higher on the left, lower on the right",
      "So it goes right, and feels again",
      "Here it's higher on both sides, so it stops",
      "The fog lifts. That was the valley, and it never saw it",
    ],
    actions: ["Feel the ground", "Step down", "Keep going", "Lift the fog"],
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
      "Three walks from the same flag, each with another step size",
      "Tiny steps: five of them, and it's still high up",
      "Huge steps: over the valley, and higher each time",
      "Fitting steps: they get shorter by themselves where it's less steep",
    ],
    actions: ["Take tiny steps", "Take huge steps", "Take fitting steps"],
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
      "Five houses, and we know what each one sold for",
      "Two go under a sheet before the robot sees them",
      "It learns from the other three",
      "Then it guesses the two it never saw",
      "Off come the sheets. These two show how good it really is",
    ],
    actions: ["Cover two", "Let it learn", "Ask for a guess", "Take them off"],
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
      "Robot ini belum pernah dengar harga rumah",
      "Dia melihat tiga rumah beserta harga jualnya",
      "Dia mencari persamaannya: kira-kira 200 untuk tiap kamar",
      "Tidak ada yang memberi tahu harga rumah ini, tapi dia tetap bisa menebak",
    ],
    actions: ["Tunjukkan harganya", "Biarkan dia belajar", "Bawa rumah baru"],
    alt: [
      "Tiga rumah dengan satu, dua, dan tiga jendela menyala. Label harganya berisi tanda tanya, begitu juga isi pikiran si robot",
      "Labelnya berisi 210, 380, dan 610. Tiap harga sekarang jadi satu titik di pikiran si robot",
      "Sebuah garis lurus lewat dekat ketiga titik itu",
      "Datang rumah dengan empat jendela. Robot memberinya label 800, tepat di garisnya",
    ],
  },
  oneKnob: {
    captions: [
      "Makin tinggi atapnya, makin mahal rumahnya. Di 100 per kamar, talinya terlalu rendah",
      "Di 280, talinya jauh di atas atap",
      "Di 200, talinya hampir menyentuh keempat atap",
    ],
    actions: ["Naikkan", "Turunkan sedikit"],
    alt: [
      "Robot memegang kenop di dekat empat rumah yang makin lama makin tinggi. Tali yang mulai dari tanah memotong rumah-rumah itu",
      "Kenopnya menunjuk lebih ke kanan dan talinya curam, jauh di atas semua atap",
      "Kenopnya menunjuk lurus ke atas dan talinya melewati ujung semua atap",
    ],
    unit: "per kamar",
  },
  squares: {
    captions: [
      "Garis ini meleset 1, 2, dan 4 dari rumah-rumah ini",
      "Tiap selisih jadi kotak: 1, 4, dan 16 ubin. Selisih yang besar paling terasa",
      "Semua 21 ubin dibagi rata, dan tiap rumah dapat 7. Itulah loss",
    ],
    actions: ["Jadikan kotak", "Bagi rata"],
    alt: [
      "Sebuah garis melewati tiga rumah. Jaraknya 1 di atas atap pertama, 2 di bawah atap kedua, dan 4 di atas atap ketiga. Tiap selisih ada di bawah rumahnya sebagai deretan ubin",
      "Di bawah tiap rumah ada kotak dari ubin, selebar selisihnya. Yang ketiga jauh lebih besar dari yang lain",
      "Ke-21 ubinnya sekarang jadi tiga baris yang sama, masing-masing 7",
    ],
    tiles: (n) => `${n} ubin`,
  },
  fog: {
    captions: [
      "Robot mau ke tempat paling rendah, tapi cuma kakinya yang kelihatan",
      "Dia meraba sekitarnya: ke kiri naik, ke kanan turun",
      "Jadi dia ke kanan, lalu meraba lagi",
      "Di sini ke kiri dan ke kanan sama-sama naik, jadi dia berhenti",
      "Kabutnya hilang. Ternyata itu lembahnya, dan dia tidak pernah melihatnya",
    ],
    actions: ["Raba tanahnya", "Turun", "Jalan terus", "Hilangkan kabut"],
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
      "Tiga perjalanan dari bendera yang sama, tapi ukuran langkahnya beda",
      "Langkah kecil: sudah lima kali, dan dia masih di atas",
      "Langkah raksasa: melompati lembah, dan makin lama makin tinggi",
      "Langkah yang pas: makin landai tanahnya, langkahnya memendek sendiri",
    ],
    actions: ["Langkah kecil", "Langkah raksasa", "Langkah yang pas"],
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
      "Lima rumah, dan kita tahu masing-masing laku berapa",
      "Dua di antaranya ditutup kain sebelum robot melihatnya",
      "Dia belajar dari tiga yang lain",
      "Lalu dia menebak dua rumah yang belum pernah dia lihat",
      "Kainnya dibuka. Dua rumah ini menunjukkan seberapa bagus dia sebenarnya",
    ],
    actions: [
      "Tutup dua",
      "Biarkan dia belajar",
      "Minta tebakan",
      "Buka kainnya",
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
