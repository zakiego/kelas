// The words in the drawings about building an API. They load with the lessons that use
// them.
const en = {
  tube: {
    captions: [
      "A capsule drops out of the tube. Who sent it? The clerk can't see that",
      "Everything they asked is on the slip inside. That's the request",
      "The clerk makes an answer, with a number that says it went well. That's the response",
      "Up it goes. The clerk is ready for the next one",
    ],
    actions: ["Open it", "Make an answer", "Send it back"],
    alt: [
      "An octopus with a clerk's cap stands behind a counter in a coral post room. A closed capsule has come out of a glass tube that goes up through the ceiling",
      "The octopus holds up a slip that says GET /hours",
      "In another arm it holds a sheet that says 200 and 18:00",
      "The capsule goes up through the glass tube, and the octopus waves after it",
    ],
  },
  sideDoor: {
    form: "Form",
    captions: [
      "The shop's form only lets you pick 1 to 10. This capsule is fine",
      "But the tube is open to anyone. This one never went past the form",
      "The clerk doesn't look, so for minus three packs the shop pays",
      "Now the clerk checks every capsule. This one goes back with a 400",
    ],
    actions: ["Skip the form", "Just believe it", "Check it here too"],
    alt: [
      "In the water, a blue fish stands at a form with the number 2 on it and 1 - 10 below. Its capsule goes through a tube to the octopus in the post room. The slip says count: 2. Halfway, the tube has a second end that's open",
      "A grey pike with teeth is at the open end of the tube, away from the form. Its slip says count: -3",
      "The octopus looks sad and three coins lie on the counter, next to the red capsule",
      "The slip hangs next to 1 - 10 with a red cross in between, and a stamp says 400. The red capsule is back with the pike, who isn't smiling anymore",
    ],
  },
  openWall: {
    captions: [
      "Something breaks behind the wall, right when somebody asks",
      "Showing them the whole error is like opening the wall. Anyone can look in",
      "Better: the wall stays shut. The visitor gets a 500 with a number on it",
      "The same number is in the log, with the whole story. So the team finds the leak",
    ],
    actions: ["Show the error", "Shut the wall", "Look in the log"],
    alt: [
      "A blue fish waits outside a wall. Behind it, in the post room, a pipe is broken and water sprays out. There's a cupboard with drawers called customers, orders and cards",
      "The hatch in the wall is open and light falls out. On the wall inside it says: no column totl. The blue fish is startled, and behind it a grey pike looks in too",
      "The hatch is shut and the pike is gone. The fish has a note with 500 and 8c1f. Inside there's a sheet: 8c1f: no column totl",
      "A red crab has fixed the pipe, under the sheet with 8c1f. The fish outside still sees only its note",
    ],
  },
  wrongInvoice: {
    ana: "Ana",
    budi: "Budi",
    captions: [
      "Budi is logged in and asks for his invoice, number 42. He gets it",
      "Now he asks for 41. He's still logged in, so he gets that one too. It's Ana's",
      "With a second question it stops: is the one who asks also the owner?",
      "Ana asks for the same number, and to her the answer is yes",
    ],
    actions: ["Ask for 41", "Check the owner", "Let Ana ask"],
    alt: [
      "A green fish called Budi holds up /invoices/42. In the post room are two drawers: 41 is Ana's in blue, 42 is Budi's in green. Budi has a paper with 42 and a green dot",
      "Budi holds up /invoices/41, and has a paper with a blue dot now. On the wall only one question is checked: is there somebody. Ana, a blue fish, looks sad",
      "The octopus keeps the paper with the blue dot. On the wall, a green dot and a blue dot aren't the same. Budi gets a 403 and looks sad",
      "A blue fish called Ana holds up /invoices/41. On the wall the two dots are both blue, and she has the paper",
    ],
  },
}

