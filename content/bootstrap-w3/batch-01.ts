import type { BootstrapChapterDef } from './types'

export const BOOTSTRAP_BATCH_01: BootstrapChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'bs-basics',
    sortOrder: 1,
    titleBn: 'Bootstrap 5 টিউটোরিয়াল',
    titleEn: 'Bootstrap 5 Home',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শূন্য থেকে CSS লিখে মোবাইল-ফ্রেন্ডলি নেভবার, কার্ড, মডাল আর গ্রিড বানাতে অনেক সময় লাগে, তাই না? **Bootstrap 5** হলো বিশ্বের সবচেয়ে জনপ্রিয় রেসপন্সিভ ফ্রন্টএন্ড ফ্রেমওয়ার্ক, যেখানে তৈরি-করা CSS ক্লাস ও ইন্টারঅ্যাক্টিভ কম্পোনেন্ট জুড়ে দিয়ে কয়েক মিনিটেই সুন্দর ওয়েবসাইট বানানো যায়।

Bootstrap 5-এ জেকুয়েরি (jQuery) পুরোপুরি বাদ দেওয়া হয়েছে — এখন সব কিছু চলে হালকা **Vanilla JavaScript** আর আধুনিক **CSS Flexbox & Grid**-এর ওপর।

## প্রথম ঝলক: একটি Bootstrap 5 কার্ড ও বাটন

বাস্তব প্রোজেক্টে Bootstrap 5 লিংক করা থাকলে মাত্র কয়েক লাইনেই এমন রেসপন্সিভ UI তৈরি হয়:

