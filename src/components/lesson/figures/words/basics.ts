// The words in the JavaScript, hash table and JWT drawings. They load with the lessons that use them.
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
  collide: {
    captions: (cat: number, dog: number, act: number) => [
      `cat is in box ${cat} and dog is in box ${dog}`,
      `act has the same letters as cat, so it lands in box ${act} too`,
      `To find act, go to box ${act}, then check each key there`,
    ],
    actions: ["Add act", "Find act"],
    found: "Found",
  },
  token: {
    captions: [
      "A token looks like one long string",
      "Two dots split it into three parts",
      "The payload is only encoded, so anyone can read it",
      "The payload changed but the signature didn't, so the server says no",
    ],
    actions: ["Split at the dots", "Read the payload", "Change Ana to Bob"],
    noMatch: "Doesn't match",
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
  collide: {
    captions: (cat, dog, act) => [
      `cat ada di kotak ${cat} dan dog di kotak ${dog}`,
      `Huruf act sama dengan cat, jadi masuk kotak ${act} juga`,
      `Untuk mencari act, buka kotak ${act}, lalu cek key di situ satu per satu`,
    ],
    actions: ["Tambah act", "Cari act"],
    found: "Ketemu",
  },
  token: {
    captions: [
      "Token kelihatannya cuma satu string panjang",
      "Dua titik membaginya jadi tiga bagian",
      "Payload cuma di-encode, jadi siapa pun bisa membacanya",
      "Payload berubah tapi signature-nya tidak, jadi server menolak",
    ],
    actions: ["Pecah di titiknya", "Baca payload-nya", "Ganti Ana jadi Bob"],
    noMatch: "Tidak cocok",
  },
}

export const words = { en, id }
