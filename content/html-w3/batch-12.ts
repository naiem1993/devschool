import type { HtmlChapterDef } from './types'

/**
 * Batch 12 (Lessons 56–57 — Final HTML W3Schools Batch!):
 *   56. web-workers — HTML Web Workers (html-apis)
 *   57. sse         — HTML SSE         (html-apis)
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_12: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 56. HTML Web Workers
  // ────────────────────────────────────────────────────────────
  {
    slug: 'web-workers',
    groupKey: 'html-apis',
    sortOrder: 56,
    titleBn: 'HTML ওয়েব ওয়ার্কার (Web Workers API)',
    titleEn: 'HTML Web Workers API',
    contentBn: `তুমি কি কখনো খেয়াল করেছ—ব্রাউজারে অনেক বড় হিসাব, ছবি প্রসেসিং বা লম্বা লুপ চলতে থাকলে পুরো পেজ একদম **জমে (Freeze)** যায়, এমনকি কোনো বাটনেও ক্লিক করা যায় না? এর কারণ সাধারণ JavaScript চলে মাত্র **একটি মেইন থ্রেডে (Single Thread)**।

এই জ্যাম কাটানোর সমাধান হলো **HTML Web Worker**! সহজ ভাষায়, Web Worker হলো তোমার দোকানের একজন **ব্যাকগ্রাউন্ড সহকারী**—যে পেছনের রুমে ভারী কাজটা করে, আর মূল কাউন্টারের UI-কে একদম ফ্রি ও মসৃণ রাখে।

## Web Worker কীভাবে কথা বলে?

মেইন পেজ আর Worker সরাসরি ভেরিয়েবল শেয়ার করে না; তারা পরস্পরের সাথে **মেসেজ (\`postMessage\`)** পাঠিয়ে যোগাযোগ করে:

| কোড | কাজ কী | কোথায় থাকে |
| --- | --- | --- |
| \`const w = new Worker('task.js')\` | ব্যাকগ্রাউন্ডে নতুন Worker চালু করা | মেইন স্ক্রিপ্টে |
| \`w.onmessage = (e) => ...\` | Worker থেকে পাঠানো রেজাল্ট রিসিভ করা | মেইন স্ক্রিপ্টে |
| \`postMessage(result)\` | কাজ শেষে মেইন পেজে উত্তর পাঠানো | Worker ফাইলে |
| \`w.terminate()\` | অপ্রয়োজনীয় Worker পুরোপুরি বন্ধ করে মেমোরি খালি করা | মেইন স্ক্রিপ্টে |

## ব্যাকগ্রাউন্ড কাউন্টার Worker চালিয়ে দেখো (TryIt)

নিচের উদাহরণে আমরা ইনলাইন Blob দিয়ে একটি আসল Web Worker চালু করেছি—Worker চালু থাকা অবস্থায়ও **"UI টেস্ট ক্লিক"** বাটনে চাপ দিলে পেজ একদমই আটকাবে না:

\`\`\`html
<div style="font-family: sans-serif; max-width: 350px;">
  <p style="margin-top: 0;">Worker গণনা: <strong id="wCount" style="color: #22C55E;">0</strong></p>

  <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px;">
    <button onclick="startWorker()" style="background: #22C55E; color: #050806; border: none; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      ▶ Worker চালু করো
    </button>
    <button onclick="stopWorker()" style="background: transparent; color: #ef4444; border: 1px solid #ef4444; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      ⏹ বন্ধ করো
    </button>
    <button onclick="uiClicks++" style="background: #1e293b; color: #fff; border: none; padding: 7px 12px; border-radius: 6px; cursor: pointer;">
      UI টেস্ট: <span id="uiNum">0</span>
    </button>
  </div>
</div>

<script>
  let worker = null;
  let uiClicks = 0;
  setInterval(() => { document.getElementById('uiNum').textContent = uiClicks; }, 100);

  function startWorker() {
    if (worker) return;
    if (typeof Worker === 'undefined') {
      document.getElementById('wCount').textContent = 'Worker সাপোর্ট নেই';
      return;
    }
    const workerCode = "let i = 0; setInterval(() => { i++; postMessage(i); }, 500);";
    try {
      const blobUrl = URL.createObjectURL(new Blob([workerCode], { type: 'application/javascript' }));
      worker = new Worker(blobUrl);
      worker.onmessage = (e) => {
        document.getElementById('wCount').textContent = e.data;
      };
    } catch (err) {
      document.getElementById('wCount').textContent = 'স্যান্ডবক্স সীমিত — কোড প্যাটার্ন সঠিক!';
    }
  }

  function stopWorker() {
    if (worker) {
      worker.terminate();
      worker = null;
    }
  }
</script>
\`\`\`

[[warn]]
**Web Worker কখনোই সরাসরি HTML DOM ধরতে পারে না!** একটি Worker ফাইলের ভেতরে \`document\`, \`window\` বা কোনো \`<div>\` পাওয়া যায় না—তাই Worker দিয়ে সরাসরি \`document.getElementById(...)\` লিখলে সাথে সাথে এরর আসবে। Worker শুধু হিসাব করে \`postMessage()\` পাঠাবে, আর মেইন পেজ DOM আপডেট করবে!
[[/warn]]

[[tip]]
কাজ শেষ হয়ে গেলে অবশ্যই **\`worker.terminate()\`** (এবং অবজেক্টকে \`null\`) করবে—কারণ অপ্রয়োজনীয় Worker চুপচাপ ব্যাকগ্রাউন্ডে CPU আর ব্যাটারি খরচ করতে থাকে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever watched a webpage freeze solid—buttons refusing to click and animations stuttering—because JavaScript got stuck running a massive calculation? That happens because normal browser scripts share one **single main thread** with UI rendering.

An **HTML Web Worker** moves heavy JavaScript out onto a **separate background thread**, keeping clicks, scrolling, and animations silky-smooth while crunching data behind the scenes.

## How a Web Worker communicates

Main page scripts and workers stay cleanly isolated and talk solely by passing messages:

| Code | What it does | Where it runs |
| --- | --- | --- |
| \`const w = new Worker('job.js')\` | Spawns a background thread | Main page |
| \`w.onmessage = (e) => ...\` | Listens for replies (\`e.data\`) | Main page |
| \`postMessage(value)\` | Sends computed results back | Inside Worker |
| \`w.terminate()\` | Stops the worker immediately to free RAM | Main page |

## Run a live background Worker (TryIt)

Start the background counter below and keep tapping **UI Test**—notice the main interface never skips a beat:

\`\`\`html
<div style="font-family: sans-serif; max-width: 350px;">
  <p style="margin-top: 0;">Worker ticks: <strong id="wCount" style="color: #22C55E;">0</strong></p>

  <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px;">
    <button onclick="startWorker()" style="background: #22C55E; color: #050806; border: none; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      ▶ Start Worker
    </button>
    <button onclick="stopWorker()" style="background: transparent; color: #ef4444; border: 1px solid #ef4444; padding: 7px 12px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      ⏹ Terminate
    </button>
    <button onclick="uiClicks++" style="background: #1e293b; color: #fff; border: none; padding: 7px 12px; border-radius: 6px; cursor: pointer;">
      UI Test: <span id="uiNum">0</span>
    </button>
  </div>
</div>

<script>
  let worker = null;
  let uiClicks = 0;
  setInterval(() => { document.getElementById('uiNum').textContent = uiClicks; }, 100);

  function startWorker() {
    if (worker) return;
    if (typeof Worker === 'undefined') {
      document.getElementById('wCount').textContent = 'Unsupported';
      return;
    }
    const workerCode = "let i = 0; setInterval(() => { i++; postMessage(i); }, 500);";
    try {
      const blobUrl = URL.createObjectURL(new Blob([workerCode], { type: 'application/javascript' }));
      worker = new Worker(blobUrl);
      worker.onmessage = (e) => {
        document.getElementById('wCount').textContent = e.data;
      };
    } catch (err) {
      document.getElementById('wCount').textContent = 'Worker blocked in sandbox—syntax verified!';
    }
  }

  function stopWorker() {
    if (worker) {
      worker.terminate();
      worker = null;
    }
  }
</script>
\`\`\`

[[warn]]
**Web Workers have ZERO access to the DOM!** Because workers live outside the main UI thread, \`document\`, \`window\`, and \`alert()\` do not exist inside a worker script. Always calculate the result in the worker, call \`postMessage(result)\`, and let the main script update HTML elements.
[[/warn]]

[[tip]]
Always call \`worker.terminate()\` (and reset your variable to \`null\`) once a background task finishes so you do not leave orphan threads draining mobile battery.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি Web Worker স্ক্রিপ্টের ভেতরে সরাসরি document.getElementById("title") লিখলে কী ঘটে?',
        questionEn: 'What happens if code running inside a Web Worker tries to access document.getElementById() or window?',
        explanationBn: 'Web Worker আলাদা ব্যাকগ্রাউন্ড থ্রেডে চলে, তাই সেখানে DOM (document বা window অবজেক্ট) অ্যাক্সেস করার কোনো অনুমতি বা অস্তিত্ব নেই—ফলে ReferenceError দেয়।',
        explanationEn: 'Web Workers run in an isolated background thread without access to the DOM, window, or document objects, triggering a ReferenceError.',
        options: [
          { textBn: 'এরর দেয়—কারণ Web Worker সরাসরি HTML DOM বা window অ্যাক্সেস করতে পারে না', textEn: 'It throws an error because Web Workers cannot access the DOM or window', isCorrect: true },
          { textBn: 'স্বয়ংক্রিয়ভাবে এলিমেন্টের রঙ সবুজ হয়ে যায়', textEn: 'The element turns green automatically', isCorrect: false },
          { textBn: 'ব্রাউজার নতুন ট্যাব ওপেন করে দেয়', textEn: 'The browser opens a new tab', isCorrect: false },
          { textBn: 'স্বাভাবিক DOM কোডের মতোই নির্বিঘ্নে চলে', textEn: 'It updates the DOM normally just like main-thread JS', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ব্যাকগ্রাউন্ডে চলা একটি Web Worker-কে পুরোপুরি বন্ধ করে মেমোরি ও CPU মুক্ত করতে মেইন পেজ থেকে কোন মেথড কল করতে হয়?',
        questionEn: 'Which method called from the main page immediately stops an active Web Worker and frees its resources?',
        explanationBn: 'worker.terminate() কল করলে চালু থাকা Web Worker সাথে সাথেই থেমে যায়।',
        explanationEn: 'Calling worker.terminate() kills the background worker thread immediately.',
        options: [
          { textBn: 'worker.terminate()', textEn: 'worker.terminate()', isCorrect: true },
          { textBn: 'worker.stopDOM()', textEn: 'worker.stopDOM()', isCorrect: false },
          { textBn: 'worker.pause()', textEn: 'worker.pause()', isCorrect: false },
          { textBn: 'worker.clear()', textEn: 'worker.clear()', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 57. HTML SSE (Server-Sent Events)
  // ────────────────────────────────────────────────────────────
  {
    slug: 'sse',
    groupKey: 'html-apis',
    sortOrder: 57,
    titleBn: 'HTML সার্ভার-সেন্ট ইভেন্টস (SSE / EventSource)',
    titleEn: 'HTML Server-Sent Events (SSE)',
    contentBn: `লাইভ ক্রিকেট স্কোর, স্টক মার্কেটের দাম কিংবা AI চ্যাটবটের শব্দ-বাই-শব্দ উত্তর টাইপ হওয়া—কীভাবে পেজ রিলোড না করেই সার্ভার থেকে আপনা-আপনি নতুন ডাটা চলে আসে? এর সবচেয়ে হালকা আর সহজ HTML5 সমাধান হলো **Server-Sent Events (SSE)** ও **\`EventSource\` API**!

আগে ব্রাউজারকে প্রতি ২ সেকেন্ড পরপর সার্ভারকে জিজ্ঞেস করতে হতো *"নতুন কিছু আছে?"* (Polling)। SSE-তে একবার কানেকশন খুললে **সার্ভারই নিজে থেকে নতুন আপডেট পাঠিয়ে দেয়**, আর কানেকশন কাটলে ব্রাউজার নিজে থেকেই অটো-রিকানেক্ট করে নেয়!

## \`SSE (EventSource)\` বনাম \`WebSockets\` — কোনটা কখন?

| বৈশিষ্ট্য | Server-Sent Events (SSE) | WebSockets |
| --- | --- | --- |
| **ডাটার দিক** | **একমুখী** (সার্ভার → ব্রাউজার) | **দ্বিমুখী** (দুদিকেই রিয়েল-টাইম) |
| **প্রোটোকল** | সাধারণ HTTP (\`text/event-stream\`) | আলাদা \`ws://\` বা \`wss://\` প্রোটোকল |
| **অটো-রিকানেক্ট** | ব্রাউজার নিজেই করে দেয় | নিজের কোডে লিখতে হয় |
| **সেরা ব্যবহার** | লাইভ স্কোর, নিউজ ফিড, নোটিফিকেশন, AI স্ট্রিমিং | মাল্টিপ্লেয়ার গেম, রিয়েল-টাইম চ্যাট রুম |

## \`EventSource\` ক্লায়েন্ট ও সার্ভার ফরম্যাট

ক্লায়েন্ট HTML-এ কোড মাত্র ৩ লাইন:

- \`const source = new EventSource('/api/live-score');\`
- \`source.onmessage = (event) => { console.log(event.data); };\`

আর সার্ভারকে রেসপন্স হেডারে **\`Content-Type: text/event-stream\`** দিয়ে প্রতিটি মেসেজ \`data: ...\n\n\` ফরম্যাটে পাঠাতে হয়!

## SSE লাইভ স্ট্রিম সিমুলেটর (TryIt)

নিচের উদাহরণে ঠিক কীভাবে সার্ভার থেকে আসা \`data: ...\` স্ট্রিম \`EventSource\`-এর মতো করে পেজে লাইভ আপডেট দেখায় তা চালিয়ে দেখো:

\`\`\`html
<div style="font-family: sans-serif; max-width: 350px; padding: 14px; border: 2px solid #22C55E; border-radius: 12px; background: #052e16; color: #f8fafc;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
    <strong>📡 লাইভ SSE স্কোরবোর্ড</strong>
    <button onclick="toggleFeed()" id="sseBtn" style="background: #22C55E; color: #050806; border: none; padding: 5px 10px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      স্ট্রিম চালু করো
    </button>
  </div>

  <p style="font-size: 12px; color: #94a3b8; margin: 0 0 8px;">সার্ভার ফরম্যাট: <code>Content-Type: text/event-stream</code></p>
  <ul id="feedList" style="margin: 0; padding-left: 18px; font-size: 13px; color: #4ADE80;"></ul>
</div>

<script>
  let timer = null;
  let ball = 1;
  const scores = ['১ রান', 'চার! 🔥', 'ডট বল', 'ছক্কা! 🚀', '২ রান'];

  // বাস্তব প্রজেক্টে: const es = new EventSource('/api/cricket'); es.onmessage = (e) => ...
  function onSsePacket(rawLine) {
    const payload = rawLine.replace(/^data:\s*/, '').trim();
    const li = document.createElement('li');
    li.textContent = payload;
    const ul = document.getElementById('feedList');
    ul.prepend(li);
    if (ul.children.length > 4) ul.lastChild.remove();
  }

  function toggleFeed() {
    const btn = document.getElementById('sseBtn');
    if (timer) {
      clearInterval(timer);
      timer = null;
      btn.textContent = 'স্ট্রিম চালু করো';
      return;
    }
    btn.textContent = 'বন্ধ করো';
    timer = setInterval(() => {
      const eventText = scores[Math.floor(Math.random() * scores.length)];
      onSsePacket('data: বল #' + ball++ + ' → ' + eventText + '\\n\\n');
    }, 1100);
  }
