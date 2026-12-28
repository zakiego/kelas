import type { LessonTexts } from "@/lessons/all"
import { intermediate } from "./testing-intermediate"

export const testing: LessonTexts["paths"]["testing"] = {
  title: "Testing",
  summary:
    "Belajar menulis test yang menemukan kesalahan sebelum pengguna menemukannya",
  levels: {
    basic: {
      goal: "menulis test yang menemukan kesalahan sungguhan, dan tahu kapan sebuah test tidak bisa menemukan apa-apa",
      needs: "JavaScript Menengah",
    },
    intermediate: {
      goal: "menguji kode yang menunggu, mengirim email, menagih kartu, dan melihat jam, tanpa melakukan semua itu sungguhan",
      needs: "Testing Dasar",
    },
  },
  lessons: {
    "first-test": {
      title: "Tulis test pertamamu",
      summary:
        "Biarkan komputer membandingkan hasil kodemu dengan hasil yang seharusnya",
      blocks: [
        {
          title: "Test adalah kode yang mengecek kode lain",
          body: "Sebuah test memanggil function dengan nilai pilihanmu, lalu membandingkan hasilnya dengan jawaban yang sudah kamu tahu. Kalau keduanya beda, test-nya gagal.\n\nDi kode ini, `test` menerima nama dan sebuah function yang melakukan pengecekan. `expect` menerima hasil dari `total([8, 15])`, dan `toBe` menyebutkan hasil yang seharusnya: 23, karena 8 + 15 itu 23. Baris import mengambil `expect` dan `test` dari Vitest, program yang menjalankan test-mu, dan `total` dari file yang mau kamu cek.\n\nDi gambar ini, truknya itu test dan jembatannya itu kodemu. Truknya lewat lagi setelah setiap perubahan. Jadi papan yang rusak ketemu sebelum ada orang lain di jembatan.",
          code: '// Vitest menjalankan test-mu. Di\n// proyekmu sendiri: npx vitest\nimport { expect, test } from "vitest"\nimport { total } from "./total.js"\n\ntest("adds up two prices", () => {\n  expect(total([8, 15])).toBe(23)\n})',
        },
        {
          title: "Uji bahwa pesanan besar gratis ongkir",
          prompt:
            "`shipping` menerima total sebuah pesanan dan mengembalikan ongkirnya. Mulai dari 50 gratis, jadi 0. Pesanan lain bayar 5. Tulis satu test: pesanan 80 gratis ongkir. Nama test-nya boleh kamu pilih sendiri. Test-mu kami jalankan di kode ini, dan di situ harus lolos, lalu di salinan yang ada kesalahannya, dan di situ harus gagal",
          copies: ["semua pesanan bayar 5"],
          hints: [
            "Sebuah test punya nama dan function. Di dalam function itu, kamu membandingkan hasil yang kamu dapat dengan hasil yang seharusnya",
            "Lihat test di langkah bacaan. Di sini function mana yang dipanggil, dengan angka berapa, dan hasilnya harus berapa?",
            'Tulis test("...", () => { }) dengan nama pilihanmu. Di antara kurung kurawalnya, tulis expect(shipping(80)).toBe(0)',
          ],
        },
        {
          title: "Test untuk total yang gagal",
          question:
            "`total` menjumlahkan daftar harga. Test ini gagal, dan pesannya: Harusnya 24, dapatnya 23. Apa yang kamu lakukan?",
          options: [
            "Ubah total, karena test menentukan mana yang benar",
            "Ubah test-nya, karena 8 dan 15 jadi 23",
            "Jalankan lagi sampai lolos",
          ],
          why: "Test yang gagal cuma memberi tahu bahwa kode dan test-nya tidak cocok. Kamu yang harus mencari tahu mana yang salah. 8 + 15 itu 23, jadi total sudah benar dan angka 24 di test-nya yang keliru. Tapi jangan pernah mengganti angkanya cuma supaya test-nya lolos. Vitest sendiri menulis pesan ini begini: `expected 23 to be 24`",
        },
        {
          title: "Uji kedua jenis pesanan",
          prompt:
            "Test-mu yang terakhir cuma melihat pesanan besar. Kalau ada yang mengubah `shipping` jadi gratis untuk semua pesanan, test itu tetap lolos. Tulis test yang mengecek kedua jenis pesanan: mulai dari 50 gratis ongkir, dan di bawah itu bayar 5",
          copies: [
            "semua pesanan gratis ongkir",
            "semua pesanan bayar 5",
            "pesanan kecil bayar 15",
          ],
          hints: [
            "Function ini bisa memberi dua jawaban. Apakah masing-masing sudah ada test-nya?",
            "Tulis dua test, masing-masing dengan namanya sendiri. Yang satu memakai pesanan di atas 50, yang lain pesanan di bawahnya",
            "Satu test mengharapkan shipping(80) jadi 0. Yang lain mengharapkan shipping(20) jadi 5",
          ],
        },
        {
          title: "Nama yang bagus untuk sebuah test",
          question:
            "Test-mu jalan setiap malam. Paginya ada satu yang gagal, dan di daftarnya cuma ada namanya. Nama mana yang paling jelas memberi tahu apa yang rusak?",
          options: [
            "ongkir jalan dengan benar",
            "test ongkir 3",
            "memanggil shipping dengan 50",
            "pesanan 50 gratis ongkir",
          ],
          why: 'Nama ini menyebutkan apa yang seharusnya benar. Jadi waktu test-nya gagal, kamu tahu apa yang sudah tidak benar: pesanan 50 jadi harus bayar ongkir. "memanggil shipping dengan 50" menyebutkan apa yang dilakukan test-nya, tapi tidak menyebutkan hasil yang seharusnya. Dua nama lainnya bahkan tidak menyebutkan pesanan yang seperti apa',
        },
      ],
    },
    "see-it-fail": {
      title: "Pastikan test-mu bisa gagal",
      summary: "Cari tahu apakah sebuah test benar-benar melihat kodemu",
      blocks: [
        {
          title: "Rusakkan kodenya untuk mengecek test-mu",
          body: "Sebuah test bisa lolos karena alasan yang salah. Mungkin function yang dipanggil keliru, atau tidak ada yang dibandingkan. Test seperti itu juga lolos waktu kodenya rusak, dan tidak ada yang tahu.\n\nJadi cek setiap test baru satu kali. Rusakkan kodenya dengan sengaja, lalu jalankan test-nya: harus gagal. Orang menyebutnya merah. Setelah itu kembalikan kodenya, dan test-nya harus lolos, yang disebut hijau. Sekarang kamu tahu test itu benar-benar melihat kode ini.\n\nDi gambar ini, lampunya itu test dan jembatannya itu kode. Jembatannya rusak tapi lampunya tetap hijau, karena kabelnya tidak pernah dicolokkan. Ana mencolokkannya selagi jembatannya rusak, dan lampunya jadi merah.",
        },
        {
          title: "Test untuk total yang rusak",
          question:
            "Ada yang merusak `total`, dan sekarang hasilnya selalu 0. Apa yang terjadi waktu test ini dijalankan?",
          options: [
            "Gagal, karena 0 bukan 23",
            "Lolos",
            "Ada error, karena sum dipakai dua kali",
          ],
          why: "Isi sum itu 0, jadi test ini membandingkan 0 dengan 0, dan itu selalu sama. Dengan jawaban apa pun test ini tetap lolos. Nilai di toBe harus datang darimu, misalnya 23 yang kamu hitung sendiri, dan jangan dari kode yang sedang diuji",
        },
        {
          title: "Test mana yang menemukan kesalahan ini?",
          question:
            "Ada yang sengaja merusak `total`: harga terakhir tidak ikut dihitung. Kodenya menunjukkan dua contoh hasilnya. Apa yang terjadi dengan tiap test kalau `total` rusak seperti ini?",
          groups: ["Jadi merah", "Tetap hijau"],
          items: [
            {
              text: "`expect(total([8, 15])).toBe(23)`",
              why: "Tanpa harga terakhir, jumlahnya 8. Yang diminta test-nya 23",
            },
            {
              text: "`expect(total([8, 15]) === 23)`",
              why: "expect menerima nilai false, tapi tidak ada toBe setelahnya. Jadi tidak ada yang dibandingkan",
            },
            {
              text: "`expect(total([])).toBe(0)`",
              why: "Daftar kosong tidak punya harga terakhir yang bisa terlewat. Hasilnya tetap 0, dan itu benar",
            },
            {
              text: "`expect(total([5])).toBe(5)`",
              why: "Harga satu-satunya juga yang terakhir, jadi jumlahnya 0. Yang diminta test-nya 5",
            },
            {
              text: "`expect(total([8, 15])).toBeGreaterThan(0)`",
              why: "Yang diminta angka di atas 0. Jawaban yang salah, yaitu 8, juga di atas 0",
            },
            {
              text: "`expect(total([1, 1, 1])).toBe(3)`",
              why: "Cuma dua dari tiga harga yang dijumlahkan, jadi hasilnya 2. Yang diminta test-nya 3",
            },
          ],
          hint: "Hitung hasil total yang rusak untuk setiap kartu. Apakah itu masih sesuai dengan yang diminta test-nya?",
        },
        {
          title: "Pilih jumlah yang menunjukkan kesalahannya",
          prompt:
            "`toPay` mengembalikan jumlah yang dibayar pelanggan. Member dapat potongan 10 persen, yang lain bayar penuh. Tulis test untuk kedua aturan itu. Pikirkan kesalahan apa yang bisa dibuat orang di sini, dan pilih jumlah bulat yang hasilnya jadi beda karena kesalahan itu",
          copies: [
            "tidak ada yang dapat potongan",
            "semua orang dapat potongan 10 persen",
            "potongan member 10, bukan 10 persen",
          ],
          hints: [
            "Ada dua jenis pelanggan, jadi ada dua hal yang harus dicek",
            "Untuk jumlah berapa potongan 10 sama dengan potongan 10 persen? Test dengan jumlah itu tidak bisa menunjukkan kalau keduanya tertukar",
            "Jangan pakai 100. Harapkan toPay(200, true) jadi 180, dan toPay(200, false) jadi 200",
          ],
        },
        {
          title: "Satu baris terhapus dan 200 test tetap hijau",
          question:
            'Kamu tidak sengaja menghapus satu baris di kode diskon. Semua 200 test tetap lolos. Rekan setimmu bilang: "Bagus, berarti baris itu tidak perlu." Apa jawabanmu, dan apa yang kamu lakukan setelah itu?',
          sample:
            "Test yang hijau tidak menunjukkan bahwa baris itu tidak berguna. Artinya cuma tidak satu pun dari 200 test itu mengecek apa yang dikerjakan baris itu. Aku akan mencari tahu gunanya, lalu menulis test untuk itu. Tanpa baris itu, test barunya harus gagal. Lalu aku kembalikan barisnya, dan test-nya harus lolos. Kalau tidak ada yang tahu gunanya, termasuk orang yang menulisnya, baru kita bicarakan apakah boleh dihapus.",
        },
      ],
    },
    compare: {
      title: "Membandingkan array dan object",
      summary: "Tahu kapan memakai toBe dan kapan memakai toEqual",
      blocks: [
        {
          title: "toBe dan toEqual membandingkan dengan cara yang beda",
          body: "`toBe` mengecek apakah dua nilai benar-benar hal yang sama. Untuk angka dan teks, itu cocok. Tapi kalau kamu menulis `[1, 2]` dua kali, kamu membuat dua array yang terpisah, walaupun isinya sama. Jadi baris pertama di kode ini gagal.\n\n`toEqual` membandingkan isinya. Di array, setiap item dibandingkan, dan di object, setiap field. Object yang ada di dalam array juga ikut dibandingkan, seperti keranjang di baris terakhir: test-nya membuat array baru dengan object baru, dan tetap lolos karena namanya sama-sama tea.\n\nJadi pakai `toBe` untuk angka, teks, `true`, dan `false`, dan pakai `toEqual` untuk array dan object.",
          code: 'expect([1, 2]).toBe([1, 2]) // gagal\nexpect([1, 2]).toEqual([1, 2]) // lolos\n\nconst cart = [{ name: "tea" }]\nexpect(cart).toEqual([{ name: "tea" }])',
        },
        {
          title: "Uji produk mana yang masih ada",
          prompt:
            "`inStock` menerima daftar produk dan mengembalikan nama produk yang masih bisa dibeli, dengan urutan yang sama. Produk dengan stock 0 tidak ikut. Tulis test dengan beberapa produk buatanmu sendiri. Test-mu juga kami jalankan di salinan yang salah: produknya salah, urutannya salah, atau yang keluar bukan nama",
          copies: [
            "hasilnya sama, ditulis dengan loop",
            "produk yang sudah habis juga ada di daftar",
            "yang keluar seluruh produknya, bukan namanya",
            "urutan namanya terbalik",
          ],
          hints: [
            "Hasilnya sebuah array. Mana yang membandingkan isinya, toBe atau toEqual?",
            "Kalau produknya cuma satu, kamu tidak bisa melihat apakah urutannya benar. Dan tanpa produk yang habis, kamu tidak bisa melihat apakah produk itu dibuang",
            "Buat tiga produk, salah satunya dengan stock 0. Panggil inStock dengan produk-produk itu, lalu pakai toEqual dengan nama dua produk yang lain",
          ],
        },
        {
          title: "Uji bahwa keranjang lama tidak berubah",
          prompt:
            "`withItem` menerima keranjang dan sebuah barang. Hasilnya keranjang baru dengan barang itu di akhir. Keranjang yang kamu berikan tidak boleh berubah, karena masih ditampilkan di halaman. Tulis test untuk keduanya: keranjang barunya benar, dan keranjang lamanya masih sama",
          copies: [
            "hasilnya sama, ditulis dengan concat",
            "barangnya juga masuk ke keranjang lama",
            "barangnya ditaruh di depan",
          ],
          hints: [
            "Ada dua hal yang harus dicek: apa yang dikembalikan withItem, dan apa yang terjadi dengan keranjang yang kamu berikan",
            "Untuk melihat keranjang lama setelahnya, kamu butuh variabel. Simpan keranjangnya di const sebelum memanggil withItem",
            'Satu test membandingkan withItem(["tea"], "cake") dengan ["tea", "cake"]. Yang lain menyimpan keranjang di const, memanggil withItem dengan keranjang itu, lalu mengecek bahwa isi const itu masih ["tea"]',
          ],
        },
        {
          title: "Test untuk 0.1 + 0.2",
          question: "Apa yang terjadi waktu test ini dijalankan?",
          options: [
            "Gagal, karena jumlahnya tidak persis `0.3`",
            "Lolos",
            "Kadang gagal, tergantung komputernya",
          ],
          why: "Komputer tidak bisa menyimpan `0.1` dengan persis, jadi jumlahnya `0.30000000000000004`, di komputer mana pun. toBe cuma lolos kalau angkanya persis sama. Untuk hasil pengukuran, kamu bisa memakai `toBeCloseTo(0.3)`, yang membolehkan selisih kecil sekali. Untuk uang, hitung dalam sen bulat: 10 + 20 itu persis 30",
        },
      ],
    },
    errors: {
      title: "Uji bahwa kode berhenti dengan error",
      summary: "Pakai toThrow untuk mengecek bahwa input yang salah ditolak",
      blocks: [
        {
          title: "toThrow mengecek bahwa ada error",
          body: 'Ada kode yang harus berhenti dengan error, misalnya waktu seseorang mengirim keranjang kosong. Ini gampang rusak tanpa ketahuan, karena kodenya jalan terus begitu saja. Jadi ini juga perlu test.\n\n`toThrow` lolos kalau ada error, dan gagal kalau tidak ada. Di kode ini, `expect` tidak menerima hasil sebuah panggilan. Yang diterima adalah function `() => ship([])`, dan `toThrow` sendiri yang memanggil function itu, supaya error-nya bisa ditangkap.\n\nTeks di `toThrow("Empty")` harus menjadi bagian dari pesan error-nya. Tanpa teks, error apa pun dianggap cocok, termasuk yang muncul karena kamu salah ketik di kode. Jadi tambahkan sebagian pesannya.',
          code: '// ship berhenti kalau keranjangnya kosong\ntest("no empty carts", () => {\n  expect(() => ship([]))\n    .toThrow("Empty")\n})',
        },
        {
          title: "Test merah, padahal error-nya benar",
          question:
            "`ship` berhenti dengan error Empty order, dan memang harusnya begitu. Tapi test ini tetap gagal. Kenapa?",
          options: [
            "toThrow tidak menerima teks",
            "Error-nya muncul sebelum expect sempat melakukan apa pun",
            "Test-nya butuh try dan catch",
          ],
          why: "JavaScript menjalankan ship([]) dulu, untuk mendapat nilai bagi expect. Panggilan itu melempar error, dan test-nya langsung berhenti sebelum sampai ke toThrow. Dengan expect(() => ship([])), yang kamu berikan adalah function yang belum jalan. Lalu toThrow memanggilnya dan menangkap error-nya",
        },
        {
          title: "Uji rekening yang uangnya kurang",
          prompt:
            "`withdraw` menerima saldo sebuah rekening dan jumlah yang diambil, lalu mengembalikan sisanya. Kalau jumlahnya lebih dari saldo, function ini berhenti dengan error `Not enough money`. Tulis test untuk keduanya, dan cek juga pesan error-nya",
          copies: [
            "saldonya jadi minus dan tidak ada yang diberi tahu",
            "selalu berhenti, padahal uangnya cukup",
            "pesannya cuma Error 17",
          ],
          hints: [
            "Tulis satu test untuk uang yang cukup, dan satu untuk uang yang kurang",
            "Di test kedua, toThrow sendiri yang harus memanggil function-nya. Dan tanpa teks, toThrow menerima error apa pun",
            'Harapkan withdraw(100, 30) jadi 70. Di test yang lain, pakai expect(() => withdraw(100, 130)).toThrow("Not enough money")',
          ],
        },
        {
          title: "Test dengan try dan catch sendiri",
          question:
            "Ada yang menguji error-nya tanpa `toThrow`, seperti ini. Belakangan ada perubahan yang merusak `withdraw`, dan function itu tidak pernah melempar error lagi. Apa yang terjadi dengan test ini?",
          options: [
            "Gagal, karena tidak ada error yang bisa ditangkap",
            "Lolos, karena expect-nya tidak pernah jalan",
            "Gagal, karena pesannya undefined",
          ],
          why: "Kalau tidak ada error, kode di dalam catch tidak pernah jalan, padahal satu-satunya expect ada di situ. Test yang tidak punya expect yang gagal itu hijau, walaupun tidak ada expect yang jalan. Hal yang sama terjadi dengan expect di dalam loop yang daftarnya kosong. toThrow lebih aman, karena gagal kalau tidak ada error",
        },
      ],
    },
    edges: {
      title: "Uji nilai di batasnya",
      summary: "Pilih beberapa nilai yang menunjukkan kesalahannya",
      blocks: [
        {
          title: "Kesalahan sering ada tepat di batas",
          body: "Kamu tidak bisa menguji semua angka, jadi pilih yang paling mungkin menunjukkan kesalahan. Biasanya itu ada di batas: nilai di mana jawabannya berubah. Kesalahan yang sering terjadi di situ adalah menulis `>` padahal seharusnya `>=`. Keduanya cuma beda di angka batas itu sendiri.\n\nJadi uji nilai yang pas di batas, dan nilai tepat di sebelahnya. Coba juga nol dan satu, karena kode sering lupa dengan daftar kosong.\n\nDi gambar ini, jembatannya membolehkan paling berat 10 ton, dan palangnya itu kode. Truk 3 ton dan 30 ton dapat jawaban yang benar. Cuma truk yang pas 10 ton yang menunjukkan kesalahannya: truk itu boleh lewat, tapi palangnya tetap turun.",
        },
        {
          title: "Temukan kesalahannya dengan satu pesanan",
          question:
            "Harusnya gratis ongkir mulai dari 50, tapi kode ini ada kesalahannya. Kamu boleh mencoba satu pesanan. Total berapa yang menunjukkan kesalahannya?",
          options: ["0", "49", "50", "51"],
          why: "Untuk 50, kode ini menjawab tidak gratis, karena 50 tidak lebih dari 50. Padahal harusnya gratis, jadi di kodenya harus ada >=. Untuk 0, 49, dan 51, jawabannya sama dengan > maupun >=, jadi tidak bisa menunjukkannya. Test dengan 80 dan 20 di pelajaran pertama juga tidak menemukan kesalahan ini",
        },
        {
          title: "Temukan empat kesalahan di harga",
          prompt:
            "`cost` mengembalikan harga sebuah pesanan gelas. Satu gelas harganya 10, jadi nol gelas harganya 0. Pesanan 10 gelas atau lebih dapat potongan 5, satu kali untuk seluruh pesanan. Ada empat salinan, masing-masing dengan kesalahan yang berbeda. Tulis test yang lolos di kode ini dan gagal di keempat salinan itu",
          copies: [
            "pesanan yang pas 10 gelas tidak dapat potongan",
            "9 gelas sudah dapat potongan 5",
            "pesanan tanpa gelas harganya 10",
            "di pesanan besar, setiap gelas tambahan dipotong 5 lagi",
          ],
          hints: [
            "Di berapa gelas harganya berubah? Dan pesanan paling kecil yang bisa dibuat itu berapa?",
            "Uji tepat di tempat harganya berubah, dan satu gelas sebelumnya. Tambahkan test untuk nol gelas, dan satu untuk pesanan yang jauh lebih besar",
            "Harapkan cost(0) jadi 0, cost(9) jadi 90, cost(10) jadi 95, dan cost(20) jadi 195",
          ],
        },
        {
          title: "test.each menjalankan satu test dengan banyak nilai",
          body: 'Kalau kamu menguji beberapa nilai, test-nya sering cuma beda angkanya. Dengan `test.each` kamu tidak perlu menyalinnya. Kamu memberi daftar berisi beberapa baris, dan test-nya dijalankan satu kali untuk setiap baris.\n\nDi kode ini ada dua baris, jadi ada dua test. Nilai di sebuah baris masuk ke function sesuai urutannya: di test pertama `total` itu 49 dan `pays` itu 5, dan di test kedua 50 dan 0.\n\nDi namanya, setiap `%i` diganti dengan angka berikutnya dari baris itu. Jadi test pertama namanya "49 pays 5". Kalau ada test yang gagal, namanya memberi tahu baris yang mana.',
          code: 'test.each([\n  [49, 5],\n  [50, 0],\n])("%i pays %i", (total, pays) => {\n  expect(shipping(total)).toBe(pays)\n})\n\n// Dua test: 49 pays 5, dan 50 pays 0',
        },
        {
          title: "Hitung jumlah halaman toko",
          prompt:
            "Sebuah toko menampilkan 10 produk per halaman. `pages` mengembalikan berapa halaman yang dibutuhkan untuk semua produknya. Halaman terakhir boleh berisi kurang dari 10 produk, dan toko kosong butuh 0 halaman. `Math.ceil` membulatkan ke atas. Tulis test yang menemukan kesalahan di setiap salinan yang rusak. Boleh pakai `test.each`, boleh juga beberapa test terpisah",
          copies: [
            "hasilnya sama, dihitung halaman demi halaman",
            "10 produk butuh 2 halaman",
            "produk ke-11 tidak ada di halaman mana pun",
            "toko kosong punya satu halaman tanpa isi",
            "toko dengan kurang dari 10 produk tidak punya halaman",
          ],
          hints: [
            "Di berapa produk tokonya butuh satu halaman lagi? Uji angka di kedua sisinya",
            "Coba tanpa produk, beberapa produk, pas satu halaman penuh, dan satu produk lebih dari itu",
            "Harapkan 0 produk butuh 0 halaman, 1 butuh 1, 10 butuh 1, dan 11 butuh 2",
          ],
        },
        {
          title: "Satu test untuk halaman pencarian baru",
          question:
            "Rekan setimmu membuat halaman pencarian yang menampilkan hasil pertama dengan tulisan besar. Kamu boleh menulis satu test. Mana yang paling mungkin menemukan kesalahan?",
          options: [
            "Mencari tea, yang menemukan tiga produk",
            "Pencarian yang sama dua kali berturut-turut",
            "Pencarian yang tidak menemukan apa-apa",
          ],
          why: "Waktu membuat halamannya, rekanmu sudah berkali-kali mencoba pencarian biasa, jadi itu pasti jalan. Tapi kalau tidak ada yang ketemu, hasil pertamanya juga tidak ada. Kode yang tetap menampilkannya akan rusak, dan ini gampang terlupa",
        },
      ],
    },
    covered: {
      title: "Apa arti code coverage",
      summary:
        "Lihat apa yang ditunjukkan laporan coverage, dan apa yang tidak bisa",
      blocks: [
        {
          title: "Coverage menghitung baris yang jalan",
          body: "Code coverage adalah bagian kodemu yang jalan selama test. Tabel ini menunjukkan sebuah laporan coverage. Di `refund.js`, baris 8 sampai 21 tidak pernah jalan. Jadi tidak ada test yang mencoba bagian itu, dan itu berguna untuk diketahui.\n\nTapi 100% tidak berarti semuanya sudah dicek. Sebuah baris dihitung begitu jalan, walaupun tidak ada `expect` yang melihat hasilnya.\n\nDi gambar ini, setiap papan itu satu baris kode. Pengawasnya menyeberangi jembatan dengan mata tertutup, seperti test tanpa `expect`. Semua papan sudah diinjak, jadi laporannya 100%. Retakannya baru ketemu waktu dia melihat.",
          table: {
            caption: "Bagian dari tiap file yang jalan selama test",
            head: ["File", "Baris yang jalan", "Baris yang tidak pernah jalan"],
            rows: [
              ["shipping.js", "100%", "tidak ada"],
              ["refund.js", "40%", "8 sampai 21"],
            ],
          },
        },
        {
          title: "Coverage 100% untuk membagi tagihan",
          question:
            "`share` membagi tagihan di antara beberapa teman. Test-nya lolos, dan laporan coverage-nya 100%. Masih mungkinkah ada kesalahan?",
          options: [
            "Ya, dengan 0 orang masing-masing bayar Infinity",
            "Tidak, dengan 100% semua kemungkinan sudah diuji",
            "Tidak, karena kalau ada pasti test-nya gagal",
          ],
          why: "Isi share cuma satu baris, dan panggilan share(90, 3) sudah menjalankannya. Itu cukup untuk 100%. Laporannya menghitung baris mana yang jalan, dan tidak memberi tahu apa-apa soal nilai yang belum kamu coba. Dengan 0 orang, 90 / 0 hasilnya Infinity di JavaScript, dan tidak ada test yang melihatnya",
        },
        {
          title: "Tambahkan pengecekan yang belum ada",
          prompt:
            "`withCode` mengembalikan harga pesanan dengan kode diskon. Kode `TEA10` memotong 10, kode lain tidak mengubah apa-apa, dan tidak ada yang bayar kurang dari 0. Test yang sudah ada menjalankan semua baris, jadi coverage-nya 100%, tapi tidak punya `expect`. Tambahkan test yang mengecek ketiga aturan itu",
          copies: [
            "TEA10 tidak memotong apa-apa",
            "kode apa pun memotong 10",
            "dengan TEA10, harga pesanan murah jadi minus",
          ],
          hints: [
            "Di soal ada tiga aturan. Test mana yang mengecek masing-masing aturan itu?",
            "Coba kode yang benar, kode yang salah, dan total yang lebih kecil dari potongannya",
            'Harapkan withCode(50, "TEA10") jadi 40, withCode(50, "CAKE") jadi 50, dan withCode(5, "TEA10") jadi 0',
          ],
        },
        {
          title: "Apa yang terlihat di laporan coverage?",
          question: "Masalah mana yang bisa kamu lihat di laporan coverage?",
          groups: ["Ada di laporan", "Tidak ada di situ"],
          items: [
            {
              text: "Sebuah file punya test, tapi baris untuk pengembalian uang tidak pernah jalan",
              why: "Baris yang tidak pernah jalan memang yang dihitung coverage",
            },
            {
              text: "Sebuah test memanggil `total`, dan hasilnya tidak dibandingkan dengan apa pun",
              why: "Barisnya memang jalan, jadi ikut dihitung. Ada atau tidaknya expect yang melihat hasilnya tidak mengubah hitungan itu",
            },
            {
              text: "Tokonya menjanjikan bungkus kado, dan belum ada yang menulis kodenya",
              why: "Coverage menghitung baris kode. Kode yang belum ada tidak punya baris untuk dihitung",
            },
            {
              text: "Tidak ada test yang pernah sampai ke kode di dalam `catch`",
              why: "Di semua test tidak pernah ada error, jadi baris itu tidak pernah jalan",
            },
            {
              text: "Sebuah `if` memakai `>` padahal harusnya `>=`, dan test-nya sudah menjalankan kedua cabangnya",
              why: "Semua baris jalan, jadi hitungannya 100%. Yang belum pernah dicoba cuma nilai yang pas di batas",
            },
          ],
          hint: "Coverage cuma tahu baris mana yang jalan. Apakah itu cukup untuk menemukan masalah ini?",
        },
        {
          title: "Aturan yang meminta coverage 100%",
          question:
            "Timmu dapat aturan baru: kode dengan coverage di bawah 100% tidak boleh di-merge. Kata bosmu, itu berarti tidak akan ada bug lagi. Apa yang akan dilakukan orang untuk mencapai angka itu, dan apa usulmu sebagai gantinya?",
          sample:
            "Orang akan menulis test yang memanggil semuanya dan tidak mengecek apa-apa, karena itu cara tercepat ke 100%. Angkanya naik, tapi test-nya tidak menemukan lebih banyak kesalahan. Aku tetap akan memakai laporannya, untuk mencari kode penting yang tidak dijalankan test mana pun, seperti pembayaran atau pengembalian uang. Dan untuk kode yang paling penting, aku akan bertanya: kalau baris ini kurusak, adakah test yang gagal? Itu lebih banyak memberi tahu soal test kita daripada persentase.",
        },
      ],
    },
    behavior: {
      title: "Uji apa yang dikerjakan kode, bukan caranya",
      summary: "Tulis test yang tetap benar setelah kodenya ditulis ulang",
      blocks: [
        {
          title: "Cek hasilnya, bukan bagian dalamnya",
          body: "Suatu saat ada yang menulis ulang kodemu supaya lebih rapi atau lebih cepat, sementara yang dikerjakannya tetap sama. Itu namanya refactoring. Test-mu harus bisa memberi tahu apakah semuanya masih benar. Itu cuma bisa kalau yang dicek adalah apa yang masuk dan apa yang keluar.\n\nDi kode ini, `cart.items` adalah cara keranjang ini menyimpan barangnya. Keranjang yang ditulis ulang mungkin menyimpannya dengan cara lain, dan `expect` pertama gagal padahal tidak ada yang salah. `cart.total()` adalah yang dipakai orang, jadi `expect` kedua tetap benar.\n\nDi gambar ini, truknya mengecek apakah jembatannya bisa dilewati, dan orang itu menghitung papan. Jembatan baja yang baru tidak punya papan, jadi pengecekannya gagal, padahal jembatannya baik-baik saja.",
          code: 'cart.add("tea", 8)\n\n// Melihat bagian dalamnya\nexpect(cart.items.length).toBe(1)\n\n// Melihat hasilnya\nexpect(cart.total()).toBe(8)',
        },
        {
          title: "Uji keranjang yang akan ditulis ulang",
          prompt:
            "`makeCart` membuat keranjang kosong. `add` memasukkan barang, dan barang yang sama boleh masuk dua kali. `total` mengembalikan jumlah semua harganya. Setiap pelanggan dapat keranjang sendiri, jadi isi satu keranjang tidak pernah muncul di keranjang lain. Minggu depan ada yang menulis ulang kode ini, dan `items` mungkin sudah tidak ada. Tulis test yang tetap benar setelah itu, dan yang gagal kalau totalnya salah",
          copies: [
            "ditulis ulang, yang disimpan cuma jumlahnya",
            "ditulis ulang, menghitungnya dengan Map",
            "dua teh dihitung sebagai satu",
            "yang dihitung cuma barang yang terakhir dimasukkan",
            "barang pelanggan lain ikut masuk ke keranjang",
          ],
          hints: [
            "Apa yang dilakukan orang dengan keranjangnya, dan apa yang mau mereka tahu?",
            "Pakai add dan total saja. Masukkan beberapa barang, dan salah satunya dua kali. Lalu bagaimana kamu bisa tahu kalau dua keranjang berbagi sesuatu?",
            "Di satu test, masukkan tea, tea, dan cake, lalu harapkan totalnya sama dengan jumlah ketiga harganya. Di test lain, isi satu keranjang, lalu harapkan total keranjang yang baru itu 0",
          ],
        },
        {
          title: "14 test gagal setelah ditulis ulang",
          question:
            "Kamu menulis ulang isi sebuah file, dan 14 test gagal. Kamu baca semuanya, dan ternyata bagi pengguna tidak ada yang berubah. Apa yang dicek test-test itu?",
          options: [
            "Yang dilihat pengguna, jadi pasti ada yang rusak di aplikasinya",
            "Cara kodenya dibuat, bukan apa yang dikerjakannya",
            "Terlalu sedikit, karena test yang lengkap pasti tetap lolos",
          ],
          why: "Pengguna tidak melihat perbedaan apa pun, jadi yang dikerjakan kodenya masih sama. Yang berubah cuma cara membuatnya, dan itulah yang dilihat test-test ini. Kalau test sering gagal padahal tidak ada yang salah, lama-lama tidak ada yang membacanya lagi. Jadi ganti test seperti itu dengan test yang mengecek hasilnya",
        },
        {
          title: "Test mana yang aman setelah pencariannya dipercepat?",
          question:
            "Ada yang menulis ulang `search` supaya lebih cepat menemukan produk. Bagi pengguna tidak ada yang berubah. Apa yang bisa terjadi dengan tiap test ini?",
          groups: ["Tetap lolos", "Bisa gagal"],
          items: [
            {
              text: "Mencari tea menghasilkan iced tea dan teapot",
              why: "Untuk menemukan produk itulah orang memakai search, dan itu tidak berubah",
            },
            {
              text: "`search` memanggil `filter` tepat satu kali",
              why: "filter cuma salah satu cara membuatnya. Kode yang lebih cepat mungkin tidak memakai filter sama sekali",
            },
            {
              text: "Mencari kata yang tidak ada di produk mana pun menghasilkan daftar kosong",
              why: "Halaman yang menampilkan hasilnya butuh daftar kosong itu, bagaimana pun pencariannya dibuat",
            },
            {
              text: "Setelah mencari, ada satu isi di array `search.notes`",
              why: "Array itu dipakai search untuk dirinya sendiri. Kode yang baru mungkin menyimpan catatannya di tempat lain, atau tidak menyimpannya",
            },
            {
              text: "Produk termurah muncul paling awal, dan itu tertulis di halamannya",
              why: "Urutan ini dijanjikan halamannya ke pengguna, jadi termasuk hasilnya",
            },
          ],
          hint: "Bayangkan orang yang memakai search tapi tidak pernah membuka file-nya. Apakah dia akan sadar kalau ini berbeda?",
        },
        {
          title: "Uji teks yang sering berubah",
          prompt:
            "`receipt` mengembalikan teks sebuah struk. Tim marketing mengganti kata-katanya tiap minggu, tapi nama dan jumlahnya harus selalu ada. Tulis test yang cuma mengecek dua hal itu, supaya tetap lolos dengan kata-kata lain. `toContain` mengecek apakah sebuah teks ada di dalam teks lain",
          copies: [
            "kata-katanya lebih ramah",
            "jumlahnya ditulis duluan",
            "jumlahnya tidak ada di struk",
            "tertulis undefined di tempat namanya",
          ],
          hints: [
            "Kalau kamu membandingkan seluruh teksnya, test-mu gagal begitu tim marketing mengganti satu kata",
            "Ada dua hal yang harus ada di teks itu, jadi cek satu per satu",
            'Simpan receipt("Ana", 40) di const. Lalu pakai toContain dua kali, sekali dengan "Ana" dan sekali dengan "40"',
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Bug diskon",
      summary:
        "Tangkap dua bug dengan test, perbaiki, dan pastikan tidak muncul lagi",
      blocks: [
        {
          title: "Dua pelanggan dapat harga yang salah",
          body: "Toko Ana punya dua aturan harga. Pesanan 100 atau lebih dapat potongan 10. Setelah itu, kartu hadiah memotong sebanyak isinya, tapi tidak ada yang bayar kurang dari 0.\n\nKemarin ada dua pelanggan yang mengeluh. Yang satu pesanannya pas 100 dan membayar harga penuh. Yang lain pesanannya 5 dengan kartu hadiah 20, dan tokonya jadi berutang 15.\n\nDi checkpoint ini, pertama kamu menulis test yang menunjukkan kedua bug itu. Lalu kamu memperbaiki kodenya. Setelah itu kamu menulis test untuk semua aturannya, karena bulan depan kode ini akan ditulis ulang. Terakhir, kamu menjelaskan ke Ana kenapa ini bisa terjadi.",
        },
        {
          title: "Tulis test untuk tiap keluhan",
          prompt:
            "`toPay` menerima total pesanan dan isi kartu hadiahnya. Jadi `toPay(80, 0)` itu pesanan 80 tanpa kartu. Jangan perbaiki kodenya dulu. Tulis satu test untuk masing-masing keluhan, dengan harga yang seharusnya dibayar pelanggan itu. Sekarang kedua test harus gagal, dan nanti lolos kalau kodenya sudah benar",
          copies: [
            "kedua bug sudah diperbaiki",
            "cuma kartu hadiahnya yang diperbaiki",
            "cuma pesanan 100 yang diperbaiki",
          ],
          hints: [
            "Baca lagi kedua keluhannya. Berapa pesanannya, berapa isi kartunya, dan berapa yang seharusnya dibayar?",
            "Tulis satu test untuk tiap keluhan. Untuk pelanggan tanpa kartu hadiah, isi kartunya 0",
            "Harapkan toPay(100, 0) jadi 90, dan toPay(5, 20) jadi 0",
          ],
        },
        {
          title: "Perbaiki harganya",
          prompt:
            "Sekarang tulis `toPay` di pay.js, supaya semua test lolos. Pesanan 100 atau lebih dapat potongan 10. Setelah itu dipotong isi kartu hadiahnya, dan tidak ada yang bayar kurang dari 0. Kami juga mencoba pesanan dan kartu yang lain",
          cases: [
            "pesanannya di bawah 100",
            "pelanggan punya pesanan besar dan kartu hadiah",
          ],
          hints: [
            "Ada tiga aturan yang berurutan. Apakah berpengaruh mana yang duluan?",
            "Cek 100 dengan totalnya, sebelum dipotong kartu hadiah. Di akhir, pastikan hasilnya tidak di bawah 0. Dan apakah file test-nya bisa meng-import function-mu?",
            "Export toPay. Kurangi 10 kalau total >= 100, lalu kurangi isi kartunya, dan return 0 kalau hasilnya akan di bawah 0",
          ],
        },
        {
          title: "Lindungi setiap aturan dengan test",
          prompt:
            "Ada satu aturan baru: kalau isi kartu hadiahnya kurang dari 0, `toPay` berhenti dengan error `Broken card`. Bulan depan ada yang menulis ulang `toPay`. Tulis test untuk setiap aturan, supaya ketahuan kalau ada yang rusak. Test-mu kami jalankan di beberapa salinan yang salah, dan dua bug yang lama ada di antaranya",
          copies: [
            "ditulis ulang dengan lebih sedikit baris, dan tetap benar",
            "pesanan yang pas 100 bayar harga penuh",
            "dengan kartu hadiah yang besar, tokonya harus membayar pelanggan",
            "pesanan 99 juga dapat potongan 10",
            "pesanan besar dapat potongan 10 persen, bukan 10",
            "dengan kartu hadiah, pesanan sedikit di atas 100 tidak dapat potongan 10",
            "kartu dengan isi -5 membuat pesanannya lebih mahal",
          ],
          hints: [
            "Untuk setiap aturan, pikirkan pesanan yang harganya salah kalau aturan itu tidak ada. Pesanan mana yang pas di batas, dan mana yang butuh dua aturan sekaligus?",
            "Coba yang pas 100 dan sedikit di bawahnya. Coba pesanan yang hasilnya beda antara potongan 10 dan 10 persen. Lalu kartu yang membuat pesanan besar jadi di bawah 100, kartu yang lebih besar dari pesanannya, dan kartu yang isinya di bawah 0",
            'Coba 99, 100, dan 200 tanpa kartu, 105 dengan kartu 10, dan 5 dengan kartu 20. Lalu pakai expect(() => toPay(50, -5)).toThrow("Broken card")',
          ],
        },
        {
          title: "Jelaskan bug-nya ke Ana",
          question:
            'Kata Ana: "Laporannya bilang coverage 100% dan semua test hijau. Tapi dua pelanggan tetap dapat harga yang salah. Kok bisa? Dan apa yang terjadi kalau salah satu bug ini muncul lagi?" Apa jawabanmu?',
          sample:
            "Laporannya cuma menghitung baris mana yang jalan. Semuanya memang jalan, tapi tidak ada test yang mencoba pesanan yang pas 100, atau kartu hadiah yang lebih besar dari pesanannya. Jadi tidak ada yang melihat harga yang salah itu. Sekarang masing-masing sudah ada test-nya. Aku sudah melihat keduanya gagal dengan kode lama dan lolos dengan kode baru, jadi aku tahu test itu benar-benar mengecek bug ini. Test-nya jalan setelah setiap perubahan. Kalau salah satu bug muncul lagi, ada test yang gagal sebelum pelanggan mengalaminya.",
        },
      ],
    },
    ...intermediate,
  },
}
