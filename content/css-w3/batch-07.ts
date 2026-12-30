import type { CssChapterDef } from './types'

/**
 * CSS Batch 7 (Lessons 31–35):
 *   31. pseudo-elements — CSS Pseudo-elements  (css-advanced)
 *   32. opacity         — CSS Opacity          (css-advanced)
 *   33. navbar          — CSS Navigation Bar   (css-advanced)
 *   34. dropdowns       — CSS Dropdowns        (css-advanced)
 *   35. forms           — CSS Forms            (css-advanced)
 *
 * Voice, SEO, & formatting contract: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_07: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 31. CSS Pseudo-elements
  // ────────────────────────────────────────────────────────────
  {
    slug: 'pseudo-elements',
    groupKey: 'css-advanced',
    sortOrder: 31,
    titleBn: 'CSS সিউডো-এলিমেন্ট (Pseudo-elements)',
    titleEn: 'CSS Pseudo-elements',
    contentBn: `**CSS সিউডো-এলিমেন্ট (Pseudo-elements)** ডাবল কোলন (\`::\`) দিয়ে লেখা হয় এবং এর মাধ্যমে কোনো HTML ট্যাগ না বাড়িয়েই এলিমেন্টের **নির্দিষ্ট অংশ** (যেমন প্রথম অক্ষর বা সিলেক্ট করা লেখা) স্টাইল করা যায় কিংবা আগে-পরে ছোট ব্যাজ ও ডেকোরেশন (\`::before\`, \`::after\`) যোগ করা যায়।

## দরকারি ৫টি সিউডো-এলিমেন্ট এক নজরে

| সিউডো-এলিমেন্ট | কী কাজ করে | বাস্তব ব্যবহার |
| --- | --- | --- |
| \`::before\` / \`::after\` | এলিমেন্টের ভেতর শুরুতে বা শেষে ভার্চুয়াল বক্স বানায় | লাল \`*\` চিহ্ন, স্ট্যাটাস ডট, কোট চিহ্ন |
| \`::first-letter\` | প্যারাগ্রাফের একদম প্রথম অক্ষর স্টাইল করে | ম্যাগাজিন স্টাইল Drop Cap |
| \`::selection\` | মাউস দিয়ে ড্র্যাগ করে সিলেক্ট করা লেখার রঙ বদলায় | ব্র্যান্ড থিমের টেক্সট হাইলাইট |
| \`::placeholder\` | ইনপুট বক্সের ভেতরের ধূসর নির্দেশিকা লেখা স্টাইল করে | ফর্মের প্লেসহোল্ডার কাস্টমাইজ |

## \`::after\`, \`::first-letter\` ও \`::selection\` পরীক্ষা করো

নিচের কার্ডে দেখো HTML-এ বাড়তি স্প্যান ছাড়াই \`::after\` দিয়ে \`"PRO"\` ব্যাজ এসেছে—আর লেখাটি মাউস দিয়ে সিলেক্ট করে দেখো রঙ সবুজ হয় কি না:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      ::selection {
        background: #22c55e;
        color: #052e16;
      }
      .pro-title::after {
        content: "PRO";
        margin-left: 8px;
        padding: 2px 7px;
        font-size: 11px;
        background: #22c55e;
        color: #052e16;
        border-radius: 999px;
        vertical-align: middle;
      }
      .story::first-letter {
        font-size: 1.9rem;
        font-weight: bold;
        color: #38bdf8;
      }
      .field {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 10px;
        margin-top: 10px;
        border-radius: 8px;
        border: 1px solid #334155;
        background: #1e293b;
        color: #f8fafc;
      }
      .field::placeholder {
        color: #4ade80;
        opacity: 0.75;
      }
    </style>
  </head>
  <body>
    <h3 class="pro-title" style="margin-top:0;">CSS সিউডো-এলিমেন্ট</h3>
    <p class="story" style="line-height:1.55;color:#cbd5e1;">
      মাউস দিয়ে এই প্যারাগ্রাফের লেখা সিলেক্ট করে দেখো! পাশাপাশি প্রথম অক্ষরটিও আলাদা রঙে বড় হয়ে ফুটে উঠেছে।
    </p>
    <input class="field" type="text" placeholder="সবুজ প্লেসহোল্ডার টেক্সট...">
  </body>
</html>
\`\`\`

[[warn]]
\`::before\` বা \`::after\` লেখার পরও স্ক্রিনে কিছুই আসছে না? দেখে নাও ভেতরে **\`content: "";\`** লিখেছো কি না! \`content\` প্রোপার্টি বাদ পড়লে ব্রাউজার কোনো ভার্চুয়াল এলিমেন্টই তৈরি করে না—শুধু গোল ডট বানাতে চাইলে ফাঁকা স্ট্রিং \`content: "";\` দিতে হবে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Pseudo-elements** use a double colon (\`::\`) to style a **specific sub-part of an element**—like its opening letter or highlighted selection—or insert decorative content (\`::before\`, \`::after\`) cleanly without adding extra HTML tags.

## The 5 pseudo-elements you will actually use

| Pseudo-element | What it targets | Common UI pattern |
| --- | --- | --- |
| \`::before\` / \`::after\` | Virtual child inserted before or after content | Status dots, required \`*\`, badge pills |
| \`::first-letter\` | Very first character of a block paragraph | Editorial magazine drop-caps |
| \`::selection\` | Text highlighted by the user’s cursor | Custom brand text-selection colors |
| \`::placeholder\` | Hint text inside an empty \`<input>\` | Crisp, readable placeholder contrast |

## Test \`::after\`, \`::first-letter\`, and \`::selection\` live

Highlight the paragraph text with your cursor below, and notice how \`"PRO"\` appears via CSS without an extra HTML \`<span>\`:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      ::selection {
        background: #22c55e;
        color: #052e16;
      }
      .pro-title::after {
        content: "PRO";
        margin-left: 8px;
        padding: 2px 7px;
        font-size: 11px;
        background: #22c55e;
        color: #052e16;
        border-radius: 999px;
        vertical-align: middle;
      }
      .story::first-letter {
        font-size: 1.9rem;
        font-weight: bold;
        color: #38bdf8;
      }
      .field {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 10px;
        margin-top: 10px;
        border-radius: 8px;
        border: 1px solid #334155;
        background: #1e293b;
        color: #f8fafc;
      }
      .field::placeholder {
        color: #4ade80;
        opacity: 0.75;
      }
    </style>
  </head>
  <body>
    <h3 class="pro-title" style="margin-top:0;">CSS Pseudo-elements</h3>
    <p class="story" style="line-height:1.55;color:#cbd5e1;">
      Drag your mouse across this line to trigger custom ::selection colors—and watch the oversized blue opening letter!
    </p>
    <input class="field" type="text" placeholder="Styled ::placeholder hint text...">
  </body>
</html>
\`\`\`

[[warn]]
Both \`::before\` and \`::after\` render **nothing at all** unless you declare **\`content: "";\`**. Even for a pure CSS dot or divider line with zero characters, an empty string \`content: "";\` is mandatory.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`::before` এবং `::after` সিউডো-এলিমেন্ট স্ক্রিনে দৃশ্যমান করার জন্য কোন প্রোপার্টিটি অবশ্যই লিখতে হয়?',
        questionEn: 'Which CSS property is mandatory for `::before` and `::after` pseudo-elements to render at all?',
        explanationBn: '`content` প্রোপার্টি (ফাঁকা স্ট্রিং `""` হলেও) না দিলে ব্রাউজার সিউডো-এলিমেন্ট তৈরি করে না।',
        explanationEn: 'Without a `content` declaration (such as `content: "";`), browsers skip generating the pseudo-element.',
        options: [
          { textBn: 'content', textEn: 'content', isCorrect: true },
          { textBn: 'display', textEn: 'display', isCorrect: false },
          { textBn: 'position', textEn: 'position', isCorrect: false },
          { textBn: 'z-index', textEn: 'z-index', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইনপুট বক্সের ভেতরে ধূসর আভাস লেখা (`placeholder`) রঙ করতে সঠিক সিউডো-এলিমেন্ট কোনটি?',
        questionEn: 'Which pseudo-element styles the hint text inside an empty `<input>` field?',
        explanationBn: '`::placeholder` সরাসরি ইনপুটের প্লেসহোল্ডার লেখার রঙ ও স্বচ্ছতা নিয়ন্ত্রণ করে।',
        explanationEn: '`::placeholder` targets placeholder hint text inside `<input>` and `<textarea>` elements.',
        options: [
          { textBn: 'input::placeholder', textEn: 'input::placeholder', isCorrect: true },
          { textBn: 'input:hint', textEn: 'input:hint', isCorrect: false },
          { textBn: 'input::before', textEn: 'input::before', isCorrect: false },
          { textBn: 'input::first-line', textEn: 'input::first-line', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 32. CSS Opacity
  // ────────────────────────────────────────────────────────────
  {
    slug: 'opacity',
    groupKey: 'css-advanced',
    sortOrder: 32,
    titleBn: 'CSS অপাসিটি (Opacity)',
    titleEn: 'CSS Opacity',
    contentBn: `**CSS \`opacity\` প্রোপার্টি** \`0\` (পুরোপুরি অদৃশ্য) থেকে \`1\` (সম্পূর্ণ দৃশ্যমান) পর্যন্ত মান দিয়ে কোনো এলিমেন্টের স্বচ্ছতা নিয়ন্ত্রণ করে। ছবির হোভার এফেক্ট, ডিজেবল বাটন বা হালকা ওভারলে বানাতে \`opacity\` যেমন কাজের, তেমনি শুধু ব্যাকগ্রাউন্ড স্বচ্ছ রেখে ভেতরের লেখা ঝকঝকে রাখতে \`rgba()\` কেন আলাদা তা বোঝাও জরুরি।

## \`opacity\` বনাম \`rgba()\` ব্যাকগ্রাউন্ডের আসল তফাৎ

| পদ্ধতি | প্রভাব কী হয় | কখন ব্যবহার করবে |
| --- | --- | --- |
| \`opacity: 0.45;\` | বক্স **এবং ভেতরের সব লেখা** একসাথে ঝাপসা হয়ে যায় | পুরো কার্ড/ছবি হোভারে বা ডিজেবলে ম্লান করতে |
| \`background: rgba(15, 23, 42, 0.7);\` | শুধু ব্যাকগ্রাউন্ড স্বচ্ছ হয়, **লেখা ১০০% স্পষ্ট থাকে** | গ্লাস কার্ড, ব্যানার ওভারলে ও ন্যাভবার |
| \`opacity: 0;\` | এলিমেন্ট অদৃশ্য থাকে, কিন্তু জায়গা ধরে ও ক্লিক আটকায় | CSS ট্রানজিশনে ফেড-ইন অ্যানিমেশনের আগে |

## দুই পদ্ধতির সরাসরি তুলনা দেখো

নিচের বাম ও ডান কার্ডের লেখার উজ্জ্বলতা তুলনা করো, আর ছবি-কার্ডে হোভার করে \`opacity\` পরিবর্তন দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .stage {
        padding: 16px;
        border-radius: 10px;
        background: linear-gradient(135deg, #16a34a, #0284c7);
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .card-opacity {
        flex: 1;
        min-width: 150px;
        padding: 12px;
        border-radius: 8px;
        background: #0f172a;
        opacity: 0.55; /* লেখাও ফিকে হয়ে যাবে */
      }
      .card-rgba {
        flex: 1;
        min-width: 150px;
        padding: 12px;
        border-radius: 8px;
        background: rgba(15, 23, 42, 0.55); /* লেখা ঝকঝকে থাকবে */
      }
      .hover-tile {
        margin-top: 12px;
        padding: 10px 14px;
        border-radius: 8px;
        background: #1e293b;
        opacity: 0.7;
        cursor: pointer;
        transition: opacity 0.2s;
      }
      .hover-tile:hover { opacity: 1; }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="card-opacity">
        <strong>opacity: 0.55</strong><br>ভেতরের লেখাও ঝাপসা!
      </div>
      <div class="card-rgba">
        <strong>rgba(..., 0.55)</strong><br>ব্যাকগ্রাউন্ড স্বচ্ছ, লেখা পরিষ্কার!
      </div>
    </div>
    <div class="hover-tile">আমার ওপর মাউস নাও — opacity 0.7 থেকে 1 হবে!</div>
  </body>
