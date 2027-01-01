import type { BootstrapChapterDef } from './types'

export const BOOTSTRAP_BATCH_05: BootstrapChapterDef[] = [
  {
    slug: 'grid-breakpoints',
    groupKey: 'bs-grid-project',
    sortOrder: 21,
    titleBn: 'Bootstrap 5 গ্রিড ব্রেকপয়েন্ট',
    titleEn: 'Bootstrap 5 Grid Breakpoints',
    contentBn: `একই কার্ড মোবাইলে পুরো স্ক্রিন জুড়ে (\`12\`), ট্যাবলেটে অর্ধেক (\`6\`), আর ল্যাপটপে তিন ভাগের এক ভাগ (\`4\`) দেখাতে চাইলে একসাথে একাধিক **Responsive Breakpoint** ক্লাস জুড়ে দিতে হয়।

## Bootstrap 5-এর ৬টি ব্রেকপয়েন্ট

| কোড | মিনিমাম প্রস্থ | ডিভাইস উদাহরণ |
|---|---|---|
| (নেই) | \`<576px\` | মোবাইল ফোন (ডিফল্ট) |
| \`sm\` | \`≥576px\` | বড় ফোন (ল্যান্ডস্কেপ) |
| \`md\` | \`≥768px\` | ট্যাবলেট |
| \`lg\` | \`≥992px\` | ল্যাপটপ |
| \`xl\` | \`≥1200px\` | ডেস্কটপ মনিটর |
| \`xxl\` | \`≥1400px\` | বড় ওয়াইড মনিটর |

\`\`\`text
<div class="row g-3">
  <div class="col-12 col-md-6 col-lg-4">কার্ড ১</div>
  <div class="col-12 col-md-6 col-lg-4">কার্ড ২</div>
  <div class="col-12 col-md-12 col-lg-4">কার্ড ৩</div>
</div>
\`\`\`

[[tip]]
Bootstrap-এর নিয়ম হলো **উপর দিকে উত্তরাধিকার (Scale Up)**: \`col-md-6\` মানে \`md\` (৭৬৮px) থেকে শুরু করে \`lg\`, \`xl\`, \`xxl\` সবগুলোতেই ৬ কলাম থাকবে — যতক্ষণ না বড় ব্রেকপয়েন্টে নতুন ক্লাস দিয়ে তা বদলাও।
[[/tip]]

## TryIt: রেসপন্সিভ ব্রেকপয়েন্ট সিমুলেটর

মোবাইল, ট্যাবলেট ও ডেস্কটপ বাটনে ক্লিক করে গ্রিড কীভাবে ১ -> ২ -> ৩ কলামে বদলায় তা দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .controls { display: flex; gap: 6px; margin-bottom: 12px; }
  button { padding: 6px 12px; border: 1px solid #ced4da; border-radius: 6px; background: #fff; cursor: pointer; font-weight: 600; font-size: 12px; }
  .stage { border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px; background: #f8fafc; transition: width .25s; margin: auto; }
  .grid { display: grid; gap: 8px; }
  .card { background: #0d6efd; color: #fff; padding: 14px; border-radius: 6px; text-align: center; font-weight: 700; font-size: 13px; }
</style>

<div class="controls">
  <button onclick="setMode('100%',1)">Mobile (col-12)</button>
  <button onclick="setMode('90%',2)">Tablet (col-md-6)</button>
  <button onclick="setMode('100%',3)">Desktop (col-lg-4)</button>
</div>

<div class="stage" id="st" style="width:100%">
  <div class="grid" id="gr" style="grid-template-columns: repeat(3, 1fr);">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
  </div>
</div>

<script>
  function setMode(w, cols){
    document.getElementById('st').style.width = w;
    document.getElementById('gr').style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Mobile phones want a 1-column stack, tablets look great with 2 columns, and laptops shine with 3 or 4 columns. Combining Bootstrap 5's six responsive breakpoint prefixes handles every screen size in one markup block.

## All 6 Bootstrap 5 Breakpoints

| Infix | Min Width | Typical Device |
|---|---|---|
| *(none)* | \`<576px\` | Phones (mobile-first base) |
| \`sm\` | \`>=576px\` | Large phones |
| \`md\` | \`>=768px\` | Tablets |
| \`lg\` | \`>=992px\` | Laptops |
| \`xl\` | \`>=1200px\` | Desktops |
| \`xxl\` | \`>=1400px\` | Large monitors (new in v5) |

\`\`\`text
<div class="row g-3">
  <div class="col-12 col-md-6 col-lg-4">Card 1</div>
  <div class="col-12 col-md-6 col-lg-4">Card 2</div>
  <div class="col-12 col-md-12 col-lg-4">Card 3</div>
</div>
\`\`\`

[[tip]]
Classes cascade upward: \`col-md-6\` applies at \`md\`, \`lg\`, \`xl\`, and \`xxl\` unless overridden at a wider breakpoint. You never need \`col-md-6 col-lg-6 col-xl-6\`.
[[/tip]]

## TryIt: Interactive Breakpoint Grid Simulator

Switch between Mobile, Tablet, and Desktop presets to inspect the 1 → 2 → 3 column transition:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .controls { display: flex; gap: 6px; margin-bottom: 12px; }
  button { padding: 6px 12px; border: 1px solid #ced4da; border-radius: 6px; background: #fff; cursor: pointer; font-weight: 600; font-size: 12px; }
  .stage { border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px; background: #f8fafc; transition: width .25s; margin: auto; }
  .grid { display: grid; gap: 8px; }
  .card { background: #0d6efd; color: #fff; padding: 14px; border-radius: 6px; text-align: center; font-weight: 700; font-size: 13px; }
</style>

<div class="controls">
  <button onclick="setMode('100%',1)">Mobile (col-12)</button>
  <button onclick="setMode('90%',2)">Tablet (col-md-6)</button>
  <button onclick="setMode('100%',3)">Desktop (col-lg-4)</button>
</div>

<div class="stage" id="st" style="width:100%">
  <div class="grid" id="gr" style="grid-template-columns: repeat(3, 1fr);">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
  </div>
</div>

<script>
  function setMode(w, cols){
    document.getElementById('st').style.width = w;
    document.getElementById('gr').style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Bootstrap 5-এ নতুন যোগ হওয়া সবচেয়ে বড় স্ক্রিনের ব্রেকপয়েন্ট ইনফিক্স কোনটি?',
        questionEn: 'Which extra-large breakpoint infix (≥1400px) was newly introduced in Bootstrap 5?',
        explanationBn:
          'Bootstrap 5-এ বড় মনিটরের জন্য `xxl` (`≥1400px`) ব্রেকপয়েন্ট নতুন যুক্ত হয়েছে।',
        explanationEn:
          'Bootstrap 5 added the `xxl` breakpoint for viewports 1400px and wider.',
        options: [
          { textBn: 'xxl', textEn: 'xxl', isCorrect: true },
          { textBn: 'uhd', textEn: 'uhd', isCorrect: false },
          { textBn: '4k', textEn: '4k', isCorrect: false },
          { textBn: 'max', textEn: 'max', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো ডিভ-এ `col-12 col-md-6 col-lg-3` ক্লাস থাকলে ডেস্কটপ (lg ≥992px) স্ক্রিনে এক সারিতে কয়টি কলাম বসবে?',
        questionEn: 'With `col-12 col-md-6 col-lg-3` on cards, how many cards fit side-by-side per row on `lg` screens?',
        explanationBn:
          '১২ ÷ ৩ = ৪, তাই `lg` স্ক্রিনে প্রতিটি কার্ড ৩ কলাম জায়গা নেবে এবং এক সারিতে ৪টি কার্ড পাশাপাশি বসবে।',
        explanationEn:
          '12 / 3 = 4, so four cards fit across each row at `lg` and wider.',
        options: [
          { textBn: '২টি', textEn: '2 cards', isCorrect: false },
          { textBn: '৩টি', textEn: '3 cards', isCorrect: false },
          { textBn: '৪টি', textEn: '4 cards', isCorrect: true },
          { textBn: '৬টি', textEn: '6 cards', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'grid-advanced',
    groupKey: 'bs-grid-project',
    sortOrder: 22,
    titleBn: 'Bootstrap 5 অফসেট, অর্ডারিং ও নেস্টিং',
    titleEn: 'Bootstrap 5 Offsets, Ordering & Nesting',
    contentBn: `সবসময় যে কলামগুলো বাম দিক থেকে একটার পর একটা বসবে এমন নয়! কখনো একটি ৬-কলাম বক্সকে স্ক্রিনের মাঝখানে আনতে হয় (**Offset**), কখনো মোবাইলে ছবি আগে আর টেক্সট পরে দেখাতে হয় (**Order**), আবার কখনো \`row-cols-*\` দিয়ে পুরো সারি নিয়ন্ত্রণে আনতে হয়।

## ৩টি প্রো গ্রিড টেকনিক

1. **Offset (\`.offset-md-3\`)**: বাম দিকে ৩ কলাম খালি জায়গা ছেড়ে পরের কলাম বসায় (\`3 + 6 + 3 = 12\`, ফলে একদম মাঝখানে আসে!)।
2. **Visual Order (\`.order-md-2\`)**: HTML-এ যে ক্রমই থাকুক, বড় স্ক্রিনে কলামের অবস্থান অদলবদল করে।
3. **\`row-cols-*\`**: প্রতিটি সন্তানে \`col-*\` না লিখে প্যারেন্ট **\`.row\`**-তেই বলে দেওয়া যে সারিতে কয়টি কলাম থাকবে (যেমন \`row-cols-1 row-cols-md-3\`)।

\`\`\`text
<div class="row">
  <div class="col-md-6 offset-md-3 bg-light p-4 border rounded">
    লগইন বক্স: দুই পাশে ৩ কলাম করে খালি রেখে মাঝখানে সেট।
  </div>
</div>
\`\`\`

[[tip]]
নেস্টেড গ্রিড বানাতে চাইলে একটি \`.col-*\`-এর ভেতরে আবার নতুন \`<div class="row">\` শুরু করো — নতুন রো আবার ১ থেকে ১২ কলাম হিসাব শুরু করে!
[[/tip]]

## TryIt: অফসেট সেন্টারিং ও ভিজ্যুয়াল অর্ডার

নিচের বাটনে ক্লিক করে কলাম দুটির ক্রম উল্টে (\`order\`) এবং অফসেট দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 8px; margin-bottom: 14px; }
  .center-box { grid-column: 4 / span 6; background: #e9f2ff; border: 1px solid #9ec5fe; padding: 12px; border-radius: 6px; text-align: center; font-size: 13px; font-weight: 700; color: #052c65; }
  .flex-row { display: flex; gap: 10px; margin-bottom: 10px; }
  .panel { flex: 1; padding: 12px; border-radius: 6px; color: #fff; font-weight: 700; font-size: 13px; text-align: center; }
  button { padding: 7px 12px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>

<div class="grid">
  <div class="center-box">.col-6 .offset-3 (মাঝখানে)</div>
</div>

<div class="flex-row">
  <div class="panel" id="p1" style="background:#198754; order:1;">১. টেক্সট</div>
  <div class="panel" id="p2" style="background:#6f42c1; order:2;">২. ছবি</div>
</div>

<button onclick="const a=document.getElementById('p1'),b=document.getElementById('p2');const s=a.style.order==='1';a.style.order=s?'2':'1';b.style.order=s?'1':'2';">অর্ডার অদলবদল করো</button>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Real layouts go beyond simple side-by-side splits. You frequently need a centered login box (**Offsets**), swapped photo-and-text order between phone and desktop (**Ordering**), or card grids controlled from the parent row (**\`row-cols-*\`**).

## Three Pro Grid Tools

1. **Offsets (\`.offset-md-3\`)**: Shifts a column right by 3 tracks—pairing \`col-md-6 offset-md-3\` centers a 6-column form cleanly.
2. **Visual Ordering (\`.order-md-2\`)**: Changes visual position at specific breakpoints without duplicating HTML.
3. **Row Columns (\`.row-cols-1 .row-cols-md-3\`)**: Declares columns-per-row once on \`.row\` so every child \`.col\` stays crisp and dry.

\`\`\`text
<div class="row">
  <div class="col-md-6 offset-md-3 bg-light p-4 border rounded">
    Centered login panel using offset-md-3
  </div>
</div>
\`\`\`

[[tip]]
Need a grid inside a column? Simply drop a fresh \`<div class="row">\` inside any \`.col-*\`—the inner row resets back to a clean 12-column track.
[[/tip]]

## TryIt: Centered Offset & Visual Order Swap

Click the button below to swap the visual order of the two panels dynamically:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 8px; margin-bottom: 14px; }
  .center-box { grid-column: 4 / span 6; background: #e9f2ff; border: 1px solid #9ec5fe; padding: 12px; border-radius: 6px; text-align: center; font-size: 13px; font-weight: 700; color: #052c65; }
  .flex-row { display: flex; gap: 10px; margin-bottom: 10px; }
  .panel { flex: 1; padding: 12px; border-radius: 6px; color: #fff; font-weight: 700; font-size: 13px; text-align: center; }
  button { padding: 7px 12px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>

<div class="grid">
  <div class="center-box">.col-6 .offset-3 (Centered)</div>
</div>

<div class="flex-row">
  <div class="panel" id="p1" style="background:#198754; order:1;">1. Copy</div>
  <div class="panel" id="p2" style="background:#6f42c1; order:2;">2. Image</div>
</div>

<button onclick="const a=document.getElementById('p1'),b=document.getElementById('p2');const s=a.style.order==='1';a.style.order=s?'2':'1';b.style.order=s?'1':'2';">Swap Visual Order</button>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `.col-md-6` বক্সকে ডেস্কটপে স্ক্রিনের ঠিক মাঝখানে (`3 + 6 + 3 = 12`) আনতে কোন ক্লাস ব্যবহার করবে?',
        questionEn: 'Which offset class centers a `.col-md-6` box horizontally inside a 12-column row?',
        explanationBn:
          'বামে ৩ কলাম খালি রাখলে মাঝের ৬ কলাম দুই পাশে সমান ৩-৩ কলাম ফাঁকা রেখে কেন্দ্রে চলে আসে, তাই `.offset-md-3` সঠিক।',
        explanationEn:
          'Adding `.offset-md-3` skips 3 columns on the left, leaving 3 columns empty on both sides of the 6-column block.',
        options: [
          { textBn: '.offset-md-6', textEn: '.offset-md-6', isCorrect: false },
          { textBn: '.offset-md-3', textEn: '.offset-md-3', isCorrect: true },
          { textBn: '.push-3', textEn: '.push-3', isCorrect: false },
          { textBn: '.col-center', textEn: '.col-center', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো `.col-*`-এর ভেতরে আবার নতুন ১২-কলামের নেস্টেড গ্রিড শুরু করতে ভেতরে কী তৈরি করতে হয়?',
        questionEn: 'What element must you place inside a `.col-*` to start a nested 12-column grid?',
        explanationBn:
          'যেকোনো `.col-*`-এর ভেতরে আরেকটি `.row` নিলে সেখানে আবার নতুন ১২-কলাম গ্রিড তৈরি হয়।',
        explanationEn:
          'Placing a new `.row` inside a column starts a fresh 12-column grid scope.',
        options: [
          { textBn: 'একটি নতুন .row', textEn: 'A nested .row', isCorrect: true },
          { textBn: 'একটি .container-fluid', textEn: 'A .container-fluid', isCorrect: false },
          { textBn: 'একটি .grid-inner', textEn: 'A .grid-inner', isCorrect: false },
          { textBn: 'আরেকটি .body', textEn: 'Another .body', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'icons-customization',
    groupKey: 'bs-grid-project',
    sortOrder: 23,
    titleBn: 'Bootstrap আইকন ও থিম কাস্টমাইজেশন',
    titleEn: 'Bootstrap Icons & Customization',
    contentBn: `সব ওয়েবসাইট যদি দেখতে একরকম নীল Bootstrap-এর মতো হয়, তবে নিজের ব্র্যান্ড আলাদা হবে কীভাবে? এখানেই কাজে আসে **Bootstrap Icons** আর **CSS Variables (\`--bs-*\`)**।

## ১. অফিশিয়াল Bootstrap Icons যুক্ত করা

\`\`\`text
<!-- CSS CDN লিংক -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

<!-- ব্যবহার -->
<button class="btn btn-success">
  <i class="bi bi-check-circle-fill me-1"></i> সেভ করো
</button>
\`\`\`

## ২. CSS Variables দিয়ে মুহূর্তেই থিম কালার বদল

Sass কম্পাইল না করেও নিজের স্টাইলশিটে মাত্র কয়েকটি \`--bs-*\` ভ্যারিয়েবল ওভাররাইড করে পুরো সাইটের ব্র্যান্ড কালার ও ফন্ট বদলে ফেলা যায়:

\`\`\`text
:root {
  --bs-primary: #10b981;
  --bs-primary-rgb: 16, 185, 129;
  --bs-border-radius: 0.75rem;
}
\`\`\`

[[note]]
মূল \`--bs-primary\` রঙের সাথে অবশ্যই \`--bs-primary-rgb\` ভ্যারিয়েবলটিও আপডেট করবে — কারণ Bootstrap-এর ফোকাস রিং, অপাটিসিটি ও টেক্সট ইউটিলিটি RGB ভ্যারিয়েবল ব্যবহার করে।
[[/note]]

## TryIt: কাস্টম CSS Variable থিম সুইচার

নিচের ব্র্যান্ড রঙ বেছে নিয়ে বাটন ও কার্ডের থিম বদলে দেখো:

\`\`\`html
<style>
  :root { --brand: #0d6efd; --radius: 8px; }
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .box { padding: 16px; border: 2px solid var(--brand); border-radius: var(--radius); margin-bottom: 12px; }
  .cta { padding: 8px 14px; border: none; border-radius: var(--radius); background: var(--brand); color: #fff; font-weight: 700; cursor: pointer; }
  .sw { display: flex; gap: 8px; margin-top: 10px; }
  .sw button { padding: 6px 10px; border: 1px solid #ced4da; background: #f8f9fa; border-radius: 6px; cursor: pointer; font-size: 12px; }
</style>

<div class="box">
  <h4 style="margin:0 0 8px">কাস্টম ব্র্যান্ড থিম</h4>
  <button class="cta">★ প্রধান বাটন</button>
</div>
<div class="sw">
  <button onclick="document.documentElement.style.setProperty('--brand','#0d6efd')">ডিফল্ট Blue</button>
  <button onclick="document.documentElement.style.setProperty('--brand','#10b981')">DevSchool Emerald</button>
  <button onclick="document.documentElement.style.setProperty('--brand','#7c3aed')">Royal Purple</button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `You do not want every project to look like default Bootstrap blue. With **Bootstrap Icons** and **CSS Custom Properties (\`--bs-*\`)**, you can give any Bootstrap site your own brand colors, border radius, and crisp vector icons in minutes.

## 1. Using Bootstrap Icons

\`\`\`text
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

<button class="btn btn-success">
  <i class="bi bi-check-circle-fill me-1"></i> Save Changes
</button>
\`\`\`

## 2. Overriding Theme CSS Variables

Even without Sass compilation, overriding root variables updates borders, cards, and components immediately:

\`\`\`text
:root {
  --bs-primary: #10b981;
  --bs-primary-rgb: 16, 185, 129;
  --bs-border-radius: 0.75rem;
}
\`\`\`

[[note]]
When changing \`--bs-primary\`, always update \`--bs-primary-rgb\` alongside it—Bootstrap utilities like \`.bg-opacity-*\` and focus rings compute transparency from the RGB triplet.
[[/note]]

## TryIt: Live Brand Theme Switcher

Switch the root CSS custom property below to re-theme the card and primary button:

\`\`\`html
<style>
  :root { --brand: #0d6efd; --radius: 8px; }
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .box { padding: 16px; border: 2px solid var(--brand); border-radius: var(--radius); margin-bottom: 12px; }
  .cta { padding: 8px 14px; border: none; border-radius: var(--radius); background: var(--brand); color: #fff; font-weight: 700; cursor: pointer; }
  .sw { display: flex; gap: 8px; margin-top: 10px; }
  .sw button { padding: 6px 10px; border: 1px solid #ced4da; background: #f8f9fa; border-radius: 6px; cursor: pointer; font-size: 12px; }
</style>

<div class="box">
  <h4 style="margin:0 0 8px">Custom Brand Theme</h4>
  <button class="cta">★ Primary CTA</button>
</div>
<div class="sw">
  <button onclick="document.documentElement.style.setProperty('--brand','#0d6efd')">Default Blue</button>
  <button onclick="document.documentElement.style.setProperty('--brand','#10b981')">DevSchool Emerald</button>
  <button onclick="document.documentElement.style.setProperty('--brand','#7c3aed')">Royal Purple</button>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'CSS-এ `--bs-primary` বদলানোর সাথে কেন `--bs-primary-rgb` ভ্যারিয়েবলও বদলানো উচিত?',
        questionEn: 'Why should you update `--bs-primary-rgb` whenever you override `--bs-primary`?',
        explanationBn:
          'Bootstrap-এর অপাটিসিটি ইউটিলিটি ও ফোকাস শ্যাডো `rgba(var(--bs-primary-rgb), ...)` ব্যবহার করে রঙ তৈরি করে।',
        explanationEn:
          'Bootstrap uses `--bs-primary-rgb` inside `rgba()` for focus rings, subtle backgrounds, and opacity helpers.',
        options: [
          { textBn: 'অপাটিসিটি ও ফোকাস রিং ঠিক রাখার জন্য', textEn: 'So opacity utilities and focus rings match', isCorrect: true },
          { textBn: 'নাহলে ছবি লোড হবে না', textEn: 'Otherwise images fail to load', isCorrect: false },
          { textBn: 'শুধু Safari ব্রাউজারের জন্য', textEn: 'Only required for Safari', isCorrect: false },
          { textBn: 'JavaScript অ্যানিমেশন বন্ধ করতে', textEn: 'To disable JS animations', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Bootstrap Icons দেখানোর জন্য আইকন ক্লাসের প্রিফিক্স কী হয়?',
        questionEn: 'What CSS prefix do official Bootstrap Icons classes start with?',
        explanationBn:
          'Bootstrap Icons ব্যবহার করার জন্য `<i class="bi bi-heart"></i>` এভাবে `bi` প্রিফিক্স ব্যবহার করা হয়।',
        explanationEn:
          'Bootstrap Icons use the `bi` prefix, such as `<i class="bi bi-check-circle"></i>`.',
        options: [
          { textBn: 'fa-', textEn: 'fa-', isCorrect: false },
          { textBn: 'bs-icon-', textEn: 'bs-icon-', isCorrect: false },
          { textBn: 'bi bi-*', textEn: 'bi bi-*', isCorrect: true },
          { textBn: 'icon-*', textEn: 'icon-*', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'best-practices',
    groupKey: 'bs-grid-project',
    sortOrder: 24,
    titleBn: 'Bootstrap 5 অ্যাক্সেসিবিলিটি ও সেরা অভ্যাস',
    titleEn: 'Bootstrap 5 Best Practices',
    contentBn: `শুধু ক্লাস বসিয়ে দ্রুত ডিজাইন বানানোই শেষ কথা নয় — প্রোডাকশন ওয়েবসাইট দ্রুতগতির, ক্লিন এবং সব ধরনের ইউজারের (যেমন কিবোর্ড ও স্ক্রিন রিডার) জন্য ব্যবহারযোগ্য হতে হবে।

## ৫টি প্রোডাকশন সেরা অভ্যাস

| অভ্যাস | কেন জরুরি |
|---|---|
| নিজস্ব \`!important\` এড়িয়ে চলা | Bootstrap-এর রেসপন্সিভ ইউটিলিটি ওভাররাইড যেন ভেঙে না যায় |
| আইকন বাটনে \`aria-label\` দেওয়া | শুধু আইকন-যুক্ত বাটন স্ক্রিন রিডারে খালি শোনাবে না |
| অপ্রয়োজনীয় নেস্টেড \`div\` কমানো | একই \`div\`-এ \`p-3 border rounded\` একসাথে লেখা |
| \`visually-hidden\` ব্যবহার | স্পিনার বা কলাপ্স বাটনে অদৃশ্য বর্ণনা যোগ করা |
| PurgeCSS / Tree-shaking (বড় সাইটে) | অপ্রয়োজনীয় কম্পোনেন্ট CSS বাদ দিয়ে বান্ডেল ছোট রাখা |

\`\`\`text
<!-- ❌ ভুল: স্ক্রিন রিডার বুঝতে পারবে না বাটনটি কী করে -->
<button class="btn btn-outline-danger"><i class="bi bi-trash"></i></button>

<!-- ✅ সঠিক: পরিষ্কার aria-label ও focusable structure -->
<button type="button" class="btn btn-outline-danger" aria-label="আইটেমটি মুছো">
  <i class="bi bi-trash" aria-hidden="true"></i>
</button>
\`\`\`

[[tip]]
প্রোডাকশনে সব বাটনেই স্পষ্ট \`type="button"\` বা \`type="submit"\` লেখার অভ্যাস করো — তা না হলে ফর্মের ভেতরে থাকা সাধারণ ড্রপডাউন বা ক্লোজ বাটন ভুলে ফর্ম সাবমিট করে ফেলবে!
[[/tip]]

## TryIt: অ্যাক্সেসিবল বনাম ভুল আইকন বাটন

ক্লিক ও ফোকাস টেস্ট করে পার্থক্যটা দেখে নাও:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .row { display: flex; gap: 12px; align-items: center; }
  .btn { padding: 8px 14px; border-radius: 6px; border: 1px solid #dc3545; background: #fff; color: #dc3545; font-weight: 600; cursor: pointer; }
  .btn:focus-visible { outline: 3px solid rgba(220,53,69,.35); }
  .note { margin-top: 10px; font-size: 13px; color: #198754; font-weight: 600; }
</style>

<div class="row">
  <button type="button" class="btn" aria-label="পোস্ট মুছো" onclick="document.getElementById('out').textContent='aria-label দ্বারা বাটনটি স্পষ্টভাবে শনাক্ত হয়েছে!'">
    🗑 মুছো
  </button>
</div>
<div class="note" id="out">Tab চাপলে পরিষ্কার ফোকাস আউটলাইন দেখা যাবে।</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Shipping fast with Bootstrap is great—shipping fast, lightweight, and accessible sites is even better. A few clean habits keep your codebase easy to maintain and welcoming to keyboard and screen-reader users.

## Five Production Habits

| Practice | Why It Matters |
|---|---|
| Avoid custom \`!important\` overrides | Lets responsive Bootstrap utilities behave predictably |
| Add \`aria-label\` to icon-only buttons | Screen readers need text for icon buttons |
| Combine utility classes instead of extra wrappers | Cleaner DOM (\`p-3 border rounded\` on one element) |
| Specify explicit \`type="button"\` | Prevents accidental form submissions on modal/toggle buttons |
| Import only needed Sass modules in big apps | Cuts CSS payload dramatically |

\`\`\`text
<!-- ❌ Avoid: invisible meaning to screen readers -->
<button class="btn btn-outline-danger"><i class="bi bi-trash"></i></button>

<!-- ✅ Clean: clear label + hidden decorative icon -->
<button type="button" class="btn btn-outline-danger" aria-label="Delete item">
  <i class="bi bi-trash" aria-hidden="true"></i>
</button>
\`\`\`

[[tip]]
Always write \`type="button"\` on interactive UI buttons inside forms—otherwise clicking a dropdown or cancel button triggers an unwanted \`submit\` event.
[[/tip]]

## TryIt: Accessible Focus & Button Semantics

Click or Tab onto the button below to test keyboard focus visibility:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .btn { padding: 8px 14px; border-radius: 6px; border: 1px solid #dc3545; background: #fff; color: #dc3545; font-weight: 600; cursor: pointer; }
  .btn:focus-visible { outline: 3px solid rgba(220,53,69,.35); }
  .note { margin-top: 10px; font-size: 13px; color: #198754; font-weight: 600; }
</style>

<button type="button" class="btn" aria-label="Delete post" onclick="document.getElementById('out').textContent='Accessible icon button activated cleanly!'">
  🗑 Delete
</button>
<div class="note" id="out">Press Tab to inspect the crisp focus ring.</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো বাটনে লেখা না থেকে শুধু একটি আইকন থাকলে স্ক্রিন রিডার ইউজারদের জন্য কোন অ্যাট্রিবিউট দেওয়া জরুরি?',
        questionEn: 'Which attribute should you include on an icon-only `<button>` for screen reader accessibility?',
        explanationBn:
          '`aria-label="..."` দিলে দৃষ্টিপ্রতিবন্ধী ইউজারের স্ক্রিন রিডার বাটনের সঠিক কাজটি পড়ে শোনাতে পারে।',
        explanationEn:
          '`aria-label` provides an accessible name when no visible text exists inside the button.',
        options: [
          { textBn: 'aria-label', textEn: 'aria-label', isCorrect: true },
          { textBn: 'placeholder', textEn: 'placeholder', isCorrect: false },
          { textBn: 'alt', textEn: 'alt', isCorrect: false },
          { textBn: 'data-bs-name', textEn: 'data-bs-name', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফর্মের ভেতরে থাকা সাধারণ কোনো টগল বা বাতিল বাটনে ক্লিক করলে যেন অজান্তে ফর্ম সাবমিট না হয়, সেজন্য কী লিখতে হয়?',
        questionEn: 'How do you prevent a `<button>` inside a `<form>` from accidentally submitting the form?',
        explanationBn:
          'HTML `<button>`-এর ডিফল্ট টাইপ হলো `submit`, তাই অ-সাবমিট বাটনে স্পষ্টভাবে `type="button"` লিখতে হয়।',
        explanationEn:
          'HTML buttons default to `type="submit"`, so always set `type="button"` on non-submit controls.',
        options: [
          { textBn: 'type="button"', textEn: 'type="button"', isCorrect: true },
          { textBn: 'role="cancel"', textEn: 'role="cancel"', isCorrect: false },
          { textBn: 'novalidate', textEn: 'novalidate', isCorrect: false },
          { textBn: 'class="no-submit"', textEn: 'class="no-submit"', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'portfolio-dashboard-project',
    groupKey: 'bs-grid-project',
    sortOrder: 25,
    titleBn: 'ক্যাপস্টোন: রেসপন্সিভ ড্যাশবোর্ড ও পোর্টফোলিও',
    titleEn: 'Capstone: Responsive SaaS Dashboard',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুরো ২৫ চ্যাপ্টারে যা শিখেছ — **Navbar**, **12-Column Grid**, **KPI Cards**, **Progress Bars**, **Badges** এবং **Table** — এবার সবকিছু একসাথে জুড়ে একটি পরিপূর্ণ **SaaS Analytics & Portfolio Dashboard** তৈরি করো!

## প্রজেক্টের মূল আর্কিটেকচার (Bootstrap 5)

\`\`\`text
<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">DevDash</a>
    <span class="badge text-bg-success rounded-pill">Live</span>
  </div>
</nav>

<main class="container py-4">
  <!-- KPI Cards Row -->
  <div class="row row-cols-1 row-cols-md-3 g-3 mb-4">
    <div class="col"><div class="card h-100 shadow-sm"><div class="card-body">...</div></div></div>
    <div class="col"><div class="card h-100 shadow-sm"><div class="card-body">...</div></div></div>
    <div class="col"><div class="card h-100 shadow-sm"><div class="card-body">...</div></div></div>
  </div>

  <!-- Table + Quick Action Split (8 + 4) -->
  <div class="row g-4">
    <div class="col-lg-8">...</div>
    <div class="col-lg-4">...</div>
  </div>
</main>
\`\`\`

## TryIt: পূর্ণাঙ্গ ড্যাশবোর্ড প্রিভিউ

নিচের লাইভ ড্যাশবোর্ডে ফিল্টার বাটনে ক্লিক করে স্ট্যাটাস অনুযায়ী প্রজেক্ট তালিকা ফিল্টার করে দেখো:

\`\`\`html
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; }
  .nav { background: #111827; color: #fff; padding: 12px 18px; display: flex; justify-content: space-between; align-items: center; }
  .brand { font-weight: 800; color: #22c55e; }
  .wrap { max-width: 780px; margin: 16px auto; padding: 0 14px; }
  .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 16px; }
  .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; }
  .num { font-size: 22px; font-weight: 800; margin-top: 4px; }
  .filters { display: flex; gap: 6px; margin-bottom: 10px; }
  .fbtn { padding: 5px 10px; border-radius: 6px; border: 1px solid #cbd5e1; background: #fff; cursor: pointer; font-size: 12px; font-weight: 600; }
  .fbtn.active { background: #0d6efd; color: #fff; border-color: #0d6efd; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid #e2e8f0; }
  .pill { padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
  .done { background: #d1e7dd; color: #0a3622; }
  .wip { background: #fff3cd; color: #664d03; }
</style>

<nav class="nav">
  <span class="brand">DevDash • Bootstrap 5</span>
  <span style="font-size:12px;background:#198754;padding:3px 9px;border-radius:999px">Pro</span>
</nav>

<div class="wrap">
  <div class="kpis">
    <div class="card"><small>মোট প্রজেক্ট</small><div class="num">১২</div></div>
    <div class="card"><small>সম্পন্ন</small><div class="num" style="color:#198754">৯</div></div>
    <div class="card"><small>অগ্রগতি</small><div class="num" style="color:#0d6efd">৭৫%</div></div>
  </div>

  <div class="card">
    <div class="filters">
      <button class="fbtn active" onclick="filterRows('all',this)">সব</button>
      <button class="fbtn" onclick="filterRows('done',this)">সম্পন্ন</button>
      <button class="fbtn" onclick="filterRows('wip',this)">চলমান</button>
    </div>
    <table>
      <thead><tr><th>প্রজেক্ট</th><th>স্ট্যাক</th><th>অবস্থা</th></tr></thead>
      <tbody id="tb">
        <tr data-st="done"><td>পোর্টফোলিও সাইট</td><td>Bootstrap 5 Grid</td><td><span class="pill done">সম্পন্ন</span></td></tr>
        <tr data-st="wip"><td>ই-কমার্স চেকআউট</td><td>Forms & Validation</td><td><span class="pill wip">চলমান</span></td></tr>
        <tr data-st="done"><td>অ্যাডমিন প্যানেল</td><td>Cards & Tables</td><td><span class="pill done">সম্পন্ন</span></td></tr>
      </tbody>
    </table>
  </div>
</div>

<script>
  function filterRows(st, btn){
    document.querySelectorAll('.fbtn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#tb tr').forEach(r=>{
      r.style.display = (st === 'all' || r.dataset.st === st) ? '' : 'none';
    });
  }
</script>
\`\`\`

[[solution]]
সম্পূর্ণ Bootstrap 5 CDN কোড কাঠামোতে:
1. রেসপন্সিভ \`navbar-expand-lg\` হেডার
2. \`row-cols-1 row-cols-md-3 g-3\` দিয়ে ৩টি সমান-উচ্চতার KPI কার্ড (\`h-100\`)
3. \`table-responsive\` + \`table-hover\` টেবিল ও ডানপাশে \`col-lg-4\` কুইক অ্যাকশন ফর্ম
[[/solution]]

## চূড়ান্ত যাচাই কুইজ

[[quiz]]`,
    contentEn: `Time to bring everything together—**Navbar**, **12-Column Grid**, **Equal-Height Cards**, **Badges**, and **Tables**—into a responsive **SaaS Analytics & Portfolio Dashboard** capstone.

## Bootstrap 5 Capstone Blueprint

\`\`\`text
<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">DevDash</a>
    <span class="badge text-bg-success rounded-pill">Live</span>
  </div>
</nav>

<main class="container py-4">
  <div class="row row-cols-1 row-cols-md-3 g-3 mb-4">
    <div class="col"><div class="card h-100 shadow-sm"><div class="card-body">...</div></div></div>
    <div class="col"><div class="card h-100 shadow-sm"><div class="card-body">...</div></div></div>
    <div class="col"><div class="card h-100 shadow-sm"><div class="card-body">...</div></div></div>
  </div>

  <div class="row g-4">
    <div class="col-lg-8">...</div>
    <div class="col-lg-4">...</div>
  </div>
</main>
\`\`\`

## TryIt: Interactive Dashboard Preview

Click the status filter buttons below to filter project rows dynamically:

\`\`\`html
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; }
  .nav { background: #111827; color: #fff; padding: 12px 18px; display: flex; justify-content: space-between; align-items: center; }
  .brand { font-weight: 800; color: #22c55e; }
  .wrap { max-width: 780px; margin: 16px auto; padding: 0 14px; }
  .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 16px; }
  .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; }
  .num { font-size: 22px; font-weight: 800; margin-top: 4px; }
  .filters { display: flex; gap: 6px; margin-bottom: 10px; }
  .fbtn { padding: 5px 10px; border-radius: 6px; border: 1px solid #cbd5e1; background: #fff; cursor: pointer; font-size: 12px; font-weight: 600; }
  .fbtn.active { background: #0d6efd; color: #fff; border-color: #0d6efd; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid #e2e8f0; }
  .pill { padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
  .done { background: #d1e7dd; color: #0a3622; }
  .wip { background: #fff3cd; color: #664d03; }
</style>

<nav class="nav">
  <span class="brand">DevDash • Bootstrap 5</span>
  <span style="font-size:12px;background:#198754;padding:3px 9px;border-radius:999px">Pro</span>
</nav>

<div class="wrap">
  <div class="kpis">
    <div class="card"><small>Projects</small><div class="num">12</div></div>
    <div class="card"><small>Shipped</small><div class="num" style="color:#198754">9</div></div>
    <div class="card"><small>Completion</small><div class="num" style="color:#0d6efd">75%</div></div>
  </div>

  <div class="card">
    <div class="filters">
      <button class="fbtn active" onclick="filterRows('all',this)">All</button>
      <button class="fbtn" onclick="filterRows('done',this)">Done</button>
      <button class="fbtn" onclick="filterRows('wip',this)">In Progress</button>
    </div>
    <table>
      <thead><tr><th>Project</th><th>Focus</th><th>Status</th></tr></thead>
      <tbody id="tb">
        <tr data-st="done"><td>Portfolio Hub</td><td>Bootstrap 5 Grid</td><td><span class="pill done">Done</span></td></tr>
        <tr data-st="wip"><td>Checkout Flow</td><td>Forms & Validation</td><td><span class="pill wip">In Progress</span></td></tr>
        <tr data-st="done"><td>Admin Panel</td><td>Cards & Tables</td><td><span class="pill done">Done</span></td></tr>
      </tbody>
    </table>
  </div>
</div>

<script>
  function filterRows(st, btn){
    document.querySelectorAll('.fbtn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#tb tr').forEach(r=>{
      r.style.display = (st === 'all' || r.dataset.st === st) ? '' : 'none';
    });
  }
</script>
\`\`\`

[[solution]]
Key Bootstrap 5 pieces powering this layout:
1. Responsive \`navbar-expand-lg\` with \`data-bs-theme="dark"\`
2. Equal-height KPI cards using \`row-cols-1 row-cols-md-3 g-3\` and \`h-100\`
3. Clean \`col-lg-8\` data table inside \`table-responsive\` paired with a \`col-lg-4\` quick-action sidebar
[[/solution]]

## Final Capstone Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ড্যাশবোর্ডের মেইন টেবিল সেকশন (`col-lg-8`) আর সাইডবার (`col-lg-4`) ল্যাপটপে পাশাপাশি বসাতে কোন প্যারেন্ট ক্লাস লাগে?',
        questionEn: 'Which parent wrapper class must wrap `col-lg-8` and `col-lg-4` to arrange them side by side?',
        explanationBn:
          'কলাম ক্লাসগুলো কেবল একটি `.row` কন্টেইনারের ভেতরে থাকলেই সঠিকভাবে পাশাপাশি গ্রিড হিসেবে বসে।',
        explanationEn:
          'Bootstrap grid columns must live directly inside a `.row` container.',
        options: [
          { textBn: '.row', textEn: '.row', isCorrect: true },
          { textBn: '.card-group', textEn: '.card-group', isCorrect: false },
          { textBn: '.nav-tabs', textEn: '.nav-tabs', isCorrect: false },
          { textBn: '.btn-group', textEn: '.btn-group', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মোবাইলে ১ কলাম এবং মিডিয়াম স্ক্রিন থেকে ৩ কলাম কার্ড গ্রিড একবারে প্যারেন্ট রো থেকে সেট করতে কোন দুটি ক্লাস ব্যবহার হয়?',
        questionEn: 'Which row-level classes create a 1-column mobile grid that switches to 3 equal columns at `md`?',
        explanationBn:
          '`.row-cols-1 .row-cols-md-3` প্যারেন্ট `.row`-তে দিলে সব `.col` সন্তান স্বয়ংক্রিয়ভাবে সে অনুযায়ী সাজে।',
        explanationEn:
          '`.row-cols-1.row-cols-md-3` sets column counts cleanly at the `.row` level.',
        options: [
          { textBn: '.row-cols-1 .row-cols-md-3', textEn: '.row-cols-1 .row-cols-md-3', isCorrect: true },
          { textBn: '.cols-sm-1 .cols-md-3', textEn: '.cols-sm-1 .cols-md-3', isCorrect: false },
          { textBn: '.grid-1 .grid-3', textEn: '.grid-1 .grid-3', isCorrect: false },
          { textBn: '.col-auto-3', textEn: '.col-auto-3', isCorrect: false },
        ],
      },
    ],
  },
]
