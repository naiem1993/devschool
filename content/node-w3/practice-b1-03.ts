import type { NodePracticeDef } from './types'

export const NODE_PRACTICE_B1_03: Record<string, NodePracticeDef> = {
  introduction: {
    shortTitleBn: 'Event Loop',
    shortTitleEn: 'Event Loop',
    exercise: {
      promptBn:
        'একটি async কাজের অর্ডার ট্র্যাক করো — `console.log`, `Promise.resolve().then()`, আর `setTimeout(..., 0)` চালিয়ে দেখো কোনটা আগে শেষ হয়।',
      promptEn:
        'Trace how Node.js prioritizes synchronous statements, microtasks (`Promise.then`), and timers (`setTimeout`).',
      nodeExample: `console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve().then(() => console.log('C'))
console.log('D')
// Output: A, D, C, B`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #a3e635; }
  button { border: none; border-radius: 7px; padding: 6px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  #out { margin-top: 10px; line-height: 1.7; font-size: 13px; }
</style>
<button onclick="run()">Predict & Run</button>
<div id="out"></div>
<script>
  function run() {
    const out = document.getElementById('out');
    out.textContent = '';
    const add = (t) => { out.textContent += t + '  '; };
    add('A');
    setTimeout(() => add('B'), 0);
    Promise.resolve().then(() => add('C'));
    add('D');
  }
</script>`,
      solutionCode: `// Sync runs first: A, D
// Microtask queue next: C
// Macrotask (timer) last: B
console.log('Order: A -> D -> C -> B')`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'উপরের কোডটি (`A`, `setTimeout B`, `Promise C`, `D`) রান করলে সঠিক আউটপুট কোনটি?',
          questionEn: 'What exact output order does `A`, `setTimeout(B, 0)`, `Promise.then(C)`, `D` produce?',
          explanationBn: 'সিঙ্ক `A` ও `D` সবার আগে চলে, তারপর `Promise` microtask `C`, আর সবশেষে timer `B`।',
          explanationEn: 'Sync logs `A` and `D` run first, followed by the microtask `C`, and finally timer `B`.',
          options: [
            { textBn: '`A, D, C, B`', textEn: '`A, D, C, B`', isCorrect: true },
            { textBn: '`A, B, C, D`', textEn: '`A, B, C, D`', isCorrect: false },
            { textBn: '`A, C, D, B`', textEn: '`A, C, D, B`', isCorrect: false },
            { textBn: '`B, C, A, D`', textEn: '`B, C, A, D`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ব্লকিং `readFileSync` কোডকে নন-ব্লকিং `async/await` (`node:fs/promises`) ফাংশনে রূপান্তর করো।',
      briefEn:
        'Refactor a blocking `readFileSync` handler into a non-blocking `async/await` function using `node:fs/promises`.',
      tasksBn: [
        '`node:fs/promises` থেকে `readFile` ইম্পোর্ট করো।',
        'ফাংশনটিকে `async` বানিয়ে `await readFile(path, "utf8")` লেখো।',
        '`try/catch` দিয়ে ফাইল না পাওয়ার এরর ধরো।',
      ],
      tasksEn: [
        'Import `readFile` from `node:fs/promises`.',
        'Make the function `async` and await `readFile(path, "utf8")`.',
        'Wrap the call in `try/catch` to handle missing files gracefully.',
      ],
      starterCode: `import { readFileSync } from 'node:fs'

export function loadConfig() {
  const raw = readFileSync('./config.json', 'utf8')
  return JSON.parse(raw)
}`,
      solutionCode: `import { readFile } from 'node:fs/promises'

export async function loadConfig() {
  try {
    const raw = await readFile('./config.json', 'utf8')
    return JSON.parse(raw)
  } catch (err) {
    console.error('Failed to read config:', err)
    return null
  }
}`,
      hintBn: 'সার্ভারে কখনো `Sync` মেথড রেসপন্স হ্যান্ডলারের ভেতরে রাখবে না!',
      hintEn: 'Avoid `*Sync` I/O calls inside live request handlers so the Event Loop stays responsive.',
    },
  },
  'setup-nvm': {
    shortTitleBn: 'Install ও CLI',
    shortTitleEn: 'Install & CLI',
    exercise: {
      promptBn:
        '`process.argv` থেকে নাম ও শহর পড়ে একটি ছোট্ট CLI গ্রিটিং স্ক্রিপ্টের আচরণ পরীক্ষা করো।',
      promptEn:
        'Test how a tiny CLI script extracts positional user arguments from `process.argv`.',
      nodeExample: `// cli.js
const [,, name = 'Guest', city = 'Dhaka'] = process.argv
console.log(\`Hi \${name} from \${city}!\`)`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #020617; font-family: monospace; color: #e2e8f0; }
  input { background: #0f172a; border: 1px solid #334155; color: #fff; padding: 6px 8px; border-radius: 6px; width: 110px; margin-right: 6px; }
  button { border: none; border-radius: 6px; background: #84cc16; color: #1a2e05; font-weight: 800; padding: 6px 10px; cursor: pointer; }
  #res { margin-top: 10px; color: #a3e635; font-size: 13px; }
</style>
<input id="n" value="Rafi" />
<input id="c" value="Dhaka" />
<button onclick="greet()">Run CLI</button>
<div id="res">$ node cli.js Rafi Dhaka → Hi Rafi from Dhaka!</div>
<script>
  function greet() {
    const n = document.getElementById('n').value || 'Guest';
    const c = document.getElementById('c').value || 'Dhaka';
    document.getElementById('res').textContent = '$ node cli.js ' + n + ' ' + c + ' → Hi ' + n + ' from ' + c + '!';
  }
</script>`,
      solutionCode: `const [, , name = 'Guest', city = 'Dhaka'] = process.argv
console.log(\`Hi \${name} from \${city}!\`)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'নতুন প্রোডাকশন Node.js প্রজেক্টের জন্য কোন ধরনের ভার্সন বেছে নেওয়া সবচেয়ে নিরাপদ?',
          questionEn: 'Which Node.js release line is recommended for production applications?',
          explanationBn: 'LTS (Long Term Support) ভার্সন দীর্ঘদিন সিকিউরিটি আপডেট পায় এবং স্থিতিশীল থাকে।',
          explanationEn: 'LTS releases receive long-term stability and security patches, making them the safe default.',
          options: [
            { textBn: 'LTS (Long Term Support) ভার্সন', textEn: 'Latest LTS release', isCorrect: true },
            { textBn: 'Nightly / experimental build', textEn: 'Nightly experimental build', isCorrect: false },
            { textBn: 'Node 10 (EOL)', textEn: 'End-of-life Node 10', isCorrect: false },
            { textBn: 'যেকোনো ব্রাউজার এক্সটেনশন', textEn: 'A browser extension', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ছোট `sum.js` CLI স্ক্রিপ্ট লেখো যেটি `process.argv` থেকে ২টি সংখ্যা নিয়ে যোগফল প্রিন্ট করবে।',
      briefEn:
        'Write a `sum.js` CLI script that parses two numeric arguments from `process.argv` and logs their total.',
      tasksBn: [
        '`process.argv[2]` ও `[3]` কে `Number()` দিয়ে সংখ্যায় রূপান্তর করো।',
        'কোনোটি `Number.isNaN()` হলে সঠিক ব্যবহারবিধি দেখিয়ে `process.exit(1)` করো।',
        'সঠিক হলে `Total: <sum>` প্রিন্ট করো।',
      ],
      tasksEn: [
        'Parse `process.argv[2]` and `process.argv[3]` with `Number()`.',
        'Validate with `Number.isNaN()` and exit with code `1` on invalid input.',
        'Log `Total: <sum>` when both numbers are valid.',
      ],
      starterCode: `// Usage: node sum.js 10 25
const a = process.argv[2]
const b = process.argv[3]`,
      solutionCode: `const a = Number(process.argv[2])
const b = Number(process.argv[3])

if (Number.isNaN(a) || Number.isNaN(b)) {
  console.error('Usage: node sum.js <num1> <num2>')
  process.exit(1)
}

console.log(\`Total: \${a + b}\`)`,
      hintBn: '`process.argv` সবসময় স্ট্রিং দেয় — তাই যোগ করার আগে `Number()` দিতে ভুলো না!',
      hintEn: '`process.argv` entries are always strings—convert them with `Number()` before adding.',
    },
  },
  'modules-esm': {
    shortTitleBn: 'ES Modules',
    shortTitleEn: 'ES Modules',
    exercise: {
      promptBn:
        'দুটি ছোট ফাংশনকে (`slugify` ও `formatPrice`) আলাদা মডিউল থেকে এক্সপোর্ট/ইম্পোর্ট করার প্যাটার্ন দেখে নাও।',
      promptEn:
        'Practice clean named exports and ES Module imports with a quick helper preview.',
      nodeExample: `// format.js
export const slugify = (s) => s.toLowerCase().trim().replace(/\\s+/g, '-')

// app.js
import { slugify } from './format.js'
console.log(slugify('Hello Node World'))`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  input { background: #020617; border: 1px solid #334155; color: #fff; padding: 7px 10px; border-radius: 7px; width: 220px; }
  #slug { margin-top: 10px; font-family: monospace; font-size: 13px; color: #86efac; }
</style>
<input id="inp" value="Hello Node World" oninput="update()" />
<div id="slug">slugify → hello-node-world</div>
<script>
  function update() {
    const val = document.getElementById('inp').value.toLowerCase().trim().replace(/\\s+/g, '-');
    document.getElementById('slug').textContent = 'slugify → ' + val;
  }
</script>`,
      solutionCode: `// format.js
export const slugify = (s) => s.toLowerCase().trim().replace(/\\s+/g, '-')
export const formatPrice = (n) => \`$\${n.toFixed(2)}\`

// app.js
import { slugify, formatPrice } from './format.js'
console.log(slugify('Node Course'), formatPrice(19.5))`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'CommonJS কোডে কোন সিনট্যাক্স দিয়ে ফাংশন এক্সপোর্ট করা হতো?',
          questionEn: 'Which syntax exports values in legacy CommonJS modules?',
          explanationBn: 'CommonJS-এ `module.exports = { ... }` এবং ইম্পোর্টে `require(...)` ব্যবহার করা হয়।',
          explanationEn: 'CommonJS uses `module.exports` to expose values and `require()` to import them.',
          options: [
            { textBn: '`module.exports = { add }`', textEn: '`module.exports = { add }`', isCorrect: true },
            { textBn: '`export default add`', textEn: '`export default add`', isCorrect: false },
            { textBn: '`import { add }`', textEn: '`import { add }`', isCorrect: false },
            { textBn: '`return add`', textEn: '`return add`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি CommonJS (`require` / `module.exports`) মডিউলকে আধুনিক ES Module (`import` / `export`) সিনট্যাক্সে রূপান্তর করো।',
      briefEn:
        'Convert a CommonJS `require` / `module.exports` pair into modern ES Modules with explicit `.js` extension.',
      tasksBn: [
        '`module.exports` বদলে named `export` লেখো।',
        '`require("./math")` বদলে `import { add, multiply } from "./math.js"` লেখো।',
        '`package.json`-এ `"type": "module"` যোগ করার কথা নিশ্চিত করো।',
      ],
      tasksEn: [
        'Replace `module.exports` with named `export` declarations.',
        'Replace `require("./math")` with `import { add, multiply } from "./math.js"`.',
        'Ensure `"type": "module"` is declared in `package.json`.',
      ],
      starterCode: `// math.js
function add(a, b) { return a + b }
function multiply(a, b) { return a * b }
module.exports = { add, multiply }

// index.js
const { add, multiply } = require('./math')
console.log(add(2, 3), multiply(2, 3))`,
      solutionCode: `// package.json → "type": "module"

// math.js
export function add(a, b) { return a + b }
export function multiply(a, b) { return a * b }

// index.js
import { add, multiply } from './math.js'
console.log(add(2, 3), multiply(2, 3))`,
      hintBn: 'ESM-এ `./math` না লিখে অবশ্যই `./math.js` লিখবে!',
      hintEn: 'Never forget the `.js` extension on relative ESM imports in Node.js.',
    },
  },
  'npm-packages': {
    shortTitleBn: 'npm ও Scripts',
    shortTitleEn: 'npm & Scripts',
    exercise: {
      promptBn:
        'একটি `package.json`-এর `scripts` বাটনে ক্লিক করে দেখো কোন কমান্ড কী কাজ করে।',
      promptEn:
        'Click each `package.json` script shortcut to preview what npm executes behind the scenes.',
      nodeExample: `{
  "type": "module",
  "scripts": {
    "dev": "node --watch src/server.js",
    "start": "node src/server.js",
    "test": "node --test"
  }
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: 1px solid #334155; background: #1e293b; color: #86efac; border-radius: 6px; padding: 6px 10px; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; font-size: 13px; color: #cbd5e1; }
</style>
<button onclick="show('dev')">npm run dev</button>
<button onclick="show('start')">npm start</button>
<button onclick="show('test')">npm test</button>
<div id="out">Click a script to inspect it.</div>
<script>
  const m = {
    dev: '→ node --watch src/server.js (auto-reloads on edit)',
    start: '→ node src/server.js (production entry point)',
    test: '→ node --test (runs built-in Node test runner)',
  };
  function show(k) { document.getElementById('out').textContent = m[k]; }
</script>`,
      solutionCode: `{
  "name": "notes-api",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/server.js",
    "start": "node src/server.js",
    "test": "node --test"
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'CI/CD সার্ভারে `package-lock.json` অনুযায়ী ঠিক একই ভার্সনের প্যাকেজ ইনস্টল করতে কোন কমান্ডটি সবচেয়ে নির্ভরযোগ্য?',
          questionEn: 'Which npm command installs exact locked versions cleanly in CI/CD pipelines?',
          explanationBn: '`npm ci` (`clean install`) সরাসরি `package-lock.json` অনুসরণ করে দ্রুত ও হুবহু একই প্যাকেজ ইনস্টল করে।',
          explanationEn: '`npm ci` performs a clean reproducible install strictly from `package-lock.json`.',
          options: [
            { textBn: '`npm ci`', textEn: '`npm ci`', isCorrect: true },
            { textBn: '`npm init`', textEn: '`npm init`', isCorrect: false },
            { textBn: '`npm uninstall`', textEn: '`npm uninstall`', isCorrect: false },
            { textBn: '`npm docs`', textEn: '`npm docs`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মিনিমাল `package.json` সাজাও যেখানে ESM চালু থাকবে, এবং `dev`, `start`, ও `test` স্ক্রিপ্ট সেট করা থাকবে।',
      briefEn:
        'Author a clean `package.json` enabling ES Modules with `dev`, `start`, and `test` scripts.',
      tasksBn: [
        '`"type": "module"` যোগ করো।',
        '`"dev": "node --watch src/server.js"` এবং `"start": "node src/server.js"` সেট করো।',
        '`"test": "node --test"` যোগ করো।',
      ],
      tasksEn: [
        'Enable ES Modules via `"type": "module"`.',
        'Add `"dev": "node --watch src/server.js"` and `"start": "node src/server.js"`.',
        'Configure `"test": "node --test"`.',
      ],
      starterCode: `{
  "name": "my-api",
  "version": "1.0.0"
}`,
      solutionCode: `{
  "name": "my-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/server.js",
    "start": "node src/server.js",
    "test": "node --test"
  }
}`,
      hintBn: '`start` এবং `test` স্ক্রিপ্ট `npm start` / `npm test` দিয়ে `run` ছাড়াই চালানো যায়!',
      hintEn: '`start` and `test` can be executed directly without the `run` keyword.',
    },
  },
  'fs-module': {
    shortTitleBn: 'File System',
    shortTitleEn: 'File System',
    exercise: {
      promptBn:
        'একটি ছোট JSON ডেটা ফাইল `node:fs/promises` দিয়ে পড়া ও লেখার প্যাটার্নটি সিমুলেটরে দেখে নাও।',
      promptEn:
        'Practice reading and writing a UTF-8 JSON file asynchronously using `node:fs/promises`.',
      nodeExample: `import { readFile, writeFile } from 'node:fs/promises'

await writeFile('tasks.json', JSON.stringify(['Learn Node']), 'utf8')
const raw = await readFile('tasks.json', 'utf8')
console.log(JSON.parse(raw))`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; margin-right: 6px; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; }
</style>
<button onclick="save()">Save JSON</button>
<button onclick="load()">Read JSON</button>
<pre id="out">Empty</pre>
<script>
  let disk = null;
  function save() {
    disk = JSON.stringify(['Learn Node', 'Build API'], null, 2);
    document.getElementById('out').textContent = 'Saved tasks.json';
  }
  function load() {
    document.getElementById('out').textContent = disk ? 'Parsed:\\n' + disk : 'ENOENT: save first';
  }
</script>`,
      solutionCode: `import { readFile, writeFile } from 'node:fs/promises'

export async function saveTasks(tasks) {
  await writeFile('tasks.json', JSON.stringify(tasks, null, 2), 'utf8')
}

export async function readTasks() {
  const raw = await readFile('tasks.json', 'utf8')
  return JSON.parse(raw)
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ফোল্ডার (এবং তার ভেতরের সাব-ফোল্ডার) না থাকলে নিরাপদে তৈরি করতে `mkdir`-এ কোন অপশনটি দেবে?',
          questionEn: 'Which option lets `mkdir()` create nested folders safely without throwing if they already exist?',
          explanationBn: '`mkdir(dir, { recursive: true })` নেস্টেড ফোল্ডার বানায় এবং আগে থেকে থাকলে এরর দেয় না।',
          explanationEn: '`{ recursive: true }` creates missing parent folders and succeeds quietly if the directory already exists.',
          options: [
            { textBn: '`{ recursive: true }`', textEn: '`{ recursive: true }`', isCorrect: true },
            { textBn: '`{ force: false }`', textEn: '`{ force: false }`', isCorrect: false },
            { textBn: '`{ utf8: true }`', textEn: '`{ utf8: true }`', isCorrect: false },
            { textBn: '`{ sync: true }`', textEn: '`{ sync: true }`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `appendLog(message)` async ফাংশন লেখো যা `logs/` ফোল্ডার না থাকলে তৈরি করে `logs/app.log` ফাইলের শেষে টাইমস্ট্যাম্পসহ লাইন যোগ করবে।',
      briefEn:
        'Write an async `appendLog(message)` helper that ensures `logs/` exists and appends timestamped lines to `logs/app.log`.',
      tasksBn: [
        '`mkdir("logs", { recursive: true })` কল করো।',
        '`appendFile("logs/app.log", line, "utf8")` দিয়ে নতুন লাইন যোগ করো।',
        'প্রতি লাইনের শেষে `\\n` রাখো।',
      ],
      tasksEn: [
        'Call `mkdir("logs", { recursive: true })`.',
        'Append the timestamped line using `appendFile("logs/app.log", line, "utf8")`.',
        'Include a trailing newline `\\n` after each entry.',
      ],
      starterCode: `import { mkdir, appendFile } from 'node:fs/promises'

export async function appendLog(message) {
  // your code
}`,
      solutionCode: `import { mkdir, appendFile } from 'node:fs/promises'

export async function appendLog(message) {
  await mkdir('logs', { recursive: true })
  const line = \`[\${new Date().toISOString()}] \${message}\\n\`
  await appendFile('logs/app.log', line, 'utf8')
}`,
      hintBn: '`new Date().toISOString()` দিয়ে পরিষ্কার ISO টাইমস্ট্যাম্প পাবে।',
      hintEn: '`new Date().toISOString()` gives a clean sortable timestamp for log lines.',
    },
  },
  'path-os': {
    shortTitleBn: 'path ও os',
    shortTitleEn: 'path & os',
    exercise: {
      promptBn:
        'একটি ফাইলের পূর্ণ পাথ থেকে তার ডিরেক্টরি, ফাইলের নাম ও এক্সটেনশন আলাদা করার ফলাফল দেখো।',
      promptEn:
        'Test extracting basename, extension, and directory from any file path.',
      nodeExample: `import path from 'node:path'

const p = '/var/www/uploads/resume.pdf'
console.log(path.basename(p)) // resume.pdf
console.log(path.extname(p))  // .pdf
console.log(path.dirname(p))  // /var/www/uploads`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 7px 9px; border-radius: 7px; margin-bottom: 10px; }
  #out { color: #86efac; font-size: 12px; line-height: 1.7; }
</style>
<input id="p" value="/app/public/banner.webp" oninput="parse()" />
<div id="out"></div>
<script>
  function parse() {
    const p = document.getElementById('p').value.trim();
    const idx = p.lastIndexOf('/');
    const dir = idx >= 0 ? p.slice(0, idx) : '.';
    const base = idx >= 0 ? p.slice(idx + 1) : p;
    const dot = base.lastIndexOf('.');
    const ext = dot > 0 ? base.slice(dot) : '';
    document.getElementById('out').innerHTML =
      'dirname: ' + dir + '<br>basename: ' + base + '<br>extname: ' + (ext || '(none)');
  }
  parse();
</script>`,
      solutionCode: `import path from 'node:path'

export function inspectPath(filePath) {
  return {
    dir: path.dirname(filePath),
    base: path.basename(filePath),
    ext: path.extname(filePath),
  }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'আধুনিক Node.js (20.11+) ES Module ফাইলে বর্তমান ফোল্ডারের পাথ পাওয়ার সবচেয়ে সহজ বিল্ট-ইন প্রপার্টি কোনটি?',
          questionEn: 'Which built-in property gives the current file’s directory path inside modern Node.js (20.11+) ES Modules?',
          explanationBn: 'ESM-এ `__dirname`-এর আধুনিক বিকল্প হলো `import.meta.dirname`।',
          explanationEn: '`import.meta.dirname` replaces legacy `__dirname` inside modern ES Modules.',
          options: [
            { textBn: '`import.meta.dirname`', textEn: '`import.meta.dirname`', isCorrect: true },
            { textBn: '`window.location.dir`', textEn: '`window.location.dir`', isCorrect: false },
            { textBn: '`os.cwd()`', textEn: '`os.cwd()`', isCorrect: false },
            { textBn: '`require.dir`', textEn: '`require.dir`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `safeUploadPath(filename)` হেল্পার লেখো যেটি পাথ ট্রাভার্সাল (`../`) এড়িয়ে সবসময় `uploads/` ফোল্ডারের ভেতরে নিরাপদ পাথ রিটার্ন করবে।',
      briefEn:
        'Write a `safeUploadPath(filename)` helper that strips directory traversal (`../`) using `path.basename()` and joins inside `uploads/`.',
      tasksBn: [
        '`path.basename(filename)` দিয়ে শুধু আসল ফাইলের নাম রাখো।',
        '`path.join("uploads", safeName)` রিটার্ন করো।',
        'খালি নাম হলে এরর throw করো।',
      ],
      tasksEn: [
        'Strip parent segments using `path.basename(filename)`.',
        'Join the sanitized filename inside `"uploads"` with `path.join()`.',
        'Throw an Error when the resulting filename is empty.',
      ],
      starterCode: `import path from 'node:path'

export function safeUploadPath(filename) {
  // prevent ../../etc/passwd
}`,
      solutionCode: `import path from 'node:path'

export function safeUploadPath(filename) {
  const safeName = path.basename(String(filename).trim())
  if (!safeName) throw new Error('Invalid filename')
  return path.join('uploads', safeName)
}`,
      hintBn: '`path.basename("../../secret.env")` সরাসরি `"secret.env"` ফেরত দিয়ে `../` অংশটা কেটে দেয়!',
      hintEn: '`path.basename("../../secret.env")` strips traversal prefixes down to `"secret.env"`.',
    },
  },
  'events-streams': {
    shortTitleBn: 'Events ও Streams',
    shortTitleEn: 'Events & Streams',
    exercise: {
      promptBn:
        'একটি কাস্টম `EventEmitter` চ্যানেলে ইভেন্ট emit করে দেখো একাধিক লিসেনার কীভাবে একসাথে সাড়া দেয়।',
      promptEn:
        'Fire a simulated event and watch multiple subscribed listeners react simultaneously.',
      nodeExample: `import { EventEmitter } from 'node:events'

const bus = new EventEmitter()
bus.on('signup', (email) => console.log('Send welcome to', email))
bus.on('signup', (email) => console.log('Log analytics for', email))
bus.emit('signup', 'sadia@example.com')`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 7px; padding: 7px 12px; background: #84cc16; color: #1a2e05; font-weight: 800; cursor: pointer; }
  ul { margin: 10px 0 0; padding-left: 18px; color: #a3e635; font-size: 12px; line-height: 1.7; }
</style>
<button onclick="fire()">emit('signup')</button>
<ul id="log"></ul>
<script>
  const listeners = [
    (e) => 'Email service → welcome sent to ' + e,
    (e) => 'Analytics → recorded signup for ' + e,
  ];
  function fire() {
    const ul = document.getElementById('log');
    ul.innerHTML = '';
    listeners.forEach((fn) => {
      const li = document.createElement('li');
      li.textContent = fn('sadia@example.com');
      ul.appendChild(li);
    });
  }
</script>`,
      solutionCode: `import { EventEmitter } from 'node:events'

const bus = new EventEmitter()
bus.on('signup', (email) => console.log('Welcome:', email))
bus.on('signup', (email) => console.log('Analytics:', email))
bus.emit('signup', 'sadia@example.com')`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'প্রোডাকশন কোডে দুটি স্ট্রিম জোড়া লাগাতে `reader.pipe(writer)`-এর চেয়ে কোন আধুনিক ফাংশনটি বেশি নিরাপদ?',
          questionEn: 'Which modern helper is safer than `.pipe()` for connecting streams with proper error cleanup?',
          explanationBn: '`node:stream/promises`-এর `pipeline()` এরর হলে স্বয়ংক্রিয়ভাবে সব স্ট্রিম বন্ধ করে দেয় ও Promise রিজেক্ট করে।',
          explanationEn: '`pipeline()` from `node:stream/promises` forwards errors and destroys streams safely.',
          options: [
            { textBn: '`pipeline()` (`node:stream/promises`)', textEn: '`pipeline()` (`node:stream/promises`)', isCorrect: true },
            { textBn: '`fs.copySync()`', textEn: '`fs.copySync()`', isCorrect: false },
            { textBn: '`setTimeout()`', textEn: '`setTimeout()`', isCorrect: false },
            { textBn: '`JSON.parse()`', textEn: '`JSON.parse()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '`pipeline()` ব্যবহার করে একটি async ফাংশন লেখো যা বড় ফাইল `src` থেকে `dest`-এ কম মেমোরিতে কপি করবে।',
      briefEn:
        'Write an async `copyLargeFile(src, dest)` function using `createReadStream`, `createWriteStream`, and `pipeline`.',
      tasksBn: [
        '`node:fs` থেকে `createReadStream` ও `createWriteStream` ইম্পোর্ট করো।',
        '`node:stream/promises` থেকে `pipeline` ইম্পোর্ট করো।',
        '`await pipeline(createReadStream(src), createWriteStream(dest))` চালাও।',
      ],
      tasksEn: [
        'Import `createReadStream` and `createWriteStream` from `node:fs`.',
        'Import `pipeline` from `node:stream/promises`.',
        'Return `await pipeline(createReadStream(src), createWriteStream(dest))`.',
      ],
      starterCode: `export async function copyLargeFile(src, dest) {
  // use streams + pipeline
}`,
      solutionCode: `import { createReadStream, createWriteStream } from 'node:fs'
import { pipeline } from 'node:stream/promises'

export async function copyLargeFile(src, dest) {
  await pipeline(createReadStream(src), createWriteStream(dest))
}`,
      hintBn: '`pipeline()` ব্যবহার করলে `try/catch`-এর মাধ্যমেই স্ট্রিম এরর ধরা যায়!',
      hintEn: 'Because `pipeline()` returns a Promise, standard `try/catch` handles stream failures cleanly.',
    },
  },
  'buffers-binary': {
    shortTitleBn: 'Buffers',
    shortTitleEn: 'Buffers',
    exercise: {
      promptBn:
        'একটি স্ট্রিংকে Base64 এনকোড এবং আবার UTF-8 স্ট্রিংয়ে ফিরিয়ে আনার প্রক্রিয়াটি দেখে নাও।',
      promptEn:
        'Round-trip a string through Base64 encoding and decode it back to UTF-8.',
      nodeExample: `const encoded = Buffer.from('devschool:token').toString('base64')
const decoded = Buffer.from(encoded, 'base64').toString('utf8')
console.log(encoded, '→', decoded)`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  input { background: #020617; border: 1px solid #334155; color: #fff; padding: 6px 8px; border-radius: 6px; width: 200px; }
  #out { margin-top: 10px; color: #86efac; font-size: 12px; line-height: 1.6; }
</style>
<input id="s" value="devschool:token" oninput="rt()" />
<div id="out"></div>
<script>
  function rt() {
    const s = document.getElementById('s').value;
    const enc = btoa(unescape(encodeURIComponent(s)));
    const dec = decodeURIComponent(escape(atob(enc)));
    document.getElementById('out').innerHTML = 'Base64: ' + enc + '<br>Decoded: ' + dec;
  }
  rt();
</script>`,
      solutionCode: `export function toBase64(text) {
  return Buffer.from(text, 'utf8').toString('base64')
}
export function fromBase64(encoded) {
  return Buffer.from(encoded, 'base64').toString('utf8')
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো বাংলা অক্ষর (যেমন `"ক"`) UTF-8 এনকোডিংয়ে সাধারণত কত বাইট জায়গা নেয়?',
          questionEn: 'How many bytes does a single Bangla character like `"ক"` typically occupy in UTF-8?',
          explanationBn: 'ASCII অক্ষর ১ বাইট নেয়, কিন্তু বাংলা অক্ষরগুলো UTF-8 এ ৩ বাইট জায়গা নেয়।',
          explanationEn: 'Unlike 1-byte ASCII letters, Bangla characters take 3 bytes each in UTF-8.',
          options: [
            { textBn: '৩ বাইট', textEn: '3 bytes', isCorrect: true },
            { textBn: '১ বাইট', textEn: '1 byte', isCorrect: false },
            { textBn: '৮ বাইট', textEn: '8 bytes', isCorrect: false },
            { textBn: '০ বাইট', textEn: '0 bytes', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `basicAuthHeader(user, pass)` ফাংশন লেখো যা `Buffer` দিয়ে HTTP Basic Authorization হেডার তৈরি করবে।',
      briefEn:
        'Build a `basicAuthHeader(user, pass)` helper using `Buffer` to encode credentials into Base64.',
      tasksBn: [
        '`user:pass` ফরম্যাটে স্ট্রিং তৈরি করো।',
        '`Buffer.from(..., "utf8").toString("base64")` দিয়ে এনকোড করো।',
        '`Basic <encoded>` স্ট্রিং রিটার্ন করো।',
      ],
      tasksEn: [
        'Format credentials as `${user}:${pass}`.',
        'Encode via `Buffer.from(..., "utf8").toString("base64")`.',
        'Return `"Basic " + encoded`.',
      ],
      starterCode: `export function basicAuthHeader(user, pass) {
  // return 'Basic ...'
}`,
      solutionCode: `export function basicAuthHeader(user, pass) {
  const token = Buffer.from(\`\${user}:\${pass}\`, 'utf8').toString('base64')
  return \`Basic \${token}\`
}`,
      hintBn: 'Base64 এনক্রিপশন নয় — তাই Basic Auth সবসময় HTTPS-এর ওপরই ব্যবহার করতে হয়!',
      hintEn: 'Base64 is reversible encoding, not encryption—always send auth headers over HTTPS.',
    },
  },
  'env-config': {
    shortTitleBn: 'Env (.env)',
    shortTitleEn: 'Env (.env)',
    exercise: {
      promptBn:
        'অ্যাপ চালু হওয়ার আগেই `process.env`-এর দরকারি মানগুলো চেক করার প্যাটার্নটি নিচে দেখে নাও।',
      promptEn:
        'Practice failing fast when a required environment variable is missing at startup.',
      nodeExample: `function requireEnv(key) {
  const val = process.env[key]
  if (!val) throw new Error(\`Missing env var: \${key}\`)
  return val
}
const dbUrl = requireEnv('DATABASE_URL')`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #res { margin-top: 10px; font-size: 13px; }
</style>
<button onclick="sim('')">Missing Secret</button>
<button onclick="sim('prod-secret-key')">Present Secret</button>
<div id="res">Choose a state above.</div>
<script>
  function sim(v) {
    const el = document.getElementById('res');
    if (!v) {
      el.style.color = '#fb7185';
      el.textContent = 'Thrown: Error: Missing env var: JWT_SECRET (server stopped safely)';
    } else {
      el.style.color = '#86efac';
      el.textContent = 'OK — JWT_SECRET loaded securely.';
    }
  }
</script>`,
      solutionCode: `export function requireEnv(key) {
  const value = process.env[key]
  if (!value) {
    throw new Error(\`Missing required env variable: \${key}\`)
  }
  return value
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'অ্যাপ চালু হওয়ার সময় কোনো জরুরি `.env` ভ্যারিয়েবল মিসিং থাকলে কোনটি ভালো অভ্যাস?',
          questionEn: 'What is the safest behavior when a required env variable like `JWT_SECRET` is missing on boot?',
          explanationBn: 'হার্ডকোডেড ডিফল্ট সিক্রেট না দিয়ে সার্ভার শুরুতেই স্পষ্ট এরর দিয়ে বন্ধ করে দেওয়া (fail fast) সবচেয়ে নিরাপদ।',
          explanationEn: 'Fail fast by throwing a clear error instead of falling back to weak hardcoded secrets.',
          options: [
            { textBn: 'স্পষ্ট এরর throw করে স্টার্টআপ থামিয়ে দেওয়া (fail fast)', textEn: 'Throw a clear error and stop startup immediately', isCorrect: true },
            { textBn: '`"secret123"` ডিফল্ট হিসেবে বসিয়ে দেওয়া', textEn: 'Fall back to `"secret123"`', isCorrect: false },
            { textBn: 'কোনো এরর ছাড়াই চলতে দেওয়া', textEn: 'Ignore it silently', isCorrect: false },
            { textBn: 'সিক্রেটটি রেসপন্স JSON-এ পাঠিয়ে দেওয়া', textEn: 'Print all secrets in API responses', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `loadConfig()` ফাংশন লেখো যা `PORT` (ডিফল্ট 3000) ও বাধ্যতামূলক `DATABASE_URL` পড়ে রিটার্ন করবে।',
      briefEn:
        'Create a `loadConfig()` module that parses `PORT` (default `3000`) and validates that `DATABASE_URL` exists.',
      tasksBn: [
        '`PORT` না থাকলে `3000` নাও এবং `Number()` দিয়ে সংখ্যায় কনভার্ট করো।',
        '`DATABASE_URL` খালি হলে স্পষ্ট এরর throw করো।',
        '`{ port, databaseUrl, nodeEnv }` অবজেক্ট রিটার্ন করো।',
      ],
      tasksEn: [
        'Parse `process.env.PORT` with a fallback of `3000`.',
        'Throw an Error if `process.env.DATABASE_URL` is missing.',
        'Return `{ port, databaseUrl, nodeEnv }`.',
      ],
      starterCode: `export function loadConfig() {
  // read process.env safely
}`,
      solutionCode: `export function loadConfig() {
  const port = Number(process.env.PORT ?? 3000)
  const databaseUrl = process.env.DATABASE_URL
  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required')
  }
  return {
    port,
    databaseUrl,
    nodeEnv: process.env.NODE_ENV ?? 'development',
  }
}`,
      hintBn: '`process.env`-এর সব মান স্ট্রিং আকারে আসে — তাই `PORT` সবসময় `Number()` করবে!',
      hintEn: 'Every `process.env` value is a string—convert numeric settings like `PORT` with `Number()`.',
    },
  },
  'http-server': {
    shortTitleBn: 'HTTP Server',
    shortTitleEn: 'HTTP Server',
    exercise: {
      promptBn:
        'একটি বিল্ট-ইন `http.createServer` রাউটার কীভাবে `/`, `/health`, ও অজানা পাথে `404` রিটার্ন করে তা পরীক্ষা করো।',
      promptEn:
        'Test how a raw `node:http` server routes `/`, `/health`, and unknown paths to `404`.',
      nodeExample: `import http from 'node:http'

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    return res.end(JSON.stringify({ ok: true }))
  }
  res.writeHead(404)
  res.end('Not Found')
})`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #res { margin-top: 10px; color: #86efac; font-size: 13px; }
</style>
<button onclick="req('/health')">/health</button>
<button onclick="req('/')">/</button>
<button onclick="req('/unknown')">/unknown</button>
<div id="res">Click an endpoint</div>
<script>
  function req(p) {
    const out = document.getElementById('res');
    if (p === '/health') out.textContent = '200 OK → {"ok":true}';
    else if (p === '/') out.textContent = '200 OK → Welcome';
    else out.textContent = '404 Not Found → Route missing';
  }
</script>`,
      solutionCode: `import http from 'node:http'

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    return res.end(JSON.stringify({ ok: true }))
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' })
  res.end('Not Found')
})
server.listen(3000)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো `if` ব্লকের ভেতরে `res.end(...)` পাঠানোর পর ফাংশন থেকে বেরিয়ে আসতে কোন কীওয়ার্ড দেওয়া ভালো?',
          questionEn: 'Why should you put `return` before `res.end(...)` inside an early route branch?',
          explanationBn: '`return` না দিলে নিচের কোডও চলবে এবং আবার `res.writeHead()`/`res.end()` কল হলে "headers already sent" এরর আসবে।',
          explanationEn: 'Returning immediately prevents falling through and throwing `ERR_HTTP_HEADERS_SENT`.',
          options: [
            { textBn: '`return` (যাতে নিচের কোড আবার রেসপন্স না পাঠায়)', textEn: '`return` to stop fallthrough responses', isCorrect: true },
            { textBn: '`break`', textEn: '`break`', isCorrect: false },
            { textBn: '`await`', textEn: '`await`', isCorrect: false },
            { textBn: '`continue`', textEn: '`continue`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'বিল্ট-ইন `node:http` দিয়ে একটি সার্ভার লেখো যা `/time` রাউটে বর্তমান ISO সময় JSON আকারে পাঠাবে এবং অন্য সব রাউটে `404` দেবে।',
      briefEn:
        'Create a raw `node:http` server serving `{ time: ISOString }` on `GET /time` and `404` everywhere else.',
      tasksBn: [
        '`req.method === "GET" && req.url === "/time"` চেক করো।',
        '`200` স্ট্যাটাস ও `application/json` হেডার দিয়ে বর্তমান সময় পাঠাও।',
        'বাকি সব রিকোয়েস্টে `404` পাঠাও।',
      ],
      tasksEn: [
        'Match `req.method === "GET" && req.url === "/time"`.',
        'Return `200` with `Content-Type: application/json` and `new Date().toISOString()`.',
        'Respond with `404` JSON error for all other paths.',
      ],
      starterCode: `import http from 'node:http'

const server = http.createServer((req, res) => {
  // handle GET /time
})
server.listen(3000)`,
      solutionCode: `import http from 'node:http'

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  if (req.method === 'GET' && req.url === '/time') {
    res.writeHead(200)
    return res.end(JSON.stringify({ time: new Date().toISOString() }))
  }
  res.writeHead(404)
  res.end(JSON.stringify({ error: 'Not Found' }))
})
server.listen(3000)`,
      hintBn: 'যেকোনো ব্রাঞ্চে `return res.end(...)` দিলে `ERR_HTTP_HEADERS_SENT` বাগ আর হবে না!',
      hintEn: 'Always `return` after sending a response so the handler exits immediately.',
    },
  },
  'urls-query': {
    shortTitleBn: 'URLs ও Query',
    shortTitleEn: 'URLs & Query',
    exercise: {
      promptBn:
        'একটি প্যাজিনেশন query (`page` ও `limit`) পড়ে নিরাপদ সংখ্যায় রূপান্তর করার অনুশীলন করো।',
      promptEn:
        'Practice parsing `page` and `limit` query strings with safe numeric defaults.',
      nodeExample: `const url = new URL('/api/posts?page=2&limit=20', 'http://localhost')
const page = Math.max(1, Number(url.searchParams.get('page') ?? 1))
const limit = Math.min(50, Math.max(1, Number(url.searchParams.get('limit') ?? 10)))`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  input { background: #020617; border: 1px solid #334155; color: #fff; padding: 6px 8px; border-radius: 6px; width: 220px; }
  #out { margin-top: 10px; color: #86efac; font-size: 13px; }
</style>
<input id="q" value="?page=2&limit=100" oninput="go()" />
<div id="out"></div>
<script>
  function go() {
    const sp = new URLSearchParams(document.getElementById('q').value);
    const page = Math.max(1, Number(sp.get('page') || 1) || 1);
    const limit = Math.min(50, Math.max(1, Number(sp.get('limit') || 10) || 10));
    document.getElementById('out').textContent = 'page=' + page + ', limit=' + limit + ' (capped at 50)';
  }
  go();
</script>`,
      solutionCode: `export function parsePagination(reqUrl) {
  const url = new URL(reqUrl, 'http://localhost')
  const page = Math.max(1, Number(url.searchParams.get('page') ?? 1) || 1)
  const limit = Math.min(50, Math.max(1, Number(url.searchParams.get('limit') ?? 10) || 10))
  return { page, limit }
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো query key URL-এ না থাকলে `url.searchParams.get("missing")` কী রিটার্ন করে?',
          questionEn: 'What does `url.searchParams.get("missing")` return when the parameter is absent?',
          explanationBn: 'কোনো প্যারামিটার না থাকলে `URLSearchParams.get()` সবসময় `null` ফেরত দেয়।',
          explanationEn: '`searchParams.get()` returns `null` when no matching key exists.',
          options: [
            { textBn: '`null`', textEn: '`null`', isCorrect: true },
            { textBn: '`""` (খালি স্ট্রিং)', textEn: '`""` (empty string)', isCorrect: false },
            { textBn: '`false`', textEn: '`false`', isCorrect: false },
            { textBn: 'এরর throw করে', textEn: 'Throws a TypeError', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `parseFilter(reqUrl)` হেল্পার লেখো যা `q` (ছাঁটা স্ট্রিং), `page` (ন্যূনতম 1), এবং `limit` (সর্বোচ্চ 50) রিটার্ন করবে।',
      briefEn:
        'Write `parseFilter(reqUrl)` extracting trimmed `q`, clamped `page >= 1`, and `limit` between `1` and `50`.',
      tasksBn: [
        '`new URL(reqUrl, "http://localhost")` ব্যবহার করো।',
        '`q` প্যারামিটার `.trim()` করে না থাকলে `""` দাও।',
        '`limit` সবসময় `1` থেকে `50`-এর মধ্যে সীমাবদ্ধ রাখো।',
      ],
      tasksEn: [
        'Parse via `new URL(reqUrl, "http://localhost")`.',
        'Default trimmed `q` to `""`.',
        'Clamp `limit` to `[1, 50]` and `page` to `>= 1`.',
      ],
      starterCode: `export function parseFilter(reqUrl) {
  // return { q, page, limit }
}`,
      solutionCode: `export function parseFilter(reqUrl) {
  const { searchParams } = new URL(reqUrl, 'http://localhost')
  const q = (searchParams.get('q') ?? '').trim()
  const page = Math.max(1, Number(searchParams.get('page') ?? 1) || 1)
  const rawLimit = Number(searchParams.get('limit') ?? 10) || 10
  const limit = Math.min(50, Math.max(1, rawLimit))
  return { q, page, limit }
}`,
      hintBn: '`limit` সবসময় সর্বোচ্চ সীমা (যেমন ৫০) দিয়ে আটকে রাখা উচিত যাতে কেউ `?limit=1000000` পাঠিয়ে সার্ভার স্লো করতে না পারে!',
      hintEn: 'Always cap `limit` server-side so callers cannot request a million rows in one query.',
    },
  },
  'http-methods': {
    shortTitleBn: 'Methods ও Status',
    shortTitleEn: 'Methods & Status',
    exercise: {
      promptBn:
        'বিভিন্ন CRUD কাজের সাথে সঠিক HTTP Method ও Status Code মিলিয়ে দেখে নাও।',
      promptEn:
        'Verify which HTTP verb and status code pair cleanly with each CRUD action.',
      nodeExample: `// GET    /api/notes     → 200 OK
// POST   /api/notes     → 201 Created
// PATCH  /api/notes/:id → 200 OK
// DELETE /api/notes/:id → 204 No Content`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 9px; background: #1e293b; border: 1px solid #334155; color: #86efac; margin-right: 5px; cursor: pointer; }
  #out { margin-top: 10px; font-size: 13px; color: #cbd5e1; }
</style>
<button onclick="m('list')">List Notes</button>
<button onclick="m('create')">Create Note</button>
<button onclick="m('patch')">Rename Note</button>
<button onclick="m('del')">Delete Note</button>
<div id="out">Select an action</div>
<script>
  const map = {
    list: 'GET /api/notes → 200 OK',
    create: 'POST /api/notes → 201 Created',
    patch: 'PATCH /api/notes/42 → 200 OK',
    del: 'DELETE /api/notes/42 → 204 No Content',
  };
  function m(k) { document.getElementById('out').textContent = map[k]; }
</script>`,
      solutionCode: `const CRUD = {
  read: { method: 'GET', status: 200 },
  create: { method: 'POST', status: 201 },
  updatePartial: { method: 'PATCH', status: 200 },
  remove: { method: 'DELETE', status: 204 },
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো নোটের শুধু `title` ফিল্ডটা আপডেট করতে (বাকি ফিল্ড না বদলে) কোন HTTP method সবচেয়ে মানানসই?',
          questionEn: 'Which HTTP method is best for updating only the `title` field of an existing resource?',
          explanationBn: '`PATCH` আংশিক আপডেটের জন্য ব্যবহৃত হয়; `PUT` পুরো রিসোর্সটি রিপ্লেস করে।',
          explanationEn: '`PATCH` performs partial updates without replacing unchanged fields.',
          options: [
            { textBn: '`PATCH`', textEn: '`PATCH`', isCorrect: true },
            { textBn: '`DELETE`', textEn: '`DELETE`', isCorrect: false },
            { textBn: '`GET`', textEn: '`GET`', isCorrect: false },
            { textBn: '`HEAD`', textEn: '`HEAD`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `methodNotAllowed(res, allowed)` হেল্পার লেখো যেটি ভুল HTTP method এলে `405` স্ট্যাটাস ও `Allow` হেডার পাঠাবে।',
      briefEn:
        'Create a `methodNotAllowed(res, allowed)` helper returning `405` with the standard `Allow` header.',
      tasksBn: [
        '`Allow` হেডারে `allowed.join(", ")` বসাও।',
        'স্ট্যাটাস কোড `405` দাও।',
        'JSON এরর `{ error: "Method Not Allowed" }` পাঠাও।',
      ],
      tasksEn: [
        'Set the `Allow` header to `allowed.join(", ")`.',
        'Respond with HTTP status `405`.',
        'Send `{ error: "Method Not Allowed" }` as JSON.',
      ],
      starterCode: `export function methodNotAllowed(res, allowed) {
  // set Allow header & 405
}`,
      solutionCode: `export function methodNotAllowed(res, allowed) {
  res.writeHead(405, {
    Allow: allowed.join(', '),
    'Content-Type': 'application/json; charset=utf-8',
  })
  res.end(JSON.stringify({ error: 'Method Not Allowed' }))
}`,
      hintBn: 'HTTP স্পেক অনুযায়ী `405` রেসপন্সে সবসময় `Allow` হেডার দেওয়া ভালো অভ্যাস।',
      hintEn: 'Include the `Allow` header on `405` responses so clients know which verbs are supported.',
    },
  },
  'json-apis': {
    shortTitleBn: 'JSON APIs',
    shortTitleEn: 'JSON APIs',
    exercise: {
      promptBn:
        'একটি ইনকামিং JSON স্ট্রিং পার্স করার আগে খালি বডি ও ভাঙা JSON নিরাপদভাবে হ্যান্ডেল করার আচরণ দেখো।',
      promptEn:
        'Test safe JSON parsing for empty bodies, valid objects, and malformed payloads.',
      nodeExample: `try {
  const payload = raw.trim() ? JSON.parse(raw) : {}
  sendJson(res, 200, { ok: true, payload })
} catch {
  sendJson(res, 400, { error: 'Invalid JSON' })
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  #out { margin-top: 10px; font-size: 13px; }
</style>
<button onclick="t('')">Empty</button>
<button onclick="t('{\\"ok\\":true}')">Valid JSON</button>
<button onclick="t('{bad')">Broken JSON</button>
<div id="out">Pick a payload</div>
<script>
  function t(raw) {
    const out = document.getElementById('out');
    try {
      const data = raw.trim() ? JSON.parse(raw) : {};
      out.style.color = '#86efac';
      out.textContent = '200 OK → ' + JSON.stringify(data);
    } catch {
      out.style.color = '#fb7185';
      out.textContent = '400 Bad Request → Invalid JSON';
    }
  }
</script>`,
      solutionCode: `export async function readJsonBody(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  if (!raw) return {}
  return JSON.parse(raw)
}`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বডি স্ট্রিমের একাধিক `Buffer` chunk নিরাপদভাবে জোড়া লাগিয়ে স্ট্রিং বানাতে কোন মেথড ব্যবহার করা উচিত?',
          questionEn: 'Which `Buffer` method safely merges incoming request chunks before decoding UTF-8?',
          explanationBn: '`Buffer.concat(chunks).toString("utf8")` মাল্টি-বাইট UTF-8 অক্ষর (যেমন বাংলা/ইমোজি) ভেঙে যাওয়া আটকায়।',
          explanationEn: '`Buffer.concat(chunks).toString("utf8")` prevents splitting multi-byte UTF-8 characters across chunk boundaries.',
          options: [
            { textBn: '`Buffer.concat(chunks).toString("utf8")`', textEn: '`Buffer.concat(chunks).toString("utf8")`', isCorrect: true },
            { textBn: '`chunks.sort()`', textEn: '`chunks.sort()`', isCorrect: false },
            { textBn: '`chunks.pop()`', textEn: '`chunks.pop()`', isCorrect: false },
            { textBn: '`Math.sum(chunks)`', textEn: '`Math.sum(chunks)`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `readJsonBody(req, maxBytes = 1024 * 100)` ফাংশন লেখো যেটি ১০০KB-এর বেশি বড় রিকোয়েস্ট এলে সাথে সাথে এরর দেবে।',
      briefEn:
        'Guard `readJsonBody(req, maxBytes)` against oversized request bodies by rejecting payloads exceeding the byte limit.',
      tasksBn: [
        'প্রতিটি chunk-এর `chunk.length` যোগ করে `total` হিসাব করো।',
        '`total > maxBytes` হলে `Error("Payload too large")` throw করো।',
        'সীমার ভেতরে থাকলে `Buffer.concat(chunks)` দিয়ে UTF-8 ও `JSON.parse()` করো।',
      ],
      tasksEn: [
        'Track total byte length across incoming stream chunks.',
        'Throw an Error when `total > maxBytes`.',
        'Concatenate buffers and parse JSON once the stream ends.',
      ],
      starterCode: `export async function readJsonBody(req, maxBytes = 100_000) {
  // track size and parse JSON
}`,
      solutionCode: `export async function readJsonBody(req, maxBytes = 100_000) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > maxBytes) {
      throw new Error('Payload too large')
    }
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  return raw ? JSON.parse(raw) : {}
}`,
      hintBn: 'বডির সাইজ সীমাবদ্ধ রাখলে কেউ বিশাল JSON পাঠিয়ে সার্ভারের মেমোরি শেষ করতে পারবে না!',
      hintEn: 'Capping body size protects your Node server from memory exhaustion attacks.',
    },
  },
  'async-errors': {
    shortTitleBn: 'Async Errors',
    shortTitleEn: 'Async Errors',
    exercise: {
      promptBn:
        '`Promise.all` ও `Promise.allSettled`-এর পার্থক্য নিচের বাটনে ক্লিক করে দেখে নাও।',
      promptEn:
        'Compare how `Promise.all` fails fast while `Promise.allSettled` reports every individual outcome.',
      nodeExample: `const results = await Promise.allSettled([
  Promise.resolve('user ok'),
  Promise.reject(new Error('avatar failed')),
])
// returns both fulfilled & rejected entries`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  button { border: none; border-radius: 6px; padding: 6px 10px; background: #84cc16; color: #1a2e05; font-weight: 800; margin-right: 6px; cursor: pointer; }
  pre { margin: 10px 0 0; padding: 10px; background: #020617; border: 1px solid #1e293b; border-radius: 8px; color: #86efac; font-size: 12px; white-space: pre-wrap; }
</style>
<button onclick="runAll()">Promise.all</button>
<button onclick="runSettled()">Promise.allSettled</button>
<pre id="out">Click to compare...</pre>
<script>
  const jobs = () => [Promise.resolve('Email OK'), Promise.reject('SMS Failed')];
  async function runAll() {
    try { await Promise.all(jobs()); }
    catch (e) { document.getElementById('out').textContent = 'Rejected immediately: ' + e; }
  }
  async function runSettled() {
    const r = await Promise.allSettled(jobs());
    document.getElementById('out').textContent = JSON.stringify(r, null, 2);
  }
</script>`,
      solutionCode: `const results = await Promise.allSettled([sendEmail(), sendSms()])
const failed = results.filter((r) => r.status === 'rejected')
console.log('Failed count:', failed.length)`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একাধিক async কাজের একটি ব্যর্থ হলেও বাকিগুলোর ফলাফল জানতে কোন মেথডটি ব্যবহার করবে?',
          questionEn: 'Which Promise combinator returns every job’s status even if one rejects?',
          explanationBn: '`Promise.allSettled()` কোনোটি reject হলেও থামে না — প্রতিটির `fulfilled` বা `rejected` রিপোর্ট দেয়।',
          explanationEn: '`Promise.allSettled()` waits for every promise and reports both successes and failures.',
          options: [
            { textBn: '`Promise.allSettled()`', textEn: '`Promise.allSettled()`', isCorrect: true },
            { textBn: '`Promise.all()`', textEn: '`Promise.all()`', isCorrect: false },
            { textBn: '`Promise.resolve()`', textEn: '`Promise.resolve()`', isCorrect: false },
            { textBn: '`Promise.reject()`', textEn: '`Promise.reject()`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `AppError` ক্লাস এবং `formatError(err)` হেল্পার লেখো যা known `AppError` হলে তার `statusCode` ও `message` পাঠাবে, নইলে নিরাপদ `500` রিটার্ন করবে।',
      briefEn:
        'Write an `AppError` class and `formatError(err)` helper returning custom status codes for known errors and a safe `500` otherwise.',
      tasksBn: [
        '`AppError` ক্লাসে `statusCode` প্রপার্টি সংরক্ষণ করো।',
        '`err instanceof AppError` হলে `{ status: err.statusCode, message: err.message }` রিটার্ন করো।',
        'অন্য যেকোনো এররে `{ status: 500, message: "Internal server error" }` দাও।',
      ],
      tasksEn: [
        'Extend `Error` with `statusCode` on `AppError`.',
        'Return `{ status: err.statusCode, message: err.message }` for `AppError` instances.',
        'Mask unknown errors behind `{ status: 500, message: "Internal server error" }`.',
      ],
      starterCode: `export class AppError extends Error {}

export function formatError(err) {
  // return { status, message }
}`,
      solutionCode: `export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message)
    this.statusCode = statusCode
  }
}

export function formatError(err) {
  if (err instanceof AppError) {
    return { status: err.statusCode, message: err.message }
  }
  return { status: 500, message: 'Internal server error' }
}`,
      hintBn: '`instanceof AppError` চেক করলে কখনোই অপ্রত্যাশিত ডাটাবেস এরর ক্লায়েন্টে লিক হবে না!',
      hintEn: 'Checking `instanceof AppError` guarantees internal stack messages never leak externally.',
    },
  },
}
