import type { TailwindChapterDef } from './types'

export const TAILWIND_BATCH_04: TailwindChapterDef[] = [
  {
    slug: 'forms-inputs',
    groupKey: 'tw-real-world',
    sortOrder: 16,
    titleBn: 'Styling Forms & Validation',
    titleEn: 'Styling Forms & Validation',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ব্রাউজারের ডিফল্ট ফর্ম ইনপুট দেখতে এখনো নব্বইয়ের দশকের মতো! Tailwind দিয়ে আলাদা CSS না লিখেই **\`focus:\`**, **\`placeholder:\`**, **\`accent-\`**, ও **\`invalid:\`** ব্যবহার করে পরিষ্কার, অ্যাক্সেসিবল লগইন বা সাইন-আপ ফর্ম বানানো যায় কয়েক মিনিটেই।

## জরুরি Form Utility চিটশিট

| ক্লাস | কাজ |
|---|---|
| \`focus:outline-none focus:ring-2 focus:ring-sky-500\` | ক্লিক করলে পরিষ্কার নীল রিং দেখায় |
| \`placeholder:text-slate-400\` | প্লেসহোল্ডার লেখার রঙ হালকা করে |
| \`accent-emerald-500\` | চেকবক্স ও রেডিও বাটনের ব্র্যান্ড রঙ |
| \`disabled:opacity-50 disabled:cursor-not-allowed\` | নিষ্ক্রিয় ইনপুট স্পষ্টভাবে বোঝায় |
| \`peer\` + \`peer-invalid:block\` | ভুল ইনপুট দিলে এরর মেসেজ দেখায় |

[[important]]
\`focus:outline-none\` ব্যবহার করলে **অবশ্যই** তার পাশে \`focus:ring-2\` বা \`focus:border-*\` দেবে। না হলে কীবোর্ড ইউজাররা বুঝতেই পারবে না কোন ফিল্ডে কার্সর আছে।
[[/important]]

## বাস্তব Tailwind ইনপুট কোড

\`\`\`text
<label class="block text-sm font-medium text-slate-200">
  Email
  <input
    type="email"
    required
    placeholder="name@example.com"
    class="peer mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40 invalid:border-rose-500"
  />
  <span class="mt-1 hidden text-xs text-rose-400 peer-invalid:block">
    সঠিক ইমেইল ঠিকানা লেখো।
  </span>
</label>
\`\`\`

## TryIt: লাইভ ফর্ম ভ্যালিডেশন প্রিভিউ

নিচের বক্সে ইমেইল টাইপ করে দেখো — ভুল ফরম্যাটে লাল বর্ডার আর সঠিক ফরম্যাটে পরিষ্কার ফোকাস রিং দেখতে পাবে!

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  form { max-width: 320px; display: grid; gap: 14px; background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 18px; }
  label { display: block; font-size: 13px; font-weight: 600; color: #cbd5e1; }
  input[type="email"] {
    margin-top: 6px; width: 100%; box-sizing: border-box;
    border-radius: 8px; border: 1px solid #475569; background: #0f172a;
    padding: 10px 12px; color: #fff; font-size: 14px;
  }
  input[type="email"]::placeholder { color: #64748b; }
  input[type="email"]:focus { outline: none; border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56,189,248,0.28); }
  input[type="email"]:user-invalid { border-color: #f43f5e; }
  .err { display: none; margin-top: 5px; font-size: 12px; color: #fb7185; font-weight: 400; }
  input[type="email"]:user-invalid + .err { display: block; }
  .row { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #cbd5e1; }
  input[type="checkbox"] { accent-color: #10b981; width: 16px; height: 16px; }
  button {
    border: none; border-radius: 8px; padding: 10px 14px;
    background: #10b981; color: #022c22; font-weight: 700; font-size: 14px; cursor: pointer;
  }
  button:hover { background: #34d399; }
</style>

<!-- Tailwind: peer / focus:ring-2 / accent-emerald-500 -->
<form onsubmit="return false">
  <label>
    Email Address
    <input type="email" required placeholder="you@devschool.app" />
    <span class="err">সঠিক ইমেইল লেখো (যেমন: you@gmail.com)।</span>
  </label>
  <label class="row">
    <input type="checkbox" checked />
    <span>আমাকে মনে রাখো</span>
  </label>
  <button type="submit">লগইন করো</button>
</form>
\`\`\`

[[tip]]
শুধু \`invalid:\` দিলে পেজ লোড হতেই খালি ফিল্ড লাল দেখাতে পারে। বাস্তব প্রজেক্টে ইউজার টাইপ করার পর এরর দেখাতে \`user-invalid:\` বা JavaScript স্টেট ব্যবহার করা অনেক বেশি সুন্দর।
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Default browser inputs look stuck in 2005, and hand-writing CSS for every checkbox, focus ring, and error hint gets old fast. Tailwind handles input polish cleanly with **\`focus:\`**, **\`placeholder:\`**, **\`accent-\`**, and **\`peer-invalid:\`**.

## Core Form Utility Cheat Sheet

| Utility | Purpose |
|---|---|
| \`focus:outline-none focus:ring-2 focus:ring-sky-500\` | Draws a crisp visible focus halo |
| \`placeholder:text-slate-400\` | Softens hint text inside empty inputs |
| \`accent-emerald-500\` | Colors native checkboxes and radio buttons |
| \`disabled:opacity-50 disabled:cursor-not-allowed\` | Signals locked fields clearly |
| \`peer\` + \`peer-invalid:block\` | Reveals inline helper errors via CSS only |

[[important]]
Never drop \`focus:outline-none\` on an input without immediately adding a replacement like \`focus:ring-2\` or \`focus:border-sky-400\`. Keyboard users rely on that indicator to navigate forms.
[[/important]]

## Tailwind Markup Pattern

\`\`\`text
<label class="block text-sm font-medium text-slate-200">
  Email
  <input
    type="email"
    required
    placeholder="name@example.com"
    class="peer mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40 invalid:border-rose-500"
  />
  <span class="mt-1 hidden text-xs text-rose-400 peer-invalid:block">
    Enter a valid email address.
  </span>
</label>
\`\`\`

## Try Live Form Validation

Type a broken email like \`hello\` and click away, then fix it to \`hello@site.com\` to watch the focus ring and error state respond.

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  form { max-width: 320px; display: grid; gap: 14px; background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 18px; }
  label { display: block; font-size: 13px; font-weight: 600; color: #cbd5e1; }
  input[type="email"] {
    margin-top: 6px; width: 100%; box-sizing: border-box;
    border-radius: 8px; border: 1px solid #475569; background: #0f172a;
    padding: 10px 12px; color: #fff; font-size: 14px;
  }
  input[type="email"]::placeholder { color: #64748b; }
  input[type="email"]:focus { outline: none; border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56,189,248,0.28); }
  input[type="email"]:user-invalid { border-color: #f43f5e; }
  .err { display: none; margin-top: 5px; font-size: 12px; color: #fb7185; font-weight: 400; }
  input[type="email"]:user-invalid + .err { display: block; }
  .row { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #cbd5e1; }
  input[type="checkbox"] { accent-color: #10b981; width: 16px; height: 16px; }
  button {
    border: none; border-radius: 8px; padding: 10px 14px;
    background: #10b981; color: #022c22; font-weight: 700; font-size: 14px; cursor: pointer;
  }
  button:hover { background: #34d399; }
</style>

<!-- Tailwind: peer / focus:ring-2 / accent-emerald-500 -->
<form onsubmit="return false">
  <label>
    Email Address
    <input type="email" required placeholder="you@devschool.app" />
    <span class="err">Enter a valid email like you@gmail.com.</span>
  </label>
  <label class="row">
    <input type="checkbox" checked />
    <span>Keep me signed in</span>
  </label>
  <button type="submit">Sign In</button>
</form>
\`\`\`

[[tip]]
Plain \`invalid:\` turns required empty inputs red on first page load. Pair \`user-invalid:\` or React/JS touched state in production forms so users only see errors after interacting.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইনপুটে `focus:outline-none` দিলে অ্যাক্সেসিবিলিটি ঠিক রাখতে কোনটি অবশ্যই যোগ করা উচিত?',
        questionEn: 'When removing the browser outline with `focus:outline-none`, what should you always add back?',
        explanationBn: '`focus:ring-2` বা `focus:border-*` এর মতো দৃশ্যমান ইন্ডিকেটর দিলে কীবোর্ড ইউজাররা সহজে বুঝতে পারে কোন ফিল্ড সিলেক্ট করা আছে।',
        explanationEn: 'A visible indicator like `focus:ring-2` keeps keyboard navigation clear and accessible.',
        options: [
          { textBn: '`focus:ring-2` বা দৃশ্যমান বর্ডার পরিবর্তন', textEn: 'A visible alternative like `focus:ring-2` or border highlight', isCorrect: true },
          { textBn: '`cursor-pointer`', textEn: '`cursor-pointer`', isCorrect: false },
          { textBn: '`opacity-50`', textEn: '`opacity-50`', isCorrect: false },
          { textBn: '`hidden`', textEn: '`hidden`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইনপুটের ঠিক পরের `<span>` এরর মেসেজটি ইনপুট invalid হলে দেখানোর জন্য কোন জোড়া ক্লাস দরকার?',
        questionEn: 'Which utility pair shows a sibling error `<span>` when its preceding input becomes invalid?',
        explanationBn: 'ইনপুটে `peer` এবং পরের sibling `<span>`-এ `hidden peer-invalid:block` দিলে কোনো JS ছাড়াই এরর দেখানো যায়।',
        explanationEn: 'Mark the input as `peer`, then reveal the sibling message using `hidden peer-invalid:block`.',
        options: [
          { textBn: 'ইনপুটে `peer`, মেসেজে `hidden peer-invalid:block`', textEn: '`peer` on the input and `hidden peer-invalid:block` on the message', isCorrect: true },
          { textBn: 'ইনপুটে `group`, মেসেজে `hover:block`', textEn: '`group` on the input and `hover:block` on the message', isCorrect: false },
          { textBn: 'ইনপুটে `accent-rose-500`, মেসেজে `inline`', textEn: '`accent-rose-500` on the input and `inline` on the message', isCorrect: false },
          { textBn: 'দুটিতেই `required`', textEn: '`required` on both elements', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'cards-navbars',
    groupKey: 'tw-real-world',
    sortOrder: 17,
    titleBn: 'Cards, Badges & Navbars',
    titleEn: 'Cards, Badges & Navbars',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `প্রায় প্রতিটি আধুনিক ওয়েব অ্যাপ ঘুরে-ফিরে ৩টি ব্লকের উপর দাঁড়িয়ে থাকে: **sticky navbar**, **status badge**, এবং **balanced card**। Tailwind-এর \`flex\`, \`backdrop-blur\`, \`border\`, ও \`mt-auto\` মিলে এই তিনটি কম্পোনেন্ট খুব সহজেই প্রোডাকশন-মানের করা যায়।

## একটি পরিষ্কার Navbar-এর মূল কৌশল

- **\`sticky top-0 z-40\`** — স্ক্রল করলেও মেনু উপরে আটকে থাকবে।
- **\`bg-slate-950/80 backdrop-blur-md\`** — পেছনের লেখা হালকা ব্লার হয়ে কাঁচের মতো দেখাবে।
- **\`flex items-center justify-between\`** — লোগো বামে, লিংক ও বাটন ডানে।

## Card ফুটার সবসময় নিচে সমান রাখার ট্রিক

একই সারির ২–৩টি কার্ডে কারো বর্ণনা ছোট, কারো বড় হতেই পারে। কার্ডে **\`flex h-full flex-col\`** এবং বাটন/ফুটারে **\`mt-auto\`** দাও — সব বাটন নিচে এক সরলরেখায় বসে যাবে!

\`\`\`text
<header class="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
  <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
    <a href="#" class="font-bold text-white">DevSchool</a>
    <nav class="flex items-center gap-4 text-sm text-slate-300">
      <a href="#courses" class="hover:text-white">Courses</a>
      <span class="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">New</span>
    </nav>
  </div>
</header>
\`\`\`

## TryIt: Navbar + Balanced Cards

স্ক্রল করে দেখো নেভবার কীভাবে উপরে আটকে থাকে এবং দুই কার্ডের বাটন একদম সমান লাইনে বসে আছে।

\`\`\`html
<style>
  body { margin: 0; background: #020617; font-family: system-ui, sans-serif; color: #f8fafc; }
  header {
    position: sticky; top: 0; z-index: 40;
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 18px;
    background: rgba(2, 6, 23, 0.82); backdrop-filter: blur(8px);
    border-bottom: 1px solid #1e293b;
  }
  .brand { font-weight: 800; font-size: 15px; color: #fff; text-decoration: none; }
  .badge {
    display: inline-block; border-radius: 999px;
    background: rgba(16, 185, 129, 0.16); border: 1px solid rgba(16, 185, 129, 0.35);
    color: #6ee7b7; padding: 2px 9px; font-size: 11px; font-weight: 700;
  }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 16px; }
  .card {
    display: flex; flex-direction: column; height: 100%; box-sizing: border-box;
    border-radius: 14px; border: 1px solid #334155; background: #0f172a; padding: 14px;
  }
  .card h3 { margin: 8px 0 4px; font-size: 15px; }
  .card p { margin: 0 0 14px; font-size: 12px; color: #94a3b8; line-height: 1.5; }
  .cta {
    margin-top: auto; display: inline-block; text-align: center;
    border-radius: 8px; background: #38bdf8; color: #082f49;
    font-size: 12px; font-weight: 700; padding: 7px 10px; text-decoration: none;
  }
</style>

<header>
  <a href="#" class="brand">DevSchool</a>
  <span class="badge">Tailwind v4</span>
</header>
<div class="grid">
  <div class="card">
    <span class="badge" style="width:max-content;">Beginner</span>
    <h3>HTML Basics</h3>
    <p>ছোট বর্ণনা।</p>
    <a href="#" class="cta">শুরু করো</a>
  </div>
  <div class="card">
    <span class="badge" style="width:max-content;">Intermediate</span>
    <h3>Tailwind Layout</h3>
    <p>একটু লম্বা বর্ণনা থাকলেও নিচের বাটনটা দুই কার্ডেই একদম সমান লাইনে থাকবে!</p>
    <a href="#" class="cta">শুরু করো</a>
  </div>
</div>
\`\`\`

[[warn]]
ব্যাজের ভেতরে অনেক লেখা বা লম্বা লাইন দিও না। স্ট্যাটাস বোঝাতে \`rounded-full px-2.5 py-0.5 text-xs font-semibold\` ছোট ১–২ শব্দের ব্যাজেই সীমাবদ্ধ রাখো।
[[/warn]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Most modern web apps repeat three building blocks everywhere: a **sticky navbar**, crisp **status badges**, and **equal-height cards**. Tailwind nails all three with \`flex\`, \`backdrop-blur\`, subtle borders, and \`mt-auto\`.

## Sticky Translucent Navbar Formula

- **\`sticky top-0 z-40\`** keeps navigation pinned while scrolling.
- **\`bg-slate-950/80 backdrop-blur-md\`** blurs scrolled content smoothly beneath the header.
- **\`flex items-center justify-between\`** separates the brand mark from links and actions.

## Keeping Card Buttons Aligned Across Rows

When cards in the same grid hold different paragraph lengths, wrap each card in **\`flex h-full flex-col\`** and drop **\`mt-auto\`** on the footer button. Every action snaps to the bottom edge cleanly.

\`\`\`text
<header class="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
  <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
    <a href="#" class="font-bold text-white">DevSchool</a>
    <nav class="flex items-center gap-4 text-sm text-slate-300">
      <a href="#courses" class="hover:text-white">Courses</a>
      <span class="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">New</span>
    </nav>
  </div>
</header>
\`\`\`

## Try Sticky Header + Equal-Height Cards

Notice how both buttons stay perfectly level even though the right card has a much longer description.

\`\`\`html
<style>
  body { margin: 0; background: #020617; font-family: system-ui, sans-serif; color: #f8fafc; }
  header {
    position: sticky; top: 0; z-index: 40;
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 18px;
    background: rgba(2, 6, 23, 0.82); backdrop-filter: blur(8px);
    border-bottom: 1px solid #1e293b;
  }
  .brand { font-weight: 800; font-size: 15px; color: #fff; text-decoration: none; }
  .badge {
    display: inline-block; border-radius: 999px;
    background: rgba(16, 185, 129, 0.16); border: 1px solid rgba(16, 185, 129, 0.35);
    color: #6ee7b7; padding: 2px 9px; font-size: 11px; font-weight: 700;
  }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 16px; }
  .card {
    display: flex; flex-direction: column; height: 100%; box-sizing: border-box;
    border-radius: 14px; border: 1px solid #334155; background: #0f172a; padding: 14px;
  }
  .card h3 { margin: 8px 0 4px; font-size: 15px; }
  .card p { margin: 0 0 14px; font-size: 12px; color: #94a3b8; line-height: 1.5; }
  .cta {
    margin-top: auto; display: inline-block; text-align: center;
    border-radius: 8px; background: #38bdf8; color: #082f49;
    font-size: 12px; font-weight: 700; padding: 7px 10px; text-decoration: none;
  }
</style>

<header>
  <a href="#" class="brand">DevSchool</a>
  <span class="badge">Tailwind v4</span>
</header>
<div class="grid">
  <div class="card">
    <span class="badge" style="width:max-content;">Beginner</span>
    <h3>HTML Basics</h3>
    <p>Short summary.</p>
    <a href="#" class="cta">Start Course</a>
  </div>
  <div class="card">
    <span class="badge" style="width:max-content;">Intermediate</span>
    <h3>Tailwind Layout</h3>
    <p>Even with a longer paragraph wrapping onto extra lines, both footer buttons lock neatly to the bottom edge.</p>
    <a href="#" class="cta">Start Course</a>
  </div>
</div>
\`\`\`

[[warn]]
Keep badges to 1 or 2 crisp words with \`rounded-full px-2.5 py-0.5 text-xs font-semibold\`. Multi-word sentences wrapped in pill badges clutter scannable layouts fast.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পাশাপাশি থাকা কার্ডে বর্ণনার দৈর্ঘ্য আলাদা হলেও সব কার্ডের বাটন নিচে এক লাইনে রাখতে কী ব্যবহার করবে?',
        questionEn: 'How do you lock footer buttons to the bottom edge across cards with uneven text lengths?',
        explanationBn: 'কার্ডে `flex h-full flex-col` এবং বাটন বা ফুটারে `mt-auto` দিলে অতিরিক্ত ফাঁকা জায়গা বাটনের উপরে চলে যায়।',
        explanationEn: 'Making the card `flex h-full flex-col` and applying `mt-auto` to the footer pushes extra space above the button.',
        options: [
          { textBn: 'কার্ডে `flex h-full flex-col` ও বাটনে `mt-auto`', textEn: '`flex h-full flex-col` on the card and `mt-auto` on the button', isCorrect: true },
          { textBn: 'সব বর্ণনায় `h-4` দেওয়া', textEn: 'Force `h-4` on every paragraph', isCorrect: false },
          { textBn: 'বাটনে `float-left` দেওয়া', textEn: 'Apply `float-left` on the button', isCorrect: false },
          { textBn: 'নেভবারে `z-0` দেওয়া', textEn: 'Set `z-0` on the navbar', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'স্ক্রল করার সময় নেভবারকে উপরে আটকে রেখে পেছনের লেখা হালকা ঝাপসা দেখাতে কোন ক্লাসগুলো উপযুক্ত?',
        questionEn: 'Which combo keeps a navbar pinned while blurring content scrolling underneath?',
        explanationBn: '`sticky top-0 z-40` উপরে আটকে রাখে এবং সেমি-ট্রান্সপারেন্ট ব্যাকগ্রাউন্ডের সাথে `backdrop-blur-md` কাঁচের মতো ব্লার তৈরি করে।',
        explanationEn: '`sticky top-0 z-40` pins it to the viewport top, while semi-transparent bg + `backdrop-blur-md` adds frosted blur.',
        options: [
          { textBn: '`sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md`', textEn: '`sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md`', isCorrect: true },
          { textBn: '`static opacity-0`', textEn: '`static opacity-0`', isCorrect: false },
          { textBn: '`hidden blur-lg`', textEn: '`hidden blur-lg`', isCorrect: false },
          { textBn: '`relative overflow-hidden`', textEn: '`relative overflow-hidden`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'reusable-patterns',
    groupKey: 'tw-real-world',
    sortOrder: 18,
    titleBn: 'Clean Patterns & cn() Helper',
    titleEn: 'Clean Patterns & cn() Helper',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একই বাটনের লম্বা ক্লাস লিস্ট ১০টি পেজে কপি-পেস্ট করলে কোড নোংরা হয়ে যায়। Tailwind-এর সবচেয়ে জনপ্রিয় সমাধান হলো **কম্পোনেন্ট ভ্যারিয়েন্ট ম্যাপ** এবং ছোট্ট **\`cn()\`** হেল্পার ফাংশন (\`clsx\` + \`tailwind-merge\`)।

## \`cn()\` কেন ব্যবহার করা হয়?

ধরো তোমার \`Button\` কম্পোনেন্টে আগে থেকেই \`px-4 bg-sky-500\` আছে, আর বাইরে থেকে কেউ \`className="px-6 bg-emerald-500"\` পাস করলো। সাধারণ string join করলে দুটি ক্লাসই থেকে গিয়ে কনফ্লিক্ট হতে পারে। কিন্তু **\`tailwind-merge\`** পরের ক্লাসটি রেখে আগের কনফ্লিক্ট ক্লাসটি মুছে দেয়!

\`\`\`ts
// lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
\`\`\`

## Variant Object Pattern (React/TS)

\`\`\`ts
const BUTTON_VARIANTS = {
  primary: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
  secondary: 'bg-slate-800 text-slate-100 hover:bg-slate-700',
  danger: 'bg-rose-500 text-white hover:bg-rose-400',
} as const
\`\`\`

[[warn]]
কখনোই **\`bg-\${color}-500\`** এভাবে ভেঙে ডাইনামিক ক্লাস বানাবে না! Tailwind বিল্ডের সময় শুধু **সম্পূর্ণ ক্লাসের নাম** স্ক্যান করে। ভাঙা নাম লিখলে প্রোডাকশনে CSS জেনারেটই হবে না।
[[/warn]]

## TryIt: Variant Switcher প্রিভিউ

বাটনের ভ্যারিয়েন্ট ক্লিক করে দেখো কীভাবে একটি পরিষ্কার বেস স্টাইলের ওপর আলাদা রঙ বসে।

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .controls { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
  .chip {
    border: 1px solid #334155; background: #1e293b; color: #cbd5e1;
    border-radius: 8px; padding: 6px 12px; font-size: 12px; font-weight: 600; cursor: pointer;
  }
  .btn {
    border: none; border-radius: 10px; padding: 10px 18px;
    font-size: 14px; font-weight: 700; cursor: pointer; transition: 0.15s ease;
  }
  .primary { background: #10b981; color: #022c22; }
  .secondary { background: #334155; color: #f8fafc; }
  .danger { background: #f43f5e; color: #ffffff; }
  .meta { margin-top: 10px; font-size: 12px; color: #94a3b8; font-family: monospace; }
</style>

<div class="controls">
  <button class="chip" onclick="setVariant('primary')">primary</button>
  <button class="chip" onclick="setVariant('secondary')">secondary</button>
  <button class="chip" onclick="setVariant('danger')">danger</button>
</div>
<button id="preview" class="btn primary" type="button">Save Changes</button>
<div id="code" class="meta">cn(base, variants.primary)</div>

<script>
  const labels = {
    primary: 'cn(base, variants.primary)',
    secondary: 'cn(base, variants.secondary)',
    danger: 'cn(base, variants.danger)',
  };
  function setVariant(v) {
    const btn = document.getElementById('preview');
    btn.className = 'btn ' + v;
    document.getElementById('code').textContent = labels[v];
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Copy-pasting a 15-class button string across ten pages gets messy fast. In real React and Next.js codebases, teams keep Tailwind readable with **variant lookup maps** and a tiny **\`cn()\`** helper combining \`clsx\` with \`tailwind-merge\`.

## Why \`cn()\` Matters

Suppose your \`Button\` already includes \`px-4 bg-sky-500\`, and one caller passes \`className="px-6 bg-emerald-500"\`. Plain string concatenation leaves both classes competing by stylesheet order. **\`tailwind-merge\`** resolves the conflict so the caller's override cleanly wins.

\`\`\`ts
// lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
\`\`\`

## Variant Map Pattern

\`\`\`ts
const BUTTON_VARIANTS = {
  primary: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
  secondary: 'bg-slate-800 text-slate-100 hover:bg-slate-700',
  danger: 'bg-rose-500 text-white hover:bg-rose-400',
} as const
\`\`\`

[[warn]]
Never construct dynamic utilities via string interpolation like **\`bg-\${color}-500\`**. Tailwind scans your source files statically for **complete class strings**—broken fragments simply never ship in your built CSS.
[[/warn]]

## Try the Variant Pattern Live

Click between variants to see how one base component swaps visual intent without duplicating layout classes.

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .controls { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
  .chip {
    border: 1px solid #334155; background: #1e293b; color: #cbd5e1;
    border-radius: 8px; padding: 6px 12px; font-size: 12px; font-weight: 600; cursor: pointer;
  }
  .btn {
    border: none; border-radius: 10px; padding: 10px 18px;
    font-size: 14px; font-weight: 700; cursor: pointer; transition: 0.15s ease;
  }
  .primary { background: #10b981; color: #022c22; }
  .secondary { background: #334155; color: #f8fafc; }
  .danger { background: #f43f5e; color: #ffffff; }
  .meta { margin-top: 10px; font-size: 12px; color: #94a3b8; font-family: monospace; }
</style>

<div class="controls">
  <button class="chip" onclick="setVariant('primary')">primary</button>
  <button class="chip" onclick="setVariant('secondary')">secondary</button>
  <button class="chip" onclick="setVariant('danger')">danger</button>
</div>
<button id="preview" class="btn primary" type="button">Save Changes</button>
<div id="code" class="meta">cn(base, variants.primary)</div>

<script>
  const labels = {
    primary: 'cn(base, variants.primary)',
    secondary: 'cn(base, variants.secondary)',
    danger: 'cn(base, variants.danger)',
  };
  function setVariant(v) {
    const btn = document.getElementById('preview');
    btn.className = 'btn ' + v;
    document.getElementById('code').textContent = labels[v];
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন ডাইনামিক ক্লাস প্যাটার্নটি Tailwind বিল্ডের সময় কাজ করবে **না**?',
        questionEn: 'Which dynamic class pattern fails to generate CSS during a Tailwind build?',
        explanationBn: 'Tailwind সম্পূর্ণ ক্লাসের নাম স্ট্যাটিকভাবে স্ক্যান করে, তাই `` `bg-${color}-500` `` লিখলে CSS জেনারেট হয় না।',
        explanationEn: 'Tailwind scans complete static class names, so interpolated fragments like `` `bg-${color}-500` `` are ignored.',
        options: [
          { textBn: '`` `bg-${color}-500` ``', textEn: '`` `bg-${color}-500` ``', isCorrect: true },
          { textBn: 'ভ্যারিয়েন্ট ম্যাপে পুরো নাম (`primary: "bg-sky-500"`)', textEn: 'Full class names stored in a lookup object', isCorrect: false },
          { textBn: '`cn("px-4", isBig && "px-6")`', textEn: '`cn("px-4", isBig && "px-6")`', isCorrect: false },
          { textBn: 'টার্নারি: `active ? "bg-emerald-500" : "bg-slate-700"`', textEn: 'Ternary returning complete class strings', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`cn()` হেল্পারে `clsx`-এর সাথে `tailwind-merge` যোগ করলে কী অতিরিক্ত সুবিধা পাওয়া যায়?',
        questionEn: 'What does `tailwind-merge` add on top of `clsx` inside a `cn()` helper?',
        explanationBn: '`tailwind-merge` একই প্রপার্টির কনফ্লিক্টিং Tailwind ক্লাস (যেমন `px-4` বনাম `px-6`) চিহ্নিত করে শুধু শেষের সঠিক ক্লাসটি রাখে।',
        explanationEn: '`tailwind-merge` deduplicates conflicting Tailwind utilities (like `px-4` vs `px-6`) so the final override wins cleanly.',
        options: [
          { textBn: 'কনফ্লিক্টিং Tailwind ক্লাস সরিয়ে শেষেরটি কার্যকর রাখে', textEn: 'Resolves conflicting Tailwind utilities so later overrides win', isCorrect: true },
          { textBn: 'CSS ফাইলকে PNG ছবিতে রূপান্তর করে', textEn: 'Converts CSS into PNG images', isCorrect: false },
          { textBn: 'স্বয়ংক্রিয়ভাবে ডাটাবেস কানেক্ট করে', textEn: 'Connects automatically to a database', isCorrect: false },
          { textBn: 'JavaScript এরর লুকিয়ে রাখে', textEn: 'Hides runtime JavaScript errors', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'best-practices',
    groupKey: 'tw-real-world',
    sortOrder: 19,
    titleBn: 'Tailwind Best Practices',
    titleEn: 'Tailwind Best Practices',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Tailwind শেখা সহজ, কিন্তু বড় প্রজেক্টে ক্লাসগুলো পরিষ্কার রাখাটাই আসল দক্ষতা। নিচের কয়েকটা বাস্তব অভ্যাস মানলে ৬ মাস পর নিজের কোড দেখেই শান্তি পাবে!

## ৬টি প্রোডাকশন অভ্যাস

1. **ক্লাস গোছানোর একই অর্ডার:** লেআউট (\`flex grid\`) → স্পেসিং (\`p-4 gap-3\`) → সাইজ (\`w-full max-w-md\`) → টাইপোগ্রাফি (\`text-sm font-semibold\`) → রঙ ও বর্ডার (\`bg-slate-900 border\`)। *(Prettier plugin অটো সাজিয়ে দেয়!)*
2. **\`@apply\` কম ব্যবহার করো:** বারবার লাগলে CSS ক্লাস না বানিয়ে বরং React/HTML কম্পোনেন্ট বানাও।
3. **\`@theme\`-এ ডিজাইন টোকেন রাখো:** এক জায়গায় ব্র্যান্ডের রঙ ও ফন্ট রাখলে রিডিজাইন করতে ৫ মিনিট লাগে।
4. **সবসময় মোবাইল-ফার্স্ট ও অ্যাক্সেসিবল লেখো:** প্রতিটি ইন্টারেক্টিভ এলিমেন্টে \`focus-visible:ring-2\`, পর্যাপ্ত টেক্সট কন্ট্রাস্ট, এবং অ্যানিমেশনে \`motion-safe:\` / \`motion-reduce:\` দাও।
5. **সেমান্টিক HTML ভুলে যেও না:** ক্লিকেবল জিনিস কখনো \`<div onClick>\` না লিখে **\`<button>\`** বা **\`<a>\`** লেখো।
6. **Arbitrary মান (\`[13px]\`) শুধু জরুরি হলে:** সিস্টেমের বাইরে বারবার \`p-[17px]\` দিলে ডিজাইন অসামঞ্জস্যপূর্ণ হয়ে যায়।

## আগে বনাম পরে (Clean Comparison)

| এড়িয়ে চলো | বদলে লেখো |
|---|---|
| \`<div onClick={go}>Click</div>\` | \`<button type="button" onClick={go}>Click</button>\` |
| \`p-[15px] rounded-[11px]\` | \`p-4 rounded-xl\` |
| \`text-gray-400\` অন \`bg-white\` | \`text-slate-600\` অন \`bg-white\` (ভালো কন্ট্রাস্ট!) |
| \`bg-\${color}-500\` | সম্পূর্ণ স্ট্যাটিক ক্লাস ম্যাপ |

## TryIt: কন্ট্রাস্ট ও পরিষ্কার কাঠামো তুলনা

\`\`\`html
<style>
  body { margin: 0; padding: 18px; background: #0f172a; font-family: system-ui, sans-serif; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .bad { background: #fff; border-radius: 12px; padding: 14px; color: #cbd5e1; border: 1px solid #e2e8f0; }
  .good { background: #fff; border-radius: 12px; padding: 14px; color: #0f172a; border: 1px solid #cbd5e1; }
  .label { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px; }
  p { margin: 0; font-size: 13px; line-height: 1.5; }
</style>

<div class="grid">
  <div class="bad">
    <div class="label" style="color:#e11d48;">Low Contrast</div>
    <p>সাদা ব্যাকগ্রাউন্ডে হালকা লেখা পড়তে কষ্ট হয়।</p>
  </div>
  <div class="good">
    <div class="label" style="color:#059669;">Accessible Contrast</div>
    <p style="color:#334155;">গাঢ় স্লেট রঙ দুই সেকেন্ডেই পরিষ্কার পড়া যায়।</p>
  </div>
</div>
\`\`\`

[[tip]]
VS Code বা Cursor-এ **Tailwind CSS IntelliSense** এক্সটেনশন ইনস্টল রাখো — অটোকমপ্লিট আর কালার প্রিভিউ দুটোই পেয়ে যাবে, ভুল টাইপ হওয়ার সুযোগ প্রায় শূন্য!
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Learning Tailwind utilities takes a weekend; keeping a real codebase tidy six months later takes a few crisp habits. Stick to these practices and every file stays easy to scan and tweak.

## Six Production Habits

1. **Predictable class order:** layout (\`flex grid\`) → spacing (\`p-4 gap-3\`) → sizing (\`w-full max-w-md\`) → typography (\`text-sm font-semibold\`) → color/border (\`bg-slate-900 border\`). *(Let \`prettier-plugin-tailwindcss\` sort automatically.)*
2. **Go easy on \`@apply\`:** extract a reusable component instead of hiding utility lists inside custom CSS classes.
3. **Centralize tokens in \`@theme\`:** brand colors and font stacks live in one CSS file so rebranding stays painless.
4. **Ship accessible defaults:** pair interactive controls with \`focus-visible:ring-2\`, readable contrast ratios, and \`motion-safe:\` / \`motion-reduce:\` guards.
5. **Keep HTML semantic:** clickable actions belong in **\`<button>\`** or **\`<a>\`**, never bare \`<div>\` tags.
6. **Reserve arbitrary brackets for true exceptions:** reaching for \`p-[17px]\` everywhere breaks visual rhythm.

## Quick Do / Don't Table

| Avoid | Prefer |
|---|---|
| \`<div onClick={go}>Click</div>\` | \`<button type="button" onClick={go}>Click</button>\` |
| \`p-[15px] rounded-[11px]\` | \`p-4 rounded-xl\` |
| \`text-gray-300\` on \`bg-white\` | \`text-slate-600\` on \`bg-white\` |
| \`bg-\${color}-500\` | Complete class lookup map |

## Try Contrast Readability Side-by-Side

\`\`\`html
<style>
  body { margin: 0; padding: 18px; background: #0f172a; font-family: system-ui, sans-serif; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .bad { background: #fff; border-radius: 12px; padding: 14px; color: #cbd5e1; border: 1px solid #e2e8f0; }
  .good { background: #fff; border-radius: 12px; padding: 14px; color: #0f172a; border: 1px solid #cbd5e1; }
  .label { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px; }
  p { margin: 0; font-size: 13px; line-height: 1.5; }
</style>

<div class="grid">
  <div class="bad">
    <div class="label" style="color:#e11d48;">Low Contrast</div>
    <p>Faint gray text on white strains readers immediately.</p>
  </div>
  <div class="good">
    <div class="label" style="color:#059669;">Accessible Contrast</div>
    <p style="color:#334155;">Dark slate copy stays crisp on every screen brightness.</p>
  </div>
</div>
\`\`\`

[[tip]]
Install **Tailwind CSS IntelliSense** plus **\`prettier-plugin-tailwindcss\`** in your editor so class names autocomplete and sort themselves automatically on save.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় প্রজেক্টে একই ডিজাইন বারবার ব্যবহার হলে Tailwind-এ কোন পদ্ধতিটি সবচেয়ে পরিষ্কার?',
        questionEn: 'What is the cleanest way to reuse repeated Tailwind styles inside a growing app?',
        explanationBn: 'বারবার `@apply` না লিখে একটি reusable কম্পোনেন্ট (যেমন `Card`, `Button`) বানালে HTML ও স্টাইল একসাথে থাকে এবং সহজে মেইনটেইন করা যায়।',
        explanationEn: 'Wrapping repeated markup and utilities into a reusable component keeps structure and styles maintainable without overusing `@apply`.',
        options: [
          { textBn: 'একটি reusable কম্পোনেন্ট তৈরি করা', textEn: 'Extract a reusable UI component', isCorrect: true },
          { textBn: 'প্রতিটি জায়গায় `!important` দেওয়া', textEn: 'Add `!important` to every rule', isCorrect: false },
          { textBn: 'সব ক্লাস সরিয়ে ইনলাইন `style=""` লেখা', textEn: 'Replace utilities with inline `style=""` attributes', isCorrect: false },
          { textBn: 'প্রতিটি এলিমেন্টে `p-[17px]` দেওয়া', textEn: 'Use arbitrary `p-[17px]` values everywhere', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন ক্লাসটি সাদা ব্যাকগ্রাউন্ডে (`bg-white`) সবচেয়ে ভালো পড়ার উপযোগী কন্ট্রাস্ট দেবে?',
        questionEn: 'Which text utility provides comfortable reading contrast on a `bg-white` card?',
        explanationBn: 'সাদা ব্যাকগ্রাউন্ডে গাঢ় রঙ (`text-slate-700` বা `text-slate-900`) দিলে লেখা স্পষ্ট থাকে; হালকা `text-slate-200` বা `text-white` পড়া যায় না।',
        explanationEn: 'Dark slate utilities like `text-slate-700` maintain strong readability against pure white surfaces.',
        options: [
          { textBn: '`text-slate-700`', textEn: '`text-slate-700`', isCorrect: true },
          { textBn: '`text-slate-200`', textEn: '`text-slate-200`', isCorrect: false },
          { textBn: '`text-gray-100`', textEn: '`text-gray-100`', isCorrect: false },
          { textBn: '`text-white`', textEn: '`text-white`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'landing-page-project',
    groupKey: 'tw-real-world',
    sortOrder: 20,
    isSinglePage: true,
    titleBn: 'Modern Landing Page Project',
    titleEn: 'Modern Landing Page Project',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `অভিনন্দন — তুমি Tailwind CSS v4 কোর্সের শেষ অধ্যায়ে পৌঁছে গেছ! এই ক্যাপস্টোন প্রজেক্টে পুরো কোর্সের সব কৌশল (**sticky navbar**, **responsive grid**, **dark/light toggle**, **equal-height cards**, **badge**, ও **CTA button**) একসাথে জুড়ে একটি আধুনিক ল্যান্ডিং পেজ দেখবে।

## প্রজেক্টে যা যা থাকছে

- উপরে \`sticky top-0 backdrop-blur\` নেভবার ও **লাইট/ডার্ক থিম সুইচ**
- পরিষ্কার হিরো সেকশন: ব্যাজ, বড় টাইটেল, সংক্ষিপ্ত সাবটাইটেল ও দুটি বাটন
- রেসপন্সিভ **৩-কলাম ফিচার কার্ড গ্রিড** (সব কার্ডের নিচের লাইন সমান!)
- নিচে কল-টু-অ্যাকশন ফুটার

## TryIt: লাইভ ইন্টারঅ্যাক্টিভ ল্যান্ডিং পেজ

**Theme** বাটনে ক্লিক করে দুই মোডেই পুরো ল্যান্ডিং পেজটা পরীক্ষা করে দেখো!

\`\`\`html
<style>
  :root {
    --bg: #020617; --surface: #0f172a; --border: #1e293b;
    --text: #f8fafc; --muted: #94a3b8; --accent: #10b981; --accent-ink: #022c22;
  }
  body.light {
    --bg: #f8fafc; --surface: #ffffff; --border: #cbd5e1;
    --text: #0f172a; --muted: #475569; --accent: #059669; --accent-ink: #ffffff;
  }
  body { margin: 0; background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; transition: 0.2s; }
  header {
    position: sticky; top: 0; z-index: 20;
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 18px; border-bottom: 1px solid var(--border);
    background: color-mix(in srgb, var(--bg) 82%, transparent); backdrop-filter: blur(8px);
  }
  .brand { font-weight: 800; font-size: 15px; }
  .toggle {
    border: 1px solid var(--border); background: var(--surface); color: var(--text);
    border-radius: 8px; padding: 5px 11px; font-size: 12px; font-weight: 700; cursor: pointer;
  }
  main { max-width: 720px; margin: 0 auto; padding: 28px 18px 34px; }
  .hero { text-align: center; }
  .pill {
    display: inline-block; border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent); padding: 4px 12px; font-size: 11px; font-weight: 800;
  }
  h2 { margin: 12px 0 8px; font-size: 28px; line-height: 1.2; letter-spacing: -0.02em; }
  .sub { margin: 0 auto 18px; max-width: 480px; color: var(--muted); font-size: 14px; line-height: 1.55; }
  .actions { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
  .btn-primary {
    border: none; border-radius: 10px; padding: 10px 18px;
    background: var(--accent); color: var(--accent-ink); font-weight: 800; font-size: 13px; cursor: pointer;
  }
  .btn-ghost {
    border: 1px solid var(--border); border-radius: 10px; padding: 10px 18px;
    background: var(--surface); color: var(--text); font-weight: 700; font-size: 13px; cursor: pointer;
  }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-top: 26px; }
  .card {
    display: flex; flex-direction: column; height: 100%; box-sizing: border-box;
    border-radius: 14px; border: 1px solid var(--border); background: var(--surface); padding: 14px;
  }
  .card h3 { margin: 0 0 6px; font-size: 15px; }
  .card p { margin: 0 0 12px; font-size: 12px; color: var(--muted); line-height: 1.5; }
  .card span { margin-top: auto; font-size: 12px; font-weight: 700; color: var(--accent); }
</style>

<header>
  <span class="brand">PulseUI</span>
  <button class="toggle" type="button" onclick="document.body.classList.toggle('light')">Light / Dark</button>
</header>
<main>
  <section class="hero">
    <span class="pill">Tailwind CSS v4 Ready</span>
    <h2>দ্রুত বানাও, পরিষ্কার দেখাও</h2>
    <p class="sub">আলাদা বিশাল CSS ফাইল ছাড়াই রেসপন্সিভ ও ডার্ক-মোড ফ্রেন্ডলি প্রোডাক্ট ল্যান্ডিং পেজ তৈরি করো।</p>
    <div class="actions">
      <button class="btn-primary" type="button">শুরু করো</button>
      <button class="btn-ghost" type="button">ডকুমেন্টেশন</button>
    </div>
  </section>
  <section class="cards">
    <article class="card">
      <h3>Responsive Grid</h3>
      <p>ফোন থেকে ডেস্কটপ — প্রতিটি স্ক্রিনে কলাম নিজে থেকেই মানিয়ে নেয়।</p>
      <span>Mobile-first →</span>
    </article>
    <article class="card">
      <h3>Theme Tokens</h3>
      <p>একটি মাত্র @theme ব্লকে রঙ বদলালেই পুরো সাইট নতুন রূপ পায়।</p>
      <span>Zero config →</span>
    </article>
    <article class="card">
      <h3>Accessible Focus</h3>
      <p>কীবোর্ড রিং, ভালো কন্ট্রাস্ট আর smooth transition শুরু থেকেই।</p>
      <span>Ready to ship →</span>
    </article>
  </section>
</main>
\`\`\`

## সম্পূর্ণ Tailwind CSS v4 কোড

[[solution]]
\`\`\`html
<div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <a href="#" class="text-base font-extrabold tracking-tight">PulseUI</a>
      <nav class="flex items-center gap-4 text-sm">
        <a href="#features" class="hidden text-slate-600 hover:text-slate-950 sm:inline dark:text-slate-300 dark:hover:text-white">Features</a>
        <button type="button" class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold dark:border-slate-700">
          Light / Dark
        </button>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-5xl px-4 py-14">
    <section class="text-center">
      <span class="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
        Tailwind CSS v4 Ready
      </span>
      <h1 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
        দ্রুত বানাও, পরিষ্কার দেখাও
      </h1>
      <p class="mx-auto mt-4 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
        আলাদা বিশাল CSS ফাইল ছাড়াই রেসপন্সিভ ও ডার্ক-মোড ফ্রেন্ডলি প্রোডাক্ট ল্যান্ডিং পেজ তৈরি করো।
      </p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <a href="#features" class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
          শুরু করো
        </a>
        <a href="#docs" class="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-900">
          ডকুমেন্টেশন
        </a>
      </div>
    </section>

    <section id="features" class="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-base font-bold">Responsive Grid</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">ফোন থেকে ডেস্কটপ — প্রতিটি স্ক্রিনে কলাম নিজে থেকেই মানিয়ে নেয়।</p>
        <span class="mt-auto pt-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">Mobile-first →</span>
      </article>
      <article class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-base font-bold">Theme Tokens</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">একটি মাত্র @theme ব্লকে রঙ বদলালেই পুরো সাইট নতুন রূপ পায়।</p>
        <span class="mt-auto pt-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">Zero config →</span>
      </article>
      <article class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-base font-bold">Accessible Focus</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">কীবোর্ড রিং, ভালো কন্ট্রাস্ট আর smooth transition শুরু থেকেই।</p>
        <span class="mt-auto pt-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">Ready to ship →</span>
      </article>
    </section>
  </main>
</div>
\`\`\`
[[/solution]]

## ফাইনাল চেক কুইজ

[[quiz]]`,
    contentEn: `You made it to the capstone! This final page combines the core patterns from the whole Tailwind CSS v4 course—**sticky frosted navbar**, **dark/light theme toggle**, **responsive grid**, **equal-height cards**, **status badges**, and **accessible buttons**—inside one crisp landing page.

## What You're Building

- A \`sticky top-0 backdrop-blur-md\` header with a working **Light / Dark** toggle
- A centered hero featuring a pill badge, fluid headline, lead copy, and two action buttons
- A responsive **1 → 2 → 3 column** feature grid with equal-height cards
- Clean hover lifts and focus rings throughout

## Try the Interactive Landing Page

Tap **Light / Dark** right inside the preview to inspect both color schemes live.

\`\`\`html
<style>
  :root {
    --bg: #020617; --surface: #0f172a; --border: #1e293b;
    --text: #f8fafc; --muted: #94a3b8; --accent: #10b981; --accent-ink: #022c22;
  }
  body.light {
    --bg: #f8fafc; --surface: #ffffff; --border: #cbd5e1;
    --text: #0f172a; --muted: #475569; --accent: #059669; --accent-ink: #ffffff;
  }
  body { margin: 0; background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; transition: 0.2s; }
  header {
    position: sticky; top: 0; z-index: 20;
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 18px; border-bottom: 1px solid var(--border);
    background: color-mix(in srgb, var(--bg) 82%, transparent); backdrop-filter: blur(8px);
  }
  .brand { font-weight: 800; font-size: 15px; }
  .toggle {
    border: 1px solid var(--border); background: var(--surface); color: var(--text);
    border-radius: 8px; padding: 5px 11px; font-size: 12px; font-weight: 700; cursor: pointer;
  }
  main { max-width: 720px; margin: 0 auto; padding: 28px 18px 34px; }
  .hero { text-align: center; }
  .pill {
    display: inline-block; border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent); padding: 4px 12px; font-size: 11px; font-weight: 800;
  }
  h2 { margin: 12px 0 8px; font-size: 28px; line-height: 1.2; letter-spacing: -0.02em; }
  .sub { margin: 0 auto 18px; max-width: 480px; color: var(--muted); font-size: 14px; line-height: 1.55; }
  .actions { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
  .btn-primary {
    border: none; border-radius: 10px; padding: 10px 18px;
    background: var(--accent); color: var(--accent-ink); font-weight: 800; font-size: 13px; cursor: pointer;
  }
  .btn-ghost {
    border: 1px solid var(--border); border-radius: 10px; padding: 10px 18px;
    background: var(--surface); color: var(--text); font-weight: 700; font-size: 13px; cursor: pointer;
  }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-top: 26px; }
  .card {
    display: flex; flex-direction: column; height: 100%; box-sizing: border-box;
    border-radius: 14px; border: 1px solid var(--border); background: var(--surface); padding: 14px;
  }
  .card h3 { margin: 0 0 6px; font-size: 15px; }
  .card p { margin: 0 0 12px; font-size: 12px; color: var(--muted); line-height: 1.5; }
  .card span { margin-top: auto; font-size: 12px; font-weight: 700; color: var(--accent); }
</style>

<header>
  <span class="brand">PulseUI</span>
  <button class="toggle" type="button" onclick="document.body.classList.toggle('light')">Light / Dark</button>
</header>
<main>
  <section class="hero">
    <span class="pill">Tailwind CSS v4 Ready</span>
    <h2>Build fast, stay clean</h2>
    <p class="sub">Ship responsive, dual-theme product landing pages without drowning in scattered custom stylesheets.</p>
    <div class="actions">
      <button class="btn-primary" type="button">Get Started</button>
      <button class="btn-ghost" type="button">Read Docs</button>
    </div>
  </section>
  <section class="cards">
    <article class="card">
      <h3>Responsive Grid</h3>
      <p>Flows smoothly from single-column phones to three-column desktops.</p>
      <span>Mobile-first →</span>
    </article>
    <article class="card">
      <h3>Theme Tokens</h3>
      <p>Swap one @theme variable and recolor the entire experience instantly.</p>
      <span>Zero config →</span>
    </article>
    <article class="card">
      <h3>Accessible Focus</h3>
      <p>Keyboard rings, crisp contrast, and motion-safe transitions built in.</p>
      <span>Ready to ship →</span>
    </article>
  </section>
</main>
\`\`\`

## Full Tailwind CSS v4 Reference Markup

[[solution]]
\`\`\`html
<div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <a href="#" class="text-base font-extrabold tracking-tight">PulseUI</a>
      <nav class="flex items-center gap-4 text-sm">
        <a href="#features" class="hidden text-slate-600 hover:text-slate-950 sm:inline dark:text-slate-300 dark:hover:text-white">Features</a>
        <button type="button" class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold dark:border-slate-700">
          Light / Dark
        </button>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-5xl px-4 py-14">
    <section class="text-center">
      <span class="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
        Tailwind CSS v4 Ready
      </span>
      <h1 class="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
        Build fast, stay clean
      </h1>
      <p class="mx-auto mt-4 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
        Ship responsive, dual-theme product landing pages without drowning in scattered custom stylesheets.
      </p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <a href="#features" class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
          Get Started
        </a>
        <a href="#docs" class="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-900">
          Read Docs
        </a>
      </div>
    </section>

    <section id="features" class="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-base font-bold">Responsive Grid</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Flows smoothly from single-column phones to three-column desktops.</p>
        <span class="mt-auto pt-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">Mobile-first →</span>
      </article>
      <article class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-base font-bold">Theme Tokens</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Swap one @theme variable and recolor the entire experience instantly.</p>
        <span class="mt-auto pt-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">Zero config →</span>
      </article>
      <article class="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-base font-bold">Accessible Focus</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Keyboard rings, crisp contrast, and motion-safe transitions built in.</p>
        <span class="mt-auto pt-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">Ready to ship →</span>
      </article>
    </section>
  </main>
</div>
\`\`\`
[[/solution]]

## Final Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ল্যান্ডিং পেজের ফিচার কার্ড গ্রিডে মোবাইলে ১ কলাম, ট্যাবলেটে ২ কলাম, ও ডেস্কটপে ৩ কলাম করতে কোন ক্লাসটি সঠিক?',
        questionEn: 'Which utility set creates 1 column on phones, 2 on tablets, and 3 on desktops?',
        explanationBn: '`grid-cols-1` মোবাইল বেস, `sm:grid-cols-2` ৬৪০px+, এবং `lg:grid-cols-3` ১০২৪px+ স্ক্রিনে ৩ কলাম সাজায়।',
        explanationEn: '`grid-cols-1` covers mobile, `sm:grid-cols-2` activates at `640px+`, and `lg:grid-cols-3` expands to 3 columns at `1024px+`.',
        options: [
          { textBn: '`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`', textEn: '`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`', isCorrect: true },
          { textBn: '`flex flex-col-3`', textEn: '`flex flex-col-3`', isCorrect: false },
          { textBn: '`grid-cols-3 sm:grid-cols-1`', textEn: '`grid-cols-3 sm:grid-cols-1`', isCorrect: false },
          { textBn: '`block md:flex-grid-3`', textEn: '`block md:flex-grid-3`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ল্যান্ডিং পেজের কন্টেন্ট যেন খুব চওড়া মনিটরে স্ক্রিনের দুই ধার ছুঁয়ে না যায়, সে জন্য কোন জোড়া ক্লাস ব্যবহার করবে?',
        questionEn: 'Which utility pair keeps landing page sections comfortably centered on wide monitors?',
        explanationBn: '`max-w-5xl` প্রস্থ সীমাবদ্ধ করে এবং `mx-auto` পুরো সেকশনটিকে অনুভূমিকভাবে মাঝখানে আনে।',
        explanationEn: '`max-w-5xl` caps line width and `mx-auto` centers the container horizontally.',
        options: [
          { textBn: '`mx-auto max-w-5xl px-4`', textEn: '`mx-auto max-w-5xl px-4`', isCorrect: true },
          { textBn: '`w-screen overflow-hidden`', textEn: '`w-screen overflow-hidden`', isCorrect: false },
          { textBn: '`float-none m-0`', textEn: '`float-none m-0`', isCorrect: false },
          { textBn: '`absolute inset-x-0`', textEn: '`absolute inset-x-0`', isCorrect: false },
        ],
      },
    ],
  },
]
