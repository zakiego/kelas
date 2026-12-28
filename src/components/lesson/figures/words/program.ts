// The words in the JavaScript drawings. They load with the lessons that use them.
const en = {
  links: {
    captions: [
      "The house is the object. Ana's note a isn't the house, it only says where the house is",
      "b = a: Budi copies the note. Now there are two notes, but still only one house",
      'b.door = "blue": Budi paints the door. Ana\'s note leads to the same house, so she finds the door blue too',
      "b = { ...a }: now the house itself is copied. Budi's note leads to house 6, and Ana's still leads to house 5",
      "Budi paints the door of his house red. That's another house, so Ana's door stays blue",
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
      "Ana calls makeCounter. Inside it, the variable count is made, and a function that uses it",
      "makeCounter is done and returns the function. The function is called front now, and it keeps count, which is still 0",
      "front() adds 1 to the count it keeps, and returns 1",
      "The second call uses the same count. It was 1, so now it's 2",
      "Calling makeCounter again gives a second function, back. It has its own count, which starts at 0. The count of front is still 2",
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
      "Ana orders food at the counter. In code, that's calling loadOrder(7)",
      "She gets a ticket with a number right away, while the food is still cooking. The ticket is the promise",
      "She doesn't have to stand there and wait. Your code also goes on with the next line",
      "Her number is on the board, and she gets her food. In code, the function in .then runs now and gets the order",
      "On another day, order 8 goes wrong and there's no food. In code, the function in .catch runs now and gets the error",
    ],
    actions: [
      "Order",
      "Go on",
      "Wait for the number",
      "See an order that fails",
    ],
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
      "Rumahnya adalah object. Catatan a milik Ana bukan rumahnya, cuma menunjukkan di mana rumah itu",
      "b = a: Budi menyalin catatannya. Sekarang ada dua catatan, tapi rumahnya tetap satu",
      'b.door = "blue": Budi mengecat pintunya. Catatan Ana menuju rumah yang sama, jadi dia juga melihat pintu biru',
      "b = { ...a }: sekarang rumahnya yang disalin. Catatan Budi menuju rumah 6, catatan Ana tetap ke rumah 5",
      "Budi mengecat pintu rumahnya jadi merah. Itu rumah yang lain, jadi pintu Ana tetap biru",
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
      "Ana memanggil makeCounter. Di dalamnya dibuat variabel count, dan sebuah function yang memakainya",
      "makeCounter selesai dan mengembalikan function itu. Namanya sekarang front, dan function ini menyimpan count, yang isinya masih 0",
      "front() menambah count yang disimpannya dengan 1, lalu mengembalikan 1",
      "Panggilan kedua memakai count yang sama. Isinya tadi 1, jadi sekarang 2",
      "Kalau makeCounter dipanggil lagi, ada function kedua, yaitu back. Function itu punya count sendiri, yang mulai dari 0. count milik front tetap 2",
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
      "Ana memesan makanan di warung. Di kode, itu memanggil loadOrder(7)",
      "Dia langsung dapat struk bernomor, padahal makanannya masih dimasak. Struk itu adalah promise-nya",
      "Dia tidak harus berdiri menunggu di situ. Kodemu juga lanjut ke baris berikutnya",
      "Nomornya muncul di papan, dan dia menerima makanannya. Di kode, sekarang function di .then jalan dan menerima pesanannya",
      "Di hari lain, pesanan 8 gagal dan makanannya tidak ada. Di kode, sekarang function di .catch jalan dan menerima error-nya",
    ],
    actions: [
      "Pesan",
      "Lanjut dulu",
      "Tunggu nomornya",
      "Lihat pesanan yang gagal",
    ],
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
