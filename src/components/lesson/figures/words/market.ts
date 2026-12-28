// The words in the Docker drawings.
const en = {
  kitchen: {
    captions: [
      "At home the recipe works, because the kitchen has everything it needs. That's your app on your own laptop",
      "At the market there's only the recipe. The fire is different, the cinnamon is missing, and the cake burns. That's your code on a server",
      "Now everything goes in one box: the oven, the cinnamon and the recipe. The box is the image",
      "At the market the box has everything the recipe needs, so the cake is the same as at home",
    ],
    actions: [
      "Go to the market",
      "Pack the kitchen",
      "Take the box to the market",
    ],
    alt: [
      "A penguin with a cook's hat in a kitchen, next to an oven, a jar of cinnamon and a recipe. There's a nice cake",
      "The penguin at a market stall by the sea, with only the recipe and a small fire. The cake is black and smokes",
      "Back in the kitchen. The oven, the cinnamon and the recipe are in a yellow box",
      "The yellow box stands in the market stall with everything in it, and the cake is as nice as at home",
    ],
  },
  layers: {
    captions: [
      "The cake has three layers. The code, server.js, is under the libraries from npm ci",
      "You change the code, so its layer is made again. The libraries are on top of it, so they're installed again too",
      "Installing the libraries takes long, even when you only changed one comma in the code",
      "Now the lines are in another order: first the libraries, and the code on top",
      "You change the code again. Nothing is on top of it, so only that layer is made again, and that's quick",
    ],
    actions: [
      "Change the code",
      "Make the image again",
      "Swap the two layers",
      "Change the code",
    ],
    alt: [
      "A cake with three layers. From the bottom up: node, server.js and npm ci",
      "The layers server.js and npm ci are both off the cake",
      "The cake is whole again. A clock is nearly full, in red, and the penguin looks sad",
      "The layers from the bottom up: node, npm ci and server.js",
      "Only the layer server.js is off the cake. The clock has a small green piece",
    ],
  },
  stalls: {
    captions: [
      "Stall 1 is the version that's live now. It's serving customers",
      "Stall 2 is the new version. It starts next to the old one, but its shutter is down, so no customers go there yet",
      "The health check asks if stall 2 is ready. It says yes, so the shutter goes up",
      "New customers go to stall 2 from now on. Stall 1 finishes with the one it's still helping",
      "Stall 1 stops. It's folded up and kept, so you can go back to it if something is wrong with stall 2",
    ],
    actions: [
      "Start the new version",
      "Ask if it's ready",
      "Send new customers there",
      "Stop the old version",
    ],
    alt: [
      "A stall with number 1 and a blue roof, with three penguins in front of it",
      "Next to it stands a stall with number 2 and a red roof. Its shutter is closed, and the cook looks at it. The customers are still at stall 1",
      "The shutter of stall 2 is open, and there's a green check mark over it",
      "Two customers are at stall 2, one is still at stall 1",
      "All customers are at stall 2. Stall 1 is a folded packet with its number on it",
    ],
  },
}

const id: typeof en = {
  kitchen: {
    captions: [
      "Di rumah resepnya berhasil, karena semua yang dibutuhkan ada di dapur. Itu aplikasimu di laptopmu sendiri",
      "Di pasar cuma ada resepnya. Apinya beda, kayu manisnya tidak ada, dan kuenya gosong. Itu kodemu di sebuah server",
      "Sekarang semuanya masuk ke satu kotak: oven, kayu manis, dan resepnya. Kotak itu adalah image",
      "Di pasar, semua yang dibutuhkan resepnya ada di kotak itu, jadi kuenya sama seperti di rumah",
    ],
    actions: ["Pergi ke pasar", "Kemas dapurnya", "Bawa kotaknya ke pasar"],
    alt: [
      "Penguin dengan topi koki di dapur, di sebelah oven, stoples kayu manis, dan resep. Ada kue yang cantik",
      "Penguinnya di lapak pasar di tepi laut, cuma dengan resep dan api kecil. Kuenya hitam dan berasap",
      "Kembali di dapur. Oven, kayu manis, dan resepnya ada di dalam kotak kuning",
      "Kotak kuningnya ada di lapak pasar dengan semua isinya, dan kuenya secantik di rumah",
    ],
  },
  layers: {
    captions: [
      "Kuenya punya tiga lapisan. Kodenya, server.js, ada di bawah library dari npm ci",
      "Kamu mengubah kodenya, jadi lapisannya dibuat ulang. Library ada di atasnya, jadi ikut dipasang ulang",
      "Memasang library makan waktu lama, padahal kamu cuma mengubah satu koma di kode",
      "Sekarang urutan barisnya lain: library dulu, dan kodenya di atas",
      "Kamu mengubah kodenya lagi. Tidak ada apa-apa di atasnya, jadi cuma lapisan itu yang dibuat ulang, dan itu cepat",
    ],
    actions: [
      "Ubah kodenya",
      "Buat lagi image-nya",
      "Tukar kedua lapisan",
      "Ubah kodenya",
    ],
    alt: [
      "Kue dengan tiga lapisan. Dari bawah ke atas: node, server.js, dan npm ci",
      "Lapisan server.js dan npm ci dua-duanya terlepas dari kuenya",
      "Kuenya utuh lagi. Sebuah jam hampir penuh, berwarna merah, dan penguinnya sedih",
      "Lapisannya dari bawah ke atas: node, npm ci, dan server.js",
      "Cuma lapisan server.js yang terlepas dari kuenya. Jamnya punya potongan kecil berwarna hijau",
    ],
  },
  stalls: {
    captions: [
      "Lapak 1 adalah versi yang sekarang tayang. Lapak itu sedang melayani pelanggan",
      "Lapak 2 adalah versi baru. Lapak itu dibuka di sebelah yang lama, tapi penutupnya masih turun, jadi belum ada pelanggan ke sana",
      "Health check bertanya apakah lapak 2 sudah siap. Jawabannya ya, jadi penutupnya naik",
      "Pelanggan baru sekarang pergi ke lapak 2. Lapak 1 menyelesaikan pelanggan yang masih dilayani",
      "Lapak 1 berhenti. Lapaknya dilipat dan disimpan, jadi kamu bisa kembali ke sana kalau ada yang salah dengan lapak 2",
    ],
    actions: [
      "Jalankan versi baru",
      "Tanya apakah sudah siap",
      "Arahkan pelanggan baru ke sana",
      "Hentikan versi lama",
    ],
    alt: [
      "Lapak bernomor 1 dengan atap biru, dengan tiga penguin di depannya",
      "Di sebelahnya berdiri lapak bernomor 2 dengan atap merah. Penutupnya masih turun, dan kokinya sedang melihatnya. Pelanggan masih di lapak 1",
      "Penutup lapak 2 terbuka, dan ada tanda centang hijau di atasnya",
      "Dua pelanggan ada di lapak 2, satu masih di lapak 1",
      "Semua pelanggan ada di lapak 2. Lapak 1 jadi paket lipat dengan nomornya",
    ],
  },
}

export const words = { en, id }
