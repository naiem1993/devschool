import type { CssChapterDef } from './types'

/**
 * CSS Batch 10 (Lessons 46–50):
 *   46. flexbox          — CSS Flexbox                  (css-responsive)
 *   47. responsive-intro — CSS RWD Viewport & Images    (css-responsive)
 *   48. grid-intro       — CSS Grid Intro               (css-grid)
 *   49. grid-container   — CSS Grid Container           (css-grid)
 *   50. grid-item        — CSS Grid Item                (css-grid)
 *
 * Voice, SEO, & formatting contract: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_10: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 46. CSS Flexbox
  // ────────────────────────────────────────────────────────────
  {
    slug: 'flexbox',
    groupKey: 'css-responsive',
    sortOrder: 46,
    titleBn: 'CSS ফ্লেক্সবক্স (Flexbox)',
    titleEn: 'CSS Flexbox',
    contentBn: `**CSS ফ্লেক্সবক্স (Flexbox)** হলো এক-মাত্রিক (1D) লেআউট সিস্টেম—অর্থাৎ একই সময়ে একটি সারি (\`row\`) অথবা একটি কলাম (\`column\`) বরাবর এলিমেন্টগুলোকে সমান দূরত্ব ও নিখুঁত অ্যালাইনমেন্টে সাজানোর সবচেয়ে সহজ উপায়। \`float\` বা জটিল \`margin\` হিসাব ছাড়াই ন্যাভবার, কার্ড-রো এবং বাটন গ্রুপ বানাতে Flexbox আজকের প্রতিটি প্রজেক্টে ব্যবহৃত হয়।

## সবচেয়ে দরকারি ৫টি Flexbox প্রোপার্টি

| প্রোপার্টি | কোথায় বসে | কাজ কী |
| --- | --- | --- |
| \`display: flex;\` | প্যারেন্ট কন্টেইনার | চাইল্ডগুলোকে ফ্লেক্স আইটেমে রূপ দেয় |
| \`flex-direction\` | প্যারেন্ট | \`row\` (পাশাপাশি) নাকি \`column\` (ওপর-নিচ) |
| \`justify-content\` | প্যারেন্ট | মূল অক্ষ বরাবর দূরত্ব (\`center\`, \`space-between\`) |
| \`align-items\` | প্যারেন্ট | আড়াআড়ি অক্ষে অ্যালাইন (\`center\`, \`stretch\`) |
| \`gap\` ও \`flex-wrap: wrap;\` | প্যারেন্ট | মাঝের ফাঁকা জায়গা ও ছোট স্ক্রিনে পরের লাইনে নামা |

## \`space-between\`, \`gap\` ও \`flex-wrap\` চালিয়ে দেখো

নিচের কোডে দেখো কীভাবে কার্ডগুলো জায়গা অনুযায়ী সমান প্রস্থ নিচ্ছে এবং \`gap: 10px;\` দিয়ে কোনো বাড়তি মার্জিন ছাড়াই ফাঁকা জায়গা পাচ্ছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 10px 14px;
        margin-bottom: 12px;
      }
      .pill {
        background: #16a34a;
        color: #ffffff;
        padding: 5px 12px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: bold;
      }
      .card-row {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .card {
        flex: 1 1 120px; /* বাড়তি জায়গা ভাগ নেয়, সরু হলে পরের লাইনে নামে */
        padding: 12px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="toolbar">
      <strong>Flexbox টুলবার</strong>
      <span class="pill">space-between</span>
    </div>
    <div class="card-row">
      <div class="card">কার্ড ১</div>
      <div class="card">কার্ড ২</div>
      <div class="card">কার্ড ৩</div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
