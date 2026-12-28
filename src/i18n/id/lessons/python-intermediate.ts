import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/python-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["python"]["lessons"],
  Slug
> = {
  "list-in-one-line": {
    title: "List comprehension",
    summary: "Membuat list baru dari list lama, dalam satu baris",
    blocks: [
      {
        title: "List comprehension membuat list dalam satu baris",
        body: "Kamu sering membuat list baru dari list lama. Mulainya dari list kosong, lalu list lama ditelusuri dengan loop, dan di setiap putaran satu nilai baru ditambahkan dengan append. Python punya cara yang lebih singkat, namanya list comprehension.\n\nSemuanya ditulis di dalam kurung siku. `price * 2` ditulis duluan: itu nilai yang masuk ke list baru. Setelah itu loop-nya, `for price in prices`. Jadi 3, 8, dan 5 menjadi 6, 16, dan 10. List lamanya tidak berubah.\n\nDengan `if` di ujung, cuma sebagian isinya yang masuk ke list baru. `cheap` berisi harga yang memenuhi `p < 6`, jadi 8 tidak ikut.",
        code: "prices = [3, 8, 5]\n\n# cara panjang\ndoubled = []\nfor price in prices:\n    doubled.append(price * 2)\n\n# sama saja, dalam satu baris\ndoubled = [price * 2 for price in prices]\nprint(doubled) # [6, 16, 10]\n\ncheap = [p for p in prices if p < 6]\nprint(cheap) # [3, 5]",
      },
      {
        title: "Buat tanda nama untuk setiap tamu",
        prompt:
          "Setiap tamu dapat tanda nama berisi sapaan, seperti `Hi Ana`. Buat list `badges` dari nama-nama di `guests`, dengan urutan yang sama. Pakai list comprehension",
        needs:
          "Isi list-nya sudah benar. Sekarang tulis dalam satu baris, dengan loop di dalam kurung siku",
        cases: ["yang datang cuma Dodi"],
        hints: [
          "Untuk setiap nama di list lama, ada satu teks yang masuk ke list baru",
          "Di dalam kurung siku, tulis dulu nilai yang masuk ke list baru, lalu loop-nya",
          "Isi badges dengan sepasang kurung siku. Di dalamnya ada f-string dengan Hi dan namanya, lalu for name in guests",
        ],
      },
      {
        title: "Perbandingan di depan",
        question:
          "Di sini perbandingannya ditulis sebelum `for`. Apa yang dicetak kode ini?",
        options: ["[4, 19]", "[True, True, False]", "[False, False, True]"],
        why: "Yang ditulis sebelum `for` itulah yang masuk ke list baru. Di sini itu hasil dari `age > 3`, jadi kamu mendapat `True` untuk 4, `True` untuk 19, dan `False` untuk 2. Kalau yang kamu mau umurnya, tulis `[age for age in ages if age > 3]`",
      },
      {
        title: "Simpan lari yang jauh, dalam meter",
        prompt:
          "`runs` berisi jarak setiap lari dalam kilometer. Buat list `far` yang isinya cuma lari lebih dari 5 kilometer, dan ubah jaraknya jadi meter. Tulis sebagai satu list comprehension",
        cases: [
          "tidak ada lari yang lebih dari 5 kilometer",
          "lari pertama yang paling jauh",
        ],
        hints: [
          "Ada dua hal yang harus terjadi: sebagian lari tidak ikut, dan sisanya diubah jadi meter",
          "Nilai untuk list baru ditulis sebelum for, dan syaratnya setelah if di ujung. Di syarat itu, run masih dalam kilometer",
          "Di dalam kurung siku ada run * 1000, lalu for run in runs, lalu if dengan run > 5",
        ],
      },
      {
        title: "Pilih comprehension atau loop",
        question: "Cara menulis mana yang cocok untuk setiap tugas ini?",
        groups: ["Comprehension", "Loop biasa"],
        items: [
          {
            text: "Mencetak sapaan untuk tiap tamu",
            why: "Kamu cuma mau sesuatu tampil di layar. List baru tidak dibutuhkan, dan isinya cuma akan penuh None",
          },
          {
            text: "Mengambil alamat email setiap user, dari list berisi dictionary",
            why: "Setiap user memberi satu nilai, dan semua nilai itu bersama-sama jadi list baru yang kamu mau",
          },
          {
            text: "Mencoba password satu per satu, dan berhenti di yang pertama cocok",
            why: "Kamu harus berhenti di tengah. Cara satu baris selalu menelusuri seluruh list",
          },
          {
            text: "Menyimpan nama yang lebih dari lima huruf saja",
            why: "Kamu mau list baru dengan sebagian nilai lama, dan satu syarat menentukan yang mana",
          },
          {
            text: "Menghitung saldo rekening setelah setiap pembayaran, sampai seratus pembayaran",
            why: "Setiap saldo baru bergantung pada saldo sebelumnya, jadi setiap putaran butuh hasil dari putaran yang tadi",
          },
        ],
        hint: "Apakah kamu mau list baru, dengan setiap nilainya berasal dari satu isi saja, tanpa melihat isi yang lain?",
      },
    ],
  },
  "two-at-once": {
    title: "Tuple dan pasangan nilai",
    summary:
      "Memberi nama ke dua nilai sekaligus, dan mengembalikan dua nilai dari function",
    blocks: [
      {
        title: "Unpacking memberi nama ke setiap nilai di tuple",
        body: "Tuple adalah beberapa nilai yang jadi satu, dipisahkan koma, misalnya `(3, 7)`. Mirip list, tapi isinya tidak bisa diubah setelah dibuat.\n\n`row, seat = spot` memberi nama ke setiap nilai di tuple itu: `row` isinya 3 dan `seat` isinya 7. Ini namanya unpacking, dan jumlah namanya harus sama dengan jumlah nilainya.\n\nLoop `for` juga bisa melakukan unpacking. `stock.items()` memberi key dan nilai dari setiap data di dictionary, jadi setiap putaran punya `name` dan `left`. `zip(names, ages)` menelusuri dua list bersamaan: pertama kedua nilai pertama, lalu kedua nilai kedua. Jadi Ana berpasangan dengan 31, dan Budi dengan 28.",
        code: 'spot = (3, 7)\nrow, seat = spot\nprint(seat) # 7\n\nstock = {"tea": 4, "milk": 0}\nfor name, left in stock.items():\n    print(name, left) # tea 4, lalu milk 0\n\nnames = ["Ana", "Budi"]\nages = [31, 28]\nfor name, age in zip(names, ages):\n    print(name, age) # Ana 31, lalu Budi 28',
      },
      {
        title: "Cari barang yang hampir habis",
        prompt:
          "`stock` berisi sisa setiap barang. Cetak nama setiap barang yang sisanya kurang dari 3, masing-masing di barisnya sendiri. Pas 3 masih cukup",
        cases: ["semua barang sisanya pas 3", "cuma gelas yang hampir habis"],
        hints: [
          "Kamu butuh angkanya untuk syarat, dan namanya untuk dicetak",
          "Di bacaan tadi, .items() memberi key dan nilainya sekaligus ke loop. for-nya punya nama untuk masing-masing",
          "Buat loop dengan for name, left in stock.items(). Kalau left kurang dari 3, cetak name",
        ],
      },
      {
        title: "Bandingkan tebakan dengan harga asli",
        prompt:
          "Tebakan pertama berpasangan dengan harga asli pertama, tebakan kedua dengan harga kedua, dan seterusnya. Buat list `misses` yang berisi selisih setiap pasangan: tebakan dikurangi harga asli",
        cases: ["satu tebakan tepat"],
        hints: [
          "Kamu butuh tebakan pertama dengan harga pertama, lalu tebakan kedua dengan harga kedua",
          "zip memberimu pasangan itu. Setiap pasangan bisa diberi dua nama, juga di dalam list comprehension",
          "Di dalam kurung siku ada g - r, lalu for g, r in zip dengan kedua list itu",
        ],
      },
      {
        title: "Pakai zip untuk list yang panjangnya beda",
        question:
          "`names` punya tiga nilai dan `ages` cuma dua. Loop-nya berputar berapa kali?",
        options: [
          "Tidak sama sekali, ini error",
          "Tiga kali, dan umur Citra jadi None",
          "Dua kali, dan Citra tidak ikut",
        ],
        why: "`zip` berhenti kalau list yang paling pendek sudah habis. Setelah dua putaran tidak ada umur lagi, jadi Citra tidak pernah muncul, dan tidak ada peringatan. Kalau panjang kedua list harusnya sama, tulis `zip(names, ages, strict=True)`. Dengan itu, panjang yang berbeda jadi error",
      },
      {
        title: "Kembalikan harga terendah dan tertinggi",
        prompt:
          "`min` memberi nilai terkecil di sebuah list, dan `max` yang terbesar. Tulis isi `ends`. Function ini menerima list harga, lalu mengembalikan yang terendah dan yang tertinggi, dengan urutan itu",
        cases: ["harganya cuma satu"],
        hints: [
          "Baris yang memanggil ends memberi dua nama ke hasilnya. Jadi hasilnya harus berisi berapa nilai?",
          "Function berhenti di return pertama, jadi kedua nilai harus ditulis setelah return yang sama",
          "Tulis return, lalu harga terkecil, koma, dan harga terbesar",
        ],
      },
    ],
  },
  "named-arguments": {
    title: "Keyword argument dan nilai bawaan",
    summary:
      "Memberi nama ke nilai saat memanggil function, dan tidak menulis nilai yang tetap sama",
    blocks: [
      {
        title: "Sebut nama parameter untuk sebuah nilai",
        body: 'Nilai yang kamu berikan ke function disebut argument. Di `book("Ana", 2, True)`, tidak kelihatan `True` itu untuk apa. Kamu bisa menulis nama parameternya juga, `window=True`, dan ini disebut keyword argument. Letaknya setelah nilai yang tanpa nama, dan urutannya bebas.\n\nDi baris `def`, parameter bisa diberi nilai bawaan (default), yaitu nilai yang dipakai kalau tidak diisi saat memanggil. Di kode di bawah, `people` itu 2 dan `window` itu `False`, kecuali kamu mengisinya. Jadi `book("Ana")` mencetak `Ana 2 False`.\n\n`book("Citra", window=True)` cuma mengubah jendelanya. Alat machine learning sering punya puluhan pengaturan, dan di sana kamu cuma menulis yang mau diubah.',
      },
      {
        title: "Isi nilai bawaan untuk pesanan kopi",
        prompt:
          "Tulis baris pertama function `coffee`. Parameternya `size`, `shots`, dan `sugar`. Kebanyakan orang mau 1 shot tanpa gula, jadi itu yang mereka dapat kalau tidak menyebut apa-apa. Ukurannya harus selalu diisi",
        cases: ["ada yang menyebut nama ketiganya dengan urutan lain"],
        hints: [
          "Lihat ketiga panggilannya. Parameter mana yang selalu diisi?",
          "Nilai bawaan ditulis di baris def, dengan tanda sama dengan tepat setelah nama parameternya",
          "Mulai dengan def coffee(size, lalu beri shots nilai bawaan 1 dan sugar nilai bawaan False. Barisnya diakhiri titik dua",
        ],
      },
      {
        title: "Ubah satu pengaturan saja",
        prompt:
          "Panggil `send` dengan teks `Server is down`, dan tandai sebagai mendesak. Biarkan pengaturan lain memakai nilai bawaannya, dan tulis panggilannya supaya pembaca tahu apa yang kamu nyalakan",
        needs:
          "Ini jalan, tapi pembaca tidak tahu True itu untuk apa. Tulis juga nama pengaturannya, dan jangan tulis pengaturan yang tidak berubah",
        hints: [
          "Lihat baris def-nya. Parameter mana yang nilai bawaannya sudah sesuai?",
          "Tanpa nama, nilai keduamu akan masuk ke parameter to. Jadi bagaimana cara menyebut parameter yang kamu maksud?",
          "Panggil send dengan teksnya, lalu koma, lalu urgent dengan nilai True",
        ],
      },
      {
        title: "Cari panggilan yang error",
        question: "Panggilan mana yang menghasilkan error?",
        options: [
          'trip("Solo", hotel=True)',
          'trip(days=2, city="Solo")',
          'trip(days=5, "Solo")',
        ],
        why: 'Nilai tanpa nama dimasukkan Python ke parameternya dari kiri ke kanan, jadi harus ditulis duluan. Di `trip(days=5, "Solo")` nilai tanpa nama ada setelah nilai yang punya nama, dan itu tidak boleh. Di panggilan kedua semua nilainya punya nama, jadi urutannya bebas',
      },
      {
        title: "Baca sebaris kode machine learning",
        question:
          "Baris ini membuat sebuah model machine learning. Alatnya punya lebih dari sepuluh pengaturan, dan cuma dua yang ditulis di sini. Apa artinya?",
        options: [
          "Kebanyakan pengaturannya belum diisi, jadi belum bisa jalan",
          "Semua pengaturan lain memakai nilai bawaannya",
          "max_depth harus ditulis pertama, karena paling penting",
        ],
        why: "Semua pengaturan alat ini punya nilai bawaan, jadi yang tertulis cuma yang sengaja dipilih orang. Programnya tetap jalan tanpa yang lain. Dan karena kedua nilainya punya nama, tidak masalah mana yang ditulis duluan",
      },
    ],
  },
  "two-tags": {
    title: "Dua variabel untuk satu list",
    summary:
      "Mencari tahu kenapa sebuah list bisa berubah padahal tidak kamu sentuh",
    blocks: [
      {
        title: "b = a tidak menyalin list",
        body: "Variabel adalah nama untuk sebuah nilai. Waktu kamu menulis `b = a`, Python tidak menyalin list-nya. List yang sama cuma mendapat nama kedua. Jadi kalau kamu menambahkan 3 lewat `b`, angka itu juga kelihatan lewat `a`, karena list-nya cuma satu.\n\nKalau kamu mau list kedua, tulis `a.copy()`. Itu membuat list baru dengan isi yang sama. Di kode di bawah, `c` mendapat angka 4, dan `a` tidak berubah.\n\nDi gambar ini, sarangnya adalah list, telurnya adalah isinya, dan labelnya adalah variabel.\n\nDengan angka dan teks, ini tidak terasa, karena keduanya tidak bisa diubah. Kamu cuma bisa memberi variabelnya nilai lain.",
      },
      {
        title: "Buat menu baru dari menu lama",
        prompt:
          "Menu besok sama dengan menu hari ini, ditambah `soup` di akhir. Buat list `tomorrow`. List `today` tidak boleh berubah",
        cases: ["hari ini cuma ada mi"],
        hints: [
          "Kalau today ikut berubah, berarti kedua variabel itu nama untuk list yang sama",
          "Menu besok butuh list sendiri dulu. Cara membuatnya ada di bacaan tadi",
          "Isi tomorrow dengan salinan dari today. append tidak mengembalikan apa-apa, jadi tambahkan supnya di baris sendiri",
        ],
      },
      {
        title: "Diubah atau diganti",
        prompt:
          "`b = a` memberi satu nilai dua nama. `+` di antara dua list membuat list baru dengan isi keduanya. Isi nilainya untuk melihat kapan kedua nama ikut berubah",
        asks: [
          "`b + 1` membuat angka baru, dan cuma nama `b` yang pindah ke situ. `a` tetap di angka yang lama",
          "`append` mengubah list-nya sendiri. `first` dan `second` adalah dua nama untuk list yang sama",
          "`+` membuat list baru, dan cuma nama `second` yang pindah ke situ. List yang lama tidak berubah di baris ini",
        ],
      },
      {
        title: "List sebagai nilai bawaan dipakai semua panggilan",
        body: "Python membuat nilai bawaan satu kali, waktu membaca baris `def`. Nilai itu tidak dibuat lagi untuk setiap panggilan. Untuk angka itu tidak masalah, tapi list bisa berubah.\n\nDi kode di bawah, `notes=[]` membuat satu list, dan setiap panggilan yang tidak memberi list memakai list itu. Panggilan pertama menambahkan `call Ana`. Panggilan kedua menambahkan `buy tea` ke list yang sama, jadi yang dikembalikan dua catatan.\n\nSolusi yang biasa dipakai: nilai bawaannya `None`. Lalu function-nya sendiri yang membuat list baru, setiap kali tidak diberi list. Untuk mengeceknya, tulis `is None`. Misalnya, `notes is None` hasilnya `True` kalau tidak ada list yang diberikan.",
        code: "# salah: satu list untuk semua panggilan\ndef note(text, notes=[]):\n    notes.append(text)\n    return notes\n\nprint(note(\"call Ana\")) # ['call Ana']\nprint(note(\"buy tea\")) # ['call Ana', 'buy tea']",
      },
      {
        title: "Beri setiap pelanggan keranjang kosong",
        prompt:
          "`add` memasukkan barang ke keranjang, lalu mengembalikan keranjangnya. Kalau panggilannya tidak memberi `cart`, pelanggan itu harus mendapat keranjang baru yang kosong. Kalau diberi, keranjang itulah yang dipakai, juga kalau masih kosong. Tulis baris yang kurang",
        cases: ["panggilannya memberi keranjang kosong"],
        hints: [
          "Ada panggilan yang memberi keranjang dan ada yang tidak. Untuk yang mana kamu harus membuat list baru?",
          "Apa isi cart kalau tidak diberikan saat memanggil? Cek persis nilai itu, karena keranjang kosong juga keranjang",
          "Tulis if yang mengecek apakah cart itu None. Di dalamnya, isi cart dengan list kosong yang baru",
        ],
      },
    ],
  },
  "read-a-file": {
    title: "Membaca file CSV",
    summary: "Menelusuri baris di sebuah file, dan mengubah teksnya jadi angka",
    blocks: [
      {
        title: "File CSV adalah tabel yang ditulis sebagai teks",
        body: 'Spreadsheet bisa menyimpan tabel sebagai file .csv. Setiap baris tabel jadi satu baris teks, dengan koma di antara nilainya, dan baris pertama berisi nama kolomnya.\n\n`import csv` memuat kode bawaan Python untuk file seperti ini. `with open("team.csv") as f` membuka file itu dan memberinya nama `f`. Setelah baris-baris di dalam `with` selesai, Python menutup file-nya untukmu. `csv.DictReader(f)` membuat satu dictionary dari setiap baris, dengan nama kolom sebagai key. Jadi `row["name"]` itu Ana.\n\nSemua isi file adalah teks, umurnya juga. `int` mengubah teks jadi bilangan bulat, dan `float` jadi angka dengan titik desimal. Makanya `int(row["age"]) + 1` hasilnya 32.',
        code: '# team.csv diawali dengan:\n# name,age\n# Ana,31\nimport csv\n\nwith open("team.csv") as f:\n    for row in csv.DictReader(f):\n        print(row["name"]) # Ana\n        print(int(row["age"]) + 1) # 32',
      },
      {
        title: "Cetak menu dari sebuah file",
        prompt:
          "File `menu.csv` punya kolom drink dan price. Cetak satu baris untuk setiap minuman, namanya dulu lalu harganya. Urutan kolom di file-nya bisa berbeda",
        cases: ["ada minuman ketiga", "harganya ada di kolom pertama"],
        hints: [
          "Buka dulu file-nya, lalu telusuri barisnya dengan loop. Nilai di sebuah baris diambil lewat nama kolomnya",
          "Kode di bacaan tadi melakukan ini dengan file lain. Perhatikan spasinya: loop ada di dalam with, dan print ada di dalam loop",
          "Buka menu.csv dengan with open dan beri nama f. Di dalamnya, buat loop untuk csv.DictReader(f), lalu cetak drink dan price dari setiap baris",
        ],
      },
      {
        title: "Kalikan harga dari file dengan 2",
        question:
          "Di file itu harga teh 3. Apa yang dicetak kode ini untuk teh?",
        options: ["6", "33", "Error"],
        why: 'Nilai dari file berupa teks, jadi harganya `"3"`, bukan angka 3. Kalau teks dikali 2, Python mengulang teksnya, dan hasilnya 33. Tidak ada error, cuma harganya yang salah. Dengan `float(row["price"]) * 2` hasilnya `6.0`',
      },
      {
        title: "Jumlahkan pesanan di sebuah file",
        prompt:
          "Setiap baris di `orders.csv` adalah satu pesanan, dengan kolom drink, price, dan cups. Pemasukan satu pesanan adalah harga dikali jumlah gelasnya. Jumlahkan pemasukan semua pesanan, dan simpan di `total`",
        cases: ["cuma ada satu pesanan", "ada tiga pesanan"],
        hints: [
          "Kamu sudah pernah menjumlahkan total di dalam loop. Kali ini loop-nya menelusuri baris di sebuah file",
          "Kedua kolom itu teks, jadi harus diubah jadi angka. Harga bisa punya titik desimal, jumlah gelas tidak",
          "Di dalam loop, ubah harganya jadi angka dengan float dan jumlah gelasnya dengan int. Kalikan, lalu tambahkan hasilnya ke total",
        ],
      },
      {
        title: "Loop setelah file-nya ditutup",
        question:
          "Di sini loop-nya ditulis setelah `with`, bukan di dalamnya. Apa yang terjadi?",
        options: ["Error", "Mencetak semua minuman", "Tidak mencetak apa-apa"],
        why: "`DictReader` tidak membaca seluruh file sekaligus. Satu baris baru dibaca waktu loop memintanya. Waktu loop ini mulai, `with`-nya sudah selesai dan file-nya sudah ditutup, jadi Python berhenti dengan error. Taruh loop-nya di dalam `with`, atau simpan dulu semua barisnya dengan `rows = list(csv.DictReader(f))`",
      },
    ],
  },
  "when-it-goes-wrong": {
    title: "Menangani error",
    summary:
      "Mengabaikan nilai yang rusak tanpa menutupi kesalahan lain, dan berhenti dengan error buatan sendiri",
    blocks: [
      {
        title: "Dengan try dan except, program tetap jalan setelah error",
        body: '`float("n/a")` tidak mungkin berhasil, karena teks itu bukan angka. Python menghentikan seluruh program dengan error bernama `ValueError`.\n\nKamu bisa mencegahnya. Taruh baris yang bisa gagal di dalam `try`. Kalau baris itu menghasilkan error, sisa isi `try` diabaikan dan yang dijalankan adalah baris di bawah `except`. Setelah itu programnya lanjut. Di kode di bawah, `n/a` mencetak `skipped n/a`, dan loop-nya tetap sampai ke 4.\n\nSetelah `except` ada nama error yang kamu perkirakan. Cuma jenis itu yang ditangkap, dan error lain tetap menghentikan program. Namanya boleh tidak ditulis, tapi semua error jadi ditangkap, termasuk yang berasal dari salah ketik di kodemu sendiri. Kesalahan itu jadi tidak kelihatan.',
        code: 'for text in ["3.5", "n/a", "4"]:\n    try:\n        print(float(text))\n    except ValueError:\n        print("skipped", text)\n# 3.5\n# skipped n/a\n# 4.0',
      },
      {
        title: "Jumlahkan harga yang berupa angka",
        prompt:
          "Teks di `prices` harusnya angka, tapi ada yang kosong atau berisi `n/a`. Jumlahkan yang berupa angka di `total`, dan hitung di `skipped` ada berapa yang bukan angka",
        needs:
          "Angkanya sudah benar, tapi except ini juga menangkap salah ketik di kodemu sendiri. Tulis nama error yang kamu perkirakan",
        cases: ["semua harganya angka", "harga pertama bukan angka"],
        hints: [
          "Satu harga yang rusak tidak boleh menghentikan penjumlahan yang lain. Jadi try-nya ditulis di luar loop, atau di dalamnya?",
          "Di dalam loop, coba ubah teksnya jadi angka lalu tambahkan. Apa yang harus terjadi kalau itu gagal?",
          "Buat loop untuk prices. Di dalam try, tambahkan float(text) ke total. Di dalam except untuk ValueError, tambah skipped dengan 1",
        ],
      },
      {
        title: "Salah ketik di dalam try",
        question:
          "Ada yang mengetik `flaot`, padahal harusnya `float`. `pass` adalah baris yang tidak melakukan apa-apa. Apa yang kamu lihat waktu kode ini jalan?",
        options: ["3.0", "Error soal flaot", "0"],
        why: "Python tidak mengenal `flaot`, jadi setiap putaran menghasilkan error. `except`-nya tidak punya nama, jadi error itu juga ditangkap, dan `pass` tidak melakukan apa-apa. Totalnya tetap 0, dan tidak ada yang memberi tahu kenapa. Dengan `except ValueError`, programnya berhenti dan menunjuk ke `flaot`",
      },
      {
        title: "raise berhenti dengan error buatanmu sendiri",
        body: 'Ada nilai salah yang tidak menghasilkan error dengan sendirinya. Kalau seseorang memesan meja untuk 0 orang, Python lanjut saja dengan angka 0 itu, dan kesalahannya baru ketahuan jauh setelahnya, di tempat lain.\n\nDengan `raise`, kamu sendiri yang menghentikan function-nya. Kamu menulis jenis error-nya dan teks yang menjelaskan apa yang salah, misalnya `raise ValueError("too few people")`. `ValueError` biasa dipakai untuk nilai yang tidak mungkin benar.\n\nDi kode di bawah, `book(0)` berhenti dengan error itu, jadi tidak sampai ke `return`. `book(4)` tidak kena syarat itu, jadi yang dikembalikan 4. Kode yang memanggil function ini bisa menangkap error-nya dengan `except`. Kalau tidak, programnya berhenti dan menampilkan teksnya.',
      },
      {
        title: "Tolak diskon yang tidak mungkin benar",
        prompt:
          "`price_after` memberi harga setelah diskon sebesar `percent`. Diskon harus di antara 0 dan 100, dan 0 maupun 100 boleh. Untuk angka lain, berhenti dengan `ValueError` yang bertuliskan `not a discount`. Kode di bawahnya menangkap error itu: `as error` memberinya nama, supaya teksnya bisa dicetak",
        cases: [
          "diskonnya 0, 100, -1, atau 101 persen",
          "diskonnya 12,5 persen",
        ],
        hints: [
          "Pengecekannya harus ada sebelum baris yang memakai diskonnya",
          "Diskon bisa salah dengan dua cara, terlalu rendah atau terlalu tinggi. Salah satunya saja sudah cukup untuk berhenti",
          "Tulis if untuk percent di bawah 0 atau di atas 100. Di dalamnya, raise ValueError dengan teks not a discount",
        ],
      },
      {
        title: "Abaikan barisnya atau hentikan program",
        question:
          "Programmu membuat laporan dari file berisi 900 pesanan. Apa yang harus dilakukan di setiap situasi ini?",
        groups: ["Abaikan dan hitung", "Hentikan program"],
        items: [
          {
            text: "Di satu pesanan ada tanda tanya di tempat harganya",
            why: "Cuma satu dari 900 baris yang rusak, dan kamu tahu error apa yang muncul. Laporannya bisa menyebut ada satu pesanan yang kurang",
          },
          {
            text: "Kolom yang berisi harga punya nama lain di file ini",
            why: "Ini salah di semua 900 baris. Hasilnya laporan kosong yang kelihatannya sudah selesai",
          },
          {
            text: "Tanggal satu pesanan adalah 30 Februari",
            why: "Ada yang salah mengisi satu baris. Pesanan lain tetap bisa dipakai, asal laporannya menyebut ada satu yang kurang",
          },
          {
            text: "File-nya tidak ada",
            why: "Pesanannya tidak ada sama sekali, jadi laporan tanpa peringatan itu salah",
          },
          {
            text: "Kodemu sendiri memanggil function dengan nama yang salah",
            why: "Ini kesalahan di kode, bukan di data, jadi kamu mau langsung melihatnya",
          },
        ],
        hint: "Yang salah cuma satu baris, atau seluruh file atau kodenya?",
      },
    ],
  },
  "use-whats-there": {
    title: "Mengimpor modul",
    summary: "Memakai kode bawaan Python, dan kode dari file lain",
    blocks: [
      {
        title: "Modul berisi kode yang bisa diimpor",
        body: "Modul adalah file berisi kode yang bisa dipakai program lain. Python membawa sekitar 200 modul. `import statistics` memuat satu modul, dan namanya ditulis di depan yang kamu pakai, misalnya `statistics.median`. Median adalah nilai yang di tengah kalau angkanya diurutkan. Dengan `from collections import Counter` kamu cuma mengambil `Counter`, tanpa perlu menulis nama modulnya di depan.\n\n`Counter` menghitung berapa kali setiap nilai muncul di list. `most_common(1)` memberi list berisi nilai yang paling sering muncul, beserta jumlahnya.\n\n`date.fromisoformat` mengubah teks jadi tanggal. Tanggal bisa dipakai menghitung, dan Python tahu bagian-bagiannya, jadi `day.month` itu 3.",
      },
      {
        title: "Cari minuman yang paling banyak terjual",
        prompt:
          "`sold` berisi setiap minuman yang terjual hari ini. Cetak yang paling banyak terjual, dan berapa kali. `most_common` memberi list, dan pasangan yang kamu butuhkan adalah nilai pertamanya",
        cases: ["cokelat yang paling banyak terjual"],
        hints: [
          "Kamu tidak perlu menghitung sendiri. Di bacaan tadi ada alat untuk ini, dan harus diimpor dulu",
          "most_common(1) memberi list berisi satu pasangan. Ambil pasangan itu dari slot 0, lalu beri nama ke kedua nilainya",
          "Import Counter dari collections. Ambil slot 0 dari Counter(sold).most_common(1), beri nama ke kedua nilainya, lalu cetak keduanya",
        ],
      },
      {
        title: "Rata-rata atau median untuk penjualan biasa",
        question:
          "Empat pelanggan membeli minuman, dan satu pelanggan membeli mesin kopi seharga 90. Rata-rata (mean) adalah totalnya dibagi jumlah penjualan. Angka mana yang paling menggambarkan penjualan biasa?",
        options: [
          "Rata-ratanya, 20,4",
          "Mediannya, 3",
          "Dua-duanya, artinya sama saja",
        ],
        why: "Median adalah nilai yang di tengah, yaitu 3, dan itu dekat dengan yang dibayar empat dari lima pelanggan. Rata-ratanya (2 + 3 + 3 + 4 + 90) / 5 = 20,4, padahal tidak ada yang membayar sekitar itu. Satu nilai yang sangat besar menarik rata-ratanya ke atas, tapi hampir tidak mengubah median",
      },
      {
        title: "Hitung lama perjalanan sebuah paket",
        prompt:
          "`sent` dan `arrived` adalah tanggal yang ditulis sebagai teks. Cetak berapa hari paketnya di jalan. Kalau satu tanggal dikurangi tanggal lain, hasilnya rentang waktu, dan `.days` memberi jumlah harinya. Itu nilai, bukan function, jadi tanpa tanda kurung",
        cases: [
          "tahunnya 2024, waktu Februari punya 29 hari",
          "paketnya sampai di hari pengirimannya",
        ],
        hints: [
          "Menghitung harinya sendiri itu susah, karena panjang bulan berbeda-beda. Tanggal di Python sudah memperhitungkan itu",
          "sent dan arrived masih berupa teks, dan teks tidak bisa dikurangi. Bacaan tadi menunjukkan cara mengubah teks seperti itu jadi tanggal",
          "Ubah kedua teks jadi tanggal dengan date.fromisoformat. Kurangi arrived dengan sent, lalu cetak days dari hasilnya",
        ],
      },
      {
        title: "Impor file buatanmu sendiri",
        prompt:
          "Setiap file Python adalah modul, jadi programmu bisa mengimpor file lain di folder yang sama. `tax.py` punya function yang menambahkan pajak ke sebuah harga. Pakai itu untuk mencetak harga barang 50 setelah kena pajak",
        cases: ["pajaknya 20 persen"],
        hints: [
          "File buatanmu diimpor dengan cara yang sama seperti modul bawaan Python. Namanya adalah nama file tanpa .py",
          "Setelah import tax, nama modulnya ditulis di depan function, sama seperti di statistics.median",
          "Import tax. Lalu cetak hasil with_tax dari modul itu, dengan 50 di dalam kurung",
        ],
      },
    ],
  },
  classes: {
    title: "Class",
    summary: "Menyatukan nilai dengan function yang mengolahnya",
    blocks: [
      {
        title: "Class membuat object dengan nilainya sendiri",
        body: 'Class menjelaskan satu jenis object: nilai apa saja yang dimilikinya, dan apa yang bisa kamu lakukan dengannya. Kalau class dipanggil, kamu mendapat object. `Cake("lemon")` membuat satu kue, jadi `a` dan `b` itu dua kue, masing-masing dengan nilainya sendiri.\n\n`__init__` jalan setiap kali sebuah object dibuat. `self` adalah object itu, jadi `self.cherries = 0` menyimpan angka 0 di kuenya sendiri. Kamu membacanya dengan `a.cherries`.\n\nFunction di dalam class disebut method. Waktu kamu memanggil `a.add()`, Python mengisi `self` dengan `a`, jadi cuma ceri milik `a` yang bertambah.\n\nDi gambar ini, cetakannya adalah class, setiap kue adalah object, dan labelnya adalah variabel.',
      },
      {
        title: "Tulis class untuk tangki air",
        prompt:
          "Tulis class `Tank`. Tangki dibuat dengan menyebut ukurannya, seperti di kode di bawah. Angka itu disimpan di `size`, dan setiap tangki baru punya 0 di `liters`, karena belum ada airnya",
        cases: ["ada dua tangki"],
        hints: [
          "Lihat class Cake di bacaan tadi. Function mana yang jalan waktu sebuah object dibuat?",
          "Baris seperti size = size tidak menyimpan apa-apa, karena nama itu hilang begitu function selesai. Nilainya harus ditaruh di self",
          "Tulis class Tank, dan di dalamnya __init__ dengan self dan size. Isinya dua baris: satu menyimpan size di self, satu lagi mengisi self.liters dengan 0",
        ],
      },
      {
        title: "Isi tangki tanpa melebihi ukurannya",
        prompt:
          "Tulis isi method `fill`. Method ini menambahkan `amount` ke air di tangki. Tangki tidak bisa menampung lebih dari ukurannya, jadi kalau airnya kebanyakan, `liters` jadi sama dengan `size`",
        cases: [
          "ada dua tangki",
          "diisi dua kali jadi lebih dari yang bisa ditampung",
        ],
        hints: [
          "Tambahkan dulu airnya, lalu cek apakah masih muat",
          "Air dan ukurannya disimpan di object-nya, jadi kamu butuh self untuk dua-duanya",
          "Tambahkan amount ke self.liters. Kalau hasilnya lebih dari self.size, isi self.liters dengan nilai self.size",
        ],
      },
      {
        title: "Dua tangki dan tiga nama",
        prompt:
          "`Tank` adalah versi pendek dari class buatanmu. Isi berapa liter air di tiap tangki selagi kodenya berjalan",
        asks: [
          "`Tank()` dipanggil dua kali, jadi ada dua object. `a.fill(10)` cuma mengubah `liters` milik `a`",
          "`c = a` tidak membuat tangki baru. `c` adalah nama kedua untuk tangki `a`, jadi 5 liter itu masuk ke sana",
          "`b` adalah object lain. Mengisinya tidak mengubah tangki yang disebut `a` dan `c`",
        ],
      },
      {
        title: "Tulis method predict untuk sebuah model",
        prompt:
          "Model machine learning di Python sering berupa object dengan dua method. `fit` belajar dari contoh dan menyimpan hasilnya, dan `predict` memakainya nanti. Model yang sangat sederhana ini cuma mempelajari harga rata-rata, dan itu tebakannya untuk setiap rumah. Setiap rumah adalah satu baris di `rows`. Tulis isi `predict`: kembalikan list dengan satu tebakan untuk setiap baris",
        cases: [
          "modelnya belajar dari harga lain dan menebak untuk satu rumah",
        ],
        hints: [
          "Lihat apa yang disimpan fit. Waktu predict jalan, nilai itu masih ada di object-nya",
          "Tebakannya sama untuk setiap baris, jadi angka itu dibutuhkan sebanyak jumlah barisnya. Cara singkat apa yang kamu tahu untuk membuat list?",
          "Return sebuah list comprehension. Yang masuk ke list baru self.average, untuk setiap row di rows",
        ],
      },
      {
        title: "Pilih dictionary atau class",
        question: "Mana yang paling cocok untuk masing-masing ini?",
        groups: ["Dictionary", "Class"],
        items: [
          {
            text: "Satu baris dari file, yang kamu baca sekali lalu cetak",
            why: "Ini beberapa nilai yang punya nama, dan cuma perlu dicetak. Tidak butuh method untuk itu",
          },
          {
            text: "Keranjang belanja yang barangnya bisa ditambah, dibuang, dan dijumlahkan, dipakai di banyak bagian program",
            why: "Keranjang selalu butuh tiga function yang sama, jadi enak kalau disimpan bersama isinya",
          },
          {
            text: "Berapa sisa stok setiap barang di toko",
            why: "Kamu mencari angka lewat nama barang, dan barang baru bisa ditambahkan kapan saja",
          },
          {
            text: "Model yang belajar dari data dulu, lalu membuat tebakan",
            why: "Yang sudah dipelajari harus tersimpan di antara dua panggilan, dan ada function seperti fit dan predict yang menyertainya",
          },
          {
            text: "Jawaban dari server, berisi nama, kota, dan umur",
            why: "Isinya nama dengan nilai, dan kamu cuma membacanya",
          },
        ],
        hint: "Apakah di sini kamu cuma menyimpan dan membaca nilai, atau selalu ada function yang sama yang menyertainya?",
      },
    ],
  },
  "numbers-in-bulk": {
    title: "Array NumPy",
    summary: "Menghitung sederet angka sekaligus, tanpa loop",
    blocks: [
      {
        title: "Seluruh array bisa dihitung sekaligus",
        body: "NumPy adalah paket kode untuk menghitung banyak angka. Sebagian besar machine learning di Python dibangun di atasnya, dan orang mengimpornya dengan nama singkat `np`.\n\nArray mirip list berisi angka, tapi semua angkanya bisa dihitung sekaligus. `prices * 2` mengalikan setiap angka dengan 2, tanpa loop. `max()` memberi angka terbesar, dan `mean()` memberi rata-ratanya.\n\nPerbandingan juga dilakukan untuk setiap angka. `prices > 4` menghasilkan array berisi `True` atau `False` untuk setiap harga. Kalau dipakai menghitung, `True` dihitung 1 dan `False` dihitung 0. Jadi rata-ratanya memberi tahu berapa bagian dari harga itu yang lebih dari 4. Di sini 2 dari 4, jadi 0,5.",
      },
      {
        title: "Kalikan list dan array dengan 2",
        question:
          "Baris pertama memakai list biasa, baris kedua memakai array NumPy. Apa yang dicetak?",
        options: [
          "[1, 2, 1, 2], lalu [2 4]",
          "[2, 4], lalu [2 4]",
          "[1, 2, 1, 2] dua-duanya",
        ],
        why: "List bisa berisi apa saja, teks juga, jadi Python tidak menghitung isinya. `* 2` mengulang seluruh list. Array berisi angka, jadi `* 2` mengalikan setiap angkanya. Bedanya juga kelihatan di hasil cetaknya, karena NumPy mencetak array tanpa koma",
      },
      {
        title: "Ubah ukuran jadi angka antara 0 dan 1",
        prompt:
          "Banyak model belajar lebih baik dari angka yang kecil. Buat array `small`, isinya setiap angka di `sizes` dibagi angka yang terbesar. Ukuran terbesar jadi 1, dan yang lain jadi angka di antara 0 dan 1",
        cases: ["ukuran terbesar ada di depan"],
        hints: [
          "Seluruh array bisa dibagi dengan satu angka, jadi kamu tidak butuh loop",
          "Bacaan tadi menunjukkan cara mendapatkan angka terbesar dari sebuah array",
          "Bagi sizes dengan max() dari sizes, lalu simpan hasilnya di small",
        ],
      },
      {
        title: "Hitung loss dari empat tebakan",
        prompt:
          "Di machine learning, ada satu angka yang memberi tahu seberapa salah semua tebakan. Namanya loss. Ambil selisih setiap tebakan dengan harga aslinya, kuadratkan setiap selisih, lalu cetak rata-ratanya. Dua array yang sama panjang dikurangkan slot demi slot, dan `** 2` mengkuadratkan angka, artinya mengalikannya dengan dirinya sendiri",
        cases: ["semua tebakannya benar", "satu tebakan 10 terlalu tinggi"],
        hints: [
          "Ada tiga hitungan: selisihnya, kuadrat dari setiap selisih, lalu rata-ratanya",
          "Python menghitung ** sebelum tanda kurang. Taruh pengurangannya di dalam kurung, supaya dihitung duluan",
          "Kurangi guesses dengan real di dalam kurung, tulis ** 2 setelahnya, dan masukkan semuanya ke np.mean",
        ],
      },
      {
        title: "Ambil telepon yang lama saja",
        prompt:
          "Dengan syarat di dalam kurung siku, kamu cuma mengambil angka yang memenuhi syarat itu. Untuk array `a`, `a[a > 4]` memberi semua angka di atas 4. `calls` berisi lama telepon dalam menit. Cetak ada berapa telepon yang lebih dari 10 menit, dan di baris berikutnya rata-rata lamanya",
        cases: ["tiga dari empat telepon itu lama"],
        hints: [
          "Buat dulu array yang isinya cuma telepon yang lama. Setelah itu kedua angkanya gampang didapat",
          "Syarat di dalam kurung siku juga butuh nama array-nya, jadi calls ditulis dua kali",
          "Simpan telepon di atas 10 di variabel. Cetak len-nya, lalu di baris berikutnya mean()-nya",
        ],
      },
      {
        title: "Rata-rata array yang berisi nan",
        question:
          "Satu tinggi badan tidak ada datanya, dan di file tertulis `nan`. Kepanjangannya not a number, artinya bukan angka, dan `float` menerimanya. Apa yang dicetak kode ini?",
        options: ["3.0", "nan", "Error"],
        why: "Semua hitungan dengan `nan` hasilnya `nan`, jadi satu nilai yang hilang membuat seluruh rata-ratanya `nan`. Ini bukan error, jadi `try` tidak membantu. `np.isnan(heights)` memberi `True` untuk slot yang berisi `nan`, jadi kamu bisa mencarinya sebelum menghitung",
      },
      {
        title: "Jumlahkan array yang panjangnya beda",
        question:
          "`a` berisi tiga angka dan `b` dua angka. Apa yang terjadi kalau kode ini dijalankan?",
        options: ["[11 22  3]", "Error", "[11 22]"],
        why: "Array dijumlahkan slot demi slot, dan angka 3 tidak punya pasangan. NumPy tidak menebak, jadi berhenti dengan error yang menyebut kedua ukurannya. `zip` akan membuang angka 3 itu tanpa memberi tahu. Ada ukuran berbeda yang tetap bisa dihitung bersama, dan itu ada di pelajaran Ukuran array",
      },
    ],
  },
  "rows-and-columns": {
    title: "Tabel dengan baris dan kolom",
    summary:
      "Mengambil satu kolom dari tabel, dan menjumlahkan baris atau kolomnya",
    blocks: [
      {
        title: "axis menentukan baris atau kolom yang dijumlahkan",
        body: "Array juga bisa jadi tabel yang berisi beberapa baris. `shape` memberi jumlah baris lalu jumlah kolom, di sini 3 dan 2. `t[0]` adalah baris pertama. Di `t[:, 1]`, baris ditulis sebelum koma dan kolom setelahnya. `:` artinya semua, jadi ini kolom 1 dari setiap baris.\n\n`sum` bisa ke dua arah. `axis=0` menjumlahkan antarbaris, jadi hasilnya satu angka per kolom: 3 + 5 + 4 = 12. `axis=1` menjumlahkan antarkolom, jadi hasilnya satu angka per baris: 3 + 10 = 13.\n\nGambar ini menunjukkan tabel yang sama, sebagai peti berisi buah. Sebuah papan memeras buahnya ke satu arah, dan setiap gelas adalah satu jumlah.",
        code: "import numpy as np\n\n# satu baris per hari: teh, latte\nt = np.array([[3, 10], [5, 20], [4, 30]])\nprint(t.shape) # (3, 2)\nprint(t[0]) # [ 3 10]\nprint(t[:, 1]) # [10 20 30]\nprint(t.sum(axis=0)) # [12 60]\nprint(t.sum(axis=1)) # [13 25 34]",
      },
      {
        title: "Jumlah rata-rata dari sebuah tabel",
        question:
          "`houses` punya 200 baris dan 3 kolom: ukuran, kamar, dan harga. `houses.mean(axis=0)` menghasilkan berapa angka?",
        options: ["1", "3", "200"],
        why: "`axis=0` menggabungkan 200 baris, jadi tersisa satu angka untuk masing-masing dari 3 kolom: rata-rata ukuran, rata-rata jumlah kamar, dan rata-rata harga. `axis=1` memberi 200 angka, tapi setiap angka mencampur ukuran, kamar, dan harga satu rumah, dan itu tidak ada artinya",
      },
      {
        title: "Hitung harga per meter persegi",
        prompt:
          "Setiap baris di `houses` adalah satu rumah, dan kolomnya ukuran, kamar, dan harga. Cetak harga per meter persegi setiap rumah, yaitu harga dibagi ukuran. Hitung semua rumah sekaligus, tanpa loop",
        cases: ["tabelnya berisi dua rumah lain"],
        hints: [
          "Kamu butuh dua kolom dari tabel itu, dan yang satu dibagi yang lain",
          "houses[2] memberi satu baris, jadi satu rumah utuh. Untuk kolom, tulis titik dua untuk semua baris, koma, lalu nomor kolomnya",
          "Kolom 2 itu harga dan kolom 0 itu ukuran. Cetak yang pertama dibagi yang kedua",
        ],
      },
      {
        title: "Bagi setiap kolom dengan angka terbesarnya",
        prompt:
          "Di `table`, ukurannya sampai 200 dan jumlah kamarnya sampai 4. Buat `scaled`, isinya setiap angka dibagi angka terbesar di kolomnya sendiri. Kalau sebuah tabel dibagi baris yang berisi satu angka per kolom, NumPy memakai baris itu untuk setiap baris di tabel",
        cases: ["angka di tabelnya lain"],
        hints: [
          "Di sini kamu butuh dua angka terbesar, satu untuk ukuran dan satu untuk kamar",
          "max juga bisa diberi axis, sama seperti sum. Dengan axis mana kamu mendapat satu angka per kolom?",
          "Bagi table dengan max-nya, pakai axis=0, lalu simpan hasilnya di scaled",
        ],
      },
      {
        title: "Jumlahkan hujan setiap minggu",
        question:
          "`rain` punya satu baris untuk setiap minggu dan satu kolom untuk setiap hari. Kamu mau satu total untuk setiap minggu. Baris kode mana yang menghasilkan itu?",
        options: ["rain.sum(axis=1)", "rain.sum(axis=0)", "rain.sum()"],
        why: "Untuk total satu minggu, tujuh hari di satu baris harus dijumlahkan. Harinya ada di kolom, jadi pakai `axis=1`. Dengan `axis=0` yang dijumlahkan minggunya, dan hasilnya satu total untuk semua hari Senin, satu untuk semua hari Selasa, dan seterusnya",
      },
      {
        title: "Ambil rumah yang kamarnya cukup",
        prompt:
          "Kamu juga bisa mengambil baris utuh dari tabel dengan syarat untuk salah satu kolomnya. Cetak rata-rata harga rumah yang punya 3 kamar atau lebih. Kolom di `houses` adalah ukuran, kamar, dan harga",
        cases: ["rumah terbesarnya cuma punya 2 kamar"],
        hints: [
          "Ambil dulu baris yang kamu butuhkan. Setelah itu, ambil harganya dari baris-baris itu",
          "Syaratnya soal kolom kamar, houses[:, 1]. Tulis di dalam kurung siku setelah houses, seperti di soal telepon tadi",
          "Simpan baris yang houses[:, 1]-nya 3 atau lebih di variabel. Cetak rata-rata kolom 2 dari variabel itu",
        ],
      },
    ],
  },
  "shapes-that-fit": {
    title: "Ukuran array",
    summary:
      "Memotong tabel untuk sebuah model, dan menemukan kesalahan di ukurannya",
    blocks: [
      {
        title: "Memotong tabel jadi data dan jawaban",
        body: "Model belajar dari dua hal: tabel berisi yang kamu tahu tentang setiap contoh, dan sederet jawaban yang benar. Biasanya keduanya dinamai `X` dan `y`. Untuk rumah, `X` berisi ukuran dan kamar, dan `y` berisi harganya.\n\nSering kali kamu mulai dari satu tabel, lalu memotongnya dengan `:`. Ini namanya slicing. `t[:2]` memberi baris sebelum baris 2, jadi baris 0 dan 1. `t[:, :2]` memberi semua baris, tapi cuma kolom sebelum kolom 2.\n\nKamu juga bisa menghitung dari belakang. `t[:, -1]` adalah kolom terakhir, dan `:-1` artinya semua sebelum yang terakhir. Satu kolom yang diambil sendiri jadi sederet angka biasa. Makanya ukurannya `(3,)`.",
        code: "import numpy as np\n\n# ukuran, kamar, harga\nt = np.array([\n    [50, 2, 200],\n    [90, 3, 350],\n    [70, 3, 280],\n])\nprint(t[:2]) # dua rumah pertama\nprint(t[:, :2]) # ukuran dan kamar\nprint(t[:, -1]) # [200 350 280]\nprint(t[:, -1].shape) # (3,)",
      },
      {
        title: "Potong tabel jadi X dan y",
        prompt:
          "Di `houses`, kolom terakhir berisi harga, dan semua kolom sebelumnya berisi yang kamu tahu tentang rumahnya. Taruh kolom-kolom itu di `X`, dan harganya di `y`. Kodemu harus benar untuk tabel dengan jumlah kolom berapa pun",
        cases: ["tabelnya punya satu kolom lagi"],
        hints: [
          "X dan y sama-sama butuh semua baris. Kolom mana yang dibutuhkan masing-masing?",
          "Kamu tidak tahu ada berapa kolom, jadi hitung dari belakang. y cuma kolom terakhir, dan X semua kolom sebelumnya",
          "Setelah titik dua dan koma, X mendapat :-1 dan y mendapat -1",
        ],
      },
      {
        title: "NumPy mengulang sisi yang ukurannya 1",
        body: "NumPy bisa menghitung dua array yang ukurannya berbeda, asal cocok. Ini namanya broadcasting. Ukurannya dibandingkan dari kanan ke kiri. Dua angka cocok kalau sama, atau kalau salah satunya 1. Sisi yang 1 itu lalu diulang sampai sama panjang dengan yang lain. Kalau salah satu ukuran sudah tidak punya angka lagi, itu juga dihitung 1.\n\nJadi tabel `(200, 3)` cocok dengan baris `(3,)`: baris itu dipakai untuk semua 200 baris.\n\nIni juga bisa salah tanpa ada error. Di kode di bawah, `a` adalah satu kolom dengan ukuran `(3, 1)`, dan `b` adalah satu baris dengan ukuran `(3,)`. Keduanya diulang, dan `a - b` jadi tabel 3 kali 3, bukan tiga angka.",
      },
      {
        title: "Tebakan benar tapi loss-nya bukan 0",
        question:
          "Ketiga tebakan ini persis benar, jadi loss-nya harusnya 0. Kenapa kode ini mencetak 1.333...?",
        options: [
          "Angkanya dibulatkan, jadi loss tidak pernah pas 0",
          "np.mean butuh axis kalau isinya tabel",
          "Tiap tebakan dibandingkan dengan semua angka asli",
        ],
        why: "Ukurannya `(3, 1)` dan `(3,)`, jadi NumPy mengulang keduanya dan membuat tabel 3 kali 3. Itu 9 selisih, dan cuma 3 yang membandingkan tebakan dengan jawabannya sendiri. Yang 6 lainnya bukan 0, jadi rata-ratanya juga bukan 0. Kalau sebuah loss terlihat aneh, cetak dulu kedua ukurannya",
      },
      {
        title: "Perbaiki ukurannya sebelum menghitung loss",
        prompt:
          "Ada alat yang memberi tebakannya sebagai tabel dengan satu kolom, seperti `guesses` di sini. Cetak loss-nya: rata-rata dari semua selisih yang dikuadratkan. Setiap tebakan cuma boleh dibandingkan dengan harganya sendiri di `real`",
        cases: ["semua tebakannya benar"],
        hints: [
          "Ukuran guesses itu (3, 1) dan ukuran real itu (3,). Buat dulu ukurannya sama",
          "Kalau kamu mengambil satu kolom dari sebuah tabel, hasilnya sederet angka biasa",
          "Pakai kolom 0 dari guesses. Kurangi dengan real, kuadratkan selisihnya dengan ** 2, lalu cetak np.mean dari hasilnya",
        ],
      },
      {
        title: "Ubah kolom yang sudah dipotong",
        question:
          "`prices` dipotong dari tabel `t`, lalu angka pertamanya diubah. Apa yang dicetak kode ini?",
        options: ["[ 1 99]", "[ 1 10]", "Error"],
        why: "Memotong dengan `:` tidak menyalin angkanya. `prices` memakai angka yang sama dengan `t`, seperti dua nama untuk satu list, jadi angka 99 itu juga ada di tabelnya. Kalau kamu mau mengubah kolomnya tanpa mengubah tabel, buat dulu salinannya dengan `t[:, 1].copy()`",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "Laporan penjualan dari file yang berantakan",
    summary:
      "Membaca file yang berisi kesalahan, dan melaporkan penjualan setiap bulan",
    blocks: [
      {
        title: "Yang mau diketahui Dewi",
        body: "Dewi menjual minuman dari gerobak kopi. Sepupunya mengetik penjualan tiga bulan ke file CSV, dan ada beberapa kesalahan: satu harga kosong, satu tanggal tidak ada di kalender, dan satu jumlah gelas ditulis dengan kata. Karena itu, isi file-nya tidak bisa langsung dijumlahkan.\n\nDewi mau tahu berapa uang yang masuk setiap bulan, dan minuman mana yang paling banyak menghasilkan uang. Dewi juga mau tahu berapa baris yang tidak ikut, karena tanpa baris itu totalnya terlalu rendah.\n\nKamu menulis function yang membaca satu baris, dan function yang membaca seluruh file. Setelah itu penjualannya kamu susun jadi tabel, lalu kamu buat laporannya. Terakhir, kamu menjelaskan apa yang salah di program buatan sepupunya.",
      },
      {
        title: "Baca satu baris dari file",
        prompt:
          "`read` menerima satu `row` dari file sebagai dictionary, dan semua nilainya teks. Tulis isinya, supaya mengembalikan tiga nilai: nomor bulannya, minumannya, dan uang yang masuk, yaitu harga dikali jumlah gelas. Baris dengan kurang dari 1 gelas itu salah. Kalau begitu, berhenti dengan `ValueError` yang bertuliskan `no cups`",
        cases: ["10 teh terjual di bulan Desember", "jumlah gelasnya -3"],
        hints: [
          "Tanggal, harga, dan jumlah gelasnya berupa teks. Masing-masing harus diubah jadi apa sebelum bisa dipakai?",
          "Mulai dari jumlah gelasnya, karena itu harus dicek. Untuk bulannya, ubah dulu teksnya jadi tanggal",
          "Raise ValueError kalau int dari jumlah gelasnya di bawah 1. Lalu return tiga nilai yang dipisahkan koma: bulan dari tanggalnya, minumannya, dan float dari harga dikali jumlah gelas",
        ],
      },
      {
        title: "Baca seluruh file dan abaikan baris rusak",
        prompt:
          "Tulis isi `load`. Function ini membuka file bernama `name` dan mengembalikan dua hal: list berisi hasil `read` untuk setiap baris yang benar, dan jumlah baris yang nilainya salah. Kalau satu kolom tidak ada sama sekali, jangan disembunyikan. Error-nya harus menghentikan program",
        cases: ["cuma baris pertama yang rusak"],
        hints: [
          "Kamu butuh loop untuk baris di sebuah file. Satu baris yang rusak tidak boleh menghentikan yang lain",
          "Harga yang kosong, tanggal yang tidak ada, dan 0 gelas semuanya menghasilkan ValueError. Kolom yang hilang menghasilkan KeyError. Mana yang harus ditangkap?",
          "Mulai dengan list kosong dan hitungan 0. Di dalam loop, coba tambahkan hasil read ke list, dan tambah hitungannya dengan 1 kalau ada ValueError. Return keduanya setelah loop",
        ],
      },
      {
        title: "Susun penjualannya jadi tabel",
        prompt:
          'Awalnya isi `table` cuma nol. Ada satu baris untuk setiap bulan dan satu kolom untuk setiap minuman, dan Januari ada di baris 0. Telusuri `rows`, lalu tambahkan uang dari setiap penjualan ke tempat yang tepat di tabel. `DRINKS.index("latte")` memberi nomor kolom untuk latte',
        cases: ["minuman yang sama terjual dua kali dalam sebulan"],
        hints: [
          "Setiap penjualan punya bulan, minuman, dan jumlah uang. Dua di antaranya memberi tahu tempat untuk yang ketiga",
          "Beri nama ke ketiga nilainya di baris for. Januari itu bulan 1, tapi barisnya di tabel 0",
          "Di dalam loop, pakai += untuk slot dengan baris month - 1 dan kolom minumannya. Kalau cuma =, uang dari penjualan sebelumnya hilang",
        ],
      },
      {
        title: "Tulis class untuk laporannya",
        prompt:
          "Tulis class `Report`. Laporan dibuat dari sebuah tabel dan nama kolom-kolomnya. Method `months()` mengembalikan total setiap bulan, dan `best()` mengembalikan nama minuman yang menghasilkan uang paling banyak. `.argmax()` di sebuah array memberi nomor slot angka terbesarnya",
        cases: ["ada dua laporan sekaligus"],
        hints: [
          "Kedua method butuh tabelnya, dan salah satunya juga butuh nama kolomnya. Jadi object-nya harus menyimpan dua-duanya",
          "Untuk total sebulan, yang dijumlahkan kolomnya, dan untuk total satu minuman, yang dijumlahkan barisnya. Untuk best, cari dulu slotnya, lalu nama di slot itu",
          "Di __init__, simpan tabel dan nama kolomnya di self. months mengembalikan sum dengan axis=1. best mengambil sum dengan axis=0, lalu argmax dari hasilnya dipakai sebagai slot di daftar nama",
        ],
      },
      {
        title: "Jelaskan laporan yang isinya cuma nol",
        question:
          "Sepupu Dewi menulis `load` versinya sendiri. Di bulan April, Dewi mengganti nama kolom `price` jadi `cost` di file-nya. Sejak itu laporannya berisi 0 untuk setiap bulan, dan tidak ada error. Jelaskan ke sepupunya kenapa tidak ada yang melihat error, dan apa yang harus diubah.",
        sample:
          "`except` di kodemu tidak punya nama, jadi semua jenis error ditangkap. Setelah nama kolomnya diganti, `read` menghasilkan `KeyError` untuk setiap baris, karena `price` sudah tidak ada. Kodemu menangkap error itu dan tidak melakukan apa-apa, jadi list-nya tetap kosong dan setiap bulan jadi 0. Tulis `except ValueError`. Baris dengan harga yang rusak tetap diabaikan, tapi kolom yang hilang menghentikan programnya, dan kamu bisa membaca apa yang salah. Hitung juga baris yang diabaikan, lalu tampilkan jumlahnya di laporan. Kalau ternyata semua baris diabaikan, Dewi langsung tahu ada yang salah.",
      },
    ],
  },
}
