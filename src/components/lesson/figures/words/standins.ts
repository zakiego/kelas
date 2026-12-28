// The words in the drawings of Testing Intermediate.
const en = {
  signed: {
    captions: [
      "The inspector has to sign whether the truck gets across",
      "It's only halfway, and he signs already: fine",
      "He goes home. The bridge breaks, and his list still says fine",
      "With await he stays until it's over, and signs what really happened",
    ],
    actions: ["Send the truck", "Keep driving", "Do it again with await"],
    alt: [
      "A truck stands in front of a bridge. On the other side an inspector stands next to an empty list",
      "The truck is on the first part of the bridge. The inspector looks happy, and the list has a green check mark",
      "The inspector walks away. Behind him the truck hangs in a hole in the bridge, and the list still has a green check mark",
      "A sign says run 2. The inspector is still there and says await. He sees the truck in the hole, and the list has a red cross",
    ],
  },
  cardboard: {
    captions: [
      "For every truck that crosses, the postman brings the mayor a letter",
      "Test it all day, and he drowns in letters nobody meant to send",
      "So for the test there's a postman made of cardboard. The letter stays in his bag",
      "Ana reads it: the right person, the right text. And the mayor has his peace",
    ],
    actions: ["Test it all day", "Swap the postman", "Look in the bag"],
    alt: [
      "A truck on a bridge. On the left a postman with a letter, on the right the mayor with one letter in front of him",
      "The mayor stands behind a big pile of letters and looks sad. Ana is surprised",
      "A flat postman with a cut line around him stands where the real one was, with a letter in a bag. The pile is gone, and the mayor is happy",
      "Ana has the letter in her hand. It says to: mayor, 1 truck, with a green check mark",
    ],
  },
  hands: {
    captions: [
      "At six the bridge has to close. It's noon, and nobody wants to wait six hours",
      "So Ana turns the hands herself. One minute to six: still open, as it should be",
      "One minute more. Exactly six, and the barrier comes down",
      "Then she puts the clock back, or everyone after her is late",
    ],
    actions: ["Turn it to 17:59", "One more minute", "Put it back"],
    alt: [
      "A big clock says 12:00 next to a bridge with an open barrier. Ana looks bored",
      "The clock says 17:59. Ana reaches for it, the barrier is still open, and there's a green check mark",
      "The clock says 18:00 and the barrier is down, with a green check mark",
      "The clock says 12:00 again, and the barrier is open",
    ],
  },
  "half-bridges": {
    captions: [
      "Ana builds the left half. She tests it against a cardboard right half: fine",
      "Budi builds the right half, and tests it against a cardboard left half: fine",
      "Then the real ones meet, and they don't. Budi's is higher, and nobody knew",
      "One truck over the whole bridge finds that. Now they match",
    ],
    actions: [
      "Test the other half",
      "Put them together",
      "Lower the right half",
    ],
    alt: [
      "A truck stands on a steel half of a bridge. The other half is made of cardboard, at the same height. Green check mark",
      "Now the right half is steel and stands higher. The left half is cardboard, just as high as that one. Green check mark",
      "Both halves are steel. The right one is higher, and the truck can't get past the step in the middle. Red cross, and Ana and Budi are shocked",
      "Both halves are at the same height, and the truck is past the middle. Green check mark",
    ],
  },
  crate: {
    captions: [
      "Truck 1 gets across, but it loses a crate on the way",
      "Truck 2 runs into it. Red, though nothing is wrong with truck 2",
      "Send truck 2 alone, and it's green. So it depends on who came before",
      "Sweep the bridge before every truck, and the order doesn't matter anymore",
    ],
    actions: ["Send truck 2", "Send only truck 2", "Sweep in between"],
    alt: [
      "A red truck with a 1 is across the bridge, with a green check mark. A crate lies on the bridge, and a blue truck with a 2 waits",
      "Truck 2 stands on the bridge right behind the crate, under a red cross",
      "A sign says run 2. Truck 2 is on an empty bridge, under a green check mark. Truck 1 isn't there",
      "Ana stands on the bridge with a broom, and the crate is in the river. Both trucks have a green check mark",
    ],
  },
}