\`flex-wrap: wrap;\` না দিলে ফোনের ছোট স্ক্রিনেও Flexbox সব কার্ডকে জোর করে এক লাইনে চেপে রাখে—ফলে লেখা ভেঙে যায় বা স্ক্রলবার চলে আসে! একাধিক কার্ডের সারিতে সবসময় **\`flex-wrap: wrap;\`** ও **\`gap\`** ব্যবহার করো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Flexbox** is a one-dimensional layout engine built for lining elements up cleanly along either a horizontal \`row\` or a vertical \`column\`. It handles navbars, toolbars, centered modals, and responsive card strips without \`float\` quirks or fragile negative margins.

## The 5 Flexbox properties you will use daily

| Property | Set on | Purpose |
| --- | --- | --- |
| \`display: flex;\` | Parent container | Turns direct children into flex items |
| \`flex-direction\` | Parent | Main axis direction: \`row\` or \`column\` |
| \`justify-content\` | Parent | Spacing along main axis (\`center\`, \`space-between\`) |
| \`align-items\` | Parent | Alignment along cross axis (\`center\`, \`stretch\`) |
| \`gap\` & \`flex-wrap: wrap;\` | Parent | Uniform gutters and automatic line wrapping |

## Test \`space-between\`, \`gap\`, and wrapping cards live

Watch how \`flex: 1 1 120px;\` lets every card share leftover room evenly while wrapping neatly on narrow panes:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 10px 14px;
        margin-bottom: 12px;
      }
      .pill {
        background: #16a34a;
        color: #ffffff;
        padding: 5px 12px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: bold;
      }
      .card-row {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .card {
        flex: 1 1 120px; /* Grows evenly, wraps below 120px */
        padding: 12px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="toolbar">
      <strong>Flexbox Toolbar</strong>
      <span class="pill">space-between</span>
    </div>
    <div class="card-row">
      <div class="card">Card 1</div>
      <div class="card">Card 2</div>
      <div class="card">Card 3</div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Leaving off **\`flex-wrap: wrap;\`** forces every card onto one rigid row even on tight mobile screens, squishing text or causing sideways overflow. Combine \`flex-wrap: wrap;\` with \`gap\` whenever items should reflow naturally.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ন্যাভবারে লোগোকে একদম বামে এবং মেনু লিংকগুলোকে একদম ডানে পাঠাতে Flexbox প্যারেন্টে কোন প্রোপার্টি ব্যবহার করবে?',
        questionEn: 'Which Flexbox property pushes a logo to the far left and nav links to the far right inside a horizontal header?',
        explanationBn: '`justify-content: space-between;` প্রথম আইটেমটিকে শুরুতে এবং শেষ আইটেমটিকে শেষে বসিয়ে বাকি ফাঁকা জায়গা মাঝখানে দেয়।',
        explanationEn: '`justify-content: space-between;` pins the first item to the start edge and the last item to the end edge.',
        options: [
          { textBn: 'justify-content: space-between;', textEn: 'justify-content: space-between;', isCorrect: true },
          { textBn: 'align-items: center;', textEn: 'align-items: center;', isCorrect: false },
          { textBn: 'flex-wrap: wrap;', textEn: 'flex-wrap: wrap;', isCorrect: false },
          { textBn: 'flex-direction: column;', textEn: 'flex-direction: column;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ছোট স্ক্রিনে জায়গা না থাকলে ফ্লেক্স আইটেমগুলোকে ভেঙে নিচের নতুন লাইনে নামিয়ে আনতে কোন নিয়মটি দরকার?',
        questionEn: 'Which Flexbox declaration allows items to wrap onto a new row instead of squishing inside a narrow container?',
        explanationBn: 'বাই ডিফল্ট `flex-wrap: nowrap;` থাকে; `flex-wrap: wrap;` দিলে জায়গা কম পড়লেই আইটেম পরের লাইনে নেমে আসে।',
        explanationEn: 'Flexbox defaults to `nowrap`; setting `flex-wrap: wrap;` lets overflow items drop cleanly onto the next line.',
        options: [
          { textBn: 'flex-wrap: wrap;', textEn: 'flex-wrap: wrap;', isCorrect: true },
          { textBn: 'justify-content: wrap;', textEn: 'justify-content: wrap;', isCorrect: false },
          { textBn: 'align-content: break;', textEn: 'align-content: break;', isCorrect: false },
          { textBn: 'overflow: wrap;', textEn: 'overflow: wrap;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 47. CSS RWD Viewport & Images
  // ────────────────────────────────────────────────────────────
  {
    slug: 'responsive-intro',
    groupKey: 'css-responsive',
    sortOrder: 47,
    titleBn: 'CSS রেসপনসিভ ভিউপোর্ট ও ইমেজ (RWD)',
    titleEn: 'CSS RWD Viewport & Images',
    contentBn: `**রেসপনসিভ ওয়েব ডিজাইন (RWD)**-এর দুটি মূল স্তম্ভ হলো সঠিক **Viewport মেটা ট্যাগ** এবং নমনীয় **Responsive Images**। বড় রেজোলিউশনের একটি ছবিকে যদি \`max-width: 100%; height: auto;\` না দেওয়া হয়, তবে সেটি ছোট ফোনের স্ক্রিন ফুঁড়ে ডানে-বামে বিশাল স্ক্রলবার তৈরি করে ফেলে।

## রেসপনসিভ ইমেজ ও ভিডিওর ৩টি সোনার নিয়ম

| উপাদান | দরকারি CSS নিয়ম | কেন জরুরি |
| --- | --- | --- |
| **সাধারণ \`<img>\`** | \`max-width: 100%; height: auto; display: block;\` | ছবির অনুপাত ঠিক রাখে ও স্ক্রিনের বাইরে যায় না |
| **নির্দিষ্ট মাপের কার্ড ছবি** | \`width: 100%; height: 180px; object-fit: cover;\` | ছবি চ্যাপ্টা/লম্বা না হয়ে সুন্দর ক্রপ হয় |
| **থাম্বনেইল বা ভিডিও ফ্রেম** | \`aspect-ratio: 16 / 9; width: 100%;\` | লোডের আগে থেকেই জায়গা ধরে রাখে (CLS কমায়) |

## \`object-fit: cover\` ও \`aspect-ratio\` পরীক্ষা করো

নিচের প্রিভিউতে কোনো বাহ্যিক ছবি ছাড়াই একটি inline SVG ব্যানারকে \`aspect-ratio: 16 / 9;\` ও \`object-fit: cover;\` দিয়ে রেসপনসিভ কার্ডে বসিয়ে দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .media-card {
        max-width: 340px;
        margin: 0 auto;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 12px;
        overflow: hidden;
      }
      .banner {
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        display: block;
      }
      .body { padding: 12px 14px; }
      .body p { margin: 6px 0 0; font-size: 14px; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <article class="media-card">
      <img
        class="banner"
        alt="রেসপনসিভ ব্যানার ডেমো"
        src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%2316a34a'/%3E%3Cstop offset='100%25' stop-color='%230284c7'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='450' fill='url(%23g)'/%3E%3Ctext x='50%25' y='52%25' text-anchor='middle' fill='white' font-family='sans-serif' font-size='44' font-weight='bold'%3E16:9 Responsive Image%3C/text%3E%3C/svg%3E"
      >
      <div class="body">
        <strong>SEO ও মোবাইল-বান্ধব কার্ড</strong>
        <p>aspect-ratio ও object-fit থাকায় ছবি লোডের সময় পেজ লাফাবে না!</p>
      </div>
    </article>
  </body>
</html>
\`\`\`

[[tip]]
ছবির ওপর শুধু \`width: 100%;\` আর স্থির \`height: 200px;\` দিয়ে \`object-fit: cover;\` বাদ দিলে ছবি অদ্ভুতভাবে চ্যাপ্টা বা লম্বা হয়ে যাবে! সবসময় **\`object-fit: cover;\`** যোগ করো—আর SEO ও অ্যাক্সেসিবিলিটির জন্য \`<img>\`-এ পরিষ্কার \`alt="..."\` লিখতে ভুলো না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**Responsive Web Design (RWD)** starts with two non-negotiable habits: setting the HTML **viewport meta tag** and making images and video frames scale fluidly without distorting or overflowing small screens. Together, \`max-width: 100%\`, \`object-fit: cover\`, and \`aspect-ratio\` keep media razor-sharp and prevent layout shifts.

## 3 golden CSS rules for responsive media

| Media type | Recommended CSS | Problem it prevents |
| --- | --- | --- |
| **Standard \`<img>\`** | \`max-width: 100%; height: auto; display: block;\` | Stops wide photos from causing horizontal scrollbars |
| **Fixed-height card cover** | \`width: 100%; height: 180px; object-fit: cover;\` | Crops nicely instead of squishing or stretching |
| **Video & thumbnail slots** | \`aspect-ratio: 16 / 9; width: 100%;\` | Reserves exact height before load (prevents CLS jumps) |

## Test \`aspect-ratio: 16 / 9\` and \`object-fit: cover\` live

Notice how the embedded SVG banner fills the rounded card edge-to-edge with zero distortion:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .media-card {
        max-width: 340px;
        margin: 0 auto;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 12px;
        overflow: hidden;
      }
      .banner {
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        display: block;
      }
      .body { padding: 12px 14px; }
      .body p { margin: 6px 0 0; font-size: 14px; color: #cbd5e1; }
    </style>
  </head>
  <body>
    <article class="media-card">
      <img
        class="banner"
        alt="Responsive 16 by 9 banner preview"
        src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%2316a34a'/%3E%3Cstop offset='100%25' stop-color='%230284c7'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='450' fill='url(%23g)'/%3E%3Ctext x='50%25' y='52%25' text-anchor='middle' fill='white' font-family='sans-serif' font-size='44' font-weight='bold'%3E16:9 Responsive Image%3C/text%3E%3C/svg%3E"
      >
      <div class="body">
        <strong>Zero Layout Shift Card</strong>
        <p>aspect-ratio locks space early while object-fit prevents stretching.</p>
      </div>
    </article>
  </body>
</html>
\`\`\`

[[tip]]
Setting both \`width: 100%;\` and a fixed \`height: 200px;\` on an \`<img>\` distorts faces and logos unless you add **\`object-fit: cover;\`**. Also remember descriptive \`alt\` text on every content image for screen readers and search engines.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কার্ডে ছবির `width: 100%; height: 180px;` দিলে ছবি যেন চ্যাপ্টা বা লম্বা না হয়ে সুন্দরভাবে ফ্রেম জুড়ে বসে—কোন প্রোপার্টি যোগ করবে?',
        questionEn: 'Which CSS property stops a fixed-height card image (`width: 100%; height: 180px;`) from stretching or squishing?',
        explanationBn: '`object-fit: cover;` ছবির মূল অনুপাত ধরে রেখে অতিরিক্ত প্রান্ত কেটে ফ্রেমটি পুরোপুরি পূরণ করে।',
        explanationEn: '`object-fit: cover;` keeps the image’s natural aspect ratio and crops edges cleanly to fill the box.',
        options: [
          { textBn: 'object-fit: cover;', textEn: 'object-fit: cover;', isCorrect: true },
          { textBn: 'background-size: stretch;', textEn: 'background-size: stretch;', isCorrect: false },
          { textBn: 'image-fit: fill;', textEn: 'image-fit: fill;', isCorrect: false },
          { textBn: 'overflow: auto;', textEn: 'overflow: auto;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ছবি লোড হওয়ার আগেই নির্ধারিত ১৬:৯ অনুপাতের জায়গা ধরে রেখে পেজ লাফানো (Layout Shift) আটকায় কোন প্রোপার্টি?',
        questionEn: 'Which modern CSS property reserves an exact 16:9 slot before media finishes loading, preventing layout shift?',
        explanationBn: '`aspect-ratio: 16 / 9;` ব্রাউজারকে ছবি লোড হওয়ার আগেই প্রস্থের সাপেক্ষে সঠিক উচ্চতা হিসাব করে রাখতে সাহায্য করে।',
        explanationEn: '`aspect-ratio: 16 / 9;` lets the browser reserve the exact box height during initial layout.',
        options: [
          { textBn: 'aspect-ratio: 16 / 9;', textEn: 'aspect-ratio: 16 / 9;', isCorrect: true },
          { textBn: 'ratio: 16x9;', textEn: 'ratio: 16x9;', isCorrect: false },
          { textBn: 'height: auto-16;', textEn: 'height: auto-16;', isCorrect: false },
          { textBn: 'max-height: 16%;', textEn: 'max-height: 16%;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 48. CSS Grid Intro
  // ────────────────────────────────────────────────────────────
  {
    slug: 'grid-intro',
    groupKey: 'css-grid',
    sortOrder: 48,
    titleBn: 'CSS গ্রিড পরিচিতি (Grid Intro)',
    titleEn: 'CSS Grid Intro',
    contentBn: `**CSS গ্রিড (Grid)** হলো দুই-মাত্রিক (2D) লেআউট সিস্টেম—যার মাধ্যমে একই সাথে **সারি (Rows)** এবং **কলাম (Columns)** নিখুঁতভাবে সাজানো যায়। পুরো পেজের ড্যাশবোর্ড কাঠামো, ফটো গ্যালারি বা প্রোডাক্ট কার্ড গ্রিড তৈরি করতে Flexbox-এর চেয়ে CSS Grid অনেক বেশি শক্তিশালী এবং কম কোডেই কাজ করে!

