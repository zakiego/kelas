// The words in the JavaScript drawings. They load with the lessons that use them.
const en = {
  links: {
    captions: [
      "Ana has a note. It isn't the house, it only leads there",
      "b = a: Budi copies her note. Two notes now, but still one house",
      "Budi paints the door. Ana follows her own note and finds it blue",
      "b = { ...a }: a second house that looks the same, and Budi's note leads there",
      "He paints his door red, and hers stays blue",
    ],
    actions: [
      "Copy the note",
      "Paint the door",
      "Copy the house",
      "Paint the door again",
    ],
    alt: [
      "Ana holds a note called a with the number 5. A dotted path runs from it to house number 5, which has a yellow door",
      "Budi stands next to Ana with a note called b, also with the number 5. Both paths end at the same house",
      "Budi stands at house 5 with a brush, and its door is blue now. Ana looks surprised",
      "Next to house 5 stands house 6, also with a blue door. Budi's note says 6 now, Ana's still says 5",
      "The door of house 6 is red. The door of house 5 is still blue",
    ],
  },
  backpack: {
    captions: [
      "Inside makeCounter, a function is made right next to count",
      "makeCounter is done and closes. The function leaves, with count in its backpack",
      "Ana calls front(). It looks in its own backpack and says 1",
      "She calls again. It still remembers, and says 2",
      "Call makeCounter again and another one leaves, with a count of its own",
    ],
    actions: [
      "Finish makeCounter",
      "Call front()",
      "Call it again",
      "Call makeCounter again",
    ],
    alt: [
      "Ana says makeCounter() to a workshop with that name on its sign. In it a courier reaches for a box called count, which says 0",
      "The shutter of the workshop is down. The courier, called front, stands outside with a backpack where count says 0",
      "Ana says front(). The count in the backpack is 1, and the courier answers 1",
      "Ana says front() again. The count is 2, and the courier answers 2",
      "Ana says makeCounter() again, and the shutter is up. A second courier, called back, has a backpack that says 0. The first one still says 2",
    ],
  },
  ticket: {
    captions: [
      "Ana orders. That's loadOrder(7)",
      "Right away she gets a ticket, not her food. That's the promise",
      "She doesn't stand there waiting. She goes on with something else",
      "Her number comes up and the food is here. That's when .then runs",
      "On another day, order 8 goes wrong: no food. Then .catch runs",
    ],
    actions: ["Order", "Go on", "Wait for the number", "See one go wrong"],
    alt: [
      "Ana stands at a food stall with a cook. The number board is empty",
      "Ana holds a ticket with the number 7. A pot is on the stove",
      "Ana is at a bench with her phone in one hand and the ticket in the other. The pot is still cooking",
      "The board shows 7 with a green check mark, and Ana has a bowl of food in her hands",
      "It rains, and Ana has a ticket with the number 8. The board shows 8 with a red cross, and she and the cook look sad",
    ],
  },
}

const id: typeof en = {
  links: {
    captions: [
      "Ana punya catatan. Itu bukan rumahnya, cuma jalan ke sana",
      "b = a: Budi menyalin catatannya. Sekarang ada dua catatan, tapi rumahnya tetap satu",
      "Budi mengecat pintunya. Ana datang lewat catatannya sendiri, dan pintunya sudah biru",
      "b = { ...a }: ada rumah kedua yang mirip, dan catatan Budi menuju ke sana",
      "Dia mengecat pintunya jadi merah, dan pintu Ana tetap biru",
    ],
    actions: [
      "Salin catatannya",
      "Cat pintunya",
      "Salin rumahnya",
      "Cat lagi pintunya",
    ],
    alt: [
      "Ana memegang catatan bernama a dengan nomor 5. Jalur titik-titik dari situ menuju rumah nomor 5 yang pintunya kuning",
      "Budi berdiri di sebelah Ana dengan catatan bernama b, nomornya juga 5. Kedua jalur berakhir di rumah yang sama",
      "Budi berdiri di rumah 5 memegang kuas, dan pintunya sekarang biru. Ana terkejut",
      "Di sebelah rumah 5 ada rumah 6, pintunya juga biru. Catatan Budi sekarang tertulis 6, catatan Ana tetap 5",
      "Pintu rumah 6 merah. Pintu rumah 5 tetap biru",
    ],
  },
  backpack: {
    captions: [
      "Di dalam makeCounter, sebuah function dibuat persis di sebelah count",
      "makeCounter selesai dan tutup. Function-nya pergi, membawa count di ranselnya",
      "Ana memanggil front(). Dia melihat ranselnya sendiri, dan menjawab 1",
      "Ana memanggil lagi. Dia masih ingat, dan menjawab 2",
      "Panggil makeCounter lagi, dan ada function lain yang pergi dengan count miliknya sendiri",
    ],
    actions: [
      "Selesaikan makeCounter",
      "Panggil front()",
      "Panggil lagi",
      "Panggil makeCounter lagi",
    ],
    alt: [
      "Ana bilang makeCounter() ke bengkel yang papan namanya sama. Di dalamnya seorang kurir meraih kotak bernama count yang bertuliskan 0",
      "Pintu gulung bengkelnya tertutup. Kurir bernama front berdiri di luar dengan ransel, dan count di situ bertuliskan 0",
      "Ana bilang front(). Isi count di ransel jadi 1, dan kurirnya menjawab 1",
      "Ana bilang front() lagi. Isi count jadi 2, dan kurirnya menjawab 2",
      "Ana bilang makeCounter() lagi, dan pintu gulungnya terbuka. Kurir kedua, bernama back, punya ransel bertuliskan 0. Ransel yang pertama tetap 2",
    ],
  },
  ticket: {
    captions: [
      "Ana memesan. Itu loadOrder(7)",
      "Dia langsung dapat struk bernomor, bukan makanannya. Itu promise-nya",
      "Dia tidak diam menunggu di situ. Dia lanjut melakukan hal lain",
      "Nomornya muncul dan makanannya siap. Saat itulah .then jalan",
      "Di hari lain, pesanan 8 gagal: makanannya tidak ada. Kalau begitu .catch yang jalan",
    ],
    actions: ["Pesan", "Lanjut dulu", "Tunggu nomornya", "Lihat yang gagal"],
    alt: [
      "Ana berdiri di depan warung makan yang ada juru masaknya. Papan nomornya kosong",
      "Ana memegang struk bernomor 7. Ada panci di atas kompor",
      "Ana di dekat bangku, satu tangan memegang ponsel dan tangan lain memegang struknya. Pancinya masih mendidih",
      "Papan menunjukkan 7 dengan tanda centang hijau, dan Ana memegang semangkuk makanan",
      "Hujan turun, dan Ana memegang struk bernomor 8. Papan menunjukkan 8 dengan tanda silang merah, dan dia serta juru masaknya terlihat sedih",
    ],
  },
}

export const words = { en, id }
