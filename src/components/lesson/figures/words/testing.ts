// The words in the Testing drawings.
const en = {
  truck: {
    captions: [
      "The bridge is new. Before anyone crosses, a test truck goes first",
      "It holds, so the others may go too",
      "Weeks later someone puts in another plank. It looks fine",
      "The same truck goes again, and finds it before anyone else is on the bridge",
    ],
    actions: ["Send the truck", "Change something", "Send it again"],
    alt: [
      "A wooden bridge over a river. On the left a truck that says test, on the other side people who wait",
      "The truck is on the other side, and a green check mark hangs over the bridge",
      "A builder with a hammer stands on the bridge. One plank is yellow now, and it lies a bit crooked. The truck is back on the left",
      "The new plank lies in the river and the truck hangs in the hole, under a red cross. Nobody else is on the bridge",
    ],
  },
  lamp: {
    captions: [
      "The lamp is green, so the bridge is fine. Right?",
      "At night the bridge breaks. The lamp is still green",
      "Ana looks at the cable. It was never connected to the bridge",
      "She plugs it in while the bridge is broken. Now it's red, so it works",
      "The bridge is repaired, and this green means something",
    ],
    actions: [
      "Break the bridge",
      "Look at the lamp",
      "Plug it in",
      "Repair the bridge",
    ],
    alt: [
      "A bridge with a green lamp on a pole next to it. Its plug lies on the ground, next to the socket of the bridge, but nobody looks at that",
      "It's dark. Most of the planks lie in the river, and the lamp is green",
      "It's day, and the bridge is still broken. Ana points at the loose plug",
      "The cable runs from the lamp to the bridge now, and the lamp is red",
      "The planks are back, the cable is still in, and the lamp is green. Ana is happy",
    ],
  },
  limit: {
    captions: [
      "The sign allows up to 10 tons. A truck of 3 may cross, and it does",
      "A truck of 30 may not, and the barrier stays down. All good so far",
      "Now one of exactly 10. That's allowed, but the barrier stays down",
      "Someone fixed the barrier, and exactly 10 may cross. No other truck would have shown this",
    ],
    actions: ["Try a huge one", "Try exactly 10", "Fix the barrier"],
    alt: [
      "A round sign says 10 t. The barrier is up, and a truck of 3 tons is on the bridge, under a green check mark",
      "The barrier is down in front of a truck of 30 tons, under a green check mark",
      "The barrier is down in front of a truck of 10 tons, under a red cross. Ana is surprised",
      "The barrier is up and the truck of 10 tons is on the bridge, under a green check mark",
    ],
  },
  planks: {
    captions: [
      "The inspector checks the bridge, with his eyes closed",
      "He leaves footprints on every plank he steps on",
      "100%, says his report. He was on every single one",
      "Only now he looks, and sees the crack. Looking is what expect does",
    ],
    actions: [
      "Walk to the middle",
      "Walk to the end",
      "Take off the blindfold",
    ],
    alt: [
      "A man with a blindfold stands in front of a bridge. One of its six planks has a red crack. His report says 0%",
      "He's in the middle. There are footprints under the first three planks, and the report says 50%",
      "He's on the other side and happy. There are footprints under all six planks, the cracked one too, and the report says 100%",
      "He's back on the bridge, the blindfold hangs around his neck, and he points at the crack in surprise. The report still says 100%",
    ],
  },
  rebuild: {
    captions: [
      "Two ways to check a bridge: drive over it, or count its planks",
      "The bridge gets rebuilt in steel. It does the same, only better",
      "The truck still crosses. The one who counted planks says it's wrong",
      "So he throws his list away. What counts is that you get across",
    ],
    actions: ["Rebuild the bridge", "Check it again", "Throw the list away"],
    alt: [
      "A truck that says test drives over a wooden bridge. Next to it stands a man with a list of six planks. Both have a green check mark",
      "The bridge is made of steel now, without planks. The truck waits on the left, and the man is surprised",
      "The truck is on the steel bridge with a green check mark. The man looks sad, and his list of six planks has a red cross",
      "The truck still has its green check mark. The list floats in the river, and the man is happy",
    ],
  },
}

