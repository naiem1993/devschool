import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 1 (Lessons 01–05):
 *   01. home          — JS Home (single-page)
 *   02. introduction  — JS Introduction
 *   03. where-to      — JS Where To
 *   04. output        — JS Output
 *   05. statements    — JS Statements
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_01: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 01. JS Home
  // ────────────────────────────────────────────────────────────
  {
    slug: 'home',
    groupKey: 'js-tutorial',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'JavaScript হোম',
    titleEn: 'JS Home',
    contentBn: `**JavaScript** হলো ওয়েব পেজে প্রাণ ও ইন্টারঅ্যাক্টিভিটি দেওয়ার প্রোগ্রামিং ভাষা। HTML দিয়ে তুমি কাঠামো বানাও, CSS দিয়ে সাজাও—আর JavaScript সেই পেজকে ভাবতে, ক্লিকে সাড়া দিতে, ডেটা হিসাব করতে এবং রিলোড ছাড়াই স্ক্রিন আপডেট করতে শেখায়।

ভালো দিক হলো, শুরু করতে কোনো ভারী সফটওয়্যার ইনস্টল করতে হবে না। তোমার ফোনের বা কম্পিউটারের ব্রাউজারেই JavaScript সরাসরি রান করে!

## প্রথম ২০ সেকেন্ডেই একটা বাটন চালু করো

নিচের **Run** চেপে তারপর বাটনে ক্লিক করে দেখো কীভাবে JavaScript সাথে সাথেই লেখার রঙ আর কাউন্টার বদলে দেয়:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .box {
        max-width: 300px;
        padding: 16px;
        border-radius: 12px;
        background: #1e293b;
        border: 1px solid #334155;
      }
      button {
        margin-top: 10px;
        padding: 8px 14px;
        border: none;
        border-radius: 8px;
        background: #f59e0b;
        color: #1c1917;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="box">
      <h3 id="msg" style="margin:0;">চায়ের কাপ: ০</h3>
      <button id="orderBtn" type="button">এক কাপ যোগ করো</button>
    </div>

    <script>
      let count = 0;
      const msg = document.getElementById('msg');
      const btn = document.getElementById('orderBtn');

      btn.addEventListener('click', () => {
        count++;
        msg.textContent = 'চায়ের কাপ: ' + count;
        msg.style.color = '#4ade80';
      });
    </script>
  </body>
</html>
\`\`\`

## এই JavaScript কোর্সে কী কী শিখবে?

একবারে সব মুখস্থ না করে আমরা ধাপে ধাপে ৫০টি প্র্যাকটিক্যাল লেসনে যাবো:

- **JS Tutorial:** ভ্যারিয়েবল, ফাংশন, অবজেক্ট, স্ট্রিং, অ্যারে আর তারিখ
- **JS Logic & Flow:** শর্ত (\`if / else\`), লুপ, স্কোপ ও হোয়েস্টিং
- **Modern JS & Async:** অ্যারো ফাংশন, ডিস্ট্রাকচারিং, JSON, Promise ও \`async / await\`
- **JS DOM & Projects:** লাইভ ওয়েব পেজ কন্ট্রোল, \`fetch\`, \`localStorage\` এবং পূর্ণাঙ্গ **To-Do App** প্রজেক্ট

[[tip]]
প্রতিটি লেসনের কোডে অন্তত একটি মান বা লেখা বদলে **Run** চাপো। শুধু চোখে পড়ে গেলে কোড মনে থাকে না, ছোট্ট বদল করে ফল দেখলেই আসল শেখা শুরু হয়!
[[/tip]]

[[note]]
JavaScript ও Java এক ভাষা নয়—দুটো সম্পূর্ণ আলাদা প্রোগ্রামিং ভাষা। নামের মিলটা শুধু ১৯৯৫ সালের একটি মার্কেটিং সিদ্ধান্ত থেকে এসেছে!
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript** is the programming language that makes web pages interactive. HTML creates the structure, CSS handles the look, and JavaScript responds to clicks, calculates prices, validates forms, and updates content without reloading the tab.

You don't need to install compilers or heavy IDEs to start—every browser already has a fast JavaScript engine built right in.

## Make a live button react in 20 seconds

Hit **Run**, then tap the button below to watch JavaScript increment the counter and update the screen live:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .box {
        max-width: 300px;
        padding: 16px;
        border-radius: 12px;
        background: #1e293b;
        border: 1px solid #334155;
      }
      button {
        margin-top: 10px;
        padding: 8px 14px;
        border: none;
        border-radius: 8px;
        background: #f59e0b;
        color: #1c1917;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="box">
      <h3 id="msg" style="margin:0;">Coffee cups: 0</h3>
      <button id="orderBtn" type="button">Add one cup</button>
    </div>

    <script>
      let count = 0;
      const msg = document.getElementById('msg');
      const btn = document.getElementById('orderBtn');

      btn.addEventListener('click', () => {
        count++;
        msg.textContent = 'Coffee cups: ' + count;
        msg.style.color = '#4ade80';
      });
    </script>
  </body>
</html>
\`\`\`

## Roadmap across 50 hands-on lessons

1. **JS Tutorial:** variables, operators, functions, objects, strings, arrays, and dates
2. **JS Logic & Flow:** booleans, conditionals, loops, scope, and hoisting
3. **Modern JS & Async:** arrow functions, destructuring, JSON, promises, and \`async / await\`
4. **JS DOM & Projects:** live DOM control, \`fetch\`, \`localStorage\`, and a complete **To-Do App** capstone

[[tip]]
Change one number, string, or color in every example and run it again. Seeing what breaks—and why—builds real intuition faster than memorizing syntax tables.
[[/tip]]

[[note]]
JavaScript and Java are completely different languages. The similar name was purely a 1995 marketing choice.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML ও CSS-এর সাথে JavaScript মূলত কোন কাজটি করে?',
        questionEn: 'What primary role does JavaScript play alongside HTML and CSS?',
        explanationBn: 'HTML কাঠামো এবং CSS ডিজাইন সামলায়, আর JavaScript ইউজারের অ্যাকশনে সাড়া দেওয়া, হিসাব করা ও ইন্টারঅ্যাক্টিভিটি যুক্ত করে।',
        explanationEn: 'HTML defines structure, CSS controls presentation, and JavaScript adds behavior and interactivity.',
        options: [
          { textBn: 'ওয়েব পেজে ইন্টারঅ্যাক্টিভিটি ও লজিক যোগ করা', textEn: 'Adding interactivity and dynamic behavior to pages', isCorrect: true },
          { textBn: 'শুধু ফন্ট ও ব্যাকগ্রাউন্ডের রঙ বদলানো', textEn: 'Only setting fonts and background colors', isCorrect: false },
          { textBn: 'HTML ট্যাগ ছাড়া একাই ওয়েব পেজ সাজানো', textEn: 'Replacing browsers entirely', isCorrect: false },
          { textBn: 'Java প্রোগ্রামের শর্টকাট হিসেবে কাজ করা', textEn: 'Acting as a shorthand version of Java', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'JavaScript শেখা শুরু করতে নিচের কোনটি সত্য?',
        questionEn: 'Which statement is true about getting started with JavaScript?',
        explanationBn: 'প্রতিটি আধুনিক ওয়েব ব্রাউজারের ভেতরেই JavaScript ইঞ্জিন দেওয়া থাকে—তাই আলাদা সফটওয়্যার ছাড়াই রান করা যায়।',
        explanationEn: 'Every modern browser ships with a built-in JavaScript engine, so no extra compiler install is required.',
        options: [
          { textBn: 'যেকোনো আধুনিক ব্রাউজারেই সরাসরি JavaScript রান করে', textEn: 'It runs directly inside every modern web browser', isCorrect: true },
          { textBn: 'আগে Java JDK ইনস্টল করা বাধ্যতামূলক', textEn: 'You must install the Java JDK first', isCorrect: false },
          { textBn: 'শুধু Linux কম্পিউটারে কাজ করে', textEn: 'It only executes on Linux desktops', isCorrect: false },
          { textBn: 'প্রতিবার কোড বদলালে ব্রাউজার রিইনস্টল করতে হয়', textEn: 'You must reinstall the browser after editing a script', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 02. JS Introduction
  // ────────────────────────────────────────────────────────────
  {
    slug: 'introduction',
    groupKey: 'js-tutorial',
    sortOrder: 2,
    titleBn: 'JavaScript পরিচিতি',
    titleEn: 'JS Introduction',
    contentBn: `**JavaScript** একটি হালকা, ইভেন্ট-ভিত্তিক প্রোগ্রামিং ভাষা যা দিয়ে ওয়েব পেজের যেকোনো লেখা, স্টাইল, অ্যাট্রিবিউট ও HTML এলিমেন্ট তাৎক্ষণিকভাবে বদলে ফেলা যায়। একটি সুইচ ক্লিক করে ডার্ক মোড চালু করা থেকে শুরু করে ফর্ম চেক করা—সবই JavaScript দিয়েই হয়।

## JavaScript দিয়ে সাথে সাথে কী কী বদলানো যায়?

| কাজ | JavaScript উদাহরণ |
| --- | --- |
| লেখা বদলানো | \`el.textContent = 'হ্যালো!' \` |
| CSS স্টাইল বদলানো | \`el.style.background = '#22c55e'\` |
| এলিমেন্ট দেখানো বা লুকানো | \`el.style.display = 'none'\` |
| HTML অ্যাট্রিবিউট বদলানো | \`img.src = 'night.png'\` |

## লাইভ ডেমো: একটি বাল্ব সুইচ বানাও

নিচের বাটনগুলোতে ক্লিক করে দেখো JavaScript কীভাবে একই এলিমেন্টের লেখা, রঙ ও বর্ডার গ্লো বদলে দিচ্ছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bulb {
        width: 90px;
        height: 90px;
        border-radius: 50%;
        background: #334155;
        border: 2px solid #475569;
        margin-bottom: 12px;
        transition: all 0.25s ease;
      }
      button {
        padding: 7px 12px;
        margin-right: 6px;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div id="lamp" class="bulb"></div>
    <p id="status">অবস্থা: বন্ধ</p>
    <button type="button" id="onBtn" style="background:#facc15;color:#1c1917;">চালু করো</button>
    <button type="button" id="offBtn" style="background:#475569;color:#f8fafc;">বন্ধ করো</button>

    <script>
      const lamp = document.getElementById('lamp');
      const status = document.getElementById('status');

      document.getElementById('onBtn').addEventListener('click', () => {
        lamp.style.background = '#fde047';
        lamp.style.boxShadow = '0 0 28px #facc15';
        status.textContent = 'অবস্থা: আলো জ্বলছে!';
      });

      document.getElementById('offBtn').addEventListener('click', () => {
        lamp.style.background = '#334155';
        lamp.style.boxShadow = 'none';
        status.textContent = 'অবস্থা: বন্ধ';
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
JavaScript **case-sensitive** (ছোট-বড় হাতের অক্ষর আলাদা হিসেবে দেখে)! \`getElementById\`-এর জায়গায় \`getelementbyid\` লিখলে কোনো এরর না দেখেই কোড কাজ করা বন্ধ করে দিতে পারে—তাই কনসোল চেক করার অভ্যাস গড়ো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript** can read and rewrite HTML text, swap element attributes, tweak CSS styles, and show or hide sections on demand. Any time a web page reacts to your click, tap, or keystroke, JavaScript is pulling the strings behind the scenes.

## 4 things JavaScript changes instantly

| Action | One-line snippet |
| --- | --- |
| Change text | \`el.textContent = 'Updated!'\` |
| Change CSS styles | \`el.style.background = '#22c55e'\` |
| Hide or show elements | \`el.style.display = 'none'\` |
| Swap attributes | \`img.src = 'night.png'\` |

## Try a live lamp switch

Click **Turn On** and **Turn Off** to watch JavaScript animate the bulb's style and status label in place:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bulb {
        width: 90px;
        height: 90px;
        border-radius: 50%;
        background: #334155;
        border: 2px solid #475569;
        margin-bottom: 12px;
        transition: all 0.25s ease;
      }
      button {
        padding: 7px 12px;
        margin-right: 6px;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div id="lamp" class="bulb"></div>
    <p id="status">Status: OFF</p>
    <button type="button" id="onBtn" style="background:#facc15;color:#1c1917;">Turn On</button>
    <button type="button" id="offBtn" style="background:#475569;color:#f8fafc;">Turn Off</button>

    <script>
      const lamp = document.getElementById('lamp');
      const status = document.getElementById('status');

      document.getElementById('onBtn').addEventListener('click', () => {
        lamp.style.background = '#fde047';
        lamp.style.boxShadow = '0 0 28px #facc15';
        status.textContent = 'Status: ON!';
      });

      document.getElementById('offBtn').addEventListener('click', () => {
        lamp.style.background = '#334155';
        lamp.style.boxShadow = 'none';
        status.textContent = 'Status: OFF';
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
JavaScript is strictly **case-sensitive**. Writing \`document.getelementbyid\` instead of \`document.getElementById\` throws a \`TypeError\` and stops the rest of that script block from running.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JavaScript-এ কোনো এলিমেন্টের সাধারণ টেক্সট বদলানোর সবচেয়ে নিরাপদ প্রোপার্টি কোনটি?',
        questionEn: 'Which property safely replaces only the plain text inside an HTML element?',
        explanationBn: '`textContent` সরাসরি সাধারণ টেক্সট বসায়—অন্যের ইনপুট বা HTML ট্যাগ ভুল করে রান হওয়ার ঝুঁকি থাকে না।',
        explanationEn: '`textContent` sets raw text safely without parsing HTML tags.',
        options: [
          { textBn: 'element.textContent', textEn: 'element.textContent', isCorrect: true },
          { textBn: 'element.cssText', textEn: 'element.cssText', isCorrect: false },
          { textBn: 'element.fontColor', textEn: 'element.fontColor', isCorrect: false },
          { textBn: 'element.writeText()', textEn: 'element.writeText()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন মেথড নামটি JavaScript-এ সঠিকভাবে লেখা হয়েছে?',
        questionEn: 'Which method name follows JavaScript case-sensitivity rules correctly?',
        explanationBn: 'JavaScript case-sensitive—তাই সঠিক camelCase বানান হলো `document.getElementById(...)`।',
        explanationEn: 'JavaScript is case-sensitive, so exact camelCase `document.getElementById` is required.',
        options: [
          { textBn: 'document.getElementById()', textEn: 'document.getElementById()', isCorrect: true },
          { textBn: 'document.getelementbyid()', textEn: 'document.getelementbyid()', isCorrect: false },
          { textBn: 'document.GetElementByID()', textEn: 'document.GetElementByID()', isCorrect: false },
          { textBn: 'Document.getElementbyId()', textEn: 'Document.getElementbyId()', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 03. JS Where To
  // ────────────────────────────────────────────────────────────
  {
    slug: 'where-to',
    groupKey: 'js-tutorial',
    sortOrder: 3,
    titleBn: 'JavaScript কোথায় লিখতে হয় (Where To)',
    titleEn: 'JS Where To',
    contentBn: `HTML পেজে **JavaScript** যোগ করার ৩টি প্রধান উপায় আছে: \`<script>\` ট্যাগের ভেতর \`<body>\`-এর একদম নিচে, \`<head>\`-এর ভেতর (সাধারণত \`defer\` সহ), অথবা আলাদা \`.js\` ফাইল (\`<script src="app.js" defer></script>\`) লিংক করে।

## কোথায় \`<script>\` রাখা সবচেয়ে ভালো?

| অবস্থান | কখন ব্যবহার করবে | সুবিধা |
| --- | --- | --- |
| \`</body>\`-এর ঠিক আগে | ছোট ইনলাইন স্ক্রিপ্টের জন্য | সব HTML লোড হওয়ার পর JS চলে, তাই \`null\` এরর হয় না |
| \`<head>\` + \`defer\` | আলাদা \`app.js\` ফাইলের জন্য (সেরা প্র্যাকটিস!) | HTML পার্স হওয়ার ফাঁকেই ব্যাকগ্রাউন্ডে ডাউনলোড হয় |
| ইনলাইন অ্যাট্রিবিউট (\`onclick="..."\`) | প্রায় কখনোই না! | HTML আর JS মিশে গিয়ে রক্ষণাবেক্ষণ কঠিন হয়ে পড়ে |

\`\`\`text
<!-- বাস্তব প্রজেক্টে সেরা নিয়ম: আলাদা ফাইল + defer -->
<head>
  <script src="app.js" defer></script>
</head>
\`\`\`

## \`<script>\` ঠিকভাবে বসিয়ে রান করে দেখো

এখানে HTML বাটনটি আগে তৈরি হয়েছে, আর \`<script>\` একদম \`</body>\`-এর আগে রাখা হয়েছে—তাই বাটনটি সরাসরি খুঁজে পায়:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <h3 id="title">আগে HTML লোড হয়েছে</h3>
    <button id="changeBtn" type="button">JS দিয়ে বদলাও</button>

    <script>
      const btn = document.getElementById('changeBtn');
      const title = document.getElementById('title');
      btn.addEventListener('click', () => {
        title.textContent = 'স্ক্রিপ্ট নিখুঁতভাবে বাটনটি খুঁজে পেয়েছে!';
        title.style.color = '#4ade80';
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`<head>\`-এর ভেতর \`defer\` ছাড়াই কোনো DOM স্ক্রিপ্ট লিখলে HTML তৈরি হওয়ার আগেই JS রান হয়ে যায়—তখন \`document.getElementById('btn')\` রিটার্ন করে \`null\`, আর কোড ক্র্যাশ করে!
[[/warn]]

[[tip]]
এক্সটার্নাল \`<script src="app.js" defer></script>\` ব্যবহার করলে ব্রাউজার ফাইলটি ক্যাশ করে রাখে—তাই পরের বার পেজ অনেক দ্রুত লোড হয়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `HTML loads **JavaScript** inside \`<script>\` tags—either inline right before \`</body>\`, or linked from an external \`.js\` file using \`<script src="app.js" defer></script>\`. Choosing the right spot keeps pages fast and prevents frustrating \`null\` element errors.

## Where should your \`<script>\` tag live?

| Placement | Best for | Why it works |
| --- | --- | --- |
| Right before \`</body>\` | Quick single-page demos | Every HTML element already exists when JS executes |
| \`<head>\` with \`defer\` | Production external \`.js\` files | Downloads in parallel, waits for HTML parsing before running |
| Inline \`onclick="..."\` | Avoid in real projects | Mixes structure and logic, harder to debug |

\`\`\`text
<!-- Recommended pattern for external scripts -->
<head>
  <script src="app.js" defer></script>
</head>
\`\`\`

## Test safe script placement live

Because the \`<script>\` sits at the bottom of \`<body>\`, \`getElementById('changeBtn')\` reliably finds the button every time:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <h3 id="title">HTML loaded first</h3>
    <button id="changeBtn" type="button">Update with JS</button>

    <script>
      const btn = document.getElementById('changeBtn');
      const title = document.getElementById('title');
      btn.addEventListener('click', () => {
        title.textContent = 'The script found the button cleanly!';
        title.style.color = '#4ade80';
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Dropping a DOM script inside \`<head>\` without \`defer\` makes it run *before* \`<body>\` exists—so \`document.getElementById(...)\` returns \`null\` and crashes your click handler.
[[/warn]]

[[tip]]
External \`.js\` files let browsers cache your script across pages and keep your HTML readable. Never put JavaScript code *inside* a \`<script src="...">\` tag—browsers ignore the inline body when \`src\` is set.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML-এর `<head>` সেকশনে আলাদা `app.js` ফাইল যুক্ত করার সবচেয়ে নিরাপদ ও দ্রুত উপায় কোনটি?',
        questionEn: 'What is the cleanest attribute to add when linking `app.js` inside `<head>`?',
        explanationBn: '`defer` দিলে ব্রাউজার HTML পড়ার পাশাপাশি JS ফাইল ডাউনলোড করে নেয় এবং পুরো HTML তৈরি হওয়ার পর স্ক্রিপ্টটি রান করে।',
        explanationEn: '`defer` downloads the script in parallel without blocking HTML parsing and waits until the DOM is ready to execute.',
        options: [
          { textBn: '<script src="app.js" defer></script>', textEn: '<script src="app.js" defer></script>', isCorrect: true },
          { textBn: '<script href="app.js"></script>', textEn: '<script href="app.js"></script>', isCorrect: false },
          { textBn: '<link rel="js" src="app.js">', textEn: '<link rel="js" src="app.js">', isCorrect: false },
          { textBn: '<script src="app.js" pause></script>', textEn: '<script src="app.js" pause></script>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো `<script src="app.js">` ট্যাগের ভেতরও যদি কিছু JavaScript কোড লিখে দাও, ব্রাউজার কী করবে?',
        questionEn: 'What happens if you write inline JS code inside a `<script src="app.js">` tag?',
        explanationBn: '`src` অ্যাট্রিবিউট থাকলে ব্রাউজার শুধু বাইরের ফাইলটি লোড করে—ট্যাগের ভেতরের ইনলাইন কোড সম্পূর্ণ উপেক্ষা করে।',
        explanationEn: 'When `src` is present, browsers load the external file and silently ignore any code written between the tags.',
        options: [
          { textBn: 'বাইরের ফাইলটি চলবে, কিন্তু ভেতরের কোড বাদ পড়বে', textEn: 'It loads `app.js` and ignores the inline code', isCorrect: true },
          { textBn: 'দুটো কোড একসাথে মিশে যাবে', textEn: 'It merges both scripts into one', isCorrect: false },
          { textBn: 'ভেতরের কোডটি শুধু চলবে', textEn: 'It runs only the inline code', isCorrect: false },
          { textBn: 'HTML পেজটি সম্পূর্ণ সাদা হয়ে যাবে', textEn: 'It deletes the HTML body', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 04. JS Output
  // ────────────────────────────────────────────────────────────
  {
    slug: 'output',
    groupKey: 'js-tutorial',
    sortOrder: 4,
    titleBn: 'JavaScript আউটপুট (Output)',
    titleEn: 'JS Output',
    contentBn: `**JavaScript আউটপুট** দেখানোর ৪টি পরিচিত উপায় আছে: DOM এলিমেন্টের \`textContent\` / \`innerHTML\` বদলে সরাসরি পেজে দেখানো, ডিবাগিংয়ের জন্য \`console.log()\`, পপআপের জন্য \`window.alert()\`, আর \`document.write()\` (যেটি পুরনো এবং পেজ লোডের পর ব্যবহার করা বিপজ্জনক)।

## ৪টি আউটপুট উপায়ের তুলনা

| মেথড | কোথায় দেখায় | কখন ব্যবহার করবে |
| --- | --- | --- |
| \`el.textContent\` / \`el.innerHTML\` | সরাসরি ওয়েব পেজের ভেতর | আসল ইউজারকে তথ্য দেখাতে (সেরা উপায়!) |
| \`console.log()\` | ব্রাউজার DevTools Console | নিজে কোড টেস্ট ও ডিবাগ করতে |
| \`window.alert()\` | পপআপ ডায়ালগ বক্স | বাস্তব অ্যাপে এড়িয়ে চলাই ভালো (ইউজারকে আটকে দেয়) |
| \`document.write()\` | পুরো পেজ মুছে নতুন করে লেখে | প্রোডাকশনে কখনোই ব্যবহার কোরো না! |

## লাইভ কনসোল ও DOM আউটপুট টেস্ট করো

নিচের উদাহরণে আমরা একই হিসাবকে DOM-এ দেখাচ্ছি এবং একটি ছোট্ট ইনলাইন লগ বক্সে \`console.log()\`-এর ফল তুলে ধরেছি:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .panel { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; margin-top: 10px; }
      .log { font-family: monospace; color: #4ade80; font-size: 13px; }
      button { padding: 7px 12px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <button id="calcBtn" type="button">মোট বিল হিসাব করো</button>
    <div class="panel">
      <div><strong>পেজে আউটপুট (textContent):</strong> <span id="bill">এখনো হিসাব হয়নি</span></div>
      <div class="log" id="miniConsole" style="margin-top:8px;">// Console output এখানে আসবে...</div>
    </div>

    <script>
      document.getElementById('calcBtn').addEventListener('click', () => {
        const tea = 20;
        const samosa = 15;
        const total = tea + samosa;

        // ১) আসল পেজে দেখানো
        document.getElementById('bill').textContent = total + ' টাকা';
        // ২) ব্রাউজার DevTools কনসোলেও লগ করা
        console.log('Total bill =', total);
        document.getElementById('miniConsole').textContent = '> Total bill = ' + total;
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
ওয়েব পেজ পুরোপুরি লোড হওয়ার পর কোনো বাটনে ক্লিক করে **\`document.write()\`** চালালে ব্রাউজার তোমার **পুরো HTML পেজ মুছে ফেলে** শুধু নতুন লেখাটি রেখে দেয়! তাই সবসময় \`textContent\` বা \`innerHTML\` ব্যবহার করো।
[[/warn]]

[[note]]
নিরাপত্তার কারণে এই **TryIt** স্যান্ডবক্সের ভেতর ব্রাউজার পপআপ (\`window.alert()\`) বন্ধ থাকে। বাস্তব পেজে \`window.alert('Hi!')\` লিখলে একটি ওকে-বাটনসহ পপআপ আসে, তবে আধুনিক UX-এ কাস্টম টোস্ট বা DOM মেসেজ ব্যবহার করাই শ্রেয়।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript output** usually goes to one of four places: directly into the page via \`textContent\` / \`innerHTML\`, into DevTools via \`console.log()\`, into a blocking dialog via \`window.alert()\`, or via legacy \`document.write()\`. In modern apps, DOM updates handle what users see while \`console.log()\` handles debugging.

## Comparing the 4 output methods

| Method | Target | When to use |
| --- | --- | --- |
| \`el.textContent\` / \`el.innerHTML\` | Inside an HTML element | Real user-facing output |
| \`console.log()\` | Browser DevTools Console | Quick inspection and debugging |
| \`window.alert()\` | Blocking popup dialog | Avoid in production UX |
| \`document.write()\` | Overwrites the document | Legacy only — do not use! |

## Test DOM output & console logging live

Click **Calculate total** to update both the visible page (\`textContent\`) and a simulated console panel mirroring \`console.log()\`:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .panel { padding: 12px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; margin-top: 10px; }
      .log { font-family: monospace; color: #4ade80; font-size: 13px; }
      button { padding: 7px 12px; border: none; border-radius: 8px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
    </style>
  </head>
  <body>
    <button id="calcBtn" type="button">Calculate total</button>
    <div class="panel">
      <div><strong>DOM output (textContent):</strong> <span id="bill">Waiting...</span></div>
      <div class="log" id="miniConsole" style="margin-top:8px;">// Console output appears here...</div>
    </div>

    <script>
      document.getElementById('calcBtn').addEventListener('click', () => {
        const coffee = 4;
        const pastry = 3;
        const total = coffee + pastry;

        document.getElementById('bill').textContent = '$' + total;
        console.log('Total bill =', total);
        document.getElementById('miniConsole').textContent = '> Total bill = ' + total;
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Calling **\`document.write()\`** after an HTML page has finished loading **wipes the entire existing page** and replaces it with only your new string. Always target an element with \`textContent\` or \`innerHTML\` instead.
[[/warn]]

[[note]]
For safety, native popup dialogs (\`window.alert()\`) are disabled inside this **TryIt** sandbox. In a regular tab \`alert()\` pauses everything until dismissed—another reason modern interfaces prefer inline banners or toasts.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পেজ সম্পূর্ণ লোড হওয়ার পর কোনো বাটনের ক্লিকে `document.write("Hi")` চালালে কী ঘটে?',
        questionEn: 'What happens when `document.write("Hi")` runs after an HTML document has finished loading?',
        explanationBn: 'লোড শেষ হওয়ার পর `document.write()` কল করলে ব্রাউজার আগের পুরো HTML ডকুমেন্ট মুছে ফেলে শুধু নতুন লেখাটি দেখায়।',
        explanationEn: 'Calling `document.write()` after page load overwrites and erases the entire existing HTML document.',
        options: [
          { textBn: 'আগের পুরো HTML পেজ মুছে গিয়ে শুধু "Hi" দেখাবে', textEn: 'It erases the entire existing page and shows only "Hi"', isCorrect: true },
          { textBn: 'পেজের একদম নিচে ছোট্ট নোট হিসেবে যোগ হবে', textEn: 'It safely appends a note at the footer', isCorrect: false },
          { textBn: 'শুধু কনসোলে প্রিন্ট হবে', textEn: 'It logs silently to DevTools', isCorrect: false },
          { textBn: 'কোনো কিছুই ঘটবে না', textEn: 'Nothing happens at all', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোডের মান ইউজারকে না দেখিয়ে নিজে ডিবাগ ও চেক করার জন্য কোনটি সবচেয়ে বেশি ব্যবহার করা হয়?',
        questionEn: 'Which output method is best for inspecting values while debugging without altering the page UI?',
        explanationBn: '`console.log()` ব্রাউজারের DevTools Console-এ ডেটা দেখায়, তাই আসল ইউজারের পেজ ডিজাইন অক্ষত থাকে।',
        explanationEn: '`console.log()` prints diagnostic values straight to DevTools without changing the visible page.',
        options: [
          { textBn: 'console.log()', textEn: 'console.log()', isCorrect: true },
          { textBn: 'window.print()', textEn: 'window.print()', isCorrect: false },
          { textBn: 'document.erase()', textEn: 'document.erase()', isCorrect: false },
          { textBn: 'window.alert()', textEn: 'window.alert()', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 05. JS Statements
  // ────────────────────────────────────────────────────────────
  {
    slug: 'statements',
    groupKey: 'js-tutorial',
    sortOrder: 5,
    titleBn: 'JavaScript স্টেটমেন্ট (Statements)',
    titleEn: 'JS Statements',
    contentBn: `**JavaScript স্টেটমেন্ট** হলো কম্পিউটারকে দেওয়া একটি পূর্ণাঙ্গ নির্দেশ—যেমন একটা ভ্যারিয়েবল তৈরি করা, দুটো সংখ্যা যোগ করা বা স্ক্রিনে লেখা বদলানো। একটি প্রোগ্রাম মূলত এরকম অনেকগুলো স্টেটমেন্টের ক্রম, যেগুলো ওপর থেকে নিচে এক এক করে চলে।

## স্টেটমেন্ট লেখার ৩টি জরুরি নিয়ম

- **সেমিকোলন (\`;\`):** প্রতিটি নির্দেশের শেষে সেমিকোলন দেওয়া পরিচ্ছন্ন অভ্যাস। যদিও JavaScript অনেক সময় নিজেই অনুমান করে নেয় (ASI), তবুও \`return\`-এর পর লাইন ভাঙা বা এক লাইনে দুই স্টেটমেন্ট লেখার সময় সেমিকোলন না দিলে বাগ তৈরি হয়।
- **কোড ব্লক (\`{ ... }\`):** একাধিক স্টেটমেন্টকে একসাথে গ্রুপ করে রাখতে সেকেন্ড ব্র্যাকেট ব্যবহার হয়—যেমন ফাংশন বা \`if\` শর্তের ভেতর।
- **অতিরিক্ত স্পেস:** \`let x=5;\` আর \`let x = 5;\` ব্রাউজারের কাছে একই, কিন্তু স্পেস দিয়ে লিখলে কোড মানুষের পড়তে অনেক সহজ হয়।

## কোড ব্লক ও স্টেটমেন্ট রান করে দেখো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      .out { margin-top: 10px; padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <button id="runBtn" type="button">স্টেটমেন্টগুলো চালাও</button>
    <div id="result" class="out">ফলাফল এখানে দেখাবে...</div>

    <script>
      function showOrderSummary() { // কোড ব্লকের শুরু
        let price = 120;          // স্টেটমেন্ট ১
        let qty = 3;              // স্টেটমেন্ট ২
        let total = price * qty;  // স্টেটমেন্ট ৩
        document.getElementById('result').textContent =
          qty + ' টি আইটেমের মোট বিল: ' + total + ' টাকা';
      }                           // কোড ব্লকের শেষ

      document.getElementById('runBtn').addEventListener('click', showOrderSummary);
    </script>
  </body>
</html>
\`\`\`

[[warn]]
কখনোই **\`return\`** লেখার ঠিক পরেই Enter চেপে পরের লাইনে মান লিখো না! JavaScript তখন নিজেই \`return;\` (মানে \`undefined\`) বসিয়ে দেয় এবং নিচের লাইনের মানটি আর রিটার্ন হয় না।
[[/warn]]

[[tip]]
একটি লাইনে একটিই স্টেটমেন্ট লেখো এবং ইন্ডেন্টেশন (২ স্পেস) মেনে চলো—তাতে ৬ মাস পর নিজের কোড খুললেও সহজেই বুঝতে পারবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `A **JavaScript statement** is a single instruction executed by the browser—declare a variable, multiply two numbers, or update the DOM. Scripts run statements top to bottom, grouped into reusable code blocks wrapped in curly braces \`{ ... }\`.

## 3 habits that keep statements clean

- **End statements clearly:** JavaScript has Automatic Semicolon Insertion (ASI), yet explicit semicolons prevent subtle parsing bugs when lines combine.
- **Group logic with \`{ ... }\`:** Functions, \`if\` branches, and loops all rely on code blocks to know which statements belong together.
- **Add readable spacing:** \`let sum = a + b;\` runs identically to \`let sum=a+b;\`, while being far easier to scan during debugging.

## Run a block of statements live

Click the button below to trigger the \`showOrderSummary()\` code block step by step:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 8px 14px; border: none; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: bold; cursor: pointer; }
      .out { margin-top: 10px; padding: 10px 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <button id="runBtn" type="button">Run statements</button>
    <div id="result" class="out">Result appears here...</div>

    <script>
      function showOrderSummary() { // block start
        let price = 15;           // statement 1
        let qty = 3;              // statement 2
        let total = price * qty;  // statement 3
        document.getElementById('result').textContent =
          qty + ' items total: $' + total;
      }                           // block end

      document.getElementById('runBtn').addEventListener('click', showOrderSummary);
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Never press Enter immediately after **\`return\`** before writing the value! Automatic Semicolon Insertion turns it into \`return;\`, quietly returning \`undefined\` instead of your expression.
[[/warn]]

[[tip]]
Keep one statement per line with consistent 2-space indentation. Your future self debugging at midnight will thank you.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'JavaScript-এ একাধিক স্টেটমেন্টকে একটি কোড ব্লকে একসাথে গ্রুপ করতে কোন চিহ্ন ব্যবহার করা হয়?',
        questionEn: 'Which symbols group multiple JavaScript statements into a single code block?',
        explanationBn: 'সেকেন্ড ব্র্যাকেট বা কার্লি ব্রেস `{ ... }` দিয়ে ফাংশন, `if` ব্লক ও লুপের স্টেটমেন্টগুলো গ্রুপ করা হয়।',
        explanationEn: 'Curly braces `{ ... }` define code blocks for functions, conditionals, and loops.',
        options: [
          { textBn: '{ ... } (কার্লি ব্রেস)', textEn: '{ ... } (curly braces)', isCorrect: true },
          { textBn: '[ ... ] (স্কয়ার ব্র্যাকেট)', textEn: '[ ... ] (square brackets)', isCorrect: false },
          { textBn: '( ... ) (ফার্স্ট ব্র্যাকেট)', textEn: '( ... ) (parentheses)', isCorrect: false },
          { textBn: '< ... > (অ্যাঙ্গেল ব্র্যাকেট)', textEn: '< ... > (angle brackets)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`return` লেখার পরপরই Enter চেপে পরের লাইনে `42` লিখলে JavaScript কী রিটার্ন করে?',
        questionEn: 'What does JavaScript return if you put a newline right after `return` before `42`?',
        explanationBn: 'Automatic Semicolon Insertion (ASI)-এর কারণে `return`-এর পর নিজেই সেমিকোলন বসে যায় এবং ফাংশন `undefined` রিটার্ন করে।',
        explanationEn: 'ASI inserts a semicolon right after `return`, so the function returns `undefined` instead of `42`.',
        options: [
          { textBn: 'undefined', textEn: 'undefined', isCorrect: true },
          { textBn: '42', textEn: '42', isCorrect: false },
          { textBn: 'null', textEn: 'null', isCorrect: false },
          { textBn: '0', textEn: '0', isCorrect: false },
        ],
      },
    ],
  },
]
