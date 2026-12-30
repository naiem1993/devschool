import type { CssChapterDef } from './types'

/**
 * CSS Batch 3 (Lessons 11–15):
 *   11. padding      — CSS Padding
 *   12. height-width — CSS Height/Width
 *   13. box-model    — CSS Box Model
 *   14. outline      — CSS Outline
 *   15. text         — CSS Text
 *
 * Voice & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_03: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 11. CSS Padding
  // ────────────────────────────────────────────────────────────
  {
    slug: 'padding',
    groupKey: 'css-tutorial',
    sortOrder: 11,
    titleBn: 'CSS প্যাডিং (Padding)',
    titleEn: 'CSS Padding',
    contentBn: `**CSS প্যাডিং** হলো কোনো এলিমেন্টের কনটেন্ট (লেখা বা ছবি) আর তার চারপাশের বর্ডারের **ভেতরের** ফাঁকা জায়গা। একটা উপহারের বক্সের ভেতর ফোম বা কাগজ দিয়ে যেমন জিনিসটাকে দেয়াল থেকে নিরাপদ দূরত্বে রাখা হয়, প্যাডিং ঠিক সেই কাজটাই করে—তা না হলে বাটন বা কার্ডের লেখা একদম বর্ডারের গায়ে ধাক্কা খেয়ে অস্বস্তিকর দেখায়।

মনে রাখার সহজ সূত্র: বর্ডারের **ভেতরের** গ্যাপ হলো **\`padding\`**, আর বর্ডারের **বাইরের** গ্যাপ হলো **\`margin\`**।

## ঘড়ির কাঁটার শর্টহ্যান্ড নিয়ম

মার্জিনের মতো প্যাডিং-ও **উপর → ডান → নিচ → বাম** ক্রমে কাজ করে:

| শর্টহ্যান্ড | কোন পাশে কত প্যাডিং |
| --- | --- |
| \`padding: 16px;\` | চারপাশেই \`16px\` |
| \`padding: 10px 22px;\` | উপর-নিচে \`10px\`, ডানে-বামে \`22px\` (বাটনের জন্য সেরা!) |
| \`padding: 8px 16px 20px 12px;\` | উপর \`8\`, ডান \`16\`, নিচ \`20\`, বাম \`12\` |

## প্যাডিং দিলে বাটন আর কার্ড কেমন বদলে যায়?

নিচের দুটি বাটন আর দুটি কার্ড দেখো—HTML লেখা একদম একই, শুধু \`padding\` থাকায় দ্বিতীয় বাটন আর কার্ডটি মুহূর্তেই পরিচ্ছন্ন ও আরামদায়ক হয়ে উঠেছে। মান বদলে **Run** চেপে পরীক্ষা করো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .btn-tight {
        background: #22c55e;
        color: #052e16;
        border: none;
        padding: 0;
        margin-right: 10px;
      }
      .btn-clean {
        background: #22c55e;
        color: #052e16;
        border: none;
        padding: 10px 22px;
        border-radius: 8px;
        font-weight: bold;
      }
      .card {
        margin-top: 16px;
        padding: 18px 20px;
        background: #0f172a;
        color: #f8fafc;
        border-radius: 12px;
        border-left: 4px solid #22c55e;
      }
    </style>
  </head>
  <body>
    <button class="btn-tight" type="button">প্যাডিং ছাড়া</button>
    <button class="btn-clean" type="button">প্যাডিং সহ বাটন</button>

    <div class="card">
      <strong>আরামদায়ক স্পেসিং:</strong> লেখা বর্ডারের গায়ে লেগে না থাকায় সহজে পড়া যাচ্ছে।
    </div>
  </body>
</html>
\`\`\`

[[warn]]
ডিফল্ট অবস্থায় তুমি যদি কোনো \`<div>\`-কে \`width: 300px;\` আর সাথে \`padding: 20px;\` দাও, তবে বক্সটা আসলে \`300 + 20 + 20 = 340px\` চওড়া হয়ে যায়! তাই বক্সের মাপ ঠিক রাখতে সাথে **\`box-sizing: border-box;\`** ব্যবহার করা সবচেয়ে বুদ্ধিমানের কাজ।
[[/warn]]

[[note]]
মার্জিনে যেমন ঋণাত্মক মান (\`margin: -10px;\`) কাজ করে, **প্যাডিংয়ে কখনো ঋণাত্মক মান কাজ করে না।** কোনো বক্সের ভেতরের শূন্যের চেয়ে কম জায়গা থাকা সম্ভব নয়।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS padding** creates breathing room **inside** an element, sitting directly between the text or image and the element's border. Think of it as the protective foam cushion inside a parcel: without padding, button labels slam right against edges and cards feel cramped.

The quickest distinction to remember: **padding** adds space inside the border; **margin** pushes other elements away outside the border.

## Shorthand padding values

Just like margins, CSS reads multi-value padding clockwise starting from the top (**Top → Right → Bottom → Left**):

| Shorthand | Applied padding |
| --- | --- |
| \`padding: 16px;\` | \`16px\` on all four sides |
| \`padding: 10px 22px;\` | \`10px\` top & bottom, \`22px\` left & right (classic button sizing) |
| \`padding: 8px 16px 20px 12px;\` | Top \`8\`, Right \`16\`, Bottom \`20\`, Left \`12\` |

## See how padding transforms buttons and cards

The two buttons below share identical colors and text—only \`padding\` changes. Tweak \`10px 22px\` to \`16px 32px\` and hit **Run**:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .btn-tight {
        background: #22c55e;
        color: #052e16;
        border: none;
        padding: 0;
        margin-right: 10px;
      }
      .btn-clean {
        background: #22c55e;
        color: #052e16;
        border: none;
        padding: 10px 22px;
        border-radius: 8px;
        font-weight: bold;
      }
      .card {
        margin-top: 16px;
        padding: 18px 20px;
        background: #0f172a;
        color: #f8fafc;
        border-radius: 12px;
        border-left: 4px solid #22c55e;
      }
    </style>
  </head>
  <body>
    <button class="btn-tight" type="button">Zero Padding</button>
    <button class="btn-clean" type="button">Comfortable Button</button>

    <div class="card">
      <strong>Clean interior cushion:</strong> Adding vertical and horizontal padding keeps text off the edges.
    </div>
  </body>
</html>
\`\`\`

[[warn]]
By default, adding \`padding: 20px;\` onto a \`width: 300px;\` box silently inflates its total rendered width to \`340px\`. Pair widths with **\`box-sizing: border-box;\`** (covered two lessons ahead!) so padding shrinks inward without breaking your layout.
[[/warn]]

[[note]]
Unlike margins, **negative padding values (like \`padding: -8px;\`) are completely invalid**—browsers simply ignore them.
[[/note]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাটনের ভেতরের লেখার চারপাশে সুন্দর ফাঁকা জায়গা তৈরি করতে `padding: 10px 24px;` ব্যবহার করা হলো। এতে কোন দিকে কত পিক্সেল প্যাডিং পাবে?',
        questionEn: 'When a button has `padding: 10px 24px;`, how much inner space goes on each edge?',
        explanationBn: 'দুটি মান থাকলে প্রথমটি উপর-নিচ (Top/Bottom) এবং দ্বিতীয়টি ডান-বাম (Left/Right) প্যাডিং নির্ধারণ করে।',
        explanationEn: 'Two-value shorthand sets 10px on top and bottom, and 24px on the left and right sides.',
        options: [
          { textBn: 'উপর-নিচে 10px এবং ডানে-বামে 24px', textEn: '10px top/bottom and 24px left/right', isCorrect: true },
          { textBn: 'ডানে-বামে 10px এবং উপর-নিচে 24px', textEn: '10px left/right and 24px top/bottom', isCorrect: false },
          { textBn: 'শুধু উপরে 10px ও নিচে 24px', textEn: '10px top only and 24px bottom only', isCorrect: false },
          { textBn: 'চারপাশে 34px', textEn: '34px on all four edges', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো বাটনের ভেতরের লেখা আর তার বর্ডারের মধ্যকার দূরত্ব বাড়াতে চাইলে নিচের কোনটি ব্যবহার করবে?',
        questionEn: 'Which property increases the space between button text and its own border?',
        explanationBn: 'বর্ডার ও কনটেন্টের মধ্যকার ভেতরের দূরত্ব বাড়াতে `padding` ব্যবহৃত হয়—`margin` কাজ করে বর্ডারের বাইরে।',
        explanationEn: '`padding` adds interior space between content and border, whereas `margin` adds exterior space outside the border.',
        options: [
          { textBn: 'padding', textEn: 'padding', isCorrect: true },
          { textBn: 'margin', textEn: 'margin', isCorrect: false },
          { textBn: 'border-spacing', textEn: 'border-spacing', isCorrect: false },
          { textBn: 'z-index', textEn: 'z-index', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 12. CSS Height and Width
  // ────────────────────────────────────────────────────────────
  {
    slug: 'height-width',
    groupKey: 'css-tutorial',
    sortOrder: 12,
    titleBn: 'CSS উচ্চতা ও প্রস্থ (Height / Width)',
    titleEn: 'CSS Height and Width',
    contentBn: `**CSS \`width\` এবং \`height\`** কোনো এলিমেন্ট কতটুকু চওড়া বা লম্বা হবে তা ঠিক করে। তবে বাস্তব ওয়েবসাইটে কেবল ফিক্সড পিক্সেল (\`width: 600px\`) বসিয়ে দিলে মোবাইল স্ক্রিনে পেজ ডানে-বামে কেটে যায়! তাই ফিক্সড মাপের পাশাপাশি **\`max-width\`** ও **\`min-height\`** জানাটা ভীষণ জরুরি।

## সাইজ দেওয়ার ৪টি মূল প্রোপার্টি

| প্রোপার্টি | কাজ | বাস্তব টিপস |
| --- | --- | --- |
| \`width\` | নির্দিষ্ট প্রস্থ সেট করে | ছোট আইকন বা প্রোফাইল অ্যাভাটারে ভালো |
| \`max-width\` | এর চেয়ে বেশি চওড়া হতে দেবে না | কার্ড ও কন্টেইনারের জন্য **সেরা** (মোবাইলে অটো ছোট হয়) |
| \`height\` | নির্দিষ্ট উচ্চতা | লম্বা লেখা থাকলে উপচে বাইরে বেরিয়ে যেতে পারে |
| \`min-height\` | ন্যূনতম উচ্চতা | লেখা বেশি হলে প্রয়োজনে নিচে বড় হয়ে নেবে |

## \`width\` vs \`max-width\` ও \`min-height\`-এর জাদু

ধরো তোমার মোবাইল স্ক্রিনের প্রস্থ ৩৬০ পিক্সেল। তুমি যদি বক্সে **\`width: 450px\`** লেখো, বক্সটা স্ক্রিন ভেদ করে বাইরে চলে যাবে। কিন্তু **\`max-width: 450px; width: 100%;\`** লিখলে ল্যাপটপে সেটা ৪৫০px হবে, আর মোবাইলে স্ক্রিন অনুযায়ী ৩৬০px-এ সুন্দরভাবে এঁটে যাবে!

নিচের কোডে দেখো কীভাবে \`max-width\` আর \`min-height\` কার্ডকে নিরাপদ রাখে। ছোট \`height: 45px\` দিয়ে দেখো তো লেখা ভেঙে কী হয়!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; color: #f8fafc; }
      .responsive-card {
        width: 100%;
        max-width: 420px;
        min-height: 90px;
        padding: 16px;
        border-radius: 12px;
        background: #1e293b;
        border: 2px solid #22c55e;
        box-sizing: border-box;
      }
      .bar {
        margin-top: 12px;
        width: 65%;
        height: 14px;
        background: #22c55e;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <div class="responsive-card">
      <strong>রেসপনসিভ কার্ড:</strong> এটি বড় স্ক্রিনে ৪২০px থাকবে, কিন্তু ছোট মোবাইলেও ১০০% ফিট হয়ে যাবে।
      <div class="bar"></div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
টেক্সট কার্ড বা লেখার বক্সে কখনো জোর করে ফিক্সড \`height: 80px;\` বসাবে না। বাংলা বা ইংরেজিতে দুই লাইন লেখা বাড়লেই বা ইউজার ব্রাউজারে ফন্ট বড় করলেই লেখা বক্সের তলা ভেদ করে নিচে বেরিয়ে আসবে! সবসময় **\`min-height\`** ব্যবহার করো।
[[/warn]]

[[tip]]
শতকরা (\`%\`) প্রস্থ প্যারেন্ট এলিমেন্টের ওপর নির্ভর করে, আর \`vh\` (viewport height) পুরো ব্রাউজার স্ক্রিনের উচ্চতার শতাংশ নেয়—যেমন পুরো স্ক্রিন জুড়ে হিরো সেকশন বানাতে \`min-height: 100vh;\` খুব জনপ্রিয়।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS \`width\` and \`height\`** govern how wide and tall an element appears, yet hard-coding rigid pixel dimensions on text containers is a fast way to break mobile screens. That's why modern layouts lean heavily on **\`max-width\`** and **\`min-height\`** instead.

## Sizing properties side by side

| Property | Behavior | Best habit |
| --- | --- | --- |
| \`width\` | Forces an exact width | Great for small icons, avatars, or progress bars |
| \`max-width\` | Caps growth while shrinking smoothly on phones | Ideal for cards and page containers |
| \`height\` | Locks an exact height | Dangerous for text boxes that might wrap |
| \`min-height\` | Sets a floor while letting content grow taller | Always prefer this for text sections and hero panels |

## Why \`max-width\` beats fixed \`width\`

Set \`width: 500px;\` on a card and any 375px phone screen gets forced into awkward horizontal scrolling. Combine **\`width: 100%; max-width: 500px;\`** instead: laptops cap cleanly at 500px while phones shrink cleanly edge-to-edge.

Tweak \`max-width\` or switch \`min-height\` to \`height: 45px\` below to see what happens when content outgrows a rigid box:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; background: #0f172a; color: #f8fafc; }
      .responsive-card {
        width: 100%;
        max-width: 420px;
        min-height: 90px;
        padding: 16px;
        border-radius: 12px;
        background: #1e293b;
        border: 2px solid #22c55e;
        box-sizing: border-box;
      }
      .bar {
        margin-top: 12px;
        width: 65%;
        height: 14px;
        background: #22c55e;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <div class="responsive-card">
      <strong>Flexible Box:</strong> Caps cleanly at 420px on desktops and shrinks safely inside small phones.
      <div class="bar"></div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Never lock text cards with a rigid \`height: 90px;\`. Longer copy, font zooming, or translations will overflow straight past the bottom border. Use **\`min-height\`** so cards always grow safely with their text.
[[/warn]]

[[tip]]
Need a full-screen landing hero? Pair **\`min-height: 100vh;\`** (100% of the viewport height) rather than \`height: 100vh;\` so tall mobile content never gets clipped.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'মোবাইল স্ক্রিনে যেন কার্ড ডানে-বামে উপচে না পড়ে (Horizontal scroll না হয়), সেজন্য `width: 500px;` না লিখে কোনটি লেখা সবচেয়ে নিরাপদ?',
        questionEn: 'Which sizing rule prevents a 500px card from overflowing sideways on a 375px phone screen?',
        explanationBn: '`max-width: 500px;` দিলে বড় স্ক্রিনে ৫০০px পর্যন্ত চওড়া হবে, আর ছোট মোবাইলে জায়গার মাপ অনুযায়ী অটো ছোট হয়ে যাবে।',
        explanationEn: '`width: 100%; max-width: 500px;` shrinks smoothly on small viewports while staying capped at 500px on wide screens.',
        options: [
          { textBn: 'width: 100%; max-width: 500px;', textEn: 'width: 100%; max-width: 500px;', isCorrect: true },
          { textBn: 'min-width: 500px;', textEn: 'min-width: 500px;', isCorrect: false },
          { textBn: 'height: 500px;', textEn: 'height: 500px;', isCorrect: false },
          { textBn: 'width: 500vw;', textEn: 'width: 500vw;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি আর্টিকেল বা কমেন্ট কার্ডের লেখা বড় হয়ে গেলে বক্সটিও যেন আপনা-আপনি নিচে লম্বা হতে পারে, সেজন্য কোন প্রোপার্টি ব্যবহার করা উচিত?',
        questionEn: 'Which height property ensures a card keeps a baseline height yet expands cleanly when text wraps onto extra lines?',
        explanationBn: '`min-height` সর্বনিম্ন উচ্চতা ধরে রাখে, কিন্তু লেখা বেশি হলে বক্সটিকে নিচে বড় হওয়ার স্বাধীনতা দেয়।',
        explanationEn: '`min-height` enforces a minimum height while allowing the container to grow taller as content wraps.',
        options: [
          { textBn: 'min-height', textEn: 'min-height', isCorrect: true },
          { textBn: 'max-height', textEn: 'max-height', isCorrect: false },
          { textBn: 'fixed-height', textEn: 'fixed-height', isCorrect: false },
          { textBn: 'height-lock', textEn: 'height-lock', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 13. CSS Box Model
  // ────────────────────────────────────────────────────────────
  {
    slug: 'box-model',
    groupKey: 'css-tutorial',
    sortOrder: 13,
    titleBn: 'CSS বক্স মডেল (Box Model)',
    titleEn: 'CSS Box Model',
    contentBn: `ব্রাউজার HTML-এর প্রতিটি এলিমেন্টকে—সেটা \`<h1>\` হোক, \`<p>\` হোক, বা একটা ছবি—একটি আয়তাকার বাক্স হিসেবে দেখে। **CSS Box Model** বলে দেয় সেই বাক্সটা ঠিক ৪টি স্তর দিয়ে তৈরি: ভেতর থেকে বাইরে **Content → Padding → Border → Margin**।

বাস্তব উদাহরণ? একটা টিফিন বক্সের ভেতর খাবার হলো **Content**, খাবারের চারপাশে ফয়েল/প্যাকেট হলো **Padding**, টিফিন বক্সের প্লাস্টিক দেয়াল হলো **Border**, আর ব্যাগের ভেতর আরেকটা বক্সের সাথে ফাঁকা জায়গা হলো **Margin**।

## ৪টি স্তরের ভূমিকা

| স্তর (ভেতর → বাইরে) | কাজ |
| --- | --- |
| **1. Content** | আসল লেখা বা ছবি—এখানেই \`width\` আর \`height\` কাজ করে |
| **2. Padding** | কনটেন্ট ও বর্ডারের ভেতরের ফাঁকা জায়গা |
| **3. Border** | প্যাডিং ও কনটেন্টকে ঘিরে থাকা সীমারেখা |
| **4. Margin** | বর্ডারের বাইরের ফাঁকা জায়গা (অন্য এলিমেন্ট থেকে দূরত্ব) |

## সবচেয়ে গুরুত্বপূর্ণ নিয়ম: \`content-box\` vs \`border-box\`

ডিফল্টভাবে ব্রাউজার \`box-sizing: content-box\` ব্যবহার করে। এতে তুমি যদি লিখো:

\`\`\`text
width: 240px;
padding: 20px;
border: 5px solid #22c55e;
\`\`\`

তাহলে বক্সটার মোট প্রস্থ হবে: **\`240 + (20+20) + (5+5) = 290px\`**! এতে হিসাব মিলাতে গিয়ে প্রচুর ঝামেলা হয়। কিন্তু তুমি যদি **\`box-sizing: border-box;\`** দাও, তবে বক্সটা প্যাডিং-বর্ডার ভেতরেই সামলে মোট প্রস্থ **ঠিক \`240px\`-ই** রাখবে!

নিচের দুটি বক্সে একই \`width: 240px\`, \`padding: 20px\`, \`border: 5px\` দেওয়া—শুধু \`box-sizing\` ভিন্ন। চোখে দেখেই পার্থক্য বুঝে নাও:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .box {
        width: 240px;
        padding: 20px;
        border: 5px solid #22c55e;
        margin-bottom: 14px;
        background: #ecfdf5;
        color: #065f46;
        font-size: 14px;
      }
      .legacy {
        box-sizing: content-box;
      }
      .modern {
        box-sizing: border-box;
        border-color: #0ea5e9;
        background: #f0f9ff;
        color: #0369a1;
      }
    </style>
  </head>
  <body>
    <div class="box legacy">
      <strong>content-box (ডিফল্ট):</strong> width: 240px দিয়েছি, কিন্তু আসল চওড়া হয়ে গেছে 290px!
    </div>
    <div class="box modern">
      <strong>border-box (সেরা):</strong> প্যাডিং ও বর্ডারসহ মোট চওড়া ঠিক 240px!
    </div>
  </body>
</html>
\`\`\`

[[tip]]
আধুনিক প্রায় প্রতিটি প্রজেক্টের CSS ফাইলের একদম প্রথম লাইনেই এটা লেখা থাকে:
\`\`\`text
* {
  box-sizing: border-box;
}
\`\`\`
একবার এটা লিখে দিলে আর কোনোদিন প্যাডিং বা বর্ডার দিলে বক্স বেড়ে লেআউট ভেঙে যাবে না!
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `To a browser, every single HTML element—a heading, a button, or an image—is a rectangular box wrapped in four layers. The **CSS Box Model** defines those layers from inside out: **Content → Padding → Border → Margin**.

Think of a framed photo hanging on a wall: the print itself is **Content**, the cardboard mat inside the frame is **Padding**, the wooden frame is **Border**, and the empty wall space separating it from the next picture is **Margin**.

## The 4 layers from inside out

| Layer | Role |
| --- | --- |
| **1. Content** | Actual text, video, or image inside the element |
| **2. Padding** | Transparent cushion between content and border |
| **3. Border** | Frame wrapping padding and content |
| **4. Margin** | Outer gap pushing neighboring elements away |

## Why \`box-sizing: border-box\` changes everything

Under the default \`content-box\` rule, \`width\` only measures the innermost content. Write:

\`\`\`text
width: 240px;
padding: 20px;
border: 5px solid #22c55e;
\`\`\`

And the actual rendered width quietly jumps to **\`240 + 40 + 10 = 290px\`**. Switch to **\`box-sizing: border-box;\`** instead, and padding plus border fit inside your \`240px\` budget.

Look at both cards below—both declare \`width: 240px;\`, \`padding: 20px;\`, and \`border: 5px;\`, yet render completely different total widths:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 12px; }
      .box {
        width: 240px;
        padding: 20px;
        border: 5px solid #22c55e;
        margin-bottom: 14px;
        background: #ecfdf5;
        color: #065f46;
        font-size: 14px;
      }
      .legacy {
        box-sizing: content-box;
      }
      .modern {
        box-sizing: border-box;
        border-color: #0ea5e9;
        background: #f0f9ff;
        color: #0369a1;
      }
    </style>
  </head>
  <body>
    <div class="box legacy">
      <strong>content-box (default):</strong> Asked for 240px, actually takes 290px on screen!
    </div>
    <div class="box modern">
      <strong>border-box (modern):</strong> Padding and border stay inside—exact 240px total width.
    </div>
  </body>
</html>
\`\`\`

[[tip]]
Drop this three-line reset at the top of every project you start:
\`\`\`text
* {
  box-sizing: border-box;
}
\`\`\`
It saves hours of mental width math whenever you tweak padding or borders later.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'CSS Box Model-এর স্তরগুলোর ভেতর থেকে বাইরের দিকে সঠিক ক্রম কোনটি?',
        questionEn: 'What is the correct order of CSS Box Model layers from innermost to outermost?',
        explanationBn: 'সবার ভেতরে থাকে Content, তারপর Padding, তারপর Border, এবং সবার বাইরে Margin।',
        explanationEn: 'From inside out, the layers stack strictly as Content → Padding → Border → Margin.',
        options: [
          { textBn: 'Content → Padding → Border → Margin', textEn: 'Content → Padding → Border → Margin', isCorrect: true },
          { textBn: 'Margin → Border → Padding → Content', textEn: 'Margin → Border → Padding → Content', isCorrect: false },
          { textBn: 'Content → Border → Padding → Margin', textEn: 'Content → Border → Padding → Margin', isCorrect: false },
          { textBn: 'Padding → Content → Margin → Border', textEn: 'Padding → Content → Margin → Border', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি কার্ডে `box-sizing: content-box;` থাকা অবস্থায় `width: 200px; padding: 15px; border: 5px solid;` দেওয়া হলে বক্সটির মোট প্রস্থ কত হবে?',
        questionEn: 'Under default `content-box`, what is the total rendered width of a box with `width: 200px`, `padding: 15px`, and `border: 5px solid`?',
        explanationBn: 'দুই পাশের প্যাডিং (15+15=30) ও দুই পাশের বর্ডার (5+5=10) আসল ২০০px-এর সাথে যোগ হয়ে মোট ২৪০px হবে।',
        explanationEn: 'Both horizontal sides add up: `200 + (15 * 2) + (5 * 2) = 240px`.',
        options: [
          { textBn: '240px', textEn: '240px', isCorrect: true },
          { textBn: '200px', textEn: '200px', isCorrect: false },
          { textBn: '220px', textEn: '220px', isCorrect: false },
          { textBn: '260px', textEn: '260px', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 14. CSS Outline
  // ────────────────────────────────────────────────────────────
  {
    slug: 'outline',
    groupKey: 'css-tutorial',
    sortOrder: 14,
    titleBn: 'CSS আউটলাইন (Outline)',
    titleEn: 'CSS Outline',
    contentBn: `**CSS আউটলাইন** দেখতে অনেকটা বর্ডারের মতোই, কিন্তু এটি আঁকা হয় বর্ডারের **বাইরে**—এবং পেজের লেআউটে কোনো বাড়তি জায়গা দখল করে না! মানে কোনো বাটন বা ইনপুট বক্সে হোভার বা ফোকাস করলে যখন আউটলাইন জ্বলে ওঠে, পাশের কোনো এলিমেন্ট এক চুলও নড়ে না।

বর্ডারের সাথে এর আরেকটি মজার পার্থক্য আছে: তুমি **\`outline-offset\`** দিয়ে বর্ডার ও আউটলাইনের মাঝখানে সুন্দর ফাঁকা গ্যাপ তৈরি করতে পারো!

## Border বনাম Outline এক নজরে

| বৈশিষ্ট্য | Border | Outline |
| --- | --- | --- |
| অবস্থান | বক্স মডেলের ভেতরের স্তর | বর্ডারেরও বাইরে আঁকা হয় |
| জায়গার হিসাব | মোট চওড়া-লম্বা বাড়াতে পারে | **কোনো লেআউট স্পেস নেয় না** |
| শুধু এক পাশ | \`border-left\` করা যায় | সবদিকে সমান থাকে (এক পাশ আলাদা হয় না) |
| গ্যাপ তৈরি | সম্ভব নয় | \`outline-offset: 4px;\` দিয়ে গ্যাপ দেওয়া যায় |

## কীবোর্ড ফোকাস ও অফসেট রিং চালিয়ে দেখো

নিচের ইনপুট বক্স বা বাটনে ক্লিক করো (অথবা Tab চাপো)—সাথে সাথে সুন্দর সবুজ ফোকাস রিং জ্বলে উঠবে, আর কোনো কিছু একটুও সরে যাবে না!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .ring-btn {
        background: #0f172a;
        color: #f8fafc;
        border: 2px solid #334155;
        padding: 10px 18px;
        border-radius: 8px;
        font-weight: bold;
        outline: 2px solid #22c55e;
        outline-offset: 4px;
        margin-right: 16px;
      }
      .focus-input {
        padding: 9px 12px;
        border: 2px solid #cbd5e1;
        border-radius: 8px;
      }
      .focus-input:focus {
        outline: 3px solid #22c55e;
        outline-offset: 2px;
      }
    </style>
  </head>
  <body>
    <button class="ring-btn" type="button">Outline + Offset</button>
    <input class="focus-input" type="text" placeholder="এখানে ক্লিক করে ফোকাস দেখো" />
  </body>
</html>
\`\`\`

[[warn]]
কখনো ভুলেও **\`* { outline: none; }\`** লিখে সব ফোকাস রিং মুছে দেবে না! যারা মাউস ছাড়া শুধু **Tab কী** দিয়ে ওয়েবসাইট চালায়, তাদের জন্য ফোকাস আউটলাইনই একমাত্র পথপ্রদর্শক। ডিফল্ট নীল রিং পছন্দ না হলে নিজের ব্র্যান্ড রঙের পরিষ্কার \`outline\` বসিয়ে দাও।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `A **CSS outline** draws a ring strictly **outside** an element's border—and takes up zero space in the document layout. Unlike borders, turning an outline on or off on hover or keyboard focus never nudges neighboring buttons or causes layout shift.

Better yet, **\`outline-offset\`** adds a crisp gap between the element's border and its outer ring, creating modern keyboard-focus badges effortlessly.

## Border vs Outline at a glance

| Trait | Border | Outline |
| --- | --- | --- |
| Position | Part of the box model | Drawn outside the border edge |
| Layout space | Can add to box width/height | **Zero layout shift** |
| Single edge | Supports \`border-left\`, etc. | Uniform around all four sides |
| Gap control | None | \`outline-offset: 4px;\` adds clean space |

## Test focus rings and \`outline-offset\` live

Click the input field below (or press **Tab**) to see the focus ring light up without moving any element by a single pixel:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; }
      .ring-btn {
        background: #0f172a;
        color: #f8fafc;
        border: 2px solid #334155;
        padding: 10px 18px;
        border-radius: 8px;
        font-weight: bold;
        outline: 2px solid #22c55e;
        outline-offset: 4px;
        margin-right: 16px;
      }
      .focus-input {
        padding: 9px 12px;
        border: 2px solid #cbd5e1;
        border-radius: 8px;
      }
      .focus-input:focus {
        outline: 3px solid #22c55e;
        outline-offset: 2px;
      }
    </style>
  </head>
  <body>
    <button class="ring-btn" type="button">Outline + Offset</button>
    <input class="focus-input" type="text" placeholder="Click here to preview :focus" />
  </body>
</html>
\`\`\`

[[warn]]
Never strip accessibility with a blanket \`button, input { outline: none; }\` unless you replace it with another high-contrast focus indicator. Keyboard-only users depend completely on that ring to see where they are on the page.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বর্ডার ও আউটলাইনের মধ্যকার সবচেয়ে বড় লেআউটগত পার্থক্য কোনটি?',
        questionEn: 'What is the main layout difference between a CSS `border` and an `outline`?',
        explanationBn: '`outline` বর্ডারের বাইরে আঁকা হয় এবং বক্স মডেলের অংশ না হওয়ায় কোনো বাড়তি জায়গা বা layout shift তৈরি করে না।',
        explanationEn: '`outline` sits outside the box model and consumes zero layout space, so toggling it never shifts surrounding elements.',
        options: [
          {
            textBn: 'Outline পেজের লেআউটে কোনো বাড়তি জায়গা নেয় না',
            textEn: 'Outline takes up zero layout space and causes no layout shift',
            isCorrect: true,
          },
          {
            textBn: 'Outline শুধু ছবিতে কাজ করে, বাটনে নয়',
            textEn: 'Outline only works on images, never buttons',
            isCorrect: false,
          },
          {
            textBn: 'Outline-এর রঙ বদলানো যায় না',
            textEn: 'Outline colors cannot be changed',
            isCorrect: false,
          },
          {
            textBn: 'Border-এর ভেতরে Outline আঁকা হয়',
            textEn: 'Outline is drawn inside padding',
            isCorrect: false,
          },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি বাটনের বর্ডার থেকে তার বাইরের আউটলাইনটিকে ৫ পিক্সেল দূরে সরিয়ে মাঝখানে সুন্দর ফাঁকা জায়গা রাখতে কোন প্রোপার্টি ব্যবহার করবে?',
        questionEn: 'Which property puts a 5px gap between a button border and its outer outline ring?',
        explanationBn: '`outline-offset` বর্ডার ও আউটলাইনের মাঝের দূরত্ব নির্ধারণ করে।',
        explanationEn: '`outline-offset` adjusts the distance between the border edge and the outline.',
        options: [
          { textBn: 'outline-offset: 5px;', textEn: 'outline-offset: 5px;', isCorrect: true },
          { textBn: 'outline-margin: 5px;', textEn: 'outline-margin: 5px;', isCorrect: false },
          { textBn: 'border-gap: 5px;', textEn: 'border-gap: 5px;', isCorrect: false },
          { textBn: 'outline-padding: 5px;', textEn: 'outline-padding: 5px;', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 15. CSS Text
  // ────────────────────────────────────────────────────────────
  {
    slug: 'text',
    groupKey: 'css-tutorial',
    sortOrder: 15,
    titleBn: 'CSS টেক্সট স্টাইলিং (Text)',
    titleEn: 'CSS Text',
    contentBn: `ওয়েবসাইটের ৮০% অংশই লেখা। **CSS Text প্রোপার্টি** ব্যবহার করে তুমি সেই লেখার রঙ, এলাইনমেন্ট (\`text-align\`), লিংকের নিচের দাগ সরানো (\`text-decoration\`), অক্ষরের রূপ (\`text-transform\`), আর সবচেয়ে জরুরি—লাইনগুলোর মধ্যকার ফাঁকা জায়গা (\`line-height\`) নিয়ন্ত্রণ করতে পারো।

## প্রতিদিনের দরকারি ৫টি টেক্সট প্রোপার্টি

| প্রোপার্টি | উদাহরণ | কাজ |
| --- | --- | --- |
| \`text-align\` | \`center\`, \`left\`, \`right\` | লেখা ডান, বাম বা মাঝখানে সাজানো |
| \`text-decoration\` | \`none\` বা \`underline\` | \`<a>\` লিংকের ডিফল্ট আন্ডারলাইন সরাতে |
| \`text-transform\` | \`uppercase\`, \`capitalize\` | ইংরেজি লেখাকে ছোট-বড় হাতের অক্ষরে রূপান্তর |
| \`line-height\` | \`1.6\` বা \`1.7\` | দুই লাইনের মাঝখানের আরামদায়ক ফাঁকা |
| \`letter-spacing\` | \`0.05em\` বা \`2px\` | অক্ষরগুলোর মাঝে ফাঁকা (ব্যাজ/ট্যাগে দারুণ লাগে) |

## সুন্দর পঠনযোগ্য অনুচ্ছেদ ও ব্যাজ সাজিয়ে দেখো

নিচের কোডে দেখো কীভাবে \`line-height: 1.7\` থাকায় বাংলা আর ইংরেজি অনুচ্ছেদ পড়তে কতটা সহজ লাগছে, আর \`letter-spacing\` + \`text-transform: uppercase\` দিয়ে ব্যাজটা ঝকঝকে দেখাচ্ছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #e2e8f0; }
      .kicker {
        color: #4ade80;
        text-transform: uppercase;
        letter-spacing: 2px;
        font-size: 12px;
        font-weight: bold;
      }
      .title {
        margin: 6px 0 10px;
        color: #ffffff;
      }
      .lead {
        line-height: 1.7;
        color: #cbd5e1;
      }
      .clean-link {
        display: inline-block;
        margin-top: 8px;
        color: #4ade80;
        text-decoration: none;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <span class="kicker">css typography</span>
    <h2 class="title">ভালো টেক্সট স্পেসিং পেজকে প্রাণবন্ত করে</h2>
    <p class="lead">
      লাইন হাইট অন্তত ১.৬ রাখলে লম্বা আর্টিকেল পড়ার সময় চোখ ক্লান্ত হয় না। আর লিংকের নিচের বিরক্তিকর দাগ সরাতে এক লাইন text-decoration: none যথেষ্ট।
    </p>
    <a class="clean-link" href="#next">আরও পড়ো →</a>
  </body>
</html>
\`\`\`

[[tip]]
ইংরেজির তুলনায় **বাংলা ফন্টে যুক্তবর্ণ ও মাত্রা থাকায় \`line-height\` একটু বেশি (\`1.65\` থেকে \`1.8\`) রাখা** দারুণ অভ্যাস—তা না হলে ওপরের লাইনের আ-কার নিচের লাইনের রেফ/এ-কারের সাথে লেগে যেতে পারে।
[[/tip]]

[[warn]]
মোবাইল স্ক্রিনের জন্য সরু কার্ডে কখনো \`text-align: justify;\` দেবে না। এতে শব্দের মাঝে মাঝে বড় বড় ফাঁকা গর্ত তৈরি হয়ে লেখা পড়তে খুব বিশ্রী দেখায়—\`left\` (বা ডিফল্ট) রাখাই সবচেয়ে পরিচ্ছন্ন।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Over 80% of the web is reading text on a screen. **CSS Text properties** let you align paragraphs, strip default link underlines, transform uppercase labels, and dial in **\`line-height\`** so body copy feels effortless to read instead of cramped.

## The 5 everyday CSS text properties

| Property | Example | Job |
| --- | --- | --- |
| \`text-align\` | \`left\`, \`center\`, \`right\` | Horizontal alignment of lines |
| \`text-decoration\` | \`none\`, \`underline\` | Removes or adds underlines on links |
| \`text-transform\` | \`uppercase\`, \`capitalize\` | Enforces consistent casing via CSS |
| \`line-height\` | \`1.6\` (unitless multiplier) | Breathing room between stacked lines |
| \`letter-spacing\` | \`1.5px\` or \`0.08em\` | Air between uppercase tag or heading letters |

## Dial in clean article typography live

Notice how \`text-transform: uppercase;\` plus \`letter-spacing\` sharpens the eyebrow tag, while \`line-height: 1.7;\` gives the paragraph plenty of vertical rhythm. Change \`1.7\` down to \`1.0\` and hit **Run** to feel the immediate squeeze:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #e2e8f0; }
      .kicker {
        color: #4ade80;
        text-transform: uppercase;
        letter-spacing: 2px;
        font-size: 12px;
        font-weight: bold;
      }
      .title {
        margin: 6px 0 10px;
        color: #ffffff;
      }
      .lead {
        line-height: 1.7;
        color: #cbd5e1;
      }
      .clean-link {
        display: inline-block;
        margin-top: 8px;
        color: #4ade80;
        text-decoration: none;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <span class="kicker">css typography</span>
    <h2 class="title">Readable copy beats flashy effects</h2>
    <p class="lead">
      Setting a unitless line-height around 1.6 keeps long articles easy to scan, while text-decoration: none lets navigation links drop clunky underlines.
    </p>
    <a class="clean-link" href="#next">Keep reading →</a>
  </body>
</html>
\`\`\`

[[tip]]
Always write **unitless \`line-height\`** numbers like \`1.6\` instead of \`24px\`. A unitless multiplier scales automatically whenever headings or mobile paragraphs resize.
[[/tip]]

[[warn]]
Skip \`text-align: justify;\` on narrow mobile columns. It forces awkward whitespace rivers between words that actually slow readers down—\`text-align: left;\` reads cleanly at every width.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`<a>` ট্যাগের নিচের ডিফল্ট আন্ডারলাইন দাগটি সরাতে কোন CSS নিয়মটি লিখতে হয়?',
        questionEn: 'Which CSS declaration removes the default underline from an `<a>` link?',
        explanationBn: 'ব্রাউজার ডিফল্টভাবে প্রতিটি `<a>` ট্যাগে আন্ডারলাইন দেয়; `text-decoration: none;` দিলে সেই দাগ সরে যায়।',
        explanationEn: 'Links inherit a browser default underline; setting `text-decoration: none;` removes it cleanly.',
        options: [
          { textBn: 'text-decoration: none;', textEn: 'text-decoration: none;', isCorrect: true },
          { textBn: 'font-underline: off;', textEn: 'font-underline: off;', isCorrect: false },
          { textBn: 'border-bottom: 0;', textEn: 'border-bottom: 0;', isCorrect: false },
          { textBn: 'text-transform: clean;', textEn: 'text-transform: clean;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'অনুচ্ছেদের লাইনগুলোর মাঝে আরামদায়ক ফাঁকা (যেমন 1.6 গুণ) রাখতে একক ছাড়া কোন প্রোপার্টি সবচেয়ে ভালো?',
        questionEn: 'Which property adds comfortable vertical spacing between lines of paragraph text?',
        explanationBn: '`line-height: 1.6;` (একক ছাড়া সংখ্যা) দিলে ফন্টের সাইজ অনুযায়ী দুই লাইনের মাঝে সুন্দর ফাঁকা তৈরি হয়।',
        explanationEn: 'Unitless `line-height` (such as `1.6`) scales line spacing smoothly with any font size.',
        options: [
          { textBn: 'line-height', textEn: 'line-height', isCorrect: true },
          { textBn: 'letter-spacing', textEn: 'letter-spacing', isCorrect: false },
          { textBn: 'text-indent', textEn: 'text-indent', isCorrect: false },
          { textBn: 'word-break', textEn: 'word-break', isCorrect: false },
        ],
      },
    ],
  },
]
