import type { Line } from "./attacks"

// The words in the drawings about limiting the damage. They load with the lessons that
// use them.
const en = {
  guestList: {
    captions: [
      "A page is a room, and the browser stands at its door. The site's own script wants in",
      "Somebody forgot to escape one spot, so Zed's script gets in too. The browser never learned who belongs here",
      "Now the server sends a list along. The hole is still there, but whoever isn't on the list stays outside",
    ],
    actions: ["Open the page", "Send a list along"],
    alt: [
      "The browser, a helper with a window for a head, stands next to a page with a dashed red hole in it. A cook with app.js on his shirt waits at the door, and a burglar with script on his shirt behind him",
      "Both of them are in the page. There's a warning sign at the burglar, and the browser looks startled",
      "The browser has a list from the server that says only app.js. The cook is in the page with a green check mark, and the burglar stands outside with a red cross",
    ],
    list: [{ ours: "Only:" }, { ours: "app.js" }] as Line[],
  },
  messenger: {
    captions: [
      "Zed wants to get to a machine inside. From outside, the wall stops him",
      "So he asks the server for a preview, and gives it that address",
      "The guard inside knows the server, and lets it through. What it finds there goes back to Zed",
      "Now the server has a list of where it may go. This address isn't on it",
    ],
    actions: ["Ask the server instead", "Off it goes", "Give it a list"],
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
      "A package is a cook you let into your kitchen. This one has been fine for years",
      "Overnight a new version came. It waits, shut, until somebody looked at what's different",
      "This is what happens when nobody looks. It has the same name, and it's after your keys",
    ],
    actions: ["A new version", "Open it without looking"],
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
      "Sebuah halaman itu ruangan, dan browser berdiri di pintunya. Script milik situsnya mau masuk",
      "Ada yang lupa meng-escape satu tempat, jadi script Zed ikut masuk. Browser tidak pernah diberi tahu siapa yang boleh",
      "Sekarang server mengirim daftarnya. Celahnya masih ada, tapi yang tidak ada di daftar tetap di luar",
    ],
    actions: ["Buka halamannya", "Kirim daftarnya"],
    alt: [
      "Browser, petugas berkepala jendela, berdiri di sebelah halaman dengan lubang merah putus-putus. Seorang koki dengan tulisan app.js di bajunya menunggu di pintu, dan di belakangnya pencuri dengan tulisan script",
      "Keduanya ada di dalam halaman. Di dekat pencurinya ada tanda bahaya, dan browser terlihat kaget",
      "Browser punya daftar dari server bertuliskan cuma app.js. Kokinya ada di halaman dengan centang hijau, dan pencurinya di luar dengan silang merah",
    ],
    list: [{ ours: "Cuma:" }, { ours: "app.js" }] as Line[],
  },
  messenger: {
    captions: [
      "Zed ingin mencapai sebuah mesin di dalam. Dari luar, tembok menahannya",
      "Jadi dia meminta gambar kecil ke server, dan memberinya alamat itu",
      "Satpam di dalam mengenal server, dan membiarkannya lewat. Yang ditemukannya di sana sampai ke Zed",
      "Sekarang server punya daftar ke mana dia boleh pergi. Alamat ini tidak ada di situ",
    ],
    actions: ["Minta tolong server", "Dia berangkat", "Beri dia daftar"],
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
      "Package itu koki yang kamu izinkan masuk ke dapurmu. Yang ini aman bertahun-tahun",
      "Semalam datang versi baru. Kotaknya tetap tertutup sampai ada yang melihat apa bedanya",
      "Ini yang terjadi kalau tidak ada yang melihat. Namanya sama, dan dia mengincar kuncimu",
    ],
    actions: ["Ada versi baru", "Buka tanpa melihat"],
    alt: [
      "Di sebuah dapur ada kotak terbuka bertuliskan 2.1.0, dan seorang koki dengan tulisan slides di bajunya. Di dinding tergantung serenceng kunci",
      "Bagi kokinya tidak ada yang berubah. Di sebelahnya ada kotak kedua yang tertutup, bertuliskan 2.1.1 dan tanda tanya",
      "Di kotak yang terbuka sekarang tertulis 2.1.1. Dari situ keluar pencuri bertopi koki dengan tulisan slides di bajunya, dan kuncinya ada padanya",
    ],
  },
}

export const words = { en, id }