const id: typeof en = {
  truck: {
    captions: [
      "Jembatannya baru. Sebelum ada yang menyeberang, truk uji lewat dulu",
      "Jembatannya kuat, jadi yang lain boleh lewat juga",
      "Beberapa minggu kemudian ada yang mengganti satu papan. Kelihatannya baik-baik saja",
      "Truk yang sama lewat lagi, dan menemukannya sebelum ada orang lain di jembatan",
    ],
    actions: ["Kirim truknya", "Ubah sesuatu", "Kirim lagi"],
    alt: [
      "Jembatan kayu di atas sungai. Di kiri ada truk bertuliskan test, di seberang ada orang-orang yang menunggu",
      "Truknya sudah di seberang, dan ada tanda centang hijau di atas jembatan",
      "Seorang tukang dengan palu berdiri di jembatan. Satu papannya sekarang kuning, dan letaknya agak miring. Truknya sudah kembali di kiri",
      "Papan baru itu jatuh ke sungai dan truknya tersangkut di lubangnya, di bawah tanda silang merah. Tidak ada orang lain di jembatan",
    ],
  },
  lamp: {
    captions: [
      "Lampunya hijau, jadi jembatannya aman. Benar begitu?",
      "Malam-malam jembatannya rusak. Lampunya tetap hijau",
      "Ana melihat kabelnya. Ternyata tidak pernah tersambung ke jembatan",
      "Dia mencolokkannya selagi jembatannya rusak. Sekarang merah, jadi lampunya bekerja",
      "Jembatannya diperbaiki, dan hijau yang ini ada artinya",
    ],
    actions: [
      "Rusakkan jembatannya",
      "Lihat lampunya",
      "Colokkan",
      "Perbaiki jembatannya",
    ],
    alt: [
      "Sebuah jembatan dengan lampu hijau di tiang di sebelahnya. Colokannya tergeletak di tanah, di sebelah stopkontak jembatan, tapi tidak ada yang memperhatikan",
      "Hari gelap. Sebagian besar papannya ada di sungai, dan lampunya hijau",
      "Hari sudah siang, dan jembatannya masih rusak. Ana menunjuk colokan yang lepas",
      "Sekarang kabelnya tersambung dari lampu ke jembatan, dan lampunya merah",
      "Papannya sudah kembali, kabelnya masih tersambung, dan lampunya hijau. Ana senang",
    ],
  },
  limit: {
    captions: [
      "Rambunya membolehkan sampai 10 ton. Truk 3 ton boleh lewat, dan memang lewat",
      "Truk 30 ton tidak boleh, dan palangnya tetap turun. Sejauh ini benar",
      "Sekarang yang pas 10 ton. Itu boleh, tapi palangnya tetap turun",
      "Palangnya sudah diperbaiki, dan yang pas 10 ton boleh lewat. Truk lain tidak akan menunjukkan ini",
    ],
    actions: ["Coba yang raksasa", "Coba yang pas 10", "Perbaiki palangnya"],
    alt: [
      "Rambu bundar bertuliskan 10 t. Palangnya terangkat, dan truk 3 ton ada di jembatan, di bawah tanda centang hijau",
      "Palangnya turun di depan truk 30 ton, di bawah tanda centang hijau",
      "Palangnya turun di depan truk 10 ton, di bawah tanda silang merah. Ana terkejut",
      "Palangnya terangkat dan truk 10 ton ada di jembatan, di bawah tanda centang hijau",
    ],
  },
  planks: {
    captions: [
      "Pengawas memeriksa jembatan, dengan mata tertutup",
      "Dia meninggalkan jejak kaki di tiap papan yang dia injak",
      "100%, kata laporannya. Semua papan sudah dia injak",
      "Baru sekarang dia melihat, dan ada retakan. Melihat itu tugasnya expect",
    ],
    actions: ["Jalan ke tengah", "Jalan sampai ujung", "Buka penutup matanya"],
    alt: [
      "Seorang laki-laki dengan mata tertutup kain berdiri di depan jembatan. Satu dari enam papannya retak merah. Laporannya bertuliskan 0%",
      "Dia di tengah. Ada jejak kaki di bawah tiga papan pertama, dan laporannya bertuliskan 50%",
      "Dia sudah di seberang dan senang. Ada jejak kaki di bawah keenam papan, yang retak juga, dan laporannya bertuliskan 100%",
      "Dia kembali di jembatan, penutup matanya sudah turun ke leher, dan dia menunjuk retakan itu dengan terkejut. Laporannya tetap bertuliskan 100%",
    ],
  },
  rebuild: {
    captions: [
      "Dua cara memeriksa jembatan: dilewati truk, atau dihitung papannya",
      "Jembatannya dibangun ulang dari baja. Gunanya sama, cuma lebih bagus",
      "Truknya tetap bisa lewat. Yang menghitung papan bilang jembatannya salah",
      "Jadi daftarnya dia buang. Yang penting orang bisa sampai ke seberang",
    ],
    actions: ["Bangun ulang jembatannya", "Periksa lagi", "Buang daftarnya"],
    alt: [
      "Truk bertuliskan test lewat di jembatan kayu. Di sebelahnya berdiri laki-laki dengan daftar enam papan. Dua-duanya dapat centang hijau",
      "Sekarang jembatannya dari baja, tanpa papan. Truknya menunggu di kiri, dan laki-laki itu terkejut",
      "Truknya ada di jembatan baja dengan centang hijau. Laki-laki itu terlihat sedih, dan daftar enam papannya dapat silang merah",
      "Truknya tetap dapat centang hijau. Daftarnya hanyut di sungai, dan laki-laki itu senang",
    ],
  },
}

export const words = { en, id }
