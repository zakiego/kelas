// The words in the Docker drawings.
const en = {
  kitchen: {
    captions: [
      "At home the cake is perfect every time",
      "At the market you only have the recipe. Another fire, no cinnamon, and it burns",
      "So pack the whole kitchen in a box: the oven, the cinnamon and the recipe",
      "At the market you open the box, and it's the cake from home. That's what an image does",
    ],
    actions: ["Go to the market", "Pack the kitchen", "Go again"],
    alt: [
      "A penguin with a cook's hat in a kitchen, next to an oven, a jar of cinnamon and a recipe. There's a nice cake",
      "The penguin at a market stall by the sea, with only the recipe and a small fire. The cake is black and smokes",
      "Back in the kitchen. The oven, the cinnamon and the recipe are in a yellow box",
      "The yellow box stands in the market stall with everything in it, and the cake is as nice as at home",
    ],
  },
  layers: {
    captions: [
      "Three layers. The code is under the libraries",
      "You change the code. The libraries stand on it, so they're made again too",
      "That's a long wait, for one comma",
      "Now the other way around: the code is on top",
      "Change the code again. Only the top layer is made once more",
    ],
    actions: ["Change the code", "Wait", "Swap them", "Change the code"],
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
      "Stall 1 is open, and customers are in line",
      "Stall 2 is put up next to it, with the shutter down. Nobody goes there yet",
      "Is it ready? Yes. Now the shutter goes up",
      "New customers go to stall 2. Stall 1 helps the last one",
      "Then stall 1 is folded up. It's kept, in case you need to go back",
    ],
    actions: [
      "Put up a new one",
      "Ask if it's ready",
      "Send customers over",
      "Close the old one",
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
      "Di rumah kuenya selalu sempurna",
      "Di pasar kamu cuma punya resepnya. Apinya lain, kayu manisnya tidak ada, dan kuenya gosong",
      "Jadi kemas seluruh dapurnya dalam kotak: oven, kayu manis, dan resepnya",
      "Di pasar kamu membuka kotaknya, dan kuenya sama seperti di rumah. Itulah yang dilakukan image",
    ],
    actions: ["Pergi ke pasar", "Kemas dapurnya", "Pergi lagi"],
    alt: [
      "Penguin dengan topi koki di dapur, di sebelah oven, stoples kayu manis, dan resep. Ada kue yang cantik",
      "Penguinnya di lapak pasar di tepi laut, cuma dengan resep dan api kecil. Kuenya hitam dan berasap",
      "Kembali di dapur. Oven, kayu manis, dan resepnya ada di dalam kotak kuning",
      "Kotak kuningnya ada di lapak pasar dengan semua isinya, dan kuenya secantik di rumah",
    ],
  },
  layers: {
    captions: [
      "Tiga lapisan. Kodenya ada di bawah library",
      "Kamu mengubah kodenya. Library berdiri di atasnya, jadi ikut dibuat ulang",
      "Menunggunya lama, cuma demi satu koma",
      "Sekarang dibalik: kodenya di atas",
      "Ubah kodenya lagi. Cuma lapisan teratas yang dibuat ulang",
    ],
    actions: ["Ubah kodenya", "Tunggu", "Tukar tempatnya", "Ubah kodenya"],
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
      "Lapak 1 buka, dan pelanggan antre",
      "Lapak 2 didirikan di sebelahnya, dengan penutup masih turun. Belum ada yang ke sana",
      "Sudah siap? Ya. Sekarang penutupnya naik",
      "Pelanggan baru pergi ke lapak 2. Lapak 1 melayani yang terakhir",
      "Lalu lapak 1 dilipat. Disimpan, siapa tahu kamu perlu kembali",
    ],
    actions: [
      "Dirikan yang baru",
      "Tanya apakah sudah siap",
      "Arahkan pelanggan",
      "Tutup yang lama",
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