## Flexbox নাকি CSS Grid—কখন কোনটা?

| বিষয় | Flexbox (1D) | CSS Grid (2D) |
| --- | --- | --- |
| দিক (Dimension) | এক সময়ে শুধু সারি **অথবা** কলাম | একই সাথে সারি **এবং** কলাম দুটোই |
| সেরা ব্যবহার | ন্যাভবার, বাটন গ্রুপ, ব্যাজ সারি | পুরো পেজ লেআউট, ড্যাশবোর্ড, কার্ড গ্যালারি |
| ফাঁকা জায়গা নিয়ন্ত্রণ | কনটেন্টের আকার বুঝে বসে | \`fr\` ইউনিট দিয়ে নিখুঁত ট্র্যাক ভাগ |

## \`display: grid;\` ও \`fr\` ইউনিট চালিয়ে দেখো

\`1fr\` মানে হলো "অবশিষ্ট ফাঁকা জায়গার ১ ভাগ"। নিচের উদাহরণে \`1fr 1fr 1fr\` তিনটি সমান কলাম তৈরি করেছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .grid-box {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 10px;
      }
      .cell {
        padding: 16px 8px;
        text-align: center;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="grid-box">
      <div class="cell">১</div>
      <div class="cell">২</div>
      <div class="cell">৩</div>
      <div class="cell">৪</div>
      <div class="cell">৫</div>
      <div class="cell">৬</div>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
একই প্রস্থের কলাম \`1fr 1fr 1fr\` না লিখে শর্টহ্যান্ডে **\`repeat(3, 1fr)\`** লেখো! এতে ৩টির জায়গায় ১২টি কলাম হলেও কোড পরিষ্কার ও পড়তে সহজ থাকে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Grid** is a two-dimensional (2D) layout system that lets you control both **rows and columns simultaneously**. While Flexbox excels at single-axis bars and alignment, CSS Grid makes full-page layouts, dashboards, and multi-column card galleries effortless in just a few lines.

## Flexbox vs CSS Grid at a glance

| Aspect | Flexbox (1D) | CSS Grid (2D) |
| --- | --- | --- |
| Axes controlled | Row **or** column | Rows **and** columns together |
| Ideal use cases | Navbars, toolbars, pill rows | Page skeletons, galleries, dashboards |
| Sizing unit | Content-driven growth | Explicit tracks with \`fr\` fractions |

## Your first CSS Grid with \`fr\` tracks

One \`fr\` equals one equal share of leftover space—try swapping \`1fr 1fr 1fr\` to \`1fr 2fr 1fr\` below and click **Run**:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .grid-box {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 10px;
      }
      .cell {
        padding: 16px 8px;
        text-align: center;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="grid-box">
      <div class="cell">1</div>
      <div class="cell">2</div>
      <div class="cell">3</div>
      <div class="cell">4</div>
      <div class="cell">5</div>
      <div class="cell">6</div>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
Instead of typing \`1fr 1fr 1fr\`, shorten repeated tracks with **\`repeat(3, 1fr)\`**—clean, readable, and easy to adjust across media queries.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'CSS Grid-এ `grid-template-columns: 1fr 2fr;` লিখলে প্রথম ও দ্বিতীয় কলামের প্রস্থের অনুপাত কেমন হবে?',
        questionEn: 'What column width ratio does `grid-template-columns: 1fr 2fr;` create?',
        explanationBn: 'মোট `1 + 2 = 3` ভাগ জায়গার মধ্যে প্রথম কলাম ১ ভাগ (~৩৩%) এবং দ্বিতীয় কলাম তার দ্বিগুণ (~৬৭%) জায়গা পাবে।',
        explanationEn: 'Out of 3 total fractional units, column 1 takes 1/3 (~33%) and column 2 takes 2/3 (~67%).',
        options: [
          { textBn: 'দ্বিতীয় কলামটি প্রথম কলামের দ্বিগুণ চওড়া হবে', textEn: 'The second column is twice as wide as the first', isCorrect: true },
          { textBn: 'দুটো কলাম একদম সমান হবে', textEn: 'Both columns have equal width', isCorrect: false },
          { textBn: 'প্রথম কলাম `1px` ও দ্বিতীয়টি `2px` হবে', textEn: '`1px` and `2px` respectively', isCorrect: false },
          { textBn: 'কলামগুলো ওপর-নিচে বসবে', textEn: 'Items stack into rows instead', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই সাথে সারি (rows) ও কলাম (columns)—দুই মাত্রায় ড্যাশবোর্ড বা কার্ড গ্যালারি সাজাতে কোন CSS লেআউট সবচেয়ে উপযোগী?',
        questionEn: 'Which CSS layout system is purpose-built for controlling rows and columns together in 2D?',
        explanationBn: 'CSS Grid দুই-মাত্রিক (2D) সিস্টেম হওয়ায় একই সাথে সারি ও কলাম সহজে নিয়ন্ত্রণ করে।',
        explanationEn: 'CSS Grid is specifically designed for two-dimensional row-and-column layouts.',
        options: [
          { textBn: 'CSS Grid (`display: grid;`)', textEn: 'CSS Grid (`display: grid;`)', isCorrect: true },
          { textBn: 'CSS Float (`float: left;`)', textEn: 'CSS Float (`float: left;`)', isCorrect: false },
          { textBn: 'CSS Inline (`display: inline;`)', textEn: 'CSS Inline (`display: inline;`)', isCorrect: false },
          { textBn: 'CSS Table-cell', textEn: 'CSS Table-cell', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 49. CSS Grid Container
  // ────────────────────────────────────────────────────────────
  {
    slug: 'grid-container',
    groupKey: 'css-grid',
    sortOrder: 49,
    titleBn: 'CSS গ্রিড কন্টেইনার (Grid Container)',
    titleEn: 'CSS Grid Container',
    contentBn: `**CSS গ্রিড কন্টেইনার** (যে প্যারেন্টে \`display: grid;\` থাকে) ঠিক করে দেয় ভেতরে কয়টি কলাম ও সারি থাকবে, তাদের মাঝে \`gap\` কতটুকু হবে এবং কোনো মিডিয়া কুয়েরি ছাড়াই স্ক্রিন অনুযায়ী কলাম কীভাবে বাড়বে বা কমবে।

## গ্রিড কন্টেইনারের সবচেয়ে কাজের প্রোপার্টি

| প্রোপার্টি | কাজ | জনপ্রিয় উদাহরণ |
| --- | --- | --- |
| \`grid-template-columns\` | কলামের সংখ্যা ও মাপ | \`repeat(3, 1fr)\` বা \`220px 1fr\` |
| \`grid-template-rows\` | সারির উচ্চতা | \`auto 1fr auto\` |
| \`gap\` (\`row-gap\`, \`column-gap\`) | সারি ও কলামের মাঝের ফাঁকা জায়গা | \`gap: 14px;\` |
| \`place-items\` | সব আইটেমকে ঘরের ভেতর অ্যালাইন | \`place-items: center;\` |

## মিডিয়া কুয়েরি ছাড়াই অটো-রেসপনসিভ গ্রিড!

আধুনিক CSS-এর সবচেয়ে জনপ্রিয় ১ লাইনের গ্রিড সূত্র:
\`grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\`

নিচের উদাহরণে দেখো প্রতিটি কার্ড অন্তত \`140px\` জায়গা নেয়, আর জায়গা বেশি থাকলে সমানভাবে ছড়িয়ে পড়ে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .auto-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 10px;
      }
      .tile {
        padding: 16px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #22c55e;
        text-align: center;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="auto-grid">
      <div class="tile">কার্ড ১</div>
      <div class="tile">কার্ড ২</div>
      <div class="tile">কার্ড ৩</div>
      <div class="tile">কার্ড ৪</div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
\`minmax(360px, 1fr)\` লিখলে ৩২০px-এর ছোট ফোনে গ্রিড ফ্রেম ভেঙে বেরিয়ে যেতে পারে! মোবাইল-সেফ রাখতে সবসময় **\`minmax(min(280px, 100%), 1fr)\`** অথবা ছোট মান (যেমন \`160px–220px\`) ব্যবহার করো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `The **CSS Grid Container** (\`display: grid;\`) defines the track blueprint for all direct children—controlling column counts, row heights, uniform gutters via \`gap\`, and even responsive wrapping without writing a single media query.

## Key Grid container properties

| Property | Role | Go-to snippet |
| --- | --- | --- |
| \`grid-template-columns\` | Declares column tracks | \`repeat(3, 1fr)\` or \`220px 1fr\` |
| \`grid-template-rows\` | Declares row tracks | \`auto 1fr auto\` |
| \`gap\` | Uniform row & column spacing | \`gap: 14px;\` |
| \`place-items\` | Aligns items inside their cells | \`place-items: center;\` |

## Media-query-free responsive grid in one line

Run this powerhouse pattern—cards stay at least \`140px\` wide and expand smoothly to fill leftover room:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .auto-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 10px;
      }
      .tile {
        padding: 16px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #22c55e;
        text-align: center;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="auto-grid">
      <div class="tile">Card 1</div>
      <div class="tile">Card 2</div>
      <div class="tile">Card 3</div>
      <div class="tile">Card 4</div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Writing \`minmax(360px, 1fr)\` causes horizontal overflow on \`320px\` phones because cards cannot shrink below \`360px\`. Make large minimums mobile-proof with **\`minmax(min(280px, 100%), 1fr)\`**.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `@media` কুয়েরি ছাড়াই স্ক্রিন অনুযায়ী অটোমেটিক কলাম বাড়ানো-কমানোর জন্য কোন `grid-template-columns` প্যাটার্ন সবচেয়ে জনপ্রিয়?',
        questionEn: 'Which `grid-template-columns` formula builds a responsive card grid automatically without media queries?',
        explanationBn: '`repeat(auto-fit, minmax(180px, 1fr))` প্রতিটি কার্ডের ন্যূনতম প্রস্থ রেখে জায়গা অনুযায়ী কলামের সংখ্যা নিজেই ঠিক করে।',
        explanationEn: '`repeat(auto-fit, minmax(180px, 1fr))` automatically wraps and stretches tracks to fit the container width.',
        options: [
          { textBn: '`repeat(auto-fit, minmax(180px, 1fr))`', textEn: '`repeat(auto-fit, minmax(180px, 1fr))`', isCorrect: true },
          { textBn: '`repeat(fixed, 180px)`', textEn: '`repeat(fixed, 180px)`', isCorrect: false },
          { textBn: '`auto-grid(3, 1fr)`', textEn: '`auto-grid(3, 1fr)`', isCorrect: false },
          { textBn: '`1fr 1fr 1fr auto`', textEn: '`1fr 1fr 1fr auto`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি গ্রিডের সারিগুলোর মাঝে `12px` এবং কলামগুলোর মাঝে `20px` গ্যাপ দিতে সংক্ষিপ্তভাবে কী লিখবে?',
        questionEn: 'Which shorthand sets a `12px` gap between rows and a `20px` gap between columns in CSS Grid?',
        explanationBn: 'দুই মানের `gap: [row-gap] [column-gap];` ক্রমে কাজ করে—তাই `gap: 12px 20px;` সঠিক।',
        explanationEn: 'Two-value `gap` follows `row-gap column-gap`, so `gap: 12px 20px;` sets rows to `12px` and columns to `20px`.',
        options: [
          { textBn: '`gap: 12px 20px;`', textEn: '`gap: 12px 20px;`', isCorrect: true },
          { textBn: '`gap: 20px 12px;`', textEn: '`gap: 20px 12px;`', isCorrect: false },
          { textBn: '`grid-space: 12px 20px;`', textEn: '`grid-space: 12px 20px;`', isCorrect: false },
          { textBn: '`margin-gap: 12px 20px;`', textEn: '`margin-gap: 12px 20px;`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 50. CSS Grid Item
  // ────────────────────────────────────────────────────────────
  {
    slug: 'grid-item',
    groupKey: 'css-grid',
    sortOrder: 50,
    titleBn: 'CSS গ্রিড আইটেম (Grid Item)',
    titleEn: 'CSS Grid Item',
    contentBn: `**CSS গ্রিড আইটেম** প্রোপার্টিগুলোর সাহায্যে একটি নির্দিষ্ট কার্ড বা ব্যানারকে একাধিক কলাম জুড়ে ছড়িয়ে দেওয়া (\`grid-column: span 2;\`) কিংবা একাধিক সারি জুড়ে লম্বা করা (\`grid-row: span 2;\`) যায়। বেন্টো-বক্স (Bento Grid) ড্যাশবোর্ড বা ফিচার্ড আর্টিকেল কার্ড বানানো যায় এভাবে মাত্র দুই লাইন CSS-এ!

## গ্রিড আইটেমের প্রধান ৩টি শর্টহ্যান্ড

| প্রোপার্টি | কাজ | সহজ উদাহরণ |
| --- | --- | --- |
| \`grid-column: span 2;\` | পাশাপাশি ২টি কলাম দখল করে | পুরো প্রস্থের হিরো বা হেডার কার্ড |
| \`grid-row: span 2;\` | ওপর-নিচে ২টি সারি জুড়ে লম্বা হয় | সাইডবার বা ফিচার প্যানেল |
| \`grid-column: 1 / -1;\` | শুরু থেকে একদম শেষ কলাম পর্যন্ত জুড়ে বসে | যেকোনো কলাম সংখ্যার ফুল-উইডথ ব্যানার! |

## বেন্টো-স্টাইল ফিচার গ্রিড চালিয়ে দেখো

নিচের ৩-কলাম গ্রিডে দেখো \`.hero\` কীভাবে ২ কলাম জুড়ে বসেছে আর \`.tall\` কার্ডটি ২ সারি লম্বা হয়ে পুরো লেআউটটিকে আধুনিক বেন্টো গ্রিডে রূপ দিয়েছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bento {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .box {
        padding: 16px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        font-weight: bold;
      }
      .hero {
        grid-column: span 2;
        background: #065f46;
        border-color: #22c55e;
      }
      .tall {
        grid-row: span 2;
        background: #0c4a6e;
        border-color: #38bdf8;
      }
      .full {
        grid-column: 1 / -1;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="bento">
      <div class="box hero">ফিচার্ড ব্যানার (span 2 col)</div>
      <div class="box tall">লম্বা সাইড কার্ড (span 2 row)</div>
      <div class="box">কার্ড A</div>
      <div class="box">কার্ড B</div>
      <div class="box full">ফুটার বার (1 / -1 = শুরু থেকে শেষ)</div>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
কোনো আইটেমকে পুরো সারি জুড়ে বসাতে কলাম গুনে \`1 / 4\` না লিখে সবসময় **\`grid-column: 1 / -1;\`** লেখো! \`-1\` মানে হলো "একদম শেষ গ্রিড লাইন"—তাই পরে কলাম ৩ থেকে বাড়িয়ে ৪ বা ৬ করলেও ফুটার কখনো ভেঙে যাবে না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Grid Item** properties let individual cards break out of a single cell—spanning across two columns (\`grid-column: span 2;\`), stretching down two rows (\`grid-row: span 2;\`), or running edge-to-edge (\`grid-column: 1 / -1;\`). That is the exact trick behind modern bento-box dashboards.

## 3 essential Grid item shortcuts

| Declaration | Effect | Common UI slot |
| --- | --- | --- |
| \`grid-column: span 2;\` | Spans across 2 adjacent columns | Featured wide card |
| \`grid-row: span 2;\` | Stretches vertically across 2 rows | Tall sidebar panel |
| \`grid-column: 1 / -1;\` | Stretches from first to final column line | Full-width footer or divider bar |

## Build a bento-style dashboard grid live

Inspect how \`.hero\`, \`.tall\`, and \`.full\` arrange themselves automatically inside a 3-column grid:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bento {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .box {
        padding: 16px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        font-weight: bold;
      }
      .hero {
        grid-column: span 2;
        background: #065f46;
        border-color: #22c55e;
      }
      .tall {
        grid-row: span 2;
        background: #0c4a6e;
        border-color: #38bdf8;
      }
      .full {
        grid-column: 1 / -1;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="bento">
      <div class="box hero">Featured Banner (span 2 col)</div>
      <div class="box tall">Tall Side Card (span 2 row)</div>
      <div class="box">Tile A</div>
      <div class="box">Tile B</div>
      <div class="box full">Full-Width Footer (1 / -1)</div>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
Prefer **\`grid-column: 1 / -1;\`** over hardcoded numbers like \`1 / 4\` for full-width headers and footers. \`-1\` always resolves to the final explicit column line, even if you later change from 3 columns to 5!
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কলাম সংখ্যা ৩ হোক বা ৬—যেকোনো Explicit গ্রিডে একটি ফুটার কার্ডকে শুরু থেকে একদম শেষ পর্যন্ত ছড়িয়ে দিতে কোন কোড সবচেয়ে নির্ভরযোগ্য?',
        questionEn: 'Which rule stretches a footer card across every column of an explicit grid regardless of column count?',
        explanationBn: '`grid-column: 1 / -1;` প্রথম লাইন (`1`) থেকে শুরু করে একদম শেষ লাইন (`-1`) পর্যন্ত পুরো প্রস্থ দখল করে।',
        explanationEn: '`-1` always targets the last explicit grid line, so `grid-column: 1 / -1;` spans the entire row.',
        options: [
          { textBn: 'grid-column: 1 / -1;', textEn: 'grid-column: 1 / -1;', isCorrect: true },
          { textBn: 'grid-column: span 100%;', textEn: 'grid-column: span 100%;', isCorrect: false },
          { textBn: 'grid-row: 1 / -1;', textEn: 'grid-row: 1 / -1;', isCorrect: false },
          { textBn: 'grid-span: full;', textEn: 'grid-span: full;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি কার্ডকে পাশাপাশি অবস্থিত ২টি কলাম জুড়ে চওড়া করতে কী লিখবে?',
        questionEn: 'How do you make a featured grid item occupy 2 adjacent columns horizontally?',
        explanationBn: '`grid-column: span 2;` দিলে আইটেমটি নিজের জায়গা থেকে পরপর ২টি কলাম জুড়ে বসে।',
        explanationEn: '`grid-column: span 2;` extends an item horizontally across two column tracks.',
        options: [
          { textBn: 'grid-column: span 2;', textEn: 'grid-column: span 2;', isCorrect: true },
          { textBn: 'grid-row: span 2;', textEn: 'grid-row: span 2;', isCorrect: false },
          { textBn: 'colspan: 2;', textEn: 'colspan: 2;', isCorrect: false },
          { textBn: 'flex-grow: 2;', textEn: 'flex-grow: 2;', isCorrect: false },
        ],
      },
    ],
  },
]
