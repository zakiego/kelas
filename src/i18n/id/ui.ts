import type { Ui } from "../en"
import { explainError, explainType } from "./errors"

// The glossary and the tone rules are in DESIGN.md, under Languages.
export const ui: Ui = {
  lang: "id",
  settings: {
    title: "Pengaturan",
    language: "Bahasa",
    theme: "Tema",
    themes: {
      device: "Perangkat",
      light: "Terang",
      dark: "Gelap",
    },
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
    backTo: "Kembali ke",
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
    minutes: (n) =>
      n < 90
        ? `${n} menit`
        : `${(Math.round(n / 30) / 2).toLocaleString("id")} jam`,
    lessons: (n) => `${n} pelajaran`,
    pathProgress: "Progres materi",
    levelProgress: "Progres level",
    roadmapProgress: "Progres roadmap",
  },

  levels: {
    names: {
      basic: "Dasar",
      intermediate: "Menengah",
      advanced: "Lanjutan",
    },
    range: (first, last) =>
      `${ui.levels.names[first]} sampai ${ui.levels.names[last]}`,
    goal: (goal) => `Setelah ini kamu bisa ${goal}`,
    needs: (needs) => `Sebaiknya sudah tahu: ${needs}`,
    checkpoint: "Checkpoint",
    passed: "Lulus",
    skip: "Langsung ke checkpoint",
    doneOf: (n, total) => `${n} dari ${total}`,
  },

  meta: {
    title: "Kelas: belajar web sambil diutak-atik",
    description:
      "Pelajaran interaktif tentang cara kerja web, lengkap dengan animasi, kuis, dan kode yang bisa langsung dijalankan",
    landingTitle: "Kelas: kembali ke fundamental",
    landingDescription:
      "Semua orang bisa bikin software sekarang. Kelas mengajarkan cara kerjanya, lewat pelajaran singkat di browser",
    imageAlt:
      "Go back to fundamentals, di sebelah tiga anak tangga putih dan bola biru",
    home: "Beranda",
    paths: "Materi",
    signIn: "Masuk",
    roadmap: (title) => `Roadmap ${title}`,
  },

  groups: {
    start: "Mulai dari sini",
    build: "Membuat sesuatu",
    login: "Login dan keamanan",
    think: "Cara komputer mencari",
    ai: "AI dan data",
    more: "Lainnya",
  },

  notFound: {
    title: "Halaman tidak ditemukan",
    back: "Kembali ke pelajaran",
    start: "Ke halaman depan",
  },

  loadFailed: {
    title: "Halaman ini gagal dimuat",
    body: "Cek koneksimu, lalu coba lagi",
  },

  account: {
    label: "Akun",
    signIn: "Masuk",
    signOut: "Keluar",
    signOutFailed: "Gagal keluar. Coba lagi",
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
    down: "Fitur masuk sedang bermasalah. Coba lagi sebentar lagi",
    unchecked: "Akunmu belum bisa dicek sekarang",
  },

  landing: {
    title: "Kembali ke fundamental",
    subtitle:
      "Semua orang bisa bikin software sekarang dan Kelas mengajarkan cara kerjanya",
    start: "Mulai belajar",
    continueLearning: "Lanjut belajar",
    levels: "Level",
    steps: {
      basic: "Pahami idenya",
      intermediate: "Bangun sendiri",
      advanced: "Jelaskan alasan pilihanmu",
    },
    art: "Tiga anak tangga dengan bola biru di salah satunya",
    tools: "Alatnya ganti tiap tahun",
    ideas: "tapi ide di baliknya tetap",
    tryTitle: "Ubah satu huruf dan lihat apa yang terjadi",
    trySubtitle: "Hash itu sidik jari untuk teks",
    changed: (n) => `${n} dari 64 karakter berubah`,
    unchanged: "Ini hash dari hello",
    goals: "Pilih arah yang kamu mau",
    end: "Mulai dari langkah pertama",
    licenses: "Lisensi",
    madeBy: "Dibuat oleh Zakiego",
  },

  home: {
    stepsLeft: (n) => `${n} langkah lagi`,
    now: "Sekarang",
    alsoStarted: "Materi lain yang sudah dimulai",
    pickAnother: "Pilih materi lain",
    finished: (path) => `Materi ${path} selesai`,
    passed: (path, level) => `Kamu lulus ${path}, level ${level}`,
    allFinished: "Semua materi sudah selesai",
    review: "Ulangi materi",
  },

  roadmap: {
    doneOf: (n, total) => `${n} dari ${total} pelajaran`,
    skipped: (n) => `${n} dilewati`,
    pick: "Pilih tujuanmu",
    others: "Tujuan lain",
    mine: "Tujuanmu",
    choose: "Jadikan tujuanku",
    nextLesson: "Pelajaran berikutnya",
    reached: "Kamu sudah sampai",
    stages: "Tahapan",
    here: "Kamu di sini",
  },

  path: {
    lessons: "Pelajaran",
    locked: "Terkunci",
    review: "Ulangi",
    open: "Buka",
    nextOnRoadmap: "Berikutnya di roadmap",
    python:
      "Kode di sini jalan dengan Python. Itu unduhan 5 MB, cuma sekali, jadi lebih enak pakai wifi",
    levels: "Level",
    comingUp: "Selanjutnya",
    alwaysOpen: "selalu terbuka",
    opens: "Tiap pelajaran terbuka setelah yang sebelumnya selesai",
    backTo: (page) => `Kembali ke ${page}`,
    lastStep: "Lihat langkah terakhir",
    finishFirst: (title) => `Selesaikan ${title} dulu`,
    lessonComplete: "Pelajaran selesai",
    pathComplete: "Materi selesai",
    levelPassed: (level) => `Lulus level ${level}`,
    lessonsStay: "Pelajaran yang kamu lewati tetap terbuka",
    next: "Berikutnya",
    startLevel: (level) => `Mulai level ${level}`,
    startPath: (path) => `Berikutnya: ${path}`,
    findAnother: "Cari materi lain",
  },

  player: {
    replay: "Ulangi",
    progress: "Progres pelajaran",
    noHelp: "Kamu langsung ke checkpoint, jadi tidak ada petunjuk",
    selectToAsk: "Pilih teks untuk menanyakannya",
    codeLang: "Bahasa pemrograman",
    kinds: {
      read: "Pelajari",
      "hash-lab": "Coba",
      "token-lab": "Coba",
      quiz: "Kuis",
      sort: "Kelompokkan",
      trace: "Jadi komputernya",
      order: "Susun urutannya",
      load: "Coba jalankan",
      essay: "Jelaskan",
      code: "Tulis kode",
      write: "Tulis sendiri",
    },
  },

  read: { gotIt: "Paham" },

  quiz: { tryAnother: "Coba yang lain" },

  sort: {
    pick: "Seret kartu ke kelompoknya, atau tekan kelompok untuk kartu yang menonjol",
    move: "Seret atau tekan kartu untuk memindahkannya",
    takeOut: "Keluarkan dari kelompoknya",
    count: (right, total) => `${right} dari ${total} benar.`,
    doubt: "Pindahkan yang kamu ragukan",
    again: "Kelompokkan lagi sisanya",
    all: (total) => `Benar semua, ${total} dari ${total}`,
    put: (group) => `Masuk ke ${group}.`,
    out: "Keluar dari kelompoknya.",
    next: (card) => `Berikutnya: ${card}`,
    allSorted: "Semua sudah dikelompokkan, sekarang periksa",
    sameAgain: "Sama seperti pemeriksaan terakhir, jadi pindahkan yang lain",
    waiting: "belum dikelompokkan",
    inGroup: (group) => `di ${group}`,
    raised: "menonjol",
    isRight: "benar",
    isWrong: "salah",
  },

  order: {
    how: "Seret kartunya, atau tekan satu kartu lalu pakai panahnya",
    howUnused: 'Yang tidak cocok ditaruh di bawah "Tidak dipakai"',
    run: "Jalankan",
    running: "Sedang berjalan",
    up: "Pindahkan ke atas",
    down: "Pindahkan ke bawah",
    unused: "Tidak dipakai",
    unusedHow: "Taruh yang tidak cocok di bawah sini",
    missing:
      "Berhenti di sini. Ada langkah yang dibutuhkan tapi belum masuk urutan",
    works: "Urutan ini berhasil",
    notYet: "Urutan ini belum berhasil",
    prints: "Yang dicetak",
    should: "Yang seharusnya dicetak",
    nothing: "tidak ada",
    said: "Jawaban Git",
    place: (n, total) => `urutan ${n} dari ${total}`,
    moved: (text, place) => `${text}, ${place}`,
    raised: "terangkat, pindahkan dengan tombol panah atas dan bawah",
    fine: "berhasil",
    fails: "gagal di sini",
  },

  trace: {
    start: "Jalankan",
    how: "Programnya berhenti di beberapa baris dan menanyakan nilainya",
    again: "Jalankan lagi",
    values: "Nilai sekarang, yang lama dicoret",
    output: "Keluaran",
    after: "Setelah baris ini",
    prints: "Baris ini mencetak",
    round: (n) => `Putaran ke-${n}`,
    not: (typed) => `Bukan ${typed}.`,
    needsQuotes: "Ini teks, jadi diapit tanda kutip",
    noQuotes: "Ini angka, jadi tanpa tanda kutip",
    show: "Tampilkan nilainya",
    right: (value) => `Benar, ${value}`,
    was: (value) => `Nilainya ${value}`,
    goOn: "Lanjut",
    first: (right, total) =>
      right === total
        ? `Semua ${total} benar di percobaan pertama`
        : `${right} dari ${total} benar di percobaan pertama`,
    missed: "Yang perlu kamu lihat lagi:",
    at: (line, round) =>
      round ? `Baris ${line}, putaran ke-${round}` : `Baris ${line}`,
    line: (n, code) => `Baris ${n}: ${code}`,
    none: "belum ada nilai",
    old: (values) => `sebelumnya ${values}`,
    missedLine: "meleset di percobaan pertama",
  },

  editor: {
    live: "langsung",
    symbols: "Simbol kode",
    indent: "Geser baris ke kanan",
    dedent: "Geser baris ke kiri",
    suggestions: "Saran",
    leave: "Untuk keluar dari editor, tekan Escape, lalu Tab",
    suggested: (n) => `${n} saran`,
    suggestedKeys: (n) => `${n} saran, panah bawah untuk memilih`,
    format: "Rapikan",
    formatAbout: "Baris baru dan spasi",
    earlier: (lines) => `Kode yang sudah kamu lihat, ${lines} baris`,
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
    noHints: "Bingung? Caranya ada di pelajaran sebelum ini",
    goTo: (lesson) => `Buka ${lesson}`,
    pythonLoading: {
      python: (percent) =>
        `Mengambil Python, ${percent}%. Ukurannya 5 MB, dan cuma sekali ini`,
      numpy: (percent) =>
        `Mengambil NumPy, ${percent}%. Ukurannya 2 MB, dan cuma sekali ini`,
      both: (percent) =>
        `Mengambil Python dan NumPy, ${percent}%. Ukurannya 7 MB, dan cuma sekali ini`,
    },
    pythonStarting: {
      python: "Menyalakan Python",
      numpy: "Menyalakan NumPy",
      both: "Menyalakan Python dan NumPy",
    },
    power: "^ bukan pangkat di Python. Pangkat ditulis **, misalnya 3 ** 2",
    goLoading: (percent, mb) =>
      `Mengambil Go, ${percent}%. Ukurannya ${mb} MB, dan cuma sekali di awal`,
    goStarting: "Membangun programmu",
    goMore: (n) => `Go menemukan ${n} hal lain. Perbaiki yang ini dulu`,
    sqlLoading: "Mengambil database. Ukurannya 0,5 MB, dan cuma sekali ini",
    boundOne: "Isi tanda ?",
    boundMany: "Isi setiap tanda ?, sesuai urutan",
    rowsYours: "Hasil punyamu",
    rowsShould: "Harusnya",
    afterYours: "Dengan kodemu",
    afterShould: "Harusnya",
    rows: (n) => `${n.toLocaleString("id")} baris`,
    noRows: "Tidak ada baris",
    moreRows: (n) => `dan ${n.toLocaleString("id")} lagi`,
    columnsOff: (got, want) =>
      `Punyamu ada ${got} kolom, padahal harusnya ${want}`,
    rowOrder: "Barisnya sudah benar, tapi urutannya beda",
    unfinished:
      "BEGIN-nya tidak pernah diikuti COMMIT, jadi database membuang semua perubahannya",
    apart:
      "Barisnya sudah benar, tapi listrik masih bisa mati di antara perubahannya. Masukkan ke dalam satu transaction",
    changesOff: (when, got, want) =>
      `${when ? `Kalau ${when}, barisnya` : "Barisnya"} sudah benar, tapi menurut database ada ${got} baris yang berubah, padahal harusnya ${want}. Dari angka itu aplikasinya tahu berhasil atau tidak`,
    tried: "Yang dicoba",
    triedYours: "Punyamu",
    triedShould: "Harusnya",
    outcomes: {
      done: "berhasil",
      refused: "ditolak",
      nothing: "kosong",
      "nothing changed": "tidak ada yang berubah",
    },
    alsoRows: (when) =>
      `Untuk baris ini sudah benar, tapi jadi salah kalau ${when}`,
    alsoRowsError: (when, error) =>
      `Dengan baris ini sudah benar, tapi kalau ${when} jadi error: ${error}`,
    oneWay: "Ini salah satu cara menulisnya. Sekarang ketik sendiri",
    didYouMean: (name) => `Maksudmu ${name}?`,
    untyped: (name) =>
      `Tulis type untuk ${name}. Kalau itu function, tulis juga type yang dikembalikannya, setelah tanda kurung`,
    alsoWhen: (when, want, got) =>
      `Kodemu juga harus benar kalau ${when}. Harusnya ${want ? `tercetak ${want}` : "tidak ada yang tercetak"}, tapi punyamu ${got ? `mencetak ${got}` : "tidak mencetak apa-apa"}`,
    alsoWhenError: (when, want, error) =>
      `Kodemu juga harus benar kalau ${when}. Harusnya ${want ? `tercetak ${want}` : "tidak ada yang tercetak"}, tapi punyamu error: ${error}`,
    steps: (n) => `${n.toLocaleString("id")} langkah`,
    stepsOver: (n) => `lebih dari ${n.toLocaleString("id")} langkah`,
    took: (when, steps) => `Dengan ${when}: ${steps}`,
    slow: (when, steps, enough) =>
      `Jawabanmu benar, tapi kerjanya terlalu banyak. Dengan ${when} butuh ${steps}, padahal ${enough} saja sudah cukup`,
    slowIn: (name) =>
      `Kebanyakan ada di dalam ${name}, karena dia juga memeriksa isinya satu per satu`,
    slowSort: () =>
      "Kebanyakan untuk mengurutkan, karena sort memeriksa isinya berkali-kali",
    slowCopy: () =>
      "Kebanyakan untuk menyalin daftar, karena salinan dibuat satu per satu",
    workWrong: (when, want, got) =>
      `Di sini jalan, tapi dengan ${when} tidak. Harusnya tercetak ${want}, tapi punyamu ${got ? `mencetak ${got}` : "tidak mencetak apa-apa"}`,
    workError: (when, error) =>
      `Di sini jalan, tapi dengan ${when} jadi error: ${error}`,
    tests: {
      yours: "Test buatanmu",
      given: "Test-nya",
      none: "Belum ada test yang jalan",
      have: "Test-mu harus",
      pass: "Lolos di kode yang benar",
      red: "Gagal di kode ini, karena bug-nya ada di sini",
      still: "Lolos kalau kodenya ditulis dengan cara lain",
      catch: (n) =>
        n === 1
          ? "Gagal di satu salinan yang rusak"
          : `Gagal di ${n} salinan yang rusak`,
      caught: (say) => `Tertangkap: ${say}`,
      slipped: (say) => `Tidak ketahuan: ${say}`,
      kept: (say) => `Tetap lolos: ${say}`,
      broke: (say) => `Gagal, padahal salinan ini benar: ${say}`,
      hidden: (when, fault = "") =>
        `Test ini lolos, tapi harusnya juga jalan kalau ${when}${fault && `. ${fault}`}`,
      passed: "Lolos.",
      failed: "Gagal.",
      waiting: "Belum dicek.",
    },
  },

  live: {
    title: "Halamanmu",
    first: "Tekan Jalankan untuk memakai komponenmu di sini",
    restart: "Mulai ulang",
    offline: "Bagian ini gagal dimuat. Cek koneksimu, lalu tekan Jalankan lagi",
    says: "Kata React",
    crashed: "Komponennya rusak, jadi React mencabutnya dari halaman",
  },

  essay: {
    placeholder: "Pakai kata-katamu sendiri, bahasa Indonesia atau Inggris",
    left: (n) => `sisa ${n}`,
    yours: "Jawabanmu",
    sample: "Contoh jawaban",
    sampleThenYou: "Contoh jawaban. Sekarang tulis dengan caramu sendiri",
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

  tokenLab: {
    find: (n) => `Cari satu kata yang terpotong jadi ${n} potongan atau lebih`,
    found: "Kata itu jadi beberapa potongan, bukan satu",
    input: "Teks yang mau dipotong",
    placeholder: "Ketik di sini",
    count: (n) => `${n} token`,
    ideas:
      "Coba namamu, kata yang panjang, atau emoji. Spasi di depannya juga berpengaruh",
    space: "Tanda · itu spasi. Yang diterima model cuma nomornya",
    label: (pieces) => `Potongan: ${pieces}`,
    source: "Ini daftar asli milik GPT-2, model dari tahun 2019",
    failed: "Daftarnya gagal dimuat. Cek koneksimu lalu coba lagi",
    again: "Coba lagi",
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

  plot: {
    drawn: "Ini hasil dari kodemu",
    first: "Tekan Jalankan untuk melihat hasil kodemu",
    off: (n) => `Rata-rata meleset ${n}`,
    loss: (n) => `Loss ${n}`,
    closer: "lebih baik dari tadi",
    further: "lebih buruk dari tadi",
    same: "sama seperti tadi",
    walked: (from, to) => `Loss berubah dari ${from} jadi ${to}`,
    away: "Lompatannya keluar dari grafik",
    outside: "Garismu ada di luar grafik",
    none: "Belum ada angka untuk digambar",
    real: "Asli",
    wrong: (n, all) =>
      n === "0"
        ? `Semua ${all} titik ada di sisi yang benar`
        : `${n} dari ${all} titik ada di sisi yang salah`,
    border: "Batasmu",
    read: (n, all) => `${n} dari ${all} terbaca benar`,
    really: (n) => `Aslinya ${n}`,
    picture: (n, real) => `Gambar ${n}, angka ${real}`,
    says: (n, chance) => `kodemu bilang ${n}, ${chance}`,
    shares:
      "Tiap baris membagi perhatiannya. Makin kuat warnanya, makin banyak",
    most: (row, col, share) => `${row}: paling banyak ke ${col}, ${share}`,
    lowest: (curve, x) => `${curve}: paling rendah di ${x}`,
    line: "Garismu",
    before: "Tadi",
    steps: "Langkahmu",
    point: (axis, x, real, yours) =>
      `${axis} ${x}: aslinya ${real}, garismu ${yours}`,
    thousand: (n) => `${n} rb`,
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
    busy: "Pertanyaannya banyak sekali sekaligus. Tunggu sebentar, lalu coba lagi",
    refused: "Yang ini tidak bisa kubantu",
    simplerThis: "Jelaskan ini lebih sederhana",
    simplerStep: "Jelaskan langkah ini lebih sederhana",
    hint: "Kasih aku petunjuk",
    example: "Kasih aku contoh",
    answer: "Tunjukkan jawabannya dan kenapa itu benar",
    aboutPart: "Soal bagian pelajaran ini:",
  },

  slips: {
    neverClosed: (open, line, close) =>
      `\`${open}\` di \`${line}\` belum ditutup. Pasangannya \`${close}\``,
    closesNothing: (close, line) =>
      `\`${close}\` di \`${line}\` tidak menutup apa-apa. Mungkin kelebihan satu?`,
    openQuote: (line) => `Ada kutip di \`${line}\` yang belum ditutup`,
    openTick: () => "Ada backtick yang belum ditutup",
    apostrophe: (line) =>
      `Tanda ' di dalam \`${line}\` mengakhiri teksnya di situ. Pakai kutip ganda untuk teks itu`,
    quotes: () =>
      "`${ }` cuma jalan di dalam backtick. Di dalam kutip biasa, tulisannya dicetak apa adanya",
    gap: (line) =>
      `Ada yang kurang di antara dua nilai di \`${line}\`, misalnya koma atau \`+\``,
    parens: (word) =>
      `Yang ditulis setelah \`${word}\` harus di dalam kurung: \`${word} (...)\``,
    elseCheck: () =>
      "`else` tidak punya syarat sendiri. Untuk syarat lain, tulis `else if (...)`",
    elseIf: (word) => `Di JavaScript, \`${word}\` ditulis \`else if\``,
    colon: () => "Setelah kurungnya ada `{`, bukan `:`",
    compare: () => "Satu `=` memberi nilai. Untuk membandingkan, pakai `===`",
    comma: (number, right) =>
      `Di kode, \`${number}\` itu dua nilai. Angka desimal pakai titik: \`${right}\``,
    fixed: (name) =>
      `\`${name}\` dibuat dengan \`const\`, jadi nilainya tetap. Yang bisa berubah dibuat dengan \`let\``,
    taken: (name) =>
      `\`${name}\` sudah ada. Untuk memberinya nilai baru, hapus \`let\` atau \`const\`-nya`,
    takenConst: (name) =>
      `\`${name}\` sudah ada. Pilih nama lain untuk yang baru`,
    noValue: (name) =>
      `\`const\` harus langsung diberi nilai, misalnya \`const ${name} = 1\``,
    near: (name) => `Maksudmu \`${name}\`?`,
    python: (word, right) =>
      `\`${word}\` itu Python. Di JavaScript tulisannya \`${right}\``,
    isText: (name) =>
      `Tidak ada yang bernama \`${name}\` di sini. Kalau itu teks, pakai kutip`,
    notMade: (name) =>
      `Kode yang sudah ada memakai \`${name}\`, tapi \`${name}\` belum dibuat`,
    silent: (print) =>
      `Kodemu belum mencetak apa-apa. Untuk mencetak, pakai \`${print}(...)\``,
  },

  faults: {
    line: (line, code, text) => `Baris ${line}: ${explainType(code, text)}`,
    stopped: (seconds) =>
      `Dihentikan setelah ${seconds} detik. Loop-nya tidak pernah selesai?`,
    dockerWord: (word) =>
      `Baris di Dockerfile tidak bisa dimulai dengan ${word}`,
    dockerEmpty: (word) => `Di belakang ${word} harus ada sesuatu`,
    dockerFrom: () => "Baris pertama harus FROM",
    dockerList: () =>
      "Bagian di dalam [ ] butuh tanda petik dua di tiap kata, koma di antaranya, dan tidak ada apa-apa di belakangnya",
    dockerStages: () => "Pelajaran ini cuma membaca file dengan satu FROM",
    dockerHere: () =>
      "Pelajaran ini tidak bisa membaca <<. Tulis perintahnya di satu baris",
    dockerName: (line) =>
      `Tiap baris isinya satu nama, tanpa tanda petik atau koma. Ini bukan: ${line}`,
    dockerCopy: (rest) =>
      `COPY butuh dua hal: apa yang diambil dan ditaruh di mana. Di sini cuma ada ${rest}`,
    timersForever: () =>
      "Ada timer yang terus berulang dan tidak ada yang menghentikannya, jadi kodenya tidak pernah selesai",
    tooDeep: () =>
      "Ada function yang terus memanggil dirinya dan tidak pernah sampai ujung, jadi terlalu banyak panggilan yang menunggu",
    tooLong: () =>
      "Array-nya jadi terlalu panjang untuk disimpan. Loop yang mengisinya pernah selesai atau tidak?",
    neverSettles: () =>
      "Kodenya berakhir saat masih menunggu. Ada promise yang tidak pernah dapat jawaban",
    unhandled: (reason) =>
      `Ada promise yang gagal dan tidak ada yang menangkapnya: ${reason}`,
    awaitOutside: () => "await cuma bisa dipakai di dalam function async",
    noFile: (name) =>
      `Tidak ada file bernama ${name}. Awali dengan ./ dan akhiri dengan .js`,
    noExport: (name, file) => `${file} tidak meng-export ${name}`,
    testWants: (want, got) => `Harusnya ${want}, dapatnya ${got}`,
    testWantsNot: (want) => `Harusnya apa saja selain ${want}`,
    testIn: (want, got) => `Harusnya ada ${want} di ${got}`,
    testTwins: (want) =>
      `Dua-duanya ${want}, tapi itu dua hal yang berbeda. toEqual membandingkan isinya`,
    testNoError: () => "Harusnya ada error, tapi tidak ada yang salah",
    testError: (message) => `Harusnya tidak ada error, dapatnya: ${message}`,
    testThrew: (message) => `Berhenti karena error: ${message}`,
    testNeedsFunction: () =>
      "toThrow butuh function untuk dipanggil, seperti expect(() => pay(0))",
    testNoCheck: (name) => `expect tidak punya ${name}`,
    testCalled: () => "Harusnya dipanggil, tapi tidak ada yang memanggilnya",
    testCalls: (want, got) =>
      `Harusnya dipanggil ${want} kali, dapatnya ${got}`,
    testCalledWith: (want, got) =>
      `Harusnya dipanggil dengan (${want}), dapatnya ${got || "tidak dipanggil"}`,
    testNotCalls: (got) =>
      got === "0"
        ? "Harusnya dipanggil, tapi tidak ada yang memanggilnya"
        : `Harusnya tidak dipanggil begitu, dapatnya ${got} kali`,
    testNotCalledWith: (want) => `Harusnya tidak dipanggil dengan (${want})`,
    testNotMock: (got) =>
      `Cuma function dari vi.fn() yang mengingat panggilannya, dan ini ${got}`,
    testNotFunction: (name) => `Tidak ada function ${name} yang bisa diawasi`,
    testNotFaked: () => "Jamnya masih yang asli. Panggil vi.useFakeTimers()",
    testNoVi: (name) => `vi.${name} tidak ada di pelajaran ini`,
    testLate: () =>
      "Ada expect yang gagal setelah test-nya selesai. Apakah ada await yang kurang?",
    testHook: () =>
      "beforeEach dan afterEach butuh function, seperti beforeEach(() => clear())",
    testNotPromise: (got) =>
      `resolves dan rejects butuh promise, dapatnya ${got}`,
    testNotAwaited: () =>
      "Tidak ada await di depan expect ini, jadi test-nya tidak menunggunya",
    testAssertions: (want, got) =>
      `Harusnya ada ${want} pengecekan di test ini, yang jalan ${got}`,
    testInTest: () => "Test tidak bisa ada di dalam test lain",
    testEmpty: () =>
      "Test ini tidak punya function, jadi tidak mengecek apa-apa",
    testSlow: (seconds) =>
      `Lebih dari ${seconds} detik, dan kalau begitu test dianggap gagal`,
    noPart: (part) => `Tidak ada ${part} di yang kamu return`,
    noThumb: () => "Switch-nya belum punya thumb di dalam",
    tagMismatch: (open, close) =>
      `<${open}> ditutup dengan </${close}>, padahal harusnya </${open}>`,
    tagsTogether: () =>
      "Dua tag yang berjejer butuh sesuatu yang membungkusnya, seperti <> dan </>",
    tagOpen: (name) => `<${name}> belum ditutup. Tambahkan </${name}>`,
    tagExtra: (name) => `</${name}> tidak punya <${name}> di depannya`,
    pageLeft: () =>
      "Browser mengirim form-nya sendiri dan memuat halaman baru, jadi semua yang diketik hilang",
    tagNoReturn: () =>
      "Ada tag yang tidak dikembalikan ke siapa pun. Apakah ada return di depannya?",
    changedState: () =>
      "Kamu mengubah daftar atau object yang ada di state. React tidak akan menyadarinya. Biarkan yang itu, dan buat yang baru dengan perubahannya di dalam",
    objectChild: (what) =>
      `Ada object utuh di antara tag-nya: ${what}. Yang boleh di sana cuma teks, angka dan tag. Dan props datang sebagai satu object, jadi component membongkarnya dengan { }`,
    drawsItself: () =>
      "Tiap gambar mengubah state, dan itu meminta gambar berikutnya. Apakah ada function yang langsung dipanggil, seperti onClick={save()}?",
    noName: (name) =>
      `Ada tombol atau kotak tanpa nama, dan tidak ada yang bernama ${name}. Kotak dapat namanya dari label yang membungkusnya`,
    drawsForever: () =>
      "Layarnya digambar ulang tanpa henti. Ada yang mengganti state di setiap gambar, dan itu meminta gambar berikutnya",
    noButton: (name) => `Tidak ada tombol atau kotak bernama ${name} di layar`,
    notAButton: (name) =>
      `${name} ada di layar, tapi bukan tombol, jadi keyboard tidak bisa menekannya`,
    noField: (name) =>
      `Tidak ada kolom isian bernama ${name}. Nama kolom datang dari label-nya`,
    notOnScreen: (name) => `Tidak ada ${name} di layar`,
    ignoresOpen: () => "Dialog-nya tidak mengikuti open",
    ignoresState: (part, state) =>
      `${part}-nya tidak ikut berubah saat ${state} berubah`,
    appendText: () => "appendChild butuh elemen, bukan teks",
    insecureNone: () => "Browser menolak cookie SameSite=None tanpa Secure",
    notHeader: (line) =>
      `"${line}" bukan header. Header itu satu baris: namanya, titik dua, lalu isinya`,
    noFirstLine: () =>
      "Baris pertamanya belum ada. Request diawali seperti GET /menu, jawaban seperti HTTP/1.1 200 OK",
    badFirstLine: (line) =>
      `"${line}" tidak bisa jadi baris pertama. Request diawali seperti GET /menu, jawaban seperti HTTP/1.1 200 OK`,
    noRequest: () => "Request-nya belum ada. Awalnya seperti GET /menu",
    noAnswer: () => "Jawabannya belum ada. Awalnya seperti HTTP/1.1 200 OK",
    noHtml: () => "Belum ada HTML yang bisa dilihat. Sudah mengembalikan teks?",
    noResponse: (name: string) =>
      `${name} tidak mengembalikan Response, jadi tidak ada yang bisa dikirim`,
    methodCase: (method) =>
      `Server tidak mengenal method ${method}. Method ditulis huruf besar, seperti GET`,
    spaceBeforeColon: (name) =>
      `Ada spasi di antara ${name} dan titik duanya. Server menolak yang seperti itu`,
    headerInBody: (line) =>
      `"${line}" ada di bawah baris kosong, jadi sekarang dia isi. Header harus di atasnya`,
    etagQuotes: (value) =>
      `ETag diapit kutip ganda, seperti "${value.replace(/"/g, "")}"`,
    sqlStopped: (seconds) =>
      `Dihentikan setelah ${seconds} detik. Baris yang dilewati terlalu banyak`,
  },
  engine: explainError,
}