const id: typeof en = {
  signed: {
    captions: [
      "Pengawas harus menandatangani apakah truknya sampai di seberang",
      "Truknya baru setengah jalan, dan dia sudah menandatangani: aman",
      "Dia pulang. Jembatannya rusak, dan daftarnya tetap bilang aman",
      "Dengan await dia menunggu sampai selesai, dan menandatangani apa yang benar-benar terjadi",
    ],
    actions: ["Kirim truknya", "Jalan terus", "Ulangi dengan await"],
    alt: [
      "Truk berdiri di depan jembatan. Di seberang ada pengawas di sebelah daftar yang masih kosong",
      "Truknya ada di bagian awal jembatan. Pengawasnya senang, dan daftarnya sudah dapat centang hijau",
      "Pengawasnya berjalan pergi. Di belakangnya truk tersangkut di lubang jembatan, dan daftarnya tetap bercentang hijau",
      "Ada tanda run 2. Pengawasnya masih di situ dan bilang await. Dia melihat truk di dalam lubang, dan daftarnya dapat silang merah",
    ],
  },
  cardboard: {
    captions: [
      "Untuk tiap truk yang lewat, tukang pos mengantar surat ke wali kota",
      "Diuji seharian, dan dia tenggelam dalam surat yang tidak perlu",
      "Jadi untuk test ada tukang pos dari karton. Suratnya tetap di tasnya",
      "Ana membacanya: orangnya benar, isinya benar. Dan wali kotanya tenang",
    ],
    actions: ["Uji seharian", "Ganti tukang posnya", "Lihat isi tasnya"],
    alt: [
      "Truk di atas jembatan. Di kiri ada tukang pos membawa surat, di kanan wali kota dengan satu surat di depannya",
      "Wali kota berdiri di belakang tumpukan besar surat dan terlihat sedih. Ana terkejut",
      "Tukang pos pipih dengan garis gunting di sekelilingnya berdiri di tempat yang asli, dengan surat di dalam tas. Tumpukannya hilang, dan wali kotanya senang",
      "Ana memegang suratnya. Tulisannya to: mayor, 1 truck, dengan centang hijau",
    ],
  },
  hands: {
    captions: [
      "Jam enam jembatannya harus tutup. Sekarang tengah hari, dan tidak ada yang mau menunggu enam jam",
      "Jadi Ana memutar jarumnya sendiri. Kurang satu menit: masih buka, dan memang harusnya begitu",
      "Satu menit lagi. Pas jam enam, dan palangnya turun",
      "Setelah itu jamnya dikembalikan, kalau tidak semua orang setelah dia terlambat",
    ],
    actions: ["Putar ke 17:59", "Satu menit lagi", "Kembalikan"],
    alt: [
      "Jam besar menunjukkan 12:00 di sebelah jembatan yang palangnya terbuka. Ana terlihat bosan",
      "Jamnya menunjukkan 17:59. Ana meraih jamnya, palangnya masih terbuka, dan ada centang hijau",
      "Jamnya menunjukkan 18:00 dan palangnya turun, dengan centang hijau",
      "Jamnya menunjukkan 12:00 lagi, dan palangnya terbuka",
    ],
  },
  "half-bridges": {
    captions: [
      "Ana membangun separuh kiri. Dia mengujinya dengan separuh kanan dari karton: aman",
      "Budi membangun separuh kanan, dan mengujinya dengan separuh kiri dari karton: aman",
      "Lalu yang asli dipertemukan, dan ternyata tidak ketemu. Punya Budi lebih tinggi, dan tidak ada yang tahu",
      "Satu truk yang melewati seluruh jembatan menemukannya. Sekarang tingginya sama",
    ],
    actions: [
      "Uji separuh lainnya",
      "Pertemukan keduanya",
      "Turunkan separuh kanan",
    ],
    alt: [
      "Truk berdiri di separuh jembatan dari baja. Separuh lainnya dari karton, tingginya sama. Centang hijau",
      "Sekarang separuh kanan dari baja dan lebih tinggi. Separuh kirinya karton, sama tingginya dengan itu. Centang hijau",
      "Kedua separuh dari baja. Yang kanan lebih tinggi, dan truknya tidak bisa melewati undakan di tengah. Silang merah, dan Ana serta Budi kaget",
      "Kedua separuh sama tinggi, dan truknya sudah melewati tengah. Centang hijau",
    ],
  },
  crate: {
    captions: [
      "Truk 1 sampai di seberang, tapi petinya jatuh di jalan",
      "Truk 2 menabraknya. Merah, padahal truk 2 tidak salah apa-apa",
      "Kirim truk 2 sendirian, dan hasilnya hijau. Jadi tergantung siapa yang lewat sebelumnya",
      "Sapu jembatannya sebelum tiap truk, dan urutannya tidak penting lagi",
    ],
    actions: ["Kirim truk 2", "Kirim truk 2 saja", "Sapu di antaranya"],
    alt: [
      "Truk merah bernomor 1 sudah di seberang, dengan centang hijau. Ada peti di jembatan, dan truk biru bernomor 2 menunggu",
      "Truk 2 berhenti di jembatan tepat di belakang peti, di bawah silang merah",
      "Ada tanda run 2. Truk 2 ada di jembatan yang kosong, di bawah centang hijau. Truk 1 tidak ada",
      "Ana berdiri di jembatan membawa sapu, dan petinya ada di sungai. Kedua truk dapat centang hijau",
    ],
  },
}

export const words = { en, id }
