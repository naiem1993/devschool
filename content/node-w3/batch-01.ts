import type { NodeChapterDef } from './types'

export const NODE_BATCH_01: NodeChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'node-basics',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'Node.js Home',
    titleEn: 'Node.js Home',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `এতদিন JavaScript শুধু ব্রাউজারের ভেতর বাটন ক্লিক আর DOM বদলাতে কাজ করেছে। **Node.js** সেই একই JavaScript-কে ব্রাউজারের বাইরে বের করে নিয়ে আসে — যাতে তুমি ফাইল পড়তে পারো, সার্ভার বানাতে পারো, ডাটাবেসের সাথে কথা বলতে পারো, আর নিজের সম্পূর্ণ **REST API** দাঁড় করাতে পারো!

## এই কোর্সে তুমি কী কী শিখবে

- **ধাপ ১ — ফান্ডামেন্টালস:** Event Loop, আধুনিক ES Modules, npm ও \`package.json\`।
- **ধাপ ২ — কোর মডিউল ও HTTP:** \`node:fs/promises\`, \`path\`, Streams, \`.env\`, এবং বিল্ট-ইন HTTP সার্ভার।
- **ধাপ ৩ — Express.js ও REST API:** Routing, Middleware, Zod Validation, CORS, Security ও JWT Auth।
- **ধাপ ৪ — প্রোডাকশন ও প্রজেক্ট:** \`node:test\`, PostgreSQL/Prisma বেসিক, ডিপ্লয়মেন্ট ও **Notes REST API** ক্যাপস্টোন।

[[important]]
এই কোর্সটি শুরু করতে আগে **JavaScript** (বিশেষ করে \`async/await\`, Arrow Function, ও JSON) জানা থাকলে প্রতিটা লেসন খুব সহজে মাথায় ঢুকবে।
[[/important]]

## TryIt: প্রথম Node.js HTTP সার্ভার সিমুলেটর

নিচের বাটনগুলোতে ক্লিক করে দেখো ব্রাউজার কীভাবে Node.js সার্ভারে রিকোয়েস্ট পাঠায় আর JSON উত্তর পায়!

\`\`\`html
<style>
  body { margin: 0; padding: 18px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .bar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
  button {
    border: none; border-radius: 8px; padding: 8px 12px;
    background: #84cc16; color: #1a2e05; font-size: 12px; font-weight: 800; cursor: pointer;
  }
  button.alt { background: #334155; color: #f8fafc; }
  pre {
    margin: 0; padding: 14px; border-radius: 12px;
    background: #020617; border: 1px solid #1e293b; color: #86efac;
    font-size: 12px; line-height: 1.5; white-space: pre-wrap;
  }
</style>

<div class="bar">
  <button type="button" onclick="hit('/')">GET /</button>
  <button type="button" onclick="hit('/api/health')">GET /api/health</button>
  <button type="button" class="alt" onclick="hit('/missing')">GET /missing</button>
</div>
<pre id="out">Click a route above to simulate a Node.js response...</pre>

<script>
  const routes = {
    '/': 'HTTP/1.1 200 OK\\nContent-Type: text/plain\\n\\nHello from Node.js server!',
    '/api/health': 'HTTP/1.1 200 OK\\nContent-Type: application/json\\n\\n{ "status": "ok", "runtime": "Node.js 22" }',
    '/missing': 'HTTP/1.1 404 Not Found\\nContent-Type: application/json\\n\\n{ "error": "Route not found" }',
  };
  function hit(path) {
    document.getElementById('out').textContent = routes[path];
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `For years, JavaScript lived strictly inside web browsers. **Node.js** breaks it out onto servers, terminals, and cloud containers—letting you read files, connect to databases, and build full **REST APIs** using the exact language you already know.

## Course Roadmap

