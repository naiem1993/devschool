import type { CssPracticeDef } from './types'

/**
 * Tailored Exercises & Code Challenges for CSS Batches 9–11 (Lessons 41–52).
 */
export const CSS_PRACTICE_B9_11: Record<string, CssPracticeDef> = {
  transitions: {
    shortTitleBn: 'ট্রানজিশন (Transitions)',
    shortTitleEn: 'Transitions',
    exercise: {
      promptBn:
        '`.cta-btn` হোভার করলে রঙ ও অবস্থান ঝট করে লাফ দিয়ে বদলে যাচ্ছে! `.cta-btn`-এর মূল সিলেক্টরে `transition: transform 0.25s ease, background-color 0.25s ease;` যোগ করে মসৃণ করো।',
      promptEn:
        '`.cta-btn` snaps harshly on hover! Add `transition: transform 0.25s ease, background-color 0.25s ease;` directly onto the base `.cta-btn` rule.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; }
      .cta-btn {
        padding: 10px 18px;
        border: none;
        border-radius: 8px;
        background: #1e293b;
        color: #f8fafc;
        font-weight: bold;
        cursor: pointer;
        /* এখানে transition লেখো */
      }
      .cta-btn:hover {
        background: #16a34a;
        transform: translateY(-3px);
      }
    </style>
  </head>
  <body>
    <button class="cta-btn" type="button">হোভার করে দেখো</button>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 16px; background: #0f172a; }
      .cta-btn {
        padding: 10px 18px;
        border: none;
        border-radius: 8px;
        background: #1e293b;
        color: #f8fafc;
        font-weight: bold;
        cursor: pointer;
        transition: transform 0.25s ease, background-color 0.25s ease;
      }
      .cta-btn:hover {
        background: #16a34a;
        transform: translateY(-3px);
      }
    </style>
  </head>
  <body>
    <button class="cta-btn" type="button">হোভার করে দেখো</button>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'বাটন শুধু হোভার ইন হওয়ার সময় মসৃণভাবে বড় হয়, কিন্তু মাউস সরানো মাত্র হুট করে ছোট হয়ে যায়—সাধারণত কোন ভুল থেকে এটি ঘটে?',
          questionEn: 'Why does a button animate smoothly on mouse-enter yet snap abruptly back the moment the pointer leaves?',
          explanationBn: '`transition` মূল সিলেক্টরে না লিখে `:hover`-এর ভেতর লিখলে মাউস সরানোর পর `transition` হারিয়ে যায়।',
          explanationEn: 'Writing `transition` only inside `:hover` removes the timing rule as soon as hover stops.',
          options: [
            { textBn: '`transition` বেস ক্লাসে না লিখে `:hover`-এর ভেতর লেখা হয়েছে', textEn: '`transition` was placed inside `:hover` instead of the base rule', isCorrect: true },
            { textBn: '`transform` প্রোপার্টিতে `transition` কাজ করে না', textEn: '`transform` ignores transitions', isCorrect: false },
            { textBn: 'ডিউরেশন `0.2s` এর কম দিলে', textEn: 'Durations under `0.2s` disable exit motion', isCorrect: false },
            { textBn: 'HTML বাটনে `type="button"` থাকায়', textEn: 'Because of `type="button"`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ইন্টারঅ্যাক্টিভ কার্ড তৈরি করো যেখানে হোভার করলে কার্ডের নিচের বর্ডার রঙ বদলাবে ও ভেতরের তীর চিহ্ন (`.arrow`) `0.25s` সময়ে `6px` ডানে সরে যাবে (`transform: translateX(6px)`)।',
      briefEn:
        'Build an interactive link card whose `.arrow` glides `6px` right smoothly (`0.25s ease`) while the border highlights on hover.',
      tasksBn: [
        '`.link-card`-এ `transition: border-color 0.25s ease;` এবং `.arrow`-তে `display: inline-block; transition: transform 0.25s ease;` দাও।',
        '`.link-card:hover .arrow`-তে `transform: translateX(6px);` যোগ করো।',
      ],
      tasksEn: [
        'Add `transition` to `.link-card` and `.arrow` (`display: inline-block;`).',
        'Slide `.arrow` right on `.link-card:hover .arrow` via `transform: translateX(6px);`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .link-card {
        display: flex;
        justify-content: space-between;
        align-items: center;
        max-width: 280px;
        padding: 14px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        cursor: pointer;
      }
      /* .arrow ও :hover ট্রানজিশন লেখো */
    </style>
  </head>
  <body>
    <div class="link-card">
      <strong>পরবর্তী অধ্যায়</strong>
      <span class="arrow">→</span>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .link-card {
        display: flex;
        justify-content: space-between;
        align-items: center;
        max-width: 280px;
        padding: 14px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        cursor: pointer;
        transition: border-color 0.25s ease;
      }
      .arrow {
        display: inline-block;
        color: #4ade80;
        font-weight: bold;
        transition: transform 0.25s ease;
      }
      .link-card:hover {
        border-color: #22c55e;
      }
      .link-card:hover .arrow {
        transform: translateX(6px);
      }
    </style>
  </head>
  <body>
    <div class="link-card">
      <strong>পরবর্তী অধ্যায়</strong>
      <span class="arrow">→</span>
    </div>
  </body>
</html>`,
      hintBn: '`.arrow`-তে `display: inline-block;` না থাকলে কিছু ব্রাউজার inline `<span>`-এ `transform` উপেক্ষা করতে পারে।',
      hintEn: 'Setting `display: inline-block;` on `.arrow` ensures `transform: translateX(6px)` applies reliably.',
    },
  },

  animations: {
    shortTitleBn: 'অ্যানিমেশন (Animations)',
    shortTitleEn: 'Animations',
    exercise: {
      promptBn:
        '`.loader` চাকাটি শুধু একবার ঘুরে থেমে যাচ্ছে (অথবা চলছেই না)! `@keyframes spin` নিয়ম ব্যবহার করে `animation: spin 1s linear infinite;` বসাও যেন এটি অবিরাম মসৃণভাবে ঘুরতে থাকে।',
      promptEn:
        'Make `.loader` spin continuously by applying `@keyframes spin` with `animation: spin 1s linear infinite;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 20px; background: #0f172a; }
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .loader {
        width: 40px;
        height: 40px;
        border: 4px solid #334155;
        border-top-color: #22c55e;
        border-radius: 50%;
        /* এখানে animation যোগ করো */
      }
    </style>
  </head>
  <body>
    <div class="loader"></div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 20px; background: #0f172a; }
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .loader {
        width: 40px;
        height: 40px;
        border: 4px solid #334155;
        border-top-color: #22c55e;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
    </style>
  </head>
  <body>
    <div class="loader"></div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন CSS মিডিয়া ফিচারটি চেক করে ইউজার অপারেটিং সিস্টেমে অ্যানিমেশন কমানোর সেটিং চালু রেখেছেন কি না?',
          questionEn: 'Which media feature lets you pause decorative CSS animations for users who turn off motion in OS settings?',
          explanationBn: '`@media (prefers-reduced-motion: reduce)` সক্রিয় থাকলে ভারী অ্যানিমেশন বন্ধ রাখা অ্যাক্সেসিবিলিটির সেরা চর্চা।',
          explanationEn: '`@media (prefers-reduced-motion: reduce)` honors system-level accessibility preferences.',
          options: [
            { textBn: 'prefers-reduced-motion: reduce', textEn: 'prefers-reduced-motion: reduce', isCorrect: true },
            { textBn: 'disable-animations: true', textEn: 'disable-animations: true', isCorrect: false },
            { textBn: 'motion-speed: 0', textEn: 'motion-speed: 0', isCorrect: false },
            { textBn: 'animation-play: stop', textEn: 'animation-play: stop', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ভাসমান ব্যাজ অ্যানিমেশন (`@keyframes floatY`) তৈরি করো যেটি `0%`, `50%`, `100%` ধাপে `0px` থেকে `-6px` ওপরে উঠে আবার নেমে আসবে (`ease-in-out infinite`) এবং অ্যাক্সেসিবিলিটি কুয়েরি রাখবে।',
      briefEn:
        'Animate a subtle floating notification badge (`@keyframes floatY`) oscillating `0px` to `-6px` with `prefers-reduced-motion` support.',
      tasksBn: [
        '`@keyframes floatY`-তে `0%, 100% { transform: translateY(0); }` এবং `50% { transform: translateY(-6px); }` লেখো।',
        '`.badge`-এ `animation: floatY 2s ease-in-out infinite;` দাও।',
        '`@media (prefers-reduced-motion: reduce)` দিয়ে অ্যানিমেশন বন্ধ রাখার ব্যবস্থা রাখো।',
      ],
      tasksEn: [
        'Define `@keyframes floatY` moving between `translateY(0)` and `translateY(-6px)`.',
        'Apply `animation: floatY 2s ease-in-out infinite;` on `.badge`.',
        'Disable `.badge` animation inside `@media (prefers-reduced-motion: reduce)`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 24px; background: #0f172a; }
      /* @keyframes floatY লেখো */
      .badge {
        display: inline-block;
        padding: 8px 16px;
        border-radius: 999px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <span class="badge">নতুন আপডেট!</span>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 24px; background: #0f172a; }
      @keyframes floatY {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-6px); }
      }
      .badge {
        display: inline-block;
        padding: 8px 16px;
        border-radius: 999px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        animation: floatY 2s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .badge { animation: none; }
      }
    </style>
  </head>
  <body>
    <span class="badge">নতুন আপডেট!</span>
  </body>
</html>`,
      hintBn: '`0%, 100%` একসাথে লিখলে শুরু ও শেষের পজিশন হুবহু মিলে যায়, ফলে লুপের কোনো ঝাঁকুনি থাকে না।',
      hintEn: 'Grouping `0%, 100%` guarantees the loop returns smoothly to its exact starting coordinate.',
    },
  },

  variables: {
    shortTitleBn: 'ভ্যারিয়েবল (Variables)',
    shortTitleEn: 'Variables',
    exercise: {
      promptBn:
        '`:root`-এ `--brand` ভ্যারিয়েবল তৈরি হলেও `.btn` ও `.card`-এ হার্ডকোড করা রঙ রয়ে গেছে! `--brand: #22c55e;` ব্যবহার করো `var(--brand)` দিয়ে, আর `.alt`-এ `--brand: #38bdf8;` ওভাররাইড করো।',
      promptEn:
        'Connect `.card` border and `.btn` background to `--brand` via `var(--brand)`, and locally override `--brand: #38bdf8;` inside `.alt`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      :root {
        --brand: #22c55e;
      }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card {
        padding: 12px;
        margin-bottom: 10px;
        background: #1e293b;
        border-radius: 10px;
        border: 2px solid #475569; /* var(--brand) বসাও */
      }
      .btn {
        padding: 6px 12px;
        border: none;
        border-radius: 6px;
        background: #475569; /* var(--brand) বসাও */
        color: #052e16;
        font-weight: bold;
      }
      .alt {
        /* --brand: #38bdf8; ওভাররাইড করো */
      }
    </style>
  </head>
  <body>
    <div class="card"><button class="btn" type="button">ডিফল্ট থিম</button></div>
    <div class="card alt"><button class="btn" type="button">বিকল্প থিম</button></div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      :root {
        --brand: #22c55e;
      }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card {
        padding: 12px;
        margin-bottom: 10px;
        background: #1e293b;
        border-radius: 10px;
        border: 2px solid var(--brand);
      }
      .btn {
        padding: 6px 12px;
        border: none;
        border-radius: 6px;
        background: var(--brand);
        color: #052e16;
        font-weight: bold;
      }
      .alt {
        --brand: #38bdf8;
      }
    </style>
  </head>
  <body>
    <div class="card"><button class="btn" type="button">ডিফল্ট থিম</button></div>
    <div class="card alt"><button class="btn" type="button">বিকল্প থিম</button></div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোন写法টি CSS ভ্যারিয়েবল হিসেবে ভুল সিনট্যাক্স?',
          questionEn: 'Which line contains INVALID CSS custom property syntax?',
          explanationBn: 'ভ্যারিয়েবল অবশ্যই `--` দিয়ে শুরু হতে হবে এবং `var()`-এর সাথে সরাসরি `px` জোড়া লাগানো যায় না।',
          explanationEn: 'Custom properties must begin with `--`, and units cannot be concatenated right after `var()`.',
          options: [
            { textBn: '`padding: var(--gap)px;`', textEn: '`padding: var(--gap)px;`', isCorrect: true },
            { textBn: '`padding: var(--gap, 12px);`', textEn: '`padding: var(--gap, 12px);`', isCorrect: false },
            { textBn: '`:root { --gap: 12px; }`', textEn: '`:root { --gap: 12px; }`', isCorrect: false },
            { textBn: '`.card { --gap: 16px; }`', textEn: '`.card { --gap: 16px; }`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মিনি থিম-টোকেন সিস্টেম বানাও যেখানে `:root`-এ `--bg`, `--card`, `--accent`, `--radius` থাকবে এবং `.light-card` সাব-সেকশনে শুধু ভ্যারিয়েবল ওভাররাইড করেই পুরো সাদা থিম কার্ড ফুটে উঠবে!',
      briefEn:
        'Create a miniature theme-token stylesheet using `:root` variables (`--card`, `--ink`, `--accent`) and flip a single `.light-card` into light mode via scoped variable overrides.',
      tasksBn: [
        '`:root`-এ `--card: #1e293b; --ink: #f8fafc; --accent: #22c55e;` ডিক্লেয়ার করো।',
        '`.theme-box` শুধু `var(--...)` ব্যবহার করে স্টাইল পাবে।',
        '`.light-card`-এ ভ্যারিয়েবল বদলে সাদা ব্যাকগ্রাউন্ড ও কালচে লেখা দেখাও।',
      ],
      tasksEn: [
        'Declare `--card`, `--ink`, and `--accent` inside `:root`.',
        'Style `.theme-box` strictly with `var(...)` tokens.',
        'Override those variables inside `.light-card` for instant light-card styling.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      /* :root ভ্যারিয়েবল লেখো */
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .theme-box {
        padding: 14px;
        border-radius: 10px;
        margin-bottom: 10px;
        /* var(--...) বসাও */
      }
      /* .light-card ওভাররাইড লেখো */
    </style>
  </head>
  <body>
    <div class="theme-box">ডার্ক থিম বক্স</div>
    <div class="theme-box light-card">লাইট থিম বক্স (ভ্যারিয়েবল ওভাররাইড)</div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      :root {
        --card: #1e293b;
        --ink: #f8fafc;
        --accent: #22c55e;
      }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; }
      .theme-box {
        padding: 14px;
        border-radius: 10px;
        margin-bottom: 10px;
        background: var(--card);
        color: var(--ink);
        border: 2px solid var(--accent);
        font-weight: bold;
      }
      .light-card {
        --card: #f8fafc;
        --ink: #0f172a;
        --accent: #16a34a;
      }
    </style>
  </head>
  <body>
    <div class="theme-box">ডার্ক থিম বক্স</div>
    <div class="theme-box light-card">লাইট থিম বক্স (ভ্যারিয়েবল ওভাররাইড)</div>
  </body>
</html>`,
      hintBn: '`.light-card` ক্লাসে আলাদা করে `background:` বা `color:` না লিখেও কেবল `--card` ও `--ink` বদলালেই ডিজাইন আপডেট হয়।',
      hintEn: 'Because `.theme-box` already reads `var(--card)` and `var(--ink)`, redefining those variables on `.light-card` flips every color automatically.',
    },
  },

  'box-sizing': {
    shortTitleBn: 'বক্স সাইজিং (Box Sizing)',
    shortTitleEn: 'Box Sizing',
    exercise: {
      promptBn:
        'পাশাপাশি ৫০% + ৫০% দুইটি `.col` কলাম নেওয়ার পরও ডান পাশের কলাম নিচে ভেঙে নেমে এসেছে কারণ ভেতরে `padding` ও `border` রয়েছে! `* { box-sizing: border-box; }` যোগ করে দুটোকে এক লাইনে ফিরিয়ে আনো।',
      promptEn:
        'Two `width: 50%` columns wrapped onto separate lines because of padding and borders! Add `box-sizing: border-box;` so both sit flush side-by-side.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      /* এখানে * { box-sizing: border-box; } যোগ করো */
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flow-root; border: 1px dashed #475569; padding: 6px; }
      .col {
        float: left;
        width: 50%;
        padding: 12px;
        border: 2px solid #22c55e;
        background: #1e293b;
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="col">বাম কলাম (50%)</div>
      <div class="col">ডান কলাম (50%)</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flow-root; border: 1px dashed #475569; padding: 6px; }
      .col {
        float: left;
        width: 50%;
        padding: 12px;
        border: 2px solid #22c55e;
        background: #1e293b;
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="col">বাম কলাম (50%)</div>
      <div class="col">ডান কলাম (50%)</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ডিফল্ট `content-box` থাকলে `width: 200px; padding: 15px; border: 5px solid;` দেওয়া বক্সের মোট চওড়া কত হবে?',
          questionEn: 'Under default `box-sizing: content-box`, what is the total rendered width of `width: 200px; padding: 15px; border: 5px solid;`?',
          explanationBn: '২০০ + (১৫×২) + (৫×২) = ২৪০ পিক্সেল! অর্থাৎ বাম-ডান উভয় দিকের প্যাডিং ও বর্ডার যুক্ত হয়।',
          explanationEn: '200 + 15 + 15 + 5 + 5 = `240px` because left and right padding plus borders add outside `width`.',
          options: [
            { textBn: '240px', textEn: '240px', isCorrect: true },
            { textBn: '200px', textEn: '200px', isCorrect: false },
            { textBn: '220px', textEn: '220px', isCorrect: false },
            { textBn: '160px', textEn: '160px', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ফর্ম ও ২-কলাম প্রোফাইল সামারি তৈরি করো যেখানে সার্বজনীন `border-box` রিসেট থাকবে, ইনপুট ও টেক্সট-এরিয়া `width: 100%; padding: 10px;` থাকা সত্ত্বেও নিখুঁত সমান প্রস্থে বসবে।',
      briefEn:
        'Build a padded two-card header above a `width: 100%` form input using the global `*, *::before, *::after { box-sizing: border-box; }` reset so every box stays flush.',
      tasksBn: [
        'সবার ওপরে `*, *::before, *::after { box-sizing: border-box; }` বসাও।',
        '`.split > div`-এ `width: 50%; padding: 12px; border: 2px solid;` দাও।',
        '`.full-input`-এ `width: 100%; padding: 10px; border: 2px solid;` দিয়ে মিলিয়ে দেখো।',
      ],
      tasksEn: [
        'Declare the global `*, *::before, *::after { box-sizing: border-box; }` reset.',
        'Place two `width: 50%` cards side-by-side inside `.split`.',
        'Add a `width: 100%` padded `.full-input` right underneath with exact flush edges.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      /* গ্লোবাল box-sizing রিসেট লেখো */
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .split { display: flex; margin-bottom: 10px; }
      .split > div {
        width: 50%;
        padding: 12px;
        border: 2px solid #38bdf8;
        background: #1e293b;
      }
      .full-input {
        width: 100%;
        padding: 10px;
        border: 2px solid #22c55e;
        background: #1e293b;
        color: #f8fafc;
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <div class="split">
      <div>বাম ৫০%</div>
      <div>ডান ৫০%</div>
    </div>
    <input class="full-input" type="text" placeholder="একদম সমান প্রান্তে ফিট!">
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .split { display: flex; margin-bottom: 10px; }
      .split > div {
        width: 50%;
        padding: 12px;
        border: 2px solid #38bdf8;
        background: #1e293b;
      }
      .full-input {
        width: 100%;
        padding: 10px;
        border: 2px solid #22c55e;
        background: #1e293b;
        color: #f8fafc;
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <div class="split">
      <div>বাম ৫০%</div>
      <div>ডান ৫০%</div>
    </div>
    <input class="full-input" type="text" placeholder="একদম সমান প্রান্তে ফিট!">
  </body>
</html>`,
      hintBn: '`.split` এর দুই পাশের প্রান্ত এবং নিচের `.full-input` এর প্রান্ত এখন হুবহু এক দাগ বরাবর মিলবে।',
      hintEn: 'Watch the left and right edges of `.split` and `.full-input` line up to the exact pixel.',
    },
  },

  'media-queries': {
    shortTitleBn: 'মিডিয়া কুয়েরি (Media Queries)',
    shortTitleEn: 'Media Queries',
    exercise: {
      promptBn:
        '`.cards` এখনো সব স্ক্রিনেই ১ কলামে পড়ে থাকে! `@media (min-width: 400px)` কুয়েরি যোগ করে স্ক্রিন ৪০০px বা তার চওড়া হলে গ্রিডকে ২ কলামে (`grid-template-columns: 1fr 1fr;`) রূপ দাও।',
      promptEn:
        '`.cards` stays stuck in one column even on wide panes! Add `@media (min-width: 400px)` so it switches to `grid-template-columns: 1fr 1fr;` when width reaches 400px.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .cards {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px;
      }
      .card {
        padding: 14px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
      }
      /* এখানে @media (min-width: 400px) যোগ করো */
    </style>
  </head>
  <body>
    <div class="cards">
      <div class="card">বক্স ১</div>
      <div class="card">বক্স ২</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .cards {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px;
      }
      .card {
        padding: 14px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
      }
      @media (min-width: 400px) {
        .cards {
          grid-template-columns: 1fr 1fr;
        }
        .card {
          border-color: #22c55e;
        }
      }
    </style>
  </head>
  <body>
    <div class="cards">
      <div class="card">বক্স ১</div>
      <div class="card">বক্স ২</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'মোবাইল-ফার্স্ট স্টাইলশীটে `@media (min-width: 1024px)` ও `@media (min-width: 640px)`—কোনটি আগে লেখা উচিত?',
          questionEn: 'In a mobile-first stylesheet, in what order should `@media (min-width: 640px)` and `@media (min-width: 1024px)` appear?',
          explanationBn: 'ছোট থেকে বড় ক্রমে (আগে `640px`, তারপর `1024px`) লিখতে হয় যেন বড় স্ক্রিনের নিয়ম ছোটটিকে সঠিকভাবে ওভাররাইড করে।',
          explanationEn: 'List `min-width` breakpoints ascending (`640px` before `1024px`) so larger desktop overrides win by cascade order.',
          options: [
            { textBn: 'আগে `640px`, পরে `1024px` (ছোট থেকে বড় ক্রমে)', textEn: 'Smallest first: `640px` then `1024px`', isCorrect: true },
            { textBn: 'আগে `1024px`, পরে `640px` (বড় থেকে ছোট)', textEn: 'Largest first: `1024px` then `640px`', isCorrect: false },
            { textBn: 'যেকোনো ক্রমে লিখলেই একই ফল দেয়', textEn: 'Order never changes cascade priority', isCorrect: false },
            { textBn: 'একাধিক `@media` একই ফাইলে লেখা যায় না', textEn: 'Multiple `@media` blocks are invalid', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি রেসপনসিভ ন্যাভবার হেডার তৈরি করো যা সরু মোবাইলে ওপর-নিচ স্ট্যাক থাকবে (`flex-direction: column`), আর `@media (min-width: 440px)`-এ পৌঁছে এক সারিতে (`flex-direction: row; justify-content: space-between;`) সাজবে।',
      briefEn:
        'Build a mobile-first navbar that stacks vertically on tight phones (`flex-direction: column`) and flips horizontal (`row` + `space-between`) at `min-width: 440px`.',
      tasksBn: [
        'HTML `<head>`-এ `<meta name="viewport" content="width=device-width, initial-scale=1.0">` রাখো।',
        'বেস `.header`-এ `display: flex; flex-direction: column; gap: 8px;` দাও।',
        '`@media (min-width: 440px)`-এ `.header`-কে `flex-direction: row; justify-content: space-between; align-items: center;` করো।',
      ],
      tasksEn: [
        'Include `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.',
        'Default `.header` to `display: flex; flex-direction: column; gap: 8px;`.',
        'Switch `.header` to `flex-direction: row; justify-content: space-between; align-items: center;` inside `@media (min-width: 440px)`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .header {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        background: #1e293b;
        border-radius: 10px;
      }
      .links { display: flex; gap: 10px; }
      .links a { color: #cbd5e1; text-decoration: none; }
      /* এখানে @media (min-width: 440px) লেখো */
    </style>
  </head>
  <body>
    <header class="header">
      <strong style="color:#4ade80;">DevSchool</strong>
      <nav class="links">
        <a href="#h">হোম</a>
        <a href="#c">CSS</a>
        <a href="#q">কুইজ</a>
      </nav>
    </header>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .header {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
      }
      .links { display: flex; gap: 12px; }
      .links a { color: #cbd5e1; text-decoration: none; font-size: 14px; }
      @media (min-width: 440px) {
        .header {
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          border-color: #22c55e;
        }
      }
    </style>
  </head>
  <body>
    <header class="header">
      <strong style="color:#4ade80;">DevSchool</strong>
      <nav class="links">
        <a href="#h">হোম</a>
        <a href="#c">CSS</a>
        <a href="#q">কুইজ</a>
      </nav>
    </header>
  </body>
</html>`,
      hintBn: 'যদি প্যানে চওড়া করে দেখতে চাও তবে `440px`-এর জায়গায় সাময়িকভাবে `250px` দিয়ে প্রিভিউর পরিবর্তন পরীক্ষা করতে পারো।',
      hintEn: 'To preview the mobile vs horizontal breakpoint inside a narrow pane, try testing with `250px` then switch back to `440px`.',
    },
  },

  flexbox: {
    shortTitleBn: 'ফ্লেক্সবক্স (Flexbox)',
    shortTitleEn: 'Flexbox',
    exercise: {
      promptBn:
        '`.nav-bar`-এর লোগো ও বাটনগুলো ওপর-নিচে বসে আছে এবং `.cards` কার্ডগুলো সরু স্ক্রিনে চ্যাপ্টা হয়ে যাচ্ছে! `.nav-bar`-এ `display: flex; justify-content: space-between; align-items: center;` এবং `.cards`-এ `display: flex; flex-wrap: wrap; gap: 10px;` যোগ করো।',
      promptEn:
        'Lay out `.nav-bar` with `display: flex; justify-content: space-between; align-items: center;` and give `.cards` `display: flex; flex-wrap: wrap; gap: 10px;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .nav-bar {
        /* এখানে flex + space-between + align-items দাও */
        padding: 10px 14px;
        background: #1e293b;
        border-radius: 10px;
        margin-bottom: 12px;
      }
      .cards {
        /* এখানে flex + flex-wrap + gap দাও */
      }
      .card {
        flex: 1 1 110px;
        padding: 12px;
        border-radius: 8px;
        background: #1e293b;
        border: 1px solid #22c55e;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="nav-bar">
      <strong>DevSchool</strong>
      <span>হোম · কোর্স</span>
    </div>
    <div class="cards">
      <div class="card">HTML</div>
      <div class="card">CSS</div>
      <div class="card">JS</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .nav-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 14px;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        margin-bottom: 12px;
      }
      .cards {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .card {
        flex: 1 1 110px;
        padding: 12px;
        border-radius: 8px;
        background: #1e293b;
        border: 1px solid #22c55e;
        text-align: center;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="nav-bar">
      <strong>DevSchool</strong>
      <span>হোম · কোর্স</span>
    </div>
    <div class="cards">
      <div class="card">HTML</div>
      <div class="card">CSS</div>
      <div class="card">JS</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'ডিফল্ট `flex-direction: row;` থাকা অবস্থায় উলম্ব (ওপর-নিচ) অক্ষে আইটেমগুলোকে মাঝখানে আনতে কোন প্রোপার্টি ব্যবহার হয়?',
          questionEn: 'When `flex-direction` is `row`, which property centers flex items vertically along the cross axis?',
          explanationBn: '`row` অবস্থায় `justify-content` আনুভূমিক (X) ও `align-items` উলম্ব (Y) অক্ষ নিয়ন্ত্রণ করে।',
          explanationEn: 'In a horizontal row, `align-items: center;` aligns items vertically along the cross axis.',
          options: [
            { textBn: 'align-items: center;', textEn: 'align-items: center;', isCorrect: true },
            { textBn: 'justify-content: center;', textEn: 'justify-content: center;', isCorrect: false },
            { textBn: 'flex-wrap: center;', textEn: 'flex-wrap: center;', isCorrect: false },
            { textBn: 'text-align: middle;', textEn: 'text-align: middle;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি প্রোডাক্ট বা কোর্স কার্ড বানাও যেখানে `display: flex; flex-direction: column;` ও নির্দিষ্ট `height: 180px;` থাকবে এবং `margin-top: auto;` ব্যবহার করে অ্যাকশন বাটনটিকে সবসময় কার্ডের নিচের প্রান্তে আটকে রাখবে!',
      briefEn:
        'Create two equal-height flex cards (`flex-direction: column;`) where `margin-top: auto;` pins each action button flush to the bottom edge regardless of text length.',
      tasksBn: [
        '`.row`-তে `display: flex; gap: 10px;` দাও।',
        '`.course-card`-এ `flex: 1; display: flex; flex-direction: column; min-height: 150px;` সেট করো।',
        '`.btn`-এ `margin-top: auto;` যোগ করে নিচে আটকে দাও।',
      ],
      tasksEn: [
        'Lay out `.row` with `display: flex; gap: 10px;`.',
        'Make `.course-card` a column flex container (`flex: 1; display: flex; flex-direction: column;`).',
        'Push `.btn` cleanly to the bottom edge with `margin-top: auto;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; gap: 10px; }
      .course-card {
        flex: 1;
        /* flex-direction: column দাও */
        padding: 12px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
      }
      .btn {
        /* margin-top: auto দিয়ে নিচে পাঠাও */
        padding: 7px 12px;
        border: none;
        border-radius: 6px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="course-card">
        <strong>HTML5</strong>
        <p style="font-size:13px;color:#cbd5e1;">ছোট বিবরণ।</p>
        <button class="btn" type="button">শুরু করো</button>
      </div>
      <div class="course-card">
        <strong>CSS3</strong>
        <p style="font-size:13px;color:#cbd5e1;">অনেক লম্বা বিবরণ যাতে দুই কার্ডের উচ্চতা অসমান হয় এবং বাটন পিনিং পরীক্ষা করা যায়।</p>
        <button class="btn" type="button">শুরু করো</button>
      </div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .row { display: flex; gap: 10px; }
      .course-card {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 12px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
      }
      .btn {
        margin-top: auto;
        padding: 7px 12px;
        border: none;
        border-radius: 6px;
        background: #22c55e;
        color: #052e16;
        font-weight: bold;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="row">
      <div class="course-card">
        <strong>HTML5</strong>
        <p style="font-size:13px;color:#cbd5e1;">ছোট বিবরণ।</p>
        <button class="btn" type="button">শুরু করো</button>
      </div>
      <div class="course-card">
        <strong>CSS3</strong>
        <p style="font-size:13px;color:#cbd5e1;">অনেক লম্বা বিবরণ যাতে দুই কার্ডের উচ্চতা অসমান হয় এবং বাটন পিনিং পরীক্ষা করা যায়।</p>
        <button class="btn" type="button">শুরু করো</button>
      </div>
    </div>
  </body>
</html>`,
      hintBn: 'কলাম ফ্লেক্স কার্ডে `margin-top: auto;` হলো সবচেয়ে পরিচ্ছন্ন কৌশল—দুটি বাটনই একদম একই সরলরেখায় নিচে থাকবে।',
      hintEn: '`margin-top: auto;` absorbs leftover vertical space inside column flex cards, locking buttons onto one baseline.',
    },
  },

  'responsive-intro': {
    shortTitleBn: 'রেসপনসিভ ইমেজ (RWD)',
    shortTitleEn: 'RWD Images',
    exercise: {
      promptBn:
        'নিচের কার্ডের ব্যানার ছবিটি চ্যাপ্টা হয়ে যাচ্ছে এবং অনুপাত হারাচ্ছে! `.cover`-এ `width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block;` যোগ করে ঠিক করো।',
      promptEn:
        'Fix the distorted card cover image by setting `width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { max-width: 300px; background: #1e293b; border-radius: 10px; overflow: hidden; border: 1px solid #334155; }
      .cover {
        width: 100%;
        height: 220px; /* এটি বদলে aspect-ratio: 16 / 9 ও object-fit: cover দাও */
      }
      .caption { padding: 10px 12px; font-weight: bold; }
    </style>
  </head>
  <body>
    <div class="card">
      <img
        class="cover"
        alt="রেসপনসিভ ব্যানার"
        src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23065f46'/%3E%3Ccircle cx='400' cy='225' r='110' fill='%2322c55e'/%3E%3C/svg%3E"
      >
      <div class="caption">নিখুঁত বৃত্ত ও ১৬:৯ ফ্রেম!</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .card { max-width: 300px; background: #1e293b; border-radius: 10px; overflow: hidden; border: 1px solid #334155; }
      .cover {
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        display: block;
      }
      .caption { padding: 10px 12px; font-weight: bold; }
    </style>
  </head>
  <body>
    <div class="card">
      <img
        class="cover"
        alt="রেসপনসিভ ব্যানার"
        src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%23065f46'/%3E%3Ccircle cx='400' cy='225' r='110' fill='%2322c55e'/%3E%3C/svg%3E"
      >
      <div class="caption">নিখুঁত বৃত্ত ও ১৬:৯ ফ্রেম!</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো লোগো বা প্রোডাক্টের পুরো অংশ কেটে না ফেলে ফ্রেমের ভেতর সম্পূর্ণ দেখা রাখতে `object-fit`-এর কোন মানটি ব্যবহার করবে?',
          questionEn: 'Which `object-fit` value scales a logo completely inside its container without cropping any edges?',
          explanationBn: '`object-fit: contain;` পুরো ছবিটি অনুপাত ঠিক রেখে বক্সের ভেতরে দেখায়—কোনো প্রান্ত কেটে ফেলে না।',
          explanationEn: '`object-fit: contain;` keeps the entire image visible inside the frame while preserving aspect ratio.',
          options: [
            { textBn: 'object-fit: contain;', textEn: 'object-fit: contain;', isCorrect: true },
            { textBn: 'object-fit: cover;', textEn: 'object-fit: cover;', isCorrect: false },
            { textBn: 'object-fit: fill;', textEn: 'object-fit: fill;', isCorrect: false },
            { textBn: 'object-fit: crop;', textEn: 'object-fit: crop;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি ভিডিও ও আর্টিকেল থাম্বনেইল কার্ড বানাও যেখানে ছবিতে `aspect-ratio: 16 / 9; object-fit: cover;` থাকবে এবং কোণায় `position: absolute;` দিয়ে `"HD"` ব্যাজ বসানো থাকবে।',
      briefEn:
        'Build a zero-CLS video thumbnail wrapper using `aspect-ratio: 16 / 9;`, `object-fit: cover;`, and a floating duration badge pinned bottom-right.',
      tasksBn: [
        '`.thumb-wrap`-এ `position: relative; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 10px;` দাও।',
        '`.thumb-wrap img`-এ `width: 100%; height: 100%; object-fit: cover; display: block;` সেট করো।',
        '`.duration`-কে নিচের-ডান কোণায় (`bottom: 8px; right: 8px;`) বসাও।',
      ],
      tasksEn: [
        'Give `.thumb-wrap` `position: relative; aspect-ratio: 16 / 9; overflow: hidden;`.',
        'Fill `.thumb-wrap img` cleanly via `width: 100%; height: 100%; object-fit: cover;`.',
        'Pin `.duration` at `bottom: 8px; right: 8px;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .thumb-wrap {
        max-width: 320px;
        /* position, aspect-ratio, border-radius ও overflow যোগ করো */
      }
      .thumb-wrap img {
        /* width, height, object-fit, display দাও */
      }
      .duration {
        /* position: absolute দিয়ে কোণায় বসাও */
        background: rgba(0, 0, 0, 0.78);
        color: #f8fafc;
        padding: 3px 7px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="thumb-wrap">
      <img
        alt="টিউটোরিয়াল থাম্বনেইল"
        src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%230c4a6e'/%3E%3Ctext x='50%25' y='52%25' text-anchor='middle' fill='%23e0f2fe' font-family='sans-serif' font-size='34' font-weight='bold'%3ECSS RWD Video%3C/text%3E%3C/svg%3E"
      >
      <span class="duration">08:24</span>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .thumb-wrap {
        position: relative;
        max-width: 320px;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        border-radius: 10px;
        border: 1px solid #334155;
      }
      .thumb-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .duration {
        position: absolute;
        bottom: 8px;
        right: 8px;
        background: rgba(0, 0, 0, 0.78);
        color: #f8fafc;
        padding: 3px 7px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="thumb-wrap">
      <img
        alt="টিউটোরিয়াল থাম্বনেইল"
        src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%230c4a6e'/%3E%3Ctext x='50%25' y='52%25' text-anchor='middle' fill='%23e0f2fe' font-family='sans-serif' font-size='34' font-weight='bold'%3ECSS RWD Video%3C/text%3E%3C/svg%3E"
      >
      <span class="duration">08:24</span>
    </div>
  </body>
</html>`,
      hintBn: '`.thumb-wrap`-এ `display: block;` ও `aspect-ratio` দিলে ছবি না আসলেও ফ্রেম ভেঙে চুপসে যাবে না।',
      hintEn: 'Putting `aspect-ratio: 16 / 9;` on `.thumb-wrap` reserves the exact slot even while the image streams in.',
    },
  },

  'grid-intro': {
    shortTitleBn: 'গ্রিড পরিচিতি (Grid Intro)',
    shortTitleEn: 'Grid Intro',
    exercise: {
      promptBn:
        '`.board` এর ৬টি আইটেম এখন এক কলামে নিচে নিচে পড়ে আছে! `display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;` দিয়ে নিখুঁত ৩×২ গ্রিড তৈরি করো।',
      promptEn:
        'Turn `.board` into a crisp 3-column grid using `display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .board {
        /* display: grid, repeat(3, 1fr) এবং gap যোগ করো */
      }
      .tile {
        padding: 14px;
        text-align: center;
        border-radius: 8px;
        background: #1e293b;
        border: 1px solid #38bdf8;
      }
    </style>
  </head>
  <body>
    <div class="board">
      <div class="tile">1</div><div class="tile">2</div><div class="tile">3</div>
      <div class="tile">4</div><div class="tile">5</div><div class="tile">6</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .board {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .tile {
        padding: 14px;
        text-align: center;
        border-radius: 8px;
        background: #1e293b;
        border: 1px solid #38bdf8;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="board">
      <div class="tile">1</div><div class="tile">2</div><div class="tile">3</div>
      <div class="tile">4</div><div class="tile">5</div><div class="tile">6</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'CSS Grid-এ `1fr 1fr 1fr` লেখার পরিষ্কার শর্টহ্যান্ড কোনটি?',
          questionEn: 'Which shorthand produces the exact same tracks as `grid-template-columns: 1fr 1fr 1fr;`?',
          explanationBn: '`repeat(3, 1fr)` দিয়ে ৩টি সমান প্রস্থের কলাম সংক্ষেপে লেখা যায়।',
          explanationEn: '`repeat(3, 1fr)` creates three equal fractional columns cleanly.',
          options: [
            { textBn: 'repeat(3, 1fr)', textEn: 'repeat(3, 1fr)', isCorrect: true },
            { textBn: 'grid(3, 1fr)', textEn: 'grid(3, 1fr)', isCorrect: false },
            { textBn: '3 * 1fr', textEn: '3 * 1fr', isCorrect: false },
            { textBn: 'minmax(3, 1fr)', textEn: 'minmax(3, 1fr)', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি সাধারণ ২-কলাম সাইডবার লেআউট বানাও যেখানে বাম সাইডবার স্থির `130px` এবং ডান পাশের মূল কনটেন্ট বাকি সব ফাঁকা জায়গা (`1fr`) দখল করবে।',
      briefEn:
        'Build a classic sidebar-plus-content shell using `grid-template-columns: 130px 1fr; gap: 12px;`.',
      tasksBn: [
        '`.shell`-এ `display: grid; grid-template-columns: 130px 1fr; gap: 12px;` দাও।',
        '`.sidebar` ও `.main`-এ আলাদা ব্যাকগ্রাউন্ড ও প্যাডিং দাও।',
      ],
      tasksEn: [
        'Set `display: grid; grid-template-columns: 130px 1fr; gap: 12px;` on `.shell`.',
        'Style `.sidebar` and `.main` cleanly with distinct surface colors.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .shell {
        /* 130px 1fr গ্রিড লেখো */
      }
      .sidebar, .main { padding: 14px; border-radius: 10px; }
      .sidebar { background: #1e293b; border: 1px solid #22c55e; }
      .main { background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div class="shell">
      <aside class="sidebar">মেনু (130px)</aside>
      <main class="main">মূল কনটেন্ট (1fr — বাকি সব জায়গা নেয়)</main>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .shell {
        display: grid;
        grid-template-columns: 130px 1fr;
        gap: 12px;
      }
      .sidebar, .main { padding: 14px; border-radius: 10px; }
      .sidebar { background: #065f46; border: 1px solid #22c55e; font-weight: bold; }
      .main { background: #1e293b; border: 1px solid #334155; }
    </style>
  </head>
  <body>
    <div class="shell">
      <aside class="sidebar">মেনু (130px)</aside>
      <main class="main">মূল কনটেন্ট (1fr — বাকি সব জায়গা নেয়)</main>
    </div>
  </body>
</html>`,
      hintBn: '`1fr` সবসময় স্থির `130px` ও `gap: 12px` বাদ দেওয়ার পর যে ফাঁকা প্রস্থ বেঁচে থাকে, তা নিজে নিয়ে নেয়।',
      hintEn: '`1fr` automatically consumes whatever horizontal space remains after subtracting `130px` and the `12px` gap.',
    },
  },

  'grid-container': {
    shortTitleBn: 'গ্রিড কন্টেইনার (Grid Container)',
    shortTitleEn: 'Grid Container',
    exercise: {
      promptBn:
        'কোনো `@media` কুয়েরি ছাড়াই `.gallery`-কে অটো-রেসপনসিভ করতে `grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));` এবং `gap: 12px 10px;` যোগ করো!',
      promptEn:
        'Make `.gallery` auto-responsive without media queries using `grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));` and `gap: 12px 10px;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .gallery {
        display: grid;
        /* এখানে repeat(auto-fit, minmax(120px, 1fr)) ও gap দাও */
      }
      .item {
        padding: 16px 8px;
        text-align: center;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #22c55e;
      }
    </style>
  </head>
  <body>
    <div class="gallery">
      <div class="item">ছবি ১</div>
      <div class="item">ছবি ২</div>
      <div class="item">ছবি ৩</div>
      <div class="item">ছবি ৪</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .gallery {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 12px 10px;
      }
      .item {
        padding: 16px 8px;
        text-align: center;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #22c55e;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="gallery">
      <div class="item">ছবি ১</div>
      <div class="item">ছবি ২</div>
      <div class="item">ছবি ৩</div>
      <div class="item">ছবি ৪</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: '`place-items: center;` শর্টহ্যান্ডটি CSS Grid কন্টেইনারে কোন দুটি প্রোপার্টির সম্মিলিত রূপ?',
          questionEn: 'Which two properties does `place-items: center;` combine inside a CSS Grid container?',
          explanationBn: '`place-items` হলো `align-items` ও `justify-items`-এর সংক্ষিপ্ত রূপ—এক লাইনেই গ্রিড সেলের মাঝখানে বসায়।',
          explanationEn: '`place-items` is shorthand for `align-items` followed by `justify-items`.',
          options: [
            { textBn: '`align-items` এবং `justify-items`', textEn: '`align-items` and `justify-items`', isCorrect: true },
            { textBn: '`margin` এবং `padding`', textEn: '`margin` and `padding`', isCorrect: false },
            { textBn: '`grid-row` এবং `grid-column`', textEn: '`grid-row` and `grid-column`', isCorrect: false },
            { textBn: '`display` এবং `flex-wrap`', textEn: '`display` and `flex-wrap`', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি মোবাইল-সেফ অটো-রেসপনসিভ কোর্স ক্যাটালগ গ্রিড বানাও যেখানে `minmax(min(180px, 100%), 1fr)` ব্যবহার করা হবে এবং প্রতি কার্ডের ভেতরের আইকন `place-items: center;` দিয়ে কেন্দ্রে থাকবে।',
      briefEn:
        'Create a mobile-safe responsive catalog grid using `repeat(auto-fit, minmax(min(180px, 100%), 1fr))` with centered badge boxes (`place-items: center;`).',
      tasksBn: [
        '`.catalog`-এ `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 12px;` দাও।',
        '`.icon-box`-এ `display: grid; place-items: center;` দিয়ে লেখা/আইকন ঠিক মাঝখানে রাখো।',
      ],
      tasksEn: [
        'Apply `repeat(auto-fit, minmax(min(180px, 100%), 1fr))` on `.catalog`.',
        'Center badge text inside `.icon-box` using `display: grid; place-items: center;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .catalog {
        /* অটো-ফিট গ্রিড লেখো */
      }
      .course {
        padding: 12px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .icon-box {
        width: 40px;
        height: 40px;
        border-radius: 8px;
        background: #065f46;
        /* place-items: center দাও */
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="catalog">
      <div class="course"><div class="icon-box">H5</div><strong>HTML5</strong></div>
      <div class="course"><div class="icon-box">C3</div><strong>CSS3</strong></div>
      <div class="course"><div class="icon-box">JS</div><strong>JavaScript</strong></div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .catalog {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
        gap: 12px;
      }
      .course {
        padding: 12px;
        border-radius: 10px;
        background: #1e293b;
        border: 1px solid #334155;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .icon-box {
        width: 40px;
        height: 40px;
        border-radius: 8px;
        background: #065f46;
        color: #4ade80;
        display: grid;
        place-items: center;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="catalog">
      <div class="course"><div class="icon-box">H5</div><strong>HTML5</strong></div>
      <div class="course"><div class="icon-box">C3</div><strong>CSS3</strong></div>
      <div class="course"><div class="icon-box">JS</div><strong>JavaScript</strong></div>
    </div>
  </body>
</html>`,
      hintBn: '`display: grid; place-items: center;` হলো দুই অক্ষে সেন্টার করার সবচেয়ে ছোট ২-লাইনের CSS ট্রিক!',
      hintEn: '`display: grid; place-items: center;` is the shortest two-line centering trick in modern CSS.',
    },
  },

  'grid-item': {
    shortTitleBn: 'গ্রিড আইটেম (Grid Item)',
    shortTitleEn: 'Grid Item',
    exercise: {
      promptBn:
        '৩-কলামের গ্রিডে `.header` বক্সটিকে পুরো সারি জুড়ে (`grid-column: 1 / -1;`) ছড়িয়ে দাও এবং `.featured` কার্ডটিকে ২ কলাম চওড়া (`grid-column: span 2;`) করো!',
      promptEn:
        'Span `.header` edge-to-edge with `grid-column: 1 / -1;` and expand `.featured` across 2 columns using `grid-column: span 2;`.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bento {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .box { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
      .header {
        /* grid-column: 1 / -1; দাও */
        background: #065f46;
        text-align: center;
        font-weight: bold;
      }
      .featured {
        /* grid-column: span 2; দাও */
        background: #0c4a6e;
      }
    </style>
  </head>
  <body>
    <div class="bento">
      <div class="box header">পূর্ণ প্রস্থ হেডার</div>
      <div class="box featured">ফিচার্ড কার্ড (2 কলাম)</div>
      <div class="box">সাইড কার্ড</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bento {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .box { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; }
      .header {
        grid-column: 1 / -1;
        background: #065f46;
        border-color: #22c55e;
        text-align: center;
        font-weight: bold;
      }
      .featured {
        grid-column: span 2;
        background: #0c4a6e;
        border-color: #38bdf8;
      }
    </style>
  </head>
  <body>
    <div class="bento">
      <div class="box header">পূর্ণ প্রস্থ হেডার</div>
      <div class="box featured">ফিচার্ড কার্ড (2 কলাম)</div>
      <div class="box">সাইড কার্ড</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'একটি গ্রিড আইটেমকে ওপর-নিচে পাশাপাশি ২টি সারি জুড়ে লম্বা করতে কোন প্রোপার্টি লিখবে?',
          questionEn: 'Which property stretches a grid item vertically across 2 adjacent rows?',
          explanationBn: '`grid-row: span 2;` দিলে আইটেমটি ২টি সারির উচ্চতা একত্রে দখল করে।',
          explanationEn: '`grid-row: span 2;` extends an item vertically across two row tracks.',
          options: [
            { textBn: 'grid-row: span 2;', textEn: 'grid-row: span 2;', isCorrect: true },
            { textBn: 'grid-column: span 2;', textEn: 'grid-column: span 2;', isCorrect: false },
            { textBn: 'rowspan: 2;', textEn: 'rowspan: 2;', isCorrect: false },
            { textBn: 'height: 2fr;', textEn: 'height: 2fr;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি আধুনিক বেন্টো ড্যাশবোর্ড স্ট্যাটাস কার্ড গ্রিড তৈরি করো যেখানে `repeat(3, 1fr)` গ্রিডের ওপর ১টি লম্বা `row-span-2` কার্ড, ১টি চওড়া `col-span-2` কার্ড ও নিচে একটি `1 / -1` স্ট্যাটাস বার থাকবে।',
      briefEn:
        'Assemble a 3-column bento dashboard featuring a `col-span-2` hero card, a `row-span-2` activity rail, and a `1 / -1` bottom summary bar.',
      tasksBn: [
        '`.wide`-এ `grid-column: span 2;` দাও।',
        '`.tall`-এ `grid-row: span 2;` দাও।',
        '`.summary`-তে `grid-column: 1 / -1;` সেট করো।',
      ],
      tasksEn: [
        'Span `.wide` across 2 columns (`grid-column: span 2;`).',
        'Span `.tall` across 2 rows (`grid-row: span 2;`).',
        'Run `.summary` full width with `grid-column: 1 / -1;`.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bento {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .tile { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-weight: bold; }
      /* .wide, .tall, .summary নিয়ম লেখো */
    </style>
  </head>
  <body>
    <div class="bento">
      <div class="tile wide">প্রগ্রেস গ্রাফ (2 col)</div>
      <div class="tile tall">দৈনিক স্ট্রিক (2 row)</div>
      <div class="tile">কুইজ: ৯৪%</div>
      <div class="tile">প্রজেক্ট: ৮/১০</div>
      <div class="tile summary">সারাংশ বার (1 / -1)</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .bento {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .tile { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-weight: bold; }
      .wide { grid-column: span 2; background: #065f46; border-color: #22c55e; }
      .tall { grid-row: span 2; background: #0c4a6e; border-color: #38bdf8; }
      .summary { grid-column: 1 / -1; text-align: center; background: #172033; }
    </style>
  </head>
  <body>
    <div class="bento">
      <div class="tile wide">প্রগ্রেস গ্রাফ (2 col)</div>
      <div class="tile tall">দৈনিক স্ট্রিক (2 row)</div>
      <div class="tile">কুইজ: ৯৪%</div>
      <div class="tile">প্রজেক্ট: ৮/১০</div>
      <div class="tile summary">সারাংশ বার (1 / -1)</div>
    </div>
  </body>
</html>`,
      hintBn: 'যদি কখনো ছোট কার্ডগুলোর মাঝে ফাঁকা ঘর থেকে যায় তবে প্যারেন্টে `grid-auto-flow: dense;` যোগ করে দেখতে পারো।',
      hintEn: 'If sparse spanned cards ever leave an empty gap, adding `grid-auto-flow: dense;` on `.bento` backfills it cleanly.',
    },
  },

  'grid-areas': {
    shortTitleBn: 'গ্রিড এরিয়া (Grid Areas)',
    shortTitleEn: 'Grid Areas',
    exercise: {
      promptBn:
        '`.app` কনটেইনারে ২-কলামের একটি `grid-template-areas` নকশা বানাও: প্রথম সারিতে `"top top"`, দ্বিতীয় সারিতে `"nav main"`, এবং তৃতীয় সারিতে `"foot foot"`। তারপর প্রতিটি অংশে সঠিক `grid-area` নাম বসিয়ে দাও।',
      promptEn:
        'Define a 2-column `grid-template-areas` map on `.app` (`"top top"`, `"nav main"`, `"foot foot"`) and assign each child its matching `grid-area` name.',
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .app {
        display: grid;
        grid-template-columns: 120px 1fr;
        gap: 10px;
        /* এখানে grid-template-areas যোগ করো */
      }
      .box { padding: 12px; border-radius: 8px; font-weight: bold; }
      .top  { /* grid-area: top; */ background: #065f46; border: 1px solid #22c55e; }
      .nav  { /* grid-area: nav; */ background: #1e293b; border: 1px solid #38bdf8; }
      .main { /* grid-area: main; */ background: #1e293b; border: 1px solid #334155; }
      .foot { /* grid-area: foot; */ background: #172033; border: 1px solid #334155; text-align: center; }
    </style>
  </head>
  <body>
    <div class="app">
      <div class="box top">হেডার (top)</div>
      <div class="box nav">মেনু (nav)</div>
      <div class="box main">কন্টেন্ট (main)</div>
      <div class="box foot">ফুটার (foot)</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .app {
        display: grid;
        grid-template-columns: 120px 1fr;
        gap: 10px;
        grid-template-areas:
          "top  top"
          "nav  main"
          "foot foot";
      }
      .box { padding: 12px; border-radius: 8px; font-weight: bold; }
      .top  { grid-area: top;  background: #065f46; border: 1px solid #22c55e; }
      .nav  { grid-area: nav;  background: #1e293b; border: 1px solid #38bdf8; }
      .main { grid-area: main; background: #1e293b; border: 1px solid #334155; min-height: 70px; }
      .foot { grid-area: foot; background: #172033; border: 1px solid #334155; text-align: center; }
    </style>
  </head>
  <body>
    <div class="app">
      <div class="box top">হেডার (top)</div>
      <div class="box nav">মেনু (nav)</div>
      <div class="box main">কন্টেন্ট (main)</div>
      <div class="box foot">ফুটার (foot)</div>
    </div>
  </body>
</html>`,
      quizzes: [
        {
          orderIndex: 1,
          questionBn: 'কোনো চাইল্ড এলিমেন্টকে `grid-template-areas`-এর `"sidebar"` নামের সাথে যুক্ত করতে কোন CSS লাইনটি লিখবে?',
          questionEn: 'Which CSS declaration places a child element inside the `"sidebar"` slot declared in `grid-template-areas`?',
          explanationBn: '`grid-area: sidebar;` দিলে এলিমেন্টটি কোনো কোটেশন ছাড়াই সরাসরি `"sidebar"` অঞ্চলে বসে যায়।',
          explanationEn: '`grid-area: sidebar;` (without quotes) maps the element directly onto the named `"sidebar"` region.',
          options: [
            { textBn: 'grid-area: sidebar;', textEn: 'grid-area: sidebar;', isCorrect: true },
            { textBn: 'grid-name: "sidebar";', textEn: 'grid-name: "sidebar";', isCorrect: false },
            { textBn: 'area-slot: sidebar;', textEn: 'area-slot: sidebar;', isCorrect: false },
            { textBn: 'grid-template: sidebar;', textEn: 'grid-template: sidebar;', isCorrect: false },
          ],
        },
      ],
    },
    challenge: {
      briefBn:
        'একটি খবরের কাগজ বা ব্লগ হোমপেজ বানাও যেখানে ৩টি কলাম (`repeat(3, 1fr)`) থাকবে, `header` পুরো উপরের সারি জুড়ে বসবে, বাম পাশে `hero` ২ কলাম আর ডানে `aside` ১ কলাম নেবে, এবং নিচে একটি ফাঁকা ঘর (`.`) রেখে `note` ও `footer` সাজানো থাকবে!',
      briefEn:
        'Sketch a 3-column magazine grid where `header` spans all 3 columns, `hero` takes 2 columns beside `aside`, and the bottom row uses a period (`.`) blank cell beside `note` and `footer`.',
      tasksBn: [
        '`.mag`-এ `display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;` সেট করো।',
        '`grid-template-areas`-এ `"header header header"`, `"hero hero aside"`, ও `". note footer"` লেখো।',
        'প্রতিটি চাইল্ডে তার নিজস্ব `grid-area` নাম বসাও।',
      ],
      tasksEn: [
        'Configure `.mag` with `display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;`.',
        'Add `grid-template-areas`: `"header header header"`, `"hero hero aside"`, and `". note footer"`.',
        'Assign matching `grid-area` names to all five child elements.',
      ],
      starterCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .mag {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        /* এখানে grid-template-areas লেখো */
      }
      .tile { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-weight: bold; }
      .header { /* grid-area: header; */ background: #065f46; border-color: #22c55e; }
      .hero   { /* grid-area: hero; */   min-height: 70px; }
      .aside  { /* grid-area: aside; */  background: #0c4a6e; border-color: #38bdf8; }
      .note   { /* grid-area: note; */ }
      .footer { /* grid-area: footer; */ text-align: right; }
    </style>
  </head>
  <body>
    <div class="mag">
      <div class="tile header">আজকের শিরোনাম (header)</div>
      <div class="tile hero">মূল প্রতিবেদন (hero — ২ কলাম)</div>
      <div class="tile aside">সর্বাধিক পঠিত (aside)</div>
      <div class="tile note">নোট (note)</div>
      <div class="tile footer">ফুটার (footer)</div>
    </div>
  </body>
</html>`,
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; padding: 14px; background: #0f172a; color: #f8fafc; }
      .mag {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        grid-template-areas:
          "header header header"
          "hero   hero   aside"
          ".      note   footer";
      }
      .tile { padding: 14px; border-radius: 10px; background: #1e293b; border: 1px solid #334155; font-weight: bold; }
      .header { grid-area: header; background: #065f46; border-color: #22c55e; }
      .hero   { grid-area: hero;   min-height: 70px; }
      .aside  { grid-area: aside;  background: #0c4a6e; border-color: #38bdf8; }
      .note   { grid-area: note; }
      .footer { grid-area: footer; text-align: right; }
    </style>
  </head>
  <body>
    <div class="mag">
      <div class="tile header">আজকের শিরোনাম (header)</div>
      <div class="tile hero">মূল প্রতিবেদন (hero — ২ কলাম)</div>
      <div class="tile aside">সর্বাধিক পঠিত (aside)</div>
      <div class="tile note">নোট (note)</div>
      <div class="tile footer">ফুটার (footer)</div>
    </div>
  </body>
</html>`,
      hintBn: 'খেয়াল রেখো—তৃতীয় সারিতে ডট `.` দিয়ে একটি সেল ফাঁকা রাখা হয়েছে, তাই `grid-template-areas`-এর তিনটি সারিতেই ঠিক ৩টি করে টোকেন আছে।',
      hintEn: 'Because the period `.` counts as one column token, all three row strings stay balanced at exactly 3 columns.',
    },
  },
}