\`\`\`text
<div class="container py-4">
  <div class="p-4 bg-primary text-white rounded-3">
    <h2>স্বাগতম Bootstrap 5-এ!</h2>
    <p class="mb-3">একটিই গ্রিড সিস্টেমে মোবাইল থেকে ডেস্কটপ সব স্ক্রিনে ফিট।</p>
    <button class="btn btn-light fw-semibold">শুরু করো</button>
  </div>
</div>
\`\`\`

## TryIt: লাইভ Bootstrap স্টাইল প্রিভিউ

নিচের স্যান্ডবক্সটা চালাও — হিরো ব্যানারের রঙ বা বাটনের টেক্সট বদলে **Run** চাপো:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; }
  .bs-container { max-width: 680px; margin: 0 auto; }
  .bs-hero { background: #0d6efd; color: #fff; padding: 28px; border-radius: 10px; box-shadow: 0 8px 24px rgba(13,110,253,.2); }
  .bs-hero h2 { margin: 0 0 8px; font-size: 24px; }
  .bs-hero p { margin: 0 0 18px; opacity: .92; line-height: 1.5; }
  .btn-light { background: #fff; color: #0d6efd; border: none; padding: 10px 18px; border-radius: 6px; font-weight: 700; cursor: pointer; }
  .btn-light:hover { background: #e9ecef; }
</style>

<div class="bs-container">
  <div class="bs-hero">
    <h2>স্বাগতম Bootstrap 5-এ!</h2>
    <p>কোনো কাস্টম CSS না লিখেই নিখুঁত রেসপন্সিভ লেআউট ও কম্পোনেন্ট তৈরি করো।</p>
    <button class="btn-light" onclick="this.textContent='Bootstrap ৫ চালু হয়েছে!'">শুরু করো</button>
  </div>
</div>
\`\`\`

## এই ২৫ চ্যাপ্টারের কোর্সে কী কী শিখবে?

| গ্রুপ | বিষয়বস্তু |
|---|---|
| ১. Fundamentals | CDN সেটআপ, কন্টেইনার, ১২-কলাম গ্রিড, টাইপোগ্রাফি, রঙ ও টেবিল |
| ২. UI Components | অ্যালার্ট, বাটন, ব্যাজ, কার্ড, ড্রপডাউন, নেভবার, মডাল ও ক্যারোসেল |
| ৩. Forms & Utilities | ফর্ম ইনপুট, ভ্যালিডেশন, ফ্লেক্স ইউটিলিটি, স্পেসিং ও ডার্ক মোড |
| ৪. Grid Mastery & Project | ৬টি ব্রেকপয়েন্ট, অফসেট, আইকন ও সম্পূর্ণ SaaS ড্যাশবোর্ড প্রজেক্ট |

[[note]]
Bootstrap 4-এর সাথে Bootstrap 5-এর সবচেয়ে বড় পার্থক্য কী? Bootstrap 5-এ **jQuery নেই**, **Internet Explorer সাপোর্ট নেই**, এবং নতুন **\`xxl\` (≥1400px)** ব্রেকপয়েন্ট ও RTL সাপোর্ট যুক্ত হয়েছে।
[[/note]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Writing media queries, navbars, modals, and responsive grids from scratch every single project gets old fast. **Bootstrap 5** gives you a battle-tested CSS and JavaScript toolkit so you can ship clean, mobile-first interfaces in minutes instead of days.

Unlike older versions, Bootstrap 5 completely dropped jQuery—everything now runs on lightweight vanilla JavaScript, CSS variables, and modern Flexbox.

## First Look at Bootstrap 5 Markup

With Bootstrap linked, building a clean hero banner takes a handful of readable classes:

\`\`\`text
<div class="container py-4">
  <div class="p-4 bg-primary text-white rounded-3">
    <h2>Welcome to Bootstrap 5</h2>
    <p class="mb-3">One 12-column grid that adapts from phone to 4K monitor.</p>
    <button class="btn btn-light fw-semibold">Get Started</button>
  </div>
</div>
\`\`\`

## TryIt: Live Bootstrap Preview

Click **Run**, then tweak the background color or button label to see instant updates in this offline-safe sandbox:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; }
  .bs-container { max-width: 680px; margin: 0 auto; }
  .bs-hero { background: #0d6efd; color: #fff; padding: 28px; border-radius: 10px; box-shadow: 0 8px 24px rgba(13,110,253,.2); }
  .bs-hero h2 { margin: 0 0 8px; font-size: 24px; }
  .bs-hero p { margin: 0 0 18px; opacity: .92; line-height: 1.5; }
  .btn-light { background: #fff; color: #0d6efd; border: none; padding: 10px 18px; border-radius: 6px; font-weight: 700; cursor: pointer; }
  .btn-light:hover { background: #e9ecef; }
</style>

<div class="bs-container">
  <div class="bs-hero">
    <h2>Welcome to Bootstrap 5</h2>
    <p>Build responsive layouts, cards, navbars, and accessible forms without reinventing every CSS rule.</p>
    <button class="btn-light" onclick="this.textContent='Ready to Build!'">Get Started</button>
  </div>
</div>
\`\`\`

## Course Roadmap (25 Chapters)

| Group | What You Build & Learn |
|---|---|
| 1. Basics | Setup, Containers, 12-Column Grid, Typography, Colors & Tables |
| 2. Components | Alerts, Buttons, Cards, Dropdowns, Navbar, Modals & Carousels |
| 3. Forms & Utilities | Floating Labels, Validation, Flex Helpers, Spacing & Dark Mode |
| 4. Mastery & Capstone | All 6 Breakpoints, Offsets, Bootstrap Icons & Portfolio Dashboard |

[[note]]
Bootstrap 5 removed **jQuery** and Internet Explorer support, added the **\`xxl\`** breakpoint (\`>=1400px\`), and upgraded forms and CSS custom properties across the board.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Bootstrap 5-এ নিচের কোন লাইব্রেরিটি পুরোপুরি বাদ দেওয়া হয়েছে?',
        questionEn: 'Which dependency was completely removed in Bootstrap 5?',
        explanationBn:
          'Bootstrap 5 থেকে jQuery বাদ দিয়ে সম্পূর্ণ Vanilla JavaScript ব্যবহার করা হয়, ফলে পেজ অনেক দ্রুত লোড হয়।',
        explanationEn:
          'Bootstrap 5 dropped jQuery in favor of plain vanilla JavaScript for all interactive plugins.',
        options: [
          { textBn: 'Popper.js', textEn: 'Popper.js', isCorrect: false },
          { textBn: 'jQuery', textEn: 'jQuery', isCorrect: true },
          { textBn: 'Flexbox', textEn: 'Flexbox', isCorrect: false },
          { textBn: 'CSS Variables', textEn: 'CSS Variables', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Bootstrap 5 কোন ডিজাইন পদ্ধতি অনুসরণ করে?',
        questionEn: 'Which responsive design approach does Bootstrap 5 follow?',
        explanationBn:
          'Bootstrap 5 হলো mobile-first ফ্রেমওয়ার্ক — অর্থাৎ ছোট স্ক্রিনের স্টাইল ডিফল্ট এবং বড় স্ক্রিনের জন্য ব্রেকপয়েন্ট যোগ করা হয়।',
        explanationEn:
          'Bootstrap 5 is mobile-first by default, layering larger breakpoint styles as screen width grows.',
        options: [
          { textBn: 'Mobile-first responsive', textEn: 'Mobile-first responsive', isCorrect: true },
          { textBn: 'Desktop-only fixed width', textEn: 'Desktop-only fixed width', isCorrect: false },
          { textBn: 'HTML Tables layout', textEn: 'HTML Tables layout', isCorrect: false },
          { textBn: 'Server-only rendering', textEn: 'Server-only rendering', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'get-started',
    groupKey: 'bs-basics',
    sortOrder: 2,
    titleBn: 'Bootstrap 5 গেট স্টার্টেড',
    titleEn: 'Bootstrap 5 Get Started',
    contentBn: `একটি খালি \`index.html\` ফাইলে Bootstrap 5 চালু করতে মাত্র **দুটি লাইন** লাগে — একটি CSS লিংক \`<head>\`-এ, আরেকটি JS বান্ডেল \`</body>\`-এর ঠিক আগে। কোনো বিল্ড টুল বা Node.js সেটআপ ছাড়াই তুমি কাজ শুরু করতে পারবে।

## ১. CDN স্টার্টার টেমপ্লেট (সবচেয়ে সহজ)

\`\`\`text
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>আমার Bootstrap পেজ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <h1 class="text-primary p-4">হ্যালো Bootstrap!</h1>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
\`\`\`

## ২. \`bootstrap.bundle.min.js\` কেন জরুরি?

Bootstrap-এর **Dropdown**, **Tooltip** ও **Popover**-এর পজিশন ঠিক রাখতে **Popper** নামের একটি ছোট লাইব্রেরি লাগে। \`bootstrap.bundle.min.js\`-এর ভেতরেই Popper আগে থেকে যুক্ত থাকে, তাই আলাদা করে Popper যুক্ত করার ঝামেলা নেই।

[[warn]]
\`<meta name="viewport" content="width=device-width, initial-scale=1">\` লাইনটি ভুলে বাদ দিলে মোবাইলে তোমার রেসপন্সিভ গ্রিড ডেস্কটপের মতো ছোট হয়ে জুম-আউট দেখাবে!
[[/warn]]

## npm দিয়ে প্রোজেক্টে ইনস্টল (React/Vite)

বড় প্রোজেক্টে বা বান্ডলারে কাজ করলে টার্মিনালে এক কমান্ডেই ইনস্টল করা যায়:

\`\`\`bash
npm install bootstrap
\`\`\`

## TryIt: স্টার্টার পেজের লাইভ স্ট্রাকচার

নিচের কোডে \`card\` এবং ইন্টারঅ্যাক্টিভ বাটন টেস্ট করে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f1f5f9; }
  .box { max-width: 520px; margin: auto; background: #fff; border: 1px solid #dee2e6; border-radius: 8px; padding: 20px; }
  .badge { display: inline-block; background: #198754; color: #fff; font-size: 12px; padding: 4px 10px; border-radius: 999px; font-weight: 600; }
  h3 { margin: 12px 0 8px; color: #212529; }
  p { margin: 0; color: #495057; font-size: 14px; line-height: 1.5; }
</style>

<div class="box">
  <span class="badge">Bootstrap 5.3 Ready</span>
  <h3>হ্যালো Bootstrap পেজ!</h3>
  <p>CSS ফাইলটি &lt;head&gt;-এ এবং JS বান্ডেলটি &lt;/body&gt;-এর ঠিক আগে রাখলেই সব কম্পোনেন্ট কাজ করবে।</p>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Getting Bootstrap 5 running inside a plain \`index.html\` file takes two lines: one stylesheet link in \`<head>\` and one JavaScript bundle right before \`</body>\`. No compiler or Node setup required.

## 1. The Minimal CDN Starter

\`\`\`text
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Bootstrap Page</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <h1 class="text-primary p-4">Hello Bootstrap!</h1>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
\`\`\`

## 2. Why Use \`bootstrap.bundle.min.js\`?

Components like **Dropdowns**, **Tooltips**, and **Popovers** depend on **Popper** for smart screen-edge positioning. The \`bundle\` build ships with Popper included, saving you an extra script tag.

[[warn]]
Never skip the \`<meta name="viewport" content="width=device-width, initial-scale=1">\` tag—without it, mobile browsers shrink your page like a tiny desktop view and responsive grid breakpoints will appear broken.
[[/warn]]

## Installing via npm

When working with Vite, Next.js, or another bundler, install Bootstrap directly:

\`\`\`bash
npm install bootstrap
\`\`\`

## TryIt: Starter Page Check

Run the preview below to verify the clean card layout and starter structure:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #f1f5f9; }
  .box { max-width: 520px; margin: auto; background: #fff; border: 1px solid #dee2e6; border-radius: 8px; padding: 20px; }
  .badge { display: inline-block; background: #198754; color: #fff; font-size: 12px; padding: 4px 10px; border-radius: 999px; font-weight: 600; }
  h3 { margin: 12px 0 8px; color: #212529; }
  p { margin: 0; color: #495057; font-size: 14px; line-height: 1.5; }
</style>

<div class="box">
  <span class="badge">Bootstrap 5.3 Ready</span>
  <h3>Hello Bootstrap Page!</h3>
  <p>CSS goes in &lt;head&gt; for instant styling; the JS bundle goes before &lt;/body&gt; so modals, dropdowns, and tooltips stay interactive.</p>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`bootstrap.bundle.min.js` ফাইলের ভেতরে Bootstrap JS ছাড়া আর কী যুক্ত থাকে?',
        questionEn: 'What extra positioning library comes bundled inside `bootstrap.bundle.min.js`?',
        explanationBn:
          '`bootstrap.bundle.min.js`-এর ভেতরে Popper যুক্ত থাকে, যা Dropdown, Tooltip ও Popover সঠিকভাবে দেখাতে সাহায্য করে।',
        explanationEn:
          '`bootstrap.bundle.min.js` includes Popper, which positions dropdowns, tooltips, and popovers accurately.',
        options: [
          { textBn: 'jQuery', textEn: 'jQuery', isCorrect: false },
          { textBn: 'Popper', textEn: 'Popper', isCorrect: true },
          { textBn: 'React', textEn: 'React', isCorrect: false },
          { textBn: 'Sass compiler', textEn: 'Sass compiler', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'মোবাইলে Bootstrap-এর রেসপন্সিভ গ্রিড ঠিকমতো কাজ করার জন্য কোন HTML ট্যাগটি বাধ্যতামূলক?',
        questionEn: 'Which tag is required inside `<head>` so mobile devices render Bootstrap breakpoints properly?',
        explanationBn:
          '`<meta name="viewport" content="width=device-width, initial-scale=1">` না দিলে মোবাইল ব্রাউজার পেজটিকে ডেস্কটপ স্কেলে জুম-আউট করে দেখায়।',
        explanationEn:
          'The `viewport` meta tag instructs mobile browsers to match CSS width to device width instead of zooming out.',
        options: [
          { textBn: '<meta name="viewport">', textEn: '<meta name="viewport">', isCorrect: true },
          { textBn: '<meta name="author">', textEn: '<meta name="author">', isCorrect: false },
          { textBn: '<base href="/">', textEn: '<base href="/">', isCorrect: false },
          { textBn: '<noscript>', textEn: '<noscript>', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'containers',
    groupKey: 'bs-basics',
    sortOrder: 3,
    titleBn: 'Bootstrap 5 কন্টেইনার',
    titleEn: 'Bootstrap 5 Containers',
    contentBn: `পেজের কনটেন্টকে স্ক্রিনের একদম কোণায় লেগে না গিয়ে মাঝখানে পরিচ্ছন্নভাবে সাজিয়ে রাখতে **Container** ব্যবহার করা হয়। Bootstrap গ্রিড সিস্টেম ব্যবহার করতে চাইলে পুরো রো (row) অবশ্যই একটি কন্টেইনারের ভেতরে থাকতে হবে।

