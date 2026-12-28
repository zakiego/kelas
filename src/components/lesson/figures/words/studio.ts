// The words in the drawings of Learn React. They load with the lessons that use them.
const en = {
  notebook: {
    add: "+ 1",
    captions: [
      "The duck is React, the notebook is the state and the painting is the screen. The notebook says 0, so the duck painted a plate with 0 apples",
      "Pressing the bell is like calling the set function: the state goes from 0 to 1. The painting is still the old one, but the duck knows it has to paint again",
      "The duck painted the whole picture again with the new number. That's a render: now there's 1 apple on the screen too",
    ],
    actions: ["Press the bell", "Let the duck paint"],
    alt: [
      "A painter's attic. A bell says plus 1, a notebook says 0, and a painting on the wall shows an empty plate. A duck with a brush stands next to it",
      "A paw presses the bell. The notebook says 1, the painting still shows an empty plate, and the duck thinks of one apple",
      "The duck has its brush up. The painting on the wall shows a plate with one apple",
    ],
  },
  snapshot: {
    says: "0 apples!",
    captions: [
      "The snail is a function that was made in this render. It takes a copy of the painting along, with the state of that render: 0 apples",
      "The state changed, so the duck painted a new picture with 1 apple. The snail's copy is from the earlier render, and it still shows 0",
      "The snail arrives and says what's on its copy: 0 apples. The screen shows 1 by now, but this function only knows the state of its own render",
    ],
    actions: ["Paint a new one", "Let the snail arrive"],
    alt: [
      "A painting on the wall shows an empty plate. A snail carries a small copy of it on its back. A bear waits at the other end",
      "The painting on the wall now shows one apple. The snail is halfway, and its copy still shows an empty plate",
      "The snail is with the bear and says 0 apples, while the painting on the wall shows one",
    ],
  },
  nameTags: {
    captions: [
      "The bench is a list without keys, and the balloon is the state of a row. The duck, which is React, only knows the places. Ana sits on place 0 and has the balloon",
      "Zul comes in at the front and everybody moves over. React keeps the balloon with place 0, so now Zul has it and Ana lost hers",
      "We start over, and this time everybody wears a name tag. That's what a key is: it belongs to the person, and not to the place",
      "Zul comes in at the front again. React keeps the balloon with the tag ana, so it moves along with her to place 1",
    ],
    actions: ["Let Zul in", "Hand out name tags", "Let Zul in"],
    alt: [
      "A bench with the places 0, 1 and 2. A cat with a red balloon sits on 0 and a bear on 1",
      "A rabbit sits on 0 with the balloon. The cat is on 1 without it and looks sad, and the bear is on 2",
      "The cat is on 0 with the balloon again and wears a tag that says ana. The bear's tag says budi",
      "The rabbit, with a tag that says zul, sits on 0. The cat is on 1 and still has her balloon",
    ],
  },
}

const id: typeof en = {
  notebook: {
    add: "+ 1",
    captions: [
      "Bebek itu React, buku catatannya state, dan lukisannya layar. Di buku tertulis 0, jadi bebeknya melukis piring dengan 0 apel",
      "Menekan bel sama seperti memanggil function set: state-nya berubah dari 0 ke 1. Lukisannya masih yang lama, tapi bebeknya tahu harus melukis lagi",
      "Bebeknya melukis ulang seluruh gambar dengan angka yang baru. Itu satu render: sekarang di layar juga ada 1 apel",
    ],
    actions: ["Tekan belnya", "Biarkan bebeknya melukis"],
    alt: [
      "Loteng seorang pelukis. Ada bel bertuliskan tambah 1, buku catatan bertuliskan 0, dan lukisan piring kosong di dinding. Seekor bebek dengan kuas berdiri di dekatnya",
      "Sebuah tangan menekan bel. Buku catatannya bertuliskan 1, lukisannya masih piring kosong, dan bebeknya memikirkan satu apel",
      "Bebeknya mengangkat kuas. Lukisan di dinding menampilkan piring dengan satu apel",
    ],
  },
  snapshot: {
    says: "0 apel!",
    captions: [
      "Siput itu function yang dibuat di render ini. Dia membawa salinan lukisannya, dengan state dari render itu: 0 apel",
      "State-nya berubah, jadi bebeknya melukis gambar baru dengan 1 apel. Salinan milik siput berasal dari render sebelumnya, dan isinya masih 0",
      "Siputnya sampai dan menyebut isi salinannya: 0 apel. Di layar sudah 1, tapi function ini cuma tahu state dari render-nya sendiri",
    ],
    actions: ["Lukis yang baru", "Biarkan siputnya sampai"],
    alt: [
      "Lukisan di dinding menampilkan piring kosong. Seekor siput membawa salinan kecilnya di punggung. Seekor beruang menunggu di ujung",
      "Lukisan di dinding sekarang punya satu apel. Siputnya di tengah jalan, dan salinannya masih piring kosong",
      "Siputnya sampai di beruang dan bilang 0 apel, sementara lukisan di dinding punya satu",
    ],
  },
  nameTags: {
    captions: [
      "Bangku ini adalah daftar tanpa key, dan balonnya state sebuah baris. Bebeknya, yaitu React, cuma tahu nomor tempat. Ana duduk di tempat 0 dan memegang balon",
      "Zul masuk di paling depan dan semua bergeser. Bagi React balonnya milik tempat 0, jadi sekarang Zul yang memegangnya dan Ana kehilangan balonnya",
      "Kita ulang dari awal, dan kali ini semua memakai tanda nama. Itulah key: milik orangnya, bukan milik tempatnya",
      "Zul masuk di paling depan lagi. Bagi React balonnya milik tanda nama ana, jadi balon itu ikut pindah bersamanya ke tempat 1",
    ],
    actions: ["Biarkan Zul masuk", "Bagikan tanda nama", "Biarkan Zul masuk"],
    alt: [
      "Bangku dengan tempat 0, 1 dan 2. Seekor kucing dengan balon merah duduk di 0 dan beruang di 1",
      "Seekor kelinci duduk di 0 memegang balon. Kucingnya di 1 tanpa balon dan sedih, dan beruangnya di 2",
      "Kucingnya kembali di 0 dengan balon dan memakai tanda nama ana. Tanda nama beruangnya budi",
      "Kelinci dengan tanda nama zul duduk di 0. Kucingnya di 1 dan masih memegang balonnya",
    ],
  },
}

export const words = { en, id }
