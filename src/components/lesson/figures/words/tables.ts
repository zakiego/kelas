// The words in the hash table drawings. They load with the lessons that use them.
const en = {
  pile: {
    captions: (few: number, many: number, locker: number, looks: number) => [
      `The same ${few} bags, in a pile and in a coat check. Ana wants hers`,
      `In the pile she looks at bag after bag. Hers is at the bottom, so that's ${few}`,
      `Her ticket number is worked out from her name: ${locker}. One locker, one bag`,
      `Now there are ${many} bags. The pile gets bigger, the coat check gets more lockers`,
      `Hers is at the bottom again, so the pile takes ${many} looks. The ticket still takes ${looks}`,
    ],
    actions: (more: number) => [
      "Search the pile",
      "Use the ticket",
      `Bring ${more} more bags`,
      "Look again",
    ],
    alt: (few: number, many: number, locker: number, looks: number) => [
      `Two rooms. In one, Ana stands next to a pile of ${few} bags. In the other, she stands at a coat check with ${few} shut lockers, an octopus and a ticket without a number. Both counters say 0`,
      `The bags lie on another pile now, and Ana has hers. The counter says ${few}`,
      `The ticket says ${locker}. The octopus opened locker ${locker}, and Ana has her bag. The counter says 1`,
      `The pile has ${many} bags now, and the coat check ${many} lockers. Both counters are back at 0`,
      `All the bags went to another pile before Ana had hers, and that counter says ${many}. At the coat check only locker ${locker} is open, and the counter says ${looks}`,
    ],
    looks: (n: number): string => (n === 1 ? "look" : "looks"),
  },
  collide: {
    captions: (cat: number, dog: number, act: number) => [
      `cat is in locker ${cat}, dog in locker ${dog}. Here comes act`,
      `act has the same letters as cat, so its number is ${act} too. A collision`,
      "The locker gets a shelf, and both bags stay",
    ],
    actions: ["Hash act", "Add a shelf"],
    alt: (cat: number, dog: number, act: number) => [
      `An octopus runs a coat check with five open lockers, numbered 0 to 4. The bag cat is in locker ${cat}, the bag dog in locker ${dog}. The bag act waits on the counter, and its ticket has no number yet`,
      `The counter says 97+99+116 = 312 and 312 % 5 = ${act}, so the ticket of act says ${act}. The octopus points at locker ${act}, but cat is already in there and looks surprised`,
      `Locker ${act} has a shelf now. act sits on it, right above cat, and both look happy`,
    ],
  },
  lookUp: {
    captions: (act: number, zoe: number) => [
      "Ana asks for act. Every door is shut",
      `The hash of act is ${act}, so only locker ${act} has to be opened`,
      "Two bags share it, so read both labels. The second one is act",
      `The hash of zoe is ${zoe}, and only dog is in there. So there is no zoe, and nobody opened the other doors`,
    ],
    actions: ["Hash act", "Read the labels", "Ask for zoe"],
    alt: (act: number, zoe: number) => [
      "Ana stands at the counter and asks for act. The five lockers behind the octopus are closed",
      `The counter says 97+99+116 = 312 and 312 % 5 = ${act}. The ticket says ${act}, and the octopus opened locker ${act}. The bags cat and act are in it`,
      "cat has a cross next to it and act a check mark. Ana smiles",
      `Ana asks for zoe. The counter says 122+111+101 = 334 and 334 % 5 = ${zoe}, so the ticket says ${zoe}. Only locker ${zoe} is open, with dog in it and a cross next to it. Ana looks sad`,
    ],
  },
}

