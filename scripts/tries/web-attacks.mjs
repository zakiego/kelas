// Other answers to the steps of Web attacks. Every right one has to pass and every wrong
// one has to be refused, above all the ones that leave a hole.
export default {
  "web-attacks/into-the-database step 3": {
    right: [
      "select phone, name from people where name = ?",
      "SELECT p.name, p.phone FROM people AS p WHERE p.name = ?",
      "SELECT name, phone FROM people WHERE ? = name",
    ],
    wrong: [
      "SELECT name, phone FROM people WHERE name = '?'",
      "SELECT name, phone FROM people WHERE name = 'Ma''ruf'",
      "SELECT name, phone FROM people",
      "SELECT name, phone FROM people WHERE name LIKE '%' || ? || '%' OR id > 0",
      "SELECT name FROM people WHERE name = ?",
      "SELECT name, phone FROM people WHERE name <> ?",
    ],
  },
  "web-attacks/into-the-database step 6": {
    right: [
      "DELETE FROM cats WHERE (id = ?) AND (owner = ?)",
      "delete from cats where id = ?1 and owner = ?2",
      "DELETE FROM cats WHERE owner = ?2 AND id = ?1",
    ],
    wrong: [
      "DELETE FROM cats WHERE id = ?",
      "DELETE FROM cats WHERE id = ? OR owner = ?",
      "DELETE FROM cats WHERE owner = ? AND id = ?",
      "DELETE FROM cats",
      "DELETE FROM cats WHERE id = 3 OR 1 = 1",
      "SELECT * FROM cats WHERE id = ? AND owner = ?",
    ],
  },
  "web-attacks/into-the-page step 2": {
    right: [
      "  return `<p><b>${escapeHtml(name)}</b> ${escapeHtml(words)}</p>`",
      '  const who = escapeHtml(name)\n  const what = escapeHtml(words)\n  return "<p><b>" + who + "</b> " + what + "</p>"',
    ],
    wrong: [
      '  return "<p><b>" + name + "</b> " + words + "</p>"',
      '  return "<p><b>" + name + "</b> " + escapeHtml(words) + "</p>"',
      '  return "<p><b>" + escapeHtml(name) + "</b> " + words + "</p>"',
      '  return escapeHtml("<p><b>" + name + "</b> " + words + "</p>")',
      '  return "<p><b>" + escapeHtml(escapeHtml(name)) + "</b> " + escapeHtml(escapeHtml(words)) + "</p>"',
      '  return "<p><b>" + escapeHtml(name) + "</b> " + words.replace("onerror", "") + "</p>"',
      '  return "<p><b>" + escapeHtml(name) + "</b></p>"',
      '  "<p><b>" + escapeHtml(name) + "</b> " + escapeHtml(words) + "</p>"',
    ],
  },
  "web-attacks/into-the-page step 4": {
    right: [
      '  if (address.startsWith("https://")) {\n    return `<a href="${escapeHtml(address)}">website</a>`\n  }\n  return ""',
      '  return address.startsWith("https://") ? \'<a href="\' + escapeHtml(address) + \'">website</a>\' : ""',
      '  const safe = escapeHtml(address)\n  if (!safe.startsWith("https://")) return ""\n  return `<a href=\'${safe}\'>website</a>`',
    ],
    wrong: [
      "  return '<a href=\"' + escapeHtml(address) + '\">website</a>'",
      '  if (!address.startsWith("https://")) return ""\n  return \'<a href="\' + address + \'">website</a>\'',
      '  if (address.startsWith("javascript:")) return ""\n  return \'<a href="\' + escapeHtml(address) + \'">website</a>\'',
      '  if (address.startsWith("https://")) return ""\n  return \'<a href="\' + escapeHtml(address) + \'">website</a>\'',
      '  if (!address.startsWith("https://")) return ""\n  return "<a href=" + escapeHtml(address) + ">website</a>" + address.slice(0, 0) + "!"',
      '  if (!address.startsWith("https://")) return "website"\n  return \'<a href="\' + escapeHtml(address) + \'">website</a>\'',
    ],
  },
  "web-attacks/follow-the-text step 5": {
    right: [
      "const title = `<h1>${escapeHtml(cat.name)}, ${escapeHtml(cat.age)}</h1>`",
      'const words = escapeHtml(cat.name + ", " + cat.age)\nlet title = "<h1>" + words + "</h1>"',
    ],
    wrong: [
      'const title = "<h1>" + cat.name + ", " + cat.age + "</h1>"',
      'const title = "<h1>" + escapeHtml(cat.name) + ", " + cat.age + "</h1>"',
      'const title = "<h1>" + cat.name + ", " + escapeHtml(cat.age) + "</h1>"',
      'const title = escapeHtml("<h1>" + cat.name + ", " + cat.age + "</h1>")',
      'const title = "<h1>Tom &amp; Jerry, 3</h1>"',
    ],
  },
  "web-attacks/a-button-is-no-lock step 3": {
    right: [
      "  if (!user) return 401\n  if (user.staff || cat.owner === user.name) {\n  } else {\n    return 403\n  }",
      "  if (user === null) return 401\n  const mine = user.name === cat.owner\n  if (!(mine || user.staff === true)) return 403",
      "  if (user === null) {\n    return 401\n  } else if (cat.owner !== user.name && user.staff === false) {\n    return 403\n  }",
    ],
    wrong: [
      "  if (user === null) return 401",
      "  if (cat.owner !== user.name && !user.staff) return 403\n  if (user === null) return 401",
      "  if (user === null) return 401\n  if (cat.owner !== user.name) return 403",
      "  if (user === null) return 401\n  if (cat.owner !== user.name || !user.staff) return 403",
      "  if (user === null) return 401\n  if (!user.staff) return 403",
      "  if (user === null) return 401\n  if (cat.owner !== user && !user.staff) return 403",
      "  if (user === null) return 403\n  if (cat.owner !== user.name && !user.staff) return 403",
    ],
  },
  "web-attacks/checkpoint-basic step 2": {
    right: [
      "select words, writer from guestbook where writer = ? order by id asc",
      "SELECT g.writer, g.words FROM guestbook g WHERE g.writer = ? ORDER BY g.id",
    ],
    wrong: [
      "SELECT writer, words FROM guestbook WHERE writer = '?' ORDER BY id",
      "SELECT writer, words FROM guestbook ORDER BY id",
      "SELECT writer, words FROM guestbook WHERE writer = 'Ma''ruf' ORDER BY id",
      "SELECT writer, words FROM guestbook WHERE writer = ? ORDER BY id DESC",
      "SELECT words FROM guestbook WHERE writer = ? ORDER BY id",
    ],
  },
  "web-attacks/checkpoint-basic step 3": {
    right: [
      '  const link = address.startsWith("https://")\n    ? `<a href="${escapeHtml(address)}">website</a>`\n    : ""\n  return `<li><b>${escapeHtml(writer)}</b> ${escapeHtml(words)} ${link}</li>`',
      '  let html = "<li><b>" + escapeHtml(writer) + "</b> " + escapeHtml(words)\n  if (address.startsWith("https://")) html += \' <a href="\' + escapeHtml(address) + \'">website</a>\'\n  return html + "</li>"',
    ],
    wrong: [
      '  return "<li><b>" + escapeHtml(writer) + "</b> " + escapeHtml(words) + \'<a href="\' + escapeHtml(address) + \'">website</a></li>\'',
      '  let link = ""\n  if (address.startsWith("https://")) link = \'<a href="\' + address + \'">website</a>\'\n  return "<li><b>" + escapeHtml(writer) + "</b> " + escapeHtml(words) + link + "</li>"',
      '  let link = ""\n  if (address.startsWith("https://")) link = \'<a href="\' + escapeHtml(address) + \'">website</a>\'\n  return "<li><b>" + writer + "</b> " + escapeHtml(words) + link + "</li>"',
      '  if (!address.startsWith("https://")) return ""\n  return "<li><b>" + escapeHtml(writer) + "</b> " + escapeHtml(words) + \'<a href="\' + escapeHtml(address) + \'">website</a></li>\'',
      '  return "<li><b>" + escapeHtml(writer) + "</b> " + escapeHtml(words) + "</li>"',
    ],
  },
  "web-attacks/checkpoint-basic step 4": {
    right: [
      "  if (!user) return 401\n  const mine = entry.writer === user.name\n  const staffMay = user.staff && !entry.fromBoss\n  if (!mine && !staffMay) return 403",
      "  if (user === null) return 401\n  if (entry.writer === user.name) return 204\n  if (user.staff && !entry.fromBoss) return 204\n  return 403",
    ],
    wrong: [
      "  if (user === null) return 401\n  if (entry.writer !== user.name && !user.staff) return 403",
      "  if (user === null) return 401\n  if (entry.fromBoss) return 403\n  if (entry.writer !== user.name && !user.staff) return 403",
      "  if (user === null) return 401\n  if (entry.writer !== user.name) return 403",
      "  if (entry.writer !== user.name && (!user.staff || entry.fromBoss)) return 403",
      "  if (user === null) return 401\n  if (!user.staff || entry.fromBoss) return 403",
    ],
  },
}
