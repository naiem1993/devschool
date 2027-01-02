import type { JqueryChapterDef } from './types'

export const JQUERY_BATCH_02: JqueryChapterDef[] = [
  {
    slug: 'hide-show-toggle',
    groupKey: 'jquery-effects',
    sortOrder: 6,
    titleBn: 'Hide, Show ও Toggle ইফেক্ট',
    titleEn: 'jQuery Hide, Show & Toggle',
    shortTitleBn: 'Hide, Show ও Toggle',
    shortTitleEn: 'Hide / Show / Toggle',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তোমার মোবাইলে একটি দীর্ঘ টার্মস অ্যান্ড কন্ডিশনস বক্স আছে—প্রয়োজনে খুলবে, পড়া শেষ হলে গুটিয়ে রাখবে। পেজের কোনো নোটিফিকেশন, ফিল্টার প্যানেল বা হেল্প বক্স তাৎক্ষণিক বা অ্যানিমেশনসহ লুকাতে ও দেখাতে \`.hide()\`, \`.show()\` এবং \`.toggle()\` ব্যবহৃত হয়।

## মূল সিনট্যাক্স ও স্পিড প্যারামিটার

- \`$(selector).hide(speed, callback)\` — প্রস্থ, উচ্চতা ও অপাসিটি কমিয়ে শেষে \`display: none\` সেট করে।
- \`$(selector).show(speed, callback)\` — পুরোনো \`display\` মান (যেমন \`block\`, \`flex\`, বা \`inline-block\`) মনে রেখে আবার দেখায়।
- \`$(selector).toggle(speed, callback)\` — দৃশ্যমান থাকলে লুকায়, আর লুকানো থাকলে দেখায়।

স্পিড হিসেবে \`"slow"\` (৬০০ms), \`"fast"\` (২০০ms), অথবা নিজের পছন্দমতো মিলিসেকেন্ড (\`300\`) দেওয়া যায়।

## TryIt: স্পিড কন্ট্রোল ও এক বাটনে টগল

নিচের স্যান্ডবক্সে আলাদা Hide, Show এবং স্মার্ট Toggle বাটন চালিয়ে দেখো—লক্ষ্য করো অ্যানিমেশন শেষে এলিমেন্টটি পেজে আর জায়গা ধরে রাখে না:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
  <button id="btnHide" type="button" style="padding:6px 12px;cursor:pointer;">Hide (300ms)</button>
  <button id="btnShow" type="button" style="padding:6px 12px;cursor:pointer;">Show (300ms)</button>
  <button id="btnToggle" type="button" style="padding:6px 12px;cursor:pointer;">Toggle Fast</button>
</div>
<div id="infoBox" style="padding:14px;border-radius:8px;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;">
  এই সতর্কবার্তাটি jQuery দিয়ে প্রস্থ, উচ্চতা ও অপাসিটি কমিয়ে মসৃণভাবে লুকানো বা দেখানো যাবে।
</div>

<script>
  $(function () {
    $('#btnHide').on('click', function () {
      $('#infoBox').hide(300);
    });
    $('#btnShow').on('click', function () {
      $('#infoBox').show(300);
    });
    $('#btnToggle').on('click', function () {
      $('#infoBox').toggle('fast');
    });
  });
</script>
\`\`\`

[[warn]]
\`.hide()\` ব্যবহার করলে এলিমেন্ট \`display: none\` হয়ে যায়, ফলে তার নিচের কনটেন্ট ওপরে উঠে আসে (Layout Shift হয়)। যদি তুমি চাও এলিমেন্টটি অদৃশ্য হয়েও নিজের জায়গা ফাঁকা করে রাখুক, তবে CSS \`visibility: hidden\` বা পরের অধ্যায়ের \`.fadeTo(200, 0)\` ব্যবহার করবে।
[[/warn]]

[[tip]]
টুলবার বা FAQ হেডারে আলাদা Hide/Show দুটি বাটন না রেখে একটি মাত্র \`.toggle()\` বাটন রাখলে ইন্টারফেস অনেক পরিষ্কার থাকে।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Use \`.hide()\`, \`.show()\`, and \`.toggle()\` to show or collapse alerts, side drawers, and help boxes either instantly or with a smooth width/height/opacity transition.

## Syntax & Speed Arguments

- \`$(selector).hide(speed, callback)\` — animates dimensions and opacity to zero, then applies \`display: none\`.
- \`$(selector).show(speed, callback)\` — restores the element's original \`display\` mode (\`block\`, \`flex\`, or \`inline-block\`).
- \`$(selector).toggle(speed, callback)\` — inspects current visibility and flips states automatically.

The optional \`speed\` accepts \`"slow"\` (600ms), \`"fast"\` (200ms), or any exact millisecond integer such as \`300\`.

## TryIt: Speed Controls & Smart Toggle

Click each control below to compare timed animations against \`toggle('fast')\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
  <button id="btnHide" type="button" style="padding:6px 12px;cursor:pointer;">Hide (300ms)</button>
  <button id="btnShow" type="button" style="padding:6px 12px;cursor:pointer;">Show (300ms)</button>
  <button id="btnToggle" type="button" style="padding:6px 12px;cursor:pointer;">Toggle Fast</button>
</div>
<div id="infoBox" style="padding:14px;border-radius:8px;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;">
  This notice box animates its height, width, and opacity cleanly with jQuery.
</div>

<script>
  $(function () {
    $('#btnHide').on('click', function () {
      $('#infoBox').hide(300);
    });
    $('#btnShow').on('click', function () {
      $('#infoBox').show(300);
    });
    $('#btnToggle').on('click', function () {
      $('#infoBox').toggle('fast');
    });
  });
</script>
\`\`\`

[[warn]]
Because \`.hide()\` ends with \`display: none\`, sibling elements below it snap upward once hidden. Whenever you need to keep the layout box reserved while making it invisible, use \`.fadeTo(200, 0)\` or CSS \`visibility: hidden\`.
[[/warn]]

[[tip]]
Replacing paired Show/Hide buttons with one \`toggle()\` trigger reduces clutter in compact toolbars.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন মেথডটি দৃশ্যমান এলিমেন্টকে লুকায় এবং লুকানো এলিমেন্টকে আবার দেখায়?',
        questionEn: 'Which method hides a visible element and reveals a hidden element?',
        explanationBn: '`.toggle()` এলিমেন্টের বর্তমান দৃশ্যমান অবস্থা দেখে বিপরীত কাজটি করে।',
        explanationEn: '`.toggle()` inspects current visibility and switches between hiding and showing automatically.',
        options: [
          { textBn: '.toggle()', textEn: '.toggle()', isCorrect: true },
          { textBn: '.empty()', textEn: '.empty()', isCorrect: false },
          { textBn: '.remove()', textEn: '.remove()', isCorrect: false },
          { textBn: '.val()', textEn: '.val()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`.hide()` কল করার পর এলিমেন্টটির CSS-এ কোন পরিবর্তন আসে?',
        questionEn: 'Once `.hide()` finishes, which CSS style removes the element from page flow?',
        explanationBn: '`.hide()` অ্যানিমেশন শেষে এলিমেন্টে ইনলাইন `display: none` বসিয়ে দেয় যাতে তা পেজে আর জায়গা দখল না করে।',
        explanationEn: '`.hide()` sets `display: none`, removing the element from visual layout flow.',
        options: [
          { textBn: 'display: none', textEn: 'display: none', isCorrect: true },
          { textBn: 'position: absolute', textEn: 'position: absolute', isCorrect: false },
          { textBn: 'z-index: -1', textEn: 'z-index: -1', isCorrect: false },
          { textBn: 'pointer-events: auto', textEn: 'pointer-events: auto', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'fade-effects',
    groupKey: 'jquery-effects',
    sortOrder: 7,
    titleBn: 'jQuery Fade ইফেক্টস (fadeIn, fadeOut, fadeTo)',
    titleEn: 'jQuery Fade Effects',
    shortTitleBn: 'Fade ইফেক্টস',
    shortTitleEn: 'Fade Effects',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো সন্ধ্যাবেলা ঘরের ডিমার সুইচ ঘুরিয়ে তুমি বাতির আলো ধীরে ধীরে কমিয়ে দিলে বা একদম নিভিয়ে দিলে। এলিমেন্টের প্রস্থ বা উচ্চতা না বদলে শুধু **স্বচ্ছতা (Opacity)** কমিয়ে-বাড়িয়ে মসৃণভাবে দেখাতে ও লুকাতে **Fade ইফেক্ট** ব্যবহৃত হয়।

## ৪টি Fade মেথড ও তাদের ব্যবহার

| মেথড | কাজ | উদাহরণ |
|---|---|---|
| \`fadeIn()\` | লুকানো এলিমেন্টকে ধীরে ভাসিয়ে তোলে | \`$('#toast').fadeIn(300)\` |
| \`fadeOut()\` | দৃশ্যমান এলিমেন্টকে ধীরে অদৃশ্য করে (\`display: none\`) | \`$('#toast').fadeOut('slow')\` |
| \`fadeToggle()\` | ফেড-ইন ও ফেড-আউট অদলবদল করে | \`$('#modal').fadeToggle(250)\` |
| \`fadeTo(speed, opacity)\` | নির্দিষ্ট অপাসিটিতে (যেমন \`0.35\`) থামে | \`$('.card').fadeTo(200, 0.35)\` |

## TryIt: Fade ডিমার ও টগল ডেমো

নিচের বাটনগুলোতে ক্লিক করে দেখো—\`fadeTo\` শুধু হালকা ঝাপসা করে কিন্তু কার্ডের জায়গা ঠিক রাখে, আর \`fadeToggle\` পুরোপুরি গায়েব করে দেয়:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
  <button id="fadeTogBtn" type="button" style="padding:6px 12px;cursor:pointer;">Fade Toggle</button>
  <button id="dimBtn" type="button" style="padding:6px 12px;cursor:pointer;">Dim to 35%</button>
  <button id="fullBtn" type="button" style="padding:6px 12px;cursor:pointer;">Restore 100%</button>
</div>
<div id="fadeCard" style="padding:16px;border-radius:10px;background:#0ea5e9;color:#ffffff;font-weight:700;max-width:340px;">
  Smooth jQuery Opacity Card
</div>

<script>
  $(function () {
    $('#fadeTogBtn').on('click', function () {
      $('#fadeCard').stop(true, false).fadeToggle(350);
    });
    $('#dimBtn').on('click', function () {
      $('#fadeCard').stop(true, false).fadeTo(250, 0.35);
    });
    $('#fullBtn').on('click', function () {
      $('#fadeCard').stop(true, false).fadeTo(250, 1);
    });
  });
</script>
\`\`\`

[[warn]]
**গুরুত্বপূর্ণ পার্থক্য:** \`fadeOut()\` শেষ হলে এলিমেন্টটি \`display: none\` হয়ে যায় (নিচের এলিমেন্ট ওপরে ওঠে), কিন্তু \`fadeTo(200, 0)\` করলে অপাসিটি শূন্য হয়ে অদৃশ্য দেখালেও এলিমেন্ট নিজের জায়গা ধরে রাখে এবং ক্লিক করা যায়!
[[/warn]]

[[note]]
CSS ক্লাসে \`display: none\` থাকলে \`fadeIn()\` সেটিকে \`display: block\` হিসেবে দেখায়। তাই কোনো Flex কার্ড \`fadeIn()\` করতে চাইলে প্রথমে CSS-এ \`display: flex\` রেখে স্ক্রিপ্টের শুরুতে \`.hide()\` করে নেওয়া নিরাপদ।
[[/note]]

## কুইজ

[[quiz]]`,
    contentEn: `Fade methods smoothly animate an element's **opacity** without changing its width or height—ideal for toast alerts, photo overlays, and subtle card dimming.

## The Four Fade Methods

| Method | Behavior | Example |
|---|---|---|
| \`fadeIn()\` | Fades a hidden element up to full opacity | \`$('#toast').fadeIn(300)\` |
| \`fadeOut()\` | Fades opacity to 0, then sets \`display: none\` | \`$('#toast').fadeOut('slow')\` |
| \`fadeToggle()\` | Alternates between \`fadeIn\` and \`fadeOut\` | \`$('#modal').fadeToggle(250)\` |
| \`fadeTo(speed, opacity)\` | Animates to a target opacity (\`0\` to \`1\`) | \`$('.card').fadeTo(200, 0.35)\` |

## TryIt: Fade Toggle & Opacity Dimmer

Compare toggling full visibility against dimming to \`0.35\` with \`fadeTo()\`:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
  <button id="fadeTogBtn" type="button" style="padding:6px 12px;cursor:pointer;">Fade Toggle</button>
  <button id="dimBtn" type="button" style="padding:6px 12px;cursor:pointer;">Dim to 35%</button>
  <button id="fullBtn" type="button" style="padding:6px 12px;cursor:pointer;">Restore 100%</button>
</div>
<div id="fadeCard" style="padding:16px;border-radius:10px;background:#0ea5e9;color:#ffffff;font-weight:700;max-width:340px;">
  Smooth jQuery Opacity Card
</div>

<script>
  $(function () {
    $('#fadeTogBtn').on('click', function () {
      $('#fadeCard').stop(true, false).fadeToggle(350);
    });
    $('#dimBtn').on('click', function () {
      $('#fadeCard').stop(true, false).fadeTo(250, 0.35);
    });
    $('#fullBtn').on('click', function () {
      $('#fadeCard').stop(true, false).fadeTo(250, 1);
    });
  });
</script>
\`\`\`

[[warn]]
\`fadeOut()\` finishes by setting \`display: none\` (collapsing its space in layout), whereas \`fadeTo(250, 0)\` leaves the element in flow—invisible, yet still reserving space and receiving clicks.
[[/warn]]

[[note]]
Always wrap rapid fade triggers with \`.stop(true, false)\` if users can click buttons multiple times in a row, preventing queued flicker.
[[/note]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোন মেথডটি এলিমেন্ট পুরোপুরি না লুকিয়ে নির্দিষ্ট স্বচ্ছতায় (যেমন 0.4) থামাতে দেয়?',
        questionEn: 'Which fade method animates an element to a specific target opacity such as `0.4`?',
        explanationBn: '`.fadeTo(speed, opacity)` ব্যবহার করে `0` থেকে `1`-এর মধ্যে যেকোনো অপাসিটিতে অ্যানিমেট করা যায়।',
        explanationEn: '`.fadeTo(speed, opacity)` animates opacity to a chosen decimal between `0` and `1`.',
        options: [
          { textBn: '.fadeTo()', textEn: '.fadeTo()', isCorrect: true },
          { textBn: '.fadeOut()', textEn: '.fadeOut()', isCorrect: false },
          { textBn: '.slideUp()', textEn: '.slideUp()', isCorrect: false },
          { textBn: '.hide()', textEn: '.hide()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '`.fadeOut(300)` এবং `.fadeTo(300, 0)`-এর মধ্যে মূল পার্থক্য কী?',
        questionEn: 'What is the key difference between `.fadeOut(300)` and `.fadeTo(300, 0)`?',
        explanationBn: '`.fadeOut()` শেষে `display: none` করে জায়গা ছেড়ে দেয়, কিন্তু `.fadeTo(300, 0)` জায়গা ধরে রাখে।',
        explanationEn: '`.fadeOut()` sets `display: none` so layout collapses, whereas `.fadeTo(300, 0)` keeps the layout space intact.',
        options: [
          { textBn: 'fadeOut() শেষে display: none করে, fadeTo(300, 0) জায়গা ধরে রাখে', textEn: 'fadeOut() removes the element from layout flow; fadeTo(300, 0) keeps its space', isCorrect: true },
          { textBn: 'fadeTo() শুধু ছবির ওপর কাজ করে', textEn: 'fadeTo() only supports images', isCorrect: false },
          { textBn: 'fadeOut() কোনো সময় নেয় না', textEn: 'fadeOut() never accepts a duration', isCorrect: false },
          { textBn: 'কোনো পার্থক্য নেই', textEn: 'There is no difference', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'slide-effects',
    groupKey: 'jquery-effects',
    sortOrder: 8,
    titleBn: 'jQuery Slide ইফেক্টস (Accordion প্যাটার্ন)',
    titleEn: 'jQuery Slide Effects',
    shortTitleBn: 'Slide ইফেক্টস',
    shortTitleEn: 'Slide Effects',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো ভাঁজ করা কাগজের মেনু কার্ড ওপর থেকে নিচে মেলে ধরা হচ্ছে বা আবার গুটিয়ে রাখা হচ্ছে। ড্রপডাউন মেনু, FAQ অ্যাকর্ডিয়ন এবং ফিল্টার ড্রয়ার বানাতে jQuery-র **Slide ইফেক্ট** সবচেয়ে বেশি কাজে লাগে।

## ৩টি Slide মেথড

- **\`.slideDown(speed, callback)\`** — ওপর থেকে নিচে উচ্চতা বাড়িয়ে প্যানেল খোলে।
- **\`.slideUp(speed, callback)\`** — নিচ থেকে ওপরে গুটিয়ে প্যানেল বন্ধ করে।
- **\`.slideToggle(speed, callback)\`** — খোলা থাকলে বন্ধ করে, বন্ধ থাকলে খোলে।

## TryIt: ক্লিন সিঙ্গেল-ওপেন FAQ অ্যাকর্ডিয়ন

যেকোনো প্রশ্নে ক্লিক করো—দেখবে \`$(this).next('.faq-body')\` দিয়ে ওই উত্তরটি খুলবে, আর \`.not($answer).slideUp()\` বাকি খোলা উত্তরগুলো অটোমেটিক বন্ধ করে দেবে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="max-width:440px;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;">
  <button class="faq-head" type="button" style="width:100%;text-align:left;padding:10px 14px;font-weight:700;cursor:pointer;background:#e2e8f0;color:#0f172a;border:none;">
    jQuery কি এখনো শেখা দরকার?
  </button>
  <div class="faq-body" style="padding:10px 14px;display:none;background:#f8fafc;color:#0f172a;">
    হ্যাঁ! WordPress, Bootstrap ও লিগ্যাসি প্রোজেক্ট মেইনটেইন করতে jQuery অত্যন্ত কার্যকর।
  </div>
  <button class="faq-head" type="button" style="width:100%;text-align:left;padding:10px 14px;font-weight:700;cursor:pointer;background:#e2e8f0;color:#0f172a;border:none;border-top:1px solid #cbd5e1;">
    slideToggle কীভাবে কাজ করে?
  </button>
  <div class="faq-body" style="padding:10px 14px;display:none;background:#f8fafc;color:#0f172a;">
    এটি এলিমেন্টের height অ্যানিমেট করে মসৃণভাবে প্যানেল খোলে ও বন্ধ করে।
  </div>
</div>

<script>
  $(function () {
    $('.faq-head').on('click', function () {
      const $answer = $(this).next('.faq-body');
      $('.faq-body').not($answer).stop(true, false).slideUp(200);
      $answer.stop(true, false).slideToggle(220);
    });
  });
</script>
\`\`\`

[[warn]]
স্লাইডিং প্যানেলে (যেমন \`.faq-body\`) ওপর-নিচে \`margin\` দিলে অ্যানিমেশন শেষ হওয়ার মুহূর্তে প্যানেল একটু লাফিয়ে (jump করে) থামে। তাই সবসময় ভেতরের ফাঁকা জায়গার জন্য \`padding\` ব্যবহার করবে!
[[/warn]]

[[tip]]
দ্রুত পরপর ক্লিক করলে অ্যাকর্ডিয়ন যেন আটকে না যায় সেজন্য \`slideToggle()\`-এর ঠিক আগে \`.stop(true, false)\` জুড়ে দেওয়া প্রফেশনাল অভ্যাস।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `Slide methods animate an element's vertical height down and up, powering classic navigation dropdowns, collapsible filter drawers, and FAQ accordions.

## Slide Methods Overview

- **\`.slideDown(speed, callback)\`** — expands height downward to reveal hidden content.
- **\`.slideUp(speed, callback)\`** — collapses height upward to hide visible content.
- **\`.slideToggle(speed, callback)\`** — toggles smoothly between open and collapsed states.

## TryIt: Single-Open FAQ Accordion

Click either header—\`$(this).next('.faq-body')\` targets its sibling answer while \`.not($answer).slideUp()\` closes any other open panel:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="max-width:440px;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;">
  <button class="faq-head" type="button" style="width:100%;text-align:left;padding:10px 14px;font-weight:700;cursor:pointer;background:#e2e8f0;color:#0f172a;border:none;">
    Why learn jQuery today?
  </button>
  <div class="faq-body" style="padding:10px 14px;display:none;background:#f8fafc;color:#0f172a;">
    Millions of WordPress plugins, enterprise portals, and admin dashboards still rely on jQuery.
  </div>
  <button class="faq-head" type="button" style="width:100%;text-align:left;padding:10px 14px;font-weight:700;cursor:pointer;background:#e2e8f0;color:#0f172a;border:none;border-top:1px solid #cbd5e1;">
    How does slideToggle work?
  </button>
  <div class="faq-body" style="padding:10px 14px;display:none;background:#f8fafc;color:#0f172a;">
    It animates element height and vertical padding smoothly between open and closed states.
  </div>
</div>

<script>
  $(function () {
    $('.faq-head').on('click', function () {
      const $answer = $(this).next('.faq-body');
      $('.faq-body').not($answer).stop(true, false).slideUp(200);
      $answer.stop(true, false).slideToggle(220);
    });
  });
</script>
\`\`\`

[[warn]]
Never apply vertical \`margin-top\` or \`margin-bottom\` directly on an element you animate with \`slideDown\`/\`slideUp\`—collapsing margins cause a sudden jump at the end of the animation. Use \`padding\` inside the container instead.
[[/warn]]

[[tip]]
Chaining \`.stop(true, false)\` before \`.slideToggle()\` prevents queued bounce animations when a visitor double-clicks a question header.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'বাকি সব খোলা অ্যাকর্ডিয়ন প্যানেল বন্ধ করতে ক্লিক করা প্যানেলের আগে কোন মেথড চালানো উচিত?',
        questionEn: 'Which slide method collapses currently open sibling panels in an accordion?',
        explanationBn: '`.slideUp()` অন্য খোলা প্যানেলগুলোর height শূন্যে নামিয়ে বন্ধ করে দেয়।',
        explanationEn: '`.slideUp()` smoothly collapses any open sibling answer panels.',
        options: [
          { textBn: '.slideUp()', textEn: '.slideUp()', isCorrect: true },
          { textBn: '.slideDown()', textEn: '.slideDown()', isCorrect: false },
          { textBn: '.fadeIn()', textEn: '.fadeIn()', isCorrect: false },
          { textBn: '.show()', textEn: '.show()', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'স্লাইড অ্যানিমেশনের সময় প্যানেলে ঝাঁকুনি এড়াতে CSS-এ কী ব্যবহার করা উচিত নয়?',
        questionEn: 'Which CSS property on a sliding panel commonly causes a layout jump at the end of `slideUp()`/`slideDown()`?',
        explanationBn: 'স্লাইডিং এলিমেন্টে ওপর-নিচে `margin` দিলে অ্যানিমেশন শেষে লাফ দেয়; তাই `padding` ব্যবহার করা ভালো।',
        explanationEn: 'Vertical `margin` on the animated element itself causes a jump when height hits zero; use `padding` instead.',
        options: [
          { textBn: 'ওপর-নিচে (top/bottom) margin', textEn: 'Vertical top/bottom margin', isCorrect: true },
          { textBn: 'padding', textEn: 'Inner padding', isCorrect: false },
          { textBn: 'border-radius', textEn: 'Border radius', isCorrect: false },
          { textBn: 'font-size', textEn: 'Font size', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'animate-stop',
    groupKey: 'jquery-effects',
    sortOrder: 9,
    titleBn: 'কাস্টম Animate ও Stop()',
    titleEn: 'jQuery Custom Animations & stop()',
    shortTitleBn: 'Animate ও stop()',
    shortTitleEn: 'Animate & stop()',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `শুধু হাইড বা ফেড নয় — সংখ্যাসূচক যেকোনো CSS প্রপার্টি (যেমন \`left\`, \`width\`, \`height\`, \`opacity\`, \`paddingLeft\`) কাস্টমভাবে অ্যানিমেট করতে **\`.animate()\`** ব্যবহৃত হয়।

## সিনট্যাক্স, Relative মান ও CamelCase

\`\`\`js
$('#box').animate({
  left: '180px',
  width: '+=40px',   // বর্তমান প্রস্থের সাথে আরও 40px যোগ হবে
  paddingLeft: '24px',
  opacity: 0.85
}, 500);
\`\`\`

- ২ বা ততোধিক শব্দের CSS প্রপার্টি অবশ্যই **camelCase**-এ লিখতে হয় (\`padding-left\` → \`paddingLeft\`)।
- **\`.stop(clearQueue, jumpToEnd)\`**: প্রথম আর্গুমেন্ট \`true\` দিলে জমে থাকা সব অ্যানিমেশন মুছে যায়, আর দ্বিতীয় আর্গুমেন্ট \`false\` দিলে বক্সটি মাঝপথেই থেমে থাকে (\`true\` দিলে শেষ প্রান্তে লাফ দিয়ে পৌঁছায়)।

## TryIt: কাস্টম অ্যানিমেশন ও মাঝপথে Stop()

**Move Right** চেপে বক্সটি চলা শুরু করার পরপরই **Stop Now** চেপে দেখো এটি কীভাবে মাঝপথে থেমে যায়:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
  <button id="moveBtn" type="button" style="padding:6px 12px;cursor:pointer;">Move Right</button>
  <button id="stopBtn" type="button" style="padding:6px 12px;cursor:pointer;">Stop Now</button>
  <button id="resetBtn" type="button" style="padding:6px 12px;cursor:pointer;">Reset</button>
</div>
<div style="position:relative;height:64px;border:1px dashed #94a3b8;border-radius:8px;overflow:hidden;">
  <div id="runner" style="position:absolute;left:8px;top:12px;width:44px;height:40px;border-radius:6px;background:#10b981;"></div>
</div>

<script>
  $(function () {
    $('#moveBtn').on('click', function () {
      $('#runner').stop(true, false).animate({ left: '220px', width: '76px' }, 1000);
    });
    $('#stopBtn').on('click', function () {
      $('#runner').stop(true, false);
    });
    $('#resetBtn').on('click', function () {
      $('#runner').stop(true, false).animate({ left: '8px', width: '44px' }, 300);
    });
  });
</script>
\`\`\`

[[warn]]
**দুইটি জরুরি নিয়ম:**
১. \`left\` বা \`top\` অ্যানিমেট করতে হলে এলিমেন্টে অবশ্যই \`position: relative\`, \`absolute\` বা \`fixed\` থাকতে হবে—ডিফল্ট \`static\` পজিশনে \`left\` নড়বে না!
২. বিল্ট-ইন jQuery \`.animate()\` রঙ (\`backgroundColor\`) অ্যানিমেট করতে পারে না—রঙের ট্রানজিশনের জন্য CSS \`transition\` বা \`addClass()\` ব্যবহার করবে।
[[/warn]]

## কুইজ

[[quiz]]`,
    contentEn: `**\`.animate()\`** lets you transition almost any numeric CSS property—such as \`left\`, \`width\`, \`height\`, \`opacity\`, or \`paddingLeft\`—over a custom duration.

## CamelCase Keys, Relative Values & \`.stop()\`

\`\`\`js
$('#box').animate({
  left: '180px',
  width: '+=40px',     // Adds 40px onto the current width
  paddingLeft: '24px', // Hyphenated CSS names become camelCase
  opacity: 0.85
}, 500);
\`\`\`

- Calling **\`.stop(clearQueue, jumpToEnd)\`** controls active motion: \`stop(true, false)\` clears waiting frames and halts smoothly right where the element currently sits.

## TryIt: Custom Motion & Mid-Flight Stop

Launch the green box with **Move Right**, then interrupt it mid-flight using **Stop Now**:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
  <button id="moveBtn" type="button" style="padding:6px 12px;cursor:pointer;">Move Right</button>
  <button id="stopBtn" type="button" style="padding:6px 12px;cursor:pointer;">Stop Now</button>
  <button id="resetBtn" type="button" style="padding:6px 12px;cursor:pointer;">Reset</button>
</div>
<div style="position:relative;height:64px;border:1px dashed #94a3b8;border-radius:8px;overflow:hidden;">
  <div id="runner" style="position:absolute;left:8px;top:12px;width:44px;height:40px;border-radius:6px;background:#10b981;"></div>
</div>

<script>
  $(function () {
    $('#moveBtn').on('click', function () {
      $('#runner').stop(true, false).animate({ left: '220px', width: '76px' }, 1000);
    });
    $('#stopBtn').on('click', function () {
      $('#runner').stop(true, false);
    });
    $('#resetBtn').on('click', function () {
      $('#runner').stop(true, false).animate({ left: '8px', width: '44px' }, 300);
    });
  });
</script>
\`\`\`

[[warn]]
Remember two classic gotchas:
1. Animating \`left\` or \`top\` has zero effect unless the element uses \`position: relative\`, \`absolute\`, or \`fixed\` instead of default \`static\`.
2. Core jQuery \`.animate()\` only interpolates numeric values—use CSS \`transition\` + \`.addClass()\` for color transitions like \`background-color\`.
[[/warn]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: '`.animate()` এর ভেতর `font-size` প্রপার্টি লিখতে হলে কীভাবে লেখা হয়?',
        questionEn: 'How must the CSS property `font-size` be written inside `.animate({ ... })`?',
        explanationBn: 'jQuery `.animate()`-এ হাইফেনযুক্ত CSS নামগুলো camelCase (`fontSize`) হিসেবে লিখতে হয়।',
        explanationEn: 'Multi-word CSS properties use camelCase keys (`fontSize`) inside `.animate()`.',
        options: [
          { textBn: 'fontSize', textEn: 'fontSize', isCorrect: true },
          { textBn: 'font_size', textEn: 'font_size', isCorrect: false },
          { textBn: 'Font-Size', textEn: 'Font-Size', isCorrect: false },
          { textBn: '$fontSize', textEn: '$fontSize', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: 'একটি এলিমেন্টে `animate({ left: "120px" })` চালাতে চাইলে তাতে ন্যূনতম কোন CSS প্রপার্টি থাকা বাধ্যতামূলক?',
        questionEn: 'Which CSS requirement must be met before `.animate({ left: "120px" })` can actually move an element?',
        explanationBn: 'ডিফল্ট `position: static` অবস্থায় `left/top` কাজ করে না; তাই `relative`, `absolute`, বা `fixed` থাকতে হয়।',
        explanationEn: '`left` and `top` only move elements whose CSS `position` is `relative`, `absolute`, or `fixed`.',
        options: [
          { textBn: 'position: relative / absolute / fixed', textEn: 'position: relative, absolute, or fixed', isCorrect: true },
          { textBn: 'display: inline', textEn: 'display: inline', isCorrect: false },
          { textBn: 'float: center', textEn: 'float: center', isCorrect: false },
          { textBn: 'z-index: 999', textEn: 'z-index: 999', isCorrect: false },
        ],
      },
    ],
  },
  {
    slug: 'callbacks-chaining',
    groupKey: 'jquery-effects',
    sortOrder: 10,
    titleBn: 'ইফেক্ট কলব্যাক ও Queue টাইমিং',
    titleEn: 'jQuery Effect Callbacks & Queue',
    shortTitleBn: 'Callbacks ও Timing',
    shortTitleEn: 'Callbacks & Timing',
    codeExampleBn: null,
    codeExampleEn: null,
    contentBn: `ধরো তুমি বন্ধুকে বললে, “চা শেষ করে বাটিটা ধুয়ে রেখো।” কিন্তু তুমি চা শেষ হওয়ার আগেই বাটি ধুতে শুরু করলে কী হবে? জাভাস্ক্রিপ্টও অ্যানিমেশন শেষ হওয়ার অপেক্ষা না করে পরের লাইন চালিয়ে দেয়! অ্যানিমেশন **পুরোপুরি শেষ হওয়ার পরই** পরের কাজ করতে **Callback ফাংশন** দিতে হয়।

## কলব্যাক ছাড়া বনাম কলব্যাকসহ

\`\`\`js
// ভুল: প্যানেল বন্ধ হওয়ার আগেই লেখা বদলে যাবে
$('#panel').slideUp(500);
$('#status').text('Closed!');

// সঠিক: ঠিক ৫০০ms অ্যানিমেশন শেষ হলে তারপর লেখা বদলাবে
$('#panel').slideUp(500, function () {
  $('#status').text('Panel closed completely!');
});
\`\`\`

## TryIt: ধাপে ধাপে সিকোয়েন্স ও কলব্যাক

বাটনে ক্লিক করে স্ট্যাটাস লাইনটি দেখো—প্রথম ধাপ শেষ হলেই কেবল দ্বিতীয় ও তৃতীয় ধাপ শুরু হবে:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="seqBtn" type="button" style="margin-bottom:10px;padding:7px 14px;cursor:pointer;">Run Sequence</button>
<p id="log" style="font-weight:700;margin:0 0 8px;">অবস্থা: অপেক্ষমাণ</p>
<div id="stage" style="padding:14px;background:#6366f1;color:#ffffff;border-radius:8px;max-width:300px;">
  Animation Stage Box
</div>

<script>
  $(function () {
    $('#seqBtn').on('click', function () {
      $('#log').text('ধাপ ১: ফেড আউট হচ্ছে...');
      $('#stage').stop(true, true).fadeOut(450, function () {
        $('#log').text('ধাপ ২: ফেড আউট শেষ! এখন ফিরছে...');
        $(this).fadeIn(450, function () {
          $('#log').text('ধাপ ৩: সম্পূর্ণ শেষ!');
        });
      });
    });
  });
</script>
\`\`\`

[[warn]]
**বহু-এলিমেন্ট কলব্যাক ফাঁদ:** যদি \`$('.card').fadeOut(300, fn)\` কল করো এবং পেজে ৪টি কার্ড থাকে, তবে \`fn\` কলব্যাকটি ১ বার নয়—মোট **৪ বার** (প্রতিটি কার্ডের জন্য আলাদাভাবে) রান হবে! সব কার্ডের অ্যানিমেশন শেষে কোড মাত্র ১ বার চালাতে চাইলে \`$('.card').fadeOut(300).promise().done(fn)\` ব্যবহার করবে।
[[/warn]]

[[tip]]
কলব্যাক ফাংশনের ভেতরে \`$(this)\` সরাসরি সেই এলিমেন্টকে নির্দেশ করে যার অ্যানিমেশন সবে শেষ হয়েছে—তাই আর \`$('#stage')\` খুঁজতে হয় না।
[[/tip]]

## কুইজ

[[quiz]]`,
    contentEn: `JavaScript does not pause on an animation line—statements placed right after \`.slideUp(500)\` execute immediately while the element is still moving. To run follow-up code strictly **after** an effect finishes, pass a **callback function** as the final argument.

## Sync Mistake vs Effect Callback

\`\`\`js
// Runs too early while panel is still sliding:
$('#panel').slideUp(500);
$('#status').text('Closed!');

// Runs strictly after 500ms finishes:
$('#panel').slideUp(500, function () {
  $('#status').text('Panel closed cleanly!');
});
\`\`\`

## TryIt: Sequential Callback Pipeline

Watch the status text update strictly after each phase completes:

\`\`\`html
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<button id="seqBtn" type="button" style="margin-bottom:10px;padding:7px 14px;cursor:pointer;">Run Sequence</button>
<p id="log" style="font-weight:700;margin:0 0 8px;">Status: Waiting</p>
<div id="stage" style="padding:14px;background:#6366f1;color:#ffffff;border-radius:8px;max-width:300px;">
  Animation Stage Box
</div>

<script>
  $(function () {
    $('#seqBtn').on('click', function () {
      $('#log').text('Step 1: Fading out...');
      $('#stage').stop(true, true).fadeOut(450, function () {
        $('#log').text('Step 2: Fade out done! Fading back in...');
        $(this).fadeIn(450, function () {
          $('#log').text('Step 3: Sequence finished!');
        });
      });
    });
  });
</script>
\`\`\`

[[warn]]
**Multi-Element Callback Trap:** Calling \`$('.card').fadeOut(300, fn)\` when 4 cards match runs \`fn\` **four separate times**—once per card! To wait until *all* matched animations finish and fire once, chain \`.promise().done(fn)\`: \`$('.card').fadeOut(300).promise().done(fn)\`.
[[/warn]]

[[tip]]
Inside a regular effect callback, \`$(this)\` already points to the element whose animation just completed.
[[/tip]]

## Quick Check

[[quiz]]`,
    quizzes: [
      {
        orderIndex: 1,
        questionBn: 'কোনো jQuery অ্যানিমেশন সম্পূর্ণ শেষ হওয়ার পরপরই আরেকটি কোড চালাতে কী ব্যবহার করা হয়?',
        questionEn: 'How do you guarantee a block of code runs strictly after a jQuery effect finishes?',
        explanationBn: 'ইফেক্ট মেথডের শেষ আর্গুমেন্ট হিসেবে একটি Callback ফাংশন পাস করলে তা অ্যানিমেশন শেষে এক্সিকিউট হয়।',
        explanationEn: 'Passing a callback function as the final argument executes it only after the effect finishes.',
        options: [
          { textBn: 'Effect মেথডের শেষে Callback ফাংশন পাস করা', textEn: 'Pass a callback function to the effect method', isCorrect: true },
          { textBn: 'CSS opacity: 1 লিখে রাখা', textEn: 'Add CSS opacity: 1', isCorrect: false },
          { textBn: '$(document).off() কল করা', textEn: 'Call $(document).off()', isCorrect: false },
          { textBn: 'সিলেক্টরে :first যোগ করা', textEn: 'Append :first to the selector', isCorrect: false },
        ],
      },
      {
        orderIndex: 1,
        questionBn: '৫টি `.box` এলিমেন্টের ওপর `.fadeOut(300)` চালিয়ে সব শেষ হওয়ার পর মাত্র **১ বার** কোনো কাজ করতে কোন প্যাটার্ন সঠিক?',
        questionEn: 'If 5 `.box` elements animate with `.fadeOut(300)`, how do you run a callback **only once** after all 5 finish?',
        explanationBn: '`.fadeOut(300, fn)` দিলে কলব্যাকটি ৫ বার চলবে; কিন্তু `.promise().done(fn)` দিলে পুরো অ্যানিমেশন কিউ শেষ হলে ঠিক ১ বারই চলে।',
        explanationEn: '`.promise().done(fn)` resolves once the entire collection animation queue completes, rather than firing 5 times.',
        options: [
          { textBn: "$('.box').fadeOut(300).promise().done(fn)", textEn: "$('.box').fadeOut(300).promise().done(fn)", isCorrect: true },
          { textBn: "$('.box').fadeOut(300, fn)", textEn: "$('.box').fadeOut(300, fn)", isCorrect: false },
          { textBn: "$('.box').stop().fadeOut(300)", textEn: "$('.box').stop().fadeOut(300)", isCorrect: false },
          { textBn: "$('.box').hide(0)", textEn: "$('.box').hide(0)", isCorrect: false },
        ],
      },
    ],
  },
]
