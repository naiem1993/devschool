import type { NodeChapterDef } from './types'

export const NODE_BATCH_02: NodeChapterDef[] = [
  {
    slug: 'fs-module',
    groupKey: 'node-core',
    sortOrder: 6,
    titleBn: 'File System (node:fs/promises)',
    titleEn: 'File System (node:fs/promises)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ব্রাউজার নিরাপত্তা কারণে তোমার কম্পিউটারের ফাইল সরাসরি ছুঁতে পারে না। কিন্তু Node.js-এ বিল্ট-ইন **\`node:fs/promises\`** মডিউল দিয়ে তুমি ফাইল পড়া, লেখা, আপডেট ও ডিলিট করতে পারো \`async/await\` ব্যবহার করেই।

## জরুরি ফাইল অপারেশনগুলো

| মেথড | কাজ |
|---|---|
| \`readFile(path, 'utf8')\` | পুরো ফাইল টেক্সট আকারে পড়ে |
| \`writeFile(path, data)\` | নতুন ফাইল তৈরি বা আগেরটি রিপ্লেস করে |
| \`appendFile(path, line)\` | ফাইলের শেষে নতুন লাইন যোগ করে |
| \`unlink(path)\` | একটি ফাইল ডিলিট করে |
| \`mkdir(dir, { recursive: true })\` | না থাকলে ফোল্ডার (নেস্টেডসহ) বানিয়ে নেয় |

\`\`\`text
import { readFile, writeFile, appendFile } from 'node:fs/promises'

await writeFile('notes.txt', 'First note\\n', 'utf8')
await appendFile('notes.txt', 'Second note\\n', 'utf8')
const content = await readFile('notes.txt', 'utf8')
console.log(content)
\`\`\`

[[important]]
\`readFile\`-এ **\`'utf8'\`** এনকোডিং না দিলে Node তোমাকে স্ট্রিংয়ের বদলে একটি কাঁচা **\`Buffer\`** (\`<Buffer 48 65 ...>\`) ফেরত দেবে!
[[/important]]

## TryIt: ভার্চুয়াল ফাইল সিস্টেম সিমুলেটর

নিচের বাটনগুলোতে ক্লিক করে দেখো কীভাবে \`writeFile\`, \`appendFile\`, \`readFile\`, ও \`unlink\` কাজ করে।

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: none; border-radius: 7px; padding: 7px 10px; background: #84cc16; color: #1a2e05; font-size: 12px; font-weight: 800; cursor: pointer; }
  button.del { background: #f43f5e; color: #fff; }
  pre { margin: 0; padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; color: #a3e635; font-size: 12px; min-height: 70px; white-space: pre-wrap; }
</style>

<div class="btns">
  <button onclick="op('write')">writeFile</button>
  <button onclick="op('append')">appendFile</button>
  <button onclick="op('read')">readFile('utf8')</button>
  <button class="del" onclick="op('unlink')">unlink</button>
</div>
<pre id="out">Virtual file: (empty)</pre>

<script>
  let file = null;
  function op(type) {
    const out = document.getElementById('out');
    if (type === 'write') {
      file = 'Hello Node.js\\n';
      out.textContent = 'Wrote notes.txt:\\n' + file;
    } else if (type === 'append') {
      file = (file ?? '') + 'New line added\\n';
      out.textContent = 'Appended notes.txt:\\n' + file;
    } else if (type === 'read') {
      out.textContent = file === null ? 'Error ENOENT: file does not exist' : 'Content:\\n' + file;
    } else {
      file = null;
      out.textContent = 'Deleted notes.txt';
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Browsers lock down your hard drive for safety; Node.js unlocks it cleanly through **\`node:fs/promises\`**. Using \`async/await\`, you can read, write, append, create directories, and remove files without freezing the Event Loop.

## Core Async File Helpers

| Method | Behavior |
|---|---|
| \`readFile(path, 'utf8')\` | Reads the whole file as a UTF-8 string |
| \`writeFile(path, data)\` | Creates or overwrites a file |
| \`appendFile(path, line)\` | Adds content to the end of a file |
| \`unlink(path)\` | Deletes a file |
| \`mkdir(dir, { recursive: true })\` | Creates nested folders safely if missing |

\`\`\`text
import { readFile, writeFile, appendFile } from 'node:fs/promises'

await writeFile('notes.txt', 'First note\\n', 'utf8')
await appendFile('notes.txt', 'Second note\\n', 'utf8')
const content = await readFile('notes.txt', 'utf8')
console.log(content)
\`\`\`

[[important]]
Forget **\`'utf8'\`** inside \`readFile()\` and Node hands back raw bytes (**\`Buffer\`**) instead of readable text.
[[/important]]

## Try a Virtual File System

Click each async helper below to watch the simulated file state change.

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .btns { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  button { border: none; border-radius: 7px; padding: 7px 10px; background: #84cc16; color: #1a2e05; font-size: 12px; font-weight: 800; cursor: pointer; }
  button.del { background: #f43f5e; color: #fff; }
  pre { margin: 0; padding: 12px; border-radius: 10px; background: #020617; border: 1px solid #1e293b; color: #a3e635; font-size: 12px; min-height: 70px; white-space: pre-wrap; }
</style>

<div class="btns">
  <button onclick="op('write')">writeFile</button>
  <button onclick="op('append')">appendFile</button>
  <button onclick="op('read')">readFile('utf8')</button>
  <button class="del" onclick="op('unlink')">unlink</button>
</div>
<pre id="out">Virtual file: (empty)</pre>

<script>
  let file = null;
  function op(type) {
    const out = document.getElementById('out');
    if (type === 'write') {
      file = 'Hello Node.js\\n';
      out.textContent = 'Wrote notes.txt:\\n' + file;
    } else if (type === 'append') {
      file = (file ?? '') + 'New line added\\n';
      out.textContent = 'Appended notes.txt:\\n' + file;
    } else if (type === 'read') {
      out.textContent = file === null ? 'Error ENOENT: file does not exist' : 'Content:\\n' + file;
    } else {
      file = null;
      out.textContent = 'Deleted notes.txt';
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`await readFile("notes.txt")` লিখলে (`"utf8"` ছাড়া) কোন ধরনের ডেটা ফেরত আসে?',
        questionEn: 'What does `await readFile("notes.txt")` return when you omit the `"utf8"` encoding?',
        explanationBn: 'এনকোডিং উল্লেখ না করলে Node.js বাইনারি ডেটা হিসেবে একটি `Buffer` অবজেক্ট রিটার্ন করে।',
        explanationEn: 'Without an explicit text encoding, `readFile()` returns a raw binary `Buffer`.',
        options: [
          { textBn: 'একটি `Buffer` অবজেক্ট', textEn: 'A raw `Buffer` object', isCorrect: true },
          { textBn: 'একটি JSON অবজেক্ট', textEn: 'A parsed JSON object', isCorrect: false },
          { textBn: 'ফাইলের লাইনগুলোর অ্যারে', textEn: 'An array of text lines', isCorrect: false },
          { textBn: '`null`', textEn: '`null`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফাইলের আগের লেখা না মুছে শেষে নতুন লাইন যোগ করতে কোন মেথডটি ব্যবহার করবে?',
        questionEn: 'Which `node:fs/promises` helper adds text to the end of a file without overwriting existing content?',
        explanationBn: '`appendFile()` আগের কন্টেন্ট অক্ষুণ্ণ রেখে শেষে নতুন ডেটা যোগ করে।',
        explanationEn: '`appendFile()` preserves existing content and appends new data at the end.',
        options: [
          { textBn: '`appendFile()`', textEn: '`appendFile()`', isCorrect: true },
          { textBn: '`writeFile()`', textEn: '`writeFile()`', isCorrect: false },
          { textBn: '`unlink()`', textEn: '`unlink()`', isCorrect: false },
          { textBn: '`mkdir()`', textEn: '`mkdir()`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'path-os',
    groupKey: 'node-core',
    sortOrder: 7,
    titleBn: 'path & os Modules',
    titleEn: 'path & os Modules',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Windows-এ ফোল্ডার পাথে থাকে ব্যাকস্ল্যাশ (\`\\\`), আর Linux/macOS-এ ফরোয়ার্ড স্ল্যাশ (\`/\`)! তাই হাতে \`dir + '/' + file\` জোড়া দিলে ক্রস-প্ল্যাটফর্ম বাগ হয়। এই ঝামেলা মেটাতে আছে বিল্ট-ইন **\`node:path\`** আর সিস্টেম তথ্য জানার জন্য **\`node:os\`**।

## \`node:path\`-এর প্রয়োজনীয় ফাংশন

\`\`\`text
import path from 'node:path'

path.join('uploads', '2026', 'photo.png') // OS অনুযায়ী সঠিক স্ল্যাশ
path.resolve('src', 'server.js')          // সম্পূর্ণ absolute পাথ
path.extname('report.pdf')                // '.pdf'
path.basename('/a/b/index.js')            // 'index.js'
\`\`\`

[[tip]]
ES Module-এ পুরোনো \`__dirname\` থাকে না। আধুনিক Node.js 20.11+ এ সরাসরি **\`import.meta.dirname\`** ও **\`import.meta.filename\`** ব্যবহার করতে পারো!
[[/tip]]

## \`node:os\` দিয়ে সিস্টেম তথ্য

\`\`\`text
import os from 'node:os'

console.log(os.platform())        // 'linux', 'win32', 'darwin'
console.log(os.cpus().length)     // কতটি CPU কোর
console.log(os.freemem())         // খালি RAM (বাইটে)
\`\`\`

## TryIt: ক্রস-প্ল্যাটফর্ম পাথ বিল্ডার

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  select, input { background: #020617; border: 1px solid #334155; color: #fff; padding: 6px 8px; border-radius: 6px; margin-right: 6px; }
  #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 13px; }
</style>

<select id="os" onchange="calc()">
  <option value="/">Linux / macOS (/)</option>
  <option value="\\">Windows (\\)</option>
</select>
<input id="f" value="avatar.png" oninput="calc()" />
<div id="out"></div>

<script>
  function calc() {
    const sep = document.getElementById('os').value;
    const f = document.getElementById('f').value.trim() || 'file.txt';
    const joined = ['public', 'uploads', f].join(sep);
    const dot = f.lastIndexOf('.');
    const ext = dot >= 0 ? f.slice(dot) : '(none)';
    document.getElementById('out').textContent = 'path.join → ' + joined + '  |  extname → ' + ext;
  }
  calc();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Hardcoding \`/\` or \`\\\` inside file paths breaks the moment your teammate opens the repo on Windows or deploys to Linux. Node’s built-in **\`node:path\`** module joins paths safely everywhere, while **\`node:os\`** exposes handy machine metrics.

## Everyday \`node:path\` Helpers

\`\`\`text
import path from 'node:path'

path.join('uploads', '2026', 'photo.png') // OS-safe separator
path.resolve('src', 'server.js')          // absolute path from cwd
path.extname('report.pdf')                // '.pdf'
path.basename('/a/b/index.js')            // 'index.js'
\`\`\`

[[tip]]
Legacy \`__dirname\` is unavailable in ES Modules. On Node.js 20.11+, use **\`import.meta.dirname\`** and **\`import.meta.filename\`** directly.
[[/tip]]

## Quick Machine Stats via \`node:os\`

\`\`\`text
import os from 'node:os'

console.log(os.platform())        // 'linux', 'win32', 'darwin'
console.log(os.cpus().length)     // logical CPU core count
console.log(os.freemem())         // free RAM in bytes
\`\`\`

## Try the Cross-Platform Path Builder

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: monospace; color: #f8fafc; }
  select, input { background: #020617; border: 1px solid #334155; color: #fff; padding: 6px 8px; border-radius: 6px; margin-right: 6px; }
  #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 13px; }
</style>

<select id="os" onchange="calc()">
  <option value="/">Linux / macOS (/)</option>
  <option value="\\">Windows (\\)</option>
</select>
<input id="f" value="avatar.png" oninput="calc()" />
<div id="out"></div>

<script>
  function calc() {
    const sep = document.getElementById('os').value;
    const f = document.getElementById('f').value.trim() || 'file.txt';
    const joined = ['public', 'uploads', f].join(sep);
    const dot = f.lastIndexOf('.');
    const ext = dot >= 0 ? f.slice(dot) : '(none)';
    document.getElementById('out').textContent = 'path.join → ' + joined + '  |  extname → ' + ext;
  }
  calc();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ফাংশনটি অপারেটিং সিস্টেম অনুযায়ী নিরাপদভাবে ফোল্ডার ও ফাইলের নাম জোড়া লাগায়?',
        questionEn: 'Which helper safely joins path segments using the host OS separator?',
        explanationBn: '`path.join()` স্বয়ংক্রিয়ভাবে Linux/macOS-এ `/` ও Windows-এ `\\` ব্যবহার করে এবং বাড়তি স্ল্যাশ পরিষ্কার করে।',
        explanationEn: '`path.join()` normalizes separators automatically for both Windows and POSIX systems.',
        options: [
          { textBn: '`path.join()`', textEn: '`path.join()`', isCorrect: true },
          { textBn: '`path.concat()`', textEn: '`path.concat()`', isCorrect: false },
          { textBn: '`os.join()`', textEn: '`os.join()`', isCorrect: false },
          { textBn: '`fs.merge()`', textEn: '`fs.merge()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`path.extname("invoice.2026.pdf")` কী রিটার্ন করবে?',
        questionEn: 'What does `path.extname("invoice.2026.pdf")` return?',
        explanationBn: '`path.extname()` শেষের ডটসহ এক্সটেনশন (`".pdf"`) ফেরত দেয়।',
        explanationEn: '`path.extname()` returns the extension starting at the last dot (`".pdf"`).',
        options: [
          { textBn: '`".pdf"`', textEn: '`".pdf"`', isCorrect: true },
          { textBn: '`"pdf"`', textEn: '`"pdf"`', isCorrect: false },
          { textBn: '`".2026.pdf"`', textEn: '`".2026.pdf"`', isCorrect: false },
          { textBn: '`"invoice"`', textEn: '`"invoice"`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'events-streams',
    groupKey: 'node-core',
    sortOrder: 8,
    titleBn: 'EventEmitter & Streams',
    titleEn: 'EventEmitter & Streams',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো একটি **2GB** ভিডিও ফাইল ইউজারকে পাঠাতে হবে। পুরো ফাইল \`readFile()\` দিয়ে RAM-এ তুললে সার্ভার ক্র্যাশ করতে বাধ্য! তাই Node.js ব্যবহার করে **Streams** — যা ছোট ছোট টুকরায় (**chunks**) ডেটা পড়ে ও পাঠায়, ঠিক পানির পাইপের মতো।

## ১. EventEmitter (কাস্টম ইভেন্ট)

\`\`\`text
import { EventEmitter } from 'node:events'

const bus = new EventEmitter()
bus.on('order:created', (id) => {
  console.log('Email queued for order', id)
})
bus.emit('order:created', 402)
\`\`\`

## ২. Streams দিয়ে বড় ফাইল কপি (\`pipe\`)

\`\`\`text
import { createReadStream, createWriteStream } from 'node:fs'

const reader = createReadStream('big-video.mp4')
const writer = createWriteStream('copy.mp4')

reader.pipe(writer) // RAM খরচ মাত্র কয়েক KB!
\`\`\`

[[tip]]
প্রোডাকশন কোডে এরর হ্যান্ডলিং নিরাপদ রাখতে \`reader.pipe(writer)\`-এর বদলে \`node:stream/promises\`-এর **\`await pipeline(reader, writer)\`** ব্যবহার করা আরও নিরাপদ।
[[/tip]]

## TryIt: Stream Chunk সিমুলেটর

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  button { border: none; border-radius: 8px; padding: 8px 14px; background: #84cc16; color: #1a2e05; font-weight: 800; font-size: 12px; cursor: pointer; }
  .bar { height: 14px; border-radius: 999px; background: #1e293b; overflow: hidden; margin: 12px 0 8px; }
  .fill { height: 100%; width: 0%; background: #84cc16; transition: width 0.2s; }
  #log { font-family: monospace; font-size: 12px; color: #a3e635; }
</style>

<button type="button" onclick="stream()">Start Streaming 5 Chunks</button>
<div class="bar"><div id="fill" class="fill"></div></div>
<div id="log">Idle — memory used: 0 KB</div>

<script>
  let timer = null;
  function stream() {
    clearInterval(timer);
    let i = 0;
    const fill = document.getElementById('fill');
    const log = document.getElementById('log');
    fill.style.width = '0%';
    timer = setInterval(() => {
      i++;
      fill.style.width = (i * 20) + '%';
      log.textContent = 'Received chunk ' + i + '/5 (64 KB buffer reused)';
      if (i >= 5) {
        clearInterval(timer);
        log.textContent += ' — Stream finished!';
      }
    }, 350);
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `If ten users download a **2 GB** video through \`readFile()\`, your server runs out of RAM instantly. Node.js solves this with **Streams**—moving data in tiny reusable chunks rather than loading entire files into memory at once.

## 1. Custom Events via \`EventEmitter\`

\`\`\`text
import { EventEmitter } from 'node:events'

const bus = new EventEmitter()
bus.on('order:created', (id) => {
  console.log('Email queued for order', id)
})
bus.emit('order:created', 402)
\`\`\`

## 2. Copying Large Files with Streams

\`\`\`text
import { createReadStream, createWriteStream } from 'node:fs'

const reader = createReadStream('big-video.mp4')
const writer = createWriteStream('copy.mp4')

reader.pipe(writer) // Constant tiny memory footprint
\`\`\`

[[tip]]
In production apps, prefer **\`await pipeline(reader, writer)\`** from \`node:stream/promises\` so stream errors and cleanup propagate reliably.
[[/tip]]

## Try the Chunk Streaming Visualizer

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  button { border: none; border-radius: 8px; padding: 8px 14px; background: #84cc16; color: #1a2e05; font-weight: 800; font-size: 12px; cursor: pointer; }
  .bar { height: 14px; border-radius: 999px; background: #1e293b; overflow: hidden; margin: 12px 0 8px; }
  .fill { height: 100%; width: 0%; background: #84cc16; transition: width 0.2s; }
  #log { font-family: monospace; font-size: 12px; color: #a3e635; }
</style>

<button type="button" onclick="stream()">Start Streaming 5 Chunks</button>
<div class="bar"><div id="fill" class="fill"></div></div>
<div id="log">Idle — memory used: 0 KB</div>

<script>
  let timer = null;
  function stream() {
    clearInterval(timer);
    let i = 0;
    const fill = document.getElementById('fill');
    const log = document.getElementById('log');
    fill.style.width = '0%';
    timer = setInterval(() => {
      i++;
      fill.style.width = (i * 20) + '%';
      log.textContent = 'Received chunk ' + i + '/5 (64 KB buffer reused)';
      if (i >= 5) {
        clearInterval(timer);
        log.textContent += ' — Stream finished!';
      }
    }, 350);
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় ফাইল (যেমন 2GB ভিডিও) প্রসেস করতে `readFile()`-এর বদলে Stream ব্যবহার করা হয় কেন?',
        questionEn: 'Why should you stream huge files instead of loading them via `readFile()`?',
        explanationBn: 'Stream পুরো ফাইল RAM-এ না তুলে ছোট ছোট chunk আকারে প্রসেস করে, তাই মেমোরি খরচ খুব কম থাকে।',
        explanationEn: 'Streams process small chunks incrementally so memory usage stays low and constant.',
        options: [
          { textBn: 'কম RAM ব্যবহার করে ছোট chunk আকারে ডেটা পাঠায়', textEn: 'Processes data in small chunks with low memory usage', isCorrect: true },
          { textBn: 'ফাইলের সাইজ অর্ধেক করে দেয়', textEn: 'Cuts file size in half automatically', isCorrect: false },
          { textBn: 'CSS স্টাইল যোগ করে', textEn: 'Adds CSS styles to the file', isCorrect: false },
          { textBn: 'শুধু HTML ফাইলে কাজ করে', textEn: 'Works only with HTML files', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`EventEmitter`-এ কোনো ইভেন্ট চালু (fire) করতে কোন মেথডটি কল করা হয়?',
        questionEn: 'Which `EventEmitter` method triggers registered listeners for an event?',
        explanationBn: '`on()` দিয়ে লিসেনার বসানো হয় আর `emit()` দিয়ে ইভেন্ট চালু করা হয়।',
        explanationEn: '`on()` subscribes listeners while `emit()` fires the event with optional payload arguments.',
        options: [
          { textBn: '`emit()`', textEn: '`emit()`', isCorrect: true },
          { textBn: '`pipe()`', textEn: '`pipe()`', isCorrect: false },
          { textBn: '`listen()`', textEn: '`listen()`', isCorrect: false },
          { textBn: '`trigger()`', textEn: '`trigger()`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'buffers-binary',
    groupKey: 'node-core',
    sortOrder: 9,
    titleBn: 'Buffers & Binary Basics',
    titleEn: 'Buffers & Binary Basics',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `নেটওয়ার্ক, ছবি, PDF, কিংবা ফাইল — কম্পিউটারের ভেতর সবকিছুই শেষ পর্যন্ত **কাঁচা বাইট (binary bytes)**। Node.js-এ সেই বাইটগুলো মেমোরিতে ধরে রাখার স্পেশাল অবজেক্ট হলো **\`Buffer\`**।

## দরকারি \`Buffer\` কাজগুলো

\`\`\`text
// স্ট্রিং → Buffer
const buf = Buffer.from('Hello', 'utf8')
console.log(buf)                   // <Buffer 48 65 6c 6c 6f>
console.log(buf.length)            // 5 bytes

// Base64 এনকোডিং / ডিকোডিং
const b64 = buf.toString('base64') // 'SGVsbG8='
console.log(Buffer.from(b64, 'base64').toString('utf8')) // 'Hello'
\`\`\`

[[warn]]
বাংলা বা ইমোজি লেখার ক্ষেত্রে **\`str.length\` আর \`Buffer.byteLength(str)\` এক নয়!** যেমন \`"ক"\` দেখতে ১টি অক্ষর হলেও UTF-8 এ এটি **৩ বাইট** জায়গা নেয়।
[[/warn]]

## TryIt: টেক্সট → Hex Bytes ও Base64 কনভার্টার

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 8px 10px; border-radius: 8px; margin-bottom: 10px; }
  pre { margin: 0; padding: 12px; border-radius: 8px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 12px; line-height: 1.6; white-space: pre-wrap; }
</style>

<input id="txt" value="Hello" oninput="conv()" />
<pre id="out"></pre>

<script>
  function conv() {
    const s = document.getElementById('txt').value;
    const bytes = new TextEncoder().encode(s);
    const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join(' ');
    const bin = Array.from(bytes).map((b) => String.fromCharCode(b)).join('');
    document.getElementById('out').textContent =
      'Byte length: ' + bytes.length + ' (JS .length: ' + s.length + ')\\nHex bytes:   <' + hex + '>\\nBase64:      ' + btoa(bin);
  }
  conv();
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Images, PDFs, TCP packets, and UTF-8 files all move around as raw bytes. Node.js provides the global **\`Buffer\`** class (built on \`Uint8Array\`) to inspect, allocate, and convert binary data effortlessly.

## Everyday \`Buffer\` Recipes

\`\`\`text
const buf = Buffer.from('Hello', 'utf8')
console.log(buf)                   // <Buffer 48 65 6c 6c 6f>
console.log(buf.length)            // 5 bytes

// Base64 round-trip
const b64 = buf.toString('base64') // 'SGVsbG8='
console.log(Buffer.from(b64, 'base64').toString('utf8')) // 'Hello'
\`\`\`

[[warn]]
Characters don’t always equal bytes! In UTF-8, emojis and non-ASCII scripts take **2 to 4 bytes** per symbol—so use **\`Buffer.byteLength(str)\`** when calculating HTTP \`Content-Length\`, not \`str.length\`.
[[/warn]]

## Try the Live Byte & Base64 Inspector

Type English letters, Bangla text, or an emoji and compare JS \`.length\` against real UTF-8 byte length.

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 8px 10px; border-radius: 8px; margin-bottom: 10px; }
  pre { margin: 0; padding: 12px; border-radius: 8px; background: #020617; border: 1px solid #1e293b; color: #86efac; font-size: 12px; line-height: 1.6; white-space: pre-wrap; }
</style>

<input id="txt" value="Hello" oninput="conv()" />
<pre id="out"></pre>

<script>
  function conv() {
    const s = document.getElementById('txt').value;
    const bytes = new TextEncoder().encode(s);
    const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join(' ');
    const bin = Array.from(bytes).map((b) => String.fromCharCode(b)).join('');
    document.getElementById('out').textContent =
      'Byte length: ' + bytes.length + ' (JS .length: ' + s.length + ')\\nHex bytes:   <' + hex + '>\\nBase64:      ' + btoa(bin);
  }
  conv();
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTTP `Content-Length` বা বাইনারি সাইজ মাপতে কোনটি ব্যবহার করা সঠিক?',
        questionEn: 'Which call gives the accurate UTF-8 byte count for a string containing emojis or Bangla text?',
        explanationBn: '`str.length` অক্ষর/UTF-16 কোড ইউনিট গোনে, কিন্তু `Buffer.byteLength(str, "utf8")` আসল বাইট সংখ্যা দেয়।',
        explanationEn: '`Buffer.byteLength(str, "utf8")` measures true UTF-8 byte size accurately.',
        options: [
          { textBn: '`Buffer.byteLength(str, "utf8")`', textEn: '`Buffer.byteLength(str, "utf8")`', isCorrect: true },
          { textBn: '`str.length`', textEn: '`str.length`', isCorrect: false },
          { textBn: '`str.trim()`', textEn: '`str.trim()`', isCorrect: false },
          { textBn: '`JSON.stringify(str)`', textEn: '`JSON.stringify(str)`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`Buffer.from("Hello").toString("base64")` কোন ধরনের কাজে সবচেয়ে বেশি ব্যবহৃত হয়?',
        questionEn: 'What does `buf.toString("base64")` do to binary data?',
        explanationBn: 'Base64 বাইনারি বাইটগুলোকে নিরাপদ ASCII টেক্সটে রূপান্তর করে যাতে HTTP/JSON বা ইমেইলের মাধ্যমে পাঠানো যায়।',
        explanationEn: 'Base64 encodes binary bytes into ASCII-safe text for JSON payloads, URLs, or headers.',
        options: [
          { textBn: 'বাইনারি ডেটাকে নিরাপদ টেক্সট ফরম্যাটে এনকোড করে', textEn: 'Encodes raw bytes into ASCII-safe text', isCorrect: true },
          { textBn: 'পাসওয়ার্ড হ্যাশ করে সুরক্ষিত রাখে', textEn: 'Securely hashes user passwords', isCorrect: false },
          { textBn: 'ফাইল ডিলিট করে দেয়', textEn: 'Deletes temporary files', isCorrect: false },
          { textBn: 'JavaScript কম্পাইল করে', textEn: 'Compiles TypeScript to JS', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'env-config',
    groupKey: 'node-core',
    sortOrder: 10,
    titleBn: 'Environment Variables (.env)',
    titleEn: 'Environment Variables (.env)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ডাটাবেস পাসওয়ার্ড, JWT সিক্রেট বা API Key — কখনোই সরাসরি কোডের ভেতর লিখে GitHub-এ পুশ করবে না! এই গোপন ও পরিবেশভিত্তিক মানগুলো রাখা হয় **\`.env\`** ফাইলে এবং কোড থেকে পড়া হয় **\`process.env\`** দিয়ে।

## আধুনিক Node.js-এ \`.env\` লোড (প্যাকেজ ছাড়াই!)

\`\`\`text
// .env (কখনো Git-এ কমিট করবে না!)
PORT=3000
NODE_ENV=development
DATABASE_URL=postgres://user:pass@localhost:5432/app

// Terminal (Node.js 20.6+ বিল্ট-ইন!)
node --env-file=.env src/server.js

// src/server.js
const port = Number(process.env.PORT ?? 3000)
console.log('Listening on', port)
\`\`\`

[[important]]
সবসময় \`.gitignore\`-এ **\`.env\`** রাখো, আর টিম মেম্বারদের জন্য আসল পাসওয়ার্ড ছাড়া একটি **\`.env.example\`** ফাইল কমিট করো!
[[/important]]

## TryIt: নিরাপদ Config ভ্যালিডেটর

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  label { display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 7px 9px; border-radius: 7px; margin-bottom: 10px; font-family: monospace; }
  button { border: none; border-radius: 7px; background: #84cc16; color: #1a2e05; font-weight: 800; padding: 7px 12px; cursor: pointer; font-size: 12px; }
  #res { margin-top: 10px; font-family: monospace; font-size: 12px; color: #86efac; }
</style>

<label>PORT</label>
<input id="p" value="3000" />
<label>DATABASE_URL</label>
<input id="d" value="postgres://localhost/devschool" />
<button onclick="check()">Validate Config</button>
<div id="res">Click Validate Config</div>

<script>
  function check() {
    const p = Number(document.getElementById('p').value);
    const d = document.getElementById('d').value.trim();
    const res = document.getElementById('res');
    if (!Number.isInteger(p) || p <= 0) {
      res.style.color = '#fb7185';
      res.textContent = 'Error: PORT must be a positive integer';
    } else if (!d.startsWith('postgres://')) {
      res.style.color = '#fb7185';
      res.textContent = 'Error: DATABASE_URL is missing or invalid';
    } else {
      res.style.color = '#86efac';
      res.textContent = 'OK — server ready on port ' + p;
    }
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Hardcoding database passwords, API keys, or JWT secrets directly in source files is one of the fastest ways to leak credentials. Keep secrets and environment-specific settings in **\`.env\`** and read them via **\`process.env\`**.

## Built-In \`.env\` Loading (Node.js 20.6+)

\`\`\`text
// .env (NEVER commit!)
PORT=3000
NODE_ENV=development
DATABASE_URL=postgres://user:pass@localhost:5432/app

// Terminal — no dotenv package required
node --env-file=.env src/server.js

// src/server.js
const port = Number(process.env.PORT ?? 3000)
console.log('Listening on', port)
\`\`\`

[[important]]
Always ignore **\`.env\`** in \`.gitignore\`, and commit a blank template **\`.env.example\`** so teammates know which variables to fill in.
[[/important]]

## Try Validating Startup Config

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  label { display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px; }
  input { width: 100%; box-sizing: border-box; background: #020617; border: 1px solid #334155; color: #fff; padding: 7px 9px; border-radius: 7px; margin-bottom: 10px; font-family: monospace; }
  button { border: none; border-radius: 7px; background: #84cc16; color: #1a2e05; font-weight: 800; padding: 7px 12px; cursor: pointer; font-size: 12px; }
  #res { margin-top: 10px; font-family: monospace; font-size: 12px; color: #86efac; }
</style>

<label>PORT</label>
<input id="p" value="3000" />
<label>DATABASE_URL</label>
<input id="d" value="postgres://localhost/devschool" />
<button onclick="check()">Validate Config</button>
<div id="res">Click Validate Config</div>

<script>
  function check() {
    const p = Number(document.getElementById('p').value);
    const d = document.getElementById('d').value.trim();
    const res = document.getElementById('res');
    if (!Number.isInteger(p) || p <= 0) {
      res.style.color = '#fb7185';
      res.textContent = 'Error: PORT must be a positive integer';
    } else if (!d.startsWith('postgres://')) {
      res.style.color = '#fb7185';
      res.textContent = 'Error: DATABASE_URL is missing or invalid';
    } else {
      res.style.color = '#86efac';
      res.textContent = 'OK — server ready on port ' + p;
    }
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ফাইলটি Git-এ কমিট করা নিরাপদ এবং অন্য ডেভেলপারদের জন্য দরকারি?',
        questionEn: 'Which environment file is safe and recommended to commit to Git?',
        explanationBn: '`.env.example`-এ কোনো আসল পাসওয়ার্ড থাকে না, শুধু কীগুলোর নাম থাকে — তাই টিম মেম্বাররা সহজে সেটআপ করতে পারে।',
        explanationEn: '`.env.example` documents required keys without exposing real secrets.',
        options: [
          { textBn: '`.env.example` (আসল পাসওয়ার্ড ছাড়া)', textEn: '`.env.example` (placeholders only)', isCorrect: true },
          { textBn: '`.env` (লাইভ ডাটাবেস পাসওয়ার্ডসহ)', textEn: '`.env` with live credentials', isCorrect: false },
          { textBn: '`.env.production`', textEn: '`.env.production`', isCorrect: false },
          { textBn: '`secrets.json`', textEn: '`secrets.json`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'আলাদা `dotenv` প্যাকেজ ছাড়াই Node.js 20.6+ এ `.env` ফাইল লোড করার ফ্ল্যাগ কোনটি?',
        questionEn: 'Which built-in Node.js flag loads a `.env` file natively without installing `dotenv`?',
        explanationBn: '`node --env-file=.env server.js` বিল্ট-ইনভাবেই `.env` ফাইল পড়ে `process.env`-এ বসিয়ে দেয়।',
        explanationEn: 'Passing `--env-file=.env` parses variables into `process.env` natively.',
        options: [
          { textBn: '`--env-file=.env`', textEn: '`--env-file=.env`', isCorrect: true },
          { textBn: '`--load-secrets`', textEn: '`--load-secrets`', isCorrect: false },
          { textBn: '`--config-json`', textEn: '`--config-json`', isCorrect: false },
          { textBn: '`--dotenv-enable`', textEn: '`--dotenv-enable`', isCorrect: false },
        ],
      },
    ],
  },
]