## তিন ধরনের কন্টেইনার ক্লাস

| ক্লাস | আচরণ |
|---|---|
| \`.container\` | প্রতিটি ব্রেকপয়েন্টে নির্দিষ্ট \`max-width\` ধরে রেখে মাঝখানে থাকে |
| \`.container-fluid\` | যেকোনো স্ক্রিনে সবসময় **১০০% প্রস্থ** জুড়ে থাকে |
| \`.container-{breakpoint}\` | নির্দিষ্ট ব্রেকপয়েন্ট (যেমন \`md\`, \`lg\`) পর্যন্ত ১০০%, তারপর fixed max-width |

\`\`\`text
<div class="container bg-light p-4 border">
  <h2>Fixed-width রেসপন্সিভ কন্টেইনার</h2>
</div>

<div class="container-fluid bg-dark text-white p-4 mt-3">
  <h2>সম্পূর্ণ ১০০% প্রস্থের কন্টেইনার</h2>
</div>
\`\`\`

## ব্রেকপয়েন্ট অনুযায়ী \`.container\`-এর প্রস্থ

- \`<576px\` (Extra small): \`100%\`
- \`≥576px\` (\`sm\`): \`540px\`
- \`≥768px\` (\`md\`): \`720px\`
- \`≥992px\` (\`lg\`): \`960px\`
- \`≥1200px\` (\`xl\`): \`1140px\`
- \`≥1400px\` (\`xxl\`): \`1320px\`

[[tip]]
ব্লগ আর্টিকেল বা সাধারণ ল্যান্ডিং পেজের জন্য \`.container\` ব্যবহার করো, আর অ্যাডমিন ড্যাশবোর্ড বা পুরো স্ক্রিনের নেভবার ব্যানারের জন্য \`.container-fluid\` ব্যবহার করো।
[[/tip]]

## TryIt: \`.container\` বনাম \`.container-fluid\` তুলনা

দুই ধরনের কন্টেইনারের প্রস্থ কীভাবে বদলায় তা নিচে চালিয়ে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; background: #e2e8f0; }
  .demo-container { max-width: 540px; margin: 0 auto 14px; background: #0d6efd; color: #fff; padding: 16px; border-radius: 6px; }
  .demo-fluid { width: 100%; box-sizing: border-box; background: #198754; color: #fff; padding: 16px; border-radius: 6px; }
  h4 { margin: 0 0 6px; }
  p { margin: 0; font-size: 13px; opacity: .95; }
</style>

<div class="demo-container">
  <h4>.container (সেন্টার্ড)</h4>
  <p>দুই পাশে মার্জিন রেখে নির্দিষ্ট max-width ধরে রাখে।</p>
</div>

<div class="demo-fluid">
  <h4>.container-fluid (১০০% প্রস্থ)</h4>
  <p>পুরো স্ক্রিনের প্রস্থ জুড়ে ছড়িয়ে থাকে।</p>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Containers are the foundational layout wrapper in Bootstrap—they center your content horizontally, add comfortable side padding, and hold the 12-column grid system.

## Three Container Types

| Class | Behavior |
|---|---|
| \`.container\` | Centered with a responsive \`max-width\` at each breakpoint |
| \`.container-fluid\` | Always spans \`100%\` of the viewport width |
| \`.container-{bp}\` | Full width until breakpoint (\`sm\`, \`md\`, \`lg\`, \`xl\`, \`xxl\`), then fixed |

\`\`\`text
<div class="container bg-light p-4 border">
  <h2>Responsive Centered Container</h2>
</div>

<div class="container-fluid bg-dark text-white p-4 mt-3">
  <h2>Full-Width Container</h2>
</div>
\`\`\`

## Default \`.container\` Max-Widths

- \`<576px\` (xs): \`100%\`
- \`>=576px\` (\`sm\`): \`540px\`
- \`>=768px\` (\`md\`): \`720px\`
- \`>=992px\` (\`lg\`): \`960px\`
- \`>=1200px\` (\`xl\`): \`1140px\`
- \`>=1400px\` (\`xxl\`): \`1320px\`

[[tip]]
Reach for \`.container\` on marketing pages and articles so lines stay easy to read. Switch to \`.container-fluid\` for dashboards or full-bleed toolbars.
[[/tip]]

## TryIt: Compare Fixed vs Fluid Widths

Run the preview below to inspect how \`.container\` and \`.container-fluid\` frame content differently:

\`\`\`html
<style>
  body { margin: 0; padding: 14px; font-family: system-ui, sans-serif; background: #e2e8f0; }
  .demo-container { max-width: 540px; margin: 0 auto 14px; background: #0d6efd; color: #fff; padding: 16px; border-radius: 6px; }
  .demo-fluid { width: 100%; box-sizing: border-box; background: #198754; color: #fff; padding: 16px; border-radius: 6px; }
  h4 { margin: 0 0 6px; }
  p { margin: 0; font-size: 13px; opacity: .95; }
</style>

<div class="demo-container">
  <h4>.container</h4>
  <p>Centered box with clean outer breathing room.</p>
</div>

<div class="demo-fluid">
  <h4>.container-fluid</h4>
  <p>Stretches edge-to-edge across 100% of available width.</p>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'যেকোনো স্ক্রিন সাইজে সবসময় পুরো ১০০% প্রস্থ জুড়ে থাকার জন্য কোন কন্টেইনার ক্লাস ব্যবহার হয়?',
        questionEn: 'Which container class always spans 100% of the viewport width at every screen size?',
        explanationBn:
          '`.container-fluid` সবসময় স্ক্রিনের ১০০% প্রস্থ দখল করে, কোনো `max-width` সীমা বসায় না।',
        explanationEn:
          '`.container-fluid` sets width to 100% across all breakpoints without capping `max-width`.',
        options: [
          { textBn: '.container', textEn: '.container', isCorrect: false },
          { textBn: '.container-fluid', textEn: '.container-fluid', isCorrect: true },
          { textBn: '.container-lg', textEn: '.container-lg', isCorrect: false },
          { textBn: '.container-sm', textEn: '.container-sm', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'Bootstrap 5-এ `.container-md` কীভাবে কাজ করে?',
        questionEn: 'How does `.container-md` behave across screen sizes?',
        explanationBn:
          '`.container-md` ৭৬৮px-এর নিচে ১০০% প্রস্থে থাকে এবং ৭৬৮px (`md`) বা তার বড় স্ক্রিনে নির্দিষ্ট `max-width` নেয়।',
        explanationEn:
          '`.container-md` stays 100% wide below 768px and switches to fixed responsive max-widths starting at `md` (768px).',
        options: [
          { textBn: 'শুধু মোবাইলে লুকিয়ে থাকে', textEn: 'Hidden on mobile only', isCorrect: false },
          { textBn: 'md (৭৬৮px)-এর আগে ১০০%, তারপর fixed max-width', textEn: '100% wide until md (768px), then fixed max-width', isCorrect: true },
          { textBn: 'সবসময় ৫৪০px চওড়া থাকে', textEn: 'Always locked at 540px', isCorrect: false },
          { textBn: 'শুধু ডার্ক মোডে কাজ করে', textEn: 'Works only in dark mode', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'grid-basic',
    groupKey: 'bs-basics',
    sortOrder: 4,
    titleBn: 'Bootstrap 5 গ্রিড বেসিক',
    titleEn: 'Bootstrap 5 Grid Basic',
    contentBn: `Bootstrap-এর বিখ্যাত **১২-কলাম গ্রিড সিস্টেম** দিয়ে যেকোনো লেআউট তৈরি করা যায়। পুরো সারিটিকে ১২টি সমান ভাগে ভাগ করা হয় — তুমি চাইলে ১২টা ১-কলাম, ৩টা ৪-কলাম, অথবা ২টা ৬-কলাম বানাতে পারো।

