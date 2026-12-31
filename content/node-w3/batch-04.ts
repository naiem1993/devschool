import type { NodeChapterDef } from './types'

export const NODE_BATCH_04: NodeChapterDef[] = [
  {
    slug: 'express-intro',
    groupKey: 'node-express',
    sortOrder: 16,
    titleBn: 'Express Setup & First App',
    titleEn: 'Express Setup & First App',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কাঁচা \`node:http\` দিয়ে হাতে URL পার্স আর \`chunks\` জোড়া লাগানো শেখা শেষ — এবার বাস্তব প্রজেক্টের মতো **Express.js** দিয়ে পরিষ্কার ও দ্রুত API বানাই!

## Express 5 ইনস্টল ও প্রথম সার্ভার

\`\`\`text
npm install express
\`\`\`

\`\`\`text
// src/server.js
import express from 'express'

const app = express()
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', framework: 'Express 5' })
})

app.listen(3000, () => {
  console.log('Express running at http://localhost:3000')
})
\`\`\`

[[important]]
\`POST\` বা \`PATCH\` রিকোয়েস্টে \`req.body\` পেতে হলে অবশ্যই রাউটের আগে **\`app.use(express.json())\`** বসাবে! না হলে \`req.body\` সবসময় \`undefined\` দেখাবে।
[[/important]]

## TryIt: Express vs Raw HTTP তুলনা

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  .tabs { display: flex; gap: 8px; margin-bottom: 10px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 7px; padding: 6px 10px; font-weight: 700; cursor: pointer; }
  button.on { background: #84cc16; color: #1a2e05; border-color: #84cc16; }
  pre { margin: 0; padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 12px; line-height: 1.6; }
</style>

<div class="tabs">
  <button id="ex" class="on" onclick="sw('ex')">Express 5 (3 lines)</button>
  <button id="raw" onclick="sw('raw')">Raw node:http (10+ lines)</button>
</div>
<pre id="code"></pre>

<script>
  const map = {
    ex: "app.get('/api/health', (req, res) => {\\n  res.json({ ok: true })\\n})",
    raw: "if (req.method === 'GET' && url.pathname === '/api/health') {\\n  res.writeHead(200, { 'Content-Type': 'application/json' })\\n  return res.end(JSON.stringify({ ok: true }))\\n}",
  };
  function sw(k) {
    document.getElementById('code').textContent = map[k];
    document.getElementById('ex').className = k === 'ex' ? 'on' : '';
    document.getElementById('raw').className = k === 'raw' ? 'on' : '';
  }
  sw('ex');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Writing URL parsers and stream chunk collectors by hand teaches you how HTTP works—now **Express.js** removes that boilerplate so you can ship clean APIs in a fraction of the code.

## Installing & Booting Express 5

\`\`\`text
npm install express
\`\`\`

\`\`\`text
// src/server.js
import express from 'express'

const app = express()
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', framework: 'Express 5' })
})

app.listen(3000, () => {
  console.log('Express running at http://localhost:3000')
})
\`\`\`

[[important]]
Always register **\`app.use(express.json())\`** before your routes. Skip it and \`req.body\` stays \`undefined\` on incoming JSON \`POST\` and \`PATCH\` requests.
[[/important]]

## Try Comparing Express vs Raw \`node:http\`

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  .tabs { display: flex; gap: 8px; margin-bottom: 10px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 7px; padding: 6px 10px; font-weight: 700; cursor: pointer; }
  button.on { background: #84cc16; color: #1a2e05; border-color: #84cc16; }
  pre { margin: 0; padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 12px; line-height: 1.6; }
</style>

<div class="tabs">
  <button id="ex" class="on" onclick="sw('ex')">Express 5 (3 lines)</button>
  <button id="raw" onclick="sw('raw')">Raw node:http (10+ lines)</button>
</div>
<pre id="code"></pre>

<script>
  const map = {
    ex: "app.get('/api/health', (req, res) => {\\n  res.json({ ok: true })\\n})",
    raw: "if (req.method === 'GET' && url.pathname === '/api/health') {\\n  res.writeHead(200, { 'Content-Type': 'application/json' })\\n  return res.end(JSON.stringify({ ok: true }))\\n}",
  };
  function sw(k) {
    document.getElementById('code').textContent = map[k];
    document.getElementById('ex').className = k === 'ex' ? 'on' : '';
    document.getElementById('raw').className = k === 'raw' ? 'on' : '';
  }
  sw('ex');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Express-এ `POST` রিকোয়েস্টের JSON ডেটা `req.body`-তে পেতে কোন বিল্ট-ইন middleware ব্যবহার করতে হয়?',
        questionEn: 'Which built-in Express middleware parses incoming JSON bodies into `req.body`?',
        explanationBn: '`app.use(express.json())` না দিলে Express JSON বডি পার্স করে না এবং `req.body` `undefined` থাকে।',
        explanationEn: 'Registering `app.use(express.json())` enables automatic JSON parsing into `req.body`.',
        options: [
          { textBn: '`app.use(express.json())`', textEn: '`app.use(express.json())`', isCorrect: true },
          { textBn: '`app.use(express.html())`', textEn: '`app.use(express.html())`', isCorrect: false },
          { textBn: '`res.parseJson()`', textEn: '`res.parseJson()`', isCorrect: false },
          { textBn: '`app.listen("json")`', textEn: '`app.listen("json")`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Express-এ `res.json({ ok: true })` কল করলে এটি কোন দুটি কাজ একসাথে করে?',
        questionEn: 'What does `res.json({ ok: true })` handle automatically in Express?',
        explanationBn: '`res.json()` ডেটাকে `JSON.stringify()` করে এবং সাথে `Content-Type: application/json` হেডারও সেট করে দেয়।',
        explanationEn: '`res.json()` stringifies the object and sets the `Content-Type: application/json` header.',
        options: [
          { textBn: '`JSON.stringify()` করে ও `application/json` হেডার সেট করে', textEn: 'Stringifies the object and sets `Content-Type: application/json`', isCorrect: true },
          { textBn: 'শুধু HTML টেমপ্লেট রেন্ডার করে', textEn: 'Renders an HTML view template', isCorrect: false },
          { textBn: 'ফাইল ডাউনলোড শুরু করে', textEn: 'Starts a file download', isCorrect: false },
          { textBn: 'ডাটাবেস টেবিল তৈরি করে', textEn: 'Creates a database table', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'express-routing',
    groupKey: 'node-express',
    sortOrder: 17,
    titleBn: 'Routing & Route Params',
    titleEn: 'Routing & Route Params',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সব রাউট একটা \`server.js\` ফাইলে ঢোকালে দ্রুতই জঙ্গল হয়ে যায়! Express-এ **\`express.Router()\`** দিয়ে প্রতিটি ফিচার (যেমন \`/api/users\`, \`/api/notes\`) আলাদা ফাইলে সাজানো হয়, আর ডাইনামিক আইডি ধরা হয় **\`:id\`** দিয়ে।

## Route Params বনাম Query Params

\`\`\`text
// GET /api/notes/42?lang=bn
app.get('/api/notes/:id', (req, res) => {
  const { id } = req.params      // '42'
  const { lang } = req.query     // 'bn'
  res.json({ id, lang })
})
\`\`\`

## \`express.Router()\` দিয়ে মডিউলার ফাইল

\`\`\`text
// src/routes/notes.js
import { Router } from 'express'
export const notesRouter = Router()

notesRouter.get('/', (req, res) => res.json([]))
notesRouter.get('/:id', (req, res) => res.json({ id: req.params.id }))

// src/server.js
app.use('/api/notes', notesRouter)
\`\`\`

[[warn]]
স্ট্যাটিক রাউট (যেমন \`/me\` বা \`/featured\`) সবসময় ডাইনামিক **\`/:id\`** রাউটের **আগে** লিখবে! নইলে Express \`/me\`-কেও \`id = "me"\` ভেবে নেবে।
[[/warn]]

## TryIt: Route Matcher সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 5px; cursor: pointer; }
  #out { margin-top: 10px; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>

<button onclick="match('/api/users/me')">/api/users/me</button>
<button onclick="match('/api/users/42?tab=posts')">/api/users/42?tab=posts</button>
<div id="out">Click a URL to inspect route matching.</div>

<script>
  function match(raw) {
    const u = new URL(raw, 'http://localhost');
    const id = u.pathname.replace('/api/users/', '');
    const out = document.getElementById('out');
    if (id === 'me') {
      out.textContent = "Matched static route: GET /api/users/me\\nreq.params: {}";
    } else {
      out.textContent = "Matched dynamic route: GET /api/users/:id\\nreq.params: " +
        JSON.stringify({ id }) + "\\nreq.query: " + JSON.stringify(Object.fromEntries(u.searchParams));
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Stuffing fifty endpoints into one file turns messy quickly. Express gives you **\`express.Router()\`** to group routes by feature (\`/api/notes\`, \`/api/users\`), while **\`:id\`** path tokens extract dynamic parameters cleanly.

## Route Params vs Query Strings

\`\`\`text
// GET /api/notes/42?lang=en
app.get('/api/notes/:id', (req, res) => {
  const { id } = req.params  // '42'
  const { lang } = req.query // 'en'
  res.json({ id, lang })
})
\`\`\`

## Modular Routing with \`Router()\`

\`\`\`text
// src/routes/notes.js
import { Router } from 'express'
export const notesRouter = Router()

notesRouter.get('/', (req, res) => res.json([]))
notesRouter.get('/:id', (req, res) => res.json({ id: req.params.id }))

// src/server.js
app.use('/api/notes', notesRouter)
\`\`\`

[[warn]]
Always declare specific static routes like \`/me\` or \`/featured\` **before** dynamic \`/:id\` routes. Express matches top-to-bottom—otherwise \`/me\` gets captured as \`id = "me"\`.
[[/warn]]

## Try the Express Route Matcher

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 5px; cursor: pointer; }
  #out { margin-top: 10px; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>

<button onclick="match('/api/users/me')">/api/users/me</button>
<button onclick="match('/api/users/42?tab=posts')">/api/users/42?tab=posts</button>
<div id="out">Click a URL to inspect route matching.</div>

<script>
  function match(raw) {
    const u = new URL(raw, 'http://localhost');
    const id = u.pathname.replace('/api/users/', '');
    const out = document.getElementById('out');
    if (id === 'me') {
      out.textContent = "Matched static route: GET /api/users/me\\nreq.params: {}";
    } else {
      out.textContent = "Matched dynamic route: GET /api/users/:id\\nreq.params: " +
        JSON.stringify({ id }) + "\\nreq.query: " + JSON.stringify(Object.fromEntries(u.searchParams));
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`/api/users/99` রাউটে `/api/users/:id` প্যাটার্ন ম্যাচ হলে `99` কোথায় পাওয়া যাবে?',
        questionEn: 'Where does Express place `99` when `GET /api/users/99` matches `/api/users/:id`?',
        explanationBn: 'পাথের `:id` প্যারামিটার সবসময় `req.params.id`-এ পাওয়া যায়; `?key=val` অংশটুকু থাকে `req.query`-তে।',
        explanationEn: 'Named path segments like `:id` live on `req.params`, while `?key=val` pairs live on `req.query`.',
        options: [
          { textBn: '`req.params.id`', textEn: '`req.params.id`', isCorrect: true },
          { textBn: '`req.query.id`', textEn: '`req.query.id`', isCorrect: false },
          { textBn: '`req.body.id`', textEn: '`req.body.id`', isCorrect: false },
          { textBn: '`req.headers.id`', textEn: '`req.headers.id`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'যদি `router.get("/:id", ...)` লাইনটি `router.get("/popular", ...)`-এর আগে লেখা থাকে, তবে `GET /popular` করলে কী ঘটবে?',
        questionEn: 'What happens if `router.get("/:id")` is registered BEFORE `router.get("/popular")`?',
        explanationBn: 'Express উপর থেকে নিচে ম্যাচ করে — তাই `/:id` রাউটটি `popular` শব্দটিকে `req.params.id` হিসেবে ধরে ফেলবে।',
        explanationEn: 'Express matches top-down, so `/:id` intercepts `/popular` with `req.params.id === "popular"`.',
        options: [
          { textBn: '`/:id` রাউটটি ম্যাচ হবে (`id = "popular"`)', textEn: '`/:id` matches first with `id = "popular"`', isCorrect: true },
          { textBn: '`/popular` সবসময় আগে চলবে', textEn: '`/popular` always runs first', isCorrect: false },
          { textBn: 'সার্ভার ক্র্যাশ করবে', textEn: 'Express refuses to start', isCorrect: false },
          { textBn: '`403 Forbidden` দেখাবে', textEn: 'Returns `403 Forbidden`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'express-middleware',
    groupKey: 'node-express',
    sortOrder: 18,
    titleBn: 'Middleware Pipeline (next())',
    titleEn: 'Middleware Pipeline (next())',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Express-এর আসল শক্তি হলো **Middleware** — ঠিক বিমানবন্দরের সিকিউরিটি চেকপয়েন্টের মতো! প্রতিটি রিকোয়েস্ট মূল হ্যান্ডলারে পৌঁছানোর আগে একের পর এক middleware (লগিং, JSON পার্স, Auth চেক, Rate Limit) পার হয়ে যায়।

## Middleware-এর গঠন

\`\`\`text
function logger(req, res, next) {
  console.log(\`[\${req.method}] \${req.originalUrl}\`)
  next() // পরের ধাপে পাঠিয়ে দেয়!
}

function requireAuth(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
}

app.use(logger)
app.get('/api/secret', requireAuth, (req, res) => {
  res.json({ secret: 'top-level-data' })
})
\`\`\`

[[important]]
একটি middleware হয় **রেসপন্স পাঠাবে** (\`res.json/send\`), নইলে **\`next()\`** কল করবে। দুটিই না করলে রিকোয়েস্টটি সেখানেই আজীবন আটকে যাবে!
[[/important]]

## TryIt: Middleware Pipeline সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 11px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #f43f5e; color: #fff; }
  ol { margin: 10px 0 0; padding-left: 20px; font-size: 12px; color: #86efac; line-height: 1.7; }
</style>

<button onclick="run(true)">Request WITH Token</button>
<button class="alt" onclick="run(false)">Request WITHOUT Token</button>
<ol id="trace"></ol>

<script>
  function run(hasToken) {
    const ol = document.getElementById('trace');
    ol.innerHTML = '';
    const steps = ['1. logger() → next()', '2. express.json() → next()'];
    if (!hasToken) {
      steps.push('3. requireAuth() → STOPPED (401 Unauthorized)');
    } else {
      steps.push('3. requireAuth() → verified → next()');
      steps.push('4. route handler → 200 OK { secret: "data" }');
    }
    steps.forEach((s) => {
      const li = document.createElement('li');
      li.textContent = s;
      ol.appendChild(li);
    });
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Think of Express **middleware** like airport security checkpoints: each function inspects the request, optionally attaches data or rejects early, and calls **\`next()\`** to pass control down the chain.

## Writing & Composing Middleware

\`\`\`text
function logger(req, res, next) {
  console.log(\`[\${req.method}] \${req.originalUrl}\`)
  next()
}

function requireAuth(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
}

app.use(logger)
app.get('/api/secret', requireAuth, (req, res) => {
  res.json({ secret: 'top-level-data' })
})
\`\`\`

[[important]]
Every middleware function must either **end the response** (\`res.status(...).json(...)\`) or **call \`next()\`**. Skipping both hangs the request forever.
[[/important]]

## Try Tracing the Middleware Pipeline

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 11px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #f43f5e; color: #fff; }
  ol { margin: 10px 0 0; padding-left: 20px; font-size: 12px; color: #86efac; line-height: 1.7; }
</style>

<button onclick="run(true)">Request WITH Token</button>
<button class="alt" onclick="run(false)">Request WITHOUT Token</button>
<ol id="trace"></ol>

<script>
  function run(hasToken) {
    const ol = document.getElementById('trace');
    ol.innerHTML = '';
    const steps = ['1. logger() → next()', '2. express.json() → next()'];
    if (!hasToken) {
      steps.push('3. requireAuth() → STOPPED (401 Unauthorized)');
    } else {
      steps.push('3. requireAuth() → verified → next()');
      steps.push('4. route handler → 200 OK { secret: "data" }');
    }
    steps.forEach((s) => {
      const li = document.createElement('li');
      li.textContent = s;
      ol.appendChild(li);
    });
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি middleware যদি কোনো রেসপন্সও না পাঠায় এবং `next()`-ও কল না করে, তবে কী ঘটবে?',
        questionEn: 'What happens if a middleware neither sends a response nor calls `next()`?',
        explanationBn: '`next()` না দিলে পরের middleware বা route হ্যান্ডলারে কন্ট্রোল যায় না — রিকোয়েস্টটি আটকে থাকে এবং timeout হয়।',
        explanationEn: 'Control never advances, so the client request hangs indefinitely until it times out.',
        options: [
          { textBn: 'রিকোয়েস্টটি ঝুলে থাকবে (hang/timeout)', textEn: 'The request hangs until timeout', isCorrect: true },
          { textBn: 'Express নিজেই `200 OK` পাঠিয়ে দেবে', textEn: 'Express auto-replies with `200 OK`', isCorrect: false },
          { textBn: 'সার্ভার সাথে সাথে রিস্টার্ট হবে', textEn: 'The server restarts automatically', isCorrect: false },
          { textBn: 'পরের রাউট তবুও চলবে', textEn: 'The next route runs anyway', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সকল রাউটে একই middleware (যেমন logger) প্রয়োগ করতে কোন মেথডটি ব্যবহার করা হয়?',
        questionEn: 'Which Express method attaches middleware globally across routes?',
        explanationBn: '`app.use(logger)` দিলে তার নিচে থাকা প্রতিটি রিকোয়েস্টে middleware-টি চলে।',
        explanationEn: '`app.use()` mounts middleware globally for subsequent routes.',
        options: [
          { textBn: '`app.use(logger)`', textEn: '`app.use(logger)`', isCorrect: true },
          { textBn: '`app.listen(logger)`', textEn: '`app.listen(logger)`', isCorrect: false },
          { textBn: '`res.use(logger)`', textEn: '`res.use(logger)`', isCorrect: false },
          { textBn: '`app.export(logger)`', textEn: '`app.export(logger)`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'request-response',
    groupKey: 'node-express',
    sortOrder: 19,
    titleBn: 'Request Body, Headers & Response',
    titleEn: 'Request Body, Headers & Response',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি পূর্ণাঙ্গ রিকোয়েস্ট শুধু URL নয় — এতে থাকে **headers** (\`Authorization\`, \`User-Agent\`), **JSON body**, এবং ফেরত পাঠানোর সময় থাকে **status code**, **custom header**, বা **redirect**।

## দরকারি \`req\` ও \`res\` শর্টকাট

| কাজ | Express কোড |
|---|---|
| Header পড়া | \`req.get('Authorization')\` |
| Status + JSON পাঠানো | \`res.status(201).json(item)\` |
| ফাঁকা সফল রেসপন্স | \`res.status(204).end()\` |
| Custom response header | \`res.set('X-Request-Id', id)\` |
| Redirect পাঠানো | \`res.redirect(302, '/login')\` |

\`\`\`text
app.post('/api/items', (req, res) => {
  const token = req.get('Authorization')
  const { name } = req.body ?? {}
  if (!name) {
    return res.status(400).json({ error: 'name is required' })
  }
  res.set('X-Created-By', 'devschool-api')
  return res.status(201).json({ id: 1, name, hasToken: Boolean(token) })
})
\`\`\`

[[tip]]
হেডারের নাম সবসময় **case-insensitive** — তাই \`req.get('authorization')\` আর \`req.get('Authorization')\` একই মান দেবে!
[[/tip]]

## TryIt: Request Header ও Body বিল্ডার

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 7px 9px; border-radius: 7px; margin-bottom: 8px; }
  button { border: none; border-radius: 7px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>

<input id="name" value="Notebook" placeholder="item name" />
<button onclick="send()">POST /api/items</button>
<pre id="out">Waiting...</pre>

<script>
  function send() {
    const name = document.getElementById('name').value.trim();
    const out = document.getElementById('out');
    if (!name) {
      out.style.color = '#fb7185';
      out.textContent = '400 Bad Request\\n{ "error": "name is required" }';
    } else {
      out.style.color = '#86efac';
      out.textContent = '201 Created\\nX-Created-By: devschool-api\\n' + JSON.stringify({ id: 1, name }, null, 2);
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real endpoints inspect more than URLs—you read auth headers, validate JSON payloads, attach custom response headers, and send exact status codes cleanly with Express chaining.

## Handy \`req\` / \`res\` Shortcuts

| Task | Express Code |
|---|---|
| Read request header | \`req.get('Authorization')\` |
| Status + JSON payload | \`res.status(201).json(item)\` |
| Empty success reply | \`res.status(204).end()\` |
| Set response header | \`res.set('X-Request-Id', id)\` |
| Redirect client | \`res.redirect(302, '/login')\` |

\`\`\`text
app.post('/api/items', (req, res) => {
  const token = req.get('Authorization')
  const { name } = req.body ?? {}
  if (!name) {
    return res.status(400).json({ error: 'name is required' })
  }
  res.set('X-Created-By', 'devschool-api')
  return res.status(201).json({ id: 1, name, hasToken: Boolean(token) })
})
\`\`\`

[[tip]]
HTTP header names are **case-insensitive**. \`req.get('authorization')\` and \`req.get('Authorization')\` return the exact same value.
[[/tip]]

## Try the Simulated POST Handler

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 7px 9px; border-radius: 7px; margin-bottom: 8px; }
  button { border: none; border-radius: 7px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>

<input id="name" value="Notebook" placeholder="item name" />
<button onclick="send()">POST /api/items</button>
<pre id="out">Waiting...</pre>

<script>
  function send() {
    const name = document.getElementById('name').value.trim();
    const out = document.getElementById('out');
    if (!name) {
      out.style.color = '#fb7185';
      out.textContent = '400 Bad Request\\n{ "error": "name is required" }';
    } else {
      out.style.color = '#86efac';
      out.textContent = '201 Created\\nX-Created-By: devschool-api\\n' + JSON.stringify({ id: 1, name }, null, 2);
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Express-এ একটি `DELETE` সফল হওয়ার পর বডি ছাড়াই `204 No Content` পাঠাতে কোন কোডটি পরিষ্কার?',
        questionEn: 'Which Express line cleanly returns an empty `204 No Content` response after deleting a record?',
        explanationBn: '`res.status(204).end()` কোনো বডি ছাড়াই সরাসরি `204` স্ট্যাটাস পাঠিয়ে রেসপন্স শেষ করে।',
        explanationEn: '`res.status(204).end()` finishes the response with no body as required by HTTP `204`.',
        options: [
          { textBn: '`res.status(204).end()`', textEn: '`res.status(204).end()`', isCorrect: true },
          { textBn: '`res.redirect(204)`', textEn: '`res.redirect(204)`', isCorrect: false },
          { textBn: '`req.status(204)`', textEn: '`req.status(204)`', isCorrect: false },
          { textBn: '`res.json(204)`', textEn: '`res.json(204)`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Express-এ ইনকামিং `Authorization` হেডার পড়তে কোন মেথডটি ব্যবহার করা যায়?',
        questionEn: 'Which Express method reads an incoming HTTP request header case-insensitively?',
        explanationBn: '`req.get("Authorization")` বা `req.headers.authorization` — উভয়ই হেডার মান দেয়।',
        explanationEn: '`req.get(headerName)` reads any request header cleanly regardless of casing.',
        options: [
          { textBn: '`req.get("Authorization")`', textEn: '`req.get("Authorization")`', isCorrect: true },
          { textBn: '`res.get("Authorization")`', textEn: '`res.get("Authorization")`', isCorrect: false },
          { textBn: '`req.params.Authorization`', textEn: '`req.params.Authorization`', isCorrect: false },
          { textBn: '`req.query.Authorization`', textEn: '`req.query.Authorization`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'express-error-handler',
    groupKey: 'node-express',
    sortOrder: 20,
    titleBn: 'Global Error Middleware',
    titleEn: 'Global Error Middleware',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রতিটি রাউটে বারবার একই \`try/catch\` ও \`res.status(500)\` লেখা বিরক্তিকর। Express-এ **সবার শেষে** একটি **৪-আর্গুমেন্টের** Error Middleware রাখলে পুরো অ্যাপের সব এরর এক জায়গা থেকে সুন্দরভাবে হ্যান্ডেল করা যায়!

## Express 5-এর দারুণ সুবিধা

আধুনিক **Express 5** যেকোনো \`async\` রাউট থেকে রিজেক্ট হওয়া Promise **নিজে থেকেই** Global Error Middleware-এ পাঠিয়ে দেয়!

\`\`\`text
// ১. সব রাউটের শেষে 404 হ্যান্ডলার
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// ২. সবার শেষে ৪-প্যারামিটারের Global Error Handler
app.use((err, req, res, next) => {
  console.error(err)
  const status = err.statusCode ?? 500
  const message = status < 500 ? err.message : 'Internal server error'
  res.status(status).json({ error: message })
})
\`\`\`

[[important]]
Error Middleware-এ অবশ্যই **ঠিক ৪টি প্যারামিটার** \`(err, req, res, next)\` থাকতে হবে — \`next\` ব্যবহার না করলেও! ৩টি দিলে Express সেটিকে সাধারণ middleware ভেবে এরর ধরবেই না।
[[/important]]

## TryIt: Error Flow সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.err { background: #f43f5e; color: #fff; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>

<button onclick="sim('ok')">Normal Route</button>
<button class="err" onclick="sim('404')">Throw 404 AppError</button>
<button class="err" onclick="sim('500')">Throw DB Crash</button>
<pre id="out">Test global error middleware...</pre>

<script>
  function sim(mode) {
    const out = document.getElementById('out');
    if (mode === 'ok') {
      out.style.color = '#86efac';
      out.textContent = '200 OK → { "data": "All good" }';
    } else if (mode === '404') {
      out.style.color = '#fbbf24';
      out.textContent = 'Caught by (err, req, res, next)\\n404 → { "error": "Note not found" }';
    } else {
      out.style.color = '#fb7185';
      out.textContent = 'Logged internally: ECONNREFUSED postgres\\nClient receives: 500 → { "error": "Internal server error" }';
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Repeating identical \`try/catch\` error responses inside every route clutters your API fast. Express lets you mount one **4-argument error-handling middleware** at the bottom of your app to format every failure consistently.

## Express 5 Async Error Forwarding

Unlike Express 4, **Express 5** automatically catches rejected Promises inside \`async\` route handlers and forwards them straight to your error middleware.

\`\`\`text
// 1. Catch-all 404 after all valid routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// 2. Global error handler (MUST have all 4 params!)
app.use((err, req, res, next) => {
  console.error(err)
  const status = err.statusCode ?? 500
  const message = status < 500 ? err.message : 'Internal server error'
  res.status(status).json({ error: message })
})
\`\`\`

[[important]]
Always keep all **four parameters** \`(err, req, res, next)\`—even if \`next\` goes unused. Express inspects \`fn.length === 4\` to recognize error middleware!
[[/important]]

## Try Simulating the Global Error Handler

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.err { background: #f43f5e; color: #fff; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>

<button onclick="sim('ok')">Normal Route</button>
<button class="err" onclick="sim('404')">Throw 404 AppError</button>
<button class="err" onclick="sim('500')">Throw DB Crash</button>
<pre id="out">Test global error middleware...</pre>

<script>
  function sim(mode) {
    const out = document.getElementById('out');
    if (mode === 'ok') {
      out.style.color = '#86efac';
      out.textContent = '200 OK → { "data": "All good" }';
    } else if (mode === '404') {
      out.style.color = '#fbbf24';
      out.textContent = 'Caught by (err, req, res, next)\\n404 → { "error": "Note not found" }';
    } else {
      out.style.color = '#fb7185';
      out.textContent = 'Logged internally: ECONNREFUSED postgres\\nClient receives: 500 → { "error": "Internal server error" }';
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Express কোনো ফাংশনকে Global Error Middleware হিসেবে চিনতে হলে তার কয়টি প্যারামিটার থাকতে হয়?',
        questionEn: 'How many parameters MUST an Express error-handling middleware declare?',
        explanationBn: 'Express `fn.length === 4` চেক করে `(err, req, res, next)` চিনে নেয়।',
        explanationEn: 'Express identifies error middleware strictly by its 4-parameter signature: `(err, req, res, next)`.',
        options: [
          { textBn: '৪টি: `(err, req, res, next)`', textEn: '4 parameters: `(err, req, res, next)`', isCorrect: true },
          { textBn: '২টি: `(err, res)`', textEn: '2 parameters: `(err, res)`', isCorrect: false },
          { textBn: '৩টি: `(req, res, next)`', textEn: '3 parameters: `(req, res, next)`', isCorrect: false },
          { textBn: '১টি: `(err)`', textEn: '1 parameter: `(err)`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Global Error Middleware-টি `app.use(...)` দিয়ে কোথায় বসানো উচিত?',
        questionEn: 'Where should the global error-handling middleware be mounted in Express?',
        explanationBn: 'সব রাউট ও 404 হ্যান্ডলারের **সবার শেষে** বসালেই কেবল আগের সব রাউটের এরর সেখানে পৌঁছাবে।',
        explanationEn: 'Mount it last—after all routes and the 404 handler—so errors bubble down to it.',
        options: [
          { textBn: 'সব রাউট ও 404 হ্যান্ডলারের সবার শেষে', textEn: 'Last, after all routes and the 404 handler', isCorrect: true },
          { textBn: 'সবার প্রথমে `express.json()`-এর আগে', textEn: 'First, before `express.json()`', isCorrect: false },
          { textBn: '`app.listen()`-এর পরে আলাদা ফাইলে', textEn: 'Inside a separate unimported file', isCorrect: false },
          { textBn: 'শুধু `GET /` রাউটের ভেতরে', textEn: 'Only inside `GET /`', isCorrect: false },
        ],
      },
    ],
  },
]
