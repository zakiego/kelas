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
  shelf: {
    captions: (length: number) => [
      "An array keeps items in order, like a shelf",
      "The slots count from 0, not 1",
      'items[1] is "cup", the second item',
      `push adds to the end. length is now ${length}`,
    ],
    actions: ["Number the slots", "Get items[1]", 'Push "hat"'],
    is: "is",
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
  shelf: {
    captions: (length) => [
      "Array menyimpan item berurutan, seperti rak",
      "Slotnya dihitung dari 0, bukan 1",
      'items[1] itu "cup", item kedua',
      `push menambah di ujung. length sekarang ${length}`,
    ],
    actions: ["Beri nomor slot", "Ambil items[1]", 'Push "hat"'],
    is: "itu",
  },
}

export const words = { en, id }
