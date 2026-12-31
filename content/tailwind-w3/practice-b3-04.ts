import type { TailwindPracticeDef } from './types'

export const TAILWIND_PRACTICE_B3_04: Record<string, TailwindPracticeDef> = {
  'responsive-design': {
    shortTitleBn: 'Responsive',
    shortTitleEn: 'Responsive',
    exercise: {
      promptBn:
        'একটি রেসপন্সিভ প্রোফাইল কার্ড প্রিভিউ করো — ছোট স্ক্রিনে উপরে-নিচে আর চওড়া স্ক্রিনে পাশাপাশি বসবে।',
      promptEn:
        'Preview a responsive layout switching from stacked columns on mobile to a side-by-side row on wider viewports.',
      twExample: `<div class="flex flex-col items-center gap-4 md:flex-row md:items-start">
  <div class="size-16 rounded-full bg-sky-500"></div>
  <div>
    <h3 class="text-lg font-bold">সাদিয়া রহমান</h3>
    <p class="text-sm text-slate-400">UI Engineer</p>
  </div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .card { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 18px; border-radius: 14px; background: #1e293b; border: 1px solid #334155; text-align: center; }
  .av { width: 56px; height: 56px; border-radius: 999px; background: #0ea5e9; color: #082f49; display: flex; align-items: center; justify-content: center; font-weight: 800; }
  @media (min-width: 400px) {
    .card { flex-direction: row; align-items: flex-start; text-align: left; }
  }
</style>
<div class="card">
  <div class="av">SR</div>
  <div>
    <div style="font-weight:700; font-size:16px;">সাদিয়া রহমান</div>
    <div style="font-size:13px; color:#94a3b8; margin-top:2px;">UI Engineer • Dhaka</div>
  </div>
</div>`,
      solutionHtml: `<div class="flex flex-col items-center gap-4 rounded-2xl border border-slate-700 bg-slate-800 p-5 text-center md:flex-row md:items-start md:text-left">
  <div class="flex size-14 shrink-0 items-center justify-center rounded-full bg-sky-500 font-bold text-slate-950">SR</div>
  <div>
    <h3 class="text-base font-bold text-white">সাদিয়া রহমান</h3>
    <p class="mt-0.5 text-sm text-slate-400">UI Engineer • Dhaka</p>
  </div>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো `<h1 class="text-2xl sm:text-3xl lg:text-5xl">` 800px প্রস্থের ট্যাবলেটে কোন ফন্ট সাইজ দেখাবে?',
          questionEn: 'Which text size does `<h1 class="text-2xl sm:text-3xl lg:text-5xl">` render on an 800px tablet?',
          explanationBn: '`800px` হলো `sm` (640px)-এর চেয়ে বড় কিন্তু `lg` (1024px)-এর চেয়ে ছোট — তাই `sm:text-3xl` সক্রিয় থাকবে।',
          explanationEn: '`800px` is past `sm` (`640px`) and below `lg` (`1024px`), so `sm:text-3xl` applies.',
          options: [
            { textBn: '`text-3xl`', textEn: '`text-3xl`', isCorrect: true },
            { textBn: '`text-2xl`', textEn: '`text-2xl`', isCorrect: false },
            { textBn: '`text-5xl`', textEn: '`text-5xl`', isCorrect: false },
            { textBn: '`text-base`', textEn: '`text-base`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি রেসপন্সিভ ফিচার সেকশন লেখো যেখানে ফোনে ১ কলাম, `sm`-এ ২ কলাম, `lg`-তে ৩ কলাম কার্ড দেখাবে এবং ডেস্কটপে বড় টাইটেল থাকবে।',
      briefEn:
        'Create a responsive features grid going 1 → 2 → 3 columns across mobile, `sm`, and `lg`, with a scaling section heading.',
      tasksBn: [
        'হেডিংয়ে `text-2xl md:text-4xl font-bold` দাও।',
        'গ্রিডে `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3` দাও।',
        'একটি সাইড নোট `hidden lg:block` দিয়ে শুধু ডেস্কটপে দেখাও।',
      ],
      tasksEn: [
        'Scale the heading with `text-2xl md:text-4xl font-bold`.',
        'Set the grid to `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`.',
        'Show a desktop hint paragraph via `hidden lg:block`.',
      ],
      starterHtml: `<section>
  <h2>কেন DevSchool?</h2>
  <p>শুধু বড় স্ক্রিনে দেখানো নোট</p>
  <div>
    <div>দ্রুত</div>
    <div>সহজ</div>
    <div>আধুনিক</div>
  </div>
</section>`,
      solutionHtml: `<section class="space-y-4">
  <h2 class="text-2xl font-bold text-white md:text-4xl">কেন DevSchool?</h2>
  <p class="hidden text-sm text-slate-400 lg:block">বড় স্ক্রিনে ৩ কলামে সাজানো।</p>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <div class="rounded-xl bg-slate-800 p-4">দ্রুত</div>
    <div class="rounded-xl bg-slate-800 p-4">সহজ</div>
    <div class="rounded-xl bg-slate-800 p-4">আধুনিক</div>
  </div>
</section>`,
      hintBn: 'সবসময় সবচেয়ে ছোট স্ক্রিনের ক্লাস আগে লিখে তারপর `sm:`, `md:`, `lg:` যোগ করো।',
      hintEn: 'Write mobile base classes first and progressively enhance with `sm:`, `md:`, and `lg:`.',
    },
  },
  'hover-focus-states': {
    shortTitleBn: 'Hover ও Focus',
    shortTitleEn: 'Hover & Focus',
    exercise: {
      promptBn:
        'একটি বাটনে `hover`, `active`, এবং কীবোর্ড `focus-visible` স্টাইল পরীক্ষা করে দেখো (ক্লিক করো ও Tab চাপো)।',
      promptEn:
        'Test hover, tactile active press, and keyboard `focus-visible` styling directly in the preview.',
      twExample: `<button class="rounded-lg bg-emerald-500 px-4 py-2 font-bold text-slate-950 hover:bg-emerald-400 focus-visible:ring-2 focus-visible:ring-sky-400 active:scale-95">
  Submit
</button>`,
      starterHtml: `<style>
  body { margin: 0; padding: 24px; background: #0f172a; font-family: system-ui, sans-serif; }
  .btn {
    border: none; border-radius: 10px;
    background: #10b981; color: #022c22;
    padding: 10px 20px; font-weight: 700; font-size: 14px; cursor: pointer;
    transition: all 0.15s ease;
  }
  .btn:hover { background: #34d399; }
  .btn:active { transform: scale(0.95); }
  .btn:focus-visible { outline: 2px solid #38bdf8; outline-offset: 3px; }
  .btn:disabled { opacity: 0.45; cursor: not-allowed; }
</style>
<button class="btn" type="button">Active Button</button>
<button class="btn" type="button" disabled style="margin-left:8px;">Disabled</button>`,
      solutionHtml: `<div class="flex gap-3">
  <button
    type="button"
    class="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 active:scale-95"
  >
    Active Button
  </button>
  <button
    type="button"
    disabled
    class="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-45"
  >
    Disabled
  </button>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাটন `disabled` অবস্থায় থাকলে সেটিকে হালকা ও আনক্লিকেবল দেখাতে কোন দুটি ক্লাস ব্যবহার করবে?',
          questionEn: 'Which utility pair dims a disabled button and swaps the cursor?',
          explanationBn: '`disabled:opacity-50` বাটনকে হালকা করে এবং `disabled:cursor-not-allowed` কার্সর পরিবর্তন করে।',
          explanationEn: '`disabled:opacity-50` reduces visual weight and `disabled:cursor-not-allowed` signals inactivity.',
          options: [
            { textBn: '`disabled:opacity-50 disabled:cursor-not-allowed`', textEn: '`disabled:opacity-50 disabled:cursor-not-allowed`', isCorrect: true },
            { textBn: '`hover:opacity-0`', textEn: '`hover:opacity-0`', isCorrect: false },
            { textBn: '`active:hidden`', textEn: '`active:hidden`', isCorrect: false },
            { textBn: '`focus:blur-sm`', textEn: '`focus:blur-sm`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `group`-ভিত্তিক কোর্স কার্ড লেখো যাতে কার্ডে হোভার করলে বর্ডার উজ্জ্বল হবে এবং ভেতরের শিরোনাম ও `→` অ্যারো রঙ বদলাবে।',
      briefEn:
        'Create a clickable course card using `group` so hovering anywhere highlights the border, heading, and trailing arrow together.',
      tasksBn: [
        'বাইরের `<a>` ট্যাগে `group block rounded-2xl border border-slate-700 bg-slate-800 p-5 hover:border-sky-400` দাও।',
        'শিরোনামে `group-hover:text-sky-400` দাও।',
        'অ্যারোতে `inline-block transition group-hover:translate-x-1` দাও।',
      ],
      tasksEn: [
        'Add `group block rounded-2xl border border-slate-700 bg-slate-800 p-5 hover:border-sky-400` on the card link.',
        'Add `group-hover:text-sky-400` on the title.',
        'Slide the arrow right with `transition group-hover:translate-x-1`.',
      ],
      starterHtml: `<a href="#">
  <h3>React Hooks Guide</h3>
  <span>পড়ো →</span>
</a>`,
      solutionHtml: `<a
  href="#"
  class="group block max-w-sm rounded-2xl border border-slate-700 bg-slate-800 p-5 transition hover:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
>
  <h3 class="text-lg font-bold text-white transition group-hover:text-sky-400">React Hooks Guide</h3>
  <span class="mt-2 inline-block text-sm font-semibold text-slate-300 transition group-hover:translate-x-1 group-hover:text-sky-300">
    পড়ো →
  </span>
</a>`,
      hintBn: '`group-hover:translate-x-1` দেওয়ার আগে `inline-block` ও `transition` দিলে অ্যারোটা স্মুথভাবে ডানে সরে যাবে!',
      hintEn: 'Apply `inline-block` to the arrow span so CSS `transform` applies cleanly.',
    },
  },
  'dark-mode': {
    shortTitleBn: 'Dark Mode',
    shortTitleEn: 'Dark Mode',
    exercise: {
      promptBn:
        'একটি আর্টিকেল কার্ডে লাইট ও ডার্ক থিম পাল্টে দেখে নাও কীভাবে প্রতিটি ব্যাকগ্রাউন্ড, বর্ডার ও লেখা স্পষ্ট থাকে।',
      promptEn:
        'Toggle the preview card between light and dark mode to verify contrast across backgrounds, borders, and copy.',
      twExample: `<div class="rounded-xl border border-slate-200 bg-white p-5 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
  Dual-theme card
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #e2e8f0; color: #0f172a; font-family: system-ui, sans-serif; transition: 0.2s; }
  body.dark { background: #020617; color: #f8fafc; }
  .box { max-width: 300px; padding: 16px; border-radius: 12px; background: #fff; border: 1px solid #cbd5e1; transition: 0.2s; }
  body.dark .box { background: #0f172a; border-color: #334155; }
  .sub { font-size: 13px; color: #475569; margin: 6px 0 12px; }
  body.dark .sub { color: #94a3b8; }
  button { padding: 7px 14px; border: none; border-radius: 8px; background: #10b981; color: #022c22; font-weight: 700; cursor: pointer; }
</style>
<div class="box">
  <strong>Dual-Theme Card</strong>
  <p class="sub">দুই থিমেই বর্ডার ও লেখা পরিষ্কার আছে।</p>
  <button type="button" onclick="document.body.classList.toggle('dark')">Switch Mode</button>
</div>`,
      solutionHtml: `<div class="max-w-xs rounded-xl border border-slate-200 bg-white p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
  <strong class="font-bold">Dual-Theme Card</strong>
  <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-400">দুই থিমেই বর্ডার ও লেখা পরিষ্কার আছে।</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'লাইট ও ডার্ক দুই থিমেই পরিষ্কার কন্ট্রাস্ট বজায় রাখতে কোন অভ্যাসটি সবচেয়ে ভালো?',
          questionEn: 'Which habit keeps contrast consistent when supporting both light and dark themes?',
          explanationBn: 'যেকোনো লাইট রঙ (`bg-white`, `text-slate-900`, `border-slate-200`) লেখার সাথে সাথেই তার `dark:` জোড়াটি লিখে ফেলা উচিত।',
          explanationEn: 'Always pair every light background, text, or border color with its matching `dark:` twin immediately.',
          options: [
            { textBn: 'প্রতিটি লাইট রঙের সাথেই তার `dark:` জোড়া রঙ লেখা', textEn: 'Pair every light surface/text/border class with its `dark:` twin', isCorrect: true },
            { textBn: 'শুধু `invert()` ফিল্টার দেওয়া', textEn: 'Apply CSS `filter: invert(1)` to the whole page', isCorrect: false },
            { textBn: 'সব লেখার রঙ ধূসর (`text-gray-500`) রাখা', textEn: 'Set every element to `text-gray-500`', isCorrect: false },
            { textBn: 'ডার্ক মোডে বর্ডার মুছে দেওয়া', textEn: 'Hide all borders in dark mode', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি নোটিশ প্যানেল সাজাও যেটি লাইট মোডে সাদা/হালকা ধূসর এবং ডার্ক মোডে `slate-900`/`slate-100` থিমে সুন্দর দেখাবে।',
      briefEn:
        'Style an alert banner that looks balanced on both light backgrounds and `.dark` mode surfaces.',
      tasksBn: [
        'ব্যানারে `bg-white border-slate-200 text-slate-900` এবং ডার্কে `dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100` দাও।',
        'সাবটাইটেলে `text-slate-600 dark:text-slate-400` দাও।',
        'একটি অ্যাকসেন্ট ব্যাজ যোগ করো (`bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300`)।',
      ],
      tasksEn: [
        'Pair light surface/border/text utilities with matching `dark:` classes.',
        'Use `text-slate-600 dark:text-slate-400` on body text.',
        'Add a dual-theme info pill badge.',
      ],
      starterHtml: `<div>
  <span>Update</span>
  <h3>নতুন কুইজ যোগ হয়েছে</h3>
  <p>এখনই অনুশীলন শুরু করো।</p>
</div>`,
      solutionHtml: `<div class="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
  <span class="inline-block rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold text-sky-800 dark:bg-sky-500/20 dark:text-sky-300">
    Update
  </span>
  <h3 class="mt-2 text-base font-bold">নতুন কুইজ যোগ হয়েছে</h3>
  <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">এখনই অনুশীলন শুরু করো।</p>
</div>`,
      hintBn: 'হালকা মোডে গাঢ় ব্যাজ টেক্সট (`text-sky-800`) আর ডার্ক মোডে হালকা ব্যাজ টেক্সট (`dark:text-sky-300`) দাও।',
      hintEn: 'Use darker accent text on light tints and brighter accent text on dark translucent tints.',
    },
  },
  'custom-theme': {
    shortTitleBn: 'Custom Theme',
    shortTitleEn: 'Custom Theme',
    exercise: {
      promptBn:
        'কাস্টম `--color-brand` ও `--color-surface` টোকেন বদলে দেখো কীভাবে পুরো কার্ডের রঙ একসাথে আপডেট হয়।',
      promptEn:
        'Change the custom `--color-brand` CSS variable in TryIt to see the entire component retheme at once.',
      twExample: `@theme {
  --color-brand: #0ea5e9;
  --color-surface: #0f172a;
}`,
      starterHtml: `<style>
  :root { --color-brand: #0ea5e9; --color-surface: #0f172a; }
  body { margin: 0; padding: 20px; background: var(--color-surface); font-family: system-ui, sans-serif; color: #f8fafc; }
  .box { max-width: 280px; padding: 16px; border-radius: 12px; border: 1px solid var(--color-brand); }
  .btn { margin-top: 10px; border: none; border-radius: 8px; padding: 8px 14px; background: var(--color-brand); color: #022c22; font-weight: 800; }
</style>
<div class="box">
  <div style="font-weight:700;">Branded Card</div>
  <button class="btn" type="button">bg-brand</button>
</div>`,
      solutionHtml: `<!-- index.css -->
/*
@import "tailwindcss";
@theme {
  --color-brand: #22c55e;
  --color-surface: #0f172a;
}
*/
<div class="max-w-xs rounded-xl border border-brand bg-surface p-4 text-white">
  <div class="font-bold">Branded Card</div>
  <button type="button" class="mt-2.5 rounded-lg bg-brand px-3.5 py-2 text-sm font-bold text-slate-950">
    bg-brand
  </button>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো একটি নির্দিষ্ট জায়গায় একবারের জন্য `13px` ফন্ট সাইজ লিখতে কোন arbitrary ক্লাসটি সঠিক?',
          questionEn: 'Which arbitrary value utility sets a one-off font size of exactly `13px`?',
          explanationBn: 'Square bracket `[...]` দিয়ে Tailwind-এ যেকোনো এক-বারের সঠিক মান লেখা যায়: `text-[13px]`।',
          explanationEn: 'Square brackets pass exact one-off CSS values directly: `text-[13px]`.',
          options: [
            { textBn: '`text-[13px]`', textEn: '`text-[13px]`', isCorrect: true },
            { textBn: '`font-size-13`', textEn: '`font-size-13`', isCorrect: false },
            { textBn: '`text-(13px)`', textEn: '`text-(13px)`', isCorrect: false },
            { textBn: '`size-[13]`', textEn: '`size-[13]`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `@theme` কনফিগ ও `grid-cols-[200px_1fr]` শেল লেখো যেখানে কাস্টম `brand` রঙ এবং `13px` arbitrary ফন্ট ব্যবহার হবে।',
      briefEn:
        'Combine a Tailwind v4 `@theme` block with a `grid-cols-[200px_1fr]` layout shell using your custom brand token and `text-[13px]`.',
      tasksBn: [
        '`@theme` ব্লকে `--color-brand` ও `--font-sans` ডিফাইন করো।',
        'মেইন লেআউটে `grid grid-cols-[200px_1fr] gap-4` লেখো।',
        'সাইডবার লিংকে `text-[13px] hover:text-brand` দাও।',
      ],
      tasksEn: [
        'Declare `--color-brand` inside `@theme { ... }`.',
        'Use `grid grid-cols-[200px_1fr] gap-4` on the layout wrapper.',
        'Style sidebar links with `text-[13px] hover:text-brand`.',
      ],
      starterHtml: `<div>
  <aside>Menu</aside>
  <main>Content</main>
</div>`,
      solutionHtml: `<style>
  /*
  @import "tailwindcss";
  @theme {
    --color-brand: #22c55e;
  }
  */
</style>
<div class="grid grid-cols-[200px_1fr] gap-4">
  <aside class="rounded-xl bg-slate-900 p-4 text-[13px] text-slate-300">
    <a href="#" class="block hover:text-brand">Menu</a>
  </aside>
  <main class="rounded-xl bg-slate-900 p-4 text-white">Content</main>
</div>`,
      hintBn: 'যেকোনো arbitrary মানের ভেতরে স্পেস লাগলে অবশ্যই আন্ডারস্কোর (`_`) দেবে।',
      hintEn: 'Always replace spaces inside arbitrary bracket values with underscores (`_`).',
    },
  },
  'transitions-animations': {
    shortTitleBn: 'Transitions ও Motion',
    shortTitleEn: 'Transitions & Motion',
    exercise: {
      promptBn:
        'স্কেলিটন লোডার (`animate-pulse`) ও হোভার-লিফট কার্ডের আচরণ নিচের প্রিভিউতে দেখে নাও।',
      promptEn:
        'Preview a pulsing skeleton loader placeholder beside a smooth hover-lift card in TryIt.',
      twExample: `<div class="space-y-2 rounded-xl bg-slate-800 p-4">
  <div class="h-4 w-2/3 animate-pulse rounded bg-slate-700"></div>
  <div class="h-3 w-full animate-pulse rounded bg-slate-700"></div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; }
  .card { max-width: 280px; padding: 16px; border-radius: 12px; background: #1e293b; border: 1px solid #334155; display: grid; gap: 10px; }
  .bar { border-radius: 6px; background: #334155; animation: pulse 1.4s ease-in-out infinite; }
  .b1 { height: 14px; width: 65%; }
  .b2 { height: 10px; width: 100%; }
  .b3 { height: 10px; width: 80%; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
</style>
<div class="card">
  <div class="bar b1"></div>
  <div class="bar b2"></div>
  <div class="bar b3"></div>
</div>`,
      solutionHtml: `<div class="max-w-xs space-y-2.5 rounded-xl border border-slate-700 bg-slate-800 p-4">
  <div class="h-3.5 w-2/3 rounded bg-slate-700 motion-safe:animate-pulse"></div>
  <div class="h-2.5 w-full rounded bg-slate-700 motion-safe:animate-pulse"></div>
  <div class="h-2.5 w-4/5 rounded bg-slate-700 motion-safe:animate-pulse"></div>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'হোভার করলে কার্ডটিকে স্মুথলি `4px` উপরে তুলতে কোন ক্লাস কম্বিনেশন ব্যবহার করবে?',
          questionEn: 'Which utility combo smoothly lifts a card upward by `4px` when hovered?',
          explanationBn: '`transition duration-200` পরিবর্তনটিকে স্মুথ করে এবং `hover:-translate-y-1` এলিমেন্টকে ৪px উপরে তোলে।',
          explanationEn: '`transition duration-200` animates the change while `hover:-translate-y-1` lifts it up `4px`.',
          options: [
            { textBn: '`transition duration-200 hover:-translate-y-1`', textEn: '`transition duration-200 hover:-translate-y-1`', isCorrect: true },
            { textBn: '`animate-spin hover:mt-1`', textEn: '`animate-spin hover:mt-1`', isCorrect: false },
            { textBn: '`static hover:top-4`', textEn: '`static hover:top-4`', isCorrect: false },
            { textBn: '`scale-0 duration-0`', textEn: '`scale-0 duration-0`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ইন্টারঅ্যাক্টিভ লোডিং বাটন তৈরি করো যাতে `transition duration-200`, `hover:scale-[1.02]`, ও একটি `animate-spin` স্পিনার থাকবে।',
      briefEn:
        'Style a saving button with smooth transitions, subtle hover scale, and a reduced-motion-safe spinning loader icon.',
      tasksBn: [
        'বাটনে `inline-flex items-center gap-2 transition duration-200 motion-reduce:transition-none` দাও।',
        'স্পিনারে `size-4 rounded-full border-2 border-slate-900/30 border-t-slate-950 motion-safe:animate-spin` দাও।',
        'পাশে `Saving...` টেক্সট দেখাও।',
      ],
      tasksEn: [
        'Style the button with `inline-flex items-center gap-2 transition duration-200 motion-reduce:transition-none`.',
        'Build the spinner ring using `border-2`, `border-t-slate-950`, and `motion-safe:animate-spin`.',
        'Keep the button text clear (`Saving...`).',
      ],
      starterHtml: `<button type="button" disabled>
  <span></span>
  <span>Saving...</span>
</button>`,
      solutionHtml: `<button
  type="button"
  disabled
  class="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition duration-200 hover:scale-[1.02] motion-reduce:transition-none disabled:opacity-75"
>
  <span class="size-4 rounded-full border-2 border-slate-950/30 border-t-slate-950 motion-safe:animate-spin"></span>
  <span>Saving...</span>
</button>`,
      hintBn: '`border-t-slate-950` দিয়ে বৃত্তের শুধু উপরের দিকটা গাঢ় করলেই সুন্দর স্পিনার রিং তৈরি হয়ে যায়!',
      hintEn: 'Making just one side darker with `border-t-*` creates a crisp spinning loader with zero SVGs.',
    },
  },
  'forms-inputs': {
    shortTitleBn: 'Forms & Inputs',
    shortTitleEn: 'Forms & Inputs',
    exercise: {
      promptBn:
        'একটি ফর্মের ইনপুটে ক্লিক ও ভুল মান লিখে দেখো কীভাবে `focus` রিং এবং `invalid` বর্ডার কাজ করে।',
      promptEn:
        'Test focus rings, placeholder styling, and native validation borders inside the live form preview.',
      twExample: `<input
  type="email"
  required
  placeholder="you@example.com"
  class="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
/>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  label { display: block; max-width: 280px; font-size: 13px; font-weight: 600; color: #cbd5e1; }
  input {
    margin-top: 6px; width: 100%; box-sizing: border-box;
    border-radius: 8px; border: 1px solid #475569; background: #020617;
    padding: 9px 12px; color: #fff; font-size: 14px;
  }
  input:focus { outline: none; border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56,189,248,0.28); }
  input:user-invalid { border-color: #f43f5e; }
</style>
<label>
  Username (min 4 chars)
  <input type="text" required minlength="4" placeholder="naiem" />
</label>`,
      solutionHtml: `<label class="block max-w-xs text-sm font-semibold text-slate-200">
  Username
  <input
    type="text"
    required
    minlength="4"
    placeholder="naiem"
    class="peer mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40 invalid:border-rose-500"
  />
  <span class="mt-1 hidden text-xs text-rose-400 peer-invalid:block">
    Minimum 4 characters required.
  </span>
</label>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'HTML চেকবক্স বা রেডিও বাটনের রঙ Tailwind-এ পরিবর্তন করতে কোন ইউটিলিটি ব্যবহার করবে?',
          questionEn: 'Which utility tints native checkboxes and radio buttons in Tailwind?',
          explanationBn: '`accent-emerald-500` এর মতো `accent-*` ক্লাস সরাসরি নেটিভ চেকবক্স ও রেডিওর রঙ বদলে দেয়।',
          explanationEn: 'Utilities like `accent-emerald-500` style native checkbox and radio button controls directly.',
          options: [
            { textBn: '`accent-emerald-500`', textEn: '`accent-emerald-500`', isCorrect: true },
            { textBn: '`text-emerald-500`', textEn: '`text-emerald-500`', isCorrect: false },
            { textBn: '`font-emerald-500`', textEn: '`font-emerald-500`', isCorrect: false },
            { textBn: '`check-emerald-500`', textEn: '`check-emerald-500`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সাইন-আপ কার্ড তৈরি করো যেখানে ইমেইল ইনপুট, `accent-emerald-500` চেকবক্স, এবং পরিষ্কার ফোকাস রিংসহ সাবমিট বাটন থাকবে।',
      briefEn:
        'Style a compact newsletter signup form with a `peer` email input, `accent-emerald-500` consent checkbox, and accessible submit button.',
      tasksBn: [
        'ইমেইল ইনপুটে `w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400` দাও।',
        'ইনপুটে `peer` যোগ করে ভুল ইমেইলে `peer-invalid:block` মেসেজ দেখাও।',
        'চেকবক্সে `accent-emerald-500` দাও।',
      ],
      tasksEn: [
        'Style the email input with `focus:outline-none focus:ring-2 focus:ring-sky-400`.',
        'Use `peer` + `peer-invalid:block` for inline email error feedback.',
        'Color the native checkbox with `accent-emerald-500`.',
      ],
      starterHtml: `<form>
  <label>Email <input type="email" required placeholder="you@site.com" /></label>
  <label><input type="checkbox" required /> Agree to terms</label>
  <button type="submit">Join Now</button>
</form>`,
      solutionHtml: `<form class="max-w-sm space-y-4 rounded-2xl border border-slate-700 bg-slate-800 p-5">
  <label class="block text-sm font-medium text-slate-200">
    Email
    <input
      type="email"
      required
      placeholder="you@site.com"
      class="peer mt-1.5 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
    />
    <span class="mt-1 hidden text-xs text-rose-400 peer-invalid:block">Valid email required.</span>
  </label>
  <label class="flex items-center gap-2 text-xs text-slate-300">
    <input type="checkbox" required class="size-4 accent-emerald-500" />
    <span>Agree to terms</span>
  </label>
  <button
    type="submit"
    class="w-full rounded-lg bg-emerald-500 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
  >
    Join Now
  </button>
</form>`,
      hintBn: '`focus:outline-none` দিলে সবসময় `focus:ring-2` পাশে রাখবে যাতে কীবোর্ড ফোকাস হারিয়ে না যায়।',
      hintEn: 'Always pair `focus:outline-none` with a crisp `focus:ring-2` indicator.',
    },
  },
  'cards-navbars': {
    shortTitleBn: 'Cards & Navbars',
    shortTitleEn: 'Cards & Navbars',
    exercise: {
      promptBn:
        'একটি স্ট্যাটাস ব্যাজ ও সমান-উচ্চতার দুটি কার্ড প্রিভিউ করো — বর্ণনা ছোট-বড় হলেও নিচের বাটন এক সরলরেখায় থাকবে।',
      promptEn:
        'Inspect equal-height cards with a pill badge and bottom-locked CTA buttons inside the preview.',
      twExample: `<article class="flex h-full flex-col rounded-xl border border-slate-700 bg-slate-800 p-4">
  <span class="w-fit rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">New</span>
  <h3 class="mt-2 font-bold">Card Title</h3>
  <button class="mt-auto rounded-lg bg-sky-500 py-1.5 text-xs font-bold text-slate-950">Open</button>
</article>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .card { display: flex; flex-direction: column; height: 100%; box-sizing: border-box; padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #334155; }
  .badge { width: max-content; border-radius: 999px; background: rgba(16,185,129,0.18); color: #6ee7b7; padding: 2px 9px; font-size: 11px; font-weight: 700; }
  p { font-size: 12px; color: #94a3b8; margin: 6px 0 12px; }
  button { margin-top: auto; border: none; border-radius: 8px; background: #38bdf8; color: #082f49; font-weight: 700; padding: 7px; font-size: 12px; }
</style>
<div class="row">
  <div class="card"><span class="badge">Free</span><h3>CSS Grid</h3><p>Short note.</p><button>Open</button></div>
  <div class="card"><span class="badge">Pro</span><h3>React Hooks</h3><p>Longer description demonstrating bottom alignment across cards.</p><button>Open</button></div>
</div>`,
      solutionHtml: `<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
  <article class="flex h-full flex-col rounded-xl border border-slate-700 bg-slate-800 p-4">
    <span class="w-fit rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">Free</span>
    <h3 class="mt-2 text-base font-bold text-white">CSS Grid</h3>
    <p class="mt-1 mb-4 text-xs text-slate-400">Short note.</p>
    <button type="button" class="mt-auto rounded-lg bg-sky-500 py-1.5 text-xs font-bold text-slate-950">Open</button>
  </article>
  <article class="flex h-full flex-col rounded-xl border border-slate-700 bg-slate-800 p-4">
    <span class="w-fit rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">Pro</span>
    <h3 class="mt-2 text-base font-bold text-white">React Hooks</h3>
    <p class="mt-1 mb-4 text-xs text-slate-400">Longer description demonstrating bottom alignment across cards.</p>
    <button type="button" class="mt-auto rounded-lg bg-sky-500 py-1.5 text-xs font-bold text-slate-950">Open</button>
  </article>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি স্ট্যাটাস ব্যাজকে সম্পূর্ণ গোল ক্যাপসুল বা পিল শেপ দিতে কোন ক্লাস ব্যবহার করবে?',
          questionEn: 'Which border-radius utility turns a short status badge into a capsule pill?',
          explanationBn: '`rounded-full` প্রস্থ-উচ্চতা যাই হোক দুই পাশকে পুরোপুরি গোল করে দেয়।',
          explanationEn: '`rounded-full` applies maximum border radius so short inline badges form smooth pills.',
          options: [
            { textBn: '`rounded-full`', textEn: '`rounded-full`', isCorrect: true },
            { textBn: '`rounded-none`', textEn: '`rounded-none`', isCorrect: false },
            { textBn: '`rounded-sm`', textEn: '`rounded-sm`', isCorrect: false },
            { textBn: '`border-dashed`', textEn: '`border-dashed`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি `sticky` নেভবার লেখো যাতে বামে ব্র্যান্ড নাম, মাঝে নেভিগেশন লিংক (মোবাইলে লুকানো), ও ডানে একটি `New` ব্যাজ থাকবে।',
      briefEn:
        'Build a translucent sticky navbar with a brand mark, desktop-only links, and a compact pill badge on the right.',
      tasksBn: [
        'হেডারে `sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md` দাও।',
        'ভেতরের কনটেইনারে `mx-auto flex max-w-5xl items-center justify-between px-4 py-3` দাও।',
        'মেনু লিংকগুলো `hidden gap-4 sm:flex` দিয়ে ফোনে লুকিয়ে রাখো।',
      ],
      tasksEn: [
        'Apply `sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md` on `<header>`.',
        'Center inner content with `mx-auto flex max-w-5xl items-center justify-between px-4 py-3`.',
        'Hide nav links on phones using `hidden gap-4 sm:flex`.',
      ],
      starterHtml: `<header>
  <a href="#">DevSchool</a>
  <nav>
    <a href="#">HTML</a>
    <a href="#">Tailwind</a>
  </nav>
  <span>v4</span>
</header>`,
      solutionHtml: `<header class="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
  <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
    <a href="#" class="text-base font-extrabold text-white">DevSchool</a>
    <nav class="hidden items-center gap-5 text-sm text-slate-300 sm:flex">
      <a href="#" class="hover:text-white">HTML</a>
      <a href="#" class="hover:text-white">Tailwind</a>
    </nav>
    <span class="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">v4</span>
  </div>
</header>`,
      hintBn: '`backdrop-blur-md` শুধু তখনই চোখে পড়বে যখন ব্যাকগ্রাউন্ডে অপাসিটি থাকে (যেমন `bg-slate-950/80`)।',
      hintEn: '`backdrop-blur-md` only shows through when paired with a semi-transparent background like `bg-slate-950/80`.',
    },
  },
  'reusable-patterns': {
    shortTitleBn: 'Patterns & cn()',
    shortTitleEn: 'Patterns & cn()',
    exercise: {
      promptBn:
        'একটি ভ্যারিয়েন্ট-ভিত্তিক ব্যাজ প্রিভিউ করো — প্রতিটি স্ট্যাটাস সম্পূর্ণ স্ট্যাটিক ক্লাস ম্যাপ থেকে রঙ নেয়।',
      promptEn:
        'Preview a status badge switcher backed by a static variant lookup map instead of broken template strings.',
      twExample: `const BADGE_MAP = {
  ok: 'bg-emerald-500/15 text-emerald-300',
  warn: 'bg-amber-500/15 text-amber-300',
  error: 'bg-rose-500/15 text-rose-300',
}`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .pill { display: inline-block; border-radius: 999px; padding: 5px 12px; font-size: 12px; font-weight: 700; margin-right: 6px; }
  .ok { background: rgba(16,185,129,0.18); color: #6ee7b7; }
  .warn { background: rgba(245,158,11,0.18); color: #fcd34d; }
  .err { background: rgba(244,63,94,0.18); color: #fda4af; }
</style>
<span class="pill ok">Passed</span>
<span class="pill warn">Pending</span>
<span class="pill err">Failed</span>`,
      solutionHtml: `<div class="flex gap-2">
  <span class="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">Passed</span>
  <span class="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">Pending</span>
  <span class="rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-300">Failed</span>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাইরের `className` দিয়ে `Button`-এর `px-4` কে `px-6` দিয়ে নিরাপদে ওভাররাইড করতে কোন হেল্পার প্যাকেজ ব্যবহার করবে?',
          questionEn: 'Which package inside `cn()` safely lets `px-6` override an existing `px-4` utility?',
          explanationBn: '`tailwind-merge` একই CSS প্রপার্টির কনফ্লিক্টিং ক্লাস দূর করে শেষের ক্লাসটিকে কার্যকর রাখে।',
          explanationEn: '`tailwind-merge` resolves utility conflicts so the later `px-6` cleanly replaces `px-4`.',
          options: [
            { textBn: '`tailwind-merge`', textEn: '`tailwind-merge`', isCorrect: true },
            { textBn: '`lodash`', textEn: '`lodash`', isCorrect: false },
            { textBn: '`zod`', textEn: '`zod`', isCorrect: false },
            { textBn: '`dayjs`', textEn: '`dayjs`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ভাঙা ডাইনামিক কোডকে (`bg-${tone}-500`) নিরাপদ স্ট্যাটিক `VARIANT_MAP` ও `cn()` প্যাটার্নে রূপান্তর করো।',
      briefEn:
        'Refactor an unsafe interpolated class string into a complete static `VARIANT_MAP` combined with `cn()`.',
      tasksBn: [
        '`ALERT_STYLES` অবজেক্টে `info`, `success`, ও `danger` কী-এর জন্য সম্পূর্ণ ক্লাস স্ট্রিং লেখো।',
        '`cn()` কল করে বেস ক্লাসের সাথে ভ্যারিয়েন্ট ও অতিরিক্ত `className` জুড়ে দাও।',
        'কোনো string interpolation (`${tone}`) রাখবে না।',
      ],
      tasksEn: [
        'Define complete static class strings for `info`, `success`, and `danger`.',
        'Combine base classes, variant classes, and optional `className` via `cn()`.',
        'Eliminate broken string interpolation like `bg-${tone}-500`.',
      ],
      starterHtml: `// Broken pattern:
// const cls = \`rounded-lg p-3 bg-\${tone}-500 text-white\``,
      solutionHtml: `const ALERT_STYLES = {
  info: 'border-sky-500/40 bg-sky-500/10 text-sky-200',
  success: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
  danger: 'border-rose-500/40 bg-rose-500/10 text-rose-200',
} as const

type AlertTone = keyof typeof ALERT_STYLES

export function alertClass(tone: AlertTone, extra?: string) {
  return cn('rounded-xl border px-4 py-3 text-sm', ALERT_STYLES[tone], extra)
}`,
      hintBn: 'Tailwind বিল্ড স্ক্যানার সবসময় পুরো স্ট্রিং খোঁজে — তাই অবজেক্টের ভেতরে সম্পূর্ণ ক্লাস নাম লেখো।',
      hintEn: 'Tailwind scans literal tokens, so keep full class strings inside lookup objects.',
    },
  },
  'best-practices': {
    shortTitleBn: 'Best Practices',
    shortTitleEn: 'Best Practices',
    exercise: {
      promptBn:
        'একটি ভালো কন্ট্রাস্ট ও সেমান্টিক `<button>` সহ কার্ড প্রিভিউ করো — Tab চেপে ফোকাস রিংটি দেখে নাও।',
      promptEn:
        'Inspect a semantic `<button>` with crisp color contrast and a keyboard-visible focus ring.',
      twExample: `<button
  type="button"
  class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
>
  Continue
</button>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #f8fafc; font-family: system-ui, sans-serif; color: #0f172a; }
  .card { max-width: 280px; background: #fff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px; }
  p { margin: 6px 0 12px; font-size: 13px; color: #334155; }
  button { border: none; border-radius: 8px; background: #0f172a; color: #fff; padding: 8px 14px; font-size: 13px; font-weight: 700; cursor: pointer; }
  button:focus-visible { outline: 2px solid #0284c7; outline-offset: 2px; }
</style>
<div class="card">
  <strong>Clean Card</strong>
  <p>High-contrast copy stays readable on every display.</p>
  <button type="button">Continue</button>
</div>`,
      solutionHtml: `<div class="max-w-xs rounded-xl border border-slate-300 bg-white p-4 text-slate-900">
  <strong class="font-bold">Clean Card</strong>
  <p class="mt-1.5 mb-3 text-sm text-slate-700">High-contrast copy stays readable on every display.</p>
  <button
    type="button"
    class="rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-bold text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
  >
    Continue
  </button>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন এলিমেন্টে ক্লিক করলে একটি অ্যাকশন ঘটবে — সেটি HTML ও Tailwind-এ কীভাবে লেখা সবচেয়ে সঠিক?',
          questionEn: 'Which element should you use for an interactive action button?',
          explanationBn: 'কীবোর্ড অ্যাক্সেস ও স্ক্রিন রিডারের জন্য ক্লিকেবল অ্যাকশনে সবসময় `<button type="button">` ব্যবহার করা উচিত, `<div>` নয়।',
          explanationEn: 'Always use a semantic `<button type="button">` so keyboard and screen-reader users get native support.',
          options: [
            { textBn: '`<button type="button">`', textEn: '`<button type="button">`', isCorrect: true },
            { textBn: '`<div onClick={...}>`', textEn: '`<div onClick={...}>`', isCorrect: false },
            { textBn: '`<span className="cursor-pointer">`', textEn: '`<span className="cursor-pointer">`', isCorrect: false },
            { textBn: '`<b>` ট্যাগ', textEn: 'A `<b>` tag', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি অগোছালো, কম কন্ট্রাস্ট ও `<div>`-বাটনওয়ালা কার্ডকে সেমান্টিক HTML এবং পরিষ্কার Tailwind স্কেলে রিফ্যাক্টর করো।',
      briefEn:
        'Refactor a low-contrast card using a fake `<div>` button and arbitrary pixels into clean semantic Tailwind.',
      tasksBn: [
        '`<div>` বদলে `<button type="button">` ব্যবহার করো এবং `focus-visible:ring-2` দাও।',
        '`text-gray-300` বদলে `text-slate-700` দাও যাতে সাদা ব্যাকগ্রাউন্ডে স্পষ্ট পড়া যায়।',
        '`p-[15px] rounded-[11px]` বদলে স্ট্যান্ডার্ড `p-4 rounded-xl` লেখো।',
      ],
      tasksEn: [
        'Swap the fake `<div>` button for `<button type="button">` with `focus-visible:ring-2`.',
        'Replace `text-gray-300` with `text-slate-700` for readable contrast on white.',
        'Use standard scale tokens `p-4 rounded-xl` instead of arbitrary pixels.',
      ],
      starterHtml: `<div class="bg-white p-[15px] rounded-[11px]">
  <p class="text-gray-300">Notice text</p>
  <div onclick="save()">Save</div>
</div>`,
      solutionHtml: `<section class="max-w-xs rounded-xl border border-slate-200 bg-white p-4">
  <p class="text-sm text-slate-700">Notice text</p>
  <button
    type="button"
    class="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
  >
    Save
  </button>
</section>`,
      hintBn: 'যখনই কোনো `<div>`-এ `onClick` লিখতে ইচ্ছে হবে, সাথে সাথে `<button>` লিখে ফেলো!',
      hintEn: 'Whenever you reach for `onClick` on a `<div>`, switch it to `<button type="button">`.',
    },
  },
}
