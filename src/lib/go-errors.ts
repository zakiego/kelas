import type { Lang } from "@/i18n/lang"
import type { GoError } from "./go-engine"

// Go's own message always shows, in Go's words, because learning to read it is part of
// learning Go. Under it comes one sentence about what it means and what to look at.
// What isn't here stays with only Go's words.

type Say = (m: string[], e: GoError) => Record<Lang, string> | undefined
type Rule = [text: RegExp, say: Say]

const both = (en: string, id: string) => ({ en, id })

// What people write out of habit from JavaScript. Looked up in the line without its
// text and comments, and only when Go refused that line.
const HABITS: Rule[] = [
  [
    /\bconsole\s*\./,
    () =>
      both(
        "Go prints with fmt.Println, not console.log",
        "Go mencetak dengan fmt.Println, bukan console.log"
      ),
  ],
  [
    /^(?:let|const)\s+\w+\s*=/,
    ([s]) =>
      s.startsWith("let")
        ? both(
            "Go has no let. Make a variable with name := value",
            "Go tidak punya let. Buat variabel dengan nama := nilai"
          )
        : both(
            "In Go, const is only for values that are known before the program runs. Use name := value",
            "Di Go, const cuma untuk nilai yang sudah pasti sebelum programnya jalan. Pakai nama := nilai"
          ),
  ],
  [
    /^(?:async\s+)?function\b/,
    () =>
      both(
        "A function starts with func in Go",
        "Di Go, function diawali dengan func"
      ),
  ],
  [
    /^while\b/,
    () =>
      both(
        "Go has no while. A for with only a condition does the same",
        "Go tidak punya while. for yang isinya cuma syarat melakukan hal yang sama"
      ),
  ],
  [
    /\bfor\s*\(?.*\bof\b/,
    () =>
      both(
        "Go walks a list with for i, v := range list",
        "Go menelusuri daftar dengan for i, v := range daftar"
      ),
  ],
  [
    /=>/,
    () =>
      both(
        "Go has no arrow functions. Write func() { }",
        "Go tidak punya arrow function. Tulis func() { }"
      ),
  ],
  [/[!=]==/, () => both("Go only has == and !=", "Go cuma punya == dan !=")],
  [
    /\btry\s*\{|\bcatch\b|\bthrow\b/,
    () =>
      both(
        "Go has no try, catch or throw. A function gives its error back, and you check it with if err != nil",
        "Go tidak punya try, catch, atau throw. Function mengembalikan error-nya, dan kamu memeriksanya dengan if err != nil"
      ),
  ],
  [
    /\b(?:undefined|null)\b/,
    () =>
      both(
        "Go has no null or undefined. What's empty is nil",
        "Go tidak punya null atau undefined. Yang kosong itu nil"
      ),
  ],
  [
    /\.(?:length|push)\b/,
    ([s]) =>
      s === ".push"
        ? both(
            "A slice has no push. It's list = append(list, value)",
            "Slice tidak punya push. Tulis list = append(list, nilai)"
          )
        : both(
            "Go counts with len(list), not list.length",
            "Go menghitung dengan len(list), bukan list.length"
          ),
  ],
  [
    /\?[^?:]*:/,
    () =>
      both(
        "Go has no a ? b : c. Use an if with an else",
        "Go tidak punya a ? b : c. Pakai if dan else"
      ),
  ],
]

HABITS.push(
  [
    /^(?:export|public|private)\s/,
    () =>
      both(
        "Go has no word for this. A name with a capital letter can be used by other packages, and one with a small letter can't",
        "Go tidak punya kata untuk ini. Nama yang diawali huruf besar bisa dipakai package lain, dan yang diawali huruf kecil tidak"
      ),
  ],
  [
    /\bimplements\b/,
    () =>
      both(
        "Nobody says implements in Go. A type fits as soon as it has the methods",
        "Di Go tidak ada implements. Sebuah type langsung cocok begitu punya method-nya"
      ),
  ],
  [
    /^(?:class|struct|interface)\s+\w+/,
    ([m]) =>
      both(
        `The word type comes first, then the name, then what it is: type Song ${m.startsWith("interface") ? "interface" : "struct"} { }`,
        `Kata type ditulis dulu, lalu namanya, lalu jenisnya: type Song ${m.startsWith("interface") ? "interface" : "struct"} { }`
      ),
  ],
  [
    /^return\s*\[[^\]]/,
    () =>
      both(
        "Two results go back with only a comma between them: return 0, false",
        "Dua hasil dikembalikan cuma dengan koma di antaranya: return 0, false"
      ),
  ],
  [
    /\+\+\w|--\w|[(,=]\s*\w+(?:\+\+|--)/,
    () =>
      both(
        "In Go, i++ is a line of its own. It gives nothing back, and there's no ++i",
        "Di Go, i++ itu satu baris sendiri. Dia tidak menghasilkan nilai, dan ++i tidak ada"
      ),
  ],
  [
    /^for\b.*\bin\s+range\b/,
    () => both("It's := range, without in", "Tulisnya := range, tanpa in"),
  ],
  [
    /^(?:for|if|switch)\s*\(.*:=/,
    () =>
      both(
        "Go has no ( ) around this part. Leave them out",
        "Di Go bagian ini tidak dikurung ( ). Hapus kurungnya"
      ),
  ],
  [
    /^(?:string|int|float64|bool)\s+\w+\s*(?:=|$)|^var\s+\w+\s*:/,
    () =>
      both(
        "The name comes first and the type after it, with only a space between them: var city string",
        "Namanya dulu, baru type-nya, cuma dipisah spasi: var city string"
      ),
  ]
)

// The compiler's messages. The first one that fits is used.
const BUILD: Rule[] = [
  [
    /mismatched types int and time\.Duration/,
    () =>
      both(
        "A length of time has a type of its own. Turn the number into one first: time.Duration(n) * time.Second",
        "Lama waktu punya type sendiri. Ubah dulu angkanya: time.Duration(n) * time.Second"
      ),
  ],
  [
    /select case must be send or receive/,
    () =>
      both(
        "A case in a select takes from a channel or sends to one. There's an arrow missing: case <-ch:",
        "Case di dalam select mengambil dari channel atau mengirim ke sana. Panahnya belum ada: case <-ch:"
      ),
  ],
  [
    /cannot close receive-only channel/,
    () =>
      both(
        "This side may only receive, and closing is for the side that sends. Look at the arrow in the type",
        "Sisi ini cuma boleh menerima, dan yang menutup adalah pengirimnya. Lihat panah di type-nya"
      ),
  ],
  [
    /cannot (send to receive-only|receive from send-only) channel/,
    ([, how]) =>
      how.startsWith("send")
        ? both(
            "The arrow in the type says that this side only receives",
            "Panah di type-nya bilang sisi ini cuma menerima"
          )
        : both(
            "The arrow in the type says that this side only sends",
            "Panah di type-nya bilang sisi ini cuma mengirim"
          ),
  ],
  [
    /unexpected keyword go, expected expression/,
    () =>
      both(
        "go gives nothing back, because the work isn't done yet. Let the goroutine send its answer over a channel",
        "go tidak mengembalikan apa-apa, karena pekerjaannya belum selesai. Biarkan goroutine-nya mengirim jawabannya lewat channel"
      ),
  ],
  [
    /type parameter (\w+) cannot use operator (\S+?)\)/,
    ([, t, op]) =>
      both(
        `Not every type knows ${op}, and ${t} can be any of them. Say what it has to be able to do, like [${t} cmp.Ordered]`,
        `Tidak semua type mengenal ${op}, dan ${t} bisa apa saja. Sebutkan apa yang harus dia bisa, misalnya [${t} cmp.Ordered]`
      ),
  ],
  [
    /^undefined: (?:this|self)$/,
    () =>
      both(
        "The thing itself has the name that's in front of the method, like t in func (t *Tank)",
        "Bendanya sendiri memakai nama yang ditulis di depan method-nya, misalnya t di func (t *Tank)"
      ),
  ],
  [
    /^undefined: (\w+)$/,
    ([, x], e) =>
      /^func\b/.test(e.code)
        ? /\(\s*(?:int|string|float64|bool)\s+\w+/.test(e.code)
          ? both(
              "The name comes first and the type after it: func double(n int) int",
              "Namanya dulu, baru type-nya: func double(n int) int"
            )
          : both(
              `Go looked for a type called ${x}. Behind every name between the ( ) comes its type, like n int`,
              `Go mencari type bernama ${x}. Di belakang tiap nama di dalam ( ) ada type-nya, misalnya n int`
            )
        : undefined,
  ],
  [
    /^multiple-value (\S+)\(/,
    ([, f]) =>
      both(
        `${f} gives back more than one thing, so take them apart first: value, err := ${f}( )`,
        `${f} mengembalikan lebih dari satu hal, jadi pisahkan dulu: nilai, err := ${f}( )`
      ),
  ],
  [
    /^cannot use .+ of type \[\](\S+)\) as \1 value in argument to append/,
    () =>
      both(
        "This adds one value, and it's a whole slice. With ... behind it, everything in it goes in",
        "Ini menambahkan satu nilai, padahal isinya satu slice penuh. Beri ... di belakangnya supaya semua isinya ikut masuk"
      ),
  ],
  [
    /^cannot use .+ type \*(\S+)\) as \1 value/,
    ([, t]) =>
      both(
        `& hands over a pointer, and a ${t} is asked for here. To change the real one, the type has to be *${t}`,
        `& memberikan pointer, sedangkan di sini diminta ${t}. Supaya yang asli bisa diubah, type-nya harus *${t}`
      ),
  ],
  [
    /^cannot use (\S+) \(.+ type (\S+)\) as \*\2 value/,
    ([, x, t]) =>
      both(
        `A pointer to a ${t} is asked for here. That's &${x}`,
        `Di sini diminta pointer ke ${t}. Tulis &${x}`
      ),
  ],
  [
    /^cannot use (\S+) \(variable of type int\) as string value in map index/,
    ([, x]) =>
      both(
        `${x} is a position here, not a name. range gives the position first, and what's there second`,
        `Di sini ${x} itu posisi, bukan nama. range memberi posisinya dulu, baru isinya`
      ),
  ],
  [
    /mismatched types (\S+) and untyped nil/,
    ([, t]) =>
      both(
        `${an(t)[0].toUpperCase()}${an(t).slice(1)} is never nil, so there's nothing to compare`,
        `${t} tidak pernah nil, jadi tidak ada yang bisa dibandingkan`
      ),
  ],
  [
    /unknown field (\w+) in struct literal of type (\S+), but does have (\w+)/,
    ([, , t, y]) =>
      both(
        `In ${t} it's called ${y}. Capitals count in Go`,
        `Di ${t} namanya ${y}. Huruf besar dan kecil berbeda di Go`
      ),
  ],
  [
    /unknown field (\w+) in struct literal of type (\S+)/,
    ([, x, t]) =>
      both(
        `${t} has no place called ${x}`,
        `${t} tidak punya tempat bernama ${x}`
      ),
  ],
  [
    /in struct type; possibly missing|^syntax error: unexpected :, expected type/,
    () =>
      both(
        "Every place gets a line of its own with only a name and a type, like Title string. No commas, no : and no =",
        "Tiap tempat ditulis di barisnya sendiri, cuma nama dan type, misalnya Title string. Tanpa koma, tanpa :, dan tanpa ="
      ),
  ],
  [
    /unexpected \{ in type declaration/,
    () =>
      both(
        "Go wants to know what kind of type it is: put struct or interface in front of the {",
        "Go mau tahu ini type jenis apa: tulis struct atau interface di depan {"
      ),
  ],
  [
    /operator \S+ not defined on struct/,
    () =>
      both(
        "Whole structs have no smaller or bigger. Compare one of their places",
        "Struct utuh tidak punya lebih kecil atau lebih besar. Bandingkan salah satu tempat di dalamnya"
      ),
  ],
  [
    /unexpected & in parameter list/,
    () =>
      both(
        "The type of a pointer has a star: *Boat. The & is for the call, where you make one",
        "Type sebuah pointer memakai bintang: *Boat. Tanda & dipakai di pemanggilannya, saat kamu membuatnya"
      ),
  ],
  [
    /cannot indirect/,
    () =>
      both(
        "With a dot you're at the real one already. Leave out the *",
        "Dengan titik kamu sudah sampai ke yang asli. Hapus tanda *"
      ),
  ],
  [
    /does not (?:implement|satisfy) \S+ \(missing method (\w+)\)\n\s*have (\w+)\(/,
    ([, want, have]) =>
      both(
        `It has ${have}, and ${want} is asked for. Capitals count in Go`,
        `Yang ada ${have}, sedangkan yang diminta ${want}. Huruf besar dan kecil berbeda di Go`
      ),
  ],
  [
    /does not satisfy error/,
    () =>
      both(
        "It only counts as an error when it has a method Error() string",
        "Sesuatu baru dianggap error kalau punya method Error() string"
      ),
  ],
  [
    /field and method with the same name (\w+)/,
    ([, x]) =>
      both(
        `A place and a method can't both be called ${x}. Give the place a small letter`,
        `Tempat dan method tidak boleh sama-sama bernama ${x}. Awali nama tempatnya dengan huruf kecil`
      ),
  ],
  [
    /^could not import example\.com/,
    () =>
      both(
        "There's no folder with this name here",
        "Di sini tidak ada folder dengan nama ini"
      ),
  ],
  [
    /\(no value\) used as value/,
    () =>
      both(
        "This function gives nothing back. What comes out of it has to be behind the ( ) in its func line, and it needs a return",
        "Function ini tidak mengembalikan apa-apa. Type hasilnya harus ditulis setelah ( ) di baris func-nya, dan dia butuh return"
      ),
  ],
  [
    /operator ! not defined/,
    () =>
      both(
        "! only turns around a true or false. Compare it instead, like err != nil or n == 0",
        "! cuma membalik true atau false. Bandingkan saja, misalnya err != nil atau n == 0"
      ),
  ],
  [
    /operator (?:\|\||&&) not defined/,
    ([], e) =>
      /^case\b/.test(e.code)
        ? both(
            "One case can have several values, with commas between them",
            "Satu case bisa punya beberapa nilai, dipisah koma"
          )
        : both(
            "Both sides have to be a yes or no of their own, like a > 0 && b > 0",
            "Kedua sisinya harus ya atau tidak sendiri-sendiri, misalnya a > 0 && b > 0"
          ),
  ],
  [
    /unexpected (?:comma|:) after top level declaration/,
    ([m]) =>
      m.includes("comma")
        ? both(
            "Two results go between ( ), like (int, bool)",
            "Dua hasil ditulis di dalam ( ), misalnya (int, bool)"
          )
        : both(
            "There's no : in front of the type of the result, only a space",
            "Tidak ada : sebelum type hasilnya, cukup spasi"
          ),
  ],
  [
    /cannot use \w+(?:, \w+)* := .* as value/,
    () =>
      both(
        "After making the variable comes a ; and then the condition: if n := a - b; n > 0",
        "Setelah membuat variabelnya, beri ; lalu syaratnya: if n := a - b; n > 0"
      ),
  ],
  [
    /^declared and not used: (\w+)/,
    ([, x], e) =>
      new RegExp(`^${x} := .*\\b${x}\\b`).test(e.code)
        ? both(
            `:= makes a second ${x} that only lives between these { }. To change the first one, use =`,
            `:= membuat ${x} kedua yang cuma hidup di dalam { } ini. Untuk mengubah yang pertama, pakai =`
          )
        : both(
            `You made ${x}, but nothing reads it. Go doesn't build a program with a variable nobody needs`,
            `Kamu membuat ${x}, tapi tidak ada yang membacanya. Go tidak mau membangun program dengan variabel yang tidak dipakai`
          ),
  ],
  [
    /^"([^"]+)" imported and not used/,
    ([, x]) =>
      both(
        `Nothing here uses ${x}. Go refuses an import nobody needs`,
        `Tidak ada yang memakai ${x} di sini. Go menolak import yang tidak dipakai`
      ),
  ],
  [
    /^undefined: (\w+)\.(\w+) \(but have (\w+)\)/,
    ([, a, , c]) =>
      both(
        `It's ${a}.${c}. Capitals count in Go`,
        `Yang benar ${a}.${c}. Huruf besar dan kecil berbeda di Go`
      ),
  ],
  [
    /^undefined: (\w+)\.([a-z]\w*)$/,
    ([, a, b]) =>
      both(
        `${b} starts with a small letter, so only code inside the package ${a} can use it`,
        `${b} diawali huruf kecil, jadi cuma kode di dalam package ${a} yang bisa memakainya`
      ),
  ],
  [
    /^undefined: (\w+)\.(\w+)/,
    ([, a, b]) =>
      both(
        `The package ${a} has nothing called ${b}. Check the spelling, capitals count`,
        `Package ${a} tidak punya ${b}. Cek ejaannya, huruf besar dan kecil berbeda`
      ),
  ],
  [
    /^undefined: (\w+)/,
    ([, x], e) =>
      new RegExp(`^${x}\\s*(?:,\\s*\\w+\\s*)*=[^=]`).test(e.code)
        ? both(
            `There's no ${x} yet, and = only changes what's already there. := makes it`,
            `${x} belum ada, dan = cuma mengubah yang sudah ada. := yang membuatnya`
          )
        : new RegExp(`\\b${x}\\.`).test(e.code)
          ? both(
              `Go doesn't know ${x} here. Is it a package that isn't imported, or a typo?`,
              `Go tidak kenal ${x} di sini. Apakah itu package yang belum di-import, atau salah ketik?`
            )
          : both(
              `Go doesn't know ${x} here. Check the spelling, and whether it was made inside other { }`,
              `Go tidak kenal ${x} di sini. Cek ejaannya, dan apakah dia dibuat di dalam { } yang lain`
            ),
  ],
  [
    /^no new variables on left side of :=/,
    () =>
      both(
        "Everything on the left exists already. To change it, use = without the colon",
        "Semua yang di kiri sudah ada. Untuk mengubahnya, pakai = tanpa titik dua"
      ),
  ],
  [
    /^(\w+) redeclared in this block/,
    ([, x]) =>
      both(
        `There's already a ${x} here. Pick another name, or change the first one`,
        `Sudah ada ${x} di sini. Pilih nama lain, atau ubah yang pertama`
      ),
  ],
  [
    /does not implement (\S+) \(method (\w+) has pointer receiver\)/,
    ([, i, m]) =>
      both(
        `${m} belongs to the pointer, so only a pointer fits in ${i}. Put an & in front of the value`,
        `${m} milik pointer-nya, jadi cuma pointer yang cocok dengan ${i}. Taruh & di depan nilainya`
      ),
  ],
  [
    /(\S+) does not implement (\S+) \(missing method (\w+)\)/,
    ([, t, i, m]) =>
      both(
        `${i} asks for a method called ${m}, and ${t} doesn't have it`,
        `${i} minta method bernama ${m}, dan ${t} tidak punya`
      ),
  ],
  [
    /(\S+) does not implement (\S+) \(wrong type for method (\w+)\)/,
    ([, t, i, m]) =>
      both(
        `${t} has a ${m}, but it takes or gives back something else than ${i} asks for`,
        `${t} punya ${m}, tapi yang diterima atau dikembalikannya berbeda dari yang diminta ${i}`
      ),
  ],
  [
    /^cannot use (.+) \(untyped float constant\) as int value .*\(truncated\)|\(truncated\)$/,
    () =>
      both(
        "An int has no room for what's behind the point, and Go won't drop it without a word",
        "int tidak punya tempat untuk angka di belakang koma, dan Go tidak mau membuangnya diam-diam"
      ),
  ],
  [
    /^cannot use nil as (\S+) value/,
    ([, t]) =>
      both(
        `${t} can't be nil. It always has a value`,
        `${t} tidak bisa nil. Dia selalu punya nilai`
      ),
  ],
  [
    /^cannot use .* \((?:.* )?(?:constant .*?of type|of type|untyped) ?(\S+)?.*\) as (\S+) value in (assignment|argument|return statement|variable declaration|struct literal|array or slice literal|map literal|send)/,
    ([, , want, where]) => {
      const spot: Partial<Record<string, [string, string]>> = {
        argument: ["This function wants", "Function ini minta"],
        "return statement": [
          "This function promised to give back",
          "Function ini berjanji mengembalikan",
        ],
      }
      const [en, id] = spot[where] ?? ["Here has to be", "Di sini harus ada"]
      return both(
        `${en} ${an(want)}, and this is something else`,
        `${id} ${want}, dan ini bukan itu`
      )
    },
  ],
  [
    /mismatched types (int|float64) and (int|float64)\b/,
    () =>
      both(
        "Go never mixes int and float64 by itself. Turn one into the other, like float64(n)",
        "Go tidak pernah mencampur int dan float64 sendiri. Ubah salah satunya, misalnya float64(n)"
      ),
  ],
  [
    /mismatched types (?:(?:untyped )?string and (?:untyped )?(?:int|float|float64)|(?:untyped )?(?:int|float|float64) and (?:untyped )?string)\)/,
    () =>
      both(
        "Go doesn't turn a number into text for you, so + can't join these. Println prints both with a comma between them",
        "Go tidak mengubah angka jadi teks sendiri, jadi + tidak bisa menggabungkannya. Println mencetak keduanya kalau dipisah koma"
      ),
  ],
  [
    /mismatched types (.+) and (.+)\)/,
    ([, x, y]) => {
      const [a, b] = [plain(x), plain(y)]
      return both(
        `The two sides have different types, ${a} and ${b}. Go never changes one into the other by itself`,
        `Kedua sisinya beda type, ${a} dan ${b}. Go tidak pernah mengubah salah satunya sendiri`
      )
    },
  ],
  [
    /^non-boolean condition in (if|for) statement/,
    () =>
      both(
        "Only true or false decides in Go. 0, an empty text and nil don't count as false, so compare: n != 0",
        "Di Go cuma true atau false yang bisa memutuskan. 0, teks kosong, dan nil tidak dianggap false, jadi bandingkan: n != 0"
      ),
  ],
  [
    /^missing return/,
    () =>
      both(
        "The function says it gives something back, and there's a way to its end without a return",
        "Function ini bilang akan mengembalikan sesuatu, tapi ada jalan sampai ke ujungnya tanpa return"
      ),
  ],
  [
    /^assignment mismatch: (\d+) variables? but (.+) returns? (\d+) values?/,
    ([, n, f, m]) =>
      both(
        `${f} gives back ${m}, and there's room for ${n} on the left. A result you don't need goes into _`,
        `${f} mengembalikan ${m}, sedangkan di kiri ada tempat untuk ${n}. Hasil yang tidak kamu butuhkan masuk ke _`
      ),
  ],
  [
    /^assignment mismatch/,
    () =>
      both(
        "Every name on the left needs one value on the right",
        "Tiap nama di kiri butuh satu nilai di kanan"
      ),
  ],
  [
    /^(not enough|too many) (arguments in call to (\S+)|return values)/,
    ([, how, what, f]) => {
      const few = how === "not enough"
      return what === "return values"
        ? both(
            `${few ? "Something is missing after" : "There's too much after"} return. Compare it with what's behind the ( ) in the func line`,
            `${few ? "Ada yang kurang" : "Ada yang kelebihan"} setelah return. Bandingkan dengan yang tertulis setelah ( ) di baris func`
          )
        : both(
            `${f} gets ${few ? "fewer" : "more"} values than it asks for. Go has no optional ones`,
            `${f} diberi nilai ${few ? "kurang" : "lebih"} dari yang dimintanya. Di Go tidak ada nilai yang opsional`
          )
    },
  ],
  [
    /^too many return values/,
    () =>
      both(
        "The func line doesn't promise that much. What a function gives back is written after its ( )",
        "Baris func tidak menjanjikan sebanyak itu. Yang dikembalikan function ditulis setelah ( )"
      ),
  ],
  [
    /undefined \(type (.+?) has no field or method (\w+), but does have (?:field|method) (\w+)\)/,
    ([, t, , y]) =>
      both(
        `${t} has it as ${y}. Capitals count in Go`,
        `Di ${t} namanya ${y}. Huruf besar dan kecil berbeda di Go`
      ),
  ],
  [
    /undefined \(type (.+?) has no field or method (\w+)\)/,
    ([, t, x]) => both(`${t} has nothing called ${x}`, `${t} tidak punya ${x}`),
  ],
  [
    /^(?:name )?(\w+) not exported by package (\w+)/,
    ([, x, p]) =>
      both(
        `${x} is private to ${p}, because it starts with a small letter`,
        `${x} cuma untuk di dalam ${p}, karena diawali huruf kecil`
      ),
  ],
  [
    /^could not import (\S+)/,
    ([, x]) =>
      both(
        `There's no package ${x} here. Kelas has the parts of Go's library that the lessons use`,
        `Tidak ada package ${x} di sini. Kelas punya bagian library Go yang dipakai di pelajaran`
      ),
  ],
  [
    /^cannot assign to (.+) \(neither addressable nor a map index expression\)/,
    ([, x]) =>
      both(
        `${x.split(" ")[0]} can only be read. The letters of a string never change, for example`,
        `${x.split(" ")[0]} cuma bisa dibaca. Huruf di dalam string misalnya, tidak pernah berubah`
      ),
  ],
  [
    /^cannot assign to struct field .+ in map/,
    () =>
      both(
        "A map hands you a copy of the struct. Take it out, change it, and put it back",
        "Map memberimu salinan struct-nya. Keluarkan, ubah, lalu masukkan lagi"
      ),
  ],
  [
    /^append\(.*is not used/,
    () =>
      both(
        "append gives the new slice back. Keep it: list = append(list, value)",
        "append mengembalikan slice yang baru. Simpan: list = append(list, nilai)"
      ),
  ],
  [
    /is not used$/,
    () =>
      both(
        "This line works something out and then throws it away",
        "Baris ini menghitung sesuatu lalu membuangnya"
      ),
  ],
  [
    /^more than one character in rune literal/,
    () =>
      both(
        "Text goes in double quotes. Single quotes are for exactly one letter",
        "Teks ditulis dalam kutip ganda. Kutip tunggal cuma untuk satu huruf"
      ),
  ],
  [
    /^(?:string|raw string) (?:literal )?not terminated|newline in string/,
    () =>
      both(
        "A piece of text is missing its closing quote",
        "Ada teks yang kurang tanda kutip penutup"
      ),
  ],
  [
    /unexpected (?:newline|semicolon or newline).*(?:in composite literal|in argument list).*possibly missing comma/,
    ([, ,]) =>
      both(
        "When the closing bracket is on a line of its own, the line above it ends with a comma too",
        "Kalau kurung tutupnya di baris sendiri, baris di atasnya juga diakhiri koma"
      ),
  ],
  [
    /unexpected (?:semicolon or newline|newline), expected (?:\{|if clause|for loop)|unexpected semicolon or newline before \{/,
    () =>
      both(
        "The { has to be on the same line, because Go ends a statement at a line break",
        "Tanda { harus di baris yang sama, karena Go mengakhiri pernyataan di ganti baris"
      ),
  ],
  [
    /unexpected (?:keyword )?else/,
    () =>
      both(
        "else goes on the same line as the } before it",
        "else ditulis di baris yang sama dengan } sebelumnya"
      ),
  ],
  [
    /^syntax error: non-declaration statement outside function body/,
    () =>
      both(
        "Outside a function only declarations are allowed, like func, var and type. := isn't one of them",
        "Di luar function cuma boleh ada deklarasi, seperti func, var, dan type. := tidak termasuk"
      ),
  ],
  [
    /cannot use .* as value/,
    () =>
      both(
        "= stores something. To compare, use ==",
        "= menyimpan sesuatu. Untuk membandingkan, pakai =="
      ),
  ],
  [
    /unexpected EOF|expected \}/,
    () =>
      both(
        "Something that was opened is never closed. Count the { and }",
        "Ada yang dibuka tapi tidak ditutup. Hitung { dan }"
      ),
  ],
  [
    /^function main is undeclared/,
    () =>
      both(
        "A program starts in func main, and there isn't one",
        "Program mulai dari func main, dan di sini tidak ada"
      ),
  ],
  [
    /^(\w+)\.(\w+) undefined/,
    ([, a, b]) => both(`${a} has nothing called ${b}`, `${a} tidak punya ${b}`),
  ],
  [
    /^first argument to append must be a slice|^invalid argument: .* is not a slice/,
    () =>
      both(
        "append only works on a slice",
        "append cuma bisa dipakai untuk slice"
      ),
  ],
  [
    /^cannot range over/,
    () =>
      both(
        "range walks a slice, a map, a string, a channel or a whole number, and this is something else",
        "range menelusuri slice, map, string, channel, atau bilangan bulat, dan ini bukan salah satunya"
      ),
  ],
  [
    /^invalid operation: (?:cannot (?:send to|receive from)) (receive|send)-only channel/,
    () =>
      both(
        "The arrow in the channel's type says which way it may be used here",
        "Panah di type channel-nya menentukan ke arah mana dia boleh dipakai di sini"
      ),
  ],
]

const CRASH: Rule[] = [
  [
    /index out of range \[(-?\d+)\](?: with length (\d+))?/,
    ([, i, n]) =>
      both(
        `It asks for slot ${i}${n ? `, and there are ${n}. The last one is ${Number(n) - 1}` : ""}`.replace(
          "there are 0. The last one is -1",
          "it's empty"
        ),
        `Yang diminta slot ${i}${n ? `, padahal cuma ada ${n}. Yang terakhir nomor ${Number(n) - 1}` : ""}`.replace(
          "cuma ada 0. Yang terakhir nomor -1",
          "isinya kosong"
        )
      ),
  ],
  [
    /slice bounds out of range/,
    () =>
      both(
        "It cuts a piece that goes past the end",
        "Potongan yang diminta melewati ujungnya"
      ),
  ],
  [
    /nil pointer dereference/,
    () =>
      both(
        "This pointer is nil, so there's nothing behind it to read or change",
        "Pointer ini nil, jadi tidak ada apa-apa di baliknya untuk dibaca atau diubah"
      ),
  ],
  [
    /assignment to entry in nil map/,
    () =>
      both(
        "This map was never made. You can read from a nil map, but writing needs make or { }",
        "Map ini belum pernah dibuat. Map nil bisa dibaca, tapi untuk mengisinya butuh make atau { }"
      ),
  ],
  [
    /integer divide by zero/,
    () =>
      both(
        "A whole number can't be divided by 0",
        "Bilangan bulat tidak bisa dibagi 0"
      ),
  ],
  [
    /interface conversion/,
    () =>
      both(
        "Something else is in there than the code expects. Ask with two results: v, ok := x.(T)",
        "Isinya bukan yang dikira kodenya. Tanya dengan dua hasil: v, ok := x.(T)"
      ),
  ],
  [
    /send on closed channel/,
    () =>
      both(
        "Somebody closed this channel, and after that nothing can be sent. Only the sender should close it, when it's done",
        "Channel ini sudah ditutup, dan setelah itu tidak ada yang bisa dikirim. Cuma pengirim yang boleh menutupnya, setelah selesai"
      ),
  ],
  [
    /close of (closed|nil) channel/,
    ([, how]) =>
      how === "nil"
        ? both(
            "This channel was never made, so it can't be closed",
            "Channel ini belum pernah dibuat, jadi tidak bisa ditutup"
          )
        : both(
            "A channel can be closed once, and this one already was",
            "Channel cuma bisa ditutup sekali, dan yang ini sudah"
          ),
  ],
  [
    /negative WaitGroup counter/,
    () =>
      both(
        "Done was called more often than Add said",
        "Done dipanggil lebih sering daripada yang dihitung Add"
      ),
  ],
  [
    /unlock of unlocked/,
    () =>
      both(
        "It opens a lock that nobody closed",
        "Yang dibuka kunci yang tidak pernah dikunci siapa pun"
      ),
  ],
]

const REST: Partial<Record<GoError["kind"], Record<Lang, string>>> = {
  deadlock: both(
    "Every goroutine is waiting for another one, so nothing can ever happen again. Who should send, receive or be done here?",
    "Semua goroutine saling menunggu, jadi tidak akan ada yang terjadi lagi. Siapa yang harusnya mengirim, menerima, atau selesai di sini?"
  ),
  memory: both(
    "The program keeps asking for more memory. Something grows and never stops",
    "Programnya terus meminta memori. Ada yang bertambah tanpa berhenti"
  ),
  stack: both(
    "A function keeps calling itself without an end",
    "Ada function yang memanggil dirinya sendiri tanpa akhir"
  ),
}

// What Go calls a value that's written out in the code.
// "a string" and "an int".
const an = (type: string) => `${/^[aeiou]/.test(type) ? "an" : "a"} ${type}`
const plain = (type: string) => type.replace(/^untyped /, "")

const bare = (code: string) =>
  code
    .replace(/"(?:\\.|[^"\\])*"|`[^`]*`|'(?:\\.|[^'\\])*'/g, '""')
    .replace(/\/\/.*/, "")

const find = (rules: Rule[], text: string, e: GoError) => {
  for (const [match, say] of rules) {
    const m = match.exec(text)
    const said = m && say(m, e)
    if (said) return said
  }
}

export function sentence(e: GoError): Record<Lang, string> | undefined {
  if (e.kind === "build")
    return find(HABITS, bare(e.code), e) ?? find(BUILD, e.text, e)
  return REST[e.kind] ?? find(CRASH, e.text, e)
}

export const wordsOf = (e: GoError) =>
  `${e.line ? `${e.file}:${e.line}: ` : ""}${e.text}`

// Go's words with where it is, that line of code, because the editor has no line
// numbers, and then the sentence.
export function explainGo(lang: Lang, e: GoError) {
  return [
    wordsOf(e),
    e.line && e.code ? `    ${e.code}` : "",
    sentence(e)?.[lang] ?? "",
  ]
    .filter(Boolean)
    .join("\n")
}
