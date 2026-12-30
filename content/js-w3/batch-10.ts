import type { JsChapterDef } from './types'

/**
 * JavaScript Batch 10 (Lessons 46–50 — COURSE COMPLETE!):
 *   46. dom-html-css  — JS DOM HTML & CSS
 *   47. dom-events    — JS DOM Event Listeners
 *   48. fetch-api     — JS Fetch API
 *   49. local-storage — JS Local Storage
 *   50. todo-project  — JS To-Do App Project (single-page capstone)
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const JS_BATCH_10: JsChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 46. JS DOM HTML & CSS
  // ────────────────────────────────────────────────────────────
  {
    slug: 'dom-html-css',
    groupKey: 'js-dom',
    sortOrder: 46,
    titleBn: 'JavaScript DOM HTML ও CSS ম্যানিপুলেশন',
    titleEn: 'JS DOM HTML & CSS',
    contentBn: `**JavaScript DOM ম্যানিপুলেশন** দিয়ে তুমি রিয়েল-টাইমে পেজের লেখা, নতুন HTML এলিমেন্ট, অ্যাট্রিবিউট ও CSS ক্লাস বদলাতে পারো। নিরাপদ ও দ্রুত কোড লেখার জন্য ইউজারের লেখায় **\`textContent\`**, স্টাইল বদলাতে **\`classList\`**, আর নতুন ট্যাগ জুড়তে **\`document.createElement()\`** ব্যবহার করাই সেরা অভ্যাস।

## গুরুত্বপূর্ণ প্রোপার্টি ও মেথডসমূহ

| কাজ | সেরা মেথড | কেন ব্যবহার করবে |
| --- | --- | --- |
| সাধারণ লেখা বদলানো | \`el.textContent = txt\` | দ্রুত ও **XSS-নিরাপদ** (HTML রান করে না) |
| বিশ্বস্ত HTML বসানো | \`el.innerHTML = html\` | শুধু নিজের বানানো স্ট্যাটিক মার্কআপের জন্য |
| CSS ক্লাস যোগ/বাদ | \`el.classList.toggle('active')\` | inline \`style\`-এর চেয়ে অনেক পরিচ্ছন্ন |
| নতুন এলিমেন্ট তৈরি | \`document.createElement('li')\` | সরাসরি DOM নোড বানিয়ে \`append()\` করা যায় |
| অ্যাট্রিবিউট বদলানো | \`el.setAttribute('aria-pressed', 'true')\` | accessibility ও \`href\`/\`src\` আপডেট |

## লাইভ কার্ড থিম ও ডাইনামিক ট্যাগ নির্মাতা

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #preview { padding: 14px; border-radius: 10px; background: #1e293b; border: 2px solid #334155; transition: 0.25s; }
      #preview.featured { background: #172554; border-color: #38bdf8; }
      .controls { margin-top: 10px; display: flex; gap: 6px; flex-wrap: wrap; }
      input { flex: 1; min-width: 140px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #badges { margin-top: 10px; display: flex; gap: 6px; flex-wrap: wrap; }
      .badge { padding: 4px 10px; border-radius: 999px; background: #334155; font-size: 12px; }
    </style>
  </head>
  <body>
    <div id="preview">
      <h3 id="cardTitle" style="margin:0 0 6px;">আমার প্রজেক্ট কার্ড</h3>
      <p style="margin:0;color:#cbd5e1;">নিচে লিখে নতুন নিরাপদ ব্যাজ যোগ করো অথবা থিম টগল করো।</p>
      <div id="badges"></div>
    </div>

    <div class="controls">
      <input id="tagInput" placeholder="নতুন ট্যাগ (যেমন: Responsive)" />
      <button id="addTag" type="button">ব্যাজ যোগ করো</button>
      <button id="toggleTheme" type="button">Featured টগল</button>
    </div>

    <script>
      const preview = document.getElementById('preview');
      const badges = document.getElementById('badges');
      const tagInput = document.getElementById('tagInput');

      document.getElementById('addTag').addEventListener('click', () => {
        const label = tagInput.value.trim();
        if (!label) return;
        const span = document.createElement('span');
        span.className = 'badge';
        span.textContent = label; // XSS-নিরাপদ!
        badges.append(span);
        tagInput.value = '';
      });

      document.getElementById('toggleTheme').addEventListener('click', () => {
        preview.classList.toggle('featured');
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
ইউজারের ইনপুট বা API থেকে পাওয়া লেখা কখনো সরাসরি **\`el.innerHTML\`**-এ বসাবে না! কেউ \`<img src=x onerror=...>\` লিখলে সেটি **XSS (Cross-Site Scripting)** আক্রমণ ঘটাতে পারে। ইউজার ডেটার জন্য সবসময় **\`textContent\`** ব্যবহার করো।
[[/warn]]

[[tip]]
একাধিক CSS প্রোপার্টি একসাথে বদলাতে চাইলে \`el.style.color\`, \`el.style.background\`, \`el.style.border\` আলাদা আলাদা না লিখে CSS-এ একটি ক্লাস বানিয়ে JavaScript থেকে \`el.classList.toggle('active')\` কল করো!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**JavaScript DOM manipulation** lets you update text, toggle styling, and insert brand-new elements while the page is live. For clean and secure code, reach for **\`textContent\`** for untrusted text, **\`classList\`** for styling state changes, and **\`document.createElement()\`** to build new nodes cleanly.

## Essential DOM manipulation tools

| Task | Best API | Why it wins |
| --- | --- | --- |
| Update plain text | \`el.textContent = txt\` | Fast and **XSS-safe** (never parses HTML) |
| Insert static markup | \`el.innerHTML = html\` | Only for trusted hardcoded templates |
| Toggle CSS state | \`el.classList.toggle('active')\` | Cleaner than scattering inline styles |
| Create new element | \`document.createElement('li')\` | Preserves existing listeners & avoids re-parsing |
| Update attributes | \`el.setAttribute('aria-pressed', 'true')\` | Handles accessibility, \`href\`, \`src\`, etc. |

## Build a live badge list and theme switcher

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      #preview { padding: 14px; border-radius: 10px; background: #1e293b; border: 2px solid #334155; transition: 0.25s; }
      #preview.featured { background: #172554; border-color: #38bdf8; }
      .controls { margin-top: 10px; display: flex; gap: 6px; flex-wrap: wrap; }
      input { flex: 1; min-width: 140px; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #38bdf8; color: #082f49; font-weight: bold; cursor: pointer; }
      #badges { margin-top: 10px; display: flex; gap: 6px; flex-wrap: wrap; }
      .badge { padding: 4px 10px; border-radius: 999px; background: #334155; font-size: 12px; }
    </style>
  </head>
  <body>
    <div id="preview">
      <h3 id="cardTitle" style="margin:0 0 6px;">Project Preview Card</h3>
      <p style="margin:0;color:#cbd5e1;">Add safe badges below or toggle the featured state.</p>
      <div id="badges"></div>
    </div>

    <div class="controls">
      <input id="tagInput" placeholder="New tag (e.g. Responsive)" />
      <button id="addTag" type="button">Add Badge</button>
      <button id="toggleTheme" type="button">Toggle Featured</button>
    </div>

    <script>
      const preview = document.getElementById('preview');
      const badges = document.getElementById('badges');
      const tagInput = document.getElementById('tagInput');

      document.getElementById('addTag').addEventListener('click', () => {
        const label = tagInput.value.trim();
        if (!label) return;
        const span = document.createElement('span');
        span.className = 'badge';
        span.textContent = label; // XSS-safe!
        badges.append(span);
        tagInput.value = '';
      });

      document.getElementById('toggleTheme').addEventListener('click', () => {
        preview.classList.toggle('featured');
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Never inject raw user input into **\`innerHTML\`**—if someone submits \`<img src=x onerror=...>\`, the browser runs untrusted code (**XSS vulnerability**). Always use **\`textContent\`** for dynamic user strings.
[[/warn]]

[[tip]]
Define visual states in CSS classes and flip them with \`el.classList.toggle('featured')\` instead of juggling multiple \`el.style.*\` assignments in JavaScript.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইউজারের ইনপুট বক্স থেকে নেওয়া লেখা পেজে দেখানোর সময় কোন প্রোপার্টিটি XSS আক্রমণ থেকে নিরাপদ?',
        questionEn: 'Which DOM property is safest against XSS when rendering untrusted user input?',
        explanationBn: '`textContent` কোনো HTML বা `<script>` ট্যাগ পার্স করে না, সরাসরি সাধারণ লেখা হিসেবে দেখায়—তাই এটি XSS-নিরাপদ।',
        explanationEn: '`textContent` inserts literal plain text without parsing HTML tags, neutralizing XSS payloads.',
        options: [
          { textBn: 'el.textContent', textEn: '`el.textContent`', isCorrect: true },
          { textBn: 'el.innerHTML', textEn: '`el.innerHTML`', isCorrect: false },
          { textBn: 'el.outerHTML', textEn: '`el.outerHTML`', isCorrect: false },
          { textBn: 'document.write()', textEn: '`document.write()`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি এলিমেন্টে `.active` ক্লাস থাকলে সরিয়ে ফেলতে এবং না থাকলে যোগ করতে সবচেয়ে সংক্ষিপ্ত মেথড কোনটি?',
        questionEn: 'Which method removes `.active` if present and adds it if missing?',
        explanationBn: '`classList.toggle("active")` এক লাইনেই ক্লাস থাকা/না-থাকা উল্টে দেয়।',
        explanationEn: '`el.classList.toggle("active")` flips the class presence in one concise call.',
        options: [
          { textBn: 'el.classList.toggle("active")', textEn: '`el.classList.toggle("active")`', isCorrect: true },
          { textBn: 'el.classList.add("active")', textEn: '`el.classList.add("active")`', isCorrect: false },
          { textBn: 'el.classList.swap("active")', textEn: '`el.classList.swap("active")`', isCorrect: false },
          { textBn: 'el.style.class = "active"', textEn: '`el.style.class = "active"`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 47. JS DOM Event Listeners
  // ────────────────────────────────────────────────────────────
  {
    slug: 'dom-events',
    groupKey: 'js-dom',
    sortOrder: 47,
    titleBn: 'JavaScript DOM Event Listeners ও Delegation',
    titleEn: 'JS DOM Event Listeners',
    contentBn: `**\`addEventListener()\`** হলো HTML ও JavaScript আলাদা রেখে ক্লিক, টাইপিং, ফর্ম সাবমিট ও কিবোর্ড অ্যাকশন শোনার আধুনিক নিয়ম। এর সাথে **Event Delegation** শিখলে ডাইনামিকভাবে তৈরি হওয়া শত শত বাটনের জন্য আলাদা আলাদা লিসেনার না বসিয়ে **একটি প্যারেন্ট লিসেনারেই** সব নিয়ন্ত্রণ করা যায়!

## Event Object-এর ৩টি জরুরি টুল

- **\`event.preventDefault()\`** — ফর্ম সাবমিট করলে পেজ রিলোড হওয়া বা লিংকে ক্লিক করলে পেজ জাম্প করা বন্ধ করে।
- **\`event.target\`** — ঠিক কোন ভেতরের এলিমেন্টটিতে ক্লিক হয়েছে তা বলে।
- **\`event.target.closest('button')\`** — বাটনের ভেতরে আইকন বা \`<span>\` থাকলেও নিরাপদে আসল \`<button>\` খুঁজে বের করে!

## লাইভ Event Delegation ও ফর্ম সাবমিট ডেমো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      form { display: flex; gap: 6px; margin-bottom: 10px; }
      input { flex: 1; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
      li { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-radius: 6px; background: #1e293b; border: 1px solid #334155; }
      .del { background: #ef4444; color: #fff; padding: 4px 9px; font-size: 12px; }
    </style>
  </head>
  <body>
    <form id="itemForm">
      <input id="itemInput" placeholder="নতুন নোট লিখে Enter চাপো" />
      <button type="submit">যোগ করো</button>
    </form>
    <ul id="list">
      <li><span>Event Delegation শেখো</span><button class="del" type="button">মুছো</button></li>
    </ul>

    <script>
      const form = document.getElementById('itemForm');
      const input = document.getElementById('itemInput');
      const list = document.getElementById('list');

      form.addEventListener('submit', (e) => {
        e.preventDefault(); // পেজ রিলোড আটকাও!
        const text = input.value.trim();
        if (!text) return;

        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = text;
        const del = document.createElement('button');
        del.className = 'del';
        del.type = 'button';
        del.textContent = 'মুছো';

        li.append(span, del);
        list.append(li);
        input.value = '';
      });

      // প্যারেন্ট <ul>-এ মাত্র ১টি লিসেনার: নতুন আইটেমের বাটনেও কাজ করবে!
      list.addEventListener('click', (e) => {
        const btn = e.target.closest('.del');
        if (!btn) return;
        btn.closest('li').remove();
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
**Event Delegation** কীভাবে কাজ করে? নিচের বাটনে ক্লিক করলে ইভেন্টটি ধাপে ধাপে উপরের প্যারেন্ট এলিমেন্টে ওঠে (**event bubbling**)। তাই \`<ul>\`-এ একটি লিসেনার রাখলেই ভবিষ্যতে যোগ হওয়া সব \`<li>\` বাটনেও ক্লিক ধরা যায়!
[[/tip]]

[[warn]]
\`<form>\`-এর ভেতরে সাবমিট লিসেনারে **\`event.preventDefault()\`** দিতে ভুলে গেলে সাবমিটের সাথে সাথেই পুরো পেজ রিলোড হয়ে সব ডেটা হারিয়ে যাবে!
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**\`addEventListener()\`** keeps behavior cleanly separated from HTML markup and lets you attach multiple handlers to the same element. Pair it with **event delegation** so one listener on a parent container handles clicks across hundreds of existing—and future—child items.

## Three essentials on the \`event\` object

- **\`e.preventDefault()\`** — stops default browser behavior such as full-page reloads on form submission.
- **\`e.target\`** — the exact nested element where the interaction originated.
- **\`e.target.closest('button')\`** — reliably resolves the intended button even if the user clicked an icon or \`<span>\` inside it.

## Combine \`submit\` handling with delegated delete clicks

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      form { display: flex; gap: 6px; margin-bottom: 10px; }
      input { flex: 1; padding: 7px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      button { padding: 7px 12px; border: none; border-radius: 6px; background: #f59e0b; color: #1c1917; font-weight: bold; cursor: pointer; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
      li { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-radius: 6px; background: #1e293b; border: 1px solid #334155; }
      .del { background: #ef4444; color: #fff; padding: 4px 9px; font-size: 12px; }
    </style>
  </head>
  <body>
    <form id="itemForm">
      <input id="itemInput" placeholder="Type a note and press Enter" />
      <button type="submit">Add</button>
    </form>
    <ul id="list">
      <li><span>Learn event delegation</span><button class="del" type="button">Delete</button></li>
    </ul>

    <script>
      const form = document.getElementById('itemForm');
      const input = document.getElementById('itemInput');
      const list = document.getElementById('list');

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = text;
        const del = document.createElement('button');
        del.className = 'del';
        del.type = 'button';
        del.textContent = 'Delete';

        li.append(span, del);
        list.append(li);
        input.value = '';
      });

      // One listener on <ul> handles every current and future delete button
      list.addEventListener('click', (e) => {
        const btn = e.target.closest('.del');
        if (!btn) return;
        btn.closest('li').remove();
      });
    </script>
  </body>
</html>
\`\`\`

[[tip]]
Event delegation works thanks to **event bubbling**—clicks travel upward from child to parent, so one listener on \`<ul>\` effortlessly manages dynamically appended rows.
[[/tip]]

[[warn]]
Forgetting **\`e.preventDefault()\`** inside a \`form\` \`submit\` handler triggers a full page reload and wipes out your in-memory DOM state instantly.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ফর্ম সাবমিট করার সময় পেজটি যেন রিলোড না হয় তার জন্য কোন লাইনটি লিখতে হয়?',
        questionEn: 'Which call prevents a form `submit` event from reloading the page?',
        explanationBn: '`event.preventDefault()` ব্রাউজারের ডিফল্ট ফর্ম সাবমিশন রিলোড বন্ধ করে দেয়।',
        explanationEn: '`event.preventDefault()` cancels the browser’s default submit reload behavior.',
        options: [
          { textBn: 'event.preventDefault();', textEn: '`event.preventDefault();`', isCorrect: true },
          { textBn: 'event.stopPropagation();', textEn: '`event.stopPropagation();`', isCorrect: false },
          { textBn: 'form.cancel();', textEn: '`form.cancel();`', isCorrect: false },
          { textBn: 'return null;', textEn: '`return null;`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Event Delegation প্যাটার্নের সবচেয়ে বড় সুবিধা কী?',
        questionEn: 'What is the main advantage of event delegation on a parent element?',
        explanationBn: 'একটি মাত্র লিসেনার দিয়েই বিদ্যমান ও ভবিষ্যতে যোগ হওয়া সব চাইল্ড এলিমেন্টের ইভেন্ট মেমোরি সাশ্রয়ীভাবে পরিচালনা করা যায়।',
        explanationEn: 'One parent listener handles both existing and dynamically added child elements with less memory overhead.',
        options: [
          { textBn: 'একটি লিসেনারেই নতুন যোগ হওয়া চাইল্ড এলিমেন্টও কাজ করে', textEn: 'One listener handles both existing and newly added children', isCorrect: true },
          { textBn: 'এটি CSS ফাইল লোড করা বন্ধ করে দেয়', textEn: 'It disables CSS transitions automatically', isCorrect: false },
          { textBn: 'ইভেন্টগুলোকে `localStorage`-এ সেভ করে', textEn: 'It saves clicks into `localStorage`', isCorrect: false },
          { textBn: 'এটি কেবল `keydown` ইভেন্টে কাজ করে', textEn: 'It only works for keyboard events', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 48. JS Fetch API
  // ────────────────────────────────────────────────────────────
  {
    slug: 'fetch-api',
    groupKey: 'js-dom',
    sortOrder: 48,
    titleBn: 'JavaScript Fetch API ও HTTP রিকোয়েস্ট',
    titleEn: 'JS Fetch API',
    contentBn: `**JavaScript Fetch API (\`fetch()\`)** হলো সার্ভার বা REST API থেকে ডেটা আনা (\`GET\`) এবং ডেটা পাঠানো (\`POST\`, \`PUT\`, \`DELETE\`) করার আধুনিক Promise-ভিত্তিক মাধ্যম। সবচেয়ে জরুরি নিয়ম: \`fetch()\` **404 বা 500 HTTP এররে নিজে থেকে reject করে না**—তাই সবসময় **\`if (!res.ok) throw new Error(...)\`** চেক করতে হবে!

## একটি প্রোডাকশন-রেডি \`fetch()\` প্যাটার্ন

\`\`\`js
async function loadPost(id) {
  const res = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);
  if (!res.ok) {
    throw new Error(\`HTTP Error: \${res.status}\`);
  }
  return await res.json();
}
\`\`\`

## \`POST\` রিকোয়েস্টে JSON পাঠানো

\`\`\`js
const res = await fetch('/api/notes', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'JS শেখা সম্পন্ন!' }),
});
\`\`\`

## লাইভ \`fetch()\` রেসপন্স ও \`res.ok\` টেস্টার

স্যান্ডবক্সে অফলাইনেও যেন ১০০% নিশ্চিতভাবে পরীক্ষা করতে পারো, তাই নিচের ডেমোতে **\`new Response()\`** দিয়ে বাস্তব Fetch \`Response\` অবজেক্ট (\`res.ok\`, \`res.status\`, \`await res.json()\`) পরীক্ষা করে দেখানো হয়েছে!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
      #btn200 { background: #22c55e; color: #052e16; }
      #btn404 { background: #f87171; color: #450a0a; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="btn200" type="button">200 OK টেস্ট</button>
    <button id="btn404" type="button">404 Not Found টেস্ট</button>
    <div id="out">যেকোনো স্ট্যাটাস বাটনে ক্লিক করো।</div>

    <script>
      const out = document.getElementById('out');

      async function handleResponse(status) {
        const body = status === 200
          ? JSON.stringify({ id: 1, title: 'Fetch API mastered!' })
          : JSON.stringify({ error: 'Post not found' });

        // আসল fetch() যে Response অবজেক্ট দেয় ঠিক সেটিই
        const res = new Response(body, {
          status,
          headers: { 'Content-Type': 'application/json' },
        });

        try {
          if (!res.ok) {
            throw new Error('সার্ভার এরর (HTTP ' + res.status + ')');
          }
          const data = await res.json();
          out.style.color = '#4ade80';
          out.textContent = 'HTTP ' + res.status + ' OK → ' + data.title;
        } catch (err) {
          out.style.color = '#f87171';
          out.textContent = 'ধরা পড়েছে: ' + err.message;
        }
      }

      document.getElementById('btn200').addEventListener('click', () => handleResponse(200));
      document.getElementById('btn404').addEventListener('click', () => handleResponse(404));
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`fetch()\` কেবল নেটওয়ার্ক বিচ্ছিন্ন হলে reject হয়—**404 বা 500 স্ট্যাটাস পেলেও resolve হয়ে যায়!** তাই \`res.json()\` করার আগেই অবশ্যই \`if (!res.ok) throw new Error(...);\` লিখতে ভুলো না।
[[/warn]]

[[tip]]
JSON পাঠানোর সময় (\`POST\` / \`PATCH\`) হেডারে **\`'Content-Type': 'application/json'\`** এবং বডিতে **\`JSON.stringify(payload)\`** দুটোই একসাথে দিতে হয়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **JavaScript Fetch API (\`fetch()\`)** is the modern Promise-based tool for loading (\`GET\`) and sending (\`POST\`, \`PUT\`, \`DELETE\`) data over HTTP. The golden rule: \`fetch()\` **does not reject on HTTP 404 or 500 errors**—always check **\`if (!res.ok)\`** before parsing JSON.

## Standard \`GET\` pattern

\`\`\`js
async function loadPost(id) {
  const res = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);
  if (!res.ok) {
    throw new Error(\`HTTP Error: \${res.status}\`);
  }
  return await res.json();
}
\`\`\`

## Sending JSON with \`POST\`

\`\`\`js
const res = await fetch('/api/notes', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Finished JavaScript!' }),
});
\`\`\`

## Test real Fetch \`Response\` handling (\`200\` vs \`404\`)

This sandbox demo constructs real Web Fetch \`Response\` objects so you can test \`res.ok\`, \`res.status\`, and \`await res.json()\` reliably offline or online.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      button { padding: 7px 12px; margin-right: 6px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
      #btn200 { background: #22c55e; color: #052e16; }
      #btn404 { background: #f87171; color: #450a0a; }
      #out { margin-top: 12px; padding: 12px; border-radius: 8px; background: #1e293b; border: 1px solid #334155; font-family: monospace; line-height: 1.7; }
    </style>
  </head>
  <body>
    <button id="btn200" type="button">Test 200 OK</button>
    <button id="btn404" type="button">Test 404 Not Found</button>
    <div id="out">Click either status button.</div>

    <script>
      const out = document.getElementById('out');

      async function handleResponse(status) {
        const body = status === 200
          ? JSON.stringify({ id: 1, title: 'Fetch API mastered!' })
          : JSON.stringify({ error: 'Post not found' });

        const res = new Response(body, {
          status,
          headers: { 'Content-Type': 'application/json' },
        });

        try {
          if (!res.ok) {
            throw new Error('Server error (HTTP ' + res.status + ')');
          }
          const data = await res.json();
          out.style.color = '#4ade80';
          out.textContent = 'HTTP ' + res.status + ' OK -> ' + data.title;
        } catch (err) {
          out.style.color = '#f87171';
          out.textContent = 'Caught: ' + err.message;
        }
      }

      document.getElementById('btn200').addEventListener('click', () => handleResponse(200));
      document.getElementById('btn404').addEventListener('click', () => handleResponse(404));
    </script>
  </body>
</html>
\`\`\`

[[warn]]
\`fetch()\` rejects only on network failures—a **404 or 500 response still resolves**! Checking \`if (!res.ok) throw new Error(...)\` prevents confusing JSON parse crashes on HTML error pages.
[[/warn]]

[[tip]]
When sending JSON in \`POST\` or \`PATCH\`, remember **both** \`headers: { 'Content-Type': 'application/json' }\` and \`body: JSON.stringify(payload)\`.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সার্ভার থেকে HTTP `404 Not Found` রেসপন্স এলে `fetch()` কী করে?',
        questionEn: 'What does `fetch()` do when the server responds with HTTP `404 Not Found`?',
        explanationBn: '`fetch()` 404 বা 500 স্ট্যাটাসে নিজে থেকে reject করে না—এটি resolve হয়, শুধু `res.ok` হয় `false`।',
        explanationEn: '`fetch()` still resolves on 404/500 responses with `res.ok === false`, so you must throw manually.',
        options: [
          { textBn: 'Promise resolve হয়, কিন্তু `res.ok` থাকে `false`', textEn: 'It resolves with `res.ok === false`', isCorrect: true },
          { textBn: 'সাথে সাথে `catch` ব্লকে চলে যায়', textEn: 'It automatically rejects into `catch`', isCorrect: false },
          { textBn: '৩ বার নিজে থেকেই retry করে', textEn: 'It retries 3 times automatically', isCorrect: false },
          { textBn: '`null` রিটার্ন করে', textEn: 'It returns `null`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`fetch()` দিয়ে `POST` রিকোয়েস্টে অবজেক্ট `{ name: "Asha" }` পাঠাতে কোন দুটি অপশন অবশ্যই দরকার?',
        questionEn: 'Which two options are essential when sending a JSON payload via `fetch()` `POST`?',
        explanationBn: 'সার্ভারকে ডেটার ধরন জানাতে `Content-Type: application/json` হেডার এবং অবজেক্টকে টেক্সটে রূপান্তর করতে `JSON.stringify()` দিতে হয়।',
        explanationEn: 'Servers need the `Content-Type: application/json` header and a serialized string from `JSON.stringify()`.',
        options: [
          { textBn: '`headers: { "Content-Type": "application/json" }` ও `body: JSON.stringify(...)`', textEn: '`Content-Type: application/json` header + `JSON.stringify()` body', isCorrect: true },
          { textBn: '`body: { name: "Asha" }` সরাসরি', textEn: 'Raw object directly in `body`', isCorrect: false },
          { textBn: '`method: "GET"` ও `body: JSON.parse(...)`', textEn: '`method: "GET"` with `JSON.parse()` body', isCorrect: false },
          { textBn: 'শুধু URL-এর সাথে `;json` যোগ করা', textEn: 'Only appending `;json` to the URL', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 49. JS Local Storage
  // ────────────────────────────────────────────────────────────
  {
    slug: 'local-storage',
    groupKey: 'js-dom',
    sortOrder: 49,
    titleBn: 'JavaScript Local Storage (ব্রাউজারে ডেটা সংরক্ষণ)',
    titleEn: 'JS Local Storage',
    contentBn: `**\`localStorage\`** ব্রাউজারের নিজস্ব কী-ভ্যালু স্টোরেজ যেখানে ইউজার পেজ রিফ্রেশ করলেও বা ব্রাউজার বন্ধ করে আবার খুললেও ডেটা থেকে যায় (প্রায় ৫MB পর্যন্ত)। তবে এটি **শুধুমাত্র স্ট্রিং** জমা রাখতে পারে—তাই অ্যারে বা অবজেক্ট রাখতে সবসময় **\`JSON.stringify()\`** ও পড়তে **\`JSON.parse()\`** ব্যবহার করতে হয়!

## \`localStorage\`-এর ৪টি মূল মেথড

| মেথড | কাজ |
| --- | --- |
| \`localStorage.setItem('key', val)\` | মান সেভ বা আপডেট করে |
| \`localStorage.getItem('key')\` | মান পড়ে (না থাকলে \`null\` দেয়) |
| \`localStorage.removeItem('key')\` | একটি নির্দিষ্ট কী মুছে দেয় |
| \`localStorage.clear()\` | ওই ডোমেইনের সব সেভ করা ডেটা মুছে দেয় |

## লাইভ নোট সেভার (রিফ্রেশ করলেও থাকবে!)

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      .row { margin-top: 8px; display: flex; gap: 6px; }
      button { padding: 7px 12px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
      #saveBtn { background: #22c55e; color: #052e16; }
      #clearBtn { background: #ef4444; color: #fff; }
      #status { margin-top: 10px; font-size: 13px; color: #38bdf8; }
    </style>
  </head>
  <body>
    <input id="note" placeholder="কিছু লিখে সেভ করো..." />
    <div class="row">
      <button id="saveBtn" type="button">সেভ করো</button>
      <button id="clearBtn" type="button">মুছে ফেলো</button>
    </div>
    <div id="status"></div>

    <script>
      const KEY = 'devschool_demo_note';
      const input = document.getElementById('note');
      const status = document.getElementById('status');

      function readSafe() {
        try {
          const raw = localStorage.getItem(KEY);
          return raw ? JSON.parse(raw) : null;
        } catch {
          return null;
        }
      }

      const saved = readSafe();
      if (saved) {
        input.value = saved.text;
        status.textContent = 'পুনরুদ্ধার করা হয়েছে (সেভের সময়: ' + saved.at + ')';
      } else {
        status.textContent = 'এখনো কোনো নোট সেভ করা হয়নি।';
      }

      document.getElementById('saveBtn').addEventListener('click', () => {
        const payload = { text: input.value.trim(), at: new Date().toLocaleTimeString() };
        try {
          localStorage.setItem(KEY, JSON.stringify(payload));
          status.textContent = 'সেভ হয়েছে! সময়: ' + payload.at;
        } catch {
          status.textContent = 'স্টোরেজ অ্যাক্সেস করা যায়নি।';
        }
      });

      document.getElementById('clearBtn').addEventListener('click', () => {
        try { localStorage.removeItem(KEY); } catch {}
        input.value = '';
        status.textContent = 'সেভ করা নোট মুছে ফেলা হয়েছে।';
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
কখনো **পাসওয়ার্ড, API সিক্রেট, বা সেন্সিটিভ টোকেন** \`localStorage\`-এ রাখবে না—কারণ ওই পেজের যেকোনো JavaScript কোড এটি পড়তে পারে! আর \`JSON.parse()\` ও \`setItem()\` সবসময় \`try / catch\`-এ রেখো (private mode বা quota full হলে এরর হতে পারে)।
[[/warn]]

[[tip]]
ট্যাব বন্ধ করা মাত্রই ডেটা মুছে ফেলতে চাইলে \`localStorage\`-এর বদলে **\`sessionStorage\`** ব্যবহার করো—দুটোর API ঠিক হুবহু এক!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**\`localStorage\`** is built-in browser key-value storage that persists data across page reloads and closed tabs (~5 MB per origin). Because it stores **strings only**, serialize arrays and objects with **\`JSON.stringify()\`** on write and restore them safely with **\`JSON.parse()\`** on read.

## The 4 core \`localStorage\` methods

| Method | Purpose |
| --- | --- |
| \`localStorage.setItem('key', val)\` | Save or overwrite a string entry |
| \`localStorage.getItem('key')\` | Read entry (returns \`null\` if missing) |
| \`localStorage.removeItem('key')\` | Delete one entry |
| \`localStorage.clear()\` | Wipe all entries for the current origin |

## Persist a structured note safely across reloads

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      input { width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 6px; border: 1px solid #475569; background: #1e293b; color: #f8fafc; }
      .row { margin-top: 8px; display: flex; gap: 6px; }
      button { padding: 7px 12px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
      #saveBtn { background: #22c55e; color: #052e16; }
      #clearBtn { background: #ef4444; color: #fff; }
      #status { margin-top: 10px; font-size: 13px; color: #38bdf8; }
    </style>
  </head>
  <body>
    <input id="note" placeholder="Write something and save..." />
    <div class="row">
      <button id="saveBtn" type="button">Save</button>
      <button id="clearBtn" type="button">Clear</button>
    </div>
    <div id="status"></div>

    <script>
      const KEY = 'devschool_demo_note';
      const input = document.getElementById('note');
      const status = document.getElementById('status');

      function readSafe() {
        try {
          const raw = localStorage.getItem(KEY);
          return raw ? JSON.parse(raw) : null;
        } catch {
          return null;
        }
      }

      const saved = readSafe();
      if (saved) {
        input.value = saved.text;
        status.textContent = 'Restored note (saved at ' + saved.at + ')';
      } else {
        status.textContent = 'No note saved yet.';
      }

      document.getElementById('saveBtn').addEventListener('click', () => {
        const payload = { text: input.value.trim(), at: new Date().toLocaleTimeString() };
        try {
          localStorage.setItem(KEY, JSON.stringify(payload));
          status.textContent = 'Saved at ' + payload.at;
        } catch {
          status.textContent = 'Storage unavailable.';
        }
      });

      document.getElementById('clearBtn').addEventListener('click', () => {
        try { localStorage.removeItem(KEY); } catch {}
        input.value = '';
        status.textContent = 'Cleared saved note.';
      });
    </script>
  </body>
</html>
\`\`\`

[[warn]]
Never store **passwords, secret keys, or sensitive auth tokens** in \`localStorage\`—any script running on the origin can read them. Also wrap reads/writes in \`try / catch\` to handle quota limits or restricted storage contexts.
[[/warn]]

[[tip]]
Need data that clears automatically when the browser tab closes? Swap \`localStorage\` for **\`sessionStorage\`**—the exact same API applies.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'সরাসরি `localStorage.setItem("user", { name: "Rafi" })` লিখলে আসলে কী সেভ হবে?',
        questionEn: 'What gets stored if you call `localStorage.setItem("user", { name: "Rafi" })` without `JSON.stringify()`?',
        explanationBn: '`localStorage` কেবল স্ট্রিং রাখে—তাই অবজেক্টটি স্বয়ংক্রিয়ভাবে স্ট্রিং `"[object Object]"` হয়ে নষ্ট হয়ে যায়!',
        explanationEn: '`localStorage` coerces values to strings, turning a plain object into the useless string `"[object Object]"`.',
        options: [
          { textBn: '"[object Object]" স্ট্রিং', textEn: 'The string `"[object Object]"`', isCorrect: true },
          { textBn: 'সঠিক JSON অবজেক্ট', textEn: 'A valid JSON object', isCorrect: false },
          { textBn: '`null`', textEn: '`null`', isCorrect: false },
          { textBn: 'একটি `TypeError`', textEn: 'A `TypeError`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ব্রাউজার ট্যাবটি বন্ধ করা মাত্রই সেভ করা ডেটা মুছে ফেলতে চাইলে কোন স্টোরেজ ব্যবহার করবে?',
        questionEn: 'Which Web Storage object automatically clears its data when the tab is closed?',
        explanationBn: '`sessionStorage`-এর API `localStorage`-এর মতোই, কিন্তু এর ডেটা কেবল বর্তমান ট্যাবের সেশন পর্যন্ত স্থায়ী হয়।',
        explanationEn: '`sessionStorage` shares the exact same API as `localStorage` but expires when the tab closes.',
        options: [
          { textBn: 'sessionStorage', textEn: '`sessionStorage`', isCorrect: true },
          { textBn: 'localStorage', textEn: '`localStorage`', isCorrect: false },
          { textBn: 'documentStorage', textEn: '`documentStorage`', isCorrect: false },
          { textBn: 'cacheStorage', textEn: '`cacheStorage`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 50. JS To-Do App Project (single-page capstone)
  // ────────────────────────────────────────────────────────────
  {
    slug: 'todo-project',
    groupKey: 'js-dom',
    sortOrder: 50,
    isSinglePage: true,
    titleBn: 'ক্যাপস্টোন প্রজেক্ট: সম্পূর্ণ JavaScript To-Do অ্যাপ',
    titleEn: 'JS To-Do App Project',
    contentBn: `অভিনন্দন—তুমি **JavaScript কোর্সের ৫০তম ও শেষ লেসনে** পৌঁছে গেছো! এই ক্যাপস্টোন প্রজেক্টে আমরা এতদিন শেখা সব মূল ধারণা একসাথে কাজে লাগিয়ে একটি বাস্তব, সম্পূর্ণ **To-Do / টাস্ক ম্যানেজার অ্যাপ** বানাবো:

- **Arrays ও \`.filter()\`** দিয়ে টাস্ক লিস্ট ও \`All / Active / Done\` ফিল্টারিং।
- **\`document.createElement()\` ও \`textContent\`** দিয়ে ১০০% XSS-নিরাপদ রেন্ডারিং।
- **Event Delegation (\`closest()\`)** দিয়ে টিক দেওয়া ও মুছে ফেলার কাজ মাত্র ১টি লিসেনারে।
- **\`localStorage\` + \`try / catch\`** দিয়ে রিফ্রেশের পরও সব টাস্ক নিরাপদে সংরক্ষণ।

## পূর্ণাঙ্গ ইন্টারঅ্যাক্টিভ To-Do অ্যাপ চালাও ও কাস্টমাইজ করো

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      * { box-sizing: border-box; }
      body { font-family: sans-serif; margin: 0; padding: 14px; background: #0f172a; color: #f8fafc; }
      .app { max-width: 460px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 14px; }
      header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
      h2 { margin: 0; font-size: 18px; }
      #stats { font-size: 12px; color: #94a3b8; }
      form { display: flex; gap: 6px; margin-bottom: 10px; }
      input[type="text"] { flex: 1; padding: 8px 10px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #f8fafc; }
      button { border: none; border-radius: 8px; padding: 8px 12px; font-weight: bold; cursor: pointer; }
      .add-btn { background: #38bdf8; color: #082f49; }
      .filters { display: flex; gap: 6px; margin-bottom: 10px; }
      .filter { background: #334155; color: #cbd5e1; padding: 5px 10px; font-size: 12px; }
      .filter.active { background: #f59e0b; color: #1c1917; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
      li { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 8px; background: #0f172a; border: 1px solid #334155; }
      li.done span { text-decoration: line-through; color: #64748b; }
      li span { flex: 1; word-break: break-word; }
      .del { background: #ef4444; color: #fff; padding: 4px 8px; font-size: 11px; }
      .empty { color: #64748b; text-align: center; padding: 12px; font-size: 13px; }
    </style>
  </head>
  <body>
    <div class="app">
      <header>
        <h2>আমার কাজের তালিকা</h2>
        <span id="stats"></span>
      </header>

      <form id="todoForm">
        <input id="todoInput" type="text" placeholder="নতুন কাজ লিখে Enter চাপো..." />
        <button class="add-btn" type="submit">যোগ</button>
      </form>

      <div class="filters" id="filters">
        <button class="filter active" data-filter="all" type="button">সব</button>
        <button class="filter" data-filter="active" type="button">বাকি</button>
        <button class="filter" data-filter="done" type="button">সম্পন্ন</button>
      </div>

      <ul id="todoList"></ul>
    </div>

    <script>
      const STORAGE_KEY = 'devschool_js_todos_v1';
      let filter = 'all';

      function loadTodos() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          return raw ? JSON.parse(raw) : [
            { id: 1, text: 'JavaScript ৫০টি লেসন শেষ করো', done: true },
            { id: 2, text: 'নিজের পোর্টফোলিও প্রজেক্ট বানাও', done: false },
          ];
        } catch {
          return [];
        }
      }

      function saveTodos() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch {
          // Restricted sandbox fallback — keep in-memory state working
        }
      }

      let todos = loadTodos();
      const form = document.getElementById('todoForm');
      const input = document.getElementById('todoInput');
      const list = document.getElementById('todoList');
      const stats = document.getElementById('stats');
      const filtersEl = document.getElementById('filters');

      function render() {
        const visible = todos.filter((t) => {
          if (filter === 'active') return !t.done;
          if (filter === 'done') return t.done;
          return true;
        });

        const doneCount = todos.filter((t) => t.done).length;
        stats.textContent = doneCount + ' / ' + todos.length + ' সম্পন্ন';

        list.innerHTML = '';
        if (visible.length === 0) {
          const empty = document.createElement('div');
          empty.className = 'empty';
          empty.textContent = 'এই তালিকায় এখনো কোনো কাজ নেই।';
          list.append(empty);
          return;
        }

        visible.forEach((todo) => {
          const li = document.createElement('li');
          li.dataset.id = String(todo.id);
          if (todo.done) li.classList.add('done');

          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = todo.done;

          const span = document.createElement('span');
          span.textContent = todo.text; // XSS-safe

          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'del';
          del.textContent = 'মুছো';

          li.append(cb, span, del);
          list.append(li);
        });
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        todos = [...todos, { id: Date.now(), text, done: false }];
        input.value = '';
        saveTodos();
        render();
      });

      list.addEventListener('click', (e) => {
        const li = e.target.closest('li');
        if (!li) return;
        const id = Number(li.dataset.id);

        if (e.target.closest('.del')) {
          todos = todos.filter((t) => t.id !== id);
        } else if (e.target.matches('input[type="checkbox"]')) {
          todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
        } else {
          return;
        }

        saveTodos();
        render();
      });

      filtersEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter');
        if (!btn) return;
        filter = btn.dataset.filter;
        filtersEl.querySelectorAll('.filter').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        render();
      });

      render();
    </script>
  </body>
</html>
\`\`\`

## পরের চ্যালেঞ্জ আইডিয়া (নিজে আপগ্রেড করো!)

- **Edit মোড:** যেকোনো টাস্কে ডাবল-ক্লিক করলে লেখা সম্পাদনা করা যাবে।
- **Clear Completed বাটন:** এক ক্লিকে সম্পন্ন সব টাস্ক মুছে ফেলো (\`todos.filter(t => !t.done)\`)।
- **প্রায়োরিটি ব্যাজ:** \`high / normal\` ট্যাগ যুক্ত করে রঙিন বর্ডার দেখাও।

[[tip]]
লক্ষ্য করো—আমরা এখানে **Single Source of Truth** প্যাটার্ন ব্যবহার করেছি: সব পরিবর্তন আগে \`todos\` অ্যারেতে (ইমিউটেবল \`map\`, \`filter\`, spread) হয়, তারপর \`saveTodos()\` ও \`render()\` কল করা হয়। ঠিক এভাবেই React ও আধুনিক ফ্রন্টএন্ড ফ্রেমওয়ার্ক কাজ করে!
[[/tip]]

## শেষ যাচাই

[[quiz]]`,
    contentEn: `Congratulations—you've reached **Lesson 50**, the capstone of the JavaScript track! This project pulls together nearly every core skill from the course into one clean, persistent **To-Do manager**:

- **Arrays, spread, \`.map()\`, and \`.filter()\`** for immutable state updates and \`All / Active / Done\` views.
- **\`createElement()\` + \`textContent\`** for 100% XSS-safe DOM rendering.
- **Event delegation (\`closest()\`)** so one listener on \`<ul>\` handles toggles and deletes.
- **\`localStorage\` wrapped in \`try / catch\`** so tasks survive reloads cleanly.

## Run and extend the complete To-Do app

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      * { box-sizing: border-box; }
      body { font-family: sans-serif; margin: 0; padding: 14px; background: #0f172a; color: #f8fafc; }
      .app { max-width: 460px; margin: 0 auto; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 14px; }
      header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
      h2 { margin: 0; font-size: 18px; }
      #stats { font-size: 12px; color: #94a3b8; }
      form { display: flex; gap: 6px; margin-bottom: 10px; }
      input[type="text"] { flex: 1; padding: 8px 10px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #f8fafc; }
      button { border: none; border-radius: 8px; padding: 8px 12px; font-weight: bold; cursor: pointer; }
      .add-btn { background: #38bdf8; color: #082f49; }
      .filters { display: flex; gap: 6px; margin-bottom: 10px; }
      .filter { background: #334155; color: #cbd5e1; padding: 5px 10px; font-size: 12px; }
      .filter.active { background: #f59e0b; color: #1c1917; }
      ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
      li { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 8px; background: #0f172a; border: 1px solid #334155; }
      li.done span { text-decoration: line-through; color: #64748b; }
      li span { flex: 1; word-break: break-word; }
      .del { background: #ef4444; color: #fff; padding: 4px 8px; font-size: 11px; }
      .empty { color: #64748b; text-align: center; padding: 12px; font-size: 13px; }
    </style>
  </head>
  <body>
    <div class="app">
      <header>
        <h2>My Tasks</h2>
        <span id="stats"></span>
      </header>

      <form id="todoForm">
        <input id="todoInput" type="text" placeholder="Add a task and press Enter..." />
        <button class="add-btn" type="submit">Add</button>
      </form>

      <div class="filters" id="filters">
        <button class="filter active" data-filter="all" type="button">All</button>
        <button class="filter" data-filter="active" type="button">Active</button>
        <button class="filter" data-filter="done" type="button">Done</button>
      </div>

      <ul id="todoList"></ul>
    </div>

    <script>
      const STORAGE_KEY = 'devschool_js_todos_v1';
      let filter = 'all';

      function loadTodos() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          return raw ? JSON.parse(raw) : [
            { id: 1, text: 'Complete all 50 JS lessons', done: true },
            { id: 2, text: 'Build a personal portfolio app', done: false },
          ];
        } catch {
          return [];
        }
      }

      function saveTodos() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch {
          // Graceful fallback if storage is blocked
        }
      }

      let todos = loadTodos();
      const form = document.getElementById('todoForm');
      const input = document.getElementById('todoInput');
      const list = document.getElementById('todoList');
      const stats = document.getElementById('stats');
      const filtersEl = document.getElementById('filters');

      function render() {
        const visible = todos.filter((t) => {
          if (filter === 'active') return !t.done;
          if (filter === 'done') return t.done;
          return true;
        });

        const doneCount = todos.filter((t) => t.done).length;
        stats.textContent = doneCount + ' / ' + todos.length + ' done';

        list.innerHTML = '';
        if (visible.length === 0) {
          const empty = document.createElement('div');
          empty.className = 'empty';
          empty.textContent = 'No tasks in this view yet.';
          list.append(empty);
          return;
        }

        visible.forEach((todo) => {
          const li = document.createElement('li');
          li.dataset.id = String(todo.id);
          if (todo.done) li.classList.add('done');

          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = todo.done;

          const span = document.createElement('span');
          span.textContent = todo.text; // XSS-safe

          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'del';
          del.textContent = 'Delete';

          li.append(cb, span, del);
          list.append(li);
        });
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        todos = [...todos, { id: Date.now(), text, done: false }];
        input.value = '';
        saveTodos();
        render();
      });

      list.addEventListener('click', (e) => {
        const li = e.target.closest('li');
        if (!li) return;
        const id = Number(li.dataset.id);

        if (e.target.closest('.del')) {
          todos = todos.filter((t) => t.id !== id);
        } else if (e.target.matches('input[type="checkbox"]')) {
          todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
        } else {
          return;
        }

        saveTodos();
        render();
      });

      filtersEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter');
        if (!btn) return;
        filter = btn.dataset.filter;
        filtersEl.querySelectorAll('.filter').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        render();
      });

      render();
    </script>
  </body>
</html>
\`\`\`

## Upgrade ideas to try on your own

- **Inline editing:** double-click a task label to rename it in place.
- **Clear completed button:** remove finished items in one line via \`todos.filter(t => !t.done)\`.
- **Priority tags:** add \`high / normal\` levels with distinct left borders.

[[tip]]
Notice the **Single Source of Truth** loop: every action updates the \`todos\` array immutably (\`map\`, \`filter\`, spread), saves to \`localStorage\`, and calls \`render()\`. That exact data-flow mindset powers React and every modern UI framework!
[[/tip]]

## Final check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'এই To-Do অ্যাপে একটি টাস্কের `done` মান পরিবর্তন করার সময় `todos.map(...)` ব্যবহার করার সুবিধা কী?',
        questionEn: 'Why does toggling a task with `todos.map(...)` follow modern frontend best practices?',
        explanationBn: '`.map()` মূল অ্যারেটি সরাসরি না বদলে নতুন একটি আপডেটেড অ্যারে তৈরি করে (immutable update), যা React-এর মতো ফ্রেমওয়ার্কেও একইভাবে কাজ করে।',
        explanationEn: '`.map()` produces a new array immutably instead of mutating state in place—the exact pattern used in React.',
        options: [
          { textBn: 'মূল স্টেট সরাসরি পরিবর্তন না করেই নতুন অ্যারে তৈরি করে (immutable)', textEn: 'Creates a fresh updated array immutably', isCorrect: true },
          { textBn: 'এটি স্বয়ংক্রিয়ভাবে সার্ভারে ইমেইল পাঠায়', textEn: 'Automatically emails the task list', isCorrect: false },
          { textBn: 'সব `localStorage` কী মুছে দেয়', textEn: 'Clears `localStorage` before saving', isCorrect: false },
          { textBn: 'XSS চেক বন্ধ করে দেয়', textEn: 'Bypasses browser security checks', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নতুন তৈরি হওয়া প্রতিটি `<li>` টাস্কের টেক্সট নিরাপদভাবে বসানোর জন্য কোনটি ব্যবহার করা হয়েছে?',
        questionEn: 'Which DOM property did the capstone use to render each task title safely against XSS?',
        explanationBn: '`span.textContent = todo.text` ব্যবহার করায় কেউ HTML বা স্ক্রিপ্ট ট্যাগ লিখলেও সেটি নিরীহ টেক্সট হিসেবেই দেখায়।',
        explanationEn: 'Using `span.textContent = todo.text` prevents untrusted HTML or scripts from executing.',
        options: [
          { textBn: 'span.textContent = todo.text', textEn: '`span.textContent = todo.text`', isCorrect: true },
          { textBn: 'span.innerHTML = todo.text', textEn: '`span.innerHTML = todo.text`', isCorrect: false },
          { textBn: 'document.write(todo.text)', textEn: '`document.write(todo.text)`', isCorrect: false },
          { textBn: 'eval(todo.text)', textEn: '`eval(todo.text)`', isCorrect: false },
        ],
      },
    ],
  },
]
