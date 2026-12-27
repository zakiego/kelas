// The words in the password drawings. They load with the lessons that use them.
const en = {
  names: { ana: "Ana", budi: "Budi", siti: "Siti", thief: "Thief" },
  site: "The site",
  samePrint: {
    captions: [
      "The site keeps a print of every password, and never the password",
      "A thief copies the whole list. A print can't be turned back",
      "But Ana and Siti have the same print, so they have the same password",
      "The thief made prints of popular passwords long ago. One of them fits both",
    ],
    actions: ["Let it get stolen", "Look closely", "Get the ready-made list"],
    alt: [
      "Behind a counter hang three cards: Ana, Siti and Budi, each with a fingerprint and no password. Next door, in the dark, a thief stands at an empty board",
      "Copies of the three cards hang on the thief's board. The site still has its own",
      "On the board, a red thread runs from Ana's print to Siti's, with an equals sign on it. Budi's print is different",
      "Below them hang the thief's own cards, with prints for qwerty, sunflower and 123456. Red threads run from sunflower to Ana and to Siti. Nothing fits Budi",
    ],
  },
  salted: {
    captions: [
      "Ana and Siti pick the same password again. This time each gets a salt of her own",
      "The salt goes in with the password, and the two prints come out different",
      "The thief copies everything, salts too. The ready-made list fits nobody",
      "Now every guess has to be made again for each person, with that person's salt",
    ],
    actions: ["Add the salt", "Let it get stolen", "Watch the thief work"],
    alt: [
      "Two cards, for Ana and Siti, both with the word sunflower. Above each one is a salt shaker of its own, marked k3v9 and p7qz. There are no prints yet",
      "The shakers are tipped over the cards. Each card has a print now, and there's a not equal sign between them. The words are gone",
      "Copies of both cards and both shakers are on the thief's board. The ready-made card for sunflower is crossed out",
      "Under each of the two cards stands its own tall pile of guesses, each one with that person's salt on it. The thief looks unhappy",
    ],
  },
  slowLock: {
    captions: [
      "Two locks. One turns quickly, the other needs its time",
      "Ana has the right key. She needs one turn, so she hardly notices",
      "A thief brings a whole cart of keys. At the quick lock they've tried them all on the first day",
      "At the slow lock every single key takes a moment. 200 days later the cart is still full",
    ],
    actions: ["Let Ana in", "Bring the thief", "Go to the slow lock"],
    alt: [
      "Two doors next to each other. The left one has a small latch and is called SHA-256. The right one is a heavy vault door with cogwheels, called Argon2id. Ana stands between them with a key",
      "Ana holds up her key. Both doors are open, with a check mark on each",
      "At the left door, a thief stands behind an empty cart. A big heap of used keys lies on the floor, and the door is open. The calendar says day 1",
      "At the right door the thief has grown a long gray beard. The cart is still full, a few keys lie on the floor, a spider hangs from a thread, and the calendar says day 200. The door is shut",
    ],
    day: (n: number) => `day ${n}`,
  },
  spareKey: {
    captions: [
      "Ana forgot her password, so the site makes a spare key and mails it",
      "The key works once. After that it's worth nothing",
      "Later a thief finds the old mail. The key is used up, and the door stays shut",
      "But the thief can ask for a new one. Whoever can open Ana's mail gets a key that works",
    ],
    actions: ["Use the key", "Wait a week", "Ask for a new one"],
    alt: [
      "Ana stands at a locked door. The site's clerk leans out of a window, and an envelope with a key in it flies to Ana's mailbox",
      "Ana is inside and waves from the open door. The key on the ground is broken in two",
      "It's night. The thief stands at the mailbox with the broken key, in front of the shut door. The door has a cross on it",
      "The thief says: I'm Ana, I forgot it. A new key goes from the clerk to the mailbox, and the thief standing there holds it. The door is open for them, and Ana is nowhere to be seen",
    ],
    mailbox: "Ana's mail",
    lie: "I'm Ana, I forgot it",
  },
}

