import type { CssChapterDef } from './types'

/**
 * CSS Batch 11 (Final — Lessons 51–52):
 *   51. grid-areas      — CSS Grid Template Areas
 *   52. grid-responsive — CSS Responsive Grid Project (single-page capstone)
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_11: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 51. CSS Grid Template Areas
  // ────────────────────────────────────────────────────────────
  {
    slug: 'grid-areas',
    groupKey: 'css-grid',
    sortOrder: 51,
    titleBn: 'CSS গ্রিড টেমপ্লেট এরিয়া (Grid Areas)',
    titleEn: 'CSS Grid Template Areas',
    contentBn: `**CSS \`grid-template-areas\`** হলো খাতায় নকশা আঁকার মতো করে পুরো ওয়েব পেজের লেআউট বানানোর সবচেয়ে পরিষ্কার উপায়। লাইন নম্বর \`1 / 3\` বা \`span 2\` গুনে মাথার চুল না ছিঁড়ে এখানে তুমি \`"header header"\`, \`"sidebar main"\`, \`"footer footer"\` লিখেই বলে দিতে পারো কোন অংশটা কোথায় বসবে।

## গ্রিড এরিয়ার ৩টি জরুরি নিয়ম

| প্রোপার্টি / চিহ্ন | কাজ | উদাহরণ |
| --- | --- | --- |
| \`grid-template-areas\` | প্যারেন্ট গ্রিডে পুরো নকশাটা নামের মাধ্যমে আঁকে | \`"head head" "side main"\` |
| \`grid-area\` | চাইল্ড এলিমেন্টকে নকশার নির্দিষ্ট নামের সাথে জুড়ে দেয় | \`grid-area: side;\` |
| \`.\` (একটি ডট) | গ্রিডের কোনো একটি ঘর ইচ্ছে করেই খালি রাখে | \`"head head" ". main"\` |

## কোড না গুনেই পূর্ণাঙ্গ পেজ লেআউট বানাও

নিচের উদাহরণে মোবাইল ভিউতে সবগুলো সেকশন ওপর-নিচ সাজানো, আর চওড়া স্ক্রিনে (\`min-width: 460px\`) মাত্র ৫ লাইনের \`@media\` বদলেই সাইডবার পাশে চলে এসেছে। \`.page\`-এর \`"side main"\` পাল্টে \`"main side"\` লিখে **Run** চাপো—দেখো HTML ছোঁয়া ছাড়াই লেআউট উল্টে যাবে!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      * { box-sizing: border-box; }
      body { font-family: sans-serif; margin: 0; padding: 12px; background: #0f172a; color: #f8fafc; }
      .page {
        display: grid;
        gap: 10px;
        grid-template-areas:
          "header"
          "main"
          "side"
          "footer";
      }
      @media (min-width: 460px) {
        .page {
          grid-template-columns: 160px 1fr;
          grid-template-areas:
            "header header"
            "side   main"
            "footer footer";
        }
      }
      .box { padding: 14px; border-radius: 10px; font-weight: bold; }
      .header { grid-area: header; background: #065f46; border: 1px solid #22c55e; }
      .side   { grid-area: side;   background: #1e293b; border: 1px solid #38bdf8; }
      .main   { grid-area: main;   background: #1e293b; border: 1px solid #334155; min-height: 90px; }
      .footer { grid-area: footer; background: #172033; border: 1px solid #334155; text-align: center; }
    </style>
  </head>
  <body>
    <div class="page">
      <header class="box header">হেডার বার (header)</header>
      <aside class="box side">মেনু / সাইডবার (side)</aside>
      <main class="box main">মূল কন্টেন্ট এলাকা (main)</main>
      <footer class="box footer">ফুটার (footer)</footer>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
\`grid-template-areas\`-এ দুটো ভুল করলে ব্রাউজার পুরো নকশাটা বাতিল করে দেয়: প্রথমত, **প্রতিটি সারিতে কলামের সংখ্যা সমান হতে হবে** (যেমন এক সারিতে ২টি নাম আর পরের সারিতে ৩টি নাম চলবে না); দ্বিতীয়ত, প্রতিটি নামকে অবশ্যই **আয়তক্ষেত্র (rectangle)** হতে হবে—L-আকৃতি বা T-আকৃতি বানানো যাবে না!
[[/warn]]

[[tip]]
একাধিক স্পেস দিয়ে নামগুলো কলাম বরাবর সোজা করে সাজিয়ে লেখো (\`"side   main"\`)। ব্রাউজার বাড়তি স্পেস এড়িয়ে চলে, কিন্তু তোমার কোড দেখলেই সাথে সাথে বোঝা যাবে পেজটা স্ক্রিনে কেমন দেখাবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS \`grid-template-areas\`** lets you sketch a page layout visually right inside your stylesheet—\`"header header"\`, \`"sidebar main"\`, \`"footer footer"\`—instead of juggling raw line numbers. Assign matching \`grid-area\` names to children, and rearranging a layout for mobile or desktop becomes a three-line edit.

## Core syntax for named Grid areas

| Syntax / Property | Role | Example |
| --- | --- | --- |
| \`grid-template-areas\` | Declares a row-by-row map on the grid container | \`"head head" "side main"\` |
| \`grid-area\` | Attaches a child element to a named slot | \`grid-area: side;\` |
| \`.\` (period) | Leaves an explicit cell blank | \`"head head" ". main"\` |

## Flip a desktop layout with zero HTML edits

Below, mobile stacks sections vertically; at \`460px+\`, \`grid-template-areas\` snaps into a sidebar-plus-content shell. Try swapping \`"side   main"\` to \`"main   side"\` and hit **Run** to watch the sidebar teleport to the right:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      * { box-sizing: border-box; }
      body { font-family: sans-serif; margin: 0; padding: 12px; background: #0f172a; color: #f8fafc; }
      .page {
        display: grid;
        gap: 10px;
        grid-template-areas:
          "header"
          "main"
          "side"
          "footer";
      }
      @media (min-width: 460px) {
        .page {
          grid-template-columns: 160px 1fr;
          grid-template-areas:
            "header header"
            "side   main"
            "footer footer";
        }
      }
      .box { padding: 14px; border-radius: 10px; font-weight: bold; }
      .header { grid-area: header; background: #065f46; border: 1px solid #22c55e; }
      .side   { grid-area: side;   background: #1e293b; border: 1px solid #38bdf8; }
      .main   { grid-area: main;   background: #1e293b; border: 1px solid #334155; min-height: 90px; }
      .footer { grid-area: footer; background: #172033; border: 1px solid #334155; text-align: center; }
    </style>
  </head>
  <body>
    <div class="page">
      <header class="box header">Header (header)</header>
      <aside class="box side">Sidebar (side)</aside>
      <main class="box main">Main Content (main)</main>
      <footer class="box footer">Footer (footer)</footer>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
The browser discards the entire \`grid-template-areas\` declaration if **any row has a different column count**, or if the same name forms a non-rectangular shape (like an \`L\` or \`T\`). Keep every area a clean solid rectangle.
[[/warn]]

[[tip]]
Line up the quoted area strings with extra spaces so columns visually align in your editor. CSS collapses consecutive whitespace, so you get readable ASCII diagrams for free.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '\`grid-template-areas\`-এ কোনো একটি নির্দিষ্ট গ্রিড সেল ইচ্ছে করে খালি রাখতে কোন চিহ্নটি ব্যবহার করা হয়?',
        questionEn: 'Which token leaves a single cell intentionally empty inside `grid-template-areas`?',
        explanationBn: 'একটি বা একাধিক ডট (`.`) লিখলে ব্রাউজার সেই সেলটি ফাঁকা রেখে দেয়—কোনো এলিমেন্ট সেখানে বসে না।',
        explanationEn: 'A period (`.`) marks a named empty cell so no grid item is placed there.',
        options: [
          { textBn: 'একটি ডট (.)', textEn: 'A period (.)', isCorrect: true },
          { textBn: 'empty শব্দটি', textEn: 'The keyword empty', isCorrect: false },
          { textBn: 'হাইফেন (-)', textEn: 'A hyphen (-)', isCorrect: false },
          { textBn: 'null শব্দটি', textEn: 'The keyword null', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোন ভুলের কারণে ব্রাউজার পুরো \`grid-template-areas\` নিয়মটিই বাতিল করে দেয়?',
        questionEn: 'Which mistake causes a browser to ignore the entire `grid-template-areas` declaration?',
        explanationBn: 'প্রতিটি নামকে অবশ্যই আয়তক্ষেত্র হতে হবে এবং সব সারিতে সমান কলাম থাকতে হবে। L-আকৃতি বা অসমান কলাম দিলে নিয়মটি কাজ করবে না।',
        explanationEn: 'Every named region must form a rectangle and every row string must contain the exact same number of columns.',
        options: [
          { textBn: 'একটি এলাকাকে L-আকৃতিতে সাজানো বা সারিতে অসমান কলাম দেওয়া', textEn: 'Forming an L-shaped region or uneven column counts per row', isCorrect: true },
          { textBn: 'উদ্ধৃতির ভেতর অতিরিক্ত স্পেস দিয়ে নাম সাজিয়ে লেখা', textEn: 'Aligning column names with extra spaces inside quotes', isCorrect: false },
          { textBn: 'grid-area-এর নাম ছোট হাতের অক্ষরে লেখা', textEn: 'Using lowercase names for `grid-area`', isCorrect: false },
          { textBn: 'একই লেআউটে gap প্রোপার্টি ব্যবহার করা', textEn: 'Pairing `grid-template-areas` with `gap`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 52. CSS Responsive Grid Project (Single-Page Capstone)
  // ────────────────────────────────────────────────────────────
  {
    slug: 'grid-responsive',
    groupKey: 'css-grid',
    sortOrder: 52,
    isSinglePage: true,
    titleBn: 'CSS রেসপনসিভ গ্রিড প্রজেক্ট (ক্যাপস্টোন)',
    titleEn: 'CSS Responsive Grid Project',
    contentBn: `এই **CSS রেসপনসিভ গ্রিড প্রজেক্টে** তুমি পুরো কোর্সের সেরা টুলগুলো একসাথে জোড়া লাগিয়ে একটি বাস্তবসম্মত **লার্নিং ড্যাশবোর্ড** বানাবে। HTML-এ একটিও অতিরিক্ত লাইব্রেরি ছাড়াই শুধু CSS ভ্যারিয়েবল, Flexbox হেডার, \`grid-template-areas\` শেল, অটো-ফিট কার্ড গ্রিড আর স্মুথ হোভার ট্রানজিশন দিয়ে তৈরি হবে এই মোবাইল-ফার্স্ট পেজ।

## এই প্রজেক্টে যা যা থাকবে

1. **CSS ভ্যারিয়েবল (\`:root\`)** দিয়ে থিমের রঙ (\`--bg\`, \`--surface\`, \`--accent\`) এক জায়গায় রাখা।
2. **Flexbox হেডার** যেখানে বাম দিকে লোগো আর ডান দিকে মেনু লিংকগুলো থাকবে।
3. **\`grid-template-areas\` পেজ শেল** যা সরু মোবাইলে এক কলাম এবং \`520px+\` স্ক্রিনে সাইডবার + মেইন লেআউট নেবে।
4. **অটো-রেসপনসিভ কার্ড গ্রিড:** \`repeat(auto-fit, minmax(min(150px, 100%), 1fr))\` যাতে কোনো মিডিয়া কুয়েরি ছাড়াই কার্ডগুলো ফিট হয়।
5. **হোভার ট্রানজিশন:** মাউস বা ট্যাপের ওপর কার্ড হালকা ওপরে উঠবে (\`transform: translateY(-2px)\`)।

## স্টার্টার কোড: নিজে সম্পূর্ণ করো

নিচের অসম্পূর্ণ \`/* TODO */\` অংশগুলো পূরণ করে **Run** চাপো। আটকে গেলে নিচের **সমাধান দেখো** বাটনে ক্লিক করে পুরো পলিশ করা কোডটা দেখে নিও!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      :root {
        --bg: #0f172a;
        --surface: #1e293b;
        --border: #334155;
        --text: #f8fafc;
        --accent: #22c55e;
      }
      * { box-sizing: border-box; }
      body { margin: 0; padding: 12px; font-family: sans-serif; background: var(--bg); color: var(--text); }
      .shell {
        /* TODO: display: grid; gap: 12px; এবং মোবাইল-ফার্স্ট grid-template-areas দাও */
      }
      .top-bar {
        grid-area: header;
        /* TODO: Flexbox দিয়ে লোগো ও নেভিগেশন দুই প্রান্তে বসাও */
        padding: 12px 14px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 10px;
      }
      .cards {
        /* TODO: repeat(auto-fit, minmax(min(140px, 100%), 1fr)) দিয়ে কার্ড গ্রিড বানাও */
      }
      .card {
        padding: 14px;
        border-radius: 10px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <header class="top-bar">
        <strong style="color: var(--accent);">DevSchool</strong>
        <span>CSS প্রজেক্ট</span>
      </header>
      <aside class="card" style="grid-area: side;">সাইডবার মেনু</aside>
      <main style="grid-area: main;">
        <div class="cards">
          <div class="card">Flexbox</div>
          <div class="card">Grid</div>
          <div class="card">Animations</div>
        </div>
      </main>
      <footer class="card" style="grid-area: footer; text-align: center;">© DevSchool</footer>
    </div>
  </body>
</html>
\`\`\`

[[solution]]
\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      :root {
        --bg: #0f172a;
        --surface: #1e293b;
        --surface-2: #172033;
        --border: #334155;
        --text: #f8fafc;
        --muted: #94a3b8;
        --accent: #22c55e;
        --accent-soft: #064e3b;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 12px;
        font-family: sans-serif;
        background: var(--bg);
        color: var(--text);
      }
      .shell {
        max-width: 960px;
        margin: 0 auto;
        display: grid;
        gap: 12px;
        grid-template-areas:
          "header"
          "main"
          "side"
          "footer";
      }
      @media (min-width: 520px) {
        .shell {
          grid-template-columns: 180px 1fr;
          grid-template-areas:
            "header header"
            "side   main"
            "footer footer";
        }
      }
      .top-bar {
        grid-area: header;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 12px 16px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 12px;
      }
      .nav { display: flex; gap: 12px; font-size: 13px; color: var(--muted); }
      .nav a { color: inherit; text-decoration: none; }
      .nav a:hover { color: var(--accent); }
      .side {
        grid-area: side;
        padding: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 12px;
      }
      .side-list { list-style: none; margin: 10px 0 0; padding: 0; display: grid; gap: 6px; }
      .side-list li {
        padding: 7px 10px;
        border-radius: 8px;
        background: var(--surface-2);
        font-size: 13px;
      }
      .side-list li.active {
        background: var(--accent-soft);
        color: #86efac;
        border: 1px solid var(--accent);
        font-weight: bold;
      }
      .main { grid-area: main; display: grid; gap: 12px; }
      .hero {
        padding: 16px;
        border-radius: 12px;
        background: linear-gradient(135deg, #064e3b, #1e293b);
        border: 1px solid var(--accent);
      }
      .hero h2 { margin: 0 0 6px; font-size: 18px; }
      .hero p { margin: 0; font-size: 13px; color: #cbd5e1; }
      .cards {
        display: grid;
        gap: 10px;
        grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
      }
      .card {
        padding: 14px;
        border-radius: 12px;
        background: var(--surface);
        border: 1px solid var(--border);
        transition: transform 0.2s ease, border-color 0.2s ease;
      }
      .card:hover {
        transform: translateY(-2px);
        border-color: var(--accent);
      }
      .stat { display: block; margin-top: 6px; font-size: 20px; font-weight: bold; color: var(--accent); }
      .footer {
        grid-area: footer;
        padding: 12px;
        text-align: center;
        font-size: 13px;
        color: var(--muted);
        background: var(--surface-2);
        border: 1px solid var(--border);
        border-radius: 12px;
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <header class="top-bar">
        <strong style="color: var(--accent); font-size: 16px;">DevSchool</strong>
        <nav class="nav">
          <a href="#home">হোম</a>
          <a href="#tracks">কোর্স</a>
          <a href="#quiz">কুইজ</a>
        </nav>
      </header>
      <aside class="side">
        <strong>CSS মডিউল</strong>
        <ul class="side-list">
          <li>Tutorial</li>
          <li>Advanced</li>
          <li>Flexbox &amp; RWD</li>
          <li class="active">Grid Capstone</li>
        </ul>
      </aside>
      <main class="main">
        <section class="hero">
          <h2>অভিনন্দন! ৫২টি CSS লেসন শেষ</h2>
          <p>তুমি এখন শূন্য থেকে রেসপনসিভ লেআউট ও আধুনিক গ্রিড বানাতে পারো।</p>
        </section>
        <div class="cards">
          <div class="card">সম্পন্ন লেসন <span class="stat">52</span></div>
          <div class="card">CSS মডিউল <span class="stat">4</span></div>
          <div class="card">ফ্লেক্স ও গ্রিড <span class="stat">100%</span></div>
        </div>
      </main>
      <footer class="footer">CSS3 ক্যাপস্টোন প্রজেক্ট — তৈরি করেছ তুমি!</footer>
    </div>
  </body>
</html>
\`\`\`
[[/solution]]

[[warn]]
কার্ডের ভেতর কখনোই ফিক্সড \`width: 320px;\` আটকে রেখো না—তাতে ছোট ফোনে ডানে-বামে স্ক্রল চলে আসে। সবসময় \`minmax(min(150px, 100%), 1fr)\` প্যাটার্ন ব্যবহার করো যাতে প্রয়োজনে কার্ডটি স্ক্রিনের প্রস্থ অনুযায়ী সংকুচিত হতে পারে।
[[/warn]]

[[tip]]
তুমি এখন পুরো ৫২ লেসনের CSS কোর্স শেষ করে ফেলেছ! এবার **JavaScript** শুরু করার আগে নিজের একটি পোর্টফোলিও হোমপেজ বা প্রিয় চায়ের দোকানের মেনু এই গ্রিড কাঠামোতে বানিয়ে ফেলো—রঙ বদলাও, নিজস্ব আইকন দাও, আর ফোনে খুলে পরীক্ষা করো।
[[/tip]]

## চূড়ান্ত যাচাই

[[quiz]]`,
    contentEn: `This **CSS Responsive Grid Project** pulls the entire 52-lesson course together into one mobile-first dashboard shell. With zero frameworks—just CSS custom properties, a Flexbox navbar, named \`grid-template-areas\`, an auto-fitting card grid, and crisp hover transitions—you get a layout that adapts cleanly from narrow phones to wide desktops.

## Project checklist

1. **Theme tokens in \`:root\`** (\`--bg\`, \`--surface\`, \`--accent\`) so color changes take one line.
2. **Flexbox top bar** aligning the brand mark and navigation links on opposite ends.
3. **Named \`grid-template-areas\` shell** stacking on mobile and opening a sidebar + main layout at \`520px+\`.
4. **Fluid card grid** powered by \`repeat(auto-fit, minmax(min(150px, 100%), 1fr))\`.
5. **Subtle hover lift** using \`transition\` and \`transform: translateY(-2px)\`.

## Build from the starter scaffold

Fill in the \`/* TODO */\` blocks below and hit **Run**. Whenever you want to compare approaches, expand the full reference solution right underneath:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      :root {
        --bg: #0f172a;
        --surface: #1e293b;
        --border: #334155;
        --text: #f8fafc;
        --accent: #22c55e;
      }
      * { box-sizing: border-box; }
      body { margin: 0; padding: 12px; font-family: sans-serif; background: var(--bg); color: var(--text); }
      .shell {
        /* TODO: add display: grid; gap: 12px; and mobile-first grid-template-areas */
      }
      .top-bar {
        grid-area: header;
        /* TODO: use Flexbox to spread brand and nav links */
        padding: 12px 14px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 10px;
      }
      .cards {
        /* TODO: create a responsive repeat(auto-fit, minmax(min(140px, 100%), 1fr)) grid */
      }
      .card {
        padding: 14px;
        border-radius: 10px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <header class="top-bar">
        <strong style="color: var(--accent);">DevSchool</strong>
        <span>CSS Capstone</span>
      </header>
      <aside class="card" style="grid-area: side;">Sidebar Nav</aside>
      <main style="grid-area: main;">
        <div class="cards">
          <div class="card">Flexbox</div>
          <div class="card">Grid</div>
          <div class="card">Animations</div>
        </div>
      </main>
      <footer class="card" style="grid-area: footer; text-align: center;">© DevSchool</footer>
    </div>
  </body>
</html>
\`\`\`

[[solution]]
\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      :root {
        --bg: #0f172a;
        --surface: #1e293b;
        --surface-2: #172033;
        --border: #334155;
        --text: #f8fafc;
        --muted: #94a3b8;
        --accent: #22c55e;
        --accent-soft: #064e3b;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 12px;
        font-family: sans-serif;
        background: var(--bg);
        color: var(--text);
      }
      .shell {
        max-width: 960px;
        margin: 0 auto;
        display: grid;
        gap: 12px;
        grid-template-areas:
          "header"
          "main"
          "side"
          "footer";
      }
      @media (min-width: 520px) {
        .shell {
          grid-template-columns: 180px 1fr;
          grid-template-areas:
            "header header"
            "side   main"
            "footer footer";
        }
      }
      .top-bar {
        grid-area: header;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 12px 16px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 12px;
      }
      .nav { display: flex; gap: 12px; font-size: 13px; color: var(--muted); }
      .nav a { color: inherit; text-decoration: none; }
      .nav a:hover { color: var(--accent); }
      .side {
        grid-area: side;
        padding: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 12px;
      }
      .side-list { list-style: none; margin: 10px 0 0; padding: 0; display: grid; gap: 6px; }
      .side-list li {
        padding: 7px 10px;
        border-radius: 8px;
        background: var(--surface-2);
        font-size: 13px;
      }
      .side-list li.active {
        background: var(--accent-soft);
        color: #86efac;
        border: 1px solid var(--accent);
        font-weight: bold;
      }
      .main { grid-area: main; display: grid; gap: 12px; }
      .hero {
        padding: 16px;
        border-radius: 12px;
        background: linear-gradient(135deg, #064e3b, #1e293b);
        border: 1px solid var(--accent);
      }
      .hero h2 { margin: 0 0 6px; font-size: 18px; }
      .hero p { margin: 0; font-size: 13px; color: #cbd5e1; }
      .cards {
        display: grid;
        gap: 10px;
        grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
      }
      .card {
        padding: 14px;
        border-radius: 12px;
        background: var(--surface);
        border: 1px solid var(--border);
        transition: transform 0.2s ease, border-color 0.2s ease;
      }
      .card:hover {
        transform: translateY(-2px);
        border-color: var(--accent);
      }
      .stat { display: block; margin-top: 6px; font-size: 20px; font-weight: bold; color: var(--accent); }
      .footer {
        grid-area: footer;
        padding: 12px;
        text-align: center;
        font-size: 13px;
        color: var(--muted);
        background: var(--surface-2);
        border: 1px solid var(--border);
        border-radius: 12px;
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <header class="top-bar">
        <strong style="color: var(--accent); font-size: 16px;">DevSchool</strong>
        <nav class="nav">
          <a href="#home">Home</a>
          <a href="#tracks">Tracks</a>
          <a href="#quiz">Quizzes</a>
        </nav>
      </header>
      <aside class="side">
        <strong>CSS Modules</strong>
        <ul class="side-list">
          <li>Tutorial</li>
          <li>Advanced</li>
          <li>Flexbox &amp; RWD</li>
          <li class="active">Grid Capstone</li>
        </ul>
      </aside>
      <main class="main">
        <section class="hero">
          <h2>52 CSS Lessons Complete</h2>
          <p>You can now design fluid, mobile-first layouts with Flexbox and CSS Grid.</p>
        </section>
        <div class="cards">
          <div class="card">Lessons Done <span class="stat">52</span></div>
          <div class="card">CSS Modules <span class="stat">4</span></div>
          <div class="card">Flex &amp; Grid <span class="stat">100%</span></div>
        </div>
      </main>
      <footer class="footer">CSS3 Capstone Project — Built by you!</footer>
    </div>
  </body>
</html>
\`\`\`
[[/solution]]

[[warn]]
Never lock inner grid cards to a rigid \`width: 320px;\`—that forces horizontal scrolling on small phones. Keep track sizes fluid with \`minmax(min(150px, 100%), 1fr)\` so cards shrink gracefully below narrow viewport widths.
[[/warn]]

[[tip]]
That wraps the entire 52-lesson CSS track! Before jumping into **JavaScript**, swap the text and accent color in this capstone to make your own mini portfolio or café menu, then inspect it on a phone screen.
[[/tip]]

## Final check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি আধুনিক রেসপনসিভ ড্যাশবোর্ডে পুরো পেজের কাঠামো (Header, Sidebar, Main, Footer) এবং নেভিগেশন বারের ভেতরের বাটনগুলো—কোন দুটির কম্বিনেশন সবচেয়ে পরিচ্ছন্ন?',
        questionEn: 'Which pairing gives the cleanest architecture for a modern dashboard shell and its inner navbar controls?',
        explanationBn: 'বড় ২-ডাইমেনশনাল পেজ শেলের জন্য CSS Grid (`grid-template-areas`), আর এক সারির নেভিগেশন বাটন ও লোগো অ্যালাইন করার জন্য Flexbox সবচেয়ে উপযুক্ত।',
        explanationEn: 'Use CSS Grid (`grid-template-areas`) for the two-dimensional page shell and Flexbox for single-axis navbar alignment.',
        options: [
          { textBn: 'পেজ শেলে CSS Grid + ন্যাভবারের ভেতর Flexbox', textEn: 'CSS Grid for the page shell + Flexbox inside the navbar', isCorrect: true },
          { textBn: 'পুরো পেজ লেআউটের জন্য শুধু float: left;', textEn: '`float: left;` for the entire layout', isCorrect: false },
          { textBn: 'সকল কার্ডে position: fixed; ব্যবহার', textEn: '`position: fixed;` on every card', isCorrect: false },
          { textBn: 'HTML <table> দিয়ে পুরো ড্যাশবোর্ড বানানো', textEn: 'HTML `<table>` tags for the dashboard layout', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ছোট মোবাইলে কার্ড যেন কখনো ডানে-বামে ওভারফ্লো না করে, সেজন্য `repeat(auto-fit, ...)`-এর ভেতর কোন `minmax()` ফর্মুলাটি সবচেয়ে নিরাপদ?',
        questionEn: 'Which `minmax()` expression inside `repeat(auto-fit, ...)` prevents horizontal overflow on narrow phones?',
        explanationBn: '`min(150px, 100%)` থাকার ফলে কনটেইনারটি ১৫০ পিক্সেলের চেয়েও সরু হলে কার্ডটি ১০০% প্রস্থে নেমে আসে, তাই ওভারফ্লো হয় না।',
        explanationEn: '`min(150px, 100%)` caps the minimum track width at the container width so ultra-narrow screens never overflow.',
        options: [
          { textBn: 'minmax(min(150px, 100%), 1fr)', textEn: 'minmax(min(150px, 100%), 1fr)', isCorrect: true },
          { textBn: 'minmax(420px, 1fr)', textEn: 'minmax(420px, 1fr)', isCorrect: false },
          { textBn: 'minmax(100%, 420px)', textEn: 'minmax(100%, 420px)', isCorrect: false },
          { textBn: 'minmax(auto, 0fr)', textEn: 'minmax(auto, 0fr)', isCorrect: false },
        ],
      },
    ],
  },
]
