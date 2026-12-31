import type { TailwindChapterDef } from './types'

export const TAILWIND_BATCH_01: TailwindChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'tw-basics',
    sortOrder: 1,
    titleBn: 'Tailwind CSS টিউটোরিয়াল',
    titleEn: 'Tailwind CSS Home',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `HTML ফাইল আর আলাদা CSS ফাইলের মধ্যে বারবার লাফালাফি করতে করতে ক্লান্ত? **Tailwind CSS** তোমাকে সরাসরি HTML বা JSX-এর ভেতরেই \`flex\`, \`p-6\`, \`rounded-xl\`, \`bg-emerald-500\`-এর মতো ছোট ছোট **utility class** দিয়ে পুরো ডিজাইন বানানোর ক্ষমতা দেয়।

আজকের আধুনিক প্রায় সব React, Next.js ও Vite প্রোজেক্টেই Tailwind CSS v4 সবচেয়ে জনপ্রিয় স্টাইলিং টুল।

## প্রথম ঝলক: একটি Tailwind বাটন

একটি সাধারণ প্রোজেক্টে তুমি এভাবে লিখবে:

\`\`\`text
<button class="rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400">
  শুরু করো
</button>
\`\`\`

## TryIt: একই বাটনের লাইভ প্রিভিউ

নিচের উদাহরণটা চালিয়ে দেখো — ব্যাকগ্রাউন্ড রঙ বা \`padding\` বদলে সাথে সাথে ফল দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 24px; background: #0f172a; font-family: system-ui, sans-serif; }
  .btn {
    border: none;
    border-radius: 8px;
    background: #10b981;
    color: #022c22;
    padding: 10px 20px;
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
  }
  .btn:hover { background: #34d399; }
</style>

<button class="btn">শুরু করো</button>
\`\`\`

## এই ২০ চ্যাপ্টারের কোর্সে কী কী শিখবে?

| গ্রুপ | বিষয়বস্তু |
|---|---|
| ১. Fundamentals | Utility-First ধারণা, Tailwind v4 সেটআপ, রঙ ও স্পেসিং |
| ২. Layout | টাইপোগ্রাফি, বর্ডার/শ্যাডো, Flexbox, Grid ও Position |
| ৩. Responsive & Theme | \`sm/md/lg\`, Hover/Focus, Dark Mode ও \`@theme\` |
| ৪. Components & Project | ফর্ম, কার্ড, নেভবার, \`cn()\` ও ল্যান্ডিং পেজ ক্যাপস্টোন |

[[note]]
Tailwind কোনো রেডিমেড বাটন বা কার্ড লাইব্রেরি (যেমন Bootstrap) নয় — বরং **ছোট বিল্ডিং ব্লক**, যা দিয়ে তুমি যেকোনো নিজস্ব ডিজাইন বানাতে পারো।
[[/note]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Tired of inventing names like \`.card-wrapper-inner-v2\` and bouncing between HTML and CSS files all day? **Tailwind CSS** lets you style elements directly in your markup using tiny, predictable utility classes such as \`flex\`, \`p-6\`, \`rounded-xl\`, and \`bg-emerald-500\`.

In this 20-chapter track you will learn modern **Tailwind CSS v4** from scratch, ending with a responsive landing page project.

## First Look at a Tailwind Button

In a Tailwind project, a polished primary button takes one line:

\`\`\`text
<button class="rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400">
  Get Started
</button>
\`\`\`

## Try the Rendered Output Live

This offline-safe sandbox mirrors the exact CSS those utility classes generate — tweak the colors or padding and hit **Run**:

\`\`\`html
<style>
  body { margin: 0; padding: 24px; background: #0f172a; font-family: system-ui, sans-serif; }
  .btn {
    border: none;
    border-radius: 8px;
    background: #10b981;
    color: #022c22;
    padding: 10px 20px;
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
  }
  .btn:hover { background: #34d399; }
</style>

<button class="btn">Get Started</button>
\`\`\`

## What This Course Covers

| Group | Topics |
|---|---|
| 1. Fundamentals | Utility-first workflow, v4 setup, colors & spacing |
| 2. Layout | Typography, borders/shadows, Flexbox, Grid & positioning |
| 3. Responsive & Theme | Breakpoints, hover/focus, dark mode & \`@theme\` |
| 4. Components & Project | Forms, cards, navbars, \`cn()\` & landing page capstone |

[[note]]
Unlike Bootstrap, Tailwind does not ship opinionated prebuilt buttons or modals. It gives you low-level design utilities so your site looks like **your** design, not a template.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Tailwind CSS কোন পদ্ধতিতে ওয়েবপেজ স্টাইল করে?',
        questionEn: 'Which styling approach does Tailwind CSS use?',
        explanationBn: 'Tailwind CSS ছোট ছোট সিঙ্গেল-পারপাস utility class (যেমন `p-4`, `text-lg`, `flex`) সরাসরি HTML বা JSX-এ যোগ করে স্টাইল তৈরি করে।',
        explanationEn: 'Tailwind CSS composes styles directly in markup using single-purpose utility classes like `p-4`, `text-lg`, and `flex`.',
        options: [
          { textBn: 'Utility-First ক্লাস সরাসরি HTML/JSX-এ ব্যবহার করে', textEn: 'Utility-first classes applied directly in HTML/JSX', isCorrect: true },
          { textBn: 'শুধু `<font>` ও `<center>` HTML ট্যাগ ব্যবহার করে', textEn: 'Only legacy `<font>` and `<center>` tags', isCorrect: false },
          { textBn: 'সব স্টাইল JavaScript `setInterval`-এ লিখে', textEn: 'Updating inline styles via `setInterval`', isCorrect: false },
          { textBn: 'প্রতিটি প্রোজেক্টে Bootstrap-এর রেডি থিম কপি করে', textEn: 'Copying prebuilt Bootstrap theme files', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Tailwind CSS আর Bootstrap-এর মধ্যে মূল পার্থক্য কী?',
        questionEn: 'What is the core difference between Tailwind CSS and Bootstrap?',
        explanationBn: 'Bootstrap আগে থেকে ডিজাইন করা কম্পোনেন্ট (`.btn`, `.navbar`) দেয়, আর Tailwind ছোট utility বিল্ডিং ব্লক দেয় যাতে কাস্টম ডিজাইন বানানো যায়।',
        explanationEn: 'Bootstrap ships pre-styled components, whereas Tailwind gives you composable utility classes for custom designs.',
        options: [
          { textBn: 'Tailwind ছোট utility ব্লক দেয়; Bootstrap রেডিমেড কম্পোনেন্ট দেয়', textEn: 'Tailwind provides low-level utilities; Bootstrap provides prebuilt components', isCorrect: true },
          { textBn: 'Tailwind শুধু PHP-তে চলে', textEn: 'Tailwind only runs on PHP servers', isCorrect: false },
          { textBn: 'Bootstrap-এ CSS ব্যবহার হয় না', textEn: 'Bootstrap does not output CSS', isCorrect: false },
          { textBn: 'Tailwind মোবাইল রেসপন্সিভ সাপোর্ট করে না', textEn: 'Tailwind has no responsive breakpoint support', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'introduction',
    groupKey: 'tw-basics',
    sortOrder: 2,
    titleBn: 'Utility-First CSS ধারণা',
    titleEn: 'Utility-First CSS',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সাধারণ CSS-এ একটা নোটিশ কার্ড বানাতে গেলে প্রথমে \`class="notice-card"\` নাম ভাবতে হয়, তারপর \`.css\` ফাইলে গিয়ে ১০ লাইন প্রপার্টি লিখতে হয়। এক মাস পর ওই ক্লাসটা বদলাতে গেলে ভয় লাগে — *"এটা অন্য কোন পেজে ব্যবহার হয়েছে কে জানে!"*

**Utility-First** পদ্ধতিতে প্রতিটি ক্লাস শুধু একটি নির্দিষ্ট CSS প্রপার্টির কাজ করে:

| Tailwind ক্লাস | সমতুল্য CSS |
|---|---|
| \`p-4\` | \`padding: 1rem;\` |
| \`rounded-xl\` | \`border-radius: 0.75rem;\` |
| \`bg-slate-800\` | \`background-color: #1e293b;\` |
| \`text-white\` | \`color: #ffffff;\` |
| \`font-bold\` | \`font-weight: 700;\` |

## কেন এটি দ্রুত ও নিরাপদ?

1. কোনো ক্লাস-নেম ভাবার ঝামেলা নেই।
2. এক কম্পোনেন্টের ক্লাস বদলালে অন্য পেজের ডিজাইন কখনো ভাঙবে না।
3. **Production build-এ** Tailwind শুধু তোমার ব্যবহৃত ক্লাসগুলোই ফাইলে রাখে — তাই ফাইনাল CSS ফাইল হয় খুবই ছোট (প্রায় 10–30 KB)!

[[warn]]
অনেকে প্রথম দিন ভয় পান: *"এত ক্লাস লিখলে HTML নোংরা হয়ে যাবে না?"* React-এ ওই অংশটি একটি কম্পোনেন্টে (যেমন \`<NoticeCard />\`) রাখলেই ক্লাসগুলো এক জায়গায় থাকে, আর পুরো অ্যাপ থাকে পরিষ্কার।
[[/warn]]

## TryIt: একই কার্ডের Tailwind বনাম CSS রূপ

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .tw-card {
    max-width: 340px;
    padding: 16px;
    border-radius: 12px;
    background: #1e293b;
    border: 1px solid #334155;
  }
  .tw-title { margin: 0 0 6px; font-size: 16px; font-weight: 700; color: #38bdf8; }
  .tw-text { margin: 0; font-size: 13px; color: #cbd5e1; line-height: 1.5; }
</style>

<!-- Tailwind রূপ: p-4 rounded-xl bg-slate-800 border border-slate-700 -->
<div class="tw-card">
  <h3 class="tw-title">Utility-First কার্ড</h3>
  <p class="tw-text">একটি ক্লাস মানে একটি পরিষ্কার কাজ — বদলাতে কোনো ভয় নেই।</p>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Traditional CSS asks you to invent a semantic wrapper name for every box, write ten declarations in a separate file, and later pray that editing \`.info-box\` does not accidentally wreck the pricing page.

With **utility-first CSS**, each class does one tiny, predictable job:

| Tailwind Class | Generated CSS |
|---|---|
| \`p-4\` | \`padding: 1rem;\` |
| \`rounded-xl\` | \`border-radius: 0.75rem;\` |
| \`bg-slate-800\` | \`background-color: #1e293b;\` |
| \`text-white\` | \`color: #ffffff;\` |
| \`font-bold\` | \`font-weight: 700;\` |

## Why Teams Love This Workflow

1. You stop wasting mental energy naming throwaway wrapper divs.
2. Editing classes on one card never leaks side effects onto another route.
3. Production builds scan your source files and ship **only the utilities you actually used** — keeping the final stylesheet tiny.

[[warn]]
Worried long class strings look messy? Extract repeated markup into a reusable component (\`<NoticeCard />\`). The classes stay encapsulated in one place while call sites remain spotless.
[[/warn]]

## Try the Utility Card Layout Live

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .tw-card {
    max-width: 340px;
    padding: 16px;
    border-radius: 12px;
    background: #1e293b;
    border: 1px solid #334155;
  }
  .tw-title { margin: 0 0 6px; font-size: 16px; font-weight: 700; color: #38bdf8; }
  .tw-text { margin: 0; font-size: 13px; color: #cbd5e1; line-height: 1.5; }
</style>

<!-- Tailwind equivalent: p-4 rounded-xl bg-slate-800 border border-slate-700 -->
<div class="tw-card">
  <h3 class="tw-title">Utility-First Card</h3>
  <p class="tw-text">One class equals one clear rule — safe to tweak anytime.</p>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Tailwind CSS-এর হাজারো ক্লাস থাকার পরও ফাইনাল প্রোডাকশন CSS ফাইল ছোট থাকে কীভাবে?',
        questionEn: 'Why does a production Tailwind CSS bundle stay small despite having thousands of utility classes?',
        explanationBn: 'বিল্ডের সময় Tailwind তোমার ফাইলগুলো স্ক্যান করে শুধু ব্যবহৃত ক্লাসগুলোই ফাইনাল CSS-এ রাখে।',
        explanationEn: 'Tailwind scans your project files during build and emits CSS only for the utility classes you actually used.',
        options: [
          { textBn: 'শুধু ব্যবহৃত ক্লাসগুলোর CSS-ই ফাইনাল ফাইলে যোগ হয়', textEn: 'It generates CSS only for classes actually used in your files', isCorrect: true },
          { textBn: 'ব্রাউজার প্রতিবার সব ক্লাস মুছে দেয়', textEn: 'Browsers delete unused styles from CDN downloads', isCorrect: false },
          { textBn: 'Tailwind আসলে কোনো CSS ফাইল তৈরি করে না', textEn: 'Tailwind does not output CSS at all', isCorrect: false },
          { textBn: 'এটি সব ছবি কম্প্রেস করে ছোট করে', textEn: 'It compresses PNG images inside CSS', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`p-4` ক্লাসটি নিচের কোন CSS প্রপার্টির সমতুল্য?',
        questionEn: 'Which CSS declaration matches Tailwind’s `p-4` utility?',
        explanationBn: 'Tailwind-এর ডিফল্ট স্কেলে `1` মানে `0.25rem` (4px), তাই `p-4` মানে `padding: 1rem;` (16px)।',
        explanationEn: 'On Tailwind’s spacing scale (`1 = 0.25rem`), `p-4` sets `padding: 1rem` (16px).',
        options: [
          { textBn: '`padding: 1rem;` (16px)', textEn: '`padding: 1rem;` (16px)', isCorrect: true },
          { textBn: '`margin: 4px;`', textEn: '`margin: 4px;`', isCorrect: false },
          { textBn: '`position: fixed;`', textEn: '`position: fixed;`', isCorrect: false },
          { textBn: '`font-size: 4rem;`', textEn: '`font-size: 4rem;`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'setup-v4',
    groupKey: 'tw-basics',
    sortOrder: 3,
    titleBn: 'Tailwind CSS v4 সেটআপ',
    titleEn: 'Setup & Tailwind v4',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Tailwind CSS v4 সেটআপ করা আগের চেয়ে অনেক সহজ! আগে \`tailwind.config.js\`, \`postcss.config.js\`, এবং তিনটি \`@tailwind\` ডিরেক্টিভ লিখতে হতো — এখন **মাত্র একটি CSS লাইনেই** পুরো Tailwind চালু হয়ে যায়।

## Vite + React প্রোজেক্টে ইনস্টল

\`\`\`bash
npm install tailwindcss @tailwindcss/vite
\`\`\`

এরপর \`vite.config.ts\` ফাইলে প্লাগইনটা বসিয়ে দাও:

\`\`\`ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
\`\`\`

আর তোমার গ্লোবাল CSS ফাইলে (\`src/index.css\`) লিখো **মাত্র এক লাইন**:

\`\`\`css
@import "tailwindcss";
\`\`\`

## v3 বনাম v4 এক নজরে

| বিষয় | Tailwind v3 (পুরোনো) | Tailwind v4 (আধুনিক) |
|---|---|---|
| CSS ইমপোর্ট | ৩ লাইন \`@tailwind base/components/utilities\` | ১ লাইন \`@import "tailwindcss";\` |
| থিম কনফিগ | আলাদা \`tailwind.config.js\` | সরাসরি CSS-এ \`@theme { ... }\` |
| ফাইল স্ক্যানিং | হাতে \`content: []\` অ্যারে লিখতে হতো | স্বয়ংক্রিয়ভাবে সব ফাইল ধরে |

[[important]]
গ্লোবাল CSS-এ Tailwind v4 ইমপোর্ট করার সঠিক নিয়ম হলো \`@import "tailwindcss";\`। পুরোনো \`@tailwind base;\` টিউটোরিয়াল দেখে v4-এ পেস্ট করলে কাজ করবে না!
[[/important]]

## TryIt: সেটআপ যাচাই ব্যাজ

\`\`\`html
<style>
  body { margin: 0; padding: 24px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border-radius: 999px;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid #10b981;
    color: #6ee7b7;
    font-size: 13px;
    font-weight: 600;
  }
  .dot { width: 8px; height: 8px; border-radius: 999px; background: #34d399; }
</style>

<div class="pill">
  <span class="dot"></span>
  <span>Tailwind CSS v4 চালু আছে!</span>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Setting up **Tailwind CSS v4** dropped almost all the old config ceremony. Gone are the mandatory \`tailwind.config.js\` file, manual \`content: []\` globs, and three separate \`@tailwind\` directives.

## Installing with Vite + React

\`\`\`bash
npm install tailwindcss @tailwindcss/vite
\`\`\`

Register the Vite plugin in \`vite.config.ts\`:

\`\`\`ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
\`\`\`

Then add **one single line** to \`src/index.css\`:

\`\`\`css
@import "tailwindcss";
\`\`\`

## Tailwind v3 vs v4 Cheat Sheet

| Feature | Tailwind v3 (Legacy) | Tailwind v4 (Current) |
|---|---|---|
| Stylesheet import | Three \`@tailwind\` directives | Single \`@import "tailwindcss";\` |
| Theme tokens | \`tailwind.config.js\` | CSS-first \`@theme { ... }\` |
| Source detection | Manual \`content: []\` paths | Automatic project detection |

[[important]]
Always check which version a guide targets. Pasting old v3 \`@tailwind utilities;\` directives into a v4 setup will fail to compile the new CSS-first engine.
[[/important]]

## Try a Setup Verification Badge

\`\`\`html
<style>
  body { margin: 0; padding: 24px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border-radius: 999px;
    background: rgba(16, 185, 129, 0.15);
    border: 1px solid #10b981;
    color: #6ee7b7;
    font-size: 13px;
    font-weight: 600;
  }
  .dot { width: 8px; height: 8px; border-radius: 999px; background: #34d399; }
</style>

<div class="pill">
  <span class="dot"></span>
  <span>Tailwind CSS v4 is active!</span>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Tailwind CSS v4-এ গ্লোবাল CSS ফাইলে কোন লাইনটি লিখতে হয়?',
        questionEn: 'Which single line imports Tailwind CSS v4 inside your global stylesheet?',
        explanationBn: 'Tailwind v4-এ পুরোনো তিনটি `@tailwind` লাইনের বদলে শুধু `@import "tailwindcss";` লিখলেই চলে।',
        explanationEn: 'Tailwind v4 replaces the three legacy `@tailwind` directives with `@import "tailwindcss";`.',
        options: [
          { textBn: '`@import "tailwindcss";`', textEn: '`@import "tailwindcss";`', isCorrect: true },
          { textBn: '`@use "tw-base";`', textEn: '`@use "tw-base";`', isCorrect: false },
          { textBn: '`import tailwind from "css";`', textEn: '`import tailwind from "css";`', isCorrect: false },
          { textBn: '`@include tailwind-all;`', textEn: '`@include tailwind-all;`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Tailwind v4-এ কাস্টম রঙ বা ফন্ট কনফিগার করার আধুনিক জায়গা কোনটি?',
        questionEn: 'Where do you define custom theme tokens like brand colors and fonts in Tailwind v4?',
        explanationBn: 'Tailwind v4 হলো CSS-first — আলাদা JS কনফিগ ফাইল নয়, সরাসরি CSS ফাইলে `@theme { ... }` ব্লকে কাস্টম টোকেন লেখা হয়।',
        explanationEn: 'Tailwind v4 is CSS-first, defining custom tokens directly inside an `@theme { ... }` block.',
        options: [
          { textBn: 'সরাসরি CSS ফাইলের `@theme { ... }` ব্লকে', textEn: 'Inside an `@theme { ... }` block in your CSS file', isCorrect: true },
          { textBn: '`package.json`-এর `"scripts"` অংশে', textEn: 'Inside `package.json` scripts', isCorrect: false },
          { textBn: '`.env` ফাইলের ভেতরে', textEn: 'Inside a `.env` file', isCorrect: false },
          { textBn: '`index.html`-এর `<title>` ট্যাগে', textEn: 'Inside the `<title>` tag', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'colors-backgrounds',
    groupKey: 'tw-basics',
    sortOrder: 4,
    titleBn: 'Colors ও Backgrounds',
    titleEn: 'Colors & Backgrounds',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `Tailwind CSS-এ প্রতিটি রঙের **৫০ থেকে ৯৫০ পর্যন্ত** রেডিমেড শেড থাকে — \`50\` সবচেয়ে হালকা, \`500\` মাঝারি, আর \`950\` সবচেয়ে গাঢ়! ফলে কখনোই হেক্স কোড মুখস্থ করে মাথা খারাপ করতে হয় না।

## রঙের প্রিফিক্স ও অপাসিটি

| ক্লাস | কাজ |
|---|---|
| \`bg-sky-500\` | ব্যাকগ্রাউন্ড রঙ |
| \`text-slate-100\` | লেখার রঙ |
| \`border-emerald-400\` | বর্ডারের রঙ |
| \`bg-emerald-500/20\` | ২০% অপাসিটিসহ ব্যাকগ্রাউন্ড |
| \`bg-gradient-to-r from-sky-500 to-emerald-400\` | বাঁ থেকে ডানে গ্রেডিয়েন্ট |

[[tip]]
ব্যাকগ্রাউন্ড \`bg-slate-900\` (ডার্ক) হলে টেক্সটে \`text-slate-100\` বা \`text-white\` দাও — সবসময় যথেষ্ট **color contrast** রাখবে যাতে মোবাইলের রোদেও লেখা পরিষ্কার পড়া যায়।
[[/tip]]

## TryIt: Tailwind কালার প্যালেট ও গ্রেডিয়েন্ট প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; }
  .swatch { padding: 14px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; text-align: center; }
  .s1 { background: #e0f2fe; color: #0c4a6e; }
  .s2 { background: #38bdf8; color: #082f49; }
  .s3 { background: #0284c7; color: #f0f9ff; }
  .s4 { background: #0c4a6e; color: #e0f2fe; }
  .grad {
    padding: 16px;
    border-radius: 12px;
    background: linear-gradient(to right, #0ea5e9, #10b981);
    color: #022c22;
    font-weight: 700;
    text-align: center;
  }
</style>

<div class="grid">
  <div class="swatch s1">sky-100</div>
  <div class="swatch s2">sky-400</div>
  <div class="swatch s3">sky-600</div>
  <div class="swatch s4">sky-900</div>
</div>
<div class="grad">from-sky-500 to-emerald-500</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Tailwind ships curated color palettes ranging from **\`50\`** (whisper light) to **\`950\`** (near black). You write the property prefix, color family, and shade — no guessing random hex values.

## Common Color Prefixes & Opacity

| Class | Effect |
|---|---|
| \`bg-sky-500\` | Background color |
| \`text-slate-100\` | Text color |
| \`border-emerald-400\` | Border color |
| \`bg-emerald-500/20\` | Background at 20% opacity |
| \`bg-gradient-to-r from-sky-500 to-emerald-400\` | Horizontal gradient |

[[tip]]
Pair dark surfaces like \`bg-slate-900\` with crisp light copy (\`text-slate-100\`). Good contrast keeps your UI effortless to scan on dim screens and in bright sunlight alike.
[[/tip]]

## Try Color Shades & Gradients Live

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; }
  .swatch { padding: 14px 8px; border-radius: 8px; font-size: 11px; font-weight: 700; text-align: center; }
  .s1 { background: #e0f2fe; color: #0c4a6e; }
  .s2 { background: #38bdf8; color: #082f49; }
  .s3 { background: #0284c7; color: #f0f9ff; }
  .s4 { background: #0c4a6e; color: #e0f2fe; }
  .grad {
    padding: 16px;
    border-radius: 12px;
    background: linear-gradient(to right, #0ea5e9, #10b981);
    color: #022c22;
    font-weight: 700;
    text-align: center;
  }
</style>

<div class="grid">
  <div class="swatch s1">sky-100</div>
  <div class="swatch s2">sky-400</div>
  <div class="swatch s3">sky-600</div>
  <div class="swatch s4">sky-900</div>
</div>
<div class="grad">from-sky-500 to-emerald-500</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Tailwind CSS-এ `bg-emerald-500/20` ক্লাসের `/20` অংশটি কী বোঝায়?',
        questionEn: 'What does the `/20` suffix mean in `bg-emerald-500/20`?',
        explanationBn: 'স্ল্যাশ (`/`) দিয়ে রঙের opacity (স্বচ্ছতা) নির্ধারণ করা হয় — `/20` মানে ২০% অপাসিটি।',
        explanationEn: 'The slash syntax sets color opacity — `/20` applies a 20% opacity background.',
        options: [
          { textBn: 'ব্যাকগ্রাউন্ড রঙের ২০% অপাসিটি (স্বচ্ছতা)', textEn: '20% background opacity', isCorrect: true },
          { textBn: '২০ পিক্সেল padding', textEn: '20px of padding', isCorrect: false },
          { textBn: '২০ ডিগ্রি রোটেট', textEn: 'A 20-degree rotation', isCorrect: false },
          { textBn: '২০% ছোট ফন্ট সাইজ', textEn: '20% smaller font size', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন Tailwind রঙের শেডটি সবচেয়ে গাঢ় (darkest)?',
        questionEn: 'Which Tailwind shade is the darkest?',
        explanationBn: 'Tailwind স্কেলে `50` সবচেয়ে হালকা এবং সংখ্যা যত বাড়ে রঙ তত গাঢ় হয় (`950` সবচেয়ে গাঢ়)।',
        explanationEn: 'Shades run from lightest (`50`) to darkest (`950`).',
        options: [
          { textBn: '`bg-sky-950`', textEn: '`bg-sky-950`', isCorrect: true },
          { textBn: '`bg-sky-50`', textEn: '`bg-sky-50`', isCorrect: false },
          { textBn: '`bg-sky-300`', textEn: '`bg-sky-300`', isCorrect: false },
          { textBn: '`bg-sky-500`', textEn: '`bg-sky-500`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'spacing-sizing',
    groupKey: 'tw-basics',
    sortOrder: 5,
    titleBn: 'Spacing ও Sizing',
    titleEn: 'Spacing & Sizing',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি পেজ দেখতে *"প্রফেশনাল"* নাকি *"এলোমেলো"* লাগবে — তার ৭০% নির্ভর করে সঠিক **স্পেসিং** (padding, margin, gap) ও **সাইজিং** (width, height)-এর ওপর। Tailwind-এর \`1\` ইউনিট = \`4px\` (\`0.25rem\`), তাই পুরো পেজেই একটা সুন্দর ছন্দ থাকে।

## দরকারি Spacing ক্লাসসমূহ

| ক্লাস | কোন দিকে কাজ করে |
|---|---|
| \`p-4\` / \`m-4\` | চারদিকেই \`16px\` |
| \`px-6\` / \`py-3\` | ডান-বাম (\`x\`) / উপর-নিচ (\`y\`) |
| \`pt-4\` / \`pb-2\` / \`mt-6\` / \`mb-3\` | শুধু নির্দিষ্ট এক দিকে |
| \`mx-auto\` | ব্লক এলিমেন্টকে মাঝখানে আনে |
| \`space-y-4\` | চাইল্ডগুলোর মাঝে উপর-নিচে \`16px\` ফাঁকা |

## Width ও Height শর্টকাট

- \`w-full\` → \`width: 100%\`
- \`max-w-md\` / \`max-w-2xl\` / \`max-w-5xl\` → কনটেন্ট অতিরিক্ত ছড়ানো আটকায়
- \`h-screen\` / \`min-h-screen\` → পুরো ব্রাউজার স্ক্রিনের সমান উচ্চতা
- \`size-10\` → এক ক্লাসেই \`width: 2.5rem; height: 2.5rem;\` (অ্যাভাটার/আইকনের জন্য দারুণ!)

[[warn]]
পুরো পেজ লম্বা হলে \`h-screen\` নয়, **\`min-h-screen\`** ব্যবহার করো — নইলে অতিরিক্ত কনটেন্ট স্ক্রিনের বাইরে কেটে যেতে পারে।
[[/warn]]

## TryIt: Padding, Margin ও \`max-w\` বক্স প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .outer {
    max-width: 380px;
    margin: 0 auto;
    padding: 20px;
    border-radius: 12px;
    background: #1e293b;
    border: 1px dashed #38bdf8;
  }
  .avatar {
    width: 40px; height: 40px;
    border-radius: 999px;
    background: #0ea5e9;
    color: #082f49;
    display: flex; align-items: center; justify-content: center;
    font-weight: 800;
    margin-bottom: 12px;
  }
  .box {
    background: #0f172a;
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 13px;
  }
</style>

<!-- max-w-sm mx-auto p-5 -->
<div class="outer">
  <div class="avatar">DS</div>
  <div class="box">ভিতরের বক্সে <code>px-4 py-3</code> স্পেসিং দেওয়া আছে।</div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Consistent whitespace is what separates a clean product UI from a cramped spreadsheet. Tailwind puts padding, margin, width, height, and gaps on one unified \`4px\` (\`0.25rem\`) rhythm.

## Everyday Spacing Utilities

| Class | Direction |
|---|---|
| \`p-4\` / \`m-4\` | All four sides (\`16px\`) |
| \`px-6\` / \`py-3\` | Horizontal (\`x\`) / Vertical (\`y\`) |
| \`pt-4\` / \`pb-2\` / \`mt-6\` / \`mb-3\` | Single side |
| \`mx-auto\` | Centers a fixed/max-width block horizontally |
| \`space-y-4\` | Vertical spacing between stacked children |

## Sizing Shortcuts

- \`w-full\` → \`width: 100%\`
- \`max-w-md\`, \`max-w-2xl\`, \`max-w-6xl\` → keeps reading widths comfortable
- \`min-h-screen\` → full viewport height without clipping taller pages
- \`size-10\` → shorthand setting both \`w-10\` and \`h-10\` (handy for avatars & icons)

[[warn]]
Use **\`min-h-screen\`** instead of \`h-screen\` on full-page shells so tall content scrolls naturally instead of overflowing its container.
[[/warn]]

## Try Padding, \`mx-auto\`, and \`size-10\` Live

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .outer {
    max-width: 380px;
    margin: 0 auto;
    padding: 20px;
    border-radius: 12px;
    background: #1e293b;
    border: 1px dashed #38bdf8;
  }
  .avatar {
    width: 40px; height: 40px;
    border-radius: 999px;
    background: #0ea5e9;
    color: #082f49;
    display: flex; align-items: center; justify-content: center;
    font-weight: 800;
    margin-bottom: 12px;
  }
  .box {
    background: #0f172a;
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 13px;
  }
</style>

<!-- max-w-sm mx-auto p-5 -->
<div class="outer">
  <div class="avatar">DS</div>
  <div class="box">Inner panel styled with <code>px-4 py-3</code> spacing.</div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Tailwind CSS-এ `px-6 py-3` ক্লাসটি কোন দিকে padding দেয়?',
        questionEn: 'Which sides receive padding from `px-6 py-3`?',
        explanationBn: '`px` মানে অনুভূমিক (বাম ও ডান), আর `py` মানে উল্লম্ব (উপর ও নিচ)।',
        explanationEn: '`px` targets left/right padding and `py` targets top/bottom padding.',
        options: [
          { textBn: 'বাম-ডানে ২৪px এবং উপর-নিচে ১২px', textEn: '24px left/right and 12px top/bottom', isCorrect: true },
          { textBn: 'শুধু উপরে ২৪px এবং নিচে ১২px', textEn: '24px top and 12px bottom only', isCorrect: false },
          { textBn: 'চারদিকেই ৬px', textEn: '6px on all four sides', isCorrect: false },
          { textBn: 'বাইরের দিকে margin যোগ করে', textEn: 'It adds outer margin instead of padding', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি স্কোয়ার অ্যাভাটারের প্রস্থ ও উচ্চতা দুটিই একসাথে `40px` করতে কোন শর্টহ্যান্ড ক্লাসটি ব্যবহার করবে?',
        questionEn: 'Which shorthand class sets both width and height of an avatar to `40px` (`2.5rem`)?',
        explanationBn: '`size-10` একসাথে `width: 2.5rem` এবং `height: 2.5rem` সেট করে।',
        explanationEn: '`size-10` sets both `width` and `height` to `2.5rem` (`40px`).',
        options: [
          { textBn: '`size-10`', textEn: '`size-10`', isCorrect: true },
          { textBn: '`w-10-only`', textEn: '`w-10-only`', isCorrect: false },
          { textBn: '`p-10`', textEn: '`p-10`', isCorrect: false },
          { textBn: '`gap-10`', textEn: '`gap-10`', isCorrect: false },
        ],
      },
    ],
  },
]
