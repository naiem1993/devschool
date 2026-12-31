import type { TailwindChapterDef } from './types'

export const TAILWIND_BATCH_02: TailwindChapterDef[] = [
  {
    slug: 'typography',
    groupKey: 'tw-layout',
    sortOrder: 6,
    titleBn: 'Typography ও Fonts',
    titleEn: 'Typography & Fonts',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ওয়েবসাইটের ৮০% কনটেন্টই হলো লেখা — তাই ফন্টের সাইজ, ওজন আর লাইনের ফাঁকা জায়গা ঠিক থাকলে সাধারণ ডিজাইনও দারুণ ঝকঝকে লাগে।

## সবচেয়ে দরকারি Typography ক্লাস

| কাজ | ক্লাস উদাহরণ |
|---|---|
| ফন্ট সাইজ | \`text-xs\`, \`text-sm\`, \`text-base\`, \`text-xl\`, \`text-3xl\` |
| ফন্ট ওজন | \`font-normal\`, \`font-medium\`, \`font-semibold\`, \`font-bold\` |
| লাইন হাইট | \`leading-tight\`, \`leading-normal\`, \`leading-relaxed\` |
| অক্ষরের ফাঁক | \`tracking-tight\`, \`tracking-wide\`, \`tracking-widest\` |
| অ্যালাইন ও ডেকোরেশন | \`text-center\`, \`uppercase\`, \`truncate\`, \`line-through\` |

[[tip]]
লম্বা আর্টিকেল বা প্যারাগ্রাফ পড়তে আরামদায়ক করতে \`leading-relaxed\` (1.625) আর \`max-w-prose\` (প্রায় 65 অক্ষর চওড়া) ব্যবহার করো।
[[/tip]]

## TryIt: টাইপোগ্রাফি হায়ারার্কি প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f1f5f9; }
  .card { max-width: 420px; }
  .eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #38bdf8; }
  h2 { margin: 6px 0 8px; font-size: 26px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; color: #fff; }
  p { margin: 0 0 10px; font-size: 14px; line-height: 1.65; color: #cbd5e1; }
  .clip { max-width: 220px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 12px; color: #94a3b8; }
</style>

<article class="card">
  <div class="eyebrow">Tailwind Guide</div>
  <h2>পরিষ্কার লেখাই ভালো ডিজাইন</h2>
  <p>সঠিক সাইজ, ওজন এবং লাইন-হাইট ব্যবহার করলে ইউজার চোখ না ক্লান্ত করেই পুরো লেসন পড়ে শেষ করতে পারবে।</p>
  <div class="clip">খুব লম্বা একটি লাইন যা truncate দিয়ে ডট ডট করে কাটা হয়েছে</div>
</article>
\`\`\`

[[warn]]
পুরো প্যারাগ্রাফে \`tracking-widest\` বা \`uppercase\` দিও না — ওটা ছোট লেবেল/ব্যাজের জন্য, লম্বা পড়ার টেক্সটের জন্য নয়।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Most of the web is words. Dialing in size, weight, line height, and letter spacing makes even a plain white box feel thoughtfully designed.

## Everyday Typography Utilities

| Purpose | Classes |
|---|---|
| Size | \`text-xs\`, \`text-sm\`, \`text-base\`, \`text-xl\`, \`text-3xl\` |
| Weight | \`font-normal\`, \`font-medium\`, \`font-semibold\`, \`font-bold\` |
| Line height | \`leading-tight\`, \`leading-normal\`, \`leading-relaxed\` |
| Letter spacing | \`tracking-tight\`, \`tracking-wide\`, \`tracking-widest\` |
| Alignment & overflow | \`text-center\`, \`uppercase\`, \`truncate\`, \`line-through\` |

[[tip]]
For comfortable body copy, combine \`leading-relaxed\` with \`max-w-prose\` so lines stay around 65 characters wide instead of stretching across ultrawide monitors.
[[/tip]]

## Try Typography Hierarchy Live

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f1f5f9; }
  .card { max-width: 420px; }
  .eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #38bdf8; }
  h2 { margin: 6px 0 8px; font-size: 26px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; color: #fff; }
  p { margin: 0 0 10px; font-size: 14px; line-height: 1.65; color: #cbd5e1; }
  .clip { max-width: 220px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 12px; color: #94a3b8; }
</style>

<article class="card">
  <div class="eyebrow">Tailwind Guide</div>
  <h2>Readable Text Wins Every Time</h2>
  <p>Clear hierarchy between eyebrows, headings, and relaxed body copy guides the reader straight to what matters.</p>
  <div class="clip">A very long filename that safely truncates with an ellipsis</div>
</article>
\`\`\`

[[warn]]
Save \`uppercase\` and \`tracking-widest\` for tiny labels or eyebrows — using them on full paragraphs quickly wears out your readers.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'এক লাইনে লম্বা টেক্সট কেটে শেষে `...` (ellipsis) দেখাতে কোন Tailwind ক্লাসটি ব্যবহার করবে?',
        questionEn: 'Which Tailwind utility clips overflowing single-line text with an ellipsis (`...`)?',
        explanationBn: '`truncate` একসাথে `overflow: hidden`, `text-overflow: ellipsis`, ও `white-space: nowrap` প্রয়োগ করে।',
        explanationEn: '`truncate` combines `overflow: hidden`, `text-overflow: ellipsis`, and `white-space: nowrap`.',
        options: [
          { textBn: '`truncate`', textEn: '`truncate`', isCorrect: true },
          { textBn: '`leading-none`', textEn: '`leading-none`', isCorrect: false },
          { textBn: '`tracking-tight`', textEn: '`tracking-tight`', isCorrect: false },
          { textBn: '`font-thin`', textEn: '`font-thin`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'বড় হেডিংয়ের দুই লাইনের মাঝে ফাঁকা জায়গা কমাতে ও পড়ার প্যারাগ্রাফে ফাঁকা বাড়াতে কোন দুটি ক্লাস ভালো মানায়?',
        questionEn: 'Which pair works well for tight display headings and airy body paragraphs?',
        explanationBn: 'বড় হেডিংয়ে `leading-tight` সুন্দর কম্প্যাক্ট দেখায়, আর প্যারাগ্রাফে `leading-relaxed` পড়তে আরামদায়ক করে।',
        explanationEn: 'Display headings stay crisp with `leading-tight`, while body paragraphs breathe nicely with `leading-relaxed`.',
        options: [
          { textBn: 'হেডিংয়ে `leading-tight`, প্যারাগ্রাফে `leading-relaxed`', textEn: '`leading-tight` for headings, `leading-relaxed` for body copy', isCorrect: true },
          { textBn: 'উভয় ক্ষেত্রেই `font-black`', textEn: '`font-black` for both', isCorrect: false },
          { textBn: 'হেডিংয়ে `tracking-widest`, প্যারাগ্রাফে `italic`', textEn: '`tracking-widest` for headings, `italic` for body copy', isCorrect: false },
          { textBn: 'হেডিংয়ে `uppercase`, প্যারাগ্রাফে `line-through`', textEn: '`uppercase` for headings, `line-through` for body copy', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'borders-shadows',
    groupKey: 'tw-layout',
    sortOrder: 7,
    titleBn: 'Borders, Radius ও Shadows',
    titleEn: 'Borders, Radius & Shadows',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কার্ড, বাটন এবং ইনপুট ফিল্ডকে ব্যাকগ্রাউন্ড থেকে আলাদা করে দেখাতে **বর্ডার**, **গোল কর্নার (radius)** আর **শ্যাডো** জাদুর মতো কাজ করে।

## সাধারণ ক্লাস তালিকা

| বৈশিষ্ট্য | ক্লাস উদাহরণ |
|---|---|
| বর্ডার প্রস্থ | \`border\` (1px), \`border-2\`, \`border-t\`, \`border-b\` |
| বর্ডার রঙ | \`border-slate-700\`, \`border-emerald-500/40\` |
| গোল কর্নার | \`rounded-md\`, \`rounded-xl\`, \`rounded-2xl\`, \`rounded-full\` |
| শ্যাডো | \`shadow-sm\`, \`shadow-md\`, \`shadow-xl\`, \`shadow-emerald-500/20\` |
| ফোকাস রিং | \`ring-2 ring-sky-500 ring-offset-2\` |

[[important]]
\`ring-2\` আসল CSS \`box-shadow\` দিয়ে রিং আঁকে — তাই \`border-2\`-এর মতো এলিমেন্টের সাইজ নড়িয়ে দেয় না (layout shift হয় না)!
[[/important]]

## TryIt: কার্ড ও রিং স্টাইল প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; display: flex; gap: 14px; flex-wrap: wrap; }
  .card {
    width: 170px; padding: 16px; border-radius: 16px;
    background: #1e293b; border: 1px solid #334155;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
  }
  .card.ring { box-shadow: 0 0 0 2px #38bdf8, 0 10px 25px rgba(56, 189, 248, 0.2); }
  .pill { display: inline-block; margin-top: 10px; padding: 4px 10px; border-radius: 999px; background: #0ea5e9; color: #082f49; font-size: 11px; font-weight: 700; }
</style>

<div class="card">
  <strong>সাধারণ কার্ড</strong>
  <div class="pill">rounded-2xl</div>
</div>
<div class="card ring">
  <strong>সিলেক্টেড কার্ড</strong>
  <div class="pill">ring-2</div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Crisp borders, soft radii, and subtle shadows give interfaces depth without screaming for attention. Tailwind lets you dial each layer independently.

## Key Utility Families

| Feature | Classes |
|---|---|
| Border width | \`border\` (1px), \`border-2\`, \`border-t\`, \`border-b\` |
| Border color | \`border-slate-700\`, \`border-emerald-500/40\` |
| Border radius | \`rounded-md\`, \`rounded-xl\`, \`rounded-2xl\`, \`rounded-full\` |
| Drop shadows | \`shadow-sm\`, \`shadow-md\`, \`shadow-xl\`, \`shadow-emerald-500/20\` |
| Rings | \`ring-2 ring-sky-500 ring-offset-2\` |

[[important]]
\`ring-2\` renders with \`box-shadow\` rather than border width — meaning hovering or selecting a card highlights it cleanly with **zero layout shift**.
[[/important]]

## Try Borders, Radii, and Rings Live

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; display: flex; gap: 14px; flex-wrap: wrap; }
  .card {
    width: 170px; padding: 16px; border-radius: 16px;
    background: #1e293b; border: 1px solid #334155;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
  }
  .card.ring { box-shadow: 0 0 0 2px #38bdf8, 0 10px 25px rgba(56, 189, 248, 0.2); }
  .pill { display: inline-block; margin-top: 10px; padding: 4px 10px; border-radius: 999px; background: #0ea5e9; color: #082f49; font-size: 11px; font-weight: 700; }
</style>

<div class="card">
  <strong>Standard Card</strong>
  <div class="pill">rounded-2xl</div>
</div>
<div class="card ring">
  <strong>Selected Card</strong>
  <div class="pill">ring-2</div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো বাটন বা অ্যাভাটারকে পুরোপুরি গোল (pill বা circle) করতে কোন ক্লাসটি লাগে?',
        questionEn: 'Which class turns a square avatar or badge into a full circle/pill shape?',
        explanationBn: '`rounded-full` মানে `border-radius: 9999px;` — যা স্কোয়ার বক্সকে বৃত্ত এবং আয়তক্ষেত্রকে পিল শেপ দেয়।',
        explanationEn: '`rounded-full` applies `border-radius: 9999px`, producing circles for squares and pills for rectangles.',
        options: [
          { textBn: '`rounded-full`', textEn: '`rounded-full`', isCorrect: true },
          { textBn: '`rounded-none`', textEn: '`rounded-none`', isCorrect: false },
          { textBn: '`border-full`', textEn: '`border-full`', isCorrect: false },
          { textBn: '`shadow-full`', textEn: '`shadow-full`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'হোভার বা সিলেক্ট অবস্থায় `border-2`-এর বদলে `ring-2` ব্যবহার করা সুবিধাজনক কেন?',
        questionEn: 'Why is `ring-2` often nicer than swapping `border` to `border-2` on hover or selection?',
        explanationBn: '`ring-2` box-shadow দিয়ে আঁকা হয় বলে এলিমেন্টের আসল সাইজ ১ পিক্সেলও নড়ে না।',
        explanationEn: 'Because `ring-2` uses `box-shadow`, it avoids adding layout width and prevents UI jitter.',
        options: [
          { textBn: 'লেআউট শিফট (সাইজ নড়ে যাওয়া) হয় না', textEn: 'It prevents layout shift since it uses `box-shadow`', isCorrect: true },
          { textBn: 'রঙ সবসময় কালো থাকে', textEn: 'It forces a monochrome palette', isCorrect: false },
          { textBn: 'CSS ফাইল ছাড়াই চলে', textEn: 'It works without CSS', isCorrect: false },
          { textBn: 'স্ক্রিন রিডার হাইড করে দেয়', textEn: 'It hides elements from screen readers', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'flexbox',
    groupKey: 'tw-layout',
    sortOrder: 8,
    titleBn: 'Flexbox Layout',
    titleEn: 'Flexbox Layout',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `নেভবারে লোগো বাঁয়ে আর বাটন ডানে রাখা, কিংবা কোনো আইকনকে ঠিক মাঝখানে বসানো — এক-মাত্রিক (সারি বা কলাম) লেআউটের জন্য Tailwind-এর **Flexbox** ক্লাসগুলো সবচেয়ে বেশি কাজে লাগে।

## সবচেয়ে ব্যবহৃত Flexbox ক্লাস

| কাজ | Tailwind ক্লাস |
|---|---|
| Flex চালু করা | \`flex\` |
| দিক বদলানো | \`flex-row\`, \`flex-col\`, \`flex-wrap\` |
| অনুভূমিক সাজানো | \`justify-start\`, \`justify-center\`, \`justify-between\` |
| উল্লম্ব সাজানো | \`items-start\`, \`items-center\`, \`items-stretch\` |
| চাইল্ডের ফাঁকা জায়গা | \`gap-2\`, \`gap-4\`, \`gap-6\` |
| বাকি জায়গা দখল | \`flex-1\` |

[[tip]]
কোনো বক্সের ভেতরে কোনো লেখা বা আইকনকে একদম মাঝখানে আনতে মনে রাখো এই ৩ ক্লাসের মন্ত্র: **\`flex items-center justify-center\`**!
[[/tip]]

## TryIt: নেভবার ও সেন্টার্ড বক্স প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; border-radius: 12px;
    background: #1e293b; border: 1px solid #334155;
    margin-bottom: 14px;
  }
  .links { display: flex; gap: 14px; font-size: 13px; color: #cbd5e1; }
  .cta { padding: 6px 12px; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: 700; font-size: 12px; }
  .center {
    display: flex; align-items: center; justify-content: center;
    height: 80px; border-radius: 12px; border: 1px dashed #38bdf8;
    font-size: 13px; color: #7dd3fc;
  }
</style>

<header class="nav">
  <strong>DevSchool</strong>
  <nav class="links"><span>কোর্স</span><span>কুইজ</span></nav>
  <span class="cta">লগইন</span>
</header>
<div class="center">flex items-center justify-center</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Putting a logo on the left and buttons on the right, stacking a card body, or centering an icon in a badge — one-dimensional layouts are where **Flexbox** shines in Tailwind.

## Core Flex Utilities

| Goal | Tailwind Class |
|---|---|
| Enable Flex | \`flex\` |
| Direction & wrap | \`flex-row\`, \`flex-col\`, \`flex-wrap\` |
| Main axis alignment | \`justify-start\`, \`justify-center\`, \`justify-between\` |
| Cross axis alignment | \`items-start\`, \`items-center\`, \`items-stretch\` |
| Spacing between items | \`gap-2\`, \`gap-4\`, \`gap-6\` |
| Fill remaining space | \`flex-1\` |

[[tip]]
Need dead-center alignment inside a box? Reach for **\`flex items-center justify-center\`** — three words, zero guesswork.
[[/tip]]

## Try a Flex Navbar & Centered Box Live

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; border-radius: 12px;
    background: #1e293b; border: 1px solid #334155;
    margin-bottom: 14px;
  }
  .links { display: flex; gap: 14px; font-size: 13px; color: #cbd5e1; }
  .cta { padding: 6px 12px; border-radius: 8px; background: #22c55e; color: #052e16; font-weight: 700; font-size: 12px; }
  .center {
    display: flex; align-items: center; justify-content: center;
    height: 80px; border-radius: 12px; border: 1px dashed #38bdf8;
    font-size: 13px; color: #7dd3fc;
  }
</style>

<header class="nav">
  <strong>DevSchool</strong>
  <nav class="links"><span>Courses</span><span>Quizzes</span></nav>
  <span class="cta">Sign In</span>
</header>
<div class="center">flex items-center justify-center</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি নেভবারে লোগোকে একদম বাম পাশে এবং বাটনকে একদম ডান পাশে পাঠাতে কোন ক্লাসটি সবচেয়ে উপযুক্ত?',
        questionEn: 'Which utility pushes a navbar logo to the far left and action buttons to the far right?',
        explanationBn: '`justify-between` প্রথম ও শেষ চাইল্ডকে দুই প্রান্তে সরিয়ে মাঝখানের ফাঁকা জায়গা সমানভাবে ভাগ করে দেয়।',
        explanationEn: '`justify-between` anchors the first and last flex items at opposite ends of the container.',
        options: [
          { textBn: '`justify-between`', textEn: '`justify-between`', isCorrect: true },
          { textBn: '`items-center`', textEn: '`items-center`', isCorrect: false },
          { textBn: '`flex-col`', textEn: '`flex-col`', isCorrect: false },
          { textBn: '`gap-0`', textEn: '`gap-0`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি Flex রো-এর ভেতরে কোনো `<input>`-কে বাকি সব ফাঁকা জায়গা দখল করতে দিতে কোন ক্লাসটি ব্যবহার করবে?',
        questionEn: 'Which utility makes an `<input>` inside a flex row expand to fill all remaining space?',
        explanationBn: '`flex-1` (`flex: 1 1 0%`) ইনপুটটিকে বাকি অবশিষ্ট প্রস্থ দখল করতে বলে।',
        explanationEn: '`flex-1` grows the element smoothly to consume whatever horizontal space remains.',
        options: [
          { textBn: '`flex-1`', textEn: '`flex-1`', isCorrect: true },
          { textBn: '`flex-wrap`', textEn: '`flex-wrap`', isCorrect: false },
          { textBn: '`justify-center`', textEn: '`justify-center`', isCorrect: false },
          { textBn: '`shrink-0`', textEn: '`shrink-0`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'grid',
    groupKey: 'tw-layout',
    sortOrder: 9,
    titleBn: 'CSS Grid Layout',
    titleEn: 'CSS Grid Layout',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কার্ড গ্যালারি, প্রাইসিং টেবিল বা ড্যাশবোর্ড স্ট্যাটস — যেখানে সারি আর কলাম দুদিকেই সমান বিন্যাস দরকার, সেখানে **Tailwind Grid** দিয়ে কয়েক সেকেন্ডেই সাজানো যায়।

## সাধারণ Grid ক্লাসসমূহ

| ক্লাস | কাজ |
|---|---|
| \`grid grid-cols-1\` | মোবাইলে ১ কলাম |
| \`sm:grid-cols-2\` | ট্যাবলেটে ২ কলাম |
| \`lg:grid-cols-3\` | ডেস্কটপে ৩ কলাম |
| \`gap-4\` / \`gap-6\` | সারি ও কলামের মাঝে সমান ফাঁকা |
| \`col-span-2\` | একটি কার্ডকে ২ কলাম চওড়া করে |

## TryIt: ৩-কলাম কার্ড গ্রিড ও \`col-span-2\`

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .tile { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-size: 13px; text-align: center; }
  .wide { grid-column: span 2; background: #0c4a6e; border-color: #0ea5e9; font-weight: 700; }
</style>

<div class="grid">
  <div class="tile wide">col-span-2 (ফিচারড কার্ড)</div>
  <div class="tile">কার্ড ২</div>
  <div class="tile">কার্ড ৩</div>
  <div class="tile">কার্ড ৪</div>
  <div class="tile">কার্ড ৫</div>
</div>
\`\`\`

[[tip]]
সবসময় **মোবাইল-ফার্স্ট** নিয়ম মেনে শুরু করবে: \`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3\` — তাহলে ফোনে কার্ডগুলো চাপাচাপি না হয়ে সুন্দরভাবে নিচে নিচে দেখাবে।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `For card galleries, pricing tiers, and dashboard KPI rows — anywhere rows and columns need to align in two dimensions — **Tailwind Grid** keeps layout markup short and expressive.

## Core Grid Utilities

| Class | Effect |
|---|---|
| \`grid grid-cols-1\` | Single column on phones |
| \`sm:grid-cols-2\` | Two columns on tablets |
| \`lg:grid-cols-3\` | Three columns on desktops |
| \`gap-4\` / \`gap-6\` | Equal row and column gutters |
| \`col-span-2\` | Spans an item across two columns |

## Try a 3-Column Grid with \`col-span-2\`

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .tile { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-size: 13px; text-align: center; }
  .wide { grid-column: span 2; background: #0c4a6e; border-color: #0ea5e9; font-weight: 700; }
</style>

<div class="grid">
  <div class="tile wide">col-span-2 (Featured)</div>
  <div class="tile">Card 2</div>
  <div class="tile">Card 3</div>
  <div class="tile">Card 4</div>
  <div class="tile">Card 5</div>
</div>
\`\`\`

[[tip]]
Start mobile-first with \`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3\` so phone users never get squished three-column text.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি ৩-কলামের গ্রিডে প্রথম কার্ডটিকে ২টি কলামের সমান চওড়া করতে কোন ক্লাসটি লিখবে?',
        questionEn: 'Which class stretches a featured card across two columns inside a 3-column grid?',
        explanationBn: '`col-span-2` CSS-এ `grid-column: span 2 / span 2;` প্রয়োগ করে কার্ডটিকে ২ কলাম চওড়া করে।',
        explanationEn: '`col-span-2` spans an item across two horizontal grid tracks.',
        options: [
          { textBn: '`col-span-2`', textEn: '`col-span-2`', isCorrect: true },
          { textBn: '`grid-cols-2`', textEn: '`grid-cols-2`', isCorrect: false },
          { textBn: '`w-2`', textEn: '`w-2`', isCorrect: false },
          { textBn: '`gap-2`', textEn: '`gap-2`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফোনে ১ কলাম, ট্যাবলেটে ২ কলাম এবং বড় স্ক্রিনে ৪ কলাম গ্রিডের সঠিক Tailwind ক্লাস কোনটি?',
        questionEn: 'Which classes create a 1-column mobile, 2-column tablet, and 4-column desktop grid?',
        explanationBn: 'Tailwind মোবাইল-ফার্স্ট, তাই বেস `grid-cols-1` লিখে `md:grid-cols-2 lg:grid-cols-4` দিয়ে বড় স্ক্রিন ওভাররাইড করা হয়।',
        explanationEn: 'Start with `grid-cols-1` as the mobile default, then step up with `md:grid-cols-2 lg:grid-cols-4`.',
        options: [
          { textBn: '`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4`', textEn: '`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4`', isCorrect: true },
          { textBn: '`flex flex-1 flex-2 flex-4`', textEn: '`flex flex-1 flex-2 flex-4`', isCorrect: false },
          { textBn: '`grid-cols-4 sm:grid-cols-2`', textEn: '`grid-cols-4 sm:grid-cols-2`', isCorrect: false },
          { textBn: '`col-1 col-2 col-4`', textEn: '`col-1 col-2 col-4`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'positioning-zindex',
    groupKey: 'tw-layout',
    sortOrder: 10,
    titleBn: 'Display, Position ও Z-Index',
    titleEn: 'Display, Position & Z-Index',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কার্ডের কোণায় ছোট *"NEW"* ব্যাজ বসানো, পেজ স্ক্রল করলেও হেডার উপরে আটকে রাখা (\`sticky\`), কিংবা মোডালকে সবার উপরে দেখানো (\`fixed inset-0 z-50\`) — সবই করা হয় **Position ও Z-Index** ক্লাস দিয়ে।

## দরকারি Position ক্লাস

| ক্লাস | আচরণ |
|---|---|
| \`relative\` | চাইল্ড \`absolute\` এলিমেন্টের জন্য সীমানা ঠিক করে |
| \`absolute top-2 right-2\` | প্যারেন্টের উপরের-ডান কোণায় বসায় |
| \`sticky top-0\` | স্ক্রলের সময় উপরে আটকে থাকে |
| \`fixed inset-0\` | পুরো স্ক্রিন জুড়ে মোডাল/ব্যাকড্রপ দেখায় |
| \`z-10\`, \`z-40\`, \`z-50\` | কোন লেয়ার কার উপরে থাকবে |

[[warn]]
প্যারেন্ট বক্সে \`relative\` দিতে ভুলে গেলে \`absolute top-2 right-2\` ব্যাজটি কার্ডের বদলে পুরো ব্রাউজার উইন্ডোর কোণায় উড়ে যাবে!
[[/warn]]

## TryIt: কার্ডের কোণায় \`absolute\` ব্যাজ

\`\`\`html
<style>
  body { margin: 0; padding: 24px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .card {
    position: relative;
    max-width: 260px; padding: 20px; border-radius: 14px;
    background: #1e293b; border: 1px solid #334155;
  }
  .badge {
    position: absolute; top: -10px; right: 14px; z-index: 10;
    padding: 3px 10px; border-radius: 999px;
    background: #22c55e; color: #052e16;
    font-size: 11px; font-weight: 800;
  }
</style>

<!-- relative > absolute -top-2.5 right-3.5 z-10 -->
<div class="card">
  <span class="badge">NEW</span>
  <h3 style="margin:0 0 6px;">Pro Course</h3>
  <p style="margin:0; font-size:13px; color:#cbd5e1;">প্যারেন্টে <code>relative</code> থাকায় ব্যাজটি ঠিক কোণায় বসেছে।</p>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Pinning a *"NEW"* badge to a card corner, keeping a header stuck at the top while scrolling, or dimming the whole viewport behind a modal all come down to **position and z-index** utilities.

## Essential Position Classes

| Class | Behavior |
|---|---|
| \`relative\` | Creates an anchor box for \`absolute\` children |
| \`absolute top-2 right-2\` | Pins an element to its parent’s top-right corner |
| \`sticky top-0\` | Scrolls normally until hitting the top edge, then sticks |
| \`fixed inset-0\` | Covers the entire browser viewport (modals/backdrops) |
| \`z-10\`, \`z-40\`, \`z-50\` | Controls stacking order between overlapping layers |

[[warn]]
Forget \`relative\` on the parent card and your \`absolute\` badge escapes straight to the corner of the browser window!
[[/warn]]

## Try an Anchored Corner Badge Live

\`\`\`html
<style>
  body { margin: 0; padding: 24px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .card {
    position: relative;
    max-width: 260px; padding: 20px; border-radius: 14px;
    background: #1e293b; border: 1px solid #334155;
  }
  .badge {
    position: absolute; top: -10px; right: 14px; z-index: 10;
    padding: 3px 10px; border-radius: 999px;
    background: #22c55e; color: #052e16;
    font-size: 11px; font-weight: 800;
  }
</style>

<!-- relative > absolute -top-2.5 right-3.5 z-10 -->
<div class="card">
  <span class="badge">NEW</span>
  <h3 style="margin:0 0 6px;">Pro Course</h3>
  <p style="margin:0; font-size:13px; color:#cbd5e1;">With <code>relative</code> on the card, the badge hugs the corner.</p>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো কার্ডের ভেতরের `absolute` ব্যাজকে সেই কার্ডের সীমানার মধ্যেই আটকে রাখতে প্যারেন্টে কোন ক্লাসটি দিতে হবে?',
        questionEn: 'Which class must go on a parent card to anchor an `absolute` corner badge inside it?',
        explanationBn: '`relative` প্যারেন্টকে পজিশনিং কনটেক্সট বানায়, ফলে ভেতরের `absolute` চাইল্ড সেই কার্ডের সাপেক্ষেই অবস্থান নেয়।',
        explanationEn: '`relative` creates a containing block so child `absolute` offsets measure from the card itself.',
        options: [
          { textBn: '`relative`', textEn: '`relative`', isCorrect: true },
          { textBn: '`static`', textEn: '`static`', isCorrect: false },
          { textBn: '`z-0`', textEn: '`z-0`', isCorrect: false },
          { textBn: '`hidden`', textEn: '`hidden`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'পুরো স্ক্রিন জুড়ে একটি মোডাল ব্যাকড্রপ বসাতে কোন শর্টহ্যান্ড ক্লাস কম্বিনেশন ব্যবহার করা হয়?',
        questionEn: 'Which utility pair stretches a modal backdrop over the entire browser viewport?',
        explanationBn: '`fixed inset-0` একসাথে `position: fixed; top: 0; right: 0; bottom: 0; left: 0;` প্রয়োগ করে।',
        explanationEn: '`fixed inset-0` pins all four edges to the viewport for overlays and modal backdrops.',
        options: [
          { textBn: '`fixed inset-0`', textEn: '`fixed inset-0`', isCorrect: true },
          { textBn: '`sticky top-4`', textEn: '`sticky top-4`', isCorrect: false },
          { textBn: '`relative mx-auto`', textEn: '`relative mx-auto`', isCorrect: false },
          { textBn: '`block w-auto`', textEn: '`block w-auto`', isCorrect: false },
        ],
      },
    ],
  },
]
