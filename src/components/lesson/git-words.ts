import type { Lang } from "@/i18n/lang"
import type { Note } from "@/lib/git/tools"

// The words around a project in Git. They come with the kit, so only a level with Git in
// it downloads them. What Git itself says stays in English, like on a real computer.
const en = {
  terminal: "Terminal",
  type: "Type a command",
  first: "Type a command and press Enter",
  enter: "Run the command",
  startOver: "Start over",
  history: "What you typed and what came back",
  complete: "Finish the word",
  commits: "Commits",
  onServer: "On the server",
  noCommits: "No commits yet",
  noRepo: "Git doesn't know this folder yet",
  more: (n: number) => (n === 1 ? "and 1 older" : `and ${n} older`),
  // The learner has no name of their own in here, and Git calls them You.
  by: (name: string) => (name === "You" ? "by you" : `by ${name}`),
  lost: "No branch leads here anymore",
  here: "you're here",
  stashed: (n: number) => (n === 1 ? "1 stash" : `${n} stashes`),
  doing: {
    merge: "In the middle of a merge",
    pick: "In the middle of a cherry-pick",
    revert: "In the middle of a revert",
    rebase: "In the middle of a rebase",
  },
  files: "Files",
  noFiles: "No files yet",
  places: { saved: "Commit", staged: "Staged", folder: "Folder" },
  // The same letter stands for the same text.
  sheet: (letter: string) => `version ${letter}`,
  nothing: "not there",
  states: {
    same: "saved",
    fresh: "new",
    staged: "staged",
    changed: "changed",
    both: "staged, then changed again",
    gone: "deleted",
    clash: "conflict",
    ignored: "ignored",
  },
  edit: "Edit",
  save: "Save the file",
  cancel: "Cancel",
  empty: "This file is empty",
  notInFolder: "This file isn't in your folder",
  youSaved: (path: string) => `You changed ${path}`,
  kelas: "Kelas says:",
  notes: {
    command: (what: string) =>
      `This small terminal doesn't have \`${what}\`. Nothing happened, and it isn't counted as wrong`,
    option: (option: string, command: string) =>
      `This small terminal doesn't know \`${option}\` for \`${command}\`. Nothing happened, and it isn't counted as wrong`,
    program: (name: string) =>
      `There's no \`${name}\` in here. You have \`git\`, and for files \`ls\`, \`cat\`, \`echo\`, \`touch\`, \`mkdir\`, \`rm\`, \`mv\` and \`cp\``,
    sign: (sign: string) =>
      `A real shell does something special with \`${sign}\`, and this one can't. Put your text between single quotes`,
    openQuote: (quote: string) =>
      `There's a ${quote === "'" ? "single" : "double"} quote that never closes. A real shell would wait for the rest`,
    editor: (ready?: string) =>
      ready
        ? "Git opens a text editor here with a message ready. This terminal keeps that message as it is"
        : "Git opens a text editor here and asks for a message. There's none in here, so add your message with `-m`",
    outside: (path: string) =>
      `\`${path}\` is outside your project, and this terminal stays inside it`,
    folder: (path: string) =>
      `Stay in the main folder of the project here, and write the whole path, like \`${path.replace(/\/$/, "")}/file\``,
    dollar: () =>
      "Between double quotes, a real shell puts the value of a variable in place of a word with `$`. Use single quotes to keep it as it is",
    prompt: () => "The `$` is there already. Type only what comes after it",
    number: (sign: string) =>
      `With a number right in front of \`>\`, a real shell does something else. Put a space in between, not \`${sign}\``,
    quotes: () =>
      "Put your note between quotes, right after `-m`. Without them Git takes every word for a file",
  } as Notes,
  cant: "Real Git can do this, but this small terminal can't. Nothing happened, and it isn't counted as wrong",
  // For the ones where something else helps.
  why: {
    editorProgram:
      "There's no editor in here. Open the file under Files and press Edit",
    emptyPick:
      "That would change nothing, so there's nothing to put in a commit. Real Git stops and asks what to do. Here nothing happened",
    commitInRebase:
      "In the middle of a rebase, `git rebase --continue` makes the commit for you",
    rebaseTwice:
      "There's already a rebase going on. Finish it with `--continue`, or go back with `--abort`",
    mergeInside:
      "Git is still in the middle of something else. `git status` says what, and how to finish it",
    leaveHalfway:
      "Git is still in the middle of something else. `git status` says what, and how to finish it",
    gitFolder:
      "That's where Git keeps everything it knows. Leave it alone, and use Git's own commands",
    commitPaths:
      "This terminal only commits what's staged. Use `git add` first, then `git commit` without file names",
    configKey:
      "This terminal only knows a few settings: `user.name`, `user.email`, `pull.rebase` and `pull.ff`",
    initHome:
      "This is your home folder. Make a folder for the project first, and go into it with `cd`",
    gitAlone:
      "`git` needs a second word that says what to do, like `git status`",
    showPaths:
      "Name a commit here, and maybe a file in it, like `git show HEAD:menu.txt`. To see what you changed, use `git diff`",
    fileName:
      "Keep names simple in here: letters, numbers, dots and dashes, without spaces",
    fileSize: "That file is too big for this small terminal",
    branchName:
      "Git can't have a branch with a slash next to one with the name before the slash. Pick another name",
    logPattern: "This terminal only searches for plain words",
  } as Partial<Record<string, string>>,
}
type Notes = Record<Exclude<Note["key"], "cant">, (...args: string[]) => string>

