// Other answers to the steps of Build an API. Every right one has to pass and every
// wrong one has to be refused.
export default {
  "build-an-api/request-response step 2": {
    right: [
      "  return new Response(`Open until ${shop.closes}`)",
      '  const { closes } = shop\n  const text = "Open until " + closes\n  return new Response(text, { status: 200 })',
    ],
    wrong: [
      '  return new Response("Open until 18:00")',
      '  new Response("Open until " + shop.closes)',
      '  return "Open until " + shop.closes',
      '  console.log("Open until " + shop.closes)',
      '  return Response.json("Open until " + shop.closes)',
      "  return new Response(shop.closes)",
    ],
  },
  "build-an-api/request-response step 4": {
    right: [
      '  return new Response(JSON.stringify(teas), {\n    headers: { "Content-Type": "application/json" },\n  })',
      "  const answer = Response.json(teas)\n  return answer",
      "  return Response.json(teas, { status: 200 })",
    ],
    wrong: [
      "  return teas",
      "  return new Response(teas)",
      "  return new Response(JSON.stringify(teas))",
      "  return Response.json({ teas })",
      "  return Response.json(JSON.stringify(teas))",
      "  Response.json(teas)",
    ],
  },
  "build-an-api/routes step 2": {
    right: [
      '  if (request.method === "GET" && pathname === "/teas") {\n    return Response.json(teas)\n  }\n  if (request.method === "GET" && pathname === "/hours") {\n    return new Response(hours)\n  }\n  return new Response("Not here", { status: 404 })',
      '  if (pathname === "/teas") {\n    return Response.json(teas)\n  } else if (pathname === "/hours") {\n    return new Response(hours)\n  } else {\n    return new Response(null, { status: 404 })\n  }',
      '  switch (pathname) {\n    case "/teas":\n      return Response.json(teas)\n    case "/hours":\n      return new Response(hours)\n    default:\n      return Response.json({ error: "no_route" }, { status: 404 })\n  }',
    ],
    wrong: [
      '  if (pathname === "/teas") return Response.json(teas)\n  return new Response(hours)',
      '  if (pathname === "/teas") return new Response(JSON.stringify(teas))\n  if (pathname === "/hours") return new Response(hours)\n  return new Response("Not here", { status: 404 })',
      '  if (pathname === "/teas") return Response.json(teas)\n  if (pathname === "/hours") return new Response(hours)',
      '  if (pathname === "/teas") return Response.json(teas)\n  if (pathname === "/hours") return new Response(hours)\n  return new Response("Not here")',
      '  if (pathname === "/teas") return Response.json(teas)\n  if (pathname === "/hours") return new Response(hours)\n  return new Response("404")',
      '  if (request.url.endsWith("/teas")) return Response.json(teas)\n  if (pathname === "/hours") return new Response(hours)\n  return new Response("Not here", { status: 404 })',
      '  if (pathname.startsWith("/teas")) return Response.json(teas)\n  if (pathname === "/hours") return new Response(hours)\n  return new Response("Not here", { status: 404 })',
      '  if (pathname === "teas") return Response.json(teas)\n  if (pathname === "hours") return new Response(hours)\n  return new Response("Not here", { status: 404 })',
    ],
  },
  "build-an-api/routes step 4": {
    right: [
      '  if (request.method === "POST") likes += 1\n  if (request.method === "GET" || request.method === "POST") {\n    return Response.json(likes)\n  }',
      '  if (request.method === "GET") return new Response(likes)\n  if (request.method === "POST") return new Response(++likes)',
      '  if (request.method === "GET") {\n    return new Response(String(likes))\n  } else if (request.method === "POST") {\n    likes++\n    return new Response(`${likes}`)\n  }',
    ],
    wrong: [
      "  likes = likes + 1\n  return Response.json(likes)",
      '  if (request.method === "GET") return Response.json(likes)\n  likes = likes + 1\n  return Response.json(likes)',
      '  if (request.method === "GET") return Response.json(likes)\n  if (request.method === "POST") return Response.json(likes++)',
      '  if (request.method === "GET") return Response.json(likes)\n  if (request.method === "POST") return Response.json(likes + 1)',
      '  if (request.method === "get") return Response.json(likes)\n  if (request.method === "post") return Response.json(++likes)',
      '  if (request.method === "GET") likes = likes + 1\n  if (request.method === "GET" || request.method === "POST") return Response.json(likes)',
    ],
  },
  "build-an-api/routes step 5": {
    right: [
      '  const [, , id] = pathname.split("/")\n  for (const tea of teas) {\n    if (tea.id === Number(id)) return Response.json(tea)\n  }\n  return new Response("No such tea", { status: 404 })',
      '  const id = pathname.split("/")[2]\n  const tea = teas.find((t) => String(t.id) === id)\n  return tea ? Response.json(tea) : new Response("Gone", { status: 404 })',
      '  const [tea] = teas.filter((t) => t.id == pathname.split("/")[2])\n  if (tea === undefined) return Response.json({ error: "no_tea" }, { status: 404 })\n  return Response.json(tea)',
    ],
    wrong: [
      '  const id = pathname.split("/")[2]\n  const tea = teas.find((t) => t.id === id)\n  if (!tea) return new Response("No such tea", { status: 404 })\n  return Response.json(tea)',
      '  const id = Number(pathname.split("/")[2])\n  const tea = teas.find((t) => t.id === id)\n  return Response.json(tea)',
      '  const id = Number(pathname.split("/")[2])\n  const tea = teas.find((t) => t.id === id)\n  if (!tea) return Response.json(null)\n  return Response.json(tea)',
      '  const id = Number(pathname.split("/")[1])\n  const tea = teas.find((t) => t.id === id)\n  if (!tea) return new Response("No such tea", { status: 404 })\n  return Response.json(tea)',
      '  const id = Number(pathname.split("/")[2])\n  const tea = teas[id]\n  if (!tea) return new Response("No such tea", { status: 404 })\n  return Response.json(tea)',
      '  if (pathname === "/teas/7") return Response.json(teas[1])\n  return new Response("No such tea", { status: 404 })',
    ],
  },
  "build-an-api/check-the-body step 3": {
    right: [
      '  if (Number.isInteger(count) && count >= 1 && count <= 10) {\n  } else {\n    return new Response("count: 1 to 10", { status: 400 })\n  }',
      '  const fine = Number.isInteger(count) && count > 0 && count < 11\n  if (!fine) return Response.json({ error: "bad_count" }, { status: 400 })',
      '  if (!Number.isInteger(count)) return new Response("count is not a whole number", { status: 400 })\n  if (count < 1) return new Response("count is too low", { status: 400 })\n  if (count > 10) return new Response("count is too high", { status: 400 })',
    ],
    wrong: [
      '  if (count < 1 || count > 10) {\n    return new Response("count has to be 1 to 10", { status: 400 })\n  }',
      '  if (!Number.isInteger(count) && count < 1 && count > 10) {\n    return new Response("count has to be 1 to 10", { status: 400 })\n  }',
      '  if (!Number.isInteger(count) || count < 1 || count > 10) {\n    return new Response("count has to be 1 to 10")\n  }',
      '  if (!Number.isInteger(count) || count < 1 || count > 10) {\n    return new Response("Bad request", { status: 400 })\n  }',
      '  if (!Number.isInteger(count) || count <= 1 || count >= 10) {\n    return new Response("count has to be 1 to 10", { status: 400 })\n  }',
      '  if (!Number.isInteger(count) || count < 1 || count > 10) {\n    new Response("count has to be 1 to 10", { status: 400 })\n  }',
      '  if (!Number.isInteger(count) || count < 0 || count > 10) {\n    return new Response("count has to be 1 to 10", { status: 400 })\n  }',
    ],
  },
  "build-an-api/check-the-body step 4": {
    right: [
      '  try {\n    order = JSON.parse(await request.text())\n  } catch {\n    return Response.json({ error: "not_json" }, { status: 400 })\n  }\n  if (order === null) return Response.json({ error: "empty" }, { status: 400 })',
      '  order = await request.json().catch(() => undefined)\n  if (!order) return new Response("Not JSON", { status: 400 })',
      '  try {\n    order = await request.json()\n    if (!order) throw new Error("empty")\n  } catch (e) {\n    return new Response(e.message, { status: 400 })\n  }',
    ],
    wrong: [
      "  order = await request.json()",
      '  try {\n    order = await request.json()\n  } catch (error) {\n    return new Response("Not JSON", { status: 400 })\n  }',
      '  try {\n    order = request.json()\n  } catch (error) {\n    return new Response("Not JSON", { status: 400 })\n  }\n  if (!order) return new Response("Empty", { status: 400 })',
      '  try {\n    order = await request.json()\n  } catch (error) {\n    new Response("Not JSON", { status: 400 })\n  }',
      '  try {\n    order = await request.json()\n  } catch (error) {\n    return new Response("Not JSON", { status: 500 })\n  }\n  if (!order) return new Response("Empty", { status: 400 })',
      '  order = await request.json()\n  if (!order) return new Response("Not JSON", { status: 400 })',
      '  try {\n    let order = await request.json()\n  } catch (error) {\n    return new Response("Not JSON", { status: 400 })\n  }\n  if (!order) return new Response("Empty", { status: 400 })',
    ],
  },
  "build-an-api/check-the-body step 6": {
    right: [
      "  const { count } = body\n  const { name, price } = tea\n  orders.push({ tea: name, count, price, paid: false })",
      "  const order = {}\n  order.tea = body.tea\n  order.count = body.count\n  order.price = tea.price\n  order.paid = false\n  orders.push(order)",
    ],
    wrong: [
      "  orders.push(body)",
      "  orders.push({ ...body, price: tea.price, paid: false })",
      "  orders.push({ tea: tea.name, count: body.count, price: body.price, paid: false })",
      "  orders.push({ tea: tea.name, count: body.count, price: tea.price, paid: body.paid })",
      "  orders.push({ tea: tea, count: body.count, price: tea.price, paid: false })",
      "  body.price = tea.price\n  body.paid = false\n  orders.push(body)",
      "  orders.push({ tea: tea.name, count: body.count, price: tea.price })",
    ],
  },
  "build-an-api/say-what-went-wrong step 4": {
    right: [
      "  return Response.json({ error, message }, { status })",
      '  const body = JSON.stringify({ message, error })\n  return new Response(body, {\n    status: status,\n    headers: { "Content-Type": "application/json" },\n  })',
    ],
    wrong: [
      "  return Response.json({ error, message })",
      "  return Response.json({ status, error, message })",
      "  return Response.json(error, message, { status })",
      "  return new Response(message, { status })",
      '  return Response.json({ error: "no_tea", message: "No such tea" }, { status: 404 })',
      "  return Response.json({ error, message }, status)",
      "  return { error, message, status }",
    ],
  },
  "build-an-api/say-what-went-wrong step 6": {
    right: [
      '    const answer = problem(500, "broken", `Tell us this number: ${id}`)\n    writeLog(id, error.message)\n    return answer',
      '    writeLog(id, error.message)\n    return problem(500, id, "Something broke. Number " + id)',
      '    writeLog(id, error)\n    return problem(500, "internal_error", "Sorry to all our customers. Number " + id)',
      '    writeLog(`${id}: ${error.stack}`)\n    return new Response("Could not connect you. Number " + id, { status: 500 })',
    ],
    wrong: [
      '    return problem(500, "server_error", error.message)',
      '    writeLog(id, error.message)\n    return problem(500, "server_error", "Number " + id + ": " + error.message)',
      '    writeLog(id, error.message)\n    return problem(500, "server_error", "Something broke on our side")',
      '    return problem(500, "server_error", "Something broke on our side. Number " + id)',
      '    writeLog(id, "it broke")\n    return problem(500, "server_error", "Something broke. Number " + id)',
      '    writeLog(id, error.message)\n    return problem(400, "server_error", "Something broke. Number " + id)',
      '    writeLog(id, error.message)\n    return problem(500, "server_error", "Something broke. Number 8c1f")',
      "    writeLog(id, error.message)",
      '    writeLog(id, error.message)\n    return problem(500, "server_error", id + error.stack)',
    ],
  },
  "build-an-api/whose-is-it step 2": {
    right: [
      '  if (invoice.owner === user) return Response.json(invoice)\n  return problem(403, "not_yours", "Not yours")',
      '  if (user !== invoice.owner) return problem(404, "no_invoice", "No such invoice")\n  return Response.json(invoice)',
      '  return invoice.owner === user\n    ? Response.json(invoice)\n    : new Response("Not yours", { status: 403 })',
    ],
    wrong: [
      "  return Response.json(invoice)",
      "  if (invoice.owner !== user) return Response.json(invoice, { status: 403 })\n  return Response.json(invoice)",
      '  if (invoice.owner === user) return problem(403, "not_yours", "Not yours")\n  return Response.json(invoice)',
      '  if (user) return Response.json(invoice)\n  return problem(403, "not_yours", "Not yours")',
      '  if (user !== "budi") return problem(403, "not_yours", "Not yours")\n  return Response.json(invoice)',
      '  if (invoice.owner !== user) problem(403, "not_yours", "Not yours")\n  return Response.json(invoice)',
      '  if (invoice.id !== user) return problem(403, "not_yours", "Not yours")\n  return Response.json(invoice)',
    ],
  },
  "build-an-api/whose-is-it step 4": {
    right: [
      "  const mine = []\n  for (const order of orders) {\n    if (order.owner === user) mine.push(order)\n  }\n  return Response.json(mine)",
      "  const mine = orders.filter(({ owner }) => owner === user)\n  return Response.json(mine)",
    ],
    wrong: [
      "  return Response.json(orders)",
      '  const name = new URL(request.url).searchParams.get("user")\n  return Response.json(orders.filter((o) => o.owner === name))',
      "  return Response.json(orders.find((o) => o.owner === user))",
      '  const name = new URL(request.url).searchParams.get("user")\n  if (name !== user) return problem(403, "no", "Not yours")\n  return Response.json(orders.filter((o) => o.owner === name))',
      "  return Response.json(orders.filter((o) => o.owner !== user))",
    ],
  },
  "build-an-api/whose-is-it step 5": {
    right: [
      '  const mine = order.owner === user.name\n  const staff = user.role === "staff"\n  if (!mine && !staff) return problem(403, "not_yours", "Not yours")',
      '  if (!(order.owner === user.name || user.role === "staff")) {\n    return problem(404, "no_order", "No such order")\n  }',
      '  if (user.role !== "staff") {\n    if (order.owner !== user.name) return problem(403, "not_yours", "Not yours")\n  }',
    ],
    wrong: [
      '  if (order.owner !== user.name) return problem(403, "not_yours", "Not yours")',
      '  if (order.owner !== user.name || user.role !== "staff") return problem(403, "not_yours", "Not yours")',
      '  if (user.role !== "staff") return problem(403, "not_yours", "Not yours")',
      '  if (order.owner !== user && user.role !== "staff") return problem(403, "not_yours", "Not yours")',
      '  if (order.owner !== user.name && user.role !== "staff") problem(403, "not_yours", "Not yours")',
    ],
  },
  "build-an-api/a-page-at-a-time step 2": {
    right: [
      "  let limit = asked\n  if (!(asked >= 1)) limit = 20\n  if (asked > 100) limit = 100",
      "  const limit = asked >= 1 ? Math.min(asked, 100) : 20",
      "  let limit = 20\n  if (Number.isInteger(asked) && asked > 0) {\n    limit = asked > 100 ? 100 : asked\n  }",
    ],
    wrong: [
      "  const limit = asked",
      "  const limit = asked || 20",
      "  let limit = asked\n  if (asked > 100) limit = 100",
      "  let limit = asked\n  if (asked < 1) limit = 20\n  if (asked > 100) limit = 100",
      "  let limit = 20\n  if (asked >= 1) limit = asked",
      "  let limit = 20\n  if (asked > 100) limit = 100",
      "  let limit = 20\n  if (asked >= 1 && asked <= 100) limit = asked",
      "  const limit = 20",
    ],
  },
  "build-an-api/a-page-at-a-time step 4": {
    right: [
      "  const page = rest.slice(0, limit)\n  const next = rest.length > limit ? page[page.length - 1].id : null",
      "  const page = rest.filter((o, i) => i < limit)\n  let next = null\n  if (rest.length > page.length) next = page.at(-1).id",
    ],
    wrong: [
      "  const page = rest.slice(0, limit)\n  const next = null",
      "  const page = rest.slice(0, limit)\n  let next = null\n  if (page.length === limit) next = page[limit - 1].id",
      "  const page = rest.slice(0, limit)\n  let next = null\n  if (rest.length > limit) next = rest[limit].id",
      "  const page = rest\n  const next = null",
      "  const page = orders.slice(after, after + limit)\n  let next = null\n  if (rest.length > limit) next = after + limit",
      "  const page = rest.slice(0, limit)\n  let next = null\n  if (rest.length >= limit) next = page[limit - 1].id",
    ],
  },
  "build-an-api/checkpoint-basic step 2": {
    right: [
      "  const mine = chores.filter((c) => c.owner === user)\n  const rest = mine.filter((c) => c.id > after)\n  const page = rest.slice(0, 2)\n  const next = rest.length > 2 ? page[1].id : null\n  return Response.json({ chores: page, next })",
      "  const page = []\n  let more = false\n  for (const chore of chores) {\n    if (chore.owner !== user || chore.id <= after) continue\n    if (page.length === 2) more = true\n    else page.push(chore)\n  }\n  return Response.json({ next: more ? page[1].id : null, chores: page })",
    ],
    wrong: [
      "  const rest = chores.filter((c) => c.id > after)\n  let next = null\n  if (rest.length > 2) next = rest[1].id\n  return Response.json({ chores: rest.slice(0, 2), next: next })",
      "  const rest = chores.filter((c) => c.owner === user && c.id > after)\n  return Response.json({ chores: rest, next: null })",
      "  const rest = chores.filter((c) => c.owner === user && c.id > after)\n  const page = rest.slice(0, 2)\n  let next = null\n  if (page.length === 2) next = page[1].id\n  return Response.json({ chores: page, next: next })",
      "  const page = chores.filter((c) => c.id > after).slice(0, 2).filter((c) => c.owner === user)\n  return Response.json({ chores: page, next: page.length === 2 ? page[1].id : null })",
    ],
  },
  "build-an-api/checkpoint-basic step 3": {
    right: [
      '  let text\n  try {\n    text = (await request.json()).text\n  } catch {\n    return problem(400, "not_json", "Not JSON")\n  }\n  if (typeof text !== "string") return problem(400, "bad_text", "text is a text")\n  if (!text) return problem(400, "bad_text", "text is empty")\n  if (text.length > 100) return problem(400, "bad_text", "text is too long")\n  const chore = save({ owner: user, text, done: false })\n  return Response.json(chore, { status: 201 })',
      '  const body = await request.json().catch(() => null)\n  if (!body) return problem(400, "not_json", "Not JSON")\n  const { text } = body\n  if (typeof text === "string" && text.length >= 1 && text.length <= 100) {\n    return Response.json(save({ done: false, text, owner: user }), { status: 201 })\n  }\n  return problem(400, "bad_text", "1 to 100 characters")',
    ],
    wrong: [
      '  let body\n  try {\n    body = await request.json()\n  } catch (error) {\n    return problem(400, "not_json", "no")\n  }\n  if (typeof body.text !== "string" || body.text.length < 1 || body.text.length > 100) return problem(400, "bad_text", "no")\n  return Response.json(save({ owner: user, text: body.text, done: false }), { status: 201 })',
      '  let body\n  try {\n    body = await request.json()\n  } catch (error) {\n    return problem(400, "not_json", "no")\n  }\n  if (!body || typeof body.text !== "string" || body.text.length < 1 || body.text.length > 100) return problem(400, "bad_text", "no")\n  save({ owner: user, text: body.text, done: false })\n  return new Response("ok", { status: 201 })',
      "  const { text } = await request.json()\n  return Response.json(save({ owner: user, text, done: false }), { status: 201 })",
      '  const body = await request.json()\n  if (typeof body.text !== "string" || body.text.length < 1 || body.text.length > 100) return problem(400, "bad_text", "no")\n  return Response.json(save({ owner: user, text: body.text, done: false }), { status: 201 })',
      '  let body\n  try {\n    body = await request.json()\n  } catch (error) {\n    return problem(400, "not_json", "no")\n  }\n  if (!body) return problem(400, "empty", "no")\n  if (typeof body.text !== "string" || body.text.length < 1 || body.text.length > 100) return problem(400, "bad_text", "no")\n  return Response.json(save({ owner: user, done: false, ...body }), { status: 201 })',
      '  let body\n  try {\n    body = await request.json()\n  } catch (error) {\n    return problem(400, "not_json", "no")\n  }\n  if (!body) return problem(400, "empty", "no")\n  if (!body.text || body.text.length > 100) return problem(400, "bad_text", "no")\n  return Response.json(save({ owner: user, text: body.text, done: false }), { status: 201 })',
      '  let body\n  try {\n    body = await request.json()\n  } catch (error) {\n    return problem(400, "not_json", "no")\n  }\n  if (!body) return problem(400, "empty", "no")\n  if (typeof body.text !== "string" || body.text.length < 1 || body.text.length >= 100) return problem(400, "bad_text", "no")\n  return Response.json(save({ owner: user, text: body.text, done: false }), { status: 201 })',
    ],
  },
  "build-an-api/checkpoint-basic step 4": {
    right: [
      '  const [, , id] = pathname.split("/")\n  const chore = chores.find((c) => c.id === Number(id))\n  if (!chore || chore.owner !== user) return problem(404, "no_chore", "No such chore")\n  drop(chore)\n  return new Response(null, { status: 204 })',
      '  const chore = chores.find((c) => String(c.id) === pathname.split("/")[2])\n  if (!chore) return problem(404, "no_chore", "No such chore")\n  if (chore.owner === user) {\n    drop(chore)\n    return new Response(null, { status: 204 })\n  }\n  return problem(403, "not_yours", "Not yours")',
    ],
    wrong: [
      '  const id = Number(pathname.split("/")[2])\n  const chore = chores.find((c) => c.id === id)\n  if (!chore) return problem(404, "no_chore", "No such chore")\n  drop(chore)\n  return new Response(null, { status: 204 })',
      '  const id = Number(pathname.split("/")[2])\n  const chore = chores.find((c) => c.id === id)\n  if (!chore || chore.owner !== user) return problem(403, "no", "Not yours")\n  drop(chore)\n  return new Response(null, { status: 204 })',
      '  const id = Number(pathname.split("/")[2])\n  const chore = chores.find((c) => c.id === id)\n  if (!chore) return problem(404, "no_chore", "No such chore")\n  drop(chore)\n  if (chore.owner !== user) return problem(403, "not_yours", "Not yours")\n  return new Response(null, { status: 204 })',
      '  const id = Number(pathname.split("/")[2])\n  const chore = chores.find((c) => c.id === id)\n  if (chore.owner !== user) return problem(403, "not_yours", "Not yours")\n  drop(chore)\n  return new Response(null, { status: 204 })',
      '  const id = Number(pathname.split("/")[2])\n  const chore = chores.find((c) => c.id === id)\n  if (!chore) return problem(404, "no_chore", "No such chore")\n  if (chore.owner !== user) return problem(403, "not_yours", "Not yours")\n  return new Response(null, { status: 204 })',
    ],
  },
  "build-an-api/checkpoint-basic step 5": {
    right: [
      '  if (user === undefined) return problem(401, "no_login", "Log in")\n  try {\n    const { method } = request\n    if (pathname === "/chores") {\n      if (method === "GET") return await list(request, user)\n      if (method === "POST") {\n        const answer = await add(request, user)\n        return answer\n      }\n      return new Response(null, { status: 405, headers: { Allow: "GET, POST" } })\n    }\n    if (pathname.startsWith("/chores/")) {\n      if (method === "DELETE") return await remove(request, user)\n      return new Response(null, { status: 405, headers: { Allow: "DELETE" } })\n    }\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", "Sorry. Number " + id)\n  }\n  return problem(404, "no_route", "Not here")',
      '  if (!user) return problem(401, "no_login", "Log in")\n  const id = newId()\n  try {\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return problem(404, "no_route", "Not here")\n  } catch (error) {\n    writeLog(id, error)\n    return new Response("internal_error " + id, { status: 500 })\n  }',
    ],
    wrong: [
      '  if (!user) return problem(401, "no_login", "Log in")\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return problem(404, "no_route", "Not here")\n',
      '  if (!user) return problem(401, "no_login", "Log in")\n  try {\n    if (route === "GET /chores") return list(request, user)\n    if (route === "POST /chores") return add(request, user)\n    if (route.startsWith("DELETE /chores/")) return remove(request, user)\n    return problem(404, "no_route", "Not here")\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", "Sorry. Number " + id)\n  }',
      '  if (!user) return problem(401, "no_login", "Log in")\n  try {\n    if (route === "GET /chores") return list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return problem(404, "no_route", "Not here")\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", "Sorry. Number " + id)\n  }',
      '  if (!user) return problem(401, "no_login", "Log in")\n  try {\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return problem(404, "no_route", "Not here")\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", id + error.message)\n  }',
      '  if (!user) return problem(401, "no_login", "Log in")\n  try {\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return problem(404, "no_route", "Not here")\n  } catch (error) {\n    const id = newId()\n    return problem(500, "server_error", "Sorry. Number " + id)\n  }',
      '  if (!user) return problem(401, "no_login", "Log in")\n  try {\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return problem(404, "no_route", "Not here")\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", "Sorry")\n  }',
      '  try {\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return problem(404, "no_route", "Not here")\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", "Sorry. Number " + id)\n  }',
      '  if (!user) return problem(401, "no_login", "Log in")\n  try {\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores")) return await remove(request, user)\n    return problem(404, "no_route", "Not here")\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", "Sorry. Number " + id)\n  }',
      '  if (!user) return problem(401, "no_login", "Log in")\n  try {\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return list(request, user)\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", "Sorry. Number " + id)\n  }',
    ],
  },
}
