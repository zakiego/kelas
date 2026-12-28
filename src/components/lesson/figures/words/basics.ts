// The words in the box and shelf drawings. They load with the lessons that use them.
const en = {
  box: {
    wrong: (value: string, type: string, box: string) =>
      `${value} is a ${type}, so ${box} won’t take it`,
    replaces: (value: string, type: string, old: string) =>
      `${value} is a ${type} too, so it replaces ${old}`,
    fits: (value: string, type: string, box: string) =>
      `${box} takes a ${type}, so ${value} fits`,
    pick: (value: string) => `Pick a box for ${value}`,
    done: "Both boxes hold the right type",
    start: "Drag each value into the box it fits",
    reset: "Start over",
    put: (value: string, box: string) => `Put ${value} in ${box}`,
    noFit: "Doesn’t fit",
  },
  // The same boxes in plain JavaScript, where any value fits. What counts is const or let.
  seal: {
    sealed: (box: string, value: string) =>
      `${box} is const, so it keeps ${value}`,
    swapped: (box: string, value: string, old: string) =>
      `${box} is let, so ${value} takes the place of ${old}`,
    first: (value: string, box: string) => `${value} is in ${box} now`,
    done: "Both variables have a value. Now drag another value onto each box and see what happens",
    start:
      "Drag one value into each box. Then drag another value onto each box",
    noFit: "Sealed",
  },
  shelf: {
    captions: [
      "The shelf is an array called items. It has three items: a pen, a cup and a key",
      "Every slot has a number, its index. Counting starts at 0, so the pen has index 0 and the key has index 2",
      "items[1] reads the item with index 1. That's the cup, the second item on the shelf",
      'items.push("hat") puts the hat in a new slot at the end. Now items.length is 4',
    ],
    actions: ["Show the indexes", "Read items[1]", 'Push "hat"'],
    alt: [
      "A shelf called items on the wall of Ana's room has three slots with a pen, a cup and a key. Ana holds a hat, and a board says items.length 3",
      "Under the slots are the numbers 0, 1 and 2",
      "Ana says items[1]. The slot with the number 1 lights up, and the cup in it is bigger",
      "The shelf has a fourth slot with the number 3, and the hat is in it. The board says items.length 4",
    ],
  },
}

const id: typeof en = {
  box: {
    wrong: (value, type, box) =>
      `${value} itu ${type}, jadi tidak muat di ${box}`,
    replaces: (value, type, old) =>
      `${value} juga ${type}, jadi menggantikan ${old}`,
    fits: (value, type, box) => `${box} menerima ${type}, jadi ${value} cocok`,
    pick: (value) => `Pilih kotak untuk ${value}`,
    done: "Isi kedua kotak sudah sesuai type-nya",
    start: "Geser tiap nilai ke kotak yang cocok",
    reset: "Mulai ulang",
    put: (value, box) => `Masukkan ${value} ke ${box}`,
    noFit: "Tidak cocok",
  },
  seal: {
    sealed: (box, value) => `${box} itu const, jadi isinya tetap ${value}`,
    swapped: (box, value, old) =>
      `${box} itu let, jadi ${value} menggantikan ${old}`,
    first: (value, box) => `Sekarang ${value} ada di ${box}`,
    done: "Kedua variabel sudah punya nilai. Sekarang geser nilai lain ke tiap kotak dan lihat hasilnya",
    start:
      "Geser satu nilai ke tiap kotak. Setelah itu, geser nilai lain ke tiap kotak",
    noFit: "Tersegel",
  },
  shelf: {
    captions: [
      "Rak ini adalah array bernama items. Isinya tiga item: pena, cangkir, dan kunci",
      "Tiap slot punya nomor, yaitu index-nya. Hitungannya mulai dari 0, jadi index pena 0 dan index kunci 2",
      "items[1] membaca item dengan index 1. Itu cangkirnya, item kedua di rak",
      'items.push("hat") menaruh topinya di slot baru di ujung. Sekarang items.length jadi 4',
    ],
    actions: ["Tampilkan index-nya", "Baca items[1]", 'Push "hat"'],
    alt: [
      "Rak bernama items di dinding kamar Ana punya tiga slot berisi pena, cangkir, dan kunci. Ana memegang topi, dan papannya bertuliskan items.length 3",
      "Di bawah slot-slotnya ada angka 0, 1, dan 2",
      "Ana berkata items[1]. Slot dengan angka 1 menyala, dan cangkir di dalamnya jadi lebih besar",
      "Raknya punya slot keempat dengan angka 3, dan topinya ada di situ. Papannya bertuliskan items.length 4",
    ],
  },
}

export const words = { en, id }