const id: typeof en = {
  names: { ana: "Ana", budi: "Budi", siti: "Siti", thief: "Pencuri" },
  site: "Situsnya",
  samePrint: {
    captions: [
      "Situs menyimpan sidik jari dari tiap password, dan tidak pernah password-nya",
      "Pencuri menyalin seluruh daftarnya. Sidik jari tidak bisa dikembalikan",
      "Tapi sidik jari Ana dan Siti sama, jadi password mereka juga sama",
      "Dari dulu pencuri sudah menyiapkan sidik jari password populer. Salah satunya cocok untuk keduanya",
    ],
    actions: ["Biarkan dicuri", "Lihat baik-baik", "Ambil daftar siap pakai"],
    alt: [
      "Di belakang meja layanan ada tiga kartu: Ana, Siti, dan Budi, masing-masing dengan sidik jari dan tanpa password. Di sebelahnya, di tempat gelap, pencuri berdiri di depan papan kosong",
      "Salinan ketiga kartu itu tergantung di papan pencuri. Kartu milik situs masih ada",
      "Di papan, benang merah menghubungkan sidik jari Ana dan Siti, dengan tanda sama dengan. Sidik jari Budi berbeda",
      "Di bawahnya tergantung kartu milik pencuri, dengan sidik jari untuk qwerty, sunflower, dan 123456. Benang merah menghubungkan sunflower ke Ana dan ke Siti. Tidak ada yang cocok untuk Budi",
    ],
  },
  salted: {
    captions: [
      "Ana dan Siti kembali memilih password yang sama. Kali ini masing-masing mendapat salt sendiri",
      "Salt-nya masuk bersama password, dan kedua sidik jarinya jadi berbeda",
      "Pencuri menyalin semuanya, termasuk salt-nya. Daftar siap pakainya tidak cocok untuk siapa pun",
      "Sekarang tiap tebakan harus dibuat ulang untuk tiap orang, dengan salt milik orang itu",
    ],
    actions: ["Tambahkan salt", "Biarkan dicuri", "Lihat pencuri bekerja"],
    alt: [
      "Dua kartu, untuk Ana dan Siti, dua-duanya bertuliskan sunflower. Di atas masing-masing ada wadah garam sendiri, bertanda k3v9 dan p7qz. Belum ada sidik jari",
      "Wadah garamnya dimiringkan di atas kartu. Sekarang tiap kartu punya sidik jari, dan di antaranya ada tanda tidak sama dengan. Tulisannya sudah hilang",
      "Salinan kedua kartu dan kedua wadah garam ada di papan pencuri. Kartu siap pakai untuk sunflower dicoret",
      "Di bawah tiap kartu ada tumpukan tebakan yang tinggi, masing-masing dengan salt milik orang itu. Pencurinya tampak kesal",
    ],
  },
  slowLock: {
    captions: [
      "Dua gembok. Yang satu berputar cepat, yang satu lagi perlu waktu",
      "Ana punya kunci yang benar. Cukup sekali putar, jadi hampir tidak terasa",
      "Pencuri membawa segerobak kunci. Di gembok cepat, semuanya sudah dicoba di hari pertama",
      "Di gembok lambat, tiap kunci perlu waktu. 200 hari kemudian gerobaknya masih penuh",
    ],
    actions: [
      "Biarkan Ana masuk",
      "Datangkan pencuri",
      "Pindah ke gembok lambat",
    ],
    alt: [
      "Dua pintu bersebelahan. Pintu kiri punya gerendel kecil dan bernama SHA-256. Pintu kanan adalah pintu brankas berat dengan roda gigi, bernama Argon2id. Ana berdiri di antaranya dengan sebuah kunci",
      "Ana mengangkat kuncinya. Kedua pintu terbuka, masing-masing dengan tanda centang",
      "Di pintu kiri, pencuri berdiri di balik gerobak kosong. Setumpuk besar kunci bekas ada di lantai, dan pintunya terbuka. Kalendernya menunjukkan hari 1",
      "Di pintu kanan, janggut pencuri sudah panjang dan beruban. Gerobaknya masih penuh, cuma beberapa kunci di lantai, seekor laba-laba bergelantung, dan kalendernya menunjukkan hari 200. Pintunya tertutup",
    ],
    day: (n) => `hari ${n}`,
  },
  spareKey: {
    captions: [
      "Ana lupa password, jadi situs membuat kunci cadangan dan mengirimnya lewat email",
      "Kuncinya cuma berlaku sekali. Setelah itu tidak ada gunanya lagi",
      "Lama setelahnya, pencuri menemukan email itu. Kuncinya sudah terpakai, dan pintunya tetap tertutup",
      "Tapi pencuri bisa minta yang baru. Siapa pun yang bisa membuka email Ana mendapat kunci yang berlaku",
    ],
    actions: ["Pakai kuncinya", "Tunggu seminggu", "Minta yang baru"],
    alt: [
      "Ana berdiri di depan pintu terkunci. Petugas situs muncul di jendela, dan amplop berisi kunci terbang ke kotak surat Ana",
      "Ana sudah di dalam dan melambai dari pintu yang terbuka. Kunci di tanah patah jadi dua",
      "Malam hari. Pencuri berdiri di kotak surat dengan kunci yang patah, di depan pintu yang tertutup. Ada tanda silang di pintunya",
      "Pencuri bilang: aku Ana, aku lupa. Kunci baru pergi dari petugas ke kotak surat, dan pencuri yang berdiri di sana memegangnya. Pintunya terbuka untuk dia, dan Ana tidak terlihat",
    ],
    mailbox: "Email Ana",
    lie: "Aku Ana, aku lupa",
  },
}

export const words = { en, id }