const id: typeof en = {
  tube: {
    captions: [
      "Sebuah kapsul jatuh dari tabung. Siapa pengirimnya? Petugasnya tidak bisa melihat",
      "Semua yang diminta tertulis di kertas di dalamnya. Itulah request",
      "Petugasnya membuat jawaban, dengan angka yang bilang semuanya lancar. Itulah response",
      "Kapsulnya naik lagi. Petugasnya siap untuk yang berikutnya",
    ],
    actions: ["Buka", "Buat jawaban", "Kirim balik"],
    alt: [
      "Seekor gurita bertopi petugas berdiri di belakang meja di ruang pos dari karang. Kapsul yang masih tertutup baru keluar dari tabung kaca yang menembus langit-langit",
      "Gurita itu mengangkat kertas bertuliskan GET /hours",
      "Di lengan lain dia memegang kertas bertuliskan 200 dan 18:00",
      "Kapsulnya naik lewat tabung kaca, dan gurita itu melambaikan lengannya",
    ],
  },
  sideDoor: {
    form: "Form",
    captions: [
      "Form toko cuma memberi pilihan 1 sampai 10. Kapsul ini aman",
      "Tapi tabungnya terbuka untuk siapa saja. Yang ini tidak pernah lewat form",
      "Petugasnya tidak mengecek, jadi untuk minus tiga bungkus, toko yang membayar",
      "Sekarang petugasnya mengecek setiap kapsul. Yang ini dikembalikan dengan 400",
    ],
    actions: ["Lewati form-nya", "Percaya saja", "Cek juga di sini"],
    alt: [
      "Di air, seekor ikan biru berdiri di depan form dengan angka 2, dan di bawahnya 1 - 10. Kapsulnya masuk lewat tabung ke gurita di ruang pos. Di kertasnya tertulis count: 2. Di tengah jalan, tabungnya punya ujung lain yang terbuka",
      "Seekor ikan abu-abu bergigi ada di ujung tabung yang terbuka, jauh dari form. Di kertasnya tertulis count: -3",
      "Gurita itu terlihat sedih, dan tiga koin ada di meja, di sebelah kapsul merah",
      "Kertas itu tergantung di sebelah 1 - 10 dengan silang merah di antaranya, dan ada cap bertuliskan 400. Kapsul merahnya kembali ke ikan abu-abu itu, yang sekarang tidak tersenyum lagi",
    ],
  },
  openWall: {
    captions: [
      "Ada yang rusak di balik tembok, tepat saat seseorang bertanya",
      "Menunjukkan seluruh error-nya sama seperti membuka tembok. Siapa saja bisa mengintip",
      "Lebih baik temboknya tetap tertutup. Pengunjung mendapat 500 dan sebuah nomor",
      "Nomor yang sama ada di log, bersama cerita lengkapnya. Jadi tim menemukan bocornya",
    ],
    actions: ["Tampilkan error-nya", "Tutup temboknya", "Lihat log-nya"],
    alt: [
      "Seekor ikan biru menunggu di luar tembok. Di baliknya, di ruang pos, ada pipa pecah yang menyemburkan air. Ada lemari dengan laci bernama customers, orders, dan cards",
      "Jendela di temboknya terbuka dan cahaya keluar. Di dinding dalam tertulis: no column totl. Ikan biru itu kaget, dan di belakangnya ikan abu-abu bergigi ikut mengintip",
      "Jendelanya tertutup dan ikan abu-abu itu pergi. Ikan biru memegang kertas dengan 500 dan 8c1f. Di dalam ada kertas: 8c1f: no column totl",
      "Seekor kepiting merah sudah memperbaiki pipanya, di bawah kertas dengan 8c1f. Ikan di luar tetap cuma melihat kertasnya",
    ],
  },
  wrongInvoice: {
    ana: "Ana",
    budi: "Budi",
    captions: [
      "Budi sudah login dan meminta tagihannya, nomor 42. Dia mendapatkannya",
      "Lalu dia meminta 41. Dia masih login, jadi yang itu juga dia dapat. Padahal itu milik Ana",
      "Dengan pertanyaan kedua, ini berhenti: apakah yang meminta juga pemiliknya?",
      "Ana meminta nomor yang sama, dan untuk dia jawabannya ya",
    ],
    actions: ["Minta nomor 41", "Cek pemiliknya", "Giliran Ana"],
    alt: [
      "Ikan hijau bernama Budi mengangkat /invoices/42. Di ruang pos ada dua laci: 41 milik Ana dengan warna biru, 42 milik Budi dengan warna hijau. Budi memegang kertas dengan 42 dan titik hijau",
      "Budi mengangkat /invoices/41, dan sekarang memegang kertas dengan titik biru. Di dinding cuma satu pertanyaan yang dicentang: apakah ada orangnya. Ana, ikan biru, terlihat sedih",
      "Gurita itu menahan kertas dengan titik biru. Di dinding, titik hijau dan titik biru tidak sama. Budi mendapat 403 dan terlihat sedih",
      "Ikan biru bernama Ana mengangkat /invoices/41. Di dinding kedua titiknya biru, dan dia mendapat kertasnya",
    ],
  },
}

export const words = { en, id }
