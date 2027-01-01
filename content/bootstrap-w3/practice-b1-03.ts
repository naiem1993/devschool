import type { BootstrapPracticeDef } from './types'

export const BOOTSTRAP_PRACTICE_B1_03: Record<string, BootstrapPracticeDef> = {
  'get-started': {
    shortTitleBn: 'গেট স্টার্টেড',
    shortTitleEn: 'Get Started',
    exercise: {
      promptBn:
        'একটি Bootstrap 5 CDN স্টার্টার কার্ডে হেডার ব্যাজ সবুজ করো এবং স্টার্টার বাটনটি সক্রিয় করো।',
      promptEn:
        'Update the Bootstrap 5 starter banner so the badge uses green success styling and the CTA works.',
      bsExample: `<div class="container p-4">
  <span class="badge text-bg-success">Ready</span>
  <h2 class="mt-2">Bootstrap 5 Starter</h2>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .card { padding: 16px; border: 1px solid #dee2e6; border-radius: 8px; }
  .badge { padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #6c757d; color: #fff; }
</style>
<div class="card">
  <span class="badge">Pending</span>
  <h3>Bootstrap 5 Starter</h3>
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .card { padding: 16px; border: 1px solid #a3cfbb; border-radius: 8px; background: #f8fffb; }
  .badge { padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #198754; color: #fff; }
</style>
<div class="card">
  <span class="badge">Ready (v5.3)</span>
  <h3>Bootstrap 5 Starter</h3>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap 5 স্টার্টার ফাইলে `bootstrap.bundle.min.js` কোথায় বসানো হয়?',
          questionEn: 'Where should `bootstrap.bundle.min.js` be placed in an HTML file?',
          explanationBn:
            '`</body>` ট্যাগের ঠিক আগে স্ক্রিপ্ট বসালে DOM তৈরি হওয়ার পর দ্রুত JS লোড হয়।',
          explanationEn:
            'Place the JS bundle right before `</body>` so page HTML renders first without blocking.',
          options: [
            { textBn: '</body>-এর ঠিক আগে', textEn: 'Right before </body>', isCorrect: true },
            { textBn: '<title> ট্যাগের ভেতরে', textEn: 'Inside <title>', isCorrect: false },
            { textBn: '<style> ট্যাগের ভেতরে', textEn: 'Inside <style>', isCorrect: false },
            { textBn: '<footer>-এর পরে </html>-এর বাইরে', textEn: 'Outside </html>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ওয়েলকাম ব্যানার বানাও যাতে স্ট্যাটাস ব্যাজ, একটি টাইটেল ও বাটন থাকবে।',
      briefEn:
        'Build a clean welcome starter banner with a status pill, heading, and interactive action button.',
      tasksBn: [
        'ব্যানারের চারপাশে হালকা বর্ডার ও গোল কোণা দাও।',
        'একটি সবুজ স্ট্যাটাস ব্যাজ রাখো।',
        'বাটনে ক্লিক করলে টেক্সট বদলে "Connected" দেখাও।',
      ],
      tasksEn: [
        'Style the wrapper with subtle border and rounded corners.',
        'Include a green status badge pill.',
        'Make clicking the button update its text to "Connected".',
      ],
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .box { padding: 16px; border: 1px solid #dee2e6; border-radius: 8px; }
</style>
<div class="box">
  <h3>My First Page</h3>
  <button>Check Setup</button>
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .box { padding: 18px; border: 1px solid #dee2e6; border-radius: 10px; }
  .pill { display: inline-block; background: #198754; color: #fff; font-size: 12px; padding: 3px 10px; border-radius: 999px; font-weight: 700; }
  .btn { margin-top: 8px; padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>
<div class="box">
  <span class="pill">Bootstrap 5.3</span>
  <h3 style="margin:10px 0">My First Page</h3>
  <button class="btn" onclick="this.textContent='Connected!'">Check Setup</button>
</div>`,
      hintBn: 'বাটনে onclick দিয়ে this.textContent পরিবর্তন করতে পারো।',
      hintEn: 'Use an inline onclick handler updating `this.textContent`.',
    },
  },
  containers: {
    shortTitleBn: 'কন্টেইনার',
    shortTitleEn: 'Containers',
    exercise: {
      promptBn:
        'ওপরের বক্সটিকে `.container` (fixed max-width + মাঝখানে) আর নিচের বক্সটিকে `.container-fluid` (১০০% চওড়া) হিসেবে সাজাও।',
      promptEn:
        'Center the top banner like `.container` and stretch the bottom banner across 100% width like `.container-fluid`.',
      bsExample: `<div class="container bg-primary text-white p-3 mb-3">Fixed</div>
<div class="container-fluid bg-dark text-white p-3">Fluid</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 12px; font-family: system-ui, sans-serif; background: #e2e8f0; }
  .top { background: #0d6efd; color: #fff; padding: 14px; margin-bottom: 10px; }
  .bottom { max-width: 300px; background: #212529; color: #fff; padding: 14px; }
</style>
<div class="top">.container</div>
<div class="bottom">.container-fluid</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 12px; font-family: system-ui, sans-serif; background: #e2e8f0; }
  .top { max-width: 460px; margin: 0 auto 10px; background: #0d6efd; color: #fff; padding: 14px; border-radius: 6px; }
  .bottom { width: 100%; box-sizing: border-box; background: #212529; color: #fff; padding: 14px; border-radius: 6px; }
</style>
<div class="top">.container (Centered Max Width)</div>
<div class="bottom">.container-fluid (100% Full Width)</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ব্লগ পোস্টের কনটেন্ট স্ক্রিনের মাঝখানে সীমিত প্রস্থে রাখতে কোন ক্লাসটি সবচেয়ে উপযোগী?',
          questionEn: 'Which container keeps blog text centered within comfortable reading widths?',
          explanationBn:
            '`.container` প্রতিটি ব্রেকপয়েন্টে নির্দিষ্ট `max-width` ধরে রেখে কনটেন্টকে মাঝখানে রাখে।',
          explanationEn:
            '`.container` centers content with clean responsive max-widths.',
          options: [
            { textBn: '.container', textEn: '.container', isCorrect: true },
            { textBn: '.container-fluid', textEn: '.container-fluid', isCorrect: false },
            { textBn: '.row-fluid', textEn: '.row-fluid', isCorrect: false },
            { textBn: '.w-100', textEn: '.w-100', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি হেডার ব্যান্ড (.container-fluid স্টাইল) এবং তার নিচে একটি মাঝখানের আর্টিকেল বক্স (.container স্টাইল) তৈরি করো।',
      briefEn:
        'Create a full-bleed top banner followed by a centered `.container`-style content section.',
      tasksBn: [
        'উপরের হেডার ১০০% প্রস্থ রাখো।',
        'মূল আর্টিকেল বক্স `max-width: 520px` ও `margin: auto` দিয়ে মাঝখানে আনো।',
      ],
      tasksEn: [
        'Make the header bar span 100% width.',
        'Center the article card below with a bounded `max-width`.',
      ],
      starterHtml: `<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .head { background: #198754; color: #fff; padding: 14px; }
  .body { background: #f8f9fa; padding: 16px; }
</style>
<div class="head">Full Header</div>
<div class="body">Article Body</div>`,
      solutionHtml: `<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #f1f5f9; }
  .head { width: 100%; box-sizing: border-box; background: #198754; color: #fff; padding: 14px 20px; font-weight: 700; }
  .body { max-width: 520px; margin: 16px auto; background: #fff; padding: 18px; border-radius: 8px; border: 1px solid #dee2e6; }
</style>
<div class="head">Full-Bleed .container-fluid Header</div>
<div class="body">Centered .container Article Box</div>`,
      hintBn: 'সেন্টার্ড বক্সে `max-width` ও `margin: 16px auto` ব্যবহার করো।',
      hintEn: 'Apply `max-width` and `margin: 16px auto` on the content wrapper.',
    },
  },
  'grid-basic': {
    shortTitleBn: 'গ্রিড বেসিক',
    shortTitleEn: 'Grid Basic',
    exercise: {
      promptBn:
        'একটি ১২-কলাম রো-কে বাম সাইডবার (৩ কলাম) এবং ডান মেইন এরিয়ায় (৯ কলাম) ভাগ করো।',
      promptEn:
        'Split a 12-column row into a 3-column sidebar and a 9-column main workspace.',
      bsExample: `<div class="row g-3">
  <div class="col-3">Sidebar</div>
  <div class="col-9">Main Content</div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  .row { display: grid; grid-template-columns: repeat(12, 1fr); gap: 8px; }
  .box { padding: 12px; background: #0d6efd; color: #fff; border-radius: 6px; grid-column: span 6; text-align: center; }
</style>
<div class="row">
  <div class="box">Sidebar</div>
  <div class="box">Main Content</div>
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  .row { display: grid; grid-template-columns: repeat(12, 1fr); gap: 8px; }
  .side { grid-column: span 3; padding: 12px; background: #198754; color: #fff; border-radius: 6px; text-align: center; font-weight: 700; }
  .main { grid-column: span 9; padding: 12px; background: #0d6efd; color: #fff; border-radius: 6px; text-align: center; font-weight: 700; }
</style>
<div class="row">
  <div class="side">.col-3</div>
  <div class="main">.col-9</div>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`.col-4`, `.col-4`, এবং `.col-6` এক রো-তে রাখলে শেষ `.col-6` কোথায় যাবে?',
          questionEn: 'If a single `.row` has `.col-4`, `.col-4`, and `.col-6`, where does the `.col-6` go?',
          explanationBn:
            '৪ + ৪ + ৬ = ১৪ (যা ১২-এর বেশি), তাই তৃতীয় কলামটি স্বয়ংক্রিয়ভাবে নিচের নতুন লাইনে নেমে যাবে।',
          explanationEn:
            '4 + 4 + 6 exceeds 12 columns, so the third column wraps neatly onto a new line.',
          options: [
            { textBn: 'নিচের নতুন লাইনে নেমে যাবে', textEn: 'Wraps onto a new line below', isCorrect: true },
            { textBn: 'পেজ থেকে ডिलीট হয়ে যাবে', textEn: 'Gets deleted by CSS', isCorrect: false },
            { textBn: 'কোনো পরিবর্তন হবে না', textEn: 'Squeezes onto the same line', isCorrect: false },
            { textBn: 'অর্ধেক কেটে যাবে', textEn: 'Gets clipped off-screen', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '৩টি সমান কলাম (প্রতিটি ৪/১২) দিয়ে একটি ফিচার সারি তৈরি করো।',
      briefEn:
        'Build a balanced 3-column feature row where each card spans 4 of 12 tracks.',
      tasksBn: [
        '১২-কলাম গ্রিড ব্যবহার করো।',
        'প্রতিটি বক্সে `grid-column: span 4` দাও।',
      ],
      tasksEn: [
        'Use a 12-column row layout.',
        'Span 4 columns per feature box (`4 + 4 + 4 = 12`).',
      ],
      starterHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  .row { display: grid; grid-template-columns: repeat(12, 1fr); gap: 8px; }
  .item { padding: 12px; background: #e9ecef; border-radius: 6px; text-align: center; }
</style>
<div class="row">
  <div class="item">Fast</div>
  <div class="item">Clean</div>
  <div class="item">Mobile</div>
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  .row { display: grid; grid-template-columns: repeat(12, 1fr); gap: 10px; }
  .item { grid-column: span 4; padding: 14px; background: #0d6efd; color: #fff; border-radius: 6px; text-align: center; font-weight: 700; }
</style>
<div class="row">
  <div class="item">Fast (.col-4)</div>
  <div class="item">Clean (.col-4)</div>
  <div class="item">Mobile (.col-4)</div>
</div>`,
      hintBn: 'প্রতিটি `.item`-এ `grid-column: span 4;` যোগ করো।',
      hintEn: 'Set `grid-column: span 4;` on each item.',
    },
  },
  typography: {
    shortTitleBn: 'টাইপোগ্রাফি',
    shortTitleEn: 'Typography',
    exercise: {
      promptBn:
        'একটি হিরো হেডিংয়ে বড় `.display-5` স্টাইল এবং নিচের অনুচ্ছেদে `.lead` ক্লাস স্টাইল দাও।',
      promptEn:
        'Style the title with oversized light `.display-5` typography and the subtitle as a `.lead` paragraph.',
      bsExample: `<h1 class="display-5">Bootstrap Typography</h1>
<p class="lead text-body-secondary">Clean scale out of the box.</p>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
</style>
<h1>Bootstrap Typography</h1>
<p>Readable web typography with zero extra setup.</p>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .display-5 { font-size: 2.2rem; font-weight: 300; margin: 0 0 8px; }
  .lead { font-size: 1.15rem; font-weight: 300; color: #6c757d; margin: 0; }
</style>
<h1 class="display-5">Bootstrap Typography</h1>
<p class="lead">Readable web typography with zero extra setup.</p>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ভূমিকা বা ইন্ট্রো অনুচ্ছেদকে একটু বড় ও পাতলা করে ফুটিয়ে তুলতে কোন ক্লাস ব্যবহার করা হয়?',
          questionEn: 'Which class highlights an introductory paragraph with larger font size and lighter weight?',
          explanationBn:
            '`.lead` ক্লাসটি প্যারাগ্রাফকে আলাদাভাবে চোখে পড়ার মতো করে সাজায়।',
          explanationEn:
            'The `.lead` class scales up paragraph size and softens weight cleanly.',
          options: [
            { textBn: '.lead', textEn: '.lead', isCorrect: true },
            { textBn: '.intro', textEn: '.intro', isCorrect: false },
            { textBn: '.subtext', textEn: '.subtext', isCorrect: false },
            { textBn: '.p-lg', textEn: '.p-lg', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মিনি আর্টিকেল হেডার তৈরি করো যেখানে `.display-6` শিরোনাম, `<mark>` হাইলাইট এবং একটি `blockquote` থাকবে।',
      briefEn:
        'Build an editorial article intro featuring a display heading, highlighted `<mark>` text, and a styled blockquote.',
      tasksBn: [
        'বড় ফন্টে শিরোনাম লেখো।',
        'একটি শব্দ `<mark>` ট্যাগে হাইলাইট করো।',
        'বাম পাশে নীল বর্ডার দিয়ে উদ্ধৃতি বক্স সাজাও।',
      ],
      tasksEn: [
        'Use oversized display sizing for the heading.',
        'Highlight a key phrase with `<mark>`.',
        'Add a left-bordered blockquote below.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<h2>Design Notes</h2>
<p>Good hierarchy guides users.</p>
<blockquote>Keep copy scannable.</blockquote>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; color: #212529; }
  h2 { font-size: 1.9rem; font-weight: 300; margin: 0 0 8px; }
  p { font-size: 1.1rem; color: #495057; }
  mark { background: #fff3cd; padding: 2px 6px; border-radius: 4px; }
  blockquote { margin: 12px 0 0; padding: 10px 14px; border-left: 4px solid #0d6efd; background: #f8f9fa; font-style: italic; }
</style>
<h2>Design Notes</h2>
<p>Good hierarchy <mark>guides readers</mark> naturally.</p>
<blockquote>"Keep paragraphs short and scannable."</blockquote>`,
      hintBn: 'blockquote-এ `border-left: 4px solid #0d6efd` যোগ করো।',
      hintEn: 'Style `blockquote` with a 4px solid blue left border.',
    },
  },
  colors: {
    shortTitleBn: 'কালার',
    shortTitleEn: 'Colors',
    exercise: {
      promptBn:
        'স্ট্যাটাস কার্ডগুলোতে semantic `.text-bg-*` স্টাইল প্রয়োগ করো যাতে লেখা স্পষ্ট পড়া যায়।',
      promptEn:
        'Apply semantic theme colors with readable contrast across the status chips.',
      bsExample: `<span class="badge text-bg-success">Paid</span>
<span class="badge text-bg-warning">Pending</span>
<span class="badge text-bg-danger">Failed</span>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; display: flex; gap: 8px; }
  .chip { padding: 6px 12px; border-radius: 6px; background: #e9ecef; font-weight: 700; font-size: 13px; }
</style>
<div class="chip">Paid</div>
<div class="chip">Pending</div>
<div class="chip">Failed</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; display: flex; gap: 8px; }
  .chip { padding: 6px 12px; border-radius: 6px; font-weight: 700; font-size: 13px; }
  .ok { background: #198754; color: #fff; }
  .warn { background: #ffc107; color: #000; }
  .err { background: #dc3545; color: #fff; }
</style>
<div class="chip ok">Paid</div>
<div class="chip warn">Pending</div>
<div class="chip err">Failed</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap-এ হলুদ `warning` ব্যাকগ্রাউন্ডের ওপর লেখা যেন স্পষ্ট দেখা যায় সেজন্য `.text-bg-warning` টেক্সটের রঙ কী দেয়?',
          questionEn: 'What text color does `.text-bg-warning` pair with its bright yellow background for accessibility?',
          explanationBn:
            'হলুদের ওপর সাদা লেখা পড়া কঠিন, তাই `.text-bg-warning` স্বয়ংক্রিয়ভাবে গাঢ় কালো টেক্সট ব্যবহার করে।',
          explanationEn:
            'Because white on yellow fails contrast checks, `.text-bg-warning` automatically picks dark text.',
          options: [
            { textBn: 'কালো / গাঢ় রঙ', textEn: 'Dark/black text', isCorrect: true },
            { textBn: 'হালকা হলুদ', textEn: 'Light yellow text', isCorrect: false },
            { textBn: 'সাদা রঙ', textEn: 'White text', isCorrect: false },
            { textBn: 'স্বচ্ছ (transparent)', textEn: 'Transparent', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ৩-স্তরের ইনভয়েস স্ট্যাটাস ড্যাশবোর্ড স্ট্রিপ বানাও যেখানে subtle ব্যাকগ্রাউন্ড ও emphasis টেক্সট রঙ থাকবে।',
      briefEn:
        'Create three subtle tinted status banners using Bootstrap 5.3 subtle background and emphasis text pairs.',
      tasksBn: [
        'Primary, Success ও Danger subtle ব্যাকগ্রাউন্ড রঙ ব্যবহার করো।',
        'প্রতিটির সাথে ম্যাচিং গাঢ় টেক্সট ও হালকা বর্ডার দাও।',
      ],
      tasksEn: [
        'Create Primary, Success, and Danger tinted banners.',
        'Pair subtle fills with matching dark emphasis text.',
      ],
      starterHtml: `<style>body{margin:0;padding:14px;font-family:system-ui,sans-serif;display:grid;gap:8px}.b{padding:10px;border-radius:6px;background:#f8f9fa}</style>
<div class="b">Info update</div>
<div class="b">Deploy live</div>
<div class="b">Build error</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; display: grid; gap: 8px; }
  .b { padding: 10px 14px; border-radius: 6px; font-weight: 600; font-size: 13px; border: 1px solid; }
  .p { background: #cfe2ff; color: #052c65; border-color: #9ec5fe; }
  .s { background: #d1e7dd; color: #0a3622; border-color: #a3cfbb; }
  .d { background: #f8d7da; color: #58151c; border-color: #f1aeb5; }
</style>
<div class="b p">Info update (.bg-primary-subtle)</div>
<div class="b s">Deploy live (.bg-success-subtle)</div>
<div class="b d">Build error (.bg-danger-subtle)</div>`,
      hintBn: 'সফট প্যাস্টেল fill-এর ওপর গাঢ় রঙের টেক্সট ও হালকা matching border দাও।',
      hintEn: 'Use soft pastel fills paired with dark emphasis text colors.',
    },
  },
  tables: {
    shortTitleBn: 'টেবিল',
    shortTitleEn: 'Tables',
    exercise: {
      promptBn:
        'একটি প্লেইন HTML টেবিলে স্ট্রাইপ, হোভার ইফেক্ট এবং গাঢ় হেডার যোগ করো।',
      promptEn:
        'Upgrade this plain table with zebra stripes, row hover highlighting, and a dark header.',
      bsExample: `<div class="table-responsive">
  <table class="table table-striped table-hover">
    <thead class="table-dark">...</thead>
  </table>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 8px; text-align: left; }
</style>
<table>
  <thead><tr><th>Item</th><th>Qty</th></tr></thead>
  <tbody><tr><td>Notebook</td><td>3</td></tr><tr><td>Pen</td><td>12</td></tr></tbody>
</table>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  .wrap { overflow-x: auto; border: 1px solid #dee2e6; border-radius: 6px; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  thead { background: #212529; color: #fff; }
  th, td { padding: 9px 12px; text-align: left; border-bottom: 1px solid #dee2e6; }
  tbody tr:nth-child(odd) { background: #f8f9fa; }
  tbody tr:hover { background: #e9f2ff; }
</style>
<div class="wrap">
  <table>
    <thead><tr><th>Item</th><th>Qty</th></tr></thead>
    <tbody><tr><td>Notebook</td><td>3</td></tr><tr><td>Pen</td><td>12</td></tr></tbody>
  </table>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'টেবিলের কোনো সারিতে মাউস নিয়ে গেলে হাইলাইট দেখাতে কোন ক্লাস ব্যবহার করা হয়?',
          questionEn: 'Which class highlights table rows on mouse hover?',
          explanationBn:
            '`.table-hover` দিলে টেবিলের `<tbody>`-এর প্রতিটি সারিতে মাউস হোভার হাইলাইট চালু হয়।',
          explanationEn:
            '`.table-hover` enables subtle row shading when hovered.',
          options: [
            { textBn: '.table-active', textEn: '.table-active', isCorrect: false },
            { textBn: '.table-hover', textEn: '.table-hover', isCorrect: true },
            { textBn: '.table-select', textEn: '.table-select', isCorrect: false },
            { textBn: '.row-highlight', textEn: '.row-highlight', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি স্টুডেন্ট স্কোরবোর্ড টেবিল তৈরি করো যেখানে `table-responsive` স্ক্রল ও স্ট্যাটাস ব্যাজ থাকবে।',
      briefEn:
        'Create a responsive student leaderboard table with dark headers, alternating row shading, and pass/fail badges.',
      tasksBn: [
        'টেবিলকে হরাইজন্টাল স্ক্রল র‍্যাপারে রাখো।',
        'প্রতিটি সারিতে নাম, মার্কস এবং সবুজ/লাল ব্যাজ দেখাও।',
      ],
      tasksEn: [
        'Wrap the table in a horizontal scroll wrapper.',
        'Include Name, Score, and Pass/Fail pill badges.',
      ],
      starterHtml: `<style>body{margin:0;padding:14px;font-family:system-ui,sans-serif}table{width:100%;border-collapse:collapse}th,td{padding:8px}</style>
<table>
  <tr><th>Name</th><th>Score</th><th>Status</th></tr>
  <tr><td>Amina</td><td>92</td><td>Pass</td></tr>
</table>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; }
  .wrap { overflow-x: auto; border: 1px solid #dee2e6; border-radius: 8px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  thead { background: #212529; color: #fff; }
  th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #dee2e6; }
  tbody tr:nth-child(odd) { background: #f8f9fa; }
  .ok { background: #198754; color: #fff; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
  .no { background: #dc3545; color: #fff; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
</style>
<div class="wrap">
  <table>
    <thead><tr><th>Name</th><th>Score</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>Amina</td><td>92</td><td><span class="ok">Pass</span></td></tr>
      <tr><td>Sajid</td><td>34</td><td><span class="no">Retry</span></td></tr>
    </tbody>
  </table>
</div>`,
      hintBn: '`.wrap { overflow-x: auto }` দিয়ে table-responsive আচরণ তৈরি করো।',
      hintEn: 'Wrap the table in an `overflow-x: auto` container.',
    },
  },
  'images-alerts': {
    shortTitleBn: 'ইমেজ ও অ্যালার্ট',
    shortTitleEn: 'Images & Alerts',
    exercise: {
      promptBn:
        'একটি ডিসমিসিবল Warning অ্যালার্ট তৈরি করো যেখানে × বাটনে ক্লিক করলে ব্যানারটি লুকিয়ে যাবে।',
      promptEn:
        'Make the warning alert dismissible so clicking the close button hides the banner.',
      bsExample: `<div class="alert alert-warning alert-dismissible fade show">
  <strong>সতর্কতা!</strong> পাসওয়ার্ড আপডেট করো।
  <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .alert { padding: 12px 16px; background: #fff3cd; color: #664d03; border: 1px solid #ffe69c; border-radius: 6px; }
</style>
<div class="alert">
  <strong>Warning!</strong> Please verify your email.
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .alert { position: relative; padding: 12px 40px 12px 16px; background: #fff3cd; color: #664d03; border: 1px solid #ffe69c; border-radius: 6px; }
  .x { position: absolute; right: 10px; top: 8px; border: none; background: transparent; font-size: 18px; cursor: pointer; }
</style>
<div class="alert" id="al">
  <strong>Warning!</strong> Please verify your email.
  <button class="x" onclick="document.getElementById('al').style.display='none'">×</button>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap অ্যালার্টের ভেতরের লিংককে অ্যালার্টের রঙের সাথে মানানসই গাঢ় করতে কোন ক্লাস দেওয়া হয়?',
          questionEn: 'Which class gives anchor links inside an `.alert` matching bold contrast color?',
          explanationBn:
            '`.alert-link` ক্লাসটি অ্যালার্টের ব্যাকগ্রাউন্ডের সাথে মিল রেখে লিংকটিকে গাঢ় ও স্পষ্ট দেখায়।',
          explanationEn:
            '`.alert-link` automatically styles links inside any `.alert` variant.',
          options: [
            { textBn: '.alert-link', textEn: '.alert-link', isCorrect: true },
            { textBn: '.link-bold', textEn: '.link-bold', isCorrect: false },
            { textBn: '.text-alert', textEn: '.text-alert', isCorrect: false },
            { textBn: '.nav-link', textEn: '.nav-link', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোফাইল কার্ডে গোলাকার অ্যাভাটার এবং নিচে একটি ক্লোজেবল সাফল্য ব্যানার তৈরি করো।',
      briefEn:
        'Combine a circular avatar header with a dismissible success alert notification.',
      tasksBn: [
        '৫৬px গোলাকার অ্যাভাটার বানাও।',
        'নিচে ক্লোজেবল সবুজ Alert রাখো যাতে × বাটনে ক্লিক করলে অদৃশ্য হয়।',
      ],
      tasksEn: [
        'Create a 56px circular avatar badge.',
        'Include a dismissible green alert underneath.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>Avatar</div>
<div>Alert message</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .av { width: 56px; height: 56px; border-radius: 50%; background: #0d6efd; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; margin-bottom: 12px; }
  .al { position: relative; padding: 12px 36px 12px 14px; background: #d1e7dd; color: #0a3622; border-radius: 6px; font-size: 14px; }
  .cl { position: absolute; right: 10px; top: 8px; border: none; background: transparent; cursor: pointer; font-size: 18px; }
</style>
<div class="av">MK</div>
<div class="al" id="box">Avatar updated! <button class="cl" onclick="document.getElementById('box').style.display='none'">×</button></div>`,
      hintBn: 'গোলাকার অ্যাভাটারের জন্য `border-radius: 50%` ব্যবহার করো।',
      hintEn: 'Use `border-radius: 50%` for the circular avatar.',
    },
  },
  'buttons-badges': {
    shortTitleBn: 'বাটন ও ব্যাজ',
    shortTitleEn: 'Buttons & Badges',
    exercise: {
      promptBn:
        'একটি আউটলাইন বাটন এবং একটি পিল-ব্যাজ যুক্ত নোটিফিকেশন বাটন তৈরি করো।',
      promptEn:
        'Style an outline cancel button alongside a primary button carrying a pill notification badge.',
      bsExample: `<button class="btn btn-outline-secondary">বাতিল</button>
<button class="btn btn-primary">বার্তা <span class="badge text-bg-danger rounded-pill">5</span></button>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; display: flex; gap: 10px; }
</style>
<button>Cancel</button>
<button>Alerts 5</button>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; display: flex; gap: 10px; }
  .btn { padding: 8px 14px; border-radius: 6px; font-weight: 600; cursor: pointer; border: 1px solid transparent; }
  .out { background: transparent; color: #6c757d; border-color: #6c757d; }
  .pri { background: #0d6efd; color: #fff; }
  .pill { background: #dc3545; color: #fff; padding: 2px 7px; border-radius: 999px; font-size: 12px; margin-left: 6px; }
</style>
<button class="btn out">Cancel</button>
<button class="btn pri">Alerts <span class="pill">5</span></button>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একাধিক বাটনকে একসাথে গায়ে গায়ে জুড়ে টুলবার বানাতে কোন প্যারেন্ট ক্লাস ব্যবহার হয়?',
          questionEn: 'Which container joins multiple `.btn` elements cleanly into a single horizontal toolbar?',
          explanationBn:
            '`.btn-group` একাধিক বাটনকে মাঝখানের গোল কোণা মিশিয়ে একত্রে গ্রুপ করে।',
          explanationEn:
            '`.btn-group` groups buttons smoothly with shared outer border radii.',
          options: [
            { textBn: '.btn-row', textEn: '.btn-row', isCorrect: false },
            { textBn: '.btn-group', textEn: '.btn-group', isCorrect: true },
            { textBn: '.btn-toolbar-only', textEn: '.btn-toolbar-only', isCorrect: false },
            { textBn: '.nav-pills', textEn: '.nav-pills', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        '৩টি বাটনের একটি সেগমেন্টেড Button Group বানাও যেখানে ক্লিক করলে অ্যাক্টিভ বাটনটি হাইলাইট হবে।',
      briefEn:
        'Build a 3-button `.btn-group` view switcher where clicking any segment activates it.',
      tasksBn: [
        'তিনটি বাটন গায়ে গায়ে জুড়ে `.btn-group` বানাও।',
        'ক্লিক করলে অ্যাক্টিভ বাটনে সলিড রঙ দেখাও।',
      ],
      tasksEn: [
        'Connect 3 segment buttons seamlessly inside a group wrapper.',
        'Switch the active solid highlight on click.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>
  <button>Day</button><button>Week</button><button>Month</button>
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .grp { display: inline-flex; border: 1px solid #0d6efd; border-radius: 6px; overflow: hidden; }
  .grp button { border: none; border-right: 1px solid #0d6efd; background: #fff; color: #0d6efd; padding: 7px 14px; font-weight: 600; cursor: pointer; }
  .grp button:last-child { border-right: none; }
  .grp button.active { background: #0d6efd; color: #fff; }
</style>
<div class="grp">
  <button class="active" onclick="pick(this)">Day</button>
  <button onclick="pick(this)">Week</button>
  <button onclick="pick(this)">Month</button>
</div>
<script>function pick(b){document.querySelectorAll('.grp button').forEach(x=>x.classList.remove('active'));b.classList.add('active');}</script>`,
      hintBn: 'প্যারেন্ট `.grp`-এ `display: inline-flex` এবং `overflow: hidden` ব্যবহার করো।',
      hintEn: 'Use `display: inline-flex` with `overflow: hidden` on the group wrapper.',
    },
  },
  'progress-spinners': {
    shortTitleBn: 'প্রোগ্রেস ও স্পিনার',
    shortTitleEn: 'Progress & Spinners',
    exercise: {
      promptBn:
        'একটি ৭৫% সবুজ প্রোগ্রেস বার ও পাশে একটি ঘূর্ণায়মান স্পিনার দেখাও।',
      promptEn:
        'Set the progress bar to 75% width in green and display a loading spinner beside it.',
      bsExample: `<div class="progress" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar bg-success" style="width: 75%">75%</div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .p { height: 20px; background: #e9ecef; border-radius: 999px; overflow: hidden; }
  .b { height: 100%; width: 20%; background: #0d6efd; color: #fff; text-align: center; font-size: 12px; }
</style>
<div class="p"><div class="b">20%</div></div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .p { height: 22px; background: #e9ecef; border-radius: 999px; overflow: hidden; margin-bottom: 12px; }
  .b { height: 100%; width: 75%; background: #198754; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; }
  .sp { width: 22px; height: 22px; border: 3px solid #cbd5e1; border-top-color: #198754; border-radius: 50%; animation: r .7s linear infinite; }
  @keyframes r { to { transform: rotate(360deg); } }
</style>
<div class="p"><div class="b">75%</div></div>
<div class="sp"></div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap 5.3-এ প্রোগ্রেস বারের `role="progressbar"` অ্যাট্রিবিউটটি কোন এলিমেন্টে বসানো হয়?',
          questionEn: 'In Bootstrap 5.3, which element holds `role="progressbar"`?',
          explanationBn:
            'Bootstrap 5.3-এ অ্যাক্সেসিবিলিটির জন্য `role="progressbar"` ও `aria-*` অ্যাট্রিবিউট আউটার `.progress` ডিভে থাকে।',
          explanationEn:
            'Bootstrap 5.3 moved `role="progressbar"` and `aria-*` attributes onto the outer `.progress` wrapper.',
          options: [
            { textBn: 'আউটার .progress ডিভে', textEn: 'On the outer .progress container', isCorrect: true },
            { textBn: 'শুধু <body> ট্যাগে', textEn: 'Only on <body>', isCorrect: false },
            { textBn: 'স্পিনার বাটনে', textEn: 'On the spinner icon', isCorrect: false },
            { textBn: '<head> ট্যাগে', textEn: 'Inside <head>', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি আপলোড সিমুলেশন কার্ড তৈরি করো যেখানে বাটনে ক্লিক করলে স্পিনার চালু হয়ে বারটি ১০০%-এ পৌঁছাবে।',
      briefEn:
        'Create a file upload simulator bar that advances toward 100% each time you click Upload.',
      tasksBn: [
        'প্রোগ্রেস বার এবং বাটন রাখো।',
        'ক্লিক করলে প্রোগ্রেস +25% করে বাড়াও এবং ১০০%-এ গেলে "Complete!" দেখাও।',
      ],
      tasksEn: [
        'Render a progress bar with an Upload button.',
        'Increment progress by 25% per click and announce "Complete!" at 100%.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>0%</div>
<button>Upload</button>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .p { height: 22px; background: #e9ecef; border-radius: 999px; overflow: hidden; margin-bottom: 10px; }
  .b { height: 100%; width: 0%; background: #0d6efd; color: #fff; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; transition: width .25s; }
  button { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>
<div class="p"><div class="b" id="bar">0%</div></div>
<button id="btn" onclick="step()">Upload Chunk (+25%)</button>
<script>
  let p = 0;
  function step(){
    p = Math.min(100, p + 25);
    const bar = document.getElementById('bar');
    bar.style.width = p + '%';
    bar.textContent = p === 100 ? 'Complete!' : p + '%';
    if (p === 100) bar.style.background = '#198754';
  }
</script>`,
      hintBn: 'জাভাস্ক্রিপ্ট কাউন্টার `p = Math.min(100, p + 25)` ব্যবহার করো।',
      hintEn: 'Track percentage in a variable with `Math.min(100, p + 25)`.',
    },
  },
  cards: {
    shortTitleBn: 'কার্ড',
    shortTitleEn: 'Cards',
    exercise: {
      promptBn:
        'একটি প্রোডাক্ট কার্ডে হেডার, বডি, এবং প্রাইস ফুটার যুক্ত করো।',
      promptEn:
        'Structure a clean product card with header badge, title/description body, and bottom action footer.',
      bsExample: `<div class="card h-100 shadow-sm">
  <div class="card-header">Pro</div>
  <div class="card-body">...</div>
  <div class="card-footer">৳499/mo</div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
</style>
<div>
  <h4>Pro Plan</h4>
  <p>Unlimited access</p>
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #f8f9fa; }
  .card { max-width: 280px; background: #fff; border: 1px solid #dee2e6; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,.05); }
  .ch { padding: 10px 14px; background: #f8f9fa; border-bottom: 1px solid #dee2e6; font-weight: 700; font-size: 13px; }
  .cb { padding: 14px; }
  .cf { padding: 10px 14px; background: #f8f9fa; border-top: 1px solid #dee2e6; font-weight: 700; color: #0d6efd; font-size: 13px; }
</style>
<div class="card">
  <div class="ch">Pro Plan</div>
  <div class="cb"><h4 style="margin:0 0 6px">Full Stack Track</h4><p style="margin:0;color:#6c757d;font-size:13px">All interactive lessons & quizzes.</p></div>
  <div class="cf">Free Forever</div>
</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন ক্লাসটি কার্ডের ওপর এবং নিচের বর্ডারের সাথে সুন্দরভাবে মানিয়ে যাওয়া আলাদা হেডার সেকশন বানায়?',
          questionEn: 'Which class adds a dedicated top header band inside a `.card`?',
          explanationBn:
            '`.card-header` কার্ডের শীর্ষে আলাদা হালকা ব্যাকগ্রাউন্ড ও নিচের ডিভাইডারসহ হেডার তৈরি করে।',
          explanationEn:
            '`.card-header` renders a styled top divider header inside a card.',
          options: [
            { textBn: '.card-top', textEn: '.card-top', isCorrect: false },
            { textBn: '.card-header', textEn: '.card-header', isCorrect: true },
            { textBn: '.card-title', textEn: '.card-title', isCorrect: false },
            { textBn: '.header-box', textEn: '.header-box', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'দুই কলামের সমান উচ্চতার প্রাইসিং কার্ড গ্রিড বানাও যাতে দুই কার্ডের ফুটার এক লাইনে সমান থাকে।',
      briefEn:
        'Build a 2-column pricing comparison grid where both card footers align horizontally regardless of description length.',
      tasksBn: [
        'ফ্লেক্স-কলাম কার্ড বানাও এবং `.cb`-এ `flex: 1` দাও।',
        'দুই কার্ডেই বাটন ফুটার একদম নিচে ফিক্স রাখো।',
      ],
      tasksEn: [
        'Use flex column inside each card with `flex: 1` on the body.',
        'Ensure both bottom CTA buttons sit level with one another.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}.g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.c{border:1px solid #dee2e6;padding:12px;border-radius:8px}</style>
<div class="g">
  <div class="c"><h4>Starter</h4><p>Short text.</p><button>Pick</button></div>
  <div class="c"><h4>Pro</h4><p>Much longer feature list with mentoring and extra challenges.</p><button>Pick</button></div>
</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #f8f9fa; }
  .g { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .c { background: #fff; border: 1px solid #dee2e6; border-radius: 8px; display: flex; flex-direction: column; overflow: hidden; }
  .b { padding: 14px; flex: 1; }
  .f { padding: 10px 14px; border-top: 1px solid #dee2e6; }
  button { width: 100%; padding: 8px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
</style>
<div class="g">
  <div class="c"><div class="b"><h4 style="margin:0 0 6px">Starter</h4><p style="margin:0;font-size:13px">Core basics.</p></div><div class="f"><button>Choose</button></div></div>
  <div class="c"><div class="b"><h4 style="margin:0 0 6px">Pro</h4><p style="margin:0;font-size:13px">Full roadmap, exercises, live projects, and community support.</p></div><div class="f"><button>Choose</button></div></div>
</div>`,
      hintBn: 'কার্ডে `display: flex; flex-direction: column;` এবং বডিতে `flex: 1;` দাও।',
      hintEn: 'Give cards `display: flex; flex-direction: column` and `flex: 1` on `.b`.',
    },
  },
  'dropdowns-collapse': {
    shortTitleBn: 'ড্রপডাউন ও কলাপ্স',
    shortTitleEn: 'Dropdowns & Collapse',
    exercise: {
      promptBn:
        'একটি কলাপ্স বাটনে ক্লিক করলে নিচের ডিটেইলস বক্সটি খুলে ও বন্ধ হয়ে দেখানোর ব্যবস্থা করো।',
      promptEn:
        'Wire the collapse toggle button so clicking it opens and closes the details panel cleanly.',
      bsExample: `<button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#infoBox">বিস্তারিত</button>
<div class="collapse" id="infoBox"><div class="card card-body">গোপন নোট!</div></div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .panel { margin-top: 10px; padding: 12px; border: 1px solid #dee2e6; border-radius: 6px; display: none; }
</style>
<button>Toggle Details</button>
<div class="panel">Hidden collapsible content!</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .btn { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
  .panel { margin-top: 10px; padding: 12px; border: 1px solid #dee2e6; border-radius: 6px; display: none; background: #f8f9fa; }
  .panel.show { display: block; }
</style>
<button class="btn" onclick="document.getElementById('p').classList.toggle('show')">Toggle Details</button>
<div class="panel show" id="p">Collapsible Bootstrap-style content!</div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি `.collapse` প্যানেলকে ডিফল্টভাবে পেজ লোডের সময়ই খোলা অবস্থায় রাখতে কোন ক্লাস যোগ করতে হয়?',
          questionEn: 'Which class keeps a `.collapse` element expanded by default on initial page load?',
          explanationBn:
            '`.collapse`-এর সাথে `.show` ক্লাস যোগ করলে প্যানেলটি শুরু থেকেই খোলা থাকে।',
          explanationEn:
            'Adding `.show` alongside `.collapse` displays the panel initially.',
          options: [
            { textBn: '.show', textEn: '.show', isCorrect: true },
            { textBn: '.open', textEn: '.open', isCorrect: false },
            { textBn: '.expanded', textEn: '.expanded', isCorrect: false },
            { textBn: '.visible', textEn: '.visible', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সিঙ্গেল-ওপেন Accordion FAQ তৈরি করো — অর্থাৎ একটি প্রশ্ন খুললে আগের খোলা প্রশ্নটি স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যাবে।',
      briefEn:
        'Build an Accordion FAQ list where expanding one item automatically closes any other open item.',
      tasksBn: [
        'কমপক্ষে ২টি প্রশ্নোত্তর আইটেম রাখো।',
        'একটি ক্লিক করলে বাকিগুলোর `open` ক্লাস রিমুভ করে দাও।',
      ],
      tasksEn: [
        'Create at least 2 FAQ accordion items.',
        'Close sibling panels before opening the clicked item.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>Question 1</div>
<div>Question 2</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .item { border: 1px solid #dee2e6; border-radius: 6px; margin-bottom: 8px; overflow: hidden; }
  button { width: 100%; text-align: left; padding: 10px 14px; border: none; background: #f8f9fa; font-weight: 700; cursor: pointer; }
  .ans { display: none; padding: 10px 14px; font-size: 13px; border-top: 1px solid #dee2e6; }
  .item.open .ans { display: block; }
</style>
<div class="item open"><button onclick="acc(this)">১. কোর্স কি বিনামূল্যে?</button><div class="ans">হ্যাঁ, সব লেসন ফ্রি।</div></div>
<div class="item"><button onclick="acc(this)">২. সার্টিফিকেট বা প্রজেক্ট আছে?</button><div class="ans">প্রতিটি কোর্সের শেষে প্রজেক্ট আছে।</div></div>
<script>
  function acc(btn){
    const cur = btn.parentElement;
    const was = cur.classList.contains('open');
    document.querySelectorAll('.item').forEach(i=>i.classList.remove('open'));
    if(!was) cur.classList.add('open');
  }
</script>`,
      hintBn: 'ক্লিকে প্রথমে সব `.item` থেকে `open` সরিয়ে তারপর বর্তমান আইটেমে যোগ করো।',
      hintEn: 'Remove `.open` from all `.item` elements, then add it to the clicked one if it was closed.',
    },
  },
  'navs-tabs': {
    shortTitleBn: 'ন্যাভ ও ট্যাব',
    shortTitleEn: 'Navs & Tabs',
    exercise: {
      promptBn:
        '৩টি পিল বাটনের মধ্যে ক্লিক করে নিচের কনটেন্ট পরিবর্তন করার সিস্টেম সক্রিয় করো।',
      promptEn:
        'Make the pill navigation buttons highlight on click and swap the visible content panel.',
      bsExample: `<ul class="nav nav-pills">
  <li class="nav-item"><button class="nav-link active">Profile</button></li>
</ul>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .pills { display: flex; gap: 8px; margin-bottom: 10px; }
  button { padding: 6px 12px; border: none; border-radius: 6px; background: #e9ecef; cursor: pointer; }
</style>
<div class="pills"><button>Home</button><button>Settings</button></div>
<div id="out">Home View</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .pills { display: flex; gap: 8px; margin-bottom: 12px; }
  button { padding: 7px 14px; border: none; border-radius: 6px; background: #e9ecef; cursor: pointer; font-weight: 600; }
  button.active { background: #0d6efd; color: #fff; }
  .box { padding: 12px; border: 1px solid #dee2e6; border-radius: 6px; font-size: 14px; }
</style>
<div class="pills">
  <button class="active" onclick="go('Home Dashboard', this)">Home</button>
  <button onclick="go('Account Settings', this)">Settings</button>
</div>
<div class="box" id="out">Home Dashboard</div>
<script>
  function go(t, b){
    document.querySelectorAll('.pills button').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('out').textContent = t;
  }
</script>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap Nav Tabs-এ বর্তমানে কোন ট্যাবটি খোলা আছে তা বোঝাতে লিংকে কোন ক্লাস দিতে হয়?',
          questionEn: 'Which class highlights the currently selected link in `.nav-tabs` or `.nav-pills`?',
          explanationBn:
            'বর্তমান নির্বাচিত `.nav-link`-এ `.active` ক্লাস যোগ করতে হয়।',
          explanationEn:
            'Add `.active` to the active `.nav-link` element.',
          options: [
            { textBn: '.selected', textEn: '.selected', isCorrect: false },
            { textBn: '.current', textEn: '.current', isCorrect: false },
            { textBn: '.active', textEn: '.active', isCorrect: true },
            { textBn: '.focused', textEn: '.focused', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সেটিংস উইজেট বানাও যেখানে ৩টি ট্যাব থাকবে: Profile, Billing ও Security।',
      briefEn:
        'Build a 3-tab Settings panel switching between Profile, Billing, and Security views.',
      tasksBn: [
        'তিনটি ট্যাব বাটন বানাও ও অ্যাক্টিভ ট্যাবে নীল আন্ডারলাইন/রঙ দেখাও।',
        'প্রতি ট্যাবে ক্লিক করলে আলাদা সেটিংস কনটেন্ট রেন্ডার করো।',
      ],
      tasksEn: [
        'Render 3 tab triggers with a clear active indicator.',
        'Display distinct content text for each tab.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>Profile | Billing | Security</div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .nav { display: flex; border-bottom: 2px solid #dee2e6; gap: 6px; margin-bottom: 12px; }
  .nav button { border: none; background: transparent; padding: 8px 14px; font-weight: 600; cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -2px; }
  .nav button.on { color: #0d6efd; border-bottom-color: #0d6efd; }
</style>
<div class="nav">
  <button class="on" onclick="sw(0,this)">Profile</button>
  <button onclick="sw(1,this)">Billing</button>
  <button onclick="sw(2,this)">Security</button>
</div>
<div id="p">Edit display name & bio.</div>
<script>
  const d=['Edit display name & bio.','Current Plan: Free Tier','Two-factor auth enabled.'];
  function sw(i,b){
    document.querySelectorAll('.nav button').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');
    document.getElementById('p').textContent=d[i];
  }
</script>`,
      hintBn: 'ট্যাবগুলোতে `border-bottom: 2px solid transparent` রেখে অ্যাক্টিভ ক্লাসে `#0d6efd` দাও।',
      hintEn: 'Toggle an active class setting `border-bottom-color: #0d6efd`.',
    },
  },
  navbar: {
    shortTitleBn: 'নেভবার',
    shortTitleEn: 'Navbar',
    exercise: {
      promptBn:
        'একটি ডার্ক নেভবারে ব্র্যান্ড লোগো বামে এবং মেনু লিংকগুলো ডানে (`.ms-auto` আচরণ) সাজাও।',
      promptEn:
        'Align the brand logo on the left and push navigation links to the right side of the navbar.',
      bsExample: `<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand" href="#">Brand</a>
    <ul class="navbar-nav ms-auto">...</ul>
  </div>
</nav>`,
      starterHtml: `<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .nav { background: #212529; color: #fff; padding: 12px 16px; display: flex; gap: 16px; }
  a { color: #e9ecef; text-decoration: none; }
</style>
<nav class="nav">
  <strong>DevSchool</strong>
  <a href="#">Home</a>
  <a href="#">Courses</a>
</nav>`,
      solutionHtml: `<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .nav { background: #212529; color: #fff; padding: 12px 16px; display: flex; align-items: center; }
  .brand { font-weight: 800; color: #4ade80; margin-right: auto; text-decoration: none; }
  .links { display: flex; gap: 14px; }
  .links a { color: #e9ecef; text-decoration: none; font-size: 14px; }
</style>
<nav class="nav">
  <a class="brand" href="#">DevSchool</a>
  <div class="links"><a href="#">Home</a><a href="#">Courses</a></div>
</nav>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'Bootstrap Navbar-এ সাইটের নাম বা লোগোর জন্য নির্ধারিত ক্লাস কোনটি?',
          questionEn: 'Which class styles the primary logo or site title link inside a Bootstrap `<nav class="navbar">`?',
          explanationBn:
            'নেভবারে ব্র্যান্ডের নাম বা লোগোর জন্য `.navbar-brand` ক্লাস ব্যবহার করা হয়।',
          explanationEn:
            '`.navbar-brand` provides built-in sizing and alignment for the site logo or title.',
          options: [
            { textBn: '.nav-logo', textEn: '.nav-logo', isCorrect: false },
            { textBn: '.navbar-brand', textEn: '.navbar-brand', isCorrect: true },
            { textBn: '.brand-title', textEn: '.brand-title', isCorrect: false },
            { textBn: '.nav-header', textEn: '.nav-header', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি রেসপন্সিভ মোবাইল ড্রয়ার নেভবার বানাও যেখানে হ্যামবার্গার বাটন চাপলে লিংকগুলো খুলবে এবং আবার চাপলে বন্ধ হবে।',
      briefEn:
        'Build a collapsible mobile navbar with a brand title and interactive hamburger toggle button.',
      tasksBn: [
        'বামে ব্র্যান্ড নাম ও ডানে ☰ টগলার বাটন বসাও।',
        'টগল বাটনে ক্লিক করলে নিচের লিংক তালিকা show/hide করো।',
      ],
      tasksEn: [
        'Place the brand on the left and a toggle button on the right.',
        'Toggle the navigation link menu on click.',
      ],
      starterHtml: `<style>body{margin:0;font-family:system-ui,sans-serif}</style>
<nav><div>Brand</div><div>Links</div></nav>`,
      solutionHtml: `<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  nav { background: #0f172a; color: #fff; padding: 12px 16px; }
  .bar { display: flex; justify-content: space-between; align-items: center; }
  .btn { background: transparent; border: 1px solid #475569; color: #fff; padding: 4px 10px; border-radius: 6px; cursor: pointer; }
  .menu { display: none; flex-direction: column; gap: 8px; padding-top: 10px; }
  .menu.open { display: flex; }
  .menu a { color: #cbd5e1; text-decoration: none; font-size: 14px; }
</style>
<nav>
  <div class="bar"><strong>DevSchool</strong><button class="btn" onclick="document.getElementById('m').classList.toggle('open')">☰</button></div>
  <div class="menu" id="m"><a href="#">HTML</a><a href="#">Bootstrap</a><a href="#">Python</a></div>
</nav>`,
      hintBn: 'লিংক তালিকায় `.menu.open { display: flex; }` ব্যবহার করো।',
      hintEn: 'Toggle `.open` on the collapsible link container.',
    },
  },
  'carousel-modal': {
    shortTitleBn: 'মডাল ও ক্যারোসেল',
    shortTitleEn: 'Modal & Carousel',
    exercise: {
      promptBn:
        'বাটনে ক্লিক করলে স্ক্রিনের মাঝখানে একটি ডায়ালগ মডাল খোলো ও বন্ধ করার বাটন সক্রিয় করো।',
      promptEn:
        'Wire the trigger button to open the centered dialog modal and close it via the Cancel button.',
      bsExample: `<div class="modal fade" id="demoModal" tabindex="-1">
  <div class="modal-dialog modal-dialog-centered">...</div>
</div>`,
      starterHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .bg { position: fixed; inset: 0; background: rgba(0,0,0,.5); display: none; align-items: center; justify-content: center; }
  .box { background: #fff; padding: 18px; border-radius: 8px; width: 260px; }
</style>
<button>Open Dialog</button>
<div class="bg" id="dlg"><div class="box"><h4>Notice</h4><button>Close</button></div></div>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .btn { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; cursor: pointer; font-weight: 600; }
  .bg { position: fixed; inset: 0; background: rgba(0,0,0,.55); display: none; align-items: center; justify-content: center; }
  .bg.show { display: flex; }
  .box { background: #fff; padding: 18px; border-radius: 10px; width: 280px; box-shadow: 0 12px 30px rgba(0,0,0,.2); }
</style>
<button class="btn" onclick="document.getElementById('dlg').classList.add('show')">Open Dialog</button>
<div class="bg" id="dlg"><div class="box"><h4 style="margin:0 0 10px">Notice</h4><p style="margin:0 0 14px;font-size:13px">Centered modal ready!</p><button class="btn" onclick="document.getElementById('dlg').classList.remove('show')">Close</button></div></div>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি লম্বা ফর্ম বা আর্টিকেল মডালের ভেতর স্ক্রলযোগ্য বানাতে `.modal-dialog`-এ কোন ক্লাস যোগ করা হয়?',
          questionEn: 'Which class makes a tall modal body scroll independently inside the viewport?',
          explanationBn:
            '`.modal-dialog-scrollable` মডালের হেডার ও ফুটার স্থির রেখে শুধু বডির ভেতরে স্ক্রল চালু করে।',
          explanationEn:
            '`.modal-dialog-scrollable` scrolls long modal body content smoothly.',
          options: [
            { textBn: '.modal-scroll', textEn: '.modal-scroll', isCorrect: false },
            { textBn: '.modal-dialog-scrollable', textEn: '.modal-dialog-scrollable', isCorrect: true },
            { textBn: '.overflow-modal', textEn: '.overflow-modal', isCorrect: false },
            { textBn: '.modal-xl', textEn: '.modal-xl', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'Next ও Prev বাটনসহ একটি ৩-স্লাইডের মিনি Carousel তৈরি করো।',
      briefEn:
        'Build a 3-slide mini Carousel with Next and Previous controls.',
      tasksBn: [
        '৩টি আলাদা রঙের স্লাইড রাখো।',
        'Next ও Prev বাটনে ক্লিক করলে সক্রিয় স্লাইড লুপ হয়ে পরিবর্তন করো।',
      ],
      tasksEn: [
        'Display 3 distinct slide panels.',
        'Cycle smoothly forward and backward when Next/Prev are clicked.',
      ],
      starterHtml: `<style>body{margin:0;padding:16px;font-family:system-ui,sans-serif}</style>
<div>Slide 1</div>
<button>Prev</button><button>Next</button>`,
      solutionHtml: `<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
  .slide { padding: 28px; border-radius: 10px; color: #fff; font-weight: 800; text-align: center; margin-bottom: 10px; }
  button { padding: 6px 12px; border: 1px solid #ced4da; background: #fff; border-radius: 6px; cursor: pointer; font-weight: 600; margin-right: 6px; }
</style>
<div class="slide" id="sl" style="background:#0d6efd">Slide 1: Bootstrap Grid</div>
<button onclick="mv(-1)">‹ Prev</button><button onclick="mv(1)">Next ›</button>
<script>
  const items=[['#0d6efd','Slide 1: Bootstrap Grid'],['#198754','Slide 2: Flex Utilities'],['#6f42c1','Slide 3: Dark Mode']];
  let idx=0;
  function mv(d){idx=(idx+d+items.length)%items.length;const el=document.getElementById('sl');el.style.background=items[idx][0];el.textContent=items[idx][1];}
</script>`,
      hintBn: 'ইনডেক্স ঘুরিয়ে আনতে `(idx + d + len) % len` ব্যবহার করো।',
      hintEn: 'Wrap slide index cleanly using `(idx + delta + len) % len`.',
    },
  },
}
