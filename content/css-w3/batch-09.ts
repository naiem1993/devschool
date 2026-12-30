import type { CssChapterDef } from './types'

/**
 * CSS Batch 9 (Lessons 41–45):
 *   41. transitions   — CSS Transitions       (css-advanced)
 *   42. animations    — CSS Animations        (css-responsive)
 *   43. variables     — CSS Variables (var()) (css-responsive)
 *   44. box-sizing    — CSS Box Sizing        (css-responsive)
 *   45. media-queries — CSS Media Queries     (css-responsive)
 *
 * Voice, SEO, & formatting contract: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const CSS_BATCH_09: CssChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 41. CSS Transitions
  // ────────────────────────────────────────────────────────────
  {
    slug: 'transitions',
    groupKey: 'css-advanced',
    sortOrder: 41,
    titleBn: 'CSS ট্রানজিশন (Transitions)',
    titleEn: 'CSS Transitions',
    contentBn: `**CSS \`transition\` প্রোপার্টি** হোভার বা ফোকাসের মতো স্টেট পরিবর্তনের সময় রঙ, আকার বা অবস্থানকে ঝট করে না বদলে নির্ধারিত সময় ধরে মসৃণভাবে পরিবর্তন করে। একটি সাধারণ বাটনে মাত্র এক লাইনের \`transition\` যোগ করলেই পুরো ইন্টারফেস জীবন্ত ও প্রফেশনাল মনে হয়।

## \`transition\`-এর ৪টি অংশ এক নজরে

\`\`\`text
transition: [property] [duration] [timing-function] [delay];
\`\`\`

| অংশ | কাজ | উদাহরণ |
| --- | --- | --- |
| \`property\` | কোন CSS প্রোপার্টি ধীরে বদলাবে | \`background-color, transform\` |
| \`duration\` | কত সময় ধরে পরিবর্তন চলবে | \`0.25s\` বা \`250ms\` |
| \`timing-function\` | গতির ছন্দ কেমন হবে | \`ease\`, \`ease-out\`, \`linear\` |
| \`delay\` *(ঐচ্ছিক)* | কত সময় পর শুরু হবে | \`0.1s\` |

## মসৃণ হোভার বাটন ও প্রসারণশীল বার দেখো

নিচের বাটন এবং প্রোগ্রেস কার্ডের ওপর মাউস নিয়ে দেখো কীভাবে মসৃণভাবে পরিবর্তন হচ্ছে:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .smooth-btn {
        padding: 10px 18px;
        border: none;
        border-radius: 8px;
        background: #1e293b;
        color: #f8fafc;
        border: 1px solid #334155;
        font-weight: bold;
        cursor: pointer;
        transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
      }
      .smooth-btn:hover {
        background: #16a34a;
        border-color: #22c55e;
        transform: translateY(-3px);
      }
      .expand-bar {
        margin-top: 14px;
        width: 140px;
        padding: 10px 12px;
        border-radius: 8px;
        background: #0284c7;
        font-weight: bold;
        cursor: pointer;
        transition: width 0.35s ease-out;
      }
      .expand-bar:hover {
        width: 240px;
      }
    </style>
  </head>
  <body>
    <button class="smooth-btn" type="button">হোভার করে দেখো (Smooth)</button>
    <div class="expand-bar">চওড়া হবে →</div>
  </body>
</html>
\`\`\`

[[warn]]
সবচেয়ে সাধারণ ভুল: \`transition\`-কে মূল সিলেক্টরে (\`.smooth-btn\`) না লিখে \`.smooth-btn:hover\`-এর ভেতর লিখে দেওয়া! তাতে মাউস আনলে ধীরে বদলালেও মাউস সরালেই হুট করে ধাক্কা দিয়ে আগের অবস্থায় ফিরে আসে। **\`transition\` সবসময় বেস সিলেক্টরে লিখবে।**
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Transitions** smoothly animate property changes—such as hover colors, focus borders, or card lifts—over a set duration instead of snapping abruptly between frames. One line on a button instantly turns static clicks into tactile UI feedback.

## The 4 parts of a CSS \`transition\`

\`\`\`text
transition: [property] [duration] [timing-function] [delay];
\`\`\`

| Part | Controls | Common example |
| --- | --- | --- |
| \`property\` | Which style interpolates smoothly | \`transform, background-color\` |
| \`duration\` | How long the transition runs | \`0.25s\` or \`250ms\` |
| \`timing-function\` | Acceleration curve | \`ease\`, \`ease-out\`, \`linear\` |
| \`delay\` *(optional)* | Pause before starting | \`0.1s\` |

## Smooth hover lift and expanding bar demo

Hover over both elements below to feel the timing curve in motion:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .smooth-btn {
        padding: 10px 18px;
        border-radius: 8px;
        background: #1e293b;
        color: #f8fafc;
        border: 1px solid #334155;
        font-weight: bold;
        cursor: pointer;
        transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
      }
      .smooth-btn:hover {
        background: #16a34a;
        border-color: #22c55e;
        transform: translateY(-3px);
      }
      .expand-bar {
        margin-top: 14px;
        width: 140px;
        padding: 10px 12px;
        border-radius: 8px;
        background: #0284c7;
        font-weight: bold;
        cursor: pointer;
        transition: width 0.35s ease-out;
      }
      .expand-bar:hover {
        width: 240px;
      }
    </style>
  </head>
  <body>
    <button class="smooth-btn" type="button">Hover Me (Smooth)</button>
    <div class="expand-bar">Hover to widen →</div>
  </body>
</html>
\`\`\`

[[warn]]
Put \`transition\` on the **base selector** (\`.smooth-btn\`), never solely inside \`.smooth-btn:hover\`. Putting it only on \`:hover\` makes the hover-in smooth while the mouse-out snaps harshly back to frame zero. Also prefer listing specific properties (\`transform, opacity\`) rather than \`transition: all\`.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাটনে `transition` নিয়মটি `:hover`-এর ভেতর না লিখে মূল `.btn` ক্লাসে লেখা জরুরি কেন?',
        questionEn: 'Why should `transition` sit on the base `.btn` rule instead of inside `.btn:hover`?',
        explanationBn: 'মূল `.btn`-এ লিখলে মাউস ভেতরে নেওয়া এবং বাইরে সরানো—উভয় দিকের পরিবর্তনই মসৃণ হয়; `:hover`-এ লিখলে সরালে ধাক্কা দিয়ে ফিরে আসে।',
        explanationEn: 'Placing `transition` on `.btn` animates both mouse-enter and mouse-leave smoothly, instead of snapping on exit.',
        options: [
          { textBn: 'যেন মাউস নেওয়া এবং সরানো—দুটোই মসৃণভাবে কাজ করে', textEn: 'So both hover-in and hover-out animate smoothly', isCorrect: true },
          { textBn: 'কারণ `:hover`-এ `transition` সিনট্যাক্স এরর দেখায়', textEn: 'Because `transition` causes a syntax error in `:hover`', isCorrect: false },
          { textBn: 'শুধু ফায়ারফক্স ব্রাউজারের জন্য', textEn: 'Only as a Firefox compatibility fix', isCorrect: false },
          { textBn: 'এতে অ্যানিমেশন গতি দ্বিগুণ হয়', textEn: 'It doubles frame rate speed', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`transition: opacity 300ms ease-out 100ms;` নিয়মে `100ms` মানটি কী বোঝায়?',
        questionEn: 'In `transition: opacity 300ms ease-out 100ms;`, what does the `100ms` timing value control?',
        explanationBn: 'প্রথম সময় (`300ms`) হলো ডিউরেশন, আর দ্বিতীয় সময় (`100ms`) হলো শুরু হওয়ার আগের বিলম্ব (Delay)।',
        explanationEn: 'The first time (`300ms`) sets duration; the second time (`100ms`) sets `transition-delay` before motion starts.',
        options: [
          { textBn: 'শুরু হওয়ার আগের অপেক্ষার সময় (`transition-delay`)', textEn: 'Pause before starting (`transition-delay`)', isCorrect: true },
          { textBn: 'পুরো অ্যানিমেশনের স্থায়িত্ব', textEn: 'Total duration', isCorrect: false },
          { textBn: 'মোট কতবার পুনরাবৃত্তি হবে', textEn: 'Iteration repeat count', isCorrect: false },
          { textBn: 'ফ্রেম-রেট প্রতি সেকেন্ডে', textEn: 'Frames per second', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 42. CSS Animations
  // ────────────────────────────────────────────────────────────
  {
    slug: 'animations',
    groupKey: 'css-responsive',
    sortOrder: 42,
    titleBn: 'CSS অ্যানিমেশন (@keyframes)',
    titleEn: 'CSS Animations',
    contentBn: `**CSS অ্যানিমেশন (\`@keyframes\`)** ব্যবহার করে হোভার বা ক্লিকের অপেক্ষা না করেই নিজে থেকে চলতে থাকা লোডিং স্পিনার, পালসিং ব্যাজ বা বহু-ধাপের মুভমেন্ট বানানো যায়। ট্রানজিশন কেবল শুরু আর শেষ দুটি ধাপের মধ্যে চলে, কিন্তু \`@keyframes\` দিয়ে \`0%\`, \`50%\`, \`100%\` অনুযায়ী যেকোনো জটিল গতি সাজানো সম্ভব।

## ট্রানজিশন বনাম \`@keyframes\` অ্যানিমেশন

| তুলনার বিষয় | \`transition\` | \`@keyframes animation\` |
| --- | --- | --- |
| কখন চলে? | \`:hover\` বা \`:focus\` স্টেট বদলালে | পেজ লোডেই স্বয়ংক্রিয়ভাবে চলতে পারে |
| লুপ হয়? | না (একবার যাওয়া-আসা) | \`infinite\` দিয়ে অনন্তবার চলতে পারে |
| মধ্যবর্তী ধাপ | শুধু শুরু → শেষ | \`0%\`, \`25%\`, \`50%\`, \`100%\` ইচ্ছামতো |

## লোডিং স্পিনার ও পালস ব্যাজ চালিয়ে দেখো

নিচের প্রিভিউতে কোনো JavaScript ছাড়াই ঘূর্ণায়মান স্পিনার ও লাইভ ডট পালস দেখো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; align-items: center; gap: 18px; }
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.35); opacity: 0.55; }
      }
      .spinner {
        width: 34px;
        height: 34px;
        border: 4px solid #334155;
        border-top-color: #22c55e;
        border-radius: 50%;
        animation: spin 0.9s linear infinite;
      }
      .live-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 7px 14px;
        border-radius: 999px;
        background: #1e293b;
        border: 1px solid #334155;
        font-weight: bold;
      }
      .dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #22c55e;
        animation: pulse 1.4s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .spinner, .dot { animation: none; }
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="spinner" aria-label="Loading"></div>
      <div class="live-pill"><span class="dot"></span> LIVE PREVIEW</div>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
অ্যানিমেশনে সবসময় **\`transform\`** এবং **\`opacity\`** ব্যবহার করার চেষ্টা করো—এগুলো সরাসরি GPU দিয়ে রেন্ডার হয় বলে ৬০ FPS-এ মাখনের মতো চলে! অন্যদিকে \`left\`, \`top\` বা \`width\` অ্যানিমেট করলে ব্রাউজার বারবার লেআউট হিসাব করে ধীর হয়ে যায়। পাশাপাশি \`@media (prefers-reduced-motion: reduce)\` রাখতে ভুলো না।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Animations (\`@keyframes\`)** drive continuous, multi-step motion without needing JavaScript or hover triggers—perfect for loading spinners, pulsing status dots, and gentle slide-ins. Unlike transitions, which bridge two states, \`@keyframes\` lets you choreograph stops at \`0%\`, \`50%\`, and \`100%\`.

## Transitions vs \`@keyframes\` animations

| Feature | \`transition\` | \`@keyframes animation\` |
| --- | --- | --- |
| Trigger | State change (\`:hover\`, class toggle) | Plays automatically on render |
| Looping | Single A → B change | Supports \`infinite\` continuous loops |
| Keyframes | Start and end only | Unlimited percentage steps (\`0%\`, \`50%\`, \`100%\`) |

## Pure CSS spinner and pulsing live dot

See both \`spin\` and \`pulse\` animations running smoothly below:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; align-items: center; gap: 18px; }
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.35); opacity: 0.55; }
      }
      .spinner {
        width: 34px;
        height: 34px;
        border: 4px solid #334155;
        border-top-color: #22c55e;
        border-radius: 50%;
        animation: spin 0.9s linear infinite;
      }
      .live-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 7px 14px;
        border-radius: 999px;
        background: #1e293b;
        border: 1px solid #334155;
        font-weight: bold;
      }
      .dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #22c55e;
        animation: pulse 1.4s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .spinner, .dot { animation: none; }
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="spinner" aria-label="Loading"></div>
      <div class="live-pill"><span class="dot"></span> LIVE PREVIEW</div>
    </div>
  </body>
</html>
\`\`\`

[[tip]]
Stick to GPU-composited properties like **\`transform\`** and **\`opacity\`** inside \`@keyframes\` for silky 60fps frames, and include **\`@media (prefers-reduced-motion: reduce)\`** so users sensitive to motion stay comfortable.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'লোডিং স্পিনারটিকে একবার ঘুরে থেমে না গিয়ে অবিরাম ঘুরতে রাখতে `animation`-এ কোন কীওয়ার্ডটি যোগ করতে হয়?',
        questionEn: 'Which value keeps a CSS `@keyframes` loading spinner rotating endlessly instead of stopping after one turn?',
        explanationBn: '`animation-iteration-count: infinite;` (বা শর্টহ্যান্ডে `infinite`) দিলে অ্যানিমেশন অনন্তকাল চলতে থাকে।',
        explanationEn: 'Adding `infinite` (`animation-iteration-count: infinite`) repeats the keyframe loop indefinitely.',
        options: [
          { textBn: 'infinite', textEn: 'infinite', isCorrect: true },
          { textBn: 'forever', textEn: 'forever', isCorrect: false },
          { textBn: 'always', textEn: 'always', isCorrect: false },
          { textBn: 'loop', textEn: 'loop', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মসৃণ 60fps পারফরম্যান্স পেতে `@keyframes`-এ কোন দুটি প্রোপার্টি অ্যানিমেট করা সবচেয়ে নিরাপদ?',
        questionEn: 'Which two CSS properties animate smoothly on the GPU without triggering costly layout recalculations?',
        explanationBn: '`transform` ও `opacity` ব্রাউজারের কম্পোজিটর স্তরে চলে—ফলে `top`/`left`/`width`-এর মতো পেজ ধীর করে না।',
        explanationEn: '`transform` and `opacity` run on the browser compositor layer, keeping animations fast and jank-free.',
        options: [
          { textBn: '`transform` এবং `opacity`', textEn: '`transform` and `opacity`', isCorrect: true },
          { textBn: '`width` এবং `height`', textEn: '`width` and `height`', isCorrect: false },
          { textBn: '`margin-top` এবং `padding-left`', textEn: '`margin-top` and `padding-left`', isCorrect: false },
          { textBn: '`font-size` এবং `border-width`', textEn: '`font-size` and `border-width`', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 43. CSS Variables (var())
  // ────────────────────────────────────────────────────────────
  {
    slug: 'variables',
    groupKey: 'css-responsive',
    sortOrder: 43,
    titleBn: 'CSS ভ্যারিয়েবল (Variables)',
    titleEn: 'CSS Variables (var())',
    contentBn: `**CSS ভ্যারিয়েবল (Custom Properties)** তোমাকে একটি রঙ, ফন্ট বা স্পেসিং মানকে \`--brand: #22c55e;\` নামে এক জায়গায় সংরক্ষণ করে পুরো ওয়েবসাইটে \`var(--brand)\` দিয়ে বারবার ব্যবহার করার সুবিধা দেয়। ডার্ক-লাইট থিম বদলানো বা এক ক্লিকে পুরো অ্যাপের ব্র্যান্ড রঙ পাল্টে ফেলার জন্য এটি আধুনিক CSS-এর সেরা হাতিয়ার।

## CSS ভ্যারিয়েবলের ৩টি মূল নিয়ম

| নিয়ম | সিনট্যাক্স | উদাহরণ |
| --- | --- | --- |
| গ্লোবাল ডিক্লেয়ার | \`:root { --name: value; }\` | \`:root { --accent: #22c55e; }\` |
| ভ্যালু ব্যবহার | \`var(--name)\` | \`background: var(--accent);\` |
| বিকল্প ব্যাকআপ (Fallback) | \`var(--name, fallback)\` | \`color: var(--text, #f8fafc);\` |

## লোকাল ওভাররাইড দিয়ে কার্ড থিম বদলাও

নিচের প্রথম কার্ডটি \`:root\`-এর সবুজ \`--accent\` ব্যবহার করছে, আর দ্বিতীয় কার্ড শুধু \`--accent\`-এর মান বদলে দিয়ে পুরো নীল থিমে রূপ নিয়েছে—অতিরিক্ত কোনো CSS ছাড়াই!

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      :root {
        --surface: #1e293b;
        --accent: #22c55e;
        --ink: #f8fafc;
      }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: var(--ink); }
      .card {
        padding: 14px;
        margin-bottom: 12px;
        border-radius: 10px;
        background: var(--surface);
        border: 1px solid var(--accent);
      }
      .card h4 { margin: 0 0 6px; color: var(--accent); }
      .card .tag {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--accent);
        color: #052e16;
        font-weight: bold;
        font-size: 12px;
      }
      .card.sky-theme {
        --accent: #38bdf8; /* শুধু একটি ভ্যারিয়েবল বদলালেই সব বদলে যায়! */
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h4>ডিফল্ট Emerald থিম</h4>
      <span class="tag">:root --accent</span>
    </div>
    <div class="card sky-theme">
      <h4>লোকাল Sky থিম ওভাররাইড</h4>
      <span class="tag">scoped --accent</span>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