const id: typeof en = {
  terminal: "Terminal",
  type: "Ketik perintah",
  first: "Ketik perintah, lalu tekan Enter",
  enter: "Jalankan perintah",
  startOver: "Mulai dari awal",
  history: "Yang kamu ketik dan jawabannya",
  complete: "Lengkapi katanya",
  commits: "Commit",
  onServer: "Di server",
  noCommits: "Belum ada commit",
  noRepo: "Git belum kenal folder ini",
  more: (n) => `dan ${n} yang lebih lama`,
  by: (name) => (name === "You" ? "oleh kamu" : `oleh ${name}`),
  lost: "Sudah tidak ada branch yang menuju ke sini",
  here: "kamu di sini",
  stashed: (n) => `${n} stash`,
  doing: {
    merge: "Merge belum selesai",
    pick: "Cherry-pick belum selesai",
    revert: "Revert belum selesai",
    rebase: "Rebase belum selesai",
  },
  files: "File",
  noFiles: "Belum ada file",
  places: { saved: "Commit", staged: "Staged", folder: "Folder" },
  sheet: (letter) => `versi ${letter}`,
  nothing: "tidak ada",
  states: {
    same: "tersimpan",
    fresh: "baru",
    staged: "di-stage",
    changed: "berubah",
    both: "di-stage, lalu berubah lagi",
    gone: "dihapus",
    clash: "konflik",
    ignored: "diabaikan",
  },
  edit: "Ubah",
  save: "Simpan file",
  cancel: "Batal",
  empty: "File ini kosong",
  notInFolder: "File ini tidak ada di foldermu",
  youSaved: (path) => `Kamu mengubah ${path}`,
  kelas: "Kata Kelas:",
  notes: {
    command: (what) =>
      `Terminal kecil ini tidak punya \`${what}\`. Tidak ada yang berubah, dan ini tidak dihitung salah`,
    option: (option, command) =>
      `Terminal kecil ini tidak kenal \`${option}\` untuk \`${command}\`. Tidak ada yang berubah, dan ini tidak dihitung salah`,
    program: (name) =>
      `Di sini tidak ada \`${name}\`. Yang ada \`git\`, dan untuk file ada \`ls\`, \`cat\`, \`echo\`, \`touch\`, \`mkdir\`, \`rm\`, \`mv\`, dan \`cp\``,
    sign: (sign) =>
      `Di shell asli, \`${sign}\` punya arti khusus, dan di sini tidak bisa. Taruh teksmu di antara tanda petik satu`,
    openQuote: (quote) =>
      `Ada tanda petik ${quote === "'" ? "satu" : "dua"} yang belum ditutup. Shell asli akan menunggu lanjutannya`,
    editor: (ready) =>
      ready
        ? "Di sini Git membuka editor teks dengan pesan yang sudah jadi. Terminal ini memakai pesan itu apa adanya"
        : "Di sini Git membuka editor teks dan meminta pesan. Editornya tidak ada di sini, jadi tulis pesanmu dengan `-m`",
    outside: (path) =>
      `\`${path}\` ada di luar proyekmu, dan terminal ini cuma bisa di dalamnya`,
    folder: (path) =>
      `Tetap di folder utama proyek ya, dan tulis alamat lengkapnya, seperti \`${path.replace(/\/$/, "")}/file\``,
    dollar: () =>
      "Di antara petik dua, shell asli mengganti kata yang diawali `$` dengan isi sebuah variabel. Pakai petik satu supaya tetap apa adanya",
    prompt: () => "Tanda `$` sudah ada di sana. Ketik cuma yang setelahnya",
    number: (sign) =>
      `Kalau ada angka tepat di depan \`>\`, shell asli melakukan hal lain. Beri spasi di antaranya, jangan \`${sign}\``,
    quotes: () =>
      "Tulis catatanmu di antara tanda petik, tepat setelah `-m`. Tanpa itu Git mengira setiap kata adalah file",
  },
  cant: "Git yang asli bisa melakukan ini, tapi terminal kecil ini tidak. Tidak ada yang berubah, dan ini tidak dihitung salah",
  why: {
    editorProgram:
      "Di sini tidak ada editor. Buka filenya di bagian File, lalu tekan Ubah",
    emptyPick:
      "Itu tidak akan mengubah apa-apa, jadi tidak ada yang bisa dijadikan commit. Git yang asli berhenti dan bertanya. Di sini tidak ada yang berubah",
    commitInRebase:
      "Di tengah rebase, `git rebase --continue` yang membuatkan commitnya",
    rebaseTwice:
      "Masih ada rebase yang belum selesai. Selesaikan dengan `--continue`, atau kembali dengan `--abort`",
    mergeInside:
      "Git masih di tengah pekerjaan lain. `git status` memberi tahu apa itu dan cara menyelesaikannya",
    leaveHalfway:
      "Git masih di tengah pekerjaan lain. `git status` memberi tahu apa itu dan cara menyelesaikannya",
    gitFolder:
      "Di situ Git menyimpan semua yang dia tahu. Biarkan saja, dan pakai perintah Git sendiri",
    commitPaths:
      "Terminal ini cuma membuat commit dari yang sudah di-stage. Pakai `git add` dulu, lalu `git commit` tanpa nama file",
    configKey:
      "Terminal ini cuma kenal beberapa pengaturan: `user.name`, `user.email`, `pull.rebase`, dan `pull.ff`",
    initHome:
      "Ini folder rumahmu. Buat folder untuk proyeknya dulu, lalu masuk dengan `cd`",
    gitAlone:
      "`git` butuh kata kedua yang bilang harus apa, seperti `git status`",
    showPaths:
      "Di sini sebutkan sebuah commit, dan kalau perlu file di dalamnya, seperti `git show HEAD:menu.txt`. Untuk melihat yang kamu ubah, pakai `git diff`",
    fileName:
      "Pakai nama yang sederhana di sini: huruf, angka, titik, dan tanda hubung, tanpa spasi",
    fileSize: "File itu terlalu besar untuk terminal kecil ini",
    branchName:
      "Git tidak bisa punya branch dengan garis miring di sebelah branch yang namanya sama dengan bagian sebelum garis miring itu. Pilih nama lain",
    logPattern: "Terminal ini cuma mencari kata biasa",
  },
}

export const words: Record<Lang, typeof en> = { en, id }
export type GitWords = typeof en

export const noteWords = (t: GitWords, { key, args }: Note) =>
  key === "cant" ? (t.why[args[0]] ?? t.cant) : t.notes[key](...args)
