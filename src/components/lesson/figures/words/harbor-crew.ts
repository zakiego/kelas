// The words in the drawings of Go Advanced.
const en = {
  chalk: {
    captions: [
      "Two pelicans count visitors on one blackboard. They're two goroutines, and the number on the board is the variable. It says 7",
      "Two visitors come in at the same moment. Both pelicans read the number, and both read 7",
      "Both add 1 to the 7 they read, so both write 8",
      "Two visitors came in, but the number only went up by 1. One count is lost, and that's a data race",
      "Again from 7, but now there's only one piece of chalk. That's the lock. Only the pelican with the chalk may read and write",
      "The first one wrote 8 and hands over the chalk. Only now the second one may read, and it reads 8",
      "The second one adds 1 and writes 9. Two visitors came in, and both are counted",
    ],
    actions: [
      "Read",
      "Write",
      "Count again",
      "Take the lock",
      "Give back the lock",
      "The next one writes",
    ],
    alt: [
      "Two pelicans, each with a piece of chalk, on both sides of a blackboard that says visitors 7",
      "Ana and Budi have come in. Both pelicans think 7",
      "Both pelicans think 8, and the board says 8",
      "The board still says 8, and everyone looks startled or sad. A strip of paper says 7 plus 2 isn't 8",
      "The board says 7 again. Only the red pelican has chalk and stands close. It thinks 7. A strip says mu.Lock()",
      "The board says 8. Now only the yellow pelican has the chalk and stands close, and it thinks 8. The strip says mu.Unlock()",
      "The board says 9 and everyone is happy. The strip says 7 plus 2 is 9",
    ],
  },
  gap: {
    captions: [
      "The pelican on the ship sends a value, crate 7. Nobody is there to receive it, so it has to wait",
      "Now a second pelican comes to receive it. The crate only goes over the gap when both are there",
      "The value is handed over, and both goroutines go on with their own work",
      "It works the other way around too. This pelican wants to receive a value, but nobody sends one yet, so it waits",
      "The first pelican sends crate 8, and now it goes over. They passed two values without using a lock",
    ],
    actions: ["Receive the crate", "Go on", "Receive again", "Send crate 8"],
    alt: [
      "A pelican with a red cap on a ship holds a crate with 7 over the gap to the quay. There's a clock above its head and nobody on the quay",
      "A pelican with a blue cap has come to the quay. Crate 7 hangs over the gap, between both beaks",
      "The two walk away from each other, the blue one with the crate",
      "The blue pelican stands at the edge again with an empty beak and a clock above its head. The red one is far away on the ship",
      "The red pelican is at the edge again, and crate 8 hangs over the gap between both beaks",
    ],
  },
  horn: {
    captions: [
      "Ana opened a page to see what tea costs. For her request, three goroutines each ask a shop",
      "Ana closes the page. The three goroutines keep asking, although nobody needs the answer anymore",
      "The horn is the context, and it's canceled now. The goroutine with the headphones doesn't watch ctx.Done(), so it misses this",
      "The two that watched the context have stopped. The third goes on, because a context can't stop a goroutine by force",
    ],
    actions: ["Close the page", "Cancel the context", "See who stops"],
    alt: [
      "A harbor with a horn on a tower that says ctx. Ana stands under a browser window that waits for the price of tea. Three pelicans, north, south and harbor, ask: tea? The third one wears headphones",
      "Ana is gone, and only a dashed outline with a red cross is left of the window. All three still ask: tea?",
      "Red rings of sound go out from the horn, over all three pelicans",
      "North and south have turned around and are quiet, with gray names. The one with headphones still asks: tea? and has a red name",
    ],
  },
}

