// The words in the password drawings. They load with the lessons that use them.
const en = {
  names: { ana: "Ana", budi: "Budi", siti: "Siti", thief: "Thief" },
  site: "The site",
  samePrint: {
    captions: [
      "The site stores a hash of every password, drawn as a fingerprint. The passwords themselves aren't stored anywhere",
      "A thief copies the whole list. They can't turn a hash back into a password",
      "But the hashes of Ana and Siti are the same. So the thief knows that they have the same password",
      "The thief hashed popular passwords before. The hash of sunflower is the same as Ana's and Siti's, so now they know both passwords",
    ],
    actions: ["Steal the list", "Compare the hashes", "Try popular passwords"],
    alt: [
      "Behind a counter hang three cards: Ana, Siti and Budi, each with a fingerprint and no password. Next door, in the dark, a thief stands at an empty board",
      "Copies of the three cards hang on the thief's board. The site still has its own",
      "On the board, a red thread runs from Ana's print to Siti's, with an equals sign on it. Budi's print is different",
      "Below them hang the thief's own cards, with prints for qwerty, sunflower and 123456. Red threads run from sunflower to Ana and to Siti. Nothing fits Budi",
    ],
  },
  salted: {
    captions: [
      "Ana and Siti choose the same password again. This time each of them gets a salt of her own: k3v9 and p7qz",
      "The site hashes each salt together with the password. Now the two hashes are different",
      "The thief copies everything, with the salts. Their own hash of sunflower was made without a salt, so it matches nobody",
      "So the thief has to guess with Ana's salt, and then make every guess again with Siti's salt",
    ],
    actions: ["Add the salt", "Steal the list", "Start guessing"],
    alt: [
      "Two cards, for Ana and Siti, both with the word sunflower. Above each one is a salt shaker of its own, marked k3v9 and p7qz. There are no prints yet",
      "The shakers are tipped over the cards. Each card has a print now, and there's a not equal sign between them. The words are gone",
      "Copies of both cards and both shakers are on the thief's board. The ready-made card for sunflower is crossed out",
      "Under each of the two cards stands its own tall pile of guesses, each one with that person's salt on it. The thief looks unhappy",
    ],
  },
  slowLock: {
    captions: [
      "Each lock is a kind of hash. SHA-256 turns quickly, and Argon2id needs a moment for every key",
      "Ana has the right password, so she needs one key. Even at the slow lock she waits only a moment",
      "A thief brings a cart full of guesses. At SHA-256 they've tried all of them on the first day",
      "At Argon2id every guess takes a moment. After 200 days the cart is still full",
    ],
    actions: ["Let Ana in", "Let a thief guess", "Try the slow lock"],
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
      "Ana forgot her password. The site makes a reset link, the spare key, and mails it to her",
      "Ana opens the link and chooses a new password. After that, the same link doesn't work anymore",
      "A week later a thief finds the old mail. The link has been used, so it doesn't let them in",
      "But the thief can ask for a new link. Whoever can read Ana's mail can use it to get into her account",
    ],
    actions: ["Use the link", "Wait a week", "Ask for a new link"],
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
      "Situsnya menyimpan hash dari setiap password, di sini digambar sebagai sidik jari. Password-nya sendiri tidak disimpan di mana pun",
      "Pencuri menyalin seluruh daftarnya. Hash itu tidak bisa dia kembalikan jadi password",
      "Tapi hash Ana dan hash Siti sama. Jadi pencuri tahu password mereka juga sama",
      "Sebelumnya pencuri sudah meng-hash password populer. Hash dari sunflower sama dengan hash Ana dan Siti, jadi sekarang dia tahu password keduanya",
    ],
    actions: ["Curi daftarnya", "Bandingkan hash-nya", "Coba password populer"],
    alt: [
      "Di belakang meja layanan ada tiga kartu: Ana, Siti, dan Budi, masing-masing dengan sidik jari dan tanpa password. Di sebelahnya, di tempat gelap, pencuri berdiri di depan papan kosong",
      "Salinan ketiga kartu itu tergantung di papan pencuri. Kartu milik situs masih ada",
      "Di papan, benang merah menghubungkan sidik jari Ana dan Siti, dengan tanda sama dengan. Sidik jari Budi berbeda",
      "Di bawahnya tergantung kartu milik pencuri, dengan sidik jari untuk qwerty, sunflower, dan 123456. Benang merah menghubungkan sunflower ke Ana dan ke Siti. Tidak ada yang cocok untuk Budi",
    ],
  },
  salted: {
    captions: [
      "Ana dan Siti memilih password yang sama lagi. Kali ini masing-masing mendapat salt sendiri: k3v9 dan p7qz",
      "Situsnya meng-hash setiap salt bersama password-nya. Sekarang kedua hash itu berbeda",
      "Pencuri menyalin semuanya, termasuk salt-nya. Hash sunflower miliknya dibuat tanpa salt, jadi tidak cocok dengan siapa pun",
      "Jadi pencuri harus menebak dengan salt Ana, lalu mengulang setiap tebakannya dengan salt Siti",
    ],
    actions: ["Tambahkan salt", "Curi daftarnya", "Mulai menebak"],
    alt: [
      "Dua kartu, untuk Ana dan Siti, dua-duanya bertuliskan sunflower. Di atas masing-masing ada wadah garam sendiri, bertanda k3v9 dan p7qz. Belum ada sidik jari",
      "Wadah garamnya dimiringkan di atas kartu. Sekarang tiap kartu punya sidik jari, dan di antaranya ada tanda tidak sama dengan. Tulisannya sudah hilang",
      "Salinan kedua kartu dan kedua wadah garam ada di papan pencuri. Kartu siap pakai untuk sunflower dicoret",
      "Di bawah tiap kartu ada tumpukan tebakan yang tinggi, masing-masing dengan salt milik orang itu. Pencurinya tampak kesal",
    ],
  },
  slowLock: {
    captions: [
      "Setiap gembok adalah satu jenis hash. SHA-256 berputar cepat, sedangkan Argon2id butuh waktu untuk setiap kunci",
      "Ana tahu password yang benar, jadi dia cukup memakai satu kunci. Di gembok yang lambat pun dia cuma menunggu sebentar",
      "Pencuri membawa segerobak tebakan. Di SHA-256, semuanya sudah dicoba di hari pertama",
      "Di Argon2id, setiap tebakan butuh waktu. Setelah 200 hari gerobaknya masih penuh",
    ],
    actions: [
      "Biarkan Ana masuk",
      "Biarkan pencuri menebak",
      "Coba gembok lambat",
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
      "Ana lupa password. Situsnya membuat link reset, yaitu kunci cadangannya, dan mengirimnya lewat email",
      "Ana membuka link itu dan membuat password baru. Setelah itu, link yang sama tidak berlaku lagi",
      "Seminggu kemudian pencuri menemukan email lama itu. Link-nya sudah terpakai, jadi dia tidak bisa masuk",
      "Tapi pencuri bisa meminta link baru. Siapa pun yang bisa membaca email Ana bisa memakainya untuk masuk ke akun Ana",
    ],
    actions: ["Pakai link-nya", "Tunggu seminggu", "Minta link baru"],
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
