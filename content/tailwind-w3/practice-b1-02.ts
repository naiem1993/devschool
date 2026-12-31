import type { TailwindPracticeDef } from './types'

export const TAILWIND_PRACTICE_B1_02: Record<string, TailwindPracticeDef> = {
  introduction: {
    shortTitleBn: 'Utility-First',
    shortTitleEn: 'Utility-First',
    exercise: {
      promptBn:
        'একটি সাধারণ নোটিশ ব্যানারকে utility-first চিন্তাভাবনা দিয়ে সাজাও — ব্যাকগ্রাউন্ড, বর্ডার, প্যাডিং এবং রাউন্ডেড কর্নার পরিবর্তন করে দেখো।',
      promptEn:
        'Style a notice banner with utility-first spacing, rounded corners, and high-contrast colors in the live preview.',
      twExample: `<div class="rounded-xl border border-sky-500/40 bg-sky-950/60 p-4 text-sky-200">
  নতুন লেসন প্রকাশিত হয়েছে!
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; }
  .banner {
    padding: 16px;
    border-radius: 12px;
    border: 1px solid #0ea5e9;
    background: rgba(8, 47, 73, 0.7);
    color: #bae6fd;
    font-size: 14px;
    font-weight: 600;
  }
</style>
<div class="banner">নতুন লেসন প্রকাশিত হয়েছে!</div>`,
      solutionHtml: `<div class="rounded-xl border border-sky-500/40 bg-sky-950/70 p-4 text-sm font-semibold text-sky-200">
  নতুন লেসন প্রকাশিত হয়েছে!
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বড় প্রোজেক্টে একই লম্বা Tailwind ক্লাস লিস্ট বারবার কপি-পেস্ট না করে কী করা সবচেয়ে ভালো?',
          questionEn: 'What is the cleanest way to avoid repeating long Tailwind class strings across many pages?',
          explanationBn: 'বারবার ব্যবহৃত UI অংশটিকে একটি রিউজেবল React কম্পোনেন্টে (যেমন `<Badge />` বা `<Card />`) নিয়ে রাখা সবচেয়ে পরিষ্কার সমাধান।',
          explanationEn: 'Extract repeated markup and utility classes into a reusable component such as `<Badge />` or `<Card />`.',
          options: [
            { textBn: 'একটি রিউজেবল কম্পোনেন্ট (যেমন `<Badge />`) তৈরি করা', textEn: 'Extract a reusable component (like `<Badge />`)', isCorrect: true },
            { textBn: 'সব জায়গায় ইনলাইন `style=""` লেখা', textEn: 'Switch everything back to inline `style=""` attributes', isCorrect: false },
            { textBn: 'Tailwind আনইনস্টল করা', textEn: 'Uninstall Tailwind CSS', isCorrect: false },
            { textBn: 'ক্লাসগুলো `.env` ফাইলে রাখা', textEn: 'Store class names inside `.env`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোফাইল ব্যাজ কার্ড তৈরি করো যেখানে হালকা ডার্ক ব্যাকগ্রাউন্ড (`bg-slate-800`), গোল কর্নার (`rounded-xl`), চারদিকে প্যাডিং (`p-5`), ও স্পষ্ট টাইটেল থাকবে।',
      briefEn:
        'Build a compact profile card using Tailwind utilities for dark surface, rounded corners, border, and crisp text hierarchy.',
      tasksBn: [
        '`bg-slate-800 border border-slate-700 rounded-xl p-5` ব্যবহার করো।',
        'নামের জন্য `text-lg font-bold text-white` দাও।',
        'রোল/পদবির জন্য `text-sm text-emerald-400` দাও।',
      ],
      tasksEn: [
        'Use `bg-slate-800 border border-slate-700 rounded-xl p-5`.',
        'Style the name with `text-lg font-bold text-white`.',
        'Style the role label with `text-sm text-emerald-400`.',
      ],
      starterHtml: `<div class="">
  <h3>রাহাত হাসান</h3>
  <p>Frontend Developer</p>
</div>`,
      solutionHtml: `<div class="max-w-xs rounded-xl border border-slate-700 bg-slate-800 p-5">
  <h3 class="text-lg font-bold text-white">রাহাত হাসান</h3>
  <p class="text-sm text-emerald-400">Frontend Developer</p>
</div>`,
      hintBn: 'সবগুলো ক্লাস সরাসরি `<div>`, `<h3>` ও `<p>`-এ স্পেস দিয়ে বসালেই কাজ হয়ে যাবে।',
      hintEn: 'Separate every utility class with a single space inside `class="..."`.',
    },
  },
  'setup-v4': {
    shortTitleBn: 'Setup v4',
    shortTitleEn: 'Setup v4',
    exercise: {
      promptBn:
        'Tailwind v4-এ এক লাইনের `@import "tailwindcss";` ও কাস্টম `@theme` ব্র্যান্ড রঙ কীভাবে কাজ করে তা নিচে দেখে নাও।',
      promptEn:
        'Inspect how a Tailwind v4 CSS-first `@theme` color token applies in the live preview.',
      twExample: `@import "tailwindcss";

@theme {
  --color-brand: #22c55e;
}`,
      starterHtml: `<style>
  :root { --color-brand: #22c55e; }
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; }
  .chip {
    display: inline-block;
    padding: 8px 16px;
    border-radius: 8px;
    background: var(--color-brand);
    color: #052e16;
    font-weight: 700;
  }
</style>
<span class="chip">bg-brand (Tailwind v4)</span>`,
      solutionHtml: `<!-- src/index.css -->
<style>
  /* @import "tailwindcss"; */
  /* @theme { --color-brand: #22c55e; } */
</style>
<button class="rounded-lg bg-brand px-4 py-2 font-bold text-slate-950">
  Save Changes
</button>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Vite প্রোজেক্টে Tailwind v4 যুক্ত করতে কোন প্লাগইনটি ইনস্টল করা হয়?',
          questionEn: 'Which Vite plugin integrates Tailwind CSS v4 directly into a Vite build?',
          explanationBn: '`@tailwindcss/vite` প্লাগইনটি `vite.config.ts`-এ যোগ করলেই আলাদা PostCSS কনফিগ ছাড়াই Tailwind v4 চলে।',
          explanationEn: '`@tailwindcss/vite` wires Tailwind CSS v4 straight into Vite with zero PostCSS boilerplate.',
          options: [
            { textBn: '`@tailwindcss/vite`', textEn: '`@tailwindcss/vite`', isCorrect: true },
            { textBn: '`tailwind-config-old`', textEn: '`tailwind-config-old`', isCorrect: false },
            { textBn: '`vite-plugin-bootstrap`', textEn: '`vite-plugin-bootstrap`', isCorrect: false },
            { textBn: '`jquery-css-loader`', textEn: '`jquery-css-loader`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি Tailwind v4 স্টার্টার `index.css` ফাইলের স্নিপেট লেখো যাতে Tailwind ইমপোর্ট করা থাকবে এবং `--color-accent` নামে একটি কাস্টম থিম রঙ থাকবে।',
      briefEn:
        'Write a minimal Tailwind v4 `index.css` snippet importing Tailwind and defining a custom `--color-accent` token inside `@theme`.',
      tasksBn: [
        'প্রথম লাইনে `@import "tailwindcss";` লেখো।',
        '`@theme { ... }` ব্লকের ভেতরে `--color-accent: #0ea5e9;` যোগ করো।',
        'পুরোনো `@tailwind base/utilities` ব্যবহার করবে না।',
      ],
      tasksEn: [
        'Start with `@import "tailwindcss";`.',
        'Add `--color-accent: #0ea5e9;` inside `@theme { ... }`.',
        'Avoid legacy v3 `@tailwind` directives.',
      ],
      starterHtml: `/* src/index.css */
/* TODO: Import Tailwind v4 and add @theme color */`,
      solutionHtml: `/* src/index.css */
@import "tailwindcss";

@theme {
  --color-accent: #0ea5e9;
  --color-surface: #0f172a;
}`,
      hintBn: 'v4-এ সব কাস্টম ডিজাইন টোকেন `--color-*` ফরম্যাটে `@theme` ব্লকের ভেতরে থাকে।',
      hintEn: 'Prefix custom colors with `--color-` inside `@theme` so Tailwind generates `bg-accent`, `text-accent`, and `border-accent`.',
    },
  },
  'colors-backgrounds': {
    shortTitleBn: 'Colors ও BG',
    shortTitleEn: 'Colors & BG',
    exercise: {
      promptBn:
        'লাইভ প্রিভিউতে ব্যাকগ্রাউন্ড ও অপাসিটি বদলে দেখো কীভাবে হালকা আভাযুক্ত (tinted) স্ট্যাটাস ব্যাজ তৈরি হয়।',
      promptEn:
        'Experiment with tinted background opacity colors to create soft status badges in TryIt.',
      twExample: `<span class="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300">
  Pending
</span>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; display: flex; gap: 8px; }
  .badge { padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }
  .ok { background: rgba(16, 185, 129, 0.2); color: #6ee7b7; }
  .warn { background: rgba(245, 158, 11, 0.2); color: #fcd34d; }
  .err { background: rgba(244, 63, 94, 0.2); color: #fda4af; }
</style>
<span class="badge ok">Paid</span>
<span class="badge warn">Pending</span>
<span class="badge err">Failed</span>`,
      solutionHtml: `<div class="flex gap-2">
  <span class="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">Paid</span>
  <span class="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">Pending</span>
  <span class="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-300">Failed</span>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাঁ থেকে ডানে নীল থেকে সবুজ গ্রেডিয়েন্ট দিতে নিচের কোন ক্লাস কম্বিনেশনটি সঠিক?',
          questionEn: 'Which Tailwind classes produce a horizontal gradient from sky blue to emerald green?',
          explanationBn: '`bg-gradient-to-r` দিক নির্ধারণ করে এবং `from-*` ও `to-*` শুরু ও শেষের রঙ দেয়।',
          explanationEn: '`bg-gradient-to-r` sets direction while `from-*` and `to-*` set start and end color stops.',
          options: [
            { textBn: '`bg-gradient-to-r from-sky-500 to-emerald-500`', textEn: '`bg-gradient-to-r from-sky-500 to-emerald-500`', isCorrect: true },
            { textBn: '`bg-mix-sky-emerald`', textEn: '`bg-mix-sky-emerald`', isCorrect: false },
            { textBn: '`color-fade-right`', textEn: '`color-fade-right`', isCorrect: false },
            { textBn: '`text-sky-500 bg-emerald-500`', textEn: '`text-sky-500 bg-emerald-500`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি আকর্ষণীয় হিরো ব্যানার বক্স লেখো যাতে `slate-900` ব্যাকগ্রাউন্ড, হালকা `sky-500/30` বর্ডার এবং গ্রেডিয়েন্ট CTA বাটন থাকবে।',
      briefEn:
        'Style a compact hero banner card with a dark surface, translucent sky border, readable subtitle, and gradient CTA button.',
      tasksBn: [
        'ব্যানারে `bg-slate-900 border border-sky-500/30 rounded-2xl p-6` দাও।',
        'টাইটেলে `text-white` ও সাবটাইটেলে `text-slate-300` ব্যবহার করো।',
        'বাটনে `bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950` দাও।',
      ],
      tasksEn: [
        'Wrap the banner in `bg-slate-900 border border-sky-500/30 rounded-2xl p-6`.',
        'Use `text-white` for the heading and `text-slate-300` for supporting copy.',
        'Style the button with `bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950`.',
      ],
      starterHtml: `<section>
  <h2>Tailwind CSS শিখো</h2>
  <p>দ্রুত, পরিষ্কার এবং আধুনিক UI তৈরি করো।</p>
  <button type="button">শুরু করো</button>
</section>`,
      solutionHtml: `<section class="rounded-2xl border border-sky-500/30 bg-slate-900 p-6">
  <h2 class="text-xl font-bold text-white">Tailwind CSS শিখো</h2>
  <p class="mt-2 text-sm text-slate-300">দ্রুত, পরিষ্কার এবং আধুনিক UI তৈরি করো।</p>
  <button
    type="button"
    class="mt-4 rounded-lg bg-gradient-to-r from-sky-500 to-emerald-400 px-5 py-2 text-sm font-bold text-slate-950"
  >
    শুরু করো
  </button>
</section>`,
      hintBn: 'উজ্জ্বল গ্রেডিয়েন্টের উপর গাঢ় লেখা (`text-slate-950`) দিলে কন্ট্রাস্ট অনেক পরিষ্কার থাকে।',
      hintEn: 'Dark text (`text-slate-950`) gives crisp legibility over bright sky-to-emerald gradients.',
    },
  },
  'spacing-sizing': {
    shortTitleBn: 'Spacing ও Sizing',
    shortTitleEn: 'Spacing & Sizing',
    exercise: {
      promptBn:
        'একটি সেন্টার করা কনটেইনারে `max-w-sm`, `mx-auto`, `p-6`, এবং `space-y-3` কীভাবে কাজ করে তা চালিয়ে দেখো।',
      promptEn:
        'Test how `max-w-sm`, `mx-auto`, `p-6`, and `space-y-3` stack and center elements cleanly.',
      twExample: `<div class="mx-auto max-w-sm space-y-3 rounded-xl bg-slate-800 p-6">
  <div>Item 1</div>
  <div>Item 2</div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .wrap { max-width: 340px; margin: 0 auto; padding: 24px; background: #1e293b; border-radius: 12px; }
  .wrap > * + * { margin-top: 12px; }
  .item { padding: 10px 14px; background: #0f172a; border-radius: 8px; font-size: 13px; }
</style>
<div class="wrap">
  <div class="item">প্রথম ধাপ: সেটআপ</div>
  <div class="item">দ্বিতীয় ধাপ: স্পেসিং</div>
  <div class="item">তৃতীয় ধাপ: লেআউট</div>
</div>`,
      solutionHtml: `<div class="mx-auto max-w-sm space-y-3 rounded-xl bg-slate-800 p-6 text-slate-100">
  <div class="rounded-lg bg-slate-900 px-3.5 py-2.5 text-sm">প্রথম ধাপ: সেটআপ</div>
  <div class="rounded-lg bg-slate-900 px-3.5 py-2.5 text-sm">দ্বিতীয় ধাপ: স্পেসিং</div>
  <div class="rounded-lg bg-slate-900 px-3.5 py-2.5 text-sm">তৃতীয় ধাপ: লেআউট</div>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি `max-w-lg` বক্সকে প্যারেন্টের অনুভূমিকভাবে মাঝখানে আনতে কোন ক্লাসটি যোগ করতে হয়?',
          questionEn: 'Which utility centers a `max-w-lg` container horizontally inside its parent?',
          explanationBn: '`mx-auto` বাম ও ডান পাশে `margin: auto` সেট করে কনটেইনারটিকে ঠিক মাঝখানে বসায়।',
          explanationEn: '`mx-auto` sets `margin-left: auto; margin-right: auto;`, centering block containers horizontally.',
          options: [
            { textBn: '`mx-auto`', textEn: '`mx-auto`', isCorrect: true },
            { textBn: '`text-center`', textEn: '`text-center`', isCorrect: false },
            { textBn: '`p-auto`', textEn: '`p-auto`', isCorrect: false },
            { textBn: '`space-x-auto`', textEn: '`space-x-auto`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সেন্টার করা লগ-ইন পেজ শেল লেখো যাতে `min-h-screen`, `max-w-md mx-auto`, এবং ইনপুটগুলোর মাঝে `space-y-4` স্পেসিং থাকবে।',
      briefEn:
        'Build a centered login form shell using `min-h-screen`, `max-w-md mx-auto`, and vertical `space-y-4` rhythm.',
      tasksBn: [
        'বাইরের পেজে `min-h-screen bg-slate-950 p-6` দাও (যেন ছোট স্ক্রিনে কনটেন্ট না কাটে)।',
        'ফর্ম কার্ডে `mx-auto w-full max-w-md rounded-2xl bg-slate-900 p-6 space-y-4` দাও।',
        'সাবমিট বাটনে `w-full py-2.5` ব্যবহার করো।',
      ],
      tasksEn: [
        'Use `min-h-screen bg-slate-950 p-6` on the page wrapper.',
        'Style the form card with `mx-auto w-full max-w-md rounded-2xl bg-slate-900 p-6 space-y-4`.',
        'Make the submit button full width with `w-full py-2.5`.',
      ],
      starterHtml: `<div class="">
  <form class="">
    <input placeholder="ইমেইল" />
    <input type="password" placeholder="পাসওয়ার্ড" />
    <button type="submit">লগইন</button>
  </form>
</div>`,
      solutionHtml: `<div class="min-h-screen bg-slate-950 p-6">
  <form class="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
    <input
      type="email"
      placeholder="ইমেইল"
      class="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
    />
    <input
      type="password"
      placeholder="পাসওয়ার্ড"
      class="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
    />
    <button
      type="submit"
      class="w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-bold text-slate-950"
    >
      লগইন
    </button>
  </form>
</div>`,
      hintBn: 'সবসময় `h-screen`-এর বদলে `min-h-screen` বেছে নিলে মোবাইল কীবোর্ড উঠলেও ফর্ম আটকে যাবে না।',
      hintEn: '`min-h-screen` grows gracefully on short screens and mobile viewports.',
    },
  },
  typography: {
    shortTitleBn: 'Typography',
    shortTitleEn: 'Typography',
    exercise: {
      promptBn:
        'একটি আর্টিকেল কার্ডে `text-2xl font-bold leading-tight` হেডিং আর `text-sm leading-relaxed text-slate-300` প্যারাগ্রাফ মিলিয়ে দেখো।',
      promptEn:
        'Preview how `leading-tight` headings contrast with `leading-relaxed` body copy inside an article card.',
      twExample: `<h2 class="text-2xl font-bold leading-tight tracking-tight text-white">Heading</h2>
<p class="mt-2 text-sm leading-relaxed text-slate-300">Readable body text.</p>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  h2 { margin: 0 0 8px; font-size: 24px; font-weight: 700; line-height: 1.25; letter-spacing: -0.02em; }
  p { margin: 0; max-width: 360px; font-size: 14px; line-height: 1.65; color: #cbd5e1; }
</style>
<h2>একটি পরিষ্কার ব্লগ শিরোনাম</h2>
<p>সঠিক লাইন-হাইট আর ফন্ট ওজন দিলে লম্বা লেখাও খুব সহজে পড়া যায় এবং পেজটা গুছানো দেখায়।</p>`,
      solutionHtml: `<article class="max-w-md">
  <h2 class="text-2xl font-bold leading-tight tracking-tight text-white">একটি পরিষ্কার ব্লগ শিরোনাম</h2>
  <p class="mt-2 text-sm leading-relaxed text-slate-300">
    সঠিক লাইন-হাইট আর ফন্ট ওজন দিলে লম্বা লেখাও খুব সহজে পড়া যায় এবং পেজটা গুছানো দেখায়।
  </p>
</article>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ছোট uppercase লেবেলে অক্ষরের মাঝখানে সুন্দর ফাঁকা দিতে কোন ক্লাসটি ভালো মানায়?',
          questionEn: 'Which utility adds crisp letter spacing to a small uppercase eyebrow label?',
          explanationBn: '`tracking-wider` বা `tracking-widest` অক্ষরগুলোর মাঝখানের দূরত্ব (letter-spacing) বাড়িয়ে দেয়।',
          explanationEn: '`tracking-wider` / `tracking-widest` increases `letter-spacing` so uppercase eyebrows stay legible.',
          options: [
            { textBn: '`tracking-widest`', textEn: '`tracking-widest`', isCorrect: true },
            { textBn: '`leading-widest`', textEn: '`leading-widest`', isCorrect: false },
            { textBn: '`truncate`', textEn: '`truncate`', isCorrect: false },
            { textBn: '`italic`', textEn: '`italic`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি কোর্স শিরোনাম ব্লক লেখো যাতে ছোট `eyebrow` ট্যাগ, গাঢ় হেডিং, ও `truncate` করা একটি ফাইলনাম থাকবে।',
      briefEn:
        'Style a compact article header with an uppercase eyebrow label, tight display title, and a truncated filename line.',
      tasksBn: [
        'Eyebrow-এ `text-xs font-bold uppercase tracking-widest text-sky-400` দাও।',
        'শিরোনামে `text-3xl font-extrabold leading-tight tracking-tight text-white` দাও।',
        'ফাইলনামে `max-w-xs truncate text-xs text-slate-400` ব্যবহার করো।',
      ],
      tasksEn: [
        'Style the eyebrow with `text-xs font-bold uppercase tracking-widest text-sky-400`.',
        'Style the heading with `text-3xl font-extrabold leading-tight tracking-tight text-white`.',
        'Truncate the long filename with `max-w-xs truncate text-xs text-slate-400`.',
      ],
      starterHtml: `<header>
  <span>New Lesson</span>
  <h2>Spacing & Typography</h2>
  <p>very-long-tailwind-chapter-notes-final-v2.pdf</p>
</header>`,
      solutionHtml: `<header class="space-y-2">
  <span class="text-xs font-bold uppercase tracking-widest text-sky-400">New Lesson</span>
  <h2 class="text-3xl font-extrabold leading-tight tracking-tight text-white">Spacing &amp; Typography</h2>
  <p class="max-w-xs truncate text-xs text-slate-400">very-long-tailwind-chapter-notes-final-v2.pdf</p>
</header>`,
      hintBn: '`truncate` ঠিকমতো কাজ করতে হলে একটি নির্দিষ্ট `max-w-*` বা `w-*` প্রস্থ দিতে ভুলো না।',
      hintEn: '`truncate` needs a width constraint like `max-w-xs` so the browser knows where to clip.',
    },
  },
  'borders-shadows': {
    shortTitleBn: 'Borders ও Shadows',
    shortTitleEn: 'Borders & Shadows',
    exercise: {
      promptBn:
        'সাধারণ বর্ডার কার্ড আর `ring-2` ফোকাস/সিলেক্টেড কার্ডের পার্থক্য নিচে প্রিভিউ করে দেখো।',
      promptEn:
        'Compare a standard bordered card against a highlighted `ring-2` selection style in TryIt.',
      twExample: `<div class="rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-lg ring-2 ring-emerald-400">
  Recommended Plan
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .plan {
    max-width: 240px; padding: 20px; border-radius: 16px;
    background: #1e293b; border: 1px solid #334155;
    box-shadow: 0 0 0 2px #34d399, 0 12px 24px rgba(0,0,0,0.4);
  }
</style>
<div class="plan">
  <strong>Pro Plan</strong>
  <p style="margin:6px 0 0; font-size:13px; color:#cbd5e1;">ring-2 ring-emerald-400</p>
</div>`,
      solutionHtml: `<div class="max-w-xs rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-xl ring-2 ring-emerald-400">
  <strong class="text-white">Pro Plan</strong>
  <p class="mt-1.5 text-sm text-slate-300">সব কোর্স ও সার্টিফিকেটসহ।</p>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো ইনপুট বা কার্ডের শুধুমাত্র নিচের দিকে ১px বর্ডার দিতে কোন ক্লাসটি লিখবে?',
          questionEn: 'Which utility adds a 1px border only along the bottom edge of an element?',
          explanationBn: '`border-b` মানে শুধু `border-bottom-width: 1px;` — একইভাবে `border-t`, `border-l`, `border-r` কাজ করে।',
          explanationEn: '`border-b` targets only the bottom edge (`border-t`, `border-l`, `border-r` cover the other sides).',
          options: [
            { textBn: '`border-b`', textEn: '`border-b`', isCorrect: true },
            { textBn: '`border-x`', textEn: '`border-x`', isCorrect: false },
            { textBn: '`rounded-b`', textEn: '`rounded-b`', isCorrect: false },
            { textBn: '`ring-b`', textEn: '`ring-b`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রাইসিং কার্ড সাজাও যাতে `rounded-2xl`, `border border-emerald-500/40`, `shadow-lg`, ও সিলেক্টেড `ring-2 ring-emerald-400` থাকবে।',
      briefEn:
        'Style a featured pricing card with `rounded-2xl`, translucent emerald border, shadow, and a crisp `ring-2` highlight.',
      tasksBn: [
        'কার্ডে `rounded-2xl border border-emerald-500/40 bg-slate-900 p-6 shadow-lg ring-2 ring-emerald-400` দাও।',
        'দামের লেখায় `text-3xl font-extrabold text-white` ব্যবহার করো।',
        'নিচে একটি `rounded-full` ফিচার ব্যাজ রাখো।',
      ],
      tasksEn: [
        'Apply `rounded-2xl border border-emerald-500/40 bg-slate-900 p-6 shadow-lg ring-2 ring-emerald-400`.',
        'Style the price with `text-3xl font-extrabold text-white`.',
        'Add a `rounded-full` badge pill below the title.',
      ],
      starterHtml: `<div>
  <span>Most Popular</span>
  <h3>Pro</h3>
  <p>৳499/মাস</p>
</div>`,
      solutionHtml: `<div class="max-w-xs rounded-2xl border border-emerald-500/40 bg-slate-900 p-6 shadow-lg ring-2 ring-emerald-400">
  <span class="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">Most Popular</span>
  <h3 class="mt-3 text-lg font-bold text-white">Pro</h3>
  <p class="mt-1 text-3xl font-extrabold text-white">৳499<span class="text-sm font-normal text-slate-400">/মাস</span></p>
</div>`,
      hintBn: 'শ্যাডোর সাথে `shadow-emerald-500/10` দিলে ডার্ক ব্যাকগ্রাউন্ডে সূক্ষ্ম গ্লো পাওয়া যায়।',
      hintEn: 'Colored shadows like `shadow-emerald-500/10` add subtle depth on dark surfaces.',
    },
  },
  flexbox: {
    shortTitleBn: 'Flexbox',
    shortTitleEn: 'Flexbox',
    exercise: {
      promptBn:
        'একটি ইউজার রো (অ্যাভাটার + নাম/ইমেইল + ডানে অ্যাকশন বাটন) Flexbox দিয়ে সাজিয়ে দেখো।',
      promptEn:
        'Preview a classic Flex user row with avatar, expanding text column, and right-aligned action button.',
      twExample: `<div class="flex items-center gap-3">
  <div class="size-10 rounded-full bg-sky-500"></div>
  <div class="flex-1">
    <p class="font-semibold">রাহাত</p>
    <p class="text-xs text-slate-400">rahat@example.com</p>
  </div>
  <button class="rounded-lg bg-slate-700 px-3 py-1.5 text-xs">View</button>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .row { display: flex; align-items: center; gap: 12px; max-width: 360px; padding: 12px; border-radius: 12px; background: #1e293b; border: 1px solid #334155; }
  .av { width: 40px; height: 40px; border-radius: 999px; background: #0ea5e9; color: #082f49; display: flex; align-items: center; justify-content: center; font-weight: 800; flex-shrink: 0; }
  .meta { flex: 1; }
  .btn { border: none; border-radius: 8px; background: #334155; color: #f8fafc; padding: 6px 12px; font-size: 12px; font-weight: 600; }
</style>
<div class="row">
  <div class="av">RH</div>
  <div class="meta">
    <div style="font-weight:700; font-size:14px;">রাহাত হাসান</div>
    <div style="font-size:12px; color:#94a3b8;">rahat@example.com</div>
  </div>
  <button class="btn">View</button>
</div>`,
      solutionHtml: `<div class="flex max-w-sm items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 p-3">
  <div class="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-500 font-bold text-slate-950">RH</div>
  <div class="min-w-0 flex-1">
    <p class="truncate text-sm font-bold text-white">রাহাত হাসান</p>
    <p class="truncate text-xs text-slate-400">rahat@example.com</p>
  </div>
  <button type="button" class="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-semibold text-white">View</button>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Flex রো-এর ভেতরে অ্যাভাটার গোল বৃত্তটি যেন চ্যাপ্টা না হয়ে যায় সেজন্য কোন ক্লাসটি দেওয়া হয়?',
          questionEn: 'Which utility keeps a circular avatar inside a narrow flex row from squishing?',
          explanationBn: '`shrink-0` (`flex-shrink: 0`) ব্রাউজারকে বলে জায়গা কম পড়লেও আইটেমটিকে ছোট না করতে।',
          explanationEn: '`shrink-0` stops flex items like icons and avatars from compressing below their declared size.',
          options: [
            { textBn: '`shrink-0`', textEn: '`shrink-0`', isCorrect: true },
            { textBn: '`flex-1`', textEn: '`flex-1`', isCorrect: false },
            { textBn: '`gap-0`', textEn: '`gap-0`', isCorrect: false },
            { textBn: '`items-end`', textEn: '`items-end`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি রেসপন্সিভ সার্চ বার লেখো যেখানে ইনপুট `flex-1` নিয়ে পুরো প্রস্থ নেবে এবং ডান পাশে ফিক্সড সার্চ বাটন থাকবে।',
      briefEn:
        'Build a horizontal search bar where the input grows via `flex-1` beside a fixed `shrink-0` submit button.',
      tasksBn: [
        'ফর্মে `flex items-center gap-2` দাও।',
        'ইনপুটে `min-w-0 flex-1` দাও যাতে ছোট মোবাইলেও ওভারফ্লো না করে।',
        'বাটনে `shrink-0 px-4 py-2` ব্যবহার করো।',
      ],
      tasksEn: [
        'Set `flex items-center gap-2` on the `<form>`.',
        'Give the `<input>` `min-w-0 flex-1`.',
        'Keep the button crisp with `shrink-0 px-4 py-2`.',
      ],
      starterHtml: `<form>
  <input placeholder="কোর্স খুঁজো..." />
  <button type="submit">খুঁজো</button>
</form>`,
      solutionHtml: `<form class="flex max-w-md items-center gap-2">
  <input
    type="search"
    placeholder="কোর্স খুঁজো..."
    class="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
  />
  <button
    type="submit"
    class="shrink-0 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950"
  >
    খুঁজো
  </button>
</form>`,
      hintBn: '`min-w-0` দিতে ভুলো না — Flex চাইল্ডে ডিফল্টভাবে `min-width: auto` থাকে বলে অনেক সময় ইনপুট ছোট হতে চায় না!',
      hintEn: 'Adding `min-w-0` lets flex inputs shrink gracefully on narrow phone screens.',
    },
  },
  grid: {
    shortTitleBn: 'Grid',
    shortTitleEn: 'Grid',
    exercise: {
      promptBn:
        'একটি ৩-কলাম ড্যাশবোর্ড স্ট্যাটস গ্রিডের প্রিভিউ চালিয়ে দেখো এবং `gap` ও `col-span` বদলে পরীক্ষা করো।',
      promptEn:
        'Preview a 3-column stat tile grid and tweak `gap` or column span behavior in TryIt.',
      twExample: `<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  <div class="rounded-xl bg-slate-800 p-4">Users</div>
  <div class="rounded-xl bg-slate-800 p-4">Revenue</div>
  <div class="rounded-xl bg-slate-800 p-4">Courses</div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .card { padding: 14px; border-radius: 12px; background: #1e293b; border: 1px solid #334155; }
  .num { font-size: 20px; font-weight: 800; color: #38bdf8; }
  .lbl { font-size: 11px; color: #94a3b8; }
</style>
<div class="stats">
  <div class="card"><div class="num">1.2k</div><div class="lbl">শিক্ষার্থী</div></div>
  <div class="card"><div class="num">6</div><div class="lbl">কোর্স</div></div>
  <div class="card"><div class="num">200+</div><div class="lbl">লেসন</div></div>
</div>`,
      solutionHtml: `<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
  <div class="rounded-xl border border-slate-700 bg-slate-800 p-4">
    <p class="text-2xl font-extrabold text-sky-400">1.2k</p>
    <p class="text-xs text-slate-400">শিক্ষার্থী</p>
  </div>
  <div class="rounded-xl border border-slate-700 bg-slate-800 p-4">
    <p class="text-2xl font-extrabold text-sky-400">6</p>
    <p class="text-xs text-slate-400">কোর্স</p>
  </div>
  <div class="rounded-xl border border-slate-700 bg-slate-800 p-4">
    <p class="text-2xl font-extrabold text-sky-400">200+</p>
    <p class="text-xs text-slate-400">লেসন</p>
  </div>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'গ্রিডের সারিগুলোর মাঝে 12px এবং কলামগুলোর মাঝে 24px ফাঁকা দিতে কোন দুটি ক্লাস ব্যবহার করবে?',
          questionEn: 'Which utility pair sets 12px row gaps and 24px column gaps on a Tailwind grid?',
          explanationBn: '`gap-y-3` সারি (vertical) গ্যাপ ১২px এবং `gap-x-6` কলাম (horizontal) গ্যাপ ২৪px দেয়।',
          explanationEn: '`gap-y-3` controls vertical row spacing (`12px`) while `gap-x-6` controls horizontal column spacing (`24px`).',
          options: [
            { textBn: '`gap-y-3 gap-x-6`', textEn: '`gap-y-3 gap-x-6`', isCorrect: true },
            { textBn: '`p-3 m-6`', textEn: '`p-3 m-6`', isCorrect: false },
            { textBn: '`space-y-3`', textEn: '`space-y-3`', isCorrect: false },
            { textBn: '`grid-gap-12-24`', textEn: '`grid-gap-12-24`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি Bento-স্টাইল গ্রিড তৈরি করো যেখানে প্রথম কার্ডটি ডেস্কটপে ২ কলাম (`md:col-span-2`) জুড়ে থাকবে এবং বাকি ৩টি কার্ড ১ কলাম করে নেবে।',
      briefEn:
        'Build a simple bento grid where the lead card spans two columns (`md:col-span-2`) beside three standard single-column tiles.',
      tasksBn: [
        'কনটেইনারে `grid grid-cols-1 gap-4 md:grid-cols-3` দাও।',
        'প্রথম কার্ডে `md:col-span-2` ব্যবহার করো।',
        'প্রতিটি কার্ডে সমান `rounded-2xl bg-slate-800 p-5` দাও।',
      ],
      tasksEn: [
        'Use `grid grid-cols-1 gap-4 md:grid-cols-3` on the wrapper.',
        'Add `md:col-span-2` to the lead card.',
        'Give every tile `rounded-2xl bg-slate-800 p-5`.',
      ],
      starterHtml: `<div>
  <div>Main Feature</div>
  <div>Fast</div>
  <div>Accessible</div>
  <div>Responsive</div>
</div>`,
      solutionHtml: `<div class="grid grid-cols-1 gap-4 md:grid-cols-3">
  <div class="rounded-2xl bg-slate-800 p-5 md:col-span-2">Main Feature</div>
  <div class="rounded-2xl bg-slate-800 p-5">Fast</div>
  <div class="rounded-2xl bg-slate-800 p-5">Accessible</div>
  <div class="rounded-2xl bg-slate-800 p-5">Responsive</div>
</div>`,
      hintBn: 'মোবাইলে `md:col-span-2` প্রয়োগ হয় না বলে ফোনে সব কার্ডই ১ কলামের নিচে নিচে সুন্দরভাবে বসবে।',
      hintEn: 'Prefixing `col-span-2` with `md:` prevents awkward horizontal overflow on narrow phones.',
    },
  },
  'positioning-zindex': {
    shortTitleBn: 'Position ও Z-Index',
    shortTitleEn: 'Position & Z-Index',
    exercise: {
      promptBn:
        'একটি নোটিফিকেশন বেল আইকনের উপরের-ডান কোণায় লাল কাউন্ট ডট বসিয়ে দেখো।',
      promptEn:
        'Anchor a small notification counter pill to the top-right corner of an icon button in TryIt.',
      twExample: `<button class="relative rounded-lg bg-slate-800 p-3">
  <span>Alerts</span>
  <span class="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1.5 text-[10px] font-bold">3</span>
</button>`,
      starterHtml: `<style>
  body { margin: 0; padding: 28px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .btn {
    position: relative;
    padding: 10px 18px; border-radius: 10px;
    background: #1e293b; border: 1px solid #334155;
    color: #f8fafc; font-weight: 600; font-size: 14px;
  }
  .dot {
    position: absolute; top: -6px; right: -6px; z-index: 10;
    min-width: 20px; height: 20px; border-radius: 999px;
    background: #f43f5e; color: #fff;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 800;
  }
</style>
<button class="btn" type="button">
  Alerts
  <span class="dot">3</span>
</button>`,
      solutionHtml: `<button type="button" class="relative rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-white">
  Alerts
  <span class="absolute -right-2 -top-2 z-10 flex size-5 items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white">
    3
  </span>
</button>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'পেজ স্ক্রল করার সময় `<header>`-কে একদম উপরে আটকে রাখতে নিচের কোন ক্লাস দুটি ব্যবহার করা হয়?',
          questionEn: 'Which utility pair keeps a `<header>` pinned at the top edge as the user scrolls past it?',
          explanationBn: '`sticky top-0` এলিমেন্টটিকে স্বাভাবিক ফ্লোতে রাখে এবং স্ক্রল করে টপে পৌঁছানোর পর আটকে দেয়।',
          explanationEn: '`sticky top-0` keeps the header in document flow and sticks it to the top when scrolled past.',
          options: [
            { textBn: '`sticky top-0`', textEn: '`sticky top-0`', isCorrect: true },
            { textBn: '`absolute bottom-0`', textEn: '`absolute bottom-0`', isCorrect: false },
            { textBn: '`relative inset-0`', textEn: '`relative inset-0`', isCorrect: false },
            { textBn: '`float-top`', textEn: '`float-top`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি স্টিকি নেভবার ও একটি প্রোমো ব্যাকড্রপ মোডাল শেল তৈরি করো যাতে সঠিক `sticky top-0 z-40` এবং `fixed inset-0 z-50` লেয়ারিং থাকে।',
      briefEn:
        'Write markup combining a sticky navbar (`z-40`) with a modal overlay (`fixed inset-0 z-50`) layered cleanly above it.',
      tasksBn: [
        'হেডারে `sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90` দাও।',
        'মোডাল ব্যাকড্রপে `fixed inset-0 z-50 flex items-center justify-center bg-black/70` দাও।',
        'নিশ্চিত করো মোডালের `z-index` হেডারের চেয়ে বড়।',
      ],
      tasksEn: [
        'Style `<header>` with `sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90`.',
        'Style the modal overlay with `fixed inset-0 z-50 flex items-center justify-center bg-black/70`.',
        'Ensure the modal `z-index` exceeds the navbar `z-index`.',
      ],
      starterHtml: `<header>DevSchool</header>
<div>
  <div>Modal Content</div>
</div>`,
      solutionHtml: `<header class="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 px-6 py-3 font-bold text-white">
  DevSchool
</header>
<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
  <div class="w-full max-w-sm rounded-2xl border border-slate-700 bg-slate-900 p-6 text-white">
    Modal Content
  </div>
</div>`,
      hintBn: 'সবসময় `z-40` (হেডার), `z-50` (মোডাল) — এভাবে পরিষ্কার স্কেল রাখলে কখনোই ওভারল্যাপিং ঝামেলা হবে না।',
      hintEn: 'Keep a simple z-index ladder (`z-40` navbars, `z-50` modals) across the whole app.',
    },
  },
}
