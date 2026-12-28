// The words in the drawings of Learn React. They load with the lessons that use them.
const en = {
  notebook: {
    add: "+ 1",
    captions: [
      "The duck is React. It only paints what the notebook says: 0 apples",
      "A press doesn't touch the painting. It writes a new number in the notebook, and the duck sees it",
      "So the duck paints the whole picture again, and now there's 1 apple",
    ],
    actions: ["Press the bell", "Let it paint"],
    alt: [
      "A painter's attic. A bell says plus 1, a notebook says 0, and a painting on the wall shows an empty plate. A duck with a brush stands next to it",
      "A paw presses the bell. The notebook says 1, the painting still shows an empty plate, and the duck thinks of one apple",
      "The duck has its brush up. The painting on the wall shows a plate with one apple",
    ],
  },
  snapshot: {
    says: "0 apples!",
    captions: [
      "The snail leaves with a copy of today's painting: 0 apples",
      "While it's on its way, the duck paints a new one with 1 apple. The copy on the snail's back doesn't change",
      "It arrives and tells what it has. On the wall it's 1 by now",
    ],
    actions: ["Paint a new one", "Let it arrive"],
    alt: [
      "A painting on the wall shows an empty plate. A snail carries a small copy of it on its back. A bear waits at the other end",
      "The painting on the wall now shows one apple. The snail is halfway, and its copy still shows an empty plate",
      "The snail is with the bear and says 0 apples, while the painting on the wall shows one",
    ],
  },
  nameTags: {
    captions: [
      "Ana sits on place 0 and has a balloon. There are no name tags, so the duck only knows the places",
      "Zul comes in at the front and everybody moves over. The balloon belongs to place 0, so now Zul has it",
      "Once more, and this time everybody gets a name tag",
      "Zul comes in at the front again. The balloon belongs to ana, so it goes along with her",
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
      "Bebek ini React. Dia cuma melukis yang tertulis di buku catatan: 0 apel",
      "Menekan bel tidak menyentuh lukisannya. Yang berubah angka di buku catatan, dan bebeknya melihat itu",
      "Jadi bebeknya melukis ulang seluruh gambarnya, dan sekarang ada 1 apel",
    ],
    actions: ["Tekan belnya", "Biarkan dia melukis"],
    alt: [
      "Loteng seorang pelukis. Ada bel bertuliskan tambah 1, buku catatan bertuliskan 0, dan lukisan piring kosong di dinding. Seekor bebek dengan kuas berdiri di dekatnya",
      "Sebuah tangan menekan bel. Buku catatannya bertuliskan 1, lukisannya masih piring kosong, dan bebeknya memikirkan satu apel",
      "Bebeknya mengangkat kuas. Lukisan di dinding menampilkan piring dengan satu apel",
    ],
  },
  snapshot: {
    says: "0 apel!",
    captions: [
      "Siput berangkat membawa salinan lukisan hari ini: 0 apel",
      "Selagi dia di jalan, bebek melukis yang baru dengan 1 apel. Salinan di punggung siput tidak berubah",
      "Dia sampai dan menceritakan yang dia bawa. Padahal di dinding sudah 1",
    ],
    actions: ["Lukis yang baru", "Biarkan dia sampai"],
    alt: [
      "Lukisan di dinding menampilkan piring kosong. Seekor siput membawa salinan kecilnya di punggung. Seekor beruang menunggu di ujung",
      "Lukisan di dinding sekarang punya satu apel. Siputnya di tengah jalan, dan salinannya masih piring kosong",
      "Siputnya sampai di beruang dan bilang 0 apel, sementara lukisan di dinding punya satu",
    ],
  },
  nameTags: {
    captions: [
      "Ana duduk di tempat 0 dan memegang balon. Tidak ada tanda nama, jadi bebeknya cuma tahu nomor tempat",
      "Zul masuk di paling depan dan semua bergeser. Balonnya milik tempat 0, jadi sekarang Zul yang memegangnya",
      "Sekali lagi, dan kali ini semua dapat tanda nama",
      "Zul masuk di paling depan lagi. Balonnya milik ana, jadi balon itu ikut pindah bersamanya",
    ],
    actions: ["Biarkan Zul masuk", "Bagikan tanda nama", "Biarkan Zul masuk"],
    alt: [
      "Bangku dengan tempat 0, 1 dan 2. Seekor kucing dengan balon merah duduk di 0 dan beruang di 1",
      "Seekor kelinci duduk di 0 memegang balon. Kucingnya di 1 tanpa balon dan sedih, dan beruangnya di 2",
      "Kucingnya kembali di 0 dengan balon dan memakai tanda nama ana. Papan nama beruangnya budi",
      "Kelinci dengan tanda nama zul duduk di 0. Kucingnya di 1 dan masih memegang balonnya",
    ],
  },
}

export const words = { en, id }
