import type { NodeChapterDef } from './types'

export const NODE_BATCH_03: NodeChapterDef[] = [
  {
    slug: 'http-server',
    groupKey: 'node-core',
    sortOrder: 11,
    titleBn: 'Built-in http Server',
    titleEn: 'Built-in http Server',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Express বা Fastify শেখার আগে আসল ভিত্তিটা দেখে নেওয়া দারুণ কাজের! Node.js-এ কোনো এক্সটার্নাল প্যাকেজ ছাড়াই বিল্ট-ইন **\`node:http\`** মডিউল দিয়ে মাত্র ১০ লাইনে একটি চালু ওয়েব সার্ভার বানানো যায়।

## তোমার প্রথম HTTP সার্ভার

\`\`\`text
import http from 'node:http'

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end('Hello from Node HTTP server!')
})

server.listen(3000, () => {
  console.log('Running at http://localhost:3000')
})
\`\`\`

[[important]]
প্রতিটি রিকোয়েস্টে **\`res.end()\`** কল করা বাধ্যতামূলক। না করলে ব্রাউজার ঘুরতেই থাকবে এবং শেষে **timeout** হয়ে যাবে!
[[/important]]

## TryIt: রিকোয়েস্ট-রেসপন্স সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>

<button onclick="hit('/')">GET /</button>
<button onclick="hit('/about')">GET /about</button>
<button onclick="hit('/nope')">GET /nope</button>
<pre id="out">Click a path to test http.createServer routing...</pre>

<script>
  function hit(url) {
    let status = 200;
    let body = 'Home page';
    if (url === '/about') body = 'About DevSchool';
    else if (url !== '/') { status = 404; body = 'Not found'; }
    document.getElementById('out').textContent =
      '→ req.method: GET  |  req.url: ' + url + '\\n← Status: ' + status + '\\n← Body: ' + body;
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Before reaching for Express or Fastify, spend five minutes seeing what runs underneath. Node’s built-in **\`node:http\`** module launches a working HTTP server in roughly ten lines with zero installs.

## Your First HTTP Server

\`\`\`text
import http from 'node:http'

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end('Hello from Node HTTP server!')
})

server.listen(3000, () => {
  console.log('Running at http://localhost:3000')
})
\`\`\`

[[important]]
Every single request handler must finish by calling **\`res.end()\`** (or an equivalent helper). Leave it out and the browser spins forever until it times out.
[[/important]]

## Try the Request/Response Simulator

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>

<button onclick="hit('/')">GET /</button>
<button onclick="hit('/about')">GET /about</button>
<button onclick="hit('/nope')">GET /nope</button>
<pre id="out">Click a path to test http.createServer routing...</pre>

<script>
  function hit(url) {
    let status = 200;
    let body = 'Home page';
    if (url === '/about') body = 'About DevSchool';
    else if (url !== '/') { status = 404; body = 'Not found'; }
    document.getElementById('out').textContent =
      '→ req.method: GET  |  req.url: ' + url + '\\n← Status: ' + status + '\\n← Body: ' + body;
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTTP সার্ভার রেসপন্স পাঠিয়ে কানেকশন শেষ করতে কোন মেথড কল করা বাধ্যতামূলক?',
        questionEn: 'Which response method MUST be called to finish sending an HTTP reply in `node:http`?',
        explanationBn: '`res.end()` কল না করলে ক্লায়েন্টের রিকোয়েস্ট ঝুলে থাকবে এবং শেষে timeout হয়ে যাবে।',
        explanationEn: 'Calling `res.end()` signals that all headers and body bytes are complete.',
        options: [
          { textBn: '`res.end()`', textEn: '`res.end()`', isCorrect: true },
          { textBn: '`req.close()`', textEn: '`req.close()`', isCorrect: false },
          { textBn: '`server.stop()`', textEn: '`server.stop()`', isCorrect: false },
          { textBn: '`res.listen()`', textEn: '`res.listen()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'HTTP হ্যান্ডলারের `(req, res)` প্যারামিটার দুটিতে `req` কী নির্দেশ করে?',
        questionEn: 'Inside `http.createServer((req, res) => ...)`, what does `req` represent?',
        explanationBn: '`req` হলো IncomingMessage (ইউজারের রিকোয়েস্ট — URL, method, headers, body), আর `res` হলো ServerResponse (সার্ভারের উত্তর)।',
        explanationEn: '`req` holds incoming request metadata (method, URL, headers, stream body), while `res` writes the response.',
        options: [
          { textBn: 'ক্লায়েন্ট থেকে আসা ইনকামিং রিকোয়েস্ট', textEn: 'The incoming client HTTP request', isCorrect: true },
          { textBn: 'ডাটাবেস কানেকশন', textEn: 'The database connection pool', isCorrect: false },
          { textBn: 'সার্ভারের CSS ফাইল', textEn: 'The server stylesheet', isCorrect: false },
          { textBn: '`.env` ফাইল', textEn: 'The `.env` configuration file', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'urls-query',
    groupKey: 'node-core',
    sortOrder: 12,
    titleBn: 'Parsing URLs & Query Params',
    titleEn: 'Parsing URLs & Query Params',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `যখন ইউজার \`/search?q=node&page=2\` রিকোয়েস্ট পাঠায়, তখন \`req.url\` শুধু পুরো স্ট্রিংটাই দেয়। হাতে \`split('?')\` না করে আধুনিক বিল্ট-ইন **\`new URL()\`** ক্লাস ব্যবহার করলে \`pathname\` ও \`searchParams\` একদম পরিষ্কারভাবে পেয়ে যাবে!

## স্ট্যান্ডার্ড \`new URL()\` প্যাটার্ন

\`\`\`text
const url = new URL(req.url, \`http://\${req.headers.host}\`)

console.log(url.pathname)                    // '/search'
console.log(url.searchParams.get('q'))       // 'node'
console.log(url.searchParams.get('page'))    // '2'
\`\`\`

[[tip]]
\`url.searchParams.get('page')\` সবসময় স্ট্রিং (বা \`null\`) ফেরত দেয় — তাই পেজ নম্বরের মতো হিসাব করার আগে **\`Number(val ?? 1)\`** করে নিও!
[[/tip]]

## TryIt: লাইভ URL ও Query Parser

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 8px 10px; border-radius: 7px; margin-bottom: 10px; }
  pre { margin: 0; padding: 12px; border-radius: 8px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 12px; line-height: 1.6; }
</style>

<input id="u" value="http://localhost:3000/api/courses?tag=node&page=2" oninput="parseUrl()" />
<pre id="out"></pre>

<script>
  function parseUrl() {
    const out = document.getElementById('out');
    try {
      const parsed = new URL(document.getElementById('u').value);
      const params = Object.fromEntries(parsed.searchParams.entries());
      out.style.color = '#86efac';
      out.textContent =
        'pathname: ' + parsed.pathname + '\\nsearchParams: ' + JSON.stringify(params, null, 2);
    } catch {
      out.style.color = '#fb7185';
      out.textContent = 'Invalid URL';
    }
  }
  parseUrl();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `When a client requests \`/api/courses?tag=node&page=2\`, \`req.url\` hands you one raw string. Skip fragile \`split('?')\` hacks and reach straight for the standard **\`new URL()\`** API built into Node.js and browsers alike.

## Clean URL Parsing

\`\`\`text
const url = new URL(req.url, \`http://\${req.headers.host}\`)

console.log(url.pathname)                 // '/api/courses'
console.log(url.searchParams.get('tag'))  // 'node'
console.log(url.searchParams.get('page')) // '2'
\`\`\`

[[tip]]
\`searchParams.get()\` always returns a **string or \`null\`**—never a number or boolean. Convert numeric filters explicitly with \`Number()\`.
[[/tip]]

## Try the Live URL Parser

Edit the URL or add \`&sort=newest\` to inspect \`pathname\` and parsed query params immediately.

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 8px 10px; border-radius: 7px; margin-bottom: 10px; }
  pre { margin: 0; padding: 12px; border-radius: 8px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 12px; line-height: 1.6; }
</style>

<input id="u" value="http://localhost:3000/api/courses?tag=node&page=2" oninput="parseUrl()" />
<pre id="out"></pre>

<script>
  function parseUrl() {
    const out = document.getElementById('out');
    try {
      const parsed = new URL(document.getElementById('u').value);
      const params = Object.fromEntries(parsed.searchParams.entries());
      out.style.color = '#86efac';
      out.textContent =
        'pathname: ' + parsed.pathname + '\\nsearchParams: ' + JSON.stringify(params, null, 2);
    } catch {
      out.style.color = '#fb7185';
      out.textContent = 'Invalid URL';
    }
  }
  parseUrl();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`new URL("http://localhost:3000/items?limit=10").searchParams.get("limit")` কী রিটার্ন করে?',
        questionEn: 'What value and type does `searchParams.get("limit")` return for `/items?limit=10`?',
        explanationBn: 'URL query parameter সবসময় স্ট্রিং হিসেবে পার্স হয় — তাই সংখ্যা `10` নয়, স্ট্রিং `"10"` ফেরত আসে।',
        explanationEn: 'Query parameters are always decoded as strings (`"10"`), never numbers.',
        options: [
          { textBn: '`"10"` (string)', textEn: '`"10"` (string)', isCorrect: true },
          { textBn: '`10` (number)', textEn: '`10` (number)', isCorrect: false },
          { textBn: '`["10"]` (array)', textEn: '`["10"]` (array)', isCorrect: false },
          { textBn: '`true`', textEn: '`true`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`/search?q=js&page=3` URL থেকে শুধু `/search` অংশটি পেতে কোন প্রপার্টি ব্যবহার করবে?',
        questionEn: 'Which `URL` property returns `/search` without the query string?',
        explanationBn: '`url.pathname` query string বাদ দিয়ে শুধু রুট পাথ অংশটুকু (`/search`) দেয়।',
        explanationEn: '`url.pathname` isolates the route path and omits `?q=js&page=3`.',
        options: [
          { textBn: '`url.pathname`', textEn: '`url.pathname`', isCorrect: true },
          { textBn: '`url.search`', textEn: '`url.search`', isCorrect: false },
          { textBn: '`url.host`', textEn: '`url.host`', isCorrect: false },
          { textBn: '`url.protocol`', textEn: '`url.protocol`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'http-methods',
    groupKey: 'node-core',
    sortOrder: 13,
    titleBn: 'HTTP Methods & Status Codes',
    titleEn: 'HTTP Methods & Status Codes',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি ভালো REST API-তে শুধু \`200 OK\` দিয়ে সব কিছু (এমনকি এররও!) পাঠানো খুব খারাপ অভ্যাস। সঠিক **HTTP method** আর **status code** ব্যবহার করলে যেকোনো ফ্রন্টএন্ড বা মোবাইল অ্যাপ সাথে সাথেই বুঝে যায় কী ঘটেছে।

## মূল HTTP Method-গুলো

| Method | কাজ |
|---|---|
| \`GET\` | ডেটা পড়া (read) |
| \`POST\` | নতুন ডেটা তৈরি (create) |
| \`PATCH\` | আংশিক আপডেট (partial update) |
| \`PUT\` | সম্পূর্ণ রিপ্লেস (replace) |
| \`DELETE\` | ডেটা মুছে ফেলা (delete) |

## সবচেয়ে বেশি ব্যবহৃত Status Code

- **\`200 OK\`** — সফলভাবে ডেটা পাওয়া/আপডেট হয়েছে।
- **\`201 Created\`** — নতুন কিছু সফলভাবে তৈরি হয়েছে (\`POST\`)।
- **\`204 No Content\`** — সফল, তবে রেসপন্স বডি নেই (\`DELETE\`)।
- **\`400 Bad Request\`** — ক্লায়েন্ট ভুল/অসম্পূর্ণ ডেটা পাঠিয়েছে।
- **\`401 Unauthorized\`** — লগইন করা নেই বা টোকেন ভুল।
- **\`403 Forbidden\`** — লগইন আছে, কিন্তু পারমিশন নেই।
- **\`404 Not Found\`** — চাওয়া রিসোর্সটি নেই।
- **\`500 Internal Server Error\`** — সার্ভারে অপ্রত্যাশিত সমস্যা।

## TryIt: Status Code দ্রুত রেফারেন্স

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: none; border-radius: 7px; padding: 6px 10px; font-weight: 800; font-size: 12px; cursor: pointer; background: #1e293b; color: #86efac; border: 1px solid #334155; }
  .box { padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; font-size: 13px; color: #cbd5e1; }
</style>

<div class="btns">
  <button onclick="s(201)">201</button>
  <button onclick="s(400)">400</button>
  <button onclick="s(401)">401</button>
  <button onclick="s(403)">403</button>
  <button onclick="s(404)">404</button>
  <button onclick="s(500)">500</button>
</div>
<div id="box" class="box">Tap any status code to check when to use it.</div>

<script>
  const info = {
    201: '201 Created — Return after a successful POST creates a new record.',
    400: '400 Bad Request — Validation failed or client sent malformed JSON.',
    401: '401 Unauthorized — Missing or invalid login credentials / token.',
    403: '403 Forbidden — Authenticated user lacks permission for this action.',
    404: '404 Not Found — Requested endpoint or database record does not exist.',
    500: '500 Internal Server Error — Unexpected bug on the server side.',
  };
  function s(code) { document.getElementById('box').textContent = info[code]; }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Returning \`200 OK\` with \`{ ok: false }\` for errors breaks caching, monitoring, and client libraries. Clean APIs pair the right **HTTP verb** with precise **status codes** so every caller knows instantly what happened.

## Core HTTP Verbs

| Method | Purpose |
|---|---|
| \`GET\` | Fetch resource(s) |
| \`POST\` | Create a new resource |
| \`PATCH\` | Partially update fields |
| \`PUT\` | Replace a resource completely |
| \`DELETE\` | Remove a resource |

## Essential Status Codes

- **\`200 OK\`** — Request succeeded.
- **\`201 Created\`** — New resource created (typical after \`POST\`).
- **\`204 No Content\`** — Succeeded with an empty body (common after \`DELETE\`).
- **\`400 Bad Request\`** — Client sent malformed or invalid input.
- **\`401 Unauthorized\`** — Not signed in or invalid token.
- **\`403 Forbidden\`** — Signed in, but lacking permission.
- **\`404 Not Found\`** — Resource or route doesn’t exist.
- **\`500 Internal Server Error\`** — Unexpected server crash/bug.

## Try the Quick Status Code Lookup

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: none; border-radius: 7px; padding: 6px 10px; font-weight: 800; font-size: 12px; cursor: pointer; background: #1e293b; color: #86efac; border: 1px solid #334155; }
  .box { padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; font-size: 13px; color: #cbd5e1; }
</style>

<div class="btns">
  <button onclick="s(201)">201</button>
  <button onclick="s(400)">400</button>
  <button onclick="s(401)">401</button>
  <button onclick="s(403)">403</button>
  <button onclick="s(404)">404</button>
  <button onclick="s(500)">500</button>
</div>
<div id="box" class="box">Tap any status code to check when to use it.</div>

<script>
  const info = {
    201: '201 Created — Return after a successful POST creates a new record.',
    400: '400 Bad Request — Validation failed or client sent malformed JSON.',
    401: '401 Unauthorized — Missing or invalid login credentials / token.',
    403: '403 Forbidden — Authenticated user lacks permission for this action.',
    404: '404 Not Found — Requested endpoint or database record does not exist.',
    500: '500 Internal Server Error — Unexpected bug on the server side.',
  };
  function s(code) { document.getElementById('box').textContent = info[code]; }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একজন সাধারণ ইউজার লগইন করা অবস্থায় অ্যাডমিন-অনলি ডিলিট API কল করলে কোন status code পাঠানো উচিত?',
        questionEn: 'Which HTTP status code fits a logged-in regular user attempting an admin-only action?',
        explanationBn: 'পরিচয় নিশ্চিত (`authenticated`) কিন্তু অনুমতি না থাকলে `403 Forbidden` পাঠাতে হয়; লগইন না থাকলে `401`।',
        explanationEn: '`403 Forbidden` means authenticated but unauthorized for the action; `401` means unauthenticated.',
        options: [
          { textBn: '`403 Forbidden`', textEn: '`403 Forbidden`', isCorrect: true },
          { textBn: '`201 Created`', textEn: '`201 Created`', isCorrect: false },
          { textBn: '`404 Not Found`', textEn: '`404 Not Found`', isCorrect: false },
          { textBn: '`200 OK`', textEn: '`200 OK`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`POST /api/notes` সফলভাবে একটি নতুন নোট তৈরি করার পর কোন status code সবচেয়ে উপযুক্ত?',
        questionEn: 'Which status code is standard when `POST /api/notes` successfully creates a new note?',
        explanationBn: 'নতুন রিসোর্স তৈরি হলে `201 Created` পাঠানো REST-এর প্রচলিত স্ট্যান্ডার্ড।',
        explanationEn: 'REST APIs return `201 Created` whenever a `POST` request creates a resource.',
        options: [
          { textBn: '`201 Created`', textEn: '`201 Created`', isCorrect: true },
          { textBn: '`204 No Content`', textEn: '`204 No Content`', isCorrect: false },
          { textBn: '`400 Bad Request`', textEn: '`400 Bad Request`', isCorrect: false },
          { textBn: '`500 Server Error`', textEn: '`500 Server Error`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'json-apis',
    groupKey: 'node-core',
    sortOrder: 14,
    titleBn: 'Sending & Parsing JSON',
    titleEn: 'Sending & Parsing JSON',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আধুনিক API-তে ব্রাউজার ও সার্ভারের কথাবার্তার ভাষা হলো **JSON**। কাঁচা \`node:http\` সার্ভারে JSON পাঠাতে সঠিক হেডার দিতে হয়, আর \`POST\` রিকোয়েস্টের বডি পড়তে স্ট্রিম chunk-গুলো জোড়া লাগিয়ে **\`JSON.parse()\`** করতে হয়।

## JSON পাঠানো (Response Helper)

\`\`\`text
function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}
\`\`\`

## \`POST\` JSON বডি পড়া

\`\`\`text
async function readJsonBody(req) {
  const chunks = []
  for await (const chunk of req) {
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}
\`\`\`

[[warn]]
ক্লায়েন্ট যদি ভাঙা JSON পাঠায় (যেমন \`{ name: }\`), তবে \`JSON.parse()\` এরর throw করবে! তাই সবসময় \`try/catch\` দিয়ে ধরে **\`400 Bad Request\`** পাঠাবে।
[[/warn]]

## TryIt: JSON Body পার্সার টেস্ট

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  textarea { width: 100%; box-sizing: border-box; height: 70px; background: #020617; border: 1px solid #334155; color: #fff; padding: 8px; border-radius: 8px; margin-bottom: 8px; }
  button { border: none; border-radius: 7px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  #res { margin-top: 10px; font-size: 12px; white-space: pre-wrap; }
</style>

<textarea id="body">{ "title": "Buy milk", "done": false }</textarea>
<button onclick="parse()">Simulate POST Parse</button>
<div id="res"></div>

<script>
  function parse() {
    const res = document.getElementById('res');
    try {
      const data = JSON.parse(document.getElementById('body').value);
      res.style.color = '#86efac';
      res.textContent = '201 Created\\n' + JSON.stringify({ ok: true, received: data }, null, 2);
    } catch (e) {
      res.style.color = '#fb7185';
      res.textContent = '400 Bad Request\\n{ "error": "Invalid JSON body" }';
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `JSON is the lingua franca of web APIs. Using raw \`node:http\`, you send JSON by setting the \`Content-Type\` header and read incoming \`POST\` payloads by collecting request stream chunks before parsing them safely.

## Sending JSON Responses

\`\`\`text
function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}
\`\`\`

## Reading Incoming JSON Bodies

\`\`\`text
async function readJsonBody(req) {
  const chunks = []
  for await (const chunk of req) {
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}
\`\`\`

[[warn]]
Malformed JSON throws a \`SyntaxError\` inside \`JSON.parse()\`. Always wrap body parsing in \`try/catch\` and respond with **\`400 Bad Request\`** instead of crashing the server.
[[/warn]]

## Try the JSON Parser Simulator

Break the JSON deliberately (e.g. drop a quote) to confirm the \`400 Bad Request\` guard works.

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  textarea { width: 100%; box-sizing: border-box; height: 70px; background: #020617; border: 1px solid #334155; color: #fff; padding: 8px; border-radius: 8px; margin-bottom: 8px; }
  button { border: none; border-radius: 7px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  #res { margin-top: 10px; font-size: 12px; white-space: pre-wrap; }
</style>

<textarea id="body">{ "title": "Buy milk", "done": false }</textarea>
<button onclick="parse()">Simulate POST Parse</button>
<div id="res"></div>

<script>
  function parse() {
    const res = document.getElementById('res');
    try {
      const data = JSON.parse(document.getElementById('body').value);
      res.style.color = '#86efac';
      res.textContent = '201 Created\\n' + JSON.stringify({ ok: true, received: data }, null, 2);
    } catch (e) {
      res.style.color = '#fb7185';
      res.textContent = '400 Bad Request\\n{ "error": "Invalid JSON body" }';
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JSON রেসপন্স পাঠানোর সময় কোন HTTP হেডারটি সেট করা উচিত?',
        questionEn: 'Which HTTP header informs clients that the response body contains JSON?',
        explanationBn: '`Content-Type: application/json` হেডার দেখলে ব্রাউজার ও ক্লায়েন্ট লাইব্রেরিগুলো বুঝে নেয় যে বডিটি JSON।',
        explanationEn: '`Content-Type: application/json` tells clients to decode the body as JSON.',
        options: [
          { textBn: '`Content-Type: application/json`', textEn: '`Content-Type: application/json`', isCorrect: true },
          { textBn: '`Content-Type: text/css`', textEn: '`Content-Type: text/css`', isCorrect: false },
          { textBn: '`Accept: image/png`', textEn: '`Accept: image/png`', isCorrect: false },
          { textBn: '`Cache-Control: json`', textEn: '`Cache-Control: json`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইউজার ভাঙা/অবৈধ JSON পাঠিয়ে `JSON.parse()` ফেইল করলে কোন status code পাঠানো উচিত?',
        questionEn: 'Which status code should your API return when `JSON.parse()` fails on a client’s request body?',
        explanationBn: 'ভুল ফরম্যাটেড রিকোয়েস্ট ক্লায়েন্টের ভুল — তাই `400 Bad Request` পাঠানো সঠিক।',
        explanationEn: 'Invalid JSON is a client formatting error, so return `400 Bad Request`.',
        options: [
          { textBn: '`400 Bad Request`', textEn: '`400 Bad Request`', isCorrect: true },
          { textBn: '`200 OK`', textEn: '`200 OK`', isCorrect: false },
          { textBn: '`201 Created`', textEn: '`201 Created`', isCorrect: false },
          { textBn: '`302 Found`', textEn: '`302 Found`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'async-errors',
    groupKey: 'node-core',
    sortOrder: 15,
    titleBn: 'Async Patterns & Error Handling',
    titleEn: 'Async Patterns & Error Handling',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সার্ভারের ভেতর একটা \`Promise\` এরর আনহ্যান্ডেলড থাকলে আধুনিক Node.js পুরো প্রসেস বন্ধ করে দিতে পারে! তাই ব্যাকএন্ডে **\`try/catch\`**, **\`Promise.all()\`**, আর কাস্টম **\`AppError\`** ক্লাস ব্যবহার করা খুব জরুরি।

## ১. সমান্তরাল কাজ দ্রুত শেষ (\`Promise.all\`)

\`\`\`text
// ধীর (sequential): একটা শেষ হয়ে পরেরটা চলে
const user = await getUser(id)
const posts = await getPosts(id)

// দ্রুত (parallel): দুটি এক সাথে চলে!
const [user, posts] = await Promise.all([
  getUser(id),
  getPosts(id),
])
\`\`\`

## ২. কাস্টম \`AppError\` ক্লাস

\`\`\`text
export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message)
    this.statusCode = statusCode
  }
}

// যেকোনো সার্ভিস থেকে:
throw new AppError('Note not found', 404)
\`\`\`

[[important]]
কখনোই **ইউজারকে কাঁচা stack trace বা ডাটাবেস এরর মেসেজ পাঠাবে না**! আসল এরর সার্ভার লগে রাখো, আর ইউজারকে পরিষ্কার ও নিরাপদ JSON মেসেজ দাও।
[[/important]]

## TryIt: Sequential বনাম \`Promise.all\` স্পিড টেস্ট

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 11px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; font-size: 13px; }
</style>

<button onclick="runSeq()">Sequential (~600ms)</button>
<button onclick="runPar()">Promise.all (~300ms)</button>
<div id="out">Compare timing above.</div>

<script>
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function runSeq() {
    const out = document.getElementById('out');
    const t0 = performance.now();
    out.textContent = 'Running sequentially...';
    await wait(300);
    await wait(300);
    out.textContent = 'Sequential finished in ' + Math.round(performance.now() - t0) + ' ms';
  }
  async function runPar() {
    const out = document.getElementById('out');
    const t0 = performance.now();
    out.textContent = 'Running in parallel...';
    await Promise.all([wait(300), wait(300)]);
    out.textContent = 'Promise.all finished in ' + Math.round(performance.now() - t0) + ' ms';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `One unhandled Promise rejection can crash your entire Node.js process. Combining **\`Promise.all()\`** for speed with structured **\`try/catch\`** and a custom **\`AppError\`** keeps your backend both fast and predictable.

## 1. Run Independent Queries in Parallel

\`\`\`text
// Slower: waits sequentially
const user = await getUser(id)
const posts = await getPosts(id)

// Faster: fires both together
const [user, posts] = await Promise.all([
  getUser(id),
  getPosts(id),
])
\`\`\`

## 2. Custom \`AppError\` Class

\`\`\`text
export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message)
    this.statusCode = statusCode
  }
}

// Inside service code:
throw new AppError('Note not found', 404)
\`\`\`

[[important]]
Never leak raw stack traces or internal SQL errors in API responses. Log full details server-side and return a clean, safe message to clients.
[[/important]]

## Try Sequential vs Parallel Timing

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 11px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; color: #86efac; font-size: 13px; }
</style>

<button onclick="runSeq()">Sequential (~600ms)</button>
<button onclick="runPar()">Promise.all (~300ms)</button>
<div id="out">Compare timing above.</div>

<script>
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function runSeq() {
    const out = document.getElementById('out');
    const t0 = performance.now();
    out.textContent = 'Running sequentially...';
    await wait(300);
    await wait(300);
    out.textContent = 'Sequential finished in ' + Math.round(performance.now() - t0) + ' ms';
  }
  async function runPar() {
    const out = document.getElementById('out');
    const t0 = performance.now();
    out.textContent = 'Running in parallel...';
    await Promise.all([wait(300), wait(300)]);
    out.textContent = 'Promise.all finished in ' + Math.round(performance.now() - t0) + ' ms';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'দুটি স্বাধীন ডাটাবেস কুয়েরি (যেগুলোর প্রতিটি ২০০ms লাগে) একসাথে দ্রুত চালাতে কোনটি ব্যবহার করবে?',
        questionEn: 'How should you run two independent 200ms database queries concurrently?',
        explanationBn: '`Promise.all([q1(), q2()])` দুটি কাজ একসাথে শুরু করে মোট ~২০০ms-এ শেষ করে।',
        explanationEn: '`Promise.all()` runs independent promises concurrently, finishing around ~200ms total.',
        options: [
          { textBn: '`await Promise.all([q1(), q2()])`', textEn: '`await Promise.all([q1(), q2()])`', isCorrect: true },
          { textBn: 'একটার পর একটা আলাদা `await`', textEn: 'Sequential `await` calls', isCorrect: false },
          { textBn: '`setTimeout()` দিয়ে দেরি করানো', textEn: 'Wrapping them in `setTimeout()`', isCorrect: false },
          { textBn: '`JSON.stringify()` ব্যবহার করা', textEn: 'Passing them to `JSON.stringify()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রোডাকশন API-তে unexpected `500` এরর ঘটলে ক্লায়েন্টকে কী পাঠানো নিরাপদ?',
        questionEn: 'What should a production API return to clients when an unexpected `500` error happens?',
        explanationBn: 'নিরাপত্তার জন্য আসল stack trace শুধু সার্ভার লগে রাখতে হয়; ক্লায়েন্টকে সাধারণ ও নিরাপদ মেসেজ দিতে হয়।',
        explanationEn: 'Keep stack traces strictly in server logs and return a safe generic error message to clients.',
        options: [
          { textBn: 'একটি সাধারণ নিরাপদ JSON মেসেজ (`Internal server error`)', textEn: 'A generic safe JSON message (`Internal server error`)', isCorrect: true },
          { textBn: 'সম্পূর্ণ stack trace ও ডাটাবেস পাসওয়ার্ড', textEn: 'Full stack trace and env variables', isCorrect: false },
          { textBn: 'কাঁচা SQL কুয়েরি', textEn: 'Raw SQL query strings', isCorrect: false },
          { textBn: '`200 OK` স্ট্যাটাস', textEn: '`200 OK` status', isCorrect: false },
        ],
      },
    ],
  },
]