</html>
\`\`\`

[[warn]]
\`opacity: 0;\` দিলে কোনো বাটন বা ওভারলে শুধু চোখে অদৃশ্য হয়—কিন্তু সেটি **এখনো মাউসের ক্লিক গ্রহণ করে** এবং নিচের আসল বাটনে ক্লিক করা আটকে দিতে পারে! সম্পূর্ণ নিষ্ক্রিয় করতে হলে সাথে **\`pointer-events: none;\`** বা \`visibility: hidden;\` দাও।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **CSS \`opacity\` property** accepts values from \`0\` (completely invisible) to \`1\` (fully solid) to adjust element transparency. While \`opacity\` is ideal for fading images on hover or dimming disabled controls, knowing when to choose an \`rgba()\` background instead keeps foreground typography razor-sharp.

## \`opacity\` vs transparent \`rgba()\` backgrounds

| Technique | Visual effect | Best used for |
| --- | --- | --- |
| \`opacity: 0.45;\` | Fades the element **and every child inside it** | Dimmed thumbnails, disabled states, fade animations |
| \`background: rgba(15, 23, 42, 0.65);\` | Fades ONLY the background color; text stays **100% crisp** | Overlays on hero photos, glass cards, sticky headers |
| \`opacity: 0;\` | Invisible yet still occupies space and catches clicks | Fade-in targets before hover or active states |

## Compare whole-box opacity vs alpha background live

Contrast the white text legibility between the two cards over the gradient backdrop, then hover the bottom bar:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .stage {
        padding: 16px;
        border-radius: 10px;
        background: linear-gradient(135deg, #16a34a, #0284c7);
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .card-opacity {
        flex: 1;
        min-width: 150px;
        padding: 12px;
        border-radius: 8px;
        background: #0f172a;
        opacity: 0.55; /* Fades text along with background */
      }
      .card-rgba {
        flex: 1;
        min-width: 150px;
        padding: 12px;
        border-radius: 8px;
        background: rgba(15, 23, 42, 0.55); /* Text remains crisp */
      }
      .hover-tile {
        margin-top: 12px;
        padding: 10px 14px;
        border-radius: 8px;
        background: #1e293b;
        opacity: 0.7;
        cursor: pointer;
        transition: opacity 0.2s;
      }
      .hover-tile:hover { opacity: 1; }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="card-opacity">
        <strong>opacity: 0.55</strong><br>Notice the dimmed label text!
      </div>
      <div class="card-rgba">
        <strong>rgba(..., 0.55)</strong><br>Translucent backdrop, sharp white text!
      </div>
    </div>
    <div class="hover-tile">Hover over me — opacity shifts from 0.7 to 1!</div>
  </body>
</html>
\`\`\`

[[warn]]
An element with \`opacity: 0;\` disappears visually, **yet still intercepts mouse clicks and touches** over anything layered beneath it. Pair hidden overlays with **\`pointer-events: none;\`** or \`visibility: hidden;\` so clicks pass through safely.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বক্সের ব্যাকগ্রাউন্ড হালকা স্বচ্ছ রাখবে কিন্তু ভেতরের লেখা ১০০% উজ্জ্বল থাকবে—কোনটি ব্যবহার করবে?',
        questionEn: 'How do you make a card’s background semi-transparent while keeping its foreground text at full brightness?',
        explanationBn: '`rgba()` শুধু ব্যাকগ্রাউন্ড রঙের আলফা (স্বচ্ছতা) কমায়; ফলে ভেতরের টেক্সট একদম উজ্জ্বল থাকে।',
        explanationEn: '`background: rgba(..., alpha)` fades only the backdrop color without dimming child text nodes.',
        options: [
          { textBn: '`background: rgba(15, 23, 42, 0.6);`', textEn: '`background: rgba(15, 23, 42, 0.6);`', isCorrect: true },
          { textBn: '`opacity: 0.6;`', textEn: '`opacity: 0.6;`', isCorrect: false },
          { textBn: '`visibility: half;`', textEn: '`visibility: half;`', isCorrect: false },
          { textBn: '`color: transparent;`', textEn: '`color: transparent;`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`opacity: 0;` থাকা একটি অদৃশ্য বক্স সম্পর্কে নিচের কোন তথ্যটি সত্য?',
        questionEn: 'What is true about an element styled strictly with `opacity: 0;`?',
        explanationBn: '`opacity: 0;` কেবল চোখে অদৃশ্য করে—এলিমেন্টটি পেজে জায়গা ধরে রাখে এবং মাউস ক্লিকও গ্রহণ করতে পারে।',
        explanationEn: '`opacity: 0;` hides visuals only—it still reserves layout space and intercepts pointer clicks unless disabled.',
        options: [
          { textBn: 'অদৃশ্য হলেও পেজে জায়গা নেয় এবং ক্লিক গ্রহণ করে', textEn: 'It stays invisible yet still reserves space and captures clicks', isCorrect: true },
          { textBn: 'এটি `display: none;`-এর মতো জায়গা একেবারে মুছে দেয়', textEn: 'It collapses completely from layout like `display: none;`', isCorrect: false },
          { textBn: 'এর ওপরের `z-index` শূন্য হয়ে যায়', textEn: 'Its `z-index` becomes disabled', isCorrect: false },
          { textBn: 'ভেতরের লেখা স্বয়ংক্রিয়ভাবে `100%` সলিড থাকে', textEn: 'Child text remains 100% opaque', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 33. CSS Navigation Bar
  // ────────────────────────────────────────────────────────────
  {
    slug: 'navbar',
    groupKey: 'css-advanced',
    sortOrder: 33,
    titleBn: 'CSS ন্যাভিগেশন বার (Navigation Bar)',
    titleEn: 'CSS Navigation Bar',
    contentBn: `**CSS ন্যাভিগেশন বার (Navbar)** মানে মূলত একটি সাধারণ HTML \`<ul>\` লিংকের তালিকাকে বুলেট ছাড়িয়ে সুন্দর হরাইজন্টাল হেডার বা সাইডবার মেনুতে রূপ দেওয়া। আধুনিক ওয়েবসাইটে \`list-style: none;\`, Flexbox এবং একটি \`.active\` ক্লাস ব্যবহার করে কয়েক লাইন CSS-এই প্রফেশনাল ন্যাভবার বানানো যায়।

## ন্যাভবার তৈরির ৪টি মূল ধাপ

| ধাপ | CSS নিয়ম | কেন জরুরি |
| --- | --- | --- |
| ১. লিস্ট রিসেট | \`list-style: none; margin: 0; padding: 0;\` | \`<ul>\`-এর বুলেট ডট ও বাড়তি গ্যাপ সরায় |
| ২. পাশাপাশি সাজানো | \`display: flex; align-items: center; gap: 6px;\` | মেনু আইটেমগুলোকে এক সারিতে আনে |
| ৩. পুরো বাটন ক্লিকেবল | \`a { display: block; padding: 8px 14px; }\` | শুধু অক্ষরে নয়, পুরো বাটনে ক্লিক করা যায় |
| ৪. সক্রিয় পাতা চিহ্ন | \`.active { background: #16a34a; }\` | ইউজার বর্তমানে কোন পেজে আছে বোঝায় |

## রেসপনসিভ টপ ন্যাভবার লাইভ দেখো

নিচের প্রিভিউতে ব্র্যান্ড নাম ও ন্যাভিগেশন লিংকসহ একটি পরিষ্কার টপ বার চালিয়ে দেখো এবং লিংকগুলোতে হোভার করো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; margin: 0; padding: 14px; background: #0f172a; color: #f8fafc; }
      .navbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 8px 14px;
      }
      .brand {
        font-weight: bold;
        color: #4ade80;
        text-decoration: none;
        font-size: 16px;
      }
      .nav-links {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        gap: 6px;
      }
      .nav-links a {
        display: block;
        padding: 7px 12px;
        color: #cbd5e1;
        text-decoration: none;
        border-radius: 6px;
        font-size: 14px;
      }
      .nav-links a:hover {
        background: #334155;
        color: #ffffff;
      }
      .nav-links a.active {
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <header class="navbar">
      <a class="brand" href="#top">DevSchool</a>
      <nav>
        <ul class="nav-links">
          <li><a class="active" href="#home">হোম</a></li>
          <li><a href="#css">CSS</a></li>
          <li><a href="#quiz">কুইজ</a></li>
        </ul>
      </nav>
    </header>
  </body>
</html>
\`\`\`

[[warn]]
প্যাডিং কখনো শুধু \`<li>\`-এ দিয়ে ভেতরের \`<a>\`-কে খালি রেখে দেবে না! তাতে লিংকের শুধু ছোট্ট লেখাটার ওপর ক্লিক করলে কাজ করবে, আশেপাশের বাটন জায়গায় ক্লিক করলে কাজ করবে না। **\`padding\` ও \`display: block;\` সবসময় \`<a>\` ট্যাগে দেবে।**
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `A **CSS Navigation Bar** starts as an accessible HTML \`<ul>\` list of \`<a>\` links and turns into a sleek header menu or vertical sidebar with just a handful of CSS rules. Resetting list bullets, laying links out with Flexbox, and highlighting the current \`.active\` page keeps navigation clean across desktop and mobile.

## 4 building blocks of every clean navbar

| Step | CSS rule | Why it matters |
| --- | --- | --- |
| 1. Strip list chrome | \`list-style: none; margin: 0; padding: 0;\` | Removes bullets and default left indentation |
| 2. Align row | \`display: flex; align-items: center; gap: 6px;\` | Keeps logo and links evenly spaced |
| 3. Expand click area | \`a { display: block; padding: 8px 14px; }\` | Makes the entire button clickable, not just text |
| 4. Mark active route | \`.active { background: #16a34a; }\` | Shows visitors which page they are viewing |

## Build and test a top navigation bar

Hover across the navigation pills below and inspect how \`.navbar\` separates the brand from \`.nav-links\`:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; margin: 0; padding: 14px; background: #0f172a; color: #f8fafc; }
      .navbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 8px 14px;
      }
      .brand {
        font-weight: bold;
        color: #4ade80;
        text-decoration: none;
        font-size: 16px;
      }
      .nav-links {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        gap: 6px;
      }
      .nav-links a {
        display: block;
        padding: 7px 12px;
        color: #cbd5e1;
        text-decoration: none;
        border-radius: 6px;
        font-size: 14px;
      }
      .nav-links a:hover {
        background: #334155;
        color: #ffffff;
      }
      .nav-links a.active {
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <header class="navbar">
      <a class="brand" href="#top">DevSchool</a>
      <nav>
        <ul class="nav-links">
          <li><a class="active" href="#home">Home</a></li>
          <li><a href="#css">CSS</a></li>
          <li><a href="#quiz">Quiz</a></li>
        </ul>
      </nav>
    </header>
  </body>
</html>
\`\`\`

[[warn]]
Never apply button padding only to \`<li>\` while leaving the nested \`<a>\` shrunk to its text width—visitors who click the padded edge will wonder why the link appears broken. Always set **\`display: block;\`** and **\`padding\` directly on \`<a>\`**.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ন্যাভবারে মেনু বাটনের পুরো এলাকা (শুধু অক্ষর নয়) ক্লিকেবল রাখতে `padding` ও `display: block;` কোথায় দেওয়া উচিত?',
        questionEn: 'Where should `display: block;` and `padding` go so the entire nav button—not just the word—is clickable?',
        explanationBn: '`<a>` ট্যাগে সরাসরি `display: block;` ও `padding` দিলে পুরো বাটন অঞ্চল লিংক হিসেবে কাজ করে।',
        explanationEn: 'Applying `display: block;` and `padding` directly on the `<a>` element expands the clickable hit target to the full button.',
        options: [
          { textBn: 'ভেতরের `<a>` ট্যাগে', textEn: 'Directly on the inner `<a>` element', isCorrect: true },
          { textBn: 'শুধুমাত্র `<ul>` ট্যাগে', textEn: 'Only on the outer `<ul>` list', isCorrect: false },
          { textBn: 'শুধু `<li>` ট্যাগে', textEn: 'Only on the parent `<li>` item', isCorrect: false },
          { textBn: '`<header>` ট্যাগে', textEn: 'On the `<header>` wrapper', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ন্যাভিগেশন `<ul>`-এর পাশের কালো বুলেট ডট ও বাম দিকের অতিরিক্ত ফাঁকা জায়গা সরাতে কী লিখবে?',
        questionEn: 'Which reset cleans default bullet dots and extra left spacing off a navigation `<ul>`?',
        explanationBn: '`list-style: none; margin: 0; padding: 0;` দিয়ে বুলেট ও ব্রাউজারের ডিফল্ট ইনডেন্ট একসাথে সরানো হয়।',
        explanationEn: '`list-style: none;` strips bullets while `margin: 0; padding: 0;` removes browser default indentation.',
        options: [
          { textBn: 'list-style: none; margin: 0; padding: 0;', textEn: 'list-style: none; margin: 0; padding: 0;', isCorrect: true },
          { textBn: 'text-decoration: none; float: left;', textEn: 'text-decoration: none; float: left;', isCorrect: false },
          { textBn: 'display: none; border: none;', textEn: 'display: none; border: none;', isCorrect: false },
          { textBn: 'overflow: hidden; outline: none;', textEn: 'overflow: hidden; outline: none;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 34. CSS Dropdowns
  // ────────────────────────────────────────────────────────────
  {
    slug: 'dropdowns',
    groupKey: 'css-advanced',
    sortOrder: 34,
    titleBn: 'CSS ড্রপডাউন (Dropdowns)',
    titleEn: 'CSS Dropdowns',
    contentBn: `**CSS ড্রপডাউন মেনু** ব্যবহার করে বাটন বা মেনু আইটেমের ওপর মাউস নিলে (\`:hover\`) একটি ভাসমান সাব-মেনু খুলে দেওয়া যায়—যাতে নিচের পেজের কনটেন্ট একচুলও নিচে না সরে। এর পেছনে তিনটি পরিচিত নিয়ম একসাথে কাজ করে: প্যারেন্টে \`position: relative\`, ড্রপডাউন প্যানেলে \`position: absolute; z-index: 20;\` এবং হোভারে \`display: block\`।

## ড্রপডাউনের ৩ অংশের গঠন

| অংশ | দায়িত্ব | মূল CSS |
| --- | --- | --- |
| \`.dropdown\` | প্যারেন্ট কন্টেইনার (অ্যাঙ্কর) | \`position: relative; display: inline-block;\` |
| \`.dropdown-menu\` | ভাসমান তালিকা (ডিফল্টে লুকানো) | \`display: none; position: absolute; z-index: 20;\` |
| \`.dropdown:hover .dropdown-menu\` | মাউস নিলে তালিকাটি ভাসিয়ে তোলে | \`display: block;\` |

## হোভার ড্রপডাউন মেনু পরীক্ষা করো

নিচের **"কোর্সসমূহ ▾"** বাটনে মাউস নিয়ে দেখো কীভাবে তালিকাটি নিচের প্যারাগ্রাফের ওপর ভেসে ওঠে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; min-height: 170px; }
      .dropdown {
        position: relative;
        display: inline-block;
      }
      .drop-btn {
        padding: 9px 14px;
        border: none;
        border-radius: 8px;
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
        cursor: pointer;
      }
      .dropdown-menu {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        z-index: 20;
        min-width: 170px;
        padding-top: 6px; /* বাটন থেকে মাউস নামার সময় যেন হোভার না হারায় */
      }
      .menu-card {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
      }
      .menu-card a {
        display: block;
        padding: 9px 12px;
        color: #e2e8f0;
        text-decoration: none;
        font-size: 14px;
      }
      .menu-card a:hover { background: #334155; color: #4ade80; }
      .dropdown:hover .dropdown-menu,
      .dropdown:focus-within .dropdown-menu {
        display: block;
      }
    </style>
  </head>
  <body>
    <div class="dropdown">
      <button class="drop-btn" type="button">কোর্সসমূহ ▾</button>
      <div class="dropdown-menu">
        <div class="menu-card">
          <a href="#html">HTML5 মাস্টারি</a>
          <a href="#css">CSS3 লেআউট</a>
          <a href="#js">JavaScript বেসিক</a>
        </div>
      </div>
    </div>
    <p style="margin-top:16px;color:#94a3b8;">ড্রপডাউন খুললে এই লেখা নিচে সরে না গিয়ে মেনু এর ওপর ভাসবে।</p>
  </body>
</html>
\`\`\`

[[tip]]
বাটন ও ড্রপডাউন মেনুর মাঝে \`margin-top: 8px;\` দিলে মাঝখানে ফাঁকা জায়গা তৈরি হয়—ফলে মাউস বাটন থেকে নিচে নামানোর মুহূর্তেই মেনু বন্ধ হয়ে যায়! তার বদলে ওপরে কোডের মতো \`.dropdown-menu\`-তে **\`padding-top: 6px;\`** ব্যবহার করো এবং **\`:focus-within\`** যুক্ত রাখো যেন কীবোর্ড ইউজাররাও মেনু খুলতে পারেন।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Dropdowns** let you reveal a floating submenu on \`:hover\` or \`:focus-within\` without shifting any page content underneath. Three familiar CSS ideas power the whole pattern: a \`position: relative;\` wrapper, a \`position: absolute; z-index: 20;\` menu panel, and toggling \`display: block;\` when active.

## The 3-part CSS dropdown architecture

| Selector | Role | Key properties |
| --- | --- | --- |
| \`.dropdown\` | Anchoring parent wrapper | \`position: relative; display: inline-block;\` |
| \`.dropdown-menu\` | Floating panel (hidden initially) | \`display: none; position: absolute; z-index: 20;\` |
| \`.dropdown:hover .dropdown-menu\` | Reveals panel cleanly over content | \`display: block;\` |

## Interactive hover & keyboard dropdown demo

Hover or focus the **"Courses ▾"** button below and notice the paragraph underneath never jumps down:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; min-height: 170px; }
      .dropdown {
        position: relative;
        display: inline-block;
      }
      .drop-btn {
        padding: 9px 14px;
        border: none;
        border-radius: 8px;
        background: #16a34a;
        color: #ffffff;
        font-weight: bold;
        cursor: pointer;
      }
      .dropdown-menu {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        z-index: 20;
        min-width: 170px;
        padding-top: 6px; /* Bridges hover gap cleanly */
      }
      .menu-card {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
      }
      .menu-card a {
        display: block;
        padding: 9px 12px;
        color: #e2e8f0;
        text-decoration: none;
        font-size: 14px;
      }
      .menu-card a:hover { background: #334155; color: #4ade80; }
      .dropdown:hover .dropdown-menu,
      .dropdown:focus-within .dropdown-menu {
        display: block;
      }
    </style>
  </head>
  <body>
    <div class="dropdown">
      <button class="drop-btn" type="button">Courses ▾</button>
      <div class="dropdown-menu">
        <div class="menu-card">
          <a href="#html">HTML5 Track</a>
          <a href="#css">CSS3 Layout</a>
          <a href="#js">JavaScript Basics</a>
        </div>
      </div>
    </div>
    <p style="margin-top:16px;color:#94a3b8;">Notice this text never shifts—the dropdown floats right on top.</p>
  </body>
</html>
\`\`\`

[[tip]]
Avoid separating the button and menu with empty \`margin-top: 8px;\`—moving your pointer across that dead zone drops \`:hover\` and slams the menu shut. Bridge the gap with **\`padding-top: 6px;\`** on the invisible outer wrapper, and include **\`:focus-within\`** so keyboard users can open the links too!
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ড্রপডাউন মেনু খুললে নিচের লেখাগুলোকে ধাক্কা না দিয়ে তাদের ওপরে ভেসে উঠতে `.dropdown-menu`-তে কী থাকতে হবে?',
        questionEn: 'Which positioning keeps `.dropdown-menu` floating over page copy instead of pushing content downward?',
        explanationBn: '`position: absolute;` ড্রপডাউনকে স্বাভাবিক ফ্লো থেকে বের করে প্যারেন্টের নিচে ভাসিয়ে রাখে।',
        explanationEn: '`position: absolute;` takes `.dropdown-menu` out of document flow so surrounding paragraphs stay put.',
        options: [
          { textBn: 'position: absolute;', textEn: 'position: absolute;', isCorrect: true },
          { textBn: 'position: static;', textEn: 'position: static;', isCorrect: false },
          { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          { textBn: 'float: right;', textEn: 'float: right;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'বাটন ও ড্রপডাউন তালিকার মাঝখানে `margin-top: 8px;` দিলে কী সমস্যা হতে পারে?',
        questionEn: 'What annoying usability bug occurs if you leave a `margin-top: 8px;` gap between the trigger button and `.dropdown-menu`?',
        explanationBn: 'ফাঁকা মার্জিনের ওপর মাউস যাওয়া মাত্র `:hover` ভেঙে যায় ও মেনু হুট করে বন্ধ হয়ে যেতে পারে; এর বদলে `padding-top` ব্যবহার করা নিরাপদ।',
        explanationEn: 'Crossing the empty margin breaks `:hover`, causing the menu to flicker or close before the pointer enters it.',
        options: [
          { textBn: 'ফাঁকা জায়গায় মাউস গেলেই `:hover` ভেঙে মেনু বন্ধ হয়ে যায়', textEn: 'Moving across the dead gap drops `:hover` and closes the menu', isCorrect: true },
          { textBn: 'ফন্টের রঙ অটোমেটিক লাল হয়ে যায়', textEn: 'Font colors switch to red', isCorrect: false },
          { textBn: 'পেজ রিলোড হয়ে যায়', textEn: 'It triggers a full page reload', isCorrect: false },
          { textBn: 'সব `<a>` লিংক `disabled` হয়ে যায়', textEn: 'All links inside become disabled', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 35. CSS Forms
  // ────────────────────────────────────────────────────────────
  {
    slug: 'forms',
    groupKey: 'css-advanced',
    sortOrder: 35,
    titleBn: 'CSS ফর্ম স্টাইলিং (Forms)',
    titleEn: 'CSS Forms',
    contentBn: `**CSS ফর্ম স্টাইলিং** ব্রাউজারের পুরনো ও ছোট ডিফল্ট \`<input>\`, \`<select>\` এবং \`<textarea>\`-কে আধুনিক, মোবাইল-বান্ধব ও ঝকঝকে ফর্মে বদলে দেয়। সামান্য \`width: 100%;\`, \`box-sizing: border-box;\`, আরামদায়ক \`padding\` এবং \`:focus\` হাইলাইট দিলেই যেকোনো লগইন বা কন্টাক্ট ফর্ম দারুণ প্রাণবন্ত দেখায়।

## ফর্ম স্টাইলিংয়ের সেরা ৫টি প্রোপার্টি

| প্রোপার্টি | আসল কাজ | কেন দরকার |
| --- | --- | --- |
| \`width: 100%; box-sizing: border-box;\` | পুরো প্রস্থ জুড়ে বসে, কার্ড ভেঙে বেরোয় না | মোবাইল ও ডেস্কটপ অ্যালাইনমেন্ট |
| \`padding: 10px 12px; font-size: 15px;\` | আঙুলে ট্যাপ করার যথেষ্ট জায়গা দেয় | ফর্ম পূরণ সহজ ও নির্ভুল করে |
| \`:focus\` বর্ডার ও গ্লো | বর্তমানে কোন ঘরে টাইপ হচ্ছে স্পষ্ট দেখায় | ব্যবহারকারী বান্ধব ও অ্যাক্সেসিবল |
| \`resize: vertical;\` (\`<textarea>\`) | ইউজার শুধু ওপর-নিচে বড় করতে পারবে | ডানে-বামে টেনে লেআউট ভাঙা আটকায় |
| \`accent-color: #22c55e;\` | চেকবক্স ও রেডিও বাটনের রঙ ব্র্যান্ড অনুযায়ী করে | ১ লাইনেই কাস্টম চেকবক্স! |

## আধুনিক কন্টাক্ট ফর্ম চালিয়ে দেখো

নিচের ফর্মের ইনপুট বক্সে টাইপ করো, চেকবক্সে টিক দাও এবং টেক্সট-এরিয়া টেনে দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .form-card {
        max-width: 360px;
        margin: 0 auto;
        padding: 16px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 12px;
      }
      label { display: block; margin-bottom: 5px; font-size: 13px; color: #cbd5e1; }
      input[type="text"], textarea {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 12px;
        margin-bottom: 12px;
        border-radius: 8px;
        border: 2px solid #334155;
        background: #0f172a;
        color: #f8fafc;
        outline: none;
      }
      input[type="text"]:focus, textarea:focus {
        border-color: #22c55e;
      }
      textarea { resize: vertical; min-height: 68px; }
      .check-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
        font-size: 14px;
      }
      input[type="checkbox"] { accent-color: #22c55e; width: 16px; height: 16px; }
      .submit-btn {
        width: 100%;
        padding: 10px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <form class="form-card" onsubmit="return false;">
      <label for="u-name">তোমার নাম</label>
      <input id="u-name" type="text" placeholder="যেমন: রাফি আহমেদ">

      <label for="u-msg">বার্তা</label>
      <textarea id="u-msg" placeholder="তোমার প্রশ্ন লেখো..."></textarea>

      <div class="check-row">
        <input id="agree" type="checkbox" checked>
        <span>সবুজ accent-color চেকবক্স</span>
      </div>
      <button class="submit-btn" type="submit">পাঠিয়ে দাও</button>
    </form>
  </body>
</html>
\`\`\`

[[warn]]
ইনপুটে \`width: 100%; padding: 10px;\` দিয়ে যদি \`box-sizing: border-box;\` না দাও, তবে বর্ডার ও প্যাডিং মিলে ইনপুট কার্ডের ডান পাশ ফুঁড়ে \`24px\` বাইরে বেরিয়ে যাবে! সব ফর্ম ইনপুটে \`box-sizing: border-box;\` অভ্যাসে পরিণত করো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Form Styling** upgrades tiny, inconsistent browser \`<input>\`, \`<select>\`, and \`<textarea>\` controls into clean, tap-friendly interfaces. Combining \`width: 100%\` with \`box-sizing: border-box\`, generous padding, crisp \`:focus\` borders, and \`accent-color\` instantly gives any form a polished feel.

## 5 essential CSS declarations for cleaner forms

| Declaration | What it solves | Why users love it |
| --- | --- | --- |
| \`width: 100%; box-sizing: border-box;\` | Stops inputs from poking past parent borders | Clean alignment across every screen |
| \`padding: 9px 12px;\` | Expands cramped text fields | Comfortable tapping on touchscreens |
| \`:focus { border-color: #22c55e; }\` | Shows which field is active right now | Essential usability & accessibility cue |
| \`textarea { resize: vertical; }\` | Allows taller typing without sideways drag | Prevents users breaking card widths |
| \`accent-color: #22c55e;\` | Recolors native checkboxes & radios in 1 line | Zero-hack brand consistency |

## Test a modern dark-mode form live

Type inside the input, resize the textarea vertically, and toggle the checkbox below:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .form-card {
        max-width: 360px;
        margin: 0 auto;
        padding: 16px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 12px;
      }
      label { display: block; margin-bottom: 5px; font-size: 13px; color: #cbd5e1; }
      input[type="text"], textarea {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 12px;
        margin-bottom: 12px;
        border-radius: 8px;
        border: 2px solid #334155;
        background: #0f172a;
        color: #f8fafc;
        outline: none;
      }
      input[type="text"]:focus, textarea:focus {
        border-color: #22c55e;
      }
      textarea { resize: vertical; min-height: 68px; }
      .check-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
        font-size: 14px;
      }
      input[type="checkbox"] { accent-color: #22c55e; width: 16px; height: 16px; }
      .submit-btn {
        width: 100%;
        padding: 10px;
        border: none;
        border-radius: 8px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <form class="form-card" onsubmit="return false;">
      <label for="u-name">Your Name</label>
      <input id="u-name" type="text" placeholder="e.g. Alex Rivera">

      <label for="u-msg">Message</label>
      <textarea id="u-msg" placeholder="Write your question..."></textarea>

      <div class="check-row">
        <input id="agree" type="checkbox" checked>
        <span>Styled with CSS accent-color</span>
      </div>
      <button class="submit-btn" type="submit">Send Message</button>
    </form>
  </body>
</html>
\`\`\`

[[warn]]
Adding \`width: 100%; padding: 10px;\` to an \`<input>\` without **\`box-sizing: border-box;\`** pushes its total width past \`100%\` so the right edge sticks outside its container card. Always lock form inputs with \`box-sizing: border-box;\`.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইনপুট বক্সে `width: 100%;` ও `padding` দেওয়ার পর ডান পাশ কার্ডের বাইরে বেরিয়ে যাওয়া আটকাতে কী লিখতে হবে?',
        questionEn: 'Which rule stops an `<input>` with `width: 100%;` and `padding` from sticking past the right edge of its form card?',
        explanationBn: '`box-sizing: border-box;` দিলে প্যাডিং ও বর্ডার ১০০% প্রস্থের ভেতরেই হিসাব হয়।',
        explanationEn: '`box-sizing: border-box;` keeps borders and padding tucked inside the declared `100%` width.',
        options: [
          { textBn: 'box-sizing: border-box;', textEn: 'box-sizing: border-box;', isCorrect: true },
          { textBn: 'overflow: visible;', textEn: 'overflow: visible;', isCorrect: false },
          { textBn: 'display: inline;', textEn: 'display: inline;', isCorrect: false },
          { textBn: 'float: left;', textEn: 'float: left;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'এক লাইনে ব্রাউজারের ডিফল্ট চেকবক্স বা রেডিও বাটনের নীল রঙ বদলে নিজের ব্র্যান্ড রঙ দিতে কোন CSS প্রোপার্টি ব্যবহার হয়?',
        questionEn: 'Which single CSS property recolors native `<input type="checkbox">` and radio controls without custom graphics?',
        explanationBn: '`accent-color` সরাসরি চেকবক্স, রেডিও এবং রেঞ্জ স্লাইডারের ব্র্যান্ড রঙ পরিবর্তন করে।',
        explanationEn: '`accent-color` updates the highlight tint of native checkboxes, radios, and range sliders in one line.',
        options: [
          { textBn: 'accent-color', textEn: 'accent-color', isCorrect: true },
          { textBn: 'checkbox-color', textEn: 'checkbox-color', isCorrect: false },
          { textBn: 'fill', textEn: 'fill', isCorrect: false },
          { textBn: 'list-style', textEn: 'list-style', isCorrect: false },
        ],
      },
    ],
  },
]