## গ্রিডের ৩টি মূল নিয়ম

1. কলামগুলো অবশ্যই একটি **\`.row\`**-এর ভেতরে থাকবে (এবং \`.row\` থাকবে \`.container\`-এর ভেতরে)।
2. সমান প্রস্থের অটো কলামের জন্য শুধু **\`.col\`** লিখলেই হয়।
3. নির্দিষ্ট মাপ দিতে চাইলে **\`.col-4\`**, **\`.col-md-6\`** (যোগফল প্রতি সারিতে ১২ পর্যন্ত) ব্যবহার করো।

\`\`\`text
<div class="container">
  <div class="row g-3">
    <div class="col-md-4">বাম কলাম (4/12)</div>
    <div class="col-md-8">মূল কনটেন্ট (8/12)</div>
  </div>
</div>
\`\`\`

[[warn]]
কখনোই সরাসরি **\`.col\`**-এর ভেতরে আরেকটা \`div\` না দিয়ে রো বানিয়ো না — কনটেন্ট সবসময় \`.col-*\`-এর ভেতরে লিখতে হয়, আর \`.row\`-এর সরাসরি চাইল্ড শুধু \`.col-*\` হওয়া উচিত।
[[/warn]]

## TryIt: ১২-কলাম গ্রিড লেআউট

নিচের গ্রিড বক্সগুলো চালিয়ে দেখো, তারপর \`flex\` বা \`grid-template-columns\` বদলে ১২-কলামের অনুপাত পরীক্ষা করো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .row { display: grid; grid-template-columns: repeat(12, 1fr); gap: 10px; margin-bottom: 12px; }
  .box { background: #0d6efd; color: #fff; padding: 12px 8px; text-align: center; border-radius: 6px; font-size: 13px; font-weight: 600; }
  .c4 { grid-column: span 4; background: #198754; }
  .c8 { grid-column: span 8; background: #0dcaf0; color: #052c65; }
  .c6 { grid-column: span 6; }
</style>

<div class="row">
  <div class="box c6">.col-6 (৫০%)</div>
  <div class="box c6">.col-6 (৫০%)</div>
</div>

<div class="row">
  <div class="box c4">.col-4 (সাইডবার)</div>
  <div class="box c8">.col-8 (মূল আর্টিকেল)</div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Bootstrap's **12-column grid** is the fastest way to arrange cards, sidebars, and sections. Think of every \`.row\` as a 12-unit track you can split cleanly into \`6 + 6\`, \`4 + 4 + 4\`, or \`4 + 8\`.

## Three Core Grid Rules

1. Place **\`.col-*\`** elements only as direct children of a **\`.row\`** inside a **\`.container\`**.
2. Use plain **\`.col\`** when you want equal-width columns automatically.
3. Combine numbers up to 12 (\`.col-4\` + \`.col-8\`) or add breakpoints (\`.col-md-6\`).

\`\`\`text
<div class="container">
  <div class="row g-3">
    <div class="col-md-4">Sidebar (4/12)</div>
    <div class="col-md-8">Main Article (8/12)</div>
  </div>
</div>
\`\`\`

[[warn]]
Keep your actual UI content inside \`.col-*\` elements rather than putting extra wrapper boxes directly inside \`.row\`, otherwise negative gutter margins break alignment.
[[/warn]]

## TryIt: 12-Column Proportions

Run this preview to inspect 50/50 (\`6 + 6\`) and sidebar/main (\`4 + 8\`) splits:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #f8fafc; }
  .row { display: grid; grid-template-columns: repeat(12, 1fr); gap: 10px; margin-bottom: 12px; }
  .box { background: #0d6efd; color: #fff; padding: 12px 8px; text-align: center; border-radius: 6px; font-size: 13px; font-weight: 600; }
  .c4 { grid-column: span 4; background: #198754; }
  .c8 { grid-column: span 8; background: #0dcaf0; color: #052c65; }
  .c6 { grid-column: span 6; }
</style>

<div class="row">
  <div class="box c6">.col-6 (50%)</div>
  <div class="box c6">.col-6 (50%)</div>
</div>

<div class="row">
  <div class="box c4">.col-4 (Sidebar)</div>
  <div class="box c8">.col-8 (Main Content)</div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Bootstrap গ্রিড সিস্টেমে একটি রো-কে মোট কয়টি কলামে ভাগ করা হয়?',
        questionEn: 'How many columns make up a full row in Bootstrap 5’s grid system?',
        explanationBn:
          'Bootstrap গ্রিড সিস্টেম সবসময় ১২টি কলামের ওপর ভিত্তি করে তৈরি, কারণ ১২ সংখ্যাটিকে ২, ৩, ৪ এবং ৬ দিয়ে সহজেই ভাগ করা যায়।',
        explanationEn:
          'Bootstrap uses a 12-column grid because 12 divides evenly into halves, thirds, quarters, and sixths.',
        options: [
          { textBn: '৮টি কলাম', textEn: '8 columns', isCorrect: false },
          { textBn: '১০টি কলাম', textEn: '10 columns', isCorrect: false },
          { textBn: '১২টি কলাম', textEn: '12 columns', isCorrect: true },
          { textBn: '১৬টি কলাম', textEn: '16 columns', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সমান প্রস্থের ৩টি কলাম স্বয়ংক্রিয়ভাবে বানাতে চাইলে রো-এর ভেতরে কোন ক্লাস ব্যবহার করবে?',
        questionEn: 'Which class creates three equal-width columns automatically inside a `.row`?',
        explanationBn:
          'সংখ্যা ছাড়া শুধু `.col` লিখলে Flexbox প্রতিটি কলামকে সমান ভাগ করে দেয়।',
        explanationEn:
          'Using three `<div class="col">` elements lets Flexbox split available width equally.',
        options: [
          { textBn: '৩টি div-এ .col', textEn: 'Three divs with .col', isCorrect: true },
          { textBn: '৩টি div-এ .row', textEn: 'Three divs with .row', isCorrect: false },
          { textBn: '৩টি div-এ .col-12', textEn: 'Three divs with .col-12', isCorrect: false },
          { textBn: '৩টি div-এ .container', textEn: 'Three divs with .container', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'typography',
    groupKey: 'bs-basics',
    sortOrder: 5,
    titleBn: 'Bootstrap 5 টাইপোগ্রাফি',
    titleEn: 'Bootstrap 5 Typography',
    contentBn: `Bootstrap 5 ডিফল্টভাবে পরিষ্কার **System Font Stack** (\`1rem = 16px\`, \`line-height: 1.5\`) সেট করে দেয় যাতে যেকোনো ডিভাইসে লেখা পড়া সহজ হয়। পাশাপাশি হেডিং ও প্যারাগ্রাফ সাজানোর জন্য দারুণ সব ক্লাস দেয়।

## প্রয়োজনীয় টাইপোগ্রাফি ক্লাস

| ক্লাস | ব্যবহার |
|---|---|
| \`.h1\` থেকে \`.h6\` | যেকোনো ট্যাগ (যেমন \`<p>\`)-কে হেডিংয়ের মতো স্টাইল দেয় |
| \`.display-1\` – \`.display-6\` | হিরো সেকশনের জন্য বড় ও হালকা ফন্টের হেডিং |
| \`.lead\` | প্যারাগ্রাফকে একটু বড় ও নজরকাড়া করে |
| \`.text-muted\` / \`.text-body-secondary\` | সাবটাইটেল বা তারিখ দেখাতে হালকা ধূসর রঙ |
| \`.mark\` ও \`.blockquote\` | হাইলাইট করা টেক্সট ও সুন্দর উদ্ধৃতি |

\`\`\`text
<h1 class="display-4 fw-bold">ডিজাইন হোক পরিচ্ছন্ন</h1>
<p class="lead text-body-secondary">ছোট সাবটাইটেল যা প্রথম নজরেই পড়া যায়।</p>
\`\`\`

[[tip]]
SEO ঠিক রাখতে পেজে মূল \`<h1>\` একটাই রাখো, আর কোনো \`<p>\` বা \`<span>\`-কে দেখতে \`h2\`-এর মতো করতে চাইলে \`class="h2"\` ব্যবহার করো!
[[/tip]]

## TryIt: Display হেডিং ও Lead টেক্সট

নিচের টাইপোগ্রাফি স্যান্ডবক্সে \`.display-5\`, \`.lead\` এবং \`.blockquote\`-এর আউটপুট দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; color: #212529; background: #fff; }
  .display-5 { font-size: 2.2rem; font-weight: 300; line-height: 1.2; margin: 0 0 10px; }
  .lead { font-size: 1.15rem; font-weight: 300; color: #495057; margin: 0 0 16px; }
  mark { background: #fff3cd; padding: 2px 6px; border-radius: 4px; }
  blockquote { margin: 0; padding: 10px 16px; border-left: 4px solid #0d6efd; background: #f8f9fa; font-style: italic; }
</style>

<h1 class="display-5">Bootstrap টাইপোগ্রাফি</h1>
<p class="lead">এটি একটি <mark>.lead</mark> প্যারাগ্রাফ — হিরো সেকশনের সাবটাইটেলের জন্য আদর্শ।</p>
<blockquote>“ভালো টাইপোগ্রাফি পুরো ডিজাইনের অর্ধেক কাজ একাই করে দেয়।”</blockquote>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Bootstrap 5 ships with a crisp native font stack (\`1rem = 16px\`, \`line-height: 1.5\`) and utility classes that give headings, subtitles, and quotes instant visual hierarchy.

## Key Typography Classes

| Class | Effect |
|---|---|
| \`.h1\` – \`.h6\` | Applies heading styling to any tag (such as \`<p>\`) |
| \`.display-1\` – \`.display-6\` | Extra-large, lighter-weight hero headings |
| \`.lead\` | Makes an intro paragraph larger and easier to scan |
| \`.text-body-secondary\` | Soft muted color for subtitles and timestamps |
| \`.mark\` / \`.blockquote\` | Highlighted inline spans and styled quote blocks |

\`\`\`text
<h1 class="display-4 fw-bold">Design with Clarity</h1>
<p class="lead text-body-secondary">An introductory sentence that stands out cleanly.</p>
\`\`\`

[[tip]]
Need a \`<span>\` or \`<p>\` to look like an \`<h2>\` without messing up semantic heading hierarchy for screen readers and SEO? Give it \`class="h2"\`!
[[/tip]]

## TryIt: Display Headings & Lead Paragraphs

Run the snippet below to inspect Bootstrap's display heading, highlighted text, and blockquote styling:

\`\`\`html
<style>
  body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; color: #212529; background: #fff; }
  .display-5 { font-size: 2.2rem; font-weight: 300; line-height: 1.2; margin: 0 0 10px; }
  .lead { font-size: 1.15rem; font-weight: 300; color: #495057; margin: 0 0 16px; }
  mark { background: #fff3cd; padding: 2px 6px; border-radius: 4px; }
  blockquote { margin: 0; padding: 10px 16px; border-left: 4px solid #0d6efd; background: #f8f9fa; font-style: italic; }
</style>

<h1 class="display-5">Bootstrap Typography</h1>
<p class="lead">This is a <mark>.lead</mark> paragraph—ideal for hero intros and article summaries.</p>
<blockquote>"Good typography solves half the UI before you pick a single color."</blockquote>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `<p>` ট্যাগকে দেখতে বড় `<h1>` হেডিংয়ের মতো করতে Bootstrap-এ কোন ক্লাস ব্যবহার করা হয়?',
        questionEn: 'Which Bootstrap class styles a `<p>` element to look like a large `<h1>` without changing the HTML tag?',
        explanationBn:
          '`.h1` থেকে `.h6` ক্লাসগুলো সেমান্টিক HTML ট্যাগ বদল না করেই হেডিংয়ের ফন্ট সাইজ ও ওজন প্রয়োগ করে।',
        explanationEn:
          'The `.h1`–`.h6` utility classes apply heading styling while keeping your underlying HTML tag intact.',
        options: [
          { textBn: '.lead', textEn: '.lead', isCorrect: false },
          { textBn: '.h1', textEn: '.h1', isCorrect: true },
          { textBn: '.mark', textEn: '.mark', isCorrect: false },
          { textBn: '.small', textEn: '.small', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সাধারণ হেডিংয়ের চেয়েও বড় এবং আকর্ষণীয় হিরো টাইটেল বানাতে কোন ক্লাস সিরিজ ব্যবহার করা হয়?',
        questionEn: 'Which class series creates larger, lighter-weight hero headings than standard `<h1>`–`<h6>`?',
        explanationBn:
          '`.display-1` থেকে `.display-6` ক্লাসগুলো ব্যানার বা হিরো সেকশনের বড় হেডিংয়ের জন্য তৈরি।',
        explanationEn:
          '`.display-1` through `.display-6` provide oversized hero headings.',
        options: [
          { textBn: '.display-1 থেকে .display-6', textEn: '.display-1 through .display-6', isCorrect: true },
          { textBn: '.font-big', textEn: '.font-big', isCorrect: false },
          { textBn: '.title-xl', textEn: '.title-xl', isCorrect: false },
          { textBn: '.text-huge', textEn: '.text-huge', isCorrect: false },
        ],
      },
    ],
  },
]
