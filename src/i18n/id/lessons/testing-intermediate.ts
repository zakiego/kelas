import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/testing-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["testing"]["lessons"],
  Slug
> = {
  "wait-for-it": {
    title: "Tunggu dulu, baru cek",
    summary: "Test yang tidak menunggu melewatkan kesalahannya",
    blocks: [
      {
        title: "Buru-buru tanda tangan",
        body: "Pengawas menandatangani bahwa truknya sampai di seberang, lalu pulang. Padahal truknya baru setengah jalan. Test juga begitu kalau tidak menunggu promise: function-nya selesai, tidak ada yang gagal, jadi hijau. Yang salah setelah itu sudah bukan urusan test ini. Jadi buat function-nya `async`, dan `await` apa pun yang memberi promise.",
      },
      {
        title: "Total yang rusak",
        question:
          "`totalOf` rusak: setelah satu detik hasilnya NaN. Apa kata test ini?",
        options: [
          "Merah, NaN bukan 31",
          "Hijau, test-nya selesai sebelum jawabannya datang",
          "Menunggu satu detik, lalu merah",
        ],
        why: "Tidak ada yang menyuruhnya menunggu: tidak ada await, dan promise-nya juga tidak dikembalikan. Paling-paling, Vitest nanti mengeluh soal error yang bukan milik test mana pun. (Tanpa .then, expect(totalOf(7)) akan merah karena alasan lain: promise bukan 31)",
      },
      {
        title: "Dua teh dan satu kue",
        prompt:
          "Pesanan 7 berisi dua teh seharga 8 dan satu kue seharga 15. `totalOf` butuh satu detik untuk memuat dan menjumlahkannya. Tulis test yang menunggu jawaban yang benar",
        copies: [
          "dua teh dihitung satu",
          "ada await yang kelupaan di dalam, jadi totalnya NaN",
        ],
        hints: [
          "totalOf memberimu struk, bukan angka. Kapan kamu boleh membandingkan?",
          "Butuh dua kata: satu di depan function yang kamu berikan ke test, dan satu di depan panggilannya",
          "Beri test sebuah function async. Di dalamnya, expect(await totalOf(7)).toBe(31)",
        ],
      },
      {
        title: "Harusnya ditolak",
        body: "Kadang sebuah promise memang harus gagal, dan itu juga perlu test. `rejects` menunggu sampai dia gagal, lalu meneruskan error-nya. Kali ini beri `expect` promise-nya langsung, bukan function: panggilannya tidak melempar error, dia memberimu struk yang gagal belakangan. Dan `await` di depannya jangan sampai lupa: tanpa itu, Vitest membuat test-nya merah untuk memperingatkanmu.",
      },
      {
        title: "Bank bilang tidak",
        prompt:
          "`pay` bertanya ke bank, dan itu butuh satu detik, lalu mengembalikan sisa uangnya. Uangnya boleh dihabiskan semua. Kalau uangnya kurang, dia gagal dengan `Not enough money`. Tulis test untuk keduanya, dan cek juga isi pesannya",
        copies: [
          "sama, tapi pakai .then",
          "dia membayar dengan uang yang tidak ada",
          "uang terakhirnya tidak bisa dipakai",
          "bank selalu menolak",
          "pesan error-nya cuma Error 17",
        ],
        hints: [
          "Satu test untuk yang diterima dan satu untuk yang ditolak. Dua-duanya harus menunggu",
          "Yang pertama mirip pesanan tadi. Yang kedua ada di langkah bacaan tepat sebelum ini",
          'Harapkan await pay(100, 30) jadi 70, dan pay(100, 100) jadi 0. Lalu await expect(pay(100, 130)).rejects.toThrow("Not enough money")',
        ],
      },
      {
        title: "Tidak ada lagi yang menolak",
        question:
          "`loadUser(99)` harusnya gagal. Ada yang merusaknya, dan sekarang hasilnya null. Semua ini ada di dalam test `async`. Sekarang warnanya apa?",
        groups: ["Merah", "Hijau"],
        items: [
          {
            text: '`await expect(loadUser(99)).rejects.toThrow("No user")`',
            why: "Dia menunggu error, dan error-nya tidak ada",
          },
          {
            text: '`try { await loadUser(99) } catch (error) { expect(error.message).toBe("No user") }`',
            why: "Tidak ada lagi yang gagal, jadi tidak ada yang masuk ke catch dan expect-nya tidak pernah jalan",
          },
          {
            text: '`expect(await loadUser(99)).toBe("No user")`',
            why: "Dia menunggu dan membandingkan, dan null bukan teks itu. Test yang aneh, tapi dia memang melihat",
          },
          {
            text: "`await loadUser(99)`",
            why: "Dia menunggu, lalu tidak ada yang melihat apa yang kembali",
          },
          {
            text: '`loadUser(99).catch((error) => { expect(error.message).toBe("No user") })`',
            why: "Isi catch cuma jalan kalau gagal, dan sekarang tidak pernah gagal. Dia juga tidak menunggu",
          },
        ],
        hint: "Ikuti null-nya. Apakah dia pernah sampai ke expect yang mengharapkan hal lain?",
      },
    ],
  },
  "pass-it-in": {
    title: "Serahkan dari luar",
    summary: "Biarkan test yang menentukan siapa yang mengirim email",
    blocks: [
      {
        title: "Tukang pos dari karton",
        body: "Tiap ada yang menyeberangi jembatan, wali kota menerima surat. Diuji seratus kali sehari, dia menerima seratus surat. Jadi untuk test kamu menaruh tukang pos dari karton di situ. Suratnya tetap di tasnya, dan kamu bisa membacanya. Paling gampang kalau kodenya membiarkanmu memilih siapa yang membawa suratnya. Jadi serahkan dia dari luar.",
        code: '// Selalu pos yang asli\nconst welcomeUser = (user) =>\n  sendMail(user.email, "Hi")\n\n// Pemanggilnya yang memilih\nconst welcome = (user, send) =>\n  send(user.email, "Hi")',
      },
      {
        title: "Dan pemenangnya adalah",
        question: "Kamu mau membuat test untuk ini. Apa yang menghalangi?",
        options: [
          "Test tidak boleh memanggil Math.random",
          "Panjang daftar namanya bisa berapa saja",
          "Tiap dijalankan pemenangnya lain, dan kamu tidak bisa memilih siapa",
        ],
        why: "Dia mengambil keberuntungannya sendiri. Serahkan angka keberuntungannya dari luar, dan test-nya yang menentukan siapa yang menang. Hal yang sama berlaku untuk semua yang tidak bisa kamu kendalikan: jaringan, email, jam",
      },
      {
        title: "Biar mereka yang memilih",
        prompt:
          "Dulu `welcome` mengirim email sungguhan di tiap test. Tulis lagi, supaya pemanggilnya yang membawa cara mengirimnya. Dia mengirim `Hi` dan namanya ke alamat pengguna itu. Test-nya menunjukkan cara memanggilnya",
        cases: ["ini Budi, dengan cara mengirim yang lain"],
        hints: [
          "Ada dua hal yang masuk: siapa penerimanya, dan cara mengirimnya. Kodemu tidak perlu tahu itu asli atau bukan",
          "send itu function, dan test-nya menunjukkan apa yang dia mau: alamat dulu, baru teksnya",
          "Export welcome. Dia menerima user dan send, lalu memanggil send dengan user.email dan teks berisi Hi dan user.name",
        ],
      },
      {
        title: "Siapa yang belum bayar",
        prompt:
          "`remind` mengirim satu email berisi `Please pay` ke semua orang yang belum bayar, dan tidak ke yang lain. Buat tukang pos kartonmu sendiri dan tulis test-nya",
        copies: [
          "sama, tapi pakai filter",
          "yang sudah bayar juga dikirimi email",
          "email-nya kosong",
          "berhenti setelah email pertama",
          "semua orang dikirimi dua kali",
        ],
        hints: [
          "Kamu butuh pesanan dari kedua jenis, dan sesuatu yang mengingat siapa yang dikirimi email",
          "Daftar kosong itu tasnya. Function yang kamu serahkan menaruh alamat dan teksnya di situ. Setelah itu bandingkan seluruh isi tasnya",
          "Buat tiga pesanan, dua di antaranya belum dibayar. Panggil remind dengan itu dan function yang melakukan push ke sebuah daftar. Harapkan daftarnya toEqual apa yang harus diterima kedua orang itu",
        ],
      },
      {
        title: "Karton atau asli",
        question: "Mana yang kamu ganti kalau menguji sebuah pesanan?",
        groups: ["Pengganti", "Yang asli"],
        items: [
          {
            text: "Layanan pembayaran, yang menarik uang dari kartu",
            why: "Tiap kali dijalankan ada yang kehilangan uang, dan dia butuh jaringan",
          },
          {
            text: "Function buatanmu sendiri yang menjumlahkan harga",
            why: "Dia cepat, tidak merugikan, dan jawabannya selalu sama. Kalau diganti, tidak ada yang mengecek jumlahnya",
          },
          {
            text: "Dadu yang memilih siapa yang dapat kue gratis",
            why: "Hasil dadu selalu lain, jadi test-nya yang harus menentukan",
          },
          {
            text: "Function yang mengubah 45000 jadi Rp 45.000",
            why: "Yang masuk sama, yang keluar sama, dan tidak ada yang keluar dari komputermu",
          },
          {
            text: "Layanan yang mengirim SMS ke pelanggan",
            why: "Ponsel seseorang akan berbunyi di tiap test",
          },
          {
            text: "`map` dan `filter` di daftar barangnya",
            why: "Itu bagian dari bahasanya dan selalu ada. Tidak ada yang perlu dikendalikan",
          },
        ],
        hint: "Bisakah dia merugikan, atau memberi jawaban lain besok? Kalau tidak dua-duanya, untuk apa diganti?",
      },
    ],
  },
  "ask-the-stand-in": {
    title: "Tanya si pengganti",
    summary: "vi.fn mencatat siapa yang memanggilnya dan dengan apa",
    blocks: [
      {
        title: "Tasnya sudah termasuk",
        body: "Tukang pos kartonmu butuh tas baru di tiap test. `vi.fn()` membuat satu yang tasnya sudah termasuk, disebut juga mock. Serahkan dia seperti function biasa: dia tidak melakukan apa-apa, tapi mencatat tiap panggilan. Setelah itu kamu tanya: berapa kali kamu dipanggil, dan dengan apa? Dengan `.not` di depannya, kamu bertanya apakah sesuatu memang tidak terjadi.",
        code: 'import { expect, test, vi } from "vitest"\n\ntest("says hi by name", () => {\n  const send = vi.fn()\n  welcome(ana, send)\n\n  expect(send)\n    .toHaveBeenCalledTimes(1)\n  expect(send).toHaveBeenCalledWith(\n    "ana@mail.com",\n    "Hi Ana"\n  )\n})\n\n// Di test lain\nconst tell = vi.fn()\nexpect(tell).not.toHaveBeenCalled()',
      },
      {
        title: "Kabari dapur",
        prompt:
          "`placeOrder` menyimpan pesanannya sekali, memberi tahu dapur sekali itu pesanan siapa, dan mengembalikan true. Pesanan tanpa barang tidak disimpan dan tidak dikabarkan, dan hasilnya false. Tulis test-nya, dengan `vi.fn()` untuk `save` dan `tell`",
        copies: [
          "dapur dikabari dulu, baru disimpan",
          "pesanan kosong ikut disimpan",
          "dapur dikabari soal pesanan kosong",
          "dapur mendengar Order for undefined",
          "tiap pesanan disimpan dua kali",
          "dapur mendengarnya dua kali",
          "hasilnya true untuk pesanan kosong",
        ],
        hints: [
          "Ada dua jenis pesanan, dan dua pengganti yang bisa ditanya di tiap test",
          "Untuk pesanan yang benar: berapa kali, dan dengan apa? Untuk yang kosong: apakah dua-duanya diam?",
          'Buat save dan tell dengan vi.fn(). Harapkan save toHaveBeenCalledTimes(1), dan tell toHaveBeenCalledWith("Order for Ana"). Untuk pesanan kosong, harapkan dua-duanya .not.toHaveBeenCalled()',
        ],
      },
      {
        title: "Tagihan orang lain",
        question:
          "Test ini hijau. Tapi kemarin Budi menerima tagihan Ana. Kok bisa?",
        options: [
          "Dia cuma bertanya apakah ada panggilan, bukan ke siapa",
          "vi.fn() mengirimnya ke alamat yang salah",
          "Test-nya harusnya menunggu",
        ],
        why: "Panggilan apa pun membuatnya puas, juga yang ke Budi. Tanyakan dengan apa: toHaveBeenCalledWith(ana.email, ...). Dan vi.fn() tidak pernah mengirim apa-apa",
      },
      {
        title: "Siapa yang peduli",
        question:
          "Kamu bisa menanyakan apa saja ke pengganti. Pertanyaan mana yang masih masuk akal setelah isinya ditulis ulang?",
        groups: ["Tanyakan", "Biarkan"],
        items: [
          {
            text: "Apakah kartunya ditagih tepat sekali, sebesar 40?",
            why: "Pelanggan melihat ini di rekeningnya, seperti apa pun bentuk kodenya",
          },
          {
            text: "Apakah `placeOrder` memakai `formatPrice` di tengah jalan?",
            why: "Itu pembantu di dalam. Dari luar tidak ada yang tahu mana yang dipakai",
          },
          {
            text: "Apakah email-nya dikirim ke orang yang membeli?",
            why: "Itu janjinya, dan orang yang salah pasti sadar",
          },
          {
            text: "Apakah kodenya memanggil `sum` miliknya sekali atau dua kali?",
            why: "Cara dia sampai ke situ urusannya sendiri, selama jawabannya benar",
          },
          {
            text: "Setelah pembayaran gagal, apakah dapur tidak mendengar apa-apa?",
            why: "Kalau tidak, mereka memasak sesuatu yang belum dibayar",
          },
        ],
        hint: "Ingat truk dan papannya. Apakah orang di luar kode akan sadar kalau ini berbeda?",
      },
    ],
  },
  "order-a-storm": {
    title: "Pesan badai",
    summary: "Buat pengganti yang sengaja gagal",
    blocks: [
      {
        title: "Kipas di sebelah jembatan",
        body: "Kamu tidak bisa memesan badai untuk hari Selasa jam sepuluh. Jadi para insinyur menaruh kipas raksasa di sebelah jembatan, lalu menyalakannya. Pengganti juga bisa begitu: dia memberi jawaban pilihanmu, juga jawaban yang cuma diberikan aslinya di hari terburuk. Jadi kamu bisa melihat apa yang dilakukan kodemu saat server mati, padahal server-nya tidak mati.",
        code: '// Promise berisi jawaban\nconst good = vi.fn()\ngood.mockResolvedValue({ name: "Ana" })\n\n// Promise yang gagal\nconst down = vi.fn()\ndown.mockRejectedValue(new Error("Down"))\n\n// Gagal sekali, lalu berhasil\nconst shaky = vi.fn()\nshaky.mockRejectedValueOnce(\n  new Error("Busy")\n)\nshaky.mockResolvedValue("saved")',
      },
      {
        title: "Tetap menyapa",
        prompt:
          "`greeting` memuat pengguna dengan id itu dan mengembalikan `Hi` dan namanya. Kalau pemuatannya gagal, hasilnya `Hi there`, supaya halamannya tetap jalan. Uji dua-duanya, hari yang baik dan hari yang buruk",
        copies: [
          "sama, tapi pakai .then dan .catch",
          "saat server mati, halamannya rusak",
          "catch-nya melewatkannya, karena ada await yang hilang",
          "yang dimuat pengguna berikutnya, bukan yang kamu minta",
        ],
        hints: [
          "Kamu yang memilih jawaban load. Dua jawaban mana yang kamu butuhkan?",
          "Satu pengganti dengan mockResolvedValue, satu dengan mockRejectedValue. Dan apakah load menerima id yang kamu berikan?",
          'Di test pertama, load memberi { name: "Ana" }. Harapkan await greeting(7, load) jadi "Hi Ana", dan load toHaveBeenCalledWith(7). Di test kedua load gagal, dan kamu mengharapkan "Hi there"',
        ],
      },
      {
        title: "Selalu cerah",
        question:
          "Semua 40 test hijau. Di semuanya, pengganti server-nya langsung menjawab dan tidak pernah gagal. Di kereta, pengguna melihat halaman kosong. Apa yang dikatakan test-mu soal itu?",
        options: [
          "Halamannya tidak apa-apa, jadi yang salah wifi keretanya",
          "Salah satu dari 40 itu pasti keliru",
          "Tidak ada, belum pernah ada yang menyalakan kipasnya",
        ],
        why: "Pengganti menunjukkan apa yang kamu suruh tunjukkan, dan tidak ada yang menyuruhnya gagal. Untuk tiap hal yang kamu ganti, tanyakan apa yang dilakukan aslinya di hari yang buruk, lalu uji itu juga",
      },
      {
        title: "Coba sekali lagi",
        prompt:
          "Menyimpan kadang gagal. Kalau begitu `saveSafe` mencoba sekali lagi. Kalau itu juga gagal, dia gagal dengan error-nya. Dan kalau menyimpan berhasil, dia tidak menyimpan lagi. Tulis test-nya",
        copies: [
          "sama, tapi pakai loop",
          "tidak pernah mencoba lagi",
          "tiap pesanan disimpan dua kali",
          "menyerah tanpa bilang apa-apa",
          "mencoba sepuluh kali",
        ],
        hints: [
          "Ada tiga macam hari: berhasil, gagal sekali, dan mati seharian. Apa yang dilakukan save di masing-masing?",
          "Langkah bacaan punya pengganti untuk tiap hari itu. Selain jawabannya, tanya save berapa kali dia dipanggil",
          'Berhasil: harapkan "saved" dan 1 panggilan. Gagal sekali: mockRejectedValueOnce, lalu mockResolvedValue. Mati: await expect(saveSafe(order, save)).rejects.toThrow("Down"), dan 2 panggilan',
        ],
      },
      {
        title: "Jawabannya hilang",
        question:
          "Semua test `saveSafe` hijau. Di kereta, sebuah pesanan sampai di toko dan tersimpan, tapi koneksinya putus sebelum jawabannya kembali. Apa yang dilakukan `saveSafe`?",
        options: [
          "Menyimpan pesanan itu sekali lagi",
          "Melihat bahwa pesanannya sudah ada",
          "Langsung gagal",
        ],
        why: "Bagi saveSafe, jawaban yang hilang terlihat seperti gagal, jadi dia mencoba lagi. Toko sungguhan mengirim nomor pesanan juga, dan server-nya bilang: yang itu sudah ada. Pengganti yang menyimpan lalu gagal akan menunjukkannya",
      },
    ],
  },
  "turn-the-clock": {
    title: "Putar jamnya",
    summary: "Uji setengah jam dalam satu milidetik",
    blocks: [
      {
        title: "Jembatan tutup jam enam",
        body: "Jam enam palangnya harus turun. Kamu bisa berdiri di situ dari siang dan menunggu. Atau kamu putar jarum jamnya dan lihat. Kode juga membaca waktu. Paling enak kalau waktunya diserahkan dari luar, jadi cuma angka. Kalau kodenya melihat jam sendiri, `vi.useFakeTimers()` menukarnya dengan jam yang bisa kamu putar.",
        code: "vi.useFakeTimers()\n\nconst start = Date.now()\nvi.advanceTimersByTime(60000)\nDate.now() - start // 60000\n\n// Kembalikan jam yang asli\nvi.useRealTimers()",
      },
      {
        title: "Lima belas menit",
        prompt:
          "Kode login berlaku kurang dari 15 menit. Pas 15 menit, masa berlakunya habis. Semua waktu dalam milidetik, dan `now` diserahkan dari luar. Tulis test yang menemukan semua kesalahannya",
        copies: [
          "pas 15 menit masih berlaku",
          "sudah habis setelah 15 detik",
          "dihitung dari 0, bukan dari saat kodenya dibuat",
        ],
        hints: [
          "Di sini tidak perlu jam. Kedua waktunya kamu karang sendiri",
          "Di mana batasnya? Coba pas di situ, dan satu milidetik sebelumnya. Dan jangan biarkan kodenya mulai dari 0",
          "Pakai kode dengan at: 5000. Harapkan isValid(code, 5000 + 15 * MINUTE - 1) jadi true, dan dengan 5000 + 15 * MINUTE jadi false",
        ],
      },
      {
        title: "Hijau untuk sekarang",
        question:
          "`isValid` melihat jam sendiri. Hari ini test-nya hijau. Apa yang akan terjadi dengannya?",
        options: [
          "Tetap hijau, kodenya tidak ada yang mengubah",
          "Suatu hari jadi merah, padahal tidak ada yang menyentuh apa pun",
          "Jadi merah kalau terlalu sering dijalankan",
        ],
        why: "Tanggal 1 Januari 2030 akan ada yang kaget. Test yang bergantung pada hari ini cuma jalan sampai hari tertentu. Putar jamnya ke tanggal pilihanmu, atau serahkan waktunya dari luar",
      },
      {
        title: "Setengah jam tanpa menunggu",
        prompt:
          "Pas 30 menit sebuah session habis, tidak lebih cepat sedikit pun. Kode ini melihat jam sendiri. Function di `beforeEach` jalan sebelum tiap test dan menukar jamnya, yang di `afterEach` mengembalikannya. Putar dengan `vi.advanceTimersByTime(ms)`, dan tulis test-nya",
        copies: [
          "sama, tapi pakai timer, bukan jam",
          "sudah habis setelah 30 detik",
          "sudah habis setelah 29 menit",
          "pas 30 menit masih berlanjut",
          "tidak pernah habis, karena mulai lagi tiap kali dilihat",
        ],
        hints: [
          "Mulai sebuah session, lalu biarkan waktu berlalu tanpa menunggu. Kapan saat terakhir dia masih berjalan?",
          "Batasnya sama seperti kode login: satu milidetik sebelumnya, dan pas di situ. Jamnya boleh diputar dua kali",
          "Mulai session. Majukan 30 * 60 * 1000 - 1 dan harapkan isOver() jadi false. Majukan 1 lagi dan harapkan true",
        ],
      },
    ],
  },
  timers: {
    title: "Tidak ada yang memutar jamnya",
    summary: "Uji timer dan jawaban yang lambat tanpa menunggu",
    blocks: [
      {
        title: "Jamnya diam",
        body: "`setTimeout(hide, 3000)` memanggil `hide` setelah tiga detik. Jammu ikut memutarnya, tapi jam itu diam sampai kamu putar. Jadi test yang menunggu jawaban lambat dulu akan menunggu selamanya: tidak ada yang memutar jamnya. Mulai pekerjaannya, putar dengan `advanceTimersByTimeAsync`, yang juga memberi jalan untuk promise, baru `await` jawabannya.",
        code: "vi.useFakeTimers()\n\n// Butuh satu detik untuk menjawab\nconst total = totalOf(7)\nawait vi.advanceTimersByTimeAsync(1000)\nexpect(await total).toBe(31)\n\nvi.useRealTimers()",
      },
      {
        title: "Hilang setelah tiga detik",
        prompt:
          "`showMessage` langsung menampilkan sebuah teks dan menyembunyikannya sekali, pas setelah 3 detik. Tulis test-nya, dengan pengganti untuk `show` dan `hide`",
        copies: [
          "langsung disembunyikan",
          "disembunyikan setelah 30 detik",
          "disembunyikan setelah 1 detik",
          "disembunyikan terus-menerus, tiap 3 detik",
          "yang tampil undefined",
        ],
        hints: [
          "Ada empat saat: langsung, tepat sebelumnya, pas di situ, dan beberapa lama setelahnya. Apa yang kamu tanyakan di masing-masing?",
          "Dua pengganti dan satu jam. Putar dulu sampai satu milidetik sebelum habis, dan tanya apakah hide masih diam",
          'Buat show dan hide dengan vi.fn(). Harapkan show toHaveBeenCalledWith("Saved"). Majukan 2999, harapkan hide .not.toHaveBeenCalled(). Majukan 1, harapkan toHaveBeenCalledTimes(1). Majukan semenit lagi, dan jumlahnya tetap 1',
        ],
      },
      {
        title: "Cuma lebih cepat, kan",
        question:
          "`totalOf` menunggu satu detik dengan timer. Ada yang mau test ini lebih cepat. Apa yang terjadi?",
        options: [
          "Langsung hijau",
          "Merah setelah 5 detik, karena jawabannya tidak pernah datang",
          "Hijau setelah satu detik, seperti sebelumnya",
        ],
        why: "Test-nya menunggu jawaban, jawabannya menunggu jam, dan jamnya menunggu test. Setelah 5 detik Vitest menyerah. Putar jamnya di antara panggilan dan await",
      },
      {
        title: "Server yang tidak pernah menjawab",
        prompt:
          "`inTime` mengembalikan jawaban `load`. Kalau setelah 3 detik belum ada jawaban, hasilnya `Too slow`. Uji dua-duanya, tanpa menunggu. `() => new Promise(() => {})` itu server yang tidak pernah menjawab",
        copies: [
          "dia menunggu selamanya",
          "baru menyerah setelah 30 detik",
          "selalu bilang Too slow",
        ],
        hints: [
          "Ada dua server: satu yang langsung menjawab, dan satu yang tidak pernah. Yang mana yang butuh jam?",
          "Untuk yang lambat: panggil dulu dan simpan promise-nya, lalu putar jamnya, baru tunggu promise itu",
          'const answer = inTime(() => new Promise(() => {})), lalu await vi.advanceTimersByTimeAsync(3000), lalu expect(await answer).toBe("Too slow"). Untuk yang cepat, sebuah load dengan mockResolvedValue',
        ],
      },
    ],
  },
  "where-parts-meet": {
    title: "Saat bagiannya bertemu",
    summary: "Banyak test kecil dan sedikit test besar",
    blocks: [
      {
        title: "Dua separuh jembatan",
        body: "Dua tim membangun jembatan dari dua sisi. Masing-masing menguji separuhnya dengan tiruan karton dari separuh yang lain, dan dua-duanya aman. Lalu keduanya bertemu di tengah, dan yang satu semeter lebih tinggi. Pengganti cuma tahu apa yang kamu beri tahu. Kalau kamu salah soal sisi sebelah, dia ikut salah. Jadi ada test yang butuh bagian aslinya.",
      },
      {
        title: "Nama baru",
        question:
          "Tim server mengganti nama `email` jadi `mail`. Ke-60 test-mu memakai pengganti untuk server-nya. Apa kata mereka?",
        options: [
          "Hijau semua, dan situs aslinya rusak",
          "Merah semua, karena server-nya berubah",
          "Yang memakai email jadi merah",
        ],
        why: "Penggantinya masih menjawab seperti yang kamu tulis dulu. Dia tidak pernah bicara dengan server asli, jadi dia tidak mungkin tahu. Test yang sesekali bertanya ke yang asli pasti sadar",
      },
      {
        title: "Apakah keduanya bertemu",
        prompt:
          "Keranjang dan bank masing-masing punya test yang hijau. Digabung, ada yang tidak beres. Tulis test untuk `checkout` dengan kedua bagian aslinya: orang yang membeli beberapa barang membayar persis harganya. Hasilnya object berisi `dollars`. Sekarang test-nya harus merah",
        copies: [
          "diperbaiki di tempat keduanya bertemu",
          "diperbaiki di keranjang, yang sekarang menghitung dalam sen",
          "cuma barang pertama yang dibayar",
        ],
        hints: [
          "Baca apa yang diberikan keranjang dan apa yang diterima bank. Berapa yang dibayar orang sekarang untuk kue seharga 20?",
          "Tidak perlu pengganti di sini. Cukup apa yang masuk ke checkout, dan dolar yang keluar. Isi keranjangnya lebih dari satu ya",
          "Panggil checkout dengan [{ price: 12 }, { price: 8 }], dan harapkan dollars-nya 20",
        ],
      },
      {
        title: "Berapa banyak masing-masing",
        body: "Test kecil jalan dalam satu milidetik dan langsung menunjuk tempatnya. Test lewat seluruh aplikasi, dengan browser sungguhan, butuh beberapa detik dan bisa gagal karena sepuluh alasan, tapi cuma itu yang menunjukkan semuanya bertemu. Jadi tulis banyak yang kecil (unit test), lebih sedikit untuk tempat dua bagian bertemu (integration), dan segelintir yang memesan dan membayar seperti pelanggan (end-to-end).",
      },
      {
        title: "Yang terkecil yang bisa tahu",
        question: "Jenis mana yang kamu tulis untuk masing-masing?",
        groups: ["Kecil", "Dua bagian", "Seluruhnya"],
        items: [
          {
            text: "Belanja seharga 99, 100, dan 101 dapat potongan yang benar",
            why: "Ini satu function dengan tiga angka. Lewat browser untuk ini seribu kali lebih lama",
          },
          {
            text: "Query yang dikirim kodemu benar-benar jalan di database-mu",
            why: "Kodemu dan database harus saling mengerti, dan yang lain tidak dibutuhkan",
          },
          {
            text: "Pelanggan baru bisa mendaftar, memesan teh, dan membayar",
            why: "Ini melewati semuanya, dan kalau rusak tokonya tidak dapat uang",
          },
          {
            text: "Password 7 huruf ditolak, yang 8 huruf tidak",
            why: "Aturan yang punya batas. Function-nya bisa kamu panggil dengan dua-duanya",
          },
          {
            text: "Kodemu bisa membaca jawaban asli layanan pembayaran",
            why: "Pengganti tidak bisa memberi tahu, karena jawabannya kamu tulis sendiri",
          },
        ],
        hint: "Paling sedikit apa yang harus asli, supaya ini bisa jadi merah?",
      },
      {
        title: "Tiga ratus test hijau",
        question:
          "Rekan setim bilang: kita punya 300 test, hijau semua, dan semua layanan di dalamnya pengganti. Jadi bisa langsung rilis tanpa dicoba. Apa yang tidak dikatakan test-test itu, dan apa yang akan kamu tambahkan sebelum rilis?",
        sample:
          "Test itu bilang kode kita melakukan hal yang benar kalau layanan-layanannya menjawab seperti dugaan kita. Jawaban itu kita tulis sendiri. Kalau layanan pembayarannya minta sen dan kita mengirim dolar, ke-300 test tetap hijau. Aku akan menambah satu test yang bicara dengan versi uji coba layanan pembayarannya, dan satu yang melewati seluruh aplikasi: pesan teh, bayar, dan lihat konfirmasinya. Dua atau tiga yang seperti itu cukup, sisanya tetap dikerjakan yang 300.",
      },
    ],
  },
  "sometimes-red": {
    title: "Kadang merah",
    summary: "Cari tahu kenapa sebuah test plin-plan",
    blocks: [
      {
        title: "Peti di atas jembatan",
        body: "Sebuah truk menjatuhkan peti di jembatan, dan truk berikutnya menabraknya. Kirim truk itu sendirian, dan dia lewat dengan mulus. Jadi hasilnya tergantung siapa yang lewat sebelumnya. Test lain bergantung pada jam, pada keberuntungan, atau pada server yang lambat. Kalau sekarang hijau dan nanti merah, dengan kode yang sama, itu disebut flaky. Itu jarang cuma nasib sial.",
      },
      {
        title: "Kalau sendirian baik-baik saja",
        question: "Test kedua merah. Dijalankan sendirian, dia hijau. Ada apa?",
        options: [
          "Keranjangnya tidak bisa diisi kue",
          "Test kedua jalan sebelum yang pertama selesai",
          "Teh dari test pertama masih ada di keranjang",
        ],
        why: "Dua-duanya memakai keranjang yang sama, dan yang pertama meninggalkan sesuatu di situ. Buat keranjang baru di dalam tiap test, jadi mereka bisa jalan dengan urutan apa pun, atau sendirian",
      },
      {
        title: "Sapu jembatannya",
        prompt:
          "File ini menyimpan pesanannya di luar function-nya, jadi tiap test melihat apa yang ditinggalkan test sebelumnya. Tulis baris yang membersihkannya, supaya kedua test di bawah lolos, dengan urutan apa pun. `beforeEach` menerima function dan menjalankannya sebelum tiap test",
        hints: [
          "Apa yang harus benar di awal tiap test? Dan siapa yang membuatnya begitu?",
          "Memanggil clear sekali di atas tidak cukup. Harus terjadi lagi sebelum test kedua",
          "Panggil beforeEach dengan sebuah function, dan panggil clear() di dalamnya",
        ],
      },
      {
        title: "Sesekali",
        question: "Kodenya tidak pernah berubah. Bagaimana hasil test ini?",
        groups: ["Selalu sama", "Sesekali merah"],
        items: [
          {
            text: "Dia bertanya ke server asli, menunggu 100 ms, dan mengharapkan jawabannya sudah ada",
            why: "Biasanya server lebih cepat dari itu. Di hari yang sibuk tidak",
          },
          {
            text: "Dia melempar dadu seribu kali, dan mengharapkan tiap hasilnya dari 1 sampai 6",
            why: "Ada unsur untung-untungan, tapi yang dicek berlaku untuk tiap lemparan",
          },
          {
            text: "Dia mengharapkan angka tanggal besok satu lebih besar dari angka tanggal hari ini",
            why: "Di hari terakhir tiap bulan, besok itu tanggal 1",
          },
          {
            text: "Penggantinya selalu gagal, dan dia mengharapkan error",
            why: "Sengaja gagal bukan untung-untungan. Hasilnya begitu terus",
          },
          {
            text: "Dia butuh pengguna dari test lain, dan urutan test-nya diacak",
            why: "Kalau test yang lain itu kebetulan jalan belakangan, penggunanya belum ada",
          },
          {
            text: "Dia memutar jamnya sendiri ke 31 Desember siang, dan sehari kemudian mengharapkan tahun baru",
            why: "Tanggalnya dipilih oleh test-nya, jadi tanggal hari ini tidak berpengaruh",
          },
        ],
        hint: "Dia bergantung pada apa yang tidak dipilih oleh test-nya sendiri?",
      },
      {
        title: "Jalankan lagi saja",
        question:
          "Sebuah test merah kira-kira sekali dari dua puluh kali. Ada yang mengaturnya supaya dicoba tiga kali dulu sebelum dianggap merah. Semuanya hijau lagi. Apa ruginya?",
        options: [
          "Tidak ada, test hijau ya test hijau",
          "Cuma sedikit waktu",
          "Mungkin bug sungguhan, yang tetap ditemui pelanggan dan tidak ada yang melihat",
        ],
        why: "Test seperti itu punya kesalahan, atau kodenya yang punya. Mencoba lagi menyembunyikan dua-duanya. Cari tahu dia bergantung pada apa. Belum sempat? Lewati test-nya, dan catat siapa yang memperbaiki dan kapan",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Layanan sewa sepeda",
    summary: "Uji pesanan sepeda tanpa bank, jam, atau keberuntungan",
    blocks: [
      {
        title: "Ada orang lain di sepedaku",
        body: "Ana menyewakan sepeda. Sepeda yang dipesan ditahan 10 menit, dan yang belum bayar sampai saat itu kehilangan sepedanya. Minggu lalu ada dua orang berdiri di depan sepeda yang sama. Ada juga yang menerima email selamat bersepeda, padahal bank menolak kartunya. Test-nya ada, tapi butuh 10 menit dan memakai kartu sungguhan. Jadi tidak ada yang menjalankannya. Tulis yang lebih baik.",
      },
      {
        title: "Sepuluh menit dalam sekejap",
        prompt:
          "`hold` menahan sepeda selama 10 menit. Pas 10 menit sepedanya bisa dipesan lagi, tidak lebih cepat. Tulis test-nya, tanpa menunggu. Kali ini kamu sendiri yang menukar jamnya, dan mengembalikannya",
        copies: [
          "sudah bisa dipesan lagi setelah 9 menit, jadi dua orang datang untuk satu sepeda",
          "pas 10 menit masih ditahan",
          "tidak pernah bisa dipesan lagi",
        ],
        hints: [
          "Tidak ada yang mau menunggu 10 menit. Siapa yang memutar jamnya?",
          "Tukar dengan vi.useFakeTimers() sebelum memanggil hold. Lalu lihat satu milidetik sebelum habis, dan pas saat habis",
          "Panggil vi.useFakeTimers(), lalu hold. Majukan 10 * 60 * 1000 - 1 dan harapkan isFree() jadi false. Majukan 1 dan harapkan true. Kembalikan jamnya dengan vi.useRealTimers()",
        ],
      },
      {
        title: "Uang dulu, baru email",
        prompt:
          "`confirm` menagih kartunya sekali, dengan harga yang benar, lalu mengirim satu email ke pemesannya. `charge` dan `send` memberi promise. Kalau bank menolak, tidak ada email, dan error-nya diteruskan ke yang memanggil. Uji tanpa bank dan tanpa email",
        copies: [
          "sama, tapi pakai .then",
          "email-nya terkirim sebelum bank menjawab",
          "kalau bank menolak, tidak ada yang tahu",
          "kartunya ditagih dua kali",
          "kartunya ditagih kelebihan 1",
          "dua email terkirim",
          "email-nya dikirim ke undefined",
        ],
        hints: [
          "Ada dua macam hari di bank: yang diterima, dan yang ditolak",
          "Tanya charge berapa kali dan dengan apa, dan send ke siapa. Di hari yang buruk, tanya apakah send diam, dan jangan lupa error-nya harus keluar",
          'Di hari yang baik, charge memberi promise dengan mockResolvedValue. Di hari yang buruk pakai mockRejectedValue(new Error("Refused")), await expect(confirm(...)).rejects.toThrow("Refused"), dan harapkan send .not.toHaveBeenCalled()',
        ],
      },
      {
        title: "Satu alamat yang salah",
        prompt:
          "Tulis `remindLate`. Semua yang memesan 10 menit lalu atau lebih dan belum bayar menerima satu email dengan teks `Your bike is free again`. Waktu dan tukang posnya diserahkan dari luar, lihat test-nya. Kalau satu email gagal, yang lain tetap dikirimi, dan `remindLate` sendiri tidak gagal. Dia baru selesai setelah semua email selesai",
        cases: [
          "tukang posnya lambat",
          "alamat pertama tidak bisa dikirimi",
          "ada yang memesan sesaat kurang dari 10 menit yang lalu",
        ],
        hints: [
          "Ada tiga pertanyaan untuk tiap pesanan: sudah dibayar belum, sudah cukup lama belum, dan bagaimana kalau email-nya gagal?",
          "send memberi promise, jadi error-nya keluar di await. Di mana try-nya ditaruh, supaya loop-nya lanjut ke yang berikutnya?",
          'Loop bookings. Kalau belum dibayar dan now - at >= 10 * 60 * 1000, try await send(email, "Your bike is free again"), dan tangkap yang gagal di dalam loop. Export function-nya',
        ],
      },
      {
        title: "Besok bisa buka",
        question:
          "Semua test hijau, dan cuma butuh satu detik. Bank dan email-nya pengganti, dan jamnya diputar dengan tangan. Ana bertanya: jadi semuanya jalan, besok bisa buka? Apa yang dibuktikan test-test ini, apa yang tidak, dan satu atau dua test apa yang akan kamu tambahkan sebelum buka?",
        sample:
          "Test ini membuktikan bahwa kode kita melakukan yang seharusnya: sepeda bisa dipesan lagi pas setelah 10 menit, dan tidak ada yang menerima email kalau bank menolak. Tapi jawaban bank-nya kita tulis sendiri. Kalau yang asli minta sen atau menjawab dengan bentuk lain, test ini tetap hijau. Jadi sebelum buka aku akan menambah satu yang memesan sepeda lewat seluruh aplikasi dan membayar dengan kartu uji coba dari bank, dan satu yang mengirim email sungguhan ke alamat kita sendiri. Kalau itu juga jalan, kita bisa buka.",
      },
    ],
  },
}
