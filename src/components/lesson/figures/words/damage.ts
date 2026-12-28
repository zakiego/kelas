import type { Line } from "./attacks"

// The words in the drawings about limiting the damage. They load with the lessons that
// use them.
const en = {
  guestList: {
    captions: [
      "The browser opens a page of the shelter. The site's own script, app.js, wants to run there, and Zed's script too",
      "Someone forgot to escape one place, so Zed's script is in the page. The browser has no list, so it runs both scripts",
      "Now the server sends a policy with the page, and only app.js is on it. The hole is still there, but Zed's script doesn't run",
    ],
    actions: ["Open the page", "Send a policy"],
    alt: [
      "The browser, a helper with a window for a head, stands next to a page with a dashed red hole in it. A cook with app.js on his shirt waits at the door, and a burglar with script on his shirt behind him",
      "Both of them are in the page. There's a warning sign at the burglar, and the browser looks startled",
      "The browser has a list from the server that says only app.js. The cook is in the page with a green check mark, and the burglar stands outside with a red cross",
    ],
    list: [{ ours: "Only:" }, { ours: "app.js" }] as Line[],
  },
  messenger: {
    captions: [
      "Zed wants to reach the machine 10.0.0.5 inside the network. He can't do that from the internet",
      "So he asks the server for a preview of that address. The server is inside the network",
      "The machines inside trust the server, so it can connect. It sends what it finds there back to Zed",
      "Now the server has a list of sites it may go to. 10.0.0.5 isn't on the list, so the server refuses",
    ],
    actions: [
      "Ask the server for it",
      "Let the server go there",
      "Give the server a list",
    ],
    alt: [
      "Zed stands in front of a wall, and a red cross shows that he can't get through. Behind the wall are a helper called server, a guard, and a machine called 10.0.0.5",
      "Zed hands a note with 10.0.0.5 through a slot in the wall",
      "The server walks past the guard to the machine. The guard says: go ahead. Outside, Zed gets a gold key",
      "The server is back at its place, with a list that says only photos.example. The note with 10.0.0.5 has a red cross",
    ],
    pass: "Go ahead",
    allowed: [{ ours: "Only:" }, { ours: "photos.example" }] as Line[],
  },
  newCook: {
    captions: [
      "The package slides works in your program, like a cook in your kitchen. Version 2.1.0 has been fine for years",
      "Last night version 2.1.1 came out. Your program doesn't use it until someone has looked at what changed",
      "This happens when nobody looks. The new version has the same name, but it steals your passwords and keys",
    ],
    actions: ["Publish a new version", "Install it without looking"],
    alt: [
      "In a kitchen stands an open box with 2.1.0 on it, and a cook with slides on his shirt. A bunch of keys hangs on the wall",
      "Nothing changed for the cook. Next to him stands a second box, shut, with 2.1.1 and a question mark",
      "The open box says 2.1.1 now. Out of it came a burglar with a cook's hat and slides on his shirt, and he has the keys",
    ],
  },
}

const id: typeof en = {
  guestList: {
    captions: [
      "Browser membuka halaman tempat adopsi. Script milik situsnya, app.js, mau jalan di sana, dan script Zed juga",
      "Ada tempat yang lupa di-escape, jadi script Zed ada di halaman. Browser tidak punya daftar, jadi kedua script itu dijalankan",
      "Sekarang server mengirim policy bersama halamannya, dan cuma app.js yang ada di situ. Celahnya masih ada, tapi script Zed tidak jalan",
    ],
    actions: ["Buka halamannya", "Kirim policy"],
    alt: [
      "Browser, petugas berkepala jendela, berdiri di sebelah halaman dengan lubang merah putus-putus. Seorang koki dengan tulisan app.js di bajunya menunggu di pintu, dan di belakangnya pencuri dengan tulisan script",
      "Keduanya ada di dalam halaman. Di dekat pencurinya ada tanda bahaya, dan browser terlihat kaget",
      "Browser punya daftar dari server bertuliskan cuma app.js. Kokinya ada di halaman dengan centang hijau, dan pencurinya di luar dengan silang merah",
    ],
    list: [{ ours: "Cuma:" }, { ours: "app.js" }] as Line[],
  },
  messenger: {
    captions: [
      "Zed ingin mencapai mesin 10.0.0.5 di dalam jaringan. Dari internet, dia tidak bisa",
      "Jadi dia meminta gambar kecil dari alamat itu ke server. Server ada di dalam jaringan",
      "Mesin di dalam jaringan percaya pada server, jadi server bisa terhubung. Yang ditemukannya di sana dikirim ke Zed",
      "Sekarang server punya daftar situs yang boleh didatangi. 10.0.0.5 tidak ada di daftar, jadi server menolak",
    ],
    actions: [
      "Minta lewat server",
      "Biarkan server ke sana",
      "Beri server daftar",
    ],
    alt: [
      "Zed berdiri di depan tembok, dan silang merah menunjukkan dia tidak bisa lewat. Di balik tembok ada petugas bernama server, seorang satpam, dan mesin bernama 10.0.0.5",
      "Zed menyodorkan kertas bertuliskan 10.0.0.5 lewat celah di tembok",
      "Server berjalan melewati satpam ke mesin itu. Satpamnya bilang: silakan. Di luar, Zed mendapat kunci emas",
      "Server kembali di tempatnya, dengan daftar bertuliskan cuma photos.example. Kertas dengan 10.0.0.5 diberi silang merah",
    ],
    pass: "Silakan",
    allowed: [{ ours: "Cuma:" }, { ours: "photos.example" }] as Line[],
  },
  newCook: {
    captions: [
      "Package slides bekerja di programmu, seperti koki di dapurmu. Versi 2.1.0 aman bertahun-tahun",
      "Semalam versi 2.1.1 keluar. Programmu tidak memakainya sampai ada yang melihat apa yang berubah",
      "Ini yang terjadi kalau tidak ada yang melihat. Versi barunya punya nama yang sama, tapi mencuri password dan kuncimu",
    ],
    actions: ["Rilis versi baru", "Pasang tanpa melihat"],
    alt: [
      "Di sebuah dapur ada kotak terbuka bertuliskan 2.1.0, dan seorang koki dengan tulisan slides di bajunya. Di dinding tergantung serenceng kunci",
      "Bagi kokinya tidak ada yang berubah. Di sebelahnya ada kotak kedua yang tertutup, bertuliskan 2.1.1 dan tanda tanya",
      "Di kotak yang terbuka sekarang tertulis 2.1.1. Dari situ keluar pencuri bertopi koki dengan tulisan slides di bajunya, dan kuncinya ada padanya",
    ],
  },
}

export const words = { en, id }