CSS ভ্যারিয়েবলের নাম **Case-sensitive**! অর্থাৎ \`--MainColor\` ডিক্লেয়ার করে নিচে \`var(--maincolor)\` লিখলে তা কাজ করবে না। আরেকটি ভুল: সংখ্যার পর বাইরে ইউনিট লেখা (\`margin: var(--gap)px;\` অবৈধ)—তার বদলে ভেরিয়েবলেই ইউনিটসহ \`--gap: 12px;\` রাখো অথবা \`calc(var(--gap) * 1px)\` ব্যবহার করো।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Variables (Custom Properties)** let you store design tokens like brand colors, spacing, and radii once—typically inside \`:root\`—and reuse them everywhere with \`var(--token)\`. Changing an entire theme or swapping dark/light palettes takes overriding just a few lines.

## Core CSS variable syntax

| Action | Syntax | Example |
| --- | --- | --- |
| Declare globally | \`:root { --token: value; }\` | \`:root { --accent: #22c55e; }\` |
| Read value | \`var(--token)\` | \`background: var(--accent);\` |
| Provide fallback | \`var(--token, fallback)\` | \`color: var(--ink, #f8fafc);\` |

## Scoped theme overrides without duplicating CSS

Notice how \`.sky-theme\` swaps border, heading, and pill colors simultaneously by overriding only \`--accent\`:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      :root {
        --surface: #1e293b;
        --accent: #22c55e;
        --ink: #f8fafc;
      }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: var(--ink); }
      .card {
        padding: 14px;
        margin-bottom: 12px;
        border-radius: 10px;
        background: var(--surface);
        border: 1px solid var(--accent);
      }
      .card h4 { margin: 0 0 6px; color: var(--accent); }
      .card .tag {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--accent);
        color: #052e16;
        font-weight: bold;
        font-size: 12px;
      }
      .card.sky-theme {
        --accent: #38bdf8; /* One override updates border, title, and badge */
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h4>Default Emerald Theme</h4>
      <span class="tag">:root --accent</span>
    </div>
    <div class="card sky-theme">
      <h4>Local Sky Override</h4>
      <span class="tag">scoped --accent</span>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Unlike standard CSS properties, custom property names are **case-sensitive** (\`--Accent\` !== \`--accent\`). Also never glue units onto \`var()\` like \`var(--space)px\`—store the full measurement (\`--space: 16px;\`) or multiply inside \`calc(var(--space) * 1px)\`.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'যদি `--btn-bg` ভ্যারিয়েবলটি ডিক্লেয়ার করা না থাকে তবে ব্যাকআপ হিসেবে `#334155` ব্যবহার করতে কীভাবে `var()` লিখবে?',
        questionEn: 'How do you specify `#334155` as a fallback color in case `--btn-bg` is undefined?',
        explanationBn: '`var(--name, fallback)` দ্বিতীয় প্যারামিটারে কমা দিয়ে ব্যাকআপ মান গ্রহণ করে।',
        explanationEn: 'Passing a second comma-separated argument to `var(--btn-bg, #334155)` supplies a safe fallback.',
        options: [
          { textBn: 'background: var(--btn-bg, #334155);', textEn: 'background: var(--btn-bg, #334155);', isCorrect: true },
          { textBn: 'background: var(--btn-bg || #334155);', textEn: 'background: var(--btn-bg || #334155);', isCorrect: false },
          { textBn: 'background: var(--btn-bg) ?? #334155;', textEn: 'background: var(--btn-bg) ?? #334155;', isCorrect: false },
          { textBn: 'background: fallback(--btn-bg, #334155);', textEn: 'background: fallback(--btn-bg, #334155);', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'পুরো HTML পেজে গ্লোবালি CSS ভ্যারিয়েবল ডিক্লেয়ার করার প্রচলিত সিলেক্টর কোনটি?',
        questionEn: 'Which selector is standard practice for declaring global CSS custom properties across an entire stylesheet?',
        explanationBn: '`:root` সুডো-ক্লাস ডকুমেন্টের একদম মূল `<html>` এলিমেন্টকে বোঝায়, তাই এখানে লেখা ভ্যারিয়েবল সব এলিমেন্ট পায়।',
        explanationEn: '`:root` targets the top-level `<html>` element so inherited custom properties become available page-wide.',
        options: [
          { textBn: ':root', textEn: ':root', isCorrect: true },
          { textBn: ':global', textEn: ':global', isCorrect: false },
          { textBn: '::vars', textEn: '::vars', isCorrect: false },
          { textBn: '@vars', textEn: '@vars', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 44. CSS Box Sizing
  // ────────────────────────────────────────────────────────────
  {
    slug: 'box-sizing',
    groupKey: 'css-responsive',
    sortOrder: 44,
    titleBn: 'CSS বক্স সাইজিং (Box Sizing)',
    titleEn: 'CSS Box Sizing',
    contentBn: `**CSS \`box-sizing\` প্রোপার্টি** নির্ধারণ করে তোমার দেওয়া \`width\` ও \`height\`-এর ভেতর \`padding\` এবং \`border\` অন্তর্ভুক্ত থাকবে কি না। ব্রাউজারের ডিফল্ট (\`content-box\`) প্যাডিং-বর্ডার বাইরে যোগ করে বক্সকে বড় করে দেয়—যার ফলে ৫০% + ৫০% দুই কলাম ভেঙে নিচে পড়ে যায়; আর **\`border-box\`** বক্সের মাপ একদম নিখুঁত ধরে রাখে!

## \`content-box\` বনাম \`border-box\` হিসাব

ধরো দুটি বক্সেই \`width: 240px; padding: 20px; border: 5px solid;\` দেওয়া হলো:

| \`box-sizing\` মান | আসল চওড়া কত হবে? | ফলাফল |
| --- | --- | --- |
| \`content-box\` *(ডিফল্ট)* | \`240 + 40 (padding) + 10 (border)\` = **290px** | পাশের কলাম বা ফ্রেম ভেঙে বেরিয়ে যায়! |
| \`border-box\` *(সেরা)* | সব মিলিয়ে মোট **240px** | প্যাডিং-বর্ডার ভেতরেই থাকে, লেআউট ভাঙে না |

## চোখের সামনে মাপের পার্থক্য দেখো

নিচের প্রিভিউতে প্রথম \`240px\` গাইড লাইনটির সাথে \`content-box\` বনাম \`border-box\`-এর আসল প্রস্থ তুলনা করো:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .guide {
        width: 240px;
        background: #334155;
        padding: 4px 0;
        text-align: center;
        font-size: 12px;
        margin-bottom: 8px;
      }
      .box {
        width: 240px;
        padding: 18px;
        border: 4px solid #38bdf8;
        margin-bottom: 10px;
        border-radius: 6px;
        font-size: 13px;
      }
      .old { box-sizing: content-box; background: #991b1b; }
      .modern { box-sizing: border-box; background: #065f46; border-color: #22c55e; }
    </style>
  </head>
  <body>
    <div class="guide">ঠিক 240px গাইড লাইন</div>
    <div class="box old">content-box → padding + border যোগ হয়ে ২84px হয়ে গেছে!</div>
    <div class="box modern">border-box → padding থাকলেও মোট প্রস্থ একদম ২৪০px!</div>
  </body>
</html>
\`\`\`

[[tip]]
প্রফেশনাল ওয়েব ডেভেলপাররা প্রতিটি নতুন CSS ফাইলের একদম প্রথম লাইনে নিচের গ্লোবাল রিসেটটি বসিয়ে দেন—তাহলে কোনো এলিমেন্টের মাপ আর ভুল করে বাইরে বেরোয় না:
\`*, *::before, *::after { box-sizing: border-box; }\`
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS \`box-sizing\`** governs whether \`padding\` and \`border\` expand an element’s outer size (\`content-box\`) or stay neatly absorbed inside the \`width\` and \`height\` you wrote (\`border-box\`). Switching to \`border-box\` stops two \`50%\` columns or padded \`100%\` inputs from mysteriously wrapping onto the next line.

## Math comparison: \`content-box\` vs \`border-box\`

Assume both elements declare \`width: 240px; padding: 20px; border: 5px solid;\`:

| Value | Actual outer width on screen | Layout effect |
| --- | --- | --- |
| \`content-box\` *(default)* | \`240 + 40 (padding) + 10 (border)\` = **290px** | Overflows wrappers and breaks side-by-side grids |
| \`border-box\` *(modern standard)* | **240px total** (padding stays inside) | Predictable alignment every single time |

## Watch the outer widths diverge live

Compare both \`240px\` boxes directly underneath the gray \`240px\` ruler bar:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .guide {
        width: 240px;
        background: #334155;
        padding: 4px 0;
        text-align: center;
        font-size: 12px;
        margin-bottom: 8px;
      }
      .box {
        width: 240px;
        padding: 18px;
        border: 4px solid #38bdf8;
        margin-bottom: 10px;
        border-radius: 6px;
        font-size: 13px;
      }
      .old { box-sizing: content-box; background: #991b1b; }
      .modern { box-sizing: border-box; background: #065f46; border-color: #22c55e; }
    </style>
  </head>
  <body>
    <div class="guide">Exact 240px reference bar</div>
    <div class="box old">content-box → balloons to 284px total width!</div>
    <div class="box modern">border-box → aligns flush with the 240px bar!</div>
  </body>
</html>
\`\`\`

[[tip]]
Drop this universal reset at the top of every stylesheet so padded inputs and split columns stay predictable:
\`*, *::before, *::after { box-sizing: border-box; }\`
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি কার্ডের `box-sizing: border-box; width: 300px; padding: 20px; border: 5px solid;` দেওয়া হলে স্ক্রিনে কার্ডটির সর্বমোট প্রস্থ কত পিক্সেল হবে?',
        questionEn: 'A card declares `box-sizing: border-box; width: 300px; padding: 20px; border: 5px solid;`. What is its total rendered width?',
        explanationBn: '`border-box` ব্যবহার করলে প্যাডিং (৪০px) ও বর্ডার (১০px) সব `300px`-এর ভেতর থেকেই হিসাব হয়, তাই মোট প্রস্থ `300px`-ই থাকে।',
        explanationEn: '`border-box` keeps padding and border inside the declared width, so total width stays `300px`.',
        options: [
          { textBn: '300px', textEn: '300px', isCorrect: true },
          { textBn: '350px', textEn: '350px', isCorrect: false },
          { textBn: '325px', textEn: '325px', isCorrect: false },
          { textBn: '250px', textEn: '250px', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'CSS ফাইলের শুরুতে `*, *::before, *::after { box-sizing: border-box; }` লেখার মূল উদ্দেশ্য কী?',
        questionEn: 'Why do most CSS starter resets apply `box-sizing: border-box;` across `*, *::before, *::after`?',
        explanationBn: 'যাতে পুরো প্রজেক্টের সব এলিমেন্ট ও সিউডো-এলিমেন্টে প্যাডিং-বর্ডার যোগ করেও নির্ধারিত `width` বা কলাম মাপ ভেঙে না যায়।',
        explanationEn: 'It ensures padding and borders never inflate element dimensions across cards, forms, and multi-column layouts.',
        options: [
          { textBn: 'প্যাডিং ও বর্ডারের কারণে কোনো এলিমেন্টের নির্ধারিত মাপ যেন অপ্রত্যাশিতভাবে না বাড়ে', textEn: 'To prevent padding and borders from unexpectedly expanding declared widths', isCorrect: true },
          { textBn: 'সব এলিমেন্টের বর্ডার অটোমেটিক মুছে ফেলার জন্য', textEn: 'To strip default borders off buttons', isCorrect: false },
          { textBn: 'ফন্ট সাইজ ১৬px স্থির রাখতে', textEn: 'To lock all font sizes at `16px`', isCorrect: false },
          { textBn: 'পেজের `overflow` পুরোপুরি বন্ধ করতে', textEn: 'To hide all scrollbars globally', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 45. CSS Media Queries
  // ────────────────────────────────────────────────────────────
  {
    slug: 'media-queries',
    groupKey: 'css-responsive',
    sortOrder: 45,
    titleBn: 'CSS মিডিয়া কুয়েরি (Media Queries)',
    titleEn: 'CSS Media Queries',
    contentBn: `**CSS মিডিয়া কুয়েরি (\`@media\`)** স্ক্রিনের প্রস্থ, ডিভাইসের ধরন বা ইউজারের ডার্ক-মোড পছন্দ বুঝে আলাদা আলাদা CSS নিয়ম চালু করে। এর সাহায্যেই একই HTML পেজ ফোনে ১ কলামে এবং ট্যাবলেট বা ল্যাপটপে ২–৩ কলামে সাজানো সম্ভব—যাকে আমরা বলি **Responsive Web Design**।

## মোবাইল-ফার্স্ট ব্রেকপয়েন্ট লেখার সহজ নিয়ম

| ব্রেকপয়েন্ট উদাহরণ | কখন কার্যকর হয় | প্রচলিত ডিভাইস স্তর |
| --- | --- | --- |
| বেস CSS (\`@media\` ছাড়া) | সব স্ক্রিনে (মোবাইল প্রথম!) | স্মার্টফোন (\`< 640px\`) |
| \`@media (min-width: 640px)\` | স্ক্রিন \`640px\` বা তার চওড়া হলে | বড় ফোন ও ছোট ট্যাবলেট |
| \`@media (min-width: 768px)\` | স্ক্রিন \`768px\` বা তার চওড়া হলে | ট্যাবলেট / ছোট ল্যাপটপ |
| \`@media (min-width: 1024px)\` | স্ক্রিন \`1024px\` বা তার চওড়া হলে | পূর্ণাঙ্গ ডেস্কটপ ও মনিটর |

## রেসপনসিভ গ্রিড কার্ড পরীক্ষা করো

নিচের কোডে দেখো ছোট ফ্রেমে (\`< 420px\`) কার্ডগুলো ১ কলামে থাকে, আর \`420px\` ছাড়ালেই \`@media (min-width: 420px)\` দিয়ে ২ কলামে রূপ নেয়:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .grid {
        display: grid;
        grid-template-columns: 1fr; /* মোবাইল-ফার্স্ট: ১ কলাম */
        gap: 10px;
      }
      .tile {
        padding: 14px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
      }
      @media (min-width: 420px) {
        .grid {
          grid-template-columns: 1fr 1fr; /* প্রস্থ ৪২০px+ হলেই ২ কলাম! */
        }
        .tile {
          border-color: #22c55e;
        }
      }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="tile">কার্ড ১ (ব্রেকপয়েন্ট ৪২০px)</div>
      <div class="tile">কার্ড ২ (ডানে বা নিচে বসবে)</div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
HTML-এর \`<head>\`-এ **\`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`** না বসালে আসল মোবাইল ফোনে তোমার মিডিয়া কুয়েরি কাজই করবে না! মোবাইল ব্রাউজার তখন পুরো পেজ জুম-আউট করে নিজেকে \`980px\` ডেস্কটপ ভাবতে থাকে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `**CSS Media Queries (\`@media\`)** conditionally apply stylesheet rules based on viewport width, orientation, or user preferences—allowing a single HTML document to display a clean 1-column stack on phones and a multi-column grid on tablets and desktops.

## Mobile-first breakpoint cheat-sheet

| Breakpoint | Activates when viewport is... | Target screens |
| --- | --- | --- |
| Base styles *(no media query)* | Always (start mobile-first!) | Phones (\`< 640px\`) |
| \`@media (min-width: 640px)\` | \`640px\` or wider | Large phones / small tablets |
| \`@media (min-width: 768px)\` | \`768px\` or wider | Tablets / compact laptops |
| \`@media (min-width: 1024px)\` | \`1024px\` or wider | Full desktop displays |

## Watch a responsive 1-to-2 column grid adapt

Mobile-first starts with \`1fr\`, and once the preview pane is at least \`420px\` wide, \`@media (min-width: 420px)\` switches to two green-bordered columns:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .grid {
        display: grid;
        grid-template-columns: 1fr; /* Mobile-first single column */
        gap: 10px;
      }
      .tile {
        padding: 14px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
      }
      @media (min-width: 420px) {
        .grid {
          grid-template-columns: 1fr 1fr; /* Switches at 420px+ */
        }
        .tile {
          border-color: #22c55e;
        }
      }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="tile">Card 1 (adapts at 420px)</div>
      <div class="tile">Card 2 (stacks or sits right)</div>
    </div>
  </body>
</html>
\`\`\`

[[warn]]
Always include **\`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`** inside HTML \`<head>\`. Without it, mobile browsers zoom out to emulate a tiny ~980px desktop screen and your mobile \`@media\` breakpoints never fire!
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'আসল স্মার্টফোনে CSS Media Query সঠিকভাবে কাজ করানোর জন্য HTML `<head>`-এ কোন মেটা ট্যাগটি থাকা অপরিহার্য?',
        questionEn: 'Which HTML `<head>` tag is required so CSS media queries evaluate true phone screen widths instead of zoomed-out desktop layout?',
        explanationBn: '`<meta name="viewport" content="width=device-width, initial-scale=1.0">` ব্রাউজারকে ফোনের আসল প্রস্থ অনুযায়ী স্কেল করতে বলে।',
        explanationEn: '`<meta name="viewport" content="width=device-width, initial-scale=1.0">` instructs mobile browsers to match CSS width to device pixels.',
        options: [
          { textBn: '`<meta name="viewport" content="width=device-width, initial-scale=1.0">`', textEn: '`<meta name="viewport" content="width=device-width, initial-scale=1.0">`', isCorrect: true },
          { textBn: '`<meta name="responsive" content="true">`', textEn: '`<meta name="responsive" content="true">`', isCorrect: false },
          { textBn: '`<meta charset="responsive-utf8">`', textEn: '`<meta charset="responsive-utf8">`', isCorrect: false },
          { textBn: '`<link rel="media-query">`', textEn: '`<link rel="media-query">`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মোবাইল-ফার্স্ট ডিজাইনে স্ক্রিন যখন অন্তত `768px` বা তার চেয়ে বড় হবে তখন ২ কলাম চালু করতে কোন মিডিয়া কুয়েরি লিখবে?',
        questionEn: 'In mobile-first CSS, which media query enables two columns once the viewport is `768px` or wider?',
        explanationBn: 'মোবাইল-ফার্স্ট পদ্ধতিতে `min-width: 768px` ব্যবহার করা হয়, অর্থাৎ প্রস্থ ৭৬৮px ও তার ওপরে গেলে নিয়মটি চালু হবে।',
        explanationEn: 'Mobile-first stylesheets scale upward using `(min-width: 768px)`.',
        options: [
          { textBn: '@media (min-width: 768px)', textEn: '@media (min-width: 768px)', isCorrect: true },
          { textBn: '@media (max-width: 768px)', textEn: '@media (max-width: 768px)', isCorrect: false },
          { textBn: '@media (width < 768px)', textEn: '@media (width < 768px)', isCorrect: false },
          { textBn: '@screen (min: 768px)', textEn: '@screen (min: 768px)', isCorrect: false },
        ],
      },
    ],
  },
]
