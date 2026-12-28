// The words in the drawings about building an API. They load with the lessons that use
// them.
const en = {
  tube: {
    captions: [
      "A request comes in. The octopus is your function, and it can't see who sent the capsule",
      "It opens the capsule. The slip says what was asked, here GET /hours. That's the request",
      "It makes the answer: the text 18:00, and the number 200, which means it worked. That's the response",
      "The response goes back to whoever asked, and the function is ready for the next request",
    ],
    actions: ["Open the capsule", "Make the response", "Send it back"],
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
      "The form only lets you pick 1 to 10 packs. This order for 2 is fine",
      "But the tube is open to anyone. This order for -3 packs didn't go through the form",
      "The server doesn't check the number, so for minus three packs the shop has to pay the customer",
      "Now the server checks every order. -3 isn't between 1 and 10, so this one goes back with status 400",
    ],
    actions: [
      "Go around the form",
      "Take it without a check",
      "Check on the server too",
    ],
    alt: [
      "In the water, a blue fish stands at a form with the number 2 on it and 1 - 10 below. Its capsule goes through a tube to the octopus in the post room. The slip says count: 2. Halfway, the tube has a second end that's open",
      "A grey pike with teeth is at the open end of the tube, away from the form. Its slip says count: -3",
      "The octopus looks sad and three coins lie on the counter, next to the red capsule",
      "The slip hangs next to 1 - 10 with a red cross in between, and a stamp says 400. The red capsule is back with the pike, who isn't smiling anymore",
    ],
  },
  openWall: {
    captions: [
      "Something breaks on the server while a visitor waits for an answer",
      "The server sends the whole error: no column totl. Now everyone can read it, also someone who wants to break in",
      "This is better: the visitor gets a 500 with the number 8c1f, and the details stay inside",
      "The same number is in the log, next to the details. So the team finds the mistake and can fix it",
    ],
    actions: ["Send the whole error", "Send only a number", "Look in the log"],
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
      "Budi is logged in and asks for invoice 42. It's his own, and he gets it",
      "Now he asks for 41. The server only checks if someone is logged in, so he gets Ana's invoice too",
      "Now the server also checks the owner. Budi isn't the owner of 41, so he gets a 403",
      "Ana asks for the same invoice. She's the owner, so she gets it",
    ],
    actions: ["Ask for 41", "Check the owner too", "Ana asks for 41"],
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
      "Ada request masuk. Guritanya adalah function-mu, dan pengirim kapsulnya tidak kelihatan dari sini",
      "Kapsulnya dibuka. Di kertasnya tertulis apa yang diminta, di sini GET /hours. Itulah request",
      "Jawabannya dibuat: teks 18:00, dan angka 200 yang artinya berhasil. Itulah response",
      "Response-nya kembali ke yang meminta, dan function-nya siap untuk request berikutnya",
    ],
    actions: ["Buka kapsulnya", "Buat response", "Kirim balik"],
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
      "Form-nya cuma memberi pilihan 1 sampai 10 bungkus. Pesanan untuk 2 bungkus ini aman",
      "Tapi tabungnya terbuka untuk siapa saja. Pesanan untuk -3 bungkus ini tidak lewat form",
      "Server tidak mengecek angkanya, jadi untuk minus tiga bungkus, malah toko yang harus membayar pelanggan",
      "Sekarang server mengecek setiap pesanan. -3 tidak ada di antara 1 dan 10, jadi pesanan ini dikembalikan dengan status 400",
    ],
    actions: ["Kirim tanpa form", "Terima tanpa dicek", "Cek juga di server"],
    alt: [
      "Di air, seekor ikan biru berdiri di depan form dengan angka 2, dan di bawahnya 1 - 10. Kapsulnya masuk lewat tabung ke gurita di ruang pos. Di kertasnya tertulis count: 2. Di tengah jalan, tabungnya punya ujung lain yang terbuka",
      "Seekor ikan abu-abu bergigi ada di ujung tabung yang terbuka, jauh dari form. Di kertasnya tertulis count: -3",
      "Gurita itu terlihat sedih, dan tiga koin ada di meja, di sebelah kapsul merah",
      "Kertas itu tergantung di sebelah 1 - 10 dengan silang merah di antaranya, dan ada cap bertuliskan 400. Kapsul merahnya kembali ke ikan abu-abu itu, yang sekarang tidak tersenyum lagi",
    ],
  },
  openWall: {
    captions: [
      "Ada yang rusak di server, waktu seorang pengunjung menunggu jawaban",
      "Server mengirim seluruh error-nya: no column totl. Sekarang siapa saja bisa membacanya, juga orang yang mau membobol",
      "Ini lebih baik: pengunjung mendapat 500 dengan nomor 8c1f, dan detailnya tetap di dalam",
      "Nomor yang sama ada di log, di sebelah detailnya. Jadi tim bisa menemukan kesalahannya dan memperbaikinya",
    ],
    actions: [
      "Kirim seluruh error-nya",
      "Kirim nomornya saja",
      "Lihat log-nya",
    ],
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
      "Budi sudah login dan meminta tagihan 42. Itu miliknya sendiri, jadi dia mendapatkannya",
      "Lalu dia meminta 41. Server cuma mengecek apakah ada yang login, jadi tagihan Ana juga dia dapat",
      "Sekarang server juga mengecek pemiliknya. Budi bukan pemilik tagihan 41, jadi dia mendapat 403",
      "Ana meminta tagihan yang sama. Dia pemiliknya, jadi dia mendapatkannya",
    ],
    actions: ["Minta nomor 41", "Cek juga pemiliknya", "Ana meminta 41"],
    alt: [
      "Ikan hijau bernama Budi mengangkat /invoices/42. Di ruang pos ada dua laci: 41 milik Ana dengan warna biru, 42 milik Budi dengan warna hijau. Budi memegang kertas dengan 42 dan titik hijau",
      "Budi mengangkat /invoices/41, dan sekarang memegang kertas dengan titik biru. Di dinding cuma satu pertanyaan yang dicentang: apakah ada orangnya. Ana, ikan biru, terlihat sedih",
      "Gurita itu menahan kertas dengan titik biru. Di dinding, titik hijau dan titik biru tidak sama. Budi mendapat 403 dan terlihat sedih",
      "Ikan biru bernama Ana mengangkat /invoices/41. Di dinding kedua titiknya biru, dan dia mendapat kertasnya",
    ],
  },
}

export const words = { en, id }
