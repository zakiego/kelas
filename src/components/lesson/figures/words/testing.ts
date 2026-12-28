// The words in the Testing drawings.
const en = {
  truck: {
    captions: [
      "The bridge is your code. Before anyone may cross, a heavy test truck goes first",
      "The bridge holds, so the test passes. Now the people can cross too",
      "Weeks later, a builder replaces one plank. That's like a change in your code. It looks fine",
      "The same truck goes again, and the new plank breaks. The test found the mistake while nobody else was on the bridge",
    ],
    actions: ["Send the truck", "Replace a plank", "Send the truck again"],
    alt: [
      "A wooden bridge over a river. On the left a truck that says test, on the other side people who wait",
      "The truck is on the other side, and a green check mark hangs over the bridge",
      "A builder with a hammer stands on the bridge. One plank is yellow now, and it lies a bit crooked. The truck is back on the left",
      "The new plank lies in the river and the truck hangs in the hole, under a red cross. Nobody else is on the bridge",
    ],
  },
  lamp: {
    captions: [
      "The lamp should show if the bridge is safe. It's green now, and the bridge is fine",
      "At night the bridge breaks, but the lamp is still green. It's like a test that passes while the code is broken",
      "Ana looks at the cable and finds out why: the lamp was never plugged in to the bridge",
      "She plugs it in while the bridge is still broken. The lamp turns red, so now she knows that it works",
      "The bridge is repaired and the lamp turns green. This time green really means that the bridge is safe",
    ],
    actions: [
      "Break the bridge",
      "Look at the cable",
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
      "The sign allows trucks up to 10 tons. This one weighs 3 tons, so the barrier goes up. That's right",
      "A truck of 30 tons is too heavy, and the barrier stays down. That's right too",
      "This truck weighs exactly 10 tons. The sign allows it, but the barrier stays down. Here's the mistake",
      "The barrier is fixed, and the truck of 10 tons may cross. The trucks of 3 and 30 tons didn't show this mistake",
    ],
    actions: ["Try 30 tons", "Try exactly 10 tons", "Fix the barrier"],
    alt: [
      "A round sign says 10 t. The barrier is up, and a truck of 3 tons is on the bridge, under a green check mark",
      "The barrier is down in front of a truck of 30 tons, under a green check mark",
      "The barrier is down in front of a truck of 10 tons, under a red cross. Ana is surprised",
      "The barrier is up and the truck of 10 tons is on the bridge, under a green check mark",
    ],
  },
  planks: {
    captions: [
      "The inspector has to check the bridge, but he keeps his eyes closed. His report starts at 0%",
      "His footprints show which planks he stepped on. That's 3 of the 6, so his report says 50%",
      "He stepped on all 6 planks, so the report says 100%. But he didn't notice the crack, because he didn't look",
      "Now he looks and finds the crack. In a test, expect does the looking. The report was 100% before and after",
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
      "Two checks of the same bridge. The truck drives over it, and the man counts its planks. Both say it's fine",
      "The bridge is rebuilt in steel. You can still cross it, but there are no planks anymore",
      "The truck can still cross, so its check passes. The man's list says 6 planks, so his check fails, although the bridge is fine",
      "He throws his list away. The check with the truck stays, because it tests what the bridge is for",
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
      "Jembatannya itu kodemu. Sebelum ada yang boleh menyeberang, truk uji yang berat lewat dulu",
      "Jembatannya kuat, jadi test-nya lolos. Sekarang orang-orang juga boleh menyeberang",
      "Beberapa minggu kemudian, seorang tukang mengganti satu papan. Itu seperti perubahan di kodemu. Kelihatannya baik-baik saja",
      "Truk yang sama lewat lagi, dan papan barunya jebol. Test-nya menemukan kesalahan itu selagi tidak ada orang lain di jembatan",
    ],
    actions: ["Kirim truknya", "Ganti satu papan", "Kirim truknya lagi"],
    alt: [
      "Jembatan kayu di atas sungai. Di kiri ada truk bertuliskan test, di seberang ada orang-orang yang menunggu",
      "Truknya sudah di seberang, dan ada tanda centang hijau di atas jembatan",
      "Seorang tukang dengan palu berdiri di jembatan. Satu papannya sekarang kuning, dan letaknya agak miring. Truknya sudah kembali di kiri",
      "Papan baru itu jatuh ke sungai dan truknya tersangkut di lubangnya, di bawah tanda silang merah. Tidak ada orang lain di jembatan",
    ],
  },
  lamp: {
    captions: [
      "Lampunya harus menunjukkan apakah jembatannya aman. Sekarang hijau, dan jembatannya memang baik-baik saja",
      "Malam-malam jembatannya rusak, tapi lampunya tetap hijau. Ini seperti test yang lolos padahal kodenya rusak",
      "Ana melihat kabelnya dan tahu penyebabnya: lampunya tidak pernah dicolokkan ke jembatan",
      "Dia mencolokkannya selagi jembatannya masih rusak. Lampunya jadi merah, jadi sekarang dia tahu lampunya bekerja",
      "Jembatannya diperbaiki dan lampunya jadi hijau. Kali ini hijau benar-benar berarti jembatannya aman",
    ],
    actions: [
      "Rusakkan jembatannya",
      "Lihat kabelnya",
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
      "Rambunya membolehkan truk sampai 10 ton. Truk ini beratnya 3 ton, jadi palangnya naik. Itu benar",
      "Truk 30 ton terlalu berat, dan palangnya tetap turun. Itu juga benar",
      "Truk ini beratnya pas 10 ton. Menurut rambunya boleh, tapi palangnya tetap turun. Di sinilah kesalahannya",
      "Palangnya sudah diperbaiki, dan truk 10 ton boleh lewat. Truk 3 ton dan 30 ton tadi tidak menunjukkan kesalahan ini",
    ],
    actions: ["Coba 30 ton", "Coba pas 10 ton", "Perbaiki palangnya"],
    alt: [
      "Rambu bundar bertuliskan 10 t. Palangnya terangkat, dan truk 3 ton ada di jembatan, di bawah tanda centang hijau",
      "Palangnya turun di depan truk 30 ton, di bawah tanda centang hijau",
      "Palangnya turun di depan truk 10 ton, di bawah tanda silang merah. Ana terkejut",
      "Palangnya terangkat dan truk 10 ton ada di jembatan, di bawah tanda centang hijau",
    ],
  },
  planks: {
    captions: [
      "Pengawas harus memeriksa jembatan, tapi matanya tertutup. Laporannya mulai dari 0%",
      "Jejak kakinya menunjukkan papan mana yang sudah diinjak. Itu 3 dari 6 papan, jadi laporannya 50%",
      "Keenam papan sudah diinjak, jadi laporannya 100%. Tapi retakannya tidak ketahuan, karena dia tidak melihat",
      "Sekarang dia melihat dan menemukan retakannya. Di sebuah test, yang melihat itu expect. Laporannya 100% sebelum maupun sesudahnya",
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
      "Ada dua cara memeriksa jembatan yang sama. Truk lewat di atasnya, dan orang ini menghitung papannya. Menurut keduanya, jembatannya baik",
      "Jembatannya dibangun ulang dari baja. Orang tetap bisa menyeberang, tapi papannya sudah tidak ada",
      "Truknya tetap bisa lewat, jadi pengecekannya lolos. Di daftar orang ini harusnya ada 6 papan, jadi pengecekannya gagal, padahal jembatannya baik",
      "Daftarnya dibuang. Pengecekan dengan truk tetap dipakai, karena yang diuji adalah kegunaan jembatannya",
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