const id: typeof en = {
  chalk: {
    captions: [
      "Dua pelikan menghitung pengunjung di satu papan tulis. Keduanya goroutine, dan angka di papan itu variabelnya. Isinya 7",
      "Dua pengunjung masuk di saat yang sama. Kedua pelikan membaca angkanya, dan sama-sama membaca 7",
      "Keduanya menambah 1 ke angka 7 yang mereka baca, jadi keduanya menulis 8",
      "Yang masuk dua orang, tapi angkanya cuma naik 1. Ada satu hitungan yang hilang, dan itu disebut data race",
      "Sekali lagi dari 7, tapi sekarang kapurnya cuma satu. Itulah lock-nya. Cuma pelikan yang memegang kapur yang boleh membaca dan menulis",
      "Pelikan pertama menulis 8 dan menyerahkan kapurnya. Baru sekarang pelikan kedua boleh membaca, dan yang dibacanya 8",
      "Pelikan kedua menambah 1 dan menulis 9. Yang masuk dua orang, dan dua-duanya terhitung",
    ],
    actions: [
      "Baca",
      "Tulis",
      "Hitung lagi",
      "Ambil lock",
      "Kembalikan lock",
      "Yang kedua menulis",
    ],
    alt: [
      "Dua pelikan, masing-masing dengan kapur, di kedua sisi papan tulis bertuliskan visitors 7",
      "Ana dan Budi sudah masuk. Kedua pelikan memikirkan angka 7",
      "Kedua pelikan memikirkan angka 8, dan di papan tertulis 8",
      "Di papan masih tertulis 8, dan semuanya kelihatan kaget atau sedih. Di secarik kertas tertulis bahwa 7 tambah 2 bukan 8",
      "Di papan tertulis 7 lagi. Cuma pelikan merah yang punya kapur dan berdiri dekat papan. Dia memikirkan 7. Di kertas tertulis mu.Lock()",
      "Di papan tertulis 8. Sekarang cuma pelikan kuning yang punya kapur dan berdiri dekat papan, dan dia memikirkan 8. Di kertas tertulis mu.Unlock()",
      "Di papan tertulis 9 dan semuanya senang. Di kertas tertulis bahwa 7 tambah 2 itu 9",
    ],
  },
  gap: {
    captions: [
      "Pelikan di kapal mengirim sebuah nilai, yaitu peti 7. Belum ada yang menerimanya, jadi dia harus menunggu",
      "Sekarang pelikan kedua datang untuk menerimanya. Petinya baru bisa melewati celah kalau dua-duanya ada",
      "Nilainya sudah diserahkan, dan kedua goroutine lanjut dengan pekerjaannya masing-masing",
      "Sebaliknya juga begitu. Pelikan ini mau menerima nilai, tapi belum ada yang mengirim, jadi dia menunggu",
      "Pelikan pertama mengirim peti 8, dan sekarang petinya berpindah. Dua nilai sudah diserahkan tanpa memakai lock",
    ],
    actions: ["Terima petinya", "Lanjut", "Terima lagi", "Kirim peti 8"],
    alt: [
      "Pelikan bertopi merah di kapal mengulurkan peti 7 di atas celah menuju dermaga. Ada jam di atas kepalanya dan tidak ada siapa-siapa di dermaga",
      "Pelikan bertopi biru datang ke dermaga. Peti 7 tergantung di atas celah, di antara kedua paruh",
      "Keduanya saling menjauh, yang biru membawa petinya",
      "Pelikan biru berdiri di tepi lagi dengan paruh kosong dan jam di atas kepalanya. Yang merah jauh di kapal",
      "Pelikan merah ada di tepi lagi, dan peti 8 tergantung di atas celah di antara kedua paruh",
    ],
  },
  horn: {
    captions: [
      "Ana membuka halaman untuk melihat harga teh. Untuk request itu, tiga goroutine masing-masing bertanya ke sebuah toko",
      "Ana menutup halamannya. Ketiga goroutine terus bertanya, padahal jawabannya sudah tidak dibutuhkan",
      "Klaksonnya adalah context, dan sekarang context itu dibatalkan. Goroutine yang memakai headphone tidak memperhatikan ctx.Done(), jadi tidak tahu",
      "Dua goroutine yang memperhatikan context sudah berhenti. Yang ketiga jalan terus, karena context tidak bisa menghentikan goroutine secara paksa",
    ],
    actions: [
      "Tutup halamannya",
      "Batalkan context-nya",
      "Lihat siapa berhenti",
    ],
    alt: [
      "Sebuah pelabuhan dengan klakson di menara bertuliskan ctx. Ana berdiri di bawah jendela browser yang menunggu harga teh. Tiga pelikan, north, south, dan harbor, bertanya: tea? Yang ketiga memakai headphone",
      "Ana sudah pergi, dan yang tersisa dari jendelanya cuma garis putus-putus dengan silang merah. Ketiganya masih bertanya: tea?",
      "Lingkaran suara berwarna merah menyebar dari klakson, melewati ketiga pelikan",
      "North dan south sudah berbalik dan diam, dengan nama berwarna abu-abu. Yang memakai headphone masih bertanya: tea? dan namanya berwarna merah",
    ],
  },
}

export const words = { en, id }
