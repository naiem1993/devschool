import type { JqueryChapterDef } from './types'

export const JQUERY_BATCH_04: JqueryChapterDef[] = [
  {
    slug: 'ajax-intro',
    groupKey: 'jquery-ajax',
    sortOrder: 16,
    titleBn: 'jQuery AJAX পরিচিতি ও .load()',
    titleEn: 'jQuery AJAX Intro & load()',
    shortTitleBn: 'AJAX ও .load()',
    shortTitleEn: 'AJAX & .load()',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি একটি দোকানে অর্ডার দিলে, আর দোকানি ভেতর থেকে শুধু গরম সিঙাড়াটা তোমার প্লেটে এনে দিল—পুরো দোকানটাই ভেঙে নতুন করে সাজাতে হলো না! ওয়েবপেজ পুরো রিলোড না করেই পেছন থেকে সার্ভারের সাথে ডেটা আদান-প্রদান করে নির্দিষ্ট অংশ আপডেট করার এই প্রযুক্তিকেই **AJAX (Asynchronous JavaScript and XML)** বলে।

## সরল \`.load()\` মেথড

সার্ভার থেকে HTML টুকরো এনে সরাসরি কোনো এলিমেন্টের ভেতরে বসাতে jQuery-র সবচেয়ে সহজ মেথড হলো \`.load()\`:

\`\`\`js
$('#contentBox').load('/partials/notice.html', function (response, status, xhr) {
  if (status === 'error') {
    $('#contentBox').text('লোড করতে সমস্যা হয়েছে: ' + xhr.status);
  }
});
\`\`\`

| সুবিধা | ব্যাখ্যা |
|---|---|
| আংশিক রিফ্রেশ | পুরো পেজ রিলোড ছাড়াই নির্দিষ্ট \`<div>\` আপডেট হয় |
| কলব্যাক স্টেটাস | \`status\` প্যারামিটারে \`"success"\` বা \`"error"\` ধরা যায় |
| Fragment ফিল্টার | \`load('page.html #main')\` লিখলে শুধু \`#main\` অংশটিই বসে |

## TryIt: অ্যাসিনক্রোনাস ডেটা লোডিং (\`$.Deferred\`)

স্যান্ডবক্সে বাইরের নেটওয়ার্ক ছাড়াই নিরাপদভাবে আমরা \`$.Deferred()\` (jQuery Promise) ব্যবহার করে আসল অ্যাসিনক্রোনাস সার্ভার ডিলে ও লোডিং স্টেট অনুশীলন করছি:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="fetchBtn" type="button" style="padding:7px 14px;cursor:pointer;">Load Server Notice</button>
<div id="resultBox" style="margin-top:10px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;max-width:380px;">
  ক্লিক করে ডেটা লোড করো
</div>

<script>
  function fakeServerFetch() {
    const dfd = $.Deferred();
    setTimeout(function () {
      dfd.resolve({ title: 'নতুন সংস্করণ ৪.২ রিলিজ হয়েছে', items: 3 });
    }, 350);
    return dfd.promise();
  }

  $(function () {
    $('#fetchBtn').on('click', function () {
      const $btn = $(this).prop('disabled', true);
      $('#resultBox').text('লোড হচ্ছে...');
      fakeServerFetch().done(function (data) {
        $('#resultBox').text(data.title + ' — মোট আপডেট: ' + data.items);
      }).always(function () {
        $btn.prop('disabled', false);
      });
    });
  });
</script>
\`\`\`

[[warn]]
**CORS ও Same-Origin সীমাবদ্ধতা:** ব্রাউজারের নিরাপত্তা নিয়মে \`.load('https://other-site.com/page.html')\` করলে অন্য ডোমেইন থেকে CORS অনুমতি না থাকলে রিকোয়েস্ট ব্লক হয়ে যাবে। নিজস্ব API বা অনুমোদিত সার্ভার এন্ডপয়েন্টেই AJAX কল করবে।
[[/warn]]

[[note]]
আধুনিক ব্রাউজারে নেটিভ \`fetch()\` থাকলেও পুরোনো ও এন্টারপ্রাইজ কোডবেসে jQuery-র \`.done()\`, \`.fail()\` এবং \`$.Deferred()\` প্রচুর ব্যবহৃত হয়।
[[/note]]

## কুইজ

[[quiz]]`,
    contentEn: `**AJAX (Asynchronous JavaScript and XML)** lets a page fetch or send server data in the background and refresh just one panel without reloading the entire browser tab.

## The Quick \`.load()\` Helper

\`.load(url, data, callback)\` downloads HTML from a URL and injects it straight into the matched container:

\`\`\`js
$('#contentBox').load('/partials/notice.html', function (response, status, xhr) {
  if (status === 'error') {
    $('#contentBox').text('Failed to load: ' + xhr.status);
  }
});
\`\`\`

- Appending a space + CSS selector inside the URL string loads only that fragment: \`$('#bio').load('about.html #profile')\`.

## TryIt: Async Loading States with \`$.Deferred()\`

Inside this sandbox, \`$.Deferred()\` simulates a 350ms server round-trip safely while disabling double-clicks cleanly:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="fetchBtn" type="button" style="padding:7px 14px;cursor:pointer;">Load Server Notice</button>
<div id="resultBox" style="margin-top:10px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;max-width:380px;">
  Click to fetch notice
</div>

<script>
  function fakeServerFetch() {
    const dfd = $.Deferred();
    setTimeout(function () {
      dfd.resolve({ title: 'Release v4.2 Live', items: 3 });
    }, 350);
    return dfd.promise();
  }

  $(function () {
    $('#fetchBtn').on('click', function () {
      const $btn = $(this).prop('disabled', true);
      $('#resultBox').text('Loading...');
      fakeServerFetch().done(function (data) {
        $('#resultBox').text(data.title + ' — Updates: ' + data.items);
      }).always(function () {
        $btn.prop('disabled', false);
      });
    });
  });
</script>
\`\`\`

[[warn]]
**Same-Origin & CORS:** Browsers block \`.load()\` or AJAX requests to third-party origins unless that remote server explicitly returns \`Access-Control-Allow-Origin\` headers.
[[/warn]]

[[note]]
While modern apps default to \`fetch()\`, maintaining jQuery codebases requires familiarity with \`$.Deferred()\`, \`.done()\`, and \`.fail()\`.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো পূর্ণ HTML পেজের ভেতর থেকে শুধু `#summary` অংশটুকু লোড করতে `.load()` কীভাবে লিখতে হয়?',
        questionEn: 'How do you load only the `#summary` fragment from `report.html` using `.load()`?',
        explanationBn: '`.load()`-এর URL স্ট্রিংয়ে স্পেস দিয়ে CSS সিলেক্টর যোগ করলে শুধু ওই অংশটুকুই DOM-এ বসে।',
        explanationEn: 'Appending a space and a selector to the `.load()` URL filters the fetched HTML fragment.',
        options: [
          { textBn: "$('#out').load('report.html #summary')", textEn: "$('#out').load('report.html #summary')", isCorrect: true },
          { textBn: "$('#out').load('report.html', '#summary')", textEn: "$('#out').load('report.html', '#summary')", isCorrect: false },
          { textBn: "$('#out').get('report.html#summary')", textEn: "$('#out').get('report.html#summary')", isCorrect: false },
          { textBn: "$('#summary').ajax('report.html')", textEn: "$('#summary').ajax('report.html')", isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'অ্যাসিনক্রোনাস `.load()` কল করার সময় অন্য ডোমেইনের পেজ সাধারণত কেন ব্লক হয়ে যায়?',
        questionEn: 'Why does calling `.load()` against an external third-party domain usually fail in the browser?',
        explanationBn: 'ব্রাউজারের Same-Origin Policy ও CORS অনুমতির অভাবে অনুমোদনহীন ক্রস-অরিজিন AJAX রিকোয়েস্ট ব্লক হয়।',
        explanationEn: 'Browser Same-Origin Policy blocks cross-origin requests unless the remote server opts in via CORS headers.',
        options: [
          { textBn: 'ব্রাউজারের Same-Origin / CORS নিরাপত্তা নীতির কারণে', textEn: 'Browser Same-Origin / CORS security restrictions', isCorrect: true },
          { textBn: 'jQuery শুধু XML ফাইল সাপোর্ট করে', textEn: 'jQuery only supports XML responses', isCorrect: false },
          { textBn: '.load() শুধু button ট্যাগে কাজ করে', textEn: '.load() only works on buttons', isCorrect: false },
          { textBn: 'HTTPS ছাড়া কোনো GET চলে না', textEn: 'GET requests do not exist in jQuery', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'ajax-get-post',
    groupKey: 'jquery-ajax',
    sortOrder: 17,
    titleBn: 'AJAX $.get(), $.post() ও $.ajax()',
    titleEn: 'jQuery $.get(), $.post() & $.ajax()',
    shortTitleBn: '$.get, $.post ও $.ajax',
    shortTitleEn: '$.get / $.post / $.ajax',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `সার্ভার থেকে ডেটা পড়তে (\`GET\`), ফর্ম সাবমিট করতে (\`POST\`), অথবা কাস্টম হেডার, টাইমআউট ও জেসন পেলোড পাঠাতে jQuery-র গ্লোবাল AJAX মেথডসমূহ ব্যবহৃত হয়।

## ৩টি মূল গ্লোবাল AJAX প্যাটার্ন

\`\`\`js
// ১. সহজ GET রিকোয়েস্ট
$.get('/api/tutorials', { lang: 'bn' })
  .done(function (data) { console.log(data); })
  .fail(function (xhr) { console.error('Status:', xhr.status); });

// ২. ফর্ম ডেটা পাঠাতে POST
$.post('/api/reviews', { name: 'Karim', stars: 5 })
  .done(function (res) { console.log('Saved!', res); });

// ৩. পূর্ণ কনফিগারেশনসহ JSON POST ($.ajax)
$.ajax({
  url: '/api/tutorials',
  method: 'POST',
  contentType: 'application/json',
  data: JSON.stringify({ title: 'jQuery Guide' }),
  dataType: 'json',
  timeout: 5000
}).done(renderRows).fail(showError).always(hideSpinner);
\`\`\`

## TryIt: ফর্ম Serialize ও JSON পেলোড প্রিভিউ

নিচের ফর্মে ইনপুট বদলে সাবমিট করো—দেখো \`$(this).serialize()\` কীভাবে সব \`name\` অ্যাট্রিবিউটযুক্ত ফিল্ডকে URL query string-এ পরিণত করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<form id="apiForm" style="max-width:360px;display:grid;gap:8px;">
  <input name="course" value="jquery" style="padding:6px 8px;" />
  <input name="level" value="beginner" style="padding:6px 8px;" />
  <button type="submit" style="padding:7px;cursor:pointer;">Preview AJAX Payload</button>
</form>
<pre id="payloadOut" style="margin-top:8px;padding:8px;border:1px dashed #94a3b8;border-radius:6px;"></pre>

<script>
  $(function () {
    $('#apiForm').on('submit', function (e) {
      e.preventDefault();
      const query = $(this).serialize();
      const obj = { url: '/api/enroll?' + query, method: 'POST', dataType: 'json' };
      $('#payloadOut').text(JSON.stringify(obj, null, 2));
    });
  });
</script>
\`\`\`

[[warn]]
**দুটি সাধারণ ভুল:**
১. ফর্মের \`submit\` ইভেন্টে \`e.preventDefault()\` না দিলে AJAX কল শেষ হওয়ার আগেই ব্রাউজার পুরো পেজ রিলোড করে দেবে!
২. আধুনিক JSON API-তে \`$.ajax()\` পাঠানোর সময় \`data: obj\` দিলে jQuery সেটিকে form-encoded পাঠায়; JSON বডি পাঠাতে হলে অবশ্যই \`contentType: 'application/json'\` এবং \`data: JSON.stringify(obj)\` দিতে হবে।
[[/warn]]

[[tip]]
রিকোয়েস্ট সফল হোক বা এরর আসুক—সর্বদা **\`.always()\`** চেইনে লোডিং স্পিনার বন্ধ বা বাটন পুনরায় সচল করবে।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Use **\`$.get()\`, \`$.post()\`,** and configurable **\`$.ajax()\`** calls to fetch JSON feeds, post form payloads, attach custom headers, and handle timeouts cleanly.

## Request Patterns

\`\`\`js
// 1. Shorthand GET
$.get('/api/tutorials', { lang: 'en' })
  .done(function (data) { console.log(data); })
  .fail(function (xhr) { console.error(xhr.status); });

// 2. Shorthand form-encoded POST
$.post('/api/reviews', { name: 'Karim', stars: 5 })
  .done(function () { console.log('Saved'); });

// 3. Full JSON POST with $.ajax()
$.ajax({
  url: '/api/tutorials',
  method: 'POST',
  contentType: 'application/json',
  data: JSON.stringify({ title: 'jQuery Guide' }),
  dataType: 'json',
  timeout: 5000
}).done(renderRows).fail(showError).always(hideSpinner);
\`\`\`

## TryIt: Form Serialization Preview

Edit the fields and submit to watch \`.serialize()\` convert named inputs into a clean query string without reloading the page:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<form id="apiForm" style="max-width:360px;display:grid;gap:8px;">
  <input name="course" value="jquery" style="padding:6px 8px;" />
  <input name="level" value="beginner" style="padding:6px 8px;" />
  <button type="submit" style="padding:7px;cursor:pointer;">Preview AJAX Payload</button>
</form>
<pre id="payloadOut" style="margin-top:8px;padding:8px;border:1px dashed #94a3b8;border-radius:6px;"></pre>

<script>
  $(function () {
    $('#apiForm').on('submit', function (e) {
      e.preventDefault();
      const query = $(this).serialize();
      const obj = { url: '/api/enroll?' + query, method: 'POST', dataType: 'json' };
      $('#payloadOut').text(JSON.stringify(obj, null, 2));
    });
  });
</script>
\`\`\`

[[warn]]
Watch out for two traps:
1. Omitting \`e.preventDefault()\` inside a form \`submit\` handler triggers a full page refresh before your AJAX call finishes.
2. Passing a plain JS object to \`$.ajax({ data: obj })\` sends form-urlencoded data by default; REST endpoints expecting JSON require both \`contentType: 'application/json'\` and \`data: JSON.stringify(obj)\`.
[[/warn]]

[[tip]]
Chain **\`.always()\`** onto every \`$.ajax()\` call to reliably re-enable submit buttons and hide spinners whether the request succeeds or fails.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`$.ajax()` রিকোয়েস্ট সফল হোক বা ব্যর্থ — উভয় ক্ষেত্রেই লোডিং স্পিনার বন্ধ করতে কোন চেইন মেথড ব্যবহার করা হয়?',
        questionEn: 'Which jqXHR method runs regardless of whether a `$.ajax()` request succeeded or failed?',
        explanationBn: '`.always()` অনুরোধ সফল (.done) বা ব্যর্থ (.fail) উভয় অবস্থাতেই চলে, যেমন JavaScript Promise-এ `.finally()`।',
        explanationEn: '`.always()` fires on both success and failure—mirroring `.finally()` in native Promises.',
        options: [
          { textBn: '.always()', textEn: '.always()', isCorrect: true },
          { textBn: '.done()', textEn: '.done()', isCorrect: false },
          { textBn: '.serialize()', textEn: '.serialize()', isCorrect: false },
          { textBn: '.load()', textEn: '.load()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`.serialize()` ঠিকমতো কাজ করতে হলে ফর্মের `<input>` এলিমেন্টগুলোতে কোন অ্যাট্রিবিউট থাকা আবশ্যক?',
        questionEn: 'Which attribute MUST exist on form inputs for `$(form).serialize()` to include their values?',
        explanationBn: '`.serialize()` প্রতিটি ফর্ম ফিল্ডের `name` অ্যাট্রিবিউটকে key হিসেবে নিয়ে query string বানায়; শুধু `id` থাকলে তা বাদ পড়ে যায়।',
        explanationEn: '`.serialize()` uses each control’s `name` attribute as the key; inputs with only `id` are ignored.',
        options: [
          { textBn: 'name অ্যাট্রিবিউট', textEn: 'The `name` attribute', isCorrect: true },
          { textBn: 'placeholder অ্যাট্রিবিউট', textEn: 'The `placeholder` attribute', isCorrect: false },
          { textBn: 'tabindex অ্যাট্রিবিউট', textEn: 'The `tabindex` attribute', isCorrect: false },
          { textBn: 'alt অ্যাট্রিবিউট', textEn: 'The `alt` attribute', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'noconflict-misc',
    groupKey: 'jquery-ajax',
    sortOrder: 18,
    titleBn: '$.noConflict(), $.each() ও ইউটিলিটি মেথড',
    titleEn: 'jQuery noConflict(), $.each() & Utilities',
    shortTitleBn: 'noConflict ও Utilities',
    shortTitleEn: 'noConflict & Utilities',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `WordPress বা পুরোনো কোনো CMS থিমে অনেক সময় একাধিক স্ক্রিপ্ট একসাথে চলে, যেখানে অন্য কোনো লাইব্রেরিও \`$\` চিহ্ন ব্যবহার করতে পারে! এই নামের সংঘাত এড়াতে এবং অ্যারে বা DOM কালেকশনে লুপ চালাতে jQuery চমৎকার কিছু ইউটিলিটি দেয়।

## গুরুত্বপূর্ণ ইউটিলিটি ফাংশন

| ইউটিলিটি | কাজ | উদাহরণ |
|---|---|---|
| \`$.noConflict()\` | গ্লোবাল \`$\` ছেড়ে দিয়ে কাস্টম এলিয়াস বানায় | \`const $jq = $.noConflict();\` |
| \`$.each(arr, fn)\` | সাধারণ অ্যারে বা অবজেক্টের ওপর লুপ | \`$.each(items, function (i, val) { ... })\` |
| \`$(sel).each(fn)\` | ম্যাচ করা DOM এলিমেন্টের ওপর লুপ | \`$('li').each(function (i, domEl) { ... })\` |
| \`$(sel).filter(fn)\` | শর্ত অনুযায়ী কালেকশন ছোট করা | ম্যাচিং আইটেম আলাদা করা |

## TryIt: রিয়েল-টাইম সার্চ ফিল্টার (\`.each()\` ও \`.toggle()\`)

সার্চ বক্সে টাইপ করো (যেমন \`py\`, \`css\`, \`dom\`)—দেখো \`$('#langList li').each()\` কীভাবে ম্যাচ না করা আইটেম লুকিয়ে দেয় এবং \`#matchCount\` আপডেট করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="max-width:340px;">
  <input id="filterIn" type="text" placeholder="সার্চ করো (যেমন py, css)..." style="padding:7px 10px;width:100%;margin-bottom:6px;" />
  <p id="matchCount" style="font-size:12px;margin:0 0 8px;">দেখানো হচ্ছে: 5টি</p>
  <ul id="langList" style="padding-left:18px;margin:0;">
    <li>HTML5 Semantics</li>
    <li>CSS3 Flexbox &amp; Grid</li>
    <li>JavaScript ES2025</li>
    <li>Python Automation</li>
    <li>jQuery DOM</li>
  </ul>
</div>

<script>
  $(function () {
    $('#filterIn').on('input', function () {
      const q = $(this).val().toString().toLowerCase().trim();
      let shown = 0;
      $('#langList li').each(function () {
        const match = $(this).text().toLowerCase().includes(q);
        $(this).toggle(match);
        if (match) shown += 1;
      });
      $('#matchCount').text('দেখানো হচ্ছে: ' + shown + 'টি');
    });
  });
</script>
\`\`\`

[[warn]]
**\`$.each()\`-এ \`return false\` ফাঁদ:** জাভাস্ক্রিপ্টের \`forEach()\`-এ মাঝপথে লুপ থামানো যায় না, কিন্তু jQuery-র \`.each()\` লুপের ভেতর \`return false;\` লিখলে লুপ তাৎক্ষণিক \`break\` হয়ে যায়! তাই লুপ থামাতে না চাইলে কখনো \`return false\` লিখবে না।
[[/warn]]

[[note]]
WordPress-এ \`$.noConflict()\` চালু থাকে বলে ডেভেলপাররা কোডের চারপাশে একটি নিরাপদ IIFE মোড়ক দেন: \`jQuery(function ($) { /* এখানে $ নিরাপদে jQuery! */ });\`।
[[/note]]

## কুইজ

[[quiz]]`,
    contentEn: `Because WordPress and legacy CMS stacks often load multiple scripts alongside jQuery, another library may claim the global \`$\` symbol. **\`$.noConflict()\`** frees \`$\` cleanly, while **\`.each()\`** and **\`.filter()\`** streamline collection iteration.

## Essential Utilities

| Utility | Purpose | Example |
|---|---|---|
| \`$.noConflict()\` | Frees global \`$\` and returns \`jQuery\` | \`const $jq = $.noConflict();\` |
| \`$.each(arr, fn)\` | Iterates plain arrays or objects | \`$.each(rows, function (i, item) { ... })\` |
| \`$(sel).each(fn)\` | Iterates matched DOM nodes | \`$('li').each(function (i) { ... })\` |
| \`$(sel).filter(fn)\` | Keeps elements matching a predicate | Filtering visible rows |

## TryIt: Live Case-Insensitive Filter & Counter

Type \`py\`, \`css\`, or \`dom\` below to filter list items with \`.each()\` and update the visible count:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="max-width:340px;">
  <input id="filterIn" type="text" placeholder="Search (e.g. py, css)..." style="padding:7px 10px;width:100%;margin-bottom:6px;" />
  <p id="matchCount" style="font-size:12px;margin:0 0 8px;">Showing: 5</p>
  <ul id="langList" style="padding-left:18px;margin:0;">
    <li>HTML5 Semantics</li>
    <li>CSS3 Flexbox &amp; Grid</li>
    <li>JavaScript ES2025</li>
    <li>Python Automation</li>
    <li>jQuery DOM</li>
  </ul>
</div>

<script>
  $(function () {
    $('#filterIn').on('input', function () {
      const q = $(this).val().toString().toLowerCase().trim();
      let shown = 0;
      $('#langList li').each(function () {
        const match = $(this).text().toLowerCase().includes(q);
        $(this).toggle(match);
        if (match) shown += 1;
      });
      $('#matchCount').text('Showing: ' + shown);
    });
  });
</script>
\`\`\`

[[warn]]
Inside jQuery's \`.each()\`, returning \`false\` acts like \`break\` and aborts the remaining iterations early! Return \`true\` (or nothing) to continue to the next item like \`continue\`.
[[/warn]]

[[note]]
In WordPress themes where \`$.noConflict()\` is active by default, passing \`$\` into Document Ready lets you write normal \`$\` code locally: \`jQuery(function ($) { /* $ is jQuery here */ });\`.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'অন্য জাভাস্ক্রিপ্ট লাইব্রেরির সাথে `$` নামের সংঘাত দূর করতে কোন মেথড ব্যবহার করা হয়?',
        questionEn: 'Which jQuery method prevents `$` naming collisions with other libraries?',
        explanationBn: '`$.noConflict()` গ্লোবাল `$` ছেড়ে দেয় যাতে `jQuery` বা নিজের নির্ধারিত এলিয়াস দিয়ে কাজ করা যায়।',
        explanationEn: '`$.noConflict()` releases control of the global `$` identifier while leaving `jQuery` intact.',
        options: [
          { textBn: '$.noConflict()', textEn: '$.noConflict()', isCorrect: true },
          { textBn: '$.each()', textEn: '$.each()', isCorrect: false },
          { textBn: '$.stop()', textEn: '$.stop()', isCorrect: false },
          { textBn: '$.Deferred()', textEn: '$.Deferred()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'jQuery-র `.each()` লুপের ভেতর থেকে `return false;` দিলে কী ঘটে?',
        questionEn: 'What happens if a callback inside jQuery `.each()` executes `return false;`?',
        explanationBn: '`.each()` লুপে `return false` মানে হলো `break` — অর্থাৎ বাকি আইটেমগুলোতে আর লুপ না চালিয়ে সেখানেই থেমে যায়।',
        explanationEn: 'Returning `false` inside `.each()` acts like a `break` statement, stopping further iterations.',
        options: [
          { textBn: 'লুপটি break হয়ে সাথে সাথে থেমে যায়', textEn: 'It acts like `break` and stops the loop immediately', isCorrect: true },
          { textBn: 'সব এলিমেন্ট hide হয়ে যায়', textEn: 'All matched elements become hidden', isCorrect: false },
          { textBn: 'কোনো প্রভাবই পড়ে না', textEn: 'Nothing happens at all', isCorrect: false },
          { textBn: 'ReferenceError দেখা দেয়', textEn: 'It throws a ReferenceError', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'plugins-modern-migration',
    groupKey: 'jquery-ajax',
    sortOrder: 19,
    titleBn: 'jQuery প্লাগইন ও আধুনিক JS-এ রূপান্তর',
    titleEn: 'jQuery Plugins & Modern JS Migration',
    shortTitleBn: 'Plugins ও Migration',
    shortTitleEn: 'Plugins & Migration',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার প্রোজেক্টে বারবার একইভাবে কার্ডে ব্যাজ লাগাতে হচ্ছে। jQuery-র \`$.fn\` প্রোটোটাইপে নতুন মেথড যোগ করে নিজস্ব প্লাগইন বানিয়ে নিলে তুমি \`$('.card').badgeHighlight()\` লিখে যেকোনো জায়গায় ডাকতে পারবে!

পাশাপাশি কোনো পুরোনো প্রোজেক্ট আধুনিকীকরণের সময় কীভাবে jQuery কোডকে ধাপে ধাপে **Vanilla JS (ES2020+)**-এ নেবে তা জানাও আজকের ফ্রন্টএন্ড ইঞ্জিনিয়ারদের বড় দক্ষতা।

## নিজস্ব প্লাগইন লেখা (\`$.fn\`)

\`\`\`js
$.fn.badgeHighlight = function (bg = '#dcfce7') {
  return this.each(function () {
    $(this).css({ backgroundColor: bg, color: '#14532d', padding: '4px 8px', borderRadius: '6px' });
  });
};
\`\`\`

*(লক্ষ্য করো: \`return this.each(...)\` লিখলে একাধিক এলিমেন্ট আলাদাভাবে প্রসেস হয় এবং পরের মেথড চেইনিংও অটুট থাকে!)*

## jQuery → আধুনিক ভ্যানিলা JS চিটশিট

| jQuery | আধুনিক Vanilla JS |
|---|---|
| \`$('.btn')\` | \`document.querySelectorAll('.btn')\` |
| \`$('#box').addClass('open')\` | \`box.classList.add('open')\` |
| \`$(el).closest('.card')\` | \`el.closest('.card')\` |
| \`$.get('/api/data')\` | \`await fetch('/api/data').then(r => r.json())\` |

## TryIt: কাস্টম \`$.fn\` প্লাগইন ও মেথড চেইনিং

নিচের কোডে আমরা \`$.fn.badgeHighlight\` নামে একটি চেইনেবল প্লাগইন লিখেছি, যা অ্যাপ্লাই করার পর \`.fadeOut().fadeIn()\` চেইনিংও সুন্দরভাবে চালায়:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div class="stat" style="margin-bottom:6px;">মোট শিক্ষার্থী: <span>120</span></div>
<div class="stat" style="margin-bottom:6px;">সম্পন্ন প্রোজেক্ট: <span>45</span></div>
<button id="pluginBtn" type="button" style="margin-top:8px;padding:7px 14px;cursor:pointer;">Apply Custom Plugin</button>

<script>
  $.fn.badgeHighlight = function (bg) {
    return this.each(function () {
      $(this).css({
        background: bg || '#dcfce7',
        color: '#14532d',
        padding: '4px 8px',
        borderRadius: '6px',
        fontWeight: '600'
      });
    });
  };

  $(function () {
    $('#pluginBtn').on('click', function () {
      $('.stat').badgeHighlight('#dbeafe').fadeOut(100).fadeIn(200);
    });
  });
</script>
\`\`\`

[[warn]]
**Arrow Function প্লাগইনে কাজ করবে না:** কখনো \`$.fn.myPlugin = () => { return this.css(...); }\` লিখবে না! প্লাগইনের ভেতরে \`this\` যেন jQuery কালেকশনকে ধরে রাখে সেজন্য অবশ্যই সাধারণ \`function () { ... }\` ব্যবহার করতে হবে।
[[/warn]]

[[tip]]
কোনো পুরোনো অ্যাপ থেকে jQuery সরাতে চাইলে একসাথে পুরো সাইট না ভেঙে প্রথমে \`$.ajax()\` → \`fetch()\` এবং সাধারণ সিলেক্টরগুলো \`querySelectorAll()\`-এ ধাপে ধাপে মাইগ্রেট করো।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Attaching reusable methods onto \`$.fn\` lets you author custom jQuery plugins that blend cleanly with built-in methods. Meanwhile, understanding each method's Vanilla JS counterpart helps you gradually modernize legacy codebases without risky big-bang rewrites.

## Authoring a Chainable Plugin on \`$.fn\`

\`\`\`js
$.fn.badgeHighlight = function (bg = '#dcfce7') {
  return this.each(function () {
    $(this).css({ backgroundColor: bg, color: '#14532d', padding: '4px 8px', borderRadius: '6px' });
  });
};
\`\`\`

*(Returning \`this.each(...)\` processes each matched element safely while preserving method chaining!)*

## jQuery → Modern Vanilla JS Migration Map

| jQuery | Modern Browser API |
|---|---|
| \`$('.btn')\` | \`document.querySelectorAll('.btn')\` |
| \`$('#box').addClass('open')\` | \`box.classList.add('open')\` |
| \`$(el).closest('.card')\` | \`el.closest('.card')\` |
| \`$.get('/api/data')\` | \`await fetch('/api/data').then(r => r.json())\` |

## TryIt: Custom Chainable \`$.fn\` Plugin

Notice how calling \`.badgeHighlight('#dbeafe')\` still allows \`.fadeOut(100).fadeIn(200)\` right after it because the plugin returns \`this.each(...)\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div class="stat" style="margin-bottom:6px;">Total Students: <span>120</span></div>
<div class="stat" style="margin-bottom:6px;">Completed Projects: <span>45</span></div>
<button id="pluginBtn" type="button" style="margin-top:8px;padding:7px 14px;cursor:pointer;">Apply Custom Plugin</button>

<script>
  $.fn.badgeHighlight = function (bg) {
    return this.each(function () {
      $(this).css({
        background: bg || '#dcfce7',
        color: '#14532d',
        padding: '4px 8px',
        borderRadius: '6px',
        fontWeight: '600'
      });
    });
  };

  $(function () {
    $('#pluginBtn').on('click', function () {
      $('.stat').badgeHighlight('#dbeafe').fadeOut(100).fadeIn(200);
    });
  });
</script>
\`\`\`

[[warn]]
Never define a \`$.fn\` plugin using an arrow function (\`$.fn.myPlugin = () => ...\`)—arrow functions do not bind \`this\` to the jQuery collection, breaking both element updates and chaining.
[[/warn]]

[[tip]]
Migrate legacy apps incrementally: start by swapping \`$.ajax()\` for \`fetch()\`, then replace one module's selectors with \`querySelectorAll()\` and \`classList\`.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি কাস্টম jQuery প্লাগইনের (`$.fn.myPlugin`) ভেতর থেকে অবশ্যই কী রিটার্ন করলে তার পর মেথড চেইনিং কাজ করবে?',
        questionEn: 'What must a custom `$.fn` jQuery plugin return to preserve method chaining?',
        explanationBn: '`return this` (বা `return this.each(...)`) দিলে কাস্টম প্লাগইন কল করার পরেও `.fadeIn()` বা `.css()` চেইন করা যায়।',
        explanationEn: 'Returning `this` (or `this.each(...)`) passes the jQuery collection along to subsequent chained methods.',
        options: [
          { textBn: 'this বা this.each(...) (বর্তমান jQuery কালেকশন)', textEn: 'this or this.each(...) (the jQuery collection)', isCorrect: true },
          { textBn: 'undefined', textEn: 'undefined', isCorrect: false },
          { textBn: 'document.title', textEn: 'document.title', isCorrect: false },
          { textBn: 'একটি HTML স্ট্রিং', textEn: 'A raw HTML string', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'আধুনিক ভ্যানিলা JS-এ `$(el).closest(".card")`-এর সরাসরি সমতুল্য নেটিভ DOM API কোনটি?',
        questionEn: 'Which native modern DOM method directly replaces jQuery `$(el).closest(".card")`?',
        explanationBn: 'আধুনিক সব ব্রাউজারেই নেটিভ `el.closest(".card")` বিল্ট-ইন থাকে।',
        explanationEn: 'Modern browsers natively implement `Element.prototype.closest()`, matching jQuery’s behavior.',
        options: [
          { textBn: 'el.closest(".card")', textEn: 'el.closest(".card")', isCorrect: true },
          { textBn: 'el.findParent(".card")', textEn: 'el.findParent(".card")', isCorrect: false },
          { textBn: 'document.closest(".card")', textEn: 'document.closest(".card")', isCorrect: false },
          { textBn: 'el.up(".card")', textEn: 'el.up(".card")', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'interactive-faq-project',
    groupKey: 'jquery-ajax',
    sortOrder: 20,
    titleBn: 'ক্যাপস্টোন প্রজেক্ট: Interactive FAQ ও ফিল্টার ড্যাশবোর্ড',
    titleEn: 'Capstone Project: Interactive FAQ & Live Filter',
    isSinglePage: true,
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `পুরো jQuery কোর্সে তুমি সিলেক্টর, ইভেন্ট ডেলিগেশন, অ্যাকর্ডিয়ন স্লাইড ইফেক্ট, CSS ক্লাস টগল, নিরাপদ DOM ইনসার্শন এবং লাইভ সার্চ ফিল্টার শিখেছ। এখন এই সবগুলো একত্রে জুড়ে একটি পূর্ণাঙ্গ **Interactive Knowledge Base & FAQ Dashboard** তৈরি করব।

## প্রজেক্টের মূল ফিচারসমূহ

- **লাইভ সার্চ ইনপুট** — টাইপ করার সাথে সাথে ম্যাচ থাকা প্রশ্ন দেখাবে ও দৃশ্যমান কাউন্টার আপডেট করবে।
- **ক্যাটাগরি ফিল্টার** — \`All\`, \`DOM\`, \`Effects\` ট্যাব দিয়ে \`data-cat\` ফিল্টারিং।
- **সিঙ্গেল-ওপেন অ্যাকর্ডিয়ন** — ক্লিকে উত্তর খোলা ও \`slideUp()\` দিয়ে বাকিগুলো গুটিয়ে রাখা।
- **নতুন প্রশ্ন যোগ (Event Delegation + XSS-নিরাপদ \`.text()\`)** — নিচের ফর্ম থেকে নতুন FAQ আইটেম যোগ করলেও অ্যাকর্ডিয়ন ও ফিল্টার সাথে সাথে কাজ করবে!

## TryIt: পূর্ণাঙ্গ Interactive FAQ ড্যাশবোর্ড

সার্চ করো, ক্যাটাগরি চাপো এবং নিজের একটি নতুন FAQ যোগ করে দেখো কীভাবে ইভেন্ট ডেলিগেশন সাথে সাথে কাজ করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>
  .kb-wrap { max-width: 560px; margin: 0 auto; font-family: system-ui, sans-serif; }
  .kb-controls { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  .kb-btn { padding: 5px 10px; border: 1px solid #cbd5e1; border-radius: 6px; background: #ffffff; color: #0f172a; cursor: pointer; font-size: 12px; font-weight: 600; }
  .kb-btn.active { background: #0769ad; color: #ffffff; border-color: #0769ad; font-weight: 700; }
  .faq-item { border: 1px solid #cbd5e1; border-radius: 8px; margin-bottom: 8px; overflow: hidden; }
  .faq-q { width: 100%; text-align: left; padding: 10px 12px; font-weight: 700; background: #f8fafc; border: none; cursor: pointer; color: #0f172a; }
  .faq-a { padding: 10px 12px; display: none; background: #ffffff; color: #334155; font-size: 14px; border-top: 1px solid #e2e8f0; }
  .kb-add { margin-top: 12px; padding: 10px; border: 1px dashed #94a3b8; border-radius: 8px; display: grid; gap: 6px; }
</style>

<div class="kb-wrap">
  <div class="kb-controls">
    <input id="kbSearch" type="text" placeholder="প্রশ্ন খুঁজুন..." style="flex:1;min-width:160px;padding:6px 10px;" />
    <button class="kb-btn active" data-cat="all" type="button">All</button>
    <button class="kb-btn" data-cat="dom" type="button">DOM</button>
    <button class="kb-btn" data-cat="effects" type="button">Effects</button>
  </div>
  <p id="kbCount" style="font-size:12px;margin:0 0 8px;">মোট দৃশ্যমান প্রশ্ন: 3</p>

  <div id="kbList">
    <div class="faq-item" data-cat="dom">
      <button class="faq-q" type="button">Event Delegation কখন কাজে লাগে?</button>
      <div class="faq-a">যখন পেজে ডায়নামিকভাবে নতুন এলিমেন্ট যোগ হয়, তখন প্যারেন্টে .on() লাগালে নতুন আইটেমেও ক্লিক কাজ করে।</div>
    </div>
    <div class="faq-item" data-cat="effects">
      <button class="faq-q" type="button">slideToggle আর fadeToggle-এর পার্থক্য কী?</button>
      <div class="faq-a">slideToggle উচ্চতা (height) অ্যানিমেট করে, আর fadeToggle স্বচ্ছতা (opacity) অ্যানিমেট করে।</div>
    </div>
    <div class="faq-item" data-cat="dom">
      <button class="faq-q" type="button">.text() এবং .html()-এর মধ্যে কোনটি নিরাপদ?</button>
      <div class="faq-a">ইউজার ইনপুট দেখাতে .text() নিরাপদ, কারণ এটি HTML ট্যাগ স্ক্রিপ্ট হিসেবে রান হতে দেয় না।</div>
    </div>
  </div>

  <form id="addFaqForm" class="kb-add">
    <strong style="font-size:13px;">+ নতুন FAQ যোগ করো (Live Delegation Test)</strong>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <input id="newQ" type="text" placeholder="নতুন প্রশ্ন..." style="flex:2;min-width:160px;padding:6px 8px;" />
      <select id="newCat" style="padding:6px 8px;">
        <option value="dom">DOM</option>
        <option value="effects">Effects</option>
      </select>
    </div>
    <input id="newA" type="text" placeholder="উত্তর লিখো..." style="padding:6px 8px;" />
    <button type="submit" style="padding:7px 12px;background:#0769ad;color:#fff;border:none;border-radius:6px;font-weight:600;cursor:pointer;">
      Add FAQ Item
    </button>
  </form>
</div>

<script>
  $(function () {
    let activeCat = 'all';

    function applyFilter() {
      const q = $('#kbSearch').val().toString().toLowerCase().trim();
      let visible = 0;
      $('#kbList .faq-item').each(function () {
        const $item = $(this);
        const catOk = activeCat === 'all' || $item.attr('data-cat') === activeCat;
        const textOk = $item.text().toLowerCase().includes(q);
        const show = catOk && textOk;
        $item.toggle(show);
        if (show) visible += 1;
      });
      $('#kbCount').text('মোট দৃশ্যমান প্রশ্ন: ' + visible);
    }

    $('#kbSearch').on('input', applyFilter);
    $('.kb-btn').on('click', function () {
      $('.kb-btn').removeClass('active');
      $(this).addClass('active');
      activeCat = $(this).attr('data-cat') || 'all';
      applyFilter();
    });

    $('#kbList').on('click', '.faq-q', function () {
      const $ans = $(this).next('.faq-a');
      $('#kbList .faq-a').not($ans).stop(true, false).slideUp(180);
      $ans.stop(true, false).slideToggle(200);
    });

    $('#addFaqForm').on('submit', function (e) {
      e.preventDefault();
      const qText = $('#newQ').val().toString().trim();
      const aText = $('#newA').val().toString().trim();
      const cat = $('#newCat').val().toString();
      if (!qText || !aText) return;

      const $item = $('<div></div>').addClass('faq-item').attr('data-cat', cat);
      $('<button type="button"></button>').addClass('faq-q').text(qText).appendTo($item);
      $('<div></div>').addClass('faq-a').text(aText).appendTo($item);
      $('#kbList').append($item);

      $('#newQ').val('');
      $('#newA').val('');
      applyFilter();
    });
  });
</script>
\`\`\`

[[tip]]
অভিনন্দন! তুমি ২০ অধ্যায়ের পূর্ণাঙ্গ jQuery কোর্স শেষ করেছ। লক্ষ্য করলে দেখবে নতুন FAQ যোগ করার সময় আমরা \`.attr('data-cat', cat)\` এবং \`.text()\` ব্যবহার করেছি যাতে ডায়নামিক ডাটা পুরোপুরি XSS-নিরাপদ থাকে। এখন নিচের ফাইনাল কুইজটি সমাধান করো!
[[/tip]]

## ফাইনাল কুইজ

[[quiz]]`,
    contentEn: `Across 19 chapters you mastered selectors, event delegation, slide accordions, CSS class toggles, safe DOM creation, and live filtering. In this capstone build, combine every piece into an **Interactive FAQ & Knowledge Base Dashboard**.

## Included Features

- **Live Search Input** — filters visible questions on every keystroke and updates the live counter.
- **Category Filter Tabs** — \`All\`, \`DOM\`, and \`Effects\` tabs matched via \`data-cat\`.
- **Single-Open Accordion** — expands the clicked answer while closing siblings smoothly with \`slideUp()\`.
- **Add New FAQ Form (Delegation + XSS-Safe \`.text()\`)** — newly added questions respond immediately to accordion clicks and category filters.

## TryIt: Complete FAQ Dashboard

Search by keyword, switch tabs, and submit a brand-new FAQ item to see delegated handlers work automatically:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>
  .kb-wrap { max-width: 560px; margin: 0 auto; font-family: system-ui, sans-serif; }
  .kb-controls { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  .kb-btn { padding: 5px 10px; border: 1px solid #cbd5e1; border-radius: 6px; background: #ffffff; color: #0f172a; cursor: pointer; font-size: 12px; font-weight: 600; }
  .kb-btn.active { background: #0769ad; color: #ffffff; border-color: #0769ad; font-weight: 700; }
  .faq-item { border: 1px solid #cbd5e1; border-radius: 8px; margin-bottom: 8px; overflow: hidden; }
  .faq-q { width: 100%; text-align: left; padding: 10px 12px; font-weight: 700; background: #f8fafc; border: none; cursor: pointer; color: #0f172a; }
  .faq-a { padding: 10px 12px; display: none; background: #ffffff; color: #334155; font-size: 14px; border-top: 1px solid #e2e8f0; }
  .kb-add { margin-top: 12px; padding: 10px; border: 1px dashed #94a3b8; border-radius: 8px; display: grid; gap: 6px; }
</style>

<div class="kb-wrap">
  <div class="kb-controls">
    <input id="kbSearch" type="text" placeholder="Search questions..." style="flex:1;min-width:160px;padding:6px 10px;" />
    <button class="kb-btn active" data-cat="all" type="button">All</button>
    <button class="kb-btn" data-cat="dom" type="button">DOM</button>
    <button class="kb-btn" data-cat="effects" type="button">Effects</button>
  </div>
  <p id="kbCount" style="font-size:12px;margin:0 0 8px;">Visible Questions: 3</p>

  <div id="kbList">
    <div class="faq-item" data-cat="dom">
      <button class="faq-q" type="button">When is Event Delegation helpful?</button>
      <div class="faq-a">Binding .on() to a parent lets dynamically inserted child buttons respond without extra event bindings.</div>
    </div>
    <div class="faq-item" data-cat="effects">
      <button class="faq-q" type="button">How do slideToggle and fadeToggle differ?</button>
      <div class="faq-a">slideToggle animates element height, while fadeToggle animates element opacity.</div>
    </div>
    <div class="faq-item" data-cat="dom">
      <button class="faq-q" type="button">Why is .text() safer than .html() for user input?</button>
      <div class="faq-a">.text() escapes HTML tags so untrusted strings cannot inject executable scripts.</div>
    </div>
  </div>

  <form id="addFaqForm" class="kb-add">
    <strong style="font-size:13px;">+ Add New FAQ (Live Delegation Test)</strong>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <input id="newQ" type="text" placeholder="New question..." style="flex:2;min-width:160px;padding:6px 8px;" />
      <select id="newCat" style="padding:6px 8px;">
        <option value="dom">DOM</option>
        <option value="effects">Effects</option>
      </select>
    </div>
    <input id="newA" type="text" placeholder="Answer..." style="padding:6px 8px;" />
    <button type="submit" style="padding:7px 12px;background:#0769ad;color:#fff;border:none;border-radius:6px;font-weight:600;cursor:pointer;">
      Add FAQ Item
    </button>
  </form>
</div>

<script>
  $(function () {
    let activeCat = 'all';

    function applyFilter() {
      const q = $('#kbSearch').val().toString().toLowerCase().trim();
      let visible = 0;
      $('#kbList .faq-item').each(function () {
        const $item = $(this);
        const catOk = activeCat === 'all' || $item.attr('data-cat') === activeCat;
        const textOk = $item.text().toLowerCase().includes(q);
        const show = catOk && textOk;
        $item.toggle(show);
        if (show) visible += 1;
      });
      $('#kbCount').text('Visible Questions: ' + visible);
    }

    $('#kbSearch').on('input', applyFilter);
    $('.kb-btn').on('click', function () {
      $('.kb-btn').removeClass('active');
      $(this).addClass('active');
      activeCat = $(this).attr('data-cat') || 'all';
      applyFilter();
    });

    $('#kbList').on('click', '.faq-q', function () {
      const $ans = $(this).next('.faq-a');
      $('#kbList .faq-a').not($ans).stop(true, false).slideUp(180);
      $ans.stop(true, false).slideToggle(200);
    });

    $('#addFaqForm').on('submit', function (e) {
      e.preventDefault();
      const qText = $('#newQ').val().toString().trim();
      const aText = $('#newA').val().toString().trim();
      const cat = $('#newCat').val().toString();
      if (!qText || !aText) return;

      const $item = $('<div></div>').addClass('faq-item').attr('data-cat', cat);
      $('<button type="button"></button>').addClass('faq-q').text(qText).appendTo($item);
      $('<div></div>').addClass('faq-a').text(aText).appendTo($item);
      $('#kbList').append($item);

      $('#newQ').val('');
      $('#newA').val('');
      applyFilter();
    });
  });
</script>
\`\`\`

[[tip]]
Congratulations on completing all 20 chapters of the jQuery track! Notice how building dynamic nodes with \`.text()\` and \`.attr('data-cat', cat)\` keeps user-submitted entries XSS-safe while delegated clicks keep the accordion working effortlessly.
[[/tip]]

## Final Assessment

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'ইন্টারঅ্যাক্টিভ FAQ ড্যাশবোর্ডে `data-cat` অ্যাট্রিবিউটটি jQuery-র কোন মেথড দিয়ে পড়া বা সেট করা যায়?',
        questionEn: 'Which HTML attribute stores each FAQ item’s filter category in the dashboard?',
        explanationBn: '`data-cat` অ্যাট্রিবিউটের মান `.attr("data-cat")` বা `.data("cat")` দিয়ে সহজেই পড়া যায়।',
        explanationEn: 'Each item stores its category in `data-cat`, readable via `.attr("data-cat")` or `.data("cat")`.',
        options: [
          { textBn: 'data-cat', textEn: 'data-cat', isCorrect: true },
          { textBn: 'class="cat"', textEn: 'class="cat"', isCorrect: false },
          { textBn: 'cat-id', textEn: 'cat-id', isCorrect: false },
          { textBn: 'aria-cat', textEn: 'aria-cat', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ফর্ম থেকে নতুন প্রশ্ন যোগ করার পরও কেন `#kbList`-এর ভেতরের নতুন `.faq-q` বাটনে অ্যাকর্ডিয়ন ক্লিক কাজ করে?',
        questionEn: 'Why do newly submitted `.faq-q` buttons work immediately without re-attaching click handlers?',
        explanationBn: 'স্থায়ী প্যারেন্ট `#kbList`-এ Event Delegation (`#kbList.on("click", ".faq-q", ...)`) যুক্ত থাকায় ডায়নামিক চাইল্ড এলিমেন্টও ক্লিক ইভেন্ট পায়।',
        explanationEn: 'Event delegation on the stable `#kbList` parent automatically handles clicks from dynamically appended `.faq-q` elements.',
        options: [
          { textBn: '#kbList প্যারেন্টে Event Delegation (.on) ব্যবহার করার কারণে', textEn: 'Event delegation on the `#kbList` parent catches future `.faq-q` clicks', isCorrect: true },
          { textBn: '$.noConflict() প্রতি সেকেন্ডে রিবাইন্ড করে বলে', textEn: '$.noConflict() rebinds buttons every second', isCorrect: false },
          { textBn: '.slideUp() অটোমেটিক ক্লিক লিসেনার তৈরি করে', textEn: '.slideUp() attaches click listeners automatically', isCorrect: false },
          { textBn: 'বোটস্ট্রিপ সিডিএন এটি পরিচালনা করে', textEn: 'Browser HTML forms wire click listeners automatically', isCorrect: false },
        ],
      },
    ],
  },
]
