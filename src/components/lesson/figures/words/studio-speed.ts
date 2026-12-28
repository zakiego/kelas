// The words in the drawings of React Advanced.
const en = {
  compare: {
    one: "1 change",
    captions: [
      "The sketch is what your components returned in the new render, with two apples. The painting on the wall is the real page, and it still shows one",
      "React compares the new description with the last one. The only difference is the second apple",
      "So React adds only that apple to the page. The cup and the flower were rendered again too, but on the page nothing about them changed",
    ],
    actions: ["Compare the two", "Update the page"],
    alt: [
      "A sketch on paper shows a table with a cup, two apples and a flower. The painting on the wall shows the same table with one apple",
      "A circle around the second apple on the sketch, and around the empty spot on the painting",
      "The painting on the wall now has a second apple. The duck next to it says 1 change",
    ],
  },
  first: {
    captions: [
      "The small sign is the search field, and the big wall is the slow list. The field says te, and React, the duck, is halfway through the list for te",
      "Someone types an a. React stops working on the list and updates the field first, so the letter shows right away",
      "Then React starts on the list again, now for tea. It never finished the list for te, because nobody needs that one anymore",
    ],
    actions: ["Type an a", "Go back to the list"],
    alt: [
      "A small sign says te. A duck works on a big wall of tiles that spells the same word, and it's half done",
      "The duck stands at the small sign, which now says tea. The big wall is empty again",
      "The duck is back at the big wall, and its tiles spell tea in green",
    ],
  },
  twice: {
    again: "Painted again",
    captions: [
      "The painting is the HTML that the server rendered. The browser shows it right away, so people can start reading",
      "Then React starts in the browser and renders the same page. That's the sheet the duck is holding",
      "React compares the two. They're the same, so it keeps the HTML from the server and only connects the event handlers. That's hydration",
      "Now it's evening where the visitor is, but the server rendered a morning. The first render in the browser says something else than the HTML",
      "React throws that part of the server's HTML away and renders it again. People see the page change while they're reading",
    ],
    actions: [
      "Start React",
      "Compare the two",
      "Try it in the evening",
      "See what React does",
    ],
    alt: [
      "A framed painting of a sunny morning with a postage stamp on it",
      "Next to it a duck holds a sheet with the same sunny morning",
      "The sheet lies on the painting and fits. A green check mark",
      "The duck's sheet shows a night with a moon, and the painting still shows the morning. A red sign says they differ",
      "The painting on the wall shows the night, without the stamp. The duck says painted again",
    ],
  },
}

const id: typeof en = {
  compare: {
    one: "1 perubahan",
    captions: [
      "Sketsa ini adalah hasil dari component-mu di render yang baru, dengan dua apel. Lukisan di dinding adalah halaman aslinya, dan apelnya masih satu",
      "React membandingkan deskripsi baru dengan yang sebelumnya. Bedanya cuma apel kedua",
      "Jadi React cuma menambahkan apel itu ke halaman. Cangkir dan bunganya juga di-render lagi, tapi di halaman tidak ada yang berubah dari keduanya",
    ],
    actions: ["Bandingkan", "Perbarui halamannya"],
    alt: [
      "Sketsa di kertas menampilkan meja dengan cangkir, dua apel dan bunga. Lukisan di dinding menampilkan meja yang sama dengan satu apel",
      "Lingkaran di sekeliling apel kedua di sketsa, dan di sekeliling tempat kosong di lukisan",
      "Lukisan di dinding sekarang punya apel kedua. Bebek di sebelahnya bilang 1 perubahan",
    ],
  },
  first: {
    captions: [
      "Papan kecil itu kolom pencarian, dan dinding besarnya daftar yang lambat. Di kolomnya tertulis te, dan React, yaitu bebeknya, sudah setengah jalan mengerjakan daftar untuk te",
      "Seseorang mengetik a. React berhenti mengerjakan daftarnya dan memperbarui kolomnya dulu, jadi hurufnya langsung tampil",
      "Lalu React mulai lagi dengan daftarnya, sekarang untuk tea. Daftar untuk te tidak pernah selesai, karena sudah tidak ada yang membutuhkannya",
    ],
    actions: ["Ketik huruf a", "Kembali ke daftarnya"],
    alt: [
      "Papan kecil bertuliskan te. Seekor bebek mengerjakan dinding besar dari ubin yang mengeja kata yang sama, dan baru setengah jadi",
      "Bebeknya berdiri di papan kecil, yang sekarang bertuliskan tea. Dinding besarnya kosong lagi",
      "Bebeknya kembali di dinding besar, dan ubinnya mengeja tea dengan warna hijau",
    ],
  },
  twice: {
    again: "Dilukis lagi",
    captions: [
      "Lukisan ini adalah HTML yang di-render server. Browser langsung menampilkannya, jadi orang bisa mulai membaca",
      "Lalu React mulai jalan di browser dan me-render halaman yang sama. Itulah lembaran yang dipegang bebeknya",
      "React membandingkan keduanya. Isinya sama, jadi HTML dari server tetap dipakai, dan yang dihubungkan cuma event handler-nya. Itu namanya hydration",
      "Sekarang di tempat pengunjungnya sudah malam, tapi server me-render suasana pagi. Render pertama di browser berbeda dari HTML-nya",
      "React membuang bagian itu dari HTML server dan me-render-nya lagi. Orang melihat halamannya berubah waktu sedang membaca",
    ],
    actions: [
      "Nyalakan React",
      "Bandingkan keduanya",
      "Coba malam hari",
      "Lihat yang dilakukan React",
    ],
    alt: [
      "Lukisan pagi yang cerah dalam bingkai, dengan prangko di atasnya",
      "Di sebelahnya seekor bebek memegang lembaran dengan pagi yang sama",
      "Lembarannya menutupi lukisan itu dan pas. Ada tanda centang hijau",
      "Lembaran bebeknya menampilkan malam dengan bulan, sedangkan lukisannya masih pagi. Tanda merah menunjukkan keduanya berbeda",
      "Lukisan di dinding menampilkan malam, tanpa prangko. Bebeknya bilang dilukis lagi",
    ],
  },
}

export const words = { en, id }
