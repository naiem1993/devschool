import type { CssChapterDef } from './types'

/**
 * CSS Batch 1 (Lessons 01–05):
 *   01. home          — CSS Home (single-page)
 *   02. introduction  — CSS Introduction
 *   03. syntax        — CSS Syntax
 *   04. selectors     — CSS Selectors
 *   05. how-to        — CSS How To
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_01: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 01. CSS Home
  // ────────────────────────────────────────────────────────────
  {
    slug: 'home',
    groupKey: 'css-tutorial',
    sortOrder: 1,
    isSinglePage: true,
    titleBn: 'CSS হোম',
    titleEn: 'CSS Home',
    contentBn: `**CSS** (Cascading Style Sheets) হলো ওয়েব পেজ সাজানোর ভাষা—HTML দিয়ে যে কাঠামোটা তুমি বানাও, CSS সেখানে রঙ, ফন্ট, স্পেসিং আর রেসপনসিভ লেআউট যোগ করে। HTML ছাড়া CSS একা দাঁড়াতে পারে না, আবার CSS ছাড়া HTML দেখতে অনেকটা ১৯৯৫ সালের সাদাকালো ফর্মের মতো লাগে।

ভালো খবর হলো, CSS শিখতে কোনো জটিল অঙ্ক মুখস্থ করতে হয় না। একটা লাইন লিখবা—যেমন \`background: #16a34a;\` বা \`border-radius: 12px;\`—আর সাথে সাথেই স্ক্রিনে চেহারা বদলাতে দেখবা।

## প্রথম ৩০ সেকেন্ডেই একটা কার্ড সাজিয়ে দেখো

নিচের কোডে \`<style>\` অংশের রঙ বা \`border-radius\` বদলে **Run** চাপো। একদম নির্ভয়ে পরীক্ষা করো—কিছু ভাঙবে না।

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      .tea-card {
        max-width: 300px;
        padding: 18px;
        border-radius: 14px;
        background: #0f172a;
        color: #f8fafc;
        border: 2px solid #22c55e;
        font-family: sans-serif;
      }
      .tea-card h2 {
        margin: 0 0 6px;
        color: #4ade80;
      }
      .price {
        display: inline-block;
        margin-top: 10px;
        padding: 4px 10px;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="tea-card">
      <h2>স্পেশাল মালাই চা</h2>
      <p>গরম দুধ, এলাচ আর কড়া লিকারের পারফেক্ট কাপ।</p>
      <span class="price">২০ টাকা</span>
    </div>
  </body>
</html>
\`\`\`

## এই CSS কোর্সে আমরা কী কী শিখবো?

একসাথে শতাধিক প্রোপার্টি মুখস্থ করলে মাথায় কিছু থাকবে না। আমরা একদম ধাপে ধাপে যাবো:

- **CSS Tutorial:** রঙ, বর্ডার, মার্জিন-প্যাডিং, বক্স মডেল, ফন্ট আর পজিশনিং
- **CSS Advanced:** শ্যাডো, গ্র্যাডিয়েন্ট, ট্রানজিশন, অ্যানিমেশন আর CSS ভ্যারিয়েবল
- **CSS Responsive & Flexbox:** মোবাইল-ট্যাব-ল্যাপটপে অটো অ্যাডজাস্ট করা লেআউট
- **CSS Grid:** আধুনিক ২-ডাইমেনশনাল পেজ গ্রিড সিস্টেম

[[tip]]
প্রতিটি লেসনের উদাহরণে অন্তত একটা মান (যেমন \`14px\` থেকে \`0px\`, বা \`#22c55e\` থেকে \`#f97316\`) বদলে রান করে দেখো। ব্রাউজার কীভাবে প্রতিক্রিয়া দেখায়, সেটা চোখে দেখলেই CSS দ্রুত মাথায় গেঁথে যায়।
[[/tip]]

[[note]]
এই কোর্সটার আগে তোমার শুধু বেসিক HTML ট্যাগ (\`<h1>\`, \`<p>\`, \`<div>\`, \`class\`) চেনা থাকলেই চলবে। প্রতিটি চ্যাপ্টারে লাইভ কোড, প্র্যাকটিস অনুশীলনী আর কোড চ্যালেঞ্জ থাকবে।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS** (Cascading Style Sheets) is the language that controls how HTML looks on screen—from colors, fonts, and spacing to responsive mobile layouts and animations. HTML builds the structure of a page, and CSS turns that plain outline into an actual interface people enjoy using.

You don't need an art degree or heavy math to write good CSS. Change two numbers in a rule, hit run, and watch an ordinary block of text snap into a clean card in real time.

## Style a live card in 20 seconds

Edit any value inside the \`<style>\` tag below—try swapping the border color or changing \`border-radius\` to \`0px\`—and hit **Run**.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      .menu-card {
        max-width: 300px;
        padding: 18px;
        border-radius: 14px;
        background: #0f172a;
        color: #f8fafc;
        border: 2px solid #22c55e;
        font-family: sans-serif;
      }
      .menu-card h2 {
        margin: 0 0 6px;
        color: #4ade80;
      }
      .badge {
        display: inline-block;
        margin-top: 10px;
        padding: 4px 10px;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="menu-card">
      <h2>Espresso Tonic</h2>
      <p>Double shot poured cold over crisp tonic and lime peel.</p>
      <span class="badge">$4.50</span>
    </div>
  </body>
</html>
\`\`\`

## What this CSS track covers

Trying to memorize fifty CSS properties in one night only causes burnout. We go in four focused stages:

- **CSS Tutorial:** Selectors, colors, borders, margins, padding, the box model, and positioning
- **CSS Advanced:** Shadows, gradients, transitions, keyframe animations, and custom variables
- **CSS Responsive & Flexbox:** Media queries and flexible layouts that fit phones and desktops alike
- **CSS Grid:** Two-dimensional grids for modern dashboards and landing pages

[[tip]]
Don't just read the snippets—break them on purpose. Delete a semicolon or change \`padding\` from \`18px\` to \`40px\` to build real intuition for how the browser thinks.
[[/tip]]

[[note]]
All you need before starting is basic comfort with HTML tags like \`<h1>\`, \`<p>\`, and \`<div class="...">\`. Nearly every chapter here ends with interactive exercises and a build challenge.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ওয়েব পেজ তৈরিতে HTML আর CSS-এর মূল পার্থক্য কী?',
        questionEn: 'What is the main difference between HTML and CSS on a web page?',
        explanationBn: 'HTML পেজের কাঠামো ও কনটেন্ট তৈরি করে, আর CSS সেই কনটেন্টের রঙ, ফন্ট, স্পেসিং ও লেআউট নির্ধারণ করে।',
        explanationEn: 'HTML defines the page structure and content, while CSS controls visual presentation like colors, fonts, spacing, and layout.',
        options: [
          {
            textBn: 'HTML কাঠামো দেয়, আর CSS রঙ-ফন্ট-লেআউট সাজায়',
            textEn: 'HTML defines structure, and CSS controls colors, fonts, and layout',
            isCorrect: true,
          },
          {
            textBn: 'HTML শুধু মোবাইলে চলে, CSS শুধু ডেস্কটপে',
            textEn: 'HTML runs on mobile, CSS runs only on desktop',
            isCorrect: false,
          },
          {
            textBn: 'CSS ছাড়া কোনো ওয়েব পেজ ব্রাউজারে ওপেনই হয় না',
            textEn: 'Browsers refuse to open HTML pages without CSS',
            isCorrect: false,
          },
          {
            textBn: 'CSS ডাটাবেজে ইউজারের পাসওয়ার্ড সেভ করে',
            textEn: 'CSS stores user passwords in a database',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'CSS-এর পূর্ণরূপ (Full Form) কোনটি?',
        questionEn: 'What does CSS stand for?',
        explanationBn: 'CSS মানে Cascading Style Sheets—যেখানে "Cascading" বোঝায় একাধিক নিয়ম থাকলে কোনটি প্রাধান্য পাবে তার ধারা।',
        explanationEn: 'CSS stands for Cascading Style Sheets, describing how style rules cascade in priority from top to bottom.',
        options: [
          { textBn: 'Cascading Style Sheets', textEn: 'Cascading Style Sheets', isCorrect: true },
          { textBn: 'Creative System Styling', textEn: 'Creative System Styling', isCorrect: false },
          { textBn: 'Computer Screen Scripts', textEn: 'Computer Screen Scripts', isCorrect: false },
          { textBn: 'Color Sheet Syntax', textEn: 'Color Sheet Syntax', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 02. CSS Introduction
  // ────────────────────────────────────────────────────────────
  {
    slug: 'introduction',
    groupKey: 'css-tutorial',
    sortOrder: 2,
    titleBn: 'CSS পরিচিতি',
    titleEn: 'CSS Introduction',
    contentBn: `একটা বাড়ি বানানোর কথা ভাবো। ইট, বালু, রড আর সিমেন্ট দিয়ে মিস্ত্রিরা দেয়াল আর ছাদ দাঁড় করায়—ওটাই **HTML**। তারপর দেয়াল রঙ করা, লাইট লাগানো আর পর্দা সাজানোর কাজটা করে **CSS**।

একই ইটের কাঠামো রেখে তুমি চাইলে দেয়ালের রঙ বদলে ঘরটাকে একদম নতুন রূপ দিতে পারো। ঠিক তেমনি, একই HTML রেখে শুধু একটা CSS ফাইল বদলালেই পুরো ওয়েবসাইটের থিম (যেমন Light Mode থেকে Dark Mode) এক ক্লিকে বদলে যায়।

## CSS ব্যবহারের আসল লাভ কী?

আগেকার দিনে (১৯৯০-এর দশকে) প্রতিটা \`<p>\` বা \`<font>\` ট্যাগের ভেতরে আলাদা আলাদা করে রঙ আর সাইজ লিখতে হতো। ১০০ পেজের একটা ওয়েবসাইটে হেডিংয়ের রঙ নীল থেকে সবুজ করতে হলে ১০০টা ফাইল খুলে হাতে বদলাতে হতো!

CSS আসার পর এই ঝামেলা শেষ হয়েছে:

| বিষয় | CSS ছাড়া (পুরোনো উপায়) | CSS সহ (আধুনিক উপায়) |
| --- | --- | --- |
| ১টি পরিবর্তন | ১০০টা ফাইলে আলাদা এডিট | ১টা স্টাইলশিট বদলালেই সব আপডেট |
| HTML কোড | স্টাইল ট্যাগে ভর্তি ও অগোছালো | পরিষ্কার কাঠামো ও সহজ পাঠযোগ্য |
| মোবাইল ডিজাইন | প্রায় অসম্ভব | স্ক্রিন অনুযায়ী লেআউট অটো বদলায় |

## একই HTML, একদম আলাদা দুটি লুক

নিচের উদাহরণে HTML ট্যাগগুলো একদম সাদামাটা—\`<h1>\`, \`<p>\`, আর \`<a>\`। শুধু ওপরের \`<style>\` ব্লকের কারণে পেজটা প্রফেশনাল দেখাচ্ছে। \`background\` বা \`color\` বদলে পরীক্ষা করো!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        background: #f1f5f9;
        color: #1e293b;
        font-family: sans-serif;
        padding: 20px;
      }
      h1 {
        color: #0f766e;
        border-bottom: 2px solid #99f6e4;
        padding-bottom: 6px;
      }
      .btn {
        display: inline-block;
        background: #0f766e;
        color: #ffffff;
        padding: 8px 16px;
        border-radius: 8px;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <h1>শুভ সকাল, ডেভেলপার!</h1>
    <p>HTML শুধু কাঠামো ধরে রাখে। রঙ, ফাঁকা জায়গা আর বাটনের শেপ দিয়েছে CSS।</p>
    <a class="btn" href="#demo">নতুন অধ্যায়</a>
  </body>
</html>
\`\`\`

[[warn]]
অনেকে শুরুর দিকে \`<br>\` বা খালি \`<p>&nbsp;</p>\` দিয়ে পেজে ফাঁকা জায়গা বাড়াতে চায়। ডিজাইনের কাজ HTML দিয়ে না করে সবসময় CSS (\`margin\`, \`padding\`) দিয়ে করবে—নইলে মোবাইল স্ক্রিনে পুরো লেআউট ভেঙে যাবে।
[[/warn]]

## সংক্ষেপে কীভাবে কাজ হয়?

ব্রাউজার যখন কোনো ওয়েবসাইট খোলে, সে প্রথমে HTML পড়ে DOM গাছ বানায়, আর সাথে CSS পড়ে প্রতিটি ট্যাগের গায়ে রঙ-আকার বসিয়ে চূড়ান্ত ছবিটা স্ক্রিনে আঁকে।

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS introduction** starts with one clear idea: separate *what* your page says from *how* it looks. HTML builds the walls, doors, and rooms of a house; CSS brings the paint, lighting, and furniture.

Because structure and styling live apart, you can keep the exact same HTML document and give it a dark developer theme, a clean print layout, or a mobile-friendly look just by swapping its CSS rules.

## Why CSS saves hours of real work

Before CSS existed, developers had to repeat font and color tags inside every paragraph and heading across dozens of pages. Changing a brand color meant hunting through every single file by hand.

CSS fixes that in one stroke:

| Task | Without CSS | With CSS |
| --- | --- | --- |
| Brand color change | Edit dozens of HTML files one by one | Change one line in a stylesheet |
| Code readability | Bloated markup mixed with visual tags | Clean HTML focused only on meaning |
| Responsive layout | Fixed widths that break on phones | Adapts cleanly to any screen size |

## Same HTML, completely different vibe

Look at the HTML inside \`<body>\` below—it's just an \`<h1>\`, a \`<p>\`, and a link. Everything polished about the result comes from the \`<style>\` block at the top. Try changing \`#0f766e\` to \`#7c3aed\` and hit run.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        background: #f1f5f9;
        color: #1e293b;
        font-family: sans-serif;
        padding: 20px;
      }
      h1 {
        color: #0f766e;
        border-bottom: 2px solid #99f6e4;
        padding-bottom: 6px;
      }
      .btn {
        display: inline-block;
        background: #0f766e;
        color: #ffffff;
        padding: 8px 16px;
        border-radius: 8px;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <h1>Fresh Morning Build</h1>
    <p>HTML only holds the text and meaning. CSS supplies the palette, spacing, and button shape.</p>
    <a class="btn" href="#demo">Next Lesson</a>
  </body>
</html>
\`\`\`

[[warn]]
Resist the rookie habit of stacking \`<br>\` tags to push elements down the page. Use HTML for meaning, and leave all spacing to CSS (\`margin\` and \`padding\`) so your layout doesn't crumble on smaller screens.
[[/warn]]

## How the browser puts them together

When a page loads, the browser parses your HTML into elements first, reads your CSS rules second, and paints the styled layout onto the viewport.

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ওয়েবসাইটের ৫০টা পেজের সবগুলো হেডিংয়ের রঙ একসাথে বদলাতে চাইলে সবচেয়ে বুদ্ধিমানের কাজ কোনটি?',
        questionEn: 'What is the cleanest way to change the heading color across 50 pages of a website at once?',
        explanationBn: 'HTML-এ হাত না দিয়ে একটি কমন CSS স্টাইলশিটে পরিবর্তন আনলেই ৫০টি পেজের সব হেডিং একসাথে আপডেট হয়ে যাবে।',
        explanationEn: 'Updating a single shared CSS rule changes every connected page simultaneously without touching individual HTML files.',
        options: [
          {
            textBn: 'শেয়ার করা CSS স্টাইলশিটের নিয়ম বদলে দেওয়া',
            textEn: 'Update the rule in a shared CSS stylesheet',
            isCorrect: true,
          },
          {
            textBn: '৫০টা HTML ফাইলে গিয়ে <font> ট্যাগ বসানো',
            textEn: 'Add <font> tags inside all 50 HTML files',
            isCorrect: false,
          },
          {
            textBn: 'প্রতিটি লাইনে <br> ট্যাগ যোগ করা',
            textEn: 'Add <br> tags above each heading',
            isCorrect: false,
          },
          {
            textBn: 'নতুন করে ডোমেইন কিনে পেজ আপলোড করা',
            textEn: 'Register a new domain name',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'দুটি অনুচ্ছেদের মাঝখানে ফাঁকা জায়গা তৈরি করার সঠিক উপায় কোনটি?',
        questionEn: 'Which approach should you use to create visual space between paragraphs?',
        explanationBn: 'ফাঁকা জায়গা বা স্পেসিং হলো ডিজাইনের কাজ, তাই সবসময় CSS-এর margin/padding ব্যবহার করা উচিত।',
        explanationEn: 'Spacing is visual presentation, so handle it with CSS margin or padding instead of stacking empty HTML tags.',
        options: [
          {
            textBn: 'CSS-এর margin বা padding ব্যবহার করা',
            textEn: 'CSS margin or padding properties',
            isCorrect: true,
          },
          {
            textBn: 'একটার পর একটা ১০টা <br> ট্যাগ লেখা',
            textEn: 'Stacking ten <br> tags in HTML',
            isCorrect: false,
          },
          {
            textBn: 'খালি <p> ট্যাগের ভেতর স্পেস দেওয়া',
            textEn: 'Adding empty <p> tags filled with spaces',
            isCorrect: false,
          },
          {
            textBn: '<title> ট্যাগের ভেতর এন্টার চাপা',
            textEn: 'Adding blank lines inside <title>',
            isCorrect: false,
          },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 03. CSS Syntax
  // ────────────────────────────────────────────────────────────
  {
    slug: 'syntax',
    groupKey: 'css-tutorial',
    sortOrder: 3,
    titleBn: 'CSS সিনট্যাক্স',
    titleEn: 'CSS Syntax',
    contentBn: `**CSS সিনট্যাক্স** বুঝতে শুধু দুটো অংশ চিনতে হয়: **Selector** (কাকে সাজাবো) আর **Declaration Block** (কীভাবে সাজাবো)। দেখতে অনেকটা দোকানের অর্ডার স্লিপের মতো—প্রথমে টেবিল নম্বর, তারপর সেকেন্ড ব্র্যাকেটের ভেতর খাবারের তালিকা।

\`\`\`text
selector {
  property: value;
}
\`\`\`

## সিনট্যাক্সের প্রতিটি চিহ্নের কাজ

একটা সাধারণ CSS নিয়মের ভেতর চারটা জিনিস সবসময় থাকে:

| অংশ | উদাহরণ | কাজ |
| --- | --- | --- |
| Selector | \`h1\` বা \`.box\` | HTML-এর কোন এলিমেন্টকে টার্গেট করা হবে |
| Curly braces | \`{ ... }\` | স্টাইলের নিয়মগুলোর শুরু ও শেষ |
| Property | \`color\` | কোন বৈশিষ্ট্য বদলাবে (রঙ, সাইজ, বর্ডার) |
| Value + \`;\` | \`#16a34a;\` | নির্দিষ্ট মান এবং লাইন শেষের সেমিকোলন |

একটি সেকেন্ড ব্র্যাকেটের ভেতর তুমি চাইলে একটার বদলে ১০টা ডিক্লেয়ারেশনও লিখতে পারো—শুধু প্রতিটির মাঝে **সেমিকোলন (\`;\`)** থাকলেই হলো।

## লাইভ CSS সিনট্যাক্স পরীক্ষা করো

এখানে শুধুই খাঁটি CSS লেখা আছে। \`h1\`, \`p\`, \`.box\` আর \`button\`-এর মানগুলো বদলে **Run** চাপো:

\`\`\`css
h1 {
  color: #16a34a;
  font-size: 28px;
}

p {
  color: #cbd5e1;
  line-height: 1.7;
}

.box {
  background: #1e293b;
  color: #38bdf8;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 12px;
}

button {
  background: #22c55e;
  color: #052e16;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: bold;
}
\`\`\`

[[warn]]
নতুনদের ৯০% CSS কাজ না করার পেছনে দুটো ছোট টাইপিং ভুল থাকে:
1. কোলন (\`:\`)-এর বদলে সমান চিহ্ন (\`=\`) লেখা—যেমন \`color = red;\` কাজ করবে না।
2. আগের লাইনের শেষে **সেমিকোলন (\`;\`)** ভুলে যাওয়া—এতে পরের পুরো লাইনটাই ব্রাউজার বাতিল করে দেয়!
[[/warn]]

## এক লাইনে লেখা যায় কি?

হ্যাঁ, ব্রাউজার স্পেস বা এন্টার গোনে না। তবে কোড পরিষ্কার রাখতে প্রতিটি ডিক্লেয়ারেশন আলাদা লাইনে আর শুরুতে ২ স্পেস ফাঁকা রেখে লেখাই ভালো অভ্যাস।

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS syntax** boils down to one repeating pattern: pick an element with a **selector**, open curly braces \`{ }\`, and list \`property: value;\` pairs inside. Once you learn that single shape, you can read almost any stylesheet on the web.

\`\`\`text
selector {
  property: value;
}
\`\`\`

## Anatomy of a CSS rule

Every CSS ruleset has four parts doing distinct jobs:

| Part | Example | Role |
| --- | --- | --- |
| Selector | \`h1\` or \`.box\` | Targets which HTML element gets styled |
| Braces | \`{ ... }\` | Wraps one or more declarations together |
| Property | \`color\` | Names the style trait you want to change |
| Value + \`;\` | \`#16a34a;\` | Sets the value and ends the declaration |

You can stack as many declarations inside one block as you need—just separate each one with a **semicolon (\`;\`)**.

## Edit raw CSS syntax live

This editor injects pure CSS straight onto a test page containing an \`h1\`, a \`p\`, a \`.box\`, and a \`button\`. Tweak a property or deliberately drop a semicolon to see what breaks.

\`\`\`css
h1 {
  color: #16a34a;
  font-size: 28px;
}

p {
  color: #cbd5e1;
  line-height: 1.7;
}

.box {
  background: #1e293b;
  color: #38bdf8;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 12px;
}

button {
  background: #22c55e;
  color: #052e16;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: bold;
}
\`\`\`

[[warn]]
Two tiny typos cause most early CSS headaches:
1. Writing \`=\` instead of \`:\` (like \`color = red;\`)—CSS strictly uses colons.
2. Dropping the trailing semicolon \`;\` at the end of a line, which breaks both that declaration and the next one.
[[/warn]]

## Does whitespace matter?

Browsers ignore extra spaces and line breaks between declarations, so \`h1{color:red;}\` works technically—but putting one declaration per line makes debugging ten times easier.

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন CSS নিয়মটি সিনট্যাক্স অনুযায়ী একদম সঠিক?',
        questionEn: 'Which CSS ruleset uses valid syntax?',
        explanationBn: 'সঠিক CSS-এ সেকেন্ড ব্র্যাকেট {}, প্রোপার্টি ও ভ্যালুর মাঝে কোলন (:) এবং শেষে সেমিকোলন (;) থাকে।',
        explanationEn: 'Valid CSS pairs curly braces {} with a colon between property and value, ending in a semicolon.',
        options: [
          { textBn: 'p { color: blue; font-size: 16px; }', textEn: 'p { color: blue; font-size: 16px; }', isCorrect: true },
          { textBn: 'p { color = blue; font-size = 16px; }', textEn: 'p { color = blue; font-size = 16px; }', isCorrect: false },
          { textBn: 'p ( color: blue, font-size: 16px )', textEn: 'p ( color: blue, font-size: 16px )', isCorrect: false },
          { textBn: '{ p: color blue; }', textEn: '{ p: color blue; }', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই সেকেন্ড ব্র্যাকেটের ভেতর দুটি CSS ডিক্লেয়ারেশনের মাঝখানে কোন চিহ্ন দেওয়া বাধ্যতামূলক?',
        questionEn: 'Which character must separate multiple declarations inside the same CSS block?',
        explanationBn: 'প্রতিটি property: value জুটির শেষে সেমিকোলন (;) না দিলে ব্রাউজার পরের নিয়মটি পড়তে গিয়ে ভুল ধরে।',
        explanationEn: 'A semicolon (;) separates declarations so the browser knows where one property-value pair ends and the next begins.',
        options: [
          { textBn: 'সেমিকোলন ( ; )', textEn: 'Semicolon ( ; )', isCorrect: true },
          { textBn: 'হ্যাশট্যাগ ( # )', textEn: 'Hash symbol ( # )', isCorrect: false },
          { textBn: 'অ্যাম্পারস্যান্ড ( & )', textEn: 'Ampersand ( & )', isCorrect: false },
          { textBn: 'প্রশ্নবোধক ( ? )', textEn: 'Question mark ( ? )', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 04. CSS Selectors
  // ────────────────────────────────────────────────────────────
  {
    slug: 'selectors',
    groupKey: 'css-tutorial',
    sortOrder: 4,
    titleBn: 'CSS সিলেক্টর',
    titleEn: 'CSS Selectors',
    contentBn: `**CSS সিলেক্টর** হলো সেই ঠিকানা, যা ব্রাউজারকে বলে দেয় পেজের ঠিক কোন এলিমেন্টের ওপর স্টাইল বসাতে হবে। তোমার পেজে ১০টা প্যারাগ্রাফ থাকলে সব কটাকে লাল করতে চাও নাকি শুধু একটাকে—সেটাই ঠিক করে সিলেক্টর।

নতুন অবস্থায় শুধু এই **৫টি মূল সিলেক্টর** জানলেই প্রায় ৯০% ডিজাইনের কাজ করে ফেলা যায়।

## ৫টি সবচেয়ে কাজের CSS সিলেক্টর

| সিলেক্টর | উদাহরণ | কাকে টার্গেট করে |
| --- | --- | --- |
| Element | \`p { ... }\` | পেজের সব \`<p>\` ট্যাগকে |
| Class (\`.\`) | \`.card { ... }\` | যাদের \`class="card"\` আছে, সবাইকে |
| ID (\`#\`) | \`#hero { ... }\` | নির্দিষ্ট একটি ইউনিক \`id="hero"\` এলিমেন্টকে |
| Universal (\`*\`) | \`* { ... }\` | পেজের প্রতিটি এলিমেন্টকে |
| Grouping (\`,\`) | \`h1, h2 { ... }\` | একসাথে একাধিক সিলেক্টরকে |

## এক নজরে সবগুলো সিলেক্টর চালিয়ে দেখো

নিচের কোডে দেখো \`#banner\` শুধু উপরের হেডারটাকে স্টাইল করেছে, \`.tag\` একই সাথে দুটো স্প্যানকে ব্যাজ বানিয়েছে, আর \`h2, p\` একসাথে ফন্ট ফ্যামিলি পেয়েছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      * {
        box-sizing: border-box;
      }
      #banner {
        background: #0f172a;
        color: #f8fafc;
        padding: 14px;
        border-radius: 10px;
      }
      h2, p {
        font-family: sans-serif;
      }
      .tag {
        display: inline-block;
        background: #22c55e;
        color: #052e16;
        padding: 3px 9px;
        border-radius: 6px;
        font-size: 13px;
        font-weight: bold;
        margin-right: 6px;
      }
    </style>
  </head>
  <body>
    <div id="banner">
      <h2>আজকের অফার</h2>
      <p>সকালের নাশতায় বিশেষ ছাড় চলছে:</p>
      <span class="tag">পরোটা</span>
      <span class="tag">ডিম ভাজি</span>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
বাস্তব প্রজেক্টে স্টাইল দেওয়ার জন্য **ID (\`#\`) না ব্যবহার করে Class (\`.\`) ব্যবহার করা** সবচেয়ে ভালো অভ্যাস। কারণ \`class\` এক পেজে যতবার খুশি ব্যবহার করা যায়, কিন্তু \`id\` পুরো পেজে কেবল একবারই থাকা উচিত (JavaScript বা অ্যানকর লিংকের জন্য রেখে দেওয়াই বুদ্ধিমানের কাজ)।
[[/tip]]

[[warn]]
ক্লাসের নাম কখনো সংখ্যা দিয়ে শুরু করবে না—যেমন \`.1card\` দিলে অনেক ব্রাউজার সেটা পড়তে পারবে না। সবসময় ইংরেজি অক্ষর বা \`-\` দিয়ে শুরু করো (যেমন \`.card-1\`)।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS selectors** tell the browser exactly which HTML elements a rule should style. Maybe you want every paragraph to share the same font, or maybe only one warning badge needs a red border—selectors draw that line.

Master the five core selectors below and you can target almost anything on a real web page.

## The 5 everyday CSS selectors

| Selector | Example | Targets |
| --- | --- | --- |
| Element | \`p { ... }\` | Every \`<p>\` element on the page |
| Class (\`.\`) | \`.card { ... }\` | Every element with \`class="card"\` |
| ID (\`#\`) | \`#hero { ... }\` | The single unique element with \`id="hero"\` |
| Universal (\`*\`) | \`* { ... }\` | Every element in the entire document |
| Grouping (\`,\`) | \`h1, h2 { ... }\` | Multiple selectors sharing identical rules |

## Test all five selectors together

Look at how \`#banner\` targets the single header container, \`.tag\` styles both pills at once, and \`h2, p\` share typography rules in one comma-separated block:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      * {
        box-sizing: border-box;
      }
      #banner {
        background: #0f172a;
        color: #f8fafc;
        padding: 14px;
        border-radius: 10px;
      }
      h2, p {
        font-family: sans-serif;
      }
      .tag {
        display: inline-block;
        background: #22c55e;
        color: #052e16;
        padding: 3px 9px;
        border-radius: 6px;
        font-size: 13px;
        font-weight: bold;
        margin-right: 6px;
      }
    </style>
  </head>
  <body>
    <div id="banner">
      <h2>Weekend Specials</h2>
      <p>Fresh items on the counter right now:</p>
      <span class="tag">Cold Brew</span>
      <span class="tag">Cardamom Bun</span>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
Prefer **classes (\`.\`) over IDs (\`#\`)** for styling. Classes are reusable across as many cards or buttons as you want, while IDs are strictly one-per-page and better saved for jump links or JavaScript hooks.
[[/tip]]

[[warn]]
Never start a class or ID name with a digit (like \`.1st-box\`). Standard CSS selectors ignore identifiers starting with bare numbers—write \`.box-1\` instead.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'HTML-এ `class="highlight"` দেওয়া সব এলিমেন্টকে একসাথে টার্গেট করতে CSS-এ কীভাবে লিখতে হয়?',
        questionEn: 'How do you target every HTML element that has `class="highlight"` in CSS?',
        explanationBn: 'Class সিলেক্ট করার জন্য নামের আগে একটি ডট (.) বসাতে হয়—তাই লিখতে হবে `.highlight`।',
        explanationEn: 'CSS class selectors always start with a dot (.), so `.highlight` matches every element with `class="highlight"`.',
        options: [
          { textBn: '.highlight', textEn: '.highlight', isCorrect: true },
          { textBn: '#highlight', textEn: '#highlight', isCorrect: false },
          { textBn: '*highlight', textEn: '*highlight', isCorrect: false },
          { textBn: 'class:highlight', textEn: 'class:highlight', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`h1`, `h2` এবং `p`—এই তিনটাকেই একসাথে একই রঙ দিতে চাইলে সবচেয়ে ছোট ও পরিষ্কার সিলেক্টর কোনটি?',
        questionEn: 'What is the shortest clean selector to give `h1`, `h2`, and `p` the exact same text color?',
        explanationBn: 'কমা (,) দিয়ে একাধিক সিলেক্টর একসাথে গ্রুপ করা যায়—একে Grouping Selector বলে।',
        explanationEn: 'Commas let you group multiple selectors into one shared ruleset so you avoid repeating identical declarations.',
        options: [
          { textBn: 'h1, h2, p', textEn: 'h1, h2, p', isCorrect: true },
          { textBn: 'h1 + h2 + p', textEn: 'h1 + h2 + p', isCorrect: false },
          { textBn: 'h1.h2.p', textEn: 'h1.h2.p', isCorrect: false },
          { textBn: '* (শুধু স্টার)', textEn: '* only', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 05. CSS How To
  // ────────────────────────────────────────────────────────────
  {
    slug: 'how-to',
    groupKey: 'css-tutorial',
    sortOrder: 5,
    titleBn: 'CSS যুক্ত করার উপায়',
    titleEn: 'CSS How To',
    contentBn: `HTML পেজে **CSS যুক্ত করার উপায়** মোট ৩টি: **External CSS** (আলাদা \`.css\` ফাইল), **Internal CSS** (\`<style>\` ট্যাগ), আর **Inline CSS** (ট্যাগের ভেতর \`style=""\`)। কোনটা কখন ব্যবহার করবে—আর একসাথে একাধিক নিয়ম থাকলে ব্রাউজার কোনটা মানবে—সেটাই এই লেসনের আসল চাবিকাঠি।

## ৩টি উপায়ের তুলনা এক নজরে

| উপায় | কোথায় লেখা হয় | কখন ব্যবহার করবে |
| --- | --- | --- |
| External CSS | আলাদা \`style.css\` ফাইলে + \`<link>\` | আসল মাল্টি-পেজ ওয়েবসাইটে (**সেরা অভ্যাস**) |
| Internal CSS | HTML-এর \`<head>\`-এ \`<style>\` ট্যাগে | শুধু একটা সিঙ্গেল পেজ বা দ্রুত টেস্টে |
| Inline CSS | সরাসরি ট্যাগের ভেতর \`style="..."\` | জরুরি একক ওভাররাইড বা ইমেইল টেমপ্লেটে |

External CSS যোগ করতে HTML-এর \`<head>\`-এর ভেতর এই এক লাইন দিতে হয়:

\`\`\`text
<head>
  <link rel="stylesheet" href="style.css" />
</head>
\`\`\`

## একাধিক নিয়ম থাকলে জিতবে কে? (Cascading Order)

একই এলিমেন্টকে যদি External, Internal আর Inline—সব জায়গায় আলাদা রঙ দেওয়া হয়, ব্রাউজার এই অগ্রাধিকার মেনে চলে:

1. **Inline style** সবচেয়ে শক্তিশালী—এটা সবার আগে জিতবে।
2. **Internal ও External CSS**-এর মধ্যে যেটা HTML কোডে **শেষে** লেখা থাকবে, সেটাই জিতবে (অর্থাৎ \`<style>\` নিচে থাকলে সেটা জিতবে, আবার \`<link>\` নিচে থাকলে External জিতবে)।
3. কোনো CSS না থাকলে ব্রাউজারের নিজস্ব **Default style** থাকবে।

নিচের লাইভ উদাহরণে দেখো—উপরে \`<style>\`-এ নীল রঙ লেখা থাকলেও প্রথম প্যারাগ্রাফটার গায়ে **Inline** লাল রঙ থাকায় সে লাল হয়েছে। নিচের Inline অংশটা মুছে রান করে দেখো তো কী হয়!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      .note {
        padding: 12px;
        border-radius: 8px;
        background: #dbeafe;
        color: #1e3a8a;
        font-family: sans-serif;
      }
    </style>
  </head>
  <body>
    <p class="note" style="background: #fee2e2; color: #991b1b;">
      আমি Inline স্টাইলের কারণে লাল হয়ে গেছি—যদিও আমার গায়ে .note ক্লাস আছে!
    </p>
    <p class="note">
      আমার কোনো Inline স্টাইল নেই, তাই আমি Internal &lt;style&gt;-এর নীল রঙ পেয়েছি।
    </p>
  </body>
</html>
\`\`\`

[[warn]]
External CSS লিংক করার সময় \`rel="stylesheet"\` লিখতে ভুলো না! শুধু \`<link href="style.css">\` লিখলে ব্রাউজার বুঝবেই না যে ওটা CSS ফাইল—পুরো ডিজাইন সাদা হয়ে থাকবে।
[[/warn]]

[[tip]]
অনেকে ছোট প্রজেক্টে শর্টকাট ভেবে প্রতিটা বাটনে \`style="..."\` লিখে ফেলে। পরে বাটনের রঙ বদলাতে গেলে প্রতিটি লাইন খুঁজতে গিয়ে ঘাম ছুটে যায়—তাই সবসময় **External** অথবা অন্তত **Internal \`<style>\` + Class** ব্যবহার করবে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `There are three ways to insert CSS into an HTML page: **External CSS** (a linked \`.css\` file), **Internal CSS** (a \`<style>\` tag in \`<head>\`), and **Inline CSS** (a \`style="..."\` attribute on one element).

Most real websites rely on External stylesheets so one file styles every page cleanly.

## Comparing the 3 ways to add CSS

| Method | Where it lives | Best used for |
| --- | --- | --- |
| External CSS | Separate \`style.css\` via \`<link>\` | Multi-page sites (**industry default**) |
| Internal CSS | Inside \`<style>\` in \`<head>\` | Single-page demos and quick prototypes |
| Inline CSS | Directly on a tag via \`style=""\` | Rare one-off overrides or HTML emails |

Linking an external stylesheet inside \`<head>\` takes one line:

\`\`\`text
<head>
  <link rel="stylesheet" href="style.css" />
</head>
\`\`\`

## Which rule wins when styles collide? (The Cascade)

The "Cascading" in CSS decides priority when two rules target the same element:

1. **Inline style** wins over both internal and external styles.
2. Between **Internal** and **External** styles (at equal selector specificity), **whichever appears last** in the HTML wins.
3. Anything left unstyled falls back to the **browser default**.

Run the snippet below: the first paragraph shares the \`.note\` class, yet turns red because its inline \`style\` overrides the \`<style>\` block. Delete the \`style="..."\` attribute and run again to watch it snap back to blue.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      .note {
        padding: 12px;
        border-radius: 8px;
        background: #dbeafe;
        color: #1e3a8a;
        font-family: sans-serif;
      }
    </style>
  </head>
  <body>
    <p class="note" style="background: #fee2e2; color: #991b1b;">
      I have an inline style, so I override the .note class and turn red.
    </p>
    <p class="note">
      No inline style here—so I pick up the blue style from the head block.
    </p>
  </body>
</html>
\`\`\`

[[warn]]
Never omit \`rel="stylesheet"\` on an external CSS link. Writing just \`<link href="style.css">\` tells the browser the file URL without declaring it as CSS, so your styles silently fail to apply.
[[/warn]]

[[tip]]
Avoid sprinkling inline \`style="..."\` attributes across dozens of buttons. Editing one external \`.btn\` class takes two seconds; tracking down forty inline attributes takes twenty minutes.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় ও প্রফেশনাল ওয়েবসাইট বানানোর সময় CSS লেখার সবচেয়ে ভালো পদ্ধতি কোনটি?',
        questionEn: 'Which method is best for styling a multi-page production website?',
        explanationBn: 'External CSS ব্যবহার করলে একটি `.css` ফাইল থেকেই পুরো ওয়েবসাইটের সব পেজের ডিজাইন নিয়ন্ত্রণ ও ক্যাশ করা যায়।',
        explanationEn: 'An external stylesheet keeps HTML clean, caches cleanly in the browser, and updates every page from a single file.',
        options: [
          { textBn: 'External CSS (<link rel="stylesheet" href="style.css">)', textEn: 'External CSS (<link rel="stylesheet" href="style.css">)', isCorrect: true },
          { textBn: 'প্রতিটা ট্যাগে Inline style="" লেখা', textEn: 'Inline style="" on every element', isCorrect: false },
          { textBn: 'অন্য ফাইলের ভেতর কপি-পেস্ট করে <style> রাখা', textEn: 'Copy-pasting <style> blocks into every HTML file', isCorrect: false },
          { textBn: '<body>-এর শেষে <script> ট্যাগে CSS লেখা', textEn: 'Writing CSS inside a <script> tag', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'যদি `<head>`-এ External CSS আর `<style>`—দুটিই থাকে এবং উভয়েই `.title` ক্লাসের রঙ আলাদাভাবে বলে, তবে কোন রঙ দেখাবে?',
        questionEn: 'If both an External stylesheet and an Internal `<style>` block define `.title { color: ... }` in `<head>`, which one wins?',
        explanationBn: 'Internal ও External-এর মধ্যে যেটি HTML কোডের নিচে (শেষে) লেখা থাকে, ক্যাসকেড নিয়মে সেটিই আগের নিয়মকে ওভাররাইড করে।',
        explanationEn: 'With equal specificity, CSS uses document order—whichever rule is declared later in the HTML head overrides the earlier one.',
        options: [
          { textBn: 'HTML-এ যেটা শেষে (নিচে) যুক্ত আছে, সেটা', textEn: 'Whichever one appears last in the HTML', isCorrect: true },
          { textBn: 'সবসময় External CSS জিতবেই', textEn: 'External CSS always wins regardless of order', isCorrect: false },
          { textBn: 'দুটো রঙ মিশে নতুন রঙ হবে', textEn: 'Both colors blend together', isCorrect: false },
          { textBn: 'পেজে কোনো রঙই দেখাবে না', textEn: 'Neither applies and the browser throws an error', isCorrect: false },
        ],
      },
    ],
  },
]
