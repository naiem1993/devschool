import type { BootstrapChapterDef } from './types'

export const BOOTSTRAP_BATCH_03: BootstrapChapterDef[] = [
  {
    slug: 'cards',
    groupKey: 'bs-components',
    sortOrder: 11,
    titleBn: 'Bootstrap 5 কার্ড',
    titleEn: 'Bootstrap 5 Cards',
    contentBn: `প্রোডাক্ট লিস্ট, ব্লগ পোস্ট, ইউজার প্রোফাইল কিংবা ড্যাশবোর্ড স্ট্যাটাস — আধুনিক ওয়েবসাইটের প্রায় সব জায়গায়ই **Card** কম্পোনেন্ট ব্যবহৃত হয়। Bootstrap 5 কার্ড মূলত একটি নমনীয় বর্ডারযুক্ত বক্স, যার ভেতরে হেডার, ছবি, বডি ও ফুটার সাজানো যায়।

## একটি সম্পূর্ণ কার্ডের গঠন

\`\`\`text
<div class="card shadow-sm" style="max-width: 20rem;">
  <div class="card-header fw-bold">নতুন কোর্স</div>
  <div class="card-body">
    <h5 class="card-title">Bootstrap 5 গ্রিড</h5>
    <p class="card-text text-body-secondary">রেসপন্সিভ ডিজাইন শেখার সহজ পথ।</p>
    <a href="#" class="btn btn-primary">শুরু করো</a>
  </div>
  <div class="card-footer text-body-secondary small">২৫টি চ্যাপ্টার</div>
</div>
\`\`\`

## কার্ড গ্রিড ও সমান উচ্চতা (\`.h-100\`)

একাধিক কার্ড এক সারিতে বসালে অনেক সময় কোনো কার্ডের লেখা বড় হওয়ায় উচ্চতা অসমান হয়ে যায়। প্রতিটি কার্ডে **\`.h-100\`** দিলে সব কার্ড সমান লম্বা হয়!

\`\`\`text
<div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col"><div class="card h-100">...</div></div>
  <div class="col"><div class="card h-100">...</div></div>
  <div class="col"><div class="card h-100">...</div></div>
</div>
\`\`\`

[[tip]]
কার্ডের ওপরের ছবি সুন্দর দেখাতে \`.card-img-top\` ক্লাস দাও — এটি ছবির ওপরের দুই কোণাকে কার্ডের সাথে মিলিয়ে গোল করে দেয়।
[[/tip]]

## TryIt: ৩-কলাম ইকুয়াল-হাইট কার্ড গ্রিড

নিচের কার্ডগুলোর বিন্যাস চালিয়ে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #f8f9fa; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
  .card { background: #fff; border: 1px solid #dee2e6; border-radius: 10px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 2px 6px rgba(0,0,0,.04); }
  .card-body { padding: 14px; flex: 1; }
  .card-body h4 { margin: 0 0 6px; font-size: 16px; }
  .card-body p { margin: 0; font-size: 13px; color: #6c757d; line-height: 1.45; }
  .card-footer { padding: 10px 14px; background: #f8f9fa; border-top: 1px solid #dee2e6; font-size: 12px; color: #0d6efd; font-weight: 700; }
</style>

<div class="grid">
  <div class="card">
    <div class="card-body"><h4>HTML5</h4><p>ওয়েব পেজের মূল কাঠামো।</p></div>
    <div class="card-footer">৫৯টি চ্যাপ্টার →</div>
  </div>
  <div class="card">
    <div class="card-body"><h4>Bootstrap 5</h4><p>ফ্রেমওয়ার্ক দিয়ে দ্রুত রেসপন্সিভ UI ও গ্রিড তৈরি।</p></div>
    <div class="card-footer">২৫টি চ্যাপ্টার →</div>
  </div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Cards are Bootstrap's Swiss-army container—blog posts, pricing tiers, dashboards, and product tiles all start with \`.card\`. You can snap in headers, top images, flexible body content, and footers effortlessly.

## Anatomy of a Card

\`\`\`text
<div class="card shadow-sm" style="max-width: 20rem;">
  <div class="card-header fw-bold">Featured Course</div>
  <div class="card-body">
    <h5 class="card-title">Bootstrap 5 Grid</h5>
    <p class="card-text text-body-secondary">Responsive layouts without guesswork.</p>
    <a href="#" class="btn btn-primary">Start Learning</a>
  </div>
  <div class="card-footer text-body-secondary small">25 Chapters</div>
</div>
\`\`\`

## Equal-Height Card Grids with \`.h-100\`

Different text lengths normally cause jagged card bottoms. Pair \`row-cols-*\` with **\`.h-100\`** on every \`.card\` to make every card in the row match height:

\`\`\`text
<div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col"><div class="card h-100">...</div></div>
  <div class="col"><div class="card h-100">...</div></div>
  <div class="col"><div class="card h-100">...</div></div>
</div>
\`\`\`

[[tip]]
Always give top card images the \`.card-img-top\` class so Bootstrap rounds the top corners smoothly to match the card border.
[[/tip]]

## TryIt: Equal-Height Card Grid

Preview how flex-column cards align their footers cleanly even with uneven text lengths:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #f8f9fa; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
  .card { background: #fff; border: 1px solid #dee2e6; border-radius: 10px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 2px 6px rgba(0,0,0,.04); }
  .card-body { padding: 14px; flex: 1; }
  .card-body h4 { margin: 0 0 6px; font-size: 16px; }
  .card-body p { margin: 0; font-size: 13px; color: #6c757d; line-height: 1.45; }
  .card-footer { padding: 10px 14px; background: #f8f9fa; border-top: 1px solid #dee2e6; font-size: 12px; color: #0d6efd; font-weight: 700; }
</style>

<div class="grid">
  <div class="card">
    <div class="card-body"><h4>HTML5</h4><p>Core semantic markup.</p></div>
    <div class="card-footer">59 Chapters →</div>
  </div>
  <div class="card">
    <div class="card-body"><h4>Bootstrap 5</h4><p>Rapid responsive grids, UI cards, and accessible form components.</p></div>
    <div class="card-footer">25 Chapters →</div>
  </div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'গ্রিডের একই সারিতে থাকা সব কার্ডের উচ্চতা সমান রাখতে প্রতিটি `.card`-এ কোন ক্লাস যোগ করতে হয়?',
        questionEn: 'Which utility class keeps cards inside a Bootstrap grid row equal in height?',
        explanationBn:
          'প্রতিটি `.col`-এর ভেতরের `.card`-এ `.h-100` যোগ করলে সবাই কলামের সম্পূর্ণ উচ্চতা নেয়।',
        explanationEn:
          'Adding `.h-100` stretches each card to 100% of its grid cell height.',
        options: [
          { textBn: '.card-same', textEn: '.card-same', isCorrect: false },
          { textBn: '.h-100', textEn: '.h-100', isCorrect: true },
          { textBn: '.row-equal', textEn: '.row-equal', isCorrect: false },
          { textBn: '.align-bottom', textEn: '.align-bottom', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কার্ডের একদম ওপরে বসানো ছবির কোণাগুলো কার্ডের বর্ডারের সাথে মেলাতে কোন ক্লাস লাগে?',
        questionEn: 'Which class styles an image placed at the very top of a Bootstrap card?',
        explanationBn:
          '`.card-img-top` ছবির প্রস্থ ১০০% করে এবং ওপরের বাম ও ডান কোণায় কার্ডের মতো বর্ডার-রেডিয়াস দেয়।',
        explanationEn:
          '`.card-img-top` sets full width and applies top corner rounding to match the card.',
        options: [
          { textBn: '.card-img-top', textEn: '.card-img-top', isCorrect: true },
          { textBn: '.img-card', textEn: '.img-card', isCorrect: false },
          { textBn: '.top-avatar', textEn: '.top-avatar', isCorrect: false },
          { textBn: '.card-thumb', textEn: '.card-thumb', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'dropdowns-collapse',
    groupKey: 'bs-components',
    sortOrder: 12,
    titleBn: 'Bootstrap 5 ড্রপডাউন ও কলাপ্স',
    titleEn: 'Bootstrap 5 Dropdowns & Collapse',
    contentBn: `একসাথে অনেক লিংক বা প্রশ্নোত্তর (FAQ) দেখালে পেজ অযথা লম্বা হয়ে যায়। **Dropdown** দিয়ে মেনু গুছিয়ে রাখা যায়, আর **Collapse / Accordion** দিয়ে ক্লিক করলে কনটেন্ট খুলে-বন্ধ করে দেখানো যায় — তাও কোনো কাস্টম JS ছাড়াই!

## ১. ড্রপডাউন মেনু (\`data-bs-toggle="dropdown"\`)

\`\`\`text
<div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
    ভাষা বেছে নাও
  </button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#">বাংলা</a></li>
    <li><a class="dropdown-item" href="#">English</a></li>
  </ul>
</div>
\`\`\`

## ২. কলাপ্স ও অ্যাকর্ডিয়ন (\`data-bs-toggle="collapse"\`)

\`data-bs-target="#faq1"\` ব্যবহার করে নির্দিষ্ট আইডি-ওয়ালা সেকশন খুলে ও বন্ধ করা যায়। আর FAQ লিস্ট বানাতে **\`.accordion\`** ও **\`data-bs-parent\`** ব্যবহার করলে একটি খুললে বাকিগুলো আপনাআপনি বন্ধ হয়ে যায়।

[[note]]
ড্রপডাউন কাজ না করলে সবার আগে চেক করো তুমি \`bootstrap.bundle.min.js\` যুক্ত করেছ কি না — কারণ ড্রপডাউনের পজিশনিং-এর জন্য **Popper** দরকার।
[[/note]]

## TryIt: ইন্টারঅ্যাক্টিভ FAQ অ্যাকর্ডিয়ন ও ড্রপডাউন

প্রশ্নে ক্লিক করে উত্তর খুলে ও বন্ধ করে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .acc-item { border: 1px solid #dee2e6; border-radius: 8px; margin-bottom: 8px; overflow: hidden; }
  .acc-btn { width: 100%; text-align: left; background: #f8f9fa; border: none; padding: 12px 14px; font-weight: 600; font-size: 14px; cursor: pointer; display: flex; justify-content: space-between; }
  .acc-body { padding: 12px 14px; font-size: 13px; color: #495057; display: none; border-top: 1px solid #dee2e6; }
  .acc-item.open .acc-body { display: block; }
</style>

<div class="acc-item open">
  <button class="acc-btn" onclick="this.parentElement.classList.toggle('open')">Bootstrap 5 কি ফ্রি? <span>▾</span></button>
  <div class="acc-body">হ্যাঁ, এটি MIT লাইসেন্সের অধীনে সম্পূর্ণ ওপেন-সোর্স ও বিনামূল্যে ব্যবহারযোগ্য।</div>
</div>
<div class="acc-item">
  <button class="acc-btn" onclick="this.parentElement.classList.toggle('open')">এতে কি jQuery লাগে? <span>▾</span></button>
  <div class="acc-body">না, Bootstrap 5-এ jQuery পুরোপুরি বাদ দেওয়া হয়েছে।</div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Long menus and FAQ sections clutter a page fast. Bootstrap 5 gives you **Dropdowns** for compact action lists and **Collapse / Accordion** panels to toggle details on demand without writing custom JavaScript.

## 1. Dropdown Menus

\`\`\`text
<div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
    Choose Language
  </button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#">English</a></li>
    <li><a class="dropdown-item" href="#">Bangla</a></li>
  </ul>
</div>
\`\`\`

## 2. Collapse & Accordion

Point \`data-bs-target="#panelId"\` at any element with \`.collapse\`. Wrapping items in \`.accordion\` and passing \`data-bs-parent\` automatically closes the previous panel whenever a new one opens.

[[note]]
If a Bootstrap dropdown button clicks cleanly yet refuses to open, verify you loaded \`bootstrap.bundle.min.js\` rather than the non-bundle JS file—dropdowns rely on Popper inside the bundle.
[[/note]]

## TryIt: Interactive Accordion FAQ

Click either question below to toggle its answer panel:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .acc-item { border: 1px solid #dee2e6; border-radius: 8px; margin-bottom: 8px; overflow: hidden; }
  .acc-btn { width: 100%; text-align: left; background: #f8f9fa; border: none; padding: 12px 14px; font-weight: 600; font-size: 14px; cursor: pointer; display: flex; justify-content: space-between; }
  .acc-body { padding: 12px 14px; font-size: 13px; color: #495057; display: none; border-top: 1px solid #dee2e6; }
  .acc-item.open .acc-body { display: block; }
</style>

<div class="acc-item open">
  <button class="acc-btn" onclick="this.parentElement.classList.toggle('open')">Is Bootstrap 5 free? <span>▾</span></button>
  <div class="acc-body">Yes—it is open-source under the MIT license for personal and commercial sites.</div>
</div>
<div class="acc-item">
  <button class="acc-btn" onclick="this.parentElement.classList.toggle('open')">Does it need jQuery? <span>▾</span></button>
  <div class="acc-body">No. Bootstrap 5 runs completely on vanilla JavaScript.</div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Accordion-এ একটি প্যানেল খুললে অন্য খোলা প্যানেলটি স্বয়ংক্রিয়ভাবে বন্ধ করতে কোন অ্যাট্রিবিউট ব্যবহার হয়?',
        questionEn: 'Which attribute ensures only one accordion item stays open at a time?',
        explanationBn:
          'কলাপ্স এলিমেন্টে `data-bs-parent="#accordionId"` দিলে একই গ্রুপের আগের প্যানেলটি স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যায়।',
        explanationEn:
          'Setting `data-bs-parent="#accordionId"` links panels so opening one closes the others.',
        options: [
          { textBn: 'data-bs-parent', textEn: 'data-bs-parent', isCorrect: true },
          { textBn: 'data-bs-single', textEn: 'data-bs-single', isCorrect: false },
          { textBn: 'data-bs-solo', textEn: 'data-bs-solo', isCorrect: false },
          { textBn: 'data-bs-close', textEn: 'data-bs-close', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ড্রপডাউন মেনুর ভেতরের প্রতিটি লিংকে কোন ক্লাস দিতে হয়?',
        questionEn: 'Which class styles links inside a `.dropdown-menu` list?',
        explanationBn:
          'ড্রপডাউন মেনুর ভেতরের প্রতিটি লিংক বা বাটনে `.dropdown-item` ক্লাস ব্যবহার করা হয়।',
        explanationEn:
          'Links and action buttons inside `.dropdown-menu` take the `.dropdown-item` class.',
        options: [
          { textBn: '.menu-link', textEn: '.menu-link', isCorrect: false },
          { textBn: '.dropdown-item', textEn: '.dropdown-item', isCorrect: true },
          { textBn: '.nav-drop', textEn: '.nav-drop', isCorrect: false },
          { textBn: '.list-btn', textEn: '.list-btn', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'navs-tabs',
    groupKey: 'bs-components',
    sortOrder: 13,
    titleBn: 'Bootstrap 5 ন্যাভ ও ট্যাব',
    titleEn: 'Bootstrap 5 Navs & Tabs',
    contentBn: `প্রোফাইল সেটিংস, কোর্সের সিলেবাস বা প্রোডাক্ট ডিটেইলসে পেজ রিলোড না করেই একাধিক কনটেন্ট সেকশনের মধ্যে সুইচ করার সেরা উপায় হলো **Nav Tabs** এবং **Nav Pills**।

## ১. ট্যাব বনাম পিলস

| ক্লাস | ডিজাইন |
|---|---|
| \`.nav .nav-tabs\` | ওপরের ফোল্ডার ট্যাবের মতো বর্ডার ডিজাইন |
| \`.nav .nav-pills\` | সলিড রাউন্ডেড ব্যাকগ্রাউন্ডযুক্ত বাটন স্টাইল |
| \`.nav-justified\` / \`.nav-fill\` | পুরো রো জুড়ে সমান প্রস্থে ট্যাব ছড়ানো |

## ২. ডায়নামিক ট্যাব প্যানেল (\`data-bs-toggle="tab"\`)

\`\`\`text
<ul class="nav nav-pills mb-3" role="tablist">
  <li class="nav-item">
    <button class="nav-link active" data-bs-toggle="pill" data-bs-target="#tab1">সারসংক্ষেপ</button>
  </li>
  <li class="nav-item">
    <button class="nav-link" data-bs-toggle="pill" data-bs-target="#tab2">রিভিউ</button>
  </li>
</ul>
<div class="tab-content">
  <div class="tab-pane fade show active" id="tab1">কোর্সের মূল বিবরণ...</div>
  <div class="tab-pane fade" id="tab2">শিক্ষার্থীদের মতামত...</div>
</div>
\`\`\`

[[tip]]
প্রথম যে ট্যাব প্যানেলটি পেজ লোডেই দেখাবে তাতে **\`.show.active\`** দুটি ক্লাসই একসাথে রাখবে, আর বাটনে রাখবে **\`.active\`**।
[[/tip]]

## TryIt: ক্লিকেবল ট্যাব সুইচার

ট্যাবগুলোতে ক্লিক করে নিচের প্যানেল পরিবর্তন করে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .tabs { display: flex; gap: 6px; border-bottom: 1px solid #dee2e6; margin-bottom: 12px; }
  .tab { padding: 8px 14px; border: 1px solid transparent; border-bottom: none; border-radius: 6px 6px 0 0; background: transparent; cursor: pointer; font-weight: 600; color: #495057; }
  .tab.active { background: #fff; color: #0d6efd; border-color: #dee2e6; margin-bottom: -1px; }
  .pane { font-size: 14px; color: #212529; line-height: 1.5; }
</style>

<div class="tabs">
  <button class="tab active" onclick="showTab(0,this)">বিবরণ</button>
  <button class="tab" onclick="showTab(1,this)">কোড</button>
  <button class="tab" onclick="showTab(2,this)">রিভিউ</button>
</div>
<div class="pane" id="paneBox">Bootstrap 5 Nav Tabs পেজ রিলোড না করেই কনটেন্ট পরিবর্তন করে।</div>

<script>
  const texts = [
    'Bootstrap 5 Nav Tabs পেজ রিলোড না করেই কনটেন্ট পরিবর্তন করে।',
    'বাটনে data-bs-toggle="tab" এবং প্যানেলে .tab-pane ব্যবহার করো।',
    '১২০ জন শিক্ষার্থী এই লেসনে ৫-স্টার রেটিং দিয়েছে।'
  ];
  function showTab(i, btn){
    document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('paneBox').textContent = texts[i];
  }
</script>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Switching between Profile, Security, and Billing panels—or Overview and Reviews—without leaving the page makes interfaces feel snappy. Bootstrap's **Navs, Tabs, and Pills** wire this up cleanly.

## 1. Tabs vs Pills

| Class | Look |
|---|---|
| \`.nav .nav-tabs\` | Classic tabbed border along the active item |
| \`.nav .nav-pills\` | Solid rounded button styling for active items |
| \`.nav-fill\` / \`.nav-justified\` | Expands items to fill horizontal space |

## 2. Interactive Tab Content

\`\`\`text
<ul class="nav nav-pills mb-3" role="tablist">
  <li class="nav-item">
    <button class="nav-link active" data-bs-toggle="pill" data-bs-target="#tab1">Overview</button>
  </li>
  <li class="nav-item">
    <button class="nav-link" data-bs-toggle="pill" data-bs-target="#tab2">Reviews</button>
  </li>
</ul>
<div class="tab-content">
  <div class="tab-pane fade show active" id="tab1">Course overview...</div>
  <div class="tab-pane fade" id="tab2">Student reviews...</div>
</div>
\`\`\`

[[tip]]
Always keep both \`.show\` and \`.active\` on the initially visible \`.tab-pane\` when using \`.fade\`, otherwise the panel stays invisible at \`opacity: 0\`.
[[/tip]]

## TryIt: Interactive Tab Switcher

Click the tabs below to switch live panel content:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .tabs { display: flex; gap: 6px; border-bottom: 1px solid #dee2e6; margin-bottom: 12px; }
  .tab { padding: 8px 14px; border: 1px solid transparent; border-bottom: none; border-radius: 6px 6px 0 0; background: transparent; cursor: pointer; font-weight: 600; color: #495057; }
  .tab.active { background: #fff; color: #0d6efd; border-color: #dee2e6; margin-bottom: -1px; }
  .pane { font-size: 14px; color: #212529; line-height: 1.5; }
</style>

<div class="tabs">
  <button class="tab active" onclick="showTab(0,this)">Overview</button>
  <button class="tab" onclick="showTab(1,this)">Code</button>
  <button class="tab" onclick="showTab(2,this)">Reviews</button>
</div>
<div class="pane" id="paneBox">Bootstrap Nav Tabs swap content cleanly without full page reloads.</div>

<script>
  const texts = [
    'Bootstrap Nav Tabs swap content cleanly without full page reloads.',
    'Connect buttons with data-bs-toggle="tab" and target matching .tab-pane IDs.',
    'Rated 4.9/5 across 120 student projects.'
  ];
  function showTab(i, btn){
    document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('paneBox').textContent = texts[i];
  }
</script>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`.fade` যুক্ত কোনো `.tab-pane` প্রথমবার লোডেই দেখাতে চাইলে `.active`-এর সাথে আর কোন ক্লাস রাখতে হয়?',
        questionEn: 'When using `.fade` on `.tab-pane`, which class must accompany `.active` so the default pane is visible?',
        explanationBn:
          '`.fade` এলিমেন্টের ডিফল্ট opacity থাকে ০, তাই প্রথমবার দেখাতে `.show` ও `.active` দুটিই দরকার।',
        explanationEn:
          '`.fade` starts at `opacity: 0`, so the initial active pane needs `.show.active`.',
        options: [
          { textBn: '.visible', textEn: '.visible', isCorrect: false },
          { textBn: '.show', textEn: '.show', isCorrect: true },
          { textBn: '.open', textEn: '.open', isCorrect: false },
          { textBn: '.default', textEn: '.default', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'সলিড বাটন-স্টাইল ট্যাব নেভিগেশন বানাতে `.nav`-এর সাথে কোন ক্লাস ব্যবহার করা হয়?',
        questionEn: 'Which class converts a `.nav` list into rounded solid pill tabs?',
        explanationBn:
          '`.nav-pills` সক্রিয় ট্যাবকে সলিড রঙের পিল বাটন হিসেবে দেখায়।',
        explanationEn:
          '`.nav-pills` styles active navigation links as solid pill buttons.',
        options: [
          { textBn: '.nav-tabs', textEn: '.nav-tabs', isCorrect: false },
          { textBn: '.nav-pills', textEn: '.nav-pills', isCorrect: true },
          { textBn: '.nav-buttons', textEn: '.nav-buttons', isCorrect: false },
          { textBn: '.nav-cards', textEn: '.nav-cards', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'navbar',
    groupKey: 'bs-components',
    sortOrder: 14,
    titleBn: 'Bootstrap 5 নেভবার ও অফক্যানভাস',
    titleEn: 'Bootstrap 5 Navbar',
    contentBn: `মোবাইলে হ্যামবার্গার মেনু বাটন আর ল্যাপটপে পুরো নেভিগেশন লিংক সারি — এ কাজটি করার জন্য **Navbar** হলো Bootstrap-এর সবচেয়ে জনপ্রিয় কম্পোনেন্ট। চাইলে **Offcanvas** ব্যবহার করে সাইড স্লাইডার ড্রয়ারও যোগ করা যায়।

## রেসপন্সিভ নেভবারের মূল অংশ

\`\`\`text
<nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">DevSchool</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link active" href="#">হোম</a></li>
        <li class="nav-item"><a class="nav-link" href="#">কোর্স</a></li>
      </ul>
    </div>
  </div>
</nav>
\`\`\`

## কীভাবে ব্রেকপয়েন্ট ঠিক হয়?

- **\`.navbar-expand-lg\`**: \`≥992px\` স্ক্রিনে লিংকগুলো পাশাপাশি দেখায়, আর ছোট স্ক্রিনে **\`.navbar-toggler\`** (☰) বাটনের নিচে ভাঁজ করে রাখে।
- **\`.ms-auto\`**: Bootstrap 5-এ \`ml-auto\` বদলে **\`ms-auto\`** (*margin-start: auto*) হয়েছে — এটি মেনু লিংকগুলোকে ডানদিকে ঠেলে দেয়!

[[warn]]
Bootstrap 4-এর পুরোনো **\`ml-auto\`** বা **\`mr-auto\`** লিখলে Bootstrap 5-এ কাজ করবে না। মনে রাখার সহজ নিয়ম: left হলো **\`s\` (start)** এবং right হলো **\`e\` (end)**।
[[/warn]]

## TryIt: রেসপন্সিভ নেভবার টগল

মোবাইল টগল বাটনে (☰) ক্লিক করে মেনু খুলে ও বন্ধ করে দেখো:

\`\`\`html
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #f8fafc; }
  .nav { background: #212529; color: #fff; padding: 12px 16px; }
  .top { display: flex; justify-content: space-between; align-items: center; }
  .brand { font-weight: 800; color: #4ade80; text-decoration: none; }
  .toggler { background: transparent; border: 1px solid #495057; color: #fff; padding: 4px 10px; border-radius: 6px; cursor: pointer; font-size: 18px; }
  .links { display: none; flex-direction: column; gap: 8px; padding-top: 12px; }
  .links.show { display: flex; }
  .links a { color: #e9ecef; text-decoration: none; font-size: 14px; }
</style>

<nav class="nav">
  <div class="top">
    <a class="brand" href="#">DevSchool</a>
    <button class="toggler" onclick="document.getElementById('mLinks').classList.toggle('show')">☰</button>
  </div>
  <div class="links" id="mLinks">
    <a href="#">হোম</a>
    <a href="#">টিউটোরিয়াল</a>
    <a href="#">চ্যালেঞ্জ</a>
  </div>
</nav>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `A great header adapts automatically—showing full links on laptops while collapsing into a clean hamburger menu on phones. Bootstrap's **Navbar** handles this out of the box, and pairs easily with **Offcanvas** slide-out drawers.

## Standard Responsive Navbar

\`\`\`text
<nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">DevSchool</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Courses</a></li>
      </ul>
    </div>
  </div>
</nav>
\`\`\`

## How Expansion Works

- **\`.navbar-expand-lg\`**: Expands navigation links horizontally at \`>=992px\` and collapses them under the **\`.navbar-toggler\`** button below \`992px\`.
- **\`.ms-auto\`**: Logical *margin-start: auto* pushes links to the right edge cleanly (supporting both LTR and RTL layouts).

[[warn]]
Old Bootstrap 4 classes like \`ml-auto\` or \`mr-auto\` do nothing in Bootstrap 5. Always use logical directions: **\`ms-*\`** (start) and **\`me-*\`** (end).
[[/warn]]

## TryIt: Responsive Navbar Toggle

Click the hamburger button below to toggle the collapsible navigation drawer:

\`\`\`html
<style>
  body { margin: 0; font-family: system-ui, sans-serif; background: #f8fafc; }
  .nav { background: #212529; color: #fff; padding: 12px 16px; }
  .top { display: flex; justify-content: space-between; align-items: center; }
  .brand { font-weight: 800; color: #4ade80; text-decoration: none; }
  .toggler { background: transparent; border: 1px solid #495057; color: #fff; padding: 4px 10px; border-radius: 6px; cursor: pointer; font-size: 18px; }
  .links { display: none; flex-direction: column; gap: 8px; padding-top: 12px; }
  .links.show { display: flex; }
  .links a { color: #e9ecef; text-decoration: none; font-size: 14px; }
</style>

<nav class="nav">
  <div class="top">
    <a class="brand" href="#">DevSchool</a>
    <button class="toggler" onclick="document.getElementById('mLinks').classList.toggle('show')">☰</button>
  </div>
  <div class="links" id="mLinks">
    <a href="#">Home</a>
    <a href="#">Tutorials</a>
    <a href="#">Challenges</a>
  </div>
</nav>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Bootstrap 5 নেভবারে লিংকগুলোকে ডান দিকে ঠেলে দিতে Bootstrap 4-এর `ml-auto`-এর বদলে কোন ক্লাস ব্যবহৃত হয়?',
        questionEn: 'In Bootstrap 5, which class replaces `ml-auto` to push navbar links to the right?',
        explanationBn:
          'Bootstrap 5-এ left/right বদলে start/end ব্যবহার হয়, তাই সঠিক ক্লাস `.ms-auto` (`margin-inline-start: auto`)।',
        explanationEn:
          'Bootstrap 5 replaced `ml-auto` with `.ms-auto` (margin-start: auto).',
        options: [
          { textBn: '.mr-auto', textEn: '.mr-auto', isCorrect: false },
          { textBn: '.ms-auto', textEn: '.ms-auto', isCorrect: true },
          { textBn: '.float-end', textEn: '.float-end', isCorrect: false },
          { textBn: '.nav-right', textEn: '.nav-right', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`.navbar-expand-md` দিলে কোন স্ক্রিন সাইজ থেকে নেভবারের মেনু লিংকগুলো পুরোপুরি খুলে পাশাপাশি দেখাবে?',
        questionEn: 'Starting at what screen width does `.navbar-expand-md` expand collapsed navbar links horizontally?',
        explanationBn:
          '`md` ব্রেকপয়েন্ট হলো `≥768px`, তাই ৭৬৮ পিক্সেল বা তার বড় স্ক্রিনে লিংকগুলো পাশাপাশি দেখাবে।',
        explanationEn:
          'The `md` breakpoint starts at 768px, expanding the navbar from tablet widths upward.',
        options: [
          { textBn: '৫৭৬px থেকে', textEn: 'From 576px', isCorrect: false },
          { textBn: '৭৬৮px থেকে', textEn: 'From 768px', isCorrect: true },
          { textBn: '৯৯২px থেকে', textEn: 'From 992px', isCorrect: false },
          { textBn: '১২০০px থেকে', textEn: 'From 1200px', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'carousel-modal',
    groupKey: 'bs-components',
    sortOrder: 15,
    titleBn: 'Bootstrap 5 মডাল, ক্যারোসেল ও টোস্ট',
    titleEn: 'Bootstrap 5 Modal, Carousel & Toast',
    contentBn: `ডিলিট করার আগে কনফার্মেশন পপআপ দেখানো (**Modal**), ছবির স্লাইডার চালানো (**Carousel**), অথবা নিচের কোণায় ছোট নোটিফিকেশন ভাসানো (**Toast**) — Bootstrap 5-এ এই তিনটি কাজই প্রস্তুত কম্পোনেন্ট দিয়ে সহজে করা যায়।

## ১. কনফার্মেশন মডাল (Modal)

\`\`\`text
<button class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal">
  অ্যাকাউন্ট মুছো
</button>

<div class="modal fade" id="deleteModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">নিশ্চিত করবে?</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">এই কাজটি আর ফিরিয়ে আনা যাবে না।</div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">বাতিল</button>
        <button class="btn btn-danger">হ্যাঁ, মুছে ফেলো</button>
      </div>
    </div>
  </div>
</div>
\`\`\`

## ২. ক্যারোসেল ও টোস্ট (Carousel & Toast)

- **Carousel**: \`.carousel.slide\` ও ভেতরে \`.carousel-inner\` -> \`.carousel-item\` (প্রথম স্লাইডে \`.active\`)।
- **Toast**: হালকা নোটিফিকেশন ব্যানার, যা সাধারণত স্ক্রিনের নিচের-ডানে \`.position-fixed.bottom-0.end-0\` দিয়ে দেখানো হয়।

[[important]]
কোনো Modal-কে আরেকটা Modal-এর ভেতরে বসিয়ো না — Bootstrap একসাথে মাত্র একটি ওপেন Modal সাপোর্ট করে। মডালের ভেতর অতিরিক্ত স্ক্রল দরকার হলে **\`.modal-dialog-scrollable\`** ব্যবহার করো।
[[/important]]

## TryIt: লাইভ পপআপ মডাল ও স্লাইডার

নিচের বাটনে ক্লিক করে মডালটি খোলো অথবা স্লাইডারের ডান-বাম তীর চাপো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .btn { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
  .backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.55); display: none; align-items: center; justify-content: center; padding: 16px; }
  .backdrop.show { display: flex; }
  .modal-box { background: #fff; width: 100%; max-width: 340px; border-radius: 10px; overflow: hidden; box-shadow: 0 12px 32px rgba(0,0,0,.25); }
  .mh, .mf { padding: 12px 16px; background: #f8f9fa; display: flex; justify-content: space-between; align-items: center; }
  .mb { padding: 16px; font-size: 14px; color: #495057; }
</style>

<button class="btn" onclick="document.getElementById('m').classList.add('show')">মডাল খোলো</button>

<div class="backdrop" id="m">
  <div class="modal-box">
    <div class="mh"><strong>কনফার্মেশন</strong><button onclick="document.getElementById('m').classList.remove('show')">✕</button></div>
    <div class="mb">এটি একটি .modal-dialog-centered প্রিভিউ!</div>
    <div class="mf"><button class="btn" onclick="document.getElementById('m').classList.remove('show')">বন্ধ করো</button></div>
  </div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Confirming a delete action (**Modal**), cycling hero banners (**Carousel**), or popping a quiet status notice (**Toast**) all ship built into Bootstrap 5 with keyboard focus and Escape-key support.

## 1. Centered Confirmation Modal

\`\`\`text
<button class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal">
  Delete Account
</button>

<div class="modal fade" id="deleteModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Confirm Delete</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">This action cannot be undone.</div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
        <button class="btn btn-danger">Delete</button>
      </div>
    </div>
  </div>
</div>
\`\`\`

## 2. Carousel & Toast Basics

- **Carousel**: Wrap slides inside \`.carousel-inner\`, marking the initial slide with \`.carousel-item.active\`.
- **Toast**: Place lightweight feedback cards inside a fixed \`.toast-container.position-fixed.bottom-0.end-0.p-3\`.

[[important]]
Bootstrap does not support nested open modals—never trigger a second modal on top of an already open modal. For long modal forms, add \`.modal-dialog-scrollable\`.
[[/important]]

## TryIt: Interactive Centered Modal

Click the button below to open and dismiss the centered modal dialog:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .btn { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; }
  .backdrop { position: fixed; inset: 0; background: rgba(0,0,0,.55); display: none; align-items: center; justify-content: center; padding: 16px; }
  .backdrop.show { display: flex; }
  .modal-box { background: #fff; width: 100%; max-width: 340px; border-radius: 10px; overflow: hidden; box-shadow: 0 12px 32px rgba(0,0,0,.25); }
  .mh, .mf { padding: 12px 16px; background: #f8f9fa; display: flex; justify-content: space-between; align-items: center; }
  .mb { padding: 16px; font-size: 14px; color: #495057; }
</style>

<button class="btn" onclick="document.getElementById('m').classList.add('show')">Open Modal</button>

<div class="backdrop" id="m">
  <div class="modal-box">
    <div class="mh"><strong>Confirmation</strong><button onclick="document.getElementById('m').classList.remove('show')">✕</button></div>
    <div class="mb">Centered dialog mirroring .modal-dialog-centered.</div>
    <div class="mf"><button class="btn" onclick="document.getElementById('m').classList.remove('show')">Close</button></div>
  </div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Bootstrap Modal-কে স্ক্রিনের ঠিক মাঝখানে (vertically centered) দেখাতে `.modal-dialog`-এ কোন ক্লাস যোগ করা হয়?',
        questionEn: 'Which class vertically centers a `.modal-dialog` in the viewport?',
        explanationBn:
          '`.modal-dialog-centered` মডালটিকে স্ক্রিনের ওপর-নিচ মাঝখানে রাখে।',
        explanationEn:
          'Adding `.modal-dialog-centered` centers the dialog vertically on screen.',
        options: [
          { textBn: '.modal-middle', textEn: '.modal-middle', isCorrect: false },
          { textBn: '.modal-dialog-centered', textEn: '.modal-dialog-centered', isCorrect: true },
          { textBn: '.align-center', textEn: '.align-center', isCorrect: false },
          { textBn: '.modal-top-50', textEn: '.modal-top-50', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি Bootstrap Carousel-এ প্রথম স্লাইডটি দেখানোর জন্য `.carousel-item`-এর সাথে কোন ক্লাস অবশ্যই থাকতে হয়?',
        questionEn: 'Which class must be on at least one `.carousel-item` so the carousel is visible initially?',
        explanationBn:
          'কমপক্ষে একটি `.carousel-item`-এ `.active` না থাকলে পুরো ক্যারোসেল অদৃশ্য হয়ে থাকে।',
        explanationEn:
          'Without `.active` on one slide, the carousel renders nothing.',
        options: [
          { textBn: '.show', textEn: '.show', isCorrect: false },
          { textBn: '.first', textEn: '.first', isCorrect: false },
          { textBn: '.active', textEn: '.active', isCorrect: true },
          { textBn: '.slide-1', textEn: '.slide-1', isCorrect: false },
        ],
      },
    ],
  },
]
