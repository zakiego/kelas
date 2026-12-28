// The words in the hash table drawings. They load with the lessons that use them.
type Bags = { bags: number; inPile: number; locker: number; inLocker: number }

const en = {
  pile: {
    captions: (few: Bags, many: Bags) => [
      `Ana wants her bag. On one side there are ${few.bags} bags in a pile, on the other side the same ${few.bags} bags in lockers`,
      `In the pile she looks at the bags one by one, like a loop does. Hers is at the bottom, so she looks at ${few.inPile} bags`,
      `The number on her ticket is worked out from her name: ${few.locker}. Only locker ${few.locker} is opened, so that's 1 look`,
      `Now there are ${many.bags} bags. The pile gets bigger, and the coat check gets ${many.bags} lockers`,
      `Her bag is at the bottom again, so the pile now takes ${many.inPile} looks. With the ticket it's still ${many.inLocker}`,
    ],
    actions: (more: number) => [
      "Search the pile",
      "Use the ticket",
      `Bring ${more} more bags`,
      "Look again",
    ],
    alt: (few: Bags, many: Bags) => [
      `Two rooms. In one, Ana stands next to a pile of ${few.bags} bags. In the other, she stands at a coat check with ${few.bags} shut lockers, an octopus and a ticket without a number. A board in each room counts the looks, and both say 0`,
      `The other bags lie on a new pile now, and Ana has hers. The board says ${few.inPile} looks`,
      `The ticket says ${few.locker}. The octopus opened locker ${few.locker}, and Ana has her bag. That board says ${few.inLocker} look`,
      `The pile has ${many.bags} bags now, and the coat check ${many.bags} lockers. Both boards are back at 0`,
      `All the other bags went to a new pile before Ana had hers, and that board says ${many.inPile} looks. At the coat check only locker ${many.locker} is open, and the board says ${many.inLocker}`,
    ],
    looks: (n: number): string => (n === 1 ? "look" : "looks"),
  },
  collide: {
    captions: (cat: number, dog: number, act: number) => [
      `Each locker is a bucket. cat is in locker ${cat} and dog in locker ${dog}. Now act has to be stored too`,
      `act has the same letters as cat, so it gets number ${act} too. Two keys with one bucket: that's a collision`,
      "The locker gets a shelf, so there's room for both bags. In code, act is added to the array after cat",
    ],
    actions: ["Hash act", "Add a shelf"],
    alt: (cat: number, dog: number, act: number) => [
      `An octopus runs a coat check with five open lockers, numbered 0 to 4. The bag cat is in locker ${cat}, the bag dog in locker ${dog}. The bag act waits on the counter, and its ticket has no number yet`,
      `On the counter, a, c and t stand above 97+99+116 = 312, and 312 % 5 = ${act}, so the ticket of act says ${act}. The octopus points at locker ${act}, but cat is already in there and looks surprised`,
      `Locker ${act} has a shelf now. act sits on it, right above cat, and both look happy`,
    ],
  },
  lookUp: {
    captions: (act: number, zoe: number) => [
      "Ana asks if act is here. All five lockers are closed",
      `The hash of act is ${act}. If act is here, it has to be in locker ${act}, so only that one is opened`,
      "There are two bags in it, so the clerk reads both labels. The first is cat, the second is act: found",
      `The hash of zoe is ${zoe}, and locker ${zoe} only holds dog. So zoe isn't here, and the other lockers stay closed`,
    ],
    actions: ["Hash act", "Read the labels", "Ask for zoe"],
    alt: (act: number, zoe: number) => [
      "Ana stands at the counter and asks for act. The five lockers behind the octopus are closed",
      `On the counter, a, c and t stand above 97+99+116 = 312, and 312 % 5 = ${act}. The ticket says ${act}, and the octopus opened locker ${act}. The bags cat and act are in it`,
      "cat has a cross next to it and act a check mark. Ana smiles",
      `Ana asks for zoe. On the counter, z, o and e stand above 122+111+101 = 334, and 334 % 5 = ${zoe}, so the ticket says ${zoe}. Only locker ${zoe} is open, with dog in it and a cross next to it. Ana looks sad`,
    ],
  },
}

