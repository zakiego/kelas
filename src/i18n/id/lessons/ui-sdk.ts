import type { LessonTexts } from "@/lessons/all"

export const uiSdk: LessonTexts["paths"]["ui-sdk"] = {
  title: "Belajar ui-sdk",
  summary: "Bangun UI yang aksesibel dari perilaku yang kamu beri gaya sendiri",
  lang: "React",
  lessons: {
    intro: {
      title: "Apa itu ui-sdk",
      summary: "Perilakunya sudah ada, gayanya dari kamu",
      blocks: [
        {
          title: "Perilaku tanpa tampilan",
          body: "Komponen ui-sdk itu seperti mobil yang mesinnya sudah jalan tapi belum dicat. Dia mengurus keyboard, focus, pilihan, cara menutup, dan ARIA (penanda untuk screen reader) yang dibutuhkan. Dia tidak membawa style sama sekali, jadi tampilannya terserah kamu.",
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang kamu dapat dari komponen ui-sdk?",
          options: [
            "Perilaku dan ARIA, tanpa style",
            "Tema yang sudah jadi",
            "Cuma type TypeScript",
          ],
          why: "Yang dibawa cuma perilakunya. Tampilannya urusanmu",
        },
        {
          title: "Import",
          question: "Select di-import dari mana?",
          options: [
            "@ui-sdk/react",
            "@ui-sdk/react/select",
            "@ui-sdk/core/internal/select",
          ],
          why: "Tiap komponen punya alamat import sendiri. Jangan pernah import dari path internal",
        },
      ],
    },
    compose: {
      title: "Rakit sebuah komponen",
      summary: "Root, part, render, dan onValueChange",
      blocks: [
        {
          title: "Root dan part",
          body: "Sebuah komponen terdiri dari satu root dan beberapa part, seperti lampu meja yang kamu rakit dari dudukan, bohlam, dan sakelar. Mulai dengan `defaultValue`, atau kendalikan dengan `value` dan `onValueChange`. Kalau mau mengganti elemen sebuah part, pakai `render`, bukan prop `as`.",
        },
        {
          title: "Kendalikan input",
          prompt:
            "Return sebuah Input yang menampilkan `query` dan terus memperbaruinya saat orang mengetik. Screen reader harus menyebutnya `Search`",
          hints: [
            "query harus masuk ke input, dan tiap perubahan harus kembali ke query",
            "Kamu butuh tiga prop: apa yang ditampilkan, apa yang dipanggil saat berubah, dan namanya",
            "Isi value dengan query, onValueChange dengan setQuery, dan aria-label dengan namanya",
          ],
        },
        {
          title: "Ganti elemennya",
          question: "Kamu mau Button tampil sebagai link. Apa yang kamu pakai?",
          options: ["Prop as", "Bungkus dengan <a>", "Prop render"],
          why: 'render mengganti elemennya dan perilakunya tetap ada: render={<a href="/docs" />}',
        },
      ],
    },
    control: {
      title: "Default atau dikendalikan",
      summary: "Biarkan dia menyimpan state-nya, atau kamu yang pegang",
      blocks: [
        {
          title: "Atur sekali, lalu biarkan",
          body: "`defaultChecked` itu seperti menyetel alarm sekali lalu membiarkannya jalan. Switch mulai dari situ, dan setelahnya dia menyimpan state-nya sendiri.",
        },
        {
          title: "Pegang setirnya",
          body: "Memberi `checked` itu seperti memegang setir sendiri. Switch minta izin berubah lewat `onCheckedChange`, dan cuma state-mu yang menentukan apa yang tampil.",
        },
        {
          title: "Pegang switch-nya",
          prompt:
            "Return sebuah Switch, lengkap dengan thumb di dalamnya, yang selalu mengikuti `on` dan mengubahnya saat ditekan",
          hints: [
            "on yang menentukan tampilan switch, jadi switch-nya tidak boleh menyimpan state sendiri",
            "Dia harus diberi tahu nilainya, dan harus bertanya padamu saat ditekan",
            "Isi checked dengan on dan onCheckedChange dengan setOn. SwitchThumb ditaruh di antara tag-nya",
          ],
        },
        {
          title: "Switch macet",
          question:
            "Kamu memberi checked={false} dan tidak pernah memperbaruinya. Apa yang terjadi saat diklik?",
          options: ["Tetap menyala", "Tetap mati", "Muncul error"],
          why: "Switch cuma meminta. Yang tampil adalah nilaimu, jadi dia tetap mati",
        },
      ],
    },
    dialog: {
      title: "Buka dialog",
      summary: "Trigger, isi, dan cara menutup yang sudah disediakan",
      blocks: [
        {
          title: "Ruangan dengan satu pintu",
          body: "Dialog itu seperti kamar pas: kamu masuk, tokonya menunggu di luar, dan kamu keluar lewat pintu yang sama. `DialogTrigger` membukanya, `DialogContent` membungkus isinya, dan `DialogTitle` memberinya nama.",
        },
        {
          title: "Keluar ruangan",
          question:
            "Seseorang menekan Escape untuk menutup dialog. Focus pindah ke mana?",
          options: [
            "Ke bagian atas halaman",
            "Tidak ke mana-mana, focus-nya hilang",
            "Kembali ke trigger",
          ],
          why: "Focus kembali ke tombol yang membukanya, jadi pengguna keyboard tidak kehilangan posisi",
        },
        {
          title: "Kendalikan dialog",
          prompt:
            "Tulis tag pembuka Dialog, supaya `open` menentukan dialognya tampil atau tidak, dan trigger serta Escape tetap bisa mengubah `open`",
          hints: [
            "Aturannya sama dengan switch: kamu yang memegang state, dan dialog meminta izin untuk mengubahnya",
            "Switch punya checked dan onCheckedChange. Nilai milik dialog namanya open, jadi callback-nya apa?",
            "Beri Dialog dua prop: open, dan callback yang namanya mirip onCheckedChange tapi untuk open",
          ],
        },
        {
          title: "Kenapa tertutup",
          question:
            "onOpenChange menerima (open, details). details.reason mana yang artinya ditutup dengan Escape?",
          options: ["escape-key", "close-press", "outside-press"],
          why: "close-press itu dari part Close, outside-press itu klik di luar",
        },
      ],
    },
    style: {
      title: "Style dari state",
      summary: "Baca data attribute yang dipasangnya",
      blocks: [
        {
          title: "Papan di pintu toko",
          body: "Toko membalik papannya antara Buka dan Tutup, dan kamu tinggal membacanya. Part ui-sdk melakukan hal yang sama lewat attribute seperti `data-open` atau `data-checked`, dan CSS-mu yang membacanya.",
        },
        {
          title: "Style saat terbuka",
          prompt:
            "Return sebuah DialogTrigger bertuliskan `Share`. Class-nya `bg-white`, dan jadi `bg-gray-100` selama dialognya terbuka",
          hints: [
            "Kamu tidak butuh state untuk ini. Part-nya sudah membawa papan yang memberi tahu dia terbuka",
            "Switch di langkah bacaan memakai data-checked: di depan sebuah class. Papan milik dialog memakai kata lain",
            "Satu className dengan dua class: bg-white, dan bg-gray-100 dengan data-open: di depannya",
          ],
        },
        {
          title: "Temukan part-nya",
          question:
            "Tiap part punya attribute tetap yang bisa kamu pilih di CSS. Yang mana?",
          options: ["id yang dibuat otomatis", "data-slot", "Inline style-nya"],
          why: "data-slot menyebut nama part-nya, misalnya dialog-content. id otomatis bisa berubah",
        },
      ],
    },
    names: {
      title: "Beri nama tiap kontrol",
      summary: "Label, dan tombol keyboard yang sudah disediakan",
      blocks: [
        {
          title: "Label di sakelar",
          body: "Sederet sakelar lampu tanpa label bikin orang main tebak-tebakan. Screen reader dan agent menemukan kontrol dari namanya, jadi beri label di tiap kontrol: `FieldLabel` di dalam `Field`, atau `aria-label` kalau tidak ada teks yang terlihat.",
        },
        {
          title: "Beri nama tombol ikon",
          prompt:
            "Return sebuah DialogClose yang cuma menampilkan XIcon. Screen reader harus menyebutnya `Close`",
          hints: [
            "Ikon tidak punya kata-kata, jadi tidak ada yang bisa dibacakan screen reader",
            "Langkah bacaan menyebut dua cara memberi label. Mana yang bisa dipakai tanpa teks yang terlihat?",
            "Taruh XIcon di dalam DialogClose, dan beri DialogClose sebuah aria-label",
          ],
        },
        {
          title: "Tombol keyboard gratis",
          question:
            "Sebuah Switch sedang mendapat focus. Tombol apa yang menyalakan atau mematikannya?",
          options: ["Space", "Tab", "Escape"],
          why: "Space membalik keadaannya. Handler-nya sudah ditulis ui-sdk, bukan kamu",
        },
      ],
    },
  },
}
