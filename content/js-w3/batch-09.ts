import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 9 (Lessons 41–45 — completes js-modern & opens js-dom!):
 *   41. callbacks     — JS Callbacks (js-modern)
 *   42. promises      — JS Promises (js-modern)
 *   43. async-await   — JS Async / Await (js-modern)
 *   44. dom-intro     — JS DOM Intro (js-dom)
 *   45. dom-selectors — JS DOM Selectors (js-dom)
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_09: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 41. JS Callbacks
  // ────────────────────────────────────────────────────────────
  {
    slug: 'callbacks',
    groupKey: 'js-modern',
    sortOrder: 41,
    titleBn: 'JavaScript Callbacks ও Asynchronous ফ্লো',
    titleEn: 'JS Callbacks',
    contentBn: `**JavaScript Callback** হলো এমন একটি ফাংশন যেটিকে আর্গুমেন্ট হিসেবে **অন্য একটি ফাংশনের ভেতরে পাঠানো হয়**, যাতে প্রথম কাজটি শেষ হলে (বা নির্দিষ্ট কোনো ঘটনা ঘটলে) সেটি পরে চালানো যায়। JavaScript সিঙ্গেল-থ্রেডেড হওয়ায় টাইমার (\`setTimeout\`), ইভেন্ট (\`addEventListener\`), এবং অ্যারে মেথড (\`.map()\`, \`.filter()\`)—সবই কলব্যাকের ওপর দাঁড়িয়ে আছে।

## সিঙ্ক্রোনাস বনাম অ্যাসিঙ্ক্রোনাস কলব্যাক

| ধরন | কখন চলে | বাস্তব উদাহরণ |
| --- | --- | --- |
| **Synchronous callback** | সাথে সাথে, একই লাইনে | \`nums.map(n => n * 2)\`, \`nums.sort(...)\` |
| **Asynchronous callback** | কিছু সময় পর বা ইভেন্ট ঘটলে | \`setTimeout(fn, 1000)\`, \`btn.addEventListener('click', fn)\` |

## লাইভ অ্যাসিঙ্ক্রোনাস অর্ডার ট্র্যাকার (Callback)

নিচের উদাহরণে লক্ষ্য করো—"ধাপ ৩" আগে দেখাবে, আর কলব্যাকটি ১.২ সেকেন্ড পরে রান হবে কারণ \`setTimeout\` মূল কোডকে আটকে রাখে না!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #log { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; min-height: 76px; }
    </style>
  </head>
  <body>
    <button id="orderBtn" type="button">অর্ডার প্রসেস করো</button>
    <div id="log">বাটনে ক্লিক করে কলব্যাকের ক্রম দেখো।</div>

    <script>
      const logBox = document.getElementById('log');
      const addLine = (text) => {
        logBox.innerHTML += text + '<br>';
      };

      function placeOrder(item, onDone) {
        addLine('১. অর্ডার নেওয়া হলো: ' + item);
        setTimeout(() => {
          onDone(item + ' ডেলিভারির জন্য প্রস্তুত!');
        }, 1200);
      }

      document.getElementById('orderBtn').addEventListener('click', () => {
        logBox.innerHTML = '';
        placeOrder('কফি', (status) => {
          addLine('২. (কলব্যাক) ' + status);
        });
        addLine('৩. এই লাইনটি দেরি না করে আগেই চলল!');
      });
    </script>
  </body>
</html>
\`\`\`

## Callback Hell (Pyramid of Doom) কেন এড়িয়ে চলবে?

একটার পর একটা অ্যাসিঙ্ক্রোনাস কাজের জন্য কলব্যাকের ভেতর কলব্যাক নেস্ট করতে থাকলে কোড ডানদিকে হেলে পড়ে (যেমন: লগইন → প্রোফাইল লোড → পোস্ট লোড → কমেন্ট লোড)। এর সমাধান হলো **Promises** এবং **\`async / await\`**—যা পরের দুটি লেসনেই শিখবে!

[[warn]]
কলব্যাক পাস করার সময় নামের পাশে ভুল করে \`()\` লিখে ফেলো না! যেমন \`setTimeout(greet(), 1000)\` লিখলে \`greet\` **সাথে সাথেই** চলে যাবে। সঠিক উপায় হলো শুধু রেফারেন্স পাস করা: \`setTimeout(greet, 1000)\`।
[[/warn]]

[[tip]]
নিজের ফাংশনে কলব্যাক গ্রহণ করার আগে \`if (typeof onDone === 'function') onDone(result);\` চেক করে নিলে কেউ কলব্যাক না পাঠালেও কোড ক্র্যাশ করবে না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `A **JavaScript callback** is a function passed as an argument into another function so it can run later—either immediately on each item (like \`.map()\`) or asynchronously after an event or delay (like \`addEventListener\` or \`setTimeout\`). Because JavaScript runs on a single main thread, callbacks keep the UI responsive while waiting for work to finish.

## Synchronous vs asynchronous callbacks

| Kind | When it executes | Everyday examples |
| --- | --- | --- |
| **Synchronous** | Immediately before the outer call returns | \`nums.map(n => n * 2)\`, \`arr.filter(...)\` |
| **Asynchronous** | Later, after a timer, I/O, or user event | \`setTimeout(fn, 1000)\`, \`el.addEventListener('click', fn)\` |

## Watch non-blocking callback execution live

Notice how step **3** prints *before* step **2**—\`setTimeout\` schedules the callback and lets JavaScript keep going immediately.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #log { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; min-height: 76px; }
    </style>
  </head>
  <body>
    <button id="orderBtn" type="button">Process Order</button>
    <div id="log">Click the button to observe callback order.</div>

    <script>
      const logBox = document.getElementById('log');
      const addLine = (text) => {
        logBox.innerHTML += text + '<br>';
      };

      function placeOrder(item, onDone) {
        addLine('1. Order received: ' + item);
        setTimeout(() => {
          onDone(item + ' is ready for pickup!');
        }, 1200);
      }

      document.getElementById('orderBtn').addEventListener('click', () => {
        logBox.innerHTML = '';
        placeOrder('Coffee', (status) => {
          addLine('2. (Callback) ' + status);
        });
        addLine('3. Main thread stayed free and ran this line first!');
      });
    </script>
  </body>
</html>
\`\`\`

## Why deeply nested callbacks hurt

Chaining four dependent steps with nested callbacks creates the infamous **pyramid of doom (callback hell)**, making error handling and reading order brittle. **Promises** and **\`async / await\`** (up next) flatten those chains cleanly.

[[warn]]
Never add \`()\` when passing a callback reference! \`setTimeout(greet(), 1000)\` invokes \`greet\` **immediately** instead of after 1 second. Pass \`setTimeout(greet, 1000)\` instead.
[[/warn]]

[[tip]]
In your own higher-order helpers, guard optional callbacks with \`if (typeof onDone === 'function') onDone(data);\` so callers can safely omit them.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`setTimeout(showMsg(), 1000)` এবং `setTimeout(showMsg, 1000)`-এর মধ্যে মূল পার্থক্য কী?',
        questionEn: 'What is the key difference between `setTimeout(showMsg(), 1000)` and `setTimeout(showMsg, 1000)`?',
        explanationBn: '`showMsg()` সাথে সাথেই কল হয়ে যায়; কিন্তু `showMsg` ফাংশনটির রেফারেন্স পাস করে যাতে সেটি ঠিক ১ সেকেন্ড পরে চলে।',
        explanationEn: '`showMsg()` executes immediately during setup, whereas `showMsg` passes the function reference to run after 1000 ms.',
        options: [
          { textBn: '`showMsg()` সাথে সাথে চলে; `showMsg` ১ সেকেন্ড পরে চলে', textEn: '`showMsg()` runs immediately; `showMsg` runs after 1 second', isCorrect: true },
          { textBn: 'দুটো ঠিক একইভাবে কাজ করে', textEn: 'Both behave identically', isCorrect: false },
          { textBn: '`showMsg` কোনোদিনই চলে না', textEn: '`showMsg` never executes', isCorrect: false },
          { textBn: '`showMsg()` ২ সেকেন্ড পরে চলে', textEn: '`showMsg()` runs twice', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'অনেকগুলো অ্যাসিঙ্ক্রোনাস কাজ পরপর করার জন্য কলব্যাকের ভেতর কলব্যাক নেস্ট হলে যে জটিল কাঠামো তৈরি হয় তাকে কী বলে?',
        questionEn: 'What is the common name for deeply nested async callbacks that are hard to read and maintain?',
        explanationBn: 'একে **Callback Hell** (বা Pyramid of Doom) বলে, যা এড়াতে Promises ও `async/await` ব্যবহার করা হয়।',
        explanationEn: 'Deeply nested callbacks form **callback hell** (pyramid of doom), which Promises and `async/await` solve.',
        options: [
          { textBn: 'Callback Hell (Pyramid of Doom)', textEn: 'Callback hell (pyramid of doom)', isCorrect: true },
          { textBn: 'Temporal Dead Zone', textEn: 'Temporal Dead Zone', isCorrect: false },
          { textBn: 'Event Bubbling', textEn: 'Event bubbling', isCorrect: false },
          { textBn: 'Variable Shadowing', textEn: 'Variable shadowing', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 42. JS Promises
  // ────────────────────────────────────────────────────────────
  {
    slug: 'promises',
    groupKey: 'js-modern',
    sortOrder: 42,
    titleBn: 'JavaScript Promises (`.then`, `.catch`, `.finally`)',
    titleEn: 'JS Promises',
    contentBn: `**JavaScript Promise** হলো একটি অবজেক্ট যা ভবিষ্যতে কোনো অ্যাসিঙ্ক্রোনাস কাজের **সফল ফলাফল অথবা ব্যর্থতার কারণ** ধারণ করার প্রতিশ্রুতি দেয়। গভীর কলব্যাক নেস্টিংয়ের বদলে \`.then()\`, \`.catch()\`, ও \`.finally()\` চেইন করে পরিষ্কারভাবে অ্যাসিঙ্ক্রোনাস কোড লেখা যায়।

## একটি Promise-এর ৩টি অবস্থা (States)

| অবস্থা | অর্থ | পরের ধাপ |
| --- | --- | --- |
| **\`pending\`** | কাজটি এখনো চলছে | অপেক্ষায় আছে |
| **\`fulfilled\`** | কাজটি সফল হয়েছে (\`resolve(value)\`) | \`.then(value => ...)\` চলে |
| **\`rejected\`** | কোনো এরর হয়েছে (\`reject(error)\`) | \`.catch(err => ...)\` চলে |

একটি Promise একবার \`fulfilled\` বা \`rejected\` (settled) হয়ে গেলে তার অবস্থা **আর কখনো বদলায় না**!

## লাইভ Promise সিমুলেটর (সফল বনাম ব্যর্থ)

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 12px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
      #okBtn { background: #22c55e; color: #052e16; }
      #failBtn { background: #f87171; color: #450a0a; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; min-height: 44px; }
    </style>
  </head>
  <body>
    <button id="okBtn" type="button">সফল রিকোয়েস্ট</button>
    <button id="failBtn" type="button">ব্যর্থ রিকোয়েস্ট</button>
    <div id="out">যেকোনো একটি বাটনে ক্লিক করো।</div>

    <script>
      const out = document.getElementById('out');

      function fakeFetch(shouldSucceed) {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            if (shouldSucceed) {
              resolve({ user: 'তানিয়া', xp: 450 });
            } else {
              reject(new Error('সার্ভারের সাথে সংযোগ বিচ্ছিন্ন হয়েছে।'));
            }
          }, 800);
        });
      }

      function runRequest(ok) {
        out.style.color = '#facc15';
        out.textContent = 'লোড হচ্ছে (pending)...';

        fakeFetch(ok)
          .then((data) => {
            out.style.color = '#4ade80';
            out.textContent = 'সফল (fulfilled): ' + data.user + ' — XP: ' + data.xp;
          })
          .catch((err) => {
            out.style.color = '#f87171';
            out.textContent = 'ব্যর্থ (rejected): ' + err.message;
          })
          .finally(() => {
            out.textContent += ' [সম্পন্ন]';
          });
      }

      document.getElementById('okBtn').addEventListener('click', () => runRequest(true));
      document.getElementById('failBtn').addEventListener('click', () => runRequest(false));
    </script>
  </body>
</html>
\`\`\`

## একাধিক Promise একসাথে চালানো: \`Promise.all()\`

তিনটি স্বাধীন কাজ একটার পর একটা না চালিয়ে সমান্তরালে চালাতে **\`Promise.all([p1, p2, p3])\`** ব্যবহার করো—সবগুলো সফল হলে একসাথে ফলাফলের অ্যারে দেয়, আর যেকোনোটি ব্যর্থ হলে সাথে সাথে \`catch\`-এ যায়। কোনোটি ব্যর্থ হলেও সবগুলোর রিপোর্ট চাইলে **\`Promise.allSettled()\`** ব্যবহার করো।

[[warn]]
\`.then()\` চেইনের শেষে **\`.catch()\`** না দিলে এরর হলে **UnhandledPromiseRejection** সতর্কতা আসবে এবং ইউজার চুপচাপ লোডিং স্ক্রিনেই আটকে থাকবে!
[[/warn]]

[[tip]]
\`.then()\` ব্লকের ভেতর থেকে নতুন মান বা আরেকটি Promise **\`return\`** করো—তাহলেই পরের \`.then()\` সেটি পাবে এবং নেস্টিং ছাড়াই ফ্ল্যাট চেইন তৈরি হবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `A **JavaScript Promise** represents the eventual completion (or failure) of an asynchronous operation. Instead of nesting callbacks, Promises let you attach clean, flat chains with **\`.then()\`**, **\`.catch()\`**, and **\`.finally()\`**.

## The three Promise states

| State | Meaning | Next handler |
| --- | --- | --- |
| **\`pending\`** | Still running in the background | Waiting |
| **\`fulfilled\`** | Resolved via \`resolve(value)\` | \`.then(value => ...)\` |
| **\`rejected\`** | Failed via \`reject(error)\` | \`.catch(err => ...)\` |

Once a Promise settles (\`fulfilled\` or \`rejected\`), its state is **immutable**—it can never transition again.

## Test resolve, reject, and finally live

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 12px; margin-right: 6px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
      #okBtn { background: #22c55e; color: #052e16; }
      #failBtn { background: #f87171; color: #450a0a; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; min-height: 44px; }
    </style>
  </head>
  <body>
    <button id="okBtn" type="button">Simulate Success</button>
    <button id="failBtn" type="button">Simulate Failure</button>
    <div id="out">Click either button to run a Promise.</div>

    <script>
      const out = document.getElementById('out');

      function fakeFetch(shouldSucceed) {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            if (shouldSucceed) {
              resolve({ user: 'Tania', xp: 450 });
            } else {
              reject(new Error('Network connection dropped.'));
            }
          }, 800);
        });
      }

      function runRequest(ok) {
        out.style.color = '#facc15';
        out.textContent = 'Loading (pending)...';

        fakeFetch(ok)
          .then((data) => {
            out.style.color = '#4ade80';
            out.textContent = 'Fulfilled: ' + data.user + ' — XP: ' + data.xp;
          })
          .catch((err) => {
            out.style.color = '#f87171';
            out.textContent = 'Rejected: ' + err.message;
          })
          .finally(() => {
            out.textContent += ' [Done]';
          });
      }

      document.getElementById('okBtn').addEventListener('click', () => runRequest(true));
      document.getElementById('failBtn').addEventListener('click', () => runRequest(false));
    </script>
  </body>
</html>
\`\`\`

## Running Promises in parallel

When independent tasks don't depend on each other, launch them concurrently with **\`Promise.all([p1, p2, p3])\`**—it resolves when all succeed or rejects on the first failure. If you want every individual status even when some fail, use **\`Promise.allSettled()\`**.

[[warn]]
Always terminate a Promise chain with **\`.catch()\`** so failures never become silent \`UnhandledPromiseRejection\` errors that leave spinners stuck forever.
[[/warn]]

[[tip]]
Always **\`return\`** the next value or Promise from inside \`.then()\` so chained handlers stay flat instead of nesting Promises inside Promises.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি Promise `fulfilled` হয়ে যাওয়ার পর আবার `reject()` কল করলে কী ঘটে?',
        questionEn: 'What happens if `reject()` is called after a Promise has already resolved?',
        explanationBn: 'Promise একবার settled (`fulfilled` বা `rejected`) হলে তার অবস্থা আর কখনো বদলায় না; পরের `reject()` সম্পূর্ণ উপেক্ষা করা হয়।',
        explanationEn: 'A settled Promise is immutable—any subsequent `resolve()` or `reject()` call is silently ignored.',
        options: [
          { textBn: 'কিছুই বদলায় না—একবার settled হলে অবস্থা স্থির থাকে', textEn: 'Nothing changes; a settled Promise is immutable', isCorrect: true },
          { textBn: 'এটি আবার `pending` অবস্থায় ফিরে যায়', textEn: 'It resets back to `pending`', isCorrect: false },
          { textBn: 'এটি `rejected` হয়ে `.catch()` চালায়', textEn: 'It switches to `rejected` and triggers `.catch()`', isCorrect: false },
          { textBn: 'ব্রাউজার একটি `SyntaxError` ছুড়ে দেয়', textEn: 'It throws a `SyntaxError`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'তিনটি স্বাধীন Promise-এর কোনো একটি ব্যর্থ হলেও বাকিগুলোর ফলাফলসহ পূর্ণ রিপোর্ট পেতে কোনটি ব্যবহার করবে?',
        questionEn: 'Which combinator waits for all Promises to finish and reports every outcome—even if some reject?',
        explanationBn: '`Promise.allSettled()` প্রতিটি Promise-এর জন্য `{ status: "fulfilled", value }` বা `{ status: "rejected", reason }` রিটার্ন করে।',
        explanationEn: '`Promise.allSettled()` never short-circuits on rejection; it returns the settled status of every Promise.',
        options: [
          { textBn: 'Promise.allSettled()', textEn: '`Promise.allSettled()`', isCorrect: true },
          { textBn: 'Promise.all()', textEn: '`Promise.all()`', isCorrect: false },
          { textBn: 'Promise.race()', textEn: '`Promise.race()`', isCorrect: false },
          { textBn: 'Promise.resolve()', textEn: '`Promise.resolve()`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 43. JS Async / Await
  // ────────────────────────────────────────────────────────────
  {
    slug: 'async-await',
    groupKey: 'js-modern',
    sortOrder: 43,
    titleBn: 'JavaScript Async ও Await',
    titleEn: 'JS Async / Await',
    contentBn: `**\`async\` এবং \`await\`** হলো Promises লেখার সবচেয়ে আধুনিক ও পড়তে সহজ সিনট্যাক্স। এটি ভেতরে ভেতরে Promise-ই ব্যবহার করে, কিন্তু দেখতে একদম সাধারণ ধাপে-ধাপে (synchronous) কোডের মতো—এবং এরর ধরার জন্য পরিচিত **\`try / catch\`** ব্লক ব্যবহার করা যায়!

## দুটি মূল নিয়ম

1. **\`async\` ফাংশন সবসময় একটি Promise রিটার্ন করে** (তুমি সাধারণ সংখ্যা \`42\` রিটার্ন করলেও সেটি \`Promise.resolve(42)\` হয়ে যায়)।
2. **\`await\`** শুধু \`async\` ফাংশনের ভেতরেই (অথবা ES মডিউলের টপ-লেভেলে) লেখা যায়, এবং এটি Promise শেষ না হওয়া পর্যন্ত কেবল **সেই ফাংশনটিকে** বিরতি দিয়ে রাখে—পুরো ব্রাউজারকে নয়!

## লাইভ Async/Await ধাপে-ধাপে লোডার

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      button:disabled { opacity: 0.6; cursor: wait; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <button id="loadBtn" type="button">ড্যাশবোর্ড লোড করো</button>
    <div id="out">বাটনে ক্লিক করো।</div>

    <script>
      const delay = (ms, value) => new Promise((res) => setTimeout(() => res(value), ms));

      async function loadDashboard() {
        const btn = document.getElementById('loadBtn');
        const out = document.getElementById('out');
        btn.disabled = true;
        out.textContent = 'ডেটা আনা হচ্ছে...';

        try {
          // দুটি স্বাধীন কাজ সমান্তরালে চালানো (অনেক দ্রুত!)
          const [user, courses] = await Promise.all([
            delay(600, { name: 'রাফি' }),
            delay(800, ['HTML', 'CSS', 'JS']),
          ]);

          out.innerHTML =
            'ব্যবহারকারী: <strong>' + user.name + '</strong><br>' +
            'কোর্সসমূহ: ' + courses.join(', ');
        } catch (err) {
          out.textContent = 'এরর: ' + err.message;
        } finally {
          btn.disabled = false;
        }
      }

      document.getElementById('loadBtn').addEventListener('click', loadDashboard);
    </script>
  </body>
</html>
\`\`\`

[[warn]]
একটি \`async\` ফাংশনের ভেতরে দুটি স্বাধীন API কলকে পরপর \`await a(); await b();\` লিখলে অকারণে দ্বিগুণ সময় লাগে (**request waterfall**)! যদি দ্বিতীয়টি প্রথমটির ফলাফলের ওপর নির্ভর না করে, তবে **\`await Promise.all([a(), b()])\`** দিয়ে একসাথে চালাও।
[[/warn]]

[[tip]]
\`await\` করার সময় এরর ধরতে সবসময় **\`try / catch / finally\`** ব্যবহার করো—এবং \`finally\` ব্লকে লোডিং বাটন বা স্পিনার রিসেট রাখো!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**\`async\` and \`await\`** are clean syntactic sugar built directly on top of Promises. They let asynchronous code read top-to-bottom like synchronous steps while reusing standard **\`try / catch / finally\`** for error handling and cleanup.

## Two essential rules

1. An **\`async\`** function **always returns a Promise**—returning \`42\` automatically wraps it as a fulfilled Promise of \`42\`.
2. **\`await\`** pauses *only* that async function until the Promise settles; the rest of the browser UI stays completely responsive.

## Load independent tasks concurrently with \`await Promise.all\`

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      button:disabled { opacity: 0.6; cursor: wait; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.8; }
    </style>
  </head>
  <body>
    <button id="loadBtn" type="button">Load Dashboard</button>
    <div id="out">Click to load data.</div>

    <script>
      const delay = (ms, value) => new Promise((res) => setTimeout(() => res(value), ms));

      async function loadDashboard() {
        const btn = document.getElementById('loadBtn');
        const out = document.getElementById('out');
        btn.disabled = true;
        out.textContent = 'Fetching data...';

        try {
          // Run independent requests in parallel
          const [user, courses] = await Promise.all([
            delay(600, { name: 'Rafi' }),
            delay(800, ['HTML', 'CSS', 'JS']),
          ]);

          out.innerHTML =
            'User: <strong>' + user.name + '</strong><br>' +
            'Courses: ' + courses.join(', ');
        } catch (err) {
          out.textContent = 'Error: ' + err.message;
        } finally {
          btn.disabled = false;
        }
      }

      document.getElementById('loadBtn').addEventListener('click', loadDashboard);
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Avoid accidental **request waterfalls**: running \`await fetchA(); await fetchB();\` sequentially waits twice as long when neither call depends on the other. Combine them with **\`await Promise.all([fetchA(), fetchB()])\`**.
[[/warn]]

[[tip]]
Pair \`await\` with **\`try / catch / finally\`** so rejected Promises surface clean error states and loading buttons always re-enable in \`finally\`.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`async function getNumber() { return 10; }` কল করলে `getNumber()` কী রিটার্ন করে?',
        questionEn: 'What does calling `async function getNumber() { return 10; }` return?',
        explanationBn: 'প্রতিটি `async` ফাংশন সবসময় একটি **Promise** রিটার্ন করে; ভেতরে `10` রিটার্ন করলে সেটি `10` মানে resolved একটি Promise হয়।',
        explanationEn: 'Every `async` function automatically wraps its return value in a resolved Promise.',
        options: [
          { textBn: '`10` মানসহ একটি Promise', textEn: 'A Promise resolved to `10`', isCorrect: true },
          { textBn: 'সরাসরি সংখ্যা `10`', textEn: 'The plain number `10`', isCorrect: false },
          { textBn: '`undefined`', textEn: '`undefined`', isCorrect: false },
          { textBn: 'একটি অ্যারে `[10]`', textEn: 'An array `[10]`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'দুটি স্বাধীন API রিকোয়েস্ট `reqA()` (১ সেকেন্ড) ও `reqB()` (১ সেকেন্ড) সবচেয়ে দ্রুত শেষ করতে কীভাবে `await` করবে?',
        questionEn: 'Two independent calls `reqA()` (1s) and `reqB()` (1s) need to run. Which approach finishes in ~1s instead of ~2s?',
        explanationBn: '`Promise.all([reqA(), reqB()])` দুটি রিকোয়েস্ট একসাথে সমান্তরালে শুরু করে, ফলে মোট সময় লাগে সবচেয়ে ধীর রিকোয়েস্টের সমান (~১ সেকেন্ড)।',
        explanationEn: '`await Promise.all([reqA(), reqB()])` kicks off both requests in parallel instead of waiting sequentially.',
        options: [
          { textBn: 'const [a, b] = await Promise.all([reqA(), reqB()]);', textEn: '`const [a, b] = await Promise.all([reqA(), reqB()]);`', isCorrect: true },
          { textBn: 'const a = await reqA(); const b = await reqB();', textEn: '`const a = await reqA(); const b = await reqB();`', isCorrect: false },
          { textBn: 'const a = reqA(); return b;', textEn: '`await (await reqA() + reqB());`', isCorrect: false },
          { textBn: 'for (const fn of [reqA, reqB]) await fn();', textEn: '`for (const fn of [reqA, reqB]) await fn();`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 44. JS DOM Intro
  // ────────────────────────────────────────────────────────────
  {
    slug: 'dom-intro',
    groupKey: 'js-dom',
    sortOrder: 44,
    titleBn: 'JavaScript DOM পরিচিতি (Document Object Model)',
    titleEn: 'JS DOM Intro',
    contentBn: `**DOM (Document Object Model)** হলো তোমার HTML পেজটিকে ব্রাউজারের তৈরি করা একটি **অবজেক্ট ট্রি (tree)**। JavaScript-এ গ্লোবাল **\`document\`** অবজেক্টের মাধ্যমে তুমি পেজের যেকোনো ট্যাগ, লেখা, অ্যাট্রিবিউট ও স্টাইল লাইভ দেখতে, বদলাতে, যোগ করতে বা মুছে ফেলতে পারো!

## DOM ট্রির মূল অংশগুলো

- **\`document\`** — পুরো ওয়েব পেজের মূল প্রবেশদ্বার (root object)।
- **Element node** — HTML ট্যাগগুলো (\`<body>\`, \`<h1>\`, \`<div class="card">\`, \`<button>\`)।
- **Text node** — ট্যাগের ভেতরের আসল লেখা।
- **Parent / Children / Sibling** — DOM ট্রি অনুযায়ী যেকোনো এলিমেন্টের ওপরের (\`parentElement\`), নিচের (\`children\`), বা পাশের (\`nextElementSibling\`) এলিমেন্টে যাওয়া যায়।

## লাইভ DOM ট্রি ইন্সপেক্টর চালাও

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #card { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #38bdf8; }
      #info { margin-top: 10px; padding: 10px; border-radius: 8px; background: #020617; font-family: monospace; line-height: 1.7; color: #4ade80; }
      button { margin-top: 10px; padding: 7px 14px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <section id="card">
      <h3 id="title">DevSchool DOM</h3>
      <p>এই কার্ডটি একটি DOM শাখা!</p>
    </section>
    <button id="editBtn" type="button">হেডিং বদলাও</button>
    <div id="info"></div>

    <script>
      const card = document.getElementById('card');
      const title = document.getElementById('title');

      document.getElementById('info').innerHTML =
        'পেজের title ট্যাগ: ' + document.title + '<br>' +
        'card.children.length: ' + card.children.length + '<br>' +
        'title.parentElement.id: #' + title.parentElement.id + '<br>' +
        'title.nextElementSibling.tagName: ' + title.nextElementSibling.tagName;

      document.getElementById('editBtn').addEventListener('click', () => {
        title.textContent = 'DOM লাইভ আপডেট হয়েছে!';
        card.style.borderColor = '#4ade80';
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
DOM-এ নতুন কিছু বদলাতে চাইলে স্ক্রিপ্টটি \`</body>\`-এর ঠিক আগে রাখো অথবা \`<script defer src="app.js"></script>\` ব্যবহার করো—তাহলে HTML এলিমেন্টগুলো তৈরি হওয়ার পরই JavaScript চলবে।
[[/tip]]

[[warn]]
\`document.getElementById('missing')\` যদি পেজে না থাকে, তবে সেটি **\`null\`** রিটার্ন করে। আর \`null.textContent = ...\` লিখলেই সাথে সাথে **TypeError** হবে! সন্দেহ থাকলে আগে \`if (el) { ... }\` চেক করে নাও।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **DOM (Document Object Model)** is the live tree of JavaScript objects the browser builds from your HTML markup. Through the global **\`document\`** object, JavaScript can inspect, edit, add, or remove any element, text node, attribute, or CSS style while the page is running.

## Key DOM concepts

- **\`document\`** — root entry point representing the entire loaded page.
- **Element nodes** — every HTML tag (\`<body>\`, \`<section>\`, \`<h1>\`, \`<button>\`).
- **Text nodes** — the readable text inside elements.
- **Relationships** — traverse upward (\`parentElement\`), downward (\`children\`), or sideways (\`nextElementSibling\`).

## Inspect live DOM relationships in action

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #card { padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #38bdf8; }
      #info { margin-top: 10px; padding: 10px; border-radius: 8px; background: #020617; font-family: monospace; line-height: 1.7; color: #4ade80; }
      button { margin-top: 10px; padding: 7px 14px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <section id="card">
      <h3 id="title">DevSchool DOM</h3>
      <p>This card is a live DOM branch.</p>
    </section>
    <button id="editBtn" type="button">Update Heading</button>
    <div id="info"></div>

    <script>
      const card = document.getElementById('card');
      const title = document.getElementById('title');

      document.getElementById('info').innerHTML =
        'card.children.length: ' + card.children.length + '<br>' +
        'title.parentElement.id: #' + title.parentElement.id + '<br>' +
        'title.nextElementSibling.tagName: ' + title.nextElementSibling.tagName;

      document.getElementById('editBtn').addEventListener('click', () => {
        title.textContent = 'DOM Updated Live!';
        card.style.borderColor = '#4ade80';
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Place your \`<script>\` right before \`</body>\` or load external files with \`<script defer src="app.js"></script>\` so every DOM element exists before your selectors run.
[[/tip]]

[[warn]]
If a queried element doesn't exist yet, the selector returns **\`null\`**. Writing \`null.textContent = ...\` throws a \`TypeError\`—verify \`if (el)\` whenever an element is optional.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ব্রাউজারে HTML পেজের প্রতিটি ট্যাগকে অবজেক্ট ট্রি হিসেবে প্রকাশ করাকে কী বলে?',
        questionEn: 'What does DOM stand for in web development?',
        explanationBn: 'DOM-এর পূর্ণরূপ **Document Object Model**, যার মাধ্যমে JavaScript পুরো HTML পেজকে অবজেক্ট আকারে নিয়ন্ত্রণ করে।',
        explanationEn: 'DOM stands for **Document Object Model**—the live object tree JavaScript manipulates.',
        options: [
          { textBn: 'Document Object Model', textEn: 'Document Object Model', isCorrect: true },
          { textBn: 'Data Output Manager', textEn: 'Data Output Manager', isCorrect: false },
          { textBn: 'Dynamic Order Module', textEn: 'Dynamic Order Module', isCorrect: false },
          { textBn: 'Direct Object Method', textEn: 'Direct Object Method', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো এলিমেন্ট থেকে ঠিক তার **পরের** ভাই/বোন HTML এলিমেন্টে যেতে কোন প্রোপার্টি ব্যবহার করবে?',
        questionEn: 'Which property navigates from an element to its immediately following sibling HTML element?',
        explanationBn: '`nextElementSibling` সরাসরি পরের HTML এলিমেন্ট দেয় (টেক্সট বা হোয়াইটস্পেস নোড স্কিপ করে)।',
        explanationEn: '`nextElementSibling` skips whitespace text nodes and jumps straight to the next element node.',
        options: [
          { textBn: 'el.nextElementSibling', textEn: '`el.nextElementSibling`', isCorrect: true },
          { textBn: 'el.parentElement', textEn: '`el.parentElement`', isCorrect: false },
          { textBn: 'el.firstChild', textEn: '`el.firstChild`', isCorrect: false },
          { textBn: 'el.children', textEn: '`el.children`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 45. JS DOM Selectors
  // ────────────────────────────────────────────────────────────
  {
    slug: 'dom-selectors',
    groupKey: 'js-dom',
    sortOrder: 45,
    titleBn: 'JavaScript DOM Selectors (`querySelector` ও অন্যান্য)',
    titleEn: 'JS DOM Selectors',
    contentBn: `**JavaScript DOM Selectors** দিয়ে তুমি পেজের নির্দিষ্ট এক বা একাধিক HTML এলিমেন্ট খুঁজে বের করতে পারো। আধুনিক কোডে **\`querySelector()\`** এবং **\`querySelectorAll()\`** সবচেয়ে শক্তিশালী—কারণ এখানে যেকোনো CSS সিলেক্টর (\`#id\`, \`.class\`, \`ul li.active\`, \`[data-id]\`) সরাসরি লেখা যায়!

## সব DOM সিলেক্টরের দ্রুত তুলনা

| মেথড | কী নেয় | কী রিটার্ন করে |
| --- | --- | --- |
| \`getElementById('box')\` | শুধু আইডি ( \`#\` ছাড়া!) | ১টি Element বা \`null\` |
| \`querySelector('.card')\` | যেকোনো CSS সিলেক্টর | **প্রথম ম্যাচ** Element বা \`null\` |
| \`querySelectorAll('.card')\` | যেকোনো CSS সিলেক্টর | স্ট্যাটিক **\`NodeList\`** (\`.forEach()\` কাজ করে!) |
| \`getElementsByClassName('card')\` | ক্লাস নাম (\`.\` ছাড়া) | লাইভ \`HTMLCollection\` (\`.forEach()\` নেই!) |

## লাইভ \`querySelectorAll()\` ফিল্টার ও হাইলাইট ডেমো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 6px 12px; margin-right: 6px; border: none; border-radius: 6px; background: #334155; color: #f8fafc; cursor: pointer; font-weight: bold; }
      .chip { display: inline-block; margin: 10px 6px 0 0; padding: 6px 12px; border-radius: 999px; background: #1e293b; border: 1px solid #475569; transition: 0.2s; }
      .chip.highlight { background: #38bdf8; color: #082f49; border-color: #38bdf8; }
    </style>
  </head>
  <body>
    <button data-pick="all" type="button">সব</button>
    <button data-pick="frontend" type="button">Frontend</button>
    <button data-pick="backend" type="button">Backend</button>

    <div>
      <span class="chip" data-group="frontend">HTML</span>
      <span class="chip" data-group="frontend">CSS</span>
      <span class="chip" data-group="frontend">JavaScript</span>
      <span class="chip" data-group="backend">Node.js</span>
      <span class="chip" data-group="backend">PostgreSQL</span>
    </div>

    <script>
      const chips = document.querySelectorAll('.chip');
      const buttons = document.querySelectorAll('[data-pick]');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.pick;
          chips.forEach((chip) => {
            const match = target === 'all' || chip.dataset.group === target;
            chip.classList.toggle('highlight', match);
          });
        });
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`querySelectorAll()\`-এ পাওয়া \`NodeList\` দেখতে অ্যারের মতো হলেও এটি **আসল Array নয়**! এতে \`.forEach()\` আছে, কিন্তু \`.map()\` বা \`.filter()\` করতে হলে আগে \`[...nodeList]\` অথবা \`Array.from(nodeList)\` দিয়ে অ্যারেতে রূপান্তর করে নাও।
[[/warn]]

[[tip]]
\`getElementById('hero')\` লিখলে শুরুতে \`#\` দিতে হয় না—কিন্তু \`querySelector('#hero')\` লিখলে অবশ্যই CSS-এর মতো \`#\` দিতে হবে!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript DOM selectors** let you target exactly the HTML elements you want to read or update. In modern projects, **\`querySelector()\`** and **\`querySelectorAll()\`** cover almost every case because they accept any valid CSS selector (\`#id\`, \`.class\`, \`nav a.active\`, \`[data-tab]\`).

## DOM selector cheat sheet

| Method | Argument | Returns |
| --- | --- | --- |
| \`getElementById('box')\` | Bare ID (no \`#\`) | Element or \`null\` |
| \`querySelector('.card')\` | Any CSS selector | **First** match or \`null\` |
| \`querySelectorAll('.card')\` | Any CSS selector | Static **\`NodeList\`** (supports \`.forEach()\`) |
| \`getElementsByClassName('card')\` | Bare class (no \`.\`) | Live \`HTMLCollection\` (no \`.forEach()\`) |

## Filter elements live with \`querySelectorAll()\` and \`dataset\`

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 6px 12px; margin-right: 6px; border: none; border-radius: 6px; background: #334155; color: #f8fafc; cursor: pointer; font-weight: bold; }
      .chip { display: inline-block; margin: 10px 6px 0 0; padding: 6px 12px; border-radius: 999px; background: #1e293b; border: 1px solid #475569; transition: 0.2s; }
      .chip.highlight { background: #38bdf8; color: #082f49; border-color: #38bdf8; }
    </style>
  </head>
  <body>
    <button data-pick="all" type="button">All</button>
    <button data-pick="frontend" type="button">Frontend</button>
    <button data-pick="backend" type="button">Backend</button>

    <div>
      <span class="chip" data-group="frontend">HTML</span>
      <span class="chip" data-group="frontend">CSS</span>
      <span class="chip" data-group="frontend">JavaScript</span>
      <span class="chip" data-group="backend">Node.js</span>
      <span class="chip" data-group="backend">PostgreSQL</span>
    </div>

    <script>
      const chips = document.querySelectorAll('.chip');
      const buttons = document.querySelectorAll('[data-pick]');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.pick;
          chips.forEach((chip) => {
            const match = target === 'all' || chip.dataset.group === target;
            chip.classList.toggle('highlight', match);
          });
        });
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
A \`NodeList\` from \`querySelectorAll()\` supports \`.forEach()\`, **not** \`.map()\` or \`.filter()\`. Convert it to a real array first using \`[...document.querySelectorAll('.item')]\` when you need full array methods.
[[/warn]]

[[tip]]
Don't mix up selector prefixes: \`getElementById('hero')\` takes **no \`#\`**, while \`querySelector('#hero')\` **requires \`#\`** just like CSS.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পেজের সব `.item` এলিমেন্টের ওপর সরাসরি `.map()` চালাতে কোন কোডটি সঠিক?',
        questionEn: 'Which line cleanly lets you call `.map()` on all `.item` elements in the document?',
        explanationBn: '`querySelectorAll()` একটি `NodeList` দেয় যাতে `.map()` নেই। তাই spread `[...nodeList]` দিয়ে আগে আসল Array বানিয়ে নিতে হয়।',
        explanationEn: 'Spreading the `NodeList` into `[...]` creates a true Array with `.map()` and `.filter()`.',
        options: [
          { textBn: '[...document.querySelectorAll(".item")].map(...)', textEn: '`[...document.querySelectorAll(".item")].map(...)`', isCorrect: true },
          { textBn: 'document.querySelector(".item").map(...)', textEn: '`document.querySelector(".item").map(...)`', isCorrect: false },
          { textBn: 'document.querySelectorAll(".item").map(...)', textEn: '`document.querySelectorAll(".item").map(...)`', isCorrect: false },
          { textBn: 'document.getElementById(".item").map(...)', textEn: '`document.getElementById(".item").map(...)`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন সিলেক্টরটি কেবল আইডি `header` খুঁজতে **ভুলভাবে** লেখা হয়েছে?',
        questionEn: 'Which call is written **incorrectly** for selecting `<header id="header">`?',
        explanationBn: '`getElementById()`-এর আর্গুমেন্টে `#` চিহ্ন দেওয়া যাবে না—শুধু `"header"` লিখতে হবে।',
        explanationEn: '`getElementById()` expects the bare ID string `"header"` without a leading `#`.',
        options: [
          { textBn: 'document.getElementById("#header")', textEn: '`document.getElementById("#header")`', isCorrect: true },
          { textBn: 'document.getElementById("header")', textEn: '`document.getElementById("header")`', isCorrect: false },
          { textBn: 'document.querySelector("#header")', textEn: '`document.querySelector("#header")`', isCorrect: false },
          { textBn: 'document.querySelector("header#header")', textEn: '`document.querySelector("header#header")`', isCorrect: false },
        ],
      },
    ],
  },
]
