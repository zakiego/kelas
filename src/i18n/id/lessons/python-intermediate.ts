import type { LessonTexts } from "@/lessons/all"
import type { intermediate as level } from "@/lessons/paths/python-intermediate"

type Slug = (typeof level)["lessons"][number]["slug"]

export const intermediate: Pick<
  LessonTexts["paths"]["python"]["lessons"],
  Slug
> = {
  "list-in-one-line": {
    title: "List dalam satu baris",
    summary: "Ringkas loop yang mengisi list jadi satu baris",
    blocks: [
      {
        title: "Loop-nya pindah ke dalam",
        body: "Kamu sering membuat list baru dari list lama: mulai kosong, loop, append. Python punya cara singkatnya, namanya list comprehension. Bacanya mulai dari `for`: untuk tiap price di `prices`, masukkan `price * 2` ke list baru. List lamanya tidak berubah. Dengan `if` di ujung, cuma sebagian isi yang masuk.",
        code: "prices = [3, 8, 5]\n\n# cara panjang\ndoubled = []\nfor price in prices:\n    doubled.append(price * 2)\n\n# sama saja, dalam satu baris\ndoubled = [price * 2 for price in prices]\nprint(doubled) # [6, 16, 10]\n\ncheap = [p for p in prices if p < 6]\nprint(cheap) # [3, 5]",
      },
      {
        title: "Kartu nama untuk tamu",
        prompt:
          "Tiap tamu dapat kartu nama berisi sapaan. Buat list `badges` dari `guests`, dalam satu baris",
        needs:
          "Isi list-nya sudah benar. Sekarang tulis jadi satu baris, dengan loop di dalam kurung siku",
        cases: ["yang datang cuma Dodi"],
        hints: [
          "Yang masuk sebuah nama, yang keluar teks yang sedikit lebih panjang",
          "Di dalam kurung siku, tulis dulu apa yang mau masuk ke list baru, baru loop-nya",
          "Tulis badges = [ ], dan di dalamnya f-string dengan bagian kosong untuk name, lalu for name in guests",
        ],
      },
      {
        title: "Di depan atau di belakang",
        question: "Apa yang dicetak kode ini?",
        options: ["[4, 19]", "[True, True, False]", "[False, False, True]"],
        why: "Yang ditulis di depan for itulah yang masuk ke list, dan di sini isinya jawaban dari sebuah syarat. Kalau mau umurnya sendiri, syaratnya ditulis di belakang, setelah if",
      },
      {
        title: "Lari jauh dalam meter",
        prompt:
          "`runs` ditulis dalam kilometer. Buat `far`, isinya cuma lari yang lebih dari 5 kilometer, masing-masing dalam meter",
        cases: [
          "tidak ada yang lari jauh",
          "lari pertama justru yang paling jauh",
        ],
        hints: [
          "Ada dua hal yang terjadi pada tiap lari: ikut masuk atau tidak, dan berubah jadi apa?",
          "Perubahannya ditulis di depan for, dan syaratnya setelah if di ujung. Syarat itu masih melihat kilometer",
          "Isinya run * 1000, lalu for run in runs, lalu if run > 5, semuanya di dalam kurung siku",
        ],
      },
      {
        title: "Kapan loop lebih cocok",
        question: "Masing-masing ini lebih enak ditulis dengan apa?",
        groups: ["Comprehension", "Loop biasa"],
        items: [
          {
            text: "Mencetak sapaan untuk tiap tamu",
            why: "Di sini ada yang dikerjakan, tapi tidak ada yang dibuat. Sisanya malah list penuh None",
          },
          {
            text: "Mengambil alamat email tiap user dari list berisi dictionary",
            why: "Satu nilai baru untuk tiap user, urutannya sama, dan semuanya jadi sebuah list",
          },
          {
            text: "Mencoba password satu per satu, lalu berhenti di yang pertama cocok",
            why: "Di sini kamu berhenti di tengah jalan, sedangkan list di dalam kurung siku selalu menelusuri semuanya",
          },
          {
            text: "Menyimpan cuma nama yang lebih dari lima huruf",
            why: "Isinya tidak berubah, dan satu syarat menentukan siapa yang ikut",
          },
          {
            text: "Mengikuti saldo rekening melewati seratus pembayaran",
            why: "Tiap putaran butuh hasil dari putaran sebelumnya",
          },
        ],
        hint: "Apakah tiap isi berubah jadi paling banyak satu nilai di list baru, tanpa melihat isi yang lain?",
      },
    ],
  },
  "two-at-once": {
    title: "Dua sekaligus",
    summary: "Telusuri pasangan nilai dan kembalikan dua jawaban",
    blocks: [
      {
        title: "Nilai yang selalu bareng",
        body: "Tuple itu beberapa nilai yang satu paket, dipisah koma. Mirip list, tapi tidak bisa diubah. Tulis nama sebanyak nilainya, dan paketnya terbuka. Ini disebut unpacking, dan `for` juga bisa: `.items()` memberi tiap key bersama nilainya, dan `zip` berjalan di dua list secara berdampingan.",
        code: 'spot = (3, 7)\nrow, seat = spot\nprint(seat) # 7\n\nstock = {"tea": 4, "milk": 0}\nfor name, left in stock.items():\n    print(name, left) # tea 4, lalu milk 0\n\nnames = ["Ana", "Budi"]\nages = [31, 28]\nfor name, age in zip(names, ages):\n    print(name, age) # Ana 31, lalu Budi 28',
      },
      {
        title: "Apa yang harus dibeli lagi",
        prompt:
          "Cetak nama tiap barang yang sisanya kurang dari 3, masing-masing di barisnya sendiri",
        cases: ["semua barang sisa pas 3", "cuma gelas yang hampir habis"],
        hints: [
          "Angkanya untuk memutuskan, namanya untuk dicetak",
          "Di bacaan tadi, .items() memberi keduanya sekaligus, dan for punya nama untuk masing-masing",
          "Tulis for name, left in stock.items(), lalu if untuk left, dan cetak name di dalamnya",
        ],
      },
      {
        title: "Meleset berapa",
        prompt:
          "Slot demi slot, `guesses` berpasangan dengan `real`. Buat list `misses`, isinya tiap tebakan dikurangi harga aslinya",
        cases: ["ada tebakan yang pas"],
        hints: [
          "Kamu butuh isi pertama dari kedua list, lalu isi kedua dari keduanya, dan seterusnya",
          "zip memberimu sepasang nilai untuk tiap slot, dan kedua bagiannya bisa kamu beri nama",
          "Di dalam kurung siku: g - r, lalu for g, r in zip(guesses, real)",
        ],
      },
      {
        title: "Satu list lebih panjang",
        question:
          "Ada tiga nama, tapi cuma dua umur. Berapa kali loop-nya berjalan?",
        options: [
          "Tidak sama sekali, ini error",
          "Tiga kali, dan umur Citra jadi None",
          "Dua kali, dan Citra tidak ikut",
        ],
        why: "zip berhenti di ujung list yang paling pendek, dan tidak bilang apa-apa. zip(names, ages, strict=True) membuatnya jadi error, dan itu lebih aman kalau panjangnya memang harus sama",
      },
      {
        title: "Dua jawaban dari satu function",
        prompt:
          "`min` memberi nilai terkecil dari sebuah list dan `max` yang terbesar. Tulis isi `ends`, supaya baris-baris terakhir dapat keduanya",
        cases: ["harganya cuma satu"],
        hints: [
          "Baris di bawahnya membuka hasilnya jadi dua nama. Jadi apa yang harus dikembalikan?",
          "Function berhenti di return pertama, jadi kedua nilai harus ada di return yang sama",
          "Cukup satu return, isinya yang terkecil, koma, lalu yang terbesar",
        ],
      },
    ],
  },
  "named-arguments": {
    title: "Sebut namanya",
    summary: "Beri nama ke nilai saat memanggil function",
    blocks: [
      {
        title: "True di sini artinya apa",
        body: '`book("Ana", 2, True)` memang jalan, tapi tidak ada yang tahu `True` itu untuk apa. Jadi sebutkan: `window=True`. Nilai yang punya nama ditulis belakangan, urutannya bebas. Di baris `def`, parameter juga bisa diberi nilai bawaan, jadi boleh tidak diisi. Alat machine learning punya puluhan, dan orang cuma menulis yang mereka ubah.',
      },
      {
        title: "Kopi seperti biasa",
        prompt:
          "Kebanyakan orang mau satu shot dan tanpa gula, jadi mereka tidak perlu menyebutnya. Tulis baris pertama `coffee`, supaya ketiga panggilannya jalan",
        cases: ["ada yang menyebut ketiganya dengan urutan lain"],
        hints: [
          "Baris print memakai tiga nama. Mana yang selalu diisi di tiap panggilan?",
          "Nilai bawaan ditulis di baris def, pakai tanda sama dengan tepat setelah namanya",
          "Mulai dengan def coffee(size, lalu beri shots nilai bawaan 1 dan sugar nilai bawaan False. Akhiri dengan titik dua",
        ],
      },
      {
        title: "Cukup tandai mendesak",
        prompt:
          "Kirim teks `Server is down` ke tim sebagai pesan mendesak, dan biarkan pengaturan lain seperti adanya. Orang yang membaca kodemu harus bisa melihat apa yang dinyalakan",
        needs:
          "Ini jalan, tapi pembaca tidak tahu True itu untuk apa. Sebut namanya, dan jangan tulis yang tidak berubah",
        hints: [
          "Dari empat pengaturan, cuma dua yang perlu kamu isi",
          "Tanpa nama, nilai kedua akan masuk ke to. Padahal yang itu mau kamu lewati",
          "Panggil send dengan teksnya, lalu setelah koma urgent=True",
        ],
      },
      {
        title: "Panggilan yang error",
        question: "Mana dari panggilan ini yang error?",
        options: [
          'trip("Solo", hotel=True)',
          'trip(days=2, city="Solo")',
          'trip(days=5, "Solo")',
        ],
        why: "Nilai tanpa nama dibaca dari urutannya, jadi harus ditulis duluan. Setelah ada nilai yang pakai nama, Python tidak bisa tahu lagi urutan berikutnya yang mana",
      },
      {
        title: "Baca kode orang lain",
        question:
          "Baris ini dari sebuah program machine learning. Alatnya punya lebih dari sepuluh pengaturan. Apa yang bisa kamu tahu dari baris ini?",
        options: [
          "Kebanyakan pengaturannya belum diisi, jadi belum bisa jalan",
          "Semua pengaturan lain memakai nilai bawaannya",
          "max_depth harus ditulis pertama, karena paling penting",
        ],
        why: "Semua pengaturan punya nilai bawaan, jadi yang tertulis cuma yang sengaja dipilih orang. Kalau pakai nama, urutannya tidak berarti apa-apa",
      },
    ],
  },
  "two-tags": {
    title: "Dua label di satu list",
    summary: "Cari tahu kenapa sebuah list berubah sendiri",
    blocks: [
      {
        title: "Label baru bukan list baru",
        body: "Variabel itu label nama. `b = a` menempelkan label kedua di list yang sama, bukan membuat list baru. Jadi yang kamu tambahkan lewat `b` juga ada di `a`. `a.copy()` baru membuat list lain, dengan isi yang sama. Angka dan teks tidak bisa diubah, jadi di sana kamu tidak pernah merasakannya: yang pindah cuma labelnya.",
      },
      {
        title: "Besok ada sup",
        prompt:
          "Menu besok sama dengan menu hari ini, ditambah `soup` di ujungnya. Buat `tomorrow`, dan jangan ubah menu hari ini",
        cases: ["hari ini cuma ada mi"],
        hints: [
          "Kalau today ikut berubah, berarti kedua nama itu menempel di list yang sama",
          "Buat dulu list sendiri untuk besok. Caranya ada di bacaan tadi",
          "Isi tomorrow dengan today.copy(). append tidak mengembalikan apa-apa, jadi supnya masuk di baris sendiri: tomorrow.append",
        ],
      },
      {
        title: "Diubah atau diganti",
        prompt:
          "`b = a` memberi satu nilai dua nama. Isi nilainya untuk melihat kapan kedua nama ikut berubah",
        asks: [
          "`b + 1` membuat angka baru, dan cuma nama `b` yang pindah ke situ. `a` tetap di angka yang lama",
          "`append` mengubah list-nya sendiri. `first` dan `second` adalah dua nama untuk list yang sama",
          "`+` membuat list baru, dan cuma nama `second` yang pindah ke situ. List yang lama tidak berubah di baris ini",
        ],
      },
      {
        title: "List yang ingat terus",
        body: "Python membuat nilai bawaan cuma sekali, waktu membaca baris `def`, bukan tiap kali function dipanggil. Kalau nilai bawaannya list, semua panggilan memakai list yang sama itu, dan isinya terus bertambah. Karena itu orang memakai `None`, lalu membuat list baru di dalamnya. `is None` mengecek apakah sebuah nilai itu `None`.",
        code: "# salah: satu list untuk semua panggilan\ndef note(text, notes=[]):\n    notes.append(text)\n    return notes\n\nprint(note(\"call Ana\")) # ['call Ana']\nprint(note(\"buy tea\")) # ['call Ana', 'buy tea']",
      },
      {
        title: "Keranjang baru untuk tiap orang",
        prompt:
          "Orang yang datang tanpa keranjang dapat keranjang baru yang kosong. Yang membawa keranjang tetap memakai miliknya. Tulis baris yang kurang",
        cases: ["ada yang membawa keranjang kosong sendiri"],
        hints: [
          "Dari dua jenis panggilan itu, cuma satu yang butuh list baru",
          "Apa isi cart kalau tidak ada yang mengisinya? Cek persis nilai itu, karena keranjang kosong juga keranjang",
          "Pakai if untuk mengecek apakah cart itu None, dan di dalamnya isi cart dengan list kosong baru",
        ],
      },
    ],
  },
  "read-a-file": {
    title: "Baca file",
    summary: "Ambil baris dari file dan angka dari teks",
    blocks: [
      {
        title: "Tabel dari teks biasa",
        body: "File .csv itu tabel dalam bentuk teks: satu baris per data, dipisah koma, dan nama kolomnya di paling atas. `import csv` mengambil alat untuk membacanya. `with open` membuka file, lalu menutupnya lagi saat bloknya selesai. `DictReader` mengubah tiap baris jadi dictionary. Semua isinya teks, jadi harus diubah jadi angka dengan `int` dan `float`.",
        code: '# team.csv diawali dengan:\n# name,age\n# Ana,31\nimport csv\n\nwith open("team.csv") as f:\n    for row in csv.DictReader(f):\n        print(row["name"]) # Ana\n        print(int(row["age"]) + 1) # 32',
      },
      {
        title: "Bacakan menunya",
        prompt:
          "Cetak tiap minuman di menu dengan harga di belakangnya, masing-masing di barisnya sendiri",
        cases: ["minumannya bertambah satu", "harganya ada di kolom pertama"],
        hints: [
          "Buka file-nya, lalu datangi barisnya satu per satu. Tiap baris mengenal isinya lewat nama di baris pertama file",
          "Bacaan tadi melakukan hal yang sama dengan file lain. Perhatikan spasinya: loop ada di dalam with, dan print ada di dalam loop",
          'with open("menu.csv") as f, di dalamnya for row in csv.DictReader(f), lalu di dalamnya lagi cetak row["drink"] dan row["price"]',
        ],
      },
      {
        title: "Dua kali harganya",
        question: "Di file itu harga teh 3. Apa yang dicetak kode ini?",
        options: ["6", "33", "Error"],
        why: "Yang keluar dari file itu teks, dan teks dikali 2 berarti teksnya ditulis dua kali. Tidak ada error, cuma angkanya salah, jadi ubah dulu jadi angka",
      },
      {
        title: "Pemasukan hari itu",
        prompt:
          "Tiap baris di file adalah satu pesanan. Jumlahkan pemasukan semuanya, yaitu harga dikali jumlah gelasnya",
        cases: ["harinya sepi", "ada tiga pesanan"],
        hints: [
          "Ini total yang bertambah di dalam loop, dan loop-nya menelusuri baris file",
          "Kedua kolom itu teks. Harga bisa punya titik, jumlah gelas tidak",
          'Di dalam loop, tambahkan float(row["price"]) dikali int(row["cups"]) ke total',
        ],
      },
      {
        title: "Setelah bloknya selesai",
        question: "Loop-nya tidak ada di dalam `with`. Apa yang terjadi?",
        options: ["Error", "Mencetak semua minuman", "Tidak mencetak apa-apa"],
        why: "DictReader baru membaca sebuah baris saat loop memintanya, dan waktu itu file-nya sudah ditutup. Taruh loop-nya di dalam with, atau simpan dulu semua baris dengan list(csv.DictReader(f))",
      },
    ],
  },
  "when-it-goes-wrong": {
    title: "Saat ada yang salah",
    summary: "Lewati satu baris rusak tanpa menutupi kesalahan asli",
    blocks: [
      {
        title: "Jaring di bawah satu langkah",
        body: '`float("n/a")` menghentikan seluruh programmu dengan `ValueError`. Taruh baris itu di dalam `try`, dan Python melompat ke `except`, lalu lanjut ke baris di bawahnya. Tulis nama error yang kamu duga di sana, karena cuma jenis itu yang ditangkap. `except` tanpa nama ikut menangkap salah ketikmu sendiri, dan tidak ada yang bakal tahu.',
        code: 'for text in ["3.5", "n/a", "4"]:\n    try:\n        print(float(text))\n    except ValueError:\n        print("skipped", text)\n# 3.5\n# skipped n/a\n# 4.0',
      },
      {
        title: "Jumlahkan yang bisa dijumlahkan",
        prompt:
          "Ada harga yang tidak pernah diisi. Jumlahkan yang berupa angka, dan hitung sisanya di `skipped`",
        needs:
          "Angkanya sudah benar, tapi jaring ini juga menangkap salah ketikmu sendiri. Tulis nama error yang kamu duga",
        cases: ["semua harganya beres", "yang pertama rusak"],
        hints: [
          "Satu harga rusak tidak boleh menghentikan yang lain. Jadi jaringnya dipasang di luar loop atau di dalamnya?",
          "Di dalam loop, coba tambahkan angkanya. Hitungan yang dilewati terjadi di except",
          "for text in prices, lalu try dengan total += float(text), lalu except ValueError dengan skipped += 1",
        ],
      },
      {
        title: "Uangnya ke mana",
        question:
          "Ada salah ketik di kode ini, dan `pass` artinya tidak melakukan apa-apa. Apa yang kamu lihat waktu dijalankan?",
        options: ["3.0", "Error soal flaot", "0"],
        why: "Tiap putaran gagal karena salah ketik itu, dan except tanpa nama menyembunyikannya. Dengan except ValueError, error-nya langsung kelihatan",
      },
      {
        title: "Berhenti sebelum makin parah",
        body: "Ada kesalahan yang tidak merusak apa-apa. Diskon 500 persen cuma menghasilkan harga di bawah nol, dan baru ketahuan sebulan kemudian. `raise` langsung berhenti di situ, dengan error buatanmu dan teks yang menjelaskan apa yang salah. Yang memanggil function-mu bisa menangkapnya, atau memperbaiki nilai yang dikirim.",
      },
      {
        title: "Diskon yang masuk akal",
        prompt:
          "Diskon itu antara 0 dan 100, dan kedua ujungnya boleh. Selain itu, berhenti dengan ValueError yang bilang `not a discount`. Di bawahnya, `as error` memberi nama ke error itu, supaya teksnya bisa dicetak",
        cases: [
          "diskonnya 0, 100, -1, atau 101 persen",
          "diskonnya 12.5 persen",
        ],
        hints: [
          "Cek nilainya sebelum baris yang memakainya",
          "Diskon bisa salah dengan dua cara: terlalu rendah atau terlalu tinggi. Lalu raise, seperti di bacaan tadi",
          'Kalau percent di bawah 0 atau di atas 100, raise ValueError("not a discount")',
        ],
      },
      {
        title: "Tangkap atau biarkan",
        question:
          "Kamu membaca file berisi 900 pesanan untuk sebuah laporan. Apa yang kamu lakukan dengan masing-masing ini?",
        groups: ["Lewati dan hitung", "Biarkan berhenti"],
        items: [
          {
            text: "Satu pesanan berisi tanda tanya di tempat harganya",
            why: "Dari 900 baris cuma satu yang rusak, dan kamu tahu persis error-nya apa. Laporannya bisa bilang ada yang kurang",
          },
          {
            text: "Kolom yang kamu baca ternyata bernama `cost` di file ini",
            why: "Ini gagal di semua 900 baris, jadi laporannya kosong tapi kelihatan selesai",
          },
          {
            text: "Ada tanggal yang isinya 30 Februari",
            why: "Ada yang salah ketik di satu baris. Sisanya tetap bagus, asal kamu bilang berapa yang tidak ikut",
          },
          {
            text: "File-nya tidak ada",
            why: "Tidak ada yang bisa dilaporkan, jadi error adalah jawaban yang jujur",
          },
          {
            text: "Kodemu sendiri memanggil function dengan nama yang salah",
            why: "Ini bug, bukan data yang rusak. Kamu mau langsung tahu",
          },
        ],
        hint: "Yang rusak cuma satu baris, atau seluruh pekerjaannya?",
      },
    ],
  },
  "use-whats-there": {
    title: "Pakai yang sudah ada",
    summary: "Ambil kode yang sudah ditulis orang lain",
    blocks: [
      {
        title: "Satu kotak alat untuk tiap urusan",
        body: "Modul itu file berisi kode siap pakai, dan Python membawa sekitar 200. `import statistics` mengambil satu kotak penuh, dan namanya kamu tulis di depan tiap alatnya. `from collections import Counter` mengambil satu alat saja, tanpa kotaknya. `Counter` menghitung berapa kali tiap nilai muncul di list. Tanggal yang dibuat dari teks bisa memberi tahu bulannya.",
      },
      {
        title: "Yang paling laku",
        prompt:
          "Cetak minuman yang paling banyak terjual, dan berapa kali. `most_common` dari bacaan tadi memberi list berisi satu pasangan",
        cases: ["yang paling laku cokelat"],
        hints: [
          "Menghitung sendiri butuh dictionary dan loop. Untuk ini sudah ada alatnya, tapi harus diambil dulu",
          "most_common(1) itu list, isi pertamanya sepasang nilai, dan pasangan bisa dibuka jadi dua nama",
          "Import Counter dari collections. Lalu name, times = Counter(sold).most_common(1)[0], dan cetak keduanya",
        ],
      },
      {
        title: "Satu pesanan besar",
        question:
          "Empat orang membeli minuman dan satu orang membeli mesin kopi. Angka mana yang menggambarkan penjualan biasa?",
        options: [
          "Rata-ratanya, 20.4",
          "Mediannya, 3",
          "Dua-duanya, artinya sama saja",
        ],
        why: "Tidak ada yang membayar sekitar 20.4. Satu nilai besar menarik rata-ratanya ke atas, sedangkan median cuma melihat siapa yang di tengah",
      },
      {
        title: "Berapa hari di jalan",
        prompt:
          "Cetak berapa hari paketnya di jalan. Tanggal dikurangi tanggal menghasilkan rentang waktu, dan `.days` adalah jumlah harinya, tanpa tanda kurung",
        cases: [
          "tahunnya 2024, saat Februari punya 29 hari",
          "paketnya sampai di hari yang sama",
        ],
        hints: [
          "Menghitung hari tiap bulan sendiri bakal meleset di Februari. Biarkan tanggalnya yang menghitung",
          "sent dan arrived masih berupa teks. Bacaan tadi mengubah teks seperti itu jadi tanggal",
          "Kurangi date.fromisoformat(arrived) dengan date.fromisoformat(sent), lalu cetak .days dari hasilnya",
        ],
      },
      {
        title: "File buatanmu sendiri",
        prompt:
          "`tax.py` juga modul, karena file Python mana pun di sebelah file-mu bisa di-import. Pakai function di dalamnya untuk mencetak harga barang 50 setelah pajak",
        cases: ["pajaknya naik jadi 20"],
        hints: [
          "Caranya sama dengan modul bawaan Python. Namanya nama file tanpa .py",
          "Setelah import tax, function-nya masih di dalam kotak. Bagaimana cara memakai alat yang ada di dalam kotak?",
          "Import tax, lalu cetak tax.with_tax(50)",
        ],
      },
    ],
  },
  classes: {
    title: "Object buatanmu sendiri",
    summary: "Satukan data dengan kode yang mengolahnya",
    blocks: [
      {
        title: "Satu cetakan banyak kue",
        body: "Class itu cetakan kue. Kamu menulisnya sekali, dan tiap kali dipanggil kamu dapat object dengan isinya sendiri. `__init__` jalan saat sebuah object dibuat dan menaruh nilai awalnya. `self` adalah object yang sedang kamu pegang. Function di dalam class disebut method, dan `self` diisikan oleh Python.",
      },
      {
        title: "Tangki air baru",
        prompt:
          "Tulis class `Tank`. Tangki baru diberi `size` dan mengingatnya, dan isinya mulai dari 0 `liters`",
        cases: ["ada dua tangki"],
        hints: [
          "Bentuknya sama dengan kue di bacaan tadi: satu baris class, dan di dalamnya function yang jalan saat sebuah object dibuat",
          "size = size saja akan hilang begitu function selesai. Nilai baru bertahan kalau ditaruh di object-nya",
          "class Tank, di dalamnya def __init__(self, size), dan di dalamnya lagi dua baris: size ke self.size dan 0 ke self.liters",
        ],
      },
      {
        title: "Tidak pernah meluap",
        prompt:
          "Tulis isi `fill`, supaya air di tangki bertambah. Yang tidak muat tumpah, jadi isinya tidak pernah lebih dari ukurannya",
        cases: ["ada dua tangki", "dua ember kecil ternyata kebanyakan"],
        hints: [
          "Ada dua hal yang mengubah airnya: ada yang masuk, dan ada yang tumpah",
          "Air dan ukurannya sama-sama ada di self. Nama tanpa self cuma ada di dalam function ini",
          "Tambahkan amount ke self.liters. Kalau lebih dari self.size, isi self.liters dengan self.size",
        ],
      },
      {
        title: "Tangki yang satunya",
        question: "Apa yang dicetak kode ini?",
        options: ["10", "Error", "0"],
        why: "Tiap kali Tank dipanggil, jadi object baru dengan liters sendiri. Baru kalau ditulis b = a, satu tangki punya dua nama",
      },
      {
        title: "Model itu object",
        prompt:
          "Alat machine learning bentuknya begini: `fit` mempelajari sesuatu lalu menyimpannya, `predict` memakainya nanti. Yang ini malas dan menebak rata-rata untuk semua rumah. Alat begini minta tabel, jadi tiap rumah punya barisnya sendiri. Tulis isi `predict`, supaya dia mengembalikan list berisi satu tebakan untuk tiap rumah",
        cases: ["dia belajar dari harga lain dan menebak untuk satu rumah"],
        hints: [
          "Yang ditemukan fit masih tersimpan di object-nya",
          "Tebakannya selalu sama, sebanyak jumlah barisnya. Kamu sudah tahu cara singkat membuat list dari list lain",
          "Return sebuah list dalam satu baris: self.average, for row in rows",
        ],
      },
      {
        title: "Class atau dictionary",
        question: "Masing-masing ini lebih cocok pakai apa?",
        groups: ["Dictionary", "Class"],
        items: [
          {
            text: "Satu baris dari file, yang dibaca sekali lalu dicetak",
            why: "Cuma beberapa nilai yang punya nama. Tidak ada yang butuh kode sendiri",
          },
          {
            text: "Keranjang yang bisa ditambah, dikurangi, dan ditotal, dipakai di seluruh program",
            why: "Data yang sama selalu datang bersama tiga tindakan yang sama, jadi semuanya cocok di satu tempat",
          },
          {
            text: "Sisa stok untuk tiap barang",
            why: "Kamu mencari angka lewat nama yang baru diketahui saat program jalan",
          },
          {
            text: "Sesuatu yang belajar dulu dari data, lalu menjawab pertanyaan",
            why: "Dia harus ingat apa yang dipelajarinya di antara dua panggilan, dan jumlahnya bisa lebih dari satu",
          },
          {
            text: "Jawaban dari server: nama, kota, dan umur",
            why: "Datangnya sudah berupa nama dengan nilai, dan kamu cuma membacanya",
          },
        ],
        hint: "Apakah ini cuma nilai yang punya nama, atau selalu ada tindakan yang ikut bersamanya?",
      },
    ],
  },
  "numbers-in-bulk": {
    title: "Banyak angka sekaligus",
    summary: "Lakukan hal yang sama ke semua angka sekaligus",
    blocks: [
      {
        title: "Sekali gerak untuk semuanya",
        body: "NumPy itu kotak alat yang jadi dasar sebagian besar machine learning di Python. Array-nya adalah deretan angka yang dihitung sekaligus: `prices * 2` menggandakan semuanya, tanpa loop. Syarat juga dicek untuk tiap angka. `True` dihitung 1 dan `False` 0, jadi rata-rata sebuah syarat adalah porsi yang lolos, dan 0.5 berarti separuhnya. Namanya biasa disingkat `np`.",
      },
      {
        title: "List dan array",
        question: "Apa yang dicetak kedua baris ini?",
        options: [
          "[1, 2, 1, 2], lalu [2 4]",
          "[2, 4], lalu [2 4]",
          "[1, 2, 1, 2] dua-duanya",
        ],
        why: "List itu rak untuk apa saja, jadi dikali 2 artinya raknya jadi dua. Array itu angka, jadi dikali 2 ya dihitung. Kalau hasil cetaknya tanpa koma, itu array",
      },
      {
        title: "Kecilkan ukurannya",
        prompt:
          "Buat `small`, isinya tiap ukuran dibagi ukuran terbesar, supaya semuanya ada di antara 0 dan 1",
        cases: ["yang terbesar ada di depan"],
        hints: [
          "Pembagiannya berlaku untuk semuanya sekaligus, jadi di sini tidak ada loop",
          "Bacaan tadi menunjukkan cara menanyakan angka terbesar ke sebuah array",
          "small itu sizes dibagi sizes.max()",
        ],
      },
      {
        title: "Meleset berapa dalam satu angka",
        prompt:
          "Cetak seberapa meleset semua tebakan ini dalam satu angka: rata-rata dari tiap selisih yang dikuadratkan. Dua array dikurangkan slot demi slot, dan `** 2` mengalikan sebuah angka dengan dirinya sendiri",
        cases: ["semua tebakannya pas", "satu tebakan 10 terlalu tinggi"],
        hints: [
          "Ada tiga langkah kecil: selisihnya, masing-masing dikuadratkan, lalu rata-ratanya",
          "Pengurangannya duluan, jadi butuh tanda kurung sendiri sebelum ** 2",
          "Cetak np.mean dari (guesses - real) ** 2",
        ],
      },
      {
        title: "Cuma telepon yang lama",
        prompt:
          "Di dalam kurung siku, sebuah syarat menyisakan cuma yang lolos: `a[a > 4]`. Cetak berapa telepon yang lebih dari 10 menit, lalu rata-rata lamanya",
        cases: ["hampir semua orang menelepon lama"],
        hints: [
          "Ambil dulu array berisi yang lama-lama. Setelah itu tinggal dua pertanyaan pendek",
          "Syaratnya masuk ke dalam kurung siku, dan nama array-nya ditulis lagi di sana",
          "Simpan calls[calls > 10] di variabel. Cetak len-nya, lalu .mean()-nya",
        ],
      },
      {
        title: "Satu yang bukan angka",
        question:
          "Ada yang mengetik `nan` di sebuah file. `float` menerimanya, dan artinya bukan angka. Apa yang dicetak kode ini?",
        options: ["3.0", "nan", "Error"],
        why: "Apa pun yang dihitung dengan nan jadi nan, tanpa error, jadi try tidak menangkapnya. np.isnan(heights) memberi tahu letaknya. Cari dulu sebelum percaya pada sebuah rata-rata",
      },
      {
        title: "Tiga lawan dua",
        question: "Apa yang dicetak kode ini?",
        options: ["[11 22  3]", "Error", "[11 22]"],
        why: "Array dijumlahkan slot demi slot, dan angka 3 tidak punya pasangan. zip akan membuangnya diam-diam, sedangkan NumPy berhenti dan menyebut kedua ukurannya. Ada ukuran lain yang tetap cocok, dan itu dibahas di Ukuran yang cocok",
      },
    ],
  },
  "rows-and-columns": {
    title: "Baris dan kolom",
    summary: "Ambil satu kolom dan peras tabel ke arah yang benar",
    blocks: [
      {
        title: "Diperas ke arah mana",
        body: "Tabel itu array berisi baris, dan `shape` memberi tahu jumlah baris dan kolomnya. `t[0]` baris pertama. `t[:, 1]` kolom 1, karena `:` artinya semua baris. Menjumlahkan bisa ke dua arah. `axis=0` memeras semua baris jadi satu, jadi hasilnya satu angka per kolom. `axis=1` memeras kolomnya, jadi hasilnya satu angka per baris.",
        code: "import numpy as np\n\n# satu baris per hari: teh, latte\nt = np.array([[3, 10], [5, 20], [4, 30]])\nprint(t.shape) # (3, 2)\nprint(t[0]) # [ 3 10]\nprint(t[:, 1]) # [10 20 30]\nprint(t.sum(axis=0)) # [12 60]\nprint(t.sum(axis=1)) # [13 25 34]",
      },
      {
        title: "Jadi berapa angka",
        question:
          "`houses` punya 200 baris dan 3 kolom: ukuran, kamar, dan harga. `houses.mean(axis=0)` menghasilkan berapa angka?",
        options: ["1", "3", "200"],
        why: "axis=0 memeras 200 baris jadi satu, jadi yang tersisa rata-rata tiap kolom. axis=1 akan mencampur ukuran, kamar, dan harga satu rumah, dan itu tidak ada artinya",
      },
      {
        title: "Harga per meter persegi",
        prompt:
          "Kolomnya ukuran, kamar, dan harga. Cetak harga per meter persegi tiap rumah, semuanya sekaligus",
        cases: ["ada dua rumah lain"],
        hints: [
          "Ini satu kolom dibagi kolom lain",
          "houses[2] itu satu rumah utuh. Untuk kolom, tulis dulu semua baris, baru nomor kolomnya",
          "Cetak houses[:, 2] dibagi houses[:, 0]",
        ],
      },
      {
        title: "Skala sendiri untuk tiap kolom",
        prompt:
          "Ukurannya sampai 200 dan kamarnya sampai 4. Buat `scaled`, dengan tiap kolom dibagi angka terbesarnya sendiri. Baris yang berisi satu angka per kolom dipakai NumPy untuk tiap baris tabel",
        cases: ["angkanya lain"],
        hints: [
          "Kamu butuh dua angka terbesar, satu untuk tiap kolom",
          "max juga menerima axis, sama seperti sum. Mana yang menyisakan satu angka per kolom?",
          "scaled itu table dibagi table.max(axis=0)",
        ],
      },
      {
        title: "Hujan per minggu",
        question:
          "`rain` punya satu baris per minggu dan satu kolom per hari. Kamu mau total tiap minggu. Mana yang benar?",
        options: ["rain.sum(axis=1)", "rain.sum(axis=0)", "rain.sum()"],
        why: "Yang harus diperas jadi satu itu harinya, dan hari ada di kolom. axis=0 malah menjumlahkan semua hari Senin, semua hari Selasa, dan seterusnya",
      },
      {
        title: "Baris yang lolos",
        prompt:
          "Syarat untuk satu kolom bisa memilih baris utuh. Cetak rata-rata harga rumah yang punya 3 kamar atau lebih. Kolomnya ukuran, kamar, dan harga",
        cases: ["rumah terbesarnya justru kamarnya sedikit"],
        hints: [
          "Sisakan dulu baris yang kamu butuhkan, baru lihat satu kolomnya",
          "Syaratnya soal kamar, jadi soal houses[:, 1]. Tulis di dalam kurung siku setelah houses",
          "Simpan houses[houses[:, 1] >= 3] di variabel, lalu cetak rata-rata kolom 2-nya",
        ],
      },
    ],
  },
  "shapes-that-fit": {
    title: "Ukuran yang cocok",
    summary: "Potong tabel untuk model dan temukan ukuran yang salah",
    blocks: [
      {
        title: "Yang diketahui dan yang ditebak",
        body: "Model butuh dua hal: tabel berisi yang kamu tahu, dan sederet angka berisi jawabannya. Biasanya diberi nama `X` dan `y`. Keduanya dipotong dari satu tabel dengan `:`. `t[:2]` semua baris sebelum baris 2, dan `t[:, :2]` semua kolom sebelum kolom 2. Menghitung dari belakang juga bisa, jadi `:-1` artinya semua kecuali yang terakhir.",
        code: "import numpy as np\n\n# ukuran, kamar, harga\nt = np.array([\n    [50, 2, 200],\n    [90, 3, 350],\n    [70, 3, 280],\n])\nprint(t[:2]) # dua rumah pertama\nprint(t[:, :2]) # ukuran dan kamar\nprint(t[:, -1]) # [200 350 280]\nprint(t[:, -1].shape) # (3,)",
      },
      {
        title: "Siap untuk model",
        prompt:
          "Kolom terakhir itu harga, dan sisanya yang kamu tahu soal rumahnya. Potong `houses` jadi `X` dan `y`, untuk tabel dengan jumlah kolom berapa pun",
        cases: ["kolomnya bertambah satu"],
        hints: [
          "Keduanya mengambil semua baris. Bedanya cuma di kolom",
          "Tabelnya bisa melebar, jadi hitung dari belakang. Yang satu cuma satu kolom, yang lain semua kolom sebelum itu",
          "X itu houses[:, :-1] dan y itu houses[:, -1]",
        ],
      },
      {
        title: "Angka 1 bisa melar",
        body: "NumPy membandingkan dua ukuran dari kanan. Tiap pasang harus sama, atau salah satunya 1, dan yang 1 itu dipakai berulang-ulang. Jadi tabel `(200, 3)` cocok dengan baris `(3,)`. Akibatnya, ukuran yang tertukar bisa lolos tanpa error. `(3, 1)` itu tabel dengan satu kolom, dan `(3,)` itu sebuah baris. Kalau digabung, keduanya melar jadi tabel 3 kali 3.",
      },
      {
        title: "Tebakannya pas tapi masih ada loss",
        question:
          "Semua tebakan di sini persis benar, tapi loss-nya bukan 0. Apa yang terjadi?",
        options: [
          "Angkanya dibulatkan, jadi loss tidak pernah pas 0",
          "np.mean butuh axis kalau isinya tabel",
          "Tiap tebakan dibandingkan dengan semua angka asli",
        ],
        why: "Kedua ukuran itu melar jadi 9 selisih, dan cuma 3 di antaranya yang membandingkan tebakan dengan jawabannya sendiri. Tidak ada error, cuma angkanya salah. Kalau sebuah loss terasa aneh, cetak dulu kedua ukurannya",
      },
      {
        title: "Pasangan yang benar",
        prompt:
          "Ada alat yang memberi tebakannya sebagai tabel satu kolom. Cetak lagi loss-nya, dengan tiap tebakan cuma dipasangkan dengan harga aslinya sendiri",
        cases: ["semua tebakannya benar"],
        hints: [
          "Yang satu tabel dan yang lain sebuah baris. Keduanya harus dibuat sejenis dulu",
          "Tabelnya cuma punya satu kolom. Ambil kolom itu, dan kamu dapat sederet angka",
          "Pakai guesses[:, 0], bukan guesses. Sisanya rata-rata dari tiap selisih yang dikuadratkan",
        ],
      },
      {
        title: "Potongan dari tabel",
        question: "Apa yang dicetak kode ini?",
        options: ["[ 1 99]", "[ 1 10]", "Error"],
        why: "Potongan yang diambil dengan : itu label kedua di angka yang sama, bukan salinan, jadi tabelnya ikut berubah. Tulis t[:, 1].copy() kalau mau mengubahnya sendiri",
      },
    ],
  },
  "checkpoint-intermediate": {
    title: "File penjualan yang berantakan",
    summary: "Baca, lewati baris rusak, dan laporkan per bulan",
    blocks: [
      {
        title: "Gerobak kopi Dewi",
        body: "Dewi jualan minuman dari gerobak. Sepupunya mengetik penjualan tiga bulan ke sebuah file, larut malam. Di sana-sini ada harga yang kosong, dan ada satu tanggal yang tidak pernah ada. Dewi mau tahu pemasukan tiap bulan dan minuman mana yang paling menghasilkan. Dia juga mau tahu berapa baris yang terpaksa kamu lewati, karena total yang menyembunyikan itu tidak jujur.",
      },
      {
        title: "Satu baris dulu",
        prompt:
          "Semua nilai di `row` berupa teks. Tulis isi `read`, supaya dia mengembalikan tiga nilai: nomor bulannya, minumannya, dan uang yang masuk. Kurang dari 1 gelas berarti salah, jadi berhenti dengan ValueError yang bilang `no cups`",
        cases: ["ada 10 teh di bulan Desember", "gelasnya -3"],
        hints: [
          "Yang masuk empat teks, dan yang keluar tiga nilai sekaligus",
          "Ubah dulu jumlah gelasnya jadi angka, karena pengecekannya butuh itu. Tanggal yang dibuat dari teks tahu bulannya sendiri",
          'Raise ValueError("no cups") kalau int(row["cups"]) di bawah 1. Lalu return date.fromisoformat(row["date"]).month, minumannya, dan float(row["price"]) dikali gelasnya',
        ],
      },
      {
        title: "Baca sampai habis",
        prompt:
          "Tulis isi `load`. Dia membaca file bernama `name`, lalu mengembalikan list berisi hasil `read` untuk tiap baris yang bagus, dan jumlah baris yang nilainya salah. Kalau satu kolom hilang sama sekali, error-nya harus tetap muncul",
        cases: ["baris pertama rusak dan sisanya bagus"],
        hints: [
          "Ini loop untuk sebuah file, dengan jaring di dalamnya, dan dua hal untuk dikembalikan",
          "read berhenti dengan ValueError untuk harga kosong, tanggal yang tidak ada, dan 0 gelas. Kolom yang hilang itu KeyError. Mana yang kamu tangkap?",
          "Mulai rows sebagai list kosong dan skipped dari 0. Di dalam with open(name) dan loop-nya, coba append read(row), dan kalau ValueError tambah skipped dengan 1. Return keduanya setelah with",
        ],
      },
      {
        title: "Susun jadi tabel",
        prompt:
          '`table` punya satu baris per bulan dan satu kolom per minuman. Telusuri `rows` dan tambahkan uang tiap barisnya ke tempatnya. Januari masuk ke baris 0, dan `DRINKS.index("latte")` memberi nomor kolom latte',
        cases: ["satu minuman terjual dua kali di bulan yang sama"],
        hints: [
          "Tiap baris punya tiga bagian, dan dua di antaranya menentukan tempat untuk yang ketiga",
          "Buka ketiganya di for. Bulan dihitung dari 1, sedangkan baris tabel dari 0",
          "Di dalam loop, tambahkan money ke table[month - 1, DRINKS.index(drink)]. Kalau cuma pakai tanda sama dengan, penjualan kedua menghapus yang pertama",
        ],
      },
      {
        title: "Laporan untuk tiap bulan",
        prompt:
          "Tulis class `Report`. Dia dibuat dari sebuah tabel dan nama kolom-kolomnya. `months()` mengembalikan total tiap bulan. `best()` mengembalikan nama minuman yang paling banyak menghasilkan. Untuk array, `.argmax()` memberi tahu angka terbesarnya ada di slot berapa",
        cases: ["ada dua laporan bersebelahan"],
        hints: [
          "Kedua method butuh tabelnya, jadi tabel itu harus tersimpan di object-nya",
          "Total per bulan memeras kolom, dan total per minuman memeras baris. Untuk yang terbaik, cari dulu slotnya, baru namanya",
          "Simpan kedua nilainya di self. months mengembalikan self.table.sum(axis=1). best memakai self.table.sum(axis=0).argmax() sebagai slot di self.drinks",
        ],
      },
      {
        title: "Laporan yang isinya nol",
        question:
          "Sepupu Dewi menulis versinya sendiri. Bulan April Dewi mengganti nama kolom `price` jadi `cost` di file-nya, dan sejak itu laporannya bilang 0 untuk semua bulan, tanpa error sama sekali. Jelaskan ke dia kenapa tidak ada yang melihat error, dan apa yang harus dia ubah",
        sample:
          "except-mu tidak punya nama, jadi semua error ditangkap. Setelah kolomnya ganti nama, read gagal dengan KeyError di tiap baris, dan kodemu diam-diam melewati semuanya. Jadi list-nya tetap kosong dan tiap bulan jadi 0. Tulis except ValueError. Baris dengan harga rusak tetap dilewati, tapi kolom yang hilang menghentikan program dengan error yang bisa dibaca. Hitung juga baris yang dilewati dan tampilkan angkanya, supaya langsung kelihatan kalau ada yang aneh.",
      },
    ],
  },
}
