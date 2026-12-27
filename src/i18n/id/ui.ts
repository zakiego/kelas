import type { Ui } from "../en"
import { explainError, explainType } from "./errors"

// The glossary and the tone rules are in DESIGN.md, under Languages.
const KINDS: Partial<Record<string, string>> = { text: "teks", number: "angka" }
const kind = (k: string) => KINDS[k] ?? k

export const ui: Ui = {
  settings: {
    title: "Pengaturan",
    language: "Bahasa",
    codeSize: "Ukuran kode",
    codeSizes: {
      xs: "Terkecil",
      s: "Kecil",
      m: "Standar",
      l: "Besar",
      xl: "Terbesar",
    },
  },

  nav: {
    home: "Beranda",
    roadmap: "Roadmap",
    paths: "Materi",
    main: "Utama",
    sidebar: "Sidebar",
    sidebarAbout: "Link ke semua halaman",
    toggleSidebar: "Buka tutup sidebar",
  },

  common: {
    start: "Mulai",
    continue: "Lanjut",
    back: "Kembali",
    done: "Selesai",
    close: "Tutup",
    loading: "Memuat",
    niceWork: "Mantap",
    showAnswer: "Lihat jawaban",
    check: "Periksa",
    correct: "Benar",
    right: "Benar.",
    notQuite: "Belum tepat.",
    tryAgain: "Coba lagi",
    run: "Jalankan",
    code: "Kode",
    minutes: (n) => `${n} menit`,
    lessons: (n) => `${n} pelajaran`,
    pathProgress: "Progres materi",
    roadmapProgress: "Progres roadmap",
  },

  meta: {
    title: "Kelas: belajar web sambil diutak-atik",
    description:
      "Pelajaran interaktif tentang cara kerja web, lengkap dengan animasi, kuis, dan kode yang bisa langsung dijalankan",
    landingTitle: "Kelas: paham cara kerja kode dengan mencobanya",
    landingDescription:
      "Pelajaran singkat soal hashing, TypeScript, dan Go yang bisa kamu mainkan di browser",
    imageAlt:
      "Kartu pelajaran Kelas: hello diganti jadi hellp dan hash-nya ikut berubah",
    home: "Beranda",
    paths: "Materi",
    signIn: "Masuk",
    roadmap: (title) => `Roadmap ${title}`,
  },

  notFound: {
    title: "Halaman tidak ditemukan",
    back: "Kembali ke pelajaran",
  },

  loadFailed: {
    title: "Halaman ini gagal dimuat",
    body: "Cek koneksimu, lalu coba lagi",
  },

  account: {
    label: "Akun",
    signIn: "Masuk",
    signOut: "Keluar",
  },

  login: {
    title: "Simpan progresmu",
    signedInAs: (name) => `Masuk sebagai ${name}`,
    keepLearning: "Lanjut belajar",
    soon: "Fitur masuk segera dibuka",
    github: "Lanjut dengan GitHub",
    google: "Lanjut dengan Google",
    notAllowed: "Akun ini tidak bisa masuk",
    failed: "Gagal masuk. Coba lagi",
  },

  landing: {
    title: "Paham cara kerja kode dengan mencobanya",
    subtitle: "Pelajaran singkat langsung di browser",
    startHashing: "Mulai dari hashing",
    continueLearning: "Lanjut belajar",
    seeAll: "Lihat semua materi",
    pick: "Pilih materi",
    madeBy: "Dibuat oleh Zakiego",
    firstLesson: (title) => `Pelajaran 1 · ${title}`,
    finishStep: "Selesaikan ini dulu",
    startLesson: "Mulai pelajaran 1",
  },

  home: {
    stepsLeft: (n) => `${n} langkah lagi`,
    now: "Sekarang",
    alsoStarted: "Materi lain yang sudah dimulai",
    pickAnother: "Pilih materi lain",
    finished: (path) => `Materi ${path} selesai`,
    allFinished: "Semua materi sudah selesai",
    review: "Ulangi materi",
  },

  roadmap: {
    doneOf: (n, total) => `${n} dari ${total} pelajaran`,
    stages: "Tahapan",
    here: "Kamu di sini",
  },

  path: {
    lessons: "Pelajaran",
    locked: "Terkunci",
    review: "Ulangi",
    open: "Buka",
    nextOnRoadmap: "Berikutnya di roadmap",
    backToPath: "Kembali ke materi",
    finishFirst: (title) => `Selesaikan ${title} dulu`,
    lessonComplete: "Pelajaran selesai",
    pathComplete: "Materi selesai",
    next: "Berikutnya",
    findAnother: "Cari materi lain",
    find: "Cari materi",
  },

  player: {
    leave: "Keluar dari pelajaran",
    progress: "Progres pelajaran",
    selectToAsk: "Pilih teks untuk menanyakannya",
    kinds: {
      read: "Pelajari",
      "hash-lab": "Coba",
      quiz: "Kuis",
      essay: "Jelaskan",
      code: "Tulis kode",
      write: "Tulis sendiri",
    },
  },

  read: { gotIt: "Paham" },

  quiz: { tryAnother: "Coba yang lain" },

  editor: {
    live: "langsung",
    symbols: "Simbol kode",
    suggestions: "Saran",
    suggested: (n) => `${n} saran`,
    suggestedKeys: (n) => `${n} saran, panah bawah untuk memilih`,
    format: "Rapikan",
    formatAbout: "Baris baru dan spasi",
    notes: {
      tidy: "Sudah rapi",
      unread:
        "Belum bisa dirapikan. Kodenya belum selesai atau ada salah ketik",
      offline: "Perapi kode gagal dimuat. Cek koneksimu, lalu coba lagi",
    },
  },

  exercise: {
    pass: "Lolos",
    fail: "Gagal",
    wanted: (want, got) => `harusnya ${want}, hasilnya ${got}`,
  },

  write: {
    label: "Kodemu",
    placeholder: "Tulis kodemu di sini",
    yours: "Hasil kodemu",
    shouldPrint: "Harusnya",
    nothing: "Kosong",
    offline:
      "Ada bagian aplikasi yang gagal dimuat, jadi percobaan ini tidak dihitung. Cek koneksimu, lalu tekan Jalankan lagi",
    hint: (n) => `Petunjuk ${n}.`,
    oneWay: "Ini salah satu cara menulisnya. Sekarang ketik sendiri",
    untyped: (name) => `${name} belum punya type`,
    alsoWhen: (when, want, got) =>
      `Kodemu juga harus benar kalau ${when}. Harusnya ${want ? `tercetak ${want}` : "tidak ada yang tercetak"}, tapi punyamu ${got ? `mencetak ${got}` : "tidak mencetak apa-apa"}`,
    alsoWhenError: (when, want, error) =>
      `Kodemu juga harus benar kalau ${when}. Harusnya ${want ? `tercetak ${want}` : "tidak ada yang tercetak"}, tapi punyamu error: ${error}`,
  },

  essay: {
    placeholder: "Pakai kata-katamu sendiri, bahasa Indonesia atau Inggris",
    left: (n) => `sisa ${n}`,
    yours: "Jawabanmu",
    sample: "Contoh jawaban",
    notYet: "Belum.",
    busy: "Kamu sudah memeriksa berkali-kali. Tunggu semenit, lalu coba lagi.",
    down: "Pemeriksaannya lagi bermasalah. Jawabanmu masih ada di sini, jadi coba lagi.",
    checking: "Memeriksa",
    compare: "Bandingkan sendiri",
    showSample: "Lihat contoh jawaban",
  },

  hashLab: {
    always: "Selalu 64 karakter",
    typeAnything: "Ketik apa saja",
    same: "Hash-nya sama",
    typeWord: (word) => `Ketik ${word}`,
    changed: "Satu huruf, hash baru",
    changeOne: (word) => `Ganti satu huruf dari ${word}`,
    hashOf: "Hash dari",
    input: "Teks yang mau di-hash",
    placeholder: "Ketik di sini",
    hash: "Hash",
    yours: "Hash dari yang kamu ketik",
    progress: "Karakter yang berubah",
    count: (n) => `${n} dari 64 berubah`,
    label: (hash) => `Hash ${hash}`,
  },

  board: {
    running: "Menjalankan kodemu…",
    used: (used, size) => `${used} dari ${size} bucket terpakai`,
    outside: (key, value, size) =>
      `\`${key}\` minta bucket \`${value}\`. Harus di bawah ${size}`,
    piled: (bucket) =>
      `Semua key menumpuk di bucket ${bucket}. Jumlahkan char code tiap huruf`,
    wrong: "Ada key yang salah bucket",
    fewer: "Kurangi bucket",
    more: "Tambah bucket",
    size: (n) => `${n} bucket`,
    none: "Tanpa bucket",
  },

  tutor: {
    ask: "Tanya AI",
    title: "Tutor AI",
    unlocked: "Jawaban terbuka",
    hintsOnly: "Petunjuk saja",
    newChat: "Obrolan baru",
    closeTutor: "Tutup tutor",
    window: {
      title: "Pindah dan ubah ukuran",
      position: "Posisi",
      corners: {
        "top-left": "Kiri atas",
        "top-right": "Kanan atas",
        "bottom-left": "Kiri bawah",
        "bottom-right": "Kanan bawah",
      },
      size: "Ukuran",
      sizes: { s: "Kecil", m: "Standar", l: "Besar" },
    },
    removeQuote: "Hapus kutipan",
    askThis: "Tanya soal ini…",
    askStep: "Tanya soal langkah ini…",
    message: "Kirim pesan ke tutor",
    stop: "Berhenti",
    send: "Kirim",
    thinking: "Berpikir…",
    stopped: "Dihentikan",
    failed: "Gagal membalas",
    refused: "Yang ini tidak bisa kubantu",
    simplerThis: "Jelaskan ini lebih sederhana",
    simplerStep: "Jelaskan langkah ini lebih sederhana",
    hint: "Kasih aku petunjuk",
    example: "Kasih aku contoh",
    answer: "Tunjukkan jawabannya dan kenapa itu benar",
    aboutPart: "Soal bagian pelajaran ini:",
  },

  faults: {
    line: (line, code, text) => `Baris ${line}: ${explainType(code, text)}`,
    stopped: (seconds) =>
      `Dihentikan setelah ${seconds} detik. Loop-nya tidak pernah selesai?`,
    noPart: (part) => `Tidak ada ${part} di yang kamu return`,
    noThumb: () => "Switch-nya belum punya thumb di dalam",
    ignoresOpen: () => "Dialog-nya tidak mengikuti open",
    appendText: () => "appendChild butuh elemen, bukan teks",
    insecureNone: () => "Browser menolak cookie SameSite=None tanpa Secure",
    notHeader: (line) =>
      `"${line}" bukan header. Header itu satu baris: namanya, titik dua, lalu isinya`,
    goQuotes: () => "Teks di Go pakai kutip ganda",
    goOpenText: () => "Ada teks yang belum ditutup kutipnya",
    goHasNo: (word) => `Go tidak punya ${word}`,
    goUnknown: (char) => `Go tidak mengerti ${char}`,
    goExpected: (want, found) =>
      `Harusnya ada ${want}, tapi ${found ? `yang ketemu ${found}` : "barisnya sudah habis"}`,
    goUnexpected: (token) => `${token} tidak cocok di sini`,
    goAdd: (a, b) => `Go tidak bisa menjumlahkan ${kind(a)} dan ${kind(b)}`,
    goBrace: () => "Taruh { di baris yang sama",
    goUndefined: (name) => `${name} belum didefinisikan (undefined)`,
    goOneValue: () => "Tiap nama butuh satu nilai",
    goLeftName: () => "Sisi kiri harus berupa nama",
    goHold: (name, k) => `${name} tidak bisa diisi ${kind(k)}`,
    goNoValue: () => "Ada nilai yang belum ditulis",
    goVar: () => "var butuh type atau nilai",
    goMissing: (char) => `${char} belum ditulis`,
    goRange: () => "range butuh := di depannya",
    goNoName: () => "Ada nama yang belum ditulis",
    goFunc: () => "Tulis kodemu di dalam main",
    goOutside: () => "Kode di luar function harus diawali keyword",
    goUnused: (name) => `${name} dibuat tapi tidak dipakai`,
    goUnusedFmt: () => '"fmt" di-import tapi tidak dipakai',
  },
  engine: explainError,

  figures: {
    replay: "Ulangi",
    fingerprint: {
      captions: [
        "Tiga teks, dari yang mungil sampai yang raksasa. Kartunya sama besar",
        "hi cuma 2 karakter, dan hash-nya 64",
        "Satu kalimat dengan 24 karakter: 64 juga",
        "Satu buku dengan 500.000 karakter: tetap 64",
      ],
      actions: ["Hash hi", "Hash kalimatnya", "Hash bukunya"],
      alt: [
        "Kertas mungil bertuliskan hi, selembar halaman berisi satu kalimat, dan buku raksasa berdiri di belakang tiga kartu kosong yang sama besar",
        "Kertas mungil menempelkan jarinya di kartu pertama dan meninggalkan sidik jari",
        "Halaman itu meninggalkan sidik jarinya sendiri di kartu kedua, sama besarnya",
        "Buku raksasa meninggalkan sidik jarinya sendiri di kartu ketiga, tetap sama besarnya",
      ],
      book: ["satu buku", "500.000", "karakter"],
      size: "64 karakter",
    },
    same: {
      captions: [
        "Resepnya cat, dan bahannya huruf-hurufnya",
        "Kue pertama, dengan hash-nya di atas",
        "Resep yang sama lagi, kuenya sama juga",
        "Sekali lagi. Hasilnya tidak pernah beda",
      ],
      actions: ["Panggang cat", "Panggang lagi", "Sekali lagi"],
      alt: [
        "Resep bertuliskan cat berdiri di samping tiga stoples, c, a, dan t, dan sebuah oven. Tiga piring masih kosong",
        "Huruf-hurufnya masuk oven dan keluar jadi kue. Pola di atasnya adalah hash dari cat",
        "Kue kedua keluar dengan pola yang persis sama",
        "Kue ketiga keluar, sama dengan dua kue lainnya",
      ],
    },
    change: {
      captions: (moved) => [
        "Dua kertas sama-sama bertuliskan hello, hash-nya sama",
        "Sekarang satu hurufnya beda: hello dan hellp",
        `Satu huruf diganti, ${moved} dari 64 karakter di hash-nya jadi beda`,
      ],
      actions: ["Ganti o jadi p", "Hash lagi"],
      alt: [
        "Dua kertas terlihat persis sama, begitu juga sidik jarinya",
        "Kertas kedua sekarang bertuliskan hellp, dan kartunya kosong",
        "Kertas kedua meninggalkan sidik jari yang sama sekali tidak mirip dengan yang pertama",
      ],
    },
    oneWay: {
      captions: [
        "Huruf-huruf hello itu buahnya",
        "Teks jadi hash itu gampang, seperti buah jadi jus",
        "Hash balik jadi teks: tidak ada blender yang bisa",
      ],
      actions: ["Blender", "Sekarang balikkan"],
      alt: [
        "Lima buah dengan huruf-huruf hello ada di mangkuk, di samping blender dan gelas kosong",
        "Buahnya sudah diblender dan gelasnya penuh jus. Hash dari hello ada di gelas itu",
        "Panah dari gelas kembali ke mangkuk dicoret. Di mangkuk cuma ada tanda tanya",
      ],
    },
    letters: {
      captions: [
        "26 kursi, satu untuk tiap huruf dari a sampai z",
        "c selalu duduk di kursi 99",
        "a duduk di kursi 97",
        "t duduk di kursi 116",
      ],
      actions: ["Dudukkan c", "Dudukkan a", "Dudukkan t"],
      alt: [
        "Huruf c, a, dan t berdiri di depan deretan kursi bioskop bernomor 97 sampai 122",
        "c duduk di kursi 99, kursi ketiga",
        "a duduk di kursi 97, kursi paling pertama",
        "t duduk di kursi 116, lebih ke belakang",
      ],
    },
    buckets: {
      captions: (word, sum, rounds, box) => [
        `${word} masuk kotak mana?`,
        "Tiap huruf itu angka",
        `Angka huruf-hurufnya dijumlahkan jadi ${sum}, jadi ${word} melompat ${sum} kali di atas kotak`,
        `Setelah kotak 4 balik lagi ke 0. Jadi ${rounds} putaran penuh, sisa ${box} lompatan`,
        `Sisa lompatannya berhenti di kotak ${box}, jadi ${word} masuk ke situ`,
      ],
      actions: (nextWord) => [
        "Lihat hurufnya",
        "Jumlahkan",
        "Mulai melompat",
        "Masukkan",
        ...(nextWord ? [`Coba ${nextWord}`] : []),
      ],
      alt: (word, sum, rounds, box, numbers) => [
        `Surat bernama ${word} berdiri di atas kotak pertama dari lima kotak, bernomor 0 sampai 4`,
        `Huruf-hurufnya menunjukkan angkanya: ${numbers}`,
        `Angka-angkanya dijumlahkan jadi ${sum}`,
        `Surat itu melompati kelima kotak ${rounds} putaran, lalu ${box} lompatan lagi dari kotak 0 ke kotak ${box}. ${sum} % 5 = ${box}`,
        `Surat bernama ${word} ada di kotak ${box}`,
      ],
      hops: (n) => `${n} lompatan`,
      rounds: (n, boxes) => `${n} putaran × ${boxes} lompatan`,
    },
    box: {
      wrong: (value, type, box) =>
        `${value} itu ${type}, jadi tidak muat di ${box}`,
      replaces: (value, type, old) =>
        `${value} juga ${type}, jadi menggantikan ${old}`,
      fits: (value, type, box) =>
        `${box} menerima ${type}, jadi ${value} cocok`,
      pick: (value) => `Pilih kotak untuk ${value}`,
      done: "Isi kedua kotak sudah sesuai type-nya",
      start: "Geser tiap nilai ke kotak yang cocok",
      reset: "Mulai ulang",
      put: (value, box) => `Masukkan ${value} ke ${box}`,
      noFit: "Tidak cocok",
    },
    shelf: {
      captions: (length) => [
        "Array menyimpan item berurutan, seperti rak",
        "Slotnya dihitung dari 0, bukan 1",
        'items[1] itu "cup", item kedua',
        `push menambah di ujung. length sekarang ${length}`,
      ],
      actions: ["Beri nomor slot", "Ambil items[1]", 'Push "hat"'],
      is: "itu",
    },
    collide: {
      captions: (cat, dog, act) => [
        `cat ada di kotak ${cat} dan dog di kotak ${dog}`,
        `Huruf act sama dengan cat, jadi masuk kotak ${act} juga`,
        `Untuk mencari act, buka kotak ${act}, lalu cek key di situ satu per satu`,
      ],
      actions: ["Tambah act", "Cari act"],
      found: "Ketemu",
    },
    token: {
      captions: [
        "Token kelihatannya cuma satu string panjang",
        "Dua titik membaginya jadi tiga bagian",
        "Payload cuma di-encode, jadi siapa pun bisa membacanya",
        "Payload berubah tapi signature-nya tidak, jadi server menolak",
      ],
      actions: ["Pecah di titiknya", "Baca payload-nya", "Ganti Ana jadi Bob"],
      noMatch: "Tidak cocok",
    },
    storage: {
      captions: [
        "Satu token, tiga tempat menyimpannya",
        "Di gantungan, script mana pun di halaman bisa mengambilnya",
        "Di tangannya lebih sulit dijangkau, tapi tidak terkunci",
        "Di kotak terkunci, script tidak bisa membacanya",
        "Setelah reload, tangannya kosong",
      ],
      actions: [
        "Biarkan script masuk",
        "Coba tangannya",
        "Coba kotaknya",
        "Reload halaman",
      ],
      alt: [
        "Lorong rumah dengan kunci emas di tiga tempat: di gantungan bernama localStorage, di tangan Ana, yaitu variabel, dan di kotak terkunci, yaitu cookie HttpOnly, di meja browser",
        "Seorang pencuri, si script, mengambil salinan kunci di gantungan",
        "Pencuri itu mencoba meraih kunci di tangan Ana. Ana memegangnya erat, dan pencuri itu tidak sampai",
        "Pencuri itu meraih kotaknya, dan kotak itu tetap terkunci",
        "Halamannya di-reload. Tangan Ana kosong, sedangkan kunci di gantungan dan di kotak masih ada. Cuma kotak yang lulus dua ujian itu",
      ],
      variable: "variabel",
      reload: "Reload",
      cookie: ["cookie", "HttpOnly"],
    },
    world: {
      ana: "Ana",
      browser: "Browser Ana",
      attacker: "Penyerang",
      hello: "Hai, Ana",
      comment: "Kucingnya lucu!",
      script: "script",
    },
    steal: {
      captions: [
        "Ana sudah login. Token-nya digantung di localStorage",
        "Komentar seorang pengunjung muncul di halaman Ana",
        "Ada script tersembunyi di dalamnya, dan halamannya menjalankannya",
        "Script itu mengirim salinannya keluar. Token Ana masih di tempatnya, jadi dia tidak sadar",
        "Dengan salinan itu, penyerang login sebagai Ana dari komputernya sendiri",
      ],
      actions: [
        "Tampilkan komentarnya",
        "Lihat isinya",
        "Biarkan dia beraksi",
        "Pakai salinannya",
      ],
      alt: [
        "Ana membuka halamannya. Token-nya, sebuah kunci emas, digantung di localStorage. Penyerang ada di komputer lain yang masih minta login",
        "Komentar berisi Kucingnya lucu! pergi dari penyerang ke halaman Ana. Mata bertopeng mengintip dari baliknya",
        "Pencuri bertopeng, yaitu script-nya, keluar dari komentar di halaman Ana",
        "Pencuri meraih kuncinya. Salinannya terbang ke penyerang, dan kunci Ana tetap di gantungan",
        "Komputer penyerang menampilkan halaman Ana, dan penyerang memegang topeng wajah Ana",
      ],
      logIn: "Login",
      copy: "salinan",
    },
    httpOnly: {
      captions: [
        "Script yang sama ada di halaman Ana, tapi sekarang token-nya di dalam kotak terkunci",
        "Kotaknya tidak bisa dia buka, jadi tidak ada salinan yang bisa diambil",
        "Jadi dia mengirim request, dan browser sendiri yang menyertakan kotaknya",
        "Server melihat token Ana dan menerimanya. Dia tidak tahu yang mengirim itu script",
        "Ana menutup halamannya dan script-nya berhenti. Penyerang tidak punya salinan token untuk dipakai nanti",
      ],
      actions: [
        "Coba buka kotaknya",
        "Kirim request",
        "Sampaikan ke server",
        "Tutup halamannya",
      ],
      alt: [
        "Pencuri itu ada lagi di halaman Ana. Token-nya di dalam kotak terkunci, yaitu cookie HttpOnly. Penyerang menunggu dengan tangan kosong",
        "Pencuri meraih kotaknya, dan kotaknya tetap terkunci",
        "Pencuri mengirim request ke server untuk menghapus foto. Browser menempelkan kotak terkunci itu ke request-nya",
        "Server menerima request beserta kotaknya dan menjawab Beres, Ana. Fotonya hilang dari halaman Ana",
        "Halamannya ditutup dan pencurinya hilang. Fotonya sudah terhapus, tapi kotaknya masih terkunci di browser Ana dan penyerang tidak punya salinan",
      ],
      cookie: ["Cookie", "HttpOnly"],
      request: ["request", "hapus foto"],
      server: "Server",
      yes: "Beres, Ana",
      browser: "browser",
      closed: ["Halaman", "ditutup"],
      noCopy: ["tidak ada", "salinan"],
    },
    csrf: {
      captions: [
        "Ana sudah login di bank, lalu membuka situs lain",
        "Di balik halaman itu, form tersembunyi dikirim ke bank",
        "Browser Ana menyertakan cookie-nya secara otomatis",
        "Bank melihat cookie Ana, lalu mengirim uangnya ke penyerang. Seolah Ana yang minta",
        "Trik yang sama, sekarang dengan SameSite=Lax. POST dari situs lain tidak membawa cookie",
        "Form-nya tetap sampai, tapi bank tidak tahu ini siapa, jadi menolak",
      ],
      actions: [
        "Lihat ke balik halaman",
        "Biarkan asisten tanda tangan",
        "Antarkan",
        "Coba SameSite=Lax",
        "Antarkan",
      ],
      alt: [
        "Ana melihat halaman penuh kucing. Browser-nya adalah asisten yang menyimpan cookie Ana di kotak terkunci. Di balik halaman itu gelap, dan ada dua mata yang mengintip",
        "Lampu di balik halaman menyala. Penyerang menyodorkan form untuk bank ke asisten, isinya Kirim uang. Ana tidak melihatnya",
        "Asisten memasang cookie Ana di form itu. Penyerang tidak pernah menyentuhnya",
        "Bank menerima form dengan cookie itu dan bilang Hai, Ana. Koin Ana hilang, dan penyerang memegang sekantong uang",
        "Penyerang menyodorkan form yang sama. Asisten melihat form itu dari situs kucing, lalu menjauhkan cookie-nya",
        "Bank menerima form tanpa cookie dan bertanya Kamu siapa? Koin Ana masih ada",
      ],
      site: "Kucing lucu",
      cookie: ["cookie", "Ana"],
      bank: "Bank",
      form: ["Ke: bank", "Kirim uang"],
      who: "Kamu siapa?",
    },
    refresh: {
      captions: [
        "Ana baru login. Dia punya tiket harian dan kartu member",
        "Pencuri menyalin kartunya, dan Ana tidak sadar",
        "15 menit kemudian, tiketnya habis",
        "Resepsionis menukar keduanya dengan yang baru",
        "Lalu pencuri menunjukkan kartu lama itu ke resepsionis",
        "Resepsionis tidak tahu siapa yang asli, jadi login keduanya dibatalkan",
      ],
      actions: [
        "Lihat pencurinya",
        "Tunggu 15 menit",
        "Pergi ke resepsionis",
        "Biarkan pencuri mencoba",
        "Lihat reaksi resepsionis",
      ],
      alt: [
        "Ana memegang tiket harian dengan jam yang masih penuh, yaitu access token, dan kartu dengan wajahnya, yaitu refresh token. Seorang petugas berdiri di resepsionis. Pencuri menunggu di tempat gelap",
        "Salinan kartu Ana pindah ke pencuri. Kartu Ana sendiri masih ada",
        "Jam di tiket Ana habis dan tiketnya dicoret. Kartunya masih berlaku",
        "Di resepsionis, Ana mendapat tiket yang penuh dan kartu dengan warna baru. Kartu lamanya ada di rak kartu bekas dan sudah dilubangi",
        "Pencuri menunjukkan salinannya. Kartu itu sama persis dengan yang ada di rak",
        "Alarm menyala dan petugas bilang Sudah ditukar. Kartu pencuri dan kartu baru Ana dicoret, dan tiket Ana berlaku sampai habis",
      ],
      access: ["access", "token"],
      refresh: ["refresh", "token"],
      desk: "Resepsionis",
      used: ["Kartu", "bekas"],
      thief: "Pencuri",
      copy: "salinan",
      later: (minutes) => `+${minutes} menit`,
      fresh: "Tiket baru, kartu baru",
      twice: "Sudah ditukar!",
    },
  },
}
