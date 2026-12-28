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
    done: "Both boxes are full. Now try to swap what’s inside",
    start: "Drag a value into each box, then try to swap it",
    noFit: "Sealed",
  },
  shelf: {
    captions: [
      "An array keeps items in order, like a shelf",
      "The slots count from 0, not 1",
      'items[1] is "cup", the second item',
      "push adds a slot at the end. length is now 4",
    ],
    actions: ["Number the slots", "Get items[1]", 'Push "hat"'],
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
    done: "Kedua kotak sudah terisi. Sekarang coba ganti isinya",
    start: "Geser satu nilai ke tiap kotak, lalu coba ganti isinya",
    noFit: "Tersegel",
  },
  shelf: {
    captions: [
      "Array menyimpan item berurutan, seperti rak",
      "Slotnya dihitung dari 0, bukan 1",
      'items[1] itu "cup", item kedua',
      "push menambah satu slot di ujung. length sekarang 4",
    ],
    actions: ["Beri nomor slot", "Ambil items[1]", 'Push "hat"'],
    alt: [
      "Rak bernama items di dinding kamar Ana punya tiga slot berisi pena, cangkir, dan kunci. Ana memegang topi, dan papannya bertuliskan items.length 3",
      "Di bawah slot-slotnya ada angka 0, 1, dan 2",
      "Ana berkata items[1]. Slot dengan angka 1 menyala, dan cangkir di dalamnya jadi lebih besar",
      "Raknya punya slot keempat dengan angka 3, dan topinya ada di situ. Papannya bertuliskan items.length 4",
    ],
  },
}

export const words = { en, id }
