// The words in the bookshop drawings. They load with the lessons that use them.
const en = {
  photos: {
    captions: [
      "Every parcel is an order. It only has the number of its customer",
      "The first one says 1, and that's Ana. The two go in a photo together",
      "Every parcel gets one photo with its owner. Ana has two parcels, so she's in two",
      "No parcel has number 4 on it, so there's no photo of Dewi",
    ],
    actions: ["Find the owner", "Do the rest", "Where's Dewi"],
    alt: [
      "A bookshop. Four customers stand in a row with a number on their chest: Ana 1, Budi 2, Citra 3 and Dewi 4. On the floor is a pile of four parcels with the numbers 1, 3, 1 and 2. A tortoise in an apron holds a camera",
      "Ana waves and the first parcel is next to her. A photo of Ana with the parcel hangs on a line",
      "The pile is gone. Ana has two parcels next to her, Budi and Citra have one. Four photos hang on the line: Ana, Citra, Ana again and Budi, each with one parcel",
      "Dewi looks sad, with a question mark above her and no parcel next to her. The line still has the same four photos",
    ],
  },
  "price-stamp": {
    captions: [
      "Six books, each with its own price. The note says what to do",
      "WHERE points at one book, so one price changes",
      "The line with WHERE is gone, so every book fits. All the old prices are covered, and nobody asked if that's right",
    ],
    actions: ["Do what it says", "Tear off WHERE"],
    alt: [
      "Six books on a shelf cost 8, 12, 9, 15, 12 and 7. A tortoise in an apron holds a price stamp. The note next to her says UPDATE books SET price = 10 WHERE id = 3",
      "The third book, Persuasion, has a light behind it and a new price of 10. The others still have their own price",
      "The piece of paper with WHERE id = 3 is on the floor. All six books have the price 10 and look startled",
    ],
  },
}

const id: typeof en = {
  photos: {
    captions: [
      "Satu paket adalah satu pesanan. Di paketnya cuma ada nomor pelanggan",
      "Yang pertama bernomor 1, dan itu Ana. Keduanya difoto bersama",
      "Setiap paket dapat satu foto bersama pemiliknya. Ana punya dua paket, jadi dia ada di dua foto",
      "Tidak ada paket yang bernomor 4, jadi tidak ada foto Dewi",
    ],
    actions: ["Cari pemiliknya", "Lanjutkan sisanya", "Dewi di mana"],
    alt: [
      "Sebuah toko buku. Empat pelanggan berdiri berjajar dengan nomor di dada: Ana 1, Budi 2, Citra 3, dan Dewi 4. Di lantai ada tumpukan empat paket bernomor 1, 3, 1, dan 2. Seekor kura-kura bercelemek memegang kamera",
      "Ana melambaikan tangan dan paket pertama ada di sebelahnya. Foto Ana dengan paket itu tergantung di tali",
      "Tumpukannya sudah habis. Di sebelah Ana ada dua paket, Budi dan Citra masing-masing satu. Empat foto tergantung di tali: Ana, Citra, Ana lagi, dan Budi, masing-masing dengan satu paket",
      "Dewi kelihatan sedih, dengan tanda tanya di atasnya dan tanpa paket di sebelahnya. Di tali tetap ada empat foto yang sama",
    ],
  },
  "price-stamp": {
    captions: [
      "Enam buku, masing-masing punya harga sendiri. Kertas itu berisi perintahnya",
      "WHERE menunjuk satu buku, jadi satu harga yang berubah",
      "Baris WHERE-nya hilang, jadi semua buku cocok. Semua harga lama tertutup, dan tidak ada yang bertanya apakah itu benar",
    ],
    actions: ["Kerjakan", "Sobek WHERE-nya"],
    alt: [
      "Enam buku di rak berharga 8, 12, 9, 15, 12, dan 7. Seekor kura-kura bercelemek memegang stempel harga. Kertas di sebelahnya bertuliskan UPDATE books SET price = 10 WHERE id = 3",
      "Buku ketiga, Persuasion, disorot cahaya dan punya harga baru 10. Yang lain masih dengan harganya sendiri",
      "Potongan kertas bertuliskan WHERE id = 3 ada di lantai. Keenam buku berharga 10 dan kelihatan kaget",
    ],
  },
}

export const words = { en, id }
