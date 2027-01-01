import type { BootstrapChapterDef } from './types'

export const BOOTSTRAP_BATCH_02: BootstrapChapterDef[] = [
  {
    slug: 'colors',
    groupKey: 'bs-basics',
    sortOrder: 6,
    titleBn: 'Bootstrap 5 কালার ও ব্যাকগ্রাউন্ড',
    titleEn: 'Bootstrap 5 Colors',
    contentBn: `রঙের হেক্স কোড মুখস্থ না করেই Bootstrap-এর **Semantic Color Palette** (\`primary\`, \`success\`, \`danger\`, \`warning\`, \`info\`) দিয়ে বাটন, টেক্সট আর ব্যাজ সাজানো যায়।

## থিম কালারের মূল তালিকা

| থিম নাম | সাধারণ ব্যবহার |
|---|---|
| \`primary\` | মূল ব্র্যান্ড অ্যাকশন বা লিংক (নীল) |
| \`success\` | সফল স্টেট বা সেভ বাটন (সবুজ) |
| \`danger\` | ডিলিট বা ত্রুটি সতর্কতা (লাল) |
| \`warning\` | সতর্কীকরণ নোটিশ (হলুদ) |
| \`info\` / \`dark\` | তথ্যমূলক ব্যানার ও ডার্ক ব্যাকগ্রাউন্ড |

## টেক্সট, ব্যাকগ্রাউন্ড ও আধুনিক \`.text-bg-*\`

Bootstrap 5.2+ এ শুধু \`bg-primary text-white\` না লিখে এক ক্লাসেই **\`.text-bg-primary\`** লেখা যায় — এতে ব্যাকগ্রাউন্ডের সাথে ফন্টের রঙ (কনট্রাস্ট) স্বয়ংক্রিয়ভাবে ঠিক থাকে!

\`\`\`text
<p class="text-success fw-semibold">পেমেন্ট সফলভাবে সম্পন্ন হয়েছে।</p>
<div class="text-bg-warning p-3 rounded">সাবস্ক্রিপশন শীঘ্রই শেষ হবে।</div>
<div class="bg-primary-subtle text-primary-emphasis p-3 rounded mt-2">
  হালকা প্যাস্টেল ব্যাকগ্রাউন্ড (.bg-primary-subtle)
</div>
\`\`\`

[[tip]]
ব্যাকগ্রাউন্ডের ওপর লেখা যেন চোখে না লাগে সেজন্য Bootstrap 5.3-এ \`.bg-success-subtle\` + \`.text-success-emphasis\` জুটি ব্যবহার করো — ডার্ক মোডেও দারুণ কাজ করে।
[[/tip]]

## TryIt: Semantic কালার সোয়াচ

নিচের রঙিন কার্ড ও ব্যাজগুলো চালিয়ে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 18px; font-family: system-ui, sans-serif; background: #fff; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; }
  .chip { padding: 12px; border-radius: 8px; font-size: 13px; font-weight: 700; }
  .primary { background: #0d6efd; color: #fff; }
  .success { background: #198754; color: #fff; }
  .warning { background: #ffc107; color: #000; }
  .danger { background: #dc3545; color: #fff; }
  .subtle { background: #cfe2ff; color: #052c65; border: 1px solid #9ec5fe; }
</style>

<div class="grid">
  <div class="chip primary">.text-bg-primary</div>
  <div class="chip success">.text-bg-success</div>
  <div class="chip warning">.text-bg-warning</div>
  <div class="chip danger">.text-bg-danger</div>
  <div class="chip subtle">.bg-primary-subtle</div>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Instead of guessing hex codes across every page, Bootstrap 5 gives you meaningful semantic colors—\`primary\`, \`success\`, \`danger\`, \`warning\`, and \`info\`—that stay consistent across buttons, alerts, and text.

## Core Theme Colors

| Token | Typical Role |
|---|---|
| \`primary\` | Main brand actions & links (blue) |
| \`success\` | Confirmations & positive status (green) |
| \`danger\` | Destructive actions & errors (red) |
| \`warning\` | Caution states (amber) |
| \`info\` / \`dark\` | Neutral highlights & dark surfaces |

## Text, Background & \`.text-bg-*\`

In modern Bootstrap 5, \`.text-bg-warning\` sets both the background and an accessible contrasting text color in one class—no more dark text accidentally hidden on dark backgrounds.

\`\`\`text
<p class="text-success fw-semibold">Payment confirmed.</p>
<div class="text-bg-warning p-3 rounded">Your trial ends in 2 days.</div>
<div class="bg-primary-subtle text-primary-emphasis p-3 rounded mt-2">
  Soft pastel surface with guaranteed contrast.
</div>
\`\`\`

[[tip]]
Pairing \`.bg-success-subtle\` with \`.text-success-emphasis\` gives you calm, modern badge and banner surfaces that adapt cleanly in dark mode too.
[[/tip]]

## TryIt: Semantic Palette Swatches

Run the snippet to preview solid \`.text-bg-*\` tokens alongside a subtle tinted surface:

\`\`\`html
<style>
  body { margin: 0; padding: 18px; font-family: system-ui, sans-serif; background: #fff; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; }
  .chip { padding: 12px; border-radius: 8px; font-size: 13px; font-weight: 700; }
  .primary { background: #0d6efd; color: #fff; }
  .success { background: #198754; color: #fff; }
  .warning { background: #ffc107; color: #000; }
  .danger { background: #dc3545; color: #fff; }
  .subtle { background: #cfe2ff; color: #052c65; border: 1px solid #9ec5fe; }
</style>

<div class="grid">
  <div class="chip primary">.text-bg-primary</div>
  <div class="chip success">.text-bg-success</div>
  <div class="chip warning">.text-bg-warning</div>
  <div class="chip danger">.text-bg-danger</div>
  <div class="chip subtle">.bg-primary-subtle</div>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'Bootstrap 5-এ ব্যাকগ্রাউন্ড এবং তার সাথে মানানসই কনট্রাস্ট টেক্সট কালার একসাথে সেট করার ক্লাস কোনটি?',
        questionEn: 'Which helper sets both a theme background color and a contrasting foreground text color at once?',
        explanationBn:
          '`.text-bg-*` (যেমন `.text-bg-warning` বা `.text-bg-dark`) ব্যাকগ্রাউন্ডের পাশাপাশি পড়ার উপযোগী টেক্সট কালারও স্বয়ংক্রিয়ভাবে সেট করে।',
        explanationEn:
          '`.text-bg-*` helpers set both `background-color` and an accessible contrasting text color automatically.',
        options: [
          { textBn: '.bg-only-*', textEn: '.bg-only-*', isCorrect: false },
          { textBn: '.text-bg-*', textEn: '.text-bg-*', isCorrect: true },
          { textBn: '.color-auto-*', textEn: '.color-auto-*', isCorrect: false },
          { textBn: '.fill-*', textEn: '.fill-*', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ডিলিট বা বিপজ্জনক কোনো সতর্কতা দেখাতে সাধারণত কোন Bootstrap থিম কালার ব্যবহার করা হয়?',
        questionEn: 'Which Bootstrap semantic color token represents errors or destructive actions?',
        explanationBn:
          'ত্রুটি বা ডিলিট বাটনের মতো কাজের জন্য `danger` (লাল রঙ) ব্যবহার করা হয়।',
        explanationEn:
          '`danger` renders Bootstrap’s red semantic palette for errors and destructive actions.',
        options: [
          { textBn: 'info', textEn: 'info', isCorrect: false },
          { textBn: 'success', textEn: 'success', isCorrect: false },
          { textBn: 'danger', textEn: 'danger', isCorrect: true },
          { textBn: 'light', textEn: 'light', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'tables',
    groupKey: 'bs-basics',
    sortOrder: 7,
    titleBn: 'Bootstrap 5 টেবিল',
    titleEn: 'Bootstrap 5 Tables',
    contentBn: `সাধারণ HTML \`<table>\`-এ শুধু একটি ক্লাস **\`.table\`** যোগ করলেই পরিষ্কার প্যাডিং, নিচের বর্ডার ও সুন্দর টাইপোগ্রাফি চলে আসে। এরপর দরকার মতো স্ট্রাইপ, হোভার বা রেসপন্সিভ র‍্যাপার যোগ করা যায়।

## জনপ্রিয় টেবিল মডিফায়ার ক্লাস

| ক্লাস | কাজ |
|---|---|
| \`.table\` | বেস Bootstrap টেবিল স্টাইল (অবশ্যই দিতে হবে) |
| \`.table-striped\` | প্রতি জোড়/বিজোড় সারিতে হালকা জেব্রা দাগ |
| \`.table-hover\` | মাউস নিয়ে গেলে সারি হাইলাইট হয় |
| \`.table-bordered\` / \`.table-sm\` | চারপাশে বর্ডার ও কমপ্যাক্ট প্যাডিং |
| \`.table-responsive\` | মোবাইলে টেবিল না ভেঙে হরাইজন্টাল স্ক্রল তৈরি করে |

\`\`\`text
<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <thead class="table-dark">
      <tr>
        <th>নাম</th>
        <th>কোর্স</th>
        <th>অবস্থা</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>আরিফ</td>
        <td>Bootstrap 5</td>
        <td><span class="badge text-bg-success">সম্পন্ন</span></td>
      </tr>
    </tbody>
  </table>
</div>
\`\`\`

[[important]]
বড় টেবিলকে অবশ্যই \`<div class="table-responsive">...</div>\`-এর ভেতরে রাখো — তা না হলে ছোট ফোন স্ক্রিনে টেবিল পুরো পেজ ডানে ঠেলে ভেঙে দেবে!
[[/important]]

## TryIt: স্ট্রাইপড ও হোভার টেবিল

মাউস সারির ওপর নিয়ে যাও এবং টেবিল হেডার ও ব্যাজ দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .table-wrap { overflow-x: auto; border: 1px solid #dee2e6; border-radius: 8px; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  thead { background: #212529; color: #fff; text-align: left; }
  th, td { padding: 10px 14px; border-bottom: 1px solid #dee2e6; }
  tbody tr:nth-child(odd) { background: #f8f9fa; }
  tbody tr:hover { background: #e9f2ff; }
  .badge { padding: 3px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #198754; color: #fff; }
</style>

<div class="table-wrap">
  <table>
    <thead>
      <tr><th>শিক্ষার্থী</th><th>কোর্স</th><th>অগ্রগতি</th></tr>
    </thead>
    <tbody>
      <tr><td>তানিয়া</td><td>Bootstrap 5</td><td><span class="badge">৯০%</span></td></tr>
      <tr><td>রাফি</td><td>HTML ও CSS</td><td><span class="badge">১০০%</span></td></tr>
      <tr><td>সাদিয়া</td><td>JavaScript</td><td><span class="badge">৭৫%</span></td></tr>
    </tbody>
  </table>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Adding a single \`.table\` class turns a plain HTML \`<table>\` into a crisp, readable data table with subtle dividers and balanced cell padding. From there, modifier classes let you layer stripes, hover highlights, and mobile scrolling.

## Essential Table Classes

| Class | Effect |
|---|---|
| \`.table\` | Base Bootstrap table styling (required first) |
| \`.table-striped\` | Alternating zebra rows for easier scanning |
| \`.table-hover\` | Highlights the row under the user's cursor |
| \`.table-sm\` / \`.table-bordered\` | Tighter cell padding or full grid borders |
| \`.table-responsive\` | Wraps wide tables in smooth horizontal scroll on small screens |

\`\`\`text
<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <thead class="table-dark">
      <tr>
        <th>Student</th>
        <th>Track</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Nadia</td>
        <td>Bootstrap 5</td>
        <td><span class="badge text-bg-success">Done</span></td>
      </tr>
    </tbody>
  </table>
</div>
\`\`\`

[[important]]
Always wrap data tables inside \`<div class="table-responsive">\` so wide columns scroll horizontally on mobile instead of breaking your page layout.
[[/important]]

## TryIt: Striped & Hoverable Data Table

Hover over the rows below to preview \`.table-striped\`, \`.table-hover\`, and a dark header:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .table-wrap { overflow-x: auto; border: 1px solid #dee2e6; border-radius: 8px; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  thead { background: #212529; color: #fff; text-align: left; }
  th, td { padding: 10px 14px; border-bottom: 1px solid #dee2e6; }
  tbody tr:nth-child(odd) { background: #f8f9fa; }
  tbody tr:hover { background: #e9f2ff; }
  .badge { padding: 3px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #198754; color: #fff; }
</style>

<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Student</th><th>Track</th><th>Progress</th></tr>
    </thead>
    <tbody>
      <tr><td>Nadia</td><td>Bootstrap 5</td><td><span class="badge">90%</span></td></tr>
      <tr><td>Karim</td><td>HTML & CSS</td><td><span class="badge">100%</span></td></tr>
      <tr><td>Rohan</td><td>JavaScript</td><td><span class="badge">75%</span></td></tr>
    </tbody>
  </table>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ছোট মোবাইল স্ক্রিনে বড় টেবিল যেন পেজের ডিজাইন না ভাঙে, সেজন্য টেবিলকে কোন ডিভ-এর ভেতরে রাখতে হয়?',
        questionEn: 'Which wrapper class prevents wide tables from overflowing mobile screens?',
        explanationBn:
          '`.table-responsive` ক্লাসযুক্ত `<div>`-এর ভেতরে টেবিল রাখলে প্রয়োজনে শুধু টেবিলটি ডানে-বামে স্ক্রল হয়।',
        explanationEn:
          'Wrapping the table in `.table-responsive` enables clean horizontal scrolling on narrow viewports.',
        options: [
          { textBn: '.table-mobile', textEn: '.table-mobile', isCorrect: false },
          { textBn: '.table-responsive', textEn: '.table-responsive', isCorrect: true },
          { textBn: '.table-fit', textEn: '.table-fit', isCorrect: false },
          { textBn: '.table-collapse', textEn: '.table-collapse', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'টেবিলের এক সারি পর পর আলাদা হালকা রঙ দিতে `.table`-এর সাথে কোন ক্লাস যোগ করা হয়?',
        questionEn: 'Which modifier adds alternating zebra-striped shading to table rows?',
        explanationBn:
          '`.table-striped` প্রতিটি বিজোড় সারিতে হালকা ব্যাকগ্রাউন্ড যোগ করে বড় টেবিল পড়া সহজ করে।',
        explanationEn:
          '`.table-striped` adds subtle alternating background shading across rows.',
        options: [
          { textBn: '.table-zebra', textEn: '.table-zebra', isCorrect: false },
          { textBn: '.table-rows', textEn: '.table-rows', isCorrect: false },
          { textBn: '.table-striped', textEn: '.table-striped', isCorrect: true },
          { textBn: '.table-alt', textEn: '.table-alt', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'images-alerts',
    groupKey: 'bs-components',
    sortOrder: 8,
    titleBn: 'Bootstrap 5 ইমেজ ও অ্যালার্ট',
    titleEn: 'Bootstrap 5 Images & Alerts',
    contentBn: `ওয়েবসাইটে ছবিকে রেসপন্সিভ করতে এবং ইউজারকে তাৎক্ষণিক ফিডব্যাক (যেমন ফর্ম সাবমিট সফল বা ভুল) দেখাতে Bootstrap-এর ইমেজ ইউটিলিটি আর **Alert** কম্পোনেন্ট দারুণ কার্যকর।

## ১. রেসপন্সিভ ইমেজ ক্লাস

- **\`.img-fluid\`**: \`max-width: 100%; height: auto;\` দেয় — ফলে ছবি কখনো কলাম থেকে বাইরে বের হয় না।
- **\`.rounded\`** / **\`.rounded-circle\`**: কোণা গোল করা বা প্রোফাইল অ্যাভাটার গোল বানানো।
- **\`.img-thumbnail\`**: ছবির চারপাশে \`1px\` পরিচ্ছন্ন ফ্রেম দেয়।

## ২. Dismissible Alerts (বন্ধ করা যায় এমন নোটিশ)

\`\`\`text
<div class="alert alert-success alert-dismissible fade show" role="alert">
  <strong>অভিনন্দন!</strong> তোমার প্রোফাইল আপডেট হয়েছে।
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
\`\`\`

[[tip]]
অ্যালার্টের ভেতরে কোনো লিংক দিলে তাতে **\`.alert-link\`** ক্লাস যোগ করো — এতে লিংকের রঙ অ্যালার্ট বক্সের রঙের সাথে নিখুঁতভাবে মিশে যাবে।
[[/tip]]

## TryIt: গোলাকার অ্যাভাটার ও ক্লোজেবল অ্যালার্ট

নিচের **×** বাটনে ক্লিক করে অ্যালার্টটি বন্ধ করা টেস্ট করো:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .card { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
  .avatar { width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, #0d6efd, #20c997); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 20px; }
  .alert { position: relative; padding: 12px 40px 12px 14px; border-radius: 8px; background: #d1e7dd; color: #0a3622; border: 1px solid #a3cfbb; font-size: 14px; }
  .close-btn { position: absolute; right: 10px; top: 8px; border: none; background: transparent; font-size: 18px; cursor: pointer; color: #0a3622; }
</style>

<div class="card">
  <div class="avatar">DS</div>
  <div><strong>DevSchool</strong><br><small style="color:#6c757d">.rounded-circle অ্যাভাটার</small></div>
</div>

<div class="alert" id="noteBox">
  <strong>সফল!</strong> সেটিংস সেভ হয়েছে।
  <button class="close-btn" onclick="document.getElementById('noteBox').style.display='none'">×</button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Making images scale gracefully across screen widths and showing clear feedback banners are two everyday UI jobs Bootstrap 5 handles with tiny, memorable classes.

## 1. Image Utility Classes

- **\`.img-fluid\`**: Applies \`max-width: 100%; height: auto;\` so images never overflow their column.
- **\`.rounded\`** / **\`.rounded-circle\`**: Rounds image corners or turns square photos into circular avatars.
- **\`.img-thumbnail\`**: Adds a crisp 1px outer frame.

## 2. Dismissible Alerts

\`\`\`text
<div class="alert alert-success alert-dismissible fade show" role="alert">
  <strong>Saved!</strong> Your profile changes are live.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
\`\`\`

[[tip]]
When placing an anchor tag inside an alert box, give it \`class="alert-link"\` so its text color matches the surrounding alert theme automatically.
[[/tip]]

## TryIt: Circular Avatar & Dismissible Alert

Click the close button on the banner below to test dismiss behavior:

\`\`\`html
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #fff; }
  .card { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
  .avatar { width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, #0d6efd, #20c997); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 20px; }
  .alert { position: relative; padding: 12px 40px 12px 14px; border-radius: 8px; background: #d1e7dd; color: #0a3622; border: 1px solid #a3cfbb; font-size: 14px; }
  .close-btn { position: absolute; right: 10px; top: 8px; border: none; background: transparent; font-size: 18px; cursor: pointer; color: #0a3622; }
</style>

<div class="card">
  <div class="avatar">DS</div>
  <div><strong>DevSchool</strong><br><small style="color:#6c757d">.rounded-circle avatar</small></div>
</div>

<div class="alert" id="noteBox">
  <strong>Saved!</strong> Preferences updated cleanly.
  <button class="close-btn" onclick="document.getElementById('noteBox').style.display='none'">×</button>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'যেকোনো কলামের ভেতরে ছবিকে রেসপন্সিভ (`max-width: 100%; height: auto;`) করার Bootstrap ক্লাস কোনটি?',
        questionEn: 'Which class makes an `<img>` scale responsively (`max-width: 100%; height: auto;`)?',
        explanationBn:
          '`.img-fluid` ছবিটিকে কলামের প্রস্থের মধ্যে সীমাবদ্ধ রাখে এবং উচ্চতা অনুপাত অনুযায়ী ঠিক রাখে।',
        explanationEn:
          '`.img-fluid` scales images proportionally without overflowing parent containers.',
        options: [
          { textBn: '.img-responsive', textEn: '.img-responsive', isCorrect: false },
          { textBn: '.img-fluid', textEn: '.img-fluid', isCorrect: true },
          { textBn: '.img-fit', textEn: '.img-fit', isCorrect: false },
          { textBn: '.img-thumb', textEn: '.img-thumb', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি Bootstrap 5 Alert-এ ক্লিক করলে সেটি বন্ধ করার জন্য `.btn-close` বাটনে কোন অ্যাট্রিবিউট দিতে হয়?',
        questionEn: 'Which data attribute triggers closing a Bootstrap 5 alert when clicking `.btn-close`?',
        explanationBn:
          'Bootstrap 5-এ প্রতিটি ইন্টারঅ্যাক্টিভ অ্যাট্রিবিউটে `bs-` প্রিফিক্স থাকে, তাই সঠিক অ্যাট্রিবিউট হলো `data-bs-dismiss="alert"`।',
        explanationEn:
          'Bootstrap 5 namespaced all data attributes with `bs-`, making `data-bs-dismiss="alert"` the trigger.',
        options: [
          { textBn: 'data-dismiss="alert"', textEn: 'data-dismiss="alert"', isCorrect: false },
          { textBn: 'data-bs-dismiss="alert"', textEn: 'data-bs-dismiss="alert"', isCorrect: true },
          { textBn: 'data-close="true"', textEn: 'data-close="true"', isCorrect: false },
          { textBn: 'aria-dismiss="alert"', textEn: 'aria-dismiss="alert"', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'buttons-badges',
    groupKey: 'bs-components',
    sortOrder: 9,
    titleBn: 'Bootstrap 5 বাটন ও ব্যাজ',
    titleEn: 'Bootstrap 5 Buttons & Badges',
    contentBn: `বাটন আর ব্যাজ হলো ইউজার ইন্টারফেসের সবচেয়ে বেশি ব্যবহৃত দুটি অংশ। Bootstrap 5-এ **\`.btn\`** ক্লাসের সাথে রঙ বা আউটলাইন ভ্যারিয়েন্ট যোগ করে মুহূর্তেই পেশাদার বাটন তৈরি করা যায়।

## ১. বাটন ভ্যারিয়েন্ট ও সাইজ

| ক্লাস | রূপ |
|---|---|
| \`.btn .btn-primary\` | সলিড নীল প্রাইমারি বাটন |
| \`.btn .btn-outline-success\` | ট্রান্সপারেন্ট ব্যাকগ্রাউন্ড, হোভার করলে সবুজ হয় |
| \`.btn-lg\` / \`.btn-sm\` | বড় বা ছোট বাটন সাইজ |
| \`.btn-group\` | একাধিক বাটনকে এক সারিতে জুড়ে সেগমেন্ট কন্ট্রোল বানায় |

## ২. ব্যাজ (\`.badge\`)

নোটিফিকেশন কাউন্ট বা স্ট্যাটাস ট্যাগ দেখাতে **\`.badge\`** + **\`.text-bg-*\`** (এবং চাইলে **\`.rounded-pill\`**) ব্যবহার করা হয়:

\`\`\`text
<button type="button" class="btn btn-primary position-relative">
  বার্তা
  <span class="badge text-bg-danger rounded-pill ms-1">4</span>
</button>
\`\`\`

[[warn]]
কখনোই শুধু \`.btn-primary\` লিখে \`.btn\` বাদ দিয়ো না — কারণ প্যাডিং, ফন্ট-অ্যালাইনমেন্ট ও কার্সর আসে বেস **\`.btn\`** ক্লাস থেকে।
[[/warn]]

## TryIt: সলিড, আউটলাইন বাটন ও ব্যাজ

নিচের বাটনগুলোতে মাউস হোভার ও ক্লিক করে কাউন্ট বাড়িয়ে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 18px; font-family: system-ui, sans-serif; background: #fff; }
  .row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
  .btn { padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer; transition: .15s; border: 1px solid transparent; }
  .btn-primary { background: #0d6efd; color: #fff; }
  .btn-outline-success { background: transparent; color: #198754; border-color: #198754; }
  .btn-outline-success:hover { background: #198754; color: #fff; }
  .badge { display: inline-block; margin-left: 6px; padding: 2px 8px; border-radius: 999px; background: #dc3545; color: #fff; font-size: 12px; }
</style>

<div class="row">
  <button class="btn btn-primary" onclick="const b=this.querySelector('.badge');b.textContent=Number(b.textContent)+1">
    ইনবক্স <span class="badge">3</span>
  </button>
  <button class="btn btn-outline-success">.btn-outline-success</button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Buttons drive every user action, and badges surface status counts right beside them. Bootstrap 5 lets you mix solid fills, crisp outline borders, button groups, and pill badges cleanly.

## 1. Button Variants & Sizing

| Classes | Result |
|---|---|
| \`.btn .btn-primary\` | Solid filled primary button |
| \`.btn .btn-outline-success\` | Outlined button that fills on hover |
| \`.btn-lg\` / \`.btn-sm\` | Larger hero CTA or compact toolbar button |
| \`.btn-group\` | Joins related buttons into a segmented bar |

## 2. Pill Badges

Combine **\`.badge\`** with **\`.text-bg-*\`** (and optional **\`.rounded-pill\`**) for unread counts or labels:

\`\`\`text
<button type="button" class="btn btn-primary">
  Messages <span class="badge text-bg-danger rounded-pill ms-1">4</span>
</button>
\`\`\`

[[warn]]
Never write \`class="btn-primary"\` without the base \`btn\` class—padding, border-radius, alignment, and pointer styles all live on \`.btn\`.
[[/warn]]

## TryIt: Interactive Button & Badge Counter

Click the inbox button below to increment its unread badge counter:

\`\`\`html
<style>
  body { margin: 0; padding: 18px; font-family: system-ui, sans-serif; background: #fff; }
  .row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
  .btn { padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer; transition: .15s; border: 1px solid transparent; }
  .btn-primary { background: #0d6efd; color: #fff; }
  .btn-outline-success { background: transparent; color: #198754; border-color: #198754; }
  .btn-outline-success:hover { background: #198754; color: #fff; }
  .badge { display: inline-block; margin-left: 6px; padding: 2px 8px; border-radius: 999px; background: #dc3545; color: #fff; font-size: 12px; }
</style>

<div class="row">
  <button class="btn btn-primary" onclick="const b=this.querySelector('.badge');b.textContent=Number(b.textContent)+1">
    Inbox <span class="badge">3</span>
  </button>
  <button class="btn btn-outline-success">.btn-outline-success</button>
</div>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বর্ডারসহ ট্রান্সপারেন্ট বাটন (হোভার করলে সলিড রঙ হবে) বানাতে কোন ক্লাস ব্যবহার করা হয়?',
        questionEn: 'Which class creates a transparent button with a colored border that fills on hover?',
        explanationBn:
          '`.btn-outline-*` (যেমন `.btn-outline-primary` বা `.btn-outline-success`) আউটলাইন বাটন তৈরি করে।',
        explanationEn:
          '`.btn-outline-*` classes produce outlined buttons that transition to solid fills on hover.',
        options: [
          { textBn: '.btn-border-primary', textEn: '.btn-border-primary', isCorrect: false },
          { textBn: '.btn-outline-primary', textEn: '.btn-outline-primary', isCorrect: true },
          { textBn: '.btn-ghost-primary', textEn: '.btn-ghost-primary', isCorrect: false },
          { textBn: '.btn-light-primary', textEn: '.btn-light-primary', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি `.badge`-কে পুরোপুরি ক্যাপসুল বা পিল-আকৃতির করতে সাথে কোন ক্লাস যোগ করা হয়?',
        questionEn: 'Which utility class turns a `.badge` into a pill-shaped capsule?',
        explanationBn:
          '`.rounded-pill` ক্লাস বর্ডার-রেডিয়াস বাড়িয়ে ব্যাজ বা বাটনকে পিল আকার দেয়।',
        explanationEn:
          '`.rounded-pill` applies a large pill border-radius to badges and buttons.',
        options: [
          { textBn: '.rounded-pill', textEn: '.rounded-pill', isCorrect: true },
          { textBn: '.badge-circle', textEn: '.badge-circle', isCorrect: false },
          { textBn: '.pill-sm', textEn: '.pill-sm', isCorrect: false },
          { textBn: '.rounded-0', textEn: '.rounded-0', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'progress-spinners',
    groupKey: 'bs-components',
    sortOrder: 10,
    titleBn: 'Bootstrap 5 প্রোগ্রেস বার ও স্পিনার',
    titleEn: 'Bootstrap 5 Progress Bars & Spinners',
    contentBn: `ফাইল আপলোড, কোর্স কমপ্লিশন বা ডাটা লোডিং অবস্থার ফিডব্যাক দেখাতে Bootstrap 5-এ রয়েছে **Progress Bars** আর CSS-নির্ভর **Spinners** — এগুলোর জন্য আলাদা কোনো JavaScript-ও লাগে না!

## ১. প্রোগ্রেস বার (\`.progress\` + \`.progress-bar\`)

Bootstrap 5.3-এ \`role="progressbar"\` আউটার \`.progress\`-এ রাখা হয় এবং ভেতরের \`.progress-bar\`-এ প্রস্থ (যেমন \`style="width: 70%"\`) দেওয়া হয়:

\`\`\`text
<div class="progress" role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped progress-bar-animated bg-success" style="width: 70%">
    70%
  </div>
</div>
\`\`\`

## ২. লোডিং স্পিনার (\`.spinner-border\` ও \`.spinner-grow\`)

- **\`.spinner-border\`**: ঘূর্ণায়মান বৃত্তাকার স্পিনার
- **\`.spinner-grow\`**: স্পন্দনশীল (pulsing) গোল ডট স্পিনার
- সাথে **\`.spinner-border-sm\`** দিলে বাটনের ভেতরে ছোট লোডার হিসেবেও ফিট হয়ে যায়!

[[tip]]
স্ক্রিন রিডার ব্যবহারকারীদের জন্য স্পিনারের ভেতরে \`<span class="visually-hidden">Loading...</span>\` অবশ্যই রাখবে, যাতে দৃষ্টিপ্রতিবন্ধী ইউজারও বুঝতে পারেন পেজ লোড হচ্ছে।
[[/tip]]

## TryIt: প্রোগ্রেস বার ও বাটন স্পিনার

নিচের **+15% বাড়াও** বাটনে ক্লিক করে প্রোগ্রেস বারটি জীবন্তভাবে বাড়িয়ে দেখো:

\`\`\`html
<style>
  body { margin: 0; padding: 18px; font-family: system-ui, sans-serif; background: #fff; }
  .progress { height: 22px; background: #e9ecef; border-radius: 999px; overflow: hidden; margin-bottom: 14px; }
  .bar { height: 100%; width: 45%; background: #198754; color: #fff; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; transition: width .3s ease; }
  .row { display: flex; align-items: center; gap: 12px; }
  .btn { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
  .spin { width: 15px; height: 15px; border: 2px solid rgba(255,255,255,.35); border-top-color: #fff; border-radius: 50%; animation: sp .7s linear infinite; }
  @keyframes sp { to { transform: rotate(360deg); } }
</style>

<div class="progress"><div class="bar" id="pBar">45%</div></div>
<div class="row">
  <button class="btn" onclick="const b=document.getElementById('pBar');const w=Math.min(100,parseInt(b.style.width||45)+15);b.style.width=w+'%';b.textContent=w+'%'">
    <span class="spin"></span> +15% অগ্রগতি বাড়াও
  </button>
</div>
\`\`\`

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Progress bars and spinners give users instant confidence that an upload, download, or course module is moving forward—and in Bootstrap 5 both are powered purely by HTML and CSS.

## 1. Progress Bars

Place \`role="progressbar"\` and \`aria-*\` attributes on the outer \`.progress\` container and set the width on the inner \`.progress-bar\`:

\`\`\`text
<div class="progress" role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped progress-bar-animated bg-success" style="width: 70%">
    70%
  </div>
</div>
\`\`\`

## 2. CSS Spinners

- **\`.spinner-border\`**: Classic rotating border spinner.
- **\`.spinner-grow\`**: Smooth pulsing circle indicator.
- Add **\`.spinner-border-sm\`** to embed a compact loader right inside a submit button.

[[tip]]
Keep \`<span class="visually-hidden">Loading...</span>\` inside every standalone spinner so assistive technologies announce the loading state clearly.
[[/tip]]

## TryIt: Animated Progress & Button Spinner

Click the button below to advance the progress bar smoothly:

\`\`\`html
<style>
  body { margin: 0; padding: 18px; font-family: system-ui, sans-serif; background: #fff; }
  .progress { height: 22px; background: #e9ecef; border-radius: 999px; overflow: hidden; margin-bottom: 14px; }
  .bar { height: 100%; width: 45%; background: #198754; color: #fff; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; transition: width .3s ease; }
  .btn { padding: 8px 14px; border: none; border-radius: 6px; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
  .spin { width: 15px; height: 15px; border: 2px solid rgba(255,255,255,.35); border-top-color: #fff; border-radius: 50%; animation: sp .7s linear infinite; }
  @keyframes sp { to { transform: rotate(360deg); } }
</style>

<div class="progress"><div class="bar" id="pBar">45%</div></div>
<button class="btn" onclick="const b=document.getElementById('pBar');const w=Math.min(100,parseInt(b.style.width||45)+15);b.style.width=w+'%';b.textContent=w+'%'">
  <span class="spin"></span> Advance +15%
</button>
\`\`\`

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাটনের ভেতরে ছোট আকারের ঘূর্ণায়মান স্পিনার বসাতে কোন দুটি ক্লাস একসাথে ব্যবহৃত হয়?',
        questionEn: 'Which pair of classes renders a compact rotating spinner suitable inside a button?',
        explanationBn:
          '`.spinner-border` এবং `.spinner-border-sm` একসাথে দিলে ছোট আকারের স্পিনার তৈরি হয়।',
        explanationEn:
          'Combining `.spinner-border` with `.spinner-border-sm` scales the spinner to button size.',
        options: [
          { textBn: '.spinner-border .spinner-border-sm', textEn: '.spinner-border .spinner-border-sm', isCorrect: true },
          { textBn: '.spinner-small .spin', textEn: '.spinner-small .spin', isCorrect: false },
          { textBn: '.loader-btn', textEn: '.loader-btn', isCorrect: false },
          { textBn: '.progress-sm', textEn: '.progress-sm', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'প্রোগ্রেস বারের ডোরাকাটা দাগে অ্যানিমেশন যোগ করতে কোন ক্লাস ব্যবহার করা হয়?',
        questionEn: 'Which class animates the stripes on a `.progress-bar-striped` bar?',
        explanationBn:
          '`.progress-bar-striped`-এর সাথে `.progress-bar-animated` যোগ করলে স্ট্রাইপগুলো চলতে থাকে।',
        explanationEn:
          '`.progress-bar-animated` animates the diagonal stripes via CSS keyframes.',
        options: [
          { textBn: '.progress-move', textEn: '.progress-move', isCorrect: false },
          { textBn: '.progress-bar-animated', textEn: '.progress-bar-animated', isCorrect: true },
          { textBn: '.bar-pulse', textEn: '.bar-pulse', isCorrect: false },
          { textBn: '.animate-spin', textEn: '.animate-spin', isCorrect: false },
        ],
      },
    ],
  },
]