const id: typeof en = {
  pile: {
    captions: (few, many, locker, looks) => [
      `${few} tas yang sama, di tumpukan dan di penitipan. Ana mencari tasnya`,
      `Di tumpukan dia melihat tas satu per satu. Tasnya paling bawah, jadi ${few} kali lihat`,
      `Nomor tiketnya dihitung dari namanya: ${locker}. Satu loker, satu tas`,
      `Sekarang ada ${many} tas. Tumpukannya makin besar, lokernya makin banyak`,
      `Tasnya paling bawah lagi, jadi di tumpukan ${many} kali lihat. Dengan tiket tetap ${looks} kali`,
    ],
    actions: (more) => [
      "Cari di tumpukan",
      "Pakai tiketnya",
      `Tambah ${more} tas`,
      "Cari lagi",
    ],
    alt: (few, many, locker, looks) => [
      `Dua ruangan. Di satu ruangan Ana berdiri di samping tumpukan ${few} tas. Di ruangan lain dia berdiri di penitipan barang dengan ${few} loker tertutup, seekor gurita, dan tiket tanpa nomor. Kedua penghitung menunjukkan 0`,
      `Tas-tasnya sekarang ada di tumpukan lain, dan Ana sudah memegang tasnya. Penghitungnya menunjukkan ${few}`,
      `Tiketnya bertuliskan ${locker}. Gurita membuka loker ${locker}, dan Ana sudah dapat tasnya. Penghitungnya menunjukkan 1`,
      `Tumpukannya sekarang berisi ${many} tas, dan penitipannya punya ${many} loker. Kedua penghitung kembali ke 0`,
      `Semua tas pindah ke tumpukan lain sebelum Ana menemukan tasnya, dan penghitungnya menunjukkan ${many}. Di penitipan cuma loker ${locker} yang terbuka, dan penghitungnya menunjukkan ${looks}`,
    ],
    looks: () => "kali lihat",
  },
  collide: {
    captions: (cat, dog, act) => [
      `cat ada di loker ${cat} dan dog di loker ${dog}. Sekarang act datang`,
      `Huruf act sama dengan cat, jadi nomornya ${act} juga. Inilah collision`,
      "Lokernya diberi rak, dan kedua tasnya tetap di situ",
    ],
    actions: ["Hash act", "Pasang rak"],
    alt: (cat, dog, act) => [
      `Seekor gurita menjaga penitipan barang dengan lima loker terbuka, bernomor 0 sampai 4. Tas cat ada di loker ${cat}, tas dog di loker ${dog}. Tas act menunggu di meja, dan tiketnya belum bernomor`,
      `Di meja tertulis 97+99+116 = 312 dan 312 % 5 = ${act}, jadi tiket act bertuliskan ${act}. Gurita menunjuk loker ${act}, tapi cat sudah ada di dalamnya dan terlihat kaget`,
      `Loker ${act} sekarang punya rak. act duduk di atasnya, persis di atas cat, dan keduanya terlihat senang`,
    ],
  },
  lookUp: {
    captions: (act, zoe) => [
      "Ana mencari act. Semua pintu tertutup",
      `Hash dari act itu ${act}, jadi cukup buka loker ${act}`,
      "Isinya dua tas, jadi baca kedua labelnya. Yang kedua itu act",
      `Hash dari zoe itu ${zoe}, dan di loker itu cuma ada dog. Jadi zoe tidak ada, dan pintu lain tidak perlu dibuka`,
    ],
    actions: ["Hash act", "Baca labelnya", "Cari zoe"],
    alt: (act, zoe) => [
      "Ana berdiri di depan meja dan mencari act. Kelima loker di belakang gurita tertutup",
      `Di meja tertulis 97+99+116 = 312 dan 312 % 5 = ${act}. Tiketnya bertuliskan ${act}, dan gurita membuka loker ${act}. Tas cat dan act ada di dalamnya`,
      "Di samping cat ada tanda silang, di samping act ada tanda centang. Ana tersenyum",
      `Ana mencari zoe. Di meja tertulis 122+111+101 = 334 dan 334 % 5 = ${zoe}, jadi tiketnya bertuliskan ${zoe}. Cuma loker ${zoe} yang terbuka, isinya dog dengan tanda silang di sampingnya. Ana terlihat sedih`,
    ],
  },
}

export const words = { en, id }