- **Part 1 — Fundamentals:** Event Loop, modern ES Modules, npm, and \`package.json\`.
- **Part 2 — Core Modules & HTTP:** \`node:fs/promises\`, \`path\`, Streams, \`.env\`, and built-in HTTP servers.
- **Part 3 — Express.js & REST APIs:** Routing, middleware pipelines, Zod validation, security headers, and JWT basics.
- **Part 4 — Testing & Capstone:** \`node:test\`, PostgreSQL/Prisma basics, deployment habits, and a complete **Notes REST API** project.

[[important]]
You'll move fastest through this track if you're already comfortable with core **JavaScript**—especially functions, objects, JSON, and \`async/await\`.
[[/important]]

## Try a Simulated Node.js HTTP Server

Click each route below to watch how a Node.js server responds with status codes and JSON payloads.

\`\`\`html
<style>
  body { margin: 0; padding: 18px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .bar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
  button {
    border: none; border-radius: 8px; padding: 8px 12px;
    background: #84cc16; color: #1a2e05; font-size: 12px; font-weight: 800; cursor: pointer;
  }
  button.alt { background: #334155; color: #f8fafc; }
  pre {
    margin: 0; padding: 14px; border-radius: 12px;
    background: #020617; border: 1px solid #1e293b; color: #86efac;
    font-size: 12px; line-height: 1.5; white-space: pre-wrap;
  }
</style>

<div class="bar">
  <button type="button" onclick="hit('/')">GET /</button>
  <button type="button" onclick="hit('/api/health')">GET /api/health</button>
  <button type="button" class="alt" onclick="hit('/missing')">GET /missing</button>
</div>
<pre id="out">Click a route above to simulate a Node.js response...</pre>

<script>
  const routes = {
    '/': 'HTTP/1.1 200 OK\\nContent-Type: text/plain\\n\\nHello from Node.js server!',
    '/api/health': 'HTTP/1.1 200 OK\\nContent-Type: application/json\\n\\n{ "status": "ok", "runtime": "Node.js 22" }',
    '/missing': 'HTTP/1.1 404 Not Found\\nContent-Type: application/json\\n\\n{ "error": "Route not found" }',
  };
  function hit(path) {
    document.getElementById('out').textContent = routes[path];
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Node.js মূলত কী?',
        questionEn: 'What is Node.js at its core?',
        explanationBn: 'Node.js কোনো আলাদা প্রোগ্রামিং ভাষা বা ফ্রেমওয়ার্ক নয় — এটি একটি JavaScript runtime যা ব্রাউজারের বাইরে (সার্ভার বা টার্মিনালে) JS চালায়।',
        explanationEn: 'Node.js is a JavaScript runtime built on Chrome’s V8 engine that executes JS outside the browser.',
        options: [
          { textBn: 'ব্রাউজারের বাইরে JavaScript চালানোর একটি runtime', textEn: 'A runtime for running JavaScript outside the browser', isCorrect: true },
          { textBn: 'একটি CSS ফ্রেমওয়ার্ক', textEn: 'A CSS styling framework', isCorrect: false },
          { textBn: 'একটি রিলেশনাল ডাটাবেস সার্ভার', textEn: 'A relational database server', isCorrect: false },
          { textBn: 'HTML লেখার বিকল্প ভাষা', textEn: 'A replacement language for HTML', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ব্রাউজারে থাকলেও Node.js-এ নিচের কোন জিনিসটি ডিফল্টভাবে থাকে না?',
        questionEn: 'Which browser API does NOT exist by default inside Node.js?',
        explanationBn: 'Node.js-এ কোনো ওয়েব পেজ বা DOM নেই, তাই `document` বা `window` থাকে না — বদলে ফাইল ও নেটওয়ার্ক API থাকে।',
        explanationEn: 'Node.js runs without a browser page, so `document` and `window` do not exist there.',
        options: [
          { textBn: '`document` এবং `window`', textEn: '`document` and `window`', isCorrect: true },
          { textBn: '`JSON.parse()`', textEn: '`JSON.parse()`', isCorrect: false },
          { textBn: '`async/await`', textEn: '`async/await`', isCorrect: false },
          { textBn: '`Promise`', textEn: '`Promise`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'introduction',
    groupKey: 'node-basics',
    sortOrder: 2,
    titleBn: 'What is Node.js & Event Loop',
    titleEn: 'What is Node.js & Event Loop',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো একটা চায়ের দোকানে একজনই কারিগর আছে — কিন্তু সে কেটলিতে পানি বসিয়ে চুপচাপ দাঁড়িয়ে থাকে না! পানি গরম হতে হতেই অন্য কাস্টমারের অর্ডার লিখে নেয়। Node.js-এর **Event Loop** ঠিক এভাবেই কাজ করে।

## কেন Node.js এক সাথে হাজার রিকোয়েস্ট সামলায়?

| ধরন | কী ঘটে | উদাহরণ |
|---|---|---|
| **Blocking (Sync)** | একটা কাজ শেষ না হওয়া পর্যন্ত পুরো সার্ভার থেমে থাকে | \`readFileSync()\` |
| **Non-blocking (Async)** | I/O কাজ ব্যাকগ্রাউন্ডে পাঠিয়ে পরের রিকোয়েস্ট ধরে | \`fs.promises.readFile()\` |

[[warn]]
Node.js মূল JavaScript থ্রেডে ভারী হিসাব (যেমন বিশাল \`for\` লুপ বা ইমেজ এনকোডিং) আটকে দিলে **সব ইউজারের জন্যই সার্ভার স্লো হয়ে যাবে**। একে বলে **blocking the Event Loop**।
[[/warn]]

## TryIt: Event Loop অর্ডার সিমুলেটর

নিচের কোড চালিয়ে দেখো — \`setTimeout(..., 0)\` আগে লেখা থাকলেও সবার শেষে কেন প্রিন্ট হয়!

\`\`\`html
<style>
  body { margin: 0; padding: 18px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  button {
    border: none; border-radius: 8px; padding: 8px 14px;
    background: #84cc16; color: #1a2e05; font-weight: 800; font-size: 12px; cursor: pointer;
  }
  ol { margin: 12px 0 0; padding-left: 20px; font-family: monospace; font-size: 13px; color: #a3e635; line-height: 1.7; }
</style>

<button type="button" onclick="runDemo()">Run Event Loop Order</button>
<ol id="log"></ol>

<script>
  function runDemo() {
    const log = document.getElementById('log');
    log.innerHTML = '';
    const push = (msg) => {
      const li = document.createElement('li');
      li.textContent = msg;
      log.appendChild(li);
    };
    push('1. Sync: Start');
    setTimeout(() => push('4. Macrotask: setTimeout(0)'), 0);
    Promise.resolve().then(() => push('3. Microtask: Promise.then()'));
    push('2. Sync: End');
  }
  runDemo();
</script>
\`\`\`

[[tip]]
মনে রাখার সহজ ক্রম: **Sync কোড → Microtasks (\`Promise\`) → Macrotasks (\`setTimeout\`, I/O)**।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Think of a solo barista taking orders: instead of staring at the espresso machine waiting for steam, they queue the shot and immediately start the next customer’s ticket. That single-threaded, non-blocking rhythm is exactly how Node.js’s **Event Loop** handles thousands of concurrent connections.

## Blocking vs Non-Blocking

| Mode | What Happens | Example |
|---|---|---|
| **Blocking (Sync)** | Freezes every other request until done | \`readFileSync()\` |
| **Non-blocking (Async)** | Offloads I/O and serves the next request immediately | \`fs.promises.readFile()\` |

[[warn]]
Heavy CPU loops on the main JS thread starve every connected client. Always keep handlers quick and offload CPU-heavy jobs to Worker Threads or background queues.
[[/warn]]

## Try Event Loop Execution Order

Run the snippet below and notice why \`Promise.then()\` beats \`setTimeout(0)\` every single time.

\`\`\`html
<style>
  body { margin: 0; padding: 18px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  button {
    border: none; border-radius: 8px; padding: 8px 14px;
    background: #84cc16; color: #1a2e05; font-weight: 800; font-size: 12px; cursor: pointer;
  }
  ol { margin: 12px 0 0; padding-left: 20px; font-family: monospace; font-size: 13px; color: #a3e635; line-height: 1.7; }
</style>

<button type="button" onclick="runDemo()">Run Event Loop Order</button>
<ol id="log"></ol>

<script>
  function runDemo() {
    const log = document.getElementById('log');
    log.innerHTML = '';
    const push = (msg) => {
      const li = document.createElement('li');
      li.textContent = msg;
      log.appendChild(li);
    };
    push('1. Sync: Start');
    setTimeout(() => push('4. Macrotask: setTimeout(0)'), 0);
    Promise.resolve().then(() => push('3. Microtask: Promise.then()'));
    push('2. Sync: End');
  }
  runDemo();
</script>
\`\`\`

[[tip]]
Quick mental rule: **Synchronous code → Microtasks (\`Promise\`) → Macrotasks (\`setTimeout\` / I/O callbacks)**.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন অর্ডারে Node.js Event Loop এই তিনটি কাজ চালাবে: `console.log`, `Promise.resolve().then(...)`, `setTimeout(..., 0)`?',
        questionEn: 'In what order does Node.js execute synchronous `console.log`, `Promise.then`, and `setTimeout(0)`?',
        explanationBn: 'প্রথমে সিঙ্ক্রোনাস কোড শেষ হয়, তারপর microtask (`Promise.then`), আর শেষে macrotask (`setTimeout`) চলে।',
        explanationEn: 'Sync code finishes first, followed by the microtask queue (`Promise.then`), and finally timers like `setTimeout(0)`.',
        options: [
          { textBn: '`console.log` → `Promise.then` → `setTimeout(0)`', textEn: '`console.log` → `Promise.then` → `setTimeout(0)`', isCorrect: true },
          { textBn: '`setTimeout(0)` → `Promise.then` → `console.log`', textEn: '`setTimeout(0)` → `Promise.then` → `console.log`', isCorrect: false },
          { textBn: '`Promise.then` → `console.log` → `setTimeout(0)`', textEn: '`Promise.then` → `console.log` → `setTimeout(0)`', isCorrect: false },
          { textBn: 'তিনটি সবসময় র‍্যান্ডম ক্রমে চলে', textEn: 'All three execute in random order', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রোডাকশন ওয়েব সার্ভারে কোনটি করা উচিত নয়?',
        questionEn: 'What should you avoid inside a live Node.js HTTP request handler?',
        explanationBn: 'সিঙ্ক্রোনাস ফাইল পড়া বা বিশাল CPU লুপ Event Loop আটকে দেয়, ফলে বাকি ইউজারদের রিকোয়েস্টও অপেক্ষায় আটকে থাকে।',
        explanationEn: 'Blocking the Event Loop with sync I/O or massive CPU loops freezes responses for every other user.',
        options: [
          { textBn: 'বড় ফাইল `readFileSync()` দিয়ে পড়া', textEn: 'Reading large files synchronously with `readFileSync()`', isCorrect: true },
          { textBn: '`await fs.readFile()` ব্যবহার করা', textEn: 'Using non-blocking `await fs.readFile()`', isCorrect: false },
          { textBn: 'JSON উত্তর পাঠানো', textEn: 'Returning JSON responses', isCorrect: false },
          { textBn: 'সঠিক HTTP status code সেট করা', textEn: 'Setting accurate HTTP status codes', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'setup-nvm',
    groupKey: 'node-basics',
    sortOrder: 3,
    titleBn: 'Install Node.js & Run Scripts',
    titleEn: 'Install Node.js & Run Scripts',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `নতুন প্রজেক্টের জন্য সবসময় **LTS (Long Term Support)** ভার্সন (যেমন **Node 22 LTS**) বেছে নেবে। ভবিষ্যতে এক ল্যাপটপেই একাধিক ভার্সন চালাতে **\`nvm\`** (বা Windows-এ \`fnm\`) দারুণ কাজের।

## টার্মিনালে দ্রুত চেক ও রান

\`\`\`text
// ভার্সন চেক
node -v
npm -v

// সরাসরি স্ক্রিপ্ট রান
node index.js

// ফাইল বদলালেই অটো-রিস্টার্ট (আধুনিক বিল্ট-ইন!)
node --watch server.js
\`\`\`

[[tip]]
আধুনিক Node.js-এ এখন আলাদা \`nodemon\` ইনস্টল না করেও **\`node --watch server.js\`** দিয়েই অটো-রিলোড পাওয়া যায়!
[[/tip]]

## কমান্ড-লাইন আর্গুমেন্ট (\`process.argv\`)

\`\`\`text
// greet.js
const name = process.argv[2] ?? 'Friend'
console.log(\`Hello, \${name}!\`)

// Terminal:
// node greet.js Rafi   → Hello, Rafi!
\`\`\`

## TryIt: টার্মিনাল সিমুলেটর

নিচের বাটনে ক্লিক করে Node CLI কমান্ডগুলোর আউটপুট পরীক্ষা করে দেখো।

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #020617; font-family: monospace; color: #e2e8f0; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
  button {
    border: 1px solid #334155; background: #0f172a; color: #a3e635;
    border-radius: 7px; padding: 6px 10px; font-family: monospace; font-size: 12px; cursor: pointer;
  }
  .term { padding: 12px; border-radius: 10px; background: #0f172a; border: 1px solid #1e293b; font-size: 12px; line-height: 1.6; min-height: 70px; white-space: pre-wrap; }
</style>

<div class="btns">
  <button onclick="run('v')">node -v</button>
  <button onclick="run('arg')">node greet.js Tania</button>
  <button onclick="run('watch')">node --watch app.js</button>
</div>
<div id="term" class="term">$ waiting for command...</div>

<script>
  const out = {
    v: '$ node -v\\nv22.14.0',
    arg: '$ node greet.js Tania\\nHello, Tania!',
    watch: '$ node --watch app.js\\nServer running on http://localhost:3000\\n(Watching for file changes...)',
  };
  function run(k) {
    document.getElementById('term').textContent = out[k];
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Always install the current **LTS (Long Term Support)** release of Node.js—such as **Node 22 LTS**—for real projects. Pair it with a version manager like **\`nvm\`** or **\`fnm\`** so switching versions across repos stays effortless.

## Essential CLI Commands

\`\`\`text
// Verify versions
node -v
npm -v

// Execute a script
node index.js

// Built-in auto-restart on save (no nodemon required!)
node --watch server.js
\`\`\`

[[tip]]
Modern Node.js ships with **\`--watch\`** built right in. For most dev workflows you no longer need a third-party file watcher just to restart your server.
[[/tip]]

## Reading CLI Arguments (\`process.argv\`)

\`\`\`text
// greet.js
const name = process.argv[2] ?? 'Friend'
console.log(\`Hello, \${name}!\`)

// Terminal:
// node greet.js Maya   → Hello, Maya!
\`\`\`

## Try the CLI Simulator

Click each command to inspect typical terminal output.

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #020617; font-family: monospace; color: #e2e8f0; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
  button {
    border: 1px solid #334155; background: #0f172a; color: #a3e635;
    border-radius: 7px; padding: 6px 10px; font-family: monospace; font-size: 12px; cursor: pointer;
  }
  .term { padding: 12px; border-radius: 10px; background: #0f172a; border: 1px solid #1e293b; font-size: 12px; line-height: 1.6; min-height: 70px; white-space: pre-wrap; }
</style>

<div class="btns">
  <button onclick="run('v')">node -v</button>
  <button onclick="run('arg')">node greet.js Maya</button>
  <button onclick="run('watch')">node --watch app.js</button>
</div>
<div id="term" class="term">$ waiting for command...</div>

<script>
  const out = {
    v: '$ node -v\\nv22.14.0',
    arg: '$ node greet.js Maya\\nHello, Maya!',
    watch: '$ node --watch app.js\\nServer running on http://localhost:3000\\n(Watching for file changes...)',
  };
  function run(k) {
    document.getElementById('term').textContent = out[k];
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ফাইল সেভ করলে আলাদা কোনো প্যাকেজ ছাড়াই আধুনিক Node.js সার্ভার অটো-রিস্টার্ট করতে কোন ফ্ল্যাগ ব্যবহার করবে?',
        questionEn: 'Which built-in Node.js flag automatically restarts your script whenever files change?',
        explanationBn: '`node --watch server.js` বিল্ট-ইনভাবেই ফাইল বদলালে সার্ভার রিস্টার্ট করে।',
        explanationEn: 'Modern Node.js supports `node --watch server.js` natively without needing nodemon.',
        options: [
          { textBn: '`node --watch server.js`', textEn: '`node --watch server.js`', isCorrect: true },
          { textBn: '`node --css server.js`', textEn: '`node --css server.js`', isCorrect: false },
          { textBn: '`node --reload-html server.js`', textEn: '`node --reload-html server.js`', isCorrect: false },
          { textBn: '`node --static server.js`', textEn: '`node --static server.js`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`node app.js hello` চালালে `process.argv[2]`-এর মান কী হবে?',
        questionEn: 'When running `node app.js hello`, what is the value of `process.argv[2]`?',
        explanationBn: '`process.argv[0]` হলো Node executable পাথ, `[1]` হলো স্ক্রিপ্টের পাথ, আর `[2]` হলো প্রথম ইউজার আর্গুমেন্ট (`"hello"`)।',
        explanationEn: '`argv[0]` is the Node binary, `argv[1]` is the script path, and `argv[2]` holds your first argument (`"hello"`).',
        options: [
          { textBn: '`"hello"`', textEn: '`"hello"`', isCorrect: true },
          { textBn: '`"node"`', textEn: '`"node"`', isCorrect: false },
          { textBn: '`"app.js"`', textEn: '`"app.js"`', isCorrect: false },
          { textBn: '`undefined`', textEn: '`undefined`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'modules-esm',
    groupKey: 'node-basics',
    sortOrder: 4,
    titleBn: 'Modules (CommonJS vs ES Modules)',
    titleEn: 'Modules (CommonJS vs ES Modules)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুরো অ্যাপ একটা বিশাল ফাইলে রাখলে ১০০ লাইনের পরই মাথা ঘুরে যায়! Node.js-এ কোড ভাগ করে আলাদা ফাইলে রাখার ২টি পদ্ধতি আছে: পুরোনো **CommonJS (\`require\`)** এবং আধুনিক স্ট্যান্ডার্ড **ES Modules (\`import/export\`)**।

## দুই পদ্ধতির দ্রুত তুলনা

| বিষয় | CommonJS (পুরোনো) | ES Modules (আধুনিক) |
|---|---|---|
| Import | \`const fs = require('node:fs')\` | \`import fs from 'node:fs'\` |
| Export | \`module.exports = { add }\` | \`export function add() {}\` |
| Top-level \`await\` | নেই | আছে! |
| \`package.json\` | ডিফল্ট | \`"type": "module"\` |

[[important]]
\`"type": "module"\` চালু থাকলে নিজের লোকাল ফাইল ইম্পোর্ট করার সময় **অবশ্যই \`.js\` এক্সটেনশন** লিখবে: \`import { add } from './math.js'\`। এক্সটেনশন না দিলে Node এরর দেবে!
[[/important]]

## TryIt: CJS বনাম ESM টগল প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .tabs { display: flex; gap: 8px; margin-bottom: 10px; }
  button {
    border: 1px solid #334155; background: #1e293b; color: #cbd5e1;
    border-radius: 8px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer;
  }
  button.on { background: #84cc16; color: #1a2e05; border-color: #84cc16; }
  pre { margin: 0; padding: 14px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; color: #cbd5e1; font-size: 12px; line-height: 1.6; }
</style>

<div class="tabs">
  <button id="b-esm" class="on" onclick="show('esm')">ES Modules (Modern)</button>
  <button id="b-cjs" onclick="show('cjs')">CommonJS (Legacy)</button>
</div>
<pre id="code"></pre>

<script>
  const snippets = {
    esm: '// package.json → "type": "module"\\nexport function add(a, b) { return a + b; }\\n\\n// app.js\\nimport { add } from \\'./math.js\\';\\nconsole.log(add(2, 3)); // 5',
    cjs: '// math.js\\nfunction add(a, b) { return a + b; }\\nmodule.exports = { add };\\n\\n// app.js\\nconst { add } = require(\\'./math\\');\\nconsole.log(add(2, 3)); // 5',
  };
  function show(mode) {
    document.getElementById('code').textContent = snippets[mode];
    document.getElementById('b-esm').className = mode === 'esm' ? 'on' : '';
    document.getElementById('b-cjs').className = mode === 'cjs' ? 'on' : '';
  }
  show('esm');
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Splitting logic into clean focused files keeps backend apps readable as they grow. Node.js supports two module systems: legacy **CommonJS (\`require\`)** and modern standard **ES Modules (\`import / export\`)**.

## Side-by-Side Comparison

| Feature | CommonJS (Legacy) | ES Modules (Modern) |
|---|---|---|
| Import | \`const fs = require('node:fs')\` | \`import fs from 'node:fs'\` |
| Export | \`module.exports = { add }\` | \`export function add() {}\` |
| Top-level \`await\` | No | Yes |
| \`package.json\` | Default | \`"type": "module"\` |

[[important]]
In ES Modules, relative imports **require the explicit file extension**—write \`import { add } from './math.js'\`, not \`'./math'\`.
[[/important]]

## Try Switching ESM vs CommonJS

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .tabs { display: flex; gap: 8px; margin-bottom: 10px; }
  button {
    border: 1px solid #334155; background: #1e293b; color: #cbd5e1;
    border-radius: 8px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer;
  }
  button.on { background: #84cc16; color: #1a2e05; border-color: #84cc16; }
  pre { margin: 0; padding: 14px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; color: #cbd5e1; font-size: 12px; line-height: 1.6; }
</style>

<div class="tabs">
  <button id="b-esm" class="on" onclick="show('esm')">ES Modules (Modern)</button>
  <button id="b-cjs" onclick="show('cjs')">CommonJS (Legacy)</button>
</div>
<pre id="code"></pre>

<script>
  const snippets = {
    esm: '// package.json → "type": "module"\\nexport function add(a, b) { return a + b; }\\n\\n// app.js\\nimport { add } from \\'./math.js\\';\\nconsole.log(add(2, 3)); // 5',
    cjs: '// math.js\\nfunction add(a, b) { return a + b; }\\nmodule.exports = { add };\\n\\n// app.js\\nconst { add } = require(\\'./math\\');\\nconsole.log(add(2, 3)); // 5',
  };
  function show(mode) {
    document.getElementById('code').textContent = snippets[mode];
    document.getElementById('b-esm').className = mode === 'esm' ? 'on' : '';
    document.getElementById('b-cjs').className = mode === 'cjs' ? 'on' : '';
  }
  show('esm');
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`.js` ফাইলগুলোতে আধুনিক `import`/`export` ব্যবহার করতে `package.json`-এ কোন লাইনটি যোগ করতে হয়?',
        questionEn: 'Which `package.json` field enables ES Module `import`/`export` syntax inside `.js` files?',
        explanationBn: '`package.json`-এ `"type": "module"` সেট করলে Node.js `.js` ফাইলগুলোকে ES Module হিসেবে চালায়।',
        explanationEn: 'Setting `"type": "module"` tells Node.js to treat `.js` files as ES Modules.',
        options: [
          { textBn: '`"type": "module"`', textEn: '`"type": "module"`', isCorrect: true },
          { textBn: '`"mode": "esm"`', textEn: '`"mode": "esm"`', isCorrect: false },
          { textBn: '`"import": true`', textEn: '`"import": true`', isCorrect: false },
          { textBn: '`"module": "yes"`', textEn: '`"module": "yes"`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ES Module-এ একই ফোল্ডারের `utils.js` ইম্পোর্ট করার সঠিক লাইন কোনটি?',
        questionEn: 'Which relative import statement is valid in Node.js ES Modules?',
        explanationBn: 'Node.js ESM-এ লোকাল ফাইল ইম্পোর্টে অবশ্যই `.js` এক্সটেনশন উল্লেখ করতে হয়।',
        explanationEn: 'Node.js ES Modules require explicit file extensions on relative imports.',
        options: [
          { textBn: '`import { slugify } from "./utils.js"`', textEn: '`import { slugify } from "./utils.js"`', isCorrect: true },
          { textBn: '`import { slugify } from "./utils"`', textEn: '`import { slugify } from "./utils"`', isCorrect: false },
          { textBn: '`include "./utils.js"`', textEn: '`include "./utils.js"`', isCorrect: false },
          { textBn: '`require("./utils.esm")`', textEn: '`require("./utils.esm")`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'npm-packages',
    groupKey: 'node-basics',
    sortOrder: 5,
    titleBn: 'npm, package.json & Scripts',
    titleEn: 'npm, package.json & Scripts',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শূন্য থেকে সবকিছু নিজে না লিখে দুনিয়ার সেরা ডেভেলপারদের তৈরি লাইব্রেরি (\`express\`, \`zod\`, \`dotenv\`) ইনস্টল করতে আমরা **npm** ব্যবহার করি। তোমার প্রজেক্টের পুরো ঠিকানা ও স্ক্রিপ্টের তালিকা থাকে **\`package.json\`** ফাইলে।

## জরুরি npm কমান্ড

\`\`\`text
npm init -y               # দ্রুত package.json তৈরি
npm install express zod   # প্রোডাকশন dependency
npm install -D typescript # শুধু ডেভেলপমেন্টের জন্য (devDependency)
npm run dev               # scripts থেকে "dev" চালানো
\`\`\`

## \`package.json\`-এর মূল অংশ

- **\`dependencies\`** — লাইভ সার্ভারেও দরকার হবে (\`express\`, \`zod\`)।
- **\`devDependencies\`** — শুধু কোড লেখার/বিল্ডের সময় দরকার (\`typescript\`, \`eslint\`)।
- **\`package-lock.json\`** — সব টিম মেম্বার যেন ঠিক একই ভার্সন পায়, তাই এটা সবসময় **Git-এ কমিট** করবে!

[[warn]]
**\`node_modules/\`** কখনো Git-এ কমিট করবে না — এটি বিশাল ফোল্ডার! \`.gitignore\` ফাইলে \`node_modules/\` রেখে দাও; যে কেউ \`npm install\` চালালেই এটি আবার তৈরি হয়ে যাবে।
[[/warn]]

## TryIt: ` + '`package.json`' + ` স্ক্রিপ্ট এক্সপ্লোরার

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .grid { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button {
    border: 1px solid #334155; background: #1e293b; color: #86efac;
    border-radius: 7px; padding: 6px 10px; font-family: monospace; font-size: 12px; cursor: pointer;
  }
  .info { padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; font-size: 13px; color: #cbd5e1; line-height: 1.5; }
</style>

<div class="grid">
  <button onclick="desc('dev')">scripts.dev</button>
  <button onclick="desc('deps')">dependencies</button>
  <button onclick="desc('devDeps')">devDependencies</button>
  <button onclick="desc('lock')">package-lock.json</button>
</div>
<div id="info" class="info">Click any key above to see its role.</div>

<script>
  const text = {
    dev: '"dev": "node --watch src/server.js" — starts local server and restarts automatically on save.',
    deps: 'Runtime packages required in production (e.g. express, zod, pg).',
    devDeps: 'Tools only needed while developing, linting, or testing (e.g. typescript, eslint).',
    lock: 'Pins exact installed dependency versions so every machine installs identical packages. Always commit it!',
  };
  function desc(k) {
    document.getElementById('info').textContent = text[k];
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `**npm** saves you from reinventing HTTP routers, schema validators, and database drivers. Every Node.js project tracks its packages and task shortcuts inside **\`package.json\`**.

## Daily npm Commands

\`\`\`text
npm init -y               # scaffold package.json
npm install express zod   # runtime dependencies
npm install -D typescript # dev-only tools
npm run dev               # execute custom scripts.dev
\`\`\`

## Key Files & Fields

- **\`dependencies\`** — needed when the app runs in production (\`express\`, \`zod\`).
- **\`devDependencies\`** — needed only during coding, linting, or builds (\`typescript\`, \`eslint\`).
- **\`package-lock.json\`** — locks exact resolved versions so teammates and CI get identical installs. Always commit it!

[[warn]]
Never commit **\`node_modules/\`** to Git. Ignore it in \`.gitignore\`—anyone cloning the repo regenerates it cleanly with \`npm install\` or \`npm ci\`.
[[/warn]]

## Try the package.json Inspector

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .grid { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button {
    border: 1px solid #334155; background: #1e293b; color: #86efac;
    border-radius: 7px; padding: 6px 10px; font-family: monospace; font-size: 12px; cursor: pointer;
  }
  .info { padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; font-size: 13px; color: #cbd5e1; line-height: 1.5; }
</style>

<div class="grid">
  <button onclick="desc('dev')">scripts.dev</button>
  <button onclick="desc('deps')">dependencies</button>
  <button onclick="desc('devDeps')">devDependencies</button>
  <button onclick="desc('lock')">package-lock.json</button>
</div>
<div id="info" class="info">Click any key above to see its role.</div>

<script>
  const text = {
    dev: '"dev": "node --watch src/server.js" — starts local server and restarts automatically on save.',
    deps: 'Runtime packages required in production (e.g. express, zod, pg).',
    devDeps: 'Tools only needed while developing, linting, or testing (e.g. typescript, eslint).',
    lock: 'Pins exact installed dependency versions so every machine installs identical packages. Always commit it!',
  };
  function desc(k) {
    document.getElementById('info').textContent = text[k];
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ফাইল/ফোল্ডারটি সবসময় `.gitignore`-এ রাখা উচিত?',
        questionEn: 'Which folder should ALWAYS be excluded via `.gitignore`?',
        explanationBn: '`node_modules/` অনেক ভারী এবং `npm install` দিলেই তৈরি হয়ে যায়, তাই এটি কখনো Git-এ রাখা হয় না।',
        explanationEn: '`node_modules/` is huge and reproducible from `package-lock.json`, so never commit it.',
        options: [
          { textBn: '`node_modules/`', textEn: '`node_modules/`', isCorrect: true },
          { textBn: '`package.json`', textEn: '`package.json`', isCorrect: false },
          { textBn: '`package-lock.json`', textEn: '`package-lock.json`', isCorrect: false },
          { textBn: '`src/server.js`', textEn: '`src/server.js`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'শুধু ডেভেলপমেন্ট ও বিল্ডের জন্য দরকারি প্যাকেজ (`typescript`) ইনস্টল করতে কোন ফ্ল্যাগটি ব্যবহার করবে?',
        questionEn: 'Which flag installs a tool strictly under `devDependencies`?',
        explanationBn: '`-D` বা `--save-dev` ফ্ল্যাগ প্যাকেজটিকে `devDependencies`-এ রাখে।',
        explanationEn: 'Passing `-D` (short for `--save-dev`) records the package in `devDependencies`.',
        options: [
          { textBn: '`npm install -D typescript`', textEn: '`npm install -D typescript`', isCorrect: true },
          { textBn: '`npm start typescript`', textEn: '`npm start typescript`', isCorrect: false },
          { textBn: '`npm init typescript`', textEn: '`npm init typescript`', isCorrect: false },
          { textBn: '`npm run typescript`', textEn: '`npm run typescript`', isCorrect: false },
        ],
      },
    ],
  },
]
