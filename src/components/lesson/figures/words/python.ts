// The words in the Python drawings. They load with the lessons that use them.
const en = {
  hallway: {
    captions: [
      "Python starts at the first line. The two lines with spaces in front are inside the if, so they're drawn in a room behind a door",
      "Python gets to the if. stock is 0, so the condition is true and the door opens",
      "Python goes in and runs both lines, so both texts appear on the screen",
      "The last line is in line with the if, so it's outside the room, in the hallway. Python runs that one too",
      "The same code again, but now stock is 3. The condition isn't true, so the door stays closed",
      "Python skips the two lines in the room. The line in the hallway is outside the if, so it still runs",
    ],
    actions: [
      "Check the if",
      "Go in",
      "Run the next line",
      "Try it with stock = 3",
      "Run the next line",
    ],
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
      "Python mulai dari baris pertama. Dua baris yang diawali spasi ada di dalam if, jadi digambar di ruangan di balik pintu",
      "Python sampai di if. stock isinya 0, jadi syaratnya benar dan pintunya terbuka",
      "Python masuk dan menjalankan kedua baris itu, jadi kedua teksnya muncul di layar",
      "Baris terakhir sejajar dengan if, jadi letaknya di luar ruangan, di lorong. Baris ini juga dijalankan",
      "Kodenya sama, tapi sekarang stock isinya 3. Syaratnya salah, jadi pintunya tetap tertutup",
      "Python mengabaikan dua baris di dalam ruangan. Baris di lorong ada di luar if, jadi tetap jalan",
    ],
    actions: [
      "Cek if-nya",
      "Masuk",
      "Jalankan baris berikutnya",
      "Coba dengan stock = 3",
      "Jalankan baris berikutnya",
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