const id: typeof en = {
  pile: {
    captions: (few, many) => [
      `Ana mencari tasnya. Di satu sisi ada ${few.bags} tas di tumpukan, di sisi lain ${few.bags} tas yang sama di dalam loker`,
      `Di tumpukan, Ana melihat tasnya satu per satu, seperti loop. Tas miliknya paling bawah, jadi ${few.inPile} kali lihat`,
      `Nomor di tiketnya dihitung dari namanya: ${few.locker}. Yang dibuka cuma loker ${few.locker}, jadi 1 kali lihat`,
      `Sekarang ada ${many.bags} tas. Tumpukannya makin besar, dan penitipannya sekarang punya ${many.bags} loker`,
      `Tasnya paling bawah lagi, jadi di tumpukan sekarang butuh ${many.inPile} kali lihat. Dengan tiket tetap ${many.inLocker} kali`,
    ],
    actions: (more) => [
      "Cari di tumpukan",
      "Pakai tiketnya",
      `Tambah ${more} tas`,
      "Cari lagi",
    ],
    alt: (few, many) => [
      `Dua ruangan. Di satu ruangan Ana berdiri di samping tumpukan ${few.bags} tas. Di ruangan lain dia berdiri di penitipan barang dengan ${few.bags} loker tertutup, seekor gurita, dan tiket tanpa nomor. Papan di tiap ruangan menghitung berapa kali melihat, dan keduanya masih 0`,
      `Tas lainnya sekarang ada di tumpukan baru, dan Ana sudah memegang tasnya. Papannya menunjukkan ${few.inPile} kali lihat`,
      `Tiketnya bertuliskan ${few.locker}. Gurita membuka loker ${few.locker}, dan Ana sudah dapat tasnya. Papan di situ menunjukkan ${few.inLocker} kali lihat`,
      `Tumpukannya sekarang berisi ${many.bags} tas, dan penitipannya punya ${many.bags} loker. Kedua papan kembali ke 0`,
      `Semua tas lain pindah ke tumpukan baru sebelum Ana menemukan tasnya, dan papannya menunjukkan ${many.inPile} kali lihat. Di penitipan cuma loker ${many.locker} yang terbuka, dan papannya menunjukkan ${many.inLocker}`,
    ],
    looks: () => "kali lihat",
  },
  collide: {
    captions: (cat, dog, act) => [
      `Setiap loker adalah bucket. cat ada di loker ${cat} dan dog di loker ${dog}. Sekarang act juga harus disimpan`,
      `Huruf act sama dengan cat, jadi nomornya juga ${act}. Dua key dapat satu bucket: ini namanya collision`,
      "Lokernya diberi rak, jadi kedua tasnya muat. Di kode, act ditambahkan ke array setelah cat",
    ],
    actions: ["Hash act", "Pasang rak"],
    alt: (cat, dog, act) => [
      `Seekor gurita menjaga penitipan barang dengan lima loker terbuka, bernomor 0 sampai 4. Tas cat ada di loker ${cat}, tas dog di loker ${dog}. Tas act menunggu di meja, dan tiketnya belum bernomor`,
      `Di meja, huruf a, c, dan t ada di atas 97+99+116 = 312, dan 312 % 5 = ${act}, jadi tiket act bertuliskan ${act}. Gurita menunjuk loker ${act}, tapi cat sudah ada di dalamnya dan terlihat kaget`,
      `Loker ${act} sekarang punya rak. act duduk di atasnya, persis di atas cat, dan keduanya terlihat senang`,
    ],
  },
  lookUp: {
    captions: (act, zoe) => [
      "Ana bertanya apakah act ada di sini. Kelima loker masih tertutup",
      `Hash dari act itu ${act}. Kalau act ada di sini, pasti di loker ${act}, jadi cukup loker itu yang dibuka`,
      "Isinya dua tas, jadi petugas membaca kedua labelnya. Yang pertama cat, yang kedua act: ketemu",
      `Hash dari zoe itu ${zoe}, dan isi loker ${zoe} cuma dog. Jadi zoe tidak ada di sini, dan loker lain tetap tertutup`,
    ],
    actions: ["Hash act", "Baca labelnya", "Cari zoe"],
    alt: (act, zoe) => [
      "Ana berdiri di depan meja dan mencari act. Kelima loker di belakang gurita tertutup",
      `Di meja, huruf a, c, dan t ada di atas 97+99+116 = 312, dan 312 % 5 = ${act}. Tiketnya bertuliskan ${act}, dan gurita membuka loker ${act}. Tas cat dan act ada di dalamnya`,
      "Di samping cat ada tanda silang, di samping act ada tanda centang. Ana tersenyum",
      `Ana mencari zoe. Di meja, huruf z, o, dan e ada di atas 122+111+101 = 334, dan 334 % 5 = ${zoe}, jadi tiketnya bertuliskan ${zoe}. Cuma loker ${zoe} yang terbuka, isinya dog dengan tanda silang di sampingnya. Ana terlihat sedih`,
    ],
  },
}

export const words = { en, id }
