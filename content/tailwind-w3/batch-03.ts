import type { TailwindChapterDef } from './types'

export const TAILWIND_BATCH_03: TailwindChapterDef[] = [
  {
    slug: 'responsive-design',
    groupKey: 'tw-responsive',
    sortOrder: 11,
    titleBn: 'Responsive Breakpoints',
    titleEn: 'Responsive Breakpoints',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি সাইট ডেস্কটপে দারুণ দেখালেও যদি মোবাইলে লেখা ভেঙে পড়ে — তাহলে বেশিরভাগ ইউজারই ৫ সেকেন্ডে বেরিয়ে যাবে। Tailwind-এ আলাদা \`@media\` কুয়েরি না লিখে ক্লাসের সামনে শুধু **\`sm:\`**, **\`md:\`**, **\`lg:\`** বসালেই পুরো পেজ রেসপন্সিভ হয়ে যায়!

## ডিফল্ট Breakpoint টেবিল

| প্রিফিক্স | ন্যূনতম প্রস্থ (\`min-width\`) | সাধারণ ডিভাইস |
|---|---|---|
| *(কোনো প্রিফিক্স নয়)* | \`0px\` | মোবাইল (ফোন) |
| \`sm:\` | \`640px\` | বড় ফোন / ছোট ট্যাবলেট |
| \`md:\` | \`768px\` | ট্যাবলেট |
| \`lg:\` | \`1024px\` | ল্যাপটপ |
| \`xl:\` | \`1280px\` | ডেস্কটপ |

[[important]]
**সবসময় মোবাইল-ফার্স্ট লিখবে!** মানে \`text-base md:text-xl\` লিখলে মোবাইলে হবে \`text-base\`, আর \`768px\` বা তার বড় স্ক্রিনে হবে \`text-xl\`।
[[/important]]

## TryIt: রেসপন্সিভ কার্ড প্রিভিউ

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .layout { display: flex; flex-direction: column; gap: 12px; }
  .panel { padding: 16px; border-radius: 12px; background: #1e293b; border: 1px solid #334155; font-size: 13px; }
  .tag { display: inline-block; margin-bottom: 6px; padding: 2px 8px; border-radius: 6px; background: #0ea5e9; color: #082f49; font-weight: 700; font-size: 11px; }
  @media (min-width: 420px) {
    .layout { flex-direction: row; }
    .panel { flex: 1; }
  }
</style>

<!-- Tailwind: flex flex-col gap-3 md:flex-row -->
<div class="layout">
  <div class="panel"><span class="tag">বাম অংশ</span><div>ফোনে উপরে-নিচে, বড় স্ক্রিনে পাশাপাশি।</div></div>
  <div class="panel"><span class="tag">ডান অংশ</span><div>বক্সটা টেনে ছোট-বড় করে দেখো!</div></div>
</div>
\`\`\`

[[tip]]
মোবাইলে কোনো এলিমেন্ট লুকিয়ে শুধু ডেস্কটপে দেখাতে লেখো **\`hidden md:block\`** — একদম সহজ ও পরিষ্কার!
[[/tip]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Writing custom \`@media\` queries for every breakpoint slows you down. Tailwind lets you prefix any utility with **\`sm:\`**, **\`md:\`**, **\`lg:\`**, or **\`xl:\`** directly on the element.

## Default Breakpoints

| Prefix | Minimum Width | Typical Screen |
|---|---|---|
| *(none)* | \`0px\` | Phones (mobile base) |
| \`sm:\` | \`640px\` | Large phones / small tablets |
| \`md:\` | \`768px\` | Tablets |
| \`lg:\` | \`1024px\` | Laptops |
| \`xl:\` | \`1280px\` | Desktops |

[[important]]
**Tailwind is mobile-first.** Unprefixed utilities apply to *all* screen sizes; prefixed ones like \`md:flex-row\` take over at \`768px\` and **up**.
[[/important]]

## Try Responsive Reflow Live

\`\`\`html
<style>
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .layout { display: flex; flex-direction: column; gap: 12px; }
  .panel { padding: 16px; border-radius: 12px; background: #1e293b; border: 1px solid #334155; font-size: 13px; }
  .tag { display: inline-block; margin-bottom: 6px; padding: 2px 8px; border-radius: 6px; background: #0ea5e9; color: #082f49; font-weight: 700; font-size: 11px; }
  @media (min-width: 420px) {
    .layout { flex-direction: row; }
    .panel { flex: 1; }
  }
</style>

<!-- Tailwind: flex flex-col gap-3 md:flex-row -->
<div class="layout">
  <div class="panel"><span class="tag">Panel A</span><div>Stacks vertically on narrow viewports.</div></div>
  <div class="panel"><span class="tag">Panel B</span><div>Snaps side-by-side when space opens up.</div></div>
</div>
\`\`\`

[[tip]]
Need a desktop-only sidebar or menu link? Pair **\`hidden md:flex\`** or **\`hidden lg:block\`** without touching a single CSS file.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `<div class="bg-sky-500 md:bg-emerald-500">` ফোনের (375px) স্ক্রিনে কোন রঙের দেখাবে?',
        questionEn: 'Which background color does `<div class="bg-sky-500 md:bg-emerald-500">` display on a 375px phone?',
        explanationBn: 'Tailwind মোবাইল-ফার্স্ট, তাই `md:` শুধু 768px বা বড় স্ক্রিনে কাজ করে — ফোনে বেস `bg-sky-500` দেখাবে।',
        explanationEn: 'Because `md:` applies at `768px` and above, narrow phones render the unprefixed `bg-sky-500` class.',
        options: [
          { textBn: '`bg-sky-500` (আকাশি নীল)', textEn: '`bg-sky-500` (sky blue)', isCorrect: true },
          { textBn: '`bg-emerald-500` (সবুজ)', textEn: '`bg-emerald-500` (emerald green)', isCorrect: false },
          { textBn: 'সাদা রঙ', textEn: 'White', isCorrect: false },
          { textBn: 'দুটি রঙের গ্রেডিয়েন্ট', textEn: 'A gradient combining both', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মোবাইলে লুকানো থাকবে কিন্তু ট্যাবলেট (`md`) ও বড় স্ক্রিনে দেখা যাবে — এর সঠিক ক্লাস কোনটি?',
        questionEn: 'Which utility pair hides an element on phones and reveals it at `md` (`768px+`)?',
        explanationBn: '`hidden` সবার আগে লুকায়, তারপর `md:block` 768px+ স্ক্রিনে দেখানো চালু করে।',
        explanationEn: '`hidden` hides by default on mobile; `md:block` displays it starting at `768px`.',
        options: [
          { textBn: '`hidden md:block`', textEn: '`hidden md:block`', isCorrect: true },
          { textBn: '`block md:hidden`', textEn: '`block md:hidden`', isCorrect: false },
          { textBn: '`invisible-all`', textEn: '`invisible-all`', isCorrect: false },
          { textBn: '`sm:none md:show`', textEn: '`sm:none md:show`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'hover-focus-states',
    groupKey: 'tw-responsive',
    sortOrder: 12,
    titleBn: 'Hover, Focus ও Active States',
    titleEn: 'Hover, Focus & Active States',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `বাটনে মাউস নিলে রঙ হালকা হওয়া, কীবোর্ড Tab চাপে স্পষ্ট ফোকাস রিং দেখানো, বা ক্লিকের সময় একটু ছোট (\`active:scale-95\`) হয়ে যাওয়া — এগুলো UI-কে জীবন্ত ও ব্যবহারবান্ধব করে।

## সাধারণ State Variant সমূহ

| ভ্যারিয়েন্ট | কখন চালু হয় |
|---|---|
| \`hover:bg-emerald-400\` | মাউস পয়েন্টার উপরে নিলে |
| \`focus-visible:ring-2\` | কীবোর্ড Tab দিয়ে ফোকাস করলে (মাউস ক্লিকে অপ্রয়োজনীয় রিং দেখায় না!) |
| \`active:scale-95\` | ক্লিক বা ট্যাপ চেপে ধরলে |
| \`disabled:opacity-50\` | বাটন বা ইনপুট নিষ্ক্রিয় থাকলে |
| \`group-hover:text-sky-400\` | প্যারেন্ট কার্ডে হোভার করলে চাইল্ডের স্টাইল বদলায় |

[[tip]]
সবসময় সাধারণ \`focus:\`-এর বদলে **\`focus-visible:\`** ব্যবহার করো — এতে কীবোর্ড ইউজাররা পরিষ্কার রিং পাবেন, কিন্তু মাউস ক্লিকে ডিজাইন নোংরা হবে না।
[[/tip]]

## TryIt: ইন্টারঅ্যাক্টিভ বাটন ও \`group-hover\` কার্ড

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; display: grid; gap: 14px; max-width: 300px; }
  .btn {
    border: none; border-radius: 10px;
    background: #10b981; color: #022c22;
    padding: 10px 18px; font-weight: 700; cursor: pointer;
    transition: all 0.15s ease;
  }
  .btn:hover { background: #34d399; }
  .btn:active { transform: scale(0.96); }
  .btn:focus-visible { outline: 2px solid #38bdf8; outline-offset: 2px; }
  .card {
    padding: 16px; border-radius: 12px;
    background: #1e293b; border: 1px solid #334155; cursor: pointer;
    transition: border-color 0.2s ease;
  }
  .card:hover { border-color: #38bdf8; }
  .card:hover .title { color: #38bdf8; }
  .title { font-weight: 700; transition: color 0.2s ease; }
</style>

<button class="btn" type="button">Hover &amp; Click Me</button>
<div class="card">
  <div class="title">Group Hover কার্ড</div>
  <div style="font-size:12px; color:#94a3b8; margin-top:4px;">কার্ডের যেকোনো জায়গায় মাউস নাও!</div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Static buttons feel dead. Adding hover highlights, tactile active presses, keyboard focus rings, and \`group-hover\` card accents takes seconds with Tailwind state variants.

## Common Interactive Variants

| Variant | Trigger |
|---|---|
| \`hover:bg-emerald-400\` | Pointer hovers over element |
| \`focus-visible:ring-2\` | Focused via keyboard navigation (Tab) |
| \`active:scale-95\` | Held down during click or tap |
| \`disabled:opacity-50\` | Form control is disabled |
| \`group-hover:text-sky-400\` | Parent with \`group\` class is hovered |

[[tip]]
Prefer **\`focus-visible:ring-2\`** over \`focus:ring-2\` so keyboard users always see a crisp focus indicator without flashing outlines on routine mouse clicks.
[[/tip]]

## Try Hover, Press & Group Hover Live

\`\`\`html
<style>
  body { margin: 0; padding: 20px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; display: grid; gap: 14px; max-width: 300px; }
  .btn {
    border: none; border-radius: 10px;
    background: #10b981; color: #022c22;
    padding: 10px 18px; font-weight: 700; cursor: pointer;
    transition: all 0.15s ease;
  }
  .btn:hover { background: #34d399; }
  .btn:active { transform: scale(0.96); }
  .btn:focus-visible { outline: 2px solid #38bdf8; outline-offset: 2px; }
  .card {
    padding: 16px; border-radius: 12px;
    background: #1e293b; border: 1px solid #334155; cursor: pointer;
    transition: border-color 0.2s ease;
  }
  .card:hover { border-color: #38bdf8; }
  .card:hover .title { color: #38bdf8; }
  .title { font-weight: 700; transition: color 0.2s ease; }
</style>

<button class="btn" type="button">Hover &amp; Click Me</button>
<div class="card">
  <div class="title">Group Hover Card</div>
  <div style="font-size:12px; color:#94a3b8; margin-top:4px;">Move your pointer anywhere inside this card.</div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'প্যারেন্ট কার্ডে মাউস নিলে ভেতরের টাইটেলের রঙ বদলাতে প্যারেন্ট ও চাইল্ডে কোন দুটি ক্লাস ব্যবহার করবে?',
        questionEn: 'Which pair lets hovering a parent card change the color of a nested child heading?',
        explanationBn: 'প্যারেন্টে `group` ক্লাস দিয়ে চাইল্ডে `group-hover:text-sky-400` লিখলেই পুরো কার্ডে হোভার করলেই টাইটেলের রঙ বদলাবে।',
        explanationEn: 'Mark the parent with `group` and style the child with `group-hover:*` utilities.',
        options: [
          { textBn: 'প্যারেন্টে `group`, চাইল্ডে `group-hover:text-sky-400`', textEn: '`group` on parent, `group-hover:text-sky-400` on child', isCorrect: true },
          { textBn: 'উভয়েই `parent-hover`', textEn: '`parent-hover` on both elements', isCorrect: false },
          { textBn: 'প্যারেন্টে `hover:group`', textEn: '`hover:group` on the parent', isCorrect: false },
          { textBn: 'চাইল্ডে `disabled:text-sky-400`', textEn: '`disabled:text-sky-400` on the child', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কীবোর্ড `Tab` ইউজারদের জন্য পরিষ্কার ফোকাস রিং দেখিয়ে মাউস ক্লিকের অকারণ আউটলাইন এড়াতে কোনটি সেরা?',
        questionEn: 'Which variant shows a focus ring for keyboard navigation without noisy rings on mouse clicks?',
        explanationBn: '`focus-visible:` শুধু কীবোর্ড নেভিগেশনে ফোকাস স্টাইল দেখায়।',
        explanationEn: '`focus-visible:` triggers outlines specifically for keyboard/assistive focus.',
        options: [
          { textBn: '`focus-visible:ring-2`', textEn: '`focus-visible:ring-2`', isCorrect: true },
          { textBn: '`active:hidden`', textEn: '`active:hidden`', isCorrect: false },
          { textBn: '`hover:outline-none`', textEn: '`hover:outline-none`', isCorrect: false },
          { textBn: '`disabled:ring-2`', textEn: '`disabled:ring-2`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'dark-mode',
    groupKey: 'tw-responsive',
    sortOrder: 13,
    titleBn: 'Dark Mode (dark:)',
    titleEn: 'Dark Mode (dark:)',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `রাত ১১টায় ফোন বা ল্যাপটপে কোড পড়তে গেলে ডার্ক মোড চোখের জন্য আরামদায়ক। Tailwind-এ প্রতিটা রঙের সাথে শুধু **\`dark:\`** প্রিফিক্স জুড়ে দিলেই লাইট ও ডার্ক দুই থিমই একসাথে তৈরি হয়ে যায়!

## সাধারণ ব্যবহার

\`\`\`text
<div class="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
  <h2 class="text-slate-950 dark:text-white">স্বাগতম</h2>
  <p class="text-slate-600 dark:text-slate-400">থিম বদলালেই রঙ স্মুথলি বদলে যাবে।</p>
</div>
\`\`\`

## Tailwind v4-এ ম্যানুয়াল টগল (\`.dark\` ক্লাস)

ডিফল্টভাবে \`dark:\` অপারেটিং সিস্টেমের থিম (\`prefers-color-scheme\`) মেনে চলে। তুমি যদি বাটন দিয়ে নিজে **Light / Dark টগল** করতে চাও, তবে \`index.css\`-এ এই এক লাইন যোগ করো:

\`\`\`css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
\`\`\`

এরপর \`document.documentElement.classList.toggle('dark')\` কল করলেই পুরো সাইট সাথে সাথে বদলে যাবে!

[[important]]
কোনো বর্ডার বা লেখায় \`dark:\` ভুলে গেলে ডার্ক ব্যাকগ্রাউন্ডে কালো লেখা অদৃশ্য হয়ে যায়! তাই \`bg-white\` লিখলেই পাশে \`dark:bg-slate-900\` লেখার অভ্যাস করো।
[[/important]]

## TryIt: লাইভ Light / Dark থিম টগল

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; transition: all 0.2s; }
  body.dark { background: #0f172a; color: #f1f5f9; }
  .card {
    max-width: 340px; padding: 18px; border-radius: 14px;
    background: #ffffff; border: 1px solid #cbd5e1;
    transition: all 0.2s;
  }
  body.dark .card { background: #1e293b; border-color: #334155; }
  button {
    margin-top: 12px; padding: 8px 14px; border-radius: 8px;
    border: none; background: #0ea5e9; color: #082f49; font-weight: 700; cursor: pointer;
  }
</style>

<div class="card">
  <h3 style="margin:0 0 6px;">থিম ডেমো কার্ড</h3>
  <p style="margin:0; font-size:13px; opacity:0.8;">নিচের বাটনে ক্লিক করে লাইট ও ডার্ক মোড পাল্টে দেখো।</p>
  <button type="button" id="toggle">থিম বদলাও</button>
</div>

<script>
  document.getElementById('toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Supporting both light and dark themes used to mean duplicating whole stylesheets. Tailwind lets you write both appearances side by side using the **\`dark:\`** variant.

## Pairing Light and Dark Classes

\`\`\`text
<div class="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
  <h2 class="text-slate-950 dark:text-white">Welcome back</h2>
  <p class="text-slate-600 dark:text-slate-400">Readable in every lighting setup.</p>
</div>
\`\`\`

## Manual Toggle Button in Tailwind v4

By default, \`dark:\` tracks the OS \`prefers-color-scheme\` setting. To add a manual theme toggle button via a \`.dark\` class on \`<html>\`, add one line to \`src/index.css\`:

\`\`\`css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
\`\`\`

Then toggle \`document.documentElement.classList.toggle('dark')\` from any button click handler.

[[important]]
Whenever you write a light color like \`bg-white\` or \`text-slate-800\`, immediately pair it with its \`dark:\` twin so dark mode never hides unreadable black-on-black text.
[[/important]]

## Try a Live Theme Toggle

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; transition: all 0.2s; }
  body.dark { background: #0f172a; color: #f1f5f9; }
  .card {
    max-width: 340px; padding: 18px; border-radius: 14px;
    background: #ffffff; border: 1px solid #cbd5e1;
    transition: all 0.2s;
  }
  body.dark .card { background: #1e293b; border-color: #334155; }
  button {
    margin-top: 12px; padding: 8px 14px; border-radius: 8px;
    border: none; background: #0ea5e9; color: #082f49; font-weight: 700; cursor: pointer;
  }
</style>

<div class="card">
  <h3 style="margin:0 0 6px;">Theme Demo Card</h3>
  <p style="margin:0; font-size:13px; opacity:0.8;">Click below to flip between light and dark mode.</p>
  <button type="button" id="toggle">Toggle Theme</button>
</div>

<script>
  document.getElementById('toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো বাড়তি কনফিগ ছাড়া Tailwind-এর `dark:` ক্লাসটি ডিফল্টভাবে কীসের ওপর ভিত্তি করে চালু হয়?',
        questionEn: 'Without extra CSS configuration, what triggers Tailwind’s `dark:` variant by default?',
        explanationBn: 'ডিফল্টভাবে Tailwind অপারেটিং সিস্টেম/ব্রাউজারের `prefers-color-scheme: dark` সেটিং অনুসরণ করে।',
        explanationEn: 'By default, `dark:` follows the user’s OS/browser `prefers-color-scheme: dark` media query.',
        options: [
          { textBn: 'ইউজারের OS/ব্রাউজারের `prefers-color-scheme: dark` সেটিং', textEn: 'The user’s OS `prefers-color-scheme: dark` preference', isCorrect: true },
          { textBn: 'রাত ৮টার পর ঘড়ির সময় দেখে', textEn: 'The device clock after 8 PM', isCorrect: false },
          { textBn: 'সবসময় `localStorage.theme` পড়ে', textEn: 'Reading `localStorage.theme` automatically', isCorrect: false },
          { textBn: 'কোনো বাটন ছাড়া কখনোই চালু হয় না', textEn: 'It never activates automatically', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Tailwind v4-এ `.dark` ক্লাস দিয়ে ম্যানুয়াল লাইট/ডার্ক টগল চালু করতে `index.css`-এ কোন লাইনটি যোগ করতে হয়?',
        questionEn: 'Which directive enables manual `.dark` class toggling in Tailwind CSS v4?',
        explanationBn: '`@custom-variant dark (&:where(.dark, .dark *));` যোগ করলে `<html class="dark">` থাকা মাত্র সব `dark:` ক্লাস সক্রিয় হয়।',
        explanationEn: 'Adding `@custom-variant dark (&:where(.dark, .dark *));` binds `dark:` utilities to the `.dark` ancestor class.',
        options: [
          { textBn: '`@custom-variant dark (&:where(.dark, .dark *));`', textEn: '`@custom-variant dark (&:where(.dark, .dark *));`', isCorrect: true },
          { textBn: '`@enable-night-mode;`', textEn: '`@enable-night-mode;`', isCorrect: false },
          { textBn: '`@import "dark-mode";`', textEn: '`@import "dark-mode";`', isCorrect: false },
          { textBn: '`body { dark: true; }`', textEn: '`body { dark: true; }`', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'custom-theme',
    groupKey: 'tw-responsive',
    sortOrder: 14,
    titleBn: 'Custom Theme ও Arbitrary Values',
    titleEn: 'Custom Theme & Arbitrary Values',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `কখনো কখনো ডিজাইনারের ঠিক করা নিজস্ব ব্র্যান্ড রঙ (\`#22C55E\`), ফন্ট (\`Hind Siliguri\`), বা একদম নির্দিষ্ট \`13px\` টেক্সট দরকার হয়। Tailwind v4-এ **\`@theme\`** আর **square bracket arbitrary value \`[...]\`** দিয়ে দুটিই খুব সহজে করা যায়!

## ১. \`@theme\` দিয়ে নিজস্ব ডিজাইন টোকেন

\`\`\`css
@import "tailwindcss";

@theme {
  --color-brand: #22c55e;
  --color-ink: #050806;
  --font-bangla: "Hind Siliguri", sans-serif;
}
\`\`\`

এর ফলেই তুমি পুরো প্রোজেক্টে লিখতে পারবে: \`bg-brand\`, \`text-ink\`, \`border-brand/40\`, \`font-bangla\`!

## ২. এক-বারের প্রয়োজনে Arbitrary Values (\`[...]\`)

- \`w-[320px]\` → ঠিক \`width: 320px\`
- \`bg-[#1a1f2e]\` → নির্দিষ্ট হেক্স রঙ
- \`text-[13px]\` → নির্দিষ্ট ফন্ট সাইজ
- \`grid-cols-[240px_1fr]\` → সাইডবার ২৪০px, বাকিটা ফুল (ফাঁকা জায়গার বদলে আন্ডারস্কোর \`_\`)

[[warn]]
সব জায়গায় \`bg-[#123456]\` লিখতে শুরু কোরো না! একই রঙ বারবার লাগলে সেটাকে \`@theme\`-এ নাম দিয়ে রাখো — পরে একবার বদলালেই পুরো সাইটে আপডেট হয়ে যাবে।
[[/warn]]

## TryIt: কাস্টম ব্র্যান্ড টোকেন ও সাইডবার গ্রিড

\`\`\`html
<style>
  :root { --color-brand: #22c55e; --color-ink: #050806; }
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .shell { display: grid; grid-template-columns: 120px 1fr; gap: 10px; }
  .side { padding: 12px; border-radius: 10px; background: #1e293b; font-size: 12px; color: #94a3b8; }
  .main { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
  .brand-btn { margin-top: 8px; border: none; border-radius: 8px; padding: 7px 14px; background: var(--color-brand); color: var(--color-ink); font-weight: 800; font-size: 12px; }
</style>

<!-- grid-cols-[120px_1fr] -->
<div class="shell">
  <aside class="side">মেনু (120px)</aside>
  <main class="main">
    <div>মূল অংশ (1fr)</div>
    <button class="brand-btn" type="button">bg-brand</button>
  </main>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real products have brand colors, custom fonts, and the occasional exact pixel measurement that misses the default scale. Tailwind v4 solves repeated tokens with **\`@theme\`** and rare one-offs with **bracket arbitrary values**.

## 1. Defining Brand Tokens with \`@theme\`

\`\`\`css
@import "tailwindcss";

@theme {
  --color-brand: #22c55e;
  --color-ink: #050806;
  --font-display: "Inter", system-ui, sans-serif;
}
\`\`\`

Tailwind instantly generates \`bg-brand\`, \`text-ink\`, \`border-brand/40\`, and \`font-display\` utilities everywhere in your app.

## 2. One-Off Arbitrary Values (\`[...]\`)

- \`w-[320px]\` → exact \`320px\` width
- \`bg-[#1a1f2e]\` → exact hex background
- \`text-[13px]\` → custom font size
- \`grid-cols-[240px_1fr]\` → use underscores \`_\` where CSS expects spaces

[[warn]]
Resist scattering raw \`bg-[#22c55e]\` hex values across 40 components. Promote any repeated value into \`@theme\` so rebranding takes one single line.
[[/warn]]

## Try Brand Tokens & Arbitrary Grid Columns Live

\`\`\`html
<style>
  :root { --color-brand: #22c55e; --color-ink: #050806; }
  body { margin: 0; padding: 16px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; }
  .shell { display: grid; grid-template-columns: 120px 1fr; gap: 10px; }
  .side { padding: 12px; border-radius: 10px; background: #1e293b; font-size: 12px; color: #94a3b8; }
  .main { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
  .brand-btn { margin-top: 8px; border: none; border-radius: 8px; padding: 7px 14px; background: var(--color-brand); color: var(--color-ink); font-weight: 800; font-size: 12px; }
</style>

<!-- grid-cols-[120px_1fr] -->
<div class="shell">
  <aside class="side">Sidebar (120px)</aside>
  <main class="main">
    <div>Main content (1fr)</div>
    <button class="brand-btn" type="button">bg-brand</button>
  </main>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Arbitrary value `grid-cols-[240px_1fr]`-এ মাঝখানে স্পেসের বদলে আন্ডারস্কোর (`_`) দেওয়া হয়েছে কেন?',
        questionEn: 'Why does `grid-cols-[240px_1fr]` use an underscore (`_`) instead of a space?',
        explanationBn: 'HTML-এ স্পেস দুটি আলাদা ক্লাস বোঝায় — তাই Tailwind-এ `[...]`-এর ভেতরের CSS স্পেস লিখতে `_` ব্যবহার করা হয়।',
        explanationEn: 'HTML separates class names by spaces, so Tailwind converts underscores inside `[...]` into CSS spaces.',
        options: [
          { textBn: 'কারণ HTML-এ স্পেস দিলে সেটা দুটি আলাদা ক্লাস হয়ে যাবে', textEn: 'Because spaces split HTML class attributes into separate classes', isCorrect: true },
          { textBn: 'CSS Grid-এ স্পেস ব্যবহার নিষিদ্ধ', textEn: 'CSS Grid forbids spaces between track sizes', isCorrect: false },
          { textBn: 'এটি শুধুমাত্র ডার্ক মোডে কাজ করে', textEn: 'Underscores activate dark mode', isCorrect: false },
          { textBn: 'এটি ফন্ট সাইজ ছোট করে', textEn: 'Underscores shrink font sizes', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`@theme { --color-brand: #22c55e; }` যোগ করলে কোন Tailwind ক্লাসটি আপনা-আপনি তৈরি হবে?',
        questionEn: 'Which utility becomes available automatically after declaring `@theme { --color-brand: #22c55e; }`?',
        explanationBn: '`--color-*` টোকেন থেকে Tailwind `bg-brand`, `text-brand`, `border-brand`, `ring-brand` ইত্যাদি সব ক্লাস তৈরি করে দেয়।',
        explanationEn: 'A `--color-brand` token automatically generates `bg-brand`, `text-brand`, `border-brand`, and opacity modifiers.',
        options: [
          { textBn: '`bg-brand`, `text-brand`, `border-brand`', textEn: '`bg-brand`, `text-brand`, `border-brand`', isCorrect: true },
          { textBn: 'শুধু `--brand-color`', textEn: 'Only `--brand-color`', isCorrect: false },
          { textBn: '`use-brand()`', textEn: '`use-brand()`', isCorrect: false },
          { textBn: 'কোনোটিই না — JS কনফিগ লাগবে', textEn: 'None without a JS config file', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'transitions-animations',
    groupKey: 'tw-responsive',
    sortOrder: 15,
    titleBn: 'Transitions ও Animations',
    titleEn: 'Transitions & Animations',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `রঙ বা পজিশন হুট করে ঝটকা দিয়ে বদলানোর চেয়ে \`150ms–300ms\`-এ স্মুথলি বদলালে অ্যাপ অনেক বেশি প্রফেশনাল মনে হয়। Tailwind-এ রেডিমেড **transition**, **transform**, এবং **animation** ক্লাস দেওয়া আছে।

## সাধারণ ক্লাস তালিকা

| ক্লাস | কাজ |
|---|---|
| \`transition duration-200 ease-out\` | স্মুথ রঙ/শ্যাডো/ট্রান্সফর্ম পরিবর্তন |
| \`hover:-translate-y-1\` | মাউস নিলে কার্ড একটু উপরে ভেসে ওঠে |
| \`hover:scale-105\` | একটু বড় হয় |
| \`animate-spin\` | লোডিং স্পিনার ঘোরায় |
| \`animate-pulse\` | স্কেলিটন লোডারের হালকা ঝিলিক |

[[tip]]
যারা অ্যানিমেশন কমানোর সেটিং (reduced motion) চালু রেখেছেন, তাঁদের জন্য \`motion-reduce:transition-none\` বা \`motion-safe:animate-pulse\` ব্যবহার করা ভালো অভ্যাস।
[[/tip]]

## TryIt: ফ্লোটিং কার্ড ও লোডিং স্পিনার

\`\`\`html
<style>
  body { margin: 0; padding: 22px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; display: flex; gap: 20px; align-items: center; }
  .lift {
    padding: 16px 20px; border-radius: 12px;
    background: #1e293b; border: 1px solid #334155;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    cursor: pointer;
  }
  .lift:hover {
    transform: translateY(-4px);
    border-color: #38bdf8;
    box-shadow: 0 10px 24px rgba(56, 189, 248, 0.2);
  }
  .spinner {
    width: 28px; height: 28px;
    border: 3px solid #334155;
    border-top-color: #22c55e;
    border-radius: 999px;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>

<div class="lift">Hover করে দেখো!</div>
<div class="spinner" aria-label="Loading"></div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Subtle motion makes interactions feel responsive instead of abrupt. Tailwind includes clean utilities for CSS transitions, transforms, and common animations like spinners and skeleton loaders.

## Handy Motion Utilities

| Class | Effect |
|---|---|
| \`transition duration-200 ease-out\` | Smooth color, border, shadow & transform changes |
| \`hover:-translate-y-1\` | Lifts a card slightly upward on hover |
| \`hover:scale-105\` | Gently scales up on hover |
| \`animate-spin\` | Continuous rotation for loading spinners |
| \`animate-pulse\` | Soft fade for skeleton placeholders |

[[tip]]
Respect users who disable unnecessary motion in their OS by wrapping attention-grabbing loops in \`motion-safe:animate-bounce\` or adding \`motion-reduce:transition-none\`.
[[/tip]]

## Try a Hover-Lift Card & Spinner Live

\`\`\`html
<style>
  body { margin: 0; padding: 22px; background: #0f172a; font-family: system-ui, sans-serif; color: #f8fafc; display: flex; gap: 20px; align-items: center; }
  .lift {
    padding: 16px 20px; border-radius: 12px;
    background: #1e293b; border: 1px solid #334155;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    cursor: pointer;
  }
  .lift:hover {
    transform: translateY(-4px);
    border-color: #38bdf8;
    box-shadow: 0 10px 24px rgba(56, 189, 248, 0.2);
  }
  .spinner {
    width: 28px; height: 28px;
    border: 3px solid #334155;
    border-top-color: #22c55e;
    border-radius: 999px;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>

<div class="lift">Hover over me!</div>
<div class="spinner" aria-label="Loading"></div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'স্কেলিটন লোডিং কার্ডে হালকা ফিকে-উজ্জ্বল ঝিলিক দিতে কোন রেডিমেড অ্যানিমেশন ক্লাসটি ব্যবহার করা হয়?',
        questionEn: 'Which built-in Tailwind animation class is commonly used on skeleton loading placeholders?',
        explanationBn: '`animate-pulse` ধীরে ধীরে অপাসিটি কম-বেশি করে, যা লোডিং স্কেলিটন কার্ডের জন্য আদর্শ।',
        explanationEn: '`animate-pulse` gently fades placeholder bars in and out while content loads.',
        options: [
          { textBn: '`animate-pulse`', textEn: '`animate-pulse`', isCorrect: true },
          { textBn: '`animate-spin`', textEn: '`animate-spin`', isCorrect: false },
          { textBn: '`scale-105`', textEn: '`scale-105`', isCorrect: false },
          { textBn: '`duration-500`', textEn: '`duration-500`', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'যেসব ইউজার OS-এ "Reduce Motion" চালু রেখেছেন, তাঁদের জন্য অ্যানিমেশন নিরাপদে দেখানোর সেরা ভ্যারিয়েন্ট কোনটি?',
        questionEn: 'Which variant respects users’ OS "Reduce Motion" accessibility preference?',
        explanationBn: '`motion-safe:` থাকলে কেবল ইউজার অ্যানিমেশন অনুমোদন করলেই অ্যানিমেশন চলবে।',
        explanationEn: '`motion-safe:` runs animations only when the user has not requested reduced motion.',
        options: [
          { textBn: '`motion-safe:` / `motion-reduce:`', textEn: '`motion-safe:` / `motion-reduce:`', isCorrect: true },
          { textBn: '`fast-only:`', textEn: '`fast-only:`', isCorrect: false },
          { textBn: '`no-lag:`', textEn: '`no-lag:`', isCorrect: false },
          { textBn: '`dark:`', textEn: '`dark:`', isCorrect: false },
        ],
      },
    ],
  },
]
