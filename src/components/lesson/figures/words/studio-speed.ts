// The words in the drawings of React Advanced.
const en = {
  compare: {
    one: "1 change",
    captions: [
      "Something changed, so your components make a new sketch of the whole page. The painting on the wall hasn't moved yet",
      "React puts the two side by side and looks for what's different",
      "Only that goes on the wall. The cup and the flower were sketched too, and nobody touched them there",
    ],
    actions: ["Compare them", "Change the wall"],
    alt: [
      "A sketch on paper shows a table with a cup, two apples and a flower. The painting on the wall shows the same table with one apple",
      "A circle around the second apple on the sketch, and around the empty spot on the painting",
      "The painting on the wall now has a second apple. The duck next to it says 1 change",
    ],
  },
  first: {
    captions: [
      "The field says te, and the duck is halfway through a big painting of it",
      "Somebody types an a. The duck drops the painting and does the letter first, because people are waiting for that",
      "Then it starts the big one again, now for tea. The half te is never finished",
    ],
    actions: ["Type an a", "Back to the big one"],
    alt: [
      "A small sign says te. A duck works on a big wall of tiles that spells the same word, and it's half done",
      "The duck stands at the small sign, which now says tea. The big wall is empty again",
      "The duck is back at the big wall, and its tiles spell tea in green",
    ],
  },
  twice: {
    again: "Painted again",
    captions: [
      "The server painted this page and sent it, so people see something right away",
      "In the browser React makes its own version",
      "It lays the two on top of each other. They're the same, so it only has to connect its functions",
      "Another day it's evening here, and the server didn't know. The two don't match",
      "Now React throws the server's version away and paints that part again. People see it jump",
    ],
    actions: [
      "Start React",
      "Lay them on top",
      "Try it in the evening",
      "And then",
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
      "Ada yang berubah, jadi component-mu membuat sketsa baru dari seluruh halaman. Lukisan di dinding belum disentuh",
      "React menaruh keduanya bersebelahan dan mencari apa yang berbeda",
      "Cuma itu yang masuk ke dinding. Cangkir dan bunganya juga ikut digambar di sketsa, tapi di dinding tidak ada yang menyentuhnya",
    ],
    actions: ["Bandingkan", "Ubah dindingnya"],
    alt: [
      "Sketsa di kertas menampilkan meja dengan cangkir, dua apel dan bunga. Lukisan di dinding menampilkan meja yang sama dengan satu apel",
      "Lingkaran di sekeliling apel kedua di sketsa, dan di sekeliling tempat kosong di lukisan",
      "Lukisan di dinding sekarang punya apel kedua. Bebek di sebelahnya bilang 1 perubahan",
    ],
  },
  first: {
    captions: [
      "Kolomnya bertuliskan te, dan bebeknya sudah setengah jalan dengan lukisan besarnya",
      "Ada yang mengetik a. Bebeknya meninggalkan lukisannya dan mengerjakan hurufnya dulu, karena itu yang ditunggu orang",
      "Lalu dia mulai lagi yang besar, sekarang untuk tea. Lukisan te yang setengah jadi tidak pernah selesai",
    ],
    actions: ["Ketik huruf a", "Kembali ke yang besar"],
    alt: [
      "Papan kecil bertuliskan te. Seekor bebek mengerjakan dinding besar dari ubin yang mengeja kata yang sama, dan baru setengah jadi",
      "Bebeknya berdiri di papan kecil, yang sekarang bertuliskan tea. Dinding besarnya kosong lagi",
      "Bebeknya kembali di dinding besar, dan ubinnya mengeja tea dengan warna hijau",
    ],
  },
  twice: {
    again: "Dilukis lagi",
    captions: [
      "Server melukis halaman ini dan mengirimnya, jadi orang langsung melihat sesuatu",
      "Di browser, React membuat versinya sendiri",
      "Dia menumpuk keduanya. Isinya sama, jadi dia cuma perlu menyambungkan function-nya",
      "Di hari lain di sini sudah malam, dan server tidak tahu itu. Keduanya tidak cocok",
      "Sekarang React membuang versi dari server dan melukis bagian itu lagi. Orang melihatnya melompat",
    ],
    actions: ["Nyalakan React", "Tumpuk keduanya", "Coba malam hari", "Lalu"],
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
