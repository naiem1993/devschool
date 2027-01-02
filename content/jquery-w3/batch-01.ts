import type { JqueryChapterDef } from './types'

export const JQUERY_BATCH_01: JqueryChapterDef[] = [
  {
    slug: 'home',
    groupKey: 'jquery-tutorial',
    sortOrder: 1,
    titleBn: 'jQuery টিউটোরিয়াল',
    titleEn: 'jQuery Home',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি নোটিশ বোর্ডের সামনে দাঁড়িয়ে আছো যেখানে ১০টি কাগজের রঙ একসাথে বদলাতে হবে। ভ্যানিলা জাভাস্ক্রিপ্টে লুপ চালিয়ে প্রতিটি কাগজ আলাদা করে ধরতে হয়, আর **jQuery** তোমাকে বলে—একটা ডাক দাও, সবগুলো একসাথে বদলে যাবে!

**jQuery** হলো একটি হালকা ও দ্রুতগতির জাভাস্ক্রিপ্ট লাইব্রেরি, যার মূল দর্শন হলো **"Write less, do more"** — অর্থাৎ কম কোড লিখে DOM ম্যানিপুলেশন, ইভেন্ট, অ্যানিমেশন আর AJAX-এর মতো বেশি কাজ করা।

যদিও নতুন অ্যাপে React বা ভ্যানিলা \`querySelector\` জনপ্রিয়, তবুও বিশ্বজুড়ে লাখ লাখ ওয়েবসাইট, WordPress থিম, Bootstrap লিগ্যাসি প্রোজেক্ট এবং অ্যাডমিন ড্যাশবোর্ডে এখনো **jQuery 3.7+** ব্যবহৃত হয়। এটি শেখা থাকলে ক্লায়েন্টের যেকোনো পুরোনো কোডবেস মেইনটেইন করা তোমার জন্য পানির মতো সহজ হয়ে যাবে।

## প্রথম উদাহরণ: একটি ক্লিকেই লাইভ অ্যানিমেশন

নিচের TryIt স্যান্ডবক্সে দেখো, মাত্র ৩ লাইনের jQuery কোডে কীভাবে একটি কার্ডের প্যারাগ্রাফ মসৃণভাবে স্লাইড হয়ে লুকায় এবং ফিরে আসে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>
  .demo-card {
    max-width: 480px; margin: 10px auto; padding: 18px; font-family: system-ui, sans-serif;
    border-radius: 10px; border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a;
  }
  .demo-card h3 { margin: 0 0 8px; color: #0769ad; }
  .jq-btn {
    background: #0769ad; color: #ffffff; border: none; padding: 9px 16px;
    border-radius: 6px; font-weight: 600; cursor: pointer;
  }
  .jq-btn:hover { background: #055288; }
</style>

<div class="demo-card">
  <h3>স্বাগতম jQuery 3.7-এ!</h3>
  <p class="msg">নিচের বাটনে ক্লিক করলে এই লাইনটি মসৃণভাবে লুকিয়ে যাবে এবং আবার ফিরবে।</p>
  <button id="toggleBtn" class="jq-btn" type="button">Toggle Message</button>
</div>

<script>
  $(function () {
    $('#toggleBtn').on('click', function () {
      $('.msg').slideToggle(250);
    });
  });
</script>
\`\`\`

## ২০ অধ্যায়ের সম্পূর্ণ কোর্স রোডম্যাপ

| গ্রুপ | কী কী শিখবে |
|---|---|
| ১. Tutorial | jQuery ইন্ট্রো, CDN ও defer সেটআপ, CSS সিলেক্টর, ইভেন্ট ডেলিগেশন ও মেথড চেইনিং |
| ২. Effects | \`hide/show/toggle\`, \`fadeIn/fadeOut/fadeTo\`, \`slideToggle\` অ্যাকর্ডিয়ন, \`animate()\` ও কলব্যাক |
| ৩. HTML / DOM | \`text/html/val/attr/prop\`, \`append/remove/empty\`, CSS ক্লাস, বক্স ডাইমেনশন ও ট্রাভার্সিং |
| ৪. AJAX & Project | \`load()\`, \`$.get/$.post/$.ajax\`, \`noConflict()\`, ভ্যানিলা JS মাইগ্রেশন ও Interactive FAQ প্রজেক্ট |

[[note]]
এই কোর্সের প্রতিটি **TryIt** স্যান্ডবক্সে সরাসরি **jQuery 3.7.1** CDN যুক্ত আছে। কোড এডিট করে **Run** চাপলেই সাথে সাথে লাইভ DOM আউটপুট দেখতে পাবে!
[[/note]]

[[important]]
HTML এলিমেন্ট না বদলে শুধু \`$(selector)\` ডেকে কাজ করার আসল রহস্য হলো—jQuery ভেতরে ভেতরে একটি অটোমেটিক লুপ চালায়, তাই ১০টি এলিমেন্টেও \`for\` লুপ লিখতে হয় না।
[[/important]]

## যাচাই কুইজ

[[quiz]]`,
    contentEn: `Imagine changing the font color on twenty notice slips pinned to a board. With raw DOM APIs you loop through nodes one by one; with **jQuery**, one selector call updates every matching node together.

**jQuery** is a compact JavaScript library built around **"Write less, do more."** Even though greenfield apps favor React or native \`querySelector\`, millions of live WordPress sites, Bootstrap templates, and enterprise admin panels still run **jQuery 3.7+**. Knowing it well lets you step into real production codebases with zero guesswork.

## First Live Sandbox: One Chained Click Handler

Edit the duration or message below and click **Run** to watch \`slideToggle()\` animate the paragraph height:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>
  .demo-card {
    max-width: 480px; margin: 10px auto; padding: 18px; font-family: system-ui, sans-serif;
    border-radius: 10px; border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a;
  }
  .demo-card h3 { margin: 0 0 8px; color: #0769ad; }
  .jq-btn {
    background: #0769ad; color: #ffffff; border: none; padding: 9px 16px;
    border-radius: 6px; font-weight: 600; cursor: pointer;
  }
  .jq-btn:hover { background: #055288; }
</style>

<div class="demo-card">
  <h3>Welcome to jQuery 3.7!</h3>
  <p class="msg">Click the button below to smoothly slide this paragraph closed and open.</p>
  <button id="toggleBtn" class="jq-btn" type="button">Toggle Message</button>
</div>

<script>
  $(function () {
    $('#toggleBtn').on('click', function () {
      $('.msg').slideToggle(250);
    });
  });
</script>
\`\`\`

## 20-Chapter Course Roadmap

| Group | Topics Covered |
|---|---|
| 1. Tutorial | Intro & CDN setup, CSS-style selectors, event delegation, ready & method chaining |
| 2. Effects | \`hide/show/toggle\`, fade transitions, slide accordions, custom \`animate()\` & callbacks |
| 3. HTML / DOM | \`text/html/val/attr/prop\`, node insertion/cleanup, CSS classes, box dimensions & traversing |
| 4. AJAX & Project | \`load()\`, \`$.get/$.post/$.ajax\`, \`noConflict()\`, vanilla JS migration & Interactive FAQ App |

[[note]]
Every **TryIt** sandbox in this course includes **jQuery 3.7.1** over jsDelivr, so you can edit snippets and see real DOM transitions immediately.
[[/note]]

[[important]]
jQuery methods use **implicit iteration**: calling \`$('.msg').hide()\` automatically updates every matching element without writing a manual \`for\` loop.
[[/important]]

## Knowledge Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'jQuery-এর মূল উদ্দেশ্য বা স্লোগান কী?',
        questionEn: 'What is the famous guiding motto of jQuery?',
        explanationBn: 'jQuery তৈরি করা হয়েছে কম কোড লিখে DOM ম্যানিপুলেশন, ইভেন্ট ও অ্যানিমেশনের মতো বেশি কাজ করার জন্য ("Write less, do more")।',
        explanationEn: 'jQuery is built around "Write less, do more" by turning multi-line DOM loops and event wiring into concise calls.',
        options: [
          { textBn: 'Write less, do more', textEn: 'Write less, do more', isCorrect: true },
          { textBn: 'Compile once, run on servers', textEn: 'Compile once, run on servers', isCorrect: false },
          { textBn: 'Zero HTML, pure CSS', textEn: 'Zero HTML, pure CSS', isCorrect: false },
          { textBn: 'Only for databases', textEn: 'Only for databases', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '$(".card").hide() কল করলে যদি পেজে ৫টি .card এলিমেন্ট থাকে, তবে কী হবে?',
        questionEn: 'What happens when you call `$(".card").hide()` on a page containing 5 `.card` elements?',
        explanationBn: 'jQuery ইমপ্লিসিট ইটারেশন (implicit iteration) ব্যবহার করে ম্যাচ করা ৫টি এলিমেন্টেই অটোমেটিক `.hide()` চালিয়ে দেয়।',
        explanationEn: 'jQuery uses implicit iteration, automatically applying `.hide()` to all 5 matched elements without a manual loop.',
        options: [
          { textBn: 'সবগুলো ৫টি .card এলিমেন্টই লুকিয়ে যাবে', textEn: 'All 5 `.card` elements are hidden automatically', isCorrect: true },
          { textBn: 'শুধু প্রথম এলিমেন্ট লুকাবে', textEn: 'Only the first `.card` is hidden', isCorrect: false },
          { textBn: 'ব্রাউজার SyntaxError দেখাবে', textEn: 'The browser throws a SyntaxError', isCorrect: false },
          { textBn: 'নিজে থেকে forEach লুপ না লিখলে কাজ করবে না', textEn: 'Nothing happens without a manual loop', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'intro',
    groupKey: 'jquery-tutorial',
    sortOrder: 2,
    titleBn: 'jQuery পরিচিতি ও CDN সেটআপ',
    titleEn: 'jQuery Intro & Setup',
    shortTitleBn: 'পরিচিতি ও সেটআপ',
    shortTitleEn: 'Intro & Setup',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি নতুন চায়ের দোকানে গেলে যেখানে চা, কফি, স্যান্ডউইচ সব অর্ডার করার জন্য আলাদা কাউন্টারে না ঘুরে একটিই স্মার্ট ডেস্ক আছে। ব্রাউজার ভেদে DOM-এর ঝামেলা সামলে **jQuery** ঠিক সেই একক ডেস্ক হিসেবে কাজ করে।

আসলে jQuery কোনো আলাদা প্রোগ্রামিং ভাষা নয়—এটি একটি মাত্র \`.js\` ফাইল, যার ভেতর রেডিমেড DOM, ইভেন্ট ও অ্যানিমেশন ফাংশন লেখা আছে।

## প্রোজেক্টে jQuery যুক্ত করার ২টি উপায়

১. **CDN (Content Delivery Network)** — সবচেয়ে দ্রুত উপায়। HTML-এর \`</body>\` ট্যাগের ঠিক আগে বা \`<head>\`-এ CDN স্ক্রিপ্ট বসাও:

\`\`\`text
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
\`\`\`

২. **npm / লোকাল বান্ডেল** — Vite বা Webpack ভিত্তিক লিগ্যাসি প্রোজেক্টে:

\`\`\`text
npm install jquery
\`\`\`

## সাধারণ DOM বনাম jQuery তুলনা

| কাজ | ভ্যানিলা JS | jQuery |
|---|---|---|
| এলিমেন্ট ধরা | \`document.querySelectorAll('.note')\` | \`$('.note')\` |
| টেক্সট বদলানো | লুপ চালিয়ে \`el.textContent = ...\` | \`$('.note').text('Updated')\` |
| ক্লিক ইভেন্ট | \`el.addEventListener('click', fn)\` | \`$('#btn').on('click', fn)\` |

## TryIt: সক্রিয় jQuery ভার্সন ও DOM টেস্ট

নিচের কোডটি চালিয়ে দেখো কীভাবে \`$.fn.jquery\` দিয়ে লাইব্রেরি লোড নিশ্চিত করা যায় এবং ইনলাইন বাটন কাজ করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="padding:14px;border:1px solid #94a3b8;border-radius:8px;max-width:400px;">
  <p style="margin:0 0 8px;"><strong>সক্রিয় jQuery ভার্সন:</strong> <span id="ver">লোড হচ্ছে...</span></p>
  <button id="pingBtn" type="button" style="padding:6px 12px;background:#0769ad;color:#fff;border:none;border-radius:6px;cursor:pointer;">
    Verify $ Function
  </button>
  <span id="pingOut" style="margin-left:8px;font-weight:600;"></span>
</div>
<script>
  $(function () {
    $('#ver').text($.fn.jquery).css({ color: '#16a34a', fontWeight: '700' });
    $('#pingBtn').on('click', function () {
      $('#pingOut').text('typeof $ === "' + typeof $ + '"');
    });
  });
</script>
\`\`\`

[[warn]]
সবসময় তোমার কাস্টম \`<script>\` ফাইলের **আগে** jQuery CDN স্ক্রিপ্ট লোড করবে। আবার তুমি যদি \`<head>\`-এ \`defer\` দিয়ে jQuery লোড করো, তবে নিজের স্ক্রিপ্টেও \`defer\` না দিলে তোমার কোড আগে রান হয়ে \`$ is not defined\` এরর দিতে পারে!
[[/warn]]

[[tip]]
অনেক সময় অ্যাড-ব্লকার বা অফলাইনে CDN ব্লক হলে গ্লোবাল \`window.jQuery\` থাকে না—বড় সাইটে ব্যাকআপ হিসেবে লোকাল ফাইল ফলব্যাক রাখা ভালো অভ্যাস।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `jQuery is not a new language—it is a single JavaScript file exporting the \`$\` (\`jQuery\`) helper function so DOM queries, events, effects, and AJAX feel uniform across browsers.

## Two Ways to Install jQuery

1. **Public CDN** — Drop one \`<script>\` tag into your HTML (no build step required):

\`\`\`text
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
\`\`\`

2. **npm Package** — Best when maintaining existing Vite, Webpack, or Laravel Mix pipelines:

\`\`\`text
npm install jquery
\`\`\`

## Quick Boilerplate Comparison

| Task | Vanilla JS | jQuery |
|---|---|---|
| Match elements | \`document.querySelectorAll('.note')\` | \`$('.note')\` |
| Update every match | Loop + \`textContent\` | \`$('.note').text('Updated')\` |
| Click listener | \`addEventListener('click', fn)\` | \`$('#btn').on('click', fn)\` |

## TryIt: Verify Active jQuery & Type Check

Click **Verify $ Function** after running the sandbox to confirm both the library version and \`typeof $\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="padding:14px;border:1px solid #94a3b8;border-radius:8px;max-width:400px;">
  <p style="margin:0 0 8px;"><strong>Loaded jQuery Version:</strong> <span id="ver">Checking...</span></p>
  <button id="pingBtn" type="button" style="padding:6px 12px;background:#0769ad;color:#fff;border:none;border-radius:6px;cursor:pointer;">
    Verify $ Function
  </button>
  <span id="pingOut" style="margin-left:8px;font-weight:600;"></span>
</div>
<script>
  $(function () {
    $('#ver').text($.fn.jquery).css({ color: '#16a34a', fontWeight: '700' });
    $('#pingBtn').on('click', function () {
      $('#pingOut').text('typeof $ === "' + typeof $ + '"');
    });
  });
</script>
\`\`\`

[[warn]]
Always load the jQuery \`<script>\` **before** any script that calls \`$\`. Putting \`defer\` on the jQuery tag while omitting \`defer\` on an inline script executes your script first and triggers \`ReferenceError: $ is not defined\`.
[[/warn]]

[[tip]]
Checking \`typeof window.jQuery === 'function'\` in legacy entry scripts is a quick safety check when debugging CDN load order issues.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'jQuery স্ক্রিপ্টের আগে কাস্টম `$()` কোড লিখলে কী ধরনের এরর দেখা দেয়?',
        questionEn: 'What error occurs if your custom `$()` script executes before the jQuery library loads?',
        explanationBn: 'jQuery লোড হওয়ার আগে `$` চিহ্ন ব্রাউজার চিনতে পারে না, তাই `$ is not defined` এরর আসে।',
        explanationEn: 'Because jQuery defines the global `$` function, invoking it early throws `ReferenceError: $ is not defined`.',
        options: [
          { textBn: '$ is not defined এরর আসে', textEn: 'ReferenceError: $ is not defined', isCorrect: true },
          { textBn: 'CSS ফাইল ডিলিট হয়ে যায়', textEn: 'CSS stylesheets stop loading', isCorrect: false },
          { textBn: 'HTML অটোমেটিক রিলোড হয়', textEn: 'The browser reloads endlessly', isCorrect: false },
          { textBn: 'কোনো এরর ছাড়াই কাজ করে', textEn: 'It queues and runs anyway', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'পেজে jQuery ঠিকভাবে লোড হয়েছে কি না ও এর ভার্সন কী, তা কোন প্রপার্টি দেখে বোঝা যায়?',
        questionEn: 'Which property reveals the active jQuery build version at runtime?',
        explanationBn: '`$.fn.jquery` চলমান jQuery ভার্সনের স্ট্রিং (যেমন `"3.7.1"`) রিটার্ন করে।',
        explanationEn: '`$.fn.jquery` returns the version string (for example `"3.7.1"`) of the loaded jQuery instance.',
        options: [
          { textBn: '$.fn.jquery', textEn: '$.fn.jquery', isCorrect: true },
          { textBn: 'document.jqueryVersion', textEn: 'document.jqueryVersion', isCorrect: false },
          { textBn: '$("#version").attr()', textEn: '$("#version").attr()', isCorrect: false },
          { textBn: 'window.jQueryTag', textEn: 'window.jQueryTag', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'syntax-selectors',
    groupKey: 'jquery-tutorial',
    sortOrder: 3,
    titleBn: 'jQuery সিনট্যাক্স ও সিলেক্টর',
    titleEn: 'jQuery Syntax & Selectors',
    shortTitleBn: 'সিনট্যাক্স ও সিলেক্টর',
    shortTitleEn: 'Syntax & Selectors',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `jQuery-র প্রায় প্রতিটি লাইন একই ছন্দে চলে: **\`$(selector).action()\`**। বিষয়টি এমন—প্রথমে টর্চলাইট দিয়ে ঘর থেকে নির্দিষ্ট জিনিসগুলো খুঁজে বের করা \`$(selector)\`, তারপর সেগুলোর ওপর কাজ চালানো \`.action()\`।

- \`$\` — jQuery ফাংশনকে ডাকে (এটি \`jQuery()\`-এর সংক্ষিপ্ত নাম)।
- \`(selector)\` — CSS-এর মতো নিয়ম ও বাড়তি ফিল্টার দিয়ে HTML এলিমেন্ট ধরে।
- \`.action()\` — ধরা পড়া সব এলিমেন্টের রঙ, লেখা বা দৃশ্যমানতা বদলে দেয়।

## সবচেয়ে জরুরি jQuery সিলেক্টর তালিকা

| সিলেক্টর | কাকে ধরে | উদাহরণ |
|---|---|---|
| ট্যাগ | নির্দিষ্ট HTML ট্যাগ | \`$('p')\` |
| আইডি | নির্দিষ্ট \`id\` | \`$('#hero-title')\` |
| ক্লাস | নির্দিষ্ট \`class\` | \`$('.card-active')\` |
| অ্যাট্রিবিউট | ইনপুট বা কাস্টম অ্যাট্রিবিউট | \`$('input[type="email"]')\` |
| পজিশন ফিল্টার | প্রথম, শেষ বা জোড়-বিজোড় | \`$('li:first')\`, \`$('tr:even')\` |
| \`$(this)\` | ইভেন্টে ক্লিক হওয়া বর্তমান এলিমেন্ট | হ্যান্ডলারের ভেতর নিজস্ব এলিমেন্ট |

## TryIt: সিলেক্টর হাইলাইট ও রিসেট পরীক্ষা

বাটনে ক্লিক করে দেখো কীভাবে \`:first\`, \`.special\` এবং \`:last\` সিলেক্টর আলাদাভাবে এলিমেন্টকে হাইলাইট করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="courseList" style="list-style:none;padding:0;max-width:360px;">
  <li class="item" style="padding:8px;border:1px solid #cbd5e1;margin-bottom:4px;border-radius:6px;">HTML5 Core</li>
  <li class="item special" style="padding:8px;border:1px solid #cbd5e1;margin-bottom:4px;border-radius:6px;">CSS3 Styling</li>
  <li class="item" style="padding:8px;border:1px solid #cbd5e1;margin-bottom:4px;border-radius:6px;">JavaScript ES6</li>
  <li class="item special" style="padding:8px;border:1px solid #cbd5e1;margin-bottom:4px;border-radius:6px;">jQuery DOM</li>
</ul>
<div style="display:flex;gap:8px;">
  <button id="markBtn" type="button" style="padding:8px 14px;cursor:pointer;">Highlight .special &amp; :first</button>
  <button id="clearBtn" type="button" style="padding:8px 14px;cursor:pointer;">Reset</button>
</div>

<script>
  $(function () {
    const $items = $('#courseList .item');
    $('#markBtn').on('click', function () {
      $('#courseList li:first').css('borderColor', '#2563eb');
      $('.special').css({ background: '#dcfce7', color: '#14532d', fontWeight: '700' });
    });
    $('#clearBtn').on('click', function () {
      $items.css({ background: '', color: '', borderColor: '#cbd5e1', fontWeight: '' });
    });
  });
</script>
\`\`\`

[[warn]]
একটি সাধারণ DOM এলিমেন্ট (যেমন \`document.getElementById('box')\`) আর jQuery অবজেক্ট \`$('#box')\` এক জিনিস নয়! সাধারণ DOM এলিমেন্টে \`.css()\` বা \`.hide()\` কল করলে \`is not a function\` এরর আসবে—আগে \`$(el)\` দিয়ে মুড়িয়ে নিতে হবে।
[[/warn]]

[[note]]
একই সিলেক্টর বারবার ব্যবহার করলে প্রতিবার \`$('.item')\` না লিখে \`const $items = $('.item')\` ভেরিয়েবলে ক্যাশ করে রাখলে ব্রাউজারকে বারবার DOM স্ক্যান করতে হয় না। ডেভেলপাররা ক্যাশ করা ভেরিয়েবলের নামের শুরুতে \`$\` দেন বোঝার সুবিধার্থে।
[[/note]]

## কুইজ

[[quiz]]`,
    contentEn: `Every jQuery line follows one readable pattern: **\`$(selector).action()\`**. First you query matching DOM nodes with CSS-style selectors, then you apply a jQuery method to the entire matched set.

- \`$\` is simply a concise alias for \`jQuery\`.
- \`(selector)\` accepts any standard CSS selector plus extra jQuery positional filters.
- \`.action()\` runs across every matched node in one shot.

## Essential Selectors Cheat Sheet

| Pattern | Matches | Example |
|---|---|---|
| Element tag | All matching tags | \`$('p')\` |
| ID | Single unique ID | \`$('#hero-title')\` |
| Class | All elements with class | \`$('.card-active')\` |
| Attribute | Matching attribute values | \`$('input[type="email"]')\` |
| Filters | First, last, or zero-indexed rows | \`$('li:first')\`, \`$('tr:even')\` |
| \`$(this)\` | Active node inside an event handler | Clicked button itself |

## TryIt: Selector Highlight & Cached Reset

Notice how we cache \`const $items = $('#courseList .item')\` once so both buttons reuse the same DOM lookup cleanly:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="courseList" style="list-style:none;padding:0;max-width:360px;">
  <li class="item" style="padding:8px;border:1px solid #cbd5e1;margin-bottom:4px;border-radius:6px;">HTML5 Core</li>
  <li class="item special" style="padding:8px;border:1px solid #cbd5e1;margin-bottom:4px;border-radius:6px;">CSS3 Styling</li>
  <li class="item" style="padding:8px;border:1px solid #cbd5e1;margin-bottom:4px;border-radius:6px;">JavaScript ES6</li>
  <li class="item special" style="padding:8px;border:1px solid #cbd5e1;margin-bottom:4px;border-radius:6px;">jQuery DOM</li>
</ul>
<div style="display:flex;gap:8px;">
  <button id="markBtn" type="button" style="padding:8px 14px;cursor:pointer;">Highlight .special &amp; :first</button>
  <button id="clearBtn" type="button" style="padding:8px 14px;cursor:pointer;">Reset</button>
</div>

<script>
  $(function () {
    const $items = $('#courseList .item');
    $('#markBtn').on('click', function () {
      $('#courseList li:first').css('borderColor', '#2563eb');
      $('.special').css({ background: '#dcfce7', color: '#14532d', fontWeight: '700' });
    });
    $('#clearBtn').on('click', function () {
      $items.css({ background: '', color: '', borderColor: '#cbd5e1', fontWeight: '' });
    });
  });
</script>
\`\`\`

[[warn]]
Do not confuse a native DOM node (\`document.getElementById('box')\`) with a jQuery wrapper (\`$('#box')\`). Calling \`.css()\` or \`.fadeOut()\` on a plain DOM node throws \`TypeError: ... is not a function\` unless wrapped via \`$(node)\`.
[[/warn]]

[[note]]
Prefixing cached jQuery variables with \`$\` (like \`const $items = $('.item')\`) is a long-standing convention so anyone reading the file knows it holds a jQuery object, not a raw DOM node.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পেজের সব `<p>` ট্যাগের ভেতর থেকে শুধু `intro` ক্লাসযুক্ত প্যারাগ্রাফ ধরতে কোন সিলেক্টর ঠিক?',
        questionEn: 'Which jQuery selector matches only `<p>` elements that also have the `intro` class?',
        explanationBn: '`p.intro` কেবল সেই `<p>` ট্যাগগুলোকে ম্যাচ করে যাদের ক্লাস `intro` আছে। মাঝখানে স্পেস দিলে তা চাইল্ড বোঝাত।',
        explanationEn: '`p.intro` combines the tag and class selector with no space between them.',
        options: [
          { textBn: "$('p.intro')", textEn: "$('p.intro')", isCorrect: true },
          { textBn: "$('p #intro')", textEn: "$('p #intro')", isCorrect: false },
          { textBn: "$('.p.intro')", textEn: "$('.p.intro')", isCorrect: false },
          { textBn: "$('p > intro')", textEn: "$('p > intro')", isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`const el = document.getElementById("box"); el.hide();` লিখলে কেন এরর আসে?',
        questionEn: 'Why does `const el = document.getElementById("box"); el.hide();` fail with a TypeError?',
        explanationBn: '`getElementById` একটি সাধারণ DOM এলিমেন্ট রিটার্ন করে যাতে jQuery-র `.hide()` মেথড থাকে না; আগে `$(el).hide()` লিখতে হবে।',
        explanationEn: '`getElementById` returns a native DOM node, not a jQuery object; wrap it in `$(el)` first.',
        options: [
          { textBn: 'el একটি সাধারণ DOM নোড, jQuery অবজেক্ট নয়', textEn: 'el is a native DOM node, not a jQuery object', isCorrect: true },
          { textBn: 'ID সিলেক্টরে # দেওয়া হয়নি', textEn: 'Because # is missing in getElementById', isCorrect: false },
          { textBn: '.hide() শুধু button ট্যাগে কাজ করে', textEn: '.hide() only works on buttons', isCorrect: false },
          { textBn: 'jQuery-তে ID দিয়ে কিছু ধরা যায় না', textEn: 'jQuery cannot select elements by ID', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'events',
    groupKey: 'jquery-tutorial',
    sortOrder: 4,
    titleBn: 'jQuery ইভেন্টস (.on ও Delegation)',
    titleEn: 'jQuery Events & Delegation',
    shortTitleBn: 'ইভেন্ট ও Delegation',
    shortTitleEn: 'Events & Delegation',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার রেস্তোরাঁর প্রতিটি টেবিলে আলাদা আলাদা ওয়েটার দাঁড় করিয়ে রাখার বদলে, গেটে একজন ম্যানেজার বসিয়ে দিলে যিনি যেকোনো টেবিলের ডাক শুনলেই সাড়া দেবেন। পরে নতুন ২টি টেবিল যোগ হলেও ম্যানেজার অটোমেটিক সেগুলোর অর্ডার নিতে পারবেন—এটাই **Event Delegation**!

## আধুনিক ইভেন্ট মেথড: \`.on()\` বনাম পুরোনো শর্টকাট

jQuery 3.x কোডে \`.click()\` বা \`.hover()\`-এর বদলে সবসময় **\`.on()\`** ব্যবহার করা সেরা অভ্যাস:

- একসাথে একাধিক ইভেন্ট (\`'mouseenter mouseleave'\`) যোগ করা যায়।
- কাজ শেষে \`.off()\` দিয়ে ইভেন্ট লিসেনার সরিয়ে মেমোরি বাঁচানো যায়।
- **Event Delegation** সাপোর্ট করে — অর্থাৎ পেজ লোডের পর ডায়নামিকভাবে তৈরি হওয়া বাটনেও ক্লিক কাজ করে!

| ইভেন্ট প্যাটার্ন | কখন ট্রিগার হয় | উদাহরণ |
|---|---|---|
| \`click\` | মাউস ক্লিক বা টাচে | \`$('#save').on('click', fn)\` |
| \`input\` | ইনপুট বক্সে প্রতি অক্ষর টাইপে | \`$('#search').on('input', fn)\` |
| \`submit\` | ফর্ম সাবমিটে (রিলোড ঠেকাতে \`e.preventDefault()\`) | \`$('#form').on('submit', fn)\` |
| Event Delegation | স্থায়ী প্যারেন্টের মাধ্যমে নতুন চাইল্ডে | \`$('#list').on('click', '.del', fn)\` |

## TryIt: ডায়নামিক টাস্ক ও Event Delegation

একটি নতুন টাস্ক যোগ করে দেখো — নতুন যোগ হওয়া \`x\` বাটনে ক্লিক করলেও ডিলিট কাজ করছে কারণ \`#taskList\` প্যারেন্টে delegation সেট করা আছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="max-width:400px;">
  <form id="taskForm" style="display:flex;gap:6px;margin-bottom:10px;">
    <input id="taskInput" type="text" placeholder="নতুন টাস্ক লিখো..." style="flex:1;padding:6px 8px;" />
    <button id="addBtn" type="submit" style="padding:6px 12px;cursor:pointer;">Add</button>
  </form>
  <ul id="taskList" style="padding-left:18px;margin:0;">
    <li style="margin-bottom:4px;">Learn jQuery .on() <button class="del-btn" type="button">x</button></li>
  </ul>
</div>

<script>
  $(function () {
    $('#taskForm').on('submit', function (e) {
      e.preventDefault();
      const val = $('#taskInput').val().toString().trim();
      if (!val) return;
      $('<li></li>')
        .css('marginBottom', '4px')
        .text(val + ' ')
        .append('<button class="del-btn" type="button">x</button>')
        .appendTo('#taskList');
      $('#taskInput').val('');
    });

    // Event delegation: works for future .del-btn elements too
    $('#taskList').on('click', '.del-btn', function () {
      $(this).closest('li').remove();
    });
  });
</script>
\`\`\`

[[warn]]
**সবচেয়ে বড় ফাঁদ (Arrow Function vs \`$(this)\`):** ইভেন্ট হ্যান্ডলারের ভেতরে \`$(this)\` ব্যবহার করলে কখনো Arrow Function \`() => { $(this)... }\` লিখবে না! Arrow ফাংশনের নিজস্ব \`this\` থাকে না বলে \`$(this)\` ক্লিক হওয়া বাটনকে ধরতে ব্যর্থ হয়। সবসময় সাধারণ \`function () { ... }\` ব্যবহার করবে।
[[/warn]]

[[important]]
নতুন এলিমেন্ট তৈরি করার সময় সরাসরি ইউজার ইনপুট কখনো \`.html()\`-এ বসাবে না; উপরের কোডের মতো \`.text(val)\` ব্যবহার করলে ক্ষতিকর HTML/Script ইনজেকশন (XSS) থেকে সাইট নিরাপদ থাকে।
[[/important]]

## কুইজ

[[quiz]]`,
    contentEn: `Instead of hiring a separate waiter for every single table in a restaurant, imagine having one attentive floor manager who responds whenever any table—even a newly added table—raises a hand. That exact pattern in the DOM is **Event Delegation**.

## Why \`.on()\` Beats Legacy Shortcuts

In modern jQuery 3.x codebases, **\`.on()\`** replaces older helpers like \`.click()\` and \`.bind()\` because it supports:

- Multiple space-separated events (\`'mouseenter mouseleave'\`) in one call
- Clean cleanup via \`.off()\` to avoid memory leaks
- **Event Delegation** for elements injected dynamically after page load

| Event Pattern | When It Fires | Typical Example |
|---|---|---|
| \`click\` | User clicks or taps | \`$('#save').on('click', fn)\` |
| \`input\` | Every keystroke or paste | Live filtering & counters |
| \`submit\` | Form submission | Use \`e.preventDefault()\` |
| Delegated click | Dynamic child clicked | \`$('#list').on('click', '.del-btn', fn)\` |

## TryIt: Form Submit & Delegated Delete

Submit a few tasks with **Enter** or **Add**, then delete any newly created row—only one listener on \`#taskList\` handles them all:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="max-width:400px;">
  <form id="taskForm" style="display:flex;gap:6px;margin-bottom:10px;">
    <input id="taskInput" type="text" placeholder="Type a task and press Enter..." style="flex:1;padding:6px 8px;" />
    <button id="addBtn" type="submit" style="padding:6px 12px;cursor:pointer;">Add</button>
  </form>
  <ul id="taskList" style="padding-left:18px;margin:0;">
    <li style="margin-bottom:4px;">Learn jQuery .on() <button class="del-btn" type="button">x</button></li>
  </ul>
</div>

<script>
  $(function () {
    $('#taskForm').on('submit', function (e) {
      e.preventDefault();
      const val = $('#taskInput').val().toString().trim();
      if (!val) return;
      $('<li></li>')
        .css('marginBottom', '4px')
        .text(val + ' ')
        .append('<button class="del-btn" type="button">x</button>')
        .appendTo('#taskList');
      $('#taskInput').val('');
    });

    $('#taskList').on('click', '.del-btn', function () {
      $(this).closest('li').remove();
    });
  });
</script>
\`\`\`

[[warn]]
**Arrow Function Trap:** Never use an arrow function \`() => {}\` when your handler relies on \`$(this)\`. Arrow functions inherit outer lexical \`this\` instead of the clicked element, breaking \`$(this).closest('li')\`. Always write \`function () { ... }\` or read \`$(e.currentTarget)\`.
[[/warn]]

[[important]]
Always render untrusted user input via \`.text()\` instead of interpolating raw HTML strings into \`.html()\`, preventing XSS injection.
[[/important]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'পেজ লোডের পর ডায়নামিকভাবে তৈরি হওয়া বাটনে ইভেন্ট কাজ করাতে কোন কৌশল ব্যবহার করা হয়?',
        questionEn: 'Which pattern lets event handlers work for buttons created dynamically after initial page load?',
        explanationBn: 'Event Delegation ব্যবহার করে স্থায়ী প্যারেন্ট এলিমেন্টে `.on("click", ".child", fn)` সেট করলে ভবিষ্যতের চাইল্ড এলিমেন্টও ইভেন্ট পায়।',
        explanationEn: 'Event delegation binds `.on(event, childSelector, handler)` on a stable parent element.',
        options: [
          { textBn: 'Event Delegation via .on(event, child, fn)', textEn: 'Event Delegation via .on(event, child, fn)', isCorrect: true },
          { textBn: '$(window).unload()', textEn: '$(window).unload()', isCorrect: false },
          { textBn: '$.noConflict()', textEn: '$.noConflict()', isCorrect: false },
          { textBn: '.empty()', textEn: '.empty()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইভেন্ট হ্যান্ডলারের ভেতরে `$(this)` ব্যবহার করতে চাইলে কেন Arrow Function (`() => {}`) লেখা উচিত নয়?',
        questionEn: 'Why should you avoid arrow functions (`() => {}`) inside a jQuery handler that uses `$(this)`?',
        explanationBn: 'Arrow ফাংশনে `this` বাইন্ড হয় না; এটি বাইরের স্কোপের `this` ধরে রাখে বলে ক্লিক হওয়া DOM এলিমেন্টকে বোঝায় না।',
        explanationEn: 'Arrow functions do not bind their own `this`, so `$(this)` fails to reference the clicked DOM element.',
        options: [
          { textBn: 'Arrow ফাংশন নিজস্ব this বাইন্ড করে না', textEn: 'Arrow functions do not bind the target element to `this`', isCorrect: true },
          { textBn: 'jQuery Arrow ফাংশন সাপোর্ট করে না', textEn: 'jQuery throws a syntax error on arrow functions', isCorrect: false },
          { textBn: 'এটি পেজ রিলোড করে দেয়', textEn: 'It forces a full page refresh', isCorrect: false },
          { textBn: 'এতে অ্যানিমেশন ধীর হয়ে যায়', textEn: 'It slows down animations', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'chaining-ready',
    groupKey: 'jquery-tutorial',
    sortOrder: 5,
    titleBn: 'Document Ready ও মেথড চেইনিং',
    titleEn: 'Document Ready & Method Chaining',
    shortTitleBn: 'Ready ও Chaining',
    shortTitleEn: 'Ready & Chaining',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `HTML ফাইল ওপর থেকে নিচে পড়া শেষ হওয়ার আগেই যদি তুমি \`$('#banner')\` খোঁজো, তাহলে ব্রাউজার বলবে—“ওরকম কিছু তো এখনো তৈরিই হয়নি!” এই ঝামেলা এড়াতেই **Document Ready** ব্যবহার করা হয়।

## Document Ready লেখার ২টি সঠিক রূপ

\`\`\`js
// পূর্ণ রূপ
$(document).ready(function () {
  // নিরাপদ DOM কোড
});

// আধুনিক সংক্ষিপ্ত রূপ (সবচেয়ে বেশি ব্যবহৃত)
$(function () {
  // নিরাপদ DOM কোড
});
\`\`\`

## মেথড চেইনিং (Method Chaining) কীভাবে কাজ করে?

ধরো কারখানার অ্যাসেম্বলি লাইন—একই বক্সের ওপর প্রথম কর্মী লেবেল লাগায়, পরের জন রঙ করে, শেষের জন প্যাকিং করে। প্রতিটি jQuery Setter ও Effect মেথড কাজ শেষে ওই এলিমেন্ট কালেকশনটিকেই (\`this\`) রিটার্ন করে। ফলে বারবার \`$('#banner')\` না খুঁজে ডট (\`.\`) দিয়ে একের পর এক কাজ জুড়ে দেওয়া যায়:

\`\`\`js
$('#alertBox')
  .text('অর্ডার সফলভাবে নিশ্চিত হয়েছে!')
  .css({ background: '#dcfce7', color: '#14532d' })
  .slideDown(250);
\`\`\`

## TryIt: এক চেইনে ৩টি পরিবর্তন ও রিটার্ন টেস্ট

বাটনে ক্লিক করে দেখো কীভাবে একটি মাত্র চেইনে টেক্সট, রঙ এবং ফেড ইফেক্ট পরপর চলে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div id="banner" style="padding:12px;border-radius:8px;border:1px solid #94a3b8;margin-bottom:10px;">
  প্রাথমিক অবস্থা (Ready)
</div>
<button id="chainBtn" type="button" style="padding:8px 14px;cursor:pointer;">Run Chained Actions</button>

<script>
  $(function () {
    $('#chainBtn').on('click', function () {
      $('#banner')
        .text('চেইনিং সফল! টেক্সট, স্টাইল ও ফেড একসাথে চলেছে।')
        .css({ background: '#e0f2fe', color: '#0369a1', borderColor: '#0284c7', fontWeight: '700' })
        .fadeOut(120)
        .fadeIn(240);
    });
  });
</script>
\`\`\`

[[warn]]
**চেইন ভেঙে যাওয়ার কারণ:** আর্গুমেন্ট ছাড়া \`.text()\`, \`.html()\`, বা \`.val()\` এর মতো **Getter মেথড** jQuery অবজেক্ট না দিয়ে সরাসরি স্ট্রিং রিটার্ন করে। তাই \`$('#banner').text().css(...)\` লিখলে \`css is not a function\` এরর দেবে!
[[/warn]]

[[tip]]
চেইনিং ৩টি মেথডের বেশি লম্বা হলে প্রতি মেথডকে নতুন লাইনে ইনডেন্ট করে লিখো—তাহলে কোড পড়া এবং ডিবাগ করা অনেক পরিষ্কার হয়।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `If your script queries \`$('#banner')\` before the browser parses that \`<div>\`, jQuery receives an empty set and silently does nothing. Wrapping setup code inside **Document Ready** waits until the HTML DOM tree is ready to query.

## Document Ready Syntax

\`\`\`js
// Explicit form
$(document).ready(function () {
  // Safe to query DOM nodes
});

// Concise shorthand (idiomatic standard)
$(function () {
  // Safe to query DOM nodes
});
\`\`\`

## Why Method Chaining Works

Think of a factory assembly line: one station stamps text, the next paints styles, and the final station runs an effect—all without fetching the box again. Most jQuery setters and effects return the original jQuery collection (\`this\`), letting you chain actions cleanly:

\`\`\`js
$('#alertBox')
  .text('Order confirmed!')
  .css({ background: '#dcfce7', color: '#14532d' })
  .slideDown(250);
\`\`\`

## TryIt: Chained DOM & Effect Pipeline

Click **Run Chained Actions** to update text, apply light-contrast styles, and run a fade transition from a single lookup:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div id="banner" style="padding:12px;border-radius:8px;border:1px solid #94a3b8;margin-bottom:10px;">
  Initial Status (Ready)
</div>
<button id="chainBtn" type="button" style="padding:8px 14px;cursor:pointer;">Run Chained Actions</button>

<script>
  $(function () {
    $('#chainBtn').on('click', function () {
      $('#banner')
        .text('Chaining worked! Text, styles, and fade ran together.')
        .css({ background: '#e0f2fe', color: '#0369a1', borderColor: '#0284c7', fontWeight: '700' })
        .fadeOut(120)
        .fadeIn(240);
    });
  });
</script>
\`\`\`

[[warn]]
**When Chaining Breaks:** Calling a **getter** with zero arguments—like \`.text()\`, \`.val()\`, or \`.width()\`—returns a plain string or number instead of the jQuery object. Trying \`$('#banner').text().css(...)\` throws a TypeError immediately.
[[/warn]]

[[tip]]
Once a chain exceeds two calls, place each method on its own indented line so reviewers can trace every mutation at a glance.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'jQuery-তে `$(function () { ... })` কী হিসেবে কাজ করে?',
        questionEn: 'What does `$(function () { ... })` represent in jQuery?',
        explanationBn: 'এটি `$(document).ready(function () { ... })`-এর সংক্ষিপ্ত রূপ, যা DOM পুরোপুরি লোড হওয়ার পর কোড চালায়।',
        explanationEn: 'It is the concise shorthand for `$(document).ready(...)`, executing once the DOM tree is parsed.',
        options: [
          { textBn: '$(document).ready() এর সংক্ষিপ্ত রূপ', textEn: 'Shorthand for $(document).ready()', isCorrect: true },
          { textBn: 'একটি AJAX পোস্ট রিকোয়েস্ট', textEn: 'An automatic AJAX POST call', isCorrect: false },
          { textBn: 'DOM এলিমেন্ট মুছে ফেলার মেথড', textEn: 'A method to delete all DOM nodes', isCorrect: false },
          { textBn: 'CSS কম্পাইলার ফাংশন', textEn: 'A CSS compiler helper', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'নিচের কোন কোডটি মেথড চেইনিং ভেঙে দেবে?',
        questionEn: 'Which statement breaks jQuery method chaining?',
        explanationBn: '`.text()` (কোনো আর্গুমেন্ট ছাড়া) স্ট্রিং রিটার্ন করে, jQuery অবজেক্ট নয়—তাই এর পর `.css()` চালানো যায় না।',
        explanationEn: 'Calling `.text()` with no arguments returns a plain string, so `.css()` cannot be chained after it.',
        options: [
          { textBn: "$('#box').text().css('color', 'red')", textEn: "$('#box').text().css('color', 'red')", isCorrect: true },
          { textBn: "$('#box').text('Hi').css('color', 'red')", textEn: "$('#box').text('Hi').css('color', 'red')", isCorrect: false },
          { textBn: "$('#box').addClass('on').fadeIn(200)", textEn: "$('#box').addClass('on').fadeIn(200)", isCorrect: false },
          { textBn: "$('#box').css('padding', '8px').hide()", textEn: "$('#box').css('padding', '8px').hide()", isCorrect: false },
        ],
      },
    ],
  },
]
