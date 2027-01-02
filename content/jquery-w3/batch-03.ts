import type { JqueryChapterDef } from './types'

export const JQUERY_BATCH_03: JqueryChapterDef[] = [
  {
    slug: 'get-set-content',
    groupKey: 'jquery-dom',
    sortOrder: 11,
    titleBn: 'DOM কনটেন্ট পড়া ও বদলানো (text, html, val, attr)',
    titleEn: 'jQuery Get & Set Content',
    shortTitleBn: 'Get / Set কনটেন্ট',
    shortTitleEn: 'Get & Set Content',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার হাতের টিফিন বক্স খুলে তুমি দেখতে চাও ভেতরে কী আছে (Get), আবার প্রয়োজনে সেখানে নতুন খাবার ভরতে চাও (Set)। jQuery-তে ঠিক একই মেথড—খালি ব্র্যাকেটে ডাকলে **মান পড়ে (Getter)**, আর ভেতরে মান দিলে **নতুন মান বসায় (Setter)**!

## ৫টি প্রধান DOM Getter / Setter মেথড

| মেথড | কী পড়ে বা সেট করে | উদাহরণ |
|---|---|---|
| \`.text()\` | শুধু প্লেইন টেক্সট (XSS-নিরাপদ) | \`$('#msg').text('স্বাগতম')\` |
| \`.html()\` | ভেতরের HTML মার্কআপসহ | \`$('#box').html('<strong>Bold</strong>')\` |
| \`.val()\` | ফর্মের \`input/select/textarea\` মান | \`$('#name').val()\` |
| \`.attr()\` | HTML অ্যাট্রিবিউট (\`href\`, \`src\`, \`data-*\`) | \`$('#link').attr('href', 'https://...')\` |
| \`.prop()\` | লাইভ বুলিয়ান DOM প্রপার্টি (\`checked\`, \`disabled\`) | \`$('#agree').prop('checked')\` |

## TryIt: লাইভ ফর্ম রিডার, prop() ও attr() প্রিভিউ

নাম লিখে, চেকবক্স টিক/আনটিক করে **Update Greeting** চাপো—এখানে \`.val()\`, \`.prop('checked')\` এবং \`.text()\` একসাথে কাজ করছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="max-width:400px;display:grid;gap:8px;">
  <input id="nameIn" type="text" value="Naiem" style="padding:7px 10px;" />
  <label><input id="vipCheck" type="checkbox" checked /> VIP মেম্বার</label>
  <button id="applyBtn" type="button" style="padding:8px;cursor:pointer;">Update Greeting</button>
  <div id="output" style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;">আউটপুট এখানে দেখাবে</div>
</div>

<script>
  $(function () {
    $('#applyBtn').on('click', function () {
      const name = $('#nameIn').val().toString().trim() || 'Guest';
      const isVip = $('#vipCheck').prop('checked');
      $('#output').text('হ্যালো, ' + name + (isVip ? ' ⭐ (VIP)' : ' (Standard)'));
    });
  });
</script>
\`\`\`

[[warn]]
**সবচেয়ে কমন ভুল (\`.attr()\` বনাম \`.prop()\`):** ইউজার চেকবক্সে টিক দেওয়ার পর \`.attr('checked')\` শুধু HTML-এ শুরুতে লেখা থাকা অ্যাট্রিবিউট দেখে—তা লাইভ পরিবর্তন ধরে না! তাই \`checked\`, \`selected\` এবং \`disabled\` স্টেট পড়তে বা বদলাতে সবসময় **\`.prop()\`** ব্যবহার করবে।
[[/warn]]

[[important]]
**নিরাপত্তা নিয়ম:** ইউজার টাইপ করা টেক্সট কখনো \`.html()\` দিয়ে বসাবে না। কেউ \`<script>\` বা \`<img onerror=...>\` লিখলে XSS অ্যাটাক হতে পারে। সাধারণ লেখা দেখাতে সর্বদা **\`.text()\`** ব্যবহার করবে।
[[/important]]

## কুইজ

[[quiz]]`,
    contentEn: `jQuery content methods follow one intuitive dual-purpose design: call them empty to **read (getter)**, or pass a value to **update (setter)**.

## Core Getter / Setter Methods

| Method | Targets | Example |
|---|---|---|
| \`.text()\` | Plain text content (escapes HTML) | \`$('#msg').text('Welcome!')\` |
| \`.html()\` | Inner HTML markup | \`$('#box').html('<strong>Ready</strong>')\` |
| \`.val()\` | Form control values (\`input\`, \`select\`, \`textarea\`) | \`$('#name').val()\` |
| \`.attr()\` | HTML attributes (\`href\`, \`src\`, \`data-*\`) | \`$('#link').attr('href', 'https://...')\` |
| \`.prop()\` | Live boolean DOM properties (\`checked\`, \`disabled\`) | \`$('#agree').prop('checked')\` |

## TryIt: Safe Input Reading & \`.prop()\`

Edit the name, toggle the checkbox, and click **Update Greeting** to see \`.val()\`, \`.prop()\`, and \`.text()\` in action:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="max-width:400px;display:grid;gap:8px;">
  <input id="nameIn" type="text" value="Naiem" style="padding:7px 10px;" />
  <label><input id="vipCheck" type="checkbox" checked /> VIP Member</label>
  <button id="applyBtn" type="button" style="padding:8px;cursor:pointer;">Update Greeting</button>
  <div id="output" style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;">Preview appears here</div>
</div>

<script>
  $(function () {
    $('#applyBtn').on('click', function () {
      const name = $('#nameIn').val().toString().trim() || 'Guest';
      const isVip = $('#vipCheck').prop('checked');
      $('#output').text('Hello, ' + name + (isVip ? ' ⭐ (VIP)' : ' (Standard)'));
    });
  });
</script>
\`\`\`

[[warn]]
**Common Pitfall (\`.attr()\` vs \`.prop()\`):** \`.attr('checked')\` reads the initial HTML attribute string rather than whether the user has since clicked the checkbox. Always use **\`.prop('checked')\`** and **\`.prop('disabled')\`** for live boolean DOM states.
[[/warn]]

[[important]]
**XSS Rule:** Never pass untrusted user strings directly into \`.html()\`. Always prefer \`.text()\` so angle brackets are rendered safely as plain characters instead of executable tags.
[[/important]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো `<input type="checkbox">` বর্তমানে টিক দেওয়া আছে কি না তা চেক করতে কোন মেথড ব্যবহার করা উচিত?',
        questionEn: 'Which method accurately reads whether a checkbox is currently checked by the user?',
        explanationBn: 'বুলিয়ান DOM স্টেট (`checked`, `disabled`, `selected`) পড়ার জন্য `.prop("checked")` সবচেয়ে সঠিক মেথড।',
        explanationEn: '`.prop("checked")` reads the live boolean DOM property rather than the initial HTML attribute.',
        options: [
          { textBn: ".prop('checked')", textEn: ".prop('checked')", isCorrect: true },
          { textBn: ".text()", textEn: ".text()", isCorrect: false },
          { textBn: ".html()", textEn: ".html()", isCorrect: false },
          { textBn: ".fadeTo()", textEn: ".fadeTo()", isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'ইউজার কমেন্ট বক্স থেকে পাওয়া লেখা নিরাপদভাবে পেজে দেখাতে `.html()`-এর বদলে কোন মেথড ব্যবহার করা উচিত?',
        questionEn: 'To prevent XSS when displaying user-submitted text on a page, which method should replace `.html()`?',
        explanationBn: '`.text()` যেকোনো `<script>` বা HTML ট্যাগকে নিরাপদ প্লেইন টেক্সটে রূপান্তর করে প্রিন্ট করে।',
        explanationEn: '`.text()` automatically escapes HTML characters so untrusted input cannot execute scripts.',
        options: [
          { textBn: '.text()', textEn: '.text()', isCorrect: true },
          { textBn: '.append()', textEn: '.append()', isCorrect: false },
          { textBn: '.attr("html")', textEn: '.attr("html")', isCorrect: false },
          { textBn: '.val()', textEn: '.val()', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'add-remove-elements',
    groupKey: 'jquery-dom',
    sortOrder: 12,
    titleBn: 'নতুন এলিমেন্ট যোগ ও মুছে ফেলা (Append, Remove)',
    titleEn: 'jQuery Add & Remove Elements',
    shortTitleBn: 'Add ও Remove',
    shortTitleEn: 'Add & Remove Nodes',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `একটি নোটিশ বোর্ডের ফ্রেম অক্ষত রেখে শুধু ভেতরের কাগজগুলো সাফ করা, আর ফ্রেমসহ পুরো বোর্ডই খুলে ফেলা—দুটি এক কাজ নয়। DOM-এ নতুন নোড বসাতে ও সরাতে jQuery ঠিক এই সূক্ষ্ম পার্থক্যগুলো চমৎকারভাবে আলাদা করে দেয়।

## যোগ ও মোছার মেথডসমূহ

| মেথড | কোথায় কাজ করে |
|---|---|
| \`.append()\` | সিলেক্ট করা এলিমেন্টের **ভেতরে শেষে** যোগ করে |
| \`.prepend()\` | সিলেক্ট করা এলিমেন্টের **ভেতরে শুরুতে** যোগ করে |
| \`.after()\` / \`.before()\` | এলিমেন্টের **বাইরে** (sibling হিসেবে) পরে বা আগে যোগ করে |
| \`.remove()\` | এলিমেন্ট নিজেকেই (ইভেন্ট হ্যান্ডলারসহ) DOM থেকে মুছে ফেলে |
| \`.detach()\` | DOM থেকে সরায়, কিন্তু ইভেন্ট ও ডাটা মেমোরিতে ধরে রাখে (পরে ফেরাতে) |
| \`.empty()\` | প্যারেন্ট ঠিক থাকে, শুধু ভেতরের সব চাইল্ড মুছে যায় |

## TryIt: কার্ট আইটেম ইনসার্শন ও ক্লিনআপ

নিচের বাটনগুলোতে ক্লিক করে \`.appendTo()\`, \`.prependTo()\` এবং \`.empty()\`-এর পার্থক্য পরীক্ষা করো:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
  <button id="appendBtn" type="button" style="padding:6px 12px;cursor:pointer;">+ Append Item</button>
  <button id="prependBtn" type="button" style="padding:6px 12px;cursor:pointer;">+ Prepend Priority</button>
  <button id="clearBtn" type="button" style="padding:6px 12px;cursor:pointer;">Empty List</button>
</div>
<ol id="cart" style="padding-left:20px;margin:0;">
  <li>Mechanical Keyboard</li>
</ol>

<script>
  $(function () {
    let count = 1;
    $('#appendBtn').on('click', function () {
      count += 1;
      $('<li></li>').text('Item #' + count).appendTo('#cart');
    });
    $('#prependBtn').on('click', function () {
      count += 1;
      $('<li></li>').text('Priority #' + count).prependTo('#cart');
    });
    $('#clearBtn').on('click', function () {
      $('#cart').empty();
    });
  });
</script>
\`\`\`

[[warn]]
**ভুল করে \`.remove()\` দিয়ে কনটেইনার মুছে ফেলা:** অনেক বিগিনার কার্ট খালি করতে গিয়ে \`$('#cart').remove()\` লিখে ফেলেন—ফলে \`<ol id="cart">\` নিজেই ডিলিট হয়ে যায় এবং পরে আর নতুন আইটেম যোগ হয় না! লিস্ট রেখে ভেতরের আইটেম মুছতে সর্বদা **\`.empty()\`** ব্যবহার করবে।
[[/warn]]

[[tip]]
একসাথে ১০০টি \`<li>\` যোগ করতে চাইলে প্রতি লুপে \`$('#list').append(...)\` কল না করে একটি অ্যারে বা ভার্চুয়াল ফ্র্যাগমেন্টে জমিয়ে একবারে \`$('#list').append(items)\` দিলে ব্রাউজার রিফ্লো বাঁচে ও পেজ সুপার-ফাস্ট থাকে।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Keeping a bulletin board frame on the wall while clearing the pinned notes inside is very different from ripping the whole frame off the wall. jQuery exposes clear insertion and cleanup methods for each case.

## Insertion vs Removal

| Method | Exact Behavior |
|---|---|
| \`.append()\` | Inserts content at the **end inside** matched elements |
| \`.prepend()\` | Inserts content at the **beginning inside** matched elements |
| \`.after()\` / \`.before()\` | Inserts sibling nodes **outside** matched elements |
| \`.remove()\` | Deletes matched elements, children, and jQuery data/handlers |
| \`.detach()\` | Removes from DOM while keeping bound events/data so you can reinsert later |
| \`.empty()\` | Removes only child elements, preserving the parent wrapper |

## TryIt: Dynamic List Insertion & Safe Reset

Append, prepend, and reset items without deleting the \`<ol id="cart">\` container:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
  <button id="appendBtn" type="button" style="padding:6px 12px;cursor:pointer;">+ Append Item</button>
  <button id="prependBtn" type="button" style="padding:6px 12px;cursor:pointer;">+ Prepend Priority</button>
  <button id="clearBtn" type="button" style="padding:6px 12px;cursor:pointer;">Empty List</button>
</div>
<ol id="cart" style="padding-left:20px;margin:0;">
  <li>Mechanical Keyboard</li>
</ol>

<script>
  $(function () {
    let count = 1;
    $('#appendBtn').on('click', function () {
      count += 1;
      $('<li></li>').text('Item #' + count).appendTo('#cart');
    });
    $('#prependBtn').on('click', function () {
      count += 1;
      $('<li></li>').text('Priority #' + count).prependTo('#cart');
    });
    $('#clearBtn').on('click', function () {
      $('#cart').empty();
    });
  });
</script>
\`\`\`

[[warn]]
Calling \`$('#cart').remove()\` deletes the \`<ol id="cart">\` tag itself, causing subsequent \`.appendTo('#cart')\` calls to match nothing. Always use **\`.empty()\`** when resetting a container for future items.
[[/warn]]

[[tip]]
When inserting dozens of rows at once, build an array of nodes in memory first and call \`.append(rows)\` once to minimize browser layout reflows.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি `<ul>` ট্যাগ ঠিক রেখে শুধু তার ভেতরের সব `<li>` চাইল্ড মুছে ফেলতে কোন মেথড ব্যবহৃত হয়?',
        questionEn: 'Which method clears all child elements inside a `<ul>` while keeping the `<ul>` element itself?',
        explanationBn: '`.empty()` মূল কনটেইনারটি রেখে শুধু ভেতরের চাইল্ড নোডগুলো মুছে দেয়।',
        explanationEn: '`.empty()` removes every child element inside the container without deleting the container itself.',
        options: [
          { textBn: '.empty()', textEn: '.empty()', isCorrect: true },
          { textBn: '.remove()', textEn: '.remove()', isCorrect: false },
          { textBn: '.prepend()', textEn: '.prepend()', isCorrect: false },
          { textBn: '.after()', textEn: '.after()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি এলিমেন্ট DOM থেকে সাময়িকভাবে সরিয়ে পরে আবার ইভেন্ট হ্যান্ডলারসহ ফিরিয়ে আনতে কোনটি সেরা?',
        questionEn: 'Which method temporarily removes an element from the DOM while preserving its bound jQuery events and data?',
        explanationBn: '`.detach()` এলিমেন্টের ইভেন্ট ও ডাটা অক্ষত রেখে DOM থেকে সরায়, তাই পরে আবার ইনসার্ট করলে ইভেন্ট কাজ করে।',
        explanationEn: 'Unlike `.remove()`, `.detach()` preserves jQuery events and data so you can reattach the element later.',
        options: [
          { textBn: '.detach()', textEn: '.detach()', isCorrect: true },
          { textBn: '.empty()', textEn: '.empty()', isCorrect: false },
          { textBn: '.before()', textEn: '.before()', isCorrect: false },
          { textBn: '.text("")', textEn: '.text("")', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'css-classes',
    groupKey: 'jquery-dom',
    sortOrder: 13,
    titleBn: 'CSS ক্লাস ও স্টাইল ম্যানিপুলেশন',
    titleEn: 'jQuery CSS Classes & Styles',
    shortTitleBn: 'CSS ক্লাস ও স্টাইল',
    shortTitleEn: 'CSS Classes & Styles',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `জাভাস্ক্রিপ্টের ভেতরে ২০ লাইন ইনলাইন রঙ-সাইজ লিখে ভরিয়ে দেওয়ার চেয়ে CSS ফাইলে একটি ক্লাস (\`.is-active\`, \`.is-dark\`) সাজিয়ে jQuery দিয়ে শুধু ক্লাসটি অন-অফ করাই সবচেয়ে স্মার্ট নিয়ম।

## CSS ক্লাস ও ইনলাইন স্টাইল মেথড

- **\`.addClass('active bold')\`** — স্পেস দিয়ে আলাদা করে এক বা একাধিক ক্লাস যুক্ত করে।
- **\`.removeClass('active')\`** — নির্দিষ্ট ক্লাস সরিয়ে ফেলে।
- **\`.toggleClass('is-dark')\`** — ক্লাস না থাকলে যোগ করে, থাকলে সরিয়ে দেয়।
- **\`.hasClass('active')\`** — ক্লাস আছে কি না \`true/false\` রিটার্ন করে।
- **\`.css({ prop: val })\`** — প্রয়োজনে সরাসরি ইনলাইন স্টাইল পড়ে বা সেট করে।

## TryIt: ট্যাব সুইচার ও ডার্ক কার্ড টগল

ট্যাব বাটনে ক্লিক করে \`addClass / removeClass\` এবং থিম বাটনে \`toggleClass\` পরীক্ষা করো—লক্ষ্য করো লাইট ও ডার্ক উভয় থিমেই কনট্রাস্ট পরিষ্কার রাখা হয়েছে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>
  .tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #ffffff; color: #0f172a; cursor: pointer; border-radius: 6px; font-weight: 600; }
  .tab.is-active { background: #2563eb; color: #ffffff; border-color: #2563eb; font-weight: 700; }
  .panel { margin-top: 10px; padding: 14px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; transition: .2s; }
  .panel.is-dark { background: #0f172a; color: #f8fafc; border-color: #334155; }
</style>

<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
  <button class="tab is-active" type="button">Overview</button>
  <button class="tab" type="button">Specs</button>
  <button id="themeBtn" type="button" style="margin-left:auto;padding:6px 10px;cursor:pointer;">Toggle Dark Card</button>
</div>
<div id="previewPanel" class="panel">কার্ডের অ্যাক্টিভ ট্যাব: Overview</div>

<script>
  $(function () {
    $('.tab').on('click', function () {
      $('.tab').removeClass('is-active');
      $(this).addClass('is-active');
      $('#previewPanel').text('কার্ডের অ্যাক্টিভ ট্যাব: ' + $(this).text());
    });
    $('#themeBtn').on('click', function () {
      $('#previewPanel').toggleClass('is-dark');
    });
  });
</script>
\`\`\`

[[warn]]
ক্লাস নামে কখনো শুরুতে ডট (\`.\`) বসাবে না! অর্থাৎ \`$('.box').addClass('is-active')\` সঠিক, কিন্তু \`addClass('.is-active')\` লিখলে ভুল হবে (ডটটিই ক্লাস নামের অংশ হয়ে যাবে)। একসাথে একাধিক ক্লাস যোগ করতে মাঝখানে স্পেস দেবে, কমা নয়।
[[/warn]]

[[tip]]
অনেকগুলো স্টাইল একসাথে বদলাতে \`.css()\` বারবার না ডেকে একটি CSS ক্লাস বানিয়ে \`.toggleClass()\` ব্যবহার করলে ডিজাইন এবং লজিক আলাদা থাকে।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Toggling semantic CSS classes keeps presentation in your stylesheet and behavior cleanly separated in JavaScript—far easier to maintain than scattering \`.css()\` overrides everywhere.

## Class & Style Helpers

- **\`.addClass('is-active bold')\`** — attaches one or more space-separated classes.
- **\`.removeClass('is-active')\`** — removes one or more classes.
- **\`.toggleClass('is-dark')\`** — adds the class when missing and removes it when present.
- **\`.hasClass('is-active')\`** — returns a boolean (\`true\` or \`false\`).
- **\`.css({ prop: val })\`** — reads computed styles or sets dynamic inline CSS values (e.g., coordinates).

## TryIt: Accessible Tab Switcher & Dark Card Toggle

Click the tabs to move the active state and use **Toggle Dark Card** to flip card polarity cleanly:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<style>
  .tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #ffffff; color: #0f172a; cursor: pointer; border-radius: 6px; font-weight: 600; }
  .tab.is-active { background: #2563eb; color: #ffffff; border-color: #2563eb; font-weight: 700; }
  .panel { margin-top: 10px; padding: 14px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; transition: .2s; }
  .panel.is-dark { background: #0f172a; color: #f8fafc; border-color: #334155; }
</style>

<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
  <button class="tab is-active" type="button">Overview</button>
  <button class="tab" type="button">Specs</button>
  <button id="themeBtn" type="button" style="margin-left:auto;padding:6px 10px;cursor:pointer;">Toggle Dark Card</button>
</div>
<div id="previewPanel" class="panel">Active Tab: Overview</div>

<script>
  $(function () {
    $('.tab').on('click', function () {
      $('.tab').removeClass('is-active');
      $(this).addClass('is-active');
      $('#previewPanel').text('Active Tab: ' + $(this).text());
    });
    $('#themeBtn').on('click', function () {
      $('#previewPanel').toggleClass('is-dark');
    });
  });
</script>
\`\`\`

[[warn]]
Never include a leading dot \`.\` in class manipulation methods: write \`addClass('is-active')\`, not \`addClass('.is-active')\`. Separate multiple classes with spaces (\`'card shadow'\`), never commas.
[[/warn]]

[[tip]]
Reserve \`.css()\` for dynamic numbers like calculated drag positions; use \`.toggleClass()\` for theme, active, and validation states.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো এলিমেন্টে `highlight` ক্লাস আছে কি না তা যাচাই করতে কোন মেথড ব্যবহার করা হয়?',
        questionEn: 'Which method returns a boolean indicating whether an element has the `highlight` class?',
        explanationBn: '`.hasClass("highlight")` সত্য বা মিথ্যা (`true`/`false`) রিটার্ন করে।',
        explanationEn: '`.hasClass("highlight")` checks class membership and returns `true` or `false`.',
        options: [
          { textBn: ".hasClass('highlight')", textEn: ".hasClass('highlight')", isCorrect: true },
          { textBn: ".css('highlight')", textEn: ".css('highlight')", isCorrect: false },
          { textBn: ".addClass('highlight')", textEn: ".addClass('highlight')", isCorrect: false },
          { textBn: ".attr('highlight')", textEn: ".attr('highlight')", isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একই সাথে `btn` এবং `btn-primary` দুটি ক্লাস যুক্ত করতে সঠিক সিনট্যাক্স কোনটি?',
        questionEn: 'Which call correctly adds both `btn` and `btn-primary` classes at the same time?',
        explanationBn: '`.addClass()` মেথডে ডট ছাড়া স্পেস দিয়ে একাধিক ক্লাস লেখা হয়।',
        explanationEn: 'Pass space-separated class names with no leading dots to `.addClass()`.',
        options: [
          { textBn: "$('#el').addClass('btn btn-primary')", textEn: "$('#el').addClass('btn btn-primary')", isCorrect: true },
          { textBn: "$('#el').addClass('.btn, .btn-primary')", textEn: "$('#el').addClass('.btn, .btn-primary')", isCorrect: false },
          { textBn: "$('#el').addClass(['btn', 'btn-primary'])", textEn: "$('#el').addClass(['btn', 'btn-primary'])", isCorrect: false },
          { textBn: "$('#el').css('class', 'btn')", textEn: "$('#el').css('class', 'btn')", isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'dimensions',
    groupKey: 'jquery-dom',
    sortOrder: 14,
    titleBn: 'jQuery ডাইমেনশন ও বক্স মডেল মাপজোখ',
    titleEn: 'jQuery Dimensions',
    shortTitleBn: 'ডাইমেনশন ও Box Model',
    shortTitleEn: 'Dimensions & Box Size',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ব্রাউজারে কোনো ছবির ফ্রেম মাপার সময় শুধু ছবিটুকু মাপবে, নাকি ফ্রেমের প্যাডিং, কাঠের বর্ডার আর বাইরের ফাঁকা মার্জিনও ধরবে? ডাইনামিক পপআপ, টুলটিপ বা স্টিকি হেডার পজিশন করতে jQuery ৩ জোড়া নির্ভুল ডাইমেনশন মেথড দেয়।

## ৬টি ডাইমেনশন মেথড ও বক্স মডেল

| মেথড | কী কী মাপে |
|---|---|
| \`.width()\` / \`.height()\` | শুধু ভেতরের কনটেন্ট এরিয়া |
| \`.innerWidth()\` / \`.innerHeight()\` | কনটেন্ট + **প্যাডিং** |
| \`.outerWidth()\` / \`.outerHeight()\` | কনটেন্ট + প্যাডিং + **বর্ডার** |
| \`.outerWidth(true)\` | কনটেন্ট + প্যাডিং + বর্ডার + **মার্জিন** |

## TryIt: লাইভ বক্স ডাইমেনশন পরিমাপক

**Measure Box** চাপলে দেখবে একই বক্সের জন্য ৪টি মেথড কীভাবে আলাদা পিক্সেল মান (px ছাড়া নিখুঁত সংখ্যা) হিসাব করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div id="measureBox" style="width:220px;padding:16px;border:5px solid #0284c7;margin:10px;background:#e0f2fe;color:#0f172a;border-radius:6px;">
  Sample Box (220px + 16px pad + 5px border)
</div>
<button id="measureBtn" type="button" style="padding:7px 14px;cursor:pointer;">Measure Box</button>
<pre id="report" style="margin-top:8px;"></pre>

<script>
  $(function () {
    $('#measureBtn').on('click', function () {
      const $b = $('#measureBox');
      const lines = [
        'width(): ' + $b.width() + 'px',
        'innerWidth(): ' + $b.innerWidth() + 'px',
        'outerWidth(): ' + $b.outerWidth() + 'px',
        'outerWidth(true) [+margin]: ' + $b.outerWidth(true) + 'px'
      ];
      $('#report').text(lines.join('\\n'));
    });
  });
</script>
\`\`\`

[[warn]]
**লুকানো এলিমেন্ট ও \`css('width')\`-এর পার্থক্য:**
- \`$('#box').width()\` একটি **সংখ্যা** (যেমন \`220\`) রিটার্ন করে যাতে যোগ-বিয়োগ সহজ হয়, আর \`.css('width')\` স্ট্রিং (\`"220px"\`) দেয়।
- যদি এলিমেন্টে \`display: none\` দেওয়া থাকে, তবে ব্রাউজার কিছু ক্ষেত্রে তা ঠিকমতো রেন্ডার করে না বলে ডাইমেনশন মাপার আগে নিশ্চিত করবে প্যারেন্ট যেন অদৃশ্য না থাকে।
[[/warn]]

[[note]]
CSS-এ \`box-sizing: border-box\` থাকলে jQuery \`width()\`-এ শুধু কনটেন্ট অংশ দেখালেও \`outerWidth()\` ঠিক CSS-এ লেখা মোট প্রস্থটাই রিটার্ন করে।
[[/note]]

## কুইজ

[[quiz]]`,
    contentEn: `Positioning tooltips, sticky headers, or charts accurately requires knowing whether your measurement includes padding, borders, and outer margins. jQuery breaks the CSS Box Model down into three crisp getter/setter pairs.

## Box Dimension Methods

| Method | Measures |
|---|---|
| \`.width()\` / \`.height()\` | Content box only |
| \`.innerWidth()\` / \`.innerHeight()\` | Content + **padding** |
| \`.outerWidth()\` / \`.outerHeight()\` | Content + padding + **border** |
| \`.outerWidth(true)\` | Content + padding + border + **margin** |

## TryIt: Box Model Inspector

Click **Measure Box** to verify how padding, border, and margin add up across each getter:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div id="measureBox" style="width:220px;padding:16px;border:5px solid #0284c7;margin:10px;background:#e0f2fe;color:#0f172a;border-radius:6px;">
  Sample Box (220px + 16px pad + 5px border)
</div>
<button id="measureBtn" type="button" style="padding:7px 14px;cursor:pointer;">Measure Box</button>
<pre id="report" style="margin-top:8px;"></pre>

<script>
  $(function () {
    $('#measureBtn').on('click', function () {
      const $b = $('#measureBox');
      const lines = [
        'width(): ' + $b.width() + 'px',
        'innerWidth(): ' + $b.innerWidth() + 'px',
        'outerWidth(): ' + $b.outerWidth() + 'px',
        'outerWidth(true) [+margin]: ' + $b.outerWidth(true) + 'px'
      ];
      $('#report').text(lines.join('\\n'));
    });
  });
</script>
\`\`\`

[[warn]]
Unlike \`.css('width')\`—which returns a CSS string like \`"220px"\`—jQuery dimension getters return **unitless numbers** (\`220\`) ready for math. Also note that elements inside a hidden (\`display: none\`) ancestor may report \`0\` or fallback values until rendered.
[[/warn]]

[[note]]
Under \`box-sizing: border-box\`, \`.outerWidth()\` matches the declared CSS width while \`.width()\` reports the remaining inner content area.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন মেথডটি এলিমেন্টের প্রস্থের সাথে padding ও border উভয়ই (কিন্তু margin নয়) যোগ করে মাপে?',
        questionEn: 'Which method returns an element width including padding and border, excluding margin?',
        explanationBn: '`.outerWidth()` (বা `.outerWidth(false)`) কনটেন্ট + প্যাডিং + বর্ডার পর্যন্ত মাপে।',
        explanationEn: '`.outerWidth()` measures content, padding, and borders; `.outerWidth(true)` adds margins.',
        options: [
          { textBn: '.outerWidth()', textEn: '.outerWidth()', isCorrect: true },
          { textBn: '.innerWidth()', textEn: '.innerWidth()', isCorrect: false },
          { textBn: '.width()', textEn: '.width()', isCorrect: false },
          { textBn: '.outerWidth(true)', textEn: '.outerWidth(true)', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`$("#box").width()` এবং `$("#box").css("width")` রিটার্ন ভ্যালুর ধরনে কী পার্থক্য?',
        questionEn: 'How does the return value of `$("#box").width()` differ from `$("#box").css("width")`?',
        explanationBn: '`.width()` সরাসরি গাণিতিক সংখ্যা (যেমন `220`) দেয়, আর `.css("width")` এককসহ স্ট্রিং (`"220px"`) রিটার্ন করে।',
        explanationEn: '`.width()` returns a unitless number (`220`) suitable for calculations, whereas `.css("width")` returns a string (`"220px"`).',
        options: [
          { textBn: '.width() সংখ্যা রিটার্ন করে, আর .css("width") স্ট্রিং ("220px")', textEn: '.width() returns a number; .css("width") returns a string with units', isCorrect: true },
          { textBn: '.width() সবসময় % এ মান দেয়', textEn: '.width() always returns percentages', isCorrect: false },
          { textBn: 'দুটো একদমই একই স্ট্রিং দেয়', textEn: 'Both return identical strings', isCorrect: false },
          { textBn: '.css("width") শুধু height মাপে', textEn: '.css("width") measures height', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'dom-traversing',
    groupKey: 'jquery-dom',
    sortOrder: 15,
    titleBn: 'DOM Traversing (প্যারেন্ট, চাইল্ড ও Siblings)',
    titleEn: 'jQuery DOM Traversing',
    shortTitleBn: 'DOM Traversing',
    shortTitleEn: 'DOM Traversing',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার স্কুলের ক্লাসরুমে ১০টি বেঞ্চ আছে, প্রতিটি বেঞ্চে একই রকম বাটন লাগানো। প্রতিটা কার্ডে আলাদা করে \`id="card-1"\`, \`id="card-2"\` না লিখে, যে বাটনে ক্লিক পড়েছে সেখান থেকে ওপরের প্যারেন্ট কার্ডে ওঠা বা পাশের ভাইবোন কার্ডগুলোকে চিনে নেওয়াকে **DOM Traversing** বলে।

## Traversing দিকনির্দেশনা

| দিক | প্রধান মেথড | কাজ |
|---|---|---|
| ওপরে (Ancestors) | \`.parent()\`, \`.closest(sel)\` | ঠিক ওপরের প্যারেন্ট বা সবচেয়ে কাছের ম্যাচ করা প্যারেন্ট |
| নিচে (Descendants) | \`.children()\`, \`.find(sel)\` | সরাসরি ১ ধাপ চাইল্ড বা ভেতরের সব গভীরতার এলিমেন্ট |
| পাশে (Siblings) | \`.siblings()\`, \`.next()\`, \`.prev()\` | একই প্যারেন্টের অধীনে থাকা ভাইবোন এলিমেন্ট |
| ফিল্টারিং | \`.first()\`, \`.eq(i)\`, \`.filter()\`, \`.not()\` | কালেকশন থেকে নির্দিষ্ট আইটেম বেছে নেওয়া |

## TryIt: কার্ড নির্বাচন (\`closest\` ও \`siblings\`)

যেকোনো প্ল্যান কার্ডের **Select** বাটনে ক্লিক করো—দেখো \`$(this).closest('.card')\` কীভাবে নিজের কার্ডটিকে সবুজ করে ও \`siblings('.card')\` বাকি কার্ড রিসেট করে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div class="grid" style="display:flex;gap:10px;flex-wrap:wrap;">
  <div class="card" style="padding:12px;border:2px solid #cbd5e1;border-radius:8px;width:150px;">
    <strong>Basic Plan</strong><br/>
    <button class="pick" type="button" style="margin-top:8px;padding:4px 10px;cursor:pointer;">Select</button>
  </div>
  <div class="card" style="padding:12px;border:2px solid #cbd5e1;border-radius:8px;width:150px;">
    <strong>Pro Plan</strong><br/>
    <button class="pick" type="button" style="margin-top:8px;padding:4px 10px;cursor:pointer;">Select</button>
  </div>
</div>

<script>
  $(function () {
    $('.pick').on('click', function () {
      const $card = $(this).closest('.card');
      $card
        .css({ borderColor: '#16a34a', background: '#dcfce7', color: '#14532d' })
        .siblings('.card')
        .css({ borderColor: '#cbd5e1', background: 'transparent', color: '' });
    });
  });
</script>
\`\`\`

[[warn]]
\`.parent().parent()\` চেইন করে ওপরে ওঠা খুবই ঝুঁকিপূর্ণ! HTML-এ মাঝখানে নতুন একটি \`<div>\` যোগ করলেই ওই কোড ভেঙে যাবে। তাই সবসময় **\`.closest('.card')\`** ব্যবহার করবে—এটি নিজে থেকে ওপরের দিকে গিয়ে প্রথম ম্যাচ করা অ্যানসেস্টরকে ধরে।
[[/warn]]

[[tip]]
\`.children('.title')\` শুধু ১ ধাপ নিচের সন্তানদের খোঁজে, কিন্তু \`card\`-এর ভেতরে আরও কয়েকটি ট্যাগের গভীরে কিছু থাকলে **\`.find('.title')\`** ব্যবহার করবে।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `**DOM Traversing** lets you move upward to parents, downward to nested children, and sideways to peer siblings relative to the element the user interacted with—eliminating brittle hardcoded IDs on repeated cards.

## Traversing Cheat Sheet

| Direction | Core Methods | Purpose |
|---|---|---|
| Up (Ancestors) | \`.parent()\`, \`.closest(sel)\` | Immediate parent vs nearest matching ancestor |
| Down (Descendants) | \`.children()\`, \`.find(sel)\` | Direct children vs any nested depth |
| Sideways (Siblings) | \`.siblings()\`, \`.next()\`, \`.prev()\` | Peer nodes sharing the same parent |
| Narrowing | \`.first()\`, \`.eq(i)\`, \`.filter()\`, \`.not()\` | Slice or filter matched collections |

## TryIt: Active Card Selection via \`closest()\` & \`siblings()\`

Click **Select** on either card to highlight its wrapping \`.card\` with light-mode-safe contrast and reset sibling cards cleanly:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div class="grid" style="display:flex;gap:10px;flex-wrap:wrap;">
  <div class="card" style="padding:12px;border:2px solid #cbd5e1;border-radius:8px;width:150px;">
    <strong>Basic Plan</strong><br/>
    <button class="pick" type="button" style="margin-top:8px;padding:4px 10px;cursor:pointer;">Select</button>
  </div>
  <div class="card" style="padding:12px;border:2px solid #cbd5e1;border-radius:8px;width:150px;">
    <strong>Pro Plan</strong><br/>
    <button class="pick" type="button" style="margin-top:8px;padding:4px 10px;cursor:pointer;">Select</button>
  </div>
</div>

<script>
  $(function () {
    $('.pick').on('click', function () {
      const $card = $(this).closest('.card');
      $card
        .css({ borderColor: '#16a34a', background: '#dcfce7', color: '#14532d' })
        .siblings('.card')
        .css({ borderColor: '#cbd5e1', background: 'transparent', color: '' });
    });
  });
</script>
\`\`\`

[[warn]]
Avoid fragile chains like \`.parent().parent().parent()\`. Adding one wrapper \`<div>\` in HTML breaks that traversal immediately. **\`.closest('.card')\`** climbs safely until it hits the first matching ancestor.
[[/warn]]

[[tip]]
Remember: \`.children()\` stops after 1 level, whereas \`.find()\` searches through all nested descendants inside the container.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'একটি বাটন থেকে তার ওপরের সবচেয়ে কাছের `.modal-box` প্যারেন্ট খুঁজে পেতে সবচেয়ে নিরাপদ মেথড কোনটি?',
        questionEn: 'Which method reliably finds the nearest ancestor matching `.modal-box` from a nested button?',
        explanationBn: '`.closest(".modal-box")` নিজে থেকে শুরু করে ওপরের দিকে প্রথম ম্যাচ করা অ্যানসেস্টর রিটার্ন করে।',
        explanationEn: '`.closest(".modal-box")` walks upward through ancestors and stops at the first match.',
        options: [
          { textBn: ".closest('.modal-box')", textEn: ".closest('.modal-box')", isCorrect: true },
          { textBn: ".find('.modal-box')", textEn: ".find('.modal-box')", isCorrect: false },
          { textBn: ".children('.modal-box')", textEn: ".children('.modal-box')", isCorrect: false },
          { textBn: ".next('.modal-box')", textEn: ".next('.modal-box')", isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`.parent().parent()` লেখার চেয়ে `.closest()` কেন বেশি নির্ভরযোগ্য?',
        questionEn: 'Why is `.closest()` safer than chaining `.parent().parent()`?',
        explanationBn: 'HTML-এ মাঝখানে কোনো নতুন র‍্যাপার ট্যাগ যোগ বা বাদ হলেও `.closest()` নির্দিষ্ট সিলেক্টর খুঁজে নেয়, কিন্তু `.parent().parent()` ভেঙে যায়।',
        explanationEn: '`.closest(selector)` adapts cleanly if wrapper HTML layers change, whereas fixed `.parent().parent()` chains break.',
        options: [
          { textBn: 'মাঝখানের HTML র‍্যাপার বদলালেও এটি নির্দিষ্ট অ্যানসেস্টর খুঁজে নেয়', textEn: 'It finds the matching ancestor regardless of wrapper depth changes', isCorrect: true },
          { textBn: 'এটি নিচের চাইল্ডগুলোকেও সিলেক্ট করে', textEn: 'It also selects nested children', isCorrect: false },
          { textBn: 'এটি পেজের সব ক্লাস মুছে ফেলে', textEn: 'It clears all classes automatically', isCorrect: false },
          { textBn: '.parent() শুধু ইনপুটে কাজ করে', textEn: '.parent() only works on inputs', isCorrect: false },
        ],
      },
    ],
  },
]
