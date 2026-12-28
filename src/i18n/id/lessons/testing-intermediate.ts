import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/testing-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["testing"]["lessons"],
  Slug
> = {
  "wait-for-it": {
    title: "Uji kode yang memberi promise",
    summary:
      "Pakai await, supaya test-nya tidak selesai sebelum jawabannya datang",
    blocks: [
      {
        title: "Test harus menunggu promise",
        body: "Memuat sesuatu dari server butuh waktu, jadi `loadUser` memberimu promise. Kalau test-nya tidak menunggu, test itu sudah selesai sebelum jawabannya datang. Saat itu belum ada `expect` yang gagal, jadi test-nya lolos, apa pun jawabannya nanti.\n\nKarena itu function di kode ini `async`, dan ada `await` di depan panggilannya. Sekarang test-nya menunggu di baris itu sampai penggunanya dimuat, baru setelah itu namanya dibandingkan.\n\nDi gambar ini, truknya itu promise dan pengawasnya itu test. Pertama kali, dia tanda tangan padahal truknya masih di jembatan. Kedua kalinya dia menunggu sampai selesai, dan melihat bahwa jembatannya rusak.",
      },
      {
        title: "Test dengan .then",
        question:
          "`totalOf` rusak: setelah satu detik, promise-nya memberi NaN, padahal harusnya 31. Apa yang terjadi dengan test ini?",
        options: [
          "Gagal, karena NaN bukan 31",
          "Lolos, karena sudah selesai sebelum jawabannya datang",
          "Menunggu satu detik, lalu gagal",
        ],
        why: "Tidak ada await, dan test-nya juga tidak mengembalikan promise itu, jadi tidak ada yang membuatnya menunggu. Test ini langsung selesai, sebelum ada expect yang gagal. Waktu expect-nya gagal satu detik kemudian, Vitest cuma bisa melaporkan error yang bukan milik test mana pun",
      },
      {
        title: "Uji total sebuah pesanan",
        prompt:
          "`totalOf` memuat sebuah pesanan, dan itu butuh satu detik, lalu mengembalikan promise berisi harga totalnya. Pesanan 7 berisi dua teh seharga 8 dan satu kue seharga 15. Tulis test yang menunggu total pesanan 7, dan mengecek apakah totalnya benar",
        copies: [
          "dua teh dihitung sebagai satu",
          "pelanggan melihat NaN sebagai totalnya",
        ],
        hints: [
          "totalOf tidak memberimu angkanya langsung, tapi sebuah promise. Kapan kamu bisa membandingkannya?",
          "Kamu butuh dua kata. Satu di depan function yang kamu berikan ke test, dan satu di depan panggilan totalOf",
          "Beri test sebuah function async. Di dalamnya, tulis expect(await totalOf(7)).toBe(31)",
        ],
      },
      {
        title: "rejects mengecek bahwa sebuah promise gagal",
        body: "Ada promise yang memang harus gagal. Misalnya, memuat pengguna yang tidak ada harusnya memberi error, dan itu juga perlu test. `rejects` menunggu sampai promise-nya gagal, lalu memberikan error-nya ke `toThrow`.\n\nKali ini yang kamu berikan ke `expect` adalah promise-nya langsung, `loadUser(99)`, bukan function. Panggilan itu tidak langsung berhenti dengan error. Hasilnya promise yang gagal belakangan, jadi saat itu belum ada yang perlu ditangkap.\n\nTetap tulis `await` di depan `expect`, karena test-nya masih harus menunggu. Kalau lupa, Vitest membuat test-nya gagal untuk memperingatkanmu.",
      },
      {
        title: "Uji pembayaran yang bisa ditolak",
        prompt:
          "`pay` menerima saldo dan jumlah yang dibayar. Function ini bertanya ke bank, dan itu butuh satu detik, lalu mengembalikan promise berisi sisa uangnya. Uangnya boleh dihabiskan semua. Kalau jumlahnya lebih dari saldo, promise-nya gagal dengan error `Not enough money`. Tulis test untuk pembayaran yang berhasil dan yang gagal, dan cek juga pesannya",
        copies: [
          "hasilnya sama, ditulis dengan .then",
          "bisa membayar dengan uang yang tidak ada",
          "uangnya tidak bisa dihabiskan semua",
          "semua pembayaran ditolak",
          "pesannya cuma Error 17",
        ],
        hints: [
          "Tulis satu test untuk pembayaran yang berhasil, dan satu untuk yang ditolak. Keduanya harus menunggu bank",
          "Test pertama mirip dengan test untuk pesanan tadi. Untuk yang kedua, pakai langkah bacaan tentang rejects. Dan apa yang terjadi kalau uangnya dihabiskan semua?",
          'Harapkan await pay(100, 30) jadi 70, dan await pay(100, 100) jadi 0. Lalu pakai await expect(pay(100, 130)).rejects.toThrow("Not enough money")',
        ],
      },
      {
        title: "Test mana yang sadar error-nya hilang?",
        question:
          "`loadUser(99)` harusnya gagal dengan error No user. Ada yang merusaknya, dan sekarang promise-nya memberi null. Setiap baris di bawah adalah satu-satunya kode di sebuah test `async`. Bagaimana hasil test itu sekarang?",
        groups: ["Merah", "Hijau"],
        items: [
          {
            text: '`await expect(loadUser(99)).rejects.toThrow("No user")`',
            why: "Yang ditunggu promise yang gagal, tapi hasilnya null. Jadi pengecekan ini gagal",
          },
          {
            text: '`try { await loadUser(99) } catch (error) { expect(error.message).toBe("No user") }`',
            why: "Error-nya sudah tidak ada, jadi kode di dalam catch tidak pernah jalan. Satu-satunya expect ada di situ",
          },
          {
            text: '`expect(await loadUser(99)).toBe("No user")`',
            why: "Hasil yang ditunggu null, dan itu bukan teks No user. Test-nya aneh, tapi hasilnya memang dicek",
          },
          {
            text: "`await loadUser(99)`",
            why: "Hasilnya ditunggu dan ternyata null, tapi tidak ada expect yang mengeceknya",
          },
          {
            text: '`loadUser(99).catch((error) => { expect(error.message).toBe("No user") })`',
            why: "Kode di dalam catch cuma jalan kalau promise-nya gagal, dan sekarang tidak gagal. Jadi expect-nya tidak pernah jalan",
          },
        ],
        hint: "Ikuti null-nya. Apakah sampai ke expect yang meminta hal lain?",
      },
    ],
  },
  "pass-it-in": {
    title: "Pakai pengganti untuk yang asli",
    summary: "Uji kode yang mengirim email, tanpa mengirim email sungguhan",
    blocks: [
      {
        title: "Berikan function yang mengirim sebagai parameter",
        body: "Ada kode yang melakukan sesuatu di dunia nyata, misalnya mengirim email. Kamu tidak mau itu terjadi di setiap test. Jadi di test kamu memakai pengganti: function yang cuma mengingat apa yang harusnya dikirim.\n\nItu bisa kalau kamu boleh memilih function mana yang dipakai. `welcomeUser` selalu memanggil `sendMail` yang asli. `welcome` menerima function-nya sebagai parameter, `send`, jadi yang memanggil bisa memilih. Programmer menyebut ini dependency injection.\n\nDi gambar ini, tukang posnya itu function yang mengirim. Dengan yang asli, wali kota menerima surat di setiap test. Yang dari karton itu penggantinya. Suratnya tetap di tasnya, dan Ana bisa mengeceknya.",
        code: '// Selalu pos yang asli\nconst welcomeUser = (user) =>\n  sendMail(user.email, "Hi")\n\n// Pemanggilnya yang memilih\nconst welcome = (user, send) =>\n  send(user.email, "Hi")',
      },
      {
        title: "Uji function yang mengundi pemenang",
        question:
          "`draw` memilih satu nama secara acak dari sebuah daftar. Kenapa sulit menulis test untuk function ini?",
        options: [
          "Test tidak boleh memanggil Math.random",
          "Panjang daftar namanya bisa berapa saja",
          "Setiap kali jalan pemenangnya bisa lain, dan kamu tidak bisa memilih siapa",
        ],
        why: "Function ini memanggil Math.random sendiri, jadi test-nya tidak tahu nama mana yang harus diharapkan. Berikan angka acaknya sebagai parameter, dan test-nya yang menentukan siapa yang menang. Cara ini berlaku untuk semua yang tidak bisa kamu kendalikan, misalnya jaringan, email, dan jam",
      },
      {
        title: "Biarkan yang memanggil memilih cara mengirim",
        prompt:
          "`welcome` yang lama selalu mengirim email sungguhan, juga di test. Tulis yang baru, yang menerima pengguna dan function `send`. Function `send` dipanggil dengan alamat pengguna itu dan teks `Hi` ditambah namanya, misalnya `Hi Ana`. Test-nya menunjukkan cara memanggilnya",
        cases: ["penggunanya Budi, dan send bekerja dengan cara lain"],
        hints: [
          "Ada dua hal yang masuk: penggunanya, dan function yang mengirim. Kodemu tidak perlu tahu function itu asli atau pengganti",
          "Lihat send di test-nya. Nilai mana yang diminta duluan, dan mana yang kedua?",
          "Export welcome dengan parameter user dan send. Panggil send dengan user.email, dan dengan teks yang dibuat dari Hi dan user.name",
        ],
      },
      {
        title: "Uji siapa yang diingatkan",
        prompt:
          "`remind` menerima daftar pesanan dan function `send`. Semua yang belum bayar dapat satu email dengan teks `Please pay`. Yang sudah bayar tidak dapat apa-apa. Tulis test-nya, dengan pengganti buatanmu sendiri untuk `send`",
        copies: [
          "hasilnya sama, ditulis dengan filter",
          "yang sudah bayar juga dapat email",
          "email-nya tidak ada teksnya",
          "cuma orang pertama yang dapat email",
          "semua orang dapat email yang sama dua kali",
        ],
        hints: [
          "Kamu butuh pesanan yang sudah dibayar dan yang belum. Dan harus ada yang mengingat siapa saja yang dapat email",
          "Mulai dengan array kosong. Penggantimu adalah function yang melakukan push alamat dan teksnya ke situ. Setelah itu, bandingkan seluruh array-nya",
          "Buat tiga pesanan, dua di antaranya belum dibayar. Panggil remind dengan pesanan itu dan function-mu. Lalu pakai toEqual untuk membandingkan array-mu dengan dua email yang harusnya ada",
        ],
      },
      {
        title: "Mana yang butuh pengganti?",
        question:
          "Kamu menulis test untuk sebuah pesanan. Mana yang kamu ganti, dan mana yang kamu pakai apa adanya?",
        groups: ["Pengganti", "Yang asli"],
        items: [
          {
            text: "Layanan pembayaran, yang menarik uang dari kartu",
            why: "Kalau layanan ini benar-benar dipanggil, setiap test menarik uang dari kartu. Jaringannya juga harus ada",
          },
          {
            text: "Function buatanmu sendiri yang menjumlahkan harga",
            why: "Cepat, dan harga yang sama selalu memberi jumlah yang sama. Kalau diganti, tidak ada lagi yang mengecek jumlahnya",
          },
          {
            text: "Kode yang memilih pelanggan secara acak untuk kue gratis",
            why: "Jawabannya lain setiap kali jalan. Test-nya harus bisa memilih jawabannya, supaya tahu apa yang diharapkan",
          },
          {
            text: "Function yang mengubah 45000 jadi Rp 45.000",
            why: "Angka yang sama selalu memberi teks yang sama, dan tidak ada yang terjadi di luar kodemu",
          },
          {
            text: "Layanan yang mengirim SMS ke pelanggan",
            why: "Kalau tidak, ada orang yang menerima SMS setiap kali test-nya jalan",
          },
          {
            text: "`map` dan `filter` di daftar barangnya",
            why: "Itu bagian dari JavaScript, cepat, dan hasilnya selalu sama",
          },
        ],
        hint: "Apakah ini melakukan sesuatu di luar kodemu, atau bisa memberi jawaban lain besok?",
      },
    ],
  },
  "ask-the-stand-in": {
    title: "Mengecek panggilan dengan vi.fn",
    summary: "Cari tahu berapa kali sebuah function dipanggil, dan dengan apa",
    blocks: [
      {
        title: "vi.fn membuat function yang mengingat panggilannya",
        body: "Di pelajaran sebelumnya, penggantimu memakai array untuk mengingat setiap email. `vi.fn()` melakukan itu untukmu. Hasilnya function yang tidak melakukan apa-apa, tapi mengingat setiap panggilan. Itu namanya mock.\n\nDi kode ini, mock `send` kamu berikan ke `welcome`, seperti function biasa. Setelah itu kamu mengecek panggilannya. `toHaveBeenCalledTimes(1)` lolos kalau ada tepat satu panggilan. `toHaveBeenCalledWith` lolos kalau ada panggilan dengan nilai-nilai ini, yaitu alamat Ana dan teksnya.\n\n`.not` membalik sebuah pengecekan. Jadi baris terakhir lolos kalau `tell` tidak pernah dipanggil.",
        code: 'import { expect, test, vi } from "vitest"\n\ntest("says hi by name", () => {\n  const send = vi.fn()\n  welcome(ana, send)\n\n  expect(send)\n    .toHaveBeenCalledTimes(1)\n  expect(send).toHaveBeenCalledWith(\n    "ana@mail.com",\n    "Hi Ana"\n  )\n})\n\n// Di test lain\nconst tell = vi.fn()\nexpect(tell).not.toHaveBeenCalled()',
      },
      {
        title: "Uji pesanan yang masuk ke dapur",
        prompt:
          "`placeOrder` menerima sebuah pesanan dan dua function. `save` dipanggil sekali dengan pesanannya, `tell` dipanggil sekali dengan teks seperti `Order for Ana`, dan hasilnya true. Urutan kedua panggilan itu bebas. Untuk pesanan tanpa barang, keduanya tidak dipanggil dan hasilnya false. Tulis test-nya, dengan `vi.fn()` untuk `save` dan `tell`",
        copies: [
          "dapur diberi tahu dulu, baru pesanannya disimpan",
          "pesanan tanpa barang ikut disimpan",
          "dapur diberi tahu soal pesanan tanpa barang",
          "dapur menerima teks Order for undefined",
          "tiap pesanan disimpan dua kali",
          "dapur diberi tahu dua kali",
          "hasilnya true untuk pesanan tanpa barang",
        ],
        hints: [
          "Ada dua jenis pesanan. Untuk masing-masing, cek kedua mock-nya dan apa yang dikembalikan placeOrder",
          "Untuk pesanan yang ada barangnya, cek berapa kali tiap mock dipanggil, dan dengan apa. Untuk pesanan tanpa barang, cek bahwa keduanya tidak dipanggil",
          'Buat save dan tell dengan vi.fn(). Untuk pesanan yang ada isinya, pakai toHaveBeenCalledTimes(1) di keduanya, dan toHaveBeenCalledWith("Order for Ana") di tell. Untuk pesanan kosong, pakai .not.toHaveBeenCalled() di keduanya',
        ],
      },
      {
        title: "Tagihan untuk orang yang salah",
        question:
          "Test ini lolos. Tapi kemarin tagihan Ana terkirim ke Budi. Kok bisa?",
        options: [
          "Yang dicek cuma apakah send dipanggil, bukan dengan alamat siapa",
          "vi.fn() mengirim tagihannya ke alamat yang salah",
          "Harus ada await di depan bill",
        ],
        why: "toHaveBeenCalled lolos setelah panggilan apa pun, termasuk yang memakai alamat Budi. Pakai toHaveBeenCalledWith dengan alamat Ana untuk mengecek siapa yang menerima tagihannya. Penyebabnya tidak mungkin vi.fn(), karena function itu tidak pernah mengirim apa-apa",
      },
      {
        title: "Panggilan mana yang perlu dicek?",
        question:
          "Mock bisa memberi tahu semua panggilan. Tapi sebuah test harus tetap lolos setelah isi kodenya ditulis ulang. Mana yang akan kamu cek?",
        groups: ["Cek ini", "Tidak usah"],
        items: [
          {
            text: "Apakah kartunya ditagih tepat sekali, sebesar 40?",
            why: "Pelanggan melihat ini di rekeningnya, bagaimana pun kodenya ditulis",
          },
          {
            text: "Apakah `placeOrder` memanggil function pembantu `formatPrice`?",
            why: "Kode yang ditulis ulang mungkin memakai function lain, dan dari luar tidak ada yang tahu",
          },
          {
            text: "Apakah email-nya dikirim ke orang yang membeli?",
            why: "Kodenya menjanjikan email ini ke pembelinya. Email ke orang lain itu kesalahan sungguhan",
          },
          {
            text: "Apakah kodenya memanggil function `sum` miliknya sekali atau dua kali?",
            why: "Bagi pengguna yang penting cuma totalnya. Berapa kali sum jalan bisa berubah setiap kali kodenya ditulis ulang",
          },
          {
            text: "Setelah pembayaran gagal, apakah dapur tidak diberi tahu apa-apa?",
            why: "Kalau dapur diberi tahu, mereka memasak sesuatu yang belum dibayar",
          },
        ],
        hint: "Apakah orang yang memakai aplikasinya, atau bekerja di tokonya, akan merasakan bedanya?",
      },
    ],
  },
  "order-a-storm": {
    title: "Buat mock yang sengaja gagal",
    summary: "Lihat apa yang dilakukan kodemu waktu server-nya mati",
    blocks: [
      {
        title: "Mock bisa menjawab atau gagal",
        body: 'Kodemu juga harus benar waktu server-nya mati. Kamu tidak bisa menunggu sampai itu terjadi, jadi mock yang berperan sebagai server. Kamu memilih jawabannya, dan hasilnya promise, seperti panggilan ke server sungguhan.\n\nDi kode ini, `mockResolvedValue` membuat promise yang memberi nilai pilihanmu. `mockRejectedValue` membuat promise yang gagal dengan error pilihanmu. `mockRejectedValueOnce` melakukan itu untuk satu panggilan saja. Jadi panggilan pertama ke `shaky` gagal dengan Busy, dan semua panggilan setelahnya memberi "saved".\n\nMock seperti itu kamu berikan ke kodemu, seperti sebelumnya. Lalu kamu mengecek apa yang dilakukan kodemu di hari yang buruk, padahal tidak ada yang benar-benar rusak.',
        code: '// Promise berisi jawaban\nconst good = vi.fn()\ngood.mockResolvedValue({ name: "Ana" })\n\n// Promise yang gagal\nconst down = vi.fn()\ndown.mockRejectedValue(new Error("Down"))\n\n// Gagal sekali, lalu berhasil\nconst shaky = vi.fn()\nshaky.mockRejectedValueOnce(\n  new Error("Busy")\n)\nshaky.mockResolvedValue("saved")',
      },
      {
        title: "Uji sapaan waktu pemuatannya gagal",
        prompt:
          "`greeting` menerima id dan function `load`. Pengguna dengan id itu dimuat, dan hasilnya `Hi` ditambah namanya, misalnya `Hi Ana`. Kalau pemuatannya gagal, hasilnya `Hi there`, supaya halamannya tetap jalan. Tulis test untuk keduanya: waktu pemuatannya berhasil, dan waktu gagal",
        copies: [
          "hasilnya sama, ditulis dengan .then dan .catch",
          "waktu server-nya mati, halamannya rusak",
          "waktu pemuatannya gagal, yang muncul error, bukan sapaan",
          "kamu disapa dengan nama pengguna lain",
        ],
        hints: [
          "Kamu yang memilih jawaban load. Dua jawaban mana yang kamu butuhkan?",
          "Buat satu mock dengan mockResolvedValue dan satu dengan mockRejectedValue. Cek juga apakah load menerima id yang kamu berikan ke greeting",
          'Di test pertama, load memberi { name: "Ana" }. Harapkan await greeting(7, load) jadi "Hi Ana", dan pakai toHaveBeenCalledWith(7) di load. Di test kedua, load gagal, dan kamu mengharapkan "Hi there"',
        ],
      },
      {
        title: "40 test hijau dan halaman yang kosong",
        question:
          "Semua 40 test lolos. Di setiap test, mock untuk server-nya langsung menjawab dan tidak pernah gagal. Tapi pengguna dengan koneksi buruk di kereta melihat halaman kosong. Apa yang dikatakan test-test itu soal masalah ini?",
        options: [
          "Halamannya tidak apa-apa, jadi yang salah wifi di keretanya",
          "Salah satu dari 40 test itu pasti ada kesalahannya",
          "Tidak ada, karena belum ada yang mencoba server yang gagal",
        ],
        why: "Mock cuma melakukan apa yang kamu suruh, dan di sini tidak ada yang menyuruhnya gagal. Jadi tidak ada test yang pernah menjalankan kode untuk koneksi yang buruk. Untuk semua yang kamu ganti dengan mock, pikirkan bagaimana yang asli bisa gagal, lalu tulis test untuk itu juga",
      },
      {
        title: "Uji penyimpanan yang mencoba lagi",
        prompt:
          "Menyimpan pesanan kadang gagal. `saveSafe` memanggil `save`, lalu mengembalikan hasilnya. Kalau gagal, dicoba sekali lagi. Kalau percobaan kedua juga gagal, `saveSafe` gagal dengan error itu. Kalau berhasil, pesanannya tidak disimpan lagi. Tulis test untuk semua ini",
        copies: [
          "hasilnya sama, ditulis dengan loop",
          "tidak pernah mencoba lagi",
          "tiap pesanan disimpan dua kali",
          "pesanannya tidak tersimpan, dan tidak ada yang diberi tahu",
          "waktu server-nya mati, dicoba sepuluh kali",
        ],
        hints: [
          "Ada tiga keadaan: menyimpan berhasil, gagal satu kali, dan selalu gagal. Apa yang harus dilakukan save di masing-masing?",
          "Di langkah bacaan ada mock untuk tiap keadaan. Cek hasilnya, dan juga berapa kali save dipanggil",
          'Berhasil: harapkan "saved" dan 1 panggilan. Gagal satu kali: pakai mockRejectedValueOnce, lalu mockResolvedValue. Selalu gagal: pakai await expect(saveSafe(order, save)).rejects.toThrow("Down"), dan harapkan 2 panggilan',
        ],
      },
      {
        title: "Jawaban toko yang tidak pernah sampai",
        question:
          "Semua test `saveSafe` lolos. Di kereta, sebuah pesanan sampai di toko dan tersimpan. Tapi koneksinya putus sebelum jawaban toko kembali, jadi `save` gagal. Apa yang dilakukan `saveSafe`?",
        options: [
          "Menyimpan pesanan yang sama sekali lagi",
          "Melihat bahwa pesanannya sudah tersimpan",
          "Langsung gagal",
        ],
        why: "Yang dilihat saveSafe cuma save yang gagal. Dia tidak bisa tahu apakah pesanannya sudah tersimpan, jadi dicoba lagi, dan sekarang tokonya punya dua pesanan. Toko sungguhan mengirim nomor pesanan juga, supaya server-nya bisa mengenali pesanan yang sudah ada. Mock yang menyimpan pesanannya lalu gagal akan menunjukkan masalah ini",
      },
    ],
  },
  "turn-the-clock": {
    title: "Uji kode yang memakai waktu",
    summary: "Majukan jamnya supaya tidak perlu menunggu",
    blocks: [
      {
        title: "Mengatur waktu di dalam test",
        body: "Ada kode yang bergantung pada waktu, misalnya kode login yang bisa kedaluwarsa. Kamu tidak mau menunggu itu di sebuah test.\n\nCara paling gampang: berikan waktunya sebagai parameter. Jadi waktunya cuma angka, dan test-nya yang memilih. Kalau kodenya memanggil `Date.now()` sendiri, pakai fake timers. `vi.useFakeTimers()` mengganti jamnya dengan jam yang kamu atur. `vi.advanceTimersByTime(60000)` memajukannya 60.000 milidetik, jadi satu menit, tanpa menunggu. `vi.useRealTimers()` mengembalikan jam yang asli.\n\nDi gambar ini, Ana mengecek apakah jembatannya tutup jam enam. Dia memutar jarumnya ke 17:59, lalu ke 18:00. Setelah itu jamnya dikembalikan, supaya benar untuk orang lain.",
        code: "vi.useFakeTimers()\n\nconst start = Date.now()\nvi.advanceTimersByTime(60000)\nDate.now() - start // 60000\n\n// Kembalikan jam yang asli\nvi.useRealTimers()",
      },
      {
        title: "Uji kode login yang bisa kedaluwarsa",
        prompt:
          "Sebuah kode login berlaku kurang dari 15 menit, jadi pas 15 menit kodenya sudah tidak berlaku. `isValid` menerima kodenya dan waktu sekarang, lalu mengembalikan true atau false. `code.at` adalah waktu kode itu dibuat. Semua waktu dalam milidetik. Tulis test yang menemukan kesalahan di setiap salinan yang rusak",
        copies: [
          "pas 15 menit kodenya masih berlaku",
          "kodenya sudah tidak berlaku setelah 15 detik",
          "15 menitnya tidak dihitung dari waktu kodenya dibuat",
        ],
        hints: [
          "Di sini kamu tidak butuh jam, karena kedua waktunya parameter. Kamu bisa mengarangnya sendiri",
          "Uji pas di batasnya, dan satu milidetik sebelumnya. Dan pakai kode yang tidak dibuat di waktu 0",
          "Buat kode dengan at: 5000. Harapkan isValid(code, 5000 + 15 * MINUTE - 1) jadi true, dan isValid(code, 5000 + 15 * MINUTE) jadi false",
        ],
      },
      {
        title: "Test dengan tanggal di dalamnya",
        question:
          "`isValid` yang ini membaca jam yang asli sendiri. Hari ini test-nya lolos. Apa yang akan terjadi dengan test ini?",
        options: [
          "Tetap lolos selama tidak ada yang mengubah kodenya",
          "Suatu hari gagal, padahal tidak ada yang mengubah apa pun",
          "Gagal setelah terlalu sering dijalankan",
        ],
        why: "Tiketnya berlaku sampai 1 Januari 2030. Setelah tanggal itu lewat, isValid memberi false dan test-nya gagal, padahal kodenya masih benar. Jadi sebuah test jangan bergantung pada tanggal hari ini. Atur jamnya ke tanggal pilihanmu, atau berikan waktunya sebagai parameter",
      },
      {
        title: "Uji session 30 menit",
        prompt:
          "`startSession` memulai sebuah session. `isOver` mengembalikan false selama 30 menit pertama, dan true mulai pas 30 menit. Kodenya membaca jam sendiri. Baris yang sudah ada mengganti jamnya: `beforeEach` menjalankan function-nya sebelum setiap test, dan `afterEach` setelah setiap test. Majukan jamnya dengan `vi.advanceTimersByTime(ms)`, lalu tulis test-nya",
        copies: [
          "hasilnya sama, dengan timer sebagai ganti jam",
          "session-nya habis setelah 30 detik",
          "session-nya habis setelah 29 menit",
          "pas 30 menit session-nya belum habis",
          "session-nya tidak pernah habis",
        ],
        hints: [
          "Mulai sebuah session, lalu majukan jamnya. Kapan saat terakhir session-nya belum habis?",
          "Batasnya seperti di kode login: cek satu milidetik sebelumnya, dan pas di batasnya. Jamnya boleh dimajukan lebih dari sekali",
          "Mulai sebuah session. Majukan jamnya 30 * 60 * 1000 - 1 dan harapkan isOver() jadi false. Lalu majukan 1 lagi dan harapkan true",
        ],
      },
    ],
  },
  timers: {
    title: "Uji timer tanpa menunggu",
    summary: "Majukan jamnya sebelum menunggu jawaban yang lambat",
    blocks: [
      {
        title: "Jam palsu cuma bergerak kalau kamu majukan",
        body: "`setTimeout(hide, 3000)` memanggil `hide` setelah 3 detik. Dengan fake timers, itu cuma terjadi kalau kamu memajukan jamnya. Jam itu tidak bergerak sendiri. Jadi kalau test-nya menunggu jawaban dulu, padahal jawaban itu butuh timer, test-nya menunggu selamanya.\n\nKarena itu urutan barisnya penting. Pertama, `totalOf(7)` memulai pekerjaannya, dan `total` menyimpan promise-nya. Di situ belum ada `await`. Lalu kamu memajukan jamnya satu detik, supaya timer-nya jalan. Baru setelah itu `await total` menunggu jawabannya.\n\n`advanceTimersByTimeAsync` memajukan jam seperti `advanceTimersByTime`, dan juga memberi promise waktu untuk lanjut. Jadi pakai ini kalau di kodenya juga ada promise.",
        code: "vi.useFakeTimers()\n\n// Butuh satu detik untuk menjawab\nconst total = totalOf(7)\nawait vi.advanceTimersByTimeAsync(1000)\nexpect(await total).toBe(31)\n\nvi.useRealTimers()",
      },
      {
        title: "Uji pesan yang menghilang",
        prompt:
          "`showMessage` menerima teks dan dua function. `show` langsung dipanggil dengan teks itu. Pas setelah 3 detik, `hide` dipanggil, dan cuma satu kali. Tulis test-nya, dengan mock untuk `show` dan `hide`. Jamnya sudah diganti",
        copies: [
          "pesannya langsung disembunyikan",
          "pesannya tampil selama 30 detik",
          "pesannya hilang setelah 1 detik",
          "pesannya disembunyikan lagi setiap 3 detik",
          "isi pesannya undefined",
        ],
        hints: [
          "Cek di empat waktu: langsung, sesaat sebelum 3 detik, pas 3 detik, dan beberapa lama setelahnya",
          "Majukan dulu jamnya sampai satu milidetik sebelum 3 detik, dan cek bahwa hide belum dipanggil. Lalu majukan sedikit lagi",
          'Buat show dan hide dengan vi.fn(), dan cek show dengan toHaveBeenCalledWith("Saved"). Majukan jamnya 2999 dan harapkan hide belum dipanggil. Majukan 1 dan harapkan 1 panggilan. Majukan semenit lagi, dan jumlahnya harus tetap 1',
        ],
      },
      {
        title: "Fake timers di test yang lambat",
        question:
          "`totalOf` memakai timer yang butuh satu detik. Ada yang menambahkan fake timers di test ini, supaya lebih cepat. Apa yang terjadi waktu dijalankan?",
        options: [
          "Langsung lolos",
          "Gagal setelah 5 detik, karena jawabannya tidak pernah datang",
          "Lolos setelah satu detik, seperti sebelumnya",
        ],
        why: "Di baris await, test-nya menunggu totalnya. Totalnya menunggu timer, dan timer-nya menunggu ada yang memajukan jam. Tapi tidak ada baris yang memajukannya, jadi jawabannya tidak pernah datang. Vitest menghentikan test yang lebih lama dari 5 detik. Majukan jamnya setelah panggilannya dan sebelum await",
      },
      {
        title: "Uji server yang tidak pernah menjawab",
        prompt:
          "`inTime` memanggil `load` dan mengembalikan jawabannya. Kalau setelah 3 detik belum ada jawaban, hasilnya `Too slow`. Tulis test untuk keduanya, tanpa benar-benar menunggu. Untuk yang lambat, berikan `() => new Promise(() => {})`: function yang memberi promise yang tidak pernah selesai",
        copies: [
          "kalau tidak ada jawaban, halamannya menunggu selamanya",
          "Too slow baru muncul setelah 30 detik",
          "hasilnya selalu Too slow, juga kalau jawabannya cepat",
        ],
        hints: [
          "Kamu butuh dua macam server: satu yang langsung menjawab, dan satu yang tidak pernah menjawab. Untuk yang mana jamnya harus dimajukan?",
          "Untuk yang lambat: panggil dulu inTime dan simpan promise-nya, lalu majukan jamnya, baru setelah itu tunggu promise-nya",
          'Simpan inTime(() => new Promise(() => {})) di const bernama answer. Lalu await vi.advanceTimersByTimeAsync(3000), dan expect(await answer).toBe("Too slow"). Untuk yang cepat, pakai mock dengan mockResolvedValue',
        ],
      },
    ],
  },
  "where-parts-meet": {
    title: "Uji bagian-bagian aslinya bersama",
    summary:
      "Tahu kapan menulis unit test, integration test, atau end-to-end test",
    blocks: [
      {
        title: "Pengganti juga bisa salah",
        body: "Pengganti cuma memberi jawaban yang kamu tulis untuknya. Kalau kamu salah paham soal cara kerja bagian yang asli, penggantinya ikut salah. Akibatnya test-mu lolos, padahal aplikasinya rusak begitu memakai bagian yang asli.\n\nItu paling sering terjadi di tempat dua bagian bertemu. Misalnya, satu bagian mengirim tanggal sebagai teks, padahal yang lain mengharapkan angka. Tiap bagian punya test sendiri, dan semuanya lolos. Jadi kamu juga butuh beberapa test yang memakai bagian-bagian aslinya bersama.\n\nDi gambar ini, Ana dan Budi masing-masing membangun separuh jembatan, lalu mengujinya dengan tiruan karton dari separuh yang lain. Baru waktu kedua separuh yang asli bertemu, ketahuan bahwa yang satu lebih tinggi.",
      },
      {
        title: "Server mengganti nama field",
        question:
          "Dulu server mengirim field bernama `email`. Sekarang tim server menggantinya jadi `mail`. Ke-60 test-mu memakai mock ini sebagai ganti server. Apa yang terjadi?",
        options: [
          "Semua test lolos, tapi situs aslinya rusak",
          "Semua test gagal, karena server-nya berubah",
          "Cuma test yang memakai email yang gagal",
        ],
        why: "Mock-nya tetap memberi field bernama email, karena itu yang kamu tulis. Mock tidak pernah menghubungi server, jadi test-mu tidak bisa tahu soal nama yang baru. Situs aslinya memang memakai server, dan di situ tidak ada email. Test yang sesekali memanggil server asli pasti menemukannya",
      },
      {
        title: "Uji keranjang dan bank bersama",
        prompt:
          "Keranjang dan bank masing-masing punya test sendiri, dan semuanya lolos. Tapi kalau digabung, ada yang salah. `checkout` menerima daftar barang dengan harganya, dan mengembalikan object berisi `dollars`: jumlah yang dibayar. Tulis test dengan keranjang asli dan bank asli, yang mengecek apakah orang yang membeli beberapa barang membayar persis harganya. Sekarang test-nya harus gagal, dan lolos kalau kesalahannya sudah diperbaiki",
        copies: [
          "diperbaiki di checkout, pelanggan membayar jumlah yang benar",
          "diperbaiki di keranjang, pelanggan membayar jumlah yang benar",
          "pelanggan cuma membayar barang pertama",
        ],
        hints: [
          "Baca apa yang dikembalikan keranjang, dan apa yang diminta bank. Berapa yang dibayar pelanggan sekarang untuk kue seharga 20 dolar?",
          "Di sini kamu tidak butuh mock. Panggil checkout dengan daftar barang, lalu lihat dollars di hasilnya. Pakai lebih dari satu barang",
          "Panggil checkout dengan [{ price: 12 }, { price: 8 }], dan harapkan dollars di hasilnya 20",
        ],
      },
      {
        title: "Tulis banyak test kecil dan sedikit test besar",
        table: {
          caption: "Perbandingan tiga jenis test",
          head: ["Jenis test", "Yang dijalankan", "Waktu", "Jumlah"],
          rows: [
            ["Unit test", "Satu function", "Milidetik", "Banyak"],
            [
              "Integration test",
              "Dua bagian bersama",
              "Di tengahnya",
              "Lebih sedikit",
            ],
            [
              "End-to-end test",
              "Seluruh aplikasi",
              "Beberapa detik",
              "Sedikit",
            ],
          ],
        },
        body: "Ada tiga jenis test, dan tabel ini membandingkannya. Unit test memanggil satu function. Test ini cepat, dan kalau gagal kamu tahu harus mencari di mana.\n\nEnd-to-end test memakai aplikasinya seperti pelanggan, di browser sungguhan. Cuma test ini yang menunjukkan bahwa semuanya jalan bersama. Tapi butuh beberapa detik, dan kalau gagal, penyebabnya bisa ada di mana saja. Integration test ada di tengahnya: yang dicek adalah apakah dua bagian saling mengerti.\n\nJadi tulis unit test kalau satu function cukup untuk menemukan kesalahannya. Tambahkan integration test untuk tempat bagian-bagiannya bertemu, dan beberapa end-to-end test untuk yang paling penting, seperti memesan dan membayar.",
      },
      {
        title: "Pilih test terkecil yang cukup",
        question:
          "Kamu mau mengecek masing-masing hal ini dengan test. Jenis terkecil mana yang bisa menemukan kesalahan di sini?",
        groups: ["Unit", "Integration", "End-to-end"],
        items: [
          {
            text: "Belanja seharga 99, 100, dan 101 dapat potongan yang benar",
            why: "Potongannya dihitung satu function, jadi panggil saja dengan tiga angka. Lewat browser cuma membuatnya lebih lambat",
          },
          {
            text: "Query yang dikirim kodemu benar-benar jalan di database-mu",
            why: "Kodemu dan database harus saling mengerti. Bagian lain dari aplikasinya tidak dibutuhkan",
          },
          {
            text: "Pelanggan baru bisa mendaftar, memesan teh, dan membayar",
            why: "Ini melewati semua bagian aplikasi, dan kalau rusak tokonya tidak dapat uang",
          },
          {
            text: "Password 7 huruf ditolak, yang 8 huruf tidak",
            why: "Ini aturan dengan batas di satu function. Panggil dengan 7 huruf dan dengan 8 huruf",
          },
          {
            text: "Kodemu bisa membaca jawaban yang benar-benar dikirim layanan pembayaran",
            why: "Di sini kamu butuh jawaban asli dari layanannya. Jawaban mock kamu tulis sendiri",
          },
        ],
        hint: "Bagian mana yang harus asli supaya test ini bisa menemukan kesalahan? Satu function, dua bagian, atau semuanya?",
      },
      {
        title: "300 test hijau yang semuanya memakai mock",
        question:
          'Rekan setimmu bilang: "Kita punya 300 test dan semuanya lolos. Semua layanan luar di dalamnya itu mock. Jadi kita bisa rilis tanpa mencoba aplikasinya." Apa yang tidak ditunjukkan test-test itu, dan apa yang akan kamu tambahkan sebelum rilis?',
        sample:
          "Test itu menunjukkan bahwa kode kita benar kalau layanan-layanannya menjawab seperti dugaan kita. Tapi jawaban itu kita tulis sendiri. Kalau layanan pembayarannya minta sen dan kita mengirim dolar, ke-300 test tetap lolos. Jadi aku akan menambah satu test yang memanggil versi uji coba dari layanan pembayarannya, dan satu yang melewati seluruh aplikasi: pesan teh, bayar, dan lihat konfirmasinya. Dua atau tiga yang seperti itu cukup, dan 300 test kecilnya tetap dipakai.",
      },
    ],
  },
  "sometimes-red": {
    title: "Test yang cuma kadang gagal",
    summary: "Cari tahu sebuah flaky test bergantung pada apa",
    blocks: [
      {
        title: "Flaky test bergantung pada hal lain",
        body: "Flaky test kadang lolos dan kadang gagal, padahal kodenya tidak berubah. Itu jarang karena nasib sial. Test itu bergantung pada sesuatu yang tidak dia atur, misalnya tanggal hari ini, angka acak, atau server yang lambat.\n\nPenyebab lain yang sering: test yang jalan sebelumnya meninggalkan sesuatu. Jadi hasilnya bergantung pada urutan test-nya.\n\nGambar ini menunjukkan itu. Setiap truk adalah sebuah test. Truk 1 menjatuhkan peti di jembatan, dan truk 2 menabraknya. Kalau truk 2 lewat sendirian, dia sampai di seberang, jadi masalahnya bukan di truk 2. Solusinya, bersihkan jembatannya sebelum setiap truk. Di kode, artinya setiap test mulai dengan data yang baru.",
      },
      {
        title: "Test yang cuma lolos kalau sendirian",
        question:
          "Kalau kedua test dijalankan, yang kedua gagal. Kalau cuma yang kedua yang dijalankan, test itu lolos. Apa penyebabnya?",
        options: [
          "Keranjangnya tidak bisa diisi kue",
          "Test kedua mulai sebelum yang pertama selesai",
          "Teh dari test pertama masih ada di keranjang",
        ],
        why: "Keranjangnya dibuat satu kali, di atas kedua test, jadi keduanya memakai keranjang yang sama. Setelah test pertama, ada teh seharga 8 di dalamnya. Lalu kuenya ditambahkan, dan totalnya jadi 23, bukan 15. Buat keranjang baru di dalam setiap test, supaya urutannya bebas",
      },
      {
        title: "Beri setiap test awal yang bersih",
        prompt:
          "orders.js menyimpan pesanannya di variabel di luar function-nya. Jadi setiap test masih melihat pesanan dari test sebelumnya. Tulis baris yang menghapus semua pesanan sebelum setiap test, supaya kedua test di bawah lolos, dengan urutan apa pun. `beforeEach` menerima sebuah function, dan menjalankannya sebelum setiap test",
        hints: [
          "Harusnya ada berapa pesanan waktu sebuah test mulai? Function mana di orders.js yang mengurus itu?",
          "Kalau clear cuma dipanggil sekali di atas, yang terbantu cuma test pertama. Itu harus jalan lagi sebelum test kedua",
          "Beri beforeEach sebuah function, dan panggil clear() di dalamnya",
        ],
      },
      {
        title: "Mana yang flaky?",
        question:
          "Kode yang dicek test-test ini benar, dan tidak ada yang mengubahnya. Apa yang terjadi kalau tiap test dijalankan berkali-kali, di hari yang berbeda-beda?",
        groups: ["Hasilnya tetap", "Bisa gagal"],
        items: [
          {
            text: "Memanggil server asli, menunggu 100 ms, lalu mengharapkan jawabannya sudah ada",
            why: "Biasanya server-nya lebih cepat dari 100 ms. Di hari yang sibuk butuh lebih lama, dan jawabannya belum ada",
          },
          {
            text: "Melempar dadu seribu kali, dan mengharapkan setiap angkanya dari 1 sampai 6",
            why: "Angkanya memang acak, tapi pengecekan ini benar untuk semua angka yang bisa keluar dari dadu",
          },
          {
            text: "Mengharapkan angka tanggal besok satu lebih besar dari angka tanggal hari ini",
            why: "Itu tidak benar di hari terakhir sebuah bulan, karena besoknya tanggal 1",
          },
          {
            text: "Memakai mock yang selalu memberi error, dan mengharapkan error itu",
            why: "Error ini dipilih test-nya sendiri, jadi selalu muncul setiap kali jalan",
          },
          {
            text: "Butuh pengguna yang dibuat test lain, dan urutan test-nya acak",
            why: "Kalau test yang lain itu kebetulan jalan belakangan, penggunanya belum ada",
          },
          {
            text: "Mengatur jamnya ke 31 Desember siang, dan mengharapkan tahun baru sehari kemudian",
            why: "Tanggalnya diatur test-nya sendiri, jadi tidak penting hari ini tanggal berapa",
          },
        ],
        hint: "Apakah test-nya bergantung pada sesuatu yang tidak dia pilih sendiri?",
      },
      {
        title: "Jalankan flaky test tiga kali?",
        question:
          "Sebuah test gagal kira-kira satu dari 20 kali jalan. Ada yang mengubah pengaturannya: sebuah test sekarang dapat tiga kesempatan sebelum dianggap gagal. Setelah itu semuanya hijau lagi. Apa risikonya?",
        options: [
          "Tidak ada, karena test yang lolos berarti baik-baik saja",
          "Test-nya cuma jadi sedikit lebih lama",
          "Bug sungguhan bisa tetap tersembunyi, padahal pelanggan masih mengalaminya",
        ],
        why: "Kalau sebuah test sesekali gagal, ada kesalahan di test-nya atau di kodenya. Kesempatan tambahan menyembunyikan dua-duanya. Kalau kesalahannya di kode, pelanggan tetap mengalaminya, kira-kira sesering sebelumnya. Jadi cari tahu test itu bergantung pada apa. Kalau belum sempat, matikan dulu test-nya, dan catat siapa yang memperbaiki dan kapan",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Penyewaan sepeda",
    summary: "Uji pesanan sepeda tanpa bank sungguhan dan tanpa menunggu",
    blocks: [
      {
        title: "Test lambat yang tidak pernah dijalankan",
        body: "Ana menyewakan sepeda. Sepeda yang dipesan ditahan selama 10 menit. Kalau belum dibayar sampai saat itu, sepedanya dilepas lagi.\n\nMinggu lalu ada dua hal yang salah. Dua orang datang untuk sepeda yang sama. Dan ada yang menerima email selamat bersepeda, padahal bank menolak kartunya. Test-nya sudah ada, tapi butuh 10 menit dan menagih kartu sungguhan, jadi tidak ada yang menjalankannya.\n\nDi checkpoint ini kamu menulis test yang cepat dan aman. Kamu menguji 10 menit itu dan pembayarannya. Lalu kamu menulis kode yang mengirim email ke semua yang terlambat. Terakhir, kamu menjelaskan ke Ana apa yang dibuktikan test-test ini, dan apa yang tidak.",
      },
      {
        title: "Uji bahwa sepeda ditahan 10 menit",
        prompt:
          "`hold` menahan sepeda untuk seseorang. `isFree` mengembalikan false selama 10 menit pertama, dan true mulai pas 10 menit. Kodenya membaca jam sendiri. Tulis test-nya, tanpa menunggu. Kali ini kamu sendiri yang mengganti jamnya, dan mengembalikannya setelah test",
        copies: [
          "sepedanya sudah bebas setelah 9 menit, jadi dua orang datang untuk sepeda itu",
          "pas 10 menit sepedanya masih ditahan",
          "sepedanya tidak pernah bebas lagi",
        ],
        hints: [
          "Test-nya tidak boleh benar-benar menunggu 10 menit. Bagaimana caranya supaya waktunya berjalan?",
          "Ganti jamnya sebelum kamu memanggil hold. Lalu cek satu milidetik sebelum 10 menit habis, dan pas 10 menit",
          "Panggil vi.useFakeTimers(), lalu hold. Majukan jamnya 10 * 60 * 1000 - 1 dan harapkan isFree() jadi false. Majukan 1 lagi dan harapkan true. Kembalikan jamnya dengan vi.useRealTimers()",
        ],
      },
      {
        title: "Uji pembayaran dan email-nya",
        prompt:
          "`confirm` menerima sebuah pesanan dan dua function yang memberi promise. `charge` dipanggil sekali, dengan kartu dan harganya. Setelah itu `send` dipanggil sekali, dengan alamat dan sebuah teks. Kalau bank menolak, `charge` gagal. Saat itu tidak ada email yang dikirim, dan `confirm` gagal dengan error yang sama. Tulis test-nya tanpa bank atau email sungguhan",
        copies: [
          "hasilnya sama, ditulis dengan .then",
          "email-nya dikirim sebelum bank menjawab",
          "waktu bank menolak, tidak ada yang diberi tahu",
          "kartunya ditagih dua kali",
          "pelanggan membayar kelebihan 1",
          "pelanggan menerima dua email",
          "email-nya dikirim ke undefined",
        ],
        hints: [
          "Ada dua keadaan: bank menerima kartunya, dan bank menolaknya. Tulis test untuk masing-masing",
          "Kalau bank menerima, cek berapa kali charge dan send dipanggil, dan dengan apa. Kalau bank menolak, cek bahwa send tidak dipanggil, dan confirm gagal dengan error itu",
          'Untuk test pertama, buat charge dengan mockResolvedValue. Untuk yang kedua, pakai mockRejectedValue(new Error("Refused")), lalu await expect(confirm(booking, { charge, send })).rejects.toThrow("Refused"), dan .not.toHaveBeenCalled() di send',
        ],
      },
      {
        title: "Kirim email ke semua yang terlambat",
        prompt:
          "Tulis `remindLate` di late.js. Function ini menerima daftar pesanan, waktu sekarang, dan function `send` yang memberi promise. Semua yang memesan 10 menit lalu atau lebih, dan belum bayar, dapat satu email dengan teks `Your bike is free again`. Kalau satu email gagal, yang lain tetap dikirim, dan `remindLate` tidak ikut gagal. Function ini selesai kalau semua email sudah selesai. Test-nya menunjukkan cara memanggilnya",
        cases: [
          "mengirim email butuh waktu",
          "email ke alamat pertama gagal",
          "ada yang memesan sedikit kurang dari 10 menit yang lalu",
        ],
        hints: [
          "Untuk setiap pesanan ada tiga pertanyaan: sudah dibayar belum, sudah cukup lama belum, dan bagaimana kalau email-nya gagal?",
          "send memberi promise, jadi error-nya muncul waktu kamu await. Di mana try-nya ditaruh, supaya loop-nya tetap lanjut ke pesanan berikutnya?",
          'Export sebuah function async dan telusuri bookings dengan loop. Kalau pesanannya belum dibayar dan now - at >= 10 * 60 * 1000, await send(email, "Your bike is free again"). Taruh try dan catch-nya di dalam loop',
        ],
      },
      {
        title: "Jelaskan ke Ana apa yang dibuktikan test-nya",
        question:
          'Semua test lolos, dan totalnya cuma satu detik. Bank dan email-nya memakai mock, dan jamnya palsu. Ana bertanya: "Berarti semuanya jalan. Besok kita bisa buka?" Apa yang dibuktikan test-test ini, apa yang tidak, dan satu atau dua test apa yang akan kamu tambahkan sebelum buka?',
        sample:
          "Test ini membuktikan bahwa kode kita sendiri benar: sepedanya bebas lagi pas setelah 10 menit, dan tidak ada yang menerima email kalau bank menolak. Tapi jawaban banknya kita tulis sendiri. Kalau bank yang asli minta sen, atau menjawab dengan bentuk lain, test ini tetap lolos. Jadi sebelum buka, aku akan menambah satu test yang memesan sepeda lewat seluruh aplikasi dan membayar dengan kartu uji coba dari bank. Dan satu lagi yang mengirim email sungguhan ke alamat kita sendiri. Kalau itu juga lolos, kita bisa buka.",
      },
    ],
  },
}
