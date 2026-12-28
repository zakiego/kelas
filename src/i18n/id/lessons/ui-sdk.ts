import type { LessonTexts } from "@/lessons/all"

export const uiSdk: LessonTexts["paths"]["ui-sdk"] = {
  title: "Komponen React dengan ui-sdk",
  summary:
    "Buat dialog, switch, dan formulir yang bisa dipakai dengan keyboard dan screen reader, dengan gayamu sendiri",
  levels: {
    basic: {
      goal: "membuat dialog pengaturan yang bisa dipakai cuma dengan keyboard atau screen reader",
      needs: "Komponen dan state di React",
    },
  },
  lessons: {
    intro: {
      title: "Apa yang diberikan ui-sdk",
      summary:
        "Pakai komponen yang sudah punya perilaku, dan tambahkan gayanya sendiri",
      blocks: [
        {
          title: "Komponen ui-sdk punya perilaku, tapi tanpa gaya",
          body: "ui-sdk adalah library berisi komponen, seperti switch, dialog, dan menu. Perilakunya sudah ada: komponennya merespons keyboard, memindahkan focus, serta membuka dan menutup. Komponennya juga memasang ARIA, atribut yang memberi tahu screen reader sesuatu itu apa, misalnya bahwa sebuah switch menyala. Gayanya tidak ada, jadi tampilannya kamu yang menentukan. Library seperti ini disebut headless.\n\nIni menghemat kerja, karena tanpa itu kamu harus menulis dan mengetes perilakunya sendiri untuk setiap kontrol.\n\nPerintah di bawah memasang dua package: `@ui-sdk/react` berisi komponen React, dan `@ui-sdk/core` berisi perilaku yang jadi dasarnya. Setiap komponen di-import dari alamatnya sendiri, misalnya `@ui-sdk/react/select`.",
        },
        {
          title: "Switch tanpa CSS",
          question:
            "Kamu menaruh Switch dari ui-sdk di sebuah halaman dan tidak menulis CSS sama sekali. Apa yang kamu dapat?",
          options: [
            "Switch yang bisa dipakai dengan keyboard dan screen reader, tapi belum punya desain",
            "Switch dengan tema bawaan ui-sdk",
            "Cuma type TypeScript, dan switch-nya kamu tulis sendiri",
          ],
          why: "Perilaku dan ARIA-nya ada di dalam komponen, jadi switch-nya langsung bisa dipakai. Tema bawaan tidak ada, karena ui-sdk menyerahkan semua gayanya ke kamu. Jadi langkah berikutnya adalah menulis CSS-nya",
        },
        {
          title: "Import sebuah dialog",
          question:
            "Kamu mau memakai Dialog di aplikasi React. Dari mana kamu meng-import-nya?",
          options: [
            "@ui-sdk/react",
            "@ui-sdk/react/dialog",
            "@ui-sdk/core/internal/dialog",
          ],
          why: "Setiap komponen punya alamat sendiri: `@ui-sdk/react/` lalu namanya. Dari `@ui-sdk/react` saja tidak ada yang bisa di-import. Path yang berisi `internal` tidak dibuat untuk aplikasi, jadi bisa berubah atau hilang di update mana pun",
        },
      ],
    },
    compose: {
      title: "Menyusun komponen dari part",
      summary: "Beri nilai, terima perubahannya, dan pilih elemennya",
      blocks: [
        {
          title: "Part, nilai, dan elemen",
          body: "Banyak komponen ui-sdk tersusun dari beberapa part yang ditaruh di dalam part lain. Part yang paling luar disebut root. Misalnya, `Dialog` adalah root, dan `DialogTitle` adalah part di dalamnya. Komponen sederhana seperti `Input` cuma punya satu part.\n\nDengan `defaultValue` kamu cuma memilih nilai awalnya, dan komponennya mengingat perubahannya sendiri. Dengan `value` kamu memberi nilai dari state-mu, dan `onValueChange` menerima setiap nilai baru. Di kode di bawah, input-nya menampilkan `url`, dan `setUrl` menyimpan yang diketik orang. `aria-label` adalah nama yang disebut screen reader.\n\nSetiap part jadi elemen HTML di halaman. Dengan prop `render` kamu bisa memilih elemen lain.",
        },
        {
          title: "Hubungkan input dengan state-mu",
          prompt:
            "Return sebuah `Input` yang selalu menampilkan `query`. Waktu orang mengetik, `query` harus ikut berubah. Screen reader harus menyebut input ini `Search`",
          hints: [
            "Input-nya harus menampilkan state, dan state-nya harus tahu setiap perubahan",
            "Input di langkah bacaan punya tiga prop: untuk yang ditampilkan, untuk yang terjadi waktu berubah, dan untuk namanya",
            "Isi value dengan query, onValueChange dengan setQuery, dan aria-label dengan namanya",
          ],
        },
        {
          title: "Tombol yang harus jadi link",
          question:
            "Sebuah Button harus membawa orang ke `/docs`, jadi di halaman elemennya harus link. Bagaimana caranya?",
          options: [
            'Dengan prop `as="a"`',
            "Taruh Button di dalam `<a>`",
            "Dengan prop `render`",
          ],
          why: '`render={<a href="/docs" />}` membuat part itu jadi `<a>`, bukan `<button>`, dan perilaku part-nya tetap ada. Library lain sering memakai `as`, tapi ui-sdk tidak punya prop itu. Kalau Button dibungkus `<a>`, ada kontrol di dalam kontrol lain, dan itu tidak boleh di HTML',
        },
      ],
    },
    control: {
      title: "Siapa yang menyimpan state switch",
      summary: "Pilih antara komponen uncontrolled dan controlled",
      blocks: [
        {
          title: "Switch uncontrolled menyimpan state-nya sendiri",
          body: "Sebuah switch menyala atau mati, dan harus ada yang mengingatnya. Kalau itu diserahkan ke switch-nya, namanya uncontrolled. Kamu cuma menyebut keadaan awalnya.\n\nDi kode di bawah, `defaultChecked` artinya switch-nya menyala di awal. Waktu ditekan, switch itu mematikan dirinya sendiri dan mengingatnya. Kamu tidak menulis state apa pun untuk itu.\n\n`SwitchThumb` adalah bulatan yang bergeser. `label` di sekeliling switch memberinya nama, `Airplane mode`. Pakai cara ini kalau bagian lain di halamanmu tidak perlu tahu switch-nya menyala atau tidak.",
        },
        {
          title: "Switch controlled menampilkan state-mu",
          body: "Kadang bagian lain di halaman perlu tahu apakah switch-nya menyala, misalnya untuk menyimpannya. Kalau begitu, kamu yang memegang state-nya dan memberikannya ke switch. Ini disebut controlled.\n\n`checked={on}` memberi tahu switch apa yang harus ditampilkan. Waktu ditekan, switch-nya tidak mengubah dirinya sendiri. Switch memanggil `onCheckedChange` dengan nilai barunya, `true` atau `false`. Di kode di bawah itu `setOn`, jadi `on` berubah, React me-render lagi, dan switch-nya menampilkan nilai yang baru.\n\nKamu butuh kedua prop itu. `checked` menentukan apa yang dilihat orang, dan tanpa `onCheckedChange` tidak ada yang mengubah state-mu.",
        },
        {
          title: "Hubungkan switch dengan state-mu",
          prompt:
            "Return sebuah `Switch` dengan `SwitchThumb` di dalamnya. Switch itu selalu menampilkan nilai `on`, dan kalau ditekan, `on` ikut berubah",
          hints: [
            "State-nya sudah ada, yaitu on. Jadi switch-nya tidak boleh menyimpan state sendiri",
            "Kamu butuh satu prop untuk yang ditampilkan switch, dan satu untuk yang terjadi waktu switch ditekan",
            "Isi checked dengan on dan onCheckedChange dengan setOn. SwitchThumb ditaruh di antara tag-nya",
          ],
        },
        {
          title: "Switch dengan nilai yang tetap",
          question:
            "Kamu menulis `checked={false}` di sebuah Switch, dan tidak ada yang mengubah nilai itu. Apa yang terjadi waktu switch-nya ditekan?",
          options: [
            "Menyala, karena ditekan",
            "Tetap mati",
            "React menampilkan error, dan switch-nya hilang",
          ],
          why: "Dengan `checked`, switch menampilkan nilaimu dan tidak mengubah dirinya sendiri. Nilaimu selalu `false`, jadi switch-nya tetap mati. Kalau kamu cuma mau switch-nya mati di awal, jangan tulis `checked`, dan switch-nya akan menyimpan state-nya sendiri",
        },
      ],
    },
    dialog: {
      title: "Membuka dan menutup dialog",
      summary: "Pakai part-part dialog dan pegang state-nya sendiri",
      blocks: [
        {
          title: "Yang dilakukan dialog dengan sendirinya",
          body: "Dialog adalah jendela kecil di atas halaman. `DialogTrigger` adalah tombol yang membukanya, `DialogContent` adalah jendelanya, `DialogTitle` adalah nama yang disebut screen reader, dan `DialogClose` adalah tombol untuk menutupnya.\n\nSelama terbuka, tombol Tab tetap di dalam dialog. Orang bisa menutupnya dengan Escape atau dengan menekan di luarnya. Setelah itu focus kembali ke trigger, jadi orang yang memakai keyboard bisa lanjut dari tempatnya tadi.\n\n`Dialog` menyimpan state-nya sendiri, seperti switch uncontrolled. Ada juga `onOpenChange`, yang menerima nilai baru dan `details`. Di `details.reason` tertulis kenapa berubah, misalnya `trigger-press` kalau orang menekan trigger-nya.",
        },
        {
          title: "Focus setelah Escape",
          question:
            "Seseorang cuma memakai keyboard. Tombol kesepuluh di halaman membuka dialog, lalu dia menutupnya dengan Escape. Setelah itu dia menekan Tab. Dia sampai di mana?",
          options: [
            "Di link pertama di halaman",
            "Tidak ke mana-mana, karena focus-nya hilang",
            "Di tombol kesebelas",
          ],
          why: "Waktu dialognya ditutup, focus kembali ke trigger-nya, yaitu tombol kesepuluh. Tab berikutnya lanjut dari sana. Tanpa itu, dia sering harus mulai lagi dari atas halaman dan menekan Tab sepuluh kali",
        },
        {
          title: "Hubungkan dialog dengan state-mu",
          prompt:
            "Tulis tag pembuka `Dialog`. Dialognya terbuka kalau `open` true, dan tertutup kalau false. Waktu orang menekan trigger atau Escape, `open` juga harus berubah",
          hints: [
            "Caranya seperti switch controlled: kamu yang memegang state, dan komponennya memanggil sebuah function kalau state itu harus berubah",
            "Switch punya checked dan onCheckedChange. Di sini nilainya bernama open. Apa nama function yang menerima nilai baru di langkah bacaan?",
            "Beri Dialog dua prop. Prop open berisi state-nya, dan onOpenChange berisi function yang mengubahnya",
          ],
        },
        {
          title: "Cari tahu kenapa dialog tertutup",
          question:
            'Sebuah formulir ada di dalam dialog. Kamu mau bertanya "Buang perubahanmu?" cuma kalau orang menutupnya dengan Escape. Nilai `details.reason` mana yang kamu cari?',
          options: ["`escape-key`", "`close-press`", "`outside-press`"],
          why: "`escape-key` artinya dialognya tertutup karena tombol Escape. Kamu dapat `close-press` kalau orang menekan `DialogClose`, dan `outside-press` kalau orang menekan di luar dialog",
        },
      ],
    },
    style: {
      title: "Mengatur gaya menurut state",
      summary: "Pakai atribut yang dipasang ui-sdk di setiap part",
      blocks: [
        {
          title: "Atribut menunjukkan state sebuah part",
          body: "ui-sdk memasang atribut di elemen yang dibuatnya. `data-slot` berisi nama part-nya, misalnya `switch`. Atribut lain cuma ada di keadaan tertentu: switch yang menyala punya `data-checked`, dan part dari dialog yang terbuka punya `data-open`. CSS-mu bisa memilih atribut itu, jadi kamu tidak butuh state tambahan untuk gayanya.\n\nClass di bawah dari Tailwind, di mana setiap class adalah satu potongan kecil CSS. `bg-gray-300` membuat latarnya abu-abu. Dengan `data-checked:` di depannya, class cuma berlaku kalau elemennya punya atribut itu, jadi switch-nya jadi hijau waktu menyala.\n\nDi React kamu menulis `className`, bukan `class`.",
        },
        {
          title: "Warna lain selama dialog terbuka",
          prompt:
            "Return sebuah `DialogTrigger` dengan teks `Share`. Latarnya `bg-white`, dan berubah jadi `bg-gray-100` selama dialognya terbuka. Pakai class saja, tanpa state",
          hints: [
            "Trigger-nya sudah punya atribut yang memberi tahu bahwa dialognya terbuka. Kamu cuma perlu memakainya di sebuah class",
            "Di langkah bacaan, data-checked: ada di depan sebuah class. Atribut apa yang dimiliki part dari dialog yang terbuka?",
            "Tulis satu className dengan dua class: bg-white, dan bg-gray-100 dengan data-open: di depannya",
          ],
        },
        {
          title: "Satu aturan CSS untuk semua dialog",
          question:
            "Kamu mau satu aturan di file CSS yang mengatur gaya isi semua dialog di aplikasimu. Kamu memilihnya lewat apa?",
          options: [
            "`id` yang dibuat otomatis oleh ui-sdk",
            "`data-slot` miliknya",
            "`style` inline miliknya",
          ],
          why: '`data-slot` berisi nama part-nya, jadi `[data-slot="dialog-content"]` memilih isi semua dialog. Kurung siku memilih elemen lewat atributnya. `id` yang dibuat otomatis beda di setiap dialog dan bisa berubah',
        },
      ],
    },
    names: {
      title: "Memberi nama setiap kontrol",
      summary: "Tambahkan label yang bisa disebut screen reader",
      blocks: [
        {
          title: "Screen reader mengenali kontrol dari namanya",
          body: "Kontrol adalah sesuatu yang dipakai orang, seperti input, tombol, atau switch. Screen reader menyebut namanya, jadi tanpa nama orang cuma mendengar kolom isian atau tombol. Agent AI yang mengoperasikan halaman juga memakai nama itu.\n\nAda dua cara memberinya. Kalau namanya kelihatan di halaman, taruh `FieldLabel` dan kontrolnya bersama di dalam `Field`. ui-sdk menghubungkan keduanya, jadi kamu tidak butuh `for` dan `id`. Kalau tidak ada teks yang kelihatan, misalnya di tombol yang cuma berisi ikon, pakai `aria-label`.\n\nDi kode di bawah, nama input-nya `Username`. Kamu cuma menambahkan namanya. Tombol keyboard sudah diurus ui-sdk, seperti Tab untuk sampai ke sebuah kontrol dan Space untuk menekan tombol atau switch.",
        },
        {
          title: "Beri nama tombol yang cuma berisi ikon",
          prompt:
            "Return sebuah `DialogClose` yang cuma menampilkan `XIcon`, tanpa teks di layar. Screen reader harus menyebut tombolnya `Close`",
          hints: [
            "Screen reader tidak bisa membaca ikon, jadi namanya harus datang dari tempat lain",
            "Langkah bacaan punya dua cara memberi nama kontrol. Mana yang untuk kontrol tanpa teks yang kelihatan?",
            "Taruh XIcon di antara tag DialogClose, dan beri DialogClose aria-label berisi namanya",
          ],
        },
        {
          title: "Memakai switch dengan keyboard",
          question:
            "Orang yang tidak memakai mouse sudah sampai di sebuah Switch, jadi switch itu punya focus. Tombol apa yang menyalakan atau mematikannya?",
          options: ["Space", "Tab", "Escape"],
          why: "Space menekan kontrol yang sedang punya focus, jadi switch-nya menyala atau mati. Tab memindahkan focus ke kontrol berikutnya, dan Escape menutup sesuatu, misalnya dialog. ui-sdk yang mengurus tombol-tombol ini, jadi kamu tidak menulis kode untuk itu",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Buat dialog pengaturan",
      summary:
        "Buat dialog yang bisa dipakai tanpa mouse dan tanpa melihat layar",
      blocks: [
        {
          title: "Yang dibutuhkan dialog pengaturan",
          body: "Sebuah aplikasi yang mengirim email belum punya pengaturan, jadi orang tidak bisa mematikan emailnya. Timnya mau dialog untuk itu. Tombol bertuliskan `Settings` membukanya, sebuah switch menyalakan atau mematikan emailnya, dan tombol yang cuma berisi ikon menutupnya.\n\nSebagian pengguna aplikasi ini cuma memakai keyboard. Sebagian lagi tunanetra dan memakai screen reader. Dialognya harus bisa dipakai oleh mereka semua.\n\nDi checkpoint ini kamu membuat switch-nya, lalu dialog dengan trigger-nya, lalu judul dan tombol tutupnya. Di akhir, kamu menjelaskan ke rekan setim kenapa kamu tidak memakai div.",
        },
        {
          title: "Buat switch untuk email",
          prompt:
            "Return sebuah `Switch` dengan `SwitchThumb` di dalamnya. Switch itu selalu menampilkan nilai `on`, dan kalau ditekan, `on` ikut berubah. Tidak ada teks di sebelahnya, tapi screen reader harus menyebutnya `Email me`",
          hints: [
            "Switch-nya perlu tahu apa yang ditampilkan, apa yang dilakukan waktu ditekan, dan apa namanya",
            "State-nya sudah ada, jadi ini switch controlled. Tidak ada teks yang kelihatan, jadi namanya ditulis di mana?",
            "Beri Switch checked, onCheckedChange, dan aria-label, lalu taruh SwitchThumb di antara tag-nya",
          ],
        },
        {
          title: "Buka dialognya dengan tombol",
          prompt:
            "Tulis tag pembuka `Dialog` dan `DialogTrigger` di dalamnya. Dialognya terbuka kalau `open` true, dan trigger serta Escape harus mengubah `open`. Teks trigger-nya `Settings`. Latarnya `bg-white`, dan `bg-gray-100` selama dialognya terbuka",
          hints: [
            "Kamu menulis dua tag: Dialog, yang menerima state, dan di dalamnya tombol yang ditekan orang",
            "Dialog butuh nilainya dan function untuk perubahannya, seperti switch controlled. Untuk warnanya, pakai atribut yang dipasang di trigger waktu dialognya terbuka",
            "Beri Dialog prop open dan onOpenChange. Beri DialogTrigger satu className berisi bg-white dan data-open:bg-gray-100",
          ],
        },
        {
          title: "Tambahkan judul dan tombol tutup",
          prompt:
            "Tulis dua part di dalam `DialogContent`. Pertama judulnya, dengan teks `Settings`. Setelah itu tombol yang menutup dialog dan cuma menampilkan `XIcon`. Screen reader harus menyebut tombol itu `Close settings`",
          hints: [
            "Kamu butuh dua part, yang satu setelah yang lain. Namanya bisa kamu lihat di import di bagian atas",
            "Judulnya berisi teks. Tombolnya cuma berisi ikon, jadi dari mana screen reader tahu namanya?",
            "Tulis Settings di antara tag DialogTitle. Beri DialogClose aria-label, dan taruh XIcon di dalamnya",
          ],
        },
        {
          title: "Jelaskan kenapa div tidak cukup",
          question:
            "Seorang rekan setim mau mengganti Switch dengan div yang punya click handler, karena tampilannya persis sama. Jelaskan siapa yang tidak bisa memakai pengaturannya lagi, dan apa yang dilakukan Switch untuk mereka.",
          sample:
            "Orang yang cuma memakai keyboard tidak bisa memakainya lagi. Sebuah div tidak dapat focus waktu mereka menekan Tab, dan menekan Space tidak berefek apa-apa. Orang yang memakai screen reader tidak mendengar bahwa itu switch, dan juga tidak tahu apakah switch-nya menyala atau mati. Semua itu dilakukan Switch dengan sendirinya. Dengan div, kita harus membuat dan mengetesnya sendiri.",
        },
      ],
    },
  },
}