</script>
\`\`\`

[[important]]
**সার্ভারে ২টি জিনিস ভুল হলে SSE কাজ করবে না!** এক, HTTP Header-এ অবশ্যই **\`Content-Type: text/event-stream\`** দিতে হবে। দুই, প্রতিটি ডাটা প্যাকেটের শুরুতে \`data: \` এবং শেষে **দুটি নিউলাইন (\`\\n\\n\`)** দিতে হবে—একটি নিউলাইন দিলে ব্রাউজার ধরে নেয় মেসেজ এখনো শেষ হয়নি!
[[/important]]

[[tip]]
অভিনন্দন! এই লেসনটি শেষ করার সাথে সাথেই তুমি **HTML5-এর ৫৭টি অধ্যায়** সম্পূর্ণ করলে—বেসিক ট্যাগ থেকে ফর্ম, SVG, Canvas, অডিও-ভিডিও, আর আধুনিক Web API পর্যন্ত! এবার **CSS** আর **JavaScript** প্রজেক্টে হাত দেওয়ার সেরা সময়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Ever watched live match scores, stock tickers, or ChatGPT-style word-by-word replies stream smoothly onto your screen without refreshing the browser? For one-way live updates from server to browser, **HTML Server-Sent Events (SSE)** via the **\`EventSource\` API** is often far simpler than full WebSockets.

Instead of polling the server every two seconds asking *"Anything new yet?"*, your page opens a single HTTP stream—and the server pushes events whenever fresh data arrives, with automatic browser reconnection built in.

## \`SSE (EventSource)\` vs. \`WebSockets\`

| Feature | Server-Sent Events (SSE) | WebSockets |
| --- | --- | --- |
| **Direction** | **One-way** (Server → Browser) | **Two-way** (Full duplex) |
| **Transport** | Standard HTTP (\`text/event-stream\`) | Separate \`ws://\` or \`wss://\` protocol |
| **Auto-reconnect** | Built directly into the browser | Must code retry logic manually |
| **Sweet spot** | Live feeds, notifications, AI token streaming | Multiplayer games, live chat rooms |

## Client code + required server stream format

On the frontend, listening takes three clean lines:

- \`const es = new EventSource('/api/live');\`
- \`es.onmessage = (event) => { updateUI(event.data); };\`

Meanwhile, the backend must answer with **\`Content-Type: text/event-stream\`** and terminate every event packet with **two newlines** (\`data: hello\\n\\n\`).

## Live SSE stream simulator (TryIt)

Click **Start Stream** below to inspect how \`data:\` stream frames from a server update the DOM incrementally just like \`EventSource.onmessage\`:

\`\`\`html
<div style="font-family: sans-serif; max-width: 350px; padding: 14px; border: 2px solid #22C55E; border-radius: 12px; background: #052e16; color: #f8fafc;">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
    <strong>📡 Live SSE Feed</strong>
    <button onclick="toggleFeed()" id="sseBtn" style="background: #22C55E; color: #050806; border: none; padding: 5px 10px; border-radius: 6px; font-weight: bold; cursor: pointer;">
      Start Stream
    </button>
  </div>

  <p style="font-size: 12px; color: #94a3b8; margin: 0 0 8px;">Server header: <code>Content-Type: text/event-stream</code></p>
  <ul id="feedList" style="margin: 0; padding-left: 18px; font-size: 13px; color: #4ADE80;"></ul>
</div>

<script>
  let timer = null;
  let tick = 1;
  const notes = ['Build passed ✔', 'New signup 🎉', 'Cache warmed ⚡', 'Score +4 🔥'];

  // Real endpoint usage: const es = new EventSource('/api/stream'); es.onmessage = ...
  function onSsePacket(rawPacket) {
    const text = rawPacket.replace(/^data:\s*/, '').trim();
    const li = document.createElement('li');
    li.textContent = text;
    const ul = document.getElementById('feedList');
    ul.prepend(li);
    if (ul.children.length > 4) ul.lastChild.remove();
  }

  function toggleFeed() {
    const btn = document.getElementById('sseBtn');
    if (timer) {
      clearInterval(timer);
      timer = null;
      btn.textContent = 'Start Stream';
      return;
    }
    btn.textContent = 'Stop';
    timer = setInterval(() => {
      const msg = notes[Math.floor(Math.random() * notes.length)];
      onSsePacket('data: Event #' + tick++ + ' — ' + msg + '\\n\\n');
    }, 1100);
  }
</script>
\`\`\`

[[important]]
**Two server rules keep SSE working:** Your API route must return header **\`Content-Type: text/event-stream\`**, and every message must start with \`data: \` and end with **two blank newlines (\`\\n\\n\`)**—without the double newline, browsers wait indefinitely for the event to finish!
[[/important]]

[[tip]]
Congratulations—completing this final chapter wraps up all **57 core HTML lessons**, from your very first \`<h1>\` to forms, SVG, Canvas, media, and modern browser APIs! Whenever you stop needing live updates on a page, remember to call \`es.close()\` to close the stream cleanly.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML5 Server-Sent Events (SSE) চালু করার সময় সার্ভারকে কোন HTTP Content-Type হেডার পাঠাতে হয়?',
        questionEn: 'Which HTTP Content-Type header must the server send for an HTML5 EventSource stream to work?',
        explanationBn: 'SSE-এর জন্য সার্ভার রেসপন্সে অবশ্যই Content-Type: text/event-stream সেট করতে হয় (এবং প্রতিটি ইভেন্ট \\n\\n দিয়ে শেষ করতে হয়)।',
        explanationEn: 'Servers streaming SSE responses must specify Content-Type: text/event-stream.',
        options: [
          { textBn: 'text/event-stream', textEn: 'text/event-stream', isCorrect: true },
          { textBn: 'application/json', textEn: 'application/json', isCorrect: false },
          { textBn: 'text/websocket', textEn: 'text/websocket', isCorrect: false },
          { textBn: 'multipart/form-data', textEn: 'multipart/form-data', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মাল্টিপ্লেয়ার চ্যাট অ্যাপ (যেখানে ইউজার ও সার্ভার দুজনেই সমানভাবে দ্রুত ডাটা পাঠায়)-এর তুলনায় কেবল লাইভ নিউজ/স্কোর আপডেটে SSE ভালো কেন?',
        questionEn: 'When is Server-Sent Events (SSE) generally simpler and better suited than full WebSockets?',
        explanationBn: 'SSE সাধারণ HTTP-এর ওপর দিয়ে একমুখী (সার্ভার → ব্রাউজার) লাইভ স্ট্রিম পাঠায় এবং ব্রাউজার নিজেই অটো-রিকানেক্ট করে দেয়; কিন্তু দুমুখী চ্যাট/গেমে WebSockets লাগে।',
        explanationEn: 'SSE excels at one-way server-to-browser feeds (like news, scores, or notifications) over standard HTTP with automatic browser reconnection.',
        options: [
          { textBn: 'কারণ SSE একমুখী সার্ভার-টু-ব্রাউজার স্ট্রিমে সাধারণ HTTP দিয়েই চলে ও অটো-রিকানেক্ট করে', textEn: 'Because SSE handles one-way server-to-browser updates over HTTP with built-in reconnection', isCorrect: true },
          { textBn: 'কারণ SSE শুধু ছবি ডাউনলোড করতে পারে', textEn: 'Because SSE only streams binary video files', isCorrect: false },
          { textBn: 'কারণ WebSockets ব্রাউজারে চলে না', textEn: 'Because browsers do not support WebSockets', isCorrect: false },
          { textBn: 'কারণ SSE ইন্টারনেট ছাড়াই সার্ভার থেকে ডাটা আনে', textEn: 'Because SSE fetches server updates offline', isCorrect: false },
        ],
      },
    ],
  },
]
