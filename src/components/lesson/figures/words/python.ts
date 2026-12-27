// The words in the Python drawings. They load with the lessons that use them.
const en = {
  hallway: {
    captions: [
      "Python walks down the code line by line. The two lines further in are in a room behind the if",
      "stock is 0, so the check is true and the door opens",
      "It goes in and runs both lines",
      "The next line is back in line with the if, so it's in the hallway. It runs too",
      "Now stock is 3. The check isn't true, and the door stays shut",
      "Python walks past the room, and the line in the hallway still runs",
    ],
    actions: ["Check the if", "Go in", "Walk on", "Try it with 3", "Walk on"],
    alt: [
      "A house seen from above. A small green snake stands in the hallway, next to the line stock = 0. Below it is the if, and behind a closed door is a room with two print lines. The last print line is in the hallway again",
      "The snake is at the if, and the door of the room is open",
      "The snake is in the room. The screen shows Sold out and Try Monday",
      "The snake is in the hallway at the last line. The screen shows Sold out, Try Monday and Bye",
      "The first line says stock = 3. The snake is at the if and the door is closed. The screen is empty",
      "The snake is at the last line in the hallway. The screen only shows Bye",
    ],
  },
}

const id: typeof en = {
  hallway: {
    captions: [
      "Python menelusuri kode baris demi baris. Dua baris yang lebih masuk ada di ruangan di balik if",
      "stock isinya 0, jadi syaratnya benar dan pintunya terbuka",
      "Dia masuk dan menjalankan kedua baris itu",
      "Baris berikutnya sejajar lagi dengan if, jadi letaknya di lorong. Baris itu juga jalan",
      "Sekarang stock isinya 3. Syaratnya tidak terpenuhi, dan pintunya tetap tertutup",
      "Python melewati ruangan itu, dan baris di lorong tetap jalan",
    ],
    actions: [
      "Cek if-nya",
      "Masuk",
      "Jalan terus",
      "Coba dengan 3",
      "Jalan terus",
    ],
    alt: [
      "Sebuah rumah dilihat dari atas. Ular hijau kecil berdiri di lorong, di sebelah baris stock = 0. Di bawahnya ada if, dan di balik pintu tertutup ada ruangan berisi dua baris print. Baris print terakhir ada di lorong lagi",
      "Ularnya ada di if, dan pintu ruangannya terbuka",
      "Ularnya ada di dalam ruangan. Layarnya menampilkan Sold out dan Try Monday",
      "Ularnya di lorong, di baris terakhir. Layarnya menampilkan Sold out, Try Monday, dan Bye",
      "Baris pertama sekarang stock = 3. Ularnya ada di if dan pintunya tertutup. Layarnya kosong",
      "Ularnya di baris terakhir di lorong. Layarnya cuma menampilkan Bye",
    ],
  },
}

export const words = { en, id }
