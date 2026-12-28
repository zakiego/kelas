import type { LessonTexts } from "@/lessons/all"

export const uiSdk: LessonTexts["paths"]["ui-sdk"] = {
  title: "Belajar ui-sdk",
  summary: "Bangun UI yang aksesibel dari perilaku yang kamu beri gaya sendiri",
  levels: {
    basic: {
      goal: "membuat kontrol yang bisa dipakai lewat keyboard dan screen reader",
      needs: "Komponen dan state di React",
    },
  },
  lessons: {
    intro: {
      title: "Apa itu ui-sdk",
      summary: "Perilakunya sudah ada, gayanya dari kamu",
      blocks: [
        {
          title: "Perilaku tanpa tampilan",
          body: "Komponen ui-sdk itu seperti mobil yang mesinnya sudah jalan tapi belum dicat. Dia mengurus keyboard, focus, pilihan, cara menutup, dan ARIA (penanda untuk screen reader) yang dibutuhkan. Dia tidak membawa style sama sekali, jadi tampilannya terserah kamu. Tiap komponen punya alamat import sendiri, seperti `@ui-sdk/react/select`.",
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
          question: "Dialog di-import dari mana?",
          options: [
            "@ui-sdk/react",
            "@ui-sdk/react/dialog",
            "@ui-sdk/core/internal/dialog",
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
          body: "Dialog itu seperti kamar pas: kamu masuk, tokonya menunggu di luar, dan kamu keluar lewat pintu yang sama. `DialogTrigger` membukanya, `DialogContent` membungkus isinya, dan `DialogTitle` memberinya nama. Setelah ditutup, focus kembali ke trigger. `onOpenChange` mendengar tiap perubahan, lengkap dengan `reason`-nya.",
        },
        {
          title: "Keluar ruangan",
          question:
            "Seseorang cuma memakai keyboard. Tombol kesepuluh di halaman membuka dialog, lalu dia menutupnya dengan Escape. Tab berikutnya membawanya ke mana?",
          options: [
            "Ke link pertama di halaman",
            "Tidak ke mana-mana, focus-nya hilang",
            "Ke tombol kesebelas",
          ],
          why: "Focus sudah kembali ke tombol kesepuluh, jadi dia lanjut dari sana dan tidak kehilangan posisi",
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
          body: "Toko membalik papannya antara Buka dan Tutup, dan kamu tinggal membacanya. Part ui-sdk melakukan hal yang sama lewat attribute seperti `data-open` atau `data-checked`, dan CSS-mu yang membacanya. Class di sini dari Tailwind, tiap class itu satu baris CSS, dan `data-checked:` di depannya berarti cuma saat itu. React menulis `className` untuk `class`.",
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
          body: "Sederet sakelar lampu tanpa label bikin orang main tebak-tebakan. Screen reader dan agent menemukan kontrol dari namanya, jadi beri label di tiap kontrol: `FieldLabel` di dalam `Field`, atau `aria-label` kalau tidak ada teks yang terlihat. Tombol keyboard sudah disediakan: Tab pindah ke sebuah kontrol, dan Space menekannya.",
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
    "checkpoint-basic": {
      title: "Dialog pengaturan",
      summary: "Dialog yang bisa dipakai tanpa mouse dan tanpa melihat layar",
      blocks: [
        {
          title: "Pengaturan untuk semua orang",
          body: "Sebuah aplikasi butuh dialog pengaturan pertamanya: satu tombol membukanya, satu switch menyalakan email, dan satu ikon menutupnya. Sebagian penggunanya tidak pernah memegang mouse, dan sebagian tidak pernah melihat layarnya. Buat bagian demi bagian, supaya mereka juga bisa memakainya.",
        },
        {
          title: "Switch-nya",
          prompt:
            "Return sebuah Switch, dengan thumb di dalamnya, yang selalu sama dengan `on` dan mengubahnya saat ditekan. Tidak ada teks di sebelahnya, dan screen reader harus menyebutnya `Email me`",
          hints: [
            "Dia butuh tiga hal: apa yang ditampilkan, apa yang dilakukan saat ditekan, dan nama",
            "Di sini kamu yang memegang state, jadi switch minta kamu yang mengubahnya. Dan tanpa teks di layar, namanya ditaruh di atribut",
            "Beri Switch checked, onCheckedChange, dan aria-label, lalu taruh SwitchThumb di antara tag-nya",
          ],
        },
        {
          title: "Jalan masuk",
          prompt:
            "Tulis tag pembuka Dialog yang dikendalikan `open`, dan trigger bertuliskan `Settings`. Trigger-nya punya class `bg-white`, dan `bg-gray-100` selama dialognya terbuka",
          hints: [
            "Dua tag: satu memegang state, dan satu di dalamnya yang ditekan orang",
            "Aturan dialog sama dengan switch, cuma nilainya bernama open. Warna trigger bisa membaca tanda yang sudah ada di part itu",
            "Dialog dapat open dan onOpenChange. DialogTrigger dapat satu className berisi bg-white dan data-open:bg-gray-100",
          ],
        },
        {
          title: "Jalan keluar",
          prompt:
            "Tulis isi DialogContent: judul bertuliskan `Settings`, dan tombol tutup yang cuma menampilkan XIcon. Screen reader harus menyebutnya `Close settings`",
          hints: [
            "Dua part, berurutan. Nama keduanya sudah ada di import",
            "Yang satu berisi kata. Yang lain cuma ikon, jadi namanya dari mana?",
            "DialogTitle berisi kata Settings. DialogClose dapat aria-label dan berisi XIcon",
          ],
        },
        {
          title: "Kelihatannya sama",
          question:
            "Seorang rekan setim mau mengganti Switch dengan div yang punya click handler, karena kelihatannya persis sama. Siapa yang jadi tidak bisa memakai pengaturannya, dan apa yang tadinya dikerjakan Switch untuk mereka?",
          sample:
            "Orang yang memakai keyboard jadi tidak bisa apa-apa: div tidak dapat focus waktu mereka menekan Tab, dan Space tidak melakukan apa-apa. Orang yang memakai screen reader tidak mendengar bahwa ada switch, atau apakah switch itu menyala. Semua itu dikerjakan Switch sendiri, jadi dengan div kita harus membuatnya lagi dari awal.",
        },
      ],
    },
  },
}
