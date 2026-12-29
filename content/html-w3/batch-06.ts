import type { HtmlChapterDef } from './types'

/**
 * Batch 6 (Lessons 26–30):
 *   26. javascript  — HTML JavaScript
 *   27. file-paths  — HTML File Paths
 *   28. head        — HTML Head
 *   29. layout      — HTML Layout
 *   30. responsive  — HTML Responsive
 *
 * Voice, SEO & rules: see /memory.md.
 * BN and EN are written independently so each reads naturally on its own.
 */
export const BATCH_06: HtmlChapterDef[] = [
  // ────────────────────────────────────────────────────────────
  // 26. HTML JavaScript
  // ────────────────────────────────────────────────────────────
  {
    slug: 'javascript',
    groupKey: 'html-tutorial',
    sortOrder: 26,
    titleBn: 'HTML ও JavaScript',
    titleEn: 'HTML JavaScript',
    contentBn: `HTML পেজকে কাঠামো দেয়, CSS দেয় রঙ ও সাজসজ্জা—কিন্তু বাটনে ক্লিক করলে লেখা বদলানো, ডার্ক মোড চালু করা কিংবা লাইভ কাউন্টার চালানো—এই "বুদ্ধি ও নড়াচড়া" আসে **JavaScript** থেকে।

HTML পেজের ভেতরে JavaScript যুক্ত করার ট্যাগ হলো **\`<script>\`**। চাইলে সরাসরি HTML-এর ভেতরেই কোড লিখতে পারো, আবার \`<script src="app.js" defer></script>\` দিয়ে আলাদা ফাইলও লিংক করতে পারো।

## বাটনে ক্লিক করে লেখা ও রঙ বদলানো (TryIt)

নিচের উদাহরণে **বাটনে ক্লিক** করো—দেখো JavaScript কীভাবে সাথে সাথে \`id="status-msg"\`-এর লেখা আর ব্যাকগ্রাউন্ড বদলে দেয়:

\`\`\`html
<div style="font-family: sans-serif; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;">
  <h3 id="status-msg" style="margin-top: 0;">অপেক্ষায় আছি...</h3>

  <button
    type="button"
    onclick="activateLesson()"
    style="background: #22C55E; color: #050806; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;"
  >
    ক্লিক করে দেখো!
  </button>
</div>

<script>
  let count = 0;
  function activateLesson() {
    count += 1;
    const heading = document.getElementById('status-msg');
    heading.textContent = 'বাটন ' + count + ' বার কাজ করেছে!';
    heading.style.color = '#4ADE80';
  }
</script>
\`\`\`

## \`<script>\` কোথায় রাখলে পেজ ভাঙে না?

নতুনরা প্রায়ই \`<head>\`-এর ভেতর \`<script>\` লিখে \`document.getElementById(...)\` কল করে, আর কনসোলে আসে **\`Cannot read properties of null\`**!

কারণ ব্রাউজার HTML পড়ে **উপর থেকে নিচে**। \`<head>\` পড়ার সময় নিচের \`<body>\`-র এলিমেন্টগুলো তখনও তৈরিই হয়নি!

**সঠিক ৩ উপায়:**
1. **সবচেয়ে আধুনিক উপায়:** \`<head>\`-এর ভেতরে \`defer\` যোগ করো — \`<script src="app.js" defer></script>\`। এতে ফাইল আগে ডাউনলোড হবে, কিন্তু রান হবে পুরো HTML তৈরি হওয়ার পর।
2. **ক্লাসিক উপায়:** \`<script>\` ট্যাগটি একদম \`</body>\` বন্ধ হওয়ার ঠিক আগে বসাও।
3. **\`<noscript>\` ব্যাকআপ:** কারও ব্রাউজারে JavaScript বন্ধ থাকলে কী দেখাবে তা \`<noscript>\` ট্যাগের ভেতর লিখে দেওয়া যায়।

\`\`\`html
<script src="app.js" defer></script>

<noscript>
  এই পেজের ইন্টারঅ্যাক্টিভ ফিচার চালাতে ব্রাউজারে JavaScript চালু করুন।
</noscript>
\`\`\`

[[warn]]
**শুধু \`<script src="app.js" />\` লিখে কাজ সারা যাবে না!** \`<img>\` বা \`<link>\`-এর মতো \`<script>\` কিন্তু খালি ট্যাগ নয়—বাহ্যিক ফাইল লোড করলেও অবশ্যই জোড়া ক্লোজিং ট্যাগ **\`</script>\`** দিতে হবে: \`<script src="app.js"></script>\`।
[[/warn]]

[[tip]]
বড় প্রজেক্টে HTML-এর ভেতর \`onclick="..."\` না লিখে JavaScript ফাইলের ভেতর \`addEventListener('click', ...)\` ব্যবহার করা ভালো। এতে HTML আর JavaScript আলাদা ও পরিষ্কার থাকে।
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `HTML builds the structure and CSS handles the paint, but making a button actually respond when someone taps it—updating a counter, validating a form, or toggling dark mode—is **JavaScript's** job.

You plug JavaScript into an HTML page with the **\`<script>\`** tag, either inline inside the page or linked from an external \`.js\` file.

## Make HTML react to clicks live

Run this example and click the button a few times—watch JavaScript update both the text and color of \`#status-msg\` on the fly:

\`\`\`html
<div style="font-family: sans-serif; padding: 14px; border: 1px solid #22C55E; border-radius: 10px;">
  <h3 id="status-msg" style="margin-top: 0;">Waiting for your click...</h3>

  <button
    type="button"
    onclick="bumpCounter()"
    style="background: #22C55E; color: #050806; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;"
  >
    Click me
  </button>
</div>

<script>
  let clicks = 0;
  function bumpCounter() {
    clicks += 1;
    const el = document.getElementById('status-msg');
    el.textContent = 'Clicked ' + clicks + (clicks === 1 ? ' time!' : ' times!');
    el.style.color = '#4ADE80';
  }
</script>
\`\`\`

## Where to put \`<script>\` (so \`getElementById\` doesn't return \`null\`)

Browsers read HTML **top to bottom**. If you drop a script in \`<head>\` that immediately looks for \`#status-msg\` down in \`<body>\`, that element doesn't exist yet—and JavaScript crashes with \`null\`.

Two clean fixes:
1. **Modern standard:** Put it in \`<head>\` with **\`defer\`** — \`<script src="app.js" defer></script>\`. The browser downloads it early in the background, then waits until the HTML is ready before running it.
2. **Classic fallback:** Place inline scripts right before the closing \`</body>\` tag.

And if JavaScript is disabled on a visitor's device, **\`<noscript>\`** shows a friendly fallback message:

\`\`\`html
<script src="app.js" defer></script>

<noscript>Please enable JavaScript to run the interactive playground.</noscript>
\`\`\`

[[warn]]
**Never self-close \`<script>\`!** Writing \`<script src="app.js" />\` breaks silently—HTML parsers expect an explicit closing tag: \`<script src="app.js"></script>\`, even when loading an external file with nothing inside.
[[/warn]]

[[tip]]
Quick demos use \`onclick="..."\` inline attributes, while production apps attach handlers in JS with \`button.addEventListener('click', ...)\`. Separating behavior from markup keeps large pages calm to maintain.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '<head>-এর ভেতর বাইরের JavaScript ফাইল যুক্ত করেও সেটি যেন পুরো HTML তৈরি হওয়ার পর রান হয়, সেজন্য কোন অ্যাট্রিবিউট ব্যবহার করা হয়?',
        questionEn: 'Which attribute on <script src="app.js"> inside <head> waits until the HTML document is parsed before executing?',
        explanationBn: 'defer অ্যাট্রিবিউট স্ক্রিপ্টটি ব্যাকগ্রাউন্ডে ডাউনলোড করে এবং HTML পুরোপুরি পার্স হওয়ার পরই কেবল চালায়—ফলে getElementById null হয় না।',
        explanationEn: 'defer downloads the script in parallel and waits until HTML parsing finishes before running it.',
        options: [
          { textBn: 'defer', textEn: 'defer', isCorrect: true },
          { textBn: 'lazy', textEn: 'lazy', isCorrect: false },
          { textBn: 'wait', textEn: 'wait', isCorrect: false },
          { textBn: 'after', textEn: 'after', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'কোনো ইউজারের ব্রাউজারে JavaScript বন্ধ থাকলে বিকল্প সতর্কতা দেখাতে কোন HTML ট্যাগ কাজ করে?',
        questionEn: 'Which tag displays fallback content only when JavaScript is disabled or unsupported?',
        explanationBn: '<noscript>...</noscript>-এর ভেতরের লেখা কেবল JavaScript বন্ধ থাকা ব্রাউজারেই দেখায়।',
        explanationEn: 'Content inside <noscript> is rendered only when scripting is turned off or unsupported.',
        options: [
          { textBn: '<noscript>', textEn: '<noscript>', isCorrect: true },
          { textBn: '<fallback>', textEn: '<fallback>', isCorrect: false },
          { textBn: '<nojs>', textEn: '<nojs>', isCorrect: false },
          { textBn: '<alt>', textEn: '<alt>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 27. HTML File Paths
  // ────────────────────────────────────────────────────────────
  {
    slug: 'file-paths',
    groupKey: 'html-tutorial',
    sortOrder: 27,
    titleBn: 'HTML ফাইল পাথ (File Paths)',
    titleEn: 'HTML File Paths',
    contentBn: `প্রজেক্টে সব ছবি, CSS আর HTML ফাইল এক ফোল্ডারে রাখলে কয়েক দিনেই জগাখিচুড়ি লেগে যায়। তাই ডেভেলপাররা \`images/\`, \`css/\`, \`blog/\` এভাবে ফোল্ডার বানিয়ে গুছিয়ে রাখে—আর ব্রাউজারকে ওই ঠিকানা চিনিয়ে দেওয়ার পদ্ধতিই হলো **HTML File Path**।

ছবি (\`<img>\`), লিংক (\`<a>\`), CSS (\`<link>\`) আর JavaScript (\`<script>\`)—সব জায়গাতেই ঠিক ফাইল পাথ না দিলে পেজে ছবি ভাঙা দেখায় বা স্টাইল কাজ করে না।

## ফাইল পাথের ৪টি রূপ — এক নজরে মনে রাখো

ধরো তোমার \`index.html\` ফাইলের সাথে নিচের ফোল্ডারগুলো আছে:

| কোডে যা লিখবে | ব্রাউজার কোথায় খুঁজবে |
| --- | --- |
| \`src="logo.png"\` | **একই ফোল্ডারে** (যেখানে বর্তমান HTML ফাইলটা আছে) |
| \`src="images/logo.png"\` | বর্তমান ফোল্ডারের ভেতরের **\`images\` সাব-ফোল্ডারে** |
| \`src="/images/logo.png"\` | শুরুতে \`/\` থাকলে সরাসরি ওয়েবসাইটের **মূল রুট ফোল্ডার** থেকে \`images\`-এ |
| \`src="../images/logo.png"\` | **এক ধাপ উপরের (parent)** ফোল্ডারে উঠে, তারপর \`images\`-এ |

## ফোল্ডার ট্রি দেখে বুঝে নাও

\`\`\`html
<!--
  ফোল্ডার কাঠামো:
  my-site/
  ├── index.html
  ├── styles.css
  ├── images/
  │   └── hero.png
  └── blog/
      └── first-post.html
-->

<!-- যদি তুমি blog/first-post.html ফাইলের ভেতর থাকো: -->
<p>
  ১. এক ধাপ উপরে উঠে main css ধরা:
  <code>&lt;link rel="stylesheet" href="../styles.css"&gt;</code>
</p>
<p>
  ২. এক ধাপ উপরে উঠে images ফোল্ডারের ছবি আনা:
  <code>&lt;img src="../images/hero.png" alt="Hero"&gt;</code>
</p>
<p>
  ৩. রুট-রিলেটিভ পাথ (যে কোনো সাব-ফোল্ডার থেকেই কাজ করে!):
  <code>&lt;img src="/images/hero.png" alt="Hero"&gt;</code>
</p>
\`\`\`

## Absolute বনাম Relative File Path

- **Absolute Path:** পুরো ইন্টারনেট ঠিকানা, যেমন \`https://cdn.example.com/logo.png\`। বাইরের সার্ভার বা CDN থেকে কিছু আনতে লাগে।
- **Relative Path:** বর্তমান ফাইলের সাপেক্ষে পাথ (\`images/hero.png\` বা \`/images/hero.png\`)। **নিজের সাইটের ভেতরের ফাইলের জন্য সবসময় এটাই ব্যবহার করবে**, যাতে ডোমেইন নাম বদলালেও কোনো লিংক না ভাঙে।

[[warn]]
**সবচেয়ে মারাত্মক নতুনদের ভুল:** \`src="C:\\Users\\Rahim\\Desktop\\photo.jpg"\` এভাবে নিজের কম্পিউটারের C-ড্রাইভের ঠিকানা বসানো! তোমার পিসিতে চললেও ওয়েবসাইট ইন্টারনেটে আপলোড করলে পৃথিবীর আর কারও কম্পিউটারে \`C:\\Users\\Rahim\` নেই—তাই সবার স্ক্রিনে ছবি ভেঙে যাবে। সবসময় প্রজেক্ট ফোল্ডারের ভেতর ছবি রেখে **Relative Path** দাও।
[[/warn]]

[[tip]]
**\`/images/logo.png\` বনাম \`images/logo.png\`:** শুরুতে একটা স্ল্যাশ (\`/\`) দিলে তোমার পেজ যত গভীর ফোল্ডারেই থাকুক (\`/blog/2026/html/post.html\`), ব্রাউজার সবসময় মূল ডোমেইনের একদম শুরু থেকে \`images/logo.png\` খুঁজে নেবে—বারবার \`../../../\` গুনতে হবে না! *(নোট: ওয়েব সার্ভারে বা Live Server-এ চালালে এটা দারুণ চলে, সরাসরি ডাবল-ক্লিক করা স্থানীয় ফাইলে \`../\` দরকার হয়।)*
[[/tip]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Keeping fifty images, stylesheets, and HTML pages dumped in a single folder turns messy by day three. Real projects organize assets into folders like \`images/\`, \`css/\`, and \`blog/\`—and **HTML file paths** tell the browser which folder to look inside.

One wrong slash in a path is the #1 reason images show up broken or CSS refuses to load.

## The 4 relative path patterns you need

| Path written | Where the browser looks |
| --- | --- |
| \`src="logo.png"\` | In the **exact same folder** as the current HTML page |
| \`src="images/logo.png"\` | Inside an **\`images\` subfolder** right next to the current page |
| \`src="/images/logo.png"\` | Starting from the **website root** (\`https://yoursite.com/images/logo.png\`), regardless of how deep the page is |
| \`src="../images/logo.png"\` | Goes **up one parent folder** (\`..\`), then down into \`images\` |

## Walk a real folder tree

\`\`\`text
my-site/
├── index.html
├── styles.css
├── images/
│   └── banner.png
└── guides/
    └── html-intro.html   <-- You are editing this file
\`\`\`

From inside \`guides/html-intro.html\`:

\`\`\`html
<ul>
  <li>Go up one level to grab CSS: <code>href="../styles.css"</code></li>
  <li>Go up one level, then into images: <code>src="../images/banner.png"</code></li>
  <li>Or start cleanly from the site root (when running on a web server): <code>src="/images/banner.png"</code></li>
</ul>
\`\`\`

## Absolute vs. Relative URLs

- **Absolute path:** Full URL starting with \`https://...\` — for files hosted on external sites or CDNs.
- **Relative path:** Points to files inside your own project folder (\`../styles.css\`, \`/images/banner.png\`). Always prefer relative paths for internal assets so moving domains never breaks your site.

[[warn]]
**Never link to \`C:\\Users\\YourName\\Desktop\\cat.jpg\`!** It loads on your own laptop and breaks for literally every other human on earth once uploaded. Copy every asset inside your project folder and use relative paths—with **forward slashes (\`/\`)**, never Windows backslashes (\`\\\`).
[[/warn]]

[[tip]]
Leading slash (\`/images/banner.png\`) is a huge timesaver on live servers (like Vercel or VS Code Live Server): no matter how nested your URL is, \`/\` always anchors back to your project root so you don't have to count \`../../../\`.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'তুমি এখন blog/post.html ফাইলের ভেতর আছো, আর তোমার ছবিটা আছে মূল ফোল্ডারের ভেতর images/pic.jpg নামে (অর্থাৎ ১ ধাপ উপরে উঠে images ফোল্ডারে)। কোন পাথটি সঠিক?',
        questionEn: 'You are inside blog/post.html and want to load images/pic.jpg located one folder level up in the parent directory. Which path works?',
        explanationBn: '../ মানে বর্তমান ফোল্ডার থেকে ১ ধাপ উপরে ওঠা, তারপর /images/pic.jpg দিয়ে ওই ফোল্ডারে ঢোকা।',
        explanationEn: '../ moves up one parent directory, then images/pic.jpg navigates into the images folder.',
        options: [
          { textBn: '../images/pic.jpg', textEn: '../images/pic.jpg', isCorrect: true },
          { textBn: './images/pic.jpg', textEn: './images/pic.jpg', isCorrect: false },
          { textBn: 'images/pic.jpg', textEn: 'images/pic.jpg', isCorrect: false },
          { textBn: 'up/images/pic.jpg', textEn: 'up/images/pic.jpg', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি লাইভ ওয়েবসাইটে নিজের সাইটেরই ছবির জন্য src="/images/logo.png" (শুরুতে / দিয়ে) লেখার মানে কী?',
        questionEn: 'On a live web server, what does starting a path with a forward slash like src="/images/logo.png" mean?',
        explanationBn: 'শুরুতে / দিলে ব্রাউজার বর্তমান সাব-ফোল্ডার বাদ দিয়ে সরাসরি মূল ডোমেইনের root ফোল্ডার থেকে খোঁজা শুরু করে।',
        explanationEn: 'A leading slash always resolves relative to the root folder of your website, regardless of the current page path.',
        options: [
          { textBn: 'ওয়েবসাইটের মূল root ফোল্ডার থেকে images/logo.png খোঁজো', textEn: 'Look inside images/logo.png starting from the website root', isCorrect: true },
          { textBn: 'এক ফোল্ডার উপরে ওঠো', textEn: 'Move up one folder', isCorrect: false },
          { textBn: 'ব্রাউজারের ক্যাশ থেকে ছবি মুছে ফেলো', textEn: 'Delete the image from browser cache', isCorrect: false },
          { textBn: 'ছবিটাকে বাইরের অন্য ওয়েবসাইট থেকে আনো', textEn: 'Fetch the image from an external domain', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 28. HTML Head
  // ────────────────────────────────────────────────────────────
  {
    slug: 'head',
    groupKey: 'html-tutorial',
    sortOrder: 28,
    titleBn: 'HTML হেড (<head>) এলিমেন্ট',
    titleEn: 'HTML Head Element',
    contentBn: `একটি বইয়ের ভেতরের পাতায় থাকে গল্প (**\`<body>\`**), আর বইয়ের প্রচ্ছদ, ISBN নম্বর ও প্রকাশকের তথ্য থাকে আলাদা (**\`<head>\`**)।

HTML ডকুমেন্টে **\`<head>\`** হলো সেই "ব্যাকস্টেজ" অংশ, যেখানে পেজ সম্পর্কে জরুরি সব মেটা তথ্য, Google SEO বিবরণ, মোবাইল ভিউপোর্ট, ফ্যাভিকন, CSS ও স্ক্রিপ্ট লিংক রাখা হয়। এখানে লেখা কোনো ট্যাগ সরাসরি ব্রাউজার পেজের মাঝখানে দেখায় না।

## একটি সম্পূর্ণ প্রফেশনাল \`<head>\` টেমপ্লেট

\`\`\`html
<!DOCTYPE html>
<html lang="bn">
<head>
  <!-- ১. বাংলা ও ইমোজি যেন না ভাঙে -->
  <meta charset="UTF-8" />

  <!-- ২. মোবাইলে পেজ ফিট করার জন্য অপরিহার্য -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <!-- ৩. ব্রাউজার ট্যাব ও Google সার্চের মূল শিরোনাম -->
  <title>HTML Head গাইড — DevSchool</title>

  <!-- ৪. Google সার্চের নিচের ছোট্ট বিবরণ -->
  <meta name="description" content="HTML head ট্যাগের ভেতরের title, meta viewport, description ও CSS link সহজে শিখুন।" />

  <!-- ৫. WhatsApp / Facebook-এ লিংক শেয়ার করলে প্রিভিউ কার্ড -->
  <meta property="og:title" content="HTML Head গাইড — DevSchool" />
  <meta property="og:description" content="সহজ বাংলায় ওয়েব পেজের মেটা তথ্য সাজানোর কৌশল।" />

  <!-- ৬. ফ্যাভিকন ও বাইরের CSS ফাইল -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <p>ভিজিটর শুধু এই &lt;body&gt; অংশটাই চোখে দেখে!</p>
</body>
</html>
\`\`\`

## \`<head>\`-এর ভেতরে কোন ট্যাগগুলো থাকতে পারে?

| ট্যাগ | কাজ |
| --- | --- |
| \`<title>\` | ব্রাউজার ট্যাবের নাম ও Google-এর নীল হেডলাইন (**বাধ্যতামূলক**) |
| \`<meta>\` | অক্ষর কোডিং (\`UTF-8\`), \`viewport\`, SEO \`description\`, আর সোশ্যাল মিডিয়া OpenGraph ট্যাগ |
| \`<link>\` | বাইরের CSS ফাইল, ফ্যাভিকন ও Google Fonts সংযোগ |
| \`<style>\` | ওই পেজের নিজস্ব Internal CSS |
| \`<script>\` | JavaScript ফাইল (\`defer\`-সহ রাখলে ভালো) |
| \`<base>\` | পেজের সব relative লিংকের জন্য একটা ডিফল্ট শুরু ঠিকানা সেট করা (খুব কম লাগে) |

[[warn]]
**দুটো ট্যাগ কোনোভাবেই ভুল করে বাদ দেবে না:**
১. **\`<meta charset="UTF-8">\`** — না দিলে বাংলা লেখা অদ্ভুত ভেঙে যাবে।
২. **\`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`** — না দিলে স্মার্টফোনে পেজটাকে ডেস্কটপের মতো একদম ক্ষুদ্র পিঁপড়ের সাইজে দেখাবে!
[[/warn]]

[[note]]
কখনোই \`<head>\`-এর ভেতর দৃশ্যমান \`<h1>\`, \`<p>\` বা \`<img>\` বসাবে না। তুমি বসালেও ব্রাউজার সেটিকে জোর করে \`<body>\`-তে ঠেলে দেবে এবং পেজের স্ট্রাকচার নষ্ট হবে।
[[/note]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `If \`<body>\` is what plays on stage, **\`<head>\`** is the backstage control room. Sitting between \`<html>\` and \`<body>\`, \`<head>\` holds **metadata**—instructions for browsers, mobile screens, Google search bots, and link previews on WhatsApp or X—none of which gets drawn inside the visible canvas.

## A production-ready HTML \`<head>\` template

Copy this skeleton whenever you start a fresh page—every tag here pulls real weight:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- 1. Support every character & emoji cleanly -->
  <meta charset="UTF-8" />

  <!-- 2. Make mobile screens scale at 1:1 instead of tiny zoomed-out desktop view -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <!-- 3. Browser tab label & search headline -->
  <title>HTML Head Element Explained — DevSchool</title>

  <!-- 4. Snippet shown under your link in search engines -->
  <meta name="description" content="Learn what goes inside the HTML head tag: meta viewport, description, Open Graph previews, stylesheets, and scripts." />

  <!-- 5. Link preview card when shared on chat apps or social feeds -->
  <meta property="og:title" content="HTML Head Element Explained — DevSchool" />
  <meta property="og:description" content="Every essential meta, link, and script tag inside <head>." />

  <!-- 6. Favicon & stylesheets -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <p>Only content inside &lt;body&gt; appears inside the viewport.</p>
</body>
</html>
\`\`\`

## What actually belongs inside \`<head>\`

| Element | Purpose |
| --- | --- |
| \`<title>\` | Required document title (tabs, bookmarks, Google blue link) |
| \`<meta>\` | Character set (\`UTF-8\`), mobile \`viewport\`, SEO \`description\`, and social Open Graph tags |
| \`<link>\` | External CSS stylesheets, favicons, canonical URLs, web fonts |
| \`<style>\` | Page-scoped internal CSS rules |
| \`<script>\` | Scripts (usually paired with \`defer\`) |
| \`<base>\` | Optional base URL applied to all relative links on the page |

[[warn]]
**The #1 mobile bug hiding in \`<head>\`:** Forgetting \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`. Without it, phones pretend to be a 980px desktop monitor and shrink your gorgeous layout into microscopic text.
[[/warn]]

[[tip]]
Forget \`<meta name="keywords">\`—Google publicly ignored it well over a decade ago. Focus your effort on a sharp **\`<title>\`**, a human-friendly **\`<meta name="description">\`**, and **\`og:title\` / \`og:image\`** for clean link shares.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন <head> ট্যাগটি না থাকলে স্মার্টফোনে ওয়েব পেজ খুব ছোট জুম-আউট অবস্থায় ভেঙে যাওয়ার মতো দেখায়?',
        questionEn: 'Which <head> meta tag ensures mobile browsers render pages at natural screen width instead of zoomed-out desktop width?',
        explanationBn: 'viewport মেটা ট্যাগ ব্রাউজারকে বলে ডিভাইসের আসল প্রস্থ অনুযায়ী ১:১ স্কেলে পেজটি রেন্ডার করতে।',
        explanationEn: 'The viewport meta tag sets width=device-width and initial-scale=1.0 for proper mobile scaling.',
        options: [
          { textBn: '<meta name="viewport" content="width=device-width, initial-scale=1.0">', textEn: '<meta name="viewport" content="width=device-width, initial-scale=1.0">', isCorrect: true },
          { textBn: '<meta charset="UTF-8">', textEn: '<meta charset="UTF-8">', isCorrect: false },
          { textBn: '<meta name="mobile" content="responsive">', textEn: '<meta name="mobile" content="responsive">', isCorrect: false },
          { textBn: '<base href="/mobile">', textEn: '<base href="/mobile">', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি আর্টিকেল WhatsApp বা Facebook-এ শেয়ার করলে যেন সুন্দর শিরোনাম ও বিবরণ কার্ড দেখায়, সেজন্য কোন মেটা ট্যাগগুলো ব্যবহার হয়?',
        questionEn: 'Which meta tags control how your link title and summary look when shared on chat apps or social media?',
        explanationBn: 'Open Graph (og:title, og:description, og:image) ট্যাগগুলো সোশ্যাল ও চ্যাট অ্যাপের প্রিভিউ কার্ড নিয়ন্ত্রণ করে।',
        explanationEn: 'Open Graph tags (like og:title and og:description) control rich link preview cards across social and messaging apps.',
        options: [
          { textBn: 'Open Graph ট্যাগ (og:title, og:description)', textEn: 'Open Graph tags (og:title, og:description)', isCorrect: true },
          { textBn: '<h1> ও <p> ট্যাগ', textEn: '<h1> and <p> inside <head>', isCorrect: false },
          { textBn: '<meta name="keywords">', textEn: '<meta name="keywords">', isCorrect: false },
          { textBn: '<base target="_blank">', textEn: '<base target="_blank">', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 29. HTML Layout
  // ────────────────────────────────────────────────────────────
  {
    slug: 'layout',
    groupKey: 'html-tutorial',
    sortOrder: 29,
    titleBn: 'HTML লেআউট এলিমেন্টস',
    titleEn: 'HTML Layout Elements',
    contentBn: `একটা ওয়েবসাইট খোলার পর তুমি চোখে দেখো—উপরে লোগো ও মেনু, মাঝখানে মূল আর্টিকেল, পাশে একটা সাইডবার, আর একদম নিচে কপিরাইট ফুটার। শুধু \`<div>\` দিয়ে পুরো পেজ না সাজিয়ে HTML5-এ এসব জায়গার জন্য আলাদা **Layout / Semantic ট্যাগ** দেওয়া আছে!

## পেজের প্রতিটি অংশের নির্দিষ্ট HTML5 ট্যাগ

| ট্যাগ | পেজের কোন অংশে বসে |
| --- | --- |
| \`<header>\` | পেজ বা সেকশনের উপরের অংশ (লোগো, শিরোনাম) |
| \`<nav>\` | প্রধান ন্যাভিগেশন মেনুর লিংকগুলো |
| \`<main>\` | পুরো পেজের আসল ও অনন্য মূল বিষয়বস্তু (এক পেজে ১টাই থাকে) |
| \`<section>\` | নির্দিষ্ট বিষয় অনুযায়ী ভাগ করা অংশ (যেমন: ফিচারস, মূল্য তালিকা) |
| \`<article>\` | স্বতন্ত্র কন্টেন্ট (ব্লগ পোস্ট, নিউজ বা ফোরাম পোস্ট) |
| \`<aside>\` | মূল লেখার পাশের বাড়তি তথ্য (সাইডবার, সম্পর্কিত লিংক) |
| \`<footer>\` | একদম নিচের অংশ (কপিরাইট, প্রাইভেসি লিংক, যোগাযোগ) |

## আধুনিক Flexbox লেআউট বানিয়ে দেখো (TryIt)

নিচের কোডে দেখো \`<header>\`, \`<nav>\`, \`<main>\`, \`<aside>\` আর \`<footer>\` দিয়ে তৈরি একটি পুরো মিনি-ওয়েবসাইট—এটি বড় ও ছোট সব স্ক্রিনে নিজেকে গুছিয়ে নেয়:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: sans-serif; background: #050806; color: #e2e8f0; }
    header { background: #0f1f16; padding: 14px 18px; border-bottom: 2px solid #22C55E; }
    nav { display: flex; gap: 14px; font-size: 13px; margin-top: 6px; }
    nav a { color: #4ADE80; text-decoration: none; font-weight: bold; }
    .container { display: flex; flex-wrap: wrap; gap: 14px; padding: 16px; }
    main { flex: 2; min-width: 220px; background: #0b1410; padding: 14px; border-radius: 8px; }
    aside { flex: 1; min-width: 170px; background: #111c16; padding: 14px; border-radius: 8px; border-left: 3px solid #22C55E; }
    footer { text-align: center; padding: 12px; font-size: 12px; color: #94a3b8; border-top: 1px solid #1e293b; }
  </style>
</head>
<body>
  <header>
    <strong style="font-size: 18px; color: #ffffff;">DevSchool ব্লগ</strong>
    <nav>
      <a href="#home">হোম</a>
      <a href="#html">HTML</a>
      <a href="#css">CSS</a>
    </nav>
  </header>

  <div class="container">
    <main>
      <article>
        <h2 style="margin-top: 0; color: #4ADE80;">সঠিক লেআউট কেন জরুরি?</h2>
        <p style="margin-bottom: 0; font-size: 14px;">
          Flexbox আর semantic ট্যাগ একসাথে ব্যবহার করলে ফোনে সাইডবার আপনা-আপনি নিচে নেমে আসে!
        </p>
      </article>
    </main>

    <aside>
      <h3 style="margin-top: 0; font-size: 15px;">জনপ্রিয় লিংক</h3>
      <ul style="padding-left: 18px; margin-bottom: 0; font-size: 13px;">
        <li>HTML বেসিক</li>
        <li>CSS Flexbox</li>
      </ul>
    </aside>
  </div>

  <footer>© 2026 DevSchool — কোড শিখুন সহজ ভাষায়</footer>
</body>
</html>
\`\`\`

## \`Float\` নয়, ব্যবহার করো Flexbox বা Grid

পুরোনো বইয়ে এখনো লেআউট বানাতে CSS \`float: left\` দেখা যায়, কিন্তু ওতে ছোট স্ক্রিনে ডিজাইন প্রায়ই ভেঙে যায়। আধুনিক ওয়েব লেআউটের জন্য দুইটা পদ্ধতিই সেরা:
- **CSS Flexbox:** এক সারিতে বা কলামে জিনিস সাজাতে (\`display: flex; flex-wrap: wrap;\`)।
- **CSS Grid:** ড্যাশবোর্ড বা জটিল ২-ডাইমেনশনাল রো-কলাম গ্রিড বানাতে।

[[tip]]
**\`* { box-sizing: border-box; }\` ম্যাজিক:** যেকোনো লেআউটের শুরুতে এই এক লাইন CSS লিখে নিও। এতে কোনো বক্সে \`padding\` বা \`border\` যোগ করলে বক্সটা চওড়ায় ফেঁপে ওঠে পাশের কলামকে নিচে ফেলে দেবে না!
[[/tip]]

[[warn]]
\`<nav>\` ট্যাগের ভেতরে যেকোনো ছোট লিংক ঢোকাবে না (যেমন ফুটারের Privacy Policy লিংক বা লেখার ভেতরের সাধারণ কোনো লিংক)। \`<nav>\` শুধু **মূল ও বড় ন্যাভিগেশন মেনুগুলোর** জন্য রাখা উচিত—তাতে স্ক্রিন রিডার সহজে পেজ স্ক্যান করতে পারে।
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `Look at almost any modern website and you'll recognize the same blueprint: a top bar with links, a primary reading column, an optional sidebar, and a footer anchored at the bottom.

HTML5 gives each zone its own **semantic layout tag** instead of burying everything inside anonymous \`<div>\` boxes—so both screen readers and Google immediately understand your page map.

## The core HTML5 layout elements

| Element | Job on the page |
| --- | --- |
| \`<header>\` | Introductory header for the page or a section (brand logo, headline) |
| \`<nav>\` | Major navigation link blocks (top navbar, sidebar menu) |
| \`<main>\` | The unique primary content of that page (use only one visible \`<main>\`) |
| \`<section>\` | A thematic group of content (Features, Pricing, FAQ) |
| \`<article>\` | Self-contained content that makes sense on its own (blog post, card, review) |
| \`<aside>\` | Tangentially related content—sidebars, pull-quotes, "Related links" boxes |
| \`<footer>\` | Closing section: copyright, legal links, contact info |

## A full mini-layout with semantic tags + CSS Flexbox

Run this snippet—notice how \`flex-wrap: wrap\` drops the sidebar neatly beneath \`<main>\` when space gets tight:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: sans-serif; background: #050806; color: #e2e8f0; }
    header { background: #0f1f16; padding: 14px 18px; border-bottom: 2px solid #22C55E; }
    nav { display: flex; gap: 14px; font-size: 13px; margin-top: 6px; }
    nav a { color: #4ADE80; text-decoration: none; font-weight: bold; }
    .shell { display: flex; flex-wrap: wrap; gap: 14px; padding: 16px; }
    main { flex: 2; min-width: 220px; background: #0b1410; padding: 14px; border-radius: 8px; }
    aside { flex: 1; min-width: 170px; background: #111c16; padding: 14px; border-radius: 8px; border-left: 3px solid #22C55E; }
    footer { text-align: center; padding: 12px; font-size: 12px; color: #94a3b8; border-top: 1px solid #1e293b; }
  </style>
</head>
<body>
  <header>
    <strong style="font-size: 18px; color: #ffffff;">DevSchool Weekly</strong>
    <nav>
      <a href="#home">Home</a>
      <a href="#guides">Guides</a>
      <a href="#tools">Tools</a>
    </nav>
  </header>

  <div class="shell">
    <main>
      <article>
        <h2 style="margin-top: 0; color: #4ADE80;">Build Layouts That Reflow</h2>
        <p style="margin-bottom: 0; font-size: 14px;">
          Combining semantic HTML5 landmarks with CSS Flexbox gives you clean markup and responsive columns in twenty lines.
        </p>
      </article>
    </main>

    <aside>
      <h3 style="margin-top: 0; font-size: 15px;">Quick Picks</h3>
      <ul style="padding-left: 18px; margin-bottom: 0; font-size: 13px;">
        <li>CSS Grid vs Flexbox</li>
        <li>Viewport Meta Guide</li>
      </ul>
    </aside>
  </div>

  <footer>© 2026 DevSchool — Built clean from scratch</footer>
</body>
</html>
\`\`\`

## How columns actually align side by side

HTML elements give meaning, while **CSS Flexbox** (one-dimensional rows/columns) or **CSS Grid** (two-dimensional page grids) puts them side by side. Avoid legacy \`<table>\` layouts and fragile CSS \`float\` hacks on modern sites.

[[tip]]
Drop **\`* { box-sizing: border-box; }\`** at the top of your stylesheet. It makes padding and borders stay *inside* an element's declared width, preventing columns from mysteriously wrapping onto the next line.
[[/tip]]

[[warn]]
Skip wrapping tiny one-off links (like *"Back to top"*) in \`<nav>\`. Reserve \`<nav>\` for **major navigation menus** so screen-reader "skip to nav" shortcuts stay useful instead of noisy.
[[/warn]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পেজের মূল লেখার পাশে থাকা "জনপ্রিয় পোস্ট" বা সম্পর্কিত লিংকের সাইডবার রাখার জন্য সবচেয়ে উপযুক্ত HTML5 ট্যাগ কোনটি?',
        questionEn: 'Which semantic HTML5 element best fits a sidebar containing related links next to the main article?',
        explanationBn: '<aside> মূল কন্টেন্টের পাশে থাকা সম্পর্কিত বা সহায়ক অংশ (যেমন সাইডবার) বোঝাতে ব্যবহৃত হয়।',
        explanationEn: '<aside> marks content tangentially related to the surrounding main content, such as a sidebar.',
        options: [
          { textBn: '<aside>', textEn: '<aside>', isCorrect: true },
          { textBn: '<footer>', textEn: '<footer>', isCorrect: false },
          { textBn: '<nav>', textEn: '<nav>', isCorrect: false },
          { textBn: '<header>', textEn: '<header>', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি ওয়েব পেজের মূল অনন্য কন্টেন্ট (যেমন ব্লগের আসল লেখা বা মূল অংশ) ঘিরে কোন ট্যাগটি মাত্র একবার রাখা উচিত?',
        questionEn: 'Which landmark tag wraps the primary, unique content of a document and should appear only once visibly per page?',
        explanationBn: '<main> পেজের আসল কেন্দ্রীয় কন্টেন্ট বোঝায়—নেভবার বা ফুটারের মতো সব পেজে বারবার আসা অংশ এর বাইরে থাকে।',
        explanationEn: '<main> holds the central, unique content of the page (excluding repeated headers, navbars, and footers).',
        options: [
          { textBn: '<main>', textEn: '<main>', isCorrect: true },
          { textBn: '<section>', textEn: '<section>', isCorrect: false },
          { textBn: '<div>', textEn: '<div>', isCorrect: false },
          { textBn: '<article>', textEn: '<article>', isCorrect: false },
        ],
      },
    ],
  },

  // ────────────────────────────────────────────────────────────
  // 30. HTML Responsive
  // ────────────────────────────────────────────────────────────
  {
    slug: 'responsive',
    groupKey: 'html-tutorial',
    sortOrder: 30,
    titleBn: 'HTML রেসপনসিভ ওয়েব ডিজাইন',
    titleEn: 'HTML Responsive Web Design',
    contentBn: `আজকাল বেশিরভাগ মানুষ তোমার ওয়েবসাইট খুলবে **মোবাইল ফোনে**—আবার অনেকে দেখবে ট্যাবলেট বা বড় ল্যাপটপে। সাইটের লেখা আর ছবি যেন কোনো স্ক্রিনেই ভেঙে না যায় বা ডানে-বামে জুম করে টানতে না হয়, এটাই **Responsive Web Design (RWD)**।

কোনো ভারী ফ্রেমওয়ার্ক ছাড়াই মাত্র ৪টি মৌলিক নিয়ম মেনে চললে তোমার সাধারণ HTML + CSS পেজই সব ডিভাইসে ঝকঝকে দেখাবে!

## রেসপনসিভ ডিজাইনের ৪টি মূল স্তম্ভ

১. **Viewport মেটা ট্যাগ (প্রথম বাধ্যতামূলক ধাপ):** \`<head>\`-এ অবশ্যই বসাও:
   \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`
২. **রেসপনসিভ ছবি:** ফিক্সড \`width: 800px\` এর বদলে \`max-width: 100%; height: auto;\` দাও—যাতে ছবি ফোনের বক্সের চেয়ে বড় হলে নিজেই ছোট হয়ে আসে, আবার বড় স্ক্রিনে আসল সাইজ ছাড়িয়ে ঝাপসা না হয়।
৩. **ফ্লুইড কলাম ও Flexbox/Grid:** পিক্সেল (\`width: 900px\`) দিয়ে বক্স না এঁকে **\`width: 100%; max-width: 900px;\`** ব্যবহার করো এবং কলামে \`flex-wrap: wrap;\` দাও।
৪. **CSS Media Query (\`@media\`):** স্ক্রিন প্রস্থ ৬০০px-এর নিচে নামলে লেআউট বা ফন্ট সাইজ নিজে থেকে বদলে ফেলা।

## Media Query ও Fluid Card রান করে দেখো

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: sans-serif; padding: 14px; background: #050806; color: #f8fafc; }
    .hero-title {
      /* স্ক্রিন অনুযায়ী ফন্ট নিজেই ছোট-বড় হবে (১৮px থেকে ৩২px) */
      font-size: clamp(18px, 4vw, 32px);
      color: #4ADE80;
      margin: 0 0 10px;
    }
    .grid {
      display: grid;
      /* স্ক্রিন চওড়া হলে পাশাপাশি ২ কলাম, ফোনে নিজেই ১ কলাম! */
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 12px;
    }
    .box {
      background: #0b1410;
      border: 1px solid #22C55E;
      border-radius: 10px;
      padding: 14px;
    }
    @media (max-width: 500px) {
      .box { background: #14532d; }
    }
  </style>
</head>
<body>
  <h2 class="hero-title">সব স্ক্রিনে মানানসই হেডিং</h2>
  <div class="grid">
    <div class="box">
      <strong>কার্ড ১</strong>
      <p style="font-size: 13px; margin-bottom: 0;">চওড়া স্ক্রিনে পাশাপাশি, ফোনে নিচে নিচে!</p>
    </div>
    <div class="box">
      <strong>কার্ড ২</strong>
      <p style="font-size: 13px; margin-bottom: 0;">৫০০px-এর নিচে ব্যাকগ্রাউন্ড গাঢ় সবুজ হয়ে যাবে।</p>
    </div>
  </div>
</body>
</html>
\`\`\`

[[tip]]
**ফোন দিয়েই রেসপনসিভ টেস্ট করার উপায়:** পিসিতে Chrome বা Edge খুলে **\`F12\`** (অথবা Right Click → Inspect) চাপো, তারপর উপরের ছোট্ট ফোন-ট্যাবলেট আইকনে (**Toggle Device Toolbar / \`Ctrl + Shift + M\`**) ক্লিক করলেই যেকোনো iPhone বা Android স্ক্রিনে সাইট কেমন দেখাচ্ছে এক ক্লিকে দেখে নেওয়া যায়!
[[/tip]]

[[warn]]
**সবচেয়ে বড় রেসপনসিভ ভুল — নির্দিষ্ট চওড়া (\`width: 1000px\`) সেট করা:** কখনোই কার্ড বা মেইন কন্টেইনারে শুধু \`width: 1000px\` দিয়ে রাখবে না। বদলে লেখো \`width: 100%; max-width: 1000px;\`—তাহলে ল্যাপটপে ১০০০px পর্যন্ত বড় হবে, আর ৩৬০px ফোনেও স্ক্রিন ফেটে ডানে বেরিয়ে যাবে না!
[[/warn]]

## ছোট্ট যাচাই

[[quiz]]`,
    contentEn: `More than half of web traffic arrives on **phones**, while the rest spans tablets, laptops, and ultra-wide monitors. **Responsive Web Design (RWD)** makes a single HTML codebase adapt smoothly to *every* screen size—no horizontal scrolling, no pinching to zoom tiny text.

You don't need a massive CSS framework to pull it off. Four core habits do 95% of the work:

## The 4 pillars of responsive HTML & CSS

1. **Always set the viewport meta tag** in \`<head>\`:
   \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`
2. **Fluid images:** Give images \`max-width: 100%; height: auto;\` instead of a rigid pixel width so they shrink cleanly on narrow phones without stretching past their natural quality.
3. **Flexible containers:** Replace fixed \`width: 900px;\` with **\`width: 100%; max-width: 900px;\`** and let CSS Grid / Flexbox wrap cards automatically.
4. **Media queries (\`@media\`) & fluid type (\`clamp()\`):** Adjust breakpoints and text sizes cleanly as screen width changes.

## Responsive Grid + fluid typography without a framework

Run this snippet—notice how \`repeat(auto-fit, minmax(180px, 1fr))\` switches columns automatically without writing a single column-count media query:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: sans-serif; padding: 14px; background: #050806; color: #f8fafc; }
    .hero-title {
      /* Fluidly scales from 18px on phones up to 32px on desktops */
      font-size: clamp(18px, 4vw, 32px);
      color: #4ADE80;
      margin: 0 0 10px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 12px;
    }
    .card {
      background: #0b1410;
      border: 1px solid #22C55E;
      border-radius: 10px;
      padding: 14px;
    }
    @media (max-width: 500px) {
      .card { background: #14532d; }
    }
  </style>
</head>
<body>
  <h2 class="hero-title">One Layout, Every Screen</h2>
  <div class="grid">
    <div class="card">
      <strong>Card A</strong>
      <p style="font-size: 13px; margin-bottom: 0;">Side-by-side on wide panes, stacked cleanly on phones.</p>
    </div>
    <div class="card">
      <strong>Card B</strong>
      <p style="font-size: 13px; margin-bottom: 0;">Turns deeper forest green under 500px width.</p>
    </div>
  </div>
</body>
</html>
\`\`\`

[[warn]]
**The #1 horizontal-scroll culprit:** Hardcoding \`width: 1000px;\` on a wrapper or banner. On a 375px phone, that forces users to drag sideways. Always write **\`width: 100%; max-width: 1000px;\`** instead.
[[/warn]]

[[tip]]
Test phone screens right on your laptop: open Chrome DevTools (\`F12\` or \`Cmd+Opt+I\`) and click the phone/tablet icon (**\`Ctrl + Shift + M\`**) to preview iPhone, Pixel, and iPad sizes live as you code.
[[/tip]]

## Quick check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বড় স্ক্রিনে কোনো ছবি যেন আসল সাইজের চেয়ে বেশি ফেটে বড় না হয়, আবার ফোনেও স্ক্রিনের বাইরে চলে না যায়—তার জন্য কোন CSS প্রপার্টি জোড়া সেরা?',
        questionEn: 'Which CSS property pair shrinks oversized images to fit narrow phones without stretching small images past 100% of their natural size?',
        explanationBn: 'max-width: 100%; height: auto; দিলে ছবি কন্টেইনারের বাইরে যায় না এবং মূল সাইজের চেয়ে অযথা বড় হয়ে ফেটেও যায় না।',
        explanationEn: 'max-width: 100% caps width to the container without upscaling small images, while height: auto preserves aspect ratio.',
        options: [
          { textBn: 'max-width: 100%; height: auto;', textEn: 'max-width: 100%; height: auto;', isCorrect: true },
          { textBn: 'width: 1000px; height: 500px;', textEn: 'width: 1000px; height: 500px;', isCorrect: false },
          { textBn: 'min-width: 100%; height: 100%;', textEn: 'min-width: 100%; height: 100%;', isCorrect: false },
          { textBn: 'overflow: hidden; zoom: 50%;', textEn: 'overflow: hidden; zoom: 50%;', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি কন্টেইনার ডেস্কটপে ৯০০px চওড়া হবে, কিন্তু ৩৬০px মোবাইলে কোনোভাবেই স্ক্রিন ভেঙে বাইরে যাবে না—কীভাবে লেখা সবচেয়ে নিরাপদ?',
        questionEn: 'You want a container capped at 900px on desktop yet shrinking cleanly inside a 360px phone. Which CSS works best?',
        explanationBn: 'width: 100%; max-width: 900px; লিখলে বড় স্ক্রিনে ৯০০px এ থেমে যায়, আর ছোট ফোনে স্ক্রিনের ১০০% জুড়ে সুন্দর ফিট হয়।',
        explanationEn: 'width: 100%; max-width: 900px lets it fill small screens naturally while capping width at 900px on large monitors.',
        options: [
          { textBn: 'width: 100%; max-width: 900px;', textEn: 'width: 100%; max-width: 900px;', isCorrect: true },
          { textBn: 'width: 900px;', textEn: 'width: 900px;', isCorrect: false },
          { textBn: 'min-width: 900px;', textEn: 'min-width: 900px;', isCorrect: false },
          { textBn: 'width: 900px; float: left;', textEn: 'width: 900px; float: left;', isCorrect: false },
        ],
      },
    ],
  },
]
