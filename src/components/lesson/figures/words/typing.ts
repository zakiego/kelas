// The words in the TypeScript drawings. They load with the lessons that use them.
const en = {
  blank: {
    captions: [
      "A machine passes pots on. The label is all you know about what's in one",
      "With any, the pot comes out without its label",
      "So Ana has to taste it to find out. It was chili",
      "With <T>, the machine reads the label first, and puts the same one back on",
      "Tea goes in, T becomes tea, and tea comes out",
    ],
    actions: ["Send the pot in", "Try it", "Use <T> instead", "Send in tea"],
    alt: [
      "A pot labeled chili stands on a belt, in front of a machine called any. Ana waits at the other end",
      "The pot is on Ana's side with a question mark on it. Its label lies torn on the floor",
      "Ana took a spoonful and breathes fire",
      "The machine is called <T> now, and says T = chili. The pot in front of Ana still has its chili label",
      "The machine says T = tea. A pot labeled tea stands in front of Ana, and she drinks a cup",
    ],
    chili: "chili",
    tea: "tea",
  },
  dial: {
    captions: [
      "Three switches decide what the page shows. Loading is on",
      "Nothing stops all three from being on, so the page shows everything at once",
      "A dial instead. It can only point at one",
      "When it points at failed, the page only shows what went wrong",
      "When it points at done, there's only the list",
    ],
    actions: [
      "Turn on the rest",
      "Use a dial",
      "Turn to failed",
      "Turn to done",
    ],
    alt: [
      "A desk with three switches: loading, failed and done. Only loading is on, and the screen on the wall shows a spinner",
      "All three switches are on. On the screen a spinner, a red error and a list lie on top of each other. Ana throws up her hands",
      "The desk has one dial with the same three words around it. It points at loading, and the screen shows only a spinner",
      "The dial points at failed, and the screen shows only the red error",
      "The dial points at done, and the screen shows only the list. Ana is happy",
    ],
    failed: "No internet",
  },
  sealed: {
    captions: [
      "A sealed parcel from a server. Nobody knows what's in it",
      "as User: Budi puts a label on it, without looking",
      "Ana opens it, and there's no name in it. The label didn't change that",
      "The next one, he opens and checks first: is there a name, and is it text?",
      "Now the label is true, and Ana can use what's in it",
    ],
    actions: [
      "Say as User",
      "Open it",
      "Look first this time",
      "Put the label on",
    ],
    alt: [
      "A closed parcel with a question mark stands on a table, next to a hatch with the word server",
      "The parcel has a label that says User. Budi put it on while looking the other way",
      "The parcel is open and a moth flies out. Ana looks sad and says undefined",
      "Another parcel is open. Budi looks at it with a magnifying glass, and a card with name Ana sticks out. A list has two checks",
      "The parcel has a User label with a check on it. Ana holds the card with her name and is happy",
    ],
    there: "a name",
    text: "it's text",
  },
}

const id: typeof en = {
  blank: {
    captions: [
      "Sebuah mesin meneruskan stoples. Cuma labelnya yang memberi tahu isinya",
      "Dengan any, stoplesnya keluar tanpa label",
      "Jadi Ana harus mencicipinya dulu untuk tahu. Ternyata cabai",
      "Dengan <T>, mesinnya membaca labelnya dulu, lalu memasang label yang sama",
      "Teh masuk, T jadi teh, dan yang keluar juga teh",
    ],
    actions: ["Masukkan stoples", "Cicipi", "Ganti jadi <T>", "Masukkan teh"],
    alt: [
      "Stoples berlabel cabai ada di ban berjalan, di depan mesin bernama any. Ana menunggu di ujung lainnya",
      "Stoplesnya sudah di sisi Ana dengan tanda tanya. Labelnya sobek dan jatuh ke lantai",
      "Ana mencicipi sesendok dan menyemburkan api",
      "Mesinnya sekarang bernama <T> dan bertuliskan T = cabai. Stoples di depan Ana masih berlabel cabai",
      "Mesinnya bertuliskan T = teh. Stoples berlabel teh ada di depan Ana, dan dia minum secangkir",
    ],
    chili: "cabai",
    tea: "teh",
  },
  dial: {
    captions: [
      "Tiga sakelar menentukan isi halaman. Yang menyala loading",
      "Tidak ada yang mencegah ketiganya menyala, jadi halamannya menampilkan semuanya sekaligus",
      "Sekarang pakai satu kenop putar. Dia cuma bisa menunjuk satu",
      "Saat menunjuk failed, halamannya cuma menampilkan apa yang salah",
      "Saat menunjuk done, yang ada cuma daftarnya",
    ],
    actions: [
      "Nyalakan sisanya",
      "Pakai kenop putar",
      "Putar ke failed",
      "Putar ke done",
    ],
    alt: [
      "Sebuah meja dengan tiga sakelar: loading, failed, dan done. Cuma loading yang menyala, dan layar di dinding menampilkan tanda memuat",
      "Ketiga sakelar menyala. Di layar, tanda memuat, error merah, dan daftar saling bertumpuk. Ana mengangkat kedua tangannya",
      "Mejanya punya satu kenop putar dengan tiga kata yang sama di sekelilingnya. Kenopnya menunjuk loading, dan layarnya cuma menampilkan tanda memuat",
      "Kenopnya menunjuk failed, dan layarnya cuma menampilkan error merah",
      "Kenopnya menunjuk done, dan layarnya cuma menampilkan daftar. Ana senang",
    ],
    failed: "Internet mati",
  },
  sealed: {
    captions: [
      "Paket tersegel dari sebuah server. Tidak ada yang tahu isinya",
      "as User: Budi menempel label, tanpa melihat isinya",
      "Ana membukanya, dan tidak ada name di dalamnya. Labelnya tidak mengubah isinya",
      "Yang berikutnya dia buka dan cek dulu: ada name tidak, dan isinya teks bukan?",
      "Sekarang labelnya benar, dan Ana bisa memakai isinya",
    ],
    actions: [
      "Tulis as User",
      "Buka paketnya",
      "Kali ini cek dulu",
      "Tempel labelnya",
    ],
    alt: [
      "Paket tertutup dengan tanda tanya ada di meja, di sebelah lubang paket bertuliskan server",
      "Paketnya berlabel User. Budi menempelnya sambil melihat ke arah lain",
      "Paketnya terbuka dan seekor ngengat terbang keluar. Ana kelihatan sedih dan berkata undefined",
      "Paket lain terbuka. Budi melihatnya dengan kaca pembesar, dan kartu dengan name Ana muncul dari dalamnya. Ada daftar dengan dua centang",
      "Paketnya berlabel User dengan tanda centang. Ana memegang kartu berisi namanya dan senang",
    ],
    there: "ada name",
    text: "isinya teks",
  },
}

export const words = { en, id }
