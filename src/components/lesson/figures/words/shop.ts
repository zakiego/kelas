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
  drawer: {
    captions: [
      "Ana wants a book by Thoreau. New books just go in the next free place, so they could be anywhere",
      "Without an index, every single book has to be looked at. Even after the first hit, because there could be another Thoreau",
      "The drawer has a card for every book, by the alphabet. So the card of Thoreau is quick to find, and it says 9",
      "Now it's one walk, straight to place 9",
      "A new book goes in the next free place. But its card has to go in the right spot too, so adding a book is more work",
    ],
    actions: ["Look for it", "Try the drawer", "Walk there", "Add a book"],
    alt: [
      "Two shelves with twelve books by different writers in no order, on places 1 to 12. Next to them is a cabinet with a drawer of cards. Ana asks for Thoreau, and a tortoise in an apron listens",
      "There is an eye above every one of the twelve books. The one by Thoreau, on place 9, is lit up",
      "The drawer has twelve cards, from Austen to Woolf, each with a number. The card Thoreau 9 sticks out",
      "The tortoise points at the book on place 9. No other book has an eye above it",
      "A book by Joyce is on place 13, at the end. In the drawer a card Joyce 13 went in between Hugo and Kafka",
    ],
  },
  halfway: {
    captions: [
      "Ana gives Budi 20 of her credit. A coin is 10, and together they have 60",
      "The coins are out of her jar, and right then the power fails",
      "The light is back. Ana has 30, Budi still has 10, and 20 is gone",
      "Again from the start, and Ana has 50. Now as a transaction: both changes go on the board first, and nobody touches the jars",
      "The power fails again. The board is wiped, and the jars still have 50 and 10",
      "One more time from the start. It gets to COMMIT, and both jars change at once. Together it's still 60",
    ],
    actions: [
      "Take the coins",
      "Turn the light on",
      "Start over with BEGIN",
      "Fail again",
      "Try once more",
    ],
    alt: [
      "Two glass jars on a shelf. Ana's has five coins, and it says 50. Budi's has one, and it says 10. A tortoise in an apron stands in front",
      "It's dark, with a flash of lightning. Ana's jar has three coins, two hang in the air between the jars, and Budi's still has one",
      "The light is on. Ana's jar says 30 and Budi's 10. Between them is an empty outline of two coins, with -20. Everyone looks sad",
      "A blackboard says BEGIN, Ana -20, Budi +20. The jars say 50 and 10",
      "It's dark, with a flash of lightning. The jars still say 50 and 10",
      "The board says BEGIN, Ana -20, Budi +20, COMMIT, with a green check. Both jars say 30, and everyone is happy",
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
  drawer: {
    captions: [
      "Ana mencari buku karya Thoreau. Buku baru ditaruh di tempat kosong berikutnya, jadi letaknya bisa di mana saja",
      "Tanpa index, semua buku harus dilihat satu per satu. Setelah ketemu pun lanjut, karena bisa saja ada Thoreau lain",
      "Laci ini punya satu kartu untuk setiap buku, urut abjad. Jadi kartu Thoreau cepat ketemu, dan tulisannya 9",
      "Sekarang cukup sekali jalan, langsung ke tempat 9",
      "Buku baru ditaruh di tempat kosong berikutnya. Tapi kartunya harus diselipkan di tempat yang tepat juga, jadi menambah buku lebih repot",
    ],
    actions: ["Cari bukunya", "Coba lacinya", "Jalan ke sana", "Tambah buku"],
    alt: [
      "Dua rak berisi dua belas buku dari penulis yang berbeda tanpa urutan, di tempat 1 sampai 12. Di sebelahnya ada lemari dengan laci kartu. Ana menanyakan Thoreau, dan seekor kura-kura bercelemek mendengarkan",
      "Ada gambar mata di atas kedua belas buku. Buku Thoreau, di tempat 9, disorot cahaya",
      "Lacinya berisi dua belas kartu, dari Austen sampai Woolf, masing-masing dengan nomor. Kartu Thoreau 9 menonjol keluar",
      "Kura-kura menunjuk buku di tempat 9. Tidak ada gambar mata di atas buku lain",
      "Buku karya Joyce ada di tempat 13, paling akhir. Di laci, kartu Joyce 13 terselip di antara Hugo dan Kafka",
    ],
  },
  halfway: {
    captions: [
      "Ana memberi Budi 20 dari kreditnya. Satu koin nilainya 10, dan total mereka 60",
      "Koinnya sudah diambil dari stoples Ana, dan tepat saat itu listrik mati",
      "Lampu menyala lagi. Ana punya 30, Budi tetap 10, dan 20 hilang",
      "Ulang dari awal, dan Ana punya 50 lagi. Sekarang pakai transaction: kedua perubahan ditulis dulu di papan, dan stoplesnya belum disentuh",
      "Listrik mati lagi. Papannya terhapus, dan isi stoplesnya tetap 50 dan 10",
      "Sekali lagi dari awal. Kali ini sampai ke COMMIT, dan kedua stoples berubah sekaligus. Totalnya tetap 60",
    ],
    actions: [
      "Ambil koinnya",
      "Nyalakan lampu",
      "Ulangi dengan BEGIN",
      "Matikan lagi",
      "Coba sekali lagi",
    ],
    alt: [
      "Dua stoples kaca di rak. Stoples Ana berisi lima koin, tulisannya 50. Stoples Budi berisi satu koin, tulisannya 10. Seekor kura-kura bercelemek berdiri di depannya",
      "Gelap, dengan kilat. Stoples Ana berisi tiga koin, dua koin melayang di antara kedua stoples, dan stoples Budi tetap satu",
      "Lampu menyala. Stoples Ana tulisannya 30 dan Budi 10. Di antaranya ada garis putus-putus berbentuk dua koin, dengan tulisan -20. Semua kelihatan sedih",
      "Papan tulis berisi BEGIN, Ana -20, Budi +20. Stoplesnya tetap 50 dan 10",
      "Gelap, dengan kilat. Stoplesnya tetap 50 dan 10",
      "Papannya berisi BEGIN, Ana -20, Budi +20, COMMIT, dengan centang hijau. Kedua stoples tulisannya 30, dan semua senang",
    ],
  },
}

export const words = { en, id }
