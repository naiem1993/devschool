import type { NodeChapterDef } from './types'

export const NODE_BATCH_06: NodeChapterDef[] = [
  {
    slug: 'logging-debugging',
    groupKey: 'node-production',
    sortOrder: 26,
    titleBn: 'Debugging & Structured Logging',
    titleEn: 'Debugging & Structured Logging',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রোডাকশন সার্ভারে \`console.log('error here')\` লিখলে হাজার রিকোয়েস্টের ভিড়ে আসল বাগ খুঁজে পাওয়া অসম্ভব! তাই বাস্তব API-তে **স্ট্রাকচার্ড JSON লগ** (যেমন \`pino\`) আর Node.js-এর বিল্ট-ইন **\`--inspect\`** ডিবাগার ব্যবহার করা হয়।

## \`pino\` দিয়ে স্ট্রাকচার্ড JSON লগিং

\`\`\`text
npm install pino
\`\`\`

\`\`\`text
// src/lib/logger.js
import pino from 'pino'

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  redact: ['req.headers.authorization', 'password'], // গোপন তথ্য লগে লুকিয়ে রাখো!
})

// Express request-log middleware
export function requestLogger(req, res, next) {
  const start = performance.now()
  res.on('finish', () => {
    logger.info({
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      ms: Math.round(performance.now() - start),
    }, 'request completed')
  })
  next()
}
\`\`\`

## বিল্ট-ইন ডিবাগার (\`--inspect\`)

\`\`\`text
// টার্মিনালে চালাও, তারপর Chrome-এ chrome://inspect খোলো
node --inspect src/server.js
\`\`\`

[[important]]
কখনোই পাসওয়ার্ড, JWT টোকেন বা \`Authorization\` হেডার লগে প্রিন্ট করবে না! **\`redact\`** অপশন সেট করে রাখলে দুর্ঘটনাবশতও সংবেদনশীল তথ্য লগে যাবে না।
[[/important]]

## TryIt: স্ট্রাকচার্ড লগ ফিল্টার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 10px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; font-weight: 700; cursor: pointer; }
  button.on { background: #84cc16; color: #1a2e05; border-color: #84cc16; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; white-space: pre-wrap; line-height: 1.5; }
</style>

<div class="row">
  <button id="b-all" class="on" onclick="flt('all')">all</button>
  <button id="b-warn" onclick="flt('warn')">warn+</button>
  <button id="b-error" onclick="flt('error')">error only</button>
</div>
<pre id="out"></pre>

<script>
  const logs = [
    { level: 'info', method: 'GET', path: '/api/notes', status: 200, ms: 12 },
    { level: 'warn', method: 'POST', path: '/api/login', status: 401, ms: 34 },
    { level: 'error', method: 'GET', path: '/api/db', status: 500, auth: '[Redacted]' },
  ];
  const rank = { info: 1, warn: 2, error: 3 };
  function flt(min) {
    ['all', 'warn', 'error'].forEach((id) => {
      document.getElementById('b-' + id).className = id === min ? 'on' : '';
    });
    const list = min === 'all' ? logs : logs.filter((l) => rank[l.level] >= rank[min]);
    document.getElementById('out').textContent = list.map((l) => JSON.stringify(l)).join('\\n');
  }
  flt('all');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Scattered \`console.log('broken here')\` calls collapse once hundreds of concurrent requests hit a server. Production APIs emit **structured JSON logs** (with tools like \`pino\`) and rely on Node’s built-in **\`--inspect\`** debugger when tracing tricky state locally.

## Structured JSON Logging with \`pino\`

\`\`\`text
npm install pino
\`\`\`

\`\`\`text
// src/lib/logger.js
import pino from 'pino'

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  redact: ['req.headers.authorization', 'password'], // scrub secrets from logs
})

// Express request-log middleware
export function requestLogger(req, res, next) {
  const start = performance.now()
  res.on('finish', () => {
    logger.info({
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      ms: Math.round(performance.now() - start),
    }, 'request completed')
  })
  next()
}
\`\`\`

## Stepping Through Code with \`--inspect\`

\`\`\`text
// Launch with inspector enabled, then open chrome://inspect
node --inspect src/server.js
\`\`\`

[[important]]
Never write passwords, tokens, or raw \`Authorization\` headers to stdout. Configuring **\`redact\`** keeps accidental secret leaks out of centralized log platforms.
[[/important]]

## Try It: Structured Log Level Filter

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .row { display: flex; gap: 6px; margin-bottom: 10px; }
  button { border: 1px solid #334155; background: #1e293b; color: #cbd5e1; border-radius: 6px; padding: 5px 10px; font-weight: 700; cursor: pointer; }
  button.on { background: #84cc16; color: #1a2e05; border-color: #84cc16; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; white-space: pre-wrap; line-height: 1.5; }
</style>

<div class="row">
  <button id="b-all" class="on" onclick="flt('all')">all</button>
  <button id="b-warn" onclick="flt('warn')">warn+</button>
  <button id="b-error" onclick="flt('error')">error only</button>
</div>
<pre id="out"></pre>

<script>
  const logs = [
    { level: 'info', method: 'GET', path: '/api/notes', status: 200, ms: 12 },
    { level: 'warn', method: 'POST', path: '/api/login', status: 401, ms: 34 },
    { level: 'error', method: 'GET', path: '/api/db', status: 500, auth: '[Redacted]' },
  ];
  const rank = { info: 1, warn: 2, error: 3 };
  function flt(min) {
    ['all', 'warn', 'error'].forEach((id) => {
      document.getElementById('b-' + id).className = id === min ? 'on' : '';
    });
    const list = min === 'all' ? logs : logs.filter((l) => rank[l.level] >= rank[min]);
    document.getElementById('out').textContent = list.map((l) => JSON.stringify(l)).join('\\n');
  }
  flt('all');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'প্রোডাকশনে সাধারণ `console.log()`-এর চেয়ে `pino`-এর মতো স্ট্রাকচার্ড JSON লগার ব্যবহারের বড় সুবিধা কী?',
        questionEn: 'What makes structured JSON loggers like `pino` preferable to plain `console.log()` in production?',
        explanationBn: 'JSON লগ সহজে সার্চ ও ফিল্টার করা যায় (যেমন `status >= 500`), আর `redact` দিয়ে গোপন ফিল্ড লুকানো যায়।',
        explanationEn: 'JSON entries are machine-filterable (e.g., by `status` or `level`) and support field redaction.',
        options: [
          { textBn: 'JSON লগ সহজে ফিল্টার করা যায় এবং গোপন ফিল্ড `redact` করা যায়', textEn: 'Entries are easy to query/filter and support secret redaction', isCorrect: true },
          { textBn: 'এটি স্বয়ংক্রিয়ভাবে SQL কুয়েরি অপটিমাইজ করে', textEn: 'It automatically optimizes SQL queries', isCorrect: false },
          { textBn: 'এটি HTTPS সার্টিফিকেট বানিয়ে দেয়', textEn: 'It issues TLS certificates', isCorrect: false },
          { textBn: 'এটি টেস্ট ফাইল চালায়', textEn: 'It executes unit tests automatically', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Chrome DevTools দিয়ে Node.js কোডে ব্রেকপয়েন্ট বসিয়ে ডিবাগ করতে কোন ফ্ল্যাগটি ব্যবহার করা হয়?',
        questionEn: 'Which CLI flag opens Node.js for remote breakpoint debugging in Chrome DevTools?',
        explanationBn: '`node --inspect app.js` চালালে `chrome://inspect` থেকে সরাসরি লাইভ ব্রেকপয়েন্ট দিয়ে কোড ডিবাগ করা যায়।',
        explanationEn: '`node --inspect` exposes the V8 inspector protocol so `chrome://inspect` can attach breakpoints.',
        options: [
          { textBn: '`--inspect`', textEn: '`--inspect`', isCorrect: true },
          { textBn: '`--strict`', textEn: '`--strict`', isCorrect: false },
          { textBn: '`--env-file`', textEn: '`--env-file`', isCorrect: false },
          { textBn: '`--silent`', textEn: '`--silent`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'testing-node',
    groupKey: 'node-production',
    sortOrder: 27,
    titleBn: 'Testing with `node:test`',
    titleEn: 'Testing with `node:test`',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `আগে টেস্টিংয়ের জন্য Jest বা Mocha ইনস্টল করতে হতো — কিন্তু আধুনিক **Node.js 22**-এ বিল্ট-ইন **\`node:test\`** এবং **\`node:assert/strict\`** আছে! কোনো বাড়তি প্যাকেজ ছাড়াই ইউনিট ও API টেস্ট লেখা যায়।

## প্রথম ইউনিট টেস্ট

\`\`\`text
// tests/notes.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { createNote } from '../src/notes-service.js'

test('createNote trims title and defaults done=false', () => {
  const note = createNote('  Learn node:test  ')
  assert.equal(note.title, 'Learn node:test')
  assert.equal(note.done, false)
})

test('createNote throws on empty title', () => {
  assert.throws(() => createNote('   '), /Title required/)
})
\`\`\`

## টার্মিনালে টেস্ট চালানো

\`\`\`text
// সব *.test.js ফাইল খুঁজে চালাও
node --test
\`\`\`

[[tip]]
\`node:assert/strict\` ব্যবহার করলে \`==\` এর বদলে কড়া \`===\` (\`Object.is\`) তুলনা হয় — ফলে \`"1"\` আর \`1\`-এর মতো লুকানো বাগ সহজে ধরা পড়ে।
[[/tip]]

## TryIt: মিনি টেস্ট রানার সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; margin-bottom: 10px; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; white-space: pre-wrap; line-height: 1.5; }
</style>

<button onclick="runTests()">Run node --test</button>
<pre id="out">Click Run node --test</pre>

<script>
  function createNote(raw) {
    const title = raw.trim();
    if (!title) throw new Error('Title required');
    return { title, done: false };
  }
  function runTests() {
    const lines = [];
    let pass = 0, fail = 0;
    const cases = [
      ['trims title and sets done=false', () => {
        const n = createNote('  Hi  ');
        if (n.title !== 'Hi' || n.done !== false) throw new Error('Mismatch');
      }],
      ['throws on whitespace title', () => {
        let threw = false;
        try { createNote('   '); } catch { threw = true; }
        if (!threw) throw new Error('Did not throw');
      }],
    ];
    for (const [name, fn] of cases) {
      try { fn(); pass++; lines.push('ok - ' + name); }
      catch (e) { fail++; lines.push('not ok - ' + name + ' (' + e.message + ')'); }
    }
    lines.push('\\n# tests ' + cases.length + ' | pass ' + pass + ' | fail ' + fail);
    document.getElementById('out').textContent = lines.join('\\n');
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Modern **Node.js 22** ships with its own fast test runner (**\`node:test\`**) and strict assertion library (**\`node:assert/strict\`**)—so you can write reliable unit and API tests without installing extra packages.

## Writing a Unit Test

\`\`\`text
// tests/notes.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { createNote } from '../src/notes-service.js'

test('createNote trims title and defaults done=false', () => {
  const note = createNote('  Learn node:test  ')
  assert.equal(note.title, 'Learn node:test')
  assert.equal(note.done, false)
})

test('createNote throws on empty title', () => {
  assert.throws(() => createNote('   '), /Title required/)
})
\`\`\`

## Running Tests

\`\`\`text
// Auto-discovers and executes *.test.js files
node --test
\`\`\`

[[tip]]
Always import \`node:assert/strict\` instead of legacy \`node:assert\` so \`equal()\` checks strict equality (\`Object.is\`) and catches type-coercion bugs like \`'1'\` vs \`1\`.
[[/tip]]

## Try It: Mini Test Runner

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; margin-bottom: 10px; }
  pre { margin: 0; padding: 9px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; white-space: pre-wrap; line-height: 1.5; }
</style>

<button onclick="runTests()">Run node --test</button>
<pre id="out">Click Run node --test</pre>

<script>
  function createNote(raw) {
    const title = raw.trim();
    if (!title) throw new Error('Title required');
    return { title, done: false };
  }
  function runTests() {
    const lines = [];
    let pass = 0, fail = 0;
    const cases = [
      ['trims title and sets done=false', () => {
        const n = createNote('  Hi  ');
        if (n.title !== 'Hi' || n.done !== false) throw new Error('Mismatch');
      }],
      ['throws on whitespace title', () => {
        let threw = false;
        try { createNote('   '); } catch { threw = true; }
        if (!threw) throw new Error('Did not throw');
      }],
    ];
    for (const [name, fn] of cases) {
      try { fn(); pass++; lines.push('ok - ' + name); }
      catch (e) { fail++; lines.push('not ok - ' + name + ' (' + e.message + ')'); }
    }
    lines.push('\\n# tests ' + cases.length + ' | pass ' + pass + ' | fail ' + fail);
    document.getElementById('out').textContent = lines.join('\\n');
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো বাড়তি প্যাকেজ ইনস্টল না করেই Node.js-এ বিল্ট-ইন টেস্ট রানার চালু করার কমান্ড কোনটি?',
        questionEn: 'Which built-in command executes Node.js test files without installing third-party runners?',
        explanationBn: '`node --test` সরাসরি Node.js-এর বিল্ট-ইন টেস্ট রানার চালু করে এবং টেস্ট ফাইলগুলো রান করে।',
        explanationEn: '`node --test` launches the built-in test runner and executes discovered test files.',
        options: [
          { textBn: '`node --test`', textEn: '`node --test`', isCorrect: true },
          { textBn: '`node --run-jest`', textEn: '`node --run-jest`', isCorrect: false },
          { textBn: '`node --mocha`', textEn: '`node --mocha`', isCorrect: false },
          { textBn: '`node --verify`', textEn: '`node --verify`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`node:assert/strict` ব্যবহার করার মূল সুবিধা কী?',
        questionEn: 'Why prefer `node:assert/strict` over the non-strict `node:assert` module?',
        explanationBn: '`assert/strict`-এ `assert.equal()` কড়া সমতা (`Object.is`) চেক করে, ফলে `1` এবং `"1"` এক মনে করে ভুল পাস দেয় না।',
        explanationEn: 'In strict mode, `assert.equal()` uses strict equality so subtle type mismatches like `1` vs `"1"` fail immediately.',
        options: [
          { textBn: '`equal()` কড়া সমতা (`===`/`Object.is`) যাচাই করে', textEn: '`equal()` checks strict equality instead of loose coercion', isCorrect: true },
          { textBn: 'এটি HTML স্ন্যাপশট তৈরি করে', textEn: 'It generates HTML snapshots automatically', isCorrect: false },
          { textBn: 'এটি HTTP পোর্ট খুলে দেয়', textEn: 'It opens an HTTP server port', isCorrect: false },
          { textBn: 'এটি সব এরর ইগনোর করে', textEn: 'It ignores assertion errors', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'database-basics',
    groupKey: 'node-production',
    sortOrder: 28,
    titleBn: 'Connecting to PostgreSQL / Prisma',
    titleEn: 'Connecting to PostgreSQL / Prisma',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ইন-মেমোরি \`Map\` দিয়ে সার্ভার রিস্টার্ট করলেই সব নোট হারিয়ে যায়! স্থায়ীভাবে ডেটা রাখতে Express API-কে **PostgreSQL** ডাটাবেসের সাথে যুক্ত করতে হয় — আর **Prisma ORM** দিয়ে সেই কাজটি পরিষ্কার ও টাইপ-সেফভাবে করা যায়।

## \`prisma/schema.prisma\` মডেল

\`\`\`text
model Note {
  id        String   @id @default(cuid())
  title     String
  done      Boolean  @default(false)
  createdAt DateTime @default(now())
}
\`\`\`

## একটি শেয়ারড Prisma Client ও Express রাউট

\`\`\`text
// src/db.js — পুরো অ্যাপে একবারই তৈরি করো!
import { PrismaClient } from '@prisma/client'
export const prisma = new PrismaClient()
\`\`\`

\`\`\`text
// src/routes/notes.js
notesRouter.get('/', async (req, res) => {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: 'desc' },
  })
  res.json(notes)
})

notesRouter.post('/', async (req, res) => {
  const note = await prisma.note.create({
    data: { title: req.body.title },
  })
  res.status(201).json(note)
})
\`\`\`

[[important]]
\`DATABASE_URL\` অবশ্যই \`.env\` ফাইলে রাখবে এবং কখনো Git-এ কমিট করবে না। পাশাপাশি SQL লিখতে হলে সবসময় parameterized query ব্যবহার করবে — স্ট্রিং যোগ করে SQL লিখলে SQL Injection হতে পারে।
[[/important]]

## TryIt: Map vs PostgreSQL Persistence তুলনা

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
  .card { background: #020617; border: 1px solid #1e293b; border-radius: 6px; padding: 8px; }
  .lbl { color: #94a3b8; margin-bottom: 4px; }
</style>

<button onclick="add()">Save Note</button>
<button class="alt" onclick="restart()">Restart Server</button>
<div class="grid">
  <div class="card"><div class="lbl">In-Memory Map</div><div id="mem">0 notes</div></div>
  <div class="card"><div class="lbl">PostgreSQL (Prisma)</div><div id="pg">0 notes</div></div>
</div>

<script>
  let mem = 0, pg = 0;
  function draw(msg) {
    document.getElementById('mem').textContent = mem + ' notes' + (msg ? ' (wiped!)' : '');
    document.getElementById('pg').textContent = pg + ' notes' + (msg ? ' (persisted!)' : '');
  }
  function add() { mem++; pg++; draw(false); }
  function restart() { mem = 0; draw(true); }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `An in-memory \`Map\` vanishes the moment your server restarts. To keep user data safely across deploys and crashes, connect Express to **PostgreSQL**—**Prisma ORM** gives you declarative models, migrations, and parameterized queries out of the box.

## Defining a Model in \`prisma/schema.prisma\`

\`\`\`text
model Note {
  id        String   @id @default(cuid())
  title     String
  done      Boolean  @default(false)
  createdAt DateTime @default(now())
}
\`\`\`

## Sharing One Prisma Client Across Routes

\`\`\`text
// src/db.js — instantiate once and reuse
import { PrismaClient } from '@prisma/client'
export const prisma = new PrismaClient()
\`\`\`

\`\`\`text
// src/routes/notes.js
notesRouter.get('/', async (req, res) => {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: 'desc' },
  })
  res.json(notes)
})

notesRouter.post('/', async (req, res) => {
  const note = await prisma.note.create({
    data: { title: req.body.title },
  })
  res.status(201).json(note)
})
\`\`\`

[[important]]
Store \`DATABASE_URL\` inside environment variables (never in Git). When writing raw SQL instead of ORM helpers, always pass parameterized placeholders so user input can never trigger SQL injection.
[[/important]]

## Try It: In-Memory Map vs PostgreSQL Persistence

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  button.alt { background: #334155; color: #e2e8f0; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
  .card { background: #020617; border: 1px solid #1e293b; border-radius: 6px; padding: 8px; }
  .lbl { color: #94a3b8; margin-bottom: 4px; }
</style>

<button onclick="add()">Save Note</button>
<button class="alt" onclick="restart()">Restart Server</button>
<div class="grid">
  <div class="card"><div class="lbl">In-Memory Map</div><div id="mem">0 notes</div></div>
  <div class="card"><div class="lbl">PostgreSQL (Prisma)</div><div id="pg">0 notes</div></div>
</div>

<script>
  let mem = 0, pg = 0;
  function draw(msg) {
    document.getElementById('mem').textContent = mem + ' notes' + (msg ? ' (wiped!)' : '');
    document.getElementById('pg').textContent = pg + ' notes' + (msg ? ' (persisted!)' : '');
  }
  function add() { mem++; pg++; draw(false); }
  function restart() { mem = 0; draw(true); }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'প্রতিটি Express রিকোয়েস্টের ভেতরে `new PrismaClient()` না করে একটি শেয়ারড ইনস্ট্যান্স ব্যবহার করা উচিত কেন?',
        questionEn: 'Why should your Express app share a single `PrismaClient` instance instead of creating one per request?',
        explanationBn: 'প্রতিবার নতুন ইনস্ট্যান্স বানালে ডাটাবেস connection pool দ্রুত ভরে যায় এবং সার্ভার স্লো বা ক্র্যাশ করতে পারে।',
        explanationEn: 'Creating a new client per request exhausts database connection pools quickly.',
        options: [
          { textBn: 'বারবার নতুন ইনস্ট্যান্স বানালে ডাটাবেস connection pool শেষ হয়ে যেতে পারে', textEn: 'Creating a client per request exhausts database connection pools', isCorrect: true },
          { textBn: 'এটি JSON ফরম্যাট বন্ধ করে দেয়', textEn: 'It disables JSON formatting', isCorrect: false },
          { textBn: 'এটি ESM ইমপোর্টের বিরোধী', textEn: 'It breaks ES Module imports', isCorrect: false },
          { textBn: 'PostgreSQL কেবল ১টি টেবিল সমর্থন করে', textEn: 'PostgreSQL supports only one table', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'SQL Injection ঠেকানোর সবচেয়ে নির্ভরযোগ্য উপায় কোনটি?',
        questionEn: 'What is the most reliable defense against SQL injection when querying PostgreSQL?',
        explanationBn: 'ORM বা parameterized queries ব্যবহার করলে ইউজার ইনপুট ডেটা হিসেবেই প্রক্রিয়া হয়, SQL কোড হিসেবে চলে না।',
        explanationEn: 'Parameterized queries (and ORMs like Prisma) keep user values separated from executable SQL syntax.',
        options: [
          { textBn: 'Parameterized queries অথবা ORM (যেমন Prisma) ব্যবহার করা', textEn: 'Using parameterized queries or an ORM like Prisma', isCorrect: true },
          { textBn: 'স্ট্রিং টেমপ্লেট দিয়ে SQL জোড়া লাগানো', textEn: 'Concatenating user input into SQL template strings', isCorrect: false },
          { textBn: 'সব `POST` রাউট বন্ধ করে দেওয়া', textEn: 'Disabling all `POST` endpoints', isCorrect: false },
          { textBn: 'পোর্ট ৩০০০ পরিবর্তন করা', textEn: 'Changing the server port from 3000', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'deploy-best-practices',
    groupKey: 'node-production',
    sortOrder: 29,
    titleBn: 'Production & Deployment Checklist',
    titleEn: 'Production & Deployment Checklist',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `লোকাল মেশিনে কাজ করলেই প্রজেক্ট ডিপ্লয়ের জন্য প্রস্তুত নয়! প্রোডাকশনে তোলার আগে পোর্ট কনফিগ, \`/health\` এন্ডপয়েন্ট এবং **Graceful Shutdown** (\`SIGTERM\`) সেট করা খুব জরুরি, যাতে নতুন ডিপ্লয়ের সময় চলমান রিকোয়েস্টগুলো মাঝপথে কেটে না যায়।

## Graceful Shutdown ও Health Check

\`\`\`text
// src/server.js
import { app } from './app.js'
import { prisma } from './db.js'

const port = Number(process.env.PORT ?? 3000)

app.get('/api/health', (req, res) => {
  res.json({ ok: true, uptime: Math.round(process.uptime()) })
})

const server = app.listen(port, () => {
  console.log(\`Server listening on :\${port}\`)
})

function shutdown(signal) {
  console.log(\`\${signal} received, closing server...\`)
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))
\`\`\`

## \`NODE_ENV=production\` ও \`package.json\`

\`\`\`text
{
  "engines": { "node": ">=22.0.0" },
  "scripts": {
    "start": "node src/server.js",
    "test": "node --test"
  }
}
\`\`\`

[[tip]]
ক্লাউড প্ল্যাটফর্মগুলো (Railway, Render, Fly.io, Cloud Run) নতুন ভার্সন ডিপ্লয় করার আগে পুরোনো কন্টেইনারে \`SIGTERM\` পাঠায় — ` +
      `\`server.close()\` চলমান রিকোয়েস্ট শেষ করে নিরাপদে ডাটাবেস কানেকশন বন্ধ করে।
[[/tip]]

## TryIt: প্রোডাকশন রেডিনেস চেকলিস্ট

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  label { display: flex; align-items: center; gap: 8px; margin: 6px 0; cursor: pointer; }
  #score { margin-top: 10px; padding: 8px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>

<label><input type="checkbox" onchange="upd()" /> Reads process.env.PORT (no hardcoded port)</label>
<label><input type="checkbox" onchange="upd()" /> Exposes GET /api/health endpoint</label>
<label><input type="checkbox" onchange="upd()" /> Handles SIGTERM graceful shutdown</label>
<label><input type="checkbox" onchange="upd()" /> Secrets stored in env vars (not Git)</label>
<label><input type="checkbox" onchange="upd()" /> helmet() + CORS allowlist + rateLimit active</label>
<div id="score">Readiness: 0 / 5</div>

<script>
  function upd() {
    const boxes = [...document.querySelectorAll('input[type="checkbox"]')];
    const done = boxes.filter((b) => b.checked).length;
    const el = document.getElementById('score');
    el.style.color = done === 5 ? '#84cc16' : '#fcd34d';
    el.textContent = 'Readiness: ' + done + ' / 5' + (done === 5 ? ' — Ready to deploy!' : '');
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Shipping a Node.js API means more than uploading code. Hosting platforms inject dynamic ports via \`PORT\`, probe health endpoints to route traffic, and emit **\`SIGTERM\`** before stopping old containers—so handling **graceful shutdown** keeps in-flight requests from dropping mid-response.

## Health Check & Graceful Shutdown

\`\`\`text
// src/server.js
import { app } from './app.js'
import { prisma } from './db.js'

const port = Number(process.env.PORT ?? 3000)

app.get('/api/health', (req, res) => {
  res.json({ ok: true, uptime: Math.round(process.uptime()) })
})

const server = app.listen(port, () => {
  console.log(\`Server listening on :\${port}\`)
})

function shutdown(signal) {
  console.log(\`\${signal} received, closing server...\`)
  server.close(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))
\`\`\`

## Pinning Node Version & Scripts

\`\`\`text
{
  "engines": { "node": ">=22.0.0" },
  "scripts": {
    "start": "node src/server.js",
    "test": "node --test"
  }
}
\`\`\`

[[tip]]
Cloud hosts send \`SIGTERM\` right before replacing an instance. Calling \`server.close()\` stops accepting new traffic while finishing current requests and disconnecting Prisma cleanly.
[[/tip]]

## Try It: Production Readiness Checklist

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  label { display: flex; align-items: center; gap: 8px; margin: 6px 0; cursor: pointer; }
  #score { margin-top: 10px; padding: 8px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; }
</style>

<label><input type="checkbox" onchange="upd()" /> Reads process.env.PORT (no hardcoded port)</label>
<label><input type="checkbox" onchange="upd()" /> Exposes GET /api/health endpoint</label>
<label><input type="checkbox" onchange="upd()" /> Handles SIGTERM graceful shutdown</label>
<label><input type="checkbox" onchange="upd()" /> Secrets stored in env vars (not Git)</label>
<label><input type="checkbox" onchange="upd()" /> helmet() + CORS allowlist + rateLimit active</label>
<div id="score">Readiness: 0 / 5</div>

<script>
  function upd() {
    const boxes = [...document.querySelectorAll('input[type="checkbox"]')];
    const done = boxes.filter((b) => b.checked).length;
    const el = document.getElementById('score');
    el.style.color = done === 5 ? '#84cc16' : '#fcd34d';
    el.textContent = 'Readiness: ' + done + ' / 5' + (done === 5 ? ' — Ready to deploy!' : '');
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ডিপ্লয়ের সময় ক্লাউড প্ল্যাটফর্ম পুরোনো সার্ভার বন্ধ করতে `SIGTERM` পাঠালে `server.close()` কী করে?',
        questionEn: 'What does `server.close()` do when handling a `SIGTERM` signal during deployment?',
        explanationBn: '`server.close()` নতুন রিকোয়েস্ট নেওয়া বন্ধ করে, তবে চলমান রিকোয়েস্টগুলো শেষ করে তারপর নিরাপদে প্রসেস ও ডাটাবেস কানেকশন বন্ধ করে।',
        explanationEn: 'It stops accepting new connections, waits for active requests to finish, and lets you close database clients cleanly.',
        options: [
          { textBn: 'নতুন রিকোয়েস্ট বন্ধ করে চলমানগুলো শেষ হওয়ার সুযোগ দেয়', textEn: 'Stops new requests and waits for in-flight requests to finish', isCorrect: true },
          { textBn: 'সব ডাটাবেস রেকর্ড মুছে দেয়', textEn: 'Wipes all database records immediately', isCorrect: false },
          { textBn: 'তাত্ক্ষণিক `process.exit(1)` করে', textEn: 'Force-crashes the process with exit code 1', isCorrect: false },
          { textBn: 'পোর্ট ৩০০০-এ আবার রিস্টার্ট করে', textEn: 'Restarts Express on port 3000 forever', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রোডাকশন সার্ভারে `app.listen(process.env.PORT ?? 3000)` লেখা কেন জরুরি?',
        questionEn: 'Why should your server read `process.env.PORT` instead of hardcoding `3000`?',
        explanationBn: 'হোস্টিং প্ল্যাটফর্মগুলো রানটাইমে নিজেদের নির্ধারিত পোর্ট `PORT` env ভেরিয়েবলের মাধ্যমে পাঠায়।',
        explanationEn: 'Hosting providers assign listening ports dynamically through the `PORT` environment variable.',
        options: [
          { textBn: 'হোস্টিং প্ল্যাটফর্ম ডাইনামিক পোর্ট `PORT` env ভেরিয়েবলে পাঠায়', textEn: 'Cloud hosts assign dynamic ports via the `PORT` env variable', isCorrect: true },
          { textBn: 'পোর্ট ৩০০০ HTTPS সমর্থন করে না', textEn: 'Port 3000 blocks HTTPS connections', isCorrect: false },
          { textBn: 'Node.js 22 হার্ডকোডেড পোর্টে চলে না', textEn: 'Node.js 22 forbids hardcoded port numbers', isCorrect: false },
          { textBn: 'এটি Zod ভ্যালিডেশন চালু করে', textEn: 'It enables Zod validation automatically', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'notes-api-project',
    groupKey: 'node-production',
    sortOrder: 30,
    isSinglePage: true,
    titleBn: 'REST Notes API Project',
    titleEn: 'REST Notes API Project',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অভিনন্দন! এই ফাইনাল প্রজেক্টে তুমি পুরো কোর্সের সব মূল দক্ষতা — **Express 5**, **Zod ভ্যালিডেশন**, **Helmet/CORS/Rate Limit**, **JSON CRUD রাউট** আর **Global Error Middleware** — একসাথে জুড়ে একটি পূর্ণাঙ্গ **REST Notes API** বানাবে।

## প্রজেক্টের এন্ডপয়েন্ট ও আর্কিটেকচার

- \`GET /api/health\` → সার্ভার হেলথ স্ট্যাটাস
- \`GET /api/notes?q=keyword\` → নোট তালিকা ও সার্চ ফিল্টার
- \`POST /api/notes\` → Zod দিয়ে ভ্যালিডেট করে নতুন নোট তৈরি (\`201 Created\`)
- \`PATCH /api/notes/:id\` → আংশিক আপডেট বা \`done\` টগল (\`200 OK\`)
- \`DELETE /api/notes/:id\` → নোট ডিলিট (\`204 No Content\`)

## TryIt: ইন্টারঅ্যাক্টিভ Notes REST API টেস্টার

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .bar { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  input { flex: 1; min-width: 120px; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  button.sec { background: #334155; color: #e2e8f0; }
  button.del { background: #ef4444; color: #fff; padding: 2px 6px; }
  ul { list-style: none; padding: 0; margin: 0 0 8px; }
  li { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 6px 8px; background: #1e293b; border-radius: 6px; margin-bottom: 4px; }
  .done { text-decoration: line-through; color: #94a3b8; }
  pre { margin: 0; padding: 8px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; white-space: pre-wrap; max-height: 120px; overflow: auto; }
</style>

<div class="bar">
  <input id="newTitle" placeholder="Note title (min 2 chars)" />
  <button onclick="createNote()">POST</button>
  <input id="q" placeholder="Search ?q=" oninput="render()" />
  <button class="sec" onclick="health()">/health</button>
</div>
<ul id="list"></ul>
<pre id="out">GET /api/notes → 200 OK</pre>

<script>
  let seq = 3;
  let notes = [
    { id: '1', title: 'Learn Express 5 routing', done: true },
    { id: '2', title: 'Validate bodies with Zod', done: false },
  ];
  const out = document.getElementById('out');

  function render(status) {
    const q = document.getElementById('q').value.trim().toLowerCase();
    const visible = q ? notes.filter((n) => n.title.toLowerCase().includes(q)) : notes;
    document.getElementById('list').innerHTML = visible.map((n) =>
      '<li><span class="' + (n.done ? 'done' : '') + '">[' + n.id + '] ' + n.title + '</span>' +
      '<span><button class="sec" style="padding:2px 6px" onclick="toggle(\\'' + n.id + '\\')">PATCH</button> ' +
      '<button class="del" onclick="removeNote(\\'' + n.id + '\\')">DEL</button></span></li>'
    ).join('');
    if (status) out.textContent = status + '\\n' + JSON.stringify(visible, null, 2);
  }

  function createNote() {
    const inp = document.getElementById('newTitle');
    const title = inp.value.trim();
    if (title.length < 2) {
      out.style.color = '#fca5a5';
      out.textContent = '400 Bad Request → { "error": "Title must be at least 2 characters" }';
      return;
    }
    const created = { id: String(seq++), title, done: false };
    notes.unshift(created);
    inp.value = '';
    out.style.color = '#86efac';
    render('POST /api/notes → 201 Created');
  }

  function toggle(id) {
    const n = notes.find((x) => x.id === id);
    if (!n) return;
    n.done = !n.done;
    out.style.color = '#86efac';
    render('PATCH /api/notes/' + id + ' → 200 OK');
  }

  function removeNote(id) {
    notes = notes.filter((x) => x.id !== id);
    out.style.color = '#86efac';
    render('DELETE /api/notes/' + id + ' → 204 No Content');
  }

  function health() {
    out.style.color = '#86efac';
    out.textContent = 'GET /api/health → 200 OK\\n{ "ok": true, "notesCount": ' + notes.length + ' }';
  }

  render('GET /api/notes → 200 OK');
</script>
\`\`\`

## পূর্ণাঙ্গ Express 5 সমাধান

[[solution]]
\`\`\`text
// src/server.js
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { randomUUID } from 'node:crypto'
import { z } from 'zod'

const app = express()
app.use(helmet())
app.use(cors({ origin: (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000').split(',') }))
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 120 }))
app.use(express.json({ limit: '100kb' }))

const noteSchema = z.object({ title: z.string().trim().min(2).max(120) })
const patchSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  done: z.boolean().optional(),
})

const notes = new Map()

app.get('/api/health', (req, res) => {
  res.json({ ok: true, count: notes.size })
})

app.get('/api/notes', (req, res) => {
  const q = String(req.query.q ?? '').trim().toLowerCase()
  const items = [...notes.values()]
  res.json(q ? items.filter((n) => n.title.toLowerCase().includes(q)) : items)
})

app.post('/api/notes', (req, res) => {
  const parsed = noteSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten().fieldErrors })
  const note = { id: randomUUID(), title: parsed.data.title, done: false }
  notes.set(note.id, note)
  res.status(201).json(note)
})

app.patch('/api/notes/:id', (req, res) => {
  const note = notes.get(req.params.id)
  if (!note) return res.status(404).json({ error: 'Note not found' })
  const parsed = patchSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten().fieldErrors })
  Object.assign(note, parsed.data)
  res.json(note)
})

app.delete('/api/notes/:id', (req, res) => {
  if (!notes.delete(req.params.id)) return res.status(404).json({ error: 'Note not found' })
  res.status(204).end()
})

app.use((req, res) => res.status(404).json({ error: 'Route not found' }))

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)
  console.error(err)
  res.status(err.statusCode ?? 500).json({ error: 'Internal server error' })
})

const port = Number(process.env.PORT ?? 3000)
const server = app.listen(port, () => console.log(\`Notes API ready on :\${port}\`))
process.on('SIGTERM', () => server.close(() => process.exit(0)))
\`\`\`
[[/solution]]

[[tip]]
পরবর্তী ধাপ: এই প্রজেক্টের \`Map\` অংশটুকু Lesson 28-এর **Prisma + PostgreSQL** দিয়ে বদলে ফেলো এবং \`node --test\` দিয়ে প্রতিটি এন্ডপয়েন্টের ইন্টিগ্রেশন টেস্ট লেখো!
[[/tip]]

## সমাপনী কুইজ

[[quiz]]`,
    contentEn: `You made it to the capstone! Here you combine every major building block from the course—**Express 5**, **Zod validation**, **Helmet / CORS / rate limiting**, **RESTful CRUD routes**, **graceful shutdown**, and a **global error handler**—into one runnable **REST Notes API**.

## Endpoint Architecture

- \`GET /api/health\` → service health probe
- \`GET /api/notes?q=keyword\` → list and filter notes
- \`POST /api/notes\` → validate with Zod and create (\`201 Created\`)
- \`PATCH /api/notes/:id\` → partial update or toggle \`done\` (\`200 OK\`)
- \`DELETE /api/notes/:id\` → delete record (\`204 No Content\`)

## Try It: Interactive Notes REST API Tester

\`\`\`html
<style>
  body { margin: 0; padding: 14px; background: #0f172a; font-family: monospace; color: #f8fafc; font-size: 12px; }
  .bar { display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap; }
  input { flex: 1; min-width: 120px; background: #1e293b; border: 1px solid #334155; color: #f8fafc; border-radius: 6px; padding: 6px 8px; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  button.sec { background: #334155; color: #e2e8f0; }
  button.del { background: #ef4444; color: #fff; padding: 2px 6px; }
  ul { list-style: none; padding: 0; margin: 0 0 8px; }
  li { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 6px 8px; background: #1e293b; border-radius: 6px; margin-bottom: 4px; }
  .done { text-decoration: line-through; color: #94a3b8; }
  pre { margin: 0; padding: 8px; background: #020617; border: 1px solid #1e293b; border-radius: 6px; color: #86efac; white-space: pre-wrap; max-height: 120px; overflow: auto; }
</style>

<div class="bar">
  <input id="newTitle" placeholder="Note title (min 2 chars)" />
  <button onclick="createNote()">POST</button>
  <input id="q" placeholder="Search ?q=" oninput="render()" />
  <button class="sec" onclick="health()">/health</button>
</div>
<ul id="list"></ul>
<pre id="out">GET /api/notes → 200 OK</pre>

<script>
  let seq = 3;
  let notes = [
    { id: '1', title: 'Learn Express 5 routing', done: true },
    { id: '2', title: 'Validate bodies with Zod', done: false },
  ];
  const out = document.getElementById('out');

  function render(status) {
    const q = document.getElementById('q').value.trim().toLowerCase();
    const visible = q ? notes.filter((n) => n.title.toLowerCase().includes(q)) : notes;
    document.getElementById('list').innerHTML = visible.map((n) =>
      '<li><span class="' + (n.done ? 'done' : '') + '">[' + n.id + '] ' + n.title + '</span>' +
      '<span><button class="sec" style="padding:2px 6px" onclick="toggle(\\'' + n.id + '\\')">PATCH</button> ' +
      '<button class="del" onclick="removeNote(\\'' + n.id + '\\')">DEL</button></span></li>'
    ).join('');
    if (status) out.textContent = status + '\\n' + JSON.stringify(visible, null, 2);
  }

  function createNote() {
    const inp = document.getElementById('newTitle');
    const title = inp.value.trim();
    if (title.length < 2) {
      out.style.color = '#fca5a5';
      out.textContent = '400 Bad Request → { "error": "Title must be at least 2 characters" }';
      return;
    }
    const created = { id: String(seq++), title, done: false };
    notes.unshift(created);
    inp.value = '';
    out.style.color = '#86efac';
    render('POST /api/notes → 201 Created');
  }

  function toggle(id) {
    const n = notes.find((x) => x.id === id);
    if (!n) return;
    n.done = !n.done;
    out.style.color = '#86efac';
    render('PATCH /api/notes/' + id + ' → 200 OK');
  }

  function removeNote(id) {
    notes = notes.filter((x) => x.id !== id);
    out.style.color = '#86efac';
    render('DELETE /api/notes/' + id + ' → 204 No Content');
  }

  function health() {
    out.style.color = '#86efac';
    out.textContent = 'GET /api/health → 200 OK\\n{ "ok": true, "notesCount": ' + notes.length + ' }';
  }

  render('GET /api/notes → 200 OK');
</script>
\`\`\`

## Complete Express 5 Solution

[[solution]]
\`\`\`text
// src/server.js
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { randomUUID } from 'node:crypto'
import { z } from 'zod'

const app = express()
app.use(helmet())
app.use(cors({ origin: (process.env.ALLOWED_ORIGINS ?? 'http://localhost:3000').split(',') }))
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 120 }))
app.use(express.json({ limit: '100kb' }))

const noteSchema = z.object({ title: z.string().trim().min(2).max(120) })
const patchSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  done: z.boolean().optional(),
})

const notes = new Map()

app.get('/api/health', (req, res) => {
  res.json({ ok: true, count: notes.size })
})

app.get('/api/notes', (req, res) => {
  const q = String(req.query.q ?? '').trim().toLowerCase()
  const items = [...notes.values()]
  res.json(q ? items.filter((n) => n.title.toLowerCase().includes(q)) : items)
})

app.post('/api/notes', (req, res) => {
  const parsed = noteSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten().fieldErrors })
  const note = { id: randomUUID(), title: parsed.data.title, done: false }
  notes.set(note.id, note)
  res.status(201).json(note)
})

app.patch('/api/notes/:id', (req, res) => {
  const note = notes.get(req.params.id)
  if (!note) return res.status(404).json({ error: 'Note not found' })
  const parsed = patchSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten().fieldErrors })
  Object.assign(note, parsed.data)
  res.json(note)
})

app.delete('/api/notes/:id', (req, res) => {
  if (!notes.delete(req.params.id)) return res.status(404).json({ error: 'Note not found' })
  res.status(204).end()
})

app.use((req, res) => res.status(404).json({ error: 'Route not found' }))

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)
  console.error(err)
  res.status(err.statusCode ?? 500).json({ error: 'Internal server error' })
})

const port = Number(process.env.PORT ?? 3000)
const server = app.listen(port, () => console.log(\`Notes API ready on :\${port}\`))
process.on('SIGTERM', () => server.close(() => process.exit(0)))
\`\`\`
[[/solution]]

[[tip]]
Next challenge: swap the in-memory \`Map\` for the **Prisma + PostgreSQL** client from Lesson 28 and cover every endpoint with \`node --test\` integration checks!
[[/tip]]

## Final Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ফাইনাল Notes API-তে অজানা পাথের (`404`) মিডলওয়্যার এবং ৪-আর্গুমেন্টের এরর হ্যান্ডলার কোথায় বসাতে হয়?',
        questionEn: 'Where must the `404` catch-all and 4-argument error middleware be registered in the Notes API?',
        explanationBn: 'সব রাউট রেজিস্টার করার একদম শেষে — প্রথমে `404` মিডলওয়্যার, তারপর সবার শেষে ৪-আর্গুমেন্টের `(err, req, res, next)`।',
        explanationEn: 'Register both after every route: the `404` handler first, followed by the 4-argument error middleware last.',
        options: [
          { textBn: 'সব রাউটের শেষে: আগে `404`, সবার শেষে `(err, req, res, next)`', textEn: 'After all routes: `404` first, then `(err, req, res, next)` last', isCorrect: true },
          { textBn: '`express.json()` এর আগে', textEn: 'Before `express.json()`', isCorrect: false },
          { textBn: '`GET /api/notes` এর ভেতরে', textEn: 'Inside `GET /api/notes`', isCorrect: false },
          { textBn: '`app.listen()` এর পরে', textEn: 'After `app.listen()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফাইনাল প্রজেক্টে `PATCH /api/notes/:id` করার সময় `patchSchema` এর সব ফিল্ড `.optional()` রাখা হয় কেন?',
        questionEn: 'Why are fields inside `patchSchema` marked `.optional()` for `PATCH /api/notes/:id`?',
        explanationBn: '`PATCH` হলো আংশিক আপডেট — ক্লায়েন্ট শুধু `done: true` অথবা শুধু `title` বদলাতে চাইতে পারে।',
        explanationEn: '`PATCH` supports partial updates, so callers may send only `done` or only `title`.',
        options: [
          { textBn: 'ক্লায়েন্ট যেন শুধু `done` বা শুধু `title` আংশিকভাবে আপডেট করতে পারে', textEn: 'So clients can update only `done` or only `title` independently', isCorrect: true },
          { textBn: 'যাতে `PATCH` রিকোয়েস্টে সব ডেটা মুছে যায়', textEn: 'So `PATCH` wipes omitted columns to null', isCorrect: false },
          { textBn: 'Zod কেবল `.optional()` সমর্থন করে', textEn: 'Because Zod only supports optional fields', isCorrect: false },
          { textBn: 'যাতে `204` স্ট্যাটাস ফেরত আসে', textEn: 'To force a `204` status code', isCorrect: false },
        ],
      },
    ],
  },
]
