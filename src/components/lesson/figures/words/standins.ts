// The words in the drawings of Testing Intermediate.
const en = {
  signed: {
    captions: [
      "The truck is a promise that isn't finished yet. The inspector is the test, and he has to sign if the truck gets across",
      "The truck is only halfway, but the inspector doesn't wait. He signs that all is well",
      "He goes home, and then the bridge breaks. The list still has a green check mark, like a test that didn't wait",
      "With await, he stays until the truck is done. Now he sees the bridge break, and the list gets a red cross",
    ],
    actions: [
      "Send the truck",
      "Let the truck drive on",
      "Do it again with await",
    ],
    alt: [
      "A truck stands in front of a bridge. On the other side an inspector stands next to an empty list",
      "The truck is on the first part of the bridge. The inspector looks happy, and the list has a green check mark",
      "The inspector walks away. Behind him the truck hangs in a hole in the bridge, and the list still has a green check mark",
      "A sign says run 2. The inspector is still there and says await. He sees the truck in the hole, and the list has a red cross",
    ],
  },
  cardboard: {
    captions: [
      "When a truck crosses, the postman brings the mayor a letter. He's the function that sends the mail",
      "After a day of testing, the mayor has a big pile of letters. The tests used the real postman, so every letter was sent",
      "In the test, a cardboard postman takes his place. The letter stays in his bag, so the mayor gets nothing",
      "Ana takes the letter out and checks it. It's for the right person and has the right text, so the test passes",
    ],
    actions: ["Test it all day", "Use a cardboard postman", "Look in the bag"],
    alt: [
      "A truck on a bridge. On the left a postman with a letter, on the right the mayor with one letter in front of him",
      "The mayor stands behind a big pile of letters and looks sad. Ana is surprised",
      "A flat postman with a cut line around him stands where the real one was, with a letter in a bag. The pile is gone, and the mayor is happy",
      "Ana has the letter in her hand. It says to: mayor, 1 truck, with a green check mark",
    ],
  },
  hands: {
    captions: [
      "The bridge has to close at six. It's noon now, and Ana doesn't want to wait six hours to check it",
      "She turns the clock to 17:59. The bridge is still open one minute before six, and that's right",
      "One minute later it's exactly six, and the barrier comes down. That's right too, and nobody had to wait",
      "Ana puts the clock back to the real time. Otherwise the tests after hers get the wrong time",
    ],
    actions: ["Turn it to 17:59", "One more minute", "Put the clock back"],
    alt: [
      "A big clock says 12:00 next to a bridge with an open barrier. Ana looks bored",
      "The clock says 17:59. Ana reaches for it, the barrier is still open, and there's a green check mark",
      "The clock says 18:00 and the barrier is down, with a green check mark",
      "The clock says 12:00 again, and the barrier is open",
    ],
  },
  "half-bridges": {
    captions: [
      "Ana builds the left half of the bridge. She tests it with a cardboard copy of the right half, and the test passes",
      "Budi builds the right half, and tests it with a cardboard left half. That test passes too",
      "Now the two real halves meet. Budi's is higher, and the truck gets stuck. The cardboard copies had the wrong height, so no test showed it",
      "The right half is lower now, and the truck gets past the middle. A test over the whole bridge checks if the halves fit",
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
      "Truck 1 is the first test. It gets across, but it loses a crate on the bridge",
      "Truck 2 is the second test. It runs into the crate and fails, although nothing is wrong with truck 2",
      "Now truck 2 goes alone, and it gets across. So its result depends on which test ran before it",
      "Ana sweeps the bridge before every truck. Now both get across, in any order",
    ],
    actions: ["Send truck 2", "Send only truck 2", "Sweep before every truck"],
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
      "Truknya itu promise yang belum selesai. Pengawasnya itu test, dan dia harus menandatangani apakah truknya sampai di seberang",
      "Truknya baru setengah jalan, tapi pengawasnya tidak menunggu. Dia menandatangani bahwa semuanya aman",
      "Dia pulang, lalu jembatannya rusak. Di daftarnya tetap ada centang hijau, seperti test yang tidak menunggu",
      "Dengan await, dia menunggu sampai truknya selesai. Sekarang dia melihat jembatannya rusak, dan daftarnya dapat silang merah",
    ],
    actions: [
      "Kirim truknya",
      "Biarkan truknya jalan terus",
      "Ulangi dengan await",
    ],
    alt: [
      "Truk berdiri di depan jembatan. Di seberang ada pengawas di sebelah daftar yang masih kosong",
      "Truknya ada di bagian awal jembatan. Pengawasnya senang, dan daftarnya sudah dapat centang hijau",
      "Pengawasnya berjalan pergi. Di belakangnya truk tersangkut di lubang jembatan, dan daftarnya tetap bercentang hijau",
      "Ada tanda run 2. Pengawasnya masih di situ dan bilang await. Dia melihat truk di dalam lubang, dan daftarnya dapat silang merah",
    ],
  },
  cardboard: {
    captions: [
      "Kalau ada truk yang lewat, tukang pos mengantar surat ke wali kota. Tukang pos itu function yang mengirim email",
      "Setelah seharian diuji, wali kota punya tumpukan surat. Test-nya memakai tukang pos yang asli, jadi semua suratnya terkirim",
      "Di test, tukang pos dari karton menggantikannya. Suratnya tetap di tasnya, jadi wali kota tidak menerima apa-apa",
      "Ana mengambil suratnya dan mengeceknya. Penerimanya benar dan isinya benar, jadi test-nya lolos",
    ],
    actions: ["Uji seharian", "Pakai tukang pos karton", "Lihat isi tasnya"],
    alt: [
      "Truk di atas jembatan. Di kiri ada tukang pos membawa surat, di kanan wali kota dengan satu surat di depannya",
      "Wali kota berdiri di belakang tumpukan besar surat dan terlihat sedih. Ana terkejut",
      "Tukang pos pipih dengan garis gunting di sekelilingnya berdiri di tempat yang asli, dengan surat di dalam tas. Tumpukannya hilang, dan wali kotanya senang",
      "Ana memegang suratnya. Tulisannya to: mayor, 1 truck, dengan centang hijau",
    ],
  },
  hands: {
    captions: [
      "Jembatannya harus tutup jam enam. Sekarang jam dua belas siang, dan Ana tidak mau menunggu enam jam untuk mengeceknya",
      "Dia memutar jamnya ke 17:59. Satu menit sebelum jam enam jembatannya masih buka, dan itu benar",
      "Satu menit kemudian pas jam enam, dan palangnya turun. Itu juga benar, dan tidak ada yang perlu menunggu",
      "Ana mengembalikan jamnya ke waktu yang asli. Kalau tidak, test setelahnya memakai waktu yang salah",
    ],
    actions: ["Putar ke 17:59", "Satu menit lagi", "Kembalikan jamnya"],
    alt: [
      "Jam besar menunjukkan 12:00 di sebelah jembatan yang palangnya terbuka. Ana terlihat bosan",
      "Jamnya menunjukkan 17:59. Ana meraih jamnya, palangnya masih terbuka, dan ada centang hijau",
      "Jamnya menunjukkan 18:00 dan palangnya turun, dengan centang hijau",
      "Jamnya menunjukkan 12:00 lagi, dan palangnya terbuka",
    ],
  },
  "half-bridges": {
    captions: [
      "Ana membangun separuh kiri jembatan. Dia mengujinya dengan tiruan karton dari separuh kanan, dan test-nya lolos",
      "Budi membangun separuh kanan, dan mengujinya dengan separuh kiri dari karton. Test itu juga lolos",
      "Sekarang kedua separuh yang asli bertemu. Milik Budi lebih tinggi, dan truknya tersangkut. Tinggi tiruan kartonnya salah, jadi tidak ada test yang menunjukkannya",
      "Separuh kanannya sudah diturunkan, dan truknya bisa lewat. Test yang melewati seluruh jembatan mengecek apakah kedua separuhnya cocok",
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
      "Truk 1 itu test pertama. Truknya sampai di seberang, tapi menjatuhkan peti di jembatan",
      "Truk 2 itu test kedua. Truknya menabrak peti itu dan gagal, padahal truk 2 tidak ada masalah",
      "Sekarang truk 2 lewat sendirian, dan sampai di seberang. Jadi hasilnya bergantung pada test mana yang jalan sebelumnya",
      "Ana menyapu jembatannya sebelum setiap truk. Sekarang keduanya sampai di seberang, dengan urutan apa pun",
    ],
    actions: ["Kirim truk 2", "Kirim truk 2 saja", "Sapu sebelum setiap truk"],
    alt: [
      "Truk merah bernomor 1 sudah di seberang, dengan centang hijau. Ada peti di jembatan, dan truk biru bernomor 2 menunggu",
      "Truk 2 berhenti di jembatan tepat di belakang peti, di bawah silang merah",
      "Ada tanda run 2. Truk 2 ada di jembatan yang kosong, di bawah centang hijau. Truk 1 tidak ada",
      "Ana berdiri di jembatan membawa sapu, dan petinya ada di sungai. Kedua truk dapat centang hijau",
    ],
  },
}

export const words = { en, id }
